import type { IntentBundle } from './types';

// Indonesian (Anda). Main term: "hapus background foto" (people say
// "background", rarely "latar belakang"). Pas foto uses red or blue.
// Marketplaces: Shopee and Tokopedia. See docs/i18n-keywords.md.
export const id: IntentBundle = {
  fitHeading: 'Cocok untuk',
  notFitHeading: 'Lebih pas di halaman lain',
  relatedHeading: 'Halaman lain',
  faqHeading: 'Tanya jawab',
  homeLabel: 'Beranda',
  howToSteps: [
    'Seret foto ke halaman, tempel, atau pilih file. Bisa beberapa sekaligus.',
    'Tunggu sebentar selagi AI menghapus background di perangkat Anda. Tidak ada yang diunggah.',
    'Pilih background, ukuran, dan format. Rapikan tepi dengan kuas masker.',
    'Unduh file-nya, atau unduh semua hasil dalam satu ZIP.',
  ],
  pages: {
    'remove-bg-alternative': {
      id: 'remove-bg-alternative',
      path: '/remove-bg-alternative',
      preset: 'default',
      navLabel: 'Pengganti remove.bg',
      title: 'Pengganti remove.bg gratis — hapus bg foto tanpa upload',
      description:
        'remove.bg sudah tutup sejak 1 Desember 2026. CleanBG adalah pengganti remove.bg gratis untuk hapus background foto langsung di browser: tanpa akun, tanpa kredit, tanpa upload.',
      h1: 'Pengganti remove.bg gratis yang jalan di browser Anda',
      lead: 'Situs remove.bg ditutup pada 1 Desember 2026. Seret foto ke bawah ini dan dapatkan PNG transparan yang sama dengan resolusi asli, tanpa akun, tanpa kredit, dan tanpa upload. AI-nya berjalan di perangkat Anda.',
      fit: 'Semua yang biasa Anda kerjakan di remove.bg: foto produk, pas foto, hewan peliharaan, dan logo. Juga banyak foto sekaligus dalam satu ZIP, tanpa bayar per foto.',
      notFit: 'Memanggil API dari skrip: CleanBG tidak punya API, dan API remove.bg sudah pindah ke Leonardo.Ai. Kalau Anda sedang mendesain di Canva, penghapus background bawaannya lebih praktis.',
      caution: 'CleanBG adalah proyek independen dan tidak berhubungan dengan remove.bg, Canva, maupun Leonardo.Ai.',
      comparison: {
        heading: 'remove.bg, Canva, dan CleanBG dibandingkan',
        columns: ['', 'remove.bg', 'Penghapus Background Canva', 'CleanBG'],
        rows: [
          { label: 'Status', cells: ['Tutup sejak 1 Desember 2026', 'Ada di editor Canva', 'Web gratis, bisa dipasang'] },
          { label: 'Biaya', cells: ['Pratinjau gratis resolusi rendah; HD pakai kredit', 'Gratis sekali coba, lalu Canva Pro', 'Gratis, tanpa batas harian'] },
          { label: 'Akun', cells: ['Wajib untuk HD', 'Akun Canva', 'Tidak perlu'] },
          { label: 'Tempat foto diproses', cells: ['Server remove.bg', 'Server Canva', 'Di browser, di perangkat Anda'] },
          { label: 'API', cells: ['Berhenti; pindah ke Leonardo.Ai', 'Produk terpisah (Leonardo.Ai)', 'Tidak ada'] },
          { label: 'Offline', cells: ['Tidak', 'Tidak', 'Bisa, setelah unduhan pertama'] },
        ],
        note: 'Info remove.bg dan Canva dari [Pusat Bantuan Canva](https://www.canva.com/id_id/help/removebg-migrated-to-canva/) dan halaman penghapus background Canva, dicek Desember 2026.',
      },
      faqs: [
        {
          question: 'Apakah remove.bg benar-benar tutup?',
          answer:
            'Ya. Situs mandirinya tidak bisa diakses lagi sejak 1 Desember 2026 pukul 09.00 CET. Fitur hapus background pindah ke editor Canva, dan API swalayan pindah ke Leonardo.Ai.',
        },
        {
          question: 'Bagaimana dengan kredit remove.bg saya?',
          answer:
            'Menurut Pusat Bantuan Canva, kredit bayar-per-pakai yang belum terpakai hangus pada 1 Desember 2026. CleanBG tidak memakai kredit, jadi tidak ada yang bisa habis.',
        },
        {
          question: 'Apakah hasilnya sebagus remove.bg?',
          answer:
            'Untuk orang, produk, dan hewan, hasilnya setara di sebagian besar foto, termasuk rambut. Mode Kualitas memproses sekali lagi, dan kuas masker membereskan sisanya. Kaca, asap, dan kabel yang sangat tipis tetap sulit untuk alat apa pun.',
        },
        {
          question: 'Bisa hapus background banyak foto sekaligus?',
          answer:
            'Bisa. Seret banyak file sekaligus, foto diproses bergantian di tab ini, lalu diunduh dalam satu ZIP. Tidak ada biaya per foto karena perangkat Anda yang bekerja.',
        },
      ],
    },
    'white-background': {
      id: 'white-background',
      path: '/white-background',
      preset: 'white',
      navLabel: 'Background putih',
      title: 'Ganti background foto jadi putih — putih bersih, tanpa upload',
      description:
        'Hapus background dan simpan sebagai JPG dengan background putih bersih (#FFFFFF) langsung di perangkat. Bisa dibuat persegi untuk foto produk. Tidak ada yang diunggah.',
      h1: 'Taruh foto di atas background putih bersih',
      lead: 'Proses potong objek tetap di tab ini. Unduhan bawaannya JPG persegi dengan background putih. Matikan “Jadikan persegi” kalau ingin mempertahankan bingkai asli.',
      fit: 'Foto produk, foto profil, dan foto jualan yang butuh background putih polos.',
      notFit: 'Desain yang harus tetap transparan. Untuk itu pakai [PNG transparan](/transparent-png).',
      faqs: [
        {
          question: 'Apakah putihnya persis #FFFFFF?',
          answer: 'Ya. Area kosong diisi #FFFFFF sebelum disimpan sebagai JPG. Karena JPG tidak bisa transparan, warna putih itu jadi bagian dari file.',
        },
        {
          question: 'Apakah foto langsung sesuai aturan marketplace?',
          answer: 'Anda mendapat background putih dan, kalau mau, bentuk persegi. Alat ini tidak mengecek ukuran minimal, porsi produk, atau aturan terbaru tiap marketplace.',
        },
        {
          question: 'Apakah foto diunggah?',
          answer: 'Tidak. Model berjalan di browser, JPG dibuat di memori lalu langsung diunduh ke perangkat Anda.',
        },
      ],
    },
    'transparent-png': {
      id: 'transparent-png',
      path: '/transparent-png',
      preset: 'transparent',
      navLabel: 'PNG transparan',
      title: 'Bikin PNG transparan — hapus background gambar tanpa upload',
      description:
        'Ubah foto menjadi PNG dengan background transparan di browser. Cek hasilnya di atas putih dan hitam sebelum diunduh. File tidak keluar dari perangkat Anda.',
      h1: 'Unduh PNG dengan transparansi asli',
      lead: 'Piksel kosong tetap kosong. Setelah selesai, hasil yang sama ditampilkan di atas putih dan hitam supaya sisa tepi mudah terlihat.',
      fit: 'Potongan objek yang akan ditaruh di warna lain, slide presentasi, atau desain.',
      notFit: 'File berlatar putih polos untuk jualan. JPG tidak menyimpan transparansi, jadi pakai [background putih](/white-background).',
      faqs: [
        {
          question: 'Kenapa jadi putih kalau disimpan sebagai JPG?',
          answer: 'JPG tidak punya kanal alfa. Kalau memilih JPG, area kosong diisi putih. Tetap pakai PNG kalau background harus transparan.',
        },
        {
          question: 'Bagaimana cara mengecek tepinya?',
          answer: 'Pratinjau di atas putih dan hitam memakai PNG yang sama. Garis tepi yang tidak terlihat di putih biasanya muncul di hitam.',
        },
        {
          question: 'Apakah foto diunggah?',
          answer: 'Tidak. Potong objek dan ekspor PNG terjadi di tab ini.',
        },
      ],
    },
    logo: {
      id: 'logo',
      path: '/logo',
      preset: 'logo',
      navLabel: 'Logo',
      title: 'Hapus background logo — jadi PNG transparan gratis',
      description:
        'Ubah logo di atas foto atau warna polos menjadi PNG transparan, langsung di browser. JPG akan mengisi area kosong dengan putih. File tidak diunggah.',
      h1: 'Jadikan logo PNG transparan',
      lead: 'Seret logo atau ikon, lalu ekspor sebagai PNG. Kalau memilih JPG, kotak putih akan muncul lagi karena JPG tidak bisa menyimpan transparansi.',
      fit: 'Logo dan ikon di atas foto sederhana atau warna polos yang ingin dihapus.',
      notFit: 'Logo yang bentuk berwarnanya bagian dari desain, misalnya lingkaran yang harus tetap ada. Kembalikan area itu dengan kuas masker.',
      faqs: [
        {
          question: 'Apakah tulisan tipis tetap tajam?',
          answer: 'Mode Kualitas memproses lebih dekat sekali lagi dan membantu untuk logo kecil. Garis yang sangat tipis masih bisa terpotong, jadi cek pratinjau di atas hitam sebelum dipakai.',
        },
        {
          question: 'Bisa unduh logo sebagai JPG?',
          answer: 'Bisa, tetapi area kosongnya jadi putih. Untuk logo yang akan ditaruh di warna apa pun, unduh sebagai PNG.',
        },
        {
          question: 'Apakah file diunggah?',
          answer: 'Tidak. Logo dibuka dan diproses di perangkat Anda.',
        },
      ],
    },
    'passport-photo': {
      id: 'passport-photo',
      path: '/passport-photo',
      preset: 'passport',
      navLabel: 'Background pas foto',
      title: 'Ganti background pas foto merah atau biru — tanpa upload',
      description:
        'Ganti background pas foto jadi merah, biru, atau putih langsung di perangkat Anda. Bukan layanan foto resmi; sesuaikan warna dan ukuran dengan ketentuan instansi.',
      h1: 'Ganti background pas foto jadi merah, biru, atau putih',
      lead: 'Seret foto wajah Anda, lalu pilih merah atau biru di pilihan warna background. Unduhan bawaannya JPG persegi. Foto tidak keluar dari perangkat. Ini bukan layanan pas foto resmi.',
      fit: 'Pas foto untuk lamaran kerja, SKCK, ijazah, atau keperluan lain yang meminta background merah atau biru, dan foto profil berlatar polos.',
      notFit: 'Foto paspor atau dokumen yang punya aturan biometrik ketat. Ukuran, posisi kepala, ekspresi, dan kode warna persis tidak dicek oleh halaman ini.',
      caution:
        'CleanBG hanya menghapus background di perangkat Anda. Alat ini tidak membuat foto resmi untuk paspor, KTP, visa, atau dokumen lain dan tidak menjamin foto sesuai ketentuan instansi mana pun.',
      swatches: [
        { label: 'Merah pas foto', color: '#d0021b' },
        { label: 'Biru pas foto', color: '#0b5ed7' },
      ],
      faqs: [
        {
          question: 'Warna merah dan biru mana yang dipakai?',
          answer: 'Pilihan “Merah pas foto” dan “Biru pas foto” adalah warna polos yang umum dipakai. Kalau instansi meminta kode warna tertentu, pilih “Warna lain” dan masukkan warnanya sendiri.',
        },
        {
          question: 'Apakah foto wajah saya diunggah?',
          answer: 'Tidak. Tidak ada upload: model berjalan di browser, dan JPG langsung diunduh ke perangkat Anda.',
        },
        {
          question: 'Apakah bisa dipakai untuk paspor?',
          answer: 'Halaman ini tidak memeriksa aturan foto paspor atau visa. Ikuti ketentuan dari instansi yang meminta foto, termasuk ukuran dan posisi kepala.',
        },
      ],
    },
    'iphone-heic': {
      id: 'iphone-heic',
      path: '/iphone-heic',
      preset: 'heic',
      navLabel: 'HEIC iPhone',
      title: 'Hapus background foto HEIC dari iPhone',
      description:
        'Seret file HEIC dari iPhone dan hapus background di browser. Safari membuka HEIC langsung; browser lain mengonversinya secara lokal. Foto tidak diunggah.',
      h1: 'Hapus background foto HEIC',
      lead: 'Tidak perlu mengubah foto iPhone ke JPG dulu. Seret file HEIC, dan hasilnya otomatis jadi PNG transparan.',
      fit: 'Foto yang masih berformat .HEIC atau .HEIF dari iPhone.',
      notFit: 'File yang sudah diekspor ke JPG atau PNG. [Halaman utama](/) memprosesnya dengan cara yang sama, tanpa decoder HEIC.',
      faqs: [
        {
          question: 'Apakah HEIC harus diubah ke JPG dulu?',
          answer: 'Tidak. Safari langsung membukanya. Chrome, Edge, dan Firefox memuat salinan libheif lokal khusus untuk file itu, tetap di tab ini.',
        },
        {
          question: 'Apakah foto diunggah untuk dikonversi?',
          answer: 'Tidak. Konversi dan hapus background terjadi di perangkat. Pemberitahuan lisensi libheif ada di halaman lisensi.',
        },
        {
          question: 'File apa yang saya unduh?',
          answer: 'PNG transparan dengan resolusi foto aslinya, kecuali Anda mengubah background atau format. HEIC hanya dipakai sebagai input.',
        },
      ],
    },
    'for-product-photographers': {
      id: 'for-product-photographers',
      path: '/for-product-photographers',
      preset: 'transparent',
      navLabel: 'Fotografer produk',
      title: 'Hapus background foto produk — gratis untuk fotografer',
      description:
        'Hapus background foto produk di browser: packshot, foto katalog, dan pilihan foto untuk klien. Gratis, cepat, tanpa daftar.',
      h1: 'Hapus background foto produk untuk fotografer',
      lead: 'Seret foto pilihan dari sesi pemotretan. Packshot diproses bergantian di tab ini dan keluar sebagai PNG transparan beresolusi penuh. Butuh putih katalog? Ubah background ke Putih sebelum ekspor. Tidak ada yang diunggah.',
      fit: 'Packshot dan foto katalog botol, kotak, sepatu, tas, dan elektronik di atas backdrop atau meja. Proses awal yang cepat sebelum retouch atau kirim ke klien.',
      notFit: 'Panduan lengkap memotret dan mengedit (baca [hapus background foto produk](/blog/remove-background-from-product-photos), dalam bahasa Inggris). Untuk JPG putih, pakai [background putih](/white-background).',
      faqs: [
        {
          question: 'Bisa pakai JPG dari tethering dan file HEIC?',
          answer: 'Bisa: JPG, PNG, WebP, atau HEIC dari tethering atau HP. HEIC dikonversi secara lokal. File di atas 32 megapiksel perlu diekspor lebih kecil, dan RAW harus dikonversi dulu di editor Anda.',
        },
        {
          question: 'Bagaimana agar rambut, kaca, dan logam tetap rapi?',
          answer: 'Pakai mode Kualitas, cek pratinjau di atas putih dan hitam, lalu rapikan dengan kuas masker. Krom, kaca bening, dan asap masih perlu dirapikan manual.',
        },
        {
          question: 'Apakah foto klien saya diunggah?',
          answer: 'Tidak. Model berjalan di browser dan file tetap di komputer Anda. Tanpa akun, tanpa kredit, tanpa watermark.',
        },
      ],
    },
    'for-amazon-sellers': {
      id: 'for-amazon-sellers',
      path: '/for-amazon-sellers',
      preset: 'white',
      navLabel: 'Seller marketplace',
      title: 'Foto produk background putih untuk Shopee dan Tokopedia — gratis',
      description:
        'Hapus background foto produk dan ganti dengan putih bersih untuk Shopee, Tokopedia, atau toko online Anda. Gratis dan tanpa upload. Tidak berafiliasi dengan marketplace mana pun.',
      h1: 'Foto produk background putih untuk Shopee dan Tokopedia',
      lead: 'Seret foto produk Anda. Unduhan bawaannya JPG persegi dengan background putih bersih (#FFFFFF) untuk foto utama. Pilih Transparan kalau butuh PNG untuk desain banner. Foto tetap di perangkat Anda.',
      fit: 'Foto utama berlatar putih supaya etalase toko terlihat rapi dan seragam, serta potongan transparan untuk banner atau foto tambahan. Bisa juga untuk Amazon, Lazada, dan TikTok Shop.',
      notFit: 'Mengecek kesesuaian aturan. Baca panduan foto produk di Seller Centre marketplace Anda. Untuk potongan transparan, pakai [PNG transparan](/transparent-png).',
      caution:
        'CleanBG tidak berafiliasi, didukung, atau disponsori oleh Shopee, Tokopedia, maupun marketplace lain. Alat ini hanya menghapus background dan mengisi putih di perangkat Anda; aturan foto tiap marketplace tidak dicek dan persetujuan produk tidak dijamin.',
      faqs: [
        {
          question: 'Kenapa foto utama sebaiknya berlatar putih?',
          answer: 'Background putih membuat produk menonjol dan etalase terlihat seragam, dan beberapa marketplace (misalnya Amazon) mewajibkannya untuk foto utama. Di sini ekspor otomatis diisi #FFFFFF dan dibuat persegi.',
        },
        {
          question: 'Apakah bayangan ikut hilang?',
          answer: 'Ya, bayangan dan pantulan ikut terhapus bersama background. Nyalakan opsi Bayangan untuk menambahkan bayangan lembut, lalu pastikan masih sesuai aturan marketplace Anda.',
        },
        {
          question: 'Bisa untuk semua foto produk sekaligus?',
          answer: 'Bisa. Seret banyak foto sekaligus lalu unduh semuanya dalam satu ZIP. Tanpa kredit dan tanpa biaya per foto.',
        },
      ],
    },
    'for-clothing-sellers': {
      id: 'for-clothing-sellers',
      path: '/for-clothing-sellers',
      preset: 'transparent',
      navLabel: 'Seller baju',
      title: 'Hapus background foto baju — untuk jualan online, gratis',
      description:
        'Hapus background foto baju secara online: flat lay, foto di hanger, dan foto thrift. Gratis dan tanpa upload foto.',
      h1: 'Hapus background foto baju',
      lead: 'Seret foto flat lay, foto di hanger, atau foto barang thrift. Unduhan bawaannya PNG transparan untuk template toko Anda. Pilih Abu-abu muda untuk kesan studio. Gratis, dan foto tidak keluar dari perangkat Anda.',
      fit: 'Kaos dan kemeja flat lay, gamis atau dress di hanger, detail denim, dan foto thrift yang diambil di rumah untuk Shopee, Tokopedia, atau Instagram.',
      notFit: 'Virtual try-on atau memakaikan baju ke model buatan AI: CleanBG hanya menghapus background. Untuk JPG putih, pakai [background putih](/white-background).',
      faqs: [
        {
          question: 'Bagaimana dengan tile, jaring, dan rumbai?',
          answer: 'Pakai mode Kualitas dan cek pratinjau di atas hitam, tempat benang halus terlihat jelas. Kembalikan kerah, tali, atau rumbai yang terpotong dengan kuas. Kain yang sangat tembus pandang bisa menyisakan sedikit background lama.',
        },
        {
          question: 'Apakah kusut di flat lay berpengaruh?',
          answer: 'Kusut di baju tetap ada karena alat ini tidak menyetrika. Yang lebih berpengaruh adalah kerutan dan bayangan di alas. Alas rata dengan warna yang kontras dengan baju memberi tepi paling rapi.',
        },
        {
          question: 'Apakah gratis?',
          answer: 'Gratis. Tanpa daftar, tanpa kredit, tanpa watermark. AI-nya berjalan di perangkat Anda, jadi foto tidak diunggah.',
        },
      ],
    },
  },
};
