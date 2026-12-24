import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { conferirTurnstile } from "../lib/turnstile.ts";
import { avisoDoCaptcha, erroDoCaptcha, FALTA_CONFIRMAR } from "../lib/verify-ui.ts";

const cloudflare = (corpo: unknown, status = 200) => {
  const pedidos: { url: string; corpo: string }[] = [];
  const buscar = (async (url: string, init: RequestInit) => {
    pedidos.push({ url, corpo: String(init.body) });
    if (corpo instanceof Error) throw corpo;
    return new Response(typeof corpo === "string" ? corpo : JSON.stringify(corpo), { status });
  }) as unknown as typeof fetch;
  return { pedidos, opcoes: { segredo: "segredo-ficticio", ambiente: "production", buscar } };
};

test("anti-robô: só a confirmação aceita pelo Cloudflare deixa seguir", async () => {
  const c = cloudflare({ success: true });
  assert.equal(await conferirTurnstile("token-1", c.opcoes), null);
  assert.deepEqual(c.pedidos, [{ url: "https://challenges.cloudflare.com/turnstile/v0/siteverify", corpo: "secret=segredo-ficticio&response=token-1" }]);
  for (const corpo of [{ success: false, "error-codes": ["timeout-or-duplicate"] }, { success: "true" }, {}]) {
    assert.deepEqual(await conferirTurnstile("token-1", cloudflare(corpo).opcoes), { detail: "captcha_failed", status: 400 });
  }
});

test("anti-robô: sem confirmação, recusa antes de falar com o Cloudflare", async () => {
  const c = cloudflare({ success: true });
  for (const token of [undefined, null, "", 1, {}, ["a"], "a".repeat(2049)]) {
    assert.deepEqual(await conferirTurnstile(token, c.opcoes), { detail: "captcha_required", status: 400 });
  }
  assert.equal(c.pedidos.length, 0);
});

test("anti-robô: sem segredo ou com o Cloudflare fora, nada segue em produção", async () => {
  const fora = { detail: "captcha_unavailable", status: 502 };
  assert.deepEqual(await conferirTurnstile("t", cloudflare(new Error("rede")).opcoes), fora);
  assert.deepEqual(await conferirTurnstile("t", cloudflare("<html>", 503).opcoes), fora);
  assert.deepEqual(await conferirTurnstile("t", cloudflare({ success: false, "error-codes": ["invalid-input-secret"] }).opcoes), fora);
  assert.deepEqual(await conferirTurnstile("t", { segredo: "", ambiente: "production" }), { detail: "captcha_unavailable", status: 500 });
  assert.equal(await conferirTurnstile(undefined, { segredo: "", ambiente: "development" }), null);
});

test("anti-robô: a rota confere antes de mandar o código, e as duas telas mandam a confirmação", () => {
  const ler = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
  const rota = ler("app/api/auth/otp/start/route.ts");
  assert.ok(rota.indexOf("await conferirTurnstile(captcha)") > 0);
  assert.ok(rota.indexOf("if (recusa) return") < rota.indexOf("await proxyMilaAuth("));
  for (const tela of ["app/(site)/login/page.tsx", "app/(site)/login/verify/page.tsx"]) {
    const fonte = ler(tela);
    assert.equal(fonte.split('"/api/auth/otp/start"').length - 1, 1);
    assert.match(fonte, /JSON\.stringify\(\{ phone, captcha: captchaToken \}\)/);
    // A verificação se renova sozinha: ela só apaga o próprio pedido, não o aviso de recusa.
    assert.match(fonte, /aviso === FALTA_CONFIRMAR \? null : aviso/);
    // Vem antes do 403, que quer dizer "sem convite".
    assert.ok(fonte.indexOf("erroDoCaptcha(data?.detail)") < fonte.indexOf("res.status === 403"));
  }
});

test("anti-robô: no reenvio, o aviso fica acima dos campos, onde o teclado não cobre", () => {
  const fonte = readFileSync(new URL("../app/(site)/login/verify/page.tsx", import.meta.url), "utf8");
  assert.match(fonte, /setErro\(FALTA_CONFIRMAR\);\s*\/\/[^\n]*\n\s*if \(document\.activeElement instanceof HTMLInputElement\) document\.activeElement\.blur\(\);/);
  assert.match(fonte, /setErro\(doCaptcha\)/);
  assert.equal(fonte.split('id="codigo-erro"').length - 1, 1);
  assert.match(fonte, /getElementById\("codigo-erro"\)\?\.scrollIntoView/);
  assert.ok(fonte.indexOf('id="codigo-erro"') < fonte.indexOf('className="otp-row"'));
  assert.equal(fonte.split('role="alert"').length - 1, 1);
});

test("anti-robô: o aviso da confirmação não marca os dígitos como errados", () => {
  for (const aviso of [FALTA_CONFIRMAR, erroDoCaptcha("captcha_failed"), erroDoCaptcha("captcha_unavailable")]) assert.equal(avisoDoCaptcha(aviso), true);
  for (const aviso of [null, "Código incorreto. Confira e tente de novo.", "Não foi possível verificar. Tente de novo."]) assert.equal(avisoDoCaptcha(aviso), false);
  const fonte = readFileSync(new URL("../app/(site)/login/verify/page.tsx", import.meta.url), "utf8");
  assert.match(fonte, /codigoErrado = Boolean\(erro\) && !avisoDoCaptcha\(erro\)/);
  assert.match(fonte, /aria-invalid=\{codigoErrado \?/);
});

test("anti-robô: cada recusa vira um aviso; as outras seguem o caminho delas", () => {
  assert.match(erroDoCaptcha("captcha_failed")!, /Toque de novo/);
  assert.equal(erroDoCaptcha("captcha_required"), erroDoCaptcha("captcha_failed"));
  assert.match(erroDoCaptcha("captcha_unavailable")!, /Tente de novo/);
  for (const outro of ["not_allowlisted", "cooldown", undefined]) assert.equal(erroDoCaptcha(outro), null);
});
