---
slug: "qa-geo-testing"
title: "Como testar um site a partir de diferentes países e dispositivos"
description: "Como equipes de QA verificam um site do jeito que visitantes de outras regiões, idiomas e dispositivos o veem, usando perfis de navegador com proxy e impressão digital correspondente."
answer: "Para ver seu site como um visitante de outro país, abra-o num perfil de navegador cujo proxy sai nesse país e cujo idioma, fuso horário e tela combinam com ele. No Mirage cada perfil guarda essa configuração, então um testador abre o visitante alemão ou brasileiro com um clique, e o Playwright pode controlar o perfil em verificações automatizadas."
updated: "2026-12-05"
---

## Por que uma VPN não basta para testes regionais?

Um site decide o que mostrar a partir de mais coisas que o IP. Ele lê o idioma do navegador, o fuso horário, o tamanho da tela e as fontes. Se o IP diz Brasil enquanto o navegador diz inglês e um fuso horário europeu, você pode receber uma página misturada que nenhum visitante real vê. Um perfil de teste deve ser coerente.

## O que um perfil de teste contém?

| Configuração | De onde vem |
|---|---|
| Região de saída | O proxy que você atribui ao perfil. O Mirage o verifica e mostra o país |
| Idioma e fuso horário | Seguem a saída do proxy, ou são definidos à mão |
| Sistema operacional e tela | Escolhidos na criação do perfil |
| Cookies e armazenamento | Mantidos entre execuções, ou use um perfil descartável que começa limpo |

O Mirage não vende proxies. Você conecta os que tem.

## O que uma equipe de QA pode verificar assim?

- Preços, moeda e impostos mostrados a uma região.
- Seleção de idioma e redirecionamentos.
- Banners de consentimento que mudam conforme a lei, como na UE.
- Conteúdo regional, opções de entrega e meios de pagamento.
- Como um visitante que volta é tratado em comparação com um novo.

## Como automatizo as verificações?

Inicie um perfil a partir de um script pela Local API e conecte o Playwright a ele. O SDK para TypeScript e Python faz isso em poucas linhas, e a linha de comando serve para scripts de shell e CI num executor de desktop. O mesmo teste roda então contra o perfil de cada região. Veja [automação](/docs/automation/).

## Como uma equipe compartilha configurações de teste?

Coloque os perfis regionais num espaço de trabalho da equipe. Todo testador abre o mesmo perfil com as mesmas configurações, então um relatório de bug diz "perfil DE desktop" em vez de uma lista de configurações. O gravador Caixa-preta pode guardar um registro criptografado da sessão, com páginas, cliques e erros de rede, para anexar ao relatório.

## Quais são os limites?

O Mirage tem só perfis de desktop, então dispositivos móveis não são cobertos. Fontes e gráficos são desenhados pelo seu computador, então um perfil com outro sistema operacional é uma aproximação. Até a versão headless para servidor chegar com o beta público, execuções automatizadas precisam de um computador de mesa. Teste seus próprios sites ou sites que você tem permissão para testar.

## Como começo?

O plano gratuito tem {free.profiles} com a API incluída. O Mirage ainda está em desenvolvimento: a alfa fechada não começou. Veja os [preços](/pricing/).
