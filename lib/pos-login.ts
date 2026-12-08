/**
 * Destino depois do login. O link de assinatura que a Mila manda no WhatsApp
 * (`/assinar`) leva à tela de plano; sem sessão, o workspace manda para o login,
 * e o login devolve a lojista para onde ela queria ir, não para o início.
 * O mesmo vale para o link de um conector (`/integrations/google`, que a Mila
 * manda quando a planilha precisa do Google): sem sessão, o botão de conectar
 * leva ao login, e o login volta para a tela do conector.
 * E vale para a área de integrações (`/workspace/integracoes`, o link que a
 * Mila mais manda): sem crachá, com sessão vencida ou quando o retorno do
 * provedor chega sem sessão, o login devolve a lojista às integrações.
 *
 * Só destinos desta lista são aceitos: um valor arbitrário no storage viraria
 * redirecionamento aberto.
 *
 * O app de conversas (outro subdomínio, servido pelo mila-eve) manda quem não
 * tem sessão para `/login?destino=app`. A palavra `app` vira o endereço de
 * `NEXT_PUBLIC_APP_CONVERSAS_URL`, nunca um endereço vindo da URL. Sem a
 * variável (ou com um endereço fora de `https://*.milaai.com.br`), `app` não
 * é destino e o login cai no início do workspace.
 */
const CHAVE = "mila_pos_login";
const CONECTORES = ["google", "nuvemshop", "olist", "meta", "jueri", "notion"];
const DESTINOS = new Set([
  "/workspace/plano",
  "/workspace/integracoes",
  "/workspace/vitrine",
  ...CONECTORES.map((c) => `/integrations/${c}`),
]);
const PADRAO = "/workspace";
const DESTINO_APP = "app";

/** Endereço do app de conversas, se configurado e dentro de `https://*.milaai.com.br`. */
export function urlDoApp(valor: string | undefined = process.env.NEXT_PUBLIC_APP_CONVERSAS_URL): string | null {
  if (!valor) return null;
  try {
    const url = new URL(valor);
    if (url.protocol !== "https:" || !url.hostname.endsWith(".milaai.com.br")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function aceito(destino: string): boolean {
  return DESTINOS.has(destino) || (destino === DESTINO_APP && urlDoApp() !== null);
}

type Armazenamento = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function armazenamento(alvo?: Armazenamento): Armazenamento | null {
  if (alvo) return alvo;
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

export function destinoPermitido(destino: string | null | undefined): destino is string {
  return typeof destino === "string" && DESTINOS.has(destino);
}

export function guardarDestinoPosLogin(destino: string, alvo?: Armazenamento): void {
  if (!aceito(destino)) return;
  try {
    armazenamento(alvo)?.setItem(CHAVE, destino);
  } catch {
    // storage bloqueado: o login cai no início do workspace
  }
}

export function consumirDestinoPosLogin(alvo?: Armazenamento): string {
  try {
    const s = armazenamento(alvo);
    const destino = s?.getItem(CHAVE) ?? null;
    s?.removeItem(CHAVE);
    if (destino === DESTINO_APP) return urlDoApp() ?? PADRAO;
    if (destino && DESTINOS.has(destino)) return destino;
  } catch {
    // storage bloqueado
  }
  return PADRAO;
}

/**
 * Esquece o destino do app de conversas, se for ele o guardado. Chamado quando
 * o login abre sem `destino=app` e ao sair da conta: quem veio do app e desistiu
 * não deve ser levada para lá num login normal, mais tarde. Os outros destinos
 * ficam (o link de assinatura guarda o seu e só depois passa pelo login).
 */
export function esquecerDestinoDoApp(alvo?: Armazenamento): void {
  try {
    const s = armazenamento(alvo);
    if (s?.getItem(CHAVE) === DESTINO_APP) s.removeItem(CHAVE);
  } catch {
    // storage bloqueado: nada guardado
  }
}

/**
 * A mila respondeu sem sessão (cookie vencido ou ausente): guarda para onde a
 * lojista volta e leva ao login, que explica o motivo pelo `erro`.
 */
export function entrarDeNovo(destino: string, erro: string): void {
  guardarDestinoPosLogin(destino);
  window.location.assign(`/login?erro=${encodeURIComponent(erro)}`);
}
