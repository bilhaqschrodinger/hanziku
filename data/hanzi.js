(function () {
  'use strict';

  window.HANZI_CATEGORIES = [
    { id: 'dasar', name: 'Angka & Dasar', desc: 'Fondasi bilangan dan ukuran' },
    { id: 'alam', name: 'Alam & Unsur', desc: 'Benda langit dan elemen dasar' },
    { id: 'orang', name: 'Orang & Keluarga', desc: 'Tubuh manusia dan relasi' },
    { id: 'aksi', name: 'Kata Kerja Harian', desc: 'Aktivitas yang sering dilakukan' },
    { id: 'waktu', name: 'Waktu & Tempat', desc: 'Arah, waktu, dan lokasi' },
    { id: 'sifat', name: 'Sifat & Perasaan', desc: 'Kata sifat dan emosi' },
    { id: 'benda', name: 'Makanan & Alam Sekitar', desc: 'Santapan dan lingkungan hidup' },
    { id: 'harian', name: 'Percakapan Inti', desc: 'Kata ganti dan ungkapan umum' },
    { id: 'jadwal', name: 'Jadwal, Kerja & Hobi', desc: 'Tanggal, waktu jam, dan keterampilan' },
    { id: 'aktivitas', name: 'Belanja, Tempat & Aktivitas', desc: 'Transportasi, ruangan, dan keinginan' },
    { id: 'perjalanan', name: 'Perjalanan & Interaksi', desc: 'Stasiun, bantuan, dan kepulangan' },
    { id: 'warna', name: 'Warna, Pakaian & Sebab', desc: 'Warna-warni, mencoba baju, dan alasan' }
  ];

  window.HANZI_DATA = [
    // ==================== 1. DASAR (12) ====================
    {
      id: 'yi',
      hanzi: '一',
      pinyin: 'yī',
      pinyinPlain: 'yi',
      tone: 1,
      meaning: 'satu',
      category: 'dasar',
      hsk: 1,
      radicals: 'Satu goresan mendatar (横 héng)',
      parts: null,
      mnemonic: 'Satu garis lurus sederhana melambangkan angka satu.',
      example: { hanzi: '一个人', pinyin: 'yí gè rén', meaning: 'satu orang' }
    },
    {
      id: 'er',
      hanzi: '二',
      pinyin: 'èr',
      pinyinPlain: 'er',
      tone: 4,
      meaning: 'dua',
      category: 'dasar',
      hsk: 1,
      radicals: 'Dua garis mendatar bertumpuk',
      parts: null,
      mnemonic: 'Dua garis sejajar melambangkan angka dua; garis atas lebih pendek agar seimbang.',
      example: { hanzi: '二月', pinyin: 'èr yuè', meaning: 'bulan Februari' }
    },
    {
      id: 'san',
      hanzi: '三',
      pinyin: 'sān',
      pinyinPlain: 'san',
      tone: 1,
      meaning: 'tiga',
      category: 'dasar',
      hsk: 1,
      radicals: 'Tiga garis mendatar bertumpuk',
      parts: null,
      mnemonic: 'Tiga garis bertingkat: langit, manusia, dan bumi menjadi angka tiga.',
      example: { hanzi: '三天', pinyin: 'sān tiān', meaning: 'tiga hari' }
    },
    {
      id: 'si',
      hanzi: '四',
      pinyin: 'sì',
      pinyinPlain: 'si',
      tone: 4,
      meaning: 'empat',
      category: 'dasar',
      hsk: 1,
      radicals: '囗 (kotak batas) + 儿 (kaki di dalam)',
      parts: null,
      mnemonic: 'Bayangkan sebuah jendela berbingkai kotak dengan tirai terbelah dua di tengah—empat sisi.',
      example: { hanzi: '四个', pinyin: 'sì gè', meaning: 'empat buah' }
    },
    {
      id: 'wu',
      hanzi: '五',
      pinyin: 'wǔ',
      pinyinPlain: 'wu',
      tone: 3,
      meaning: 'lima',
      category: 'dasar',
      hsk: 1,
      radicals: 'Bentuk rangka menyilang di antara dua garis',
      parts: null,
      mnemonic: 'Garis atas dan bawah seperti bingkai dengan sudut menyilang membentuk angka 5.',
      example: { hanzi: '五点', pinyin: 'wǔ diǎn', meaning: 'jam lima' }
    },
    {
      id: 'liu',
      hanzi: '六',
      pinyin: 'liù',
      pinyinPlain: 'liu',
      tone: 4,
      meaning: 'enam',
      category: 'dasar',
      hsk: 1,
      radicals: '亠 (atap) + 八 (kaki terbuka)',
      parts: null,
      mnemonic: 'Seperti orang bertopi dengan dua tangan terbuka lebar merayakan angka enam.',
      example: { hanzi: '六岁', pinyin: 'liù suì', meaning: 'enam tahun' }
    },
    {
      id: 'qi',
      hanzi: '七',
      pinyin: 'qī',
      pinyinPlain: 'qi',
      tone: 1,
      meaning: 'tujuh',
      category: 'dasar',
      hsk: 1,
      radicals: 'Satu garis mendatar dipotong kail melengkung',
      parts: null,
      mnemonic: 'Jika diputar terbalik, bentuknya mirip angka 7 yang melengkung di bawah.',
      example: { hanzi: '七月', pinyin: 'qī yuè', meaning: 'bulan Juli' }
    },
    {
      id: 'ba',
      hanzi: '八',
      pinyin: 'bā',
      pinyinPlain: 'ba',
      tone: 1,
      meaning: 'delapan',
      category: 'dasar',
      hsk: 1,
      radicals: 'Dua goresan miring memisah ke kiri dan kanan',
      parts: null,
      mnemonic: 'Dua garis terbuka menyerupai kumis atau jalan bercabang—angka keberuntungan delapan.',
      example: { hanzi: '八点', pinyin: 'bā diǎn', meaning: 'jam delapan' }
    },
    {
      id: 'jiu',
      hanzi: '九',
      pinyin: 'jiǔ',
      pinyinPlain: 'jiu',
      tone: 3,
      meaning: 'sembilan',
      category: 'dasar',
      hsk: 1,
      radicals: 'Goresan melengkung berkait melintang',
      parts: null,
      mnemonic: 'Seperti lengan yang menekuk memamerkan otot hingga sembilan kali.',
      example: { hanzi: '九月', pinyin: 'jiǔ yuè', meaning: 'bulan September' }
    },
    {
      id: 'shi',
      hanzi: '十',
      pinyin: 'shí',
      pinyinPlain: 'shi',
      tone: 2,
      meaning: 'sepuluh',
      category: 'dasar',
      hsk: 1,
      radicals: 'Dua garis tegak dan mendatar berpotongan',
      parts: null,
      mnemonic: 'Tanda tambah (+) menandakan hitungan penuh satu puluhan (sepuluh).',
      example: { hanzi: '十块', pinyin: 'shí kuài', meaning: 'sepuluh yuan' }
    },
    {
      id: 'da',
      hanzi: '大',
      pinyin: 'dà',
      pinyinPlain: 'da',
      tone: 4,
      meaning: 'besar',
      category: 'dasar',
      hsk: 1,
      radicals: 'Piktogram orang merentangkan tangan',
      parts: null,
      mnemonic: 'Orang (人) merentangkan kedua tangannya selebar mungkin untuk menunjukkan sesuatu yang besar.',
      example: { hanzi: '大家', pinyin: 'dàjiā', meaning: 'semua orang' }
    },
    {
      id: 'xiao',
      hanzi: '小',
      pinyin: 'xiǎo',
      pinyinPlain: 'xiao',
      tone: 3,
      meaning: 'kecil',
      category: 'dasar',
      hsk: 1,
      radicals: 'Garis tengah diapit dua titik kecil',
      parts: null,
      mnemonic: 'Sesuatu yang dipotong-potong menjadi butiran mungil di kiri dan kanan—kecil.',
      example: { hanzi: '小心', pinyin: 'xiǎoxīn', meaning: 'hati-hati' }
    },

    // ==================== 2. ALAM & UNSUR (12) ====================
    {
      id: 'ri',
      hanzi: '日',
      pinyin: 'rì',
      pinyinPlain: 'ri',
      tone: 4,
      meaning: 'matahari / hari',
      category: 'alam',
      hsk: 1,
      radicals: 'Piktogram cakram matahari',
      parts: null,
      mnemonic: 'Dahulu berbentuk bulat dengan titik di tengah; kini berbentuk jendela kotak bercahaya.',
      example: { hanzi: '生日', pinyin: 'shēngrì', meaning: 'hari ulang tahun' }
    },
    {
      id: 'yue',
      hanzi: '月',
      pinyin: 'yuè',
      pinyinPlain: 'yue',
      tone: 4,
      meaning: 'bulan',
      category: 'alam',
      hsk: 1,
      radicals: 'Piktogram bulan sabit',
      parts: null,
      mnemonic: 'Lengkungan tegak dengan dua garis di dalam menyerupai bulan sabit di langit malam.',
      example: { hanzi: '月亮', pinyin: 'yuèliang', meaning: 'bulan di langit' }
    },
    {
      id: 'shan',
      hanzi: '山',
      pinyin: 'shān',
      pinyinPlain: 'shan',
      tone: 1,
      meaning: 'gunung',
      category: 'alam',
      hsk: 1,
      radicals: 'Piktogram tiga puncak gunung',
      parts: null,
      mnemonic: 'Tiga garis tegak dengan puncak tertinggi di tengah persis gambar pegunungan.',
      example: { hanzi: '爬山', pinyin: 'pá shān', meaning: 'mendaki gunung' }
    },
    {
      id: 'shui',
      hanzi: '水',
      pinyin: 'shuǐ',
      pinyinPlain: 'shui',
      tone: 3,
      meaning: 'air',
      category: 'alam',
      hsk: 1,
      radicals: 'Piktogram aliran air bercabang',
      parts: null,
      mnemonic: 'Aliran sungai utama di tengah dengan percikan riak air di sisi kiri dan kanan.',
      example: { hanzi: '喝水', pinyin: 'hē shuǐ', meaning: 'minum air' }
    },
    {
      id: 'huo',
      hanzi: '火',
      pinyin: 'huǒ',
      pinyinPlain: 'huo',
      tone: 3,
      meaning: 'api',
      category: 'alam',
      hsk: 1,
      radicals: 'Piktogram lidah api menyala',
      parts: null,
      mnemonic: 'Seperti orang (人) yang dikelilingi percikan bara di kiri dan kanan—kobaran api.',
      example: { hanzi: '火车', pinyin: 'huǒchē', meaning: 'kereta api' }
    },
    {
      id: 'mu',
      hanzi: '木',
      pinyin: 'mù',
      pinyinPlain: 'mu',
      tone: 4,
      meaning: 'pohon / kayu',
      category: 'alam',
      hsk: 1,
      radicals: 'Piktogram batang, dahan, dan akar pohon',
      parts: null,
      mnemonic: 'Batang tegak di tengah, dahan mendatar di atas, dan akar menyebar ke bawah.',
      example: { hanzi: '木头', pinyin: 'mùtou', meaning: 'kayu' }
    },
    {
      id: 'tu',
      hanzi: '土',
      pinyin: 'tǔ',
      pinyinPlain: 'tu',
      tone: 3,
      meaning: 'tanah',
      category: 'alam',
      hsk: 1,
      radicals: 'Piktogram gundukan tanah di atas permukaan',
      parts: null,
      mnemonic: 'Tunas/salib kecil menancap di atas lapisan tanah dasar yang lebar.',
      example: { hanzi: '土地', pinyin: 'tǔdì', meaning: 'lahan / tanah' }
    },
    {
      id: 'yu',
      hanzi: '雨',
      pinyin: 'yǔ',
      pinyinPlain: 'yu',
      tone: 3,
      meaning: 'hujan',
      category: 'alam',
      hsk: 1,
      radicals: 'Langit mendung dengan empat titik rintik air',
      parts: null,
      mnemonic: 'Garis paling atas adalah langit, di bawahnya jendela awan penuh empat tetes air hujan.',
      example: { hanzi: '下雨', pinyin: 'xià yǔ', meaning: 'turun hujan' }
    },
    {
      id: 'tian',
      hanzi: '天',
      pinyin: 'tiān',
      pinyinPlain: 'tian',
      tone: 1,
      meaning: 'langit / hari',
      category: 'alam',
      hsk: 1,
      radicals: '一 (batas atas) + 大 (orang besar)',
      parts: null,
      mnemonic: 'Sesuatu yang terbentang tepat di atas kepala manusia besar (大) adalah langit.',
      example: { hanzi: '今天', pinyin: 'jīntiān', meaning: 'hari ini' }
    },
    {
      id: 'ming',
      hanzi: '明',
      pinyin: 'míng',
      pinyinPlain: 'ming',
      tone: 2,
      meaning: 'terang / cerah',
      category: 'alam',
      hsk: 1,
      radicals: '日 (matahari) + 月 (bulan)',
      parts: [
        { char: '日', label: 'matahari' },
        { char: '月', label: 'bulan' }
      ],
      mnemonic: 'Matahari (日) dan bulan (月) bersinar bersama—pasti sangat terang benderang.',
      example: { hanzi: '明天', pinyin: 'míngtiān', meaning: 'besok' }
    },
    {
      id: 'lin',
      hanzi: '林',
      pinyin: 'lín',
      pinyinPlain: 'lin',
      tone: 2,
      meaning: 'hutan',
      category: 'alam',
      hsk: 2,
      radicals: '木 (pohon) + 木 (pohon)',
      parts: [
        { char: '木', label: 'pohon' },
        { char: '木', label: 'pohon' }
      ],
      mnemonic: 'Dua pohon (木) berdiri berdampingan membentuk hutan rimbun.',
      example: { hanzi: '树林', pinyin: 'shùlín', meaning: 'hutan pepohonan' }
    },
    {
      id: 'qing',
      hanzi: '晴',
      pinyin: 'qíng',
      pinyinPlain: 'qing',
      tone: 2,
      meaning: 'cuaca cerah',
      category: 'alam',
      hsk: 1,
      radicals: '日 (matahari) + 青 (biru cerah)',
      parts: [
        { char: '日', label: 'matahari' },
        { char: '青', label: 'biru jernih' }
      ],
      mnemonic: 'Matahari (日) bersinar di langit biru jernih (青), tanda cuaca cerah.',
      example: { hanzi: '晴天', pinyin: 'qíngtiān', meaning: 'hari yang cerah' }
    },

    // ==================== 3. ORANG & KELUARGA (12) ====================
    {
      id: 'ren',
      hanzi: '人',
      pinyin: 'rén',
      pinyinPlain: 'ren',
      tone: 2,
      meaning: 'orang / manusia',
      category: 'orang',
      hsk: 1,
      radicals: 'Piktogram dua kaki manusia berjalan',
      parts: null,
      mnemonic: 'Dua goresan miring saling bersandar bagaikan manusia berjalan dengan dua kaki.',
      example: { hanzi: '中国人', pinyin: 'Zhōngguórén', meaning: 'orang Tiongkok' }
    },
    {
      id: 'kou',
      hanzi: '口',
      pinyin: 'kǒu',
      pinyinPlain: 'kou',
      tone: 3,
      meaning: 'mulut',
      category: 'orang',
      hsk: 1,
      radicals: 'Piktogram mulut terbuka',
      parts: null,
      mnemonic: 'Bentuk kotak sederhana menyerupai mulut yang terbuka saat berbicara atau makan.',
      example: { hanzi: '入口', pinyin: 'rùkǒu', meaning: 'pintu masuk' }
    },
    {
      id: 'shou',
      hanzi: '手',
      pinyin: 'shǒu',
      pinyinPlain: 'shou',
      tone: 3,
      meaning: 'tangan',
      category: 'orang',
      hsk: 1,
      radicals: 'Piktogram telapak dan jari tangan',
      parts: null,
      mnemonic: 'Garis melengkung di tengah sebagai pergelangan tangan dengan jari-jari terentang.',
      example: { hanzi: '手机', pinyin: 'shǒujī', meaning: 'ponsel' }
    },
    {
      id: 'mu-eye',
      hanzi: '目',
      pinyin: 'mù',
      pinyinPlain: 'mu',
      tone: 4,
      meaning: 'mata',
      category: 'orang',
      hsk: 2,
      radicals: 'Piktogram bola mata diputar tegak',
      parts: null,
      mnemonic: 'Mirip 日 (matahari), tetapi lebih ramping dengan dua garis di dalam seperti kelopak dan pupil mata.',
      example: { hanzi: '目前', pinyin: 'mùqián', meaning: 'saat ini' }
    },
    {
      id: 'xin',
      hanzi: '心',
      pinyin: 'xīn',
      pinyinPlain: 'xin',
      tone: 1,
      meaning: 'hati / jantung',
      category: 'orang',
      hsk: 1,
      radicals: 'Piktogram jantung dan biliknya',
      parts: null,
      mnemonic: 'Mangkuk melengkung berisi tiga titik detak yang melambangkan jantung dan perasaan.',
      example: { hanzi: '开心', pinyin: 'kāixīn', meaning: 'senang hati' }
    },
    {
      id: 'nu',
      hanzi: '女',
      pinyin: 'nǚ',
      pinyinPlain: 'nv',
      tone: 3,
      meaning: 'perempuan',
      category: 'orang',
      hsk: 1,
      radicals: 'Piktogram sosok perempuan anggun',
      parts: null,
      mnemonic: 'Sosok yang duduk anggun dengan tangan menyilang dan bahu lebar.',
      example: { hanzi: '女儿', pinyin: 'nǚ’ér', meaning: 'anak perempuan' }
    },
    {
      id: 'zi',
      hanzi: '子',
      pinyin: 'zǐ',
      pinyinPlain: 'zi',
      tone: 3,
      meaning: 'anak',
      category: 'orang',
      hsk: 1,
      radicals: 'Piktogram bayi dibedong',
      parts: null,
      mnemonic: 'Kepala bulat di atas dengan kedua tangan merentang di dalam bedong bayi.',
      example: { hanzi: '儿子', pinyin: 'érzi', meaning: 'anak laki-laki' }
    },
    {
      id: 'hao',
      hanzi: '好',
      pinyin: 'hǎo',
      pinyinPlain: 'hao',
      tone: 3,
      meaning: 'baik / bagus',
      category: 'orang',
      hsk: 1,
      radicals: '女 (perempuan) + 子 (anak)',
      parts: [
        { char: '女', label: 'ibu/perempuan' },
        { char: '子', label: 'anak' }
      ],
      mnemonic: 'Seorang ibu (女) memeluk anaknya (子)—gambaran hal yang paling baik dan hangat.',
      example: { hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'halo' }
    },
    {
      id: 'ma',
      hanzi: '妈',
      pinyin: 'mā',
      pinyinPlain: 'ma',
      tone: 1,
      meaning: 'ibu',
      category: 'orang',
      hsk: 1,
      radicals: '女 (perempuan) + 马 (kuda / bunyi ma)',
      parts: [
        { char: '女', label: 'perempuan' },
        { char: '马', label: 'bunyi ma' }
      ],
      mnemonic: 'Radikal perempuan (女) digabung petunjuk bunyi kuda (马, mǎ) menjadi ibu (mā).',
      example: { hanzi: '妈妈', pinyin: 'māma', meaning: 'mama / ibu' }
    },
    {
      id: 'jie',
      hanzi: '姐',
      pinyin: 'jiě',
      pinyinPlain: 'jie',
      tone: 3,
      meaning: 'kakak perempuan',
      category: 'orang',
      hsk: 1,
      radicals: '女 (perempuan) + 且 (bertingkat / selain)',
      parts: [
        { char: '女', label: 'perempuan' },
        { char: '且', label: 'tingkatan/bunyi' }
      ],
      mnemonic: 'Perempuan (女) yang tingkatannya lebih tua di rumah (且) adalah kakak perempuan.',
      example: { hanzi: '姐姐', pinyin: 'jiějie', meaning: 'kakak perempuan' }
    },
    {
      id: 'peng',
      hanzi: '朋',
      pinyin: 'péng',
      pinyinPlain: 'peng',
      tone: 2,
      meaning: 'teman',
      category: 'orang',
      hsk: 1,
      radicals: '月 (bulan) + 月 (bulan)',
      parts: [
        { char: '月', label: 'bulan' },
        { char: '月', label: 'bulan' }
      ],
      mnemonic: 'Dua bulan (月) bersinar berdampingan setara—itulah arti teman sejati.',
      example: { hanzi: '朋友', pinyin: 'péngyou', meaning: 'teman / sahabat' }
    },
    {
      id: 'nan',
      hanzi: '男',
      pinyin: 'nán',
      pinyinPlain: 'nan',
      tone: 2,
      meaning: 'laki-laki',
      category: 'orang',
      hsk: 2,
      radicals: '田 (sawah) + 力 (tenaga)',
      parts: [
        { char: '田', label: 'sawah' },
        { char: '力', label: 'tenaga' }
      ],
      mnemonic: 'Mengeluarkan tenaga (力) bekerja di ladang sawah (田) menggambarkan kaum laki-laki.',
      example: { hanzi: '男人', pinyin: 'nánrén', meaning: 'pria / laki-laki' }
    },

    // ==================== 4. KATA KERJA HARIAN (12) ====================
    {
      id: 'kan',
      hanzi: '看',
      pinyin: 'kàn',
      pinyinPlain: 'kan',
      tone: 4,
      meaning: 'melihat / menonton',
      category: 'aksi',
      hsk: 1,
      radicals: '手 (tangan di atas) + 目 (mata)',
      parts: [
        { char: '手', label: 'tangan' },
        { char: '目', label: 'mata' }
      ],
      mnemonic: 'Menaruh tangan (手) di atas mata (目) untuk menaungi silau matahari saat melihat jauh.',
      example: { hanzi: '看书', pinyin: 'kàn shū', meaning: 'membaca buku' }
    },
    {
      id: 'ting',
      hanzi: '听',
      pinyin: 'tīng',
      pinyinPlain: 'ting',
      tone: 1,
      meaning: 'mendengar',
      category: 'aksi',
      hsk: 1,
      radicals: '口 (mulut) + 斤 (kapak / bunyi)',
      parts: [
        { char: '口', label: 'mulut' },
        { char: '斤', label: 'bunyi/kapak' }
      ],
      mnemonic: 'Mulut (口) berucap keras seperti bunyi tebasan kapak (斤), lalu telinga kita mendengar.',
      example: { hanzi: '听音乐', pinyin: 'tīng yīnyuè', meaning: 'mendengarkan musik' }
    },
    {
      id: 'shuo',
      hanzi: '说',
      pinyin: 'shuō',
      pinyinPlain: 'shuo',
      tone: 1,
      meaning: 'berbicara',
      category: 'aksi',
      hsk: 1,
      radicals: '讠 (ucapan) + 兑 (tukar/lancar)',
      parts: [
        { char: '讠', label: 'ucapan' },
        { char: '兑', label: 'lancar/tukar' }
      ],
      mnemonic: 'Kata-kata (讠) yang meluncur lancar saling bertukar (兑) berarti berbicara.',
      example: { hanzi: '说话', pinyin: 'shuōhuà', meaning: 'berbicara' }
    },
    {
      id: 'chi',
      hanzi: '吃',
      pinyin: 'chī',
      pinyinPlain: 'chi',
      tone: 1,
      meaning: 'makan',
      category: 'aksi',
      hsk: 1,
      radicals: '口 (mulut) + 乞 (meminta)',
      parts: [
        { char: '口', label: 'mulut' },
        { char: '乞', label: 'meminta' }
      ],
      mnemonic: 'Mulut (口) yang terus meminta (乞) asupan makanan—makan.',
      example: { hanzi: '吃饭', pinyin: 'chīfàn', meaning: 'makan nasi' }
    },
    {
      id: 'he',
      hanzi: '喝',
      pinyin: 'hē',
      pinyinPlain: 'he',
      tone: 1,
      meaning: 'minum',
      category: 'aksi',
      hsk: 1,
      radicals: '口 (mulut) + 曷 (haus/mengapa)',
      parts: [
        { char: '口', label: 'mulut' },
        { char: '曷', label: 'tenggorokan' }
      ],
      mnemonic: 'Mulut (口) terbuka menyegarkan tenggorokan yang kering dengan minum.',
      example: { hanzi: '喝茶', pinyin: 'hē chá', meaning: 'minum teh' }
    },
    {
      id: 'xiu',
      hanzi: '休',
      pinyin: 'xiū',
      pinyinPlain: 'xiu',
      tone: 1,
      meaning: 'beristirahat',
      category: 'aksi',
      hsk: 2,
      radicals: '亻 (orang) + 木 (pohon)',
      parts: [
        { char: '亻', label: 'orang' },
        { char: '木', label: 'pohon' }
      ],
      mnemonic: 'Seseorang (亻) bersandar di bawah pohon rindang (木) untuk beristirahat.',
      example: { hanzi: '休息', pinyin: 'xiūxi', meaning: 'beristirahat' }
    },
    {
      id: 'zou',
      hanzi: '走',
      pinyin: 'zǒu',
      pinyinPlain: 'zou',
      tone: 3,
      meaning: 'berjalan / pergi',
      category: 'aksi',
      hsk: 2,
      radicals: '土 (tanah) + 止 (kaki melangkah)',
      parts: null,
      mnemonic: 'Kaki yang mengayun cepat di atas tanah (土)—berjalan.',
      example: { hanzi: '走路', pinyin: 'zǒulù', meaning: 'berjalan kaki' }
    },
    {
      id: 'lai',
      hanzi: '来',
      pinyin: 'lái',
      pinyinPlain: 'lai',
      tone: 2,
      meaning: 'datang',
      category: 'aksi',
      hsk: 1,
      radicals: 'Piktogram bulir gandum hadiah dari luar',
      parts: null,
      mnemonic: 'Seperti pohon gandum berbuah lebat (米 di atas 土) yang datang membawa panen.',
      example: { hanzi: '过来', pinyin: 'guòlai', meaning: 'datang ke sini' }
    },
    {
      id: 'qu',
      hanzi: '去',
      pinyin: 'qù',
      pinyinPlain: 'qu',
      tone: 4,
      meaning: 'pergi keluar',
      category: 'aksi',
      hsk: 1,
      radicals: '土 (tanah) + 厶 (sosok bergerak)',
      parts: null,
      mnemonic: 'Seseorang meninggalkan tempat duduk di tanah (土) untuk pergi.',
      example: { hanzi: '去学校', pinyin: 'qù xuéxiào', meaning: 'pergi ke sekolah' }
    },
    {
      id: 'xue',
      hanzi: '学',
      pinyin: 'xué',
      pinyinPlain: 'xue',
      tone: 2,
      meaning: 'belajar',
      category: 'aksi',
      hsk: 1,
      radicals: 'Tiga titik tangan/ilmu + 冖 (atap) + 子 (anak)',
      parts: null,
      mnemonic: 'Anak (子) di bawah atap sekolah menyerap percikan ilmu dari atas.',
      example: { hanzi: '学习', pinyin: 'xuéxí', meaning: 'belajar' }
    },
    {
      id: 'wen',
      hanzi: '问',
      pinyin: 'wèn',
      pinyinPlain: 'wen',
      tone: 4,
      meaning: 'bertanya',
      category: 'aksi',
      hsk: 2,
      radicals: '门 (pintu) + 口 (mulut)',
      parts: [
        { char: '门', label: 'pintu' },
        { char: '口', label: 'mulut' }
      ],
      mnemonic: 'Membuka mulut (口) di depan pintu (门) untuk menanyakan alamat atau kabar.',
      example: { hanzi: '请问', pinyin: 'qǐngwèn', meaning: 'permisi tanya' }
    },
    {
      id: 'shan-flash',
      hanzi: '闪',
      pinyin: 'shǎn',
      pinyinPlain: 'shan',
      tone: 3,
      meaning: 'berkilat / menghindar',
      category: 'aksi',
      hsk: 2,
      radicals: '门 (pintu) + 人 (orang)',
      parts: [
        { char: '门', label: 'pintu' },
        { char: '人', label: 'orang' }
      ],
      mnemonic: 'Seseorang (人) melintas sekejap di balik pintu (门) secepat kilat.',
      example: { hanzi: '闪电', pinyin: 'shǎndiàn', meaning: 'kilat / petir' }
    },

    // ==================== 5. WAKTU & TEMPAT (12) ====================
    {
      id: 'jin',
      hanzi: '今',
      pinyin: 'jīn',
      pinyinPlain: 'jin',
      tone: 1,
      meaning: 'sekarang / hari ini',
      category: 'waktu',
      hsk: 1,
      radicals: '人 (atap penutup) + kait momen saat ini',
      parts: null,
      mnemonic: 'Atap waktu yang menaungi momen yang sedang terjadi tepat sekarang.',
      example: { hanzi: '今年', pinyin: 'jīnnián', meaning: 'tahun ini' }
    },
    {
      id: 'zao',
      hanzi: '早',
      pinyin: 'zǎo',
      pinyinPlain: 'zao',
      tone: 3,
      meaning: 'pagi / awal',
      category: 'waktu',
      hsk: 2,
      radicals: '日 (matahari) + 十 (puncak pohon/tiang)',
      parts: [
        { char: '日', label: 'matahari' },
        { char: '十', label: 'pucuk/tiang' }
      ],
      mnemonic: 'Matahari (日) baru saja muncul setinggi pucuk tiang (十)—waktu pagi.',
      example: { hanzi: '早上好', pinyin: 'zǎoshang hǎo', meaning: 'selamat pagi' }
    },
    {
      id: 'wan',
      hanzi: '晚',
      pinyin: 'wǎn',
      pinyinPlain: 'wan',
      tone: 3,
      meaning: 'malam / terlambat',
      category: 'waktu',
      hsk: 2,
      radicals: '日 (matahari) + 免 (terlepas/hilang)',
      parts: null,
      mnemonic: 'Ketika matahari (日) mulai menghilang (免) dari ufuk barat, tibalah malam.',
      example: { hanzi: '晚上', pinyin: 'wǎnshang', meaning: 'malam hari' }
    },
    {
      id: 'nian',
      hanzi: '年',
      pinyin: 'nián',
      pinyinPlain: 'nian',
      tone: 2,
      meaning: 'tahun',
      category: 'waktu',
      hsk: 1,
      radicals: 'Piktogram panen gandum tahunan',
      parts: null,
      mnemonic: 'Dahulu berarti panen padi sekali setahun; garis-garis bertingkat seperti kalender tahunan.',
      example: { hanzi: '新年', pinyin: 'xīnnián', meaning: 'tahun baru' }
    },
    {
      id: 'shi-time',
      hanzi: '时',
      pinyin: 'shí',
      pinyinPlain: 'shi',
      tone: 2,
      meaning: 'waktu / jam',
      category: 'waktu',
      hsk: 1,
      radicals: '日 (matahari) + 寸 (ukuran inci)',
      parts: [
        { char: '日', label: 'matahari' },
        { char: '寸', label: 'ukuran' }
      ],
      mnemonic: 'Mengukur pergerakan bayangan matahari (日) per inci (寸) adalah cara mengukur waktu.',
      example: { hanzi: '时候', pinyin: 'shíhou', meaning: 'saat / waktu' }
    },
    {
      id: 'shang',
      hanzi: '上',
      pinyin: 'shàng',
      pinyinPlain: 'shang',
      tone: 4,
      meaning: 'atas / naik',
      category: 'waktu',
      hsk: 1,
      radicals: 'Garis dasar + penunjuk mengarah ke atas',
      parts: null,
      mnemonic: 'Batang berdiri menunjuk ke langit di atas garis dasar—atas.',
      example: { hanzi: '上班', pinyin: 'shàngbān', meaning: 'masuk kerja' }
    },
    {
      id: 'xia',
      hanzi: '下',
      pinyin: 'xià',
      pinyinPlain: 'xia',
      tone: 4,
      meaning: 'bawah / turun',
      category: 'waktu',
      hsk: 1,
      radicals: 'Garis atas + penunjuk mengarah ke bawah',
      parts: null,
      mnemonic: 'Kebalikan 上: garis menggantung menunjuk ke bawah lantai.',
      example: { hanzi: '下午', pinyin: 'xiàwǔ', meaning: 'sore hari' }
    },
    {
      id: 'zhong',
      hanzi: '中',
      pinyin: 'zhōng',
      pinyinPlain: 'zhong',
      tone: 1,
      meaning: 'tengah',
      category: 'waktu',
      hsk: 1,
      radicals: 'Kotak sasaran ditembus garis tepat di tengah',
      parts: null,
      mnemonic: 'Anak panah menancap persis di tengah-tengah sasaran kotak.',
      example: { hanzi: '中午', pinyin: 'zhōngwǔ', meaning: 'tengah hari / siang' }
    },
    {
      id: 'guo',
      hanzi: '国',
      pinyin: 'guó',
      pinyinPlain: 'guo',
      tone: 2,
      meaning: 'negara',
      category: 'waktu',
      hsk: 1,
      radicals: '囗 (perbatasan wilayah) + 玉 (batu giok berharga)',
      parts: null,
      mnemonic: 'Batu giok berharga (玉) yang dijaga di dalam tembok perbatasan (囗)—negara.',
      example: { hanzi: '中国', pinyin: 'Zhōngguó', meaning: 'Tiongkok' }
    },
    {
      id: 'jia',
      hanzi: '家',
      pinyin: 'jiā',
      pinyinPlain: 'jia',
      tone: 1,
      meaning: 'rumah / keluarga',
      category: 'waktu',
      hsk: 1,
      radicals: '宀 (atap) + 豕 (babi ternak)',
      parts: [
        { char: '宀', label: 'atap' },
        { char: '豕', label: 'ternak babi' }
      ],
      mnemonic: 'Zaman dulu, punya atap rumah (宀) dengan hewan ternak (豕) di bawahnya berarti rumah tangga mapan.',
      example: { hanzi: '回家', pinyin: 'huí jiā', meaning: 'pulang ke rumah' }
    },
    {
      id: 'men',
      hanzi: '门',
      pinyin: 'mén',
      pinyinPlain: 'men',
      tone: 2,
      meaning: 'pintu',
      category: 'waktu',
      hsk: 2,
      radicals: 'Piktogram daun pintu ganda',
      parts: null,
      mnemonic: 'Bingkai pintu salun koboi atau pintu gerbang dua sisi.',
      example: { hanzi: '开门', pinyin: 'kāimén', meaning: 'membuka pintu' }
    },
    {
      id: 'xiao-school',
      hanzi: '校',
      pinyin: 'xiào',
      pinyinPlain: 'xiao',
      tone: 4,
      meaning: 'sekolah',
      category: 'waktu',
      hsk: 1,
      radicals: '木 (kayu bangunan) + 交 (bertemu/berinteraksi)',
      parts: [
        { char: '木', label: 'bangunan kayu' },
        { char: '交', label: 'berinteraksi' }
      ],
      mnemonic: 'Bangunan kayu (木) tempat murid dan guru saling berinteraksi (交) adalah sekolah.',
      example: { hanzi: '学校', pinyin: 'xuéxiào', meaning: 'sekolah' }
    },

    // ==================== 6. SIFAT & PERASAAN (12) ====================
    {
      id: 'duo',
      hanzi: '多',
      pinyin: 'duō',
      pinyinPlain: 'duo',
      tone: 1,
      meaning: 'banyak',
      category: 'sifat',
      hsk: 1,
      radicals: '夕 (senja) + 夕 (senja)',
      parts: null,
      mnemonic: 'Dua porsi daging/malam bertumpuk satu di atas yang lain—jumlahnya banyak.',
      example: { hanzi: '很多', pinyin: 'hěn duō', meaning: 'sangat banyak' }
    },
    {
      id: 'shao',
      hanzi: '少',
      pinyin: 'shǎo',
      pinyinPlain: 'shao',
      tone: 3,
      meaning: 'sedikit',
      category: 'sifat',
      hsk: 1,
      radicals: '小 (kecil) + garis miring pemotong',
      parts: null,
      mnemonic: 'Sudah kecil (小), masih dipotong miring lagi—jadinya tinggal sedikit.',
      example: { hanzi: '多少', pinyin: 'duōshao', meaning: 'berapa banyak' }
    },
    {
      id: 'gao',
      hanzi: '高',
      pinyin: 'gāo',
      pinyinPlain: 'gao',
      tone: 1,
      meaning: 'tinggi',
      category: 'sifat',
      hsk: 1,
      radicals: 'Piktogram menara bertingkat',
      parts: null,
      mnemonic: 'Menara beratap lancip dengan jendela atas dan gerbang tinggi di bawah.',
      example: { hanzi: '高兴', pinyin: 'gāoxìng', meaning: 'gembira' }
    },
    {
      id: 'xin-new',
      hanzi: '新',
      pinyin: 'xīn',
      pinyinPlain: 'xin',
      tone: 1,
      meaning: 'baru',
      category: 'sifat',
      hsk: 2,
      radicals: '立/木 (kayu tegak) + 斤 (kapak)',
      parts: null,
      mnemonic: 'Kayu segar yang baru saja ditebang dengan kapak (斤)—masih baru.',
      example: { hanzi: '新衣服', pinyin: 'xīn yīfu', meaning: 'baju baru' }
    },
    {
      id: 'lao',
      hanzi: '老',
      pinyin: 'lǎo',
      pinyinPlain: 'lao',
      tone: 3,
      meaning: 'tua / senior',
      category: 'sifat',
      hsk: 1,
      radicals: 'Rambut tua + 匕 (tongkat jalan)',
      parts: null,
      mnemonic: 'Orang berambut panjang yang berjalan dibantu tongkat lengkung (匕) sudah tua.',
      example: { hanzi: '老师', pinyin: 'lǎoshī', meaning: 'guru' }
    },
    {
      id: 'kuai',
      hanzi: '快',
      pinyin: 'kuài',
      pinyinPlain: 'kuai',
      tone: 4,
      meaning: 'cepat / gembira',
      category: 'sifat',
      hsk: 2,
      radicals: '忄 (hati) + 夬 (terobosan lancar)',
      parts: [
        { char: '忄', label: 'hati' },
        { char: '夬', label: 'lancar/putus' }
      ],
      mnemonic: 'Hati (忄) yang memutuskan sesuatu dengan tegas dan lancar (夬) bergerak cepat.',
      example: { hanzi: '快乐', pinyin: 'kuàilè', meaning: 'bahagia' }
    },
    {
      id: 'man',
      hanzi: '慢',
      pinyin: 'màn',
      pinyinPlain: 'man',
      tone: 4,
      meaning: 'lambat',
      category: 'sifat',
      hsk: 2,
      radicals: '忄 (hati) + 曼 (panjang berlarut)',
      parts: null,
      mnemonic: 'Hati (忄) yang menunda panjang dan santai (曼) bergerak lambat.',
      example: { hanzi: '慢慢走', pinyin: 'mànmàn zǒu', meaning: 'jalan pelan-pelan' }
    },
    {
      id: 'mang',
      hanzi: '忙',
      pinyin: 'máng',
      pinyinPlain: 'mang',
      tone: 2,
      meaning: 'sibuk',
      category: 'sifat',
      hsk: 2,
      radicals: '忄 (hati) + 亡 (hilang/berlari)',
      parts: [
        { char: '忄', label: 'hati' },
        { char: '亡', label: 'hilang' }
      ],
      mnemonic: 'Saking sibuknya sampai merasa hati dan pikiran (忄) hampir hilang (亡)!',
      example: { hanzi: '很忙', pinyin: 'hěn máng', meaning: 'sangat sibuk' }
    },
    {
      id: 'pa',
      hanzi: '怕',
      pinyin: 'pà',
      pinyinPlain: 'pa',
      tone: 4,
      meaning: 'takut',
      category: 'sifat',
      hsk: 2,
      radicals: '忄 (hati) + 白 (putih/pucat)',
      parts: [
        { char: '忄', label: 'hati' },
        { char: '白', label: 'pucat/putih' }
      ],
      mnemonic: 'Hati (忄) berdebar dan wajah menjadi pucat putih (白) karena takut.',
      example: { hanzi: '不怕', pinyin: 'bú pà', meaning: 'tidak takut' }
    },
    {
      id: 'an',
      hanzi: '安',
      pinyin: 'ān',
      pinyinPlain: 'an',
      tone: 1,
      meaning: 'aman / tenang',
      category: 'sifat',
      hsk: 2,
      radicals: '宀 (atap) + 女 (perempuan)',
      parts: [
        { char: '宀', label: 'atap' },
        { char: '女', label: 'perempuan' }
      ],
      mnemonic: 'Ada ibu atau perempuan (女) tenang di bawah atap rumah (宀)—suasana terasa aman dan damai.',
      example: { hanzi: '安全', pinyin: 'ānquán', meaning: 'aman / keselamatan' }
    },
    {
      id: 'jian',
      hanzi: '尖',
      pinyin: 'jiān',
      pinyinPlain: 'jian',
      tone: 1,
      meaning: 'runcing / tajam',
      category: 'sifat',
      hsk: 2,
      radicals: '小 (kecil di atas) + 大 (besar di bawah)',
      parts: [
        { char: '小', label: 'kecil' },
        { char: '大', label: 'besar' }
      ],
      mnemonic: 'Bentuk yang kecil (小) di bagian atas dan lebar besar (大) di bawah pasti ujungnya runcing.',
      example: { hanzi: '笔尖', pinyin: 'bǐjiān', meaning: 'ujung pena' }
    },
    {
      id: 'wai',
      hanzi: '歪',
      pinyin: 'wāi',
      pinyinPlain: 'wai',
      tone: 1,
      meaning: 'miring / bengkok',
      category: 'sifat',
      hsk: 2,
      radicals: '不 (tidak) + 正 (lurus/benar)',
      parts: [
        { char: '不', label: 'tidak' },
        { char: '正', label: 'lurus' }
      ],
      mnemonic: 'Sesuatu yang tidak (不) lurus (正) berarti miring atau bengkok!',
      example: { hanzi: '歪了', pinyin: 'wāi le', meaning: 'sudah miring' }
    },

    // ==================== 7. MAKANAN & ALAM SEKITAR (12) ====================
    {
      id: 'mi',
      hanzi: '米',
      pinyin: 'mǐ',
      pinyinPlain: 'mi',
      tone: 3,
      meaning: 'beras',
      category: 'benda',
      hsk: 1,
      radicals: 'Piktogram butiran beras menyebar',
      parts: null,
      mnemonic: 'Seperti tanda silang kayu (木) dengan empat butir beras putih di keempat sudutnya.',
      example: { hanzi: '米饭', pinyin: 'mǐfàn', meaning: 'nasi putih' }
    },
    {
      id: 'cha',
      hanzi: '茶',
      pinyin: 'chá',
      pinyinPlain: 'cha',
      tone: 2,
      meaning: 'teh',
      category: 'benda',
      hsk: 1,
      radicals: '艹 (daun) + 人 (orang) + 木 (pohon)',
      parts: null,
      mnemonic: 'Orang (人) berdiri di antara daun herbal (艹) dan pohon (木) memetik daun teh.',
      example: { hanzi: '绿茶', pinyin: 'lǜchá', meaning: 'teh hijau' }
    },
    {
      id: 'cai',
      hanzi: '菜',
      pinyin: 'cài',
      pinyinPlain: 'cai',
      tone: 4,
      meaning: 'sayur / masakan',
      category: 'benda',
      hsk: 1,
      radicals: '艹 (tumbuhan) + 采 (memetik)',
      parts: [
        { char: '艹', label: 'tumbuhan' },
        { char: '采', label: 'memetik' }
      ],
      mnemonic: 'Tumbuhan hijau (艹) yang dipetik segar (采) untuk dimasak menjadi sayur.',
      example: { hanzi: '点菜', pinyin: 'diǎn cài', meaning: 'memesan makanan' }
    },
    {
      id: 'yu-fish',
      hanzi: '鱼',
      pinyin: 'yú',
      pinyinPlain: 'yu',
      tone: 2,
      meaning: 'ikan',
      category: 'benda',
      hsk: 2,
      radicals: 'Kepala ikan + badan bersisik (田) + ekor datar',
      parts: null,
      mnemonic: 'Kepala runcing di atas, badan kotak bersisik (田) di tengah, dan ekor rata di bawah.',
      example: { hanzi: '吃鱼', pinyin: 'chī yú', meaning: 'makan ikan' }
    },
    {
      id: 'xian',
      hanzi: '鲜',
      pinyin: 'xiān',
      pinyinPlain: 'xian',
      tone: 1,
      meaning: 'segar / lezat',
      category: 'benda',
      hsk: 2,
      radicals: '鱼 (ikan) + 羊 (domba)',
      parts: [
        { char: '鱼', label: 'ikan' },
        { char: '羊', label: 'domba' }
      ],
      mnemonic: 'Perpaduan daging ikan (鱼) dan domba (羊) yang baru dimasak menghasilkan rasa sangat segar dan lezat.',
      example: { hanzi: '新鲜', pinyin: 'xīnxiān', meaning: 'segar' }
    },
    {
      id: 'hua',
      hanzi: '花',
      pinyin: 'huā',
      pinyinPlain: 'hua',
      tone: 1,
      meaning: 'bunga',
      category: 'benda',
      hsk: 2,
      radicals: '艹 (tumbuhan) + 化 (berubah)',
      parts: [
        { char: '艹', label: 'tumbuhan' },
        { char: '化', label: 'berubah' }
      ],
      mnemonic: 'Tumbuhan (艹) yang berubah (化) mekar indah menjadi bunga.',
      example: { hanzi: '开花', pinyin: 'kāihuā', meaning: 'berbunga / mekar' }
    },
    {
      id: 'cao',
      hanzi: '草',
      pinyin: 'cǎo',
      pinyinPlain: 'cao',
      tone: 3,
      meaning: 'rumput',
      category: 'benda',
      hsk: 2,
      radicals: '艹 (tumbuhan) + 早 (pagi/bunyi cao)',
      parts: [
        { char: '艹', label: 'tumbuhan' },
        { char: '早', label: 'pagi' }
      ],
      mnemonic: 'Tumbuhan pendek (艹) yang bermandikan embun pagi (早) adalah rumput.',
      example: { hanzi: '草地', pinyin: 'cǎodì', meaning: 'padang rumput' }
    },
    {
      id: 'he-river',
      hanzi: '河',
      pinyin: 'hé',
      pinyinPlain: 'he',
      tone: 2,
      meaning: 'sungai',
      category: 'benda',
      hsk: 2,
      radicals: '氵 (tiga tetes air) + 可 (dapat/bunyi ke)',
      parts: [
        { char: '氵', label: 'air' },
        { char: '可', label: 'dapat/bunyi' }
      ],
      mnemonic: 'Aliran air (氵) besar yang dapat (可) diseberangi perahu adalah sungai.',
      example: { hanzi: '黄河', pinyin: 'Huáng Hé', meaning: 'Sungai Kuning' }
    },
    {
      id: 'hai',
      hanzi: '海',
      pinyin: 'hǎi',
      pinyinPlain: 'hai',
      tone: 3,
      meaning: 'laut',
      category: 'benda',
      hsk: 2,
      radicals: '氵 (air) + 每 (setiap)',
      parts: [
        { char: '氵', label: 'air' },
        { char: '每', label: 'setiap' }
      ],
      mnemonic: 'Tempat berkumpulnya setiap (每) tetes air (氵) dari seluruh sungai—lautan luas.',
      example: { hanzi: '海边', pinyin: 'hǎibiān', meaning: 'tepi pantai / laut' }
    },
    {
      id: 'lei',
      hanzi: '泪',
      pinyin: 'lèi',
      pinyinPlain: 'lei',
      tone: 4,
      meaning: 'air mata',
      category: 'benda',
      hsk: 2,
      radicals: '氵 (air) + 目 (mata)',
      parts: [
        { char: '氵', label: 'air' },
        { char: '目', label: 'mata' }
      ],
      mnemonic: 'Air (氵) yang menetes keluar dari mata (目) tentu saja air mata!',
      example: { hanzi: '眼泪', pinyin: 'yǎnlèi', meaning: 'air mata' }
    },
    {
      id: 'yan',
      hanzi: '炎',
      pinyin: 'yán',
      pinyinPlain: 'yan',
      tone: 2,
      meaning: 'panas terik / radang',
      category: 'benda',
      hsk: 2,
      radicals: '火 (api) + 火 (api)',
      parts: [
        { char: '火', label: 'api' },
        { char: '火', label: 'api' }
      ],
      mnemonic: 'Dua api (火) bertumpuk ke atas menghasilkan hawa panas terik atau peradangan.',
      example: { hanzi: '发炎', pinyin: 'fāyán', meaning: 'meradang / infeksi' }
    },
    {
      id: 'shu',
      hanzi: '书',
      pinyin: 'shū',
      pinyinPlain: 'shu',
      tone: 1,
      meaning: 'buku',
      category: 'benda',
      hsk: 1,
      radicals: 'Rak bertingkat + garis punggung buku + titik pena',
      parts: null,
      mnemonic: 'Tumpukan lembar kertas berjilid rapi dengan satu titik tinta pena di sudut kanan atas.',
      example: { hanzi: '书包', pinyin: 'shūbāo', meaning: 'tas sekolah' }
    },

    // ==================== 8. PERCAKAPAN INTI (12) ====================
    {
      id: 'ni',
      hanzi: '你',
      pinyin: 'nǐ',
      pinyinPlain: 'ni',
      tone: 3,
      meaning: 'kamu',
      category: 'harian',
      hsk: 1,
      radicals: '亻 (orang) + 尔 (engkau)',
      parts: [
        { char: '亻', label: 'orang' },
        { char: '尔', label: 'engkau' }
      ],
      mnemonic: 'Seseorang (亻) yang berdiri tepat di hadapanmu—kamu.',
      example: { hanzi: '你好吗', pinyin: 'nǐ hǎo ma', meaning: 'apa kabar?' }
    },
    {
      id: 'wo',
      hanzi: '我',
      pinyin: 'wǒ',
      pinyinPlain: 'wo',
      tone: 3,
      meaning: 'saya / aku',
      category: 'harian',
      hsk: 1,
      radicals: '手 (tangan) + 戈 (tombak)',
      parts: null,
      mnemonic: 'Sosok yang memegang tombak penjaga untuk membela diri sendiri—saya.',
      example: { hanzi: '我是', pinyin: 'wǒ shì', meaning: 'saya adalah' }
    },
    {
      id: 'ta-he',
      hanzi: '他',
      pinyin: 'tā',
      pinyinPlain: 'ta',
      tone: 1,
      meaning: 'dia (laki-laki)',
      category: 'harian',
      hsk: 1,
      radicals: '亻 (orang) + 也 (juga)',
      parts: [
        { char: '亻', label: 'orang' },
        { char: '也', label: 'juga' }
      ],
      mnemonic: 'Orang (亻) lain yang juga (也) ada di sana—dia (pria/umum).',
      example: { hanzi: '他们', pinyin: 'tāmen', meaning: 'mereka' }
    },
    {
      id: 'ta-she',
      hanzi: '她',
      pinyin: 'tā',
      pinyinPlain: 'ta',
      tone: 1,
      meaning: 'dia (perempuan)',
      category: 'harian',
      hsk: 1,
      radicals: '女 (perempuan) + 也 (juga)',
      parts: [
        { char: '女', label: 'perempuan' },
        { char: '也', label: 'juga' }
      ],
      mnemonic: 'Sama seperti 他, tetapi memakai radikal perempuan (女) untuk dia perempuan.',
      example: { hanzi: '她是我朋友', pinyin: 'tā shì wǒ péngyou', meaning: 'dia teman saya' }
    },
    {
      id: 'shi-be',
      hanzi: '是',
      pinyin: 'shì',
      pinyinPlain: 'shi',
      tone: 4,
      meaning: 'adalah / benar',
      category: 'harian',
      hsk: 1,
      radicals: '日 (matahari/jelas) + 正 (lurus/benar)',
      parts: null,
      mnemonic: 'Di bawah cahaya matahari (日), hal yang lurus benar (正) pasti terungkap apa adanya (adalah).',
      example: { hanzi: '是的', pinyin: 'shì de', meaning: 'ya, benar' }
    },
    {
      id: 'bu',
      hanzi: '不',
      pinyin: 'bù',
      pinyinPlain: 'bu',
      tone: 4,
      meaning: 'tidak / bukan',
      category: 'harian',
      hsk: 1,
      radicals: 'Garis batas atas + akar menolak ke bawah',
      parts: null,
      mnemonic: 'Tunas yang terhalang garis langit di atas sehingga tidak bisa menembus—tidak.',
      example: { hanzi: '不知道', pinyin: 'bù zhīdào', meaning: 'tidak tahu' }
    },
    {
      id: 'you',
      hanzi: '有',
      pinyin: 'yǒu',
      pinyinPlain: 'you',
      tone: 3,
      meaning: 'punya / ada',
      category: 'harian',
      hsk: 1,
      radicals: 'Tangan meraih + 月 (daging/bulan)',
      parts: null,
      mnemonic: 'Tangan yang sedang menggenggam sepotong daging atau bulan (月)—artinya memiliki.',
      example: { hanzi: '有时间', pinyin: 'yǒu shíjiān', meaning: 'ada waktu' }
    },
    {
      id: 'zai',
      hanzi: '在',
      pinyin: 'zài',
      pinyinPlain: 'zai',
      tone: 4,
      meaning: 'berada di / sedang',
      category: 'harian',
      hsk: 1,
      radicals: 'Tunas muncul + 土 (tanah)',
      parts: null,
      mnemonic: 'Tunas yang menancap kuat di atas tanah (土) menandakan keberadaan di suatu tempat.',
      example: { hanzi: '在家', pinyin: 'zài jiā', meaning: 'berada di rumah' }
    },
    {
      id: 'ma-q',
      hanzi: '吗',
      pinyin: 'ma',
      pinyinPlain: 'ma',
      tone: 5,
      meaning: 'apakah (kata tanya)',
      category: 'harian',
      hsk: 1,
      radicals: '口 (mulut) + 马 (kuda / bunyi ma)',
      parts: [
        { char: '口', label: 'mulut' },
        { char: '马', label: 'bunyi ma' }
      ],
      mnemonic: 'Mulut (口) membuka kalimat dengan bunyi "ma" (马) di akhir untuk bertanya apakah.',
      example: { hanzi: '忙吗', pinyin: 'máng ma', meaning: 'apakah sibuk?' }
    },
    {
      id: 'hua-speech',
      hanzi: '话',
      pinyin: 'huà',
      pinyinPlain: 'hua',
      tone: 4,
      meaning: 'perkataan / bahasa',
      category: 'harian',
      hsk: 1,
      radicals: '讠 (ucapan) + 舌 (lidah)',
      parts: [
        { char: '讠', label: 'ucapan' },
        { char: '舌', label: 'lidah' }
      ],
      mnemonic: 'Ucapan (讠) yang dihasilkan oleh gerakan lidah (舌) adalah perkataan atau bahasa.',
      example: { hanzi: '普通话', pinyin: 'Pǔtōnghuà', meaning: 'bahasa Mandarin' }
    },
    {
      id: 'cong',
      hanzi: '从',
      pinyin: 'cóng',
      pinyinPlain: 'cong',
      tone: 2,
      meaning: 'dari / mengikuti',
      category: 'harian',
      hsk: 2,
      radicals: '人 (orang) + 人 (orang)',
      parts: [
        { char: '人', label: 'orang depan' },
        { char: '人', label: 'orang belakang' }
      ],
      mnemonic: 'Dua orang (人) berjalan beriringan: satu mengikuti dari belakang yang lain.',
      example: { hanzi: '从家出发', pinyin: 'cóng jiā chūfā', meaning: 'berangkat dari rumah' }
    },
    {
      id: 'ai',
      hanzi: '爱',
      pinyin: 'ài',
      pinyinPlain: 'ai',
      tone: 4,
      meaning: 'cinta / sayang',
      category: 'harian',
      hsk: 1,
      radicals: 'Tangan melindungi + 冖 (atap) + 友 (sahabat)',
      parts: null,
      mnemonic: 'Tangan penuh kasih di atas atap yang menaungi sahabat (友)—rasa sayang dan cinta.',
      example: { hanzi: '我爱你', pinyin: 'wǒ ài nǐ', meaning: 'aku cinta kamu' }
    },

    // ==================== 9. JADWAL, KERJA & HOBI (12) ====================
    {
      id: 'xing',
      hanzi: '星',
      pinyin: 'xīng',
      pinyinPlain: 'xing',
      tone: 1,
      meaning: 'bintang / hari (minggu)',
      category: 'jadwal',
      hsk: 1,
      radicals: '日 (matahari/cahaya) + 生 (lahir)',
      parts: [
        { char: '日', label: 'cahaya' },
        { char: '生', label: 'tumbuh/lahir' }
      ],
      mnemonic: 'Benda bercahaya (日) yang lahir (生) berkelip di langit malam adalah bintang, dipakai juga untuk kata pekan (星期).',
      example: { hanzi: '星期天', pinyin: 'xīngqītiān', meaning: 'hari Minggu' }
    },
    {
      id: 'qi-period',
      hanzi: '期',
      pinyin: 'qī',
      pinyinPlain: 'qi',
      tone: 1,
      meaning: 'periode / jadwal',
      category: 'jadwal',
      hsk: 1,
      radicals: '其 (bunyi qi) + 月 (bulan/siklus waktu)',
      parts: [
        { char: '其', label: 'bunyi qi' },
        { char: '月', label: 'siklus bulan' }
      ],
      mnemonic: 'Siklus bulan (月) menandai periode atau jadwal waktu yang berulang teratur.',
      example: { hanzi: '星期五', pinyin: 'xīngqīwǔ', meaning: 'hari Jumat' }
    },
    {
      id: 'hao-num',
      hanzi: '号',
      pinyin: 'hào',
      pinyinPlain: 'hao',
      tone: 4,
      meaning: 'tanggal / nomor',
      category: 'jadwal',
      hsk: 1,
      radicals: '口 (mulut/seruan) + 丂 (hembusan napas)',
      parts: [
        { char: '口', label: 'mulut' },
        { char: '丂', label: 'napas/tanda' }
      ],
      mnemonic: 'Mulut (口) menyerukan penanda angka—dipakai sehari-hari untuk tanggal dan nomor telepon.',
      example: { hanzi: '几号', pinyin: 'jǐ hào', meaning: 'tanggal berapa' }
    },
    {
      id: 'hui',
      hanzi: '会',
      pinyin: 'huì',
      pinyinPlain: 'hui',
      tone: 4,
      meaning: 'bisa (keterampilan) / akan',
      category: 'jadwal',
      hsk: 1,
      radicals: '人 (orang berkumpul) + 云 (awan/berbicara)',
      parts: [
        { char: '人', label: 'orang' },
        { char: '云', label: 'ucap/awan' }
      ],
      mnemonic: 'Orang (人) berkumpul bertukar ilmu (云) hingga akhirnya menguasai keterampilan atau pertemuan.',
      example: { hanzi: '我会做饭', pinyin: 'wǒ huì zuòfàn', meaning: 'saya bisa memasak' }
    },
    {
      id: 'zuo',
      hanzi: '做',
      pinyin: 'zuò',
      pinyinPlain: 'zuo',
      tone: 4,
      meaning: 'membuat / mengerjakan',
      category: 'jadwal',
      hsk: 1,
      radicals: '亻 (orang) + 故 (urusan/sebab)',
      parts: [
        { char: '亻', label: 'orang' },
        { char: '故', label: 'urusan' }
      ],
      mnemonic: 'Seseorang (亻) menangani suatu urusan atau proyek (故) berarti membuat atau mengerjakan.',
      example: { hanzi: '做菜', pinyin: 'zuò cài', meaning: 'memasak hidangan' }
    },
    {
      id: 'fan',
      hanzi: '饭',
      pinyin: 'fàn',
      pinyinPlain: 'fan',
      tone: 4,
      meaning: 'nasi / hidangan',
      category: 'jadwal',
      hsk: 1,
      radicals: '饣 (makanan) + 反 (bunyi fan)',
      parts: [
        { char: '饣', label: 'makanan' },
        { char: '反', label: 'bunyi fan' }
      ],
      mnemonic: 'Radikal makanan (饣) di sisi kiri menandakan sajian pokok berupa nasi atau makan berat.',
      example: { hanzi: '晚饭', pinyin: 'wǎnfàn', meaning: 'makan malam' }
    },
    {
      id: 'dian',
      hanzi: '电',
      pinyin: 'diàn',
      pinyinPlain: 'dian',
      tone: 4,
      meaning: 'listrik / elektronik',
      category: 'jadwal',
      hsk: 1,
      radicals: '日 (cahaya) + ekor kilat melengkung',
      parts: null,
      mnemonic: 'Bentuknya seperti sambaran petir yang melesat keluar dari awan gelap—energi listrik.',
      example: { hanzi: '电话', pinyin: 'diànhuà', meaning: 'telepon' }
    },
    {
      id: 'nao',
      hanzi: '脑',
      pinyin: 'nǎo',
      pinyinPlain: 'nao',
      tone: 3,
      meaning: 'otak',
      category: 'jadwal',
      hsk: 1,
      radicals: '月 (bagian tubuh) + kepala berambut dan isi tengkorak',
      parts: null,
      mnemonic: 'Radikal tubuh (月) di kiri dengan kotak tengkorak berisi jaringan pikiran di kanan—otak.',
      example: { hanzi: '电脑', pinyin: 'diànnǎo', meaning: 'komputer (otak listrik)' }
    },
    {
      id: 'xi-joy',
      hanzi: '喜',
      pinyin: 'xǐ',
      pinyinPlain: 'xi',
      tone: 3,
      meaning: 'suka / gembira',
      category: 'jadwal',
      hsk: 1,
      radicals: '吉 (keberuntungan/genderang) + 口 (mulut tersenyum)',
      parts: null,
      mnemonic: 'Mulut yang tertawa lebar di bawah tabuhan genderang perayaan menandakan rasa suka dan gembira.',
      example: { hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'suka' }
    },
    {
      id: 'huan',
      hanzi: '欢',
      pinyin: 'huān',
      pinyinPlain: 'huan',
      tone: 1,
      meaning: 'senang / ceria',
      category: 'jadwal',
      hsk: 1,
      radicals: '又 (tangan) + 欠 (mulut berseru)',
      parts: [
        { char: '又', label: 'tangan' },
        { char: '欠', label: 'berseru' }
      ],
      mnemonic: 'Melambaikan tangan (又) sambil berseru gembira (欠) saat menyambut sahabat.',
      example: { hanzi: '欢迎', pinyin: 'huānyíng', meaning: 'selamat datang' }
    },
    {
      id: 'dian-dot',
      hanzi: '点',
      pinyin: 'diǎn',
      pinyinPlain: 'dian',
      tone: 3,
      meaning: 'jam / titik',
      category: 'jadwal',
      hsk: 1,
      radicals: '占 (tanda ramalan) + 灬 (empat titik api)',
      parts: [
        { char: '占', label: 'tanda' },
        { char: '灬', label: 'titik-titik' }
      ],
      mnemonic: 'Empat titik kecil (灬) di bagian bawah menandai detik atau angka jam pada penunjuk waktu.',
      example: { hanzi: '几点', pinyin: 'jǐ diǎn', meaning: 'jam berapa' }
    },
    {
      id: 'ban-half',
      hanzi: '半',
      pinyin: 'bàn',
      pinyinPlain: 'ban',
      tone: 4,
      meaning: 'setengah',
      category: 'jadwal',
      hsk: 1,
      radicals: '八 (membagi dua) + 牛 (kerbau/benda utuh)',
      parts: null,
      mnemonic: 'Satu garis tengah membelah dua bagian kiri dan kanan sama persis menjadi setengah.',
      example: { hanzi: '两点半', pinyin: 'liǎng diǎn bàn', meaning: 'jam setengah tiga (02.30)' }
    },

    // ==================== 10. BELANJA, TEMPAT & AKTIVITAS (12) ====================
    {
      id: 'mai',
      hanzi: '买',
      pinyin: 'mǎi',
      pinyinPlain: 'mai',
      tone: 3,
      meaning: 'membeli',
      category: 'aktivitas',
      hsk: 1,
      radicals: 'Jaring/keranjang + 头 (kepala/barang)',
      parts: null,
      mnemonic: 'Membawa pulang barang belanjaan di atas keranjang setelah membayarnya di toko.',
      example: { hanzi: '买东西', pinyin: 'mǎi dōngxi', meaning: 'belanja barang' }
    },
    {
      id: 'xiang',
      hanzi: '想',
      pinyin: 'xiǎng',
      pinyinPlain: 'xiang',
      tone: 3,
      meaning: 'ingin / berpikir',
      category: 'aktivitas',
      hsk: 1,
      radicals: '相 (rupa/saling) + 心 (hati)',
      parts: [
        { char: '相', label: 'bayangan' },
        { char: '心', label: 'hati' }
      ],
      mnemonic: 'Memutar bayangan (相) di dalam hati dan pikiran (心)—merasa rindu, berpikir, atau ingin.',
      example: { hanzi: '我想去', pinyin: 'wǒ xiǎng qù', meaning: 'saya ingin pergi' }
    },
    {
      id: 'zuo-sit',
      hanzi: '坐',
      pinyin: 'zuò',
      pinyinPlain: 'zuo',
      tone: 4,
      meaning: 'duduk / naik kendaraan',
      category: 'aktivitas',
      hsk: 1,
      radicals: '从 (dua orang) + 土 (tanah/bangku)',
      parts: [
        { char: '从', label: 'dua orang' },
        { char: '土', label: 'tanah/bangku' }
      ],
      mnemonic: 'Dua orang (从) duduk berdampingan di atas bangku tanah (土), juga dipakai untuk naik kendaraan.',
      example: { hanzi: '坐车', pinyin: 'zuò chē', meaning: 'naik kendaraan' }
    },
    {
      id: 'che',
      hanzi: '车',
      pinyin: 'chē',
      pinyinPlain: 'che',
      tone: 1,
      meaning: 'kendaraan / mobil',
      category: 'aktivitas',
      hsk: 1,
      radicals: 'Piktogram badan kereta dan poros roda',
      parts: null,
      mnemonic: 'Poros vertikal di tengah, rangka kotak badan kendaraan, dan dua roda atas-bawah dilihat dari atas.',
      example: { hanzi: '出租车', pinyin: 'chūzūchē', meaning: 'taksi' }
    },
    {
      id: 'ban-work',
      hanzi: '班',
      pinyin: 'bān',
      pinyinPlain: 'ban',
      tone: 1,
      meaning: 'giliran kerja / kelas',
      category: 'aktivitas',
      hsk: 1,
      radicals: '王 (batu giok) + pisau pembagi + 王 (batu giok)',
      parts: null,
      mnemonic: 'Membagi dua potongan batu giok sama rata menjadi giliran tugas, jam kerja (上班), atau kelompok kelas.',
      example: { hanzi: '下班', pinyin: 'xiàbān', meaning: 'pulang kerja' }
    },
    {
      id: 'ke',
      hanzi: '课',
      pinyin: 'kè',
      pinyinPlain: 'ke',
      tone: 4,
      meaning: 'pelajaran / mata kuliah',
      category: 'aktivitas',
      hsk: 1,
      radicals: '讠 (ucapan) + 果 (buah/hasil)',
      parts: [
        { char: '讠', label: 'ucapan' },
        { char: '果', label: 'hasil/buah' }
      ],
      mnemonic: 'Penjelasan lisan (讠) yang membuahkan hasil pemahaman (果) di kelas pelajaran.',
      example: { hanzi: '上课', pinyin: 'shàngkè', meaning: 'masuk kelas / kuliah' }
    },
    {
      id: 'yuan-court',
      hanzi: '院',
      pinyin: 'yuàn',
      pinyinPlain: 'yuan',
      tone: 4,
      meaning: 'halaman / lembaga',
      category: 'aktivitas',
      hsk: 1,
      radicals: '阝 (tembok/bukit) + 完 (utuh/lengkap)',
      parts: [
        { char: '阝', label: 'tembok' },
        { char: '完', label: 'utuh' }
      ],
      mnemonic: 'Bangunan berpagar tembok (阝) yang lengkap utuh (完) untuk gedung umum seperti rumah sakit atau bioskop.',
      example: { hanzi: '电影院', pinyin: 'diànyǐngyuàn', meaning: 'bioskop' }
    },
    {
      id: 'yi-med',
      hanzi: '医',
      pinyin: 'yī',
      pinyinPlain: 'yi',
      tone: 1,
      meaning: 'medis / pengobatan',
      category: 'aktivitas',
      hsk: 1,
      radicals: '匚 (kotak peralatan) + 矢 (anak panah/jarum)',
      parts: null,
      mnemonic: 'Kotak perlengkapan tabib berisi jarum akupunktur untuk mencabut penyakit dan menyembuhkan pasien.',
      example: { hanzi: '医院', pinyin: 'yīyuàn', meaning: 'rumah sakit' }
    },
    {
      id: 'dian-shop',
      hanzi: '店',
      pinyin: 'diàn',
      pinyinPlain: 'dian',
      tone: 4,
      meaning: 'toko / kedai',
      category: 'aktivitas',
      hsk: 1,
      radicals: '广 (atap bangunan) + 占 (menempati)',
      parts: [
        { char: '广', label: 'atap toko' },
        { char: '占', label: 'lapak' }
      ],
      mnemonic: 'Lapak dagangan (占) yang bernaung di bawah atap bangunan luas (广)—sebuah toko.',
      example: { hanzi: '书店', pinyin: 'shūdiàn', meaning: 'toko buku' }
    },
    {
      id: 'fang',
      hanzi: '房',
      pinyin: 'fáng',
      pinyinPlain: 'fang',
      tone: 2,
      meaning: 'kamar / bangunan',
      category: 'aktivitas',
      hsk: 1,
      radicals: '户 (daun pintu rumah) + 方 (ruang persegi)',
      parts: [
        { char: '户', label: 'pintu' },
        { char: '方', label: 'ruang' }
      ],
      mnemonic: 'Ruang persegi (方) berpintu satu (户) yang nyaman menjadi kamar atau rumah.',
      example: { hanzi: '房间', pinyin: 'fángjiān', meaning: 'kamar / ruangan' }
    },
    {
      id: 'mao',
      hanzi: '猫',
      pinyin: 'māo',
      pinyinPlain: 'mao',
      tone: 1,
      meaning: 'kucing',
      category: 'aktivitas',
      hsk: 1,
      radicals: '犭 (hewan) + 苗 (bunyi miao / tunas sawah)',
      parts: [
        { char: '犭', label: 'hewan' },
        { char: '苗', label: 'bunyi miao' }
      ],
      mnemonic: 'Hewan (犭) yang mengeong "miao" (苗) di sekitar ladang untuk menangkap tikus.',
      example: { hanzi: '小猫', pinyin: 'xiǎomāo', meaning: 'kucing kecil' }
    },
    {
      id: 'zhuo',
      hanzi: '桌',
      pinyin: 'zhuō',
      pinyinPlain: 'zhuo',
      tone: 1,
      meaning: 'meja',
      category: 'aktivitas',
      hsk: 1,
      radicals: 'Tanda atas + 日 (permukaan papan) + 木 (kaki kayu)',
      parts: null,
      mnemonic: 'Papan permukaan datar bertumpu di atas kaki kayu (木) yang tegak—sebuah meja.',
      example: { hanzi: '桌子', pinyin: 'zhuōzi', meaning: 'meja' }
    },

    // ==================== 11. PERJALANAN & INTERAKSI (12) ====================
    {
      id: 'gei',
      hanzi: '给',
      pinyin: 'gěi',
      pinyinPlain: 'gei',
      tone: 3,
      meaning: 'memberi / untuk',
      category: 'perjalanan',
      hsk: 2,
      radicals: '纟 (benang/ikatan) + 合 (menyatukan)',
      parts: [
        { char: '纟', label: 'benang' },
        { char: '合', label: 'menyatu' }
      ],
      mnemonic: 'Mengikat dan menyatukan (合) sesuatu untuk diserahkan kepada orang lain—memberi.',
      example: { hanzi: '给你', pinyin: 'gěi nǐ', meaning: 'untukmu / berikan padamu' }
    },
    {
      id: 'rang',
      hanzi: '让',
      pinyin: 'ràng',
      pinyinPlain: 'rang',
      tone: 4,
      meaning: 'mempersilakan / menyuruh',
      category: 'perjalanan',
      hsk: 2,
      radicals: '讠 (ucapan) + 上 (mendahulukan)',
      parts: [
        { char: '讠', label: 'ucapan' },
        { char: '上', label: 'mengalah/atas' }
      ],
      mnemonic: 'Mengucapkan kata-kata ramah (讠) untuk mendahulukan (上) atau mempersilakan orang lain.',
      example: { hanzi: '让我看看', pinyin: 'ràng wǒ kànkan', meaning: 'biarkan saya lihat sebentar' }
    },
    {
      id: 'jie-meet',
      hanzi: '接',
      pinyin: 'jiē',
      pinyinPlain: 'jie',
      tone: 1,
      meaning: 'menjemput / menerima',
      category: 'perjalanan',
      hsk: 2,
      radicals: '扌 (tangan) + 妾 (menyambut)',
      parts: [
        { char: '扌', label: 'tangan' },
        { char: '妾', label: 'menyambut' }
      ],
      mnemonic: 'Mengulurkan tangan (扌) untuk menyambut atau menjemput seseorang yang baru tiba.',
      example: { hanzi: '接朋友', pinyin: 'jiē péngyou', meaning: 'menjemput teman' }
    },
    {
      id: 'bang',
      hanzi: '帮',
      pinyin: 'bāng',
      pinyinPlain: 'bang',
      tone: 1,
      meaning: 'membantu / menolong',
      category: 'perjalanan',
      hsk: 2,
      radicals: '邦 (wilayah/bunyi bang) + 巾 (kain pengikat)',
      parts: null,
      mnemonic: 'Mengikat tali penguat bersama-sama (巾) demi menopang dan membantu sesama.',
      example: { hanzi: '帮忙', pinyin: 'bāngmáng', meaning: 'membantu' }
    },
    {
      id: 'dong',
      hanzi: '懂',
      pinyin: 'dǒng',
      pinyinPlain: 'dong',
      tone: 3,
      meaning: 'mengerti / paham',
      category: 'perjalanan',
      hsk: 2,
      radicals: '忄 (hati) + 董 (menata/bunyi dong)',
      parts: [
        { char: '忄', label: 'hati' },
        { char: '董', label: 'menata/bunyi' }
      ],
      mnemonic: 'Ketika pikiran dan hati (忄) tertata rapi (董), kita pun langsung mengerti.',
      example: { hanzi: '听懂了', pinyin: 'tīngdǒng le', meaning: 'sudah mengerti (yang didengar)' }
    },
    {
      id: 'zhan',
      hanzi: '站',
      pinyin: 'zhàn',
      pinyinPlain: 'zhan',
      tone: 4,
      meaning: 'stasiun / berdiri',
      category: 'perjalanan',
      hsk: 2,
      radicals: '立 (berdiri) + 占 (menempati titik)',
      parts: [
        { char: '立', label: 'berdiri' },
        { char: '占', label: 'tempat' }
      ],
      mnemonic: 'Berdiri tegak (立) menempati satu titik tunggu (占)—berarti berdiri atau tempat pemberhentian (stasiun/halte).',
      example: { hanzi: '车站', pinyin: 'chēzhàn', meaning: 'stasiun / halte' }
    },
    {
      id: 'yuan-far',
      hanzi: '远',
      pinyin: 'yuǎn',
      pinyinPlain: 'yuan',
      tone: 3,
      meaning: 'jauh',
      category: 'perjalanan',
      hsk: 2,
      radicals: '辶 (berjalan) + 元 (awal/bunyi yuan)',
      parts: [
        { char: '辶', label: 'jalan' },
        { char: '元', label: 'bunyi yuan' }
      ],
      mnemonic: 'Harus menempuh perjalanan panjang (辶) dari titik awal (元) karena jaraknya jauh.',
      example: { hanzi: '很远', pinyin: 'hěn yuǎn', meaning: 'sangat jauh' }
    },
    {
      id: 'piao',
      hanzi: '票',
      pinyin: 'piào',
      pinyinPlain: 'piao',
      tone: 4,
      meaning: 'tiket / karcis',
      category: 'perjalanan',
      hsk: 2,
      radicals: '覀 (penutup) + 示 (tanda/pemberitahuan)',
      parts: null,
      mnemonic: 'Secarik kertas bertanda resmi (示) yang menunjukkan izin masuk atau naik kendaraan—tiket.',
      example: { hanzi: '买票', pinyin: 'mǎi piào', meaning: 'beli tiket' }
    },
    {
      id: 'bie',
      hanzi: '别',
      pinyin: 'bié',
      pinyinPlain: 'bie',
      tone: 2,
      meaning: 'jangan / lain',
      category: 'perjalanan',
      hsk: 2,
      radicals: '另 (lainnya) + 刂 (pisau pemisah)',
      parts: [
        { char: '另', label: 'lain' },
        { char: '刂', label: 'pisau' }
      ],
      mnemonic: 'Memisahkan (刂) ke arah lain (另), sehingga juga bermakna melarang dengan halus ("jangan").',
      example: { hanzi: '别去', pinyin: 'bié qù', meaning: 'jangan pergi' }
    },
    {
      id: 'hui-back',
      hanzi: '回',
      pinyin: 'huí',
      pinyinPlain: 'hui',
      tone: 2,
      meaning: 'kembali / pulang',
      category: 'perjalanan',
      hsk: 2,
      radicals: '囗 (lingkaran luar) + 口 (lingkaran dalam)',
      parts: [
        { char: '囗', label: 'lingkar luar' },
        { char: '口', label: 'lingkar dalam' }
      ],
      mnemonic: 'Dua kotak berputar melingkar balik ke titik asal—artinya kembali atau pulang.',
      example: { hanzi: '回来', pinyin: 'huílai', meaning: 'kembali ke sini' }
    },
    {
      id: 'xi-wash',
      hanzi: '洗',
      pinyin: 'xǐ',
      pinyinPlain: 'xi',
      tone: 3,
      meaning: 'mencuci',
      category: 'perjalanan',
      hsk: 2,
      radicals: '氵 (air) + 先 (terlebih dahulu)',
      parts: [
        { char: '氵', label: 'air' },
        { char: '先', label: 'duluan' }
      ],
      mnemonic: 'Membersihkan dengan air (氵) terlebih dahulu (先) sebelum makan atau tidur—mencuci.',
      example: { hanzi: '洗手', pinyin: 'xǐshǒu', meaning: 'cuci tangan' }
    },
    {
      id: 'lei-tired',
      hanzi: '累',
      pinyin: 'lèi',
      pinyinPlain: 'lei',
      tone: 4,
      meaning: 'lelah / capek',
      category: 'perjalanan',
      hsk: 2,
      radicals: '田 (sawah) + 糸 (ikatan tali)',
      parts: [
        { char: '田', label: 'sawah' },
        { char: '糸', label: 'tali/beban' }
      ],
      mnemonic: 'Bekerja menanggung beban berat (糸) di sawah (田) seharian membuat badan terasa lelah.',
      example: { hanzi: '很累', pinyin: 'hěn lèi', meaning: 'sangat lelah' }
    },

    // ==================== 12. WARNA, PAKAIAN & SEBAB (12) ====================
    {
      id: 'wan-done',
      hanzi: '完',
      pinyin: 'wán',
      pinyinPlain: 'wan',
      tone: 2,
      meaning: 'selesai / habis',
      category: 'warna',
      hsk: 2,
      radicals: '宀 (atap) + 元 (utuh/awal)',
      parts: [
        { char: '宀', label: 'atap' },
        { char: '元', label: 'utuh' }
      ],
      mnemonic: 'Sebuah bangunan beratap (宀) yang rampung utuh (元) menandakan pekerjaan sudah selesai.',
      example: { hanzi: '做完', pinyin: 'zuòwán', meaning: 'selesai mengerjakan' }
    },
    {
      id: 'song',
      hanzi: '送',
      pinyin: 'sòng',
      pinyinPlain: 'song',
      tone: 4,
      meaning: 'mengantar / memberi hadiah',
      category: 'warna',
      hsk: 2,
      radicals: '辶 (jalan) + 关 (gerbang/tutup)',
      parts: [
        { char: '辶', label: 'jalan' },
        { char: '关', label: 'gerbang' }
      ],
      mnemonic: 'Berjalan (辶) mengantar tamu sampai ke pintu gerbang (关), atau mengantar barang/hadiah.',
      example: { hanzi: '送你', pinyin: 'sòng nǐ', meaning: 'memberi / mengantarmu' }
    },
    {
      id: 'chuan',
      hanzi: '穿',
      pinyin: 'chuān',
      pinyinPlain: 'chuan',
      tone: 1,
      meaning: 'memakai pakaian / menembus',
      category: 'warna',
      hsk: 2,
      radicals: '穴 (lubang) + 牙 (gigi)',
      parts: [
        { char: '穴', label: 'lubang' },
        { char: '牙', label: 'taring/menembus' }
      ],
      mnemonic: 'Memasukkan lengan dan kepala menembus lubang (穴) kerah pakaian saat berpakaian.',
      example: { hanzi: '穿衣服', pinyin: 'chuān yīfu', meaning: 'memakai baju' }
    },
    {
      id: 'hong',
      hanzi: '红',
      pinyin: 'hóng',
      pinyinPlain: 'hong',
      tone: 2,
      meaning: 'merah',
      category: 'warna',
      hsk: 2,
      radicals: '纟 (sutra) + 工 (bunyi gong)',
      parts: [
        { char: '纟', label: 'benang sutra' },
        { char: '工', label: 'bunyi' }
      ],
      mnemonic: 'Kain sutra (纟) yang dicelup cerah sebagai warna keberuntungan—merah.',
      example: { hanzi: '红色', pinyin: 'hóngsè', meaning: 'warna merah' }
    },
    {
      id: 'bai',
      hanzi: '白',
      pinyin: 'bái',
      pinyinPlain: 'bai',
      tone: 2,
      meaning: 'putih',
      category: 'warna',
      hsk: 2,
      radicals: 'Sinar di atas 日 (matahari)',
      parts: null,
      mnemonic: 'Cakram matahari (日) dengan berkas cahaya terang di puncaknya memancarkan warna putih bersih.',
      example: { hanzi: '白色', pinyin: 'báisè', meaning: 'warna putih' }
    },
    {
      id: 'lv',
      hanzi: '绿',
      pinyin: 'lǜ',
      pinyinPlain: 'lv',
      tone: 4,
      meaning: 'hijau',
      category: 'warna',
      hsk: 2,
      radicals: '纟 (sutra) + 录 (bunyi lu)',
      parts: [
        { char: '纟', label: 'benang sutra' },
        { char: '录', label: 'bunyi lu' }
      ],
      mnemonic: 'Benang sutra (纟) yang diwarnai segar seperti dedaunan hijau.',
      example: { hanzi: '绿色', pinyin: 'lǜsè', meaning: 'warna hijau' }
    },
    {
      id: 'hei',
      hanzi: '黑',
      pinyin: 'hēi',
      pinyinPlain: 'hei',
      tone: 1,
      meaning: 'hitam',
      category: 'warna',
      hsk: 2,
      radicals: 'Cerobong berjelaga + 灬 (api di bawah)',
      parts: null,
      mnemonic: 'Asap jelaga dari nyala api (灬) di bagian bawah menghitamkan dinding cerobong—warna hitam.',
      example: { hanzi: '黑色', pinyin: 'hēisè', meaning: 'warna hitam' }
    },
    {
      id: 'se',
      hanzi: '色',
      pinyin: 'sè',
      pinyinPlain: 'se',
      tone: 4,
      meaning: 'warna',
      category: 'warna',
      hsk: 2,
      radicals: 'Orang di atas + 巴 (tanda rona)',
      parts: null,
      mnemonic: 'Awalnya menggambarkan rona wajah seseorang, lalu meluas menjadi kata umum untuk warna.',
      example: { hanzi: '颜色', pinyin: 'yánsè', meaning: 'warna' }
    },
    {
      id: 'shi-try',
      hanzi: '试',
      pinyin: 'shì',
      pinyinPlain: 'shi',
      tone: 4,
      meaning: 'mencoba',
      category: 'warna',
      hsk: 2,
      radicals: '讠 (ucapan) + 式 (pola/cara)',
      parts: [
        { char: '讠', label: 'ucapan' },
        { char: '式', label: 'cara/pola' }
      ],
      mnemonic: 'Menguji suatu cara atau ukuran (式) lewat tanya dan percobaan langsung.',
      example: { hanzi: '试试', pinyin: 'shìshi', meaning: 'coba sebentar' }
    },
    {
      id: 'yin',
      hanzi: '因',
      pinyin: 'yīn',
      pinyinPlain: 'yin',
      tone: 1,
      meaning: 'sebab / karena',
      category: 'warna',
      hsk: 2,
      radicals: '囗 (tikar/batas) + 大 (orang berbaring)',
      parts: [
        { char: '囗', label: 'tikar/batas' },
        { char: '大', label: 'orang' }
      ],
      mnemonic: 'Seseorang (大) bersandar di atas tikar (囗)—menjadi alas dasar atau sebab suatu hal.',
      example: { hanzi: '因为', pinyin: 'yīnwèi', meaning: 'karena' }
    },
    {
      id: 'suo',
      hanzi: '所',
      pinyin: 'suǒ',
      pinyinPlain: 'suo',
      tone: 3,
      meaning: 'tempat / maka',
      category: 'warna',
      hsk: 2,
      radicals: '户 (pintu) + 斤 (kapak)',
      parts: [
        { char: '户', label: 'pintu' },
        { char: '斤', label: 'kapak' }
      ],
      mnemonic: 'Bunyi kapak (斤) menebang kayu di dekat pintu (户) menandai tempat kerja, lalu dipakai dalam kata 所以 (maka).',
      example: { hanzi: '所以', pinyin: 'suǒyǐ', meaning: 'oleh karena itu / maka' }
    },
    {
      id: 'guo-pass',
      hanzi: '过',
      pinyin: 'guò',
      pinyinPlain: 'guo',
      tone: 4,
      meaning: 'pernah / melewati',
      category: 'warna',
      hsk: 2,
      radicals: '辶 (jalan) + 寸 (ukuran/waktu)',
      parts: [
        { char: '辶', label: 'jalan' },
        { char: '寸', label: 'ukuran' }
      ],
      mnemonic: 'Melangkah berjalan (辶) melewati batas jarak atau waktu (寸)—berarti melewati atau pernah mengalami.',
      example: { hanzi: '去过', pinyin: 'qùguo', meaning: 'pernah pergi' }
    }
  ];
})();
