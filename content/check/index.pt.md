---
slug: "index"
title: "Como verificar a impressão digital do meu navegador?"
description: "Uma verificação gratuita do navegador: veja a impressão digital, o endereço IP, o fuso horário e os endereços WebRTC que os sites veem. Tudo é lido no seu navegador e nada é guardado."
answer: "Abra esta página no navegador que você quer verificar. Ela lê os mesmos valores que qualquer site pode ler: user agent, idiomas, fuso horário, tela, fontes, Canvas e WebGL, e depois mostra seu endereço IP e os endereços que o WebRTC revela. A impressão digital é calculada no seu navegador. Nada é salvo, e a página não usa cookies."
updated: "2026-12-05"
---

## O que esta verificação mostra?

Ela mostra o que um site pode descobrir sobre o seu navegador sem perguntar nada a você:

- a impressão digital: user agent, idiomas, fuso horário, tela, fontes, hashes de Canvas e WebGL, núcleos do processador e memória;
- a rede: seu endereço IP público, o país e o fuso horário dele;
- o WebRTC: os endereços locais e públicos que o navegador revela para conexões diretas.

Cada valor vem com uma explicação curta e um link para um artigo mais longo. Para o contexto, leia [O que é a impressão digital do navegador?](/blog/what-is-browser-fingerprinting/).

## Como leio o resultado?

Procure valores que discordam entre si, não uma nota. Um site que inspeciona visitantes compara os mesmos pares:

| Compare | Com | Uma divergência sugere |
|---|---|---|
| Fuso horário do navegador | Fuso horário do endereço IP | Um proxy ou uma VPN |
| Idiomas | País do endereço IP | Um navegador configurado em outro país |
| Endereço público do WebRTC | Endereço IP | O endereço real aparece por trás do proxy |
| Placa de vídeo do WebGL | Sistema operacional no user agent | Valores editados à mão |
| Fontes | Sistema operacional no user agent | Valores editados à mão |

Um resultado coerente não significa que o site vai aceitar o navegador. Significa que essas verificações não dão motivo para olhar mais de perto.

## O que é um vazamento de WebRTC?

O WebRTC permite ao navegador criar conexões diretas de áudio e vídeo. Para isso ele coleta seus próprios endereços de rede, e uma página pode lê-los. Se o navegador manda as páginas por um proxy mas o WebRTC passa por fora dele, a página vê dois endereços públicos: o do proxy e o real. Isso é um vazamento de WebRTC.

A verificação lista os endereços que o WebRTC devolveu e marca se o público coincide com o seu endereço IP. Se forem diferentes, limite o WebRTC à rota do proxy ou desative-o nas configurações do navegador. [Como configurar um proxy em um perfil de navegador](/blog/proxy-in-browser-profile/) explica isso para perfis separados.

## Algo é guardado ou enviado?

Os valores da impressão digital são lidos e mostrados no seu navegador e não são enviados a lugar nenhum. Para mostrar seu endereço IP público, país e fuso horário, a página faz uma requisição ao nosso servidor, porque o navegador não consegue ver o próprio endereço público. Nosso código não salva o endereço nem o grava em log. Para descobrir o endereço público que o WebRTC revela, seu navegador também consulta um servidor STUN público da Cloudflare, como faria em qualquer site que teste esse vazamento. A página não usa cookies e não guarda o resultado. Feche a aba e ele desaparece.

Para mostrar os resolvers DNS que o seu navegador usa, a página consulta três nomes aleatórios do nosso domínio e o nosso servidor DNS anota quais resolvers perguntaram. Ele guarda os endereços dos resolvers, não o seu, por 10 minutos para que a página possa lê-los, e depois os apaga. Se, usando um proxy, os seus resolvers são do seu provedor de internet, leia [o que é um vazamento de DNS](/blog/what-is-a-dns-leak-in-proxy/).

## Por que minha impressão digital importa?

A impressão digital permite a um site reconhecer um navegador numa visita posterior, mesmo depois de apagar os cookies. Isso ajuda contra fraude e é um problema para a privacidade. Também importa no trabalho: quando você mantém perfis de navegador separados para clientes, lojas ou regiões de teste diferentes, cada perfil deve parecer um dispositivo comum e coerente.

## Como verifico um perfil de navegador?

Abra esta página dentro do perfil, com o proxy dele ligado. O resultado deve descrever o dispositivo que o perfil deveria ser: o endereço IP do proxy, um fuso horário e idiomas que combinam com esse endereço, e nenhum segundo endereço público no WebRTC. Verifique de novo depois de trocar o proxy.
