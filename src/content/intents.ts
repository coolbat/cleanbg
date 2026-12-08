import type { ToolPresetId } from '@/features/remover/presets';

export const INTENT_IDS = [
  'white-background',
  'transparent-png',
  'logo',
  'passport-photo',
  'iphone-heic',
  'for-product-photographers',
  'for-amazon-sellers',
  'for-clothing-sellers',
] as const;

export type IntentId = (typeof INTENT_IDS)[number];

export type IntentFaq = { question: string; answer: string };

export type IntentPageCopy = {
  id: IntentId;
  path: string;
  preset: ToolPresetId;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  fit: string;
  notFit: string;
  caution?: string;
  faqs: IntentFaq[];
};

type Bundle = {
  fitHeading: string;
  notFitHeading: string;
  relatedHeading: string;
  faqHeading: string;
  pages: Record<IntentId, IntentPageCopy>;
};

const en: Bundle = {
  fitHeading: 'A good fit',
  notFitHeading: 'Use another page',
  relatedHeading: 'More pages',
  faqHeading: 'Questions',
  pages: {
    'white-background': {
      id: 'white-background',
      path: '/white-background',
      preset: 'white',
      navLabel: 'White background',
      title: 'White background remover — pure white, no upload',
      description:
        'Remove a background and export a pure white (#FFFFFF) JPEG on your device. Optional square padding for listing photos. Nothing is uploaded.',
      h1: 'Put a subject on a pure white background',
      lead: 'The cutout stays in this tab. The download defaults to a white JPEG, padded to a square. Uncheck “Pad to square” if you want the original frame.',
      fit: 'Product shots, headshots, and listing photos that need a flat white field behind the subject.',
      notFit: 'Artwork that has to keep a real alpha channel. Export a transparent PNG for that.',
      faqs: [
        {
          question: 'Is the white exactly #FFFFFF?',
          answer:
            'Yes. The empty area is filled with #FFFFFF before the JPEG is encoded. JPEG has no transparency, so that white is part of the file.',
        },
        {
          question: 'Does this make the photo marketplace-ready?',
          answer:
            'It gives you a white background and an optional square frame. It does not check fill ratio, minimum pixels, or a store’s current image rules. Match those yourself.',
        },
        {
          question: 'Is the photo uploaded?',
          answer:
            'No. The model runs in your browser. The JPEG is composed in memory and downloaded to your device.',
        },
      ],
    },
    'transparent-png': {
      id: 'transparent-png',
      path: '/transparent-png',
      preset: 'transparent',
      navLabel: 'Transparent PNG',
      title: 'Transparent PNG maker — remove the background, no upload',
      description:
        'Turn a photo into a transparent PNG in the browser. Preview the cutout on white and on black before you download. The file never leaves your device.',
      h1: 'Download a PNG with a real alpha channel',
      lead: 'Empty pixels stay empty. After a cutout, the same result is shown on white and on black so stray edges are easy to see.',
      fit: 'Cutouts you will place on another color, a slide, or a design.',
      notFit: 'A flat white file for a marketplace. JPEG cannot store transparency — use the white-background export for that.',
      faqs: [
        {
          question: 'Why does a JPEG look white?',
          answer:
            'JPEG has no alpha channel. If you switch the format to JPG, empty pixels are filled white. Stay on PNG when the background has to stay empty.',
        },
        {
          question: 'How do I check the edges?',
          answer:
            'The light and dark previews under the result use the same PNG. A halo that disappears on white often shows up on black.',
        },
        {
          question: 'Is the photo uploaded?',
          answer: 'No. Processing and the PNG export both happen in this tab.',
        },
      ],
    },
    logo: {
      id: 'logo',
      path: '/logo',
      preset: 'logo',
      navLabel: 'Logo',
      title: 'Remove the background from a logo — transparent PNG',
      description:
        'Turn a logo on a photo or flat color into a transparent PNG, in the browser. JPEG fills the empty pixels white. The file is not uploaded.',
      h1: 'Make a logo a transparent PNG',
      lead: 'Drop a wordmark or icon. Export PNG. A JPEG puts a white box back around the mark, because JPEG cannot store transparency.',
      fit: 'Logos and icons sitting on a simple photo or a flat color you want gone.',
      notFit: 'Marks whose colored shape is part of the logo, such as a disc you need to keep. Paint that area back with the mask brush.',
      faqs: [
        {
          question: 'Will thin lettering stay sharp?',
          answer:
            'Quality mode runs a second, closer pass and helps on small marks. Very thin lines and fine type can still chip. Check the dark preview before you ship the file.',
        },
        {
          question: 'Can I download a JPG of a transparent logo?',
          answer:
            'You can, and the empty area becomes white. For a logo that has to sit on any color, download PNG.',
        },
        {
          question: 'Is the file uploaded?',
          answer: 'No. The logo is decoded and processed on your device.',
        },
      ],
    },
    'passport-photo': {
      id: 'passport-photo',
      path: '/passport-photo',
      preset: 'passport',
      navLabel: 'Passport-style',
      title: 'Remove a portrait background privately — not an official ID photo',
      description:
        'Replace a portrait background with white on your own device. This is not an official passport or visa photo service and does not check government rules.',
      h1: 'Change a portrait background without uploading the face',
      lead: 'The download starts as a white square JPEG. Use it when the picture should stay on this device. It is not a passport, visa, or ID photo product.',
      fit: 'A private preview of a face on a plain white field, before you follow an agency’s own instructions.',
      notFit: 'Submitting an official document photo. Size, head position, expression, and the exact background shade are rules this page does not check.',
      caution:
        'CleanBG only removes a background locally. It does not produce an official passport, visa, or ID photo, and it does not claim to meet any government’s specification.',
      faqs: [
        {
          question: 'Is this an official passport photo?',
          answer:
            'No. Agencies specify dimensions, head size, eye line, expression, and background. This page does not measure any of that. Follow the instructions from the authority that asked for the photo.',
        },
        {
          question: 'Does the portrait leave this device?',
          answer:
            'No. There is no upload. The model runs in the browser, and the JPEG is downloaded to you.',
        },
        {
          question: 'What does the default export look like?',
          answer:
            'A square JPEG with a #FFFFFF background. Turn square padding off, or pick another color, if your instructions say something else.',
        },
      ],
    },
    'iphone-heic': {
      id: 'iphone-heic',
      path: '/iphone-heic',
      preset: 'heic',
      navLabel: 'iPhone HEIC',
      title: 'Remove the background from an iPhone HEIC photo',
      description:
        'Drop an iPhone HEIC file and remove the background in the browser. Safari decodes HEIC natively. Other browsers decode it locally. The photo is not uploaded.',
      h1: 'Remove the background from a HEIC photo',
      lead: 'You do not need to convert the camera roll to JPEG first. Drop the HEIC file. The result defaults to a transparent PNG.',
      fit: 'Photos that are still .HEIC or .HEIF from an iPhone.',
      notFit: 'A file you already exported as JPEG or PNG. The home page handles those the same way, without the HEIC decoder.',
      faqs: [
        {
          question: 'Do I have to convert HEIC to JPEG first?',
          answer:
            'No. Drop the HEIC file. Safari decodes it itself. Chrome, Edge, and Firefox load a local copy of libheif only for that file, still in this tab.',
        },
        {
          question: 'Is the iPhone photo uploaded to decode it?',
          answer:
            'No. Decoding and background removal both happen on the device. The legal notice for libheif is on the licenses page.',
        },
        {
          question: 'What do I download?',
          answer:
            'A transparent PNG at the photo’s resolution, unless you switch the background or the format. HEIC itself is only the input.',
        },
      ],
    },
    'for-product-photographers': {
      id: 'for-product-photographers',
      path: '/for-product-photographers',
      preset: 'transparent',
      navLabel: 'Product photographers',
      title: 'Product Photo Background Remover for Photographers — Free Online',
      description:
        'Remove backgrounds from product photos in your browser. Built for product photographers—catalog shots, packshots, and client selects. Free, fast, no signup required on CleanBG.',
      h1: 'Product Photo Background Remover for Product Photographers',
      lead: 'Drop your client selects straight from the shoot. Packshots queue in this tab and come out as transparent PNGs at full resolution. Need a catalog white? Switch the background to White before you export. Nothing is uploaded.',
      fit: 'Packshots and catalog shots of bottles, boxes, shoes, bags, and electronics shot on a seamless or tabletop. A fast first pass of product background removal on a batch of selects, before the retouch handoff or client delivery.',
      notFit: 'A step-by-step shooting and editing guide — read [remove backgrounds from product photos](/blog/remove-background-from-product-photos) for that. For a plain white export, use [white background](/white-background); for an alpha-only file, use [transparent PNG](/transparent-png).',
      faqs: [
        {
          question: 'Can it handle tethered JPEGs and HEIC product originals?',
          answer:
            'Yes. Drop JPEG, PNG, WebP, or HEIC files exported from your tether session or phone. HEIC is decoded locally. Files above 32 megapixels need a smaller export first. RAW files have to be converted in your editor before you drop them.',
        },
        {
          question: 'How do I keep edges clean on fine hair, glass, and reflective metal?',
          answer:
            'Switch to Quality mode for a second, closer pass. Check the result on the light and dark previews, then paint stray areas back in or out with the mask brush. Chrome, clear glass, and smoke are still hard for any AI background remover for products — plan a manual pass for those.',
        },
        {
          question: 'Where does this fit next to a Photoshop clipping path?',
          answer:
            'Use CleanBG for fast product image background removal on proofs, selects, and simple shapes. Keep pen-tool paths and detailed retouching for hero images and difficult materials. The transparent PNG keeps the original resolution, so it can go straight into your retouch handoff.',
        },
        {
          question: 'Are client images uploaded anywhere?',
          answer:
            'No. The model runs in your browser and the files stay on your device. There is no account, no credit count, and no watermark.',
        },
      ],
    },
    'for-amazon-sellers': {
      id: 'for-amazon-sellers',
      path: '/for-amazon-sellers',
      preset: 'white',
      navLabel: 'Amazon sellers',
      title: 'Background Remover for Amazon Sellers — Listing-Ready Photos',
      description:
        'Remove backgrounds from Amazon product photos in your browser. Get listing-ready cutouts or pure white backgrounds for main images. Free on CleanBG — not affiliated with Amazon.',
      h1: 'Background Remover for Amazon Product Listings',
      lead: 'Drop your SKU photos. The download defaults to a pure white (#FFFFFF) square JPEG for the main image. Switch to Transparent for a PNG you can place in A+ content or lifestyle composites. Photos stay on your device.',
      fit: 'Main images that need a white background for an Amazon listing, and transparent cutouts for secondary images. Works as a background remover for ecommerce photos on other marketplaces too.',
      notFit: 'Checking compliance. Read Amazon’s own [product image requirements](https://sellercentral.amazon.com/help/hub/reference/external/G1881) in Seller Central. For general white-background exports, use [white background](/white-background); for cutouts with alpha, use [transparent PNG](/transparent-png).',
      caution:
        'CleanBG is not affiliated with, endorsed by, or sponsored by Amazon. It removes backgrounds and fills white on your device. It does not check Amazon’s image requirements and does not guarantee listing approval.',
      faqs: [
        {
          question: 'Does the Amazon main image need a pure white background?',
          answer:
            'Amazon’s image guidelines ask for a pure white background on main images. On this page the export is filled with #FFFFFF and padded to a square by default, so one click gives you an Amazon white background. Fill ratio, minimum size, and props are up to you to check in Seller Central.',
        },
        {
          question: 'Should I keep shadows and reflections?',
          answer:
            'The cutout removes cast shadows and table reflections along with the background, so the product sits on flat white. If you want a soft shadow, add it in your editor after export, and check that it still fits the current listing rules.',
        },
        {
          question: 'How is this different from other Amazon listing background removers?',
          answer:
            'Many hosted tools upload each photo to a server and meter HD downloads with credits or a plan. CleanBG runs the model in your browser: no upload, no account, no watermark, and batches download as a ZIP. See [CleanBG vs remove.bg vs Canva](/blog/cleanbg-vs-remove-bg-and-canva) for a longer comparison.',
        },
      ],
    },
    'for-clothing-sellers': {
      id: 'for-clothing-sellers',
      path: '/for-clothing-sellers',
      preset: 'transparent',
      navLabel: 'Clothing sellers',
      title: 'Background Remover for Clothes & Apparel Sellers — Free',
      description:
        'Remove backgrounds from clothing and apparel photos online. Built for clothing sellers—flat lays, hanger shots, and resale listings. Free on CleanBG.',
      h1: 'Background Remover for Clothes Photos',
      lead: 'Drop flat lays, hanger shots, and resale photos. The download defaults to a transparent PNG for your shop template. Pick Light gray for a clean studio look. Free, and the photos never leave your device.',
      fit: 'T-shirts and shirts on a flat lay, dresses on a hanger, denim details, and resale photos taken at home. Lookbook pages, size chart images, and listings when you are selling clothes online.',
      notFit: 'Virtual try-on or putting clothes on a generated model — CleanBG only removes the background. For a plain white export, use [white background](/white-background); for alpha-only files, use [transparent PNG](/transparent-png).',
      faqs: [
        {
          question: 'How do I handle sheer fabric, mesh, and fringe?',
          answer:
            'Switch to Quality mode for fine edges, then check the dark preview where thin threads show up. Use the mask brush to restore a collar, strap, or fringe that was cut off. Very sheer tulle can keep a little of the old background showing through.',
        },
        {
          question: 'Do wrinkles in a flat lay affect the cutout?',
          answer:
            'Wrinkles in the garment stay — the tool removes the background, it does not steam the shirt. Wrinkles and shadows in the backdrop matter more. A smooth surface in a color that contrasts with the garment gives the cleanest edge.',
        },
        {
          question: 'Can I process a whole seasonal drop at once?',
          answer:
            'Yes. Drop many photos together. They queue in this tab, and you can download the batch as a ZIP. Background and size settings apply to the export. See [batch-remove backgrounds in the browser](/blog/batch-remove-backgrounds-in-browser).',
        },
        {
          question: 'Is this background remover for clothes free?',
          answer:
            'Yes. There is no signup, credit count, or watermark. The AI model runs on your device, so the photos are not uploaded.',
        },
      ],
    },
  },
};

const zh: Bundle = {
  fitHeading: '适合',
  notFitHeading: '换一页',
  relatedHeading: '更多页面',
  faqHeading: '常见问题',
  pages: {
    'white-background': {
      id: 'white-background',
      path: '/white-background',
      preset: 'white',
      navLabel: '白底',
      title: '白底抠图 — 纯白背景，不上传',
      description:
        '在浏览器里去掉背景，导出纯白（#FFFFFF）JPEG。需要方图时可以垫成方形。照片不会上传。',
      h1: '把主体放到纯白背景上',
      lead: '抠图在当前标签页完成。下载默认是白底 JPEG，并垫成方形。要保留原来的画幅，取消「垫成方形」。',
      fit: '需要一块干净白底的商品图、头像和上架图。',
      notFit: '必须保留真正透明通道的设计稿。那种情况请导出透明 PNG。',
      faqs: [
        {
          question: '白色是不是 #FFFFFF？',
          answer: '是。空白在编码 JPEG 之前填成 #FFFFFF。JPEG 没有透明，这块白色会写进文件。',
        },
        {
          question: '这样就能直接上架吗？',
          answer:
            '这里只提供白底和可选的方形画幅，不检查主体占比、最小像素或某个平台当下的图片规则。那些要求需要你自己对照。',
        },
        {
          question: '照片会上传吗？',
          answer: '不会。模型在浏览器里运行，JPEG 在内存中合成后下载到你的设备。',
        },
      ],
    },
    'transparent-png': {
      id: 'transparent-png',
      path: '/transparent-png',
      preset: 'transparent',
      navLabel: '透明 PNG',
      title: '透明 PNG — 去除背景，不上传',
      description:
        '在浏览器里把照片做成带透明通道的 PNG。下载前可以在白底和黑底上检查边缘。文件不会离开这台设备。',
      h1: '下载一张真正带透明通道的 PNG',
      lead: '空白像素保持空白。抠完之后，同一张结果会分别放在白底和黑底上，方便看出残留的边。',
      fit: '还要放到别的颜色、幻灯片或设计稿上的切图。',
      notFit: '只要一张纯白底文件。JPEG 存不了透明，请用白底导出。',
      faqs: [
        {
          question: '为什么存成 JPEG 又变成白底？',
          answer: 'JPEG 没有透明通道。格式改成 JPG 时，空白会被填白。需要镂空就保持 PNG。',
        },
        {
          question: '怎么检查边缘？',
          answer: '结果下方的浅色底和深色底用的是同一张 PNG。白底上看不见的白边，黑底上通常会露出来。',
        },
        {
          question: '照片会上传吗？',
          answer: '不会。处理和导出都在这个标签页里完成。',
        },
      ],
    },
    logo: {
      id: 'logo',
      path: '/logo',
      preset: 'logo',
      navLabel: 'Logo',
      title: '去除 Logo 背景 — 透明 PNG',
      description:
        '把拍在照片上或纯色底上的 Logo 做成透明 PNG，全程在浏览器内。JPEG 会把空白填白。文件不会上传。',
      h1: '把 Logo 做成透明 PNG',
      lead: '拖入文字标或图标，导出 PNG。JPEG 会在标志周围补回一块白底，因为它存不了透明。',
      fit: '放在简单照片或纯色底上、希望把那层底去掉的标志和图标。',
      notFit: '色块本身就是标志的一部分，比如必须留下的圆底。用蒙版笔刷把那一块涂回来。',
      faqs: [
        {
          question: '细字体会不会糊？',
          answer:
            '高质量模式会再近距离跑一遍，对小标志有帮助。特别细的线和字仍可能缺角。发出去之前看一眼深色底预览。',
        },
        {
          question: '透明 Logo 能存成 JPG 吗？',
          answer: '可以存，空白会变成白色。标志要叠在任意颜色上时，请下载 PNG。',
        },
        {
          question: '文件会上传吗？',
          answer: '不会。解码和处理都在你的设备上。',
        },
      ],
    },
    'passport-photo': {
      id: 'passport-photo',
      path: '/passport-photo',
      preset: 'passport',
      navLabel: '人像白底',
      title: '私下换掉人像背景 — 不是官方证件照',
      description:
        '在自己的设备上把人像背景换成白色。这不是护照、签证或证件照服务，也不检查任何官方规格。',
      h1: '换掉人像背景，脸不必上传',
      lead: '下载默认是白底方形 JPEG，适合希望照片留在这台设备上的预览。它不是护照、签证或证件照产品。',
      fit: '在按机构自己的说明去拍之前，先在本地看一张白底人像。',
      notFit: '提交官方证件照。尺寸、头部位置、表情和背景色号都不是这一页会检查的项目。',
      caution:
        'CleanBG 只在本地去掉背景。它不制作官方护照、签证或证件照，也不声称符合任何国家的规格。',
      faqs: [
        {
          question: '这是官方护照照片吗？',
          answer:
            '不是。受理机构会规定尺寸、头部大小、眼线和背景。这一页不测量这些。请按向你要照片的机构自己的说明来做。',
        },
        {
          question: '人像会离开这台设备吗？',
          answer: '不会。没有上传。模型在浏览器里运行，JPEG 下载到你这里。',
        },
        {
          question: '默认导出是什么样？',
          answer: '一张 #FFFFFF 白底的方形 JPEG。如果说明里写的是别的颜色或画幅，关掉方形留白或改背景色。',
        },
      ],
    },
    'iphone-heic': {
      id: 'iphone-heic',
      path: '/iphone-heic',
      preset: 'heic',
      navLabel: 'iPhone HEIC',
      title: '去除 iPhone HEIC 照片的背景',
      description:
        '直接拖入 iPhone 的 HEIC 文件，在浏览器里去除背景。Safari 原生解码，其他浏览器在本地解码。照片不会上传。',
      h1: '去掉 HEIC 照片的背景',
      lead: '不必先把相册转成 JPEG。直接拖入 HEIC，结果默认是透明 PNG。',
      fit: '仍是 iPhone 的 .HEIC 或 .HEIF 原文件。',
      notFit: '已经导出成 JPEG 或 PNG 的照片。首页用同样的方式处理，不必再走 HEIC 解码。',
      faqs: [
        {
          question: '要先把 HEIC 转成 JPEG 吗？',
          answer:
            '不用。直接拖入 HEIC。Safari 自己解码。Chrome、Edge 和 Firefox 只在打开这种文件时，于当前标签页加载一份本地 libheif。',
        },
        {
          question: '解码会把照片传上去吗？',
          answer: '不会。解码和抠图都在设备上完成。libheif 的许可说明在许可证页面。',
        },
        {
          question: '下载下来是什么？',
          answer: '默认是原分辨率的透明 PNG，除非你改了背景或格式。HEIC 只是输入格式。',
        },
      ],
    },
    'for-product-photographers': {
      id: 'for-product-photographers',
      path: '/for-product-photographers',
      preset: 'transparent',
      navLabel: '产品摄影师',
      title: '产品摄影师的商品图抠图工具 — 免费在线',
      description:
        '在浏览器里去掉产品照片的背景。为产品摄影师而做：目录图、静物 packshot、客户精选片。免费、快速，无需注册。',
      h1: '给产品摄影师用的商品图去背景工具',
      lead: '拍完直接把客户精选片拖进来。静物图在这个标签页里排队处理，按原分辨率导出透明 PNG。需要目录白底时，导出前把背景切到「白色」。照片不会上传。',
      fit: '在无缝背景纸或台面上拍的瓶罐、盒装、鞋包、电子产品等静物 packshot 和目录图。适合在修图交接或交片之前，先快速批量抠一遍。',
      notFit: '想看拍摄和后期的完整步骤，请读[去除商品照片背景](/blog/remove-background-from-product-photos)。只要一张纯白底文件，用[白底](/white-background)；只要透明通道，用[透明 PNG](/transparent-png)。',
      faqs: [
        {
          question: '联机拍摄导出的 JPEG 和 HEIC 原图能直接处理吗？',
          answer:
            '可以。直接拖入联机拍摄或手机导出的 JPEG、PNG、WebP、HEIC。HEIC 在本地解码。超过 3200 万像素的文件需要先导出小一点的尺寸。RAW 需要先在修图软件里转换。',
        },
        {
          question: '发丝、玻璃、反光金属瓶的边缘怎么尽量干净？',
          answer:
            '切到「高质量」模式再近距离跑一遍。在浅色底和深色底预览上检查，再用蒙版笔刷补回或擦掉。镀铬、透明玻璃、烟雾对任何 AI 抠图都很难，这类图请预留手工精修。',
        },
        {
          question: '和 Photoshop 钢笔路径抠图怎么分工？',
          answer:
            'CleanBG 负责样片、精选片和形状简单的商品，快速出图。主视觉和难处理的材质继续用钢笔路径精修。透明 PNG 保留原分辨率，可以直接交给修图。',
        },
        {
          question: '客户的照片会上传吗？',
          answer: '不会。模型在浏览器里运行，文件留在你的设备上。没有账号、没有积分，也没有水印。',
        },
      ],
    },
    'for-amazon-sellers': {
      id: 'for-amazon-sellers',
      path: '/for-amazon-sellers',
      preset: 'white',
      navLabel: '亚马逊卖家',
      title: '亚马逊卖家抠图工具 — 上架用商品图',
      description:
        '在浏览器里去掉亚马逊商品照片的背景，得到上架用的抠图，或主图用的纯白底。CleanBG 免费使用，与亚马逊无关联。',
      h1: '给亚马逊商品 Listing 用的抠图工具',
      lead: '拖入 SKU 照片。下载默认是纯白（#FFFFFF）方形 JPEG，用作主图。切到「透明」可以得到 PNG，放进 A+ 页面或场景合成图。照片留在你的设备上。',
      fit: '亚马逊 Listing 需要白底的主图，以及做副图用的透明抠图。其他电商平台的商品图同样适用。',
      notFit: '检查是否合规。请看 Seller Central 里亚马逊自己的[商品图片要求](https://sellercentral.amazon.com/help/hub/reference/external/G1881)。只要通用白底导出，用[白底](/white-background)；需要透明通道，用[透明 PNG](/transparent-png)。',
      caution:
        'CleanBG 与亚马逊没有任何关联，也未获其认可或赞助。它只在你的设备上去掉背景并填充白色，不检查亚马逊的图片要求，也不保证 Listing 通过审核。',
      faqs: [
        {
          question: '亚马逊主图必须是纯白底吗？',
          answer:
            '亚马逊的图片规范要求主图使用纯白背景。这一页默认把空白填成 #FFFFFF 并垫成方形，一键得到白底主图。商品占比、最小尺寸、道具等要求请自己在 Seller Central 对照。',
        },
        {
          question: '阴影和倒影要保留吗？',
          answer:
            '抠图会连同背景一起去掉投影和台面倒影，商品落在平整的白底上。想要柔和阴影，请导出后在修图软件里加，并确认仍符合当前的上架规则。',
        },
        {
          question: '和其他亚马逊抠图工具有什么不同？',
          answer:
            '很多在线工具会把每张照片传到服务器，高清下载按积分或套餐计费。CleanBG 在浏览器里运行模型：不上传、无账号、无水印，批量结果可以打包成 ZIP 下载。更完整的对比见 [CleanBG、remove.bg 和 Canva 对比](/blog/cleanbg-vs-remove-bg-and-canva)。',
        },
      ],
    },
    'for-clothing-sellers': {
      id: 'for-clothing-sellers',
      path: '/for-clothing-sellers',
      preset: 'transparent',
      navLabel: '服装卖家',
      title: '服装卖家抠图工具 — 衣服照片去背景，免费',
      description:
        '在线去掉衣服和服饰照片的背景。为服装卖家而做：平铺图、挂拍图、二手转卖图。CleanBG 免费使用。',
      h1: '衣服照片去背景',
      lead: '拖入平铺图、挂拍图和转卖照片。下载默认是透明 PNG，方便套进店铺模板。想要干净的影棚效果，选「浅灰」背景。免费，照片不会离开你的设备。',
      fit: '平铺的 T 恤和衬衫、挂拍的连衣裙、牛仔细节图，以及在家拍的二手转卖照片。适合 Lookbook、尺码表配图和网上卖衣服的商品页。',
      notFit: '虚拟试衣，或者把衣服穿到生成的模特身上——CleanBG 只去背景。只要纯白底文件，用[白底](/white-background)；只要透明通道，用[透明 PNG](/transparent-png)。',
      faqs: [
        {
          question: '薄纱、网纱和流苏的边缘怎么处理？',
          answer:
            '切到「高质量」模式处理细边，再看深色底预览，细线在那里更明显。衣领、肩带或流苏被切掉了，用蒙版笔刷补回来。很透的网纱可能仍会透出一点原来的背景。',
        },
        {
          question: '平铺时衣服有褶皱，会影响抠图吗？',
          answer:
            '衣服上的褶皱会保留——工具只去背景，不会帮你熨衣服。背景布上的褶皱和阴影影响更大。用平整、和衣服颜色反差明显的底面，边缘最干净。',
        },
        {
          question: '季节上新的一批图能一起处理吗？',
          answer:
            '可以。一次拖入多张，它们在这个标签页里排队，处理完可以打包成 ZIP 下载。背景和尺寸设置在导出时生效。参见[在浏览器里批量去背景](/blog/batch-remove-backgrounds-in-browser)。',
        },
        {
          question: '这个衣服抠图工具免费吗？',
          answer: '免费。不用注册，没有积分，没有水印。AI 模型在你的设备上运行，照片不会上传。',
        },
      ],
    },
  },
};

function bundle(locale: string): Bundle {
  return locale === 'zh' ? zh : en;
}

export function getIntent(id: IntentId, locale: string): IntentPageCopy {
  return bundle(locale).pages[id];
}

export function intentChrome(locale: string) {
  const { fitHeading, notFitHeading, relatedHeading, faqHeading } = bundle(locale);
  return { fitHeading, notFitHeading, relatedHeading, faqHeading };
}

export function intentLinks(locale: string): { href: string; label: string; id: IntentId }[] {
  const pages = bundle(locale).pages;
  return INTENT_IDS.map((id) => ({
    id,
    href: pages[id].path,
    label: pages[id].navLabel,
  }));
}
