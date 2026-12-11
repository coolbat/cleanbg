import type { IntentBundle } from './types';

export const zh: IntentBundle = {
  fitHeading: '适合',
  notFitHeading: '换一页',
  relatedHeading: '更多页面',
  faqHeading: '常见问题',
  homeLabel: '首页',
  howToSteps: [
    '把图片拖到页面上、直接粘贴，或选择文件，可以一次选多张。',
    '稍等片刻，AI 模型会在你的设备上去掉背景，图片不会上传。',
    '选择背景、尺寸和格式，用蒙版笔刷修补边缘。',
    '下载单张文件，或把全部结果打包成一个 ZIP 下载。',
  ],
  pages: {
    'remove-bg-alternative': {
      id: 'remove-bg-alternative',
      path: '/remove-bg-alternative',
      preset: 'default',
      navLabel: 'remove.bg 替代品',
      title: 'remove.bg 替代品 — 免费不限量，不上传图片',
      description:
        'remove.bg 已于 2026 年 12 月 1 日关站。CleanBG 是免费的 remove.bg 替代工具，在浏览器里直接抠图：不用注册、不用积分、不上传，支持批量打包下载。',
      h1: '免费的 remove.bg 替代品，直接在浏览器里抠图',
      lead: 'remove.bg 独立网站已于 2026 年 12 月 1 日关闭。把图片拖到下面，就能得到同样的透明 PNG：原图分辨率，不用注册，不用积分，也不上传。AI 模型在你的设备上运行。',
      fit: '以前交给 remove.bg 的日常抠图：商品图、人像、宠物和 Logo；以及想打包成 ZIP、又不想按张付费的批量图片。',
      notFit: '在脚本里调用 API。CleanBG 没有 API，remove.bg 的自助 API 已迁到 Leonardo.Ai。如果你本来就在 Canva 里排版，用它自带的抠图更顺手。详见 [CleanBG vs remove.bg vs Canva](/blog/cleanbg-vs-remove-bg-and-canva)。',
      caution: 'CleanBG 是独立项目，与 remove.bg、Canva、Leonardo.Ai 均无关联。',
      comparison: {
        heading: 'remove.bg、Canva 与 CleanBG 对比',
        columns: ['', 'remove.bg', 'Canva 抠图', 'CleanBG'],
        rows: [
          { label: '现状', cells: ['2026 年 12 月 1 日已关站', '在 Canva 编辑器内', '免费网页工具，可安装'] },
          {
            label: '费用',
            cells: ['免费只能下载低清预览，高清要积分或订阅', '包含在 Canva 付费套餐里', '免费，不限每日次数'],
          },
          { label: '账号', cells: ['下载高清需要账号', '需要 Canva 账号', '不需要'] },
          { label: '图片在哪里处理', cells: ['remove.bg 服务器', 'Canva 服务器', '你的浏览器，本机处理'] },
          { label: 'API', cells: ['自助 API 已停止，迁到 Leonardo.Ai', '另一款产品（Leonardo.Ai）', '没有 API'] },
          { label: '离线使用', cells: ['不支持', '不支持', '支持，首次下载模型后即可'] },
        ],
        note: 'remove.bg 和 Canva 的信息来自 [Canva 帮助中心](https://www.canva.com/help/removebg-migrated-to-canva/)，2026 年 12 月核对。',
      },
      faqs: [
        {
          question: 'remove.bg 真的关了吗？',
          answer:
            '独立网站已于 2026 年 12 月 1 日 9:00（欧洲中部时间）关闭。抠图功能并入了 Canva 编辑器，自助 API 迁到了 Leonardo.Ai。[积分、订阅和 API 后来怎么处理](/blog/remove-bg-shutting-down-alternative)。',
        },
        {
          question: '我在 remove.bg 的积分怎么办？',
          answer:
            '根据 Canva 帮助中心，未用完的按量付费积分已于 2026 年 12 月 1 日作废；年度订阅按剩余时间退款，月度订阅到期结束。CleanBG 没有积分，也就不存在用完的问题。',
        },
        {
          question: '抠图效果和 remove.bg 一样吗？',
          answer:
            '人物、商品、宠物这类图片，大多数情况下效果相当，发丝也能保留。CleanBG 使用 BEN2 和 BiRefNet 两个开源抠图模型。「高质量」模式会再做一轮局部精修，蒙版笔刷可以补回模型漏掉的部分。玻璃、烟雾和极细的线，对所有工具都还是难点。',
        },
        {
          question: '能像 remove.bg 桌面版那样批量处理吗？',
          answer:
            '可以。一次拖入多张图片，它们会在当前标签页排队处理，最后打包成一个 ZIP 下载。因为计算在你的设备上完成，不按张收费。参见[在浏览器里批量去背景](/blog/batch-remove-backgrounds-in-browser)。',
        },
        {
          question: '照片会上传吗？',
          answer: '不会。模型只下载一次，在浏览器的 Web Worker 里运行。缓存之后断网也能继续用。',
        },
      ],
    },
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
      swatches: [
        { label: '证件照红', color: '#d9001b' },
        { label: '证件照蓝', color: '#438edb' },
      ],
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
