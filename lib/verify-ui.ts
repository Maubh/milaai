/**
 * Decisões de exibição da tela de código, puras para serem testáveis.
 *
 * O telefone vem do `localStorage`, que o servidor não lê. Por isso o estado
 * precisa distinguir três situações, e confundir duas delas produz recado falso:
 *   - `null` → ainda não li o storage (primeiro render, servidor + hidratação)
 *   - `""`   → li e não tem número guardado (a lojista realmente não informou)
 *   - texto  → li e tem número
 */

/** Só avisa "informe seu WhatsApp" quando de fato não há número guardado. */
export function shouldShowMissingPhoneNote(telefone: string | null): boolean {
  return telefone === "";
}

/** O número não está na lista de quem pode entrar: a tela mostra onde pedir o convite. */
export const SEM_CONVITE = "sem_convite";

/** Ela tocou antes de a verificação terminar. Some quando termina; os outros avisos ficam até o próximo toque. */
export const FALTA_CONFIRMAR = "Confirme que você não é um robô para continuar.";

const CAPTCHA_EXPIROU = "A verificação expirou. Toque de novo para continuar.";
const CAPTCHA_FORA = "Não foi possível verificar. Tente de novo em instantes.";

/** O aviso é da confirmação anti-robô, não do código: os dígitos digitados não estão errados. */
export function avisoDoCaptcha(aviso: string | null): boolean {
  return aviso === FALTA_CONFIRMAR || aviso === CAPTCHA_EXPIROU || aviso === CAPTCHA_FORA;
}

/** O servidor não aceitou a confirmação anti-robô (`lib/turnstile.ts`); `null` = a recusa foi outra. */
export function erroDoCaptcha(detail: unknown): string | null {
  if (detail === "captcha_required" || detail === "captcha_failed") return CAPTCHA_EXPIROU;
  if (detail === "captcha_unavailable") return CAPTCHA_FORA;
  return null;
}

/**
 * O que ela digitou no campo `index`, com quantos dígitos vierem de uma vez.
 *
 * - Campo já preenchido recebe um dígito novo ("15" onde havia "1"): o novo
 *   substitui o antigo, em qualquer lado do cursor. Era o que não acontecia
 *   depois de um código errado.
 * - Código inteiro (o iPhone preenche tudo no primeiro campo): ocupa os seis.
 * - Mais de um dígito em campo vazio: segue para os próximos campos.
 */
export function digitarCodigo(digits: readonly string[], index: number, raw: string): { digits: string[]; foco: number } {
  const total = digits.length;
  const ultimo = total - 1;
  const next = [...digits];
  let nums = raw.replace(/\D/g, "");
  if (!nums) {
    next[index] = "";
    return { digits: next, foco: index };
  }
  const antigo = digits[index];
  if (antigo && nums.length === 2 && nums.includes(antigo)) nums = nums.replace(antigo, "");
  // O teclado sugeriu o código inteiro com o campo preenchido: o dígito antigo sobra numa das pontas.
  if (antigo && nums.length === total + 1) {
    if (nums.startsWith(antigo)) nums = nums.slice(1);
    else if (nums.endsWith(antigo)) nums = nums.slice(0, -1);
  }
  const inicio = nums.length >= total ? 0 : index;
  const novos = nums.slice(0, total - inicio);
  for (let i = 0; i < novos.length; i++) next[inicio + i] = novos[i];
  return { digits: next, foco: Math.min(inicio + novos.length, ultimo) };
}
