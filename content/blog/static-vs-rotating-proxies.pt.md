---
slug: "static-vs-rotating-proxies"
title: "Proxy estático vs rotativo: qual serve para sessão longa?"
description: "Quando usar um IP estático ou sticky contra um pool rotativo, por que trocar de IP no meio da sessão quebra logins e como funcionam links de troca."
answer: "Use um proxy estático ou sticky para sessões autenticadas no navegador, mantendo o IP constante entre logins e etapas. Proxies rotativos atribuem um novo IP por requisição ou em intervalos curtos, o que funciona para coleta pública sem sessão, mas invalida tokens e gera verificações extras."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["basics", "proxy"]
author: "Mirage Browser"
---

## Qual é a diferença entre proxies estáticos, sticky e rotativos?

Os provedores vendem três modelos principais de tempo de vida do IP, independentemente de o endereço pertencer a um data center, a um provedor doméstico ou a uma operadora móvel:

| Modelo | Por quanto tempo o IP fica igual | Uso típico |
|---|---|---|
| Estático | Dias, semanas ou meses em um endereço dedicado | Perfis persistentes com login, painéis administrativos, contas de clientes |
| Sticky | Minutos ou horas (em geral 10–30 minutos) via parâmetro de sessão | Fluxos de várias páginas que ainda precisam do mesmo IP em uma janela |
| Rotativo | Muda a cada requisição HTTP ou a cada poucos segundos | Checagem de páginas públicas e coleta em volume sem login |

## Por que mudanças de IP no meio da sessão quebram logins?

Aplicações web costumam vincular tokens ativos, validações CSRF ou pontuações de risco à rede onde o login começou. Quando um proxy rotativo troca seu IP de saída para outra cidade ou outro sistema autônomo (ASN) entre dois cliques na mesma página:

- Formulários de pagamento, painéis de anúncios e portais bancários ou SaaS podem invalidar o cookie de sessão na hora e exigir novo login.
- Requisições seguidas de HTML, API e imagens chegam de IPs diferentes dentro do mesmo segundo, um padrão típico de pool de proxies e não de um navegador de desktop comum.
- Mesmo que o site aceite a troca, saltos geográficos repetidos entre aberturas acumulam sinais de risco na conta.

Para perfis persistentes que mantêm cookies por dias ou semanas, um único IP estático — ou no máximo trocas raras e controladas — preserva a coerência da sessão.

## Quando pools de proxies rotativos são a escolha certa?

Proxies rotativos funcionam melhor quando não há sessão autenticada para manter. Se você está verificando como páginas públicas de produtos, resultados de busca ou catálogos abertos carregam em várias regiões com Playwright ou um script HTTP, alternar entre requisições distribui a carga e mantém cada pedido independente.

Esse padrão combina com tarefas públicas e sem estado de [coleta de dados](/use-cases/data-collection/), desde que você respeite `robots.txt`, termos do site e taxas razoáveis de requisição. Assim que a tarefa exigir login, carrinho salvo ou retomada dos cookies de ontem, troque do pool rotativo para um proxy estático ou sticky longo.

## Como funcionam sessões sticky e links de troca de IP móvel?

Proxies sticky ficam entre os estáticos e os rotativos. Os provedores normalmente deixam você manter o mesmo IP de saída por uma janela definida — por exemplo, de 10 a 60 minutos — passando um identificador de sessão no usuário do proxy. Quando o tempo expira, ou se o nó doméstico sair do ar, o gateway atribui um novo IP automaticamente.

Proxies móveis funcionam de outro jeito. Como operadoras celulares reatribuem IPs naturalmente quando o modem reconecta, o provedor entrega uma porta dedicada e um **link de troca de IP** (uma URL de API HTTP). O IP permanece fixo enquanto você navega e só gira quando você — ou sua automação — aciona essa URL. Para entender como o dono do endereço afeta confiança e velocidade, veja [Proxy residencial, móvel ou de data center: qual eu preciso?](/blog/residential-vs-datacenter-proxies/).

## Como o Mirage detecta quando um proxy muda de IP entre aberturas?

No Mirage, você pode ativar a coluna **Último IP de saída** na lista de perfis para comparar o IP de saída atual de um proxy com o endereço usado pelo perfil na execução anterior. Se o IP mudou, um ícone de aviso alerta você antes de abrir uma sessão sensível.

Proxies móveis podem trazer o link de troca de IP diretamente entre colchetes no fim da linha ao serem importados. Se um proxy móvel parar de responder ao iniciar o perfil, o Mirage tenta novamente uma vez, chama o link de troca de IP para obter um endereço novo, verifica a nova saída e cancela o início em vez de vazar sua conexão real se o proxy continuar inacessível.

## De onde vêm esses fatos?

- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 6265: HTTP State Management Mechanism (Cookies)](https://www.rfc-editor.org/rfc/rfc6265.html)
- [Proxy server, glossário do MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
