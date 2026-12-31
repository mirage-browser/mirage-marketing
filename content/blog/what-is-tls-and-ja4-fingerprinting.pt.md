---
slug: "what-is-tls-and-ja4-fingerprinting"
title: "O que é impressão digital TLS (JA3 e JA4)?"
description: "A impressão digital TLS lê o ClientHello antes do HTTP começar. Veja como funcionam JA3 e JA4 e por que mudar apenas o User-Agent em JS não basta."
answer: "A impressão digital TLS identifica o software de uma conexão HTTPS pela primeira mensagem ClientHello, antes de qualquer página ou JavaScript rodar. Ao ler versão TLS, conjuntos de cifra, extensões, curvas elípticas e valores ALPN, servidores calculam um hash JA3 ou JA4 que revela a pilha de rede real por trás da requisição."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["engine", "fingerprint"]
author: "Mirage Browser"
---

## O que acontece durante um handshake TLS ClientHello?

Quando um navegador ou script abre uma conexão HTTPS, ele envia uma mensagem `ClientHello` em texto claro antes de começar a criptografia. Esse único pacote lista tudo o que a biblioteca TLS do cliente suporta:

- As versões do protocolo TLS oferecidas.
- Conjuntos de cifra em ordem de preferência.
- Extensões TLS, como Server Name Indication (SNI) e tíquetes de sessão.
- Curvas elípticas suportadas (grupos nomeados) e algoritmos de assinatura.
- Tokens de Application-Layer Protocol Negotiation (ALPN), como `h2` ou `http/1.1`.

Bibliotecas TLS diferentes — BoringSSL no Chromium, NSS no Firefox, SecureTransport em dispositivos Apple ou OpenSSL em Python e `curl` — montam esse `ClientHello` de modos distintos. Um servidor ou CDN pode inspecioná-lo antes mesmo de decifrar um único cabeçalho HTTP.

## Como o JA3 gera uma impressão digital?

O JA3, publicado pela Salesforce em 2017, transforma o `ClientHello` em um hash MD5 a partir de cinco campos separados por vírgula:

1. Versão TLS
2. Conjuntos de cifra aceitos
3. Lista de extensões TLS
4. Curvas elípticas
5. Formatos de ponto de curva elíptica

Embora o JA3 tenha popularizado a detecção TLS, ele preserva a ordem exata das extensões. Quando o Chromium passou a randomizar a ordem das extensões TLS em versões recentes, o mesmo navegador começou a gerar hashes JA3 diferentes a cada conexão, reduzindo a estabilidade do JA3.

## Em que o JA4 difere do JA3?

O JA4, desenvolvido pela FoxIO, atualiza o método para tráfego moderno de TLS 1.3 e QUIC e mantém a saída parcialmente legível (`a_b_c`).

| Recurso | JA3 | JA4 |
|---|---|---|
| Formato | Hash MD5 de 32 caracteres | Prefixo legível + dois hashes SHA-256 de 12 caracteres |
| Ordem das extensões | Mantida como enviada (quebra na permutação) | Ordenada alfabeticamente antes do hash |
| Transporte | Apenas TLS sobre TCP | Distingue TCP (`t`), QUIC (`q`) e DTLS (`d`) |
| Sinais extras | Ignora ALPN e presença de SNI | Codifica versão TLS, SNI, contagens e ALPN |

Como o JA4 ordena cifras e extensões enquanto ainda as conta e captura valores ALPN como `h2`, ele agrupa versões reais do Chrome de forma confiável mesmo quando o Chromium embaralha as extensões.

## Por que falsificar o User-Agent em JavaScript falha contra checagens TLS?

Reescrever `navigator.userAgent` ou o cabeçalho HTTP `User-Agent` acontece na camada de aplicação e não altera a biblioteca TLS por baixo.

Se um script em Python `requests`, Go `net/http` ou `curl` envia um cabeçalho do Chrome, o servidor ainda vê a assinatura do OpenSSL ou do Go no `ClientHello`. A mesma incompatibilidade ocorre quando um navegador baseado em Firefox se diz Chrome em JavaScript: o NSS gera um `ClientHello` de Firefox, enquanto o BoringSSL gera um de Chromium. Para uma checagem TLS, essa combinação é uma contradição imediata.

## Como motores reais de navegador lidam com impressões digitais TLS?

Um motor real de navegador compila sua própria pilha TLS no binário, fazendo o `ClientHello` combinar naturalmente com o motor declarado sem emulação frágil na camada de rede.

Nos [núcleos de navegador do Mirage](/features/browser-cores/), um perfil Firefox roda sobre um núcleo compilado baseado no Firefox (Camoucat, antes Camoufox) com NSS, e o futuro núcleo Chromium usa a própria pilha de rede do Chromium. Como os patches de motor mantêm JavaScript e camadas inferiores alinhados é explicado em [Como um navegador antidetect muda a impressão digital: com scripts ou com patches do motor?](/blog/engine-level-fingerprint-spoofing/).

## De onde vêm esses fatos?

- [RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3, IETF](https://datatracker.ietf.org/doc/html/rfc8446)
- [JA4+ Network Fingerprinting, FoxIO](https://github.com/FoxIO-LLC/ja4)
- [JA3 TLS Fingerprinting, Salesforce](https://github.com/salesforce/ja3)
