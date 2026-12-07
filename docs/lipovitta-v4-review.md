# V4 — revisão editorial e técnica (não publicar)
- Hero: foto original de Clara, URL temporária de revisão; migrar para hospedagem própria e confirmar versão da embalagem.
- Vitrine: cápsulas primeiro; regras de preço, estoque, checkout e tracking existentes preservadas.
- Carrossel: navegação manual, pausa, teclado, visibilidade e movimento reduzido; prints existentes só em dev com ?revisao-depoimentos=1. Relatos curtos são trechos de um mesmo vídeo, não clientes distintos. Conferir autorização do trecho antes de publicação.
- Seis casos fotográficos autorizados pelo solicitante: não inserir fotos pessoais neste repositório público. Hospedar em ambiente controlado, sem editar corpos, sem ordem cronológica, sem atribuir eficácia ao suplemento; revisão de publicidade antes de exibir.
- Vídeos Descript: cinco composições privadas, ainda não editadas. Não publicar versões com promessa terapêutica ou oferta expirada.
- Artes educativas: referência para conteúdo, não reutilizar alegações de tratamento; confirmar rótulo completo e versão atual de cada SKU. Fotos de envio indicam divergência de 150/180 g e 500/520 mg.
- Foto original dos acessórios: reservar para catálogo de brindes quando regras atuais forem confirmadas. Não usar recorte.
- Natal/roleta excluídos desta fase.
- Bloqueios pré-merge: build, lint, teste mobile/desktop, revisão editorial integral das seções legadas, hospedagem das mídias, validação Yampi e consentimento/privacidade de tracking, conferência dos preços. Não publicar produção por este commit.

## V4.1
- Local private media review at ?revisao-midias=1 in Vite DEV only; load the six authorized case images, edited audiovisual clips, 3 shipping photos and original accessories photo from device. Blob URLs, no upload or persistence. No personal media in public Git. No chronological labels or product efficacy claims.
- Mobile purchase bar uses the exact current selected kit, flavor validation, availability, demo guard and existing checkout handler. Confirm stacking with existing dialogs and floating CTAs on mobile.
- Flavor gallery transitions respect reduced-motion. No new checkout destination or discount.
- Hero video reviewed at one-second intervals: 834x1112, 5.042s, silent, about 767KB; label microtext not validated. Keep still as primary; video candidate only.
