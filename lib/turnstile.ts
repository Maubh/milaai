const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export type Recusa = { detail: "captcha_required" | "captcha_failed" | "captcha_unavailable"; status: 400 | 500 | 502 };

/**
 * Confere no Cloudflare a confirmação anti-robô, antes de qualquer envio de
 * código. `null` = pode seguir. Cada confirmação vale uma vez.
 *
 * Na dúvida, recusa: sem o segredo ou sem resposta do Cloudflare, nada é
 * enviado. Só o desenvolvimento local, sem segredo, segue sem conferir.
 * Nunca responde 403: na tela de login ele quer dizer "número sem convite".
 */
export async function conferirTurnstile(
  token: unknown,
  { segredo = process.env.TURNSTILE_SECRET_KEY, ambiente = process.env.NODE_ENV, buscar = fetch }: {
    segredo?: string; ambiente?: string; buscar?: typeof fetch;
  } = {},
): Promise<Recusa | null> {
  if (!segredo) return ambiente === "development" ? null : { detail: "captcha_unavailable", status: 500 };
  // 2048 é o tamanho máximo de um token do Turnstile.
  if (typeof token !== "string" || !token || token.length > 2048) return { detail: "captcha_required", status: 400 };
  try {
    const res = await buscar(SITEVERIFY, {
      method: "POST",
      body: new URLSearchParams({ secret: segredo, response: token }),
      signal: AbortSignal.timeout(8000),
    });
    const data = await res.json();
    if (data?.success === true) return null;
    // Segredo errado ou falha do Cloudflare não é culpa de quem está entrando.
    const erros: unknown[] = Array.isArray(data?.["error-codes"]) ? data["error-codes"] : [];
    if (!res.ok || erros.some((e) => e === "invalid-input-secret" || e === "missing-input-secret" || e === "internal-error")) {
      console.error("turnstile", res.status, erros);
      return { detail: "captcha_unavailable", status: 502 };
    }
    return { detail: "captcha_failed", status: 400 };
  } catch {
    return { detail: "captcha_unavailable", status: 502 };
  }
}
