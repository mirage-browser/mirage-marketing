---
slug: "what-is-webgl-fingerprinting"
title: "O que é a impressão digital WebGL e como os sites leem sua GPU?"
seoTitle: "O que é a impressão digital WebGL?"
description: "A impressão WebGL lê sua placa de vídeo e gera uma cena 3D oculta para reconhecer o navegador. Como funciona e por que GPU, SO e CPU devem bater."
answer: "A impressão digital WebGL identifica um navegador pelo hardware gráfico e pelos drivers. Um script lê as strings de fabricante e modelo da GPU pela API WebGL, desenha uma cena 3D oculta e gera um hash dos pixels. Como cada GPU e driver calcula a imagem diferente, o resultado separa dispositivos e aponta inconsistências."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## Como funciona a impressão digital WebGL?

1. Um script cria um canvas oculto e solicita um contexto de renderização `webgl` ou `webgl2`.
2. Consulta a extensão `WEBGL_debug_renderer_info` para ler as strings do hardware gráfico.
3. Compila pequenos shaders de vértice e fragmento e desenha uma forma 3D oculta com iluminação ou gradientes.
4. Lê o quadro renderizado com `readPixels`, combina com os limites do driver e calcula o hash do resultado.

Toda a verificação roda silenciosamente em milissegundos, sem pedir permissão ao visitante.

## Quais dados um script consegue ler via WebGL?

O WebGL expõe tanto rótulos de texto da pilha gráfica quanto diferenças mensuráveis nos cálculos 3D.

| Sinal | De onde vem | O que informa ao site |
|---|---|---|
| `UNMASKED_VENDOR_WEBGL` | Extensão `WEBGL_debug_renderer_info` | Fabricante da GPU ou camada de tradução, como NVIDIA, Apple ou Google ANGLE |
| `UNMASKED_RENDERER_WEBGL` | Extensão `WEBGL_debug_renderer_info` | Modelo específico da GPU ou backend Direct3D, Metal ou OpenGL |
| Hash de pixels 3D | `readPixels()` após desenhar triângulos | Pequenas diferenças de arredondamento na GPU, nos drivers e na suavização |
| Parâmetros do contexto | `getParameter()` e `getSupportedExtensions()` | Tamanho máximo de textura, precisão de shaders, limites e extensões |

Dispositivos com exatamente a mesma placa de vídeo, versão de driver, sistema operacional e compilação do navegador geram os mesmos valores. Sozinho, o WebGL coloca o visitante em um grupo de hardware; combinado com outros sinais, reduz bastante esse grupo.

## Por que a GPU precisa corresponder ao sistema operacional e à CPU?

Verificações antifraude cruzam a string gráfica com o restante do perfil porque o hardware real só existe em combinações válidas.

- Um chip Apple série M ou renderizador Metal não pode aparecer num perfil cujo user agent informa Windows.
- Uma string Direct3D 11 ANGLE pertence apenas ao Windows, nunca ao macOS ou ao Linux.
- Uma GPU dedicada de desktop junto com dois threads de processador ou tela de celular parece fabricada.
- Um renderizador por software como SwiftShader ou llvmpipe costuma indicar um servidor sem placa de vídeo ou máquina virtual.

Quando a placa de vídeo contradiz o sistema operacional, o número de núcleos da CPU ou a tela, o perfil se destaca mesmo que o hash WebGL em si pareça realista.

## Qual é a diferença entre WebGL e impressão digital de canvas?

A impressão digital de canvas usa o contexto 2D para desenhar texto e formas planas, dependendo muito das fontes instaladas e da suavização de texto do sistema. O WebGL usa o pipeline 3D, expondo strings do fabricante da GPU, precisão de shaders e rasterização de triângulos em hardware. Os dois costumam ser coletados juntos; veja [O que é a impressão digital de canvas?](/blog/what-is-canvas-fingerprinting/) para entender o teste 2D.

## O que os navegadores fazem sobre a impressão digital WebGL?

Navegadores focados em privacidade lidam com o WebGL de duas formas principais. Alguns desativam `WEBGL_debug_renderer_info` ou retornam uma string genérica ou mascarada, ocultando o modelo exato da GPU, mas colocando o navegador em um grupo de privacidade menor. Outros mantêm o relato padrão da GPU enquanto padronizam parâmetros de alta precisão.

Em um perfil de navegador, apenas trocar o texto com o nome da GPU não basta: os pixels 3D renderizados, os limites dos shaders e as fontes do sistema ainda precisam concordar com o sistema operacional e o hardware declarados pelo perfil.

## Como posso verificar meus valores de WebGL?

Abra nossa verificação gratuita em [/check/](/check/) em qualquer navegador ou perfil. Ela exibe o vendor, o renderer e o hash WebGL junto com seu user agent, sistema operacional e hash de canvas, tudo localmente no navegador e sem guardar nada.

## De onde vêm esses fatos?

- [WEBGL_debug_renderer_info, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/WEBGL_debug_renderer_info)
- [Método WebGLRenderingContext: readPixels(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/readPixels)
- [Especificação WebGL 1.0, Khronos Group](https://registry.khronos.org/webgl/specs/latest/1.0/)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
