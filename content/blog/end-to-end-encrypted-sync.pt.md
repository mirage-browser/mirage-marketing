---
slug: "end-to-end-encrypted-sync"
title: "O que significa sincronização criptografada de ponta a ponta para perfis de navegador?"
seoTitle: "Sincronização criptografada de ponta a ponta de perfis"
description: "A sincronização de perfis na nuvem move cookies que abrem contas. O que a criptografia de ponta a ponta protege, o que o servidor ainda vê, por que novos dispositivos precisam de aprovação e para que serve a chave de recuperação."
answer: "Sincronização criptografada de ponta a ponta significa que os perfis são criptografados nos seus dispositivos antes do envio, com chaves que o servidor nunca recebe. O servidor guarda dados que não consegue ler, mas vê que a conta e os dispositivos existem, tamanhos e horários. Um novo dispositivo só recebe as chaves com aprovação ou chave de recuperação."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["security", "sync", "basics"]
author: "Mirage Browser"
---

## Por que isso importa para perfis de navegador?

Um perfil sincronizado leva cookies e armazenamento, e um cookie de sessão funciona como uma senha. Na sincronização comum na nuvem o provedor consegue descriptografar esses dados: sua equipe, um atacante dentro da rede dele ou quem tiver acesso legal aos servidores poderia entrar nas suas contas. A criptografia de ponta a ponta elimina essa possibilidade, porque o provedor nunca tem as chaves.

## O que é criptografado e o que não é?

| Dados | Visíveis para o servidor |
|---|---|
| Cookies, armazenamento, histórico | Não |
| Nomes de perfis, notas, proxies, impressões digitais | Não |
| Que uma conta e seus dispositivos existem | Sim |
| Tamanhos e horários dos envios | Sim |

Os metadados são o limite honesto de qualquer sistema de ponta a ponta: o servidor precisa saber para onde entregar os dados e quando.

## Como um novo dispositivo recebe as chaves?

As chaves são criadas no primeiro dispositivo e nunca saem dos seus dispositivos em forma legível. Por isso um segundo dispositivo precisa ser admitido por alguém que já as tem:

1. Entre na conta no computador novo. Ele ainda não é confiável.
2. Num computador que já sincroniza, encontre o pedido em espera e confirme-o com o número que o computador novo mostra.
3. Ou digite sua chave de recuperação no computador novo.

Comparar um número em duas telas é a mesma ideia de verificar o número de segurança num mensageiro criptografado: prova que o dispositivo que você aprova é o que está na sua frente, e não um que um atacante adicionou à sua conta.

## Para que serve a chave de recuperação?

Para o dia em que todos os dispositivos se perderem. Ela é o único outro caminho até as chaves, por isso o provedor não pode redefini-la. No Mirage são 24 palavras mostradas uma vez quando você ativa a sincronização. Anote-as ou salve-as num arquivo guardado offline. Se ela se perder junto com todos os dispositivos, ninguém consegue abrir os perfis na nuvem, nem o Mirage.

## A criptografia de ponta a ponta torna a sincronização livre de riscos?

Não. Ela protege os dados no servidor e no caminho. Não protege um dispositivo já comprometido, uma chave de recuperação deixada numa pasta compartilhada ou um membro da equipe que abriu um perfil antes de sair. Numa equipe, remover alguém deve trocar a chave para que essa pessoa não leia nada salvo depois, e as senhas das contas importantes também devem mudar.

## Como ativo no Mirage?

Abra **Configurações › Conta**, entre na conta, clique em **Ativar a sincronização na nuvem**, guarde as 24 palavras, depois selecione os perfis e escolha **Mais › Mover para a nuvem**. Detalhes: [sincronização na nuvem](/features/cloud-sync/) e [acesso da equipe](/features/team-access/).

## De onde vêm esses fatos?

- [End-to-end encryption, Wikipedia](https://en.wikipedia.org/wiki/End-to-end_encryption)
- [What is a safety number?, Signal Support](https://support.signal.org/hc/en-us/articles/360007060632)
