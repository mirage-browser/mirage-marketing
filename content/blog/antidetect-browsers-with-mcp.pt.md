---
slug: "antidetect-browsers-with-mcp"
title: "Quais navegadores antidetect têm um servidor MCP para o Claude?"
description: "GoLogin, AdsPower, Dolphin Anty, MoreLogin, Incogniton e Mirage têm servidor MCP; o Kameleo não. O que cada um permite ao Claude e o que conferir antes."
answer: "Em 24 de dezembro de 2026, GoLogin, AdsPower, Dolphin Anty, MoreLogin e Incogniton documentam um servidor MCP que o Claude pode usar, e o Mirage traz um embutido. Alguns só gerenciam perfis; outros também clicam e digitam nas páginas. O Kameleo diz que não tem o seu. Não encontramos nenhum no Octo Browser nem para os perfis do Multilogin."
updated: "2026-12-24"
published: "2026-12-24"
tags: ["ai-agents", "mcp", "choosing"]
author: "Mirage Browser"
---

## Quais navegadores antidetect têm um servidor MCP?

Nós fazemos o Mirage, então leia isto como a lista de um fabricante e confira as páginas indicadas. Tudo sobre os outros vem da documentação ou dos pacotes publicados por eles, lidos em 24 de dezembro de 2026. Não instalamos os servidores.

| Navegador | Servidor MCP | Gerencia perfis | Age nas páginas |
|---|---|---|---|
| GoLogin | Sim, `gologin-mcp` no npm | Sim | Não consta para perfis de navegador |
| AdsPower | Sim, `local-api-mcp-typescript` no npm | Sim | Sim |
| Dolphin Anty | Sim, embutido no aplicativo | Sim | Com um servidor chrome-devtools-mcp à parte |
| MoreLogin | Sim, roda ao lado do aplicativo | Sim | Sim |
| Incogniton | Sim, hospedado pela empresa | Sim | Não, você conecta o Playwright |
| Mirage | Sim, embutido no aplicativo | Abre e fecha os perfis que você permite | Sim |
| Kameleo | Não, ele mesmo diz | Não | Com o Playwright MCP |
| Multilogin | Não encontramos; há um kit para celulares na nuvem | Não | Não |
| Octo Browser | Não encontramos | Não | Não |

Se o protocolo é novidade para você, comece por [O que é MCP?](/blog/what-is-mcp/)

## Qual é a diferença entre gerenciar perfis e agir nas páginas?

Disso depende o que você pode pedir ao Claude.

- **Gerenciar** é "crie dez perfis com estes proxies" ou "mostre quais perfis estão abertos". O agente nunca vê uma página da web.
- **Agir nas páginas** é "abra a página de pedidos e coloque os totais em uma tabela". O agente lê a página, clica e digita, e alcança todas as sessões daquele perfil.

O segundo é mais útil e mais arriscado. Mas um servidor que só gerencia perfis também pode causar estrago: alguns conseguem excluir um perfil.

## Como conectar o Claude a um deles?

Os passos são parecidos em quase todos:

1. Instale e abra o aplicativo do navegador. A maioria desses servidores repassa os comandos a ele.
2. Pegue o token ou ative o MCP nas configurações. GoLogin e Incogniton usam um token da sua conta; o Dolphin Anty tem uma chave nas configurações.
3. Adicione o servidor ao Claude. O Claude Desktop lê `claude_desktop_config.json`; o Claude Code tem o comando `claude mcp add`.
4. Reinicie o Claude e peça primeiro algo inofensivo, como a lista de perfis.

No Mirage tudo se resume a um comando, porque o servidor é o próprio aplicativo:

```sh
claude mcp add mirage -- "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser" --mcp
```

Os outros clientes estão em [como conectar Claude, Cursor ou Codex](/blog/connect-claude-cursor-codex-browser-mcp/).

## O que conferir antes de dar um perfil ao Claude?

| Pergunta | Por que importa |
|---|---|
| Onde o servidor roda? | Um local deixa os comandos no seu computador; um hospedado os recebe na empresa |
| Dá para limitar a certos perfis? | Um único token costuma abrir a conta inteira |
| Quem pede a confirmação? | Se for só o cliente de IA, um "permitir sempre" tira a pergunta |
| Ele pode excluir, exportar cookies ou rodar scripts? | Essas chamadas não têm volta |
| Existe um registro de cada chamada? | Sem ele você não sabe o que o agente fez |
| O texto das páginas é marcado como não confiável? | Uma página pode trazer instruções escritas para o agente |

O último item é a injeção de instruções, e nenhum produto a elimina por completo. Explicamos os riscos em [segurança do navegador para um agente de IA](/blog/ai-agent-browser-safety/).

Leia também as notas de instalação. Por exemplo, o guia do AdsPower pede para desativar a verificação da API enquanto o servidor roda e avisa que antes é preciso ter certeza de que o perfil é confiável.

## E se o meu navegador não tem servidor MCP?

Muitas vezes dá para conectar um genérico. O Playwright MCP e o chrome-devtools-mcp se conectam a um perfil do Chromium que abre um endereço de depuração. O Dolphin Anty documenta isso com um pequeno script, e o Kameleo descreve o mesmo caminho para o Playwright MCP.

Há dois limites. Funciona com perfis do Chromium, não do Firefox. E um servidor genérico não sabe nada das suas contas, então não tem regras por perfil: o agente alcança tudo o que está com a sessão aberta. A comparação está em [navegador com perfis por MCP ou Playwright MCP](/blog/profile-browser-mcp-vs-playwright-mcp/).

Para um navegador Firefox sem gerenciador de perfis, o projeto de código aberto Camoucat (antes Camoufox) tem [um servidor MCP próprio](/blog/camoufox-alternatives/).

## Como o Mirage responde a essas perguntas?

- **No seu computador.** O servidor é o próprio aplicativo.
- **Fechado por padrão.** O agente só vê os perfis que têm uma política.
- **Confirmação no próprio navegador.** No modelo Cuidadoso, que é o padrão, pagamentos, credenciais e concessão de acesso esperam por você, não importa o que o cliente de IA permita.
- **Registro.** Cada chamada é anotada, inclusive as negadas.
- **Os limites dele.** Pelo MCP o agente não pode criar nem excluir perfis: para isso há o [SDK](/features/automation-sdk/) e o aplicativo. E o Mirage ainda está em desenvolvimento, enquanto os outros produtos podem simplesmente ser baixados.

Os detalhes estão em [agentes de IA e MCP](/features/ai-agents-mcp/).

## Um perfil com MCP chama menos atenção?

Não. O MCP muda quem conduz o perfil, não o que o perfil informa ao site. Um agente também é automação, e muitos sites a limitam nas regras. Perfis separados mantêm as sessões separadas, mas não dão permissão.

## De onde vêm esses fatos?

- [MCP Server, documentação do GoLogin](https://gologin.com/docs/api-reference/ai-integrations/mcp-server)
- [AdsPower LocalAPI MCP Server, blog do AdsPower](https://www.adspower.com/blog/adspower-local-api-mcp-server)
- [Dolphin MCP, ajuda do Dolphin Anty](https://docs.dolphin-anty.com/en/api/dolphin-mcp)
- [Conectar o chrome-devtools-mcp, ajuda do Dolphin Anty](https://docs.dolphin-anty.com/en/api/connecting-chrome-devtools-mcp-to-dolphin-anty)
- [Visão geral do MCP, guia do MoreLogin](https://guide.morelogin.com/mcp/overview)
- [MCP server for AI assistants, documentação do Incogniton](https://api-docs.incogniton.com/mcp)
- [MCP and Kameleo, glossário do Kameleo](https://kameleo.io/glossary/mcp)
- [Agentes de IA e celulares na nuvem, ajuda do Multilogin](https://multilogin.com/help/en_US/cloud-phone-agent)
- [Documentação da API do Octo Browser](https://docs.octobrowser.net/en/)
