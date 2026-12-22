---
slug: "offboard-contractor-shared-browser-profiles"
title: "Como remover um prestador de perfis compartilhados com segurança?"
description: "Remova um prestador de perfis compartilhados: rotação da chave da equipe, por que cópias locais ficam, troca de senhas, tokens OAuth, proxies e auditoria."
answer: "Remova o prestador do espaço para revogar o acesso na hora e rotacionar a chave da equipe, fechando capturas futuras. Como nenhum software apaga dados já descriptografados em outro dispositivo, troque senhas críticas, revogue tokens OAuth e sessões, renove credenciais de proxy e confira os logs de auditoria."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["teams", "security", "how-to"]
author: "Mirage Browser"
---

## O que acontece criptograficamente quando você remove um membro?

O desligamento começa dentro do espaço de trabalho, não numa mensagem de chat. Quando um Proprietário ou Administrador clica em **Remover** ao lado do prestador na página **Equipe** do Mirage:

1. A participação dele no espaço e o acesso no servidor terminam imediatamente.
2. O Mirage rotaciona a chave do espaço de trabalho da equipe e a encapsula novamente apenas para os membros restantes.
3. Quaisquer edições de perfil, novos cookies ou capturas enviadas após a remoção são criptografadas com a nova chave, então as chaves do dispositivo do prestador desligado não conseguem ler nada salvo depois.

Revogue também convites pendentes não utilizados na aba **Convites** para que nenhum link antigo continue válido.

## Por que nenhum software consegue apagar dados já descriptografados no dispositivo que sai?

A rotação de chaves de ponta a ponta protege o futuro, não o passado. Enquanto o prestador teve acesso a um perfil compartilhado, o navegador dele precisava dos cookies descriptografados, do armazenamento local e da configuração de proxy para abrir os sites.

Nenhum software — seja um gerenciador de perfis, um cofre de senhas ou um drive na nuvem — consegue alcançar um computador pessoal não gerenciado e apagar arquivos ou cookies de sessão já descriptografados ali. Mesmo que o aplicativo limpe o estado local ao sair, o prestador pode ter copiado cookies, exportado tokens ou guardado uma cópia antes.

É por isso que remover do espaço de trabalho é o Passo 1 do desligamento, nunca o passo final.

## Quais credenciais e tokens você deve rotacionar imediatamente?

Para cada conta de cliente ou plataforma conectada a perfis que o prestador podia abrir, conclua esta lista de rotação de credenciais:

| Ativo | Ação a tomar | Por que importa |
|---|---|---|
| Senhas de contas | Troque as senhas de contas críticas | Impede novos logins se as senhas foram vistas ou salvas |
| Sessões web ativas | Acione «Sair de todos os dispositivos» nas plataformas | Invalida cookies de sessão que possam ter sido copiados |
| Tokens OAuth e API | Revogue acessos de apps terceiros e tokens pessoais | Interrompe acessos em segundo plano que sobrevivem à troca de senha |
| Credenciais de proxy | Troque usuários, senhas ou IPs liberados do proxy | Evita reutilização de endpoints residenciais ou dedicados |
| Chaves de scripts na nuvem | Revogue chaves `mirage cloud enroll` se usadas | Corta acesso via CLI ou automação ligado ao prestador |

Repare que trocar apenas a senha muitas vezes mantém tokens OAuth existentes e cookies persistentes ativos até que você revogue explicitamente as sessões no site de destino.

## Como logs de auditoria e webhooks de equipe ajudam a verificar a saída?

Antes e depois de remover o prestador, use a trilha do espaço de trabalho para identificar quais contas realmente precisam de troca emergencial:

1. **Verifique o diário de atividades** para ver quais perfis e pastas o prestador abriu durante o contrato e logo antes do desligamento.
2. **Confira as entregas de webhooks de equipe** para `member.removed` (confirmando o evento de remoção), `lease.acquired` / `lease.released` (confirmando que nenhuma reserva ficou ativa) e eventos recentes `profile.started`.
3. **Confirme que não houve aprovações inesperadas de dispositivos** ou novos membros no espaço antes da remoção.

Focar primeiro nos perfis que o prestador realmente abriu evita deixar sessões sensíveis expostas sem desperdiçar tempo redefinindo pastas intocadas.

## Como reduzir a exposição de prestadores antes do próximo projeto?

Um bom desligamento começa com uma entrada bem restrita antes que o prestador toque qualquer perfil:

- Atribua papéis **Membro** ou **Leitor** restritos exatamente às pastas de cliente de que ele precisa.
- Ative restrições de papel que escondam senhas salvas e bloqueiem inicializações automáticas ou via MCP quando só trabalho manual for necessário.
- Separe perfis sensíveis de cobrança, administração raiz e donos da agência numa pasta dedicada — ou mantenha-os como perfis somente locais fora de espaços compartilhados.

Leia mais em [acesso da equipe](/features/team-access/) e [como compartilhar perfis de navegador com a equipe](/blog/share-browser-profiles-with-team/).

## De onde vêm esses fatos?

- [Session Management Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [Digital Identity Guidelines: Authentication and Lifecycle Management (NIST SP 800-63B), NIST](https://pages.nist.gov/800-63-3/sp800-63b.html)
- [Least privilege, NIST CSRC Glossary](https://csrc.nist.gov/glossary/term/least_privilege)
