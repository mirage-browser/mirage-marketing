---
slug: "human-in-the-loop-browser-agents"
title: "Como criar controles human-in-the-loop para agentes no navegador?"
seoTitle: "Controles human-in-the-loop para agentes de navegador"
description: "Como montar controles human-in-the-loop para um agente de navegador: domínios permitidos, classes de ação, modo protegido, trava de 1 s e Telegram."
answer: "Um agente de IA no navegador ajuda você a testar seu próprio produto. No Mirage Browser, você define quais sites o agente pode visitar e quais ações exigem sua aprovação. Peça ao agente uma captura de tela e compare o que aparece na página com o resultado esperado."
updated: "2026-12-22"
published: "2026-12-07"
tags: ["ai-agents", "mcp", "security"]
author: "Mirage Browser"
---

Altere as regras na [demonstração de políticas do Mirage Browser](/#agent-policy) para ver quais etapas simuladas são permitidas, quais aguardam sua aprovação e quais são bloqueadas.

## Por que controles human-in-the-loop precisam ficar fora do modelo?

Um modelo de linguagem lê suas instruções e o texto de páginas web no mesmo contexto. A OWASP classifica tanto injeção de prompt (LLM01) quanto agência excessiva (LLM06) entre os principais riscos de aplicações com LLM: se um texto não confiável na página mandar o modelo clicar em um pagamento ou liberar acesso, a redação do prompt sozinha não é uma fronteira de segurança confiável.

No Mirage Browser, o texto da página chega ao agente marcado como não confiável, enquanto a aplicação das regras acontece dentro do servidor MCP do próprio navegador. As políticas decidem o que roda antes que um clique, navegação ou requisição da página se complete. Para o modelo de ameaças, veja [Como dar um navegador a um agente de IA sem entregar tudo?](/blog/ai-agent-browser-safety/).

## Como listas de domínios e modelos reduzem o raio de impacto?

Todo perfil que o agente pode tocar recebe sua própria política; perfis sem política continuam fechados. Começar de um modelo (**Cuidadoso**, **Somente leitura** ou **Acesso total**) copia essas regras só para aquele perfil, então apertar uma tarefa nunca afrouxa outra.

1. Liste apenas os sites necessários à tarefa em **Domínios permitidos**, um por linha — curingas como `*.example.com` incluem subdomínios.
2. Defina **Outros domínios** como perguntar ou negar, para que um link perdido ou redirecionamento não leve o agente a um lugar inesperado.
3. Deixe ligado **Perguntar antes de novos sites**: um site fora da tarefa aguarda sua permissão, e bancos e serviços de saúde conhecidos ficam fechados se não estiverem na lista.
4. Adicione limites de sessão para **Ações por minuto**, **Sessão, minutos** e **Abas** para que um loop confuso pare sozinho.

## Quais classes de ação devem permitir, perguntar ou negar?

Nem toda ação merece uma interrupção. A navegação rotineira num site liberado deve fluir, enquanto passos irreversíveis ou sensíveis param numa barreira. O Mirage divide ações arriscadas no navegador em nove classes, cada uma definida como **Permitir**, **Perguntar** ou **Negar**:

| Classe de ação | Padrão típico (Cuidadoso) | Regra recomendada em produção |
|---|---|---|
| Pagamento | Perguntar | Perguntar (nunca liberar automático) |
| Credenciais | Perguntar | Perguntar (nunca liberar automático) |
| Concessões de acesso e autorização de apps | Perguntar | Perguntar |
| Envio de mensagens | Perguntar | Perguntar, ou negar em tarefas de leitura |
| Exportação de sessão | Perguntar | Negar, salvo necessidade explícita |
| Downloads | Permitir | Permitir em domínios confiáveis, senão perguntar |
| Uploads e exclusão | Negar | Negar por padrão; perguntar só quando preciso |

Quando ações de baixo risco fluem sem avisos constantes, as pessoas realmente prestam atenção quando um cartão de confirmação aparece.

## O que o modo protegido pega que regras de clique deixam passar?

Um agente enganado por uma página nem sempre precisa de um clique suspeito: ele pode acionar o próprio JavaScript da página para disparar uma requisição `POST`, `PUT` ou `DELETE` direto. Verificações no nível do clique não enxergariam o que essa requisição altera.

Com o **modo protegido** ligado enquanto um agente está conectado, o Mirage retém toda requisição da página que altera estado (qualquer coisa além de `GET`) e mostra um cartão com o método HTTP, host, caminho sem IDs e nome da operação. Em plataformas de anúncios e redes sociais conhecidas, leituras passam normalmente, enquanto ações como lançar uma campanha ou subir um orçamento ficam sempre retidas. Se um endpoint seguro disparar com frequência, *Sempre permitir esta solicitação* salva em **Solicitações permitidas** do perfil, que você pode limpar a qualquer hora.

## Como evitar fadiga de aprovações sem travar o trabalho real?

A fadiga de aprovações acontece quando todo passo menor abre uma caixa de diálogo: humanos entram no piloto automático e aprovam sem ler. O Mirage separa pausas rotineiras de travas críticas em **Agentes › Aprovações**:

- Cada cartão informa a **ação**, o **site** e o **objetivo declarado pelo agente**. Pressione `A` para permitir ou `D` para recusar com uma observação que volta direto para o agente.
- Para passos repetidos de baixo risco, *Permitir passos assim por 10 min* deixa a execução terminar sem interromper a todo momento.
- Para **pagamentos, credenciais e concessões de acesso**, não existe passe de 10 minutos: cada ação é confirmada uma por uma **segurando o botão por um segundo**, forçando uma pausa deliberada.
- Qualquer pedido sem resposta **expira e é recusado automaticamente após 15 minutos** (uma equipe pode definir de 1 a 60), falhando para o lado seguro se você se ausentar.

## Como alertas no Telegram e o diário fecham o ciclo?

Você não precisa ficar olhando para a tela do computador enquanto o agente trabalha. Conecte um [bot do Telegram](/features/telegram-bot/) para receber avisos de passos em espera no celular: cada alerta traz o botão **Recusar**, e ativar **Permitir passos de agentes pelo Telegram** adiciona **Allow once** (exigindo nomes de site e perfil nas mensagens para conferir o que aprova). Pagamentos, trocas de credenciais, concessões de acesso e outros passos confirmados um a um nunca podem ser aprovados pelo Telegram — para esses, você precisa abrir o próprio Mirage.

Em **Agentes › Registro**, você vê quais ferramentas o agente usou e a decisão de cada chamada, inclusive as que foram bloqueadas. Para rever o que apareceu na tela, ative a [gravação da sessão](/features/session-recordings/) no perfil de teste antes de começar. Veja como configurar a conexão em [agentes de IA e MCP](/features/ai-agents-mcp/).

## De onde vêm esses fatos?

- [LLM01:2025 Prompt Injection, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
- [LLM06:2025 Excessive Agency, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm06-excessive-agency/)
- [Architecture, especificação Model Context Protocol](https://modelcontextprotocol.io/specification/latest/architecture)
