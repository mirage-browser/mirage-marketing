---
slug: "import-from-other-browsers"
title: "Como mover perfis e scripts do Dolphin Anty ou do AdsPower?"
description: "O Mirage importa perfis do Dolphin Anty e do AdsPower com proxies, cookies, pastas, tags e notas, mostra o que muda antes de criar qualquer coisa e roda scripts do Dolphin Anty quase sem mudanças."
answer: "Abra a mudança no Mirage, escolha Dolphin Anty ou AdsPower e entregue o arquivo de exportação do AdsPower ou um token do Dolphin. Antes de criar algo, você vê quantos perfis vêm, o que muda e o que fica. Proxies, cookies, pastas, tags e notas vêm junto, cada perfil ganha um dispositivo coerente novo, e um botão desfaz tudo."
updated: "2026-12-26"
order: 18
demo: "import"
---

## Como mudo do AdsPower?

1. No AdsPower, selecione os perfis, escolha **Exportar**, **Excel** e marque cookies e as colunas de proxy.
2. No Mirage, abra **Perfis › Migrar de outro navegador antidetect…**, escolha **AdsPower** e selecione o arquivo. XLSX, CSV e o modelo TXT do AdsPower são lidos.

## Como mudo do Dolphin Anty?

1. No Dolphin Anty, abra sua área pessoal, depois **API**, e crie um token.
2. No Mirage, escolha **Dolphin Anty**, cole o token e pressione **Carregar perfis**.

O Mirage envia o token só para a API do Dolphin, usa-o uma vez e não o guarda. Cookies não fazem parte dessa API: exporte-os no Dolphin e solte os arquivos sobre os perfis no Mirage.

Multilogin, GoLogin e Octo Browser funcionam do mesmo jeito, com um token deles: veja o [guia de migração](/docs/guides/migration/).

## O que vem e o que não vem?

| Vem | Fica para trás |
|---|---|
| Nome, notas, pasta ou grupo, tags, status, login do site com a senha | Chaves 2FA que não são um segredo base32 |
| Páginas iniciais | Proxies rotativos geridos pelo provedor, túneis SSH |
| Proxy com login, senha e link de troca de IP | Dispositivos Android e iOS, que viram dispositivos de desktop |
| Cookies (arquivo do AdsPower ou arquivos de cookies do Dolphin) | Fuso horário ou idioma fixos, que agora seguem o proxy |
| SO do perfil | Extensões do Chrome, quando o perfil roda em Firefox |

A prévia conta cada item que fica para trás, então nada some em silêncio.

## Por que cada perfil ganha um novo dispositivo?

Uma impressão digital copiada de outro motor contradiria o núcleo do Mirage em que roda. Por isso cada perfil movido ganha um novo dispositivo coerente do mesmo SO. Os sites podem notar um navegador novo e pedir que você entre de novo. Mova alguns perfis primeiro, rode um [autoteste](/features/browser-fingerprints/), confira-os nas suas contas e depois mova o resto.

## Meus scripts do Dolphin Anty vão continuar funcionando?

Em grande parte. Ligue **Compatibilidade com o Dolphin Anty** em **Automação**: o Mirage responde aos endpoints que os scripts usam para listar, criar, iniciar, parar e apagar perfis, na própria porta do Dolphin. Você troca o token e, para perfis Firefox, a linha que conecta o Playwright:

```js
const base = "http://localhost:3001";
await fetch(`${base}/v1.0/auth/login-with-token`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ token: process.env.MIRAGE_API_KEY }),
});
const { data } = await (await fetch(`${base}/browser_profiles?query=Client`)).json();
const { automation } = await (await fetch(`${base}/v1.0/browser_profiles/${data[0].id}/start?automation=1`)).json();
const browser = await firefox.connect(`ws://127.0.0.1:${automation.port}${automation.wsEndpoint}`);
```

Perfis Chrome mantêm `chromium.connectOverCDP` e o Puppeteer como estavam. Outros endpoints do Dolphin respondem `501` com uma indicação do [SDK](/features/automation-sdk/) do Mirage.

## Posso desfazer a mudança?

Sim. Um botão remove tudo o que a mudança criou.

Como os produtos se comparam, com preços datados: [Mirage vs Dolphin Anty](/compare/mirage-vs-dolphin-anty/), [Mirage vs AdsPower](/compare/mirage-vs-adspower/) e o [guia de mudança](/compare/move-from-dolphin-anty-or-adspower/) passo a passo. Documentação completa: [migração](/docs/guides/migration/) e [scripts do Dolphin Anty](/docs/automation/dolphin/).
