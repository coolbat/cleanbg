import type { IntentBundle } from './types';

export const en: IntentBundle = {
  fitHeading: 'A good fit',
  notFitHeading: 'Use another page',
  relatedHeading: 'More pages',
  faqHeading: 'Questions',
  homeLabel: 'Home',
  howToSteps: [
    'Drop an image on the page, paste it, or choose a file. Several files at once are fine.',
    'Wait a moment while the AI model removes the background on your device. Nothing is uploaded.',
    'Pick a background, size, and format. Use the mask brush to fix any edge.',
    'Download the file, or download every result as one ZIP.',
  ],
  pages: {
    'remove-bg-alternative': {
      id: 'remove-bg-alternative',
      path: '/remove-bg-alternative',
      preset: 'default',
      navLabel: 'remove.bg alternative',
      title: 'remove.bg alternative — free, unlimited, no upload',
      description:
        'remove.bg shut down on 1 December 2026. CleanBG is a free remove.bg alternative that removes backgrounds in your browser: no account, no credits, no upload, batch ZIP export.',
      h1: 'A free remove.bg alternative that runs in your browser',
      lead: 'remove.bg closed its standalone site on 1 December 2026. Drop an image below and get the same transparent PNG at full resolution, with no account, no credits, and no upload. The AI model runs on your device.',
      fit: 'The one-off cutouts you used to run through remove.bg: product photos, portraits, pets, and logos. Also batches you want back as a ZIP without paying per image.',
      notFit: 'Calling an API from a script. CleanBG has no API; remove.bg’s self-serve API moved to Leonardo.Ai. If you are already laying out a design in Canva, its own remover is the shorter path. See [CleanBG vs remove.bg vs Canva](/blog/cleanbg-vs-remove-bg-and-canva).',
      caution:
        'CleanBG is an independent project. It is not affiliated with remove.bg, Canva, or Leonardo.Ai.',
      comparison: {
        heading: 'remove.bg, Canva, and CleanBG side by side',
        columns: ['', 'remove.bg', 'Canva Background Remover', 'CleanBG'],
        rows: [
          {
            label: 'Status',
            cells: ['Closed on 1 December 2026', 'Inside the Canva editor', 'Free web app, installable'],
          },
          {
            label: 'Cost',
            cells: [
              'Free low-res previews; HD needed credits or a plan',
              'Included with Canva’s paid plans',
              'Free, no daily limit',
            ],
          },
          {
            label: 'Account',
            cells: ['Needed for HD downloads', 'Canva account', 'None'],
          },
          {
            label: 'Where the photo is processed',
            cells: ['remove.bg servers', 'Canva servers', 'In your browser, on your device'],
          },
          {
            label: 'API',
            cells: ['Self-serve API ended; moved to Leonardo.Ai', 'Separate product (Leonardo.Ai)', 'No API'],
          },
          {
            label: 'Works offline',
            cells: ['No', 'No', 'Yes, after the first model download'],
          },
        ],
        note: 'remove.bg and Canva details are from [Canva’s help center](https://www.canva.com/help/removebg-migrated-to-canva/), checked in December 2026.',
      },
      faqs: [
        {
          question: 'Is remove.bg really gone?',
          answer:
            'The standalone website closed on 1 December 2026 at 9:00 CET. Background removal moved into the Canva editor, and the self-serve API moved to Leonardo.Ai. [What happened to credits, plans, and the API](/blog/remove-bg-shutting-down-alternative).',
        },
        {
          question: 'What happened to my remove.bg credits?',
          answer:
            'According to Canva’s help center, unused pay-as-you-go credits expired on 1 December 2026. Annual plans were refunded for the unused time and monthly plans ended. CleanBG has no credits to buy, so there is nothing to run out of.',
        },
        {
          question: 'Is the quality as good as remove.bg?',
          answer:
            'For people, products, and pets it is on par on most photos, hair included. CleanBG runs BEN2 and BiRefNet, two open matting models. Quality mode adds a closer second pass, and the mask brush fixes what the model missed. Glass, smoke, and very thin wires are still hard for every tool.',
        },
        {
          question: 'Can I process a whole folder, like the remove.bg desktop app?',
          answer:
            'Yes. Drop many files at once. They queue in this tab and you download the results as one ZIP. There is no per-image cost, because your device does the work. See [batch-remove backgrounds in the browser](/blog/batch-remove-backgrounds-in-browser).',
        },
        {
          question: 'Are my photos uploaded?',
          answer:
            'No. The model is downloaded once and runs in a Web Worker in your browser. After it is cached you can disconnect from the internet and keep working.',
        },
      ],
    },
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
