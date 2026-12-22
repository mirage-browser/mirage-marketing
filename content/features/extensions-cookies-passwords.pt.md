---
slug: "extensions-cookies-passwords"
title: "Como adicionar extensões, cookies e senhas salvas a muitos perfis de navegador?"
seoTitle: "Extensões, cookies e senhas em muitos perfis"
description: "O Mirage mantém uma biblioteca de extensões para todos os perfis, importa e exporta cookies em JSON, Netscape e Base64 e importa senhas salvas de um CSV de qualquer gerenciador de senhas."
answer: "Adicione uma extensão à biblioteca do Mirage uma vez e instale-a em todos os perfis, numa pasta, numa tag ou nos perfis escolhidos. Importe cookies em muitos perfis de uma vez a partir de JSON, cookies.txt ou Base64, pelo nome do arquivo. Importe senhas salvas de um CSV do Chrome, Firefox, Bitwarden, 1Password ou KeePass direto no perfil."
updated: "2026-12-05"
order: 17
demo: "none"
---

## Como funciona a biblioteca de extensões?

1. Abra **Extensões** e pressione **Adicionar**: pesquise nos Firefox Add-ons, cole um link ou escolha um arquivo `.xpi`.
2. No menu da extensão, escolha **Instalar em perfis…** e indique todos os perfis, uma pasta, uma tag ou perfis escolhidos.
3. Perfis em execução a recebem no próximo início. **Remover dos perfis…** a retira de novo.

Extensões dos Firefox Add-ons podem se atualizar sozinhas com **Atualização automática**. Modelos podem incluir extensões, para que todo perfil novo comece com as que você precisa. Perfis Chrome aceitam extensões do Chrome; veja [núcleos de navegador](/features/browser-cores/).

## Toda extensão é uma boa ideia?

Não. Alguns sites conseguem detectar extensões instaladas, então instale só o que você usa. Uma extensão que tenta trocar de proxy não funciona no Mirage: toda requisição de um perfil fica no proxy do próprio perfil.

## Como importo cookies em muitos perfis?

Selecione os perfis e escolha **Mais › Importar cookies…**. Cole os cookies ou escolha arquivos; o formato é reconhecido sozinho:

| Formato | Origem típica |
|---|---|
| JSON | Chrome, EditThisCookie, Playwright |
| `cookies.txt` do Netscape | curl, wget, muitos exportadores |
| Base64 | Outras ferramentas que empacotam cookies |

Vários arquivos vão para os perfis cujos nomes batem com os nomes dos arquivos: `Client A.json` para o perfil **Client A**. Escolha **Adicionar aos existentes** ou **Substituir todos os cookies**. Registros quebrados são pulados e contados.

Por script:

```sh
mirage cookies import "Client A" cookies.json
mirage cookies export "Client A" --format netscape --domain example.com -o client-a.txt
```

## Como levo senhas salvas para um perfil?

Inicie o perfil, abra **Senhas salvas** e escolha **Importar de CSV…**. Exportações do Firefox, Chrome, Edge, Bitwarden, 1Password, KeePass e outros gerenciadores de senhas funcionam. Os logins vão direto para o navegador do perfil; linhas sem endereço ou senha são puladas e contadas.

## É seguro passar arquivos de cookies adiante?

Um arquivo de cookies abre as contas do perfil, então trate-o como uma senha. Para mover perfis inteiros com impressão digital e dados, use a exportação criptografada ou a [sincronização na nuvem](/features/cloud-sync/).

Guia completo: [extensões e cookies](/docs/guides/extensions-cookies/).
