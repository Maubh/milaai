import packageJson from "../package.json" with { type: "json" };

export const SYSTEM_VERSION = packageJson.version;

export type ReleaseChange = {
  type: "new" | "improvement" | "fix";
  /** Para quem vale: os dois planos ou só o Pro (`docs/especificacao_planos.md`). */
  plan: "all" | "pro";
  title: string;
  description: string;
};
export type Release = {
  version: string;
  date: string;
  title: string;
  summary: string;
  changes: readonly ReleaseChange[];
  /**
   * Só acabamento (tamanho, alinhamento, espaçamento): a versão fica no
   * histórico técnico, mas não vira novidade para a lojista. Fica fora da
   * página, do sino, da visão geral e do aviso de não lido.
   */
  internal?: true;
};

// Newest first. Preserve published entries when adding the next release.
export const RELEASES: readonly Release[] = [
  {
    version: "0.6.63",
    date: "2026-12-24",
    title: "A conexão com a Olist se renova sozinha",
    summary: "Depois de conectar a Olist, você não precisa refazer a conexão todo dia.",
    changes: [
      {
        type: "fix",
        plan: "pro",
        title: "Olist conectada por mais tempo",
        description: "O acesso à Olist vence em poucas horas. Agora a mila renova antes disso, mesmo nos dias em que você não usa. Se mesmo assim a Olist recusar o acesso, a mila pede para você conectar de novo quando for usar.",
      },
    ],
  },
  {
    version: "0.6.62",
    date: "2026-12-24",
    title: "Avisos do reenvio do código mais fáceis de ver",
    summary: "Ao pedir outro código no celular, o aviso aparece acima dos campos, e não mais atrás do teclado.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Aviso ao reenviar o código",
        description: "Quando falta a verificação anti-robô, o aviso aparece logo acima dos campos do código e o teclado se fecha.",
      },
    ],
  },
  {
    version: "0.6.61",
    date: "2026-12-24",
    title: "Pedir outro código ficou mais protegido",
    summary: "O código de acesso só é enviado depois da verificação anti-robô, também quando você pede outro.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Verificação também ao reenviar o código",
        description: "Quando você pede outro código, a tela confirma que você não é um robô, como já fazia no primeiro. Assim fica mais difícil alguém disparar códigos para o seu WhatsApp por fora do site.",
      },
    ],
  },
  {
    version: "0.6.60",
    date: "2026-12-23",
    title: "Entrar ficou mais simples no celular",
    summary: "O código confere sozinho quando você digita o último número, e errar não trava mais a tela.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Errou o código? É só digitar de novo",
        description: "Antes, depois de um código errado, os números antigos ficavam na tela e era preciso apagar um por um. Agora os campos ficam vazios e você digita o certo direto.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Menos toques para entrar",
        description: "Ao digitar o sexto número do código, a mila já confere, sem precisar tocar no botão. E o teclado do celular não cobre mais o botão de continuar.",
      },
      {
        type: "fix",
        plan: "all",
        title: "O campo do número aparece inteiro",
        description: "No celular, a barra do topo ficava por cima do campo enquanto você digitava o WhatsApp. Agora ela sobe junto com a página.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Onde pedir o convite",
        description: "Se o seu número ainda não tem acesso, a tela mostra onde pedir o convite: no Instagram da mila, @usemila.ai.",
      },
    ],
  },
  {
    version: "0.6.59",
    date: "2026-12-23",
    // O app de conversas ainda está em teste fechado: no site sozinho, nada mudou de visível.
    internal: true,
    title: "Entrar num aparelho não derruba o outro",
    summary: "No app da mila, entrar no site pelo computador não faz você logar de novo no celular (nem o contrário).",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Login vale em todos os aparelhos",
        description: "Antes, entrar num aparelho encerrava a sessão nos outros: você voltava à tela de entrar e pedia código de novo, toda hora. Agora cada aparelho fica logado por si — o código só é pedido de novo depois de 14 dias sem usar, ou se você sair de propósito.",
      },
    ],
  },
  {
    version: "0.6.58",
    date: "2026-12-23",
    title: "Nuvemshop sem pedidos não vira mais erro",
    summary: "Quando não há pedido ou peça para mostrar na Nuvemshop, a mila diz isso, em vez de falar que a consulta foi recusada.",
    changes: [
      {
        type: "fix",
        plan: "pro",
        title: "Consulta vazia na Nuvemshop",
        description: "Antes, se a sua loja não tinha pedido ou peça com o que você pediu, a mila podia dizer que a Nuvemshop recusou a consulta. Agora ela responde que não encontrou nenhum. Erro de verdade, como uma conexão que caiu, continua sendo avisado.",
      },
    ],
  },
  {
    version: "0.6.57",
    date: "2026-12-21",
    title: "Você continua conectada enquanto usa a mila",
    summary: "O login no site não cai mais 14 dias depois de entrar: cada uso renova, e o código só é pedido de novo após 14 dias sem usar ou 60 dias desde o último código.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Login renovado pelo uso",
        description: "Antes, o login no site caía 14 dias depois de você entrar, mesmo que você usasse todo dia. Agora, cada uso renova o login: você só precisa do código de novo se ficar 14 dias sem entrar, ou depois de 60 dias desde o último código, para proteger a sua loja se o celular se perder.",
      },
    ],
  },
  {
    version: "0.6.56",
    date: "2026-12-21",
    // O app de conversas ainda está em teste fechado.
    internal: true,
    title: "Avisos do app viraram cartões animados",
    summary: "No app da mila, os avisos aparecem como um cartão no topo da tela com barra de tempo; ele sai com um arraste para baixo.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Avisos como cartão animado",
        description: "Quando algo é feito no app — salvar, editar uma foto ou um erro — o aviso aparece como um cartão no topo da tela, com uma barra que mostra quanto falta para ele sair. Ele some sozinho depois de alguns segundos, ou sai na hora se você arrastar para baixo. Na web e no celular.",
      },
    ],
  },
  {
    version: "0.6.55",
    date: "2026-12-20",
    title: "A mila sabe o dia e a hora",
    summary: "Peça para \"segunda que vem\" ou \"daqui a 10 dias\" e a mila calcula a data sozinha, no WhatsApp e no app.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Datas como você fala",
        description: "A mila agora sabe o dia da semana, a data e a hora de Brasília em cada mensagem. Quando você pede algo para \"amanhã\", \"segunda que vem\" ou \"daqui a 10 dias\", ela calcula a data certa em vez de perguntar o número do dia.",
      },
    ],
  },
  {
    version: "0.6.54",
    date: "2026-12-17",
    // O app de conversas ainda está em teste fechado.
    internal: true,
    title: "Edição de imagens no app da Mila",
    summary: "Edite fotos e slides de carrossel direto na conversa, com estilos, troca de fundo, remoção de objetos riscando na foto e zoom livre.",
    changes: [
      {
        type: "new",
        plan: "pro",
        title: "Edite fotos e slides direto na conversa",
        description: "Mande uma foto para a Mila melhorar ou toque em qualquer foto e slide para abrir o editor em tela cheia, trocar estilo ou fundo, riscar um objeto para remover, dar zoom por pinça e desfazer ajustes mantendo a original salva.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Conectar aplicativos dentro do app no celular",
        description: "Toque em Conectar apps nas Conversas ou em Configurações para buscar e abrir os detalhes das integrações dentro da própria Mila antes de autorizar sua conta.",
      },
    ],
  },
  {
    version: "0.6.53",
    date: "2026-12-17",
    internal: true,
    title: "Navegação do app da mila no celular",
    summary: "No navegador do celular, Conversas, Tarefas e Configurações ficam na barra de baixo, ao lado da lupa. No app instalado, a conversa da Mila fica no centro, acima da equipe.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Busca e abas ao alcance do polegar",
        description: "Toque na lupa na barra de baixo para buscar na equipe e nas conversas. Ao cancelar, você volta para a tela que estava usando.",
      },
    ],
  },
  {
    version: "0.6.52",
    date: "2026-12-14",
    // App de conversas ainda em teste fechado (APP_LOJAS_TESTE no Eve): fica fora do feed até abrir para todas.
    internal: true,
    title: "Tarefas e busca do app mais certas",
    summary: "No app da mila, a tarefa respondida com um painel aparece como feita, e a busca encontra a palavra mesmo se você digitar sem acento.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Tarefa respondida com painel fica feita",
        description: "Quando a equipe respondia o seu pedido só com um painel, a tarefa continuava como \"Fazendo\" e seguia contando como aberta. Agora ela passa para \"Feita\" e mostra o nome do que foi entregue, como \"Painel\".",
      },
      {
        type: "fix",
        plan: "all",
        title: "Busca sem acento",
        description: "A busca do app não encontrava \"números\" se você digitasse \"numeros\". Agora acento não faz diferença: escreva do jeito que for mais rápido e ela acha a conversa ou a colega.",
      },
    ],
  },
  {
    version: "0.6.51",
    date: "2026-11-23",
    title: "Inativar e excluir peça no Jueri",
    summary: "Agora a mila tira uma peça de circulação no seu Jueri, inativando ou excluindo, só depois de você confirmar.",
    changes: [
      {
        type: "new",
        plan: "pro",
        title: "Inativar uma peça no Jueri",
        description: "Peça pela mila para descadastrar uma peça e ela pergunta se você quer inativar ou excluir. Inativar tira a peça de circulação, mantém o histórico e dá para reativar quando quiser. A mila só diz que ficou inativa depois de conferir no Jueri.",
      },
      {
        type: "new",
        plan: "pro",
        title: "Excluir uma peça no Jueri",
        description: "Se você escolher excluir, a mila mostra o nome da peça e pede o seu sim antes de apagar, porque não tem volta. Depois ela confere no Jueri e, se o Jueri não apagar de verdade, conta o que aconteceu em vez de dizer que deu certo.",
      },
    ],
  },
  {
    version: "0.6.50",
    date: "2026-11-18",
    title: "Link da vitrine sai sozinho",
    summary: "Ao criar a vitrine, a mila já manda o link junto, sem você ter que pedir.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Link da vitrine na resposta",
        description: "Quando a mila cria a sua vitrine, o link vem na mesma resposta, junto com o seu contato. Você não precisa pedir o link nem informar o WhatsApp de novo.",
      },
    ],
  },
  {
    version: "0.6.49",
    date: "2026-11-08",
    title: "Botões da vitrine com a cor da sua marca",
    summary: "Na vitrine, o botão No pedido mostra o texto na cor certa, e os botões reagem ao passar o mouse.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Texto do botão No pedido legível no layout Minimalista",
        description: "No layout Minimalista, o botão No pedido tinha fundo na cor da sua marca, mas texto preto. Agora o texto usa a cor que contrasta com a sua marca (branco sobre uma cor escura). No computador, passar o mouse em Pôr no pedido enche o botão com a cor da marca e deixa o texto em branco; os botões já cheios escurecem um pouco.",
      },
    ],
  },
  {
    version: "0.6.48",
    date: "2026-11-07",
    title: "Pedido da vitrine mais claro para a cliente",
    summary: "Na vitrine, a peça que a cliente já pôs no pedido aparece marcada nos detalhes, com a opção de retirar.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Detalhes da peça mostram o que já está no pedido",
        description: "Ao tocar em Pôr no pedido nos detalhes da peça, a janela fecha e a cliente volta para a vitrine. Se ela abrir uma peça que já está no pedido, ou tocar em No pedido, vê o que já escolheu (com a cor ou o tamanho, quando houver) e pode retirar dali mesmo.",
      },
    ],
  },
  {
    version: "0.6.47",
    date: "2026-11-07",
    title: "Suas fontes organizadas por parte da vitrine",
    summary: "Em Suas fontes, cada parte da vitrine (título, subtítulo e corpo) mostra a fonte em uso e o botão para trocar.",
    changes: [
      {
        type: "improvement",
        plan: "pro",
        title: "Fonte de cada parte da vitrine à vista",
        description: "Em Dados da loja, na seção Marca, Suas fontes mostra uma linha para o título, o subtítulo e o corpo, com a fonte que cada um usa. Dá para enviar ou trocar o arquivo de cada parte e voltar para a padrão. Arquivos enviados que não estão em uso aparecem separados, com a opção Usar em título, subtítulo ou corpo.",
      },
    ],
  },
  {
    version: "0.6.46",
    date: "2026-11-07",
    title: "Fonte enviada não volta mais para a padrão",
    summary: "Salvar as cores da marca não troca mais a fonte que você acabou de enviar.",
    changes: [
      {
        type: "fix",
        plan: "pro",
        title: "Fonte enviada continua no lugar ao salvar",
        description: "Se você enviasse uma fonte com a edição da Marca aberta e depois salvasse as cores, a fonte voltava para a Montserrat. Agora o Salvar só grava o que você mudou, e a fonte enviada continua no título, no subtítulo ou no corpo. Se a fonte não puder ser usada no lugar escolhido, a tela avisa.",
      },
    ],
  },
  {
    version: "0.6.45",
    date: "2026-11-06",
    title: "Manual da marca pelo WhatsApp",
    summary: "Mande o manual da sua marca em PDF no WhatsApp: a mila guarda e sugere as cores da vitrine a partir dele.",
    changes: [
      {
        type: "new",
        plan: "all",
        title: "Manual da marca pelo WhatsApp",
        description: "Mande o manual da marca (ou o design system) em PDF na conversa com a mila e diga que é da sua marca. Ela guarda o arquivo na identidade visual, mostra as cores que achou nele e sugere qual vai nos botões e qual nos preços. Só aplica na vitrine depois do seu ok. O manual que você enviou pelo site também vale: é só pedir para ela usar.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "A mila olha o seu manual antes de pedir as cores",
        description: "Ao montar a vitrine sem as cores definidas, a mila primeiro procura o manual que você enviou. Se não tiver, ela pede o manual em PDF ou os códigos das cores.",
      },
    ],
  },
  {
    version: "0.6.44",
    date: "2026-11-06",
    title: "Logo e fontes da marca na vitrine",
    summary: "A vitrine mostra a sua logo inteira no topo, e as fontes que você envia já entram no título, no subtítulo ou no corpo.",
    changes: [
      {
        type: "new",
        plan: "pro",
        title: "Fonte própria direto no título, subtítulo ou corpo",
        description: "Em Dados da loja, na seção Marca, envie a fonte já escolhendo onde ela vai: título, subtítulo ou corpo. O nome sai do próprio arquivo, sem precisar digitar. Enquanto uma fonte enviada estiver em uso, a busca do Google Fonts daquele campo fica bloqueada e a tela explica por quê; para voltar, toque em Voltar para a padrão.",
      },
      {
        type: "fix",
        plan: "all",
        title: "Logo inteira no topo da vitrine",
        description: "Com logo cadastrada, o topo da vitrine mostra só a sua logo, inteira, sem o recorte redondo e sem repetir o nome da loja.",
      },
      {
        type: "fix",
        plan: "pro",
        title: "Prévia com as suas fontes enviadas",
        description: "A prévia da vitrine agora usa as fontes que você enviou, e não a fonte padrão. A lista de fontes também fecha ao tocar fora dela. O texto da identidade visual agora diz o que a vitrine usa: as cores e as fontes dos campos acima, ou o que a mila sugerir a partir do seu manual.",
      },
      {
        type: "fix",
        plan: "all",
        title: "Botão Revisar pedido legível",
        description: "Na vitrine, o botão Revisar pedido não some mais em marcas de cor escura.",
      },
    ],
  },
  {
    version: "0.6.43",
    date: "2026-11-06",
    title: "Escolha o layout da sua vitrine",
    summary: "A vitrine ganha três layouts, todos com as cores, as fontes e o logo da sua marca: Clássico, Editorial e Minimalista.",
    changes: [
      {
        type: "new",
        plan: "all",
        title: "Três layouts para a vitrine",
        description: "Clássico (cards com foto, preço e botão), Editorial (uma peça em destaque abre a coleção, com mais respiro) e Minimalista (grade limpa, fotos grandes e pouco texto). Escolha em Dados da loja, na nova página Vitrine, e veja a prévia dos três antes de decidir. Quem não escolher continua no Clássico.",
      },
      {
        type: "new",
        plan: "all",
        title: "Galeria dos layouts pelo link",
        description: "A mila pode mandar no WhatsApp um link que mostra os três layouts já com a sua marca, com peças de exemplo, para você escolher sem entrar na área logada.",
      },
    ],
  },
  {
    version: "0.6.42",
    date: "2026-11-06",
    title: "Vitrine com o seu WhatsApp, sem pergunta",
    summary: "A Mila já sabe o seu WhatsApp e não pede mais o número para criar a vitrine.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Pedidos da vitrine no WhatsApp da dona",
        description: "A Mila não pede mais o seu WhatsApp para criar a vitrine. Os pedidos já chegam no número da dona da loja, e antes de publicar ela confirma esse número com você. Se quiser que cheguem em outro, é só dizer.",
      },
    ],
  },
  {
    version: "0.6.41",
    date: "2026-11-06",
    title: "Planos iguais aos da página inicial",
    summary: "Os cards de Meu plano seguem os mesmos textos e o mesmo desenho dos planos da página inicial.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Cards de planos alinhados com a página inicial",
        description: "Meu plano mostra o que cada plano inclui com a mesma lista da página inicial, e o Pro aparece com tudo do Essencial mais os recursos dele.",
      },
    ],
    internal: true,
  },
  {
    version: "0.6.40",
    date: "2026-11-06",
    title: "Planos sem valores por enquanto",
    summary: "Enquanto os valores dos planos são definidos, o site e a área logada mostram o que cada plano inclui, sem preço e sem contratação pelo site.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Planos sem valores e contratação em breve",
        description: "A página inicial e Meu plano deixam de mostrar preço. A contratação pelo site abre quando os valores forem definidos; até lá, quem quiser falar sobre o plano escreve para contato@milaai.com.br.",
      },
    ],
    internal: true,
  },
  {
    version: "0.6.39",
    date: "2026-11-06",
    title: "Logo parada entre as páginas",
    summary: "A logo e o topo da área logada não saem do lugar ao trocar de página.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Logo parada ao trocar de página",
        description: "Ao ir de Visão geral para Dados da loja, a logo deixava de ficar no mesmo lugar porque a barra de rolagem aparecia. Agora a área logada reserva esse espaço desde o início.",
      },
    ],
    internal: true,
  },
  {
    version: "0.6.38",
    date: "2026-11-06",
    title: "Marca da loja em Dados da loja",
    summary: "A seção Marca reúne cores, logo, identidade visual e, no Pro, as fontes da sua marca. A vitrine passa a usar tudo isso.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Seção Marca com logo e identidade visual",
        description: "Em Dados da loja, a seção Marca guarda as cores, o logo e os arquivos de identidade visual (manual da marca, paleta). O nome da vitrine é o nome da loja e os pedidos chegam no seu WhatsApp, sem precisar preencher de novo.",
      },
      {
        type: "new",
        plan: "pro",
        title: "Fontes da marca na vitrine",
        description: "Escolha a fonte do título, do subtítulo e do corpo no Google Fonts ou envie o arquivo da sua fonte. A vitrine usa as fontes que você escolher.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Montserrat como fonte padrão",
        description: "Sem fonte escolhida, a vitrine usa a Montserrat.",
      },
    ],
  },
  {
    version: "0.6.37",
    date: "2026-11-06",
    title: "Sacola na vitrine web",
    summary: "A vitrine ganha uma sacola: a cliente escolhe as peças e a mensagem do pedido já sai pronta para o seu WhatsApp.",
    changes: [
      {
        type: "new",
        plan: "all",
        title: "Sacola com pedido pronto",
        description: "Na vitrine, a cliente toca em “Pôr no pedido”, escolhe quantidades e vê o total. No fim, ela copia a mensagem ou manda direto no seu WhatsApp, com código, peças, valores e forma de receber. A sacola usa as cores e a fonte da sua marca, e nada é cobrado na vitrine.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Variações das peças na vitrine",
        description: "Peças com cor, tamanho ou outra variação mostram as opções na vitrine, e a cliente escolhe antes de pôr no pedido. A escolha vai na mensagem (ex.: “Anel Solar (Tamanho 16 · Cor Prata)”). Antes de publicar, a mila mostra a lista de peças, preços e variações e só publica depois do seu ok.",
      },
      {
        type: "improvement",
        plan: "pro",
        title: "Vitrine montada com as peças da Nuvemshop ou da Olist",
        description: "Se você tem peças na Nuvemshop, na Olist/Tiny ou no Jueri, a mila pergunta de onde a vitrine deve partir e puxa de lá nome, preço, foto e variações (do Jueri, por enquanto, só nome, preço e estoque). Peça sem foto fica de fora até ganhar foto, e quando o preço muda conforme a variação, a mila pergunta antes.",
      },
      {
        type: "new",
        plan: "pro",
        title: "Jueri: consultoras, clientes e pedidos",
        description: "Com o Jueri conectado, você pergunta à mila sobre pedidos (em aberto, por período, valores e comissão), consultoras e clientes. As peças do Jueri passam a vir com preço de varejo e atacado, cor e fotos. Por cuidado com os dados, a mila não lê CPF, e-mail, telefone nem endereço de clientes e consultoras.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Vitrine mais larga no computador",
        description: "No computador, a vitrine usa mais da tela e mostra 4 peças por linha (3 no tablet). No celular continuam 2 por linha.",
      },
      {
        type: "new",
        plan: "all",
        title: "Marca da vitrine em Dados da loja",
        description: "Em Dados da loja, a seção Marca da vitrine mostra e deixa você mudar o nome da vitrine, o WhatsApp que recebe os pedidos, a cor principal e a de destaque (com amostra e seletor de cor) e, no Pro, a fonte da marca. É o mesmo cadastro que a mila usa pelo WhatsApp, e o link da sua vitrine fica ali também.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Vitrine com as cores da sua marca",
        description: "Antes da primeira vitrine, a mila pede as cores da sua marca. Se você mandar o código da cor na conversa (ex.: #B76E79), ela guarda na hora e a vitrine passa a usar essa cor.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Dados da loja contados na conversa ficam salvos",
        description: "Quando você conta no WhatsApp a taxa do cartão, o Instagram, o site da loja ou outro dado fixo, a mila já salva em Dados da loja. Simulações como “e se a taxa fosse 6%?” não mudam nada.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Markup escolhido a cada peça",
        description: "Saiu o markup padrão de Dados da loja, porque o markup muda de peça para peça. Agora a mila pergunta o markup em cada preço. Ela pode lembrar o que você usou antes (“nos brincos você usou 3x, quer o mesmo?”), mas nunca calcula sem você dizer. Por isso, o balanço do mês deixa de trazer a estimativa de vendas que usava o markup salvo.",
      },
    ],
  },
  {
    version: "0.6.36",
    internal: true,
    date: "2026-11-04",
    title: "Termos sem a conversa simulada e seta do celular",
    summary: "Os termos de uso citam as conversas de exemplo do site no lugar da página de conversa simulada, que saiu do ar.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Termos atualizados",
        description: "A seção 4 dos termos de uso deixa de citar a página de conversa simulada, que saiu do site, e passa a falar das conversas de exemplo da página inicial.",
      },
      {
        type: "fix",
        plan: "all",
        title: "Seta da página inicial centralizada no celular",
        description: "No celular, a seta abaixo do texto da página inicial fica com o mesmo espaço até o texto e até o celular de exemplo.",
      },
      {
        type: "fix",
        plan: "all",
        title: "Nome da mila no login",
        description: "O título da tela de entrada escreve o nome como a marca: \"Começar com a mila.\".",
      },
    ],
  },
  {
    version: "0.6.35",
    internal: true,
    date: "2026-11-04",
    title: "Área da loja no visual do site",
    summary: "Fundo liso, títulos na tipografia do site e botão de conversa mais discreto.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Acabamento da área da loja",
        description: "Fundo creme sem manchas de cor, títulos e preços na tipografia do site, o botão de conversar com a mila vira um círculo no canto (e sai da visão geral, que já tem o cartão de conversa), integrações com mais destaque na visão geral e um texto mais claro quando não há próximo passo.",
      },
    ],
  },
  {
    version: "0.6.34",
    date: "2026-11-04",
    title: "Login e páginas do site no visual novo",
    summary: "O login, as telas de conexão das ferramentas e as páginas de termos e privacidade seguem o visual da página inicial.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Mesmo visual em todo o site",
        description: "O menu, o rodapé, os títulos, os botões e os campos do login, das telas de conexão das ferramentas e das páginas de termos, privacidade e exclusão de dados agora seguem a página inicial.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Conversa simulada substituída pela página inicial",
        description: "A página de conversa simulada saiu do site: as conversas de exemplo agora estão na página inicial, e o endereço antigo leva para ela.",
      },
    ],
  },
  {
    version: "0.6.33",
    date: "2026-11-04",
    title: "Site novo da mila",
    summary: "A página inicial mostra, com conversas de exemplo, como a mila ajuda no dia a dia da loja.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Página inicial refeita",
        description: "A página inicial do site mostra seis momentos do dia da loja com a conversa de exemplo no WhatsApp, as ferramentas que a mila conecta, os planos lado a lado e as dúvidas mais comuns. Uma seta leva de uma parte à outra, no computador e no celular.",
      },
    ],
  },
  {
    version: "0.6.32",
    internal: true,
    date: "2026-11-04",
    title: "Como começar, para o lançamento",
    summary: "O FAQ explica como começar sem falar da fase de testes.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Como começar",
        description: "A resposta sobre como começar deixa de citar o piloto e o convite: você entra com o número de WhatsApp, escolhe o plano e começa a conversar com a mila.",
      },
    ],
  },
  {
    version: "0.6.31",
    internal: true,
    date: "2026-11-04",
    title: "Site sem menção ao Bling",
    summary: "O site cita só as integrações disponíveis.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Bling fora do site",
        description: "O card do Pro, os termos, a política de privacidade e a conversa de demonstração deixaram de citar o Bling, que não está disponível. A tela de conexão do Bling saiu do ar.",
      },
    ],
  },
  {
    version: "0.6.30",
    internal: true,
    date: "2026-11-04",
    title: "Pergunta sobre como começar corrigida",
    summary: "O FAQ do site explica que o acesso está em piloto, por convite.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Como começar, sem promessa de teste imediato",
        description: "A pergunta sobre cartão de crédito prometia teste na hora. Agora o FAQ diz que a mila está em piloto, com acesso por convite, e que a entrada é pelo número de WhatsApp, sem cartão.",
      },
    ],
  },
  {
    version: "0.6.29",
    date: "2026-11-03",
    title: "Boas-vindas mais curtas no WhatsApp",
    summary: "No primeiro oi, a mila se apresenta em poucas linhas, chama você pelo nome e faz uma pergunta de cada vez.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Boas-vindas mais curtas e pelo seu nome",
        description: "Na primeira mensagem, a mila se apresenta em poucas linhas, chama você pelo primeiro nome e conta com quais ferramentas se conecta. Em vez de três perguntas de uma vez, ela começa pelo nome da sua marca e segue com uma pergunta por mensagem: o Instagram da loja, o tipo de peça que você mais trabalha e, por fim, o convite para mandar a primeira peça.",
      },
    ],
  },
  {
    version: "0.6.28",
    date: "2026-11-01",
    title: "Roteiro de Reels cena a cena e legendas conferidas",
    summary: "A mila monta o Reels com o tempo de cada cena, mostra os posts que fugiram do normal no seu nicho e confere a legenda antes de entregar.",
    changes: [
      {
        type: "new",
        plan: "pro",
        title: "Roteiro de Reels cena a cena",
        description: "Peça um Reels de uma peça e a mila monta o roteiro: o gancho dos 2 primeiros segundos, cada cena com o tempo, o que filmar, o texto na tela e a fala, um final que puxa o replay, a capa e a legenda. Se você prefere não falar para a câmera, o roteiro sai só com texto na tela e o tipo de áudio.",
      },
      {
        type: "improvement",
        plan: "pro",
        title: "Posts fora da curva na análise do nicho",
        description: "Na análise do nicho e do seu perfil, a mila aponta os posts que renderam 3 vezes ou mais o normal da própria conta, em curtidas e comentários ou em visualizações de Reels. Assim aparece o perfil pequeno que acertou num post, e não só quem já tem muitos seguidores.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Legenda conferida antes de chegar a você",
        description: "Antes de entregar uma legenda, a mila confere o que aparece no feed antes do \"mais\", deixa no máximo 5 hashtags (o limite do Instagram) e uma chamada só, e tira caracteres invisíveis que atrapalham quando você copia e cola. Se você pedir mais hashtags, ela explica o limite e entrega só as 5 que conferiu, sem uma lista a mais. Para trocar uma delas por uma da sua cidade, ela pergunta a cidade e confere a legenda nova.",
      },
      {
        type: "fix",
        plan: "all",
        title: "Respostas mais claras sobre estoque, preço e Trello",
        description: "Se você pergunta pelo estoque de outra loja, a mila diz que só vê o catálogo desta conversa, sem dar as peças daqui como se fossem de lá. No preço, assim que você diz o markup ela já entrega o valor calculado; se falta a embalagem ou a taxa da maquininha, ela avisa e pergunta o valor, sem chutar um número de exemplo. E, se o Trello não responde, ela conta o que tentou e não afirma se a lista foi criada ou não.",
      },
    ],
  },
  {
    version: "0.6.27",
    date: "2026-10-31",
    title: "Reorganize as colunas do Trello pelo WhatsApp",
    summary: "Mude a ordem das colunas dentro do mesmo quadro do Trello direto na conversa com a mila.",
    changes: [
      {
        type: "new",
        plan: "all",
        title: "Colunas na ordem que faz sentido para a sua loja",
        description: "Peça à mila pelo WhatsApp para colocar uma coluna no início ou no fim do quadro, ou antes ou depois de outra coluna do mesmo quadro. Por exemplo: \"coloca Pós-venda depois de Entregue\". Disponível no Essencial e no Pro.",
      },
    ],
  },
  {
    version: "0.6.26",
    date: "2026-10-31",
    title: "Conectar o Trello funciona com a sua conta",
    summary: "A conexão do Trello agora aceita qualquer conta e todos os seus quadros.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Conexão do Trello liberada para qualquer conta",
        description: "Antes, ao conectar o Trello, a tela de autorização podia recusar a sua conta e a conexão não terminava. Agora a mila. pede a autorização direto no Trello, que aceita qualquer conta, e enxerga os quadros de todas as suas áreas de trabalho. Se você já tinha conectado, conecte de novo uma vez em Integrações.",
      },
    ],
  },
  {
    version: "0.6.25",
    date: "2026-10-30",
    title: "Preço sempre calculado com o markup que você informar",
    summary: "Quando você diz seu markup, o preço sai sempre da calculadora, com embalagem e taxa da sua loja.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Preço sai sempre da calculadora, mesmo quando você informa o markup na hora",
        description: "Antes, quando você respondia seu markup na conversa, o preço podia sair como estimativa de cabeça, sem a embalagem e a taxa da sua loja. Agora o preço sai sempre calculado com tudo o que está cadastrado, e o markup que você informou fica salvo para as próximas peças.",
      },
    ],
  },
  {
    version: "0.6.24",
    date: "2026-10-29",
    title: "Listas do Trello pelo WhatsApp e conexão renovada",
    summary: "Crie listas e organize as tarefas no Trello pelo WhatsApp. A conexão agora renova o acesso automaticamente.",
    changes: [
      {
        type: "new",
        plan: "all",
        title: "Crie listas e organize os cards pelo WhatsApp",
        description: "Peça à mila para criar listas (colunas), como \"Pós-venda\", no seu quadro do Trello e criar ou mover cards para elas. Assim você organiza as tarefas da loja direto na conversa.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Conexão do Trello com renovação automática",
        description: "A mila renova o acesso automaticamente, sem você precisar reconectar o Trello a cada vencimento. Se a autorização for revogada ou o prazo de renovação acabar, será preciso conectar de novo.",
      },
    ],
  },
  {
    version: "0.6.23",
    date: "2026-10-28",
    title: "A mila lê o seu Notion",
    summary: "Agora a mila abre as páginas, as bases e os cards do seu Notion para usar o que você já planejou lá.",
    changes: [
      {
        type: "new",
        plan: "all",
        title: "A mila lê páginas, bases e cards do Notion",
        description: "Peça para a mila abrir algo do seu Notion, como \"entra no Creator Lab Planner, no menu Carrossel, e lê o card O que ninguém te conta\". Ela lê o texto da página e os campos do card e usa isso na conversa. Ela só lê: nada do que você já tem no Notion é alterado, e ela vê só as páginas que você liberou ao conectar.",
      },
    ],
  },
  {
    version: "0.6.22",
    date: "2026-10-28",
    title: "A mila volta a responder depois de uma falha",
    summary: "Corrigimos uma falha que podia fazer a mila pedir para você reenviar a mensagem várias vezes seguidas.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Sem o pedido repetido de reenviar a mensagem",
        description: "Em algumas conversas antigas, a mila respondia a toda mensagem que tinha tido uma oscilação e pedia para você mandar de novo. Agora, quando isso acontece, ela recomeça a conversa sozinha, lembrando o que vocês falaram por último, e responde a sua mensagem.",
      },
    ],
  },
  {
    version: "0.6.21",
    date: "2026-10-28",
    title: "A mila responde normalmente com o Trello",
    summary: "Corrigimos uma falha que podia deixar a mila sem responder depois da chegada do Trello.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "A mila continua respondendo com o Trello disponível",
        description: "Corrigimos uma falha que podia fazer a mila parar de responder às mensagens depois da chegada do Trello. Agora ela atende normalmente, com ou sem o Trello conectado.",
      },
    ],
  },
  {
    version: "0.6.20",
    internal: true,
    date: "2026-10-28",
    title: "Trello mais fácil de identificar",
    summary: "Os planos e as conexões mostram o Trello com mais clareza.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Trello claro nos dois planos e nas conexões",
        description: "A gestão de tarefas no Trello pelo WhatsApp aparece nos planos Essencial e Pro, tanto na página inicial quanto em Meu plano. A logo do Trello também aparece na lista de integrações e na tela de conexão.",
      },
    ],
  },
  {
    version: "0.6.19",
    date: "2026-10-28",
    title: "Trello para gestão de tarefas da loja",
    summary: "Conecte seu Trello à mila e gerencie tarefas, quadros e pendências da sua rotina pelo WhatsApp.",
    changes: [
      {
        type: "new",
        plan: "all",
        title: "Trello disponível no Essencial e no Pro",
        description: "Conecte seu Trello e peça à mila para consultar quadros, listar cards, criar e atualizar tarefas da rotina da loja diretamente na conversa. A autorização é feita no painel e vale só para a sua loja.",
      },
    ],
  },
  {
    version: "0.6.18",
    date: "2026-10-27",
    title: "Catálogo Meta mais simples de configurar",
    summary: "O Configurar do catálogo Meta abre só quando você pede, e Sincronizar sempre responde ao toque.",
    changes: [
      {
        type: "improvement",
        plan: "pro",
        title: "Catálogo Meta mais simples de configurar",
        description: "Em Integrações, o painel Configurar do catálogo Meta não abre mais sozinho. Se ainda falta escolher a fonte dos produtos, tocar em Sincronizar abre o Configurar direto na escolha da fonte.",
      },
    ],
  },
  {
    version: "0.6.17",
    date: "2026-10-27",
    title: "Tabela na mesma página do PDF",
    summary: "A mila consegue criar uma tabela na página que acabou de criar para seu PDF no Notion.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Tabela na mesma página do PDF",
        description: "Depois de salvar um PDF no Notion, você pode pedir uma tabela na mesma página. A mila usa a página criada para o PDF como destino. Quando há dúvida sobre o local, ela pede o link da página antes de criar.",
      },
    ],
  },
  {
    version: "0.6.16",
    date: "2026-10-27",
    title: "Notion conectado com um toque",
    summary: "Conectar o Notion pelo celular, com um toque.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Conectar o Notion pelo celular, com um toque",
        description: "Na área de integrações, abra o Notion e toque em Conectar com Notion. Entre na sua conta e marque onde a mila pode guardar o que criar. Não precisa mais criar conexão nem copiar token no computador. Quem já tinha conectado continua conectado.",
      },
    ],
  },
  {
    version: "0.6.15",
    date: "2026-10-27",
    title: "A mila continua de onde vocês pararam",
    summary: "Quando você volta depois de algumas horas, a mila responde mais rápido e continua o assunto que ficou em aberto.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Conversa retomada, resposta mais rápida",
        description: "Depois de algumas horas sem mensagem, a mila começa uma conversa mais leve, que responde mais rápido, e leva junto o fim da conversa anterior. Se ela tinha perguntado algo, como o peso de uma peça, é só responder: ela continua o cálculo de onde parou.",
      },
    ],
  },
  {
    version: "0.6.14",
    date: "2026-10-27",
    title: "Passo a passo do Notion corrigido",
    summary: "O link da ajuda para criar a conexão do Notion abria uma tela que não existe mais.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Link certo para criar a conexão do Notion",
        description: "Na tela de conectar o Notion, o passo a passo agora leva à tela atual de conexões do Notion e avisa que esse passo é feito no computador, porque o app do Notion no celular não tem essa tela.",
      },
    ],
  },
  {
    version: "0.6.13",
    date: "2026-10-27",
    title: "PDF também no Notion",
    summary: "O PDF que você pede à mila agora também pode ficar no seu Notion, além do Google Drive.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Escolha onde salvar o PDF",
        description: "Se você usa o Notion, a mila salva o PDF numa página nova dentro da página que você escolher. Com o Google e o Notion conectados, ela pergunta onde você prefere. O PDF continua só seu.",
      },
    ],
  },
  {
    version: "0.6.12",
    date: "2026-10-27",
    title: "PDF salvo no seu Google Drive",
    summary: "Peça um PDF no WhatsApp e a mila monta e salva no seu Google Drive, com o link para abrir e compartilhar.",
    changes: [
      {
        type: "new",
        plan: "all",
        title: "A mila faz PDF",
        description: "Peça a lista dos seus produtos com SKU, a tabela de preços ou um relatório em PDF. A mila monta o arquivo, salva no seu Google Drive e manda o link. O PDF é só seu: abre para você e para quem você compartilhar. Se o Google ainda não estiver conectado, ela manda o link para conectar.",
      },
    ],
  },
  {
    version: "0.6.11",
    date: "2026-10-27",
    title: "Seus arquivos ficam só com você",
    summary: "Tudo o que a mila cria para você como arquivo fica no seu Google ou no seu Notion, e em nenhum outro lugar.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Arquivos só no seu Google ou Notion",
        description: "A mila não usa mais sites de fora para te mandar arquivo. Planilhas e bases ficam no seu Google ou no seu Notion, e ela avisa onde salvou. PDF ainda não sai por aqui: se você pedir, ela oferece o mesmo conteúdo em planilha ou no Notion.",
      },
    ],
  },
  {
    version: "0.6.10",
    date: "2026-10-27",
    title: "Um bom dia é só um bom dia",
    summary: "Quando você só cumprimenta a mila, ela responde e pergunta como pode ajudar, sem começar sozinha uma tarefa que você não pediu.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Cumprimento não dispara tarefa",
        description: "Se você manda só \"bom dia\" ou \"boa tarde\", a mila responde o cumprimento e pergunta como pode ajudar. Se ela tinha te oferecido algo antes, ela pergunta se você quer seguir, em vez de já fazer.",
      },
    ],
  },
  {
    version: "0.6.9",
    date: "2026-10-27",
    title: "A mila responde mais rápido",
    summary: "Em conversas longas, a mila deixou de perder segundos conferindo o histórico antes de cada resposta.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Respostas mais rápidas no WhatsApp",
        description: "A mila responde mais rápido, principalmente em conversas longas, que antes podiam levar quase um minuto para receber resposta.",
      },
    ],
  },
  {
    version: "0.6.8",
    date: "2026-10-27",
    title: "Carrossel, Reels e calendário de posts de volta no Pro",
    summary: "No Plano Pro, a mila volta a montar carrossel slide a slide, roteiro de Reels, planejamento da semana e calendário de posts para o seu Instagram.",
    changes: [
      {
        type: "fix",
        plan: "pro",
        title: "Pedidos de Instagram do Pro atendidos",
        description: "Quando você pede um carrossel slide a slide, um roteiro de Reels, o planejamento da semana ou o calendário de posts, a mila monta o conteúdo. Antes, mesmo no Plano Pro, ela podia responder que esse recurso era do Pro em vez de entregar.",
      },
    ],
  },
  {
    version: "0.6.7",
    date: "2026-10-27",
    title: "Resposta curta quando você se despede",
    summary: "Quando você só agradece ou avisa que vai fazer algo, a mila responde curto, sem aviso de espera e sem puxar outro assunto.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Resposta curta ao seu obrigada",
        description: "Se você agradece, se despede ou diz que vai fazer e depois avisa, a mila responde em uma linha e não manda mais o \"Só um minutinho que já te trago o retorno\".",
      },
    ],
  },
  {
    version: "0.6.6",
    date: "2026-10-27",
    title: "Tela do Google mostra a caixa que precisa marcar",
    summary: "Antes de conectar o Google, a tela avisa para marcar a caixa do Drive, que vem desmarcada na tela do Google.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Aviso para marcar a caixa do Drive",
        description: "Na tela de conexão do Google, a mila avisa para marcar a caixa ao lado do ícone do Drive antes de tocar em Continuar. Sem ela, a mila não consegue criar a sua planilha.",
      },
    ],
  },
  {
    version: "0.6.5",
    date: "2026-10-27",
    title: "A mila responde o seu bom dia",
    summary: "Quando você chega com bom dia, boa tarde ou boa noite, a mila responde com a mesma saudação antes de seguir com o seu pedido.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Bom dia, boa tarde e boa noite de volta",
        description: "Se você cumprimenta a mila com bom dia, boa tarde ou boa noite no WhatsApp, ela responde com a mesma saudação e já segue com o que você pediu.",
      },
    ],
  },
  {
    version: "0.6.4",
    date: "2026-10-27",
    title: "Sessão vencida leva ao login e volta às integrações",
    summary: "Quando a sessão expira nas integrações, a mila leva você ao login e, depois do código, de volta às integrações.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Link das integrações volta às integrações depois do login",
        description: "Se você abrir o link das integrações sem ter entrado, depois do código você chega direto nas integrações, e não na visão geral.",
      },
      {
        type: "fix",
        plan: "all",
        title: "Sessão expirada nas integrações mostra como entrar de novo",
        description: "Quando a sessão expira, as integrações, o botão de desconectar e o catálogo da Meta avisam e levam ao login, em vez de mostrar um erro ou pedir para tentar mais tarde.",
      },
      {
        type: "fix",
        plan: "all",
        title: "Google avisa quando falta a permissão do Drive",
        description: "Se a caixa do Drive ficar desmarcada na tela do Google, a mila avisa na hora o que marcar, em vez de dizer depois, na planilha, que a conexão venceu.",
      },
    ],
  },
  {
    version: "0.6.3",
    date: "2026-10-27",
    title: "Link de conexão leva ao login e volta",
    summary: "Quem abre o link de um conector sem ter entrado no site vai para o login e, depois do código, volta para a tela de conexão.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Conectar o Google pelo link do WhatsApp",
        description: "Se você ainda não entrou no site, o botão de conectar leva ao login e, depois do código, volta para a tela de conexão, em vez de mostrar um erro.",
      },
    ],
  },
  {
    version: "0.6.2",
    date: "2026-10-24",
    internal: true,
    title: "Menu da conta fecha no segundo toque",
    summary: "No Safari e no celular, tocar de novo no avatar fecha o menu da conta, em vez de fechar e reabrir na hora.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Avatar abre e fecha o menu da conta",
        description: "Tocar de novo no avatar fecha o menu da conta.",
      },
    ],
  },
  {
    version: "0.6.1",
    date: "2026-10-24",
    internal: true,
    title: "Dados da loja na mesma largura das outras telas",
    summary: "Os cards de Dados da loja deixam o teto próprio de 860px e ocupam o mesmo container das outras telas, com a borda direita alinhada à da conta no topo.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Cards de Dados da loja na largura da área",
        description: "Os cards ocupam a mesma largura das outras telas, sem sobra à direita no computador.",
      },
    ],
  },
  {
    version: "0.6.0",
    date: "2026-10-24",
    title: "Site da loja em Dados da loja",
    summary: "Agora você pode guardar o endereço do site da sua loja junto com o nome e o Instagram.",
    changes: [
      {
        type: "new",
        plan: "all",
        title: "Site da loja",
        description: "Em Dados da loja, na parte Sobre a loja, informe o endereço do seu site, como sualoja.com.br. Ele fica salvo junto com o nome e o Instagram, e você pode trocar ou apagar quando quiser.",
      },
    ],
  },
  {
    version: "0.5.2",
    date: "2026-10-24",
    internal: true,
    title: "Atualizações só com o que muda o uso e selos de plano iguais",
    summary: "Ajustes de acabamento ficam fora das Atualizações. Nas notas, o tipo fica acima do plano; o Configurar da Meta vira botão ao lado de Sincronizar; no celular, o selo Pro fica junto da marca; página nova abre no topo.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Tipo acima do plano nas notas",
        description: "Novo, Melhoria ou Correção fica sempre acima de Plano Pro ou de Essencial e Pro, com selos de plano no mesmo formato.",
      },
    ],
  },
  {
    version: "0.5.1",
    date: "2026-10-24",
    internal: true,
    title: "Confirmação de desconectar mais fácil de tocar",
    summary: "Ao desconectar uma ferramenta, Cancelar e Desconectar agora têm a mesma altura e, no celular, mais espaço entre eles.",
    changes: [
      {
        type: "fix",
        plan: "all",
        title: "Cancelar e Desconectar com a mesma altura",
        description: "Os botões Cancelar e Desconectar agora têm a mesma altura. No celular, há mais espaço entre eles.",
      },
    ],
  },
  {
    version: "0.5.0",
    date: "2026-10-24",
    title: "Sua área com cara nova, mensagens prontas e atualizações em tela cheia",
    summary: "A área da sua loja ganhou um visual novo, mais claro no computador e no celular: o que fazer agora aparece na visão geral e as novidades abrem em tela cheia.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Visual novo na área da sua loja",
        description: "A área da sua loja ganhou um visual mais limpo e uma navegação reorganizada, adaptada ao computador e ao celular.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Menu novo, no topo e no celular",
        description: "No computador, Visão geral, Dados da loja, Integrações e Meu plano ficam numa barra no topo, e as novidades no sino ao lado. No celular, os mesmos destinos e as Atualizações ficam na barra de baixo.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Visão geral com mensagens prontas e próximos passos",
        description: "Comece uma conversa com a mila num toque: calcular o preço de uma peça, escrever a descrição de uma peça ou ler uma nota de compra. Logo abaixo, os próximos passos dizem de onde vêm, como o plano ou o catálogo da Meta, e levam direto ao lugar certo.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Atualizações em tela cheia no celular",
        description: "No celular, o sino abre as novidades numa tela inteira, fácil de ler e de fechar, e você volta para o mesmo ponto da página.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Dados da loja mais fácil de editar",
        description: "O botão de editar fica no canto de cada bloco, salvar e cancelar ficam no mesmo lugar, e os campos mostram a unidade: %, R$ ou x. Concorrentes no Instagram mostra o mesmo cadeado quando o seu plano não inclui a análise.",
      },
    ],
  },
  {
    version: "0.4.0",
    date: "2026-10-23",
    title: "Planilhas feitas pela mila, nota em PDF no balanço e fatura à mão",
    summary: "Peça uma planilha e a mila monta no seu Google ou no seu Notion. A nota em PDF entra sozinha no balanço, e a fatura em aberto aparece em Meu plano.",
    changes: [
      {
        type: "new",
        plan: "all",
        title: "A mila monta a planilha que você pedir",
        description: "Peça um fluxo de caixa, um controle de encomendas ou de metas e a mila cria a planilha no seu Google Planilhas, com abas, listas de escolha e fórmulas que fazem as contas sozinhas. Ela confere as fórmulas antes de mandar o link e ajusta a mesma planilha quando você pedir.",
      },
      {
        type: "new",
        plan: "all",
        title: "Tabelas sob medida no Notion",
        description: "Para listas e acompanhamento, como encomendas, cobranças ou revendedoras, a mila cria uma tabela dentro da página do Notion que você escolher.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Você escolhe onde salvar no Notion",
        description: "Antes de salvar o calendário de posts, a lista de fornecedores ou uma tabela nova, a mila mostra as páginas do seu Notion e pergunta em qual você quer guardar.",
      },
      {
        type: "new",
        plan: "pro",
        title: "Nota fiscal em PDF e em foto no balanço",
        description: "A nota de compra do mês em PDF entra sozinha no balanço, como o XML. Mandou uma foto da nota? A mila confere a chave e pergunta se registra a compra antes de gravar. A mesma nota nunca conta duas vezes.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Fatura em aberto em Meu plano",
        description: "Se o pagamento do plano atrasar, Meu plano mostra a fatura em aberto com o botão para pagar e até quando o WhatsApp segue funcionando.",
      },
      {
        type: "fix",
        plan: "all",
        title: "Foto da peça na vitrine pelo WhatsApp",
        description: "Mande a foto e diga qual é a peça: a mila guarda a imagem certa na vitrine. Se o nome servir para mais de uma peça, ela pergunta qual antes de trocar a foto.",
      },
    ],
  },
  {
    version: "0.3.0",
    date: "2026-10-22",
    title: "Dados da loja, concorrentes no Instagram e assinatura pela sua área",
    summary: "Veja e edite o que a mila usa nos seus preços, salve seus concorrentes no Instagram e assine o plano sem sair da sua área.",
    changes: [
      {
        type: "new",
        plan: "all",
        title: "Dados da loja num só lugar",
        description: "A nova página Dados da loja mostra a taxa usada no preço, o markup, a embalagem, o banho, o nome, o Instagram e as observações da sua loja. O que você salvar ali a mila usa na hora, e dá para mudar também pelo WhatsApp.",
      },
      {
        type: "new",
        plan: "pro",
        title: "Seus concorrentes no Instagram, salvos",
        description: "Guarde até 3 perfis de concorrentes em Dados da loja ou pelo WhatsApp. A análise do nicho usa esses perfis e sempre diz em quais se baseou.",
      },
      {
        type: "new",
        plan: "pro",
        title: "Leitura do nicho no Instagram",
        description: "Pergunte o que está bombando no ramo e a mila mostra o formato que mais performa nos concorrentes, o post de maior engajamento e as hashtags com o tamanho real de cada uma. São até 4 análises por mês.",
      },
      {
        type: "new",
        plan: "all",
        title: "Assinatura pela sua área",
        description: "Em Meu plano você escolhe o plano e paga no Asaas por Pix, boleto ou cartão. Quando o pagamento cai, o plano entra na hora no WhatsApp e aqui.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Meu plano mostra o que está incluído",
        description: "A lista de cada plano foi revisada para mostrar exatamente o que a mila faz, incluindo a calculadora de custo da peça comprada no bruto.",
      },
    ],
  },
  {
    version: "0.2.1",
    date: "2026-10-20",
    title: "Integrações mais claras e novidades à mão",
    summary: "Conheça as conexões da Mila na página inicial e acompanhe as novidades sem sair da sua área.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Um mapa das ferramentas que você pode conectar",
        description: "A página inicial mostra a Mila no centro das integrações, com conexões animadas e uma descrição do uso de cada ferramenta, como a lista de fornecedores.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Atualizações em um painel lateral",
        description: "O botão Atualizações abre as novidades mais recentes com datas e versões. O histórico completo continua disponível na sua área.",
      },
    ],
  },
  {
    version: "0.2.0",
    date: "2026-10-15",
    title: "Concorrentes da sua região, pesquisa de fornecedores e integrações",
    summary: "A mila agora mapeia concorrentes na sua cidade, levanta fichas de fornecedores e sincroniza catálogo com ERPs e loja virtual.",
    changes: [
      {
        type: "new",
        plan: "all",
        title: "Mapeamento de concorrentes locais no WhatsApp",
        description: "Basta informar a sua cidade e a mila localiza os concorrentes reais de joias e semijoias da sua região, com nomes, endereços e canais de atendimento direto na conversa.",
      },
      {
        type: "new",
        plan: "pro",
        title: "Pesquisa de fornecedores com ficha completa",
        description: "A mila investiga fornecedores na web e levanta dados de banho, milésimos e tempo de garantia para você organizar suas compras e reposições no Notion ou Google Planilhas.",
      },
      {
        type: "improvement",
        plan: "pro",
        title: "Sincronização de catálogo com fotos reais",
        description: "Cadastre e atualize produtos na Nuvemshop e nos ERPs Jueri e Olist/Tiny enviando as fotos diretamente pelo chat do WhatsApp, com cálculo de margem e códigos SKU organizados.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Painel de conexões mais claro por plano",
        description: "Identificação visual imediata das ferramentas disponíveis para a sua loja e dos conectores exclusivos do Plano Pro.",
      },
    ],
  },
  {
    version: "0.1.0",
    date: "2026-10-09",
    title: "Sua loja, com tudo mais fácil de encontrar",
    summary: "Uma atualização na navegação e na organização das integrações.",
    changes: [
      {
        type: "improvement",
        plan: "all",
        title: "Um menu mais simples, no computador e no celular",
        description: "O menu lateral recolhe pelo botão, identifica cada ícone e dá mais destaque ao WhatsApp. As opções da conta ficam no seu perfil, e o menu no celular tem uma abertura mais suave.",
      },
      {
        type: "improvement",
        plan: "all",
        title: "Suas ferramentas, mais fáceis de reconhecer",
        description: "As integrações agora mostram os ícones das ferramentas e estão organizadas por uso. Você pode consultar como seus dados são usados em cada ferramenta, separadamente.",
      },
      {
        type: "new",
        plan: "all",
        title: "Um lugar para acompanhar as atualizações",
        description: "A versão da mila aparece junto de Atualizações no topo da tela. Aqui você encontra a data e o resumo do que mudou em cada versão.",
      },
    ],
  },
];

/** O que a lojista vê: página de Atualizações, sino, visão geral e aviso de não lido. */
export const PUBLIC_RELEASES: readonly Release[] = RELEASES.filter((release) => !release.internal);
export const LATEST_PUBLIC: Release | undefined = PUBLIC_RELEASES[0];

function compareVersions(a: string, b: string) {
  const pa = a.split(".").map(Number), pb = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
  return 0;
}

/**
 * Há novidade não lida quando a última versão vista é anterior à última
 * pública. Comparar por ordem (e não por diferença) evita aviso falso depois
 * de um deploy só de acabamento, inclusive para quem já viu uma versão interna.
 */
export function hasUnreadRelease(lastSeen: string | null) {
  if (!LATEST_PUBLIC) return false;
  if (!lastSeen || !/^\d+\.\d+\.\d+$/.test(lastSeen)) return true;
  return compareVersions(lastSeen, LATEST_PUBLIC.version) < 0;
}

export const RELEASE_PLAN_LABELS: Record<ReleaseChange["plan"], string> = {
  all: "Essencial e Pro",
  pro: "Plano Pro",
};

export const RELEASE_CHANGE_LABELS: Record<ReleaseChange["type"], string> = {
  new: "Novo",
  improvement: "Melhoria",
  fix: "Correção",
};
