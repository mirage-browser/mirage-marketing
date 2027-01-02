---
slug: "what-is-canvas-fingerprinting"
title: "O que é a impressão digital de canvas?"
seoTitle: "Impressão digital de canvas: como funciona e como ver a sua"
description: "A impressão digital de canvas reconhece um navegador pelo modo como ele desenha uma imagem oculta. Como funciona, para que serve, como ver a sua e os limites."
answer: "A impressão digital de canvas reconhece um navegador pelo modo como ele desenha uma imagem oculta. Um script desenha texto e formas num elemento canvas, lê os pixels de volta e os transforma num hash. Placa de vídeo, drivers, fontes e sistema mudam os pixels, então o hash costuma diferir entre dispositivos e se repetir no mesmo."
updated: "2027-01-02"
published: "2026-12-05"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## Como funciona a impressão digital de canvas?

O elemento canvas permite que a página desenhe com JavaScript: gráficos, jogos, editores de fotos. O desenho também pode ser lido de volta, pixel por pixel, e o método só precisa disso.

1. Um script cria um canvas que nunca aparece na página.
2. Desenha uma linha de texto, muitas vezes com um emoji, e algumas formas coloridas.
3. Lê a imagem de volta como dados, geralmente com `toDataURL()`, às vezes com `getImageData()`.
4. Transforma os dados num hash curto. O hash é a impressão digital de canvas.

Em código, são poucas linhas:

```js
function draw() {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  ctx.font = "16px Arial";
  ctx.fillStyle = "#069";
  ctx.fillText("How do you draw this? 😃", 4, 20);
  return canvas.toDataURL();
}
```

Keaton Mowery e Hovav Shacham, da Universidade da Califórnia em San Diego, descreveram o método em 2012. Eles observaram que tudo leva uma fração de segundo e que nada na tela o denuncia. A maioria dos navegadores não pede permissão.

## Por que dois dispositivos desenham a mesma imagem de forma diferente?

A página dá as mesmas instruções, mas cada computador as executa com os próprios recursos. As diferenças são pequenas demais para ver e grandes o bastante para medir.

| O que difere | Por que muda os pixels |
|---|---|
| Placa de vídeo e driver | Suavização de bordas e mistura de cores são calculadas de forma diferente |
| Sistema operacional | Cada sistema renderiza texto do seu jeito e tem os próprios emojis |
| Fontes instaladas | Uma fonte ausente é trocada por outra, e o texto muda de forma |
| Motor e versão do navegador | O código de desenho muda entre motores e versões |

As fontes e a placa de vídeo também podem ser medidas à parte: veja [impressão digital de fontes](/blog/what-is-font-fingerprinting/) e [impressão digital de WebGL](/blog/what-is-webgl-fingerprinting/).

## Para que os sites usam a impressão digital de canvas?

Para duas coisas: reconhecer um visitante sem cookies e separar pessoas de scripts.

A contagem recente mais ampla vem de um estudo apresentado na ACM Internet Measurement Conference em 2025. Em maio de 2025, os autores abriram páginas iniciais e encontraram imagens que podem servir de impressão digital em 12,7% de 16.276 sites populares e em 9,9% de 17.260 sites menos populares. As páginas de login não foram verificadas, então a proporção real pode ser maior.

- **Segurança.** O estudo cita serviços contra fraude, fraude em anúncios e bots entre os usuários do método. Eles procuram um navegador que volta depois de limpar os cookies, ou um que desenha diferente do navegador que diz ser.
- **Rastreamento e publicidade.** Nos sites populares, 45% das imagens de teste vieram de scripts que estão em pelo menos uma lista pública de anúncios e rastreadores.

A imagem em si não revela a finalidade. O mesmo script pode servir às duas.

## Meu hash de canvas é único?

Em geral, não. Ele separa os navegadores em grupos, e o tamanho do seu depende de quão comum é a sua configuração.

- No experimento de 2012, 294 participantes produziram 116 resultados diferentes.
- Num estudo de 2016 com 118.934 impressões digitais do site AmIUnique, havia 8.375 valores de canvas diferentes, e 5.533 deles apareceram uma única vez.

Um notebook comum divide o hash com outros, enquanto uma combinação rara de sistema, driver e fontes pode ser a única. Os sites somam tela, idiomas, fuso horário e mais, e [o conjunto inteiro](/blog/what-is-browser-fingerprinting/) estreita muito mais o grupo.

## Como verifico minha impressão digital de canvas?

1. Abra nossa [verificação de navegador](/check/) gratuita. Ela desenha uma imagem de teste no seu navegador e mostra o hash. Nada é guardado.
2. Recarregue a página. O mesmo hash significa que o navegador desenha sempre do mesmo jeito.
3. Feche o navegador, abra de novo e compare. Um hash novo depois de reiniciar significa que o navegador acrescenta ruído a cada sessão.
4. Repita numa janela privada. Se o hash for outro ali, a proteção só funciona em janelas privadas.

Para saber se o navegador muda a imagem a cada leitura, cole a função `draw()` acima no console do desenvolvedor e execute:

```js
console.log(draw() === draw());
```

`true` significa que duas leituras na mesma página coincidem. `false` significa que o ruído entra a cada vez. Não dá para comparar hashes de dois sites de teste, porque cada um desenha a própria imagem. O significado das outras linhas está em [como ler uma verificação de impressão digital](/blog/how-to-read-browser-fingerprint-check/).

## Como os navegadores protegem você?

Assim descreviam as próprias páginas deles em 2 de janeiro de 2027:

| Navegador | O que faz |
|---|---|
| Firefox | Acrescenta dados aleatórios quando um site lê o canvas, em janelas privadas e no modo Rigoroso da proteção contra rastreamento. Em janelas normais, bloqueia scripts de uma lista de coletores conhecidos |
| Safari | Acrescenta um pouco de ruído na Navegação Privada. Desde a versão 26, também impede que scripts conhecidos leiam um canvas 2D de forma confiável |
| Brave | Altera um pouco o resultado, com um valor diferente para cada site e cada sessão |
| Tor Browser | Bloqueia a extração de imagens do canvas e procura deixar seus usuários parecidos entre si |

Cada abordagem tem um preço. O bloqueio pode quebrar um editor de fotos na página, e ele próprio é visível. O ruído pode alterar um pouco uma imagem que você queria salvar.

## Um site consegue perceber o ruído?

Muitas vezes sim, se o ruído for novo a cada leitura. Um script desenha a mesma imagem duas vezes e compara os resultados. No estudo de 2025, 45% dos sites com impressão digital de canvas desenhavam uma imagem duas vezes. Quando as duas diferem, uma biblioteca de código aberto popular simplesmente deixa o canvas fora da impressão digital.

Um ruído que se mantém durante toda a sessão passa nesse teste. O estudo cita o Firefox como exemplo. O hash então vale para uma visita, mas não a liga à seguinte.

## Quais são os limites da impressão digital de canvas?

- **Ela descreve uma configuração, não uma pessoa.** Dois computadores idênticos podem dar o mesmo hash.
- **Ela envelhece.** Uma atualização do navegador, do driver ou do sistema pode mudar a imagem.
- **Ela só vê o desenho.** O canvas não diz nada sobre o endereço nem a rede. Para isso, os sites olham o [handshake TLS](/blog/what-is-tls-and-ja4-fingerprinting/) e as [configurações de HTTP/2 e HTTP/3](/blog/http2-and-http3-fingerprinting/), que os scripts da página não controlam.
- **Sozinha, prova pouco.** Por isso é usada com outros sinais, e as contradições entre eles importam mais que qualquer hash isolado.

## O que um navegador antidetect faz com o canvas?

Ele deve manter a imagem coerente com o resto do perfil: a placa de vídeo que o WebGL informa, as fontes e o sistema operacional. Também importa onde a mudança é feita, porque [um script na página deixa vestígios](/blog/engine-level-fingerprint-spoofing/) que uma mudança dentro do motor não deixa.

No Mirage, que ainda está em desenvolvimento, o canvas no núcleo baseado no Firefox funciona como a proteção do próprio Firefox. Alguns pixels mudam, da mesma forma para um site durante uma sessão e de outra forma após a próxima execução. Você pode desligar isso em **Valores manuais do dispositivo**, e então o seu computador desenha o canvas como ele é. Os outros valores estão em [impressões digitais do navegador](/features/browser-fingerprints/). Nenhuma configuração torna um navegador invisível.

## De onde vêm esses fatos?

- [Pixel Perfect: Fingerprinting Canvas in HTML5, Mowery e Shacham, 2012](https://hovav.net/ucsd/dist/canvas.pdf)
- [Canvassing the Fingerprinters, ACM Internet Measurement Conference, 2025](https://cseweb.ucsd.edu/~savage/papers/IMC25Canvas.pdf)
- [Beauty and the Beast: impressões digitais únicas, IEEE Symposium on Security and Privacy, 2016](https://inria.hal.science/hal-01285470v2/document)
- [HTMLCanvasElement: método toDataURL(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toDataURL)
- [Proteção do Firefox contra fingerprinting, Mozilla Support](https://support.mozilla.org/en-US/kb/firefox-protection-against-fingerprinting)
- [Private Browsing 2.0, WebKit](https://webkit.org/blog/15697/private-browsing-2-0/)
- [Novidades do Safari 26.0, WebKit](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/)
- [Fingerprinting defenses 2.0, Brave](https://brave.com/privacy-updates/4-fingerprinting-defenses-2.0/)
- [Proteções contra fingerprinting, Tor Project](https://support.torproject.org/tor-browser/features/fingerprinting-protections/)
