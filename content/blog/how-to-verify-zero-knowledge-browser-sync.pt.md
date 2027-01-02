---
slug: "how-to-verify-zero-knowledge-browser-sync"
title: "Como funciona a sincronização zero-knowledge de perfis de navegador?"
seoTitle: "Como funciona a sincronização zero-knowledge de perfis"
description: "Como o Mirage criptografa perfis no dispositivo com chaves encapsuladas, separa login de descriptografia, verifica dispositivos e expõe metadados."
answer: "A sincronização zero-knowledge criptografa cada perfil no dispositivo com chave própria, encapsulada pela chave do espaço e por membro. O login fica separado da derivação de chaves, então o servidor nunca as guarda. Aprove novos dispositivos com código de verificação ou frase de 24 palavras; o servidor vê só metadados."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["security", "sync"]
author: "Mirage Browser"
---

## Por que o login e a derivação de chaves precisam ficar separados?

Nos aplicativos comuns na nuvem, entrar com senha ou token de logon único (SSO) permite que o servidor desbloqueie seus dados. Se um atacante invadir o servidor ou o provedor receber uma ordem judicial, seus cookies de sessão e logins salvos ficam expostos.

A sincronização zero-knowledge separa a autenticação da criptografia:

- Entrar com e-mail, Google ou Telegram apenas prova ao servidor qual conta está se conectando.
- Sua senha de login nunca é usada para derivar uma chave de criptografia, portanto o servidor também não consegue derivá-la.
- As chaves criptográficas são geradas no seu primeiro dispositivo e só saem dele em forma encapsulada e ilegível.

## Como funciona a hierarquia de chaves em três camadas?

Para dar suporte à sincronização entre dispositivos e às permissões de equipe sem compartilhar segredos em texto claro, o Mirage usa uma hierarquia de chaves em três camadas:

1. **Chave por perfil**: cada perfil na nuvem tem sua própria chave de criptografia de dados criada no seu dispositivo. Ela criptografa cookies, armazenamento de sites, histórico, nomes de perfil, tags, notas, ajustes de proxy e impressões digitais antes do envio.
2. **Chave do espaço de trabalho**: cada chave de perfil é encapsulada (criptografada) com a chave do espaço de trabalho. Quando alguém sai da equipe ou um dispositivo é removido, a chave do espaço é rotacionada para que capturas futuras continuem ilegíveis para a cópia removida.
3. **Chave por membro**: a chave do espaço de trabalho é encapsulada separadamente para cada dispositivo aprovado ou membro da equipe, então o servidor guarda apenas chaves encapsuladas e blocos cifrados.

## Como funcionam os códigos de verificação e a frase de recuperação de 24 palavras?

Como o servidor não pode entregar chaves de descriptografia quando você entra num segundo computador, um dispositivo novo começa sem confiança até que você o autorize de uma de duas maneiras:

- **Código de verificação do dispositivo**: o computador novo mostra um código que você compara e confirma num computador já confiável em **Configurações › Conta** (**Dispositivos aguardando aprovação**). Comparar os códigos confirma que você aprova a máquina à sua frente, e não a sessão de um atacante.
- **Frase de recuperação de 24 palavras**: gerada uma vez no seu dispositivo ao ativar a sincronização na nuvem e nunca enviada ao Mirage. Digitar as 24 palavras em até 15 minutos após entrar restaura suas chaves se todos os dispositivos confiáveis forem perdidos.

Se você perder tanto todos os dispositivos confiáveis quanto a frase de recuperação de 24 palavras, ninguém — nem o Mirage — consegue descriptografar seus perfis na nuvem. Perfis apenas locais no seu computador não são afetados.

## O que o servidor de sincronização ainda vê em texto claro?

A criptografia de ponta a ponta esconde o conteúdo dos perfis, não o fato de que existe tráfego de sincronização. O servidor ainda precisa de metadados de roteamento e cobrança para entregar blocos e aplicar cotas:

| Dados | Criptografado no dispositivo | Visível para o servidor do Mirage |
|---|---|---|
| Cookies, armazenamento de sites, histórico | Sim | Não |
| Nomes de perfil, tags, notas, proxies, impressões digitais | Sim | Não |
| Gravações da caixa-preta (ficam no dispositivo, não são sincronizadas) | Sim | Não |
| Sites visitados e conteúdo das páginas | Nunca enviado ao Mirage | Não |
| E-mail da conta e métodos de entrada | Não | Sim |
| Contagem de perfis, tamanhos dos blocos, horários de revisão, IDs | Não | Sim |

Para o detalhamento completo, veja a [página de segurança](/security/) e [o que significa sincronização criptografada de ponta a ponta](/blog/end-to-end-encrypted-sync/).

## Como você pode inspecionar e verificar o que sai do seu computador?

Você pode verificar a fronteira de segurança na prática em vez de confiar às cegas:

- **Confira a telemetria do app**: o Mirage separa cargas de sincronização do diagnóstico e lista cada evento validado em [o que o app envia](/telemetry/). Relatórios de falha limpam URLs, caminhos locais, endereços IP, credenciais de proxy, e-mails e tokens no seu dispositivo antes do envio.
- **Audite o tráfego de saída**: monitore as conexões de rede do Mirage para confirmar que o tráfego de navegação sai direto ou pelo seu proxy configurado, enquanto os endpoints de sincronização recebem apenas blocos cifrados opacos e cabeçalhos de metadados.
- **Lembre-se do limite no dispositivo**: a sincronização zero-knowledge protege dados em trânsito e em repouso nos servidores. Qualquer dispositivo já confiável — ou qualquer membro da equipe com permissão para abrir um perfil — precisa descriptografar os cookies localmente para rodar o navegador.

## De onde vêm esses fatos?

- [SubtleCrypto, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto)
- [Cryptographic Storage Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)
- [Recommendation for Key Management (NIST SP 800-57 Part 1 Rev. 5), NIST](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final)
