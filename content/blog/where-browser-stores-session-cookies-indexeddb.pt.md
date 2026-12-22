---
slug: "where-browser-stores-session-cookies-indexeddb"
title: "Onde o navegador guarda uma sessão além dos cookies?"
description: "Além de cookies HTTP: localStorage, sessionStorage, IndexedDB, Service Workers, Cache API e OPFS — por que importar só JSON de cookies perde tokens SPA."
answer: "Apps web modernos dividem a sessão entre cookies HTTP (incluindo HttpOnly), localStorage, sessionStorage, IndexedDB, Service Workers com Cache API e Origin Private File System. Importar apenas um JSON de cookies ignora esses armazenamentos locais e costuma perder tokens SPA ou estado MFA que a sincronização completa preserva."
published: "2026-12-08"
updated: "2026-12-08"
tags: ["cookies", "basics"]
author: "Mirage Browser"
---

## O que fica em cookies HTTP e o que vive em outro lugar?

Sites tradicionais renderizados no servidor mantinham todo o login dentro de um cookie HTTP definido pelo cabeçalho `Set-Cookie`. Se o cookie tinha `HttpOnly`, o JavaScript da página não podia lê-lo, e o navegador o enviava automaticamente nas requisições correspondentes.

Aplicações de página única (SPAs) e plataformas web modernas dividem a autenticação e o estado do dispositivo entre vários mecanismos de armazenamento do navegador isolados por origem:

| Mecanismo de armazenamento | Dados típicos de sessão | Entra na exportação JSON/Netscape de cookies? |
|---|---|---|
| Cookies HTTP (incluindo `HttpOnly`) | IDs de sessão, tokens CSRF, cookies de login do servidor | Sim |
| `localStorage` | Tokens JWT de acesso/refresh, preferências, feature flags | Não |
| `sessionStorage` | Verificadores OAuth PKCE por aba, estado temporário de etapas | Não |
| `IndexedDB` | Chaves criptografadas, tokens Firebase/Cognito, estado offline, registros MFA | Não |
| Service Workers e Cache API | Cascos offline, respostas de API em cache, assinaturas Push | Não |
| Origin Private File System (OPFS) | Estado binário grande, bancos SQLite em WebAssembly | Não |

## Como localStorage e sessionStorage guardam tokens?

Tanto `localStorage` quanto `sessionStorage` pertencem à Web Storage API e gravam pares chave-valor em string por origem (esquema + host + porta):

- **`localStorage`** persiste entre reinicializações do navegador até que o site ou o usuário limpe os dados do site. Muitos fluxos OAuth2 e frameworks SPA gravam ali tokens de acesso, refresh tokens, IDs de tenant e flags de "lembrar este dispositivo".
- **`sessionStorage`** vive apenas enquanto uma única aba ou janela está aberta. Costuma guardar fluxos temporários de login, parâmetros `state` e PKCE do OAuth durante redirecionamentos ou rascunhos não salvos.

Como nenhum dos dois vai automaticamente nos cabeçalhos HTTP, um exportador de cookies que lê `document.cookie` ou o banco SQLite de cookies do navegador nunca toca o Web Storage.

## O que IndexedDB e OPFS guardam para apps web?

Quando um app web precisa de objetos estruturados, blobs binários ou chaves criptográficas no cliente — como objetos `CryptoKey` não extraíveis da Web Crypto API — ele usa `IndexedDB` em vez de `localStorage`. Vários SDKs de autenticação (incluindo Firebase Auth e auxiliares de confiança de dispositivo) gravam refresh tokens e identificadores de dispositivo em object stores do IndexedDB.

Para estado local mais pesado, apps mais novos também usam o **Origin Private File System (OPFS)**, frequentemente combinado com SQLite em WebAssembly para manter em cache workspaces inteiros ou bancos de mensagens dentro do diretório do perfil. Nada disso cabe num `cookies.txt` da Netscape ou num array JSON de cookies.

## Como Service Workers e a Cache API afetam sessões?

Um Service Worker registrado roda em segundo plano para uma origem, intercepta requisições de rede e gerencia recursos na **Cache API** junto com assinaturas da Push API. Alguns apps associam o estado do worker a cabeçalhos em cache ou filas offline para saber que uma sessão já estava ativa naquela instância do navegador. Mover apenas cookies deixa o perfil de destino sem o worker registrado nem o cache dele.

## Por que importar um arquivo de cookies às vezes perde um login ativo?

Quando você exporta cookies em JSON, Netscape `cookies.txt` ou Base64 — veja [formatos de arquivo de cookies](/blog/cookie-file-formats/) — você transfere apenas o depósito de cookies:

1. Você importa `cookies.json` num perfil novo e abre o site.
2. O servidor recebe o cookie de sessão, **ou** a SPA inicializa e procura em `localStorage` / `IndexedDB` pelo JWT ou token do dispositivo.
3. Como esses armazenamentos estão vazios no perfil novo, o frontend assume que o usuário saiu, apaga o cookie ou dispara um novo login com pedido de MFA.

Arquivos de cookies continuam úteis para sessões clássicas e transferências rápidas via **Mais › Importar cookies…** ou `mirage cookies import` — leia mais em [extensões, cookies e senhas](/features/extensions-cookies-passwords/). Só não espere que um arquivo de cookies carregue tokens de Web Storage ou IndexedDB.

## Quando você deve sincronizar ou fazer backup do diretório completo do perfil?

Sempre que uma conta depender de token SPA, confiança de dispositivo no IndexedDB, senhas salvas, extensões ou estado MFA duradouro, mova o **perfil inteiro** em vez de exportar cookies avulsos:

- **Entre máquinas de uma equipe**: use a sincronização em nuvem criptografada de ponta a ponta do Mirage ou uma exportação criptografada de perfil para que cookies, `localStorage`, `IndexedDB`, Service Workers, OPFS e a impressão digital do dispositivo viajem juntos.
- **Em servidor Linux ou Docker**: monte um volume de dados persistente (`mirage-data:/data`) e faça backup separado tanto do volume quanto da chave do dispositivo, como explicado em [rodar perfis de navegador no Docker](/blog/browser-profiles-in-docker/).

## De onde vêm esses fatos?

- [Web Storage API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [IndexedDB API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [Service Worker API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Origin private file system, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system)
