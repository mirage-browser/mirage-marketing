---
slug: "manage-extensions-and-passwords-across-profiles"
title: "Como gerenciar extensões e senhas em muitos perfis?"
description: "Gerencie extensões numa biblioteca central por pastas e modelos sem inflar impressões digitais, evite conflitos com proxies e importe senhas de CSV."
answer: "Mantenha extensões numa biblioteca central e aplique-as em pastas, tags ou modelos em vez de instalar extras avulsos que aumentam a impressão digital ou brigam com o proxy. Importe senhas via CSV direto no armazenamento isolado de cada perfil, em vez de sincronizar um gerenciador global entre clientes."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["profiles", "extensions", "security"]
author: "Mirage Browser"
---

## Como uma biblioteca centralizada implanta extensões entre perfis?

Instalar complementos manualmente em dezenas de janelas separadas sai de sincronia rápido. O Mirage mantém uma biblioteca central **Extensões** separada por núcleo de navegador (**Firefox** e **Chrome**) para você adicionar cada extensão uma vez e enviá-la para onde deve ir:

1. Abra **Extensões** e clique em **Adicionar** via busca no Firefox Add-ons, link ou arquivo `.xpi` (e link da Chrome Web Store, ID de 32 letras ou `.crx`/`.zip` para perfis com núcleo Chrome).
2. Escolha **Instalar em perfis…** e selecione todos os perfis, uma pasta de cliente, uma tag ou perfis específicos.
3. Ative **Atualização automática** para extensões da loja, ou anexe complementos essenciais direto a um **Modelo** para que cada perfil novo comece com exatamente o mesmo conjunto.

Perfis em execução recebem atualizações ou remoções de extensões na próxima vez que forem abertos.

## Por que extensões extras aumentam a visibilidade da impressão digital?

Cada complemento instalado amplia a superfície observável de um perfil. Sites não conseguem listar extensões aleatórias diretamente, mas muitos testam complementos específicos de três maneiras:

- **Recursos acessíveis pela web**: scripts numa página requisitam URLs conhecidas de extensões (`moz-extension://` ou `chrome-extension://`) expostas no manifesto.
- **Elementos DOM e globais injetados**: scripts de conteúdo modificam a marcação da página, anexam atributos ou alteram objetos JavaScript antes que os scripts da página rodem.
- **Efeitos colaterais de tempo e cabeçalhos**: bloqueadores de anúncios, ferramentas de privacidade ou injetores de estilo bloqueiam requisições previsíveis ou mudam o layout renderizado.

Instalar extensões avulsas diferentes por perfil — ou empilhar dezenas de utilitários — cria uma assinatura marcante que faz perfis se destacarem ou liga perfis que compartilham uma combinação incomum.

## Por que extensões de proxy conflitam com o isolamento do perfil?

Equipes que migram de navegadores comuns muitas vezes tentam instalar uma extensão trocadora de proxy dentro de cada perfil. No Mirage isso cria dois problemas:

- **O roteamento do motor prevalece**: toda requisição de um perfil do Mirage fica travada no proxy próprio daquele perfil, então uma extensão tentando trocar proxies não consegue alterar o limite de isolamento do perfil.
- **Metadados desalinhados no navegador**: o fuso horário, o idioma e o comportamento do WebRTC ficam alinhados ao proxy no nível do perfil, não à lista de proxies de uma extensão externa.

Gerencie proxies no nível de perfil ou modelo (**Proxies por tag**) e remova extensões trocadoras de proxy da sua biblioteca.

## Por que importar senhas de CSV em perfis isolados em vez de usar um gerenciador global?

Entrar numa mesma extensão de gerenciador de senhas pessoal ou da empresa em cinquenta perfis de clientes quebra o isolamento de duas formas:

1. **Exposição de credenciais entre clientes**: um operador que abre o perfil do Cliente A pode ver ou preencher sem querer logins do Cliente B.
2. **Estado de sincronização compartilhado**: uma extensão de senhas na nuvem mantém uma sessão autenticada ativa no seu cofre dentro de cada perfil em que roda.

Em vez disso, importe credenciais por perfil direto para o armazenamento isolado do próprio navegador: abra o perfil, vá em **Senhas salvas › Importar de CSV…** e envie uma exportação (até 20 MB) do Firefox, Chrome, Edge, Bitwarden, 1Password ou KeePass. O Mirage grava os logins direto naquele perfil sem guardar uma cópia do CSV, e papéis de equipe podem ocultar senhas salvas de operadores que só precisam rodar a sessão.

## Como montar um fluxo base limpo?

Mantenha os ambientes de perfil enxutos e previsíveis para toda a equipe:

- **Mantenha modelos mínimos**: inclua apenas as extensões de que todo perfil numa pasta realmente precisa.
- **Revise permissões de extensões**: confira o que cada complemento consegue ler antes de implantá-lo em pastas de clientes.
- **Importe CSVs separados**: divida exportações de senhas por cliente antes de importar para que cada perfil guarde só suas próprias credenciais.

Veja os guias completos em [extensões, cookies e senhas salvas](/features/extensions-cookies-passwords/) e [como compartilhar perfis de navegador com a equipe](/blog/share-browser-profiles-with-team/).

## De onde vêm esses fatos?

- [Web accessible resources, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/web_accessible_resources)
- [Content scripts, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Content_scripts)
- [Security best practices for WebExtensions, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Security_best_practices)
- [Password Storage Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
