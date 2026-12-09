---
slug: "geo-qa-testing-with-browser-profiles"
title: "Como equipes de QA testam sites localizados em várias regiões?"
description: "Como QA verifica preços regionais, impostos, banners de consentimento, rotas CDN e buscas usando perfis com proxy, fuso horário e idioma alinhados."
answer: "Para testar preços regionais, impostos, banners de consentimento e resultados de busca com precisão, combine num perfil isolado um proxy do país com fuso horário, Accept-Language e sessão alinhados. Equipes de QA mantêm um perfil por região para checagens manuais e rodam os mesmos perfis com Playwright em regressão."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "qa"]
author: "Mirage Browser"
---

## Por que mudar apenas uma VPN ou o cabeçalho Accept-Language não basta?

Sites modernos e CDNs combinam sinais de rede com sinais do navegador antes de escolher uma moeda, um idioma ou um aviso legal. Uma consulta geo-IP decide o roteamento por país na borda da CDN, enquanto o JavaScript lê `Intl.DateTimeFormat().resolvedOptions().timeZone`, `navigator.languages` e os cookies de consentimento salvos.

Quando um testador ativa uma saída de VPN na Alemanha mas deixa o navegador em `en-US` e num fuso horário dos EUA, o site recebe sinais mistos. O checkout pode exibir euros com formato de data em inglês ou redirecionar de volta para a loja americana ao recarregar. Um perfil regional de testes mantém saída de proxy, fuso horário e idioma alinhados para que a página se comporte exatamente como um visitante local a vê.

## O que cada perfil regional de QA deve incluir?

| Configuração | Papel no QA regional | Como o Mirage trata |
|---|---|---|
| Saída de proxy | Aciona geo-roteamento da CDN, moeda local e localidade da busca | Conecte seu próprio proxy HTTP ou SOCKS5; o Mirage verifica o país de saída |
| Fuso horário | Combina com horários-limite de entrega, agendas e formatação `Intl` | Derivado automaticamente da saída do proxy ou definido manualmente |
| `Accept-Language` e localidade | Controla redirecionamentos do servidor, textos da interface e formatos numéricos | Alinhado à região para que cabeçalhos HTTP e `navigator.languages` concordem |
| Cookies e armazenamento | Testa visitantes recorrentes, carrinhos salvos e banners dispensados | Mantidos em perfis persistentes ou limpos em execuções com `--temporary` |

O Mirage não vende proxies; equipes de QA conectam seus próprios endpoints corporativos ou de teste. Antes de iniciar uma rodada de testes, você pode abrir a [verificação do navegador](/check/) dentro do perfil para confirmar que região de IP, fuso horário e cabeçalhos de idioma concordam.

## Quais falhas de localização perfis regionais isolados capturam?

- **Regras de moeda, IVA e impostos**: verificar preços com imposto já incluído na UE contra cálculo de impostos no checkout nos EUA, além de métodos de frete restritos por CEP.
- **Banners de consentimento e cookies**: testar banners de opt-in do GDPR na Europa contra avisos de opt-out na Califórnia sem que cookies antigos de outra região vazem entre abas.
- **Roteamento de CDN e geo-redirecionamentos**: confirmar que edge workers encaminham visitantes para a origem regional mais próxima e respeitam a troca manual de país salva em cookies.
- **Resultados regionais de busca e snippets SERP**: conferir títulos localizados, tags `hreflang` e posições regionais a partir do IP de saída do país-alvo.

## Como as equipes rodam verificações automatizadas em vários países?

Testadores manuais podem abrir um perfil compartilhado da equipe como `QA - DE` ou `QA - JP` com um clique. Para CI e regressões noturnas, engenheiros de QA iniciam cada perfil regional pela Local API e conectam o Playwright para rodar a mesma suíte de verificação em cada país:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
for (const name of ["QA - DE", "QA - UK", "QA - BR"]) {
  const profile = await mirage.profiles.find(name);
  const { browser, context } = await mirage.profiles.connect(profile!.id);
  const page = context.pages()[0] ?? (await context.newPage());
  await page.goto("https://example.com/pricing/");
  // validar símbolo da moeda, nota de imposto e estado do banner de cookies
  await browser.close();
  await mirage.profiles.stop(profile!.id);
}
```

Quando você precisa de um teste limpo de primeira visita sem cookies anteriores, a [linha de comando](/features/command-line/) aceita perfis `--temporary` que apagam o estado local automaticamente ao fechar o navegador.

## Como equipes de QA compartilham evidências de bugs e ambientes?

Guardar os perfis regionais em um workspace compartilhado do Mirage permite que todo engenheiro reproduza falhas exatamente sob as mesmas configurações, em vez de copiar listas longas de flags do Chrome nos tickets. Quando surge um bug de layout ou checkout, a gravação Blackbox do Mirage captura páginas, cliques e erros de rede em um registro criptografado que você pode anexar ao chamado.

## Quais são os limites práticos do geo QA baseado em perfis?

O Mirage oferece apenas perfis de desktop, então viewports móveis específicos e WebViews nativas ainda exigem aparelhos móveis ou emuladores dedicados. A renderização de fontes e gráficos também depende do seu sistema operacional anfitrião, logo um perfil configurado para outro sistema desktop continua sendo uma aproximação. Teste apenas seus próprios sites ou alvos em que você tenha permissão explícita; veja [QA e testes geográficos](/use-cases/qa-geo-testing/) para detalhes completos do fluxo.

## De onde vêm esses fatos?

- [Cabeçalho HTTP Accept-Language, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Language)
- [Intl.DateTimeFormat, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)
- [Emulação e testes de localidade, documentação do Playwright](https://playwright.dev/docs/emulation)
