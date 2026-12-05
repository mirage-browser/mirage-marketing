// Portuguese (Brazil) copy. Portuguese carries the feature pages, so it translates the site chrome
// and the blocks those pages show; links to other pages lead to their English versions.
import type { LegalDoc } from "../lib/legal.js";
import type { ContentUi } from "./content.js";
import type { DemoStrings } from "./demos.js";
import type { LandingStrings } from "./landing.js";
import type { Strings } from "./strings.js";

export const PT_STRINGS: Pick<Strings, "meta" | "nav" | "footer" | "legal"> = {
  meta: {
    title: "Mirage Browser: navegador antidetect com perfis criptografados de ponta a ponta",
    description:
      "Perfis de navegador isolados para equipes e automação. Sincronização na nuvem com criptografia de ponta a ponta, 10 perfis grátis com todos os recursos, API e MCP para agentes de IA.",
    ogLocale: "pt_BR",
  },
  nav: {
    features: "Recursos",
    pricing: "Preços",
    faq: "Perguntas",
    download: "Download",
    telemetry: "O que o app envia",
    roadmap: "Roadmap",
    support: "Suporte",
    docs: "Documentação",
    docsShort: "Docs",
    security: "Segurança",
    join: "Entrar na lista de espera",
    language: "Idioma",
    languageName: "Português",
    skip: "Pular para o conteúdo",
  },
  footer: {
    tagline: "Navegador antidetect com perfis criptografados de ponta a ponta.",
    legal: "Documentos legais",
    product: "Produto",
    contact: "Contato",
    rights: "Mirage Browser",
    trademarks:
      "Firefox é uma marca registrada da Mozilla Foundation. Outros nomes de produtos são marcas de seus donos. O Mirage Browser não é afiliado nem endossado por eles.",
    draft: "Rascunho",
    version: "Versão",
    updated: "Atualizado",
    draftNote: "Este documento é um rascunho e pode mudar antes do beta público.",
  },
  legal: {
    privacy: "Política de Privacidade",
    aup: "Política de Uso Aceitável",
    terms: "Termos de Serviço",
    refunds: "Política de Reembolso",
    "open-source": "Código aberto",
  } satisfies Record<LegalDoc, string>,
};

export const PT_LANDING: Pick<LandingStrings, "nav" | "demo"> = {
  nav: { main: "Principal", menu: "Menu" },
  demo: {
    label: "Interface do Mirage Browser, mostrada como ilustração",
    sidebar: ["Perfis", "Proxies", "Modelos", "Sincronizador", "Automação", "Agentes", "Gravações", "Equipe"],
    search: "Buscar perfis",
    create: "Criar perfil",
    columns: { state: "Estado", name: "Nome", proxy: "Proxy", sync: "Nuvem" },
    states: { running: "Rodando", stopped: "Parado", syncing: "Sincronizando" },
    encrypted: "Criptografado",
    local: "Só local",
    statusBar: "Os serviços do Mirage estão rodando",
    agentTitle: "Aprovação necessária",
    agentRequest: "O agente quer enviar o formulário de compra em shop.example",
    agentPolicy: "Política “Cuidadosa”: 3 sites permitidos, sem acesso a senhas",
    allow: "Permitir uma vez",
    deny: "Negar",
    approved: "Permitido uma vez e registrado no log do agente",
    denied: "Negado e registrado no log do agente",
    journal: "Log",
    journalRows: ["Abriu shop.example/cart", "Leu a página: 14 itens", "Preencheu o formulário de entrega"],
    syncLeading: "Janela principal",
    syncLeadingTag: "Principal",
    syncOk: "Sincronizado",
    syncPaused: "Pausado: elemento não encontrado",
    syncRepeated: "repetido",
    retry: "Tentar de novo",
    skip: "Pular passo",
    boxTitle: "Gravação da sessão",
    boxStored: "Criptografada, guardada neste computador",
    proxy: {
      check: "Verificar todos",
      checking: "Verificando",
      changeIp: "Trocar IP",
      columns: { name: "Proxy", exit: "IP de saída", ping: "Latência" },
      failed: "Sem resposta",
      hint: "Proxies móveis trocam o IP por um link, sem sair do app.",
    },
    template: {
      title: "Modelo “Lojas UE”",
      fields: [
        ["Sistema", "Windows 11"],
        ["Proxy", "O menos usado com a tag “eu-res”"],
        ["Extensões", "2"],
        ["Pasta", "Lojas"],
      ],
      create: "Criar 3 perfis",
      again: "Criar mais 3",
      created: "Cada perfil novo ganhou seu próprio dispositivo:",
      columns: { name: "Perfil", screen: "Tela", zone: "Fuso horário", gpu: "Gráficos" },
    },
    scenario: {
      title: "Cenário “Verificar status do pedido”",
      steps: [
        "Abrir shop.example/orders",
        "Esperar a lista de pedidos",
        "Ler o status do primeiro pedido",
        "Se for “Atrasado”, enviar um webhook",
        "Fechar a página",
      ],
      run: "Rodar em 3 perfis",
      done: "Pronto: 3 de 3 perfis, sem erros",
      hint: "Montado com blocos ou escrito em JSON. A entrada se move como a de uma pessoa.",
    },
    syncType: "Digite na janela principal",
    syncPlaceholder: "Buscar no catálogo",
    team: {
      title: "Equipe “Lojas”",
      member: "Papel da Ana",
      roles: { admin: "Admin", manager: "Gerente", member: "Membro", viewer: "Leitor" },
      rights: ["Abrir perfis", "Editar perfis e proxies", "Usar senhas salvas", "Convidar pessoas"],
      hint: "O acesso é dado com chaves, não com uma senha compartilhada. O papel decide o que cada um pode fazer.",
      yes: "permitido",
      no: "não permitido",
    },
    boxEvents: [
      "Página aberta",
      "Clique: “Adicionar ao carrinho”",
      "Erro de rede 502",
      "Página aberta",
      "Formulário enviado",
    ],
  },
};

export const PT_CONTENT: Partial<ContentUi> = {
  useCasesTitle: "Para que as equipes usam o Mirage Browser?",
  useCasesDescription:
    "Como agências, lojas online, equipes de QA, equipes de dados e desenvolvedores de agentes de IA trabalham com perfis de navegador separados no Mirage Browser.",
  useCasesLead:
    "Cada página descreve um tipo de trabalho: o problema, como perfis separados o resolvem, o que o plano gratuito cobre e onde estão os limites.",
  blogTitle: "Blog do Mirage Browser",
  blogDescription:
    "Explicações claras sobre perfis de navegador, impressões digitais, proxies e as regras em volta deles, da equipe que faz o Mirage Browser.",
  blogLead:
    "Explicações claras sobre perfis de navegador, impressões digitais e proxies, e sobre as regras em volta deles.",
  published: "Publicado em {date}",
  compareNav: "Comparações",
  useCasesNav: "Casos de uso",
  blogNav: "Blog",
  featuresNav: "Recursos",
  featuresTitle: "O que o Mirage Browser faz?",
  featuresDescription:
    "Cada parte do Mirage Browser em sua própria página: perfis, impressões digitais, proxies, núcleos, sincronizador, cenários, agentes de IA, SDK, CLI, webhooks, Telegram, Docker, sincronização na nuvem, equipes e gravações.",
  featuresLead: "Cada parte do app em sua própria página: o que faz, como usar, com exemplos para copiar.",
  copy: "Copiar",
  copied: "Copiado",
  tryIt: "Experimente aqui",
  tryItNote: "Um modelo funcional da tela do app. Nada é enviado.",
  updated: "Atualizado em {date}",
  cta: "Entrar na lista de espera",
  ctaNote: "O Mirage Browser está em alfa fechado. As versões são enviadas por convite.",
  checkNav: "Teste do navegador",
};

export const PT_DEMOS: DemoStrings = {
  fingerprint: {
    title: "Monte um dispositivo consistente",
    lead: "Escolha onde o proxy sai e em qual sistema o perfil roda. O Mirage reúne valores de um único dispositivo real, e aqui eles ficam ao lado do que o seu navegador diz agora.",
    country: "Saída do proxy",
    os: "Sistema",
    another: "Outro dispositivo",
    columns: { value: "Valor", profile: "Perfil do Mirage", yours: "Seu navegador agora" },
    rows: {
      zone: "Fuso horário",
      language: "Idiomas",
      platform: "Plataforma",
      screen: "Tela",
      gpu: "Gráficos (WebGL)",
      fonts: "Fontes",
    },
    differs: "diferente do país do proxy",
    note: "Os valores do seu navegador são lidos nesta página e não vão a lugar nenhum. Um site os compara do mesmo jeito.",
    countries: {
      DE: "Alemanha",
      GB: "Reino Unido",
      US: "Estados Unidos",
      BR: "Brasil",
      JP: "Japão",
      UA: "Ucrânia",
    },
  },
  policy: {
    title: "Defina os limites de um agente de IA",
    lead: "A política do perfil decide cada passo que um agente dá via MCP. Mude a política e veja o que acontece com os mesmos seis passos.",
    interact: "Pode clicar e digitar",
    domains: "Domínios permitidos",
    otherwise: "Outros domínios",
    classes: "Ações",
    decisions: { allow: "Permitir", ask: "Perguntar", deny: "Negar" },
    classNames: { SEND: "Enviar mensagens", DOWNLOAD: "Baixar arquivos", SPEND: "Pagamentos" },
    always: "sempre pergunta",
    steps: [
      "Ler shop.example/orders",
      "Clicar em “Rastrear pedido” em shop.example",
      "Abrir news.example",
      "Enviar uma mensagem em mail.example",
      "Baixar invoice.pdf de shop.example",
      "Pagar o pedido em shop.example",
    ],
    result: "O que o agente recebe",
    outcome: { allow: "Permitido", ask: "Pergunta a você antes", deny: "Negado" },
    note: "Pagamentos, senhas salvas e concessão de acesso sempre exigem sua aprovação, diga a política o que disser. O agente nunca vê senhas.",
  },
};
