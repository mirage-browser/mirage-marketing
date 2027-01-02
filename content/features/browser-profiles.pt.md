---
slug: "browser-profiles"
title: "Como manter muitos perfis de navegador separados?"
description: "Perfis de navegador no Mirage: cada um tem sua própria impressão digital, cookies, armazenamento, extensões e proxy. Crie um ou mil, use modelos e leve-os para outro computador."
answer: "No Mirage, cada perfil é um navegador separado com impressão digital, cookies, armazenamento, extensões e proxy próprios, então os sites veem cada um como outro computador. Crie um perfil com um clique, gere centenas a partir de um modelo ou de um CSV, organize em pastas e tags e leve-os para outro computador num arquivo criptografado."
updated: "2026-12-05"
order: 1
demo: "none"
---

## O que um perfil mantém separado?

| Parte | Própria de cada perfil |
|---|---|
| Cookies, armazenamento local, cache, histórico | Sim |
| Impressão digital do dispositivo: SO, tela, gráficos, fontes, áudio | Sim, um dispositivo real e coerente |
| Proxy, fuso horário, idioma, coordenadas | Sim, conforme a saída do proxy |
| Extensões | Sim, de uma biblioteca compartilhada |
| Senhas salvas, tarefas, notas, páginas iniciais | Sim |

Nada é compartilhado entre dois perfis, a menos que você mesmo copie.

## Como criar perfis?

- **Perfil rápido**: um clique, o SO deste computador, sem proxy.
- **Criar perfil**: um formulário com nome, navegador, SO e proxy. Pasta, tags e o resto são definidos depois.
- **Perfil descartável**: abre na hora e é apagado com todos os dados quando você fecha. Bom para dar uma olhada rápida num site.
- **Criar vários…**: muitos perfis de uma vez. Nomeie por padrão, `Shop-{n:3}` gera `Shop-001`, `Shop-002` e assim por diante, ou crie um perfil por linha de um arquivo CSV, TXT ou XLSX com colunas de nome, proxy, cookies, tags e notas.

Um arquivo para **Criar vários…** pode ser assim:

```csv
name,proxy,tags,notes
Client A,socks5://user:pass@203.0.113.10:1080,client-a;eu,Main account
Client B,http://user:pass@203.0.113.11:8080,client-b;us,Ads preview
```

## O que é um modelo?

Um modelo guarda navegador, SO, regra de proxy, configurações, extensões, pasta e tags para novos perfis. **Salvar como modelo** transforma um perfil existente em modelo, sem os cookies e o histórico dele. A regra de proxy pode ser **Proxies por tag**: cada novo perfil recebe o proxy menos usado com aquela tag. Cada perfil criado a partir de um modelo ainda recebe seu próprio dispositivo.

## Como trabalhar com centenas de perfis?

1. Filtre por **Em execução**, **Favoritos**, **Sem proxy**, pasta, tag ou status.
2. Escolha e ordene as **Colunas** e depois use **Salvar visualização**.
3. Selecione perfis e aja sobre todos juntos: iniciar, parar, abrir links, mudar pasta, tags, status, cor ou proxy, dar novos dispositivos.
4. Se uma alteração em massa foi um erro, **Histórico de ações** guarda os últimos 7 dias e **Desfazer** devolve os valores antigos.

**Proteger contra exclusão** mantém um perfil importante fora da lixeira, mesmo quando um script pede para apagá-lo.

## Como levar perfis para outro computador?

**Exportar para arquivo…** grava os perfis selecionados num único arquivo criptografado e gera a senha dele. O Mirage não guarda a senha, então copie na hora. **Importar** no outro computador pergunta a pasta, as tags e os proxies, e avisa se já existe lá um perfil com o mesmo dispositivo, porque dois gêmeos de um dispositivo são fáceis de vincular.

Para ter os perfis em vários computadores o tempo todo, use a [sincronização na nuvem](/features/cloud-sync/) em vez de arquivos.

## O que acontece depois de uma falha?

Se o Mirage fechar de repente, a próxima abertura lista os perfis que estavam abertos. **Abrir novamente** reabre todos com as abas, quatro de cada vez para não sobrecarregar o computador.

## Scripts podem criar perfis?

Sim. As mesmas ações estão no [SDK](/features/automation-sdk/) e na [linha de comando](/features/command-line/):

```sh
mirage profiles create "Client C" --os windows --folder Clients --tag eu --proxy PROXY_ID
mirage profiles list --folder Clients --tag eu
```

Todos os passos estão no [guia de perfis](/docs/guides/profiles/).
