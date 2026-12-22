---
slug: "cloud-sync"
title: "Como sincronizar perfis de navegador entre computadores com segurança?"
seoTitle: "Sincronizar perfis de navegador entre computadores"
description: "A sincronização na nuvem do Mirage mantém perfis em vários computadores com criptografia de ponta a ponta: as chaves ficam nos seus dispositivos, você aprova novos dispositivos e uma chave de recuperação de 24 palavras traz tudo de volta."
answer: "Ligue a sincronização na nuvem e marque perfis como perfis na nuvem. Cookies, armazenamento, impressão digital e configurações abrem em qualquer computador que você aprovar. Tudo é criptografado nos seus dispositivos antes de sair, então o servidor guarda dados que não consegue ler. Uma chave de recuperação de 24 palavras, só sua, restaura o acesso se você perder tudo."
updated: "2026-12-05"
order: 14
demo: "none"
---

## Preciso mesmo de uma conta?

Não. Sem conta, o Mirage guarda tudo no seu computador e funciona offline. A conta serve só para sincronização na nuvem e equipes.

## Como ligo a sincronização?

1. Abra **Configurações › Conta** e entre com Google, Telegram ou um link por e-mail.
2. Pressione **Ativar a sincronização na nuvem**. O Mirage cria suas chaves neste dispositivo e mostra uma chave de recuperação de 24 palavras.
3. Anote as palavras ou use **Salvar em arquivo**, e mantenha-as em segredo. O Mirage pede que você digite algumas de volta.
4. Na página **Perfis**, selecione perfis e escolha **Mais › Mover para a nuvem**.

## Como adiciono outro computador?

Entre com a mesma conta. O novo computador não é confiável até você aprová-lo:

- **Aprovar a partir de outro dispositivo**: o novo computador mostra um número, você o digita num computador que já sincroniza e pressiona **Sou eu, aprovar**.
- **Informar a chave de recuperação**: digite as 24 palavras, em até 15 minutos depois de entrar.

Aprove só um dispositivo que você mesmo está configurando agora.

## O que o servidor do Mirage pode ver?

| Dados | No servidor |
|---|---|
| Cookies, armazenamento, histórico de perfis na nuvem | Criptografados, ilegíveis |
| Nomes de perfis, notas, proxies, impressões digitais | Criptografados, ilegíveis |
| Que existem uma conta e dispositivos, tamanhos, horários | Visível |
| Sua chave de recuperação | Nunca é enviada |

Os detalhes estão na [página de segurança](/security/).

## Duas pessoas podem abrir o mesmo perfil ao mesmo tempo?

Não. Um perfil na nuvem fica aberto em um dispositivo por vez. Se ele está rodando em outro lugar, o perfil mostra **Aberto em outro dispositivo**. Quando fecha, os dados são salvos na nuvem antes que outro dispositivo possa abri-lo, então duas cópias nunca se distanciam.

## E se eu estiver offline?

As mudanças esperam e saem quando a conexão volta. Se alguém abriu o mesmo perfil na nuvem em outro lugar nesse meio-tempo, a execução offline não é salva por cima da dessa pessoa, e o app avisa você.

## Um script num servidor pode acessar perfis na nuvem?

Sim, com **Acesso à nuvem para scripts**. O script vira um dispositivo com chaves próprias, aprovado com um código de seis dígitos, e trabalha com um workspace enquanto todos os apps estão fechados:

```sh
mirage cloud enroll mrge_... --url https://...
mirage cloud profiles list
mirage cloud profiles create "Client E" --os windows --tag us
```

**Revogar o acesso** o interrompe na hora e troca a chave do workspace, então a cópia dele não abre nada novo.

Para compartilhar perfis com colegas, veja [acesso da equipe](/features/team-access/). Guia completo: [sincronização na nuvem](/docs/guides/cloud/) e [acesso à nuvem para scripts](/docs/automation/cloud/).
