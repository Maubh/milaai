import test from "node:test";
import assert from "node:assert/strict";
import {
  consumirDestinoPosLogin,
  destinoPermitido,
  esquecerDestinoDoApp,
  guardarDestinoPosLogin,
  urlDoApp,
} from "../lib/pos-login.ts";

function storageFalso() {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  };
}

test("pós-login: o link de assinatura volta para a tela de plano uma vez", () => {
  const s = storageFalso();
  guardarDestinoPosLogin("/workspace/plano", s);
  assert.equal(consumirDestinoPosLogin(s), "/workspace/plano");
  assert.equal(consumirDestinoPosLogin(s), "/workspace", "o destino é consumido");
});

test("pós-login: destino fora da lista vira o início do workspace", () => {
  const s = storageFalso();
  guardarDestinoPosLogin("https://exemplo.com", s);
  assert.equal(consumirDestinoPosLogin(s), "/workspace");
  s.setItem("mila_pos_login", "//exemplo.com");
  assert.equal(consumirDestinoPosLogin(s), "/workspace", "valor plantado no storage não redireciona");
});

test("pós-login: o link de um conector volta para a tela do conector", () => {
  const s = storageFalso();
  guardarDestinoPosLogin("/integrations/google", s);
  assert.equal(consumirDestinoPosLogin(s), "/integrations/google");
  guardarDestinoPosLogin("/integrations/qualquer", s);
  assert.equal(consumirDestinoPosLogin(s), "/workspace", "conector fora da lista não vira destino");
});

test("pós-login: a área de integrações é destino; caminho livre não", () => {
  const s = storageFalso();
  guardarDestinoPosLogin("/workspace/integracoes", s);
  assert.equal(consumirDestinoPosLogin(s), "/workspace/integracoes");
  assert.equal(destinoPermitido("/workspace/integracoes"), true);
  assert.equal(destinoPermitido("/workspace/integracoes?x=1"), false);
  assert.equal(destinoPermitido("https://exemplo.com"), false);
  assert.equal(destinoPermitido(null), false);
});

test("pós-login: `destino=app` vira o endereço do app só se ele estiver configurado", () => {
  const antes = process.env.NEXT_PUBLIC_APP_CONVERSAS_URL;
  try {
    delete process.env.NEXT_PUBLIC_APP_CONVERSAS_URL;
    const s = storageFalso();
    guardarDestinoPosLogin("app", s);
    assert.equal(consumirDestinoPosLogin(s), "/workspace", "sem a variável, o app não é destino");

    process.env.NEXT_PUBLIC_APP_CONVERSAS_URL = "https://conversas.milaai.com.br";
    guardarDestinoPosLogin("app", s);
    assert.equal(consumirDestinoPosLogin(s), "https://conversas.milaai.com.br/");
    guardarDestinoPosLogin("https://conversas.milaai.com.br/", s);
    assert.equal(consumirDestinoPosLogin(s), "/workspace", "o endereço em si nunca é aceito, só a palavra");
  } finally {
    if (antes === undefined) delete process.env.NEXT_PUBLIC_APP_CONVERSAS_URL;
    else process.env.NEXT_PUBLIC_APP_CONVERSAS_URL = antes;
  }
});

test("pós-login: endereço do app fora de https://*.milaai.com.br é ignorado", () => {
  assert.equal(urlDoApp("https://conversas.milaai.com.br"), "https://conversas.milaai.com.br/");
  assert.equal(urlDoApp(undefined), null);
  assert.equal(urlDoApp("http://conversas.milaai.com.br"), null, "sem https");
  assert.equal(urlDoApp("https://milaai.com.br.exemplo.com"), null, "outro domínio");
  assert.equal(urlDoApp("https://exemplomilaai.com.br"), null, "sufixo sem o ponto");
  assert.equal(urlDoApp("não é url"), null);
});

test("pós-login: o destino do app é esquecido no login comum e ao sair; os outros ficam", () => {
  const antes = process.env.NEXT_PUBLIC_APP_CONVERSAS_URL;
  try {
    process.env.NEXT_PUBLIC_APP_CONVERSAS_URL = "https://conversas.milaai.com.br";
    const s = storageFalso();
    guardarDestinoPosLogin("app", s);
    esquecerDestinoDoApp(s);
    assert.equal(consumirDestinoPosLogin(s), "/workspace", "quem desistiu do login do app não vai para lá depois");
    guardarDestinoPosLogin("/workspace/plano", s);
    esquecerDestinoDoApp(s);
    assert.equal(consumirDestinoPosLogin(s), "/workspace/plano", "o link de assinatura continua valendo");
  } finally {
    if (antes === undefined) delete process.env.NEXT_PUBLIC_APP_CONVERSAS_URL;
    else process.env.NEXT_PUBLIC_APP_CONVERSAS_URL = antes;
  }
});
