import type { IntentBundle } from './types';

// Spanish (neutral Latin American, tú). Main term: "quitar fondo de imagen".
// See docs/i18n-keywords.md.
export const es: IntentBundle = {
  fitHeading: 'Ideal para',
  notFitHeading: 'Mejor usa otra página',
  relatedHeading: 'Más páginas',
  faqHeading: 'Preguntas',
  homeLabel: 'Inicio',
  howToSteps: [
    'Arrastra una imagen a la página, pégala o elige un archivo. Puedes subir varias a la vez.',
    'Espera un momento mientras la IA quita el fondo en tu dispositivo. No se sube nada.',
    'Elige el fondo, el tamaño y el formato. Corrige cualquier borde con el pincel de máscara.',
    'Descarga el archivo o baja todos los resultados en un ZIP.',
  ],
  pages: {
    'remove-bg-alternative': {
      id: 'remove-bg-alternative',
      path: '/remove-bg-alternative',
      preset: 'default',
      navLabel: 'Alternativa a remove.bg',
      title: 'Alternativa a remove.bg gratis — quitar fondo sin subir la foto',
      description:
        'remove.bg cerró el 1 de diciembre de 2026. CleanBG es una alternativa gratis para quitar el fondo de imágenes en tu navegador: sin cuenta, sin créditos y sin subir tus fotos.',
      h1: 'Alternativa gratis a remove.bg que funciona en tu navegador',
      lead: 'El sitio de remove.bg dejó de funcionar el 1 de diciembre de 2026. Arrastra una imagen aquí abajo y obtén el mismo PNG transparente en resolución original, sin cuenta, sin créditos y sin subir nada. La IA se ejecuta en tu dispositivo.',
      fit: 'Los recortes que antes hacías en remove.bg: fotos de producto, retratos, mascotas y logos. También lotes completos que quieres en un ZIP sin pagar por imagen.',
      notFit: 'Llamar a una API desde un script: CleanBG no tiene API y la de remove.bg pasó a Leonardo.Ai. Si ya estás diseñando en Canva, su propio quitafondos te queda más a mano.',
      caution: 'CleanBG es un proyecto independiente. No tiene relación con remove.bg, Canva ni Leonardo.Ai.',
      comparison: {
        heading: 'remove.bg, Canva y CleanBG frente a frente',
        columns: ['', 'remove.bg', 'Quitafondos de Canva', 'CleanBG'],
        rows: [
          { label: 'Estado', cells: ['Cerró el 1 de diciembre de 2026', 'Dentro del editor de Canva', 'Web gratuita, instalable'] },
          {
            label: 'Precio',
            cells: ['Vista previa gratis en baja resolución; HD con créditos', 'Una prueba gratis, luego Canva Pro', 'Gratis, sin límite diario'],
          },
          { label: 'Cuenta', cells: ['Necesaria para HD', 'Cuenta de Canva', 'No hace falta'] },
          { label: 'Dónde se procesa la foto', cells: ['Servidores de remove.bg', 'Servidores de Canva', 'En tu navegador, en tu dispositivo'] },
          { label: 'API', cells: ['Terminó; pasó a Leonardo.Ai', 'Producto aparte (Leonardo.Ai)', 'Sin API'] },
          { label: 'Sin conexión', cells: ['No', 'No', 'Sí, después de la primera descarga'] },
        ],
        note: 'Datos de remove.bg y Canva tomados de la [ayuda de Canva](https://www.canva.com/es_mx/help/removebg-migrated-to-canva/) y de sus páginas de quitar fondo, revisadas en diciembre de 2026.',
      },
      faqs: [
        {
          question: '¿remove.bg cerró de verdad?',
          answer:
            'Sí. El sitio independiente dejó de estar disponible el 1 de diciembre de 2026 a las 9:00 CET. La función de quitar fondos pasó al editor de Canva y la API de autoservicio, a Leonardo.Ai.',
        },
        {
          question: '¿Qué pasó con mis créditos de remove.bg?',
          answer:
            'Según la ayuda de Canva, los créditos de pago por uso que no se usaron vencieron el 1 de diciembre de 2026. CleanBG no usa créditos, así que no hay nada que se acabe.',
        },
        {
          question: '¿Quita el fondo tan bien como remove.bg?',
          answer:
            'Con personas, productos y mascotas el resultado es equivalente en la mayoría de las fotos, cabello incluido. El modo Calidad hace una segunda pasada y el pincel de máscara corrige lo que falte. El vidrio, el humo y los cables muy finos siguen siendo difíciles para cualquier herramienta.',
        },
        {
          question: '¿Puedo procesar muchas fotos a la vez?',
          answer:
            'Sí. Arrastra muchos archivos juntos: se procesan en cola en esta pestaña y descargas todo en un ZIP. No cuesta nada por imagen porque el trabajo lo hace tu equipo.',
        },
      ],
    },
    'white-background': {
      id: 'white-background',
      path: '/white-background',
      preset: 'white',
      navLabel: 'Fondo blanco',
      title: 'Poner fondo blanco a una foto — blanco puro, sin subirla',
      description:
        'Quita el fondo y exporta un JPG con fondo blanco puro (#FFFFFF) desde tu dispositivo. Opción de formato cuadrado para fotos de producto. No se sube nada.',
      h1: 'Pon tu foto sobre un fondo blanco puro',
      lead: 'El recorte se queda en esta pestaña. La descarga sale por defecto como JPG con fondo blanco y en formato cuadrado. Desmarca “Hacer cuadrada” si quieres conservar el encuadre original.',
      fit: 'Fotos de producto, fotos de perfil e imágenes para publicar en tiendas que necesitan un fondo blanco liso.',
      notFit: 'Diseños que deben conservar transparencia real. Para eso usa [PNG transparente](/transparent-png).',
      faqs: [
        {
          question: '¿El blanco es exactamente #FFFFFF?',
          answer: 'Sí. Las zonas vacías se rellenan con #FFFFFF antes de codificar el JPG. Como JPG no admite transparencia, ese blanco queda dentro del archivo.',
        },
        {
          question: '¿Con esto la foto ya cumple las reglas de mi tienda?',
          answer: 'Te da el fondo blanco y, si quieres, el formato cuadrado. No revisa el tamaño mínimo, cuánto ocupa el producto ni las normas actuales de cada tienda; compruébalo tú.',
        },
        {
          question: '¿Se sube la foto?',
          answer: 'No. El modelo funciona en tu navegador y el JPG se arma en memoria y se descarga directo a tu equipo.',
        },
      ],
    },
    'transparent-png': {
      id: 'transparent-png',
      path: '/transparent-png',
      preset: 'transparent',
      navLabel: 'PNG transparente',
      title: 'Hacer PNG transparente — quitar el fondo de una imagen sin subirla',
      description:
        'Convierte una foto en PNG con fondo transparente desde el navegador. Revisa el recorte sobre blanco y sobre negro antes de descargar. El archivo no sale de tu dispositivo.',
      h1: 'Descarga un PNG con transparencia real',
      lead: 'Los píxeles vacíos quedan vacíos. Al terminar, verás el mismo resultado sobre blanco y sobre negro para detectar bordes sucios.',
      fit: 'Recortes que vas a poner sobre otro color, en una presentación o en un diseño.',
      notFit: 'Un archivo con fondo blanco liso para una tienda. JPG no guarda transparencia: usa [fondo blanco](/white-background).',
      faqs: [
        {
          question: '¿Por qué al guardar en JPG se ve blanco?',
          answer: 'JPG no tiene canal alfa. Si eliges JPG, las zonas vacías se rellenan de blanco. Quédate en PNG cuando el fondo deba seguir transparente.',
        },
        {
          question: '¿Cómo reviso los bordes?',
          answer: 'Las vistas sobre blanco y sobre negro usan el mismo PNG. Un halo que no se nota sobre blanco suele aparecer sobre negro.',
        },
        {
          question: '¿Se sube la foto?',
          answer: 'No. El recorte y la exportación a PNG ocurren en esta pestaña.',
        },
      ],
    },
    logo: {
      id: 'logo',
      path: '/logo',
      preset: 'logo',
      navLabel: 'Logo',
      title: 'Quitar fondo a un logo — PNG transparente gratis',
      description:
        'Convierte un logo sobre una foto o un color liso en PNG transparente desde el navegador. JPG rellena de blanco las zonas vacías. El archivo no se sube.',
      h1: 'Convierte tu logo en PNG transparente',
      lead: 'Arrastra el logotipo o el ícono y exporta en PNG. Si eliges JPG vuelve a aparecer un recuadro blanco, porque JPG no guarda transparencia.',
      fit: 'Logos e íconos sobre una foto sencilla o un color liso que quieres eliminar.',
      notFit: 'Logos cuya forma de color es parte del diseño, como un círculo que debe quedarse. Recupera esa zona con el pincel de máscara.',
      faqs: [
        {
          question: '¿Las letras finas quedan nítidas?',
          answer: 'El modo Calidad hace una segunda pasada más cercana y ayuda con marcas pequeñas. Las líneas muy finas todavía pueden mellarse: revisa la vista sobre negro antes de usar el archivo.',
        },
        {
          question: '¿Puedo descargar el logo en JPG?',
          answer: 'Sí, pero la zona vacía se vuelve blanca. Para un logo que debe ir sobre cualquier color, descarga en PNG.',
        },
        {
          question: '¿Se sube el archivo?',
          answer: 'No. El logo se abre y se procesa en tu dispositivo.',
        },
      ],
    },
    'passport-photo': {
      id: 'passport-photo',
      path: '/passport-photo',
      preset: 'passport',
      navLabel: 'Fondo para retrato',
      title: 'Cambiar el fondo de una foto de retrato a blanco — no es foto oficial',
      description:
        'Cambia el fondo de un retrato a blanco en tu propio dispositivo. No es un servicio de fotos para pasaporte, visa o carnet y no revisa normas oficiales.',
      h1: 'Cambia el fondo de un retrato sin subir tu cara',
      lead: 'La descarga sale como JPG cuadrado con fondo blanco. Úsala cuando la foto deba quedarse en este dispositivo. No es un producto de fotos para pasaporte, visa o identificación.',
      fit: 'Una vista previa privada de tu cara sobre fondo blanco, antes de seguir las instrucciones de la oficina que te pide la foto.',
      notFit: 'Entregar una foto oficial. El tamaño, la posición de la cabeza, la expresión y el tono exacto del fondo son reglas que esta página no revisa.',
      caution:
        'CleanBG solo quita el fondo de forma local. No produce fotos oficiales para pasaporte, visa o identificación ni garantiza que cumplan las normas de ningún gobierno.',
      faqs: [
        {
          question: '¿Es una foto oficial para pasaporte?',
          answer: 'No. Cada oficina define tamaño, altura de la cabeza, expresión y fondo. Esta página no mide nada de eso: sigue las instrucciones de quien te pide la foto.',
        },
        {
          question: '¿La foto sale de mi dispositivo?',
          answer: 'No. No hay subida: el modelo funciona en el navegador y el JPG se descarga directo a tu equipo.',
        },
        {
          question: '¿Cómo es la descarga por defecto?',
          answer: 'Un JPG cuadrado con fondo #FFFFFF. Desactiva el formato cuadrado o elige otro color si tus instrucciones piden algo distinto.',
        },
      ],
    },
    'iphone-heic': {
      id: 'iphone-heic',
      path: '/iphone-heic',
      preset: 'heic',
      navLabel: 'HEIC de iPhone',
      title: 'Quitar el fondo de una foto HEIC de iPhone',
      description:
        'Arrastra un archivo HEIC del iPhone y quita el fondo en el navegador. Safari lo abre de forma nativa; los demás navegadores lo convierten localmente. No se sube la foto.',
      h1: 'Quita el fondo de una foto HEIC',
      lead: 'No hace falta convertir el carrete a JPG. Arrastra el archivo HEIC y el resultado sale por defecto como PNG transparente.',
      fit: 'Fotos que siguen en formato .HEIC o .HEIF, tal como salen del iPhone.',
      notFit: 'Un archivo que ya exportaste a JPG o PNG. La [página principal](/) lo procesa igual, sin el decodificador HEIC.',
      faqs: [
        {
          question: '¿Tengo que convertir el HEIC a JPG primero?',
          answer: 'No. Safari lo abre directamente. Chrome, Edge y Firefox cargan una copia local de libheif solo para ese archivo, sin salir de esta pestaña.',
        },
        {
          question: '¿Se sube la foto para convertirla?',
          answer: 'No. La conversión y el recorte ocurren en el dispositivo. El aviso legal de libheif está en la página de licencias.',
        },
        {
          question: '¿Qué descargo?',
          answer: 'Un PNG transparente con la resolución de la foto, salvo que cambies el fondo o el formato. HEIC solo es el archivo de entrada.',
        },
      ],
    },
    'for-product-photographers': {
      id: 'for-product-photographers',
      path: '/for-product-photographers',
      preset: 'transparent',
      navLabel: 'Fotógrafos de producto',
      title: 'Quitar fondo a fotos de producto — para fotógrafos, gratis',
      description:
        'Quita el fondo de fotos de producto en tu navegador: packshots, catálogo y selecciones para clientes. Gratis, rápido y sin registro.',
      h1: 'Quitar fondo a fotos de producto para fotógrafos',
      lead: 'Arrastra las selecciones de la sesión. Los packshots se procesan en cola en esta pestaña y salen como PNG transparente en resolución completa. ¿Necesitas blanco de catálogo? Cambia el fondo a Blanco antes de exportar. No se sube nada.',
      fit: 'Packshots y fotos de catálogo de botellas, cajas, zapatos, bolsos y electrónicos sobre fondo infinito o mesa. Una primera pasada rápida sobre un lote antes del retoque o la entrega.',
      notFit: 'Una guía paso a paso de fotografía y edición (lee [cómo quitar fondos a fotos de producto](/blog/remove-background-from-product-photos), en inglés). Para un JPG blanco usa [fondo blanco](/white-background).',
      faqs: [
        {
          question: '¿Acepta JPG del tethering y originales HEIC?',
          answer: 'Sí: JPG, PNG, WebP o HEIC exportados de la sesión o del teléfono. HEIC se convierte localmente. Los archivos de más de 32 megapíxeles necesitan una exportación más pequeña y los RAW deben convertirse antes en tu editor.',
        },
        {
          question: '¿Cómo mantengo limpios el cabello, el vidrio y el metal?',
          answer: 'Usa el modo Calidad, revisa las vistas sobre blanco y negro y repasa con el pincel de máscara. El cromo, el vidrio transparente y el humo siguen necesitando un retoque manual.',
        },
        {
          question: '¿Se suben las imágenes de mis clientes?',
          answer: 'No. El modelo se ejecuta en tu navegador y los archivos se quedan en tu equipo. Sin cuenta, sin créditos y sin marca de agua.',
        },
      ],
    },
    'for-amazon-sellers': {
      id: 'for-amazon-sellers',
      path: '/for-amazon-sellers',
      preset: 'white',
      navLabel: 'Vendedores de Amazon',
      title: 'Fondo blanco para fotos de Amazon y Mercado Libre — gratis',
      description:
        'Quita el fondo de tus fotos de producto y ponlas sobre blanco puro para Amazon, Mercado Libre u otra tienda. Gratis y sin subir las fotos. Sin relación con Amazon.',
      h1: 'Fotos de producto con fondo blanco para Amazon y Mercado Libre',
      lead: 'Arrastra las fotos de tus productos. La descarga sale por defecto como JPG cuadrado con fondo blanco puro (#FFFFFF) para la imagen principal. Cambia a Transparente si quieres un PNG para montajes. Las fotos se quedan en tu dispositivo.',
      fit: 'Imágenes principales con fondo blanco para Amazon y recortes transparentes para imágenes secundarias. También sirve para Mercado Libre, Shopify y cualquier tienda en línea.',
      notFit: 'Revisar el cumplimiento de las normas. Consulta los [requisitos de imagen de Amazon](https://sellercentral.amazon.com/help/hub/reference/external/G1881) y las reglas de tu tienda. Para recortes con transparencia usa [PNG transparente](/transparent-png).',
      caution:
        'CleanBG no está afiliado, respaldado ni patrocinado por Amazon ni por Mercado Libre. Quita el fondo y rellena de blanco en tu dispositivo; no revisa las reglas de imagen de ninguna tienda ni garantiza la aprobación de tus publicaciones.',
      faqs: [
        {
          question: '¿Amazon exige fondo blanco en la imagen principal?',
          answer: 'Las guías de imagen de Amazon piden fondo blanco puro para la imagen principal. Aquí la exportación se rellena con #FFFFFF y se hace cuadrada por defecto. El tamaño mínimo y cuánto ocupa el producto los revisas tú en Seller Central.',
        },
        {
          question: '¿Se conservan las sombras?',
          answer: 'El recorte elimina las sombras y reflejos junto con el fondo. Puedes activar la opción Sombra para añadir una sombra suave; revisa que siga cumpliendo las reglas de tu tienda.',
        },
        {
          question: '¿Puedo procesar todo mi catálogo?',
          answer: 'Sí. Arrastra muchas fotos a la vez y descárgalas en un ZIP. No hay créditos ni cobro por imagen.',
        },
      ],
    },
    'for-clothing-sellers': {
      id: 'for-clothing-sellers',
      path: '/for-clothing-sellers',
      preset: 'transparent',
      navLabel: 'Vendedores de ropa',
      title: 'Quitar fondo a fotos de ropa — para vender en línea, gratis',
      description:
        'Quita el fondo de fotos de ropa en línea: prendas en plano, en gancho y fotos para reventa. Gratis y sin subir las imágenes.',
      h1: 'Quitar el fondo a fotos de ropa',
      lead: 'Arrastra fotos de prendas en plano, en gancho o de reventa. La descarga sale por defecto como PNG transparente para tu plantilla. Elige Gris claro para un look de estudio. Gratis, y las fotos no salen de tu dispositivo.',
      fit: 'Playeras y camisas en plano, vestidos en gancho, detalles de mezclilla y fotos de reventa hechas en casa.',
      notFit: 'Probadores virtuales o poner la ropa sobre un modelo generado: CleanBG solo quita el fondo. Para un JPG blanco usa [fondo blanco](/white-background).',
      faqs: [
        {
          question: '¿Cómo quedan el tul, la malla y los flecos?',
          answer: 'Usa el modo Calidad y revisa la vista sobre negro, donde se notan los hilos finos. Recupera con el pincel un cuello, tirante o fleco que se haya cortado. El tul muy transparente puede dejar ver un poco del fondo original.',
        },
        {
          question: '¿Las arrugas afectan el recorte?',
          answer: 'Las arrugas de la prenda se quedan, porque la herramienta no plancha. Importan más las arrugas y sombras del fondo: una superficie lisa que contraste con la prenda da el borde más limpio.',
        },
        {
          question: '¿Es gratis?',
          answer: 'Sí. Sin registro, sin créditos y sin marca de agua. La IA funciona en tu dispositivo, así que las fotos no se suben.',
        },
      ],
    },
  },
};
