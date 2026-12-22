---
slug: "team-access"
title: "Como compartilhar perfis de navegador com uma equipe sem compartilhar senhas?"
seoTitle: "Compartilhar perfis com a equipe sem compartilhar senhas"
description: "As equipes do Mirage compartilham perfis com criptografia de ponta a ponta: convite por link ou e-mail, conferência de um número de segurança, papéis por seção e limites para o que cada membro pode fazer com um perfil."
answer: "Crie uma equipe no Mirage e convide pessoas por link ou e-mail. Cada membro recebe um papel, como gerente, membro ou observador, e acesso às pastas e perfis de que precisa. Os dados da equipe têm criptografia de ponta a ponta, com chaves nos dispositivos dos membros. Remover alguém troca a chave da equipe na hora."
updated: "2026-12-05"
order: 15
demo: "team"
---

## Do que preciso para ter uma equipe?

Sincronização na nuvem ligada e o plano Team ou superior; veja os [preços](/pricing/). Toda conta nova pode experimentar o Team primeiro.

## Como convido alguém?

1. Abra **Equipe** e pressione **Nova equipe**. O nome é criptografado: só os membros o veem.
2. Escolha **Convidar alguém**, depois **Por link** ou **Por e-mail**, e um papel.
3. Envie o link por um canal em que você confia. Quem abrir primeiro entra, e o seu app confere as chaves dessa pessoa automaticamente.
4. Num convite por e-mail, peça que a pessoa leia o número de segurança no app dela e pressione **Dar acesso** só se ele bater exatamente.

## Quais papéis existem?

| Papel | Perfis | Proxies | Automação | Membros | Cobrança |
|---|---|---|---|---|---|
| Proprietário | Gerencia | Gerencia | Gerencia | Gerencia | Gerencia |
| Administrador | Gerencia | Gerencia | Gerencia | Gerencia | Vê |
| Gerente | Gerencia | Gerencia | Edita | Vê | Nada |
| Membro | Edita, onde recebeu acesso | Vê | Edita | Vê | Nada |
| Leitor | Vê, onde recebeu acesso | Nada | Nada | Vê | Nada |

Em planos com papéis próprios, um papel personalizado define ver, editar, gerenciar ou nada por seção: perfis, proxies, extensões, automação, membros, cobrança, diário e configurações.

## Como limito alguém a alguns perfis?

Membros e leitores trabalham só com os perfis e pastas dados a eles; proprietários, administradores e gerentes veem todos. Além disso, um papel pode limitar o que um membro faz com um perfil da equipe:

- abri-lo sem as senhas salvas;
- iniciá-lo só à mão, para que scripts e agentes de IA não o controlem.

O Mirage avisa o membro quando um limite assim se aplica. Para dar um perfil à equipe, selecione-o na página **Perfis** e escolha **Mais › Compartilhar com a equipe**.

## O que a criptografia significa para uma equipe?

O servidor guarda dados da equipe que não consegue ler. Um membro que pode abrir um perfil também pode descriptografá-lo, porque o navegador precisa dos cookies. Esconder proxies ou impressões digitais de um papel é uma regra da interface, não criptografia. Dizemos isso claramente na [página de segurança](/security/).

## O que acontece quando alguém sai?

**Remover** tira o acesso na hora e troca a chave da equipe, então tudo o que for salvo depois fica fechado para a pessoa. Dados que ela já tinha no dispositivo não são retomados por nenhum software, então troque as senhas das contas importantes.

## Dois membros podem abrir um perfil ao mesmo tempo?

Não. Um perfil fica reservado para um dispositivo por vez e é liberado quando fecha, então as sessões não se sobrescrevem. Webhooks de equipe informam reservas, entradas e mudanças de papel; veja [webhooks](/features/webhooks/).

Cenário para agências: [um navegador para muitas contas de clientes](/use-cases/agencies/). Guia completo: [equipes](/docs/guides/teams/).
