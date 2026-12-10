---
title: Proxies
description: Adicione proxies em massa, verifique-os, atribua-os a perfis e troque o IP de proxies móveis.
---

Adicione os proxies uma vez na página **Proxies** e atribua-os a quantos perfis quiser. O Mirage verifica a velocidade e o local de saída de cada proxy e, com base neles, preenche o fuso horário, o idioma e as coordenadas do perfil.

O Mirage nunca entrega o proxy diretamente ao navegador. Cada perfil conversa com um relay local dentro do aplicativo, que se conecta ao seu proxy. O navegador nunca vê o login e a senha do proxy. O WebRTC passa pelo proxy ou fica desativado, então o seu IP real não vaza.

## Adicionar proxies

**Colar uma lista** aceita um proxy por linha em qualquer um destes formatos:

- `host:port`
- `host:port:user:pass`
- `user:pass@host:port`
- `socks5://user:pass@host:port`, `http://…`, `https://…`

Um link de troca de IP para um proxy móvel vai entre colchetes no fim da linha: `host:port:user:pass[https://example.com/change?key=…]`.

O Mirage mostra quantas linhas reconheceu, quais são duplicadas e quais têm erros, com o número da linha e o motivo. **Tipo se não informado** define o protocolo das linhas sem esquema. **Ignorar duplicados** deixa de fora os proxies que você já tem. **Verificar após adicionar** verifica os novos na hora.

**Adicionar um proxy** abre um formulário para um único proxy, com nome, tags e link de troca de IP.

## Verificar proxies

**Verificar** e **Verificar todos** medem a latência e descobrem o IP de saída, seu país e cidade e seu tipo: residencial, móvel ou de data center. A coluna de estado mostra **Funcionando**, **Lento**, **Não funciona** ou **IP alterado**.

O local vem de um banco de dados GeoIP local. **Baixar o banco de dados GeoIP** o instala uma vez (geolocalização de IP pela DB-IP, CC BY 4.0). A verificação em si acessa, pelo proxy, apenas serviços públicos de IP.

## Atribuir a perfis

Selecione perfis na página **Perfis** e escolha **Atribuir proxy…**. Escolha um proxy para todos ou vários e **Distribuir um por perfil** para entregá-los em sequência. **Sem proxy** remove o proxy. Um perfil sem proxy usa a conexão, o fuso horário e o idioma deste computador.

Contas atrás de um mesmo IP podem ser ligadas entre si. A autoverificação avisa quando um proxy é compartilhado por vários perfis.

## Proxies móveis: trocar o IP

Se um proxy tem um link de troca de IP, **Trocar IP** no menu dele na página **Proxies** abre o link. Depois o Mirage mostra o novo IP de saída.

Um proxy que não responde quando um perfil inicia ganha mais uma chance antes de o navegador abrir. Com um link de troca de IP, o Mirage abre o link e verifica a nova saída, pois um proxy móvel muitas vezes só ficou preso em um IP ruim. Sem o link, o Mirage verifica o proxy de novo após uma breve pausa.

## De onde o perfil saiu

A coluna **Último IP de saída** na página **Perfis** mostra o endereço e o país do último início atrás de um proxy. Ative-a em **Colunas**. Um sinal de aviso ao lado significa que o proxy agora sai por outro endereço: sites que lembram o IP da conta verão uma mudança no próximo início. A Local API devolve o mesmo valor como `lastExit`.

## Excluir e substituir

Excluir um proxy usado por perfis pergunta o que fazer com eles. Eles podem ficar **Sem proxy** ou ser trocados em um passo com **Substituir nos perfis por** outro proxy.

## Copiar como lista

**Copiar como lista** e **Copiar todos como lista** colocam os proxies na área de transferência no mesmo formato de texto, para um backup ou outra ferramenta. **Copiar login e senha** copia as credenciais de um proxy.
