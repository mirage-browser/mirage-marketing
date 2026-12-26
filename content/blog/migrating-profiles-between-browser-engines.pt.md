---
slug: "migrating-profiles-between-browser-engines"
title: "O que passa e o que muda ao migrar perfis do Chromium para o Firefox?"
seoTitle: "Migrar perfis de navegador do Chromium para o Firefox"
description: "O que passa sem perdas ao mover perfis de navegadores Chromium para Firefox, o que precisa mudar e como testar extensões e scripts com segurança."
answer: "Nomes, pastas, tags, notas, páginas iniciais, proxies e cookies passam sem perdas do Chromium para um núcleo Firefox. Impressões digitais, extensões do Chrome e scripts em Puppeteer ou Selenium não passam como estão: cada perfil ganha um dispositivo coerente para Firefox, complementos Firefox e automação via Playwright."
published: "2026-12-09"
updated: "2026-12-26"
tags: ["engine", "choosing"]
author: "Mirage Browser"
---

## O que passa sem perdas entre motores?

A camada operacional ao redor de um perfil quase não depende do motor. Ao mover perfis de ferramentas baseadas em Chromium — como Dolphin Anty ou AdsPower — para o Mirage, os metadados e as configurações de rede são mapeados diretamente sem redigitação manual.

| Item | Do Dolphin Anty | Do AdsPower |
|---|---|---|
| Nome do perfil e nota | Passam | Passam |
| Organização | Tags e status | Grupo vira pasta |
| Sistema operacional | Passa | Lido pelo user agent |
| Páginas iniciais | Passam | Passam |
| Proxy, credenciais e link de rotação | Passam | Passam |
| Cookies | Exportados à parte e soltos no perfil | Passam se marcados na exportação |

Antes de criar qualquer perfil, a prévia do importador conta tudo o que vem e sinaliza o que fica para trás — como proxies rotativos geridos pelo provedor, túneis SSH ou proxies do AdsPower referenciados apenas pelo número na lista.

## Por que uma impressão digital do Chromium não vai para um núcleo Firefox?

A impressão digital do navegador está ligada às entranhas do motor que desenha páginas e responde às APIs de JavaScript. Copiar uma assinatura de hardware e canvas do Chromium para um núcleo baseado em Firefox gera uma contradição imediata: por exemplo, o Gecko não expõe `navigator.deviceMemory` nem o comportamento próprio do Blink.

Em vez disso, cada perfil movido recebe um dispositivo novo e coerente do mesmo sistema operacional de desktop construído para Firefox. Como os sites veem outro motor de navegador, alguns serviços podem pedir que você entre novamente ou passe por uma verificação rotineira de login. Perfis que simulavam Android ou iOS viram dispositivos Windows de desktop quando o produto suporta apenas desktop. Idioma e fuso horário fixos dão lugar a valores alinhados à saída do proxy.

## O que acontece com extensões do Chrome, senhas e chaves 2FA?

Extensões da Chrome Web Store não rodam no Firefox. Você instala os complementos equivalentes do Firefox (pacotes `.xpi` ou do catálogo Mozilla Add-ons) no novo ambiente. Se o seu fluxo depende de uma extensão interna do Chrome sem versão para Firefox, mantenha esse fluxo no Chromium até existir versão para Firefox ou um núcleo Chromium ficar disponível.

Logins e senhas de sites vêm do AdsPower e do Dolphin Anty, e a chave 2FA também vem da exportação do AdsPower quando é um segredo base32. O Mirage os guarda criptografados no seu computador. Mantenha as outras chaves 2FA no seu app autenticador.

## Como os scripts em Puppeteer e Selenium diferem do Playwright?

Antidetects baseados em Chromium expõem o Chrome DevTools Protocol (CDP), usado por Puppeteer, Selenium e Playwright. Um núcleo baseado em Firefox não fala o CDP do Chromium, então a automação se conecta pelo protocolo do Playwright para Firefox.

| Pilha de automação | Roda no núcleo Firefox? | O que mudar |
|---|---|---|
| Playwright (`firefox.connect`) | Sim | Apontar a conexão para o endpoint e token do Mirage |
| Chamadas da API local do Dolphin Anty | Em grande parte | Ativar o modo de compatibilidade e trocar a linha do Playwright |
| Puppeteer ou scripts só CDP | Não | Reescrever para Playwright ou aguardar um núcleo Chromium |
| Selenium | Não no núcleo Firefox | Reescrever para Playwright ou rodar em um núcleo Chromium |

Detalhes de compatibilidade de endpoints e etapas exatas de mudança estão em [Migrar do Dolphin Anty ou AdsPower](/compare/move-from-dolphin-anty-or-adspower/) e [Importar de outros navegadores](/features/import-from-other-browsers/).

## Como uma equipe deve testar uma migração entre motores?

1. **Escolha cinco a dez perfis não críticos** que representem seus proxies, tamanhos de cookies e sites típicos.
2. **Importe esse lote primeiro** mantendo os originais intactos no Dolphin Anty ou no AdsPower para rodar ambos os navegadores lado a lado.
3. **Rode uma verificação de consistência** no novo perfil e abra seus painéis de trabalho para conferir se os cookies sobrevivem ou se pedem novo login.
4. **Valide os complementos do Firefox e os scripts do Playwright** nesse grupo piloto antes de mover centenas de perfis de produção.
5. **Mantenha um caminho de volta**: o Mirage permite desfazer um lote de importação inteiro com um botão se algo precisar de ajuste.

Para comparar os dois motores antes da troca, veja [Núcleo Firefox ou Chromium em um navegador antidetect](/blog/firefox-vs-chromium-core/).

## De onde vêm esses fatos?

- [Gecko, glossário do MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Gecko)
- [Browser Extensions (WebExtensions), documentação do MDN Web Docs](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions)
- [Browsers, documentação do Playwright](https://playwright.dev/docs/browsers)
- [Projeto Camoucat (antes Camoufox)](https://camoubrowser.com/)
