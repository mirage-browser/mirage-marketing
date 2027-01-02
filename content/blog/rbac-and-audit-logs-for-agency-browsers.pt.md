---
slug: "rbac-and-audit-logs-for-agency-browsers"
title: "Como agências separam perfis de clientes com RBAC e logs de auditoria?"
seoTitle: "RBAC e logs de auditoria para navegadores de agências"
description: "Separe perfis de clientes da agência com pastas, papéis RBAC integrados ou próprios, reserva de sessão única, auditoria, webhooks e limites de segurança."
answer: "Agências isolam clientes em pastas e atribuem papéis de Proprietário a Leitor ou permissões próprias por seção. A reserva de sessão única impede que duas pessoas sobrescrevam cookies, enquanto diários e webhooks registram eventos. Esconder proxies ou impressões digitais de um papel é regra de interface, não isolamento criptográfico."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["teams", "security"]
author: "Mirage Browser"
---

## Por que agências isolam clientes por pasta e papel?

Quando uma agência opera contas de dezenas de clientes dentro de um único espaço de trabalho, listas planas de perfis favorecem dois erros: um operador abrir a conta de anúncios ou loja do cliente errado e permissões amplas darem a todo prestador acesso a todas as marcas.

O isolamento por pastas combinado com controle de acesso baseado em papéis (RBAC) limita o raio de impacto de cada pessoa:

- **Pastas de clientes**: organize perfis por cliente, região ou contrato para que membros e observadores vejam apenas as pastas atribuídas a eles.
- **Escopo de privilégio mínimo**: um gerente de contas que trabalha no Cliente A nunca vê cookies, notas ou o botão de iniciar do Cliente B.
- **Entrada verificada**: convites por link confiável ou e-mail com conferência do número de segurança validam as chaves do dispositivo de cada membro antes de liberar acesso.

## Quais papéis RBAC integrados e personalizados estão disponíveis?

O Mirage inclui cinco papéis integrados para espaços de equipe, além de papéis personalizados nos planos que oferecem permissões flexíveis:

| Papel | Perfis | Proxies | Automação | Membros | Cobrança |
|---|---|---|---|---|---|
| Proprietário | Gerenciar | Gerenciar | Gerenciar | Gerenciar | Gerenciar |
| Administrador | Gerenciar | Gerenciar | Gerenciar | Gerenciar | Ver |
| Gerente | Gerenciar | Gerenciar | Editar | Ver | Nenhum |
| Membro | Editar atribuídos | Ver | Editar | Ver | Nenhum |
| Leitor | Ver atribuídos | Nenhum | Nenhum | Ver | Nenhum |

Com papéis personalizados, administradores definem **Nenhum**, **Ver**, **Editar** ou **Gerenciar** de forma independente em oito seções: perfis, proxies, extensões, automação, membros, cobrança, diário e configurações. Papéis também podem restringir um membro a abrir o perfil só manualmente — bloqueando scripts e agentes de IA — ou abri-lo sem senhas salvas.

## Como as reservas de perfil evitam colisões de cookies?

Dar a dois colegas acesso ao mesmo perfil de cliente cria uma condição de corrida clássica: se ambos abrirem o perfil ao mesmo tempo, a segunda sessão sobrescreve os cookies da primeira e provoca logins suspeitos em dois locais na plataforma de destino.

O Mirage aplica reservas de sessão única em perfis sincronizados e de equipe:

1. O primeiro dispositivo que abre o perfil adquire a reserva; os colegas veem **Aberto em outro dispositivo**.
2. Enquanto o perfil está rodando, outros dispositivos não conseguem abrir uma cópia paralela.
3. Quando o operador fecha o navegador, o Mirage envia a captura criptografada atualizada antes de liberar a reserva para o próximo colega.

Se um colega abrir um perfil offline enquanto outra pessoa já o abriu online, a execução offline antiga não sobrescreve o estado mais novo na nuvem.

## Qual é o limite real de segurança entre regras de interface e criptografia?

O controle de acesso num navegador com criptografia de ponta a ponta tem um limite técnico rígido que nunca deve ser mal interpretado:

- **Limite do servidor**: os servidores do Mirage guardam apenas texto cifrado e chaves encapsuladas, então o Mirage não consegue ler perfis, proxies ou cookies de clientes.
- **Limite de papéis dentro do app**: qualquer membro da equipe autorizado a abrir e rodar um perfil consegue descriptografar o estado dele na própria máquina, porque o núcleo do navegador precisa dos cookies reais, ajustes de proxy e valores de impressão digital para funcionar.

Portanto, esconder credenciais de proxy, impressões digitais ou senhas salvas de um papel Membro ou Leitor é uma **regra de interface do usuário, não isolamento criptográfico**. Trate a permissão de abrir um perfil como acesso completo de leitura aos cookies ativos daquela sessão e conceda esse direito de acordo.

## Como o diário de auditoria e os webhooks de equipe acompanham a atividade?

Para revisar quem acessou qual perfil de cliente e quando as permissões do espaço mudaram, agências combinam o diário de atividades no app com webhooks de equipe no servidor:

- **Diário de atividades**: registra ações de perfis, membros e espaço com retenção conforme o plano (de 7 dias no Free até 365 dias no Agency).
- **Webhooks de equipe**: enviados diretamente pelo servidor do Mirage mesmo quando todos os apps de desktop estão fechados, assinados com `mirage-signature` (HMAC-SHA256) e reenviados por até 24 horas. Os eventos cobrem `profile.created`, `profile.deleted`, `profile.started`, `profile.stopped`, `folder.*`, `member.invited`, `member.joined`, `member.removed`, `member.role_changed`, `lease.acquired`, `lease.released`, `lease.expired` e `lease.broken`.
- **Eventos zero-knowledge**: como o servidor do Mirage não lê nomes criptografados de perfis ou pastas, os webhooks enviam IDs (`profileId`, `folderId`, `userId`, `deviceId`) que sua própria automação resolve localmente via SDK.

Veja a configuração completa em [acesso da equipe](/features/team-access/), [webhooks](/features/webhooks/) e [agências](/use-cases/agencies/).

## De onde vêm esses fatos?

- [Authorization Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [Guide to Computer Security Log Management, NIST SP 800-92](https://csrc.nist.gov/pubs/sp/800/92/final)
- [Access Control, NIST CSRC Glossary](https://csrc.nist.gov/glossary/term/access_control)
