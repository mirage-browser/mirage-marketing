---
slug: "move-from-dolphin-anty-or-adspower"
title: "Como migrar do Dolphin Anty ou do AdsPower para o Mirage"
description: "O que o importador do Mirage traz do Dolphin Anty e do AdsPower, o que muda nos seus perfis e o que você configura de novo."
answer: "O Mirage importa perfis do Dolphin Anty pela Dolphin API e do AdsPower por uma exportação em Excel. Nomes, notas, pastas ou tags, páginas iniciais e proxies são levados, com uma prévia antes de criar algo. Cada perfil recebe uma nova impressão digital de dispositivo, porque o Mirage roda um núcleo baseado no Firefox. Logins e senhas também vão."
updated: "2026-12-26"
---

## O que é levado?

| Dados | Do Dolphin Anty | Do AdsPower |
|---|---|---|
| Nome e nota do perfil | Sim | Sim |
| Tags, pastas, status | Tags e status | O grupo vira uma pasta |
| Sistema operacional | Sim | Sim, lido do user agent |
| Páginas iniciais | Sim | Sim |
| Proxy com login, senha e link de troca de IP | Sim | Sim |
| Cookies | Exportados no Dolphin Anty e importados à parte | Sim, se você marcar cookies na exportação |
| Login e senha do site | Sim | Sim |
| Chave 2FA | Não | Sim, se for um segredo base32 |
| Impressão digital do dispositivo | Não, uma nova é gerada | Não, uma nova é gerada |

## O que muda num perfil migrado?

Os perfis do Dolphin Anty e a maioria dos perfis do AdsPower usam um núcleo baseado no Chromium. O Mirage roda um núcleo baseado no Firefox, e uma impressão digital copiada do Chromium o contradiria. Cada perfil migrado recebe um novo dispositivo coerente do mesmo sistema operacional.

Os sites podem notar o navegador novo e pedir que você entre de novo ou confirme que é você. Migre alguns perfis primeiro, rode a autoverificação no Mirage e abra-os nas suas contas antes de migrar o resto.

## O que fica para trás?

A prévia conta cada um destes itens antes da importação:

- chaves 2FA que não são um segredo base32, que você mantém no seu app autenticador;
- proxies rotativos gerenciados por um provedor e túneis SSH;
- proxies do AdsPower informados só pelo número na lista de proxies do AdsPower;
- cookies cortados pelo limite da célula do Excel, que você exporta à parte;
- dispositivos Android e iOS, que viram Windows porque o Mirage só tem dispositivos de desktop;
- um fuso horário ou idioma fixo, porque o Mirage segue a saída do proxy;
- extensões do Chrome, que você troca pelas versões para Firefox.

## Como migro do Dolphin Anty?

1. No Dolphin Anty abra sua área pessoal, depois API, e crie um token.
2. No Mirage abra **Perfis**, escolha **Migrar de outro navegador antidetect…**, selecione Dolphin Anty e cole o token.
3. Confira a prévia e importe.

O Mirage envia o token só para a Dolphin API, usa-o uma vez e não o guarda. Ele lê até 1.000 perfis de uma vez. Perfis protegidos por senha não são lidos e são contados na prévia.

## Como migro do AdsPower?

1. No AdsPower selecione os perfis, depois Export, Excel. Marque cookies e as colunas de proxy.
2. No Mirage abra a migração, escolha AdsPower e selecione o arquivo. XLSX, CSV e o modelo TXT do AdsPower são lidos.
3. Confira a prévia e importe.

## Posso desfazer a migração?

Sim. A importação inteira pode ser desfeita com um botão, e nada muda no Dolphin Anty ou no AdsPower. Seus perfis antigos ficam onde estavam, então você pode usar os dois produtos lado a lado enquanto testa.

## Meus scripts de automação vão continuar funcionando?

Scripts escritos para a API local do Dolphin Anty podem rodar contra o Mirage: você muda o endereço, o token e uma linha que conecta o Playwright. O núcleo baseado no Firefox é controlado pelo Playwright. Scripts que usam Puppeteer ou Selenium vão precisar do núcleo baseado no Chrome, que está sendo liberado computador por computador, ou ser reescritos para Playwright. Veja [Migrar um script do Dolphin Anty](/docs/automation/dolphin/).

## E GoLogin, Multilogin e Octo Browser?

O Mirage também lê os perfis deles, com um token de API que você cola. O token vai só para aquele serviço, é usado uma vez e não é guardado. O GoLogin dá acesso à API nos planos pagos, e o Octo Browser a partir do plano Base. Do GoLogin os cookies são levados. Do Multilogin e do Octo Browser você os exporta e solta os arquivos sobre os perfis.

Os passos completos estão no guia [Migrar do Dolphin Anty ou do AdsPower](/docs/guides/migration/). Compare os produtos antes: [Mirage vs Dolphin Anty](/compare/mirage-vs-dolphin-anty/), [Mirage vs AdsPower](/compare/mirage-vs-adspower/).
