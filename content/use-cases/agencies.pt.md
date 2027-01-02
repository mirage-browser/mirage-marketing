---
slug: "agencies"
title: "Um gerenciador de perfis de navegador para agências e equipes de clientes"
seoTitle: "Gerenciador de perfis de navegador para agências"
description: "Como uma agência mantém cada cliente num perfil de navegador separado, dá acesso à equipe sem compartilhar senhas e vê quem fez o quê."
answer: "Uma agência mantém cada cliente num perfil próprio do Mirage, com cookies, proxy e impressão digital separados, e compartilha perfis por papéis e pastas, não por senhas. Os perfis na nuvem têm criptografia de ponta a ponta: o Mirage não lê as sessões. Um diário mostra quem abriu o quê. O plano gratuito cobre {free.profiles} para uma pessoa."
updated: "2026-12-05"
---

## Que problema uma agência resolve com perfis separados?

Um gerente que entra em dez contas de clientes num só navegador mistura os cookies delas, e um erro numa aba cai na conta errada. Com um perfil por cliente, cada cliente tem suas próprias sessões, favoritos, extensões e proxy, e a lista de perfis mostra quem é quem por pastas, tags e status.

## Como a equipe compartilha um cliente sem compartilhar senhas?

Os perfis ficam num espaço de trabalho da equipe. O colega abre um perfil compartilhado e já está logado, porque a sessão viaja com o perfil. As senhas salvas são preenchidas pelo navegador e não aparecem. Quando alguém sai da equipe, você remove o assento e a chave do espaço é trocada, então essa pessoa não consegue ler nada gravado depois disso.

## Quem vê o quê?

| Ferramenta | O que ela oferece |
|---|---|
| Papéis | Definem quem pode criar, editar, iniciar e compartilhar perfis. Papéis flexíveis começam no plano Team |
| Pastas e tags | Agrupam perfis por cliente ou projeto e dão acesso por pasta |
| Gravador Caixa-preta | Um registro criptografado de páginas, cliques e erros de rede numa sessão, se você ativá-lo |

## O Mirage consegue ler as sessões dos nossos clientes?

Não. Os perfis são criptografados no seu dispositivo antes do envio, e os servidores guardam texto cifrado sem as chaves. Isso também significa que, se todos os dispositivos e a chave de recuperação se perderem, não conseguimos restaurar os dados. Detalhes na [página de segurança](/security/).

## Como repetimos uma tarefa em muitos clientes?

O sincronizador repete as ações de uma janela nas outras. Cenários sem código executam uma tarefa gravada numa lista de perfis, com agendamento se precisar. Para algo mais específico há uma Local API com SDK e linha de comando. Veja [automação](/docs/automation/).

## Quanto custa para uma equipe?

Free e Pro são para uma pessoa. Team inclui {team.members}, Agency inclui {agency.members#}. Um assento extra custa $6 por mês no Team e $4 no Agency. Os preços são preliminares até a beta pública. Veja os [preços](/pricing/) e a comparação com outros produtos na [página de comparação](/compare/).

## O que uma agência deve verificar primeiro?

As plataformas dos seus clientes têm regras próprias sobre quem pode acessar uma conta e como. O Mirage separa e protege sessões. Ele não muda o que essas regras permitem. O Mirage ainda está em desenvolvimento, e a alfa fechada não começou. Quando receber o convite, comece com alguns perfis antes de migrar a equipe inteira.
