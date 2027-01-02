---
slug: "browser-profiles-vs-incognito"
title: "Perfis de navegador ou modo anônimo: qual é a diferença?"
description: "O modo anônimo esquece a sessão quando você o fecha. Um perfil de navegador mantém uma sessão separada pelo tempo que precisar. O que cada um esconde e o que nenhum dos dois esconde."
answer: "O modo anônimo abre uma sessão temporária que é apagada quando você fecha a janela. Um perfil de navegador é uma sessão separada e permanente, com cookies, histórico e extensões próprios. Os dois separam logins da janela principal. Nenhum muda seu IP ou a impressão digital do navegador, então o site ainda percebe que as visitas vêm do mesmo dispositivo."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["basics", "profiles"]
author: "Mirage Browser"
---

## O que o modo anônimo faz?

Ele mantém a sessão fora do seu dispositivo. Quando a última janela privada fecha, o navegador apaga os cookies, o histórico e os dados de formulário daquela sessão. Downloads e favoritos ficam.

Ele não esconde você da rede. Os próprios fabricantes de navegadores dizem isso: os sites que você visita, sua empresa ou escola e seu provedor de internet ainda veem a atividade. Todas as janelas privadas abertas ao mesmo tempo costumam compartilhar uma única sessão, então duas janelas privadas não são duas identidades separadas.

## O que um perfil de navegador faz?

Um perfil é uma cópia separada dos dados do navegador: cookies, histórico, favoritos, senhas salvas, extensões e configurações. Ele fica até você apagá-lo. Você pode estar logado no mesmo site com contas diferentes em dois perfis ao mesmo tempo. O login fica em mais lugares além dos cookies, por exemplo no IndexedDB: [onde o navegador guarda a sessão](/blog/where-browser-stores-session-cookies-indexeddb/) lista todos.

## Como eles se comparam?

| | Modo anônimo | Perfil de navegador | Perfil de navegador antidetect |
|---|---|---|---|
| Cookies separados da janela principal | Sim | Sim | Sim |
| A sessão sobrevive ao fechar a janela | Não | Sim | Sim |
| Várias sessões separadas ao mesmo tempo | Não, as janelas privadas compartilham uma | Sim | Sim |
| Endereço IP | O mesmo | O mesmo | Proxy próprio por perfil |
| Impressão digital | A mesma | A mesma | Conjunto próprio e coerente por perfil |
| Compartilhar com a equipe | Não | Não | Papéis e acesso compartilhado |

## Quando o modo anônimo basta?

Quando você quer que a sessão não deixe rastro no dispositivo: entrar numa conta em um computador compartilhado, ver como a página aparece para um visitante sem login ou abrir um link sem sua conta vinculada.

## Quando preciso de perfis separados?

Quando as sessões precisam durar. Contas de trabalho e pessoais, duas contas no mesmo serviço, um ambiente limpo para testes. Os perfis comuns do Chrome ou do Firefox fazem isso bem e são gratuitos.

## Quando os perfis comuns não bastam?

Quando o dispositivo e o endereço também precisam ser diferentes, ou quando várias pessoas trabalham com as mesmas sessões:

- uma agência mantém separadas as sessões de cada cliente e passa um perfil de um gerente para outro;
- uma equipe de QA testa um site como visitante de outro país, com fuso horário e idioma correspondentes;
- um vendedor administra várias lojas, cada uma com sua sessão de administração e seu endereço.

É isso que um navegador antidetect acrescenta: um proxy e uma impressão digital coerente para cada perfil, e acesso de equipe. Veja [O que é um navegador antidetect?](/blog/what-is-an-antidetect-browser/) e o cenário para [agências](/use-cases/agencies/). Ele não muda as regras dos sites que você usa.

## Como verifico o que um site vê?

Abra [/check/](/check/) numa janela normal, numa janela privada e em outro perfil. O endereço IP e a maioria dos valores da impressão digital serão os mesmos nos três. Essa é a parte que nem o modo anônimo nem um perfil comum mudam.

## De onde vêm esses fatos?

- [Browse in Incognito mode, Google Chrome Help](https://support.google.com/chrome/answer/95464)
- [Private Browsing: use Firefox without saving history, Mozilla Support](https://support.mozilla.org/en-US/kb/private-browsing-use-firefox-without-history)
- [Common myths about private browsing, Mozilla Support](https://support.mozilla.org/en-US/kb/common-myths-about-private-browsing)
- [Profiles: where Firefox stores your user data, Mozilla Support](https://support.mozilla.org/en-US/kb/profiles-where-firefox-stores-user-data)
