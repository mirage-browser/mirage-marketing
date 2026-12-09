---
slug: "headless-vs-headful-browser-on-server"
title: "Headless ou headful em tela virtual: o que muda no servidor?"
description: "Headless versus navegador com janela no Xvfb em Linux e Docker: sinais de viewport, renderização WebGL, custo de RAM, depuração e executor do Mirage."
answer: "O --headless real ignora janela e compositor, poupando RAM e CPU, enquanto headful no Xvfb renderiza uma janela real na memória virtual. O modo headless pode expor marcas HeadlessChrome, bordas zeradas ou WebGL em software. No Docker, comece com Xvfb e passe para --headless só após validar."
published: "2026-12-08"
updated: "2026-12-08"
tags: ["automation", "docker"]
author: "Mirage Browser"
---

## O que realmente muda entre headless e headful no Linux?

Um servidor Linux geralmente não tem monitor físico nem sessão de área de trabalho. Ao automatizar um navegador ali, você escolhe entre dois caminhos de renderização:

- **`--headless` real**: o navegador inicia sem criar janela X11 ou Wayland, pulando por completo o gerenciador de janelas e o servidor de exibição.
- **Headful em tela virtual (Xvfb)**: o navegador cria uma janela de desktop comum dentro de um framebuffer virtual em RAM, então o motor executa todo o pipeline de janelas e composição sem tela física.

Por fora, ambos rodam de forma autônoma em CI ou num contêiner. Por dentro do processo do navegador, porém, geometria de janela, foco de entrada e inicialização gráfica se comportam de formas diferentes.

## Como as dimensões de janela e sinais de interface diferem?

Scripts rodando na página costumam comparar o viewport interno com a janela externa do navegador. Numa sessão real de desktop, barras de ferramentas, bordas e abas somam altura e largura entre `innerWidth`/`innerHeight` e `outerWidth`/`outerHeight`.

| Sinal | `--headless` real | Headful no Xvfb |
|---|---|---|
| `outerWidth` / `outerHeight` | Muitas vezes iguais a `innerWidth` / `innerHeight` (sem moldura) | Incluem a moldura da janela virtual e a barra de título |
| User-Agent padrão (Chromium sem patch) | Historicamente incluía `HeadlessChrome` se não substituído | User-Agent padrão de desktop |
| `screenX` / `screenY` | Frequentemente fixos em `0, 0` | Refletem a posição da janela na tela virtual |
| `document.hasFocus()` e visibilidade | Podem divergir sem gerenciador de janelas controlando o foco | Comportam-se como janela de desktop em foco |

Modos headless mais novos do Chromium (`--headless=new`) reduziram várias dessas diferenças ao executar mais código padrão do navegador, enquanto o Firefox `--headless` ainda pula parte da camada de widgets de desktop. Rodar uma janela completa no Xvfb evita depender de stubs específicos do modo headless.

## O que acontece com WebGL e renderização gráfica em contêineres?

A maioria dos servidores Linux e contêineres Docker não tem GPU dedicada. Tanto `--headless` quanto Xvfb normalmente recorrem a renderização por software na CPU — como SwiftShader ou Mesa llvmpipe — a menos que você passe um dispositivo de GPU para dentro do contêiner.

A diferença está em como o navegador aloca superfícies e memória compartilhada:

- **Memória compartilhada (`/dev/shm`)**: o Docker limita `/dev/shm` a 64 MB por padrão, causando travamentos de aba em páginas pesadas ou canvas WebGL nos dois modos. Defina `shm_size: 2gb` no Compose.
- **Caminho do compositor**: o modo headful no Xvfb exercita o compositor normal de janelas e a profundidade de cor da tela virtual (geralmente 24 bits), ao passo que `--headless` pode usar um rasterizador offscreen separado com pequenas diferenças em métricas de fonte ou suavização.

## Quanta RAM e CPU uma tela virtual consome?

O Xvfb em si é leve — normalmente algumas dezenas de megabytes de RAM para uma tela virtual padrão — somado à memória alocada pela interface da janela e pelo compositor do navegador. O `--headless` real dispensa a moldura da janela e as superfícies do compositor, economizando cerca de 5–15% de memória por navegador e reduzindo levemente a CPU ociosa com dezenas de abas curtas.

Se a sua carga apenas lê páginas simples ou roda testes internos em grande volume onde sinais de janela não importam, `--headless` entrega maior densidade por host. Se você roda perfis duradouros com estado em apps web interativos, a memória extra do Xvfb é pequena perto dos processos das próprias abas.

## Qual modo é mais fácil de depurar quando uma execução falha?

Uma tela virtual torna a depuração visual direta porque há um buffer de tela real para inspecionar:

- Você pode conectar VNC ou capturar screenshots da tela do Xvfb para ver diálogos do sistema, pedidos de permissão ou pop-ups de extensão que capturas de página não pegam.
- Foco de janela, arrastar e soltar e eventos da área de transferência se comportam mais perto do notebook de desenvolvimento, reduzindo casos de "funciona local, falha no CI".

Com `--headless`, rastreamentos de página e logs HAR continuam funcionando, mas diagnosticar pop-ups do sistema ou bugs de tamanho de janela exige reproduzi-los localmente.

## Qual modo o executor headless do Mirage usa por padrão?

A imagem Docker `mirage-headless` — que chega com o beta público para `linux/amd64` trazendo o núcleo baseado no Firefox — inicia perfis por padrão com janela em uma tela virtual dentro do contêiner. Assim, um perfil aberto no servidor exibe uma janela normal de desktop para o site.

Você ainda pode passar `--headless` quando quiser pular a janela e poupar memória em tarefas que já validou sem interface. Conecte Playwright, o SDK ou a CLI `mirage` à porta `35000` na mesma stack Compose com volume `/data` persistente e `MIRAGE_DEVICE_KEY_FILE`. Guia completo: [headless e Docker](/features/headless-docker/) e [como rodar perfis de navegador no Docker](/blog/browser-profiles-in-docker/).

## De onde vêm esses fatos?

- [Browsers, documentação do Playwright](https://playwright.dev/docs/browsers)
- [Docker, documentação do Playwright](https://playwright.dev/docs/docker)
- [Services top-level element: shm_size, documentação do Docker](https://docs.docker.com/reference/compose-file/services/)
- [Window.outerWidth, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Window/outerWidth)
