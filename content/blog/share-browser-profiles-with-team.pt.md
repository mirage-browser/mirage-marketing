---
slug: "share-browser-profiles-with-team"
title: "Como compartilhar perfis de navegador com a equipe com segurança?"
description: "Mandar senhas e arquivos de cookies pelo chat é como contas de agência vazam. Como compartilhar perfis de navegador logados com papéis, convites verificados, uma sessão por vez e uma saída limpa quando alguém vai embora."
answer: "Compartilhe o perfil, não a senha: o colega abre um perfil já logado sem ver o login. Dê a cada pessoa um papel e só os perfis necessários, verifique os convites por outro canal, deixe um dispositivo por vez com o perfil e troque a chave da equipe quando alguém sair. Depois troque as senhas das contas importantes."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["teams", "security", "how-to"]
author: "Mirage Browser"
---

## O que dá errado quando equipes compartilham contas?

Senhas circulam por chats e planilhas, arquivos de cookies ficam em pastas compartilhadas, e duas pessoas entram na mesma conta de países diferentes na mesma hora. O primeiro vaza credenciais, o segundo parece para o site uma conta invadida. Quando alguém sai, ninguém sabe o que essa pessoa ainda tem.

## O que um perfil compartilhado deve dar a um colega?

A sessão de trabalho, nada mais. O colega abre o perfil e já está logado, com o mesmo dispositivo, proxy e cookies de ontem. Ele nunca vê a senha, e um papel também pode impedi-lo de ver senhas salvas ou de deixar scripts controlarem o perfil.

| Papel | Pessoa típica | Perfis |
|---|---|---|
| Manager | Líder da equipe | Todos, pode gerenciar |
| Member | Gerente de contas | Só os que recebeu, pode editar |
| Viewer | Cliente ou auditor | Só os que recebeu, somente leitura |

## Como convido alguém com segurança?

1. Crie o convite com um papel.
2. Envie o link por um canal em que você confia, não pelo mesmo que usa para todo o resto.
3. Num convite por e-mail, peça à pessoa que leia o número de segurança mostrado no app dela e compare-o com o seu antes de dar acesso.

A verificação do número é a mesma ideia usada por mensageiros com criptografia de ponta a ponta: confirma que você está adicionando quem pensa, e não alguém que interceptou o convite.

## Por que só uma sessão por vez?

Duas cópias do mesmo perfil abertas ao mesmo tempo sobrescrevem os cookies uma da outra e mostram ao site uma conta ativa em dois lugares. Uma reserva resolve isso: o primeiro dispositivo que abre o perfil o reserva, os outros veem que ele está ocupado, e os dados são salvos antes que o próximo dispositivo possa abri-lo.

## O que acontece quando alguém sai?

Remova a pessoa da equipe. No Mirage isso tira o acesso na hora e troca a chave da equipe, para que nada salvo depois possa ser lido com a cópia dela. O que ela já tinha no dispositivo nenhum software consegue tomar de volta, então troque as senhas das contas com que ela trabalhou. Esse passo é seu, e é o mais esquecido.

## O provedor consegue ler os perfis da equipe?

Não, se os dados da equipe forem criptografados de ponta a ponta com chaves nos dispositivos dos membros. Saiba qual é o limite: um membro que pode abrir um perfil também pode descriptografá-lo, porque o navegador precisa dos cookies. Esconder proxies ou impressões digitais de um papel é uma regra da interface, não criptografia.

Configuração: [acesso da equipe](/features/team-access/), [sincronização na nuvem](/features/cloud-sync/) e [um navegador para muitas contas de clientes](/use-cases/agencies/).

## De onde vêm esses fatos?

- [What is a safety number?, Signal Support](https://support.signal.org/hc/en-us/articles/360007060632)
- [End-to-end encryption, Wikipedia](https://en.wikipedia.org/wiki/End-to-end_encryption)
