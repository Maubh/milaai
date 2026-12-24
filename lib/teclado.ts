/** A barra com as setas e o "certo" que o iPhone põe em cima do teclado, mais um respiro. */
const FOLGA = 68;

/**
 * No celular, o teclado abre por cima da página e pode cobrir o botão ou o
 * aviso de erro. Sobe a página só o que falta para `alvo` aparecer inteiro; sem
 * nada coberto, não mexe.
 */
export function mostrarAcimaDoTeclado(alvo: HTMLElement | null): void {
  const tela = typeof window === "undefined" ? null : window.visualViewport;
  // Sem teclado, a parte visível é a janela inteira.
  if (!alvo || !tela || window.innerHeight - tela.height < 120) return;
  const falta = alvo.getBoundingClientRect().bottom + FOLGA - (tela.offsetTop + tela.height);
  if (falta > 0) window.scrollBy({ top: falta });
}
