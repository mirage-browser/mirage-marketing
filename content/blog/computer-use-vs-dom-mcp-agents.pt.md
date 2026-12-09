---
slug: "computer-use-vs-dom-mcp-agents"
title: "Computer Use por capturas ou ferramentas MCP por DOM para agentes?"
seoTitle: "Computer Use vs MCP por DOM para agentes no navegador"
description: "Compare Computer Use por capturas e MCP por DOM: latência, custo de tokens, quebras de layout, injeção de prompt e quando usar os dois."
answer: "Ferramentas MCP baseadas em DOM são mais rápidas, baratas e confiáveis na maioria das tarefas web, pois o agente lê elementos estruturados e chama click ou fill por referência em vez de adivinhar pixels x/y. Deixe Computer Use ou capturas para gráficos canvas, mapas e checagem visual."
published: "2026-12-07"
updated: "2026-12-07"
tags: ["ai-agents", "mcp"]
author: "Mirage Browser"
---

## Qual a diferença entre Computer Use e ferramentas MCP por DOM?

Ambas as abordagens permitem que um modelo de IA opere uma página web, mas dão ao modelo olhos e mãos bem diferentes. Um loop de Computer Use tira uma captura de tela, envia a imagem a um modelo de visão e pede que ele preveja coordenadas `(x, y)` brutas e teclas. Um servidor MCP baseado em DOM expõe ferramentas estruturadas como `snapshot`, `extract`, `click`, `fill` e `select_option`, que leem diretamente o Document Object Model e a árvore de acessibilidade do navegador.

| Dimensão | Computer Use por capturas | Ferramentas MCP por DOM |
|---|---|---|
| O que o modelo lê | Pixels da área visível ou da tela | Árvore de acessibilidade, papéis, texto e refs |
| Como o modelo age | Cliques `(x, y)` e teclado global | `click`, `fill`, `select_option` por elemento |
| Carga típica por turno | Imagem PNG de alta resolução | Texto estruturado compacto |
| Alcance entre apps | Toda a área de trabalho sem limites | Restrito ao perfil e domínios permitidos |

Na prática, fluxos no navegador raramente precisam adivinhar o cursor no nível do sistema operacional quando o próprio navegador já conhece cada botão, rótulo e campo de formulário da página.

## Por que a latência e o custo de tokens divergem tanto?

Um loop por capturas paga um imposto de imagem a cada passo. Mesmo um único formulário com cinco campos pode levar dez ou mais turnos quando o modelo precisa capturar a tela, clicar num campo, capturar outra para confirmar o foco, digitar o texto, rolar e capturar novamente. Cada PNG adiciona milhares de tokens de visão e centenas de milissegundos de codificação e inferência.

Ferramentas MCP estruturadas como `snapshot` e `extract` enviam apenas o texto e a estrutura interativa de que o agente precisa. Uma chamada `snapshot` costuma expor todos os links, entradas e botões da área visível com uma fração dos tokens, e `wait_for` faz o navegador esperar o texto aparecer em vez de ficar consultando com capturas repetidas.

## Como quebras de layout afetam cliques por coordenadas?

Páginas web se mexem enquanto carregam e mudam entre computadores:

- Banners de cookies, widgets de chat ou anúncios carregados por último empurram botões de 40 a 120 pixels para baixo bem na hora do clique.
- Layouts responsivos reorganizam barras de ferramentas entre larguras de notebook e desktop.
- Fatores de escala do sistema (1x vs 2x HiDPI) desalinham coordenadas em pixels se agente e viewport discordarem da escala.

Como ferramentas MCP por DOM resolvem um elemento pela árvore viva do navegador no momento em que `click` ou `fill` rodam, um banner deslocado ou janela redimensionada não joga o clique no vazio.

## Como funciona a injeção de prompt nas duas abordagens?

Trocar pixels por DOM — ou DOM por pixels — não elimina a injeção de prompt. Apenas muda onde instruções não confiáveis se escondem:

1. **Em retratos de DOM e acessibilidade**, texto hostil pode ficar em elementos fora da tela, atributos `aria-label`, comentários ocultos ou blocos de baixo contraste que uma pessoa nunca perceberia.
2. **Em capturas de Computer Use**, invasores desenham caixas falsas do sistema, avisos enganosos de "Clique em Permitir para continuar" ou instruções dentro de imagens que escapam de filtros só de texto.

Como modelos de linguagem não separam de forma confiável instruções de dados da página, a defesa precisa ficar fora do modelo. O Mirage marca o texto da página como conteúdo não confiável e aplica políticas de perfil no próprio servidor MCP: domínios permitidos, aprovações para pagamentos e credenciais, limites e modo protegido para requisições da página que alteram estado.

## Quando um agente de navegador ainda deve tirar captura de tela?

A inspeção visual continua importante quando o DOM não conta a história inteira:

- Gráficos, diagramas e painéis desenhados dentro de um elemento `<canvas>`.
- Mapas interativos, quadros de design ou telas de arrastar e soltar sem rótulos acessíveis.
- Defeitos visuais como texto sobreposto, CSS quebrado ou botões cortados.

O padrão confiável é DOM primeiro com apoio visual: conduza navegação, leitura e formulários por ferramentas MCP estruturadas (`snapshot`, `extract`, `click`, `fill`) e chame `screenshot` apenas quando um elemento não tiver marcação semântica ou você precisar conferir a aparência da página. Veja [O que é MCP?](/blog/what-is-mcp/) e [agentes de IA e MCP](/features/ai-agents-mcp/) para entender como o Mirage implementa essas ferramentas.

## De onde vêm esses fatos?

- [Tools, especificação Model Context Protocol](https://modelcontextprotocol.io/specification/latest/server/tools)
- [Accessibility tree, glossário MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Accessibility_tree)
- [LLM01:2025 Prompt Injection, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
