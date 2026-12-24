"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getTelefone, markVerified, saveTelefone } from "@/lib/onboarding";
import { avisoDoCaptcha, digitarCodigo, erroDoCaptcha, FALTA_CONFIRMAR, SEM_CONVITE, shouldShowMissingPhoneNote } from "@/lib/verify-ui";
import { consumirDestinoPosLogin } from "@/lib/pos-login";
import PedirConvite from "@/components/PedirConvite";
import TurnstileWidget from "@/components/TurnstileWidget";
import "../auth.css";

const CODE_LEN = 6;
const RESEND_SECONDS = 30;
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

export default function VerifyPage() {
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(Array(CODE_LEN).fill(""));
  const [erro, setErro] = useState<string | null>(null);
  // `null` = ainda não li o storage; `""` = li e não tem número. Sem essa
  // distinção a tela pisca "Sem número ainda. Informe seu WhatsApp" antes do
  // efeito preencher — um recado falso no caminho feliz de quem acabou de
  // digitar o número. O HTML de servidor e o primeiro render do cliente usam
  // `null` (batem entre si, sem mismatch de hidratação); o efeito troca para o
  // valor real.
  const [telefone, setTelefone] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const [enviando, setEnviando] = useState(false);
  const [reenviando, setReenviando] = useState(false);
  // Cada envio pede uma confirmação nova do Turnstile, que só vale uma vez.
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaVez, setCaptchaVez] = useState(0);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  // Trava síncrona: o sexto dígito já envia, e o botão pode ser tocado no mesmo instante.
  const enviandoRef = useRef(false);

  useEffect(() => {
    let t = getTelefone();
    if (!t && typeof window !== "undefined") {
      const sp = new URLSearchParams(window.location.search);
      const urlPhone = sp.get("phone")?.replace(/\D/g, "");
      if (urlPhone && urlPhone.length >= 10) {
        const full = urlPhone.startsWith("55") ? urlPhone : `55${urlPhone}`;
        saveTelefone(full);
        t = full;
      }
    }
    setTelefone(t);
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [secondsLeft]);

  // Em tela pequena, quem rolou até "Reenviar código" não veria o aviso, que fica acima dos campos.
  useEffect(() => {
    if (erro) document.getElementById("codigo-erro")?.scrollIntoView({ block: "nearest" });
  }, [erro]);

  /** Mostra o que mudou e, com os seis dígitos, já verifica: no celular o teclado cobre o botão. */
  function aplicar(next: string[], foco: number) {
    setDigits(next);
    setErro(null);
    inputsRef.current[foco]?.focus();
    if (next.every(Boolean)) void verificar(next.join(""));
  }

  function setDigit(index: number, raw: string) {
    if (enviandoRef.current) return;
    const { digits: next, foco } = digitarCodigo(digits, index, raw);
    aplicar(next, foco);
  }

  /** O código não serve mais: campos vazios e cursor no primeiro, para digitar outro direto. */
  function recusar(mensagem: string) {
    setErro(mensagem);
    setDigits(Array(CODE_LEN).fill(""));
    inputsRef.current[0]?.focus();
  }

  function onKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
    // O mesmo dígito por cima dele mesmo não muda o campo, e o navegador não avisa: só segue adiante.
    if (e.key === digits[index] && e.key.length === 1) {
      e.preventDefault();
      setDigit(index, e.key);
    }
  }

  function onPaste(e: React.ClipboardEvent) {
    const nums = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, CODE_LEN).split("");
    if (!nums.length) return;
    e.preventDefault();
    if (enviandoRef.current) return;
    aplicar(Array.from({ length: CODE_LEN }, (_, i) => nums[i] ?? ""), Math.min(nums.length, CODE_LEN - 1));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    void verificar(digits.join(""));
  }

  async function verificar(code: string) {
    if (enviandoRef.current) return;
    if (code.length !== CODE_LEN) {
      setErro("Digite os 6 dígitos do código.");
      return;
    }
    const phone = getTelefone();
    if (!phone) {
      setErro("Número não encontrado. Volte e informe seu WhatsApp.");
      return;
    }
    enviandoRef.current = true;
    setEnviando(true);
    setErro(null);
    const liberar = () => {
      enviandoRef.current = false;
      setEnviando(false);
    };
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, code }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 400 && data?.detail === "expired") {
        recusar("Código expirado. Peça um novo.");
        liberar();
        return;
      }
      if (res.status === 400 && data?.detail === "mismatch") {
        recusar("Código incorreto. Confira e tente de novo.");
        liberar();
        return;
      }
      if (res.status === 429) {
        recusar("Muitas tentativas. Peça um novo código.");
        liberar();
        return;
      }
      if (!res.ok || data?.ok === false) {
        setErro("Não foi possível verificar. Tente de novo.");
        liberar();
        return;
      }
      markVerified({
        waLink: typeof data?.wa_link === "string" ? data.wa_link : undefined,
        plan: typeof data?.plan === "string" ? data.plan : undefined,
      });
      const destino = consumirDestinoPosLogin();
      // O app de conversas é outro subdomínio: o router do Next só navega dentro do site.
      if (destino.startsWith("https://")) window.location.assign(destino);
      else router.replace(destino);
      // keep enviando=true until navigate unmounts — evita double-submit
      return;
    } catch {
      setErro("Falha de conexão. Tente de novo.");
      liberar();
    }
  }

  async function resend() {
    const phone = getTelefone();
    if (!phone) {
      setErro("Número não encontrado. Volte e informe seu WhatsApp.");
      return;
    }
    if (SITE_KEY && !captchaToken) {
      setErro(FALTA_CONFIRMAR);
      // A confirmação fica abaixo do botão: fecha o teclado para ela aparecer.
      if (document.activeElement instanceof HTMLInputElement) document.activeElement.blur();
      return;
    }
    setReenviando(true);
    setErro(null);
    try {
      const res = await fetch("/api/auth/otp/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, captcha: captchaToken }),
      });
      const data = await res.json().catch(() => ({}));
      const doCaptcha = erroDoCaptcha(data?.detail);
      if (doCaptcha) {
        setErro(doCaptcha);
        return;
      }
      if (res.status === 403 || data?.detail === "not_allowlisted") {
        setErro(SEM_CONVITE);
        return;
      }
      if (res.status === 429) {
        setErro("Aguarde um instante antes de pedir outro código.");
        return;
      }
      if (!res.ok || data?.ok === false) {
        setErro("Não foi possível reenviar. Tente de novo.");
        return;
      }
      setSecondsLeft(RESEND_SECONDS);
      setDigits(Array(CODE_LEN).fill(""));
      inputsRef.current[0]?.focus();
    } catch {
      setErro("Falha de conexão no reenvio.");
    } finally {
      setReenviando(false);
      setCaptchaToken(null);
      setCaptchaVez((v) => v + 1);
    }
  }

  const codigoErrado = Boolean(erro) && !avisoDoCaptcha(erro);

  return (
    <div className="wrap auth-minimal">
      <p className="auth-minimal-back auth-minimal-back-top">
        <Link href="/login">← Trocar número</Link>
      </p>
      <h1 className="auth-minimal-title">Digite o código</h1>
      <p className="auth-minimal-lede">
        Enviamos um código de 6 dígitos no WhatsApp
        {telefone ? (
          <>
            {" "}
            de <strong className="num">{telefone}</strong>
          </>
        ) : null}
        .
      </p>
      {shouldShowMissingPhoneNote(telefone) ? (
        <div className="auth-prereq" role="note" style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <p style={{ margin: 0 }}>
            Sem número ainda. Digite seu WhatsApp ou <Link href="/login">volte para o início</Link>:
          </p>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <input
              type="tel"
              placeholder="(31) 98559-2591"
              style={{
                flex: 1,
                padding: "0.5rem 0.75rem",
                borderRadius: "8px",
                border: "1px solid var(--color-integration-control, #ccc)",
                background: "var(--color-integration-paper, #fff)",
                color: "var(--color-integration-ink, #111)",
                font: "inherit",
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  const val = (e.target as HTMLInputElement).value.replace(/\D/g, "");
                  if (val.length >= 10) {
                    const full = val.startsWith("55") ? val : `55${val}`;
                    saveTelefone(full);
                    setTelefone(full);
                  }
                }
              }}
              onBlur={(e) => {
                const val = e.target.value.replace(/\D/g, "");
                if (val.length >= 10) {
                  const full = val.startsWith("55") ? val : `55${val}`;
                  saveTelefone(full);
                  setTelefone(full);
                }
              }}
            />
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={(e) => {
                const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                const val = input?.value.replace(/\D/g, "") || "";
                if (val.length >= 10) {
                  const full = val.startsWith("55") ? val : `55${val}`;
                  saveTelefone(full);
                  setTelefone(full);
                }
              }}
            >
              Confirmar
            </button>
          </div>
        </div>
      ) : null}
      <form className="auth-minimal-form" onSubmit={submit} aria-label="Verificar código">
        <fieldset className="otp-fieldset" onPaste={onPaste} disabled={!telefone}>
          <legend className={erro ? "sr-only" : undefined}>Seis dígitos do código</legend>
          {/* No lugar do rótulo: abaixo dos campos, o teclado do celular cobria o aviso. */}
          {erro ? (
            <p id="codigo-erro" role="alert" className="otp-erro" style={{ scrollMarginTop: "1rem" }}>
              {erro === SEM_CONVITE ? <PedirConvite /> : erro}
            </p>
          ) : null}
          <div className="otp-row">
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputsRef.current[i] = el;
                }}
                className="num"
                inputMode="numeric"
                autoComplete={i === 0 ? "one-time-code" : "off"}
                aria-label={`Dígito ${i + 1} de 6`}
                aria-invalid={codigoErrado ? true : undefined}
                aria-describedby={codigoErrado ? "codigo-erro" : undefined}
                value={d}
                disabled={!telefone}
                onChange={(e) => setDigit(i, e.target.value)}
                onKeyDown={(e) => onKeyDown(i, e)}
                onFocus={(e) => e.currentTarget.select()}
              />
            ))}
          </div>
        </fieldset>
        <button
          type="submit"
          className="btn btn-plum auth-minimal-cta"
          disabled={enviando || !telefone}
        >
          {enviando ? "Verificando…" : "Verificar e entrar"}
        </button>
        <p className="auth-minimal-back">
          {!telefone ? null : secondsLeft > 0 ? (
            <>Reenviar em {secondsLeft}s</>
          ) : (
            <button type="button" className="link-btn" onClick={resend} disabled={reenviando}>
              {reenviando ? "Reenviando…" : "Reenviar código"}
            </button>
          )}
        </p>
        {SITE_KEY && telefone && secondsLeft <= 0 ? (
          <div className="field">
            <TurnstileWidget
              key={captchaVez}
              siteKey={SITE_KEY}
              onVerify={(token) => {
                setCaptchaToken(token);
                setErro((aviso) => (aviso === FALTA_CONFIRMAR ? null : aviso));
              }}
              onExpire={() => setCaptchaToken(null)}
            />
          </div>
        ) : null}
      </form>
    </div>
  );
}
