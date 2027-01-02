---
slug: "sandbox-profiles-for-ai-agents"
title: "Como isolar cookies e sessões usadas por agentes de IA?"
description: "Mantenha agentes de IA longe do seu navegador principal. Use perfis por tarefa com cookies, armazenamento, proxies, sessões descartáveis e MCP."
answer: "Rode cada tarefa de agente de IA no seu próprio perfil de navegador com cookies, armazenamento, conta dedicada e proxy separados, e não no navegador do dia a dia. Deixe gerenciadores globais de senha de fora, use perfis descartáveis para leituras rápidas e aplique políticas MCP."
published: "2026-12-07"
updated: "2026-12-07"
tags: ["ai-agents", "mcp", "security"]
author: "Mirage Browser"
---

## Qual é o raio de impacto de rodar um agente no seu navegador principal?

Seu navegador do dia a dia já guarda cookies de sessão ativos para e-mail pessoal e de trabalho, painéis em nuvem, portais de pagamento, repositórios Git e um gerenciador de senhas desbloqueado. Como um agente de navegador age dentro de qualquer sessão já aberta, ele não precisa da sua senha mestra para ler mensagens privadas, mudar ajustes de recuperação ou disparar uma compra. Uma instrução mal entendida ou injeção de prompt numa página não confiável alcança toda aba e cookie salvo naquele navegador.

## O que vai num perfil de agente com privilégio mínimo?

Dê a cada fluxo de agente seu próprio perfil de navegador montado com privilégio mínimo:

| Camada | Navegador do dia a dia | Perfil isolado de agente |
|---|---|---|
| Cookies e armazenamento local | Compartilhados entre sites pessoais e de trabalho | Só os cookies e dados da tarefa |
| Contas | Logins pessoais e de administrador | Conta dedicada restrita ao trabalho |
| Gerenciador de senhas | Cofre global destravado | Nenhum cofre global de senhas conectado |
| Saída de rede | Seu IP e local principais | Proxy dedicado para a região da tarefa |
| Extensões | Complementos do cotidiano | Só o que o fluxo exige |

No Mirage, perfis não compartilham nada entre si a menos que você exporte ou importe dados explicitamente, e um agente conectado via MCP nunca enxerga senhas salvas diretamente.

## Quando escolher um perfil de agente descartável ou persistente?

Nem toda tarefa precisa que cookies sobrevivam até amanhã:

- **Use um perfil de uso único (descartável)** para pesquisa rápida, leitura de páginas públicas ou abertura de links não confiáveis. O Mirage apaga o perfil de uso único junto com seus cookies, armazenamento e histórico assim que você o fecha, então nada passa para a execução seguinte.
- **Use um perfil persistente** quando um agente repete um fluxo num portal que exige login duradouro, sessão em dois fatores ou preferências de workspace. Mantenha cada cliente ou projeto no seu próprio perfil persistente e ative **Proteger contra exclusão** em perfis importantes para que um script ou chamada acidental não consiga removê-los.

## Como travas de política reforçam o isolamento?

Cookies separados impedem que um agente alcance contas fora do perfil; travas de política impedem que ele abuse das contas dentro do perfil.

No Mirage, **um perfil sem política continua fechado para agentes** — o servidor MCP recusa abri-lo, e chaves de agente recebem `403` da Local API. Para cada perfil que um agente pode usar, configure **Agentes › Políticas**:

- **Domínios permitidos**: liste hosts exatos ou `*.example.com`, e defina **Outros domínios** como perguntar ou negar para que um link na página não puxe o agente para um site desconhecido.
- **Ações arriscadas**: permitir, perguntar ou negar por categoria — pagamentos, credenciais, envio de mensagens, exportação de sessão, autorização de apps, concessões de acesso, uploads, downloads e exclusão.
- **Modo protegido**: retém requisições da página que alteram estado enquanto um agente está conectado, impedindo que scripts da página disparem mudanças em silêncio sem passar por regras de clique.
- **Limites**: limite ações por minuto, duração da sessão em minutos e abas abertas.

Veja [Como dar um navegador a um agente de IA sem entregar tudo?](/blog/ai-agent-browser-safety/) e [perfis de navegador](/features/browser-profiles/) para todas as opções de configuração.

## Como montar um perfil separado de agente de forma limpa?

1. Crie um perfil a partir de um modelo limpo no Mirage com proxy próprio e zero logins pessoais.
2. Entre manualmente apenas na conta de serviço dedicada de que o agente precisa para aquela tarefa.
3. Abra **Agentes › Políticas** e anexe uma política **Cuidadoso** ou **Somente leitura** com **Domínios permitidos** explícitos.
4. Acompanhe a primeira execução em **Agentes › Aprovações** e **Agentes › Registro** antes de liberar sessões mais longas.

## De onde vêm esses fatos?

- [LLM06:2025 Excessive Agency, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm06-excessive-agency/)
- [Least privilege, glossário NIST CSRC](https://csrc.nist.gov/glossary/term/least_privilege)
- [Same-origin policy, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy)
