---
slug: "proxy-manager"
title: "Como gerenciar proxies para muitos perfis de navegador?"
description: "Gerenciador de proxies do Mirage: cole uma lista em qualquer formato comum, verifique velocidade e local de saída, atribua um proxy por perfil, troque o IP de proxies móveis e mantenha senhas fora do navegador."
answer: "Cole seus proxies no Mirage uma vez, em qualquer formato comum, e ele verifica cada um: latência, IP de saída, país, cidade e tipo. Atribua um por perfil ou por tag. Fuso horário e idioma do perfil seguem a saída do proxy, o navegador nunca vê a senha do proxy, e proxies móveis trocam de IP por um link."
updated: "2026-12-05"
order: 3
demo: "proxy-check"
---

## Quais formatos posso colar?

Um proxy por linha, em qualquer destas formas:

```text
203.0.113.10:8080
203.0.113.10:8080:user:pass
user:pass@203.0.113.10:8080
socks5://user:pass@203.0.113.10:1080
203.0.113.20:8000:user:pass[https://provider.example/change?key=abc]
```

O link entre colchetes é o link de troca de IP de um proxy móvel. O Mirage informa quantas linhas reconheceu, quais são duplicadas e quais têm erros, com o número da linha e o motivo.

## O que a verificação de um proxy mostra?

| Campo | Significado |
|---|---|
| Latência | Quanto o proxy demora para responder |
| IP de saída, país, cidade | Onde os sites vão achar que você está |
| Tipo | Residencial, móvel ou data center |
| Estado | Working, Slow, Dead ou IP changed |

O local vem de uma base GeoIP local, então a verificação só fala com serviços públicos de IP através do proxy. Na dúvida sobre o tipo? Veja [Residential, mobile or datacenter proxy](/blog/residential-vs-datacenter-proxies/).

## Como atribuir proxies aos perfis?

1. Na página de perfis, selecione os perfis.
2. Escolha **Atribuir proxy…**.
3. Escolha um proxy para todos, ou vários e **Distribuir um por perfil** para distribuí-los em sequência.

Modelos podem usar **Proxies por tag**: cada novo perfil recebe o proxy menos usado com aquela tag. A autoverificação avisa quando vários perfis compartilham um proxy, porque contas atrás de um mesmo IP podem ser vinculadas.

## Por que o navegador nunca vê a senha do proxy?

Cada perfil fala com um relay local dentro do Mirage, e o relay se conecta ao seu proxy. O navegador só conhece o relay, então nem uma extensão nem uma página conseguem ler o login do proxy. O WebRTC passa pelo proxy ou fica desligado, então seu endereço não vaza.

## O que acontece quando um proxy cai?

O perfil não inicia silenciosamente na sua própria conexão. Na inicialização, o Mirage dá mais uma chance a um proxy mudo. Com um link de troca de IP, ele abre o link e verifica a nova saída, porque um proxy móvel muitas vezes só está preso num IP ruim. Se o proxy continuar morto, a inicialização para e diz o motivo. Um [webhook](/features/webhooks/) ou o [bot do Telegram](/features/telegram-bot/) avisam quando um perfil em execução perde o proxy.

## Como saber por onde um perfil saiu da última vez?

Ative a coluna **Último IP de saída**. Um sinal de aviso ao lado significa que o proxy agora sai por outro endereço, e sites que lembram o IP da conta verão a mudança na próxima execução.

## Posso gerenciar proxies por script?

```sh
mirage proxies import list.txt --type socks5 --tag de
mirage proxies list --status dead
mirage proxies delete PROXY_ID --replace-with OTHER_ID
```

O SDK tem as mesmas chamadas: `proxies.import`, `check`, `changeIp` e outras. Veja o [guia de proxies](/docs/guides/proxies/) e [How to set up a proxy in a browser profile](/blog/proxy-in-browser-profile/).
