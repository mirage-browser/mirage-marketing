---
slug: "browser-version-in-antidetect"
title: "Por que a versão do navegador importa num navegador antidetect?"
description: "Chrome e Firefox agora lançam uma nova versão principal a cada duas semanas. Por que uma versão antiga do motor é um sinal, por que a versão que um perfil informa deve bater com o motor e como o Mirage lida com isso."
answer: "Porque a maioria dos visitantes se atualiza sozinha, e Chrome e Firefox lançam uma versão principal a cada duas semanas. Um perfil num motor várias versões atrás está num grupo que encolhe, e um que informa versão mais nova que seu motor se contradiz. O Mirage informa a versão real do motor e avisa quando o núcleo atrasa."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["engine", "updates"]
author: "Mirage Browser"
---

## Com que frequência os navegadores saem agora?

A cada duas semanas. O Chrome passou para um ciclo de duas semanas com a versão 153 em setembro de 2026, e o Firefox fez o mesmo naquele outono. A maioria das pessoas recebe cada versão automaticamente em poucos dias, então a fatia de visitantes numa versão antiga cai rápido.

## Por que uma versão antiga é um sinal?

Um site vê a versão no user agent e, em navegadores Chromium, nos Client Hints. Um visitante várias versões atrás não é suspeito por si só, pois há quem adie atualizações. Mas o grupo é pequeno e encolhe a cada duas semanas, e uma versão antiga somada a outros valores incomuns estreita ainda mais o círculo. Para um perfil, é mais um motivo para parecer menos comum.

## Um antidetect pode simplesmente informar uma versão mais nova?

Pode, e é pior. Cada versão muda o que o motor sabe fazer: novas APIs web, CSS diferente, outro comportamento de funções existentes. Uma página pode testar esses recursos diretamente. Um navegador que diz ser a versão N mas não tem os recursos da versão N mostra uma contradição, e uma contradição pesa mais do que uma versão antiga. A versão informada precisa ser a versão real do motor.

## Por que é difícil acompanhar?

Um motor antidetect é um navegador com patches. Cada nova versão upstream exige levar todas as mudanças para o código novo, recompilar o navegador para cada sistema operacional, testar e lançar. Com um ciclo de duas semanas isso não para, e todo fornecedor antidetect fica um pouco atrás da versão estável. A pergunta honesta a um fornecedor é quanto atraso ele tem e se ele te conta.

## Como o Mirage lida com isso?

- **Núcleo Firefox.** Informa sua versão real do Firefox. O núcleo é atualizado separadamente do aplicativo, em segundo plano, então um núcleo novo não espera uma versão do aplicativo.
- **Avisa sobre o atraso.** O **Autoverificação** do perfil compara o núcleo com o Firefox estável atual e avisa quando o núcleo está atrás. Entre atualizações o núcleo pode ficar algumas versões atrás do Firefox estável, e o self-check mostra isso.
- **Fixar a versão se um site quebrar.** Um perfil pode ficar numa versão específica do núcleo se um site parar de funcionar na nova. Uma versão fixada não recebe correções de segurança, então isso é exceção, não um jeito de evitar atualizações.
- **Núcleo Chromium.** Está em desenvolvimento e ainda não é oferecido. Segue o mesmo princípio: a versão que ele informa é a versão do seu motor.

## Como verifico a versão do meu perfil?

1. Abra o perfil e acesse nossa [verificação do navegador](/check/). Ela mostra o user agent e a versão que o navegador informa.
2. No Mirage, rode **Autoverificação** no menu do perfil e leia a linha do núcleo.
3. Compare a versão com a versão estável atual do Chrome ou do Firefox na página de lançamentos do fabricante.

## De onde vêm esses fatos?

- [Fresher features, faster fixes: the two-week release cycle is here, Chrome for Developers](https://developer.chrome.com/blog/chrome-two-week-start)
- [Firefox's new release cadence and what to expect, blog da Mozilla](https://blog.mozilla.org/sumo/2026/08/19/firefox-new-release-cadence-and-what-to-expect/)
- [User-Agent Client Hints, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Client_hints)
