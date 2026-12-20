# Lipolovers

## Reativação do catálogo
- [x] Liberar todos os seis produtos e kits, com seleção de sabor no Kit Completo e compra direta; preços preservados e brindes ocultos.
- [x] 26 testes aprovados e lint dos arquivos alterados sem erros; home e Pré Black verificadas em 390/1280 px com kits visíveis, sabor obrigatório e destinos rastreados corretos, sem brindes ou overflow. Sem pedidos reais ou publicação.

## Marca institucional
- [x] Remover atribuições pessoais, narrativa de fundadora e destaque pessoal de Clara nas páginas e metadados; preservar embalagens, preços e contatos reais.
- [x] Validar `/10-motivos`, home, Movimento e Pré Black no navegador em 390/1280 px, sem menções pessoais nos textos e sem overflow; compilação aprovada, sem publicar.

## Advertorial de 10 motivos
- [x] Criar `/10-motivos` com identidade LipoVitta, fotos originais, dez argumentos baseados nos rótulos e relatos existentes sobre sabor.
- [x] Validar leitura, fotos, informações nutricionais, relatos e chegada às ofertas com UTMs em 360/390/768/1280 px, sem overflow; compilação e lint aprovados, sete testes de estoque/compra passando. Preços e checkout preservados; sem publicar.

## Ajustes de comunicação e prova social
- [x] Remover título de suplemento para lipedema, promessas de tratamento/controle e alegações sobre celulite, inflamação, dor, inchaço e queima de gordura nas seções públicas e no SEO.
- [x] Retirar contagens de clientes não comprovadas e substituir artes de resultado por relatos reais sobre sabor, sem alterar embalagens, preços ou checkout.
- [x] Validar compilação, lint dos arquivos alterados e navegador em 1280/390 px; sem publicação. Dois testes antigos da Pré Black seguem fora deste escopo por esperarem preços promocionais anteriores.

## Estoque Rush
- [x] Reativar apenas Shot Rush avulso na home e na experiência comercial `/pre-black`, com checkout direto rastreado e preço atual R$225; kits continuam ocultos/bloqueados e brindes desativados. Onze testes, lint, revisão e navegador 1440/390 aprovados; sem pedido real e sem publicar.
- [x] Marcar Rush e kits que o incluem como esgotados, bloquear seleção e destacar Protocolo disponível.
- [x] Validar compra bloqueada e fluxo dos produtos disponíveis em desktop/celular, sem pedidos reais; manter em preview. Dez testes aprovados; home e /pre-black verificadas em 1440 e 390px; compilação automática OK.

## Parceiros comerciais
- [x] Implementar `/parceiros` com produtos reais, condições públicas e simulador em centavos.
- [x] Reutilizar cadastro comercial com interesse de produto, mantendo afiliadas e integrações.
- [x] Validar cálculos, fluxo com interceptações, desktop/celular e compilação; não publicar.

## Pré Black
- [x] Incluir o banner enviado em `/pre-black` e disponibilizar o atalho `/black`; banner e clique validados em desktop/celular, 5 testes, lint e compilação aprovados; sem publicar.
- [x] Implementar `/pre-black` com fotos reais, contador e movimento acessível, sem alterar os demais fluxos.
- [x] Validar desktop 1440, celulares 390/320, fotos, UTMs, contador antes/depois e movimento reduzido; 4 testes, lint e compilação aprovados; sem publicação.
- [x] Liberar entrada no grupo VIP com o deeplink oficial NotifyFlow fornecido (sem UTMs, sem Lead de ingresso); sem publicação.
- [x] Colocar a arte "O grupo VIP recebe primeiro" na seção final da `/pre-black`, em duas colunas e clicável, com a frase de apoio removida; sem publicar.


## Lipolovers

- [x] Criar página `/lipolovers` e modal de cadastro
- [x] Criar página `/lipolovers/boas-vindas` com confirmação de pagamento
- [x] Integrar leads, tags GHL e rastreamento sem Purchase no navegador
- [x] Vincular pagamento aprovado no webhook existente
- [x] Testar backend, desktop e mobile; mostrar preview sem publicar
- [x] Refinar experiência, imagens e comparação dos planos Lipolovers
- [x] Restaurar as fotografias originais inteiras dos kits Lipolovers
- [x] Reposicionar a página do Essencial com foco em economia mensal
- [x] Otimizar a página e o formulário Lipolovers para celular a partir de 360 px
- [x] Solicitar publicação da página `/lipolovers` no domínio oficial
- [ ] Adicionar no fluxo de pagamento aprovado do GoHighLevel a chamada ao `lipolovers-payment` — bloqueado: nenhuma conexão GoHighLevel está disponível e a API não permite editar ações do workflow- [x] Relatório de jornada de conversões de 01 a 30 de setembro
- [x] Inserir composição/ingredientes oficiais dos rótulos (Cápsulas, Shot Matinal, Shot Rush) com tabelas nutricionais nos cards

## Marketing
- [x] Página `/admin/campanhas`: envio de CSV/texto, análise com IA cruzando vendas pagas reais, histórico salvo; 3 testes e teste real aprovados.

## Pré-Black — virada 18/10 08h (implementada, NÃO publicada)
- [x] startsAt centralizado: 2026-10-18T08:00:00-03:00; rótulos de data derivados da config
- [x] Fases teaser/live com relógio reativo (usePreBlackPhase) e override de demo ?fase=teaser|live
- [x] CORREÇÃO DO DONO: campanha é VENDA DIRETA — removidos grupo VIP, convites NotifyFlow/WhatsApp, artes de captação e seção grupo-vip
- [x] Burst de abertura 1x/sessão (PreBlackBurst), reduced-motion respeitado
- [x] /pre-black live: hero comercial + OfferSection + GiftSelectionSection; home ganha faixa Pré-Black
- [x] Regra aprovada em 17/10: frontend preparado com 30% OFF em todos os produtos e kits, sem acumular os 10% anteriores.
- [ ] Yampi: configurar os 30% e validar o link do Protocolo (hoje aponta para cápsula avulsa). Ver docs/pre-black-2026.md.
- [ ] Publicar somente após aprovação e confirmação dos preços promocionais.
