---
title: "Reveny no Claude: crie os e-mails da sua loja conversando com a IA (MCP)"
description: "Como ligar a Reveny ao Claude pelo MCP e pedir, numa conversa, a campanha de e-mail da sua loja: com os produtos do catálogo, a cara da marca e o rascunho pronto na Klaviyo ou na Flowbiz."
date: 2026-12-02T12:00:00Z
tag: Novidade
cover: /capas/reveny-no-claude-mcp.png
coverAlt: "Conversa no Claude pedindo um e-mail de Natal e a resposta com o rascunho pronto na plataforma de envio"
---

**Resposta curta:** o MCP da Reveny liga a sua conta da Reveny ao Claude. Você pede a campanha numa conversa, do jeito que pediria para alguém do time, e a Reveny monta o e-mail com os produtos do seu catálogo e a cara da sua marca. Se você usa Klaviyo ou Flowbiz, ela ainda deixa o rascunho pronto lá dentro. Ninguém dispara nada sozinho: o envio continua com você.

Este guia explica o que dá para pedir, como conectar em 3 passos e o que fica protegido.

## O que é MCP, sem tecnês

MCP é um jeito padrão de dar ao Claude acesso a uma ferramenta. Em vez de copiar e colar coisas entre o chat e o painel da Reveny, o Claude conversa direto com a sua conta: lê as suas marcas, procura produtos no seu catálogo e cria a campanha.

Na prática, é como ter a Reveny dentro do chat. Você planeja a semana com o Claude e, na mesma conversa, pede os e-mails.

## O que dá para pedir

Alguns pedidos que funcionam hoje:

- "Cria um e-mail de Natal com os 3 batons mais vendidos, com até 40% off."
- "Quais vestidos off-white tenho em estoque no tamanho 38? Monta um e-mail com eles."
- "Faz um e-mail de boas-vindas com o cupom BEMVINDA10."
- "Me mostra o diagnóstico de e-mail da loja: o que está funcionando e o que eu deveria mandar."
- "Coloca o e-mail de ontem como rascunho na Klaviyo, para a lista de clientes VIP."

Por trás de cada pedido, o Claude usa as ferramentas da Reveny:

| Ferramenta | O que faz | Gasta créditos? |
|---|---|---|
| Listar marcas | Mostra as marcas (lojas) da sua conta | Não |
| Kit da marca | Lê o tom de voz, as regras de texto, as cores, as fontes e o logo da marca | Não |
| Buscar produtos | Procura no catálogo: preço, de/por, parcelas, tamanhos em estoque e fotos | Não |
| Criar campanha | Monta o e-mail inteiro (banner, texto, vitrine e botão) e salva na Reveny | Sim, o mesmo que criar pelo app |
| Obter e-mail | Traz assunto, pré-header, os links de prévia e edição e, se você pedir, o HTML pronto | Não |
| Diagnóstico | Lê a Flowbiz, a Klaviyo ou a Martz e mostra ritmo de envio, taxas, melhores campanhas e recomendações | Não |
| Públicos | Lista as listas e os segmentos da sua plataforma de envio | Não |
| Criar rascunho | Coloca o e-mail como rascunho na Klaviyo ou na Flowbiz, com o público escolhido | Não |
| Saldo | Mostra quantos créditos de IA ainda restam no mês | Não |

A campanha criada pelo Claude é igual à criada no app: aparece na sua lista de e-mails e você pode abrir no editor para ajustar o que quiser.

## Como conectar em 3 passos

1. **Crie uma chave na Reveny.** No app, vá em Configurações, Integrações, Chaves de API, e clique em Criar chave. Ela começa com `rvny_` e aparece uma vez só: copie e guarde.
2. **Adicione a Reveny no Claude.** Nas configurações do Claude, em Conectores, adicione um conector personalizado com o endereço abaixo, trocando `SUA_CHAVE` pela chave que você copiou:

   `https://mcp.reveny.com.br/mcp/SUA_CHAVE`

   Se você usa o Claude Code, o comando é:

   `claude mcp add --transport http reveny https://mcp.reveny.com.br/mcp --header "Authorization: Bearer SUA_CHAVE"`
3. **Teste.** Numa conversa nova, peça: "Liste minhas marcas na Reveny." Se aparecerem as suas lojas, está conectado.

## O que fica protegido

- **A chave é a sua conta.** Quem tiver a chave (ou o endereço com a chave) usa as suas marcas e os seus créditos. Não compartilhe e não cole em print.
- **Dá para cortar na hora.** Em Configurações, Integrações, Chaves de API, revogue a chave e o acesso para no mesmo instante.
- **Nada é disparado sozinho.** Na Klaviyo e na Flowbiz, a Reveny só cria rascunho. Agendar e enviar continua sendo uma decisão sua, dentro da plataforma.
- **Sem acesso a mais do que você tem.** A chave enxerga as mesmas marcas e os mesmos créditos que você enxerga no app, e nada além disso.

## Quanto custa

O MCP não tem cobrança à parte. Ler marcas, catálogo, diagnóstico e públicos não gasta crédito. Criar uma campanha gasta os mesmos créditos de criar pelo app, que já estão incluídos no seu plano. Para ver o saldo, é só perguntar: "Quantos créditos ainda tenho na Reveny?"

## O que ainda não faz

- **Ajustar uma campanha já criada pelo chat.** Hoje o Claude cria campanhas novas. Para mudar um bloco, abra o e-mail no editor da Reveny (o link vem na resposta).
- **Newsletter editorial.** O MCP cria campanhas de loja. A newsletter continua pelo app.
- **Escolher outra foto para o banner.** O banner usa a foto principal do produto. Para trocar, use o editor.

## Perguntas frequentes

**Preciso pagar o Claude para usar?**
Conectores personalizados dependem do plano do Claude. Veja nas configurações da sua conta do Claude se a opção de adicionar conector aparece para você.

**Funciona no plano Gratuito?**
Sim, para conectar e criar campanhas com os créditos do plano. O rascunho direto na Klaviyo ou na Flowbiz fica nos planos pagos (Loja, Loja+ e Pro), igual no app. O diagnóstico precisa da plataforma conectada à marca.

**Funciona com outras IAs além do Claude?**
O MCP é um padrão aberto, então outros aplicativos compatíveis com MCP também conseguem se conectar com o mesmo endereço. O fluxo deste guia foi testado no Claude.

**O e-mail sai com a cara da minha marca?**
Sim. O Claude usa o mesmo motor do app: o kit da marca (cores, fontes, logo, tom de voz) e os produtos reais do seu catálogo.

**E se eu tiver mais de uma loja?**
Peça "liste minhas marcas" e diga para qual delas é o e-mail. Cada marca tem o seu kit, o seu catálogo e as suas integrações.

Quer testar? [Crie sua conta grátis](/?conta=1) e, depois, gere sua chave em Configurações.
