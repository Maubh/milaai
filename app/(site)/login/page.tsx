"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  COUNTRIES,
  findCountry,
  formatNationalNumber,
  isValidNationalNumber,
  toInternational,
} from "@/lib/countries";
import { saveTelefone } from "@/lib/onboarding";
import { integrationErrorText } from "@/lib/integration-errors";
import { esquecerDestinoDoApp, guardarDestinoPosLogin } from "@/lib/pos-login";
import { SEM_CONVITE } from "@/lib/verify-ui";
import { mostrarAcimaDoTeclado } from "@/lib/teclado";
import PedirConvite from "@/components/PedirConvite";
import TurnstileWidget from "@/components/TurnstileWidget";
import "./auth.css";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

function LoginInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [iso, setIso] = useState("BR");
  const [numero, setNumero] = useState("");
  const [busca, setBusca] = useState("");
  const [listaAberta, setListaAberta] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaErro, setCaptchaErro] = useState<string | null>(null);
  // Cada confirmação do Turnstile vale uma vez: depois de usada sem entrar, pede outra.
  const [captchaVez, setCaptchaVez] = useState(0);
  const [enviando, setEnviando] = useState(false);
  const [canGoToVerify, setCanGoToVerify] = useState(false);

  // O callback do OAuth volta para cá como /login?erro=sessao_expirada quando o
  // cookie não chegou. Sem ler o parâmetro, a lojista cai num login mudo.
  const erroParam = searchParams.get("erro");
  const [erro, setErro] = useState<string | null>(() =>
    erroParam ? integrationErrorText(erroParam) : null,
  );

  // Para onde a lojista volta depois do código. O servidor (porta do workspace,
  // aviso de sessão vencida) manda `?destino=`; a lista fechada de
  // `pos-login` descarta o resto. O retorno do OAuth sem sessão
  // (`sessao_expirada`) não traz destino e volta para as integrações.
  const destinoParam = searchParams.get("destino");
  useEffect(() => {
    if (destinoParam !== "app") esquecerDestinoDoApp();
    if (destinoParam) guardarDestinoPosLogin(destinoParam);
    else if (erroParam === "sessao_expirada") guardarDestinoPosLogin("/workspace/integracoes");
  }, [destinoParam, erroParam]);

  // O teclado abriu: o botão continua à vista.
  const botaoRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const tela = window.visualViewport;
    if (!tela) return;
    const mostrarBotao = () => {
      if (document.activeElement?.id === "login-tel") mostrarAcimaDoTeclado(botaoRef.current);
    };
    tela.addEventListener("resize", mostrarBotao);
    return () => tela.removeEventListener("resize", mostrarBotao);
  }, []);

  const pais = findCountry(iso);
  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) => c.nome.toLowerCase().includes(q) || c.ddi.includes(q.replace(/\D/g, "")),
    );
  }, [busca]);

  function escolherPais(novoIso: string) {
    setIso(novoIso);
    setNumero("");
    setErro(null);
    setListaAberta(false);
    setBusca("");
  }

  function renovarCaptcha() {
    setCaptchaToken(null);
    setCaptchaVez((v) => v + 1);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidNationalNumber(numero, iso)) {
      setErro(`Digite um número válido para ${pais.nome}.`);
      return;
    }
    if (SITE_KEY && !captchaToken) {
      setCaptchaErro("Confirme que você não é um robô para continuar.");
      // A confirmação fica abaixo do botão: fecha o teclado para ela aparecer.
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      return;
    }
    setErro(null);
    setCaptchaErro(null);
    setEnviando(true);

    if (SITE_KEY && captchaToken) {
      try {
        const res = await fetch("/api/turnstile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: captchaToken }),
        });
        const data = await res.json();
        if (!data?.ok) {
          setCaptchaErro("A verificação expirou. Confirme novamente que você não é um robô.");
          renovarCaptcha();
          setEnviando(false);
          return;
        }
      } catch {
        setCaptchaErro("Não foi possível verificar. Tente de novo.");
        setEnviando(false);
        return;
      }
    }

    const phone = toInternational(numero, iso);
    saveTelefone(phone);
    let foi = false;
    try {
      const res = await fetch("/api/auth/otp/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 403 || data?.detail === "not_allowlisted") {
        setErro(SEM_CONVITE);
        return;
      }
      if (res.status === 429) {
        setErro("Aguarde um instante antes de pedir outro código.");
        setCanGoToVerify(true);
        return;
      }
      if (!res.ok || data?.ok === false) {
        setErro("Não foi possível enviar o código. Tente de novo em instantes.");
        return;
      }
      foi = true;
      router.push("/login/verify");
    } catch {
      setErro("Falha de conexão. Verifique a internet e tente de novo.");
    } finally {
      setEnviando(false);
      if (!foi) renovarCaptcha();
    }
  }

  return (
    <div className="wrap auth-minimal">
      <p className="auth-minimal-back auth-minimal-back-top">
        <Link href="/">← Voltar</Link>
      </p>
      <h1 className="auth-minimal-title">Começar com a <span className="mila-highlight">mila.</span></h1>
      <p className="auth-minimal-lede">
        Informe o WhatsApp da sua loja. Vamos enviar um código de 6 dígitos para você começar.
      </p>
      <form className="auth-minimal-form" onSubmit={submit} aria-label="Informar WhatsApp">
        <div className="field">
          <label htmlFor="login-tel">WhatsApp da sua loja</label>
          <div className="phone-row">
            <div className="country-pick">
              <button
                type="button"
                className="country-btn"
                aria-haspopup="listbox"
                aria-expanded={listaAberta}
                aria-label={`País: ${pais.nome}, código +${pais.ddi}. Trocar país.`}
                onClick={() => setListaAberta((v) => !v)}
              >
                <span aria-hidden="true" className="country-flag">
                  {pais.bandeira}
                </span>
                <span className="num">+{pais.ddi}</span>
                <span aria-hidden="true" className="country-caret">
                  ▾
                </span>
              </button>
              {listaAberta ? (
                <div className="country-list-wrap">
                  <input
                    type="search"
                    className="country-search"
                    placeholder="Buscar país ou código"
                    aria-label="Buscar país ou código"
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                    autoFocus
                  />
                  <ul className="country-list" role="listbox" aria-label="Países">
                    {filtrados.map((c) => (
                      <li key={c.iso} role="option" aria-selected={c.iso === iso}>
                        <button
                          type="button"
                          className={c.iso === iso ? "country-opt active" : "country-opt"}
                          onClick={() => escolherPais(c.iso)}
                        >
                          <span aria-hidden="true" className="country-flag">
                            {c.bandeira}
                          </span>
                          <span className="country-name">{c.nome}</span>
                          <span className="num country-ddi">+{c.ddi}</span>
                        </button>
                      </li>
                    ))}
                    {filtrados.length === 0 ? (
                      <li className="country-empty">Nenhum país encontrado.</li>
                    ) : null}
                  </ul>
                </div>
              ) : null}
            </div>
            <input
              id="login-tel"
              name="telefone"
              inputMode="tel"
              autoComplete="tel"
              placeholder={iso === "BR" ? "(11) 99999-0000" : "Seu número"}
              value={numero}
              onChange={(e) => {
                setNumero(formatNationalNumber(e.target.value, iso));
                setErro(null);
              }}
              aria-describedby={erro ? "login-tel-erro" : "login-tel-ajuda"}
            />
          </div>
          {erro ? (
            <>
              <p id="login-tel-erro" role="alert" className="error">
                {erro === SEM_CONVITE ? <PedirConvite /> : erro}
              </p>
              {canGoToVerify ? (
                <div style={{ marginTop: "0.75rem" }}>
                  <Link
                    href="/login/verify"
                    className="btn btn-ghost"
                    style={{ width: "100%", justifyContent: "center", textDecoration: "none" }}
                  >
                    Já recebi o código no WhatsApp → Digitar código
                  </Link>
                </div>
              ) : null}
            </>
          ) : (
            <p id="login-tel-ajuda" className="hint">
              O código chega no WhatsApp deste número.
            </p>
          )}
        </div>
        <p className="auth-consent">
          Ao clicar em “Continuar para o WhatsApp”, você concorda com os{" "}
          <Link href="/termos">Termos de uso</Link> e a{" "}
          <Link href="/privacidade">Política de privacidade</Link> da <span className="mila-highlight">mila</span>.
        </p>
        {/* O aceite vem antes do botão; a verificação anti-robô, depois, para o botão caber acima do teclado. */}
        <button
          ref={botaoRef}
          type="submit"
          className="btn btn-plum auth-minimal-cta"
          disabled={enviando}
        >
          {enviando ? "Enviando código…" : "Continuar para o WhatsApp"}
        </button>
        {SITE_KEY ? (
          <div className="field">
            <TurnstileWidget
              key={captchaVez}
              siteKey={SITE_KEY}
              onVerify={(token) => {
                setCaptchaToken(token);
                setCaptchaErro(null);
              }}
              onExpire={() => {
                setCaptchaToken(null);
              }}
            />
            {captchaErro ? (
              <p role="alert" className="error">
                {captchaErro}
              </p>
            ) : null}
          </div>
        ) : null}
      </form>
      {process.env.NODE_ENV === "development" ? (
        <div style={{ marginTop: "1.5rem", padding: "1.2rem", borderRadius: "10px", background: "#f0fdf4", border: "1px solid #bbf7d0", textAlign: "center" }}>
          <p style={{ margin: 0, fontWeight: 700, color: "#166534", fontSize: "0.95rem" }}>
            🛠️ Modo Sandbox de Desenvolvimento Ativo
          </p>
          <p style={{ margin: "0.4rem 0 1rem", color: "#15803d", fontSize: "0.85rem", lineHeight: 1.5 }}>
            Ambiente 100% isolado da produção. Entre diretamente na loja fictícia de testes sem enviar SMS ou tocar na sua loja real.
          </p>
          <button
            type="button"
            className="btn btn-plum btn-sm"
            style={{ width: "100%", justifyContent: "center" }}
            onClick={async () => {
              setEnviando(true);
              try {
                await fetch("/api/auth/otp/verify", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ phone: "+5511999990000", code: "123456" }),
                });
                saveTelefone("+5511999990000");
                window.location.href = "/workspace/integracoes";
              } catch {
                setErro("Erro ao iniciar sandbox.");
              } finally {
                setEnviando(false);
              }
            }}
          >
            Entrar na Loja Sandbox de Testes →
          </button>
        </div>
      ) : null}
    </div>
  );
}

export default function LoginPage() {
  // useSearchParams exige Suspense boundary no build de produção.
  return (
    <Suspense
      fallback={
        <div className="wrap auth-minimal">
          <p className="auth-minimal-lede" role="status">
            Carregando…
          </p>
        </div>
      }
    >
      <LoginInner />
    </Suspense>
  );
}
