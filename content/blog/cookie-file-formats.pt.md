---
slug: "cookie-file-formats"
title: "Quais formatos de arquivo de cookies existem e como convertê-los?"
description: "Netscape cookies.txt, JSON de extensões de navegador e do Playwright, e pacotes Base64: o que cada formato guarda, por que as importações falham e como levar cookies para um perfil de navegador com segurança."
answer: "Há três formatos comuns: o cookies.txt da Netscape, usado por curl e wget, um array JSON exportado por extensões de navegador e pelo Playwright, e Base64, que é um desses codificado como texto. Eles guardam os mesmos campos com nomes diferentes. A maioria das importações falha por domínio errado, validade na unidade errada ou falta da flag secure."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["cookies", "basics", "how-to"]
author: "Mirage Browser"
---

## Do que é feito um cookie?

Um nome e um valor, mais as regras definidas pelo cabeçalho `Set-Cookie`: o domínio e o caminho para onde ele é enviado, quando expira, se só trafega por HTTPS (`Secure`), se os scripts da página podem lê-lo (`HttpOnly`) e quando ele acompanha requisições de outros sites (`SameSite`). Todo formato de arquivo guarda esses campos; só muda o nome.

## Como é o formato Netscape?

Um cookie por linha, sete campos separados por tabulações. O curl lê e grava esse formato, e muitos exportadores o usam:

```text
# Netscape HTTP Cookie File
.example.com	TRUE	/	TRUE	1798761600	session	abc123
```

Os campos são domínio, se subdomínios combinam, caminho, secure, validade em segundos Unix, nome e valor. Uma linha que começa com `#HttpOnly_` marca um cookie HttpOnly.

## Como é o formato JSON?

Um array de objetos. Os nomes dos campos mudam entre ferramentas, e é aí que começa a maioria dos problemas:

```json
[
  { "name": "session", "value": "abc123", "domain": ".example.com", "path": "/",
    "expires": 1798761600, "secure": true, "httpOnly": true, "sameSite": "Lax" }
]
```

Alguns exportadores escrevem `expirationDate` em vez de `expires`, alguns usam milissegundos e alguns escrevem `sameSite` como `no_restriction` ou `unspecified`.

## Por que as importações falham?

| Sintoma | Causa habitual |
|---|---|
| O cookie foi importado, mas o site pede login | Domínio sem o ponto inicial, ou subdomínio errado |
| O cookie expirou na hora | Validade em milissegundos lida como segundos, ou o contrário |
| O cookie é ignorado | `SameSite=None` sem `Secure`, que os navegadores rejeitam |
| Só alguns cookies funcionam | Cookies de sessão sem validade foram descartados pelo exportador |

Um bom importador reconhece o formato sozinho, normaliza os campos e informa os registros ignorados em vez de falhar em silêncio. Se todos os cookies chegaram e o site ainda pede login, parte da sessão provavelmente nem estava nos cookies: veja [onde o navegador guarda a sessão](/blog/where-browser-stores-session-cookies-indexeddb/).

## Como levo cookies para muitos perfis?

1. Exporte um arquivo por conta e dê a ele o nome do perfil: `Client A.json`.
2. No Mirage selecione os perfis, escolha **Mais › Importar cookies…** e solte todos os arquivos de uma vez. Cada um vai para o perfil com o nome correspondente.
3. Escolha se quer somar aos cookies existentes ou substituí-los, e leia a contagem de registros ignorados.

Por um script:

```sh
mirage cookies import "Client A" cookies.json
mirage cookies export "Client A" --format netscape -o client-a.txt
```

## Arquivos de cookies são perigosos?

Um cookie de sessão funciona como uma senha: quem o tem está logado. Não envie arquivos de cookies por chats, guarde-os criptografados e apague-os depois da importação. Para mover um perfil inteiro com o dispositivo e os dados, uma exportação criptografada do perfil é mais segura que arquivos de cookies soltos.

Mais: [extensões, cookies e senhas](/features/extensions-cookies-passwords/) e [perfis de navegador ou modo anônimo](/blog/browser-profiles-vs-incognito/).

## De onde vêm esses fatos?

- [Set-Cookie header, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)
- [Cookie file format, Everything curl](https://everything.curl.dev/http/cookies/fileformat)
