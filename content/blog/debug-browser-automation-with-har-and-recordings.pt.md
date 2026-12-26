---
slug: "debug-browser-automation-with-har-and-recordings"
title: "Como depurar automações instáveis com HAR e gravações?"
description: "Logs de console perdem limites 429, redirecionamentos e quedas de proxy. Combine rastros HAR 1.2 com gravações criptografadas da caixa-preta e limpe segredos."
answer: "Logs de console raramente mostram redirecionamentos falhos, limites HTTP 429, quedas de proxy ou mudanças silenciosas de DOM. Combine um log de rede HAR 1.2 com uma gravação criptografada da caixa-preta que alinha cliques, capturas e códigos de status, e remova cookies e tokens antes de compartilhar."
published: "2026-12-08"
updated: "2026-12-26"
tags: ["automation", "debugging", "recordings"]
author: "Mirage Browser"
---

## Por que logs de console perdem a maioria das falhas de automação?

Quando um script do Playwright ou cenário sem código falha em produção, a saída padrão geralmente termina com um timeout genérico como `TimeoutError: locator.click: Timeout 30000ms exceeded`. Essa linha diz qual seletor expirou, não por que o elemento nunca apareceu.

Logs de console sozinhos deixam passar as quatro causas-raiz mais comuns na automação:

- **Redirecionamentos de autenticação falhos**: um callback OAuth ou POST de login devolveu `302` de volta para `/login` em vez de `/dashboard`, e o script continuou aguardando o seletor alvo.
- **Limites de taxa e bloqueios**: uma chamada de API devolveu HTTP `429 Too Many Requests` ou `403 Forbidden`, deixando o spinner girando sem parar e sem exceção JS não tratada.
- **Proxies expirados ou desconectados**: o túnel do proxy caiu no meio da sessão (`ERR_PROXY_CONNECTION_FAILED` ou timeout de DNS) enquanto o DOM ficou em branco.
- **Seletores alterados**: o site publicou uma mudança de marcação, moveu um botão para dentro de um shadow root ou colocou um banner modal sobre o elemento alvo.

Sem enxergar ao mesmo tempo o que a rede respondeu e o que estava na tela naquele segundo, você acaba chutando e adicionando pausas cegas com `waitForTimeout`.

## O que um rastro HAR revela sobre execuções que falharam?

Um arquivo HAR (HTTP Archive) 1.2 registra cada requisição e resposta HTTP em JSON: URL, método, cabeçalhos, código de status, tempos e corpo da resposta. Ler um [arquivo HAR](/blog/what-is-a-har-file/) transforma timeouts vagos em fatos concretos de rede:

| Sintoma da falha | O que conferir no HAR |
|---|---|
| Script trava no indicador de carregamento | `response.status` com `429`, `403` ou `502` em chamadas `fetch`/XHR em segundo plano |
| Perfil abre página deslogada | Cadeia de redirecionamentos (`302`/`307`) e cabeçalhos `Set-Cookie` no login |
| Página para de carregar no meio do fluxo | Entradas com `time: 0`, status ausente ou travamentos de conexão de proxy em `timings` |
| Dados errados extraídos | Payload JSON real em `response.content.text` versus o que o seletor esperava |

Comparar dois rastros HAR — um da execução verde de ontem e outro da falha de hoje — destaca na hora novos parâmetros de API, caminhos alterados ou cabeçalhos ausentes.

## Como gravações criptografadas da caixa-preta completam o quadro?

Logs de rede mostram os pacotes, não onde o usuário ou script clicou nem o que cobriu a tela. Se um banner de cookies, janela modal ou classe CSS alterada bloqueou um clique, o HAR parece totalmente saudável (`200 OK` em tudo).

No Mirage, ativar as [gravações de sessão](/features/session-recordings/) captura telemetria criptografada da caixa-preta localmente na sua máquina e alinha cada camada na mesma linha do tempo:

- **Momentos**: pontos de virada sinalizados automaticamente mais marcas manuais por atalho (`Ctrl+Shift+M` / `Cmd+Shift+M`) com captura anexada.
- **Requisições e Conexões**: requisições HTTP completas e tráfego WebSocket filtráveis por host, método ou status de erro.
- **Atividade da página**: avisos de console, exceções de execução e diálogos do navegador (`alert`, `confirm`).
- **Captura de tela e Reprodução da página**: captura visual da tela ao lado de uma reconstrução estática do DOM a partir da marcação gravada para inspecionar os seletores exatos no instante da falha.
- **Aba API**: agrupa requisições em endpoints normalizados (trocando IDs por `{id}`, `{uuid}`, `{token}`) e permite rodar **Comparar com a gravação** para ver quais endpoints surgiram, sumiram ou mudaram de status.

Como cada gravação é criptografada com a chave do seu dispositivo, ela nunca sai do computador e só abre na máquina que a capturou.

## Qual é o checklist passo a passo para triar uma execução quebrada?

1. **Confira primeiro o log da execução** para obter o timestamp exato e o passo ou seletor que falhou.
2. **Abra a gravação da caixa-preta** em torno desse timestamp e inspecione **Momentos** e **Captura de tela** para ver se havia modal, CAPTCHA, redirecionamento ou tela em branco.
3. **Abra Reprodução da página** se a página carregou mas o clique errou: verifique se papel, rótulo ou classe CSS do elemento mudou.
4. **Filtre Requisições por `4xx`/`5xx`** ou confira **Conexões** para achar WebSockets derrubados e handshakes de proxy travados.
5. **Rode Compare with recording** na aba **API** contra uma execução anterior saudável para detectar endpoints alterados ou regressões de status HTTP.

## Como higienizar segredos de um HAR antes de compartilhar?

Uma exportação HAR completa inclui os cabeçalhos `Cookie`, `Set-Cookie` e `Authorization`, além de tokens de sessão em query strings e corpos JSON. O Chrome e o Edge omitem esses três cabeçalhos por padrão, mas tokens em outras partes do arquivo podem permanecer. Enviar um HAR bruto para um rastreador de bugs ou chat entrega sessões ativas.

Antes de mandar um arquivo HAR para outro desenvolvedor:

- Remova cabeçalhos `Cookie`, `Set-Cookie`, `Authorization`, `X-Api-Key` e `Proxy-Authorization`.
- Limpe tokens bearer, senhas ou campos pessoais de URLs e payloads POST.
- Recorte o arquivo para a janela de tempo da falha em vez de exportar um dia inteiro de trabalho.

No player do Mirage, **Salvar HAR** omite cookies e tokens por padrão a menos que você marque explicitamente para incluí-los, e a aba **API** lista credenciais por nome e tipo em vez do valor — ou você pode clicar em **Salvar Markdown** para compartilhar um mapa limpo de endpoints sem nenhum segredo de payload.

## De onde vêm esses fatos?

- [HTTP Archive (HAR) format, rascunho W3C](https://w3c.github.io/web-performance/specs/HAR/Overview.html)
- [429 Too Many Requests, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429)
- [Trace Viewer, documentação do Playwright](https://playwright.dev/docs/trace-viewer)
- [Referência do painel Network, Chrome DevTools](https://developer.chrome.com/docs/devtools/network/reference)
