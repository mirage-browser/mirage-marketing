---
slug: "firefox-vs-chromium-core"
title: "Firefox ou Chromium: o Firefox usa Chromium?"
description: "Não, o Firefox não usa o Chromium: ele roda no próprio motor, o Gecko. Quais navegadores usam o Chromium, em que diferem e qual núcleo escolher no antidetect."
answer: "Não, o Firefox não usa o Chromium. Ele roda no Gecko, um motor feito pela Mozilla, enquanto Chrome, Edge, Opera e Brave são baseados no Chromium e no motor Blink. Na prática mudam as extensões, as ferramentas de automação e o navegador em que os sites são testados. Num navegador antidetect, escolha o núcleo pelas suas ferramentas."
updated: "2026-12-26"
published: "2026-12-05"
tags: ["basics", "engine"]
author: "Mirage Browser"
---

## O que é o Chromium?

O Chromium é o projeto de navegador de código aberto do Google e a base do Chrome. Ele também funciona como navegador independente; o Chrome acrescenta codecs de mídia, serviços ligados a uma conta do Google e atualizações automáticas. Edge, Opera, Brave, Vivaldi e Samsung Internet também são feitos sobre o Chromium.

## Qual motor o Firefox usa no lugar do Chromium?

O Firefox desenha as páginas com o Gecko e executa os scripts com o SpiderMonkey. A Mozilla desenvolve os dois. O Chromium desenha as páginas com o Blink e executa os scripts com o V8. A própria ajuda da Mozilla diz que o Firefox não é baseado no Chromium e que é um dos últimos grandes navegadores de que se pode dizer isso.

No iPhone e no iPad é diferente: Firefox, Chrome e os demais navegadores mostram ali as páginas com o WebKit, o motor da Apple.

## Quais navegadores são baseados no Chromium e quais não são?

| Navegador | Motor | Baseado no Chromium? |
|---|---|---|
| Chrome, Edge, Opera, Brave | Blink | Sim |
| Firefox, Tor Browser | Gecko | Não |
| Safari | WebKit | Não |

O Blink nasceu como uma bifurcação de uma parte do WebKit, então o Chromium e o Safari têm um ancestral em comum. O Gecko não vem dessa linha.

## Qual é a diferença entre Firefox e Chromium na prática?

| | Navegadores baseados no Chromium | Firefox |
|---|---|---|
| Motor de JavaScript | V8 | SpiderMonkey |
| Participação em todos os dispositivos, novembro de 2026 | Chrome sozinho: cerca de 70% | Cerca de 2,5% |
| Extensões | Chrome Web Store | Complementos do Firefox |
| Automação | Playwright, Puppeteer, Selenium | Selenium, Puppeteer com WebDriver BiDi, Playwright com build própria |
| Nova versão principal | Chrome: a cada duas semanas desde setembro de 2026 | A cada duas semanas desde setembro de 2026 |

No uso diário você quase não percebe o motor. Ele aparece quando uma extensão existe só para um navegador, quando um script espera o Chrome DevTools Protocol ou quando uma página foi testada só no Chrome. Mais sobre os protocolos: [CDP e WebDriver BiDi](/blog/cdp-vs-webdriver-bidi/).

## Qual é melhor, Firefox ou Chromium?

Nenhum é melhor em tudo:

- **Escolha um navegador baseado no Chromium** se você precisa de extensões da Chrome Web Store, de scripts que usam o Chrome DevTools Protocol ou do mesmo motor que a maioria dos visitantes do seu site.
- **Escolha o Firefox** se você quer um navegador que não dependa do motor do Google.
- **Tenha os dois** se você cria ou testa sites: uma página que funciona no Blink pode quebrar no Gecko.

## Núcleo Firefox ou Chromium em um navegador antidetect: qual escolher?

Um navegador antidetect traz uma versão modificada de um dos motores, e essa versão decide qual impressão digital o perfil pode apresentar de forma honesta. Por isso, escolha pelo que o seu trabalho exige:

1. Liste as extensões e ferramentas de automação sem as quais você não consegue trabalhar.
2. Verifique se os sites com que você trabalha se comportam bem nesse motor.
3. Decida se você vai precisar de novos perfis nesse motor por anos e confira se o fornecedor ainda os cria.
4. Use alguns perfis por uma semana antes de migrar tudo.

Por que um produto pode precisar dos dois: [núcleos Firefox e Chromium no Mirage](/blog/antidetect-browser-firefox-and-chromium/).

## O motor precisa combinar com a impressão digital?

Sim. Um perfil que diz ser Chrome enquanto roda sobre o Firefox se contradiz, e scripts podem notar a diferença no comportamento do motor. Um núcleo baseado no Firefox deve se apresentar como Firefox, e um núcleo baseado no Chromium, como um navegador Chromium.

## Um navegador raro é um problema?

Pode ser. Menos pessoas usam o Firefox, então um perfil Firefox fica numa multidão menor. Isso não é um defeito enquanto o perfil parecer um usuário comum do Firefox, com fontes, tela e gráficos que combinam com o sistema operacional. Alguns sites testam principalmente no Chrome, e de vez em quando uma página funciona pior no Firefox.

## Qual motor os produtos antidetect usam?

A maioria usa um núcleo baseado no Chromium. Alguns também oferecem um baseado no Firefox. O Multilogin deixou de criar novos perfis baseados no Firefox na versão 12.19. O motor de cada produto, com fontes, está na nossa [comparação](/compare/).

## O que o Mirage usa?

O primeiro núcleo do Mirage é baseado no Firefox e construído sobre o projeto de código aberto [Camoucat, antes Camoufox](/blog/camoufox-alternatives/). Um núcleo baseado no Chromium está em desenvolvimento e ainda não é oferecido: quando for lançado, você escolherá Firefox ou Chrome ao criar um perfil. O Firefox comum também funciona com Selenium e Puppeteer, mas o núcleo do Mirage baseado no Firefox aceita só o Playwright. Até o núcleo Chromium ser lançado, um fluxo que depende de extensões do Chrome, Puppeteer ou Selenium precisa de um produto baseado no Chromium. Veja [núcleos do navegador](/features/browser-cores/).

## De onde vêm esses fatos?

- [Perguntas frequentes do Firefox, Mozilla](https://www.firefox.com/en-US/more/faq/)
- [Gecko, glossário do MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Gecko)
- [Blink, glossário do MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Blink)
- [O que são Chromium e Chrome, Chrome for Developers](https://developer.chrome.com/docs/web-platform/chrome-chromium)
- [Motores de navegador no iOS, blog da Mozilla](https://blog.mozilla.org/en/mozilla/internet-policy/apple-ios-browser-engine-rules/)
- [Sobre o Tor Browser, Tor Project](https://support.torproject.org/tor-browser/getting-started/about-tor-browser/)
- [Participação dos navegadores no mundo, StatCounter](https://gs.statcounter.com/browser-market-share)
- [Suporte ao WebDriver BiDi, documentação do Puppeteer](https://pptr.dev/webdriver-bidi)
- [Navegadores, documentação do Playwright](https://playwright.dev/docs/browsers)
- [Firefox, documentação do Selenium](https://www.selenium.dev/documentation/webdriver/browsers/firefox/)
- [Novo ritmo de versões do Firefox, blog da Mozilla](https://blog.mozilla.org/sumo/2026/08/19/firefox-new-release-cadence-and-what-to-expect/)
- [Ciclo de duas semanas do Chrome, Chrome for Developers](https://developer.chrome.com/blog/chrome-two-week-start)
- [Projeto Camoucat](https://camoubrowser.com/)
- [Notas de versão do Multilogin](https://multilogin.com/release-notes/)
