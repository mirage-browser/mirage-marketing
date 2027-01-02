---
slug: "antidetect-browser-firefox-and-chromium"
title: "Por que um navegador antidetect precisa de um núcleo Firefox e de um Chromium?"
seoTitle: "Por que um antidetect precisa de Firefox e Chromium"
description: "Por que o Mirage é construído em torno de dois motores de navegador, o que continua igual para um perfil em qualquer um deles, o que muda e em que ponto está hoje o núcleo Chromium."
answer: "Porque o trabalho é diferente. Extensões do Chrome, Puppeteer, Selenium e sites testados principalmente no Chrome precisam de Chromium. Quem usa Playwright ou quer um motor diferente do seu nicho tem o Firefox. Hoje os perfis do Mirage rodam num núcleo Firefox; o núcleo Chromium segue os mesmos princípios e ainda não é oferecido."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["engine", "choosing"]
author: "Mirage Browser"
---

## Por que não um só motor?

Cada motor fecha algumas portas. Um navegador baseado em Chromium roda extensões do Chrome e fala o Chrome DevTools Protocol, então Puppeteer, Selenium e a maioria dos scripts existentes funcionam com ele. Um navegador baseado em Firefox pode ser modificado a fundo a partir do código aberto e se destaca da multidão de navegadores Chromium. Um produto com um só motor pede que você abra mão de uma dessas coisas. Uma tabela comparativa está em [Núcleo Firefox ou Chromium num navegador antidetect?](/blog/firefox-vs-chromium-core/). Veja quais produtos oferecem Firefox hoje em [navegadores antidetect baseados no Firefox](/blog/firefox-based-antidetect-browsers/).

## O que é igual nos dois núcleos do Mirage?

O modelo de perfil não depende do motor:

- **Mudanças dentro do motor.** Os valores da impressão digital são alterados no código C++ do navegador e entregues na inicialização, não sobrescritos por scripts na página. Por que isso importa está em [Como um navegador antidetect muda a impressão digital?](/blog/engine-level-fingerprint-spoofing/).
- **Um dispositivo completo, não valores aleatórios.** Um perfil recebe um dispositivo gravado de um computador real, e dois perfis seus nunca recebem o mesmo dispositivo com as mesmas fontes e vozes.
- **O sistema do seu computador por padrão.** Fontes, emoji e gráficos são desenhados pelo seu computador, então um perfil de outro sistema é possível, mas o editor avisa.
- **A rede decide o lugar.** Fuso horário, idioma e coordenadas seguem a saída do proxy, e o WebRTC passa pelo proxy ou fica desligado.
- **As mesmas ferramentas.** Proxies, cookies, o SDK, agentes de IA, o sincronizador e os cenários funcionam com um perfil em qualquer núcleo.

## Em que eles diferem?

| | Núcleo baseado em Firefox | Núcleo baseado em Chromium |
|---|---|---|
| Se apresenta como | Firefox | Um navegador Chromium |
| Extensões | Complementos do Firefox | Extensões do Chrome |
| Automação | Playwright | Playwright, Puppeteer, Selenium, CDP |
| Estado no Mirage | Pronto, padrão em todo perfil | Em desenvolvimento, ainda não oferecido |

O motor é escolhido quando o perfil é criado e não pode ser trocado depois. Uma impressão digital pertence ao seu motor: um perfil que diz ser Chrome enquanto roda por dentro com Firefox se contradiz.

## Em que ponto está hoje o núcleo Chromium?

Com honestidade: ele não foi lançado. O aplicativo está pronto para ele: perfis, inicialização, proxies, gravações, o agente e as conexões do Puppeteer foram feitos para os dois motores. O núcleo em si precisa ser compilado a partir do código-fonte com nossas mudanças e passar nos testes em Linux, Windows e macOS. Até lá, todos os perfis do Mirage rodam no Firefox, e um fluxo que não vive sem extensões do Chrome ou Puppeteer ainda precisa de um produto baseado em Chromium. O que já está pronto aparece no [resumo de dezembro de 2026](/changelog/2026-12/).

Quando o núcleo for lançado, o campo **Navegador** em **Novo perfil** oferecerá Chrome, e o primeiro perfil Chrome baixará o núcleo em segundo plano.

## Qual núcleo escolher quando os dois estiverem disponíveis?

1. Liste as extensões e ferramentas de automação sem as quais você não trabalha. Extensões do Chrome ou Puppeteer significam Chromium.
2. Verifique como os sites com que você trabalha se comportam em cada motor.
3. Prefira o motor que a maior parte do seu público usa, a menos que tenha um motivo para se destacar.
4. Crie alguns perfis no novo motor e use-os por uma semana antes de mover tudo.

## Posso passar um perfil de um núcleo para outro?

Não. A mudança trocaria toda a impressão digital de uma vez, e os sites veriam outro navegador na mesma conta. Crie um perfil novo no outro motor e entre na conta por lá. O que se mantém quando um perfil muda de motor, e o que se perde, está em [migrar perfis entre motores de navegador](/blog/migrating-profiles-between-browser-engines/).

## De onde vêm esses fatos?

- [Projeto Camoucat (antes Camoufox)](https://camoubrowser.com/)
- [The Chromium Projects](https://www.chromium.org/Home/)
- [Chrome DevTools Protocol](https://chromedevtools.github.io/devtools-protocol/)
- [Gecko, glossário do MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Gecko)
