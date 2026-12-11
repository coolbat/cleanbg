import type { IntentBundle } from './types';

// Brazilian Portuguese (você). Main terms: "remover fundo de imagem",
// "tirar fundo de foto"; document photos are "foto 3x4".
// See docs/i18n-keywords.md.
export const pt: IntentBundle = {
  fitHeading: 'Ideal para',
  notFitHeading: 'Melhor usar outra página',
  relatedHeading: 'Mais páginas',
  faqHeading: 'Dúvidas',
  homeLabel: 'Início',
  howToSteps: [
    'Arraste uma imagem para a página, cole ou escolha um arquivo. Pode mandar várias de uma vez.',
    'Espere um instante enquanto a IA tira o fundo no seu aparelho. Nada é enviado.',
    'Escolha o fundo, o tamanho e o formato. Ajuste qualquer borda com o pincel de máscara.',
    'Baixe o arquivo ou todos os resultados em um ZIP.',
  ],
  pages: {
    'remove-bg-alternative': {
      id: 'remove-bg-alternative',
      path: '/remove-bg-alternative',
      preset: 'default',
      navLabel: 'Alternativa ao remove.bg',
      title: 'Alternativa ao remove.bg grátis — remover fundo sem enviar a foto',
      description:
        'O remove.bg saiu do ar em 1º de dezembro de 2026. O CleanBG é uma alternativa grátis para remover fundo de imagem no navegador: sem conta, sem créditos e sem enviar suas fotos.',
      h1: 'Alternativa grátis ao remove.bg que roda no seu navegador',
      lead: 'O site do remove.bg foi desativado em 1º de dezembro de 2026. Arraste uma imagem aqui embaixo e receba o mesmo PNG transparente em resolução original, sem conta, sem créditos e sem enviar nada. A IA roda no seu aparelho.',
      fit: 'Os recortes que você fazia no remove.bg: fotos de produto, retratos, pets e logos. Também lotes inteiros em ZIP, sem pagar por imagem.',
      notFit: 'Chamar uma API a partir de um script: o CleanBG não tem API e a do remove.bg foi para a Leonardo.Ai. Se você já está criando no Canva, o removedor de fundo dele fica mais à mão.',
      caution: 'O CleanBG é um projeto independente, sem relação com remove.bg, Canva ou Leonardo.Ai.',
      comparison: {
        heading: 'remove.bg, Canva e CleanBG lado a lado',
        columns: ['', 'remove.bg', 'Removedor de fundo do Canva', 'CleanBG'],
        rows: [
          { label: 'Situação', cells: ['Saiu do ar em 1º/12/2026', 'Dentro do editor do Canva', 'Site grátis, instalável'] },
          {
            label: 'Preço',
            cells: ['Prévia grátis em baixa resolução; HD com créditos', 'Um teste grátis, depois Canva Pro', 'Grátis, sem limite diário'],
          },
          { label: 'Conta', cells: ['Necessária para HD', 'Conta no Canva', 'Não precisa'] },
          { label: 'Onde a foto é processada', cells: ['Servidores do remove.bg', 'Servidores do Canva', 'No seu navegador, no seu aparelho'] },
          { label: 'API', cells: ['Encerrada; foi para a Leonardo.Ai', 'Produto separado (Leonardo.Ai)', 'Sem API'] },
          { label: 'Funciona offline', cells: ['Não', 'Não', 'Sim, depois do primeiro download'] },
        ],
        note: 'Informações do remove.bg e do Canva tiradas da [ajuda do Canva](https://www.canva.com/help/removebg-migrated-to-canva/) e das páginas de remoção de fundo do Canva, conferidas em dezembro de 2026.',
      },
      faqs: [
        {
          question: 'O remove.bg acabou mesmo?',
          answer:
            'Sim. O site independente ficou indisponível em 1º de dezembro de 2026, às 9h (horário da Europa Central). A remoção de fundo foi para o editor do Canva e a API de autoatendimento, para a Leonardo.Ai.',
        },
        {
          question: 'E os meus créditos do remove.bg?',
          answer:
            'Segundo a ajuda do Canva, os créditos avulsos não usados expiraram em 1º de dezembro de 2026. O CleanBG não usa créditos, então não tem nada para acabar.',
        },
        {
          question: 'Tira o fundo tão bem quanto o remove.bg?',
          answer:
            'Com pessoas, produtos e pets o resultado é equivalente na maioria das fotos, inclusive com cabelo. O modo Qualidade faz uma segunda passada e o pincel de máscara corrige o que faltar. Vidro, fumaça e fios muito finos continuam difíceis para qualquer ferramenta.',
        },
        {
          question: 'Dá para processar muitas fotos de uma vez?',
          answer:
            'Dá. Arraste vários arquivos juntos: eles entram numa fila nesta aba e você baixa tudo num ZIP. Não há custo por imagem porque quem trabalha é o seu aparelho.',
        },
      ],
    },
    'white-background': {
      id: 'white-background',
      path: '/white-background',
      preset: 'white',
      navLabel: 'Fundo branco',
      title: 'Colocar fundo branco na foto — branco puro, sem enviar',
      description:
        'Tire o fundo e exporte um JPG com fundo branco puro (#FFFFFF) direto no seu aparelho. Opção de formato quadrado para fotos de produto. Nada é enviado.',
      h1: 'Coloque sua foto num fundo branco puro',
      lead: 'O recorte fica nesta aba. O download sai por padrão como JPG com fundo branco, em formato quadrado. Desmarque “Deixar quadrada” para manter o enquadramento original.',
      fit: 'Fotos de produto, fotos de perfil e imagens de anúncio que precisam de um fundo branco liso.',
      notFit: 'Artes que precisam manter transparência de verdade. Para isso, use [PNG transparente](/transparent-png).',
      faqs: [
        {
          question: 'O branco é exatamente #FFFFFF?',
          answer: 'É. As áreas vazias são preenchidas com #FFFFFF antes de gerar o JPG. Como JPG não guarda transparência, esse branco fica no arquivo.',
        },
        {
          question: 'A foto já fica dentro das regras da loja?',
          answer: 'Ela sai com fundo branco e, se você quiser, quadrada. A ferramenta não confere tamanho mínimo, quanto o produto ocupa nem as regras atuais de cada loja: confira você.',
        },
        {
          question: 'A foto é enviada?',
          answer: 'Não. O modelo roda no navegador e o JPG é montado na memória e baixado direto para o seu aparelho.',
        },
      ],
    },
    'transparent-png': {
      id: 'transparent-png',
      path: '/transparent-png',
      preset: 'transparent',
      navLabel: 'PNG transparente',
      title: 'Fazer PNG transparente — tirar o fundo da imagem sem enviar',
      description:
        'Transforme uma foto em PNG com fundo transparente no navegador. Confira o recorte sobre branco e sobre preto antes de baixar. O arquivo não sai do seu aparelho.',
      h1: 'Baixe um PNG com transparência de verdade',
      lead: 'Os pixels vazios continuam vazios. No final, o mesmo resultado aparece sobre branco e sobre preto para você ver bordas sujas.',
      fit: 'Recortes que vão para outra cor, para uma apresentação ou para um design.',
      notFit: 'Um arquivo com fundo branco liso para uma loja. JPG não guarda transparência: use [fundo branco](/white-background).',
      faqs: [
        {
          question: 'Por que fica branco quando salvo em JPG?',
          answer: 'JPG não tem canal alfa. Se você escolher JPG, as áreas vazias ficam brancas. Mantenha PNG quando o fundo precisar continuar transparente.',
        },
        {
          question: 'Como confiro as bordas?',
          answer: 'As prévias sobre branco e sobre preto usam o mesmo PNG. Um contorno que some no branco costuma aparecer no preto.',
        },
        {
          question: 'A foto é enviada?',
          answer: 'Não. O recorte e a exportação em PNG acontecem nesta aba.',
        },
      ],
    },
    logo: {
      id: 'logo',
      path: '/logo',
      preset: 'logo',
      navLabel: 'Logo',
      title: 'Tirar fundo de logo — PNG transparente grátis',
      description:
        'Transforme um logo sobre foto ou cor sólida em PNG transparente no navegador. JPG preenche de branco as áreas vazias. O arquivo não é enviado.',
      h1: 'Transforme seu logo em PNG transparente',
      lead: 'Arraste o logotipo ou o ícone e exporte em PNG. Em JPG o quadrado branco volta, porque JPG não guarda transparência.',
      fit: 'Logos e ícones sobre uma foto simples ou uma cor sólida que você quer tirar.',
      notFit: 'Logos em que a forma colorida faz parte da marca, como um círculo que precisa ficar. Recupere essa área com o pincel de máscara.',
      faqs: [
        {
          question: 'Letras finas ficam nítidas?',
          answer: 'O modo Qualidade faz uma segunda passada mais próxima e ajuda em marcas pequenas. Traços muito finos ainda podem falhar: confira a prévia sobre preto antes de usar.',
        },
        {
          question: 'Posso baixar o logo em JPG?',
          answer: 'Pode, mas a área vazia fica branca. Para um logo que vai sobre qualquer cor, baixe em PNG.',
        },
        {
          question: 'O arquivo é enviado?',
          answer: 'Não. O logo é aberto e processado no seu aparelho.',
        },
      ],
    },
    'passport-photo': {
      id: 'passport-photo',
      path: '/passport-photo',
      preset: 'passport',
      navLabel: 'Fundo branco 3x4',
      title: 'Fundo branco para foto 3x4 — sem enviar a foto (não é foto oficial)',
      description:
        'Troque o fundo de um retrato por branco no seu próprio aparelho, para usar como foto 3x4. Não é um serviço oficial de foto para RG, CNH ou passaporte e não confere as regras dos órgãos.',
      h1: 'Fundo branco para foto 3x4, sem enviar o seu rosto',
      lead: 'O download sai como JPG quadrado com fundo branco. Use quando a foto precisar ficar neste aparelho. Não é um serviço de foto para passaporte, RG, CNH ou visto.',
      fit: 'Uma prévia privada do seu rosto sobre fundo branco antes de seguir as orientações do órgão que pediu a foto.',
      notFit: 'Entregar uma foto oficial. Tamanho, posição da cabeça, expressão e tom exato do fundo são regras que esta página não confere.',
      caution:
        'O CleanBG só remove o fundo localmente. Não produz foto oficial para passaporte, RG, CNH ou visto e não garante que atenda às regras de nenhum órgão.',
      faqs: [
        {
          question: 'Serve como foto oficial de documento?',
          answer: 'Não. Cada órgão define tamanho, altura da cabeça, expressão e fundo. Esta página não mede nada disso: siga as orientações de quem pediu a foto.',
        },
        {
          question: 'A foto sai do meu aparelho?',
          answer: 'Não. Não há envio: o modelo roda no navegador e o JPG é baixado direto para você.',
        },
        {
          question: 'Como fica o download padrão?',
          answer: 'Um JPG quadrado com fundo #FFFFFF. Desative o formato quadrado ou escolha outra cor se as orientações pedirem algo diferente.',
        },
      ],
    },
    'iphone-heic': {
      id: 'iphone-heic',
      path: '/iphone-heic',
      preset: 'heic',
      navLabel: 'HEIC do iPhone',
      title: 'Tirar o fundo de foto HEIC do iPhone',
      description:
        'Arraste um arquivo HEIC do iPhone e tire o fundo no navegador. O Safari abre HEIC nativamente; os outros navegadores convertem localmente. A foto não é enviada.',
      h1: 'Tire o fundo de uma foto HEIC',
      lead: 'Não precisa converter o rolo da câmera para JPG. Arraste o HEIC e o resultado sai por padrão como PNG transparente.',
      fit: 'Fotos que ainda estão em .HEIC ou .HEIF, do jeito que saem do iPhone.',
      notFit: 'Um arquivo que você já exportou como JPG ou PNG. A [página inicial](/) processa do mesmo jeito, sem o decodificador HEIC.',
      faqs: [
        {
          question: 'Preciso converter HEIC para JPG antes?',
          answer: 'Não. O Safari abre direto. Chrome, Edge e Firefox carregam uma cópia local da libheif só para esse arquivo, sem sair desta aba.',
        },
        {
          question: 'A foto é enviada para converter?',
          answer: 'Não. A conversão e a remoção do fundo acontecem no aparelho. O aviso legal da libheif está na página de licenças.',
        },
        {
          question: 'O que eu baixo?',
          answer: 'Um PNG transparente na resolução da foto, a menos que você troque o fundo ou o formato. O HEIC é só o arquivo de entrada.',
        },
      ],
    },
    'for-product-photographers': {
      id: 'for-product-photographers',
      path: '/for-product-photographers',
      preset: 'transparent',
      navLabel: 'Fotógrafos de produto',
      title: 'Remover fundo de foto de produto — para fotógrafos, grátis',
      description:
        'Remova o fundo de fotos de produto no navegador: packshots, catálogo e seleções para clientes. Grátis, rápido e sem cadastro.',
      h1: 'Remover fundo de foto de produto para fotógrafos',
      lead: 'Arraste as fotos selecionadas do ensaio. Os packshots entram numa fila nesta aba e saem como PNG transparente em resolução total. Precisa de branco de catálogo? Troque o fundo para Branco antes de exportar. Nada é enviado.',
      fit: 'Packshots e fotos de catálogo de garrafas, caixas, calçados, bolsas e eletrônicos em fundo infinito ou mesa. Uma primeira passada rápida antes do tratamento ou da entrega.',
      notFit: 'Um guia passo a passo de foto e edição (leia [como remover fundo de fotos de produto](/blog/remove-background-from-product-photos), em inglês). Para JPG branco, use [fundo branco](/white-background).',
      faqs: [
        {
          question: 'Aceita JPG do tethering e originais HEIC?',
          answer: 'Sim: JPG, PNG, WebP ou HEIC exportados do ensaio ou do celular. HEIC é convertido localmente. Arquivos acima de 32 megapixels precisam de uma exportação menor, e RAW deve ser convertido antes no seu editor.',
        },
        {
          question: 'Como manter limpos cabelo, vidro e metal?',
          answer: 'Use o modo Qualidade, confira as prévias no branco e no preto e repasse com o pincel de máscara. Cromado, vidro transparente e fumaça ainda pedem um ajuste manual.',
        },
        {
          question: 'As imagens dos meus clientes são enviadas?',
          answer: 'Não. O modelo roda no navegador e os arquivos ficam no seu computador. Sem conta, sem créditos e sem marca d’água.',
        },
      ],
    },
    'for-amazon-sellers': {
      id: 'for-amazon-sellers',
      path: '/for-amazon-sellers',
      preset: 'white',
      navLabel: 'Vendedores de marketplace',
      title: 'Fundo branco para fotos de Mercado Livre, Shopee e Amazon — grátis',
      description:
        'Tire o fundo das fotos de produto e coloque em branco puro para Mercado Livre, Shopee ou Amazon. Grátis e sem enviar as fotos. Sem relação com esses marketplaces.',
      h1: 'Foto de produto com fundo branco para Mercado Livre, Shopee e Amazon',
      lead: 'Arraste as fotos dos seus produtos. O download sai por padrão como JPG quadrado com fundo branco puro (#FFFFFF) para a foto principal. Troque para Transparente se quiser um PNG para montagens. As fotos ficam no seu aparelho.',
      fit: 'Fotos principais com fundo branco para anúncios e recortes transparentes para as fotos secundárias, em qualquer marketplace ou loja virtual.',
      notFit: 'Conferir as regras de cada plataforma. Veja os [requisitos de imagem da Amazon](https://sellercentral.amazon.com/help/hub/reference/external/G1881) e as regras do seu marketplace. Para recortes transparentes, use [PNG transparente](/transparent-png).',
      caution:
        'O CleanBG não é afiliado, endossado nem patrocinado por Mercado Livre, Shopee ou Amazon. Ele tira o fundo e preenche de branco no seu aparelho; não confere as regras de imagem de nenhuma plataforma nem garante a aprovação do anúncio.',
      faqs: [
        {
          question: 'A foto principal precisa de fundo branco?',
          answer: 'As diretrizes da Amazon pedem fundo branco puro na foto principal, e o fundo branco também deixa anúncios do Mercado Livre e da Shopee mais limpos. Aqui a exportação já sai em #FFFFFF e quadrada; tamanho mínimo e ocupação do produto você confere na plataforma.',
        },
        {
          question: 'As sombras ficam?',
          answer: 'O recorte tira sombras e reflexos junto com o fundo. Ative a opção Sombra para colocar uma sombra suave e confira se continua dentro das regras da plataforma.',
        },
        {
          question: 'Dá para fazer o catálogo inteiro?',
          answer: 'Dá. Arraste muitas fotos de uma vez e baixe tudo num ZIP. Sem créditos e sem cobrança por imagem.',
        },
      ],
    },
    'for-clothing-sellers': {
      id: 'for-clothing-sellers',
      path: '/for-clothing-sellers',
      preset: 'transparent',
      navLabel: 'Vendedores de roupa',
      title: 'Tirar fundo de foto de roupa — para vender online, grátis',
      description:
        'Tire o fundo de fotos de roupa online: peças esticadas, no cabide e fotos de brechó. Grátis e sem enviar as imagens.',
      h1: 'Tirar o fundo de fotos de roupa',
      lead: 'Arraste fotos de peças esticadas, no cabide ou de brechó. O download sai por padrão como PNG transparente para o seu modelo de anúncio. Escolha Cinza-claro para um visual de estúdio. Grátis, e as fotos não saem do seu aparelho.',
      fit: 'Camisetas e camisas esticadas, vestidos no cabide, detalhes de jeans e fotos de brechó feitas em casa.',
      notFit: 'Provador virtual ou vestir a roupa em um modelo gerado: o CleanBG só tira o fundo. Para JPG branco, use [fundo branco](/white-background).',
      faqs: [
        {
          question: 'Como ficam tule, tela e franjas?',
          answer: 'Use o modo Qualidade e confira a prévia no preto, onde os fios finos aparecem. Recupere com o pincel uma gola, alça ou franja que foi cortada. Tule muito transparente pode deixar ver um pouco do fundo original.',
        },
        {
          question: 'Os amassados atrapalham o recorte?',
          answer: 'Os amassados da peça ficam, porque a ferramenta não passa roupa. Pesam mais os vincos e sombras do fundo: uma superfície lisa e de cor diferente da peça dá a borda mais limpa.',
        },
        {
          question: 'É grátis?',
          answer: 'É. Sem cadastro, sem créditos e sem marca d’água. A IA roda no seu aparelho, então as fotos não são enviadas.',
        },
      ],
    },
  },
};
