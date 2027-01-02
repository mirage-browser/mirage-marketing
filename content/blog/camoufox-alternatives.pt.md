---
slug: "camoufox-alternatives"
title: "Camoufox (agora Camoucat) e alternativas: biblioteca ou gerenciador de perfis?"
seoTitle: "Camoufox (agora Camoucat) e suas alternativas"
description: "O Camoufox agora se chama Camoucat. Como ele se compara a Playwright, Patchright, nodriver e CloakBrowser, e como usar com MCP e Docker."
answer: "O Camoufox, chamado Camoucat desde dezembro de 2026, é uma versão aberta do Firefox que você controla com Python ou Node.js. Se um só desenvolvedor roda scripts, ele ou uma biblioteca para Chromium como Patchright ou nodriver basta. Use um gerenciador de perfis quando pessoas entram à mão, compartilham perfis ou limitam um agente de IA."
updated: "2027-01-02"
published: "2026-12-24"
tags: ["automation", "playwright", "choosing"]
author: "Mirage Browser"
---

## Camoucat ou Camoufox: qual é a diferença?

Só o nome. Em 8 de dezembro de 2026, o projeto avisou que a Mozilla se opôs ao nome e ao logotipo de raposa, então o Camoufox passa a ser Camoucat. O navegador, o autor e a licença são os mesmos. Na prática:

- `pip install camoufox` agora instala o `camoucat`, e `import camoufox` ainda funciona, com um aviso. Use `camoucat` em código novo.
- No npm, `camoufox` está marcado como obsoleto e aponta para `camoucat`.
- A documentação saiu de camoufox.com e foi para camoubrowser.com.
- A mesma equipe está mostrando um segundo navegador, o Camouwolf, baseado no Chromium. Ainda é uma versão preliminar.

Um aviso antes de comparar: nós fazemos o Mirage Browser, e o núcleo dele, baseado no Firefox, se apoia nesse projeto. É bom para nós que o Camoucat vá bem, e o que vendemos é outra ferramenta em volta dele.

## O que o Camoucat faz?

É uma versão do Firefox para automação. A cada início, ela escolhe um conjunto coerente de dados do dispositivo, e o navegador informa esses dados pelo próprio código em C++, não por um script colocado na página. Explicamos essa diferença em [scripts ou mudanças no motor](/blog/engine-level-fingerprint-spoofing/). O controle é pela API do Playwright:

```sh
pip install -U "camoucat[geoip]"
camoucat fetch
```

```python
from camoucat.sync_api import Camoucat

with Camoucat(headless=True) as browser:
    page = browser.new_page()
    page.goto("https://example.com")
```

O próprio projeto diz com clareza que ainda dá para reconhecê-lo. Isso vale para todas as ferramentas desta página, inclusive a nossa.

## Camoufox ou Playwright: de qual eu preciso?

Eles não são rivais. O Playwright é uma biblioteca que controla um navegador. O Camoucat é um navegador, e você o controla com o Playwright. A pergunta de verdade é qual navegador o seu script deve abrir. As versões são de 2 de janeiro de 2027.

| | Playwright com os próprios navegadores | Camoucat |
|---|---|---|
| O que você recebe | Uma biblioteca e um executor de testes | Uma versão do Firefox e um inicializador que devolve um navegador do Playwright |
| Motores | Chromium, Firefox, WebKit | Firefox |
| Dados do dispositivo que a página lê | Os do seu computador, mais o que você emular | Um conjunto coerente novo a cada início |
| Linguagens | JavaScript, TypeScript, Python, Java, .NET | Python e Node.js |
| Versão | 1.66 | O inicializador pede um Playwright anterior ao 1.63; o navegador se baseia no Firefox 159, e o próprio Firefox já está no 162 |

Use o Playwright comum para testar o seu site: são três motores e a versão mais nova. Use o Camoucat quando o script precisa ver a página como um usuário do Firefox em outro dispositivo a veria. A troca dá pouco trabalho, porque páginas, localizadores e cliques continuam iguais. Só muda o início.

O Playwright também não abre o Firefox que você tem instalado. A documentação diz que ele precisa de uma versão própria, modificada. Para Chromium, os equivalentes mais próximos do Camoucat estão na tabela abaixo.

## Quais são as alternativas abertas?

Os quatro projetos abaixo são bibliotecas: você escreve o código, e o código é dono do navegador. Os fatos vêm das páginas de cada projeto, lidas em 2 de janeiro de 2027.

| Projeto | Motor | Como controlar | Licença | O que vale saber |
|---|---|---|---|---|
| Camoucat | Firefox | API do Playwright, Python e Node.js | MPL-2.0 no navegador, MIT no inicializador | Muda os valores dentro do motor |
| Patchright | Só Chromium | Substitui o Playwright sem mudar o código | Apache-2.0 | Altera a biblioteca de automação; os autores recomendam o Chrome comum, sem impressão digital injetada |
| nodriver | Chromium | API assíncrona própria em Python | AGPL-3.0 | Sucessor do Undetected-Chromedriver, sem WebDriver |
| CloakBrowser | Chromium | Playwright ou Puppeteer | MIT no pacote | Cada início exige uma chave; a gratuita chega por e-mail |

A licença importa mais do que parece. A AGPL-3.0 impõe condições a software oferecido pela rede, então leia antes de colocar o nodriver em um produto na nuvem.

## Como escolher entre elas?

Comece pelo motor e pelo código que você já tem:

- **Scripts de Playwright, qualquer motor.** Camoucat para Firefox, Patchright para Chromium. Os dois mantêm a API do Playwright.
- **Você precisa de extensões do Chrome ou de CDP.** O Camoucat não serve: ele é Firefox. Veja [núcleo Firefox ou Chromium](/blog/firefox-vs-chromium-core/).
- **Você testa o seu próprio site.** O [Playwright](/blog/playwright-vs-puppeteer-vs-selenium-profiles/) comum basta. Nenhuma dessas ferramentas acrescenta algo ali.

Testes comparativos dessas ferramentas envelhecem em semanas, porque os dois lados mudam. Rode a sua própria tarefa em duas delas antes de decidir.

## Dá para conectar o Camoufox ao Claude por MCP?

Sim. Desde o fim de dezembro de 2026, o pacote npm `camoucat` tem um servidor próprio, e há dois da comunidade:

| Servidor | Como funciona | Última versão que vimos |
|---|---|---|
| `camoucat mcp` | Do próprio projeto. Abre o navegador ele mesmo, um dispositivo novo por sessão, e pode passar a janela para você | 30 de dezembro de 2026 |
| `camoufox-mcp-server` | Abre o navegador ele mesmo, sessões curtas e isoladas | 19 de dezembro de 2026 |
| `camofox-mcp` | Fala com um servidor `camofox-browser` separado, guarda perfis | 6 de novembro de 2026 |

É preciso Node.js 20 ou mais novo. Baixe o navegador uma vez e depois adicione o servidor ao Claude Code:

```sh
npx -y camoucat fetch
claude mcp add camoucat -- npx -y camoucat mcp
```

Os outros dois são de terceiros, então leia o código ou fixe uma versão antes de aproximar um deles de uma conta importante. Se o servidor escuta em uma porta de rede, defina uma chave de API e deixe a porta em localhost.

## Como rodar o Camoufox no Docker?

Valem as mesmas regras de [qualquer navegador em contêiner](/blog/browser-profiles-in-docker/), mais três pontos próprios dele:

1. **Baixe o navegador ao montar a imagem.** Rode `camoucat fetch` no Dockerfile. Sem isso, o download acontece no primeiro início.
2. **Use uma tela virtual.** A documentação do projeto avisa que o modo sem janela pode ser percebido e recomenda o Xvfb. Com o `xvfb` instalado, passe `headless="virtual"`.
3. **Guarde os perfis em um volume.** Use `persistent_context=True` com um `user_data_dir` dentro do volume. O modo de servidor remoto não oferece esse tipo de contexto, então o script precisa rodar ao lado do navegador.

## Quando uma biblioteca basta?

- Uma pessoa só escreve e roda o código.
- As sessões são curtas, ou o script pode entrar de novo.
- Ninguém precisa abrir a mesma sessão à mão.
- Você aceita cuidar de proxies, armazenamento, atualizações e backups.

Nesse caso a biblioteca não custa nada e dá controle total. Você não precisa de um produto como o nosso.

## Quando um gerenciador de perfis serve melhor?

Quando o que você preserva é o perfil, e não o script:

| Necessidade | Biblioteca | Gerenciador de perfis |
|---|---|---|
| Abrir o perfil à mão e também por script | Você programa | Já vem pronto |
| Um proxy e uma impressão digital por perfil durante meses | Você guarda e combina | Ficam guardados com o perfil |
| Passar a um colega um perfil com a sessão aberta | Você copia uma pasta | Compartilhamento com papéis |
| Limitar o que um agente de IA faz | Depende do cliente MCP | Política por perfil, conforme o produto |
| Ver o que aconteceu na semana passada | Seus próprios registros | Registro ou gravações, conforme o produto |

O Mirage é um desses. Ele abre perfis em um núcleo baseado no Firefox, dá aos scripts uma conexão Playwright pelo [SDK](/features/automation-sdk/) e aos agentes acesso pelo próprio [servidor MCP](/features/ai-agents-mcp/). Hoje ainda está em desenvolvimento, sem download, então, para uma tarefa desta semana, escolha uma biblioteca ou um [produto com histórico](/compare/). O que já está pronto aparece no [resumo de dezembro de 2026](/changelog/2026-12/).

## De onde vêm esses fatos?

- [Camoufox is becoming Camoucat, blog do CamouBrowser](https://camoubrowser.com/blog/2026-12-08-camoufox-is-becoming-camoucat/)
- [Repositório e licenças do Camoucat](https://github.com/daijro/camoucat)
- [Virtual display, documentação do Camoucat](https://camoubrowser.com/python/virtual-display/)
- [Patchright para Python, PyPI](https://pypi.org/project/patchright/)
- [nodriver, PyPI](https://pypi.org/project/nodriver/)
- [CloakBrowser, PyPI](https://pypi.org/project/cloakbrowser/)
- [camoufox-mcp-server, npm](https://www.npmjs.com/package/camoufox-mcp-server)
- [camofox-mcp, npm](https://www.npmjs.com/package/camofox-mcp)
- [Servidor MCP, documentação do inicializador do Camoucat](https://github.com/CamouBrowser/camoucore/blob/main/typescript/core/docs/mcp.md)
- [Navegadores, documentação do Playwright](https://playwright.dev/docs/browsers)
- [Camoucore, requisitos do inicializador, PyPI](https://pypi.org/project/camoucore/)
- [Notas de versão do Firefox](https://www.firefox.com/en-US/firefox/notes/)
