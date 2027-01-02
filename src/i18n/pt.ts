// Portuguese (Brazil) copy. Portuguese carries every page but the legal texts and the waitlist and
// billing pages, which stay in English.
import type { LegalDoc } from "../lib/legal.js";
import type { ContentUi } from "./content.js";
import type { DemoStrings } from "./demos.js";
import type { LandingStrings } from "./landing.js";
import type { Strings, WaitlistPages } from "./strings.js";
import {
  count,
  FREE_CLOUD_PROFILES,
  FREE_PROFILES,
  PACK_GB,
  PACK_PROFILES,
  TRIAL_GB,
  trialDays,
} from "./plan-figures.js";

export const PT_STRINGS: Pick<Strings, "meta" | "nav" | "footer" | "legal"> = {
  meta: {
    title: "Mirage Browser: navegador antidetect com perfis criptografados",
    description: `Perfis de navegador isolados para equipes e automação. Sincronização na nuvem com criptografia de ponta a ponta, ${count("pt", FREE_PROFILES, { one: "perfil grátis", other: "perfis grátis" })} com API e MCP para agentes de IA.`,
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
    downloadFree: "Baixar grátis",
    language: "Idioma",
    languageName: "Português",
    skip: "Pular para o conteúdo",
  },
  footer: {
    tagline:
      "Navegador multiperfil para equipes: perfis isolados, criptografia de ponta a ponta e automação controlada.",
    telegram: "Novidades e chat no Telegram",
    about: "Sobre o projeto",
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
    consentText:
      "Este site conta as visitas sem cookies. Podemos usar também o Google Analytics, que instala cookies, para ver como o site é usado?",
    consentAllow: "Permitir",
    consentDeny: "Não, obrigado",
    consentSettings: "Configurações de cookies",
  },
  legal: {
    privacy: "Política de Privacidade",
    aup: "Política de Uso Aceitável",
    terms: "Termos de Serviço",
    refunds: "Política de Reembolso",
    dpa: "Adendo de Processamento de Dados",
    "open-source": "Código aberto",
  } satisfies Record<LegalDoc, string>,
};

export const PT_LANDING: Pick<LandingStrings, "nav" | "tour"> = {
  nav: { main: "Principal", menu: "Menu" },
  tour: {
    label: "Telas do aplicativo Mirage Browser",
    note: "Telas da versão atual com dados de demonstração, não uma maquete.",
    theme: { label: "Tema do aplicativo", dark: "Escuro", light: "Claro" },
    kicker: "Dentro do aplicativo",
    title: "É aqui que você vai trabalhar",
    lead: "Telas reais da versão atual. Nomes, proxies e endereços são dados de demonstração.",
    screens: {
      profiles: {
        title: "Perfis",
        text: "Cada perfil é um navegador separado: pastas, tags, status, o proxy com o país de saída e uma nota de consistência.",
      },
      editor: {
        title: "Editor de perfil",
        text: "Tudo sobre o perfil em uma tela: nome, pasta, status, tags, notas e páginas iniciais, ao lado do que os sites vão ver.",
      },
      fingerprint: {
        title: "Impressão digital",
        text: "O dispositivo vem de uma base de dispositivos reais, então user agent, plataforma, tela, threads de CPU e gráficos combinam entre si.",
      },
      proxies: {
        title: "Proxies",
        text: "Cole uma lista em qualquer formato comum: o Mirage testa cada proxy e mostra a cidade de saída, o tipo de IP e a latência.",
      },
      bulk: {
        title: "Ações em massa",
        text: "Selecione perfis e aja em todos de uma vez: iniciar, parar, mover, trocar o proxy, marcar ou excluir.",
      },
      scenarios: {
        title: "Cenários",
        text: "Cenários sem código abrem páginas, preenchem campos, leem valores e repetem passos em qualquer perfil.",
      },
      agents: {
        title: "Agentes de IA",
        text: "Agentes de IA só usam perfis com uma política, e pagamentos, senhas e concessão de acesso sempre esperam por você.",
      },
    },
    rows: [
      {
        title: "Centenas de perfis em uma tabela",
        text: "Pastas, tags, status e favoritos separam clientes e projetos. A coluna de proxy mostra o país de saída, e a nota de consistência avisa antes que um site perceba uma incoerência.",
      },
      {
        title: "Impressão digital de um dispositivo real",
        text: "O Mirage usa um dispositivo gravado, então user agent, plataforma, tela e gráficos concordam entre si. Fuso horário e idioma seguem a saída do proxy, e o resumo à direita mostra o que um site verá.",
      },
      {
        title: "Proxies testados antes de abrir",
        text: "Cole proxies HTTP ou SOCKS5 uma vez. Cada um é testado quanto a latência, IP de saída, cidade e tipo, e a lista mostra quantos perfis o usam.",
      },
      {
        title: "Rotina vira cenário",
        text: "Grave os passos ou monte-os sem código, rode em um perfil ou em muitos, e também pela API, pela CLI ou pelo SDK.",
      },
      {
        title: "Agentes de IA com as suas regras",
        text: "Claude, Cursor e outros clientes MCP só trabalham nos perfis que você permitiu. Gastar dinheiro, digitar senhas e conceder acesso sempre esperam a sua resposta.",
      },
      {
        title: "Uma ação para muitos perfis",
        text: "Selecione quantos perfis quiser para iniciar, parar, mover para uma pasta, trocar o proxy ou marcá-los em um passo.",
      },
    ],
    alt: {
      profiles: "Mirage Browser: a lista de perfis com pastas, tags, proxies e notas de consistência",
      editor: "Mirage Browser: o editor de perfil",
      fingerprint: "Mirage Browser: a aba de impressão digital de um perfil",
      editorProxy: "Mirage Browser: a aba de proxy de um perfil com o local que o perfil vai declarar",
      proxies: "Mirage Browser: a lista de proxies com local, tipo de IP e estado",
      bulk: "Mirage Browser: três perfis selecionados e a barra de ações em massa",
      scenarios: "Mirage Browser: a lista de cenários",
      api: "Mirage Browser: a API local e as chaves de API",
      agents: "Mirage Browser: políticas de agentes para cada perfil",
      templates: "Mirage Browser: modelos de perfil",
      palette: "Mirage Browser: a paleta de comandos",
      integrations: "Mirage Browser: webhooks e o bot do Telegram",
      quickstart: "Mirage Browser: o início rápido para CLI, TypeScript e Python",
      recordings: "Mirage Browser: configurações de gravação",
    },
  },
};

export const PT_CONTENT: Partial<ContentUi> = {
  check: {
    noscript: "Este teste lê valores com JavaScript. Ative-o nesta página para ver o resultado.",
    summaryTitle: "Os valores batem?",
    tzRow: "Fuso horário do navegador e fuso horário do endereço IP",
    rtcRow: "Endereço público do WebRTC e endereço IP",
    reading: "Lendo…",
    match: "Batem",
    mismatch: "Diferem",
    unknown: "Dados insuficientes",
    runAgain: "Verificar de novo",
    learnMore: "Saiba mais",
    unavailable: "Indisponível neste navegador",
    ipUnavailable: "Não foi possível obter o endereço. Tente mais tarde.",
    ipZone: "fuso horário {zone}",
    fontsFound: "{n} fontes da lista de teste",
    cores: "{n} núcleos de processador",
    memory: "cerca de {n} GB de memória",
    hash: "hash",
    rtcNone: "O WebRTC não retornou endereços",
    rtcPublic: "público",
    rtcLocal: "local",
    dnsNone: "Nenhum resolver chegou ao nosso servidor DNS a tempo. Execute a verificação de novo.",
  },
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
  blogAll: "Todos os temas",
  blogRss: "Feed RSS",
  changelogNav: "Novidades",
  changelogTitle: "Novidades do Mirage Browser",
  changelogDescription:
    "Um resumo mensal do que mudou no Mirage Browser: novos recursos, correções e o estado dos núcleos do navegador.",
  changelogLead: "Um resumo por mês do que mudou no app. Os números de versão começam com o beta público.",
  coreStatus: {
    title: "Núcleo do navegador",
    core: "Núcleo baseado no Firefox",
    stable: "Firefox estável atual",
    released: "Firefox {major}, lançado em {date}",
    releasesBehind: "Versões do Firefox de atraso",
    daysBetween: "Dias entre os dois lançamentos",
    noVersion:
      "Não foi possível ler a versão do núcleo no nosso servidor de atualizações quando esta página foi gerada.",
    noGap:
      "Não foi possível ler as datas de lançamento do Firefox na Mozilla quando esta página foi gerada, por isso o atraso não é mostrado.",
    checked:
      "A versão do núcleo vem do nosso servidor de atualizações; as versões e datas do Firefox vêm da Mozilla. Verificado em {date}.",
  },
  blogRelated: "Leia também",
  blogFilterLabel: "Filtrar artigos por tema",
  blogClusters: {
    fingerprints: {
      title: "Impressões digitais e sinais do navegador",
      lead: "O que os sites leem de Canvas, WebGL, fontes, áudio, TLS e cabeçalhos, e por que a consistência importa.",
      cta: "Verifique os sinais do seu navegador",
    },
    proxies: {
      title: "Proxies, DNS e vazamentos de rede",
      lead: "Protocolos, tipos de IP, vazamentos de WebRTC, DNS e IPv6, e como testar um proxy antes de abrir um perfil.",
      cta: "Veja como o Mirage testa e isola proxies",
    },
    "ai-agents": {
      title: "Agentes de IA e MCP",
      lead: "Conecte Claude, Cursor ou Codex a perfis isolados com domínios permitidos, aprovações e registro completo.",
      cta: "Explorar agentes de IA e MCP",
    },
    automation: {
      title: "Automação, Docker e QA",
      lead: "Playwright, WebDriver BiDi, contêineres, webhooks, depuração com HAR e testes geográficos reproduzíveis.",
      cta: "Explorar a API local, o SDK e a CLI",
    },
    "security-teams": {
      title: "Segurança, criptografia e equipes",
      lead: "Sincronização com criptografia de ponta a ponta, papéis, remoção de acessos, extensões e base legal.",
      cta: "Ler a arquitetura de segurança",
    },
    choosing: {
      title: "Arquitetura, migração e escolha",
      lead: "Núcleos Firefox e Chromium, atualizações de versão, sincronizador de janelas e transferência de perfis.",
      cta: "Comparar navegadores antidetect",
    },
  },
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
  inApp: "No app",
  inAppNote: "Telas da versão atual com dados de demonstração, não um mock-up.",
  updated: "Atualizado em {date}",
  cta: "Entrar na lista de espera",
  ctaNote: "O Mirage Browser está em desenvolvimento. O alfa fechado abre primeiro para a lista de espera.",
  packagesNote:
    "O SDK, a linha de comando e a imagem Docker do Mirage ainda não foram publicados: não estão no npm, no PyPI nem no registro de imagens. O código desta página mostra como vão funcionar.",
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

/** The main pages, the roadmap and the telemetry list in Portuguese. */
export const PT_MAIN: Omit<Strings, "meta" | "nav" | "footer" | "legal" | "pages"> = {
  hero: {
    badge: "Em desenvolvimento · alfa fechado em breve",
    title: "Navegador antidetect para centenas de perfis. Chaves só com você.",
    agentQa:
      "Seu agente de IA ajuda a testar seu próprio produto. Você decide quais sites ele pode visitar e o que pode fazer, e confere o resultado em uma captura de tela.",
    agentGuide: "Como supervisionar um agente no navegador",
    lead: `O Mirage Browser é um navegador antidetect para equipes e automação: perfis isolados em um núcleo baseado no Firefox, sincronização na nuvem com criptografia de ponta a ponta, um plano gratuito com ${count("pt", FREE_PROFILES, { one: "perfil", other: "perfis" })}, e API e servidor MCP para agentes de IA desde o primeiro dia.`,
    primary: "Entrar na lista de espera",
    secondary: "Ver preços",
    note: "Primeiro macOS e Linux, Windows depois. Basta um email para se inscrever.",
  },
  features: {
    title: "Feito para equipes que cuidam de muitos clientes, lojas e projetos",
    items: [
      {
        title: "Não conseguimos ler seus perfis",
        text: "Cookies, impressões digitais, proxies e notas são criptografados no seu dispositivo antes de chegar à nuvem. Nossos servidores guardam texto cifrado e nunca têm as chaves.",
      },
      {
        title: "Um plano gratuito em que dá para trabalhar",
        text: `${count("pt", FREE_PROFILES, { one: "perfil", other: "perfis" })}, ${FREE_CLOUD_PROFILES} deles na nuvem, a API e o MCP. Você paga pela escala, não por recursos básicos.`,
      },
      {
        title: "Automação desde o primeiro dia",
        text: "Local API, Playwright, SDK e CLI em todos os planos. Abra, controle e feche perfis pelos seus próprios scripts.",
      },
      {
        title: "Agentes de IA com limites",
        text: "Conecte agentes pelo MCP com uma política por perfil: sites permitidos, ações que precisam da sua aprovação e nenhum acesso a senhas.",
      },
      {
        title: "Sincronizador no nível do motor",
        text: "Repita as ações de uma janela em dezenas de perfis, embutido no núcleo do navegador e não acoplado como extensão.",
      },
      {
        title: "Gravador de sessões Caixa-preta",
        text: "Veja depois o que aconteceu em um perfil: um registro criptografado de páginas, cliques e erros de rede, guardado onde você escolher.",
      },
    ],
  },
  how: {
    title: "Da instalação a um perfil funcionando em um minuto",
    steps: [
      {
        title: "Instale, sem precisar de conta",
        text: "O Mirage funciona offline desde a primeira abertura. Perfis locais nunca saem do seu computador.",
      },
      {
        title: "Crie e abra um perfil",
        text: "Escolha um modelo ou use a impressão digital gerada: tela, fontes, WebGL e fuso horário combinam entre si e com o seu proxy.",
      },
      {
        title: "Adicione a nuvem quando precisar",
        text: "Entre na conta para sincronizar perfis entre computadores e compartilhá-los com a equipe. Antes, eles são criptografados no seu dispositivo.",
      },
    ],
  },
  who: {
    title: "Feito para",
    items: [
      {
        title: "Agências",
        text: "Contas de clientes separadas, papéis por pasta, perfis compartilhados sem passar senhas de mão em mão.",
      },
      {
        title: "E-commerce e marketplaces",
        text: "Um navegador estável e separado para cada loja e conta de vendedor.",
      },
      {
        title: "Marketing de afiliados e compra de mídia",
        text: "Campanhas de cada cliente separadas, um proxy por perfil e o sincronizador para o trabalho repetido.",
      },
      {
        title: "Automação e agentes de IA",
        text: "Playwright, SDK, CLI e MCP, com políticas que mantêm os agentes dentro dos limites que você define.",
      },
      {
        title: "Testes e QA",
        text: "Veja um site como o veem visitantes de outros dispositivos, idiomas e regiões.",
      },
    ],
  },
  compare: {
    title: "Mais barato para equipes, sem letras miúdas",
    lead: "Exemplo: 100 perfis na nuvem para uma equipe de três pessoas, por mês.",
    product: "Produto",
    price: "Preço por mês",
    mirage: [
      "Mirage Browser",
      "US$ 12 (Pro + um complemento) ou US$ 29 (Team: 300 perfis, 3 lugares incluídos)",
    ],
    note: "Os preços dos concorrentes vêm das páginas públicas de preços de dezembro de 2026 e podem mudar.",
  },
  pricing: {
    title: "Preços",
    metaDescription: `Planos e limites do Mirage Browser: plano gratuito com ${count("pt", FREE_PROFILES, { one: "perfil", other: "perfis" })}, Pro com perfis ilimitados, Team e Agency, lugares, complementos, pagamento em cripto.`,
    lead: `O Free cobre ${count("pt", FREE_PROFILES, { one: "perfil", other: "perfis" })} e tudo o que você precisa para trabalhar por conta própria. Você paga pela escala: mais perfis, nuvem, pessoas e navegadores em paralelo. Preços preliminares; serão fixados antes do beta público.`,
    perMonth: "/ mês",
    yearly: "cobrança anual",
    onRequest: "Sob consulta",
    rows: {
      profiles: "Perfis, locais e na nuvem",
      cloud: "dos quais na nuvem (E2E)",
      members: "Lugares incluídos",
      creations: "Novos perfis por mês",
      workspaces: "Espaços de trabalho",
      api: "Navegadores API/MCP em paralelo",
      storage: "Armazenamento na nuvem",
      syncUpload: "Envio de sincronização por mês",
      maxProfile: "Maior perfil na nuvem",
      syncWindows: "Janelas sincronizadas",
      trash: "A lixeira guarda perfis excluídos",
      roles: "Papéis e permissões personalizados",
    },
    unlimited: "Ilimitado",
    days: "{n} dias",
    yes: "Sim",
    no: "Não",
    trial: `Com o email confirmado, ative o Team por ${trialDays("pt")} em Configurações → Plano e pagamento: uma vez por endereço e sem cartão. Durante o teste a nuvem guarda ${TRIAL_GB} GB, como no Pro.`,
    allLimits: "Todos os limites, complementos e pagamento",
    addonsTitle: "Complementos",
    addonsLead: "Aumente a capacidade de um plano pago sem passar para o próximo.",
    addon: "Complemento",
    addonPrice: "Preço",
    addonPlans: "Planos",
    addons: {
      cloud_profiles_50: `+${count("pt", PACK_PROFILES, { one: "perfil na nuvem", other: "perfis na nuvem" })} e +${PACK_GB} GB de armazenamento`,
      api_browsers_50: "+50 navegadores API/MCP em paralelo",
      workspace_1: "+1 espaço de trabalho de equipe",
      seat_1: "+1 lugar (uma pessoa em todos os seus espaços de equipe)",
    },
    addonCap: "Até {n} no {plan}: com {n}, o {next} já sai mais barato.",
    limitsTitle: "Todos os limites por plano",
    payForTitle: "O que você paga",
    payForLead:
      "O Free inclui tudo o que você precisa para trabalhar por conta própria. Os planos pagos dão espaço para crescer, e o Team acrescenta pessoas e papéis próprios.",
    payFor: [
      {
        title: "Perfis",
        text: "O Free comporta {free} perfis. Os planos pagos não limitam os perfis guardados no seu computador.",
      },
      {
        title: "Nuvem",
        text: "Um perfil na nuvem tem criptografia de ponta a ponta e é sincronizado entre seus dispositivos e sua equipe. Os planos mudam em quantos perfis na nuvem e quantos gigabytes cabem.",
      },
      {
        title: "Pessoas",
        text: "Um assento é uma pessoa em todos os seus espaços de equipe, em até {devices} dispositivos ao mesmo tempo. Assentos extras são um complemento.",
      },
      {
        title: "Automação",
        text: "Navegadores em paralelo que a API, o SDK, o Playwright ou um agente de IA via MCP podem abrir ao mesmo tempo.",
      },
    ],
    freeAll:
      "Em todos os planos: API local, SDK, CLI, Playwright, MCP, o sincronizador de janelas, modelos, extensões, a autoverificação, a importação de outros navegadores e o assistente com a sua própria chave de IA.",
    groups: {
      profiles: "Perfis",
      cloud: "Nuvem",
      team: "Equipe",
      automation: "Automação",
      history: "Histórico",
    },
    payTitle: "Como funciona o pagamento",
    steps: [
      {
        title: "Comece grátis",
        text: "Toda conta nova começa no Free. Quando quiser, ative {trial} dias de Team no app, sem cartão. Quando terminarem, a conta volta sozinha para o Free e nada é cobrado.",
      },
      {
        title: "Escolha um plano no aplicativo",
        text: "Em Configurações → Plano e pagamento escolha um plano, um ano ou 3 meses e complementos. Você precisa de uma conta Mirage com o email confirmado.",
      },
      {
        title: "Pague em cripto",
        text: "O pagamento passa pela NOWPayments em USDT ou outra moeda. O plano é ativado quando a rede confirma o pagamento, normalmente em até 30 minutos. Pagamento com cartão vem depois.",
      },
      {
        title: "Renove quando quiser",
        text: "Um plano não renova sozinho, a menos que você ative a renovação pelo saldo do Mirage. Enviamos lembretes a partir de {reminder} dias antes do fim. Pague de novo e o novo período começa onde o atual termina.",
      },
      {
        title: "Mude de plano",
        text: "Uma subida começa na hora e você paga o novo preço menos a parte não usada do período atual. Uma descida começa quando o período pago termina.",
      },
      {
        title: "Se você não pagar",
        text: "Depois do fim você mantém o plano por mais {grace} dias. Então a conta passa para o Free: nada é apagado de imediato, e os perfis na nuvem acima do novo limite podem ser baixados por {overlimit} dias.",
      },
    ],
    card: {
      choose: {
        title: "Escolha um plano no aplicativo",
        text: "Em Configurações → Plano e pagamento escolha um plano, complementos e o período: um mês ou um ano no cartão, 3 meses ou um ano em cripto. Você precisa de uma conta Mirage com o email confirmado.",
      },
      pay: {
        title: "Pague no cartão ou em cripto",
        text: "Pagamentos com cartão passam pela Paddle, que vende o plano como merchant of record: ela soma o imposto sobre vendas ou o IVA do seu país e envia o recibo por email. Cripto passa pela NOWPayments em USDT ou outra moeda e conta quando a rede confirma o pagamento, normalmente em até 30 minutos.",
      },
      extend: {
        title: "Renovação",
        text: "Um plano pago no cartão renova sozinho no fim de cada período até você desligar a renovação no aplicativo; no portal do cliente da Paddle você troca o cartão e baixa as faturas. Um plano pago em cripto só renova pelo saldo do Mirage, se você ativar; enviamos lembretes a partir de {reminder} dias antes do fim.",
      },
      refundsText:
        "O primeiro pagamento é reembolsado em até 14 dias: no cartão de onde veio, ou em USDT menos a taxa da rede. Detalhes na",
    },
    payStatus: "Os pagamentos abrem com o beta público. Até lá nada é cobrado.",
    refunds: "Política de Reembolso",
    refundsText:
      "O primeiro pagamento é reembolsado em até 14 dias, em USDT menos a taxa da rede. Detalhes na",
  },
  faq: {
    title: "Perguntas",
    items: [
      {
        q: "Isso é legal?",
        a: "Sim. Gerenciar várias contas, testar sites e proteger sua privacidade são atividades legítimas. Fraude, invasão de contas, spam e outros abusos são proibidos pela nossa Política de Uso Aceitável, e encerramos contas que a violam.",
      },
      {
        q: "Qual motor de navegador o Mirage usa?",
        a: "O núcleo principal é baseado no Firefox, construído sobre o projeto open source Camoucat (antes Camoufox), que altera os valores da impressão digital dentro do motor e não com scripts na página. Um núcleo Chromium construído do mesmo jeito está em desenvolvimento.",
      },
      {
        q: "Vocês veem o que eu faço nos perfis?",
        a: "Não. O tráfego de navegação vai direto ou pelo seu proxy, nunca por nós, e os perfis na nuvem são criptografados de ponta a ponta. Os relatórios de falha só são enviados se você ligá-los e, antes do envio, são limpos de endereços, caminhos e dados de proxy no seu dispositivo.",
      },
      {
        q: "Preciso de uma conta?",
        a: "Não. O app funciona totalmente offline com perfis locais. A conta só é necessária para a sincronização na nuvem e equipes.",
      },
      {
        q: "Posso migrar do Dolphin ou de outro navegador?",
        a: "Sim. O Mirage traz perfis do Dolphin Anty e do AdsPower com proxies, cookies, pastas e tags, e mostra antes o que muda quando o motor é diferente.",
      },
      {
        q: "Quando posso experimentar?",
        a: "O alfa fechado abre primeiro para quem está na lista de espera. Inscreva-se e enviaremos um convite por email.",
      },
    ],
  },
  waitlist: {
    title: "Entrar na lista de espera",
    lead: "Os convites para o alfa vão primeiro para a lista de espera. Um email de confirmação e depois só novidades do lançamento. Cancele quando quiser.",
    email: "Email",
    emailPlaceholder: "voce@exemplo.com",
    useCase: "Para que você vai usar o Mirage? (opcional)",
    useCaseNone: "Prefiro não dizer",
    useCases: {
      agency: "Agência: contas de clientes",
      ecommerce: "E-commerce e marketplaces",
      affiliate: "Marketing de afiliados e compra de mídia",
      automation: "Automação e agentes de IA",
      privacy: "Privacidade",
      qa: "Testes e QA",
      other: "Outra coisa",
    },
    submit: "Entrar",
    sending: "Enviando…",
    share: "Enviar o link a um amigo",
    shareCopied: "Link copiado",
    consent: "Ao se inscrever, você concorda em receber emails sobre o Mirage Browser. Veja a",
    privacyLink: "Política de Privacidade",
    platform: "Para qual sistema você precisa da versão?",
    platforms: {
      macos: {
        name: "macOS",
        requirement: "12 ou mais recente, Apple silicon e Intel",
        note: "Versão alfa para macOS como DMG. O link e o checksum SHA-256 vêm com o convite.",
      },
      linux: {
        name: "Linux",
        requirement: "Ubuntu 22.04 ou mais recente, x64",
        note: "Versão alfa para Linux como AppImage ou DEB. O link e o checksum SHA-256 vêm com o convite.",
      },
      windows: {
        name: "Windows",
        requirement: "10 e 11, x64 · depois",
        note: "O Windows vem depois do macOS e do Linux, quando a versão estiver assinada. Avisaremos por email quando estiver pronta; ainda não há nada para instalar.",
      },
    },
    success: "Confira sua caixa de entrada: enviamos um link de confirmação.",
    errors: {
      invalid: "Esse endereço de email não parece correto.",
      bot: "A verificação anti-bot falhou. Recarregue a página e tente de novo.",
      check_again: "A verificação anti-bot falhou. Refaça-a acima do botão e envie de novo.",
      check_first:
        "Falta um passo: conclua a verificação anti-bot acima do botão. Depois o formulário é enviado sozinho.",
      check_blocked:
        "A verificação anti-bot não terminou. Se ela não se repetir sozinha, desative o bloqueador nesta página e recarregue-a, ou escreva para {contact}.",
      mail_failed: "Não conseguimos enviar o email. Tente de novo em alguns minutos.",
      not_configured: "A lista de espera abre muito em breve. Volte em um ou dois dias.",
      network: "Erro de rede. Tente de novo.",
    },
  },
  support: {
    title: "Suporte",
    metaDescription:
      "Como obter ajuda com o Mirage Browser: central de ajuda, email de suporte, chat da comunidade e prazos de resposta.",
    lead: "A maioria das respostas está na central de ajuda. Se a sua não estiver, escreva para nós: um email com os detalhes abaixo geralmente recebe resposta de uma vez.",
    helpTitle: "Central de ajuda",
    helpText: "Problemas na inicialização, falsos positivos de antivírus, onde seus dados ficam guardados.",
    commonTitle: "Problemas comuns (em inglês)",
    helpLink: "Abrir a central de ajuda",
    channelsTitle: "Canais e prazos de resposta",
    channel: "Canal",
    who: "Para",
    response: "Resposta",
    rows: {
      email: ["Email de suporte", "Todos", "1 dia útil no Pro e acima, 3 dias úteis no Free"],
      chat: ["Chat da comunidade no Telegram", "Todos", "Sem garantia: a comunidade e a equipe respondem"],
    },
    write: "Escrever ao suporte",
    includeTitle: "O que incluir",
    include: [
      "A versão do app e o seu sistema operacional. Eles são preenchidos quando você abre esta página pelo app.",
      "O que você fez, o que esperava e o que aconteceu.",
      "O texto exato do erro ou uma captura de tela, com email, proxy e nomes de contas ocultos.",
    ],
    never:
      "O suporte nunca pede suas senhas, cookies, logins de proxy ou chave de recuperação. Não os envie a ninguém que peça em nosso nome.",
    otherTitle: "Outros pedidos",
    privacy: "Seus dados pessoais: acesso, exportação, exclusão",
    abuse: "Denunciar abuso do Mirage Browser",
  },
  roadmap: {
    title: "Roteiro",
    metaDescription:
      "O que estamos construindo no Mirage Browser e o que vem depois. Vote nos recursos de que você precisa primeiro.",
    lead: "O que já está pronto, no que estamos trabalhando agora e o que estamos avaliando. A etiqueta de cada cartão mostra para qual versão o recurso está previsto. Vote no que você precisa primeiro: isso muda a nossa ordem de trabalho.",
    statuses: {
      built: "Pronto",
      in_progress: "Em andamento",
      planned: "Planejado",
      considering: "Em avaliação",
      shipped: "Lançado",
    },
    stages: { alpha: "Alfa", beta: "Beta", v1: "1.0", later: "Depois" },
    builtNote:
      "O trabalho está concluído, mas ainda não há download público. Cada recurso estará disponível até a versão indicada na etiqueta.",
    shippedEmpty: "Nada aqui ainda: os primeiros recursos chegam com o alfa fechado.",
    vote: "Votar",
    voted: "Votado",
    votesLabel: "votos",
    signInTitle: "Confirme seu email para votar",
    signInText:
      "Um email com um link, uma vez por dispositivo. Guardamos só um código irreversível do seu endereço, então o mesmo email conta uma vez.",
    signInSubmit: "Enviar link",
    signInSuccess: "Confira sua caixa de entrada: abra o link do nosso email neste dispositivo para votar.",
    signedIn: "Você pode votar neste dispositivo.",
    forget: "Esquecer meus dados",
    forgotten: "Seus votos e o registro sobre você foram apagados.",
    suggest: "Falta algo? Escreva para",
    errors: {
      invalid: "Esse endereço de email não parece correto.",
      bot: "A verificação anti-bot falhou. Recarregue a página e tente de novo.",
      mail_failed: "Não conseguimos enviar o email. Tente de novo em alguns minutos.",
      not_configured: "A votação abre junto com a lista de espera. Volte em breve.",
      network: "Erro de rede. Tente de novo.",
      expired: "Este link expirou. Peça um novo abaixo.",
      session: "Este dispositivo não está mais conectado. Peça um novo link abaixo.",
    },
  },
  download: {
    betaLead:
      "O Mirage Browser está em beta aberto. Baixe grátis para o seu sistema e confira o checksum SHA-256 antes de instalar.",
    stableLead:
      "Baixe o Mirage Browser grátis para o seu sistema e confira o checksum SHA-256 antes de instalar.",
    version: "Versão",
    checksums: "Checksums SHA-256 de todos os arquivos",
    yours: "Seu sistema",
    platforms: { windows: "Windows", macos: "macOS", linux: "Linux (x64)", "linux-arm64": "Linux (ARM64)" },
    title: "Baixar",
    metaDescription:
      "Mirage Browser para macOS e Linux, Windows depois: quando será possível baixar, sistemas suportados e como verificar uma versão.",
    lead: "Ainda não há download público. O Mirage Browser está em desenvolvimento. O alfa fechado ainda não começou: ele abre para macOS e Linux, e quem está na lista de espera recebe os convites primeiro. O Windows vem quando a versão estiver assinada. Os downloads públicos abrem com o beta.",
    systems: "Sistemas suportados",
    systemsList: [
      "macOS 12 ou mais recente (Apple silicon e Intel): com o alfa fechado",
      "Ubuntu 22.04 ou mais recente e outros Linux modernos (x64): com o alfa fechado",
      "Windows 10 e 11 (x64): depois",
    ],
    warningsTitle: "Por que seu sistema pode avisar",
    warnings: [
      {
        title: "macOS",
        text: "As versões de lançamento serão assinadas com Developer ID e notarizadas pela Apple, então abrem normalmente. Versões alfa iniciais podem não ser assinadas: na primeira vez, clique com o botão direito no app e escolha Abrir.",
      },
      {
        title: "Alertas de antivírus",
        text: "Navegadores antidetect mudam como o navegador se apresenta, e alguns antivírus marcam isso por heurística. Baixe só deste site ou dos links dos nossos emails e compare o checksum SHA-256.",
      },
      {
        title: "Windows SmartScreen, quando a versão para Windows chegar",
        text: "Apps novos para Windows começam sem reputação no SmartScreen, mesmo assinados. Se aparecer “O Windows protegeu o computador”, confira se o editor corresponde ao nome nesta página e escolha Mais informações → Executar assim mesmo.",
      },
    ],
    guidesTitle: "Guias de instalação (em inglês)",
    verifyTitle: "Verifique o download",
    verifyText:
      "Cada versão vem com o seu checksum SHA-256. No macOS e no Linux rode shasum -a 256 <arquivo> e compare o resultado.",
  },
  telemetry: {
    title: "O que o app envia",
    metaDescription:
      "A lista completa do que o Mirage Browser envia: relatórios de erro e análise de produto, ambos opcionais, gerada a partir do código.",
    lead: "O Mirage envia dois tipos de dados, e você controla os dois em Configurações → Privacidade. Esta lista é gerada a partir do código que valida cada evento, então está sempre completa.",
    crashTitle: "Relatórios de erro: só se você ligá-los",
    crashText:
      "Quando o app trava ou encontra um erro, ele envia o tipo e a mensagem do erro, o stack trace do nosso próprio código, a versão do app, o sistema e a arquitetura e um id aleatório da instalação. Antes de enviar, o app troca por *** endereços web, caminhos de arquivos na sua pasta pessoal, endereços IP, credenciais de proxy, emails e tokens longos. Nenhum dump de memória é enviado.",
    analyticsTitle: "Análise de produto: só se você concordar",
    analyticsText:
      "Se você ligar a análise, o app envia os eventos abaixo em lotes, com a versão do app, a plataforma, o canal de atualização, o plano e o id aleatório da instalação. Os horários são arredondados para baixo até a hora. Os eventos não têm texto livre nem identificadores de perfis, sites ou contas.",
    event: "Evento",
    meaning: "O que significa",
    props: "Propriedades",
    none: "nenhuma",
    events: {
      "app.first_run": "O app foi aberto pela primeira vez após a instalação.",
      "app.started": "O app foi iniciado.",
      "profile.created":
        "Perfis foram criados, e como: rápido, personalizado, a partir de modelo, por importação ou em lote; a quantidade é uma faixa.",
      "profile.launched": "Um perfil foi aberto, e com qual núcleo de navegador.",
      "core.launch_failed":
        "O núcleo do navegador não iniciou, e o motivo geral. Serve para parar a distribuição de uma atualização ruim.",
      "account.signed_in": "Alguém entrou em uma conta Mirage no app.",
      "cloud.enabled": "A sincronização na nuvem foi ligada.",
      "plan.changed": "O plano mudou de um nível para outro.",
      "automation.used": "A automação foi usada: Local API, SDK, CLI ou MCP.",
      "app.recovered":
        "Depois de uma falha do app inteiro, o usuário respondeu à janela de recuperação: quantos perfis estavam abertos (uma faixa) e se nenhum, alguns ou todos foram reabertos.",
      "onboarding.source":
        "A resposta na primeira execução sobre de qual navegador você está vindo, ou se está começando do zero: uma das opções da lista, nunca texto livre.",
      "onboarding.step":
        "Uma etapa concluída da primeira execução (política, nuvem, origem, primeiro perfil, pronto) e a escolha feita nela, como “depois” para a sincronização na nuvem ou “iniciado” para o primeiro perfil: só valores da lista, nunca texto livre.",
      "update.installed": "Uma atualização do app foi instalada pelo canal estável ou beta.",
    },
  },
  security: {
    title: "Segurança: o que podemos e não podemos ver",
    metaDescription:
      "Como o Mirage Browser criptografa perfis no seu dispositivo, o que nossos servidores veem, quem guarda as chaves e o que acontece se você perdê-las.",
    lead: "O Mirage foi feito para que uma invasão dos nossos servidores, ou um pedido feito a nós, não exponha seus perfis. Veja exatamente o que sai do seu computador, em que forma e quem pode ler.",
    tableTitle: "Para onde vão seus dados",
    data: "Dados",
    leaves: "Sai do seu computador",
    form: "Em que forma",
    reader: "Quem pode ler",
    rows: [
      [
        "Nomes de perfis, tags, notas",
        "Só perfis na nuvem",
        "Criptografados no seu dispositivo",
        "Membros do espaço de trabalho",
      ],
      [
        "Impressões digitais e proxies",
        "Só perfis na nuvem",
        "Criptografados no seu dispositivo",
        "Membros que podem ver o perfil",
      ],
      [
        "Cookies e armazenamento de sites",
        "Só perfis na nuvem",
        "Criptografados no seu dispositivo",
        "Membros que podem abrir o perfil",
      ],
      [
        "Gravações da caixa-preta",
        "Não, ficam no seu dispositivo",
        "Criptografadas no seu dispositivo",
        "Só você, nesse dispositivo",
      ],
      [
        "Sites que você visita, conteúdo das páginas",
        "Nunca pelo Mirage",
        "Direto ou pelo seu proxy",
        "Ninguém no Mirage",
      ],
      ["Email, métodos de login", "Sim, para uma conta", "Texto simples", "Mirage"],
      [
        "Dados do cartão",
        "Só para o parceiro de pagamentos",
        "—",
        "O parceiro de pagamentos, nunca o Mirage",
      ],
      ["Tamanhos, revisões, horários, ids", "Sim, para a sincronização", "Texto simples", "Mirage"],
    ],
    keysTitle: "Quem guarda as chaves",
    keys: [
      "Cada perfil tem a própria chave. Ela é envolvida pela chave do seu espaço de trabalho, que é envolvida para cada membro. Nossos servidores guardam só chaves envolvidas e texto cifrado.",
      "Entrar na conta e desbloquear as chaves são coisas separadas: sua senha de login nunca é usada para derivar uma chave, então nós também não conseguimos derivar.",
      "Um computador novo é aprovado a partir de um em que você já confia: ele mostra um código que você confirma no confiável.",
      "Ao ligar a nuvem você guarda uma chave de recuperação de 24 palavras. É o último caminho de volta se você perder todos os computadores confiáveis.",
      "Quando alguém sai da equipe, a chave do espaço de trabalho é trocada, então essa pessoa não consegue ler o que for escrito depois.",
    ],
    cannotTitle: "O que não podemos fazer",
    cannot: [
      "Ler ou entregar seus perfis na nuvem, proxies ou cookies: não temos as chaves.",
      "Restaurar seus dados criptografados se você perder todos os computadores confiáveis e a chave de recuperação. Perfis locais no seu computador não são afetados.",
      "Ver quais sites você abre: o tráfego de navegação nunca passa por nós.",
    ],
    limitsTitle: "Limites honestos",
    limits: [
      "Membros da equipe que podem abrir um perfil também podem descriptografá-lo. Esconder proxies ou impressões digitais de um papel é uma regra da interface, não criptografia.",
      "Vemos quantos perfis você tem, os tamanhos e quando mudam, porque a sincronização precisa disso.",
      "Uma auditoria independente da criptografia está planejada antes do lançamento público.",
    ],
    moreTitle: "Mais",
    privacy: "Política de Privacidade",
    telemetry: "O que o app envia",
    cloudGuide: "Guia de sincronização na nuvem",
    report: "Encontrou uma vulnerabilidade? Escreva para",
  },
  legalDescriptions: {
    privacy:
      "Quais dados pessoais o Mirage Browser coleta, por quê, por quanto tempo e como pedir a exclusão.",
    aup: "O que você pode e não pode fazer com o Mirage Browser e o que acontece quando as regras são quebradas.",
    terms: "Os termos de uso do Mirage Browser, do serviço de nuvem e dos planos pagos.",
    refunds: "Quando e como o Mirage Browser reembolsa pagamentos de planos e complementos.",
    dpa: "Como o Mirage Browser processa dados pessoais em espaços de equipe em nome de organizações (artigo 28 do GDPR).",
    "open-source":
      "Componentes open source do Mirage Browser, suas licenças e onde obter o código-fonte do núcleo do navegador.",
  },
};

/** The landing blocks besides the header and the app demo. */
export const PT_LANDING_MAIN: Omit<LandingStrings, "nav" | "tour"> = {
  stats: [
    { title: "Criptografado no seu dispositivo", text: "Nossos servidores guardam só texto cifrado" },
    {
      title: `${count("pt", FREE_PROFILES, { one: "perfil grátis", other: "perfis grátis" })}`,
      text: "Com a API local e o MCP",
    },
    { title: "API em todos os planos", text: "Playwright, SDK, CLI e MCP" },
    { title: "Primeiro macOS e Linux", text: "Windows depois. Perfis locais funcionam sem conta" },
  ],
  answer: {
    kicker: "Resposta curta",
    text: "O Mirage Browser é um navegador antidetect para quem cuida de muitos clientes, lojas e projetos em um só computador. Cada perfil é um navegador separado, com cookies, impressão digital e proxy próprios; as cópias na nuvem são criptografadas no seu dispositivo, e uma API deixa scripts e agentes de IA trabalharem nos perfis sob as suas regras.",
    more: "O que é um navegador antidetect e como ele funciona",
    facts: [
      { name: "Categoria", value: "Navegador antidetect, automação de navegador" },
      {
        name: "Plataformas",
        value: "Primeiro macOS 12+, Ubuntu 22.04+ e outros Linux x64; Windows 10 e 11 depois",
      },
      {
        name: "Planos",
        value: `Free, Pro, Team, Agency. Team grátis por ${trialDays("pt")}: o teste é ativado no app`,
      },
      {
        name: "Status",
        value: "Em desenvolvimento, o alfa fechado ainda não começou. Downloads públicos abrem com o beta",
      },
    ],
  },
  features: {
    kicker: "O que há dentro",
    tags: ["Criptografia", "Plano gratuito", "Automação", "Agentes de IA", "Sincronizador", "Caixa-preta"],
    all: "Cada recurso na sua própria página",
    tryKicker: "Experimente aqui",
  },
  how: {
    kicker: "Como funciona",
    codeLabel: "Um script abre um perfil pelo SDK",
    codeComment: "a chave vem de MIRAGE_API_KEY",
  },
  security: {
    kicker: "Privacidade",
    title: "Aqui a criptografia de ponta a ponta é o limite de acesso, não um rótulo",
    lead: "Nossos servidores sincronizam perfis e mantêm as equipes juntas, mas nunca se tornam leitores confiáveis dos seus dados.",
    nodes: [
      {
        title: "Seu dispositivo",
        text: "As chaves são criadas e guardadas aqui. Os perfis são criptografados antes de sair.",
      },
      {
        title: "Nuvem do Mirage",
        text: "Guarda texto cifrado e chaves envolvidas. Não tem com o que lê-los.",
      },
      {
        title: "Sua equipe",
        text: "Cada membro desbloqueia só o que o seu papel permite, em dispositivos que você aprovou.",
      },
    ],
    plain: "cookies · impressão digital · proxy",
    points: [
      {
        title: "O tráfego nunca passa pelo Mirage",
        text: "Os sites abrem direto ou pelo seu proxy. Não somos um ponto de onde se possam observar sessões.",
      },
      {
        title: "Funciona sem conta",
        text: "O app roda offline com perfis locais. A conta serve só para sincronização na nuvem e equipes.",
      },
      {
        title: "Relatórios sob o seu controle",
        text: "Os relatórios de falha e a análise de produto ficam desligados até você ligá-los. Os relatórios são limpos de endereços, caminhos e dados de proxy no seu dispositivo.",
      },
    ],
    more: "O que podemos e não podemos ver, por completo",
  },
  who: { kicker: "Para quem é" },
  compare: {
    kicker: "Comparação",
    source: "Fonte",
    checked: "página pública de preços, verificada em {date}",
  },
  pricing: {
    monthly: "3 meses",
    yearly: "Anual",
    billing: "Período de cobrança",
    save: "economize até {saving}%",
    free: "Grátis",
    forever: "sem limite de tempo",
    trialBadge: "{days} dias grátis",
    perMonth: "/ mês",
    yearlyNote: "por mês, cobrança anual",
    monthlyNote: "por mês, cobrança a cada 3 meses",
    monthlyCard: "Mensal",
    monthlyNoteCard: "por mês: mensal no cartão, a cada 3 meses em cripto",
    blurbs: {
      free: "Para experimentar tudo e para trabalhos pequenos",
      pro: "Para uma pessoa com muitos perfis",
      team: "Para uma equipe com pastas compartilhadas e papéis",
      agency: "Para agências com muitos clientes",
    },
    bullets: {
      profilesAll: "{n} perfis, todos podem ficar na nuvem",
      profiles: "{n} perfis",
      local: "Perfis locais ilimitados",
      cloud: "{n} perfis na nuvem",
      cloudUnlimited: "Perfis na nuvem por contrato",
      seats: "{n} lugares incluídos",
      seatOne: "Para uma pessoa",
      api: "{n} navegadores API/MCP em paralelo",
      apiUnlimited: "Navegadores API/MCP por contrato",
      workspaces: "{n} espaços de trabalho",
      workspacesUnlimited: "Espaços de trabalho ilimitados",
      roles: "Papéis e permissões personalizados",
    },
    savings: { title: "A cobrança anual economiza", perYear: "{amount} por ano" },
    calc: {
      title: "Quanto a sua equipe vai pagar?",
      lead: "Informe o tamanho da equipe, os perfis na nuvem e o armazenamento de que precisa. A calculadora escolhe o plano mais barato com complementos.",
      profiles: "Perfis na nuvem",
      seats: "Pessoas",
      storage: "Armazenamento na nuvem, GB",
      perMonthYearly: "por mês, cobrança anual",
      yearTotal: "{amount} por 12 meses",
      quarterTotal: "{amount} por 3 meses",
      result: "Opção mais barata",
      perMonthQuarterly: "por mês, cobrança a cada 3 meses",
      bundles: `{n} × complemento de capacidade (${count("pt", PACK_PROFILES, { one: "perfil", other: "perfis" })}, ${PACK_GB} GB)`,
      extraSeats: "{n} lugares extras",
      free: "O plano gratuito cobre isso",
      enterprise: "Mais do que cabe no Agency: escreva para nós",
    },
  },
  cta: { kicker: "Alfa fechado em breve", waiting: "Já na lista de espera: {count}." },
  news: {
    title: "Novidades",
    building: "Em desenvolvimento agora",
    posts: "Novo no blog",
    roadmap: "Roteiro completo",
    blog: "Todos os artigos",
  },
};

/** The waitlist pages: check your inbox, confirm, unsubscribe and the error page. */
export const PT_PAGES: WaitlistPages = {
  checkEmail: {
    title: "Verifique seu e-mail",
    text: "Enviamos um link de confirmação. Ele vale por 7 dias. Não encontrou? Olhe o spam ou inscreva-se de novo em 10 minutos para receber outro.",
  },
  confirm: {
    title: "Confirme seu e-mail",
    text: "Clique no botão para confirmar seu lugar na lista de espera.",
    button: "Confirmar",
    confirmed: "Pronto! Você está na lista de espera. Avisaremos por e-mail quando o alfa abrir.",
    already: "Este endereço já foi confirmado.",
    expired: "Este link expirou. Inscreva-se de novo para receber outro.",
    invalid: "Este link é inválido. Inscreva-se de novo para receber outro.",
  },
  unsubscribe: {
    title: "Cancelar inscrição",
    text: "Clique no botão para remover seu endereço da lista de espera. Nós o apagamos na hora.",
    button: "Cancelar inscrição",
    done: "Seu endereço foi apagado. Pena que você vai embora.",
    invalid: "Este link é inválido ou o endereço já foi removido.",
  },
  error: {
    title: "Algo deu errado",
    back: "Voltar ao formulário",
  },
};
