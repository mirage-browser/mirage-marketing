---
slug: "local-first-vs-cloud-browser-profiles"
title: "Perfis de navegador locais ou na nuvem: qual escolher?"
description: "Compare perfis locais offline com sincronização E2EE na nuvem: metadados expostos, troca entre dispositivos, lixeira criptografada, cotas e uso híbrido."
answer: "Escolha perfis locais quando trabalhar num computador, quiser zero metadados de conta ou servidor e cuidar dos backups. Escolha perfis na nuvem com criptografia de ponta a ponta para alternar dispositivos, compartilhar em equipe e recuperar da lixeira dentro das cotas. A maioria das equipes combina os dois."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["security", "sync", "choosing"]
author: "Mirage Browser"
---

## Como funcionam os perfis locais offline?

O Mirage funciona totalmente offline desde o primeiro lançamento, sem precisar de conta. Todo perfil recém-criado começa como um perfil local salvo no disco do seu computador:

- **Zero metadados no servidor**: nada sobre perfis locais — nem contagem de perfis, nem horários de envio, nem e-mail da conta — sai da sua máquina.
- **I/O local rápido no disco**: abrir e fechar perfis acessa apenas o armazenamento local, sem idas e vindas de rede nem cotas de envio na nuvem.
- **Backups manuais**: se quiser mover ou guardar perfis locais, use **Exportar para arquivo…** para criar um arquivo criptografado com senha gerada para armazenar em separado.

Se você sair de uma conta do Mirage, os perfis locais continuam intactos no seu computador.

## O que adicionam os perfis na nuvem com criptografia de ponta a ponta?

Quando você ativa a sincronização na nuvem e converte perfis selecionados via **Mais › Mover para a nuvem**, o Mirage criptografa cookies, armazenamento, histórico, nomes, tags, notas, proxies e impressões digitais no seu dispositivo antes do envio:

- **Troca entre dispositivos**: abra o mesmo perfil em computadores aprovados com reserva por dispositivo para que duas cópias não sobrescrevam os cookies uma da outra.
- **Colaboração em equipe**: compartilhe pastas com colegas usando papéis e convites conferidos por número de segurança em vez de exportar arquivos ou mandar senhas.
- **Recuperação na lixeira criptografada**: perfis na nuvem excluídos permanecem recuperáveis na lixeira pelo prazo do plano antes da exclusão definitiva.

## Como armazenamento, tamanho de perfil e limites de envio se comparam?

Perfis locais e na nuvem trocam independência de infraestrutura por praticidade e cotas:

| Critério | Perfis locais | Perfis na nuvem (E2EE) |
|---|---|---|
| Conta necessária | Não | Sim |
| Metadados no servidor | Nenhum | E-mail da conta, contagem, tamanhos, horários |
| Sincronização entre dispositivos | Exportação/importação criptografada manual | Sincronização criptografada automática com reserva única |
| Compartilhamento em equipe | Não nativo | Papéis, pastas e rotação de chave da equipe |
| Recuperação de excluídos | Seus próprios backups | Janela de retenção na lixeira criptografada |
| Limites de tamanho e banda | Capacidade do disco local | Limite por perfil, espaço na nuvem e cota mensal |

Caches pesados em perfis de longa duração podem encostar no limite por perfil ou na cota mensal de envio no modo nuvem, enquanto perfis locais ficam limitados apenas pelo seu disco.

## Quando um fluxo híbrido faz mais sentido?

Você não precisa colocar todo perfil na nuvem. Como o Mirage deixa perfis locais e na nuvem conviverem no mesmo espaço — e converte entre eles com **Mover para a nuvem** e **Tornar local** — uma configuração híbrida atende melhor à maioria dos fluxos:

- **Mantenha apenas locais**: perfis individuais muito sensíveis (cobrança raiz, banco pessoal, e-mail principal), perfis descartáveis e sessões temporárias grandes de QA ou coleta que nunca precisam de outro dispositivo.
- **Mantenha na nuvem E2EE**: perfis ativos de clientes compartilhados com a equipe, perfis alternados entre notebook e desktop e contas críticas em que a lixeira criptografada ajuda.

## O que acontece se você perder uma máquina em cada modo?

A recuperação depende de onde moram suas chaves e cópias:

- **Perda somente local**: se um disco falhar sem uma exportação criptografada ou backup do sistema, perfis locais se perdem de vez.
- **Perda na nuvem**: se um computador for perdido ou roubado, remova-o em **Configurações › Conta** (**Dispositivos**) para revogar o acesso e rotacionar as chaves, e restaure numa máquina nova usando outro dispositivo confiável ou sua chave de recuperação de 24 palavras. Lembre que perder todos os dispositivos confiáveis junto com a chave de 24 palavras torna os dados na nuvem irrecuperáveis também.

Compare os detalhes em [sincronização na nuvem](/features/cloud-sync/) e na [página de segurança](/security/).

## De onde vêm esses fatos?

- [Local-first software, Ink & Switch](https://www.inkandswitch.com/local-first/)
- [Guide to Storage Encryption Technologies for End User Devices (NIST SP 800-111), NIST](https://csrc.nist.gov/pubs/sp/800/111/final)
- [End-to-end encryption, Wikipedia](https://en.wikipedia.org/wiki/End-to-end_encryption)
