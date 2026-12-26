---
slug: "firefox-based-antidetect-browsers"
title: "Quais navegadores antidetect são baseados no Firefox?"
seoTitle: "Navegadores antidetect com Firefox: versões, planos e API"
description: "Cinco produtos em que dá para criar perfis Firefox hoje, por versão, plano gratuito e API, e dois que abandonaram o Firefox. Conferido em dezembro de 2026."
answer: "Em 26 de dezembro de 2026, AdsPower, AliasMode, BitBrowser, Kameleo e MoreLogin permitem criar perfis baseados no Firefox. AliasMode, BitBrowser, Kameleo e MoreLogin listam Firefox e API no plano gratuito. Multilogin e Donut Browser já não oferecem Firefox para perfis novos. O Mirage é construído sobre o Firefox, mas ainda não foi lançado."
updated: "2026-12-26"
published: "2026-12-26"
tags: ["choosing", "engine"]
author: "Mirage Browser"
---

## Em quais produtos dá para criar um perfil Firefox hoje?

Nós fazemos o Mirage, então leia isto como a lista de um fabricante e confira as páginas indicadas. Tudo sobre os outros vem das páginas deles, lidas em 26 de dezembro de 2026. Não instalamos os produtos. A ordem é alfabética, e o nosso vem por último porque ainda não foi lançado.

| Navegador | Versão do Firefox que informa | Firefox no plano gratuito | API no plano gratuito | Funciona em |
|---|---|---|---|---|
| AdsPower | 159 no Windows e no macOS | A tabela de preços não deixa claro | Não | Windows, macOS, Linux |
| AliasMode | 159 | Sim, perfis sem limite | Sim | Windows, macOS, Linux |
| BitBrowser | Não informada | Sim, 10 | Sim | Windows, macOS |
| Kameleo | 162 | Sim, 2 navegadores ao mesmo tempo, 300 minutos por mês | Sim | Windows, macOS, Docker |
| MoreLogin | Não informada | Sim, 2 perfis | Sim | Windows, macOS, Linux |
| Mirage | Ainda não lançado | Previsto | Prevista | Primeiro macOS e Linux |

A lista não é completa. Produtos menores também oferecem Firefox, e alguns só o citam em um plano pago.

## Quais navegadores antidetect abandonaram o Firefox?

Duas mudanças deste ano ainda surpreendem quem segue análises antigas:

- **Multilogin.** Desde a versão 12.19, de 1º de dezembro de 2026, não é mais possível criar nem clonar perfis Stealthfox, os baseados no Firefox. Os perfis novos rodam no navegador baseado em Chromium.
- **Donut Browser.** O registro de mudanças encerra o suporte ao Camoufox, o motor Firefox do projeto, na versão 0.28.0, de 8 de julho de 2026. Agora o projeto cita um só motor, um fork do Chromium.

GoLogin, Dolphin Anty, Octo Browser e Incogniton descrevem seus navegadores como baseados em Chromium. A página do Nstbrowser cita o Firefox, mas o guia diz que os perfis rodam só no núcleo Chrome dele.

## Por que eu escolheria um núcleo Firefox?

- **É outro grupo.** A maioria dos produtos antidetect roda sobre Chromium. Um perfil Firefox não compartilha o motor com eles.
- **Não há Client Hints.** O Firefox não envia cabeçalhos `Sec-CH-UA`, então há um conjunto de valores a menos para manter coerente. Mais em [User-Agent Client Hints](/blog/user-agent-vs-client-hints/).
- **O motor é aberto.** O fabricante pode mudar valores no código do próprio navegador. Pergunte se ele faz isso ali ou com scripts na página: a [diferença importa](/blog/engine-level-fingerprint-spoofing/).
- **Você testa sites.** Um teste no Firefox encontra problemas que nenhum navegador Chromium mostra.

O Firefox não torna ninguém invisível. Ele é menos usado que o Chrome, então em alguns sites um visitante com Firefox chama mais atenção.

## Quando o Chromium é a melhor escolha?

Quando o trabalho depende de extensões do Chrome, do Puppeteer ou de um site testado sobretudo no Chrome. AdsPower, AliasMode, BitBrowser, Kameleo e MoreLogin têm os dois motores, então dá para decidir perfil a perfil. A comparação completa está em [Núcleo Firefox ou Chromium](/blog/firefox-vs-chromium-core/).

## Como automatizo um perfil Firefox?

Não com o Chrome DevTools Protocol, que a maioria dos exemplos prontos usa. Cada fabricante documenta o seu caminho:

| Navegador | Caminho documentado para o Firefox |
|---|---|
| AdsPower | Selenium pela porta Marionette, Firefox 123 ou mais novo |
| AliasMode | Playwright, `firefox.connect()` com o endereço da Local API |
| BitBrowser | Scripts pelo protocolo BiDi, desde a versão 7.2.1 |
| Kameleo | Playwright, aberto por uma classe auxiliar do SDK |
| MoreLogin | Não achamos exemplo para Firefox; pergunte antes de pagar |

A diferença entre os protocolos está em [CDP ou WebDriver BiDi](/blog/cdp-vs-webdriver-bidi/).

## Como escolher entre eles?

1. **Compare a versão com a atual.** O próprio Firefox está na 162. Um núcleo várias versões atrás pode chamar atenção e não tem as correções de segurança recentes. Veja [por que a versão do navegador importa](/blog/browser-version-in-antidetect/).
2. **Pergunte com que frequência ele é atualizado.** Olhe as datas nas notas de versão, não a promessa da página inicial.
3. **Rode o seu próprio script** em um perfil Firefox durante o teste. "API incluída" pode querer dizer só Chrome.
4. **Pergunte quem consegue ler os perfis na nuvem.** Um perfil guarda sessões abertas.
5. **Pense na saída.** Uma impressão digital pertence ao seu motor, então um perfil Firefox não pode virar Chromium depois. O caso do Multilogin mostra que um motor pode ser retirado.

Se uma só pessoa escreve o código e ninguém abre os perfis à mão, uma biblioteca pode bastar. Nós as comparamos em [Camoufox e alternativas](/blog/camoufox-alternatives/).

## O que o Mirage vai oferecer com Firefox?

O Mirage roda todos os perfis em um núcleo baseado no Firefox, construído sobre o projeto aberto Camoucat, antes chamado Camoufox. Scripts se conectam com Playwright pelo [SDK](/features/automation-sdk/), agentes de IA pelo [servidor MCP](/features/ai-agents-mcp/) embutido, e os perfis na nuvem são [criptografados de ponta a ponta](/features/cloud-sync/). O plano gratuito previsto tem {free.profiles}, com a API incluída.

Os limites: o Mirage está em desenvolvimento e não pode ser baixado, a alfa fechada não começou e o núcleo Chromium não está pronto. Se você precisa de perfis Firefox nesta semana, escolha um da tabela. Se pode esperar, entre na lista de espera na [página de download](/download/).

## De onde vêm esses fatos?

- [Notas de versão, AdsPower](https://www.adspower.com/release/2026-11-week-4)
- [Preços, AdsPower](https://www.adspower.com/pricing)
- [Local API, Selenium com Firefox, AdsPower](https://localapi-doc-en.adspower.com/docs/K4IsTq)
- [AliasMode Firefox](https://aliasmode.com/firefox/)
- [Local API, AliasMode](https://aliasmode.com/docs/local-api/)
- [Preços, BitBrowser](https://www.bitbrowser.net/price)
- [Versão 7.2.1, BitBrowser](https://www.bitbrowser.net/updatelog/bitbrowser-7.2.1-upgrade-log)
- [Versões dos núcleos, Kameleo](https://kameleo.io/browser-kernel-releases)
- [Planos, ajuda do Kameleo](https://help.kameleo.io/article/51-subscription-plans-overview)
- [Playwright, documentação do Kameleo](https://developer.kameleo.io/integrations/playwright/)
- [Preços, MoreLogin](https://www.morelogin.com/pricing/)
- [Criar um perfil, ajuda do MoreLogin](https://support.morelogin.com/en/articles/10198892-advanced-create)
- [Notas de versão, Multilogin](https://multilogin.com/release-notes/)
- [Registro de mudanças do Donut Browser](https://github.com/donutbrowser/donutbrowser/blob/main/CHANGELOG.md)
- [Orbita, documentação do GoLogin](https://gologin.com/docs/orbita-browser)
- [Guia de perfis, Dolphin Anty](https://docs.dolphin-anty.com/en/getting-started/guidelines-for-setting-up-a-profile-dolphin-anty)
- [Atualizações do Chromium, blog do Octo Browser](https://blog.octobrowser.net/chromium-updates-for-antidetect-multiaccounting-browsers)
- [Registro de mudanças do Incogniton](https://docs.incogniton.com/changelog)
- [Criar um perfil, Nstbrowser](https://docs.nstbrowser.io/guide/fingerprint-browser/create.html)
- [Notas de versão, Firefox](https://www.firefox.com/en-US/firefox/notes/)
