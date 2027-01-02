---
slug: "ai-agents-mcp"
title: "Como deixar um agente de IA trabalhar num perfil de navegador com segurança?"
seoTitle: "Agentes de IA em perfis de navegador com segurança"
description: "O Mirage é um servidor MCP: conecte Claude, Cursor ou Codex aos seus perfis de navegador, com políticas por perfil, confirmações para passos arriscados, um modo protegido e um diário de cada ação."
answer: "O próprio Mirage é um servidor MCP. Conecte Claude, Cursor, Codex ou outro cliente MCP, e o agente pode abrir um perfil, ler páginas, clicar e digitar. Cada passo é conferido com a política do perfil: domínios permitidos, ações arriscadas que pedem sua aprovação e limites. Pagamentos e credenciais sempre esperam por você, e cada chamada vai para um diário."
updated: "2026-12-22"
order: 8
demo: "mcp"
---

## Como conecto um agente?

1. No Mirage, abra **Agentes › Conectar** e escolha **Conectar aplicativos de agentes**. A chave fica na pasta de dados do próprio Mirage e nunca vai para as configurações do agente.
2. Em **Agentes › Políticas**, atribua uma política a cada perfil que o agente pode usar. Um perfil sem política fica fechado para agentes.
3. Adicione o Mirage ao seu cliente. **Agentes › Conectar** mostra o caminho exato no seu computador.

Claude Code:

```sh
claude mcp add mirage -- "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser" --mcp
```

Claude Desktop ou Cursor:

```json
{
  "mcpServers": {
    "mirage": {
      "command": "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser",
      "args": ["--mcp"]
    }
  }
}
```

Na primeira chamada do cliente, o Mirage pergunta se deve permitir.

## O que o agente pode fazer?

| Ferramentas | Faz |
|---|---|
| `list_profiles`, `open_profile`, `close_profile` | Encontra e abre os perfis que suas políticas permitem |
| `tabs`, `navigate` | Abre e alterna abas, vai para uma página |
| `snapshot`, `extract`, `extract_data`, `screenshot`, `scroll`, `wait_for` | Lê a página |
| `click`, `fill`, `press_key`, `select_option`, `hover` | Age, se a política permitir cliques e digitação |
| `hand_to_person` | Pede que você faça um passo: um captcha, um login, um segundo fator ou um pagamento |

Cliques e digitação se movem como os de uma pessoa, e o texto da página chega ao agente marcado como não confiável, para que ele distinga uma página das suas instruções.

## O que uma política controla?

| Modelo | Cliques e digitação | Ações arriscadas | Novos sites | Modo protegido |
|---|---|---|---|---|
| Cuidadoso | Sim | Pergunta; downloads permitidos; uploads e exclusão negados | Pergunta | Ligado |
| Somente leitura | Não | Negadas | Pergunta | Ligado |
| Acesso total | Sim | Permitidas | Permitidos | Desligado |

Além do modelo: **Domínios permitidos** (`*.example.com` inclui subdomínios), permitir, perguntar ou negar para pagamento, credenciais, envio de mensagens, exportação de sessão, autorização de apps, concessão de acesso, upload, download e exclusão, e limites de ações por minuto, duração da sessão e abas.

Uma página pode tentar levar o agente a outro site com o que ele acabou de ler. Com **Perguntar antes de novos sites** ligado, o agente trabalha no site em que começou e nos seus **Domínios permitidos**, e qualquer outro site aguarda sua permissão. Bancos e serviços de pagamento e de saúde conhecidos ficam fechados se você não os incluir na lista, assim como a sua rede local em qualquer política.

## Como é uma confirmação?

Um cartão em **Agentes › Aprovações** mostra a ação, o site e o objetivo declarado pelo agente. Permita ou recuse, com um motivo que o agente verá. Pagamentos, credenciais e concessões de acesso são confirmados um a um, segurando o botão por um segundo, e são recusados se ninguém responder em 15 minutos; uma equipe pode definir essa espera entre 1 e 60 minutos. Você também pode recusar pelo [Telegram](/features/telegram-bot/). Num servidor sem o app, o [executor headless](/features/headless-docker/) faz as mesmas perguntas na linha de comando.

## O que é o modo protegido?

Um agente poderia tentar fazer a própria página enviar uma requisição. No modo protegido, toda requisição da página que muda algo espera por você enquanto um agente está conectado. Em plataformas de anúncios conhecidas, leituras passam, e lançar uma campanha ou mudar um orçamento fica sempre retido.

## Onde vejo o que o agente fez?

**Agentes › Registro** registra cada chamada de ferramenta: hora, cliente, perfil, ferramenta, argumentos e decisão, incluindo passos negados. Uma [gravação de sessão](/features/session-recordings/) acrescenta a tela e as requisições de rede.

Exemplos de tarefas e configuração para equipes: [navegador para agentes de IA](/use-cases/ai-agents/) e o [guia de agentes](/docs/automation/agents/).
