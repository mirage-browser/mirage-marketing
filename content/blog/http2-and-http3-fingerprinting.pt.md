---
slug: "http2-and-http3-fingerprinting"
title: "O que é impressão digital HTTP/2 e HTTP/3?"
description: "A impressão digital HTTP/2 e HTTP/3 lê frames SETTINGS, WINDOW_UPDATE, ordem de pseudocabeçalhos e parâmetros QUIC. Como servidores detectam trocas."
answer: "A impressão digital HTTP/2 e HTTP/3 identifica um navegador ou script pela forma como abre uma conexão multiplexada. Servidores analisam o frame SETTINGS do HTTP/2, o valor de WINDOW_UPDATE e a ordem dos pseudocabeçalhos, ou os parâmetros QUIC no HTTP/3, pois cada motor e biblioteca HTTP usa padrões próprios."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["engine", "fingerprint"]
author: "Mirage Browser"
---

## Quais sinais do HTTP/2 revelam o cliente?

Assim que o TLS termina e o ALPN negocia `h2`, o cliente envia imediatamente o prefácio de conexão HTTP/2 e frames de controle antes da primeira requisição terminar. A impressão digital passiva de HTTP/2, formalizada na pesquisa da Akamai na Black Hat de 2017, analisa quatro partes dessa troca inicial:

- **Ordem e valores do frame `SETTINGS`**: parâmetros como `HEADER_TABLE_SIZE`, `ENABLE_PUSH`, `MAX_CONCURRENT_STREAMS`, `INITIAL_WINDOW_SIZE`, `MAX_FRAME_SIZE` e `MAX_HEADER_LIST_SIZE` variam em presença e valores numéricos padrão entre Chrome, Firefox, Safari e clientes HTTP.
- **Incremento de `WINDOW_UPDATE`**: o aumento inicial da janela de controle de fluxo enviado logo após `SETTINGS` (por exemplo, `15663105` no Chrome de desktop contra `12517377` no Firefox).
- **Frames `PRIORITY`**: implementações mais antigas ou específicas enviam árvores explícitas de dependência de streams, enquanto outras as omitem ou usam prioridades extensíveis da RFC 9218.
- **Ordem dos pseudocabeçalhos**: a sequência de `:method`, `:authority`, `:scheme` e `:path` nos frames `HEADERS`.

## Por que a ordem dos pseudocabeçalhos importa?

Em HTTP/2 e HTTP/3, método, host, esquema e caminho são codificados como pseudocabeçalhos em vez de uma linha de requisição em texto puro. Motores de navegador diferentes os emitem em ordens fixas:

| Motor | Ordem dos pseudocabeçalhos |
|---|---|
| Chromium (Chrome, Edge) | `:method`, `:authority`, `:scheme`, `:path` |
| Gecko (Firefox) | `:method`, `:path`, `:authority`, `:scheme` |
| WebKit (Safari) | `:method`, `:scheme`, `:path`, `:authority` |

Se um perfil envia um cabeçalho `User-Agent` do Chrome enquanto seu frame HTTP/2 subjacente carrega a ordem do Firefox `:method, :path, :authority, :scheme` e o `INITIAL_WINDOW_SIZE` do Firefox, o servidor nota a incoerência logo na primeira requisição.

## Como funciona a impressão digital de HTTP/3 e QUIC?

O HTTP/3 substitui TCP e TLS sobre TCP por QUIC sobre UDP. Em vez de esperar um handshake TCP separado, o pacote `Initial` de QUIC do cliente leva o `ClientHello` TLS criptografado junto com os parâmetros de transporte QUIC definidos na RFC 9000:

- Limites de controle de fluxo como `initial_max_data`, `initial_max_stream_data_bidi_local` e `initial_max_streams_bidi`.
- `max_idle_timeout`, `max_udp_payload_size` e `ack_delay_exponent`.
- Extensões opcionais do QUIC como `disable_active_migration` ou bits grease, além do frame `SETTINGS` do HTTP/3 (`QPACK_MAX_TABLE_CAPACITY`, `MAX_FIELD_SECTION_SIZE`) no stream de controle.

Como os frames HTTP/2, esses números vêm direto da pilha QUIC de cada motor (por exemplo `quiche` no Chromium ou `neqo` no Firefox) e não podem ser alterados via JavaScript na página.

## Um script ou proxy de cabeçalhos consegue imitar HTTP/2 ou HTTP/3?

Clientes HTTP comuns — Python `httpx`, Node `undici` ou Go `net/http` — fixam seus próprios padrões de `SETTINGS`, tamanhos de janela e codificadores de cabeçalho. Editar cabeçalhos de requisição ou injetar JavaScript não muda o framing nem os parâmetros de transporte QUIC. Mesmo bibliotecas especializadas de imitação copiam um instantâneo estático e ficam defasadas quando os navegadores lançam versões novas a cada poucas semanas.

## Por que motores reais de navegador importam para impressões digitais de rede?

Rodar um motor real de navegador alinha TLS, HTTP/2, HTTP/3 e JavaScript automaticamente porque os quatro vêm da mesma base de código compilada. Nos [núcleos de navegador do Mirage](/features/browser-cores/), perfis Firefox usam um motor Firefox compilado (Camoucat, antes Camoufox) em vez de um invólucro que se diz Chrome, e o núcleo Chromium em desenvolvimento usa a pilha de rede nativa do Chromium. Como alinhar TLS, HTTP e JavaScript é explicado em [O que é impressão digital TLS (JA3 e JA4)?](/blog/what-is-tls-and-ja4-fingerprinting/).

## De onde vêm esses fatos?

- [RFC 9113: HTTP/2, IETF](https://datatracker.ietf.org/doc/html/rfc9113)
- [RFC 9114: HTTP/3, IETF](https://datatracker.ietf.org/doc/html/rfc9114)
- [RFC 9000: QUIC: A UDP-Based Multiplexed and Secure Transport, IETF](https://datatracker.ietf.org/doc/html/rfc9000)
- [Passive Fingerprinting of HTTP/2 Clients, Black Hat Europe 2017](https://www.blackhat.com/docs/eu-17/materials/eu-17-Shuster-Passive-Fingerprinting-Of-HTTP2-Clients-wp.pdf)
