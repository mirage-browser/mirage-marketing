---
slug: "data-collection"
title: "Um navegador com perfis para coletar dados públicos da web"
description: "Como coletar dados públicos da web com perfis de navegador reais controlados pelo Playwright, e as regras a seguir: robots.txt, termos de uso, limites de frequência e dados pessoais."
answer: "Para dados públicos que exigem um navegador real, o Mirage roda perfis controlados com Playwright pela Local API, cada um com cookies, proxy e impressão digital coerente. Colete só o que é público e permitido: respeite o robots.txt e os termos, mantenha a frequência baixa e evite dados pessoais. Uma versão headless para servidor chega com o beta público."
updated: "2026-12-05"
---

## Quando a coleta de dados precisa de um navegador real?

Muitas páginas são montadas por JavaScript, carregam dados conforme você rola ou exigem uma sessão. Um cliente HTTP simples recebe uma casca vazia. Um perfil de navegador renderiza a página como o visitante a vê e mantém cookies entre execuções, então um coletor para monitorar preços, checar disponibilidade ou fazer pesquisa lê a mesma página que uma pessoa leria.

## Como controlo um perfil por código?

Inicie o perfil pela Local API e conecte o Playwright. O SDK faz isso em poucas linhas:

| Passo | Com o SDK |
|---|---|
| Encontrar ou criar um perfil | Listar perfis por tag ou criar um com proxy |
| Iniciá-lo | A chamada devolve uma conexão Playwright |
| Trabalhar | Seu código Playwright normal |
| Pará-lo | Cookies e armazenamento ficam salvos no perfil |

Há SDKs para TypeScript e Python, uma linha de comando e uma referência HTTP. Veja [automação](/docs/automation/).

## Que regras um coletor deve seguir?

- Leia o `robots.txt` e fique fora dos caminhos que ele fecha.
- Leia os termos do site. Se proibirem acesso automatizado, peça permissão ou use a API oficial.
- Mantenha a frequência baixa o bastante para não sobrecarregar o site e rode em horários tranquilos.
- Não colete dados pessoais sem base legal. Leis de privacidade como a GDPR e a LGPD também valem para dados coletados.
- Não entre numa conta para coletar dados que só aparecem para usuários logados, a menos que os termos permitam.
- Identifique-se e deixe um contato quando o dono do site pedir.

Nossa política de uso aceitável proíbe usar o Mirage para violar a lei ou os direitos de outras pessoas.

## Por que usar perfis em vez de um navegador só?

Perfis separados mantêm trabalhos separados: cada um tem seus cookies, sua região de proxy e seu armazenamento, então uma checagem de preços regional para a Alemanha não compartilha estado com outra para o Brasil. As chaves de API podem ser limitadas a perfis e permissões escolhidos, então um script coletor não toca os perfis com que sua equipe trabalha à mão.

## Quais são os limites?

Hoje o Mirage é um app de desktop. Um executor headless e uma imagem Docker para servidores Linux chegam com o beta público; até lá, frotas grandes são mais bem atendidas por ferramentas feitas para isso. O plano gratuito permite {free.apiBrowsers} pela API ao mesmo tempo, o Pro {pro.apiBrowsers#} e o Team {team.apiBrowsers#}. O primeiro núcleo é baseado no Firefox e é controlado pelo Playwright.

## Como começo?

O plano gratuito inclui a API. O Mirage ainda está em desenvolvimento: a alfa fechada não começou. Veja os [preços](/pricing/).
