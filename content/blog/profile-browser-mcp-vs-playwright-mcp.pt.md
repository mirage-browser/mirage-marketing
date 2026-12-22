---
slug: "profile-browser-mcp-vs-playwright-mcp"
title: "Navegador com perfis via MCP ou Playwright MCP: qual a diferença?"
seoTitle: "Navegador com perfis via MCP vs Playwright MCP"
description: "Playwright MCP vs navegador com perfis via MCP: contextos efêmeros contra perfis persistentes com cookies, proxies, políticas e sincronização."
answer: "Playwright MCP controla um contexto limpo ou local único, ideal para testar seu próprio app e tarefas sem login. Um navegador com perfis via MCP como o Mirage dá aos agentes perfis isolados persistentes com cookies, proxy, impressão digital estável, políticas, aprovações, modo protegido e sincronização criptografada."
updated: "2026-12-22"
published: "2026-12-07"
tags: ["ai-agents", "mcp", "choosing"]
author: "Mirage Browser"
---

## O que Playwright MCP e navegador com perfis via MCP têm em comum?

Ambas as ferramentas permitem que um host MCP como Claude, Cursor ou Codex controle um navegador real pelo Model Context Protocol. Em vez de obrigar o modelo a adivinhar coordenadas a partir de capturas de tela a cada turno, ambos expõem leitura estruturada da página (retratos da árvore de acessibilidade, extração de texto e capturas quando preciso) junto com navegação, cliques e preenchimento de formulários.

A diferença não é se o agente consegue clicar num botão. A diferença é qual ambiente de navegador está por trás dessas ferramentas MCP e quem controla o que o agente tem permissão para tocar.

## Como o estado do navegador, proxies e impressões digitais mudam?

O Playwright foi construído em torno de sessões limpas `BrowserContext` para isolamento de testes. Por padrão, o Playwright MCP roda em um contexto efêmero — ou aponta para uma única pasta local de dados do usuário na sua máquina — compartilhando o IP do host e a impressão digital da máquina, a menos que você monte configurações de proxy e parâmetros de inicialização por conta própria.

Um navegador com perfis como o Mirage parte de identidades persistentes e isoladas. Cada perfil guarda seus próprios cookies, armazenamento, proxy e impressão digital consistente no nível dos motores Chromium ou Firefox, além de mover cliques e digitação em ritmo humano.

| Aspecto | Playwright MCP | Navegador com perfis via MCP (Mirage) |
|---|---|---|
| Estado do navegador | Contexto efêmero ou uma pasta local única | Perfis isolados persistentes por tarefa ou cliente |
| Cookies e logins | Limpos a cada sessão, salvo gestão manual | Salvos por perfil; o agente nunca lê senhas salvas |
| Proxies | Flag global opcional ou ajuste manual | Proxy dedicado por perfil |
| Impressão digital | Padrões normais do Playwright | Impressão digital consistente por perfil entre sessões |
| Políticas e aprovações | Pedidos genéricos do host MCP por ferramenta | Política por perfil, domínios permitidos, espera de 1 s crítica |
| Guarda de requisições da página | Nenhuma embutida | Modo protegido retém requisições que mudam estado |
| Trabalho em equipe | Pasta local em uma máquina | Sincronização com criptografia de ponta a ponta, papéis e trava |

## Como políticas por perfil e modo protegido mudam a segurança do agente?

Um host MCP como Claude Desktop ou Cursor pode perguntar antes de chamar `click` ou `navigate`, porque o host enxerga nomes de ferramentas e argumentos. O que o host não sabe é qual conta logada vive dentro da aba ativa ou se um clique está prestes a gastar verba numa conta de anúncios de cliente.

O Mirage coloca essa aplicação de regras dentro do próprio navegador:

- **Perfis sem política continuam fechados**: um agente só vê perfis com política atribuída em **Agentes › Políticas**.
- **Fronteiras de domínio e ação**: cada perfil define **Domínios permitidos**, limites de taxa, abas e sessão, e regras *Permitir / Perguntar / Negar* para pagamentos, credenciais, envio de mensagens, exportação de sessão, autorização de apps, concessões de acesso, uploads, downloads e exclusão.
- **Aprovações deliberadas**: cartões em **Agentes › Aprovações** mostram ação, site e objetivo declarado do agente; pagamentos, credenciais e concessões de acesso exigem segurar o botão por um segundo e são recusadas após 15 minutos sem resposta.
- **Modo protegido**: enquanto um agente está conectado, requisições que alteram estado enviadas por scripts da página esperam aprovação, enquanto leituras conhecidas passam.
- **Trilha completa de auditoria**: **Agentes › Registro** registra cada chamada de ferramenta e decisão, incluindo passos negados.

## Como se comparam a colaboração em equipe e a sincronização?

Com o Playwright MCP, um perfil persistente vive como um diretório no disco de um desenvolvedor. Passar essa sessão para um colega significa enviar cookies ou credenciais manualmente, e duas pessoas abrindo a mesma pasta correm o risco de sobrescrever o estado da sessão.

No Mirage, perfis na nuvem usam [sincronização na nuvem com criptografia de ponta a ponta](/features/cloud-sync/) com chaves mantidas nos seus dispositivos. Com o [acesso de equipe](/features/team-access/), você atribui papéis (Gerente, Membro, Leitor) a pastas e perfis específicos, garante apenas uma sessão ativa por vez e deixa um agente trabalhar num perfil compartilhado enquanto colegas auditam o diário ou intervêm quando um cartão de aprovação aguarda.

## Quando o Playwright MCP basta e quando você precisa de perfis isolados?

**Playwright MCP costuma ser a escolha certa quando:**

- Você está testando sua própria aplicação web, servidor local de desenvolvimento ou ambiente de staging.
- Você quer execuções limpas e reproduzíveis em CI ou depuração na IDE sem cookies residuais.
- O agente lê documentação pública ou faz checagens sem estado que dispensam logins de clientes ou proxies separados.

**Um navegador com perfis via MCP importa quando:**

- Um operador ou equipe gerencia múltiplos espaços de clientes ou contas logadas cujos cookies e proxies nunca podem se misturar.
- O agente trabalha em contas reais onde listas de domínios permitidos, travas de gasto e credenciais, modo protegido e diário de chamadas são indispensáveis.
- Vários dispositivos ou colegas precisam de acesso criptografado e controlado aos mesmos perfis persistentes.

As duas abordagens também se complementam: quando você supera o loop de ferramentas do LLM e quer código determinístico dentro de um perfil isolado, o Mirage expõe conexões Playwright diretamente pelo SDK e pela Local API, como detalhado em [conectar o Playwright a um perfil de navegador](/blog/connect-playwright-to-browser-profile/). Mais sobre configuração de agentes: [agentes de IA e MCP](/features/ai-agents-mcp/) e [um navegador para agentes de IA](/use-cases/ai-agents/).

## De onde vêm esses fatos?

- [Repositório Playwright MCP, Microsoft](https://github.com/microsoft/playwright-mcp)
- [BrowserContexts, documentação Playwright](https://playwright.dev/docs/browser-contexts)
- [Architecture, especificação Model Context Protocol](https://modelcontextprotocol.io/specification/latest/architecture)
- [LLM06:2025 Excessive Agency, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm06-excessive-agency/)
