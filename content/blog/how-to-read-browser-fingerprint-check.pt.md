---
slug: "how-to-read-browser-fingerprint-check"
title: "Como ler uma verificação de impressão digital do navegador?"
description: "Como interpretar /check/: por que incoerências importam mais que um hash Canvas único, como é um vazamento WebRTC e o que corrigir primeiro."
answer: "Leia uma verificação de impressão digital procurando contradições primeiro, sem buscar um hash Canvas não único. A maioria dos computadores reais já gera um hash próprio. Os sinais que realmente chamam atenção são fuso horário ou idioma diferentes do IP, vazamento WebRTC ou conflito de sistema operacional."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["fingerprint", "how-to"]
author: "Mirage Browser"
---

## Por que um hash único de Canvas ou WebGL é normal em um PC real?

Muitos usuários abrem um verificador de impressão digital, veem um aviso de que o Canvas ou a impressão completa é única e tentam forçar todo hash a parecer genérico. Na prática, dados do Cover Your Tracks da EFF mostram que a maioria dos navegadores comuns de desktop já tem uma combinação única de fontes, métricas de tela, driver de GPU e versão do navegador.

Unicidade por si só não dispara alertas; sites esperam milhões de dispositivos reais levemente diferentes. O que se destaca é uma configuração quebrada ou contraditória que nenhum dispositivo comum produz.

## Quais incoerências importam mais na página de verificação?

Ao abrir [/check/](/check/), compare grupos de sinais relacionados entre si em vez de ler cada linha isoladamente:

| Par para comparar | O que uma checagem saudável mostra | O que sinaliza conflito |
|---|---|---|
| Local do IP e fuso horário | Mesmo país e deslocamento UTC | IP na Alemanha, relógio em UTC+3 |
| País do IP e idiomas | Idioma local ou inglês adequado à região | IP japonês apenas com `ru-RU` |
| IP público e WebRTC | Mesmo IP do proxy ou WebRTC desativado | IP residencial real ou rede local visível |
| User agent, WebGL e fontes | Mesma família de sistema nos três | UA de Windows com GPU Apple ou fontes macOS |

## Como identificar um vazamento de WebRTC ou de rede?

Olhe a seção **Endereço IP** ao lado de **Endereços WebRTC**. Seu IP HTTP mostra o endereço de saída da conexão ou do proxy. Se o WebRTC listar um segundo endereço público diferente do IP HTTP, os sites conseguem ver o endereço por trás do seu proxy direto em JavaScript. Se endereços de rede local como `192.168.x.x` aparecerem sem motivo, confira se o roteamento do WebRTC segue o proxy ou está desativado.

## Como é um conflito entre User-Agent, sistema e WebGL?

Sites cruzam o que o navegador declara em `navigator.userAgent` e Client Hints com o que a pilha gráfica e do sistema realmente executa:

- **Sistema e GPU**: declarar Windows enquanto o WebGL informa um renderizador Apple Silicon ou renderização por software SwiftShader.
- **Sistema e fontes**: declarar macOS quando faltam as fontes padrão da Apple e há fontes do Windows instaladas.
- **Motor e APIs JS**: declarar Firefox enquanto expõe propriedades exclusivas do Chromium, como `navigator.deviceMemory` ou `navigator.userAgentData`.

Se qualquer um desses discordar, ajustar uma propriedade isolada raramente resolve; todo o perfil do dispositivo precisa pertencer a um único sistema e motor.

## Em que ordem corrigir problemas encontrados em /check/?

1. **Bloqueie primeiro vazamentos WebRTC**: roteie o WebRTC pelo proxy ou desative-o para que seu IP público real nunca apareça ao lado do IP do proxy.
2. **Alinhe fuso horário e idioma ao proxy**: ajuste o deslocamento de hora do sistema e a lista `Accept-Language` ao país do seu IP de saída.
3. **Corrija conflitos de sistema, GPU, fontes e tela**: troque edições manuais soltas por um perfil coerente de dispositivo real para o sistema alvo.
4. **Reabra [/check/](/check/) e confira**: confirme que todas as linhas batem antes de usar o perfil nos sites alvo. Os detalhes de cada sinal estão em [O que é a impressão digital do navegador?](/blog/what-is-browser-fingerprinting/).

## Como o Mirage verifica um perfil antes de você abrir um site?

No Mirage, cada perfil recebe um perfil gravado de dispositivo real, e o editor destaca contradições como divergência entre proxy e fuso horário antes de abrir. Você pode rodar **Autoverificação** e **Verificar no navegador** pelo menu do perfil para confirmar que o motor compilado aplica cada valor de forma limpa e depois comparar com [/check/](/check/). Veja [impressões digitais do navegador](/features/browser-fingerprints/) para mais detalhes.

## De onde vêm esses fatos?

- [Cover Your Tracks, Electronic Frontier Foundation](https://coveryourtracks.eff.org/)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
- [Fingerprinting, glossário do MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Fingerprinting)
