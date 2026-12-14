(function () {
  'use strict';

  window.HANZI_FORMATIONS = {
    pictograph: {
      id: 'pictograph',
      hanzi: '象形',
      name: 'Piktogram',
      short: 'Gambar langsung alam',
      desc: 'Digambar langsung dari siluet benda nyata di alam—seperti gunung, air, matahari, atau tubuh manusia—lalu disederhanakan menjadi goresan.'
    },
    ideograph: {
      id: 'ideograph',
      hanzi: '指事',
      name: 'Ideogram',
      short: 'Simbol konsep abstrak',
      desc: 'Menggunakan garis, titik, atau tanda penunjuk untuk menggambarkan konsep abstrak seperti angka, arah, dan ukuran.'
    },
    compound: {
      id: 'compound',
      hanzi: '会意',
      name: 'Gabungan Makna',
      short: 'Dua konsep jadi arti baru',
      desc: 'Memadukan dua atau lebih gambar atau komponen sehingga pertemuan maknanya melahirkan filosofi dan arti baru.'
    },
    phonosemantic: {
      id: 'phonosemantic',
      hanzi: '形声',
      name: 'Bentuk + Bunyi',
      short: 'Radikal makna + petunjuk bunyi',
      desc: 'Mencakup sekitar 80% Hanzi modern: satu komponen menunjukkan bidang makna, sementara komponen lainnya meminjam pelafalan.'
    },
    loan: {
      id: 'loan',
      hanzi: '假借',
      name: 'Pinjaman Bunyi',
      short: 'Aksara lama untuk arti baru',
      desc: 'Awalnya menggambarkan benda konkret lain, lalu dipinjam bunyinya untuk menulis kata abstrak yang sulit digambar.'
    }
  };

  window.HANZI_ORIGINS = {
    // ==================== 1. DASAR ====================
    yi: {
      formation: 'ideograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Pada masa paling awal penciptaan aksara di atas tulang ramalan dan tempurung kura-kura, orang Tiongkok menorehkan satu garis mendatar sederhana seperti batang kayu penghitung (筹码). Bentuknya hampir tidak berubah selama lebih dari tiga ribu tahun.',
      philosophy: 'Kesatuan mutlak berawal dari satu garis lurus tanpa cabang.'
    },
    er: {
      formation: 'ideograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Berasal dari dua batang penghitung mendatar yang ditumpuk sejajar. Dalam kaligrafi kemudian, garis atas dibuat sedikit lebih pendek daripada garis bawah agar komposisinya stabil bagai fondasi yang menopang benda di atasnya.',
      philosophy: 'Dua tingkat sejajar melambangkan pasangan langit dan bumi yang saling berhadapan.'
    },
    san: {
      formation: 'ideograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Awalnya berupa tiga garis mendatar sama panjang yang melambangkan tiga batang penghitung. Dalam tradisi filsafat Tiongkok kuno seperti Shuowen Jiezi, tiga garis ini ditafsirkan sebagai tatanan langit di atas, bumi di bawah, dan manusia di tengah.',
      philosophy: 'Tiga lapisan menyimbolkan keseimbangan antara langit, manusia, dan bumi.'
    },
    si: {
      formation: 'loan',
      trad: null,
      era: 'Tulang Ramalan & Aksara Perunggu',
      history: 'Di Tulang Ramalan Dinasti Shang, angka empat mulanya ditulis sebagai empat garis sejajar (亖). Bentuk 四 yang sekarang awalnya adalah gambar hidung dengan napas yang keluar terbelah, lalu dipinjam bunyinya (Jiǎjiè) karena lebih praktis daripada menumpuk empat garis.',
      philosophy: 'Bentuknya bukan empat sisi kotak, melainkan evolusi simbol napas yang dipinjam sebagai angka empat.'
    },
    wu: {
      formation: 'loan',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di prasasti tulang paling kuno, angka lima ditulis seperti tanda silang (X) di antara dua garis horizontal, yang diyakini berasal dari gambar gulungan benang tenun berbentuk silang. Seiring waktu, silang itu bergeser bentuk menjadi sudut menyilang di dalam bingkai 五.',
      philosophy: 'Silang di antara dua garis batas menggambarkan simpul pengikat lima elemen.'
    },
    liu: {
      formation: 'loan',
      trad: null,
      era: 'Tulang Ramalan & Aksara Segel',
      history: 'Pada Tulang Ramalan dan Aksara Perunggu, 六 awalnya menyerupai atap pondok runcing atau gubuk jerami. Karena bunyinya sama dengan kata "enam", simbol bangunan ini dipinjam untuk mewakili bilangan enam hingga aksara modern.',
      philosophy: 'Atap runcing dan dua kaki penyangga menjadi tanda pinjaman bunyi untuk angka enam.'
    },
    qi: {
      formation: 'loan',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Bentuk awal 七 di Tulang Ramalan adalah tanda tambah (+) yang melambangkan potongan melintang dengan pisau—makna aslinya dekat dengan kata "memotong" (切). Garis vertikalnya kemudian melengkung ke kanan di Aksara Klerikal agar tidak tertukar dengan angka sepuluh (十).',
      philosophy: 'Lengkungan ujungnya lahir supaya tanda potong tidak tertukar dengan palang sepuluh.'
    },
    ba: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Bentuk 八 awalnya melukiskan dua bagian yang terbelah atau saling membelakangi (makna aslinya "memisah" atau "membagi", yang tersisa pada kata 分). Karena delapan adalah bilangan genap yang mudah dibagi dua berkali-kali, aksara ini dipakai untuk angka delapan.',
      philosophy: 'Dua garis yang membuka ke arah berlawanan melambangkan pembagian yang seimbang.'
    },
    jiu: {
      formation: 'loan',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Dalam aksara kuno, 九 merupakan gambar lengan manusia dengan siku yang menekuk ke dalam. Karena pelafalannya mirip dengan bilangan sembilan, piktogram siku itu dipinjam secara permanen sebagai angka sembilan.',
      philosophy: 'Lekukan siku yang lentur dipinjam bunyinya untuk angka tunggal tertinggi.'
    },
    shi: {
      formation: 'ideograph',
      trad: null,
      era: 'Tulang Ramalan & Aksara Perunggu',
      history: 'Di Tulang Ramalan, sepuluh mulanya ditulis sebagai satu garis tegak (kebalikan dari 一), lalu ditambah titik di tengah pada Aksara Perunggu agar terlihat jelas. Titik itu akhirnya memanjang menjadi garis mendatar, membentuk tanda silang 十.',
      philosophy: 'Satu garis tegak dan satu mendatar melambangkan penyatuan seluruh arah menjadi sepuluh.'
    },
    da: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Jika 人 adalah manusia dilihat dari samping, maka 大 adalah gambar manusia dilihat tepat dari depan dengan kedua tangan dan kaki terentang lebar. Bagi manusia purba, sosok dewasa yang berdiri gagah menjadi ukuran standar bagi konsep "besar".',
      philosophy: 'Tubuh manusia yang merentang penuh menjadi tolok ukur segala sesuatu yang besar.'
    },
    xiao: {
      formation: 'ideograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Pada prasasti Dinasti Shang, 小 awalnya digambar sebagai tiga titik butiran pasir atau debu yang sangat halus. Dalam penulisan kuas dan Aksara Segel, titik tengah memanjang menjadi garis berkait yang mengapit dua titik kecil di sisinya.',
      philosophy: 'Tiga butiran pasir mungil menunjukkan benda yang nyaris tak terbagi lagi.'
    },

    // ==================== 2. ALAM & UNSUR ====================
    ri: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Orang Tiongkok kuno menggambar matahari persis seperti lingkaran bulat dengan satu titik di tengah untuk membedakannya dari bola biasa. Saat media tulis beralih ke bilah bambu dan kuas, lingkaran sulit digores cepat sehingga berubah menjadi kotak 日 dengan garis tengah.',
      philosophy: 'Lingkaran bersinar di langit diubah kuas bambu menjadi jendela cahaya persegi.'
    },
    yue: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Berbeda dari matahari yang penuh, bulan digambar dalam fase sabitnya agar langsung dikenali saat langit malam. Garis melengkung tunggal tersebut kemudian ditegakkan menjadi bentuk 月 dengan dua goresan di dalamnya.',
      philosophy: 'Sabit langit dipilih agar bulan langsung terlihat berbeda dari matahari yang bulat.'
    },
    shan: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan dan Aksara Perunggu, 山 dilukis sebagai tiga gundukan segitiga berjejer dengan puncak tertinggi di tengah. Selama proses standarisasi tulisan klerikal, lekuk gunung tersebut diringkas menjadi tiga garis tegak di atas satu garis dasar.',
      philosophy: 'Tiga puncak berderet merangkum lanskap pegunungan hanya dalam tiga goresan.'
    },
    shui: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Bentuk awal 水 menggambarkan aliran sungai berkelok di tengah yang diapit titik-titik riak air atau anak sungai di kanan dan kirinya. Seiring masuknya gaya tulisan kuas reguler, kelokan aliran itu diluruskan menjadi garis kait tengah 水.',
      philosophy: 'Arus utama di tengah dan percikan di kedua sisi menangkap gerak air yang mengalir.'
    },
    huo: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Asal huruf 火 adalah sketsa lidah api yang menjilat ke atas disertai dua percikan bara api di sisi kiri dan kanan. Ketika ditulis cepat sebagai radikal di bagian bawah huruf lain, bentuknya sering memadat menjadi empat titik api (灬).',
      philosophy: 'Nyala api yang meliuk ke atas melambangkan energi panas yang memancar.'
    },
    mu: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Pada masa Dinasti Shang, 木 digambar lengkap memiliki dahan menjulang ke atas, batang utama di tengah, dan akar yang bercabang ke bawah. Dalam evolusi aksara reguler, cabang atas dan akar bawah disederhanakan menjadi palang mendatar dan dua kaki miring.',
      philosophy: 'Dari akar yang mencengkeram bumi hingga dahan yang menggapai langit terangkum dalam satu pohon.'
    },
    tu: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Awalnya berupa gambar gundukan tanah liat berbentuk lonjong (sering dipakai untuk altar dewa bumi) yang berdiri di atas garis permukaan tanah datar. Dalam Aksara Segel dan Klerikal, gundukan lonjong itu memadat menjadi tanda salib di atas garis lebar.',
      philosophy: 'Gundukan tanah di atas cakrawala bumi melambangkan sumber kehidupan agraris.'
    },
    yu: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Huruf 雨 secara harfiah melukis garis langit di bagian paling atas, awan yang menggantung di bawahnya, serta empat tetes air jatuh dari awan. Pada Tulang Ramalan, garis langit bahkan belum bertudung kotak—hanya deretan titik air jatuh dari awan.',
      philosophy: 'Langit, awan, dan rintik air digambar berurutan dari atas ke bawah persis arah jatuhnya hujan.'
    },
    tian: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan, 天 digambar seperti sosok manusia besar (大) dengan bagian kepala yang diperbesar bulat atau diberi penanda di atasnya—makna aslinya adalah "ubun-ubun" atau puncak kepala. Dari "apa yang berada di atas kepala manusia", maknanya meluas menjadi langit dan surga.',
      philosophy: 'Langit dipahami sebagai ruang tak terbatas yang menaungi tepat di atas kepala manusia.'
    },
    ming: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan & Aksara Perunggu',
      history: 'Di Tulang Ramalan, 明 awalnya menggabungkan jendela (囧) dan bulan (月), menggambarkan sinar rembulan yang masuk lewat jendela rumah. Pada Aksara Perunggu dan Segel, komponen jendela berubah menjadi matahari (日) berdampingan dengan bulan (月).',
      philosophy: 'Ketika matahari dan bulan sama-sama bersinar, tiada lagi sudut yang gelap.'
    },
    lin: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Untuk menunjukkan kumpulan pepohonan di dataran rata, pembuat aksara menjejerkan dua piktogram pohon (木) berdampingan. Jika jumlahnya masih ditambah satu pohon lagi di atasnya menjadi 森 (sēn), artinya berubah menjadi rimba belantara yang lebat.',
      philosophy: 'Satu pohon berdiri sendiri, dua pohon bersama menciptakan ekosistem hutan.'
    },
    qing: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Segel (小篆) & Klerikal',
      history: 'Merupakan gabungan radikal makna matahari (日) di sebelah kiri dan penanda bunyi sekaligus warna biru-hijau jernih (青, qīng) di kanan. Awalnya dipakai untuk menggambarkan langit yang kembali cerah dan biru setelah hujan reda.',
      philosophy: 'Matahari yang muncul di langit biru jernih menjadi penanda cuaca cerah.'
    },

    // ==================== 3. ORANG & KELUARGA ====================
    ren: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan Dinasti Shang (~1200 SM), 人 digambar sebagai siluet manusia dari tampak samping yang sedang sedikit membungkuk dengan lengan menjulur ke depan dan dua kaki melangkah. Saat distandarkan ke gaya kuas, tubuh dan kaki itu menyatu menjadi dua goresan miring yang saling menopang.',
      philosophy: 'Dua goresan yang saling bersandar melambangkan manusia yang hanya bisa berdiri jika saling menopang.'
    },
    kou: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Awalnya digambar sebagai lengkungan bibir berbentuk mangkuk terbuka menghadap ke atas. Ketika diubah menjadi goresan kuas persegi di Aksara Klerikal, bentuknya mengotak menjadi 口 agar sejajar dengan tata ruang kotak Hanzi.',
      philosophy: 'Bentuk kotak terbuka menjadi pintu keluar bagi ucapan dan masuknya makanan.'
    },
    shou: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Pada prasasti tulang kuno, 手 merupakan sketsa realistis lima jari tangan manusia yang terbuka dari pergelangan tangan. Seiring penyederhanaan goresan, lima jari itu diringkas menjadi tiga garis menyilang di atas satu garis melengkung.',
      philosophy: 'Garis-garis jari yang terbuka menandai kemampuan manusia mencipta dan meraih sesuatu.'
    },
    'mu-eye': {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Awalnya dilukis dalam posisi mendatar persis bentuk mata manusia lengkap dengan pupil hitam di tengah. Pada masa Dinasti Qin dan Han, untuk menyesuaikan bentuk blok persegi vertikal pada bilah bambu, gambar mata itu diputar 90 derajat berdiri tegak menjadi 目.',
      philosophy: 'Mata mendatar diputar tegak agar serasi dengan ritme tulisan kolom vertikal.'
    },
    xin: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Merupakan piktogram langsung dari organ jantung manusia beserta rongga dan pembuluh utamanya. Karena peradaban Tiongkok kuno meyakini jantung adalah pusat pikiran dan perasaan, aksara 心 dipakai untuk arti hati sekaligus batin.',
      philosophy: 'Bagi pemikir kuno, jantung bukan hanya pemompa darah, melainkan tempat tumbuhnya emosi dan niat.'
    },
    nu: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan, 女 digambar sebagai sosok perempuan yang duduk bersimpuh dengan kedua tangan terlipat sopan di depan dada—postur duduk khas masyarakat Tiongkok kuno. Garis lengkungnya kemudian ditegaskan menjadi tiga goresan anggun.',
      philosophy: 'Postur duduk bertumpu dengan tangan terlipat melambangkan ketenangan dan keanggunan.'
    },
    zi: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Menggambarkan bayi mungil berkepala besar yang sedang dibedong hangat dengan kedua tangannya terentang keluar ke samping. Pada Aksara Perunggu, bahkan masih terlihat helaian rambut kecil di kepala bayi sebelum disederhanakan menjadi 子.',
      philosophy: 'Kepala besar dan tangan terbuka mencerminkan keluguan serta pertumbuhan awal seorang anak.'
    },
    hao: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Merupakan salah satu aksara gabungan makna tertua: radikal perempuan (女) bersanding langsung dengan anak (子). Dalam pandangan masyarakat kuno, pemandangan seorang ibu menggendong atau merawat anaknya melambangkan kebaikan dan kebahagiaan tertinggi.',
      philosophy: 'Keharmonisan ibu dan anak menjadi definisi paling awal dari kata "baik".'
    },
    ma: {
      formation: 'phonosemantic',
      trad: '媽',
      era: 'Tiongkok Kuno & Aksara Reguler',
      history: 'Menggunakan radikal 女 (perempuan) sebagai penunjuk kategori makna keluarga, dipasangkan dengan 马 (kuda, dibaca mǎ) sebagai peminjam bunyi "ma". Bentuk tradisionalnya 媽 memakai karakter klasik 馬, yang disederhanakan menjadi 马 pada tahun 1956.',
      philosophy: 'Radikal perempuan memberi makna kasih keibuan, sedangkan aksara kuda meminjamkan bunyi panggilan "ma".'
    },
    jie: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Segel (小篆)',
      history: 'Menggabungkan radikal 女 (perempuan) dengan komponen 且 (qiě, bunyi kuno mirip jiě) yang aslinya berarti lempeng bertingkat atau meja persembahan. Sejak zaman kuno, kata ini dipakai untuk menyebut wanita atau kakak perempuan yang kedudukannya lebih senior.',
      philosophy: 'Perempuan dengan kedudukan bertingkat lebih atas melambangkan kakak perempuan.'
    },
    peng: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan & Aksara Perunggu',
      history: 'Secara mengejutkan, 朋 bukan berasal dari dua bulan di langit! Di Tulang Ramalan, 朋 adalah gambar dua untai kerang mata uang kuno (贝) yang digantung sejajar di satu pikulan. Karena nilai kedua untaian kerang itu setara dan selalu berpasangan, maknanya berkembang menjadi teman sejawat.',
      philosophy: 'Dua untai kerang yang setara bobotnya mencerminkan persahabatan yang sejajar dan saling menguatkan.'
    },
    nan: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Menggabungkan gambar petak sawah (田) di atas dengan gambar alat bajak atau otot tenaga (力) di bawahnya. Dalam masyarakat agraris Lembah Sungai Kuning, pembagian tugas kaum pria yang mengolah lahan berat terukir langsung dalam aksara ini.',
      philosophy: 'Tenaga yang dicurahkan di atas lahan sawah menandai peran laki-laki dalam budaya agraris.'
    },

    // ==================== 4. KATA KERJA HARIAN ====================
    kan: {
      formation: 'compound',
      trad: null,
      era: 'Aksara Klerikal & Reguler',
      history: 'Aksara 看 lahir belakangan (sekitar Dinasti Han/Wei) untuk melengkapi kata kerja melihat: tangan (手) ditempatkan persis di atas mata (目). Gerakan menaungi mata dengan tangan untuk memfokuskan pandangan ke kejauhan menjadi asal visual huruf ini.',
      philosophy: 'Tangan yang meneduhi mata menunjukkan usaha penuh kesadaran untuk melihat jauh dan jelas.'
    },
    ting: {
      formation: 'phonosemantic',
      trad: '聽',
      era: 'Tulang Ramalan → Penyederhanaan 1956',
      history: 'Bentuk klasiknya 聽 sangat kaya makna: punya telinga (耳), hati (心), mata, dan raja—filosofinya "mendengarkan sungguh-sungguh pakai telinga, mata, dan hati". Pada reformasi aksara 1956, bentuk rumit itu disederhanakan memakai komponen mulut (口) dan kapak (斤, penanda bunyi di daerah selatan) menjadi 听.',
      philosophy: 'Dalam bentuk klasiknya 聽, mendengar sejati berarti menyatukan telinga, perhatian mata, dan keikhlasan hati.'
    },
    shuo: {
      formation: 'phonosemantic',
      trad: '說',
      era: 'Aksara Perunggu & Segel',
      history: 'Memakai radikal ucapan/kata (言 di bentuk klasik 說, menjadi 讠 pada versi sederhana) dipadukan dengan 兑 (duì) sebagai penunjuk bunyi sekaligus gagasan "mengalir bebas". Awalnya berarti menjelaskan atau melegakan pikiran seseorang lewat kata-kata.',
      philosophy: 'Kata-kata yang mengalir lancar dan terbuka menjadi jembatan pikiran antarmanusia.'
    },
    chi: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Klerikal & Reguler',
      history: 'Berasal dari gabungan radikal mulut (口) dan komponen bunyi 乞 (qǐ). Dalam tulisan klasik kuno, kata ini awalnya bermakna "gagap" saat berbicara; baru sejak era Dinasti Han–Tang maknanya bergeser menjadi kegiatan mengunyah dan makan menggantikan kata kuno 食 (shí).',
      philosophy: 'Mulut yang terus meminta asupan mencerminkan kebutuhan dasar hidup lewat makan.'
    },
    he: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Segel (小篆)',
      history: 'Terdiri atas radikal mulut (口) dan komponen 曷 (hé) sebagai penunjuk bunyi kuno. Makna awalnya adalah "membentak" atau "berteriak dengan suara parau", lalu seiring perubahan bahasa lisan bergeser menjadi "meneguk air atau minum" karena tenggorokan yang haus.',
      philosophy: 'Mulut yang terbuka lega saat tenggorokan terasa kering menjadi simbol aktivitas minum.'
    },
    xiu: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Salah satu aksara gabungan makna paling puitis dari zaman Dinasti Shang: gambar seorang manusia (亻) yang sedang berdiri bersandar tenang di samping sebatang pohon rindang (木). Di masa itu, berteduh di bawah pohon setelah berjalan jauh adalah cara paling alami untuk beristirahat.',
      philosophy: 'Manusia dan pohon yang berdampingan mengajarkan bahwa istirahat adalah kembali menyatu dengan keteduhan alam.'
    },
    zou: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan & Aksara Perunggu',
      history: 'Di Tulang Ramalan dan Perunggu, bagian atasnya adalah gambar orang yang mengayunkan kedua lengannya dengan cepat (berubah bentuk menjadi 土 karena penyederhanaan kuas) di atas simbol telapak kaki melangkah (止). Dalam bahasa Mandarin kuno, 走 justru berarti "berlari cepat" sebelum melunak menjadi "berjalan".',
      philosophy: 'Lengan yang berayun dan kaki yang melangkah menandai gerak maju tanpa ragu.'
    },
    lai: {
      formation: 'loan',
      trad: '來',
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di prasasti tulang kuno, 來 sebenarnya adalah piktogram tanaman gandum (麦) lengkap dengan bulir dan akarnya, karena gandum diyakini sebagai tanaman pangan yang "datang" dari luar atau anugerah langit. Lama-kelamaan, aksara ini dipinjam khusus untuk kata kerja abstrak "datang", sementara gandum diberi radikal kaki jalan menjadi 麥/麦.',
      philosophy: 'Anugerah panen yang datang dari jauh mengabadikan bentuk gandum sebagai lambang kedatangan.'
    },
    qu: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Dalam tulisan purba, bagian atas 去 adalah bentuk manusia (大) dan bagian bawahnya adalah pintu gua atau bejana tempat tinggal (口/凵). Artinya adalah seseorang yang melangkah meninggalkan rumah atau tempat asalnya untuk pergi ke tempat lain.',
      philosophy: 'Melangkah keluar dari batas tempat tinggal menjadi makna dasar kata "pergi".'
    },
    xue: {
      formation: 'compound',
      trad: '學',
      era: 'Tulang Ramalan → Penyederhanaan 1956',
      history: 'Bentuk klasiknya 學 memperlihatkan dua tangan dari atas sedang menuntun bilah hitung (爻) di atas atap sekolah (冖) tempat seorang anak (子) duduk menyerap ilmu. Bentuk modernnya 学 mempertahankan atap dan sang anak, lalu meringkas tangan serta bilah hitung menjadi tiga titik di atas.',
      philosophy: 'Bimbingan tangan pengajar yang menaungi seorang anak menggambarkan proses belajar lintas generasi.'
    },
    wen: {
      formation: 'phonosemantic',
      trad: '問',
      era: 'Tulang Ramalan & Aksara Perunggu',
      history: 'Menggabungkan gambar daun pintu ganda (門/门) dengan simbol mulut (口) di bagian tengahnya—yang juga berfungsi memberi petunjuk bunyi. Bayangkan seseorang berdiri mengetuk pintu rumah orang lain lalu membuka mulut untuk bertanya.',
      philosophy: 'Bertanya berawal dari keberanian mengetuk pintu dan membuka suara.'
    },
    'shan-flash': {
      formation: 'compound',
      trad: '閃',
      era: 'Aksara Segel (小篆)',
      history: 'Seseorang (人) terlihat mengintip atau melintas amat cepat di celah pintu (門/门) lalu menghilang seketika. Karena gerakan melintas di celah pintu itu hanya tampak sepersekian detik, huruf 闪 dipakai untuk arti berkilat, kilat, atau menghindar cepat.',
      philosophy: 'Sosok yang sekilas tampak di celah pintu menangkap makna sekejap mata.'
    },

    // ==================== 5. WAKTU & TEMPAT ====================
    jin: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Para ahli paleografi melacak 今 sebagai gambar mulut terbalik atau tutup wadah yang mengatup rapat tepat pada momen tertentu. Karena menutup dan menahan isi di dalamnya, maknanya meluas menjadi "detik ini yang sedang hadir" atau "sekarang".',
      philosophy: 'Momen saat ini bagaikan wadah yang menampung tepat apa yang ada di hadapan kita.'
    },
    zao: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan & Aksara Perunggu',
      history: 'Di Tulang Ramalan, 早 memadukan cakram matahari (日) di atas bentuk pucuk tanaman atau baju zirah (甲/十) di bawahnya. Matahari yang baru naik sedikit di atas puncak pohon atau ujung tombak penjaga menandakan waktu fajar dan pagi hari.',
      philosophy: 'Saat matahari baru menyentuh puncak tertinggi bumi, hari baru dimulai.'
    },
    wan: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Segel (小篆)',
      history: 'Menggunakan radikal matahari (日) sebagai penunjuk waktu dan komponen 免 (miǎn, lepas/hilang) sebagai petunjuk bunyi sekaligus gambaran matahari yang mulai tenggelam dan menghilang dari pandangan di ufuk barat.',
      philosophy: 'Ketika matahari berpamitan di cakrawala, waktu beranjak ke malam.'
    },
    nian: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan, 年 adalah gambar sangat jelas dari seorang manusia (人) di bawah yang memanggul seikat besar tangkai padi matang (禾) di punggungnya. Karena padi dipanen satu kali setiap siklus musim penuh, "satu kali panen" menjadi satuan untuk "satu tahun".',
      philosophy: 'Waktu satu tahun bagi peradaban agraris diukur dari satu siklus menanam hingga memanen hasil bumi.'
    },
    'shi-time': {
      formation: 'phonosemantic',
      trad: '時',
      era: 'Aksara Perunggu & Segel',
      history: 'Bentuk klasiknya 時 memakai radikal matahari (日) bersama komponen bunyi 寺 (sì, yang mulanya berarti langkah kaki atau kantor pemerintahan). Pada bentuk sederhana 时, 寺 diganti dengan 寸 (ukuran inci/tangan) sehingga tampak seperti mengukur bayangan matahari pada jam matahari kuno.',
      philosophy: 'Waktu lahir ketika manusia mulai mengukur gerak teratur bayangan matahari.'
    },
    shang: {
      formation: 'ideograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan, 上 digambar sebagai satu garis melengkung panjang di bawah sebagai patokan dasar, dengan garis pendek atau titik melayang tepat di atasnya. Dalam tulisan kuas modern, titik melayang itu berubah menjadi batang tegak bersiku di atas garis horizontal.',
      philosophy: 'Segala arah hanya punya arti bila dibandingkan dengan garis acuan di bawahnya.'
    },
    xia: {
      formation: 'ideograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Kebalikan sempurna dari 上: di Tulang Ramalan, garis acuan panjang berada di atas, sedangkan titik penunjuk berada di bagian bawahnya. Kedua pasangan ini adalah contoh paling klasik dari konsep ideogram dalam sistem penulisan Tiongkok.',
      philosophy: 'Posisi di bawah garis batas langsung menjelaskan arah turun tanpa perlu kata tambahan.'
    },
    zhong: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan, 中 adalah gambar tiang bendera tinggi dengan pita berkibar di atas dan bawah untuk menandai titik pusat markas suku di tengah lapangan. Bentuk tiang dan kotak tengahnya kemudian dirapikan menjadi persegi yang dibelah tepat di tengah.',
      philosophy: 'Tiang panji di pusat kemah menjadi simbol keseimbangan dan posisi tengah.'
    },
    guo: {
      formation: 'compound',
      trad: '國',
      era: 'Tulang Ramalan → Penyederhanaan 1956',
      history: 'Aksara klasiknya 國 (berasal dari 或) menggabungkan penduduk (口), wilayah tanah (一), dan tombak penjaga (戈) yang dikelilingi batas tembok (囗). Dalam penyederhanaan modern, bagian dalam yang rumit itu diganti oleh 玉 (batu giok lambang kedaulatan dan harta negara) di dalam benteng 囗.',
      philosophy: 'Negara adalah wilayah berbatas yang menjaga kedaulatan dan harta berharganya bersama-sama.'
    },
    jia: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di atas terdapat simbol atap rumah (宀), dan di bawahnya terdapat gambar babi ternak (豕). Bagi masyarakat Tiongkok purba yang baru beralih dari hidup nomaden ke menetap, memiliki atap pelindung dengan hewan ternak di dalamnya berarti sebuah keluarga telah mapan berumah tangga.',
      philosophy: 'Atap yang menaungi kehidupan dan sumber pangan menjadi lambang sejati sebuah rumah.'
    },
    men: {
      formation: 'pictograph',
      trad: '門',
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Bentuk klasiknya 門 persis gambar dua daun pintu berengsel yang berhadapan simetris. Karena terlalu sering muncul sebagai komponen huruf lain dan memakan banyak goresan, gaya tulisan kursif merangkum dua daun pintu itu menjadi bentuk ringkas 门.',
      philosophy: 'Dua daun pintu berhadapan menjadi gerbang keluar-masuknya interaksi sosial.'
    },
    'xiao-school': {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Segel & Klerikal',
      history: 'Menggunakan radikal pohon/kayu (木) dan komponen bunyi 交 (jiāo). Pada zaman kuno, 校 berarti palang atau pagar kayu penghalang (atau pasung kayu), lalu dipakai untuk bangunan tempat melatih panahan serta berkumpul belajar sebelum resmi bermakna "sekolah".',
      philosophy: 'Bangunan kayu tempat berbagai pikiran saling bertemu menjadi cikal bakal ruang sekolah.'
    },

    // ==================== 6. SIFAT & PERASAAN ====================
    duo: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan, 夕 awalnya adalah gambar potongan daging (mirip 月/肉). Menumpuk dua potong daging besar satu di atas yang lain dalam jamuan atau sesaji kuno langsung memberi kesan berlimpah dan "banyak".',
      philosophy: 'Menumpuk dua hal yang sama menjadi cara paling lugas menyatakan kelimpahan.'
    },
    shao: {
      formation: 'ideograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan, huruf 小 (tiga butiran pasir) dan 少 (empat butiran pasir yang lebih menyebar) berkerabat sangat dekat. Dalam evolusi selanjutnya, 少 mendapat tarikan garis miring panjang ke kiri seolah menyapu sisa butiran menjadi tinggal sedikit.',
      philosophy: 'Butiran yang sudah kecil lalu disapu sebagian menyisakan makna "sedikit".'
    },
    gao: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Merupakan sketsa menara pantau atau istana bertingkat dengan atap lancip di puncak, ruang atas, dan gerbang lengkung megah di lantai dasar. Karena bangunan bertingkat seperti itu menjulang di atas rumah penduduk biasa, ia langsung menjadi kata untuk "tinggi".',
      philosophy: 'Siluet menara bertingkat mengabadikan kesan ketinggian yang mengesankan pandangan.'
    },
    'xin-new': {
      formation: 'phonosemantic',
      trad: null,
      era: 'Tulang Ramalan & Aksara Perunggu',
      history: 'Di sebelah kiri terdapat pohon atau bahan kayu (親 tanpa mata) dan di kanan adalah gambar kapak (斤). Awalnya huruf ini bermakna "menebang kayu segar" untuk kayu bakar atau bangunan; kayu yang baru dipotong selalu tampak segar, wangi, dan "baru".',
      philosophy: 'Kayu segar yang baru saja disentuh bilah kapak melahirkan konsep tentang sesuatu yang baru.'
    },
    lao: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan, 老 menggambarkan sosok orang tua yang punggungnya membungkuk dengan rambut panjang tergerai sambil memegang tongkat penopang di tangannya. Tongkat tersebut pada bentuk modern menyatu menjadi goresan bengkok 匕 di bagian bawah.',
      philosophy: 'Rambut memanjang dan tongkat penopang menggambarkan kebijaksanaan usia lanjut.'
    },
    kuai: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Segel & Klerikal',
      history: 'Memakai radikal hati (忄, variasi tegak dari 心) dengan komponen bunyi 夬 (guài). Makna asalnya adalah rasa "puas, lega, dan senang hati" (seperti dalam kata 快乐 bahagia); karena hati yang ringan selalu terasa gesit, maknanya meluas menjadi "cepat".',
      philosophy: 'Perasaan gembira membuat langkah dan waktu terasa berjalan lebih cepat.'
    },
    man: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Klerikal & Reguler',
      history: 'Terdiri atas radikal hati (忄) dan komponen bunyi 曼 (màn, panjang terulur). Awalnya menggambarkan sikap batin yang lalai, santai, atau kurang hormat; karena sifat yang santai berlarut-larut tidak terburu-buru, maknanya bergeser menjadi "lambat".',
      philosophy: 'Batin yang santai dan memanjangkan tempo melahirkan gerak yang lambat.'
    },
    mang: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Klerikal & Reguler',
      history: 'Memadukan radikal hati (忄) dengan 亡 (wáng, hilang atau lari). Ketika seseorang dikejar pekerjaan tanpa henti, hatinya seolah ikut "hilang" dan tak lagi sempat merasa tenang—persis gambaran kondisi "sibuk".',
      philosophy: 'Kesibukan berlebihan sering membuat hati kehilangan ketenangannya.'
    },
    pa: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Klerikal & Reguler',
      history: 'Gabungan radikal hati (忄) dan 白 (bái, putih, sekaligus penunjuk bunyi). Pada awalnya bermakna "tenang tanpa pamrih", namun dalam penggunaan modern lebih menonjolkan makna "takut"—seolah jantung berdebar sampai wajah memucat putih.',
      philosophy: 'Saat hati goyah oleh ketakutan, rona wajah kerap berubah sepucat putih.'
    },
    an: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan, 安 jelas memperlihatkan gambar seorang perempuan (女) duduk tenang berlindung di bawah atap rumah (宀). Di tengah zaman perang antar-klan purba, keluarga yang berada aman di dalam rumah adalah wujud ketenteraman sejati.',
      philosophy: 'Ketenangan batin bermula dari rasa aman dan terlindung di dalam rumah sendiri.'
    },
    jian: {
      formation: 'compound',
      trad: null,
      era: 'Aksara Modern / Rakyat',
      history: 'Merupakan contoh aksara gabungan makna yang sangat cerdas: meletakkan 小 (kecil) tepat di atas 大 (besar). Benda apa pun yang bagian atasnya mengecil sementara alas bawahnya melebar pasti memiliki ujung yang runcing atau tajam.',
      philosophy: 'Kecil di puncak dan besar di dasar secara alami membentuk sudut yang tajam.'
    },
    wai: {
      formation: 'compound',
      trad: null,
      era: 'Aksara Reguler Populer',
      history: 'Diciptakan dengan menumpuk 不 (tidak) tepat di atas 正 (lurus/benar). Jika sesuatu sudah jelas-jelas "tidak lurus", maka bentuk atau posisinya pasti miring, bengkok, atau menyimpang.',
      philosophy: 'Apa yang tidak lagi berada di jalur lurus secara harfiah berarti miring.'
    },

    // ==================== 7. MAKANAN & ALAM SEKITAR ====================
    mi: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan, 米 dilukis sebagai enam atau beberapa butir biji padi-padian kecil yang terlepas di sekitar tangkai jerami atau tanda pemisah. Dalam bentuk reguler, tangkai pemisah itu menjadi tanda tambah (+) yang mengapit empat butir beras.',
      philosophy: 'Butiran-butiran kecil yang terpisah dari tangkainya merekam wujud beras sebagai pangan pokok.'
    },
    cha: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Dinasti Tang (~Abad ke-8 M)',
      history: 'Awalnya minuman teh ditulis dengan huruf 荼 (tú, tumbuhan pahit). Baru pada era Dinasti Tang—terutama setelah ahli teh Lu Yu menulis kitab "Cha Jing"—satu garis horizontal dihilangkan dari 荼 sehingga lahir aksara khusus 茶 (chá) dengan tiga bagian: daun (艹), manusia (人), dan pohon (木).',
      philosophy: 'Manusia berada tepat di antara daun dan pohon, merangkum tradisi memetik dan menyeduh teh.'
    },
    cai: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Segel (小篆)',
      history: 'Memadukan radikal tumbuhan (艹) di atas dengan 采 (cǎi, tangan memetik buah/daun dari pohon) di bawah sebagai bunyi sekaligus makna tambahan. Sayuran dan lauk pada masa awal adalah tanaman hijau yang langsung dipetik dari kebun.',
      philosophy: 'Tumbuhan segar yang dipetik langsung oleh tangan menjadi sumber masakan sehari-hari.'
    },
    'yu-fish': {
      formation: 'pictograph',
      trad: '魚',
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan, 魚 digambar persis seekor ikan utuh: kepala di atas, tubuh penuh sisik berpetak di tengah, sirip samping, dan ekor bercabang di bawah. Saat disederhanakan pada 1956, empat titik sirip/ekor dirapikan menjadi satu garis mendatar di dasar 鱼.',
      philosophy: 'Anatomi kepala, badan bersisik, dan ekor tergambar utuh dari atas ke bawah.'
    },
    xian: {
      formation: 'compound',
      trad: '鮮',
      era: 'Aksara Segel & Klerikal',
      history: 'Menggabungkan simbol ikan (鱼) dan domba (羊) berdampingan. Dalam kuliner Tiongkok kuno, ikan yang baru ditangkap dari air dan daging domba yang empuk merupakan dua bahan makanan terbaik—pertemuan keduanya melahirkan kata "segar" dan "gurih lezat" (umami).',
      philosophy: 'Paduan hasil laut dan hasil darat terbaik menjadi standar rasa paling segar.'
    },
    hua: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Dinasti Wei-Jin (~Abad 3–5 M)',
      history: 'Pada masa paling kuno, bunga ditulis 華 (huá). Karena 華 terlalu rumit, masyarakat menciptakan aksara 花 yang memadukan radikal rumput/tanaman (艹) dengan 化 (huà, berubah) sebagai bunyi sekaligus gagasan tumbuhan yang "berubah" mekar menjadi bunga.',
      philosophy: 'Bunga adalah momen ketika tanaman mengalami perubahan wujud paling indah.'
    },
    cao: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Segel (小篆)',
      history: 'Menggunakan radikal tumbuhan ganda (艹) di atas dan komponen 早 (zǎo) di bawah sebagai penunjuk bunyi kuno. Awalnya 艸 (dua tunas rumput) sudah berarti rumput, lalu ditambah 早 menjadi 草 untuk membedakan kata benda "rumput" dari radikalnya saja.',
      philosophy: 'Dua tunas kecil yang tumbuh berderet di pagi hari mewakili rerumputan di alam.'
    },
    'he-river': {
      formation: 'phonosemantic',
      trad: null,
      era: 'Tulang Ramalan & Aksara Perunggu',
      history: 'Terdiri dari radikal tiga tetes air (氵) di kiri dan 可 (kě) sebagai penunjuk bunyi di kanan. Pada mulanya, kata 河 dipakai secara khusus sebagai nama diri untuk Sungai Kuning (黄河) di Tiongkok Utara, sebelum akhirnya meluas menjadi istilah umum untuk "sungai".',
      philosophy: 'Aliran air besar yang menopang lahirnya peradaban Lembah Sungai Kuning.'
    },
    hai: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Perunggu & Segel',
      history: 'Menggabungkan radikal air (氵) dengan 每 (měi, setiap/induk) sebagai petunjuk bunyi dan nuansa makna. Karena setiap sungai pada akhirnya mengalir berkumpul di satu tempat yang sama, laut dipahami sebagai muara induk dari seluruh air di bumi.',
      philosophy: 'Setiap tetes air sungai bertemu dan menyatu di lautan yang luas.'
    },
    lei: {
      formation: 'compound',
      trad: '淚',
      era: 'Aksara Klerikal & Reguler',
      history: 'Pada bentuk klasiknya 淚, ia menggabungkan air (氵) dengan 戾 (bunyi lì/lèi). Varian populer yang kemudian dipilih sebagai bentuk resmi adalah 泪: tiga tetes air (氵) tepat di sebelah mata (目)—jelas, ringkas, dan langsung melukiskan air mata.',
      philosophy: 'Ketika air bertemu langsung dengan mata, lahir ungkapan emosi paling jujur: air mata.'
    },
    yan: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Menumpuk dua huruf api (火) secara vertikal ke atas melambangkan nyala api yang berkobar tinggi dan memancarkan hawa panas terik. Dalam konteks medis modern, maknanya meluas ke "peradangan" karena area tubuh yang meradang terasa panas seperti terbakar.',
      philosophy: 'Api di atas api menandakan panas yang memuncak ke atas.'
    },
    shu: {
      formation: 'pictograph',
      trad: '書',
      era: 'Aksara Perunggu → Penyederhanaan 1956',
      history: 'Bentuk klasiknya 書 melukis tangan yang memegang kuas tulis (聿) di atas wadah tinta atau ucapan (曰), yang bermakna "menulis" atau "catatan tertulis". Bentuk modernnya 书 diambil langsung dari gaya tulisan kaligrafi kursif (草书) yang luwes dan cepat.',
      philosophy: 'Dari tangan pemegang kuas yang merekam kata, lahir tradisi menulis dan buku.'
    },

    // ==================== 8. PERCAKAPAN INTI ====================
    ni: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Dinasti Tang–Song',
      history: 'Dalam bahasa Mandarin paling kuno, kata "kamu" ditulis dengan 爾 (ěr) atau 女/汝. Baru kemudian ditambahkan radikal orang berdiri (亻) di sebelah 尔 (bentuk singkat dari 爾) untuk menegaskan bahwa yang disapa adalah manusia di hadapan pembicara.',
      philosophy: 'Menambahkan radikal manusia memperjelas sapaan langsung kepada sesama.'
    },
    wo: {
      formation: 'loan',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan Dinasti Shang, 我 sebenarnya adalah gambar senjata tombak atau kapak bergerigi tiga dengan gagang panjang—senjata upacara dan pertahanan kuno. Karena kata ganti orang pertama "aku" sangat abstrak untuk digambar, bunyi senjata ini (wǒ) dipinjam untuk arti "saya".',
      philosophy: 'Senjata penjaga diri dari zaman Shang dipinjam bunyinya untuk menyebut identitas diri "aku".'
    },
    'ta-he': {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Klerikal & Reguler',
      history: 'Awalnya huruf 他 (gabungan orang 亻 dan 也) bermakna "yang lain" atau netral bagi siapa saja (baik laki-laki maupun perempuan). Baru pada awal abad ke-20 (sekitar Gerakan 4 Mei tahun 1918–1920), 他 dikhususkan untuk dia laki-laki atau netral setelah huruf 她 diperkenalkan.',
      philosophy: 'Orang lain yang juga hadir di ruang yang sama melahirkan kata ganti orang ketiga.'
    },
    'ta-she': {
      formation: 'phonosemantic',
      trad: null,
      era: 'Awal Abad ke-20 (~1918 M)',
      history: 'Aksara 她 tergolong sangat muda dalam sejarah Hanzi! Sebelum tahun 1918, tidak ada pembeda gender tulisan untuk "dia". Sastrawan Liu Bannong mengusulkan mengganti radikal 亻 pada 他 menjadi radikal perempuan 女 agar terjemahan kata "she" dalam sastra Barat lebih jelas.',
      philosophy: 'Aksara dapat terus berevolusi mengikuti kebutuhan bahasa modern tanpa meninggalkan sistem radikal klasik.'
    },
    'shi-be': {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan & Aksara Perunggu',
      history: 'Di atas ada matahari (日) dan di bawah ada komponen lurus/berjalan tepat (正). Makna asalnya adalah "lurus, benar, tepat di bawah cahaya terang matahari". Sejak akhir masa Dinasti Han, kata ini mulai berfungsi sebagai kopula "adalah" untuk membenarkan identitas sesuatu.',
      philosophy: 'Sesuatu yang terbukti lurus di bawah cahaya terang menjadi dasar kata "benar" dan "adalah".'
    },
    bu: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Para peneliti paleografi menemukan bahwa 不 awalnya adalah gambar kelopak bunga atau akar biji tanaman yang mengarah ke bawah, lalu dipinjam bunyinya untuk kata negasi "tidak". Secara visual populer, orang juga sering membayangkannya sebagai tunas yang terhalang garis batas di atas.',
      philosophy: 'Piktogram kelopak bunga kuno ini dipinjam bunyinya menjadi kata penyangkalan paling dasar.'
    },
    you: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan dan Perunggu, 有 adalah gambar tangan kanan (又) yang sedang memegang sepotong daging (肉, yang dalam aksara modern berubah wujud menjadi 月). Dalam masyarakat purba, memegang makanan di tangan secara nyata berarti "memiliki" atau "ada".',
      philosophy: 'Sesuatu yang nyata berada di genggaman tangan mendefinisikan arti "punya".'
    },
    zai: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Tulang Ramalan & Aksara Perunggu',
      history: 'Menggabungkan 才 (cái, tunas tanaman yang menembus tanah sekaligus petunjuk bunyi) dengan radikal tanah (土). Tumbuhan yang berakar kokoh di atas tanah menandakan sesuatu yang eksis, menetap, dan berada di suatu tempat.',
      philosophy: 'Berakar di atas tanah melambangkan keberadaan yang nyata di suatu tempat.'
    },
    'ma-q': {
      formation: 'phonosemantic',
      trad: '嗎',
      era: 'Dinasti Song–Yuan',
      history: 'Lahir untuk mencatat bahasa lisan sehari-hari: radikal mulut (口) menandakan partikel ujaran atau suara, dipadukan dengan 马 (kuda, mǎ) murni sebagai penanda pelafalan "ma" bernada netral di akhir kalimat tanya.',
      philosophy: 'Radikal mulut menangkap intonasi ucapan lisan yang mengubah pernyataan menjadi pertanyaan.'
    },
    'hua-speech': {
      formation: 'phonosemantic',
      trad: '話',
      era: 'Aksara Segel & Klerikal',
      history: 'Bentuk klasiknya 話 menggabungkan radikal kata/ucapan (言, disederhanakan menjadi 讠) dengan 舌 (lidah, yang awalnya berasal dari komponen 𠯑 "menyatukan ucapan baik"). Bahasa lisan memang berawal dari kata-kata yang diartikulasikan oleh lidah.',
      philosophy: 'Ucapan yang keluar lewat gerak lidah menyatukan gagasan menjadi bahasa.'
    },
    cong: {
      formation: 'compound',
      trad: '從',
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Pada prasasti tulang kuno, 从 digambar persis dua sosok manusia (人) berjalan beriringan satu di belakang yang lain. Bentuk klasiknya 從 menambahkan radikal jalan dan langkah kaki (彳 dan 止), namun reformasi 1956 mengembalikannya ke bentuk purba Tulang Ramalan yang paling murni: 从.',
      philosophy: 'Satu manusia melangkah mengikuti jejak manusia di depannya melahirkan arti "mengikuti" dan "dari".'
    },
    ai: {
      formation: 'phonosemantic',
      trad: '愛',
      era: 'Aksara Segel (小篆) → Penyederhanaan 1956',
      history: 'Dalam bentuk klasiknya 愛, di bagian tengah tepat di bawah atap pelindung terdapat radikal hati (心), sedangkan di bawahnya ada kaki berjalan perlahan (夂)—seolah menggambarkan kasih sayang yang tulus dari lubuk hati. Pada tahun 1956, bagian tengah 心 diganti dengan 友 (sahabat) mengikuti tulisan kursif agar lebih cepat ditulis menjadi 爱.',
      philosophy: 'Bentuk klasiknya 愛 menaruh "hati" tepat di pusat kata, mengingatkan bahwa cinta sejati berakar pada ketulusan hati.'
    },

    // ==================== 9. JADWAL, KERJA & HOBI ====================
    xing: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Tulang Ramalan & Aksara Perunggu',
      history: 'Di Tulang Ramalan, 曐 digambar sebagai tiga bulatan cahaya kecil di langit (晶) di atas tumbuhan 生 (bunyi shēng/xīng). Bentuk akhirnya 星 meringkas tiga matahari menjadi satu 日 di atas 生; karena benda langit dipakai melacak waktu, 星 lalu masuk ke kata 星期 (minggu/pekan).',
      philosophy: 'Cahaya yang lahir di langit malam menuntun manusia mengukur peredaran hari dan pekan.'
    },
    'qi-period': {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Perunggu & Segel',
      history: 'Menggabungkan komponen bunyi 其 (qí, awalnya gambar keranjang anyaman) dengan radikal bulan (月) sebagai penunjuk waktu. Karena peredaran bulan dari purnama ke bulan baru terjadi dalam siklus tetap, 期 dipakai untuk menyebut jangka waktu, janji temu, dan hari dalam sepekan.',
      philosophy: 'Siklus bulan di langit menjadi kalender alami bagi janji dan jadwal manusia.'
    },
    'hao-num': {
      formation: 'compound',
      trad: '號',
      era: 'Tulang Ramalan → Penyederhanaan 1956',
      history: 'Bentuk klasiknya 號 memadukan mulut berteriak keras (号) dengan radikal harimau (虍) yang melambangkan suara auman lantang. Dalam penyederhanaan modern, bagian harimau dihapus sehingga kembali ke bentuk dasar 号: mulut di atas tarikan napas untuk menyerukan nomor atau tanggal.',
      philosophy: 'Seruan lantang menjadi tanda pengenal urutan—mulai dari tanggal kalender hingga nomor.'
    },
    hui: {
      formation: 'compound',
      trad: '會',
      era: 'Tulang Ramalan & Aksara Segel',
      history: 'Bentuk klasiknya 會 melukiskan tutup wadah yang mengatup rapat di atas wadah makanan tempat semua isi berkumpul bersama. Bentuk sederhana 会 diambil dari tulisan kursif: atap pertemuan 人 di atas awan ucapan 云, melambangkan perkumpulan sekaligus kemampuan yang dikuasai lewat belajar.',
      philosophy: 'Pertemuan banyak gagasan melahirkan pemahaman dan keahlian baru.'
    },
    zuo: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Klerikal & Reguler',
      history: 'Merupakan varian kata kerja yang muncul belakangan untuk membedakan arti "membuat/mengerjakan" dari 作 (zuò). Menggabungkan radikal orang berdiri (亻) dengan 故 (gù, sebab/urusan) sebagai penanda bunyi sekaligus gambaran manusia yang menggarap suatu urusan.',
      philosophy: 'Ketika manusia turun tangan menggarap suatu urusan, lahirlah karya nyata.'
    },
    fan: {
      formation: 'phonosemantic',
      trad: '飯',
      era: 'Aksara Segel & Klerikal',
      history: 'Menggunakan radikal makanan (食 di bentuk klasik 飯, diringkas menjadi 饣 pada bentuk sederhana) dipadukan dengan komponen bunyi 反 (fǎn). Awalnya berarti nasi matang dari beras atau jawawut, lalu meluas menjadi sebutan umum untuk hidangan makan.',
      philosophy: 'Radikal pangan menandai makanan pokok sebagai penopang tenaga harian.'
    },
    dian: {
      formation: 'pictograph',
      trad: '電',
      era: 'Tulang Ramalan → Penyederhanaan 1956',
      history: 'Di Tulang Ramalan, 電 awalnya hanya berupa garis kilatan petir menyambar; pada Aksara Segel ditambahkan radikal hujan (雨) di atasnya menjadi 電 karena kilat selalu muncul saat badai hujan. Reformasi 1956 menyederhanakannya menjadi 电 yang langsung menonjolkan kilatan petirnya.',
      philosophy: 'Kilatan petir dari langit menjadi nama bagi energi listrik modern.'
    },
    nao: {
      formation: 'phonosemantic',
      trad: '腦',
      era: 'Aksara Segel & Klerikal',
      history: 'Bentuk klasiknya 腦 memakai radikal daging/tubuh (月/肉) dengan bagian kanan bergambar rambut, tengkorak, dan isinya. Bentuk modern 脑 mempertahankan radikal tubuh di kiri dan meringkas bagian tengkorak serta jaringan saraf di kanan.',
      philosophy: 'Organ di dalam ruang kepala yang terlindung tengkorak adalah pusat pikiran dan ingatan.'
    },
    'xi-joy': {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Bagian atas 喜 (壴) adalah gambar genderang perayaan berhias jumbai di atas dudukan kayu, sedangkan bagian bawahnya adalah mulut (口) yang tertawa gembira. Di Tiongkok kuno, menabuh genderang sambil bersorak adalah perayaan atas kabar baik atau panen.',
      philosophy: 'Tabuhan musik dan tawa mulut bersama menciptakan suasana sukacita.'
    },
    huan: {
      formation: 'phonosemantic',
      trad: '歡',
      era: 'Aksara Segel → Penyederhanaan 1956',
      history: 'Bentuk klasiknya 歡 memiliki burung berjambul (雚) di sebelah kiri dan orang membuka mulut berseru (欠) di sebelah kanan. Pada penyederhanaan 1956, bagian kiri yang rumit diganti dengan simbol tangan 又, menjaga kesan seseorang yang melambai gembira.',
      philosophy: 'Tangan terbuka dan seruan ceria menjadi ekspresi kebahagiaan saat bertemu.'
    },
    'dian-dot': {
      formation: 'phonosemantic',
      trad: '點',
      era: 'Aksara Segel → Penyederhanaan 1956',
      history: 'Bentuk klasiknya 點 memakai radikal hitam/jelaga (黑) dan 占 (zhān) untuk arti "titik tinta hitam kecil". Bentuk sederhana 点 mengganti 黑 dengan 占 dan empat titik api 灬 di bawahnya sehingga jauh lebih ringkas saat dipakai menulis jam waktu.',
      philosophy: 'Satu titik kecil di atas papan menjadi penanda presisi waktu dan tanda baca.'
    },
    'ban-half': {
      formation: 'ideograph',
      trad: null,
      era: 'Aksara Perunggu & Segel',
      history: 'Terdiri atas radikal pisau/pembagi 八 ("memisah menjadi dua") tepat di atas gambar seekor kerbau (牛). Dalam masyarakat kuno, membelah seekor hewan ternak menjadi dua bagian simetris melahirkan konsep tepat "setengah".',
      philosophy: 'Satu garis tengah yang membelah keutuhan menjadi dua bagian sama besar adalah definisi setengah.'
    },

    // ==================== 10. BELANJA, TEMPAT & AKTIVITAS ====================
    mai: {
      formation: 'compound',
      trad: '買',
      era: 'Tulang Ramalan → Penyederhanaan 1956',
      history: 'Bentuk klasiknya 買 menggabungkan jaring/keranjang (网) di atas kerang mata uang kuno (贝)—menggambarkan tindakan menukar uang kerang untuk membawa pulang barang dalam keranjang. Bentuk sederhana 买 meringkas kerang menjadi 头 di bagian bawah.',
      philosophy: 'Menukar nilai demi mengisi keranjang kebutuhan merupakan awal kegiatan jual beli.'
    },
    xiang: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Segel (小篆)',
      history: 'Memadukan 相 (xiāng, mata memandang pohon untuk menilai) di atas radikal hati (心). Ketika sesuatu sudah tidak ada di depan mata namun bayangannya masih muncul di dalam hati, terjadilah aktivitas berpikir, merindukan, atau berkeinginan.',
      philosophy: 'Pikiran dan keinginan tumbuh saat hati memandang kembali bayangan di ingatan.'
    },
    'zuo-sit': {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan dan Perunggu, 坐 menggambarkan dua orang (从) saling berhadapan duduk di atas tanah (土) untuk berdiskusi atau beristirahat—mengingat masyarakat Tiongkok kuno terbiasa duduk bersimpuh di atas tikar lantai.',
      philosophy: 'Dua manusia yang duduk setara di atas bumi melambangkan dialog dan ketenangan.'
    },
    che: {
      formation: 'pictograph',
      trad: '車',
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Bentuk klasiknya 車 adalah gambar kereta kuda dilihat dari atas: kotak tempat duduk di tengah, dua roda besar di kiri-kanan, dan gandar panjang di tengahnya. Bentuk modern 车 diambil dari gaya tulisan kursif yang menyambung roda dan gandar dalam empat goresan.',
      philosophy: 'Roda yang berputar di atas poros mengantarkan manusia melampaui batas jarak.'
    },
    'ban-work': {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan & Aksara Segel',
      history: 'Menempatkan dua potong batu giok (玉/王) dengan sebilah pisau (刂) tepat di tengahnya. Makna aslinya adalah "membagi giok secara adil", yang kemudian berkembang menjadi pembagian tugas bergiliran—seperti giliran kerja (上班/下班) dan kelompok kelas.',
      philosophy: 'Pembagian tugas yang adil seperti membelah giok menjaga keteraturan kerja sama.'
    },
    ke: {
      formation: 'phonosemantic',
      trad: '課',
      era: 'Aksara Segel (小篆)',
      history: 'Menggabungkan radikal ucapan (言/讠) dengan 果 (guǒ, buah) sebagai penunjuk bunyi sekaligus gagasan "hasil yang diuji". Pada awalnya bermakna menguji kemampuan atau menilai hasil belajar lewat tanya jawab lisan.',
      philosophy: 'Belajar di kelas adalah percakapan terarah yang membuahkan pemahaman.'
    },
    'yuan-court': {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Klerikal & Reguler',
      history: 'Menggunakan radikal gundukan/tembok keliling (阝) di kiri dan 完 (wán, utuh) di kanan sebagai penunjuk bunyi sekaligus makna "dikelilingi tembok pelindung secara utuh". Dari arti halaman berpagar, maknanya meluas ke gedung lembaga seperti rumah sakit (医院).',
      philosophy: 'Dinding yang melingkupi ruang bersama memberi wadah bagi layanan publik.'
    },
    'yi-med': {
      formation: 'compound',
      trad: '醫',
      era: 'Tulang Ramalan → Penyederhanaan 1956',
      history: 'Bentuk klasiknya 醫 sangat kaya detail: di kiri atas ada kotak berisi anak panah/jarum bedah (医), di kanan atas tangan memegang alat, dan di bawah ada guci arak obat (酉) karena arak dahulu dipakai sebagai disinfektan dan pelarut herbal. Bentuk modern 医 mengambil bagian kotak jarumnya saja.',
      philosophy: 'Ketelitian mengeluarkan sumber sakit dan meracik obat adalah inti ilmu penyembuhan.'
    },
    'dian-shop': {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Klerikal & Reguler',
      history: 'Terdiri atas radikal atap bangunan lebar (广) dan 占 (zhàn, menempati tempat). Menggambarkan bangunan beratap tempat pedagang menempati lapak untuk menjual barang atau menjamu pelancong.',
      philosophy: 'Ruang beratap tempat bertemunya kebutuhan dan penyedia jasa melahirkan kedai dan toko.'
    },
    fang: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Segel (小篆)',
      history: 'Menggabungkan radikal pintu tunggal (户, kamar dalam rumah) dengan 方 (fāng, persegi/arah sekaligus petunjuk bunyi). Dalam arsitektur halaman Tiongkok kuno, 房 merujuk pada ruang kamar samping yang berbentuk persegi rapi.',
      philosophy: 'Pintu yang menjaga batas ruang persegi menciptakan tempat tinggal yang privat dan nyaman.'
    },
    mao: {
      formation: 'phonosemantic',
      trad: '貓',
      era: 'Aksara Segel & Klerikal',
      history: 'Menggunakan radikal hewan bertaring/bercakar (豸 pada bentuk kuno atau 犭 pada modern) dipadukan dengan 苗 (miáo, tunas sawah sekaligus peniru bunyi "meong"). Kucing dipelihara di lumbung desa untuk menjaga hasil panen dari tikus.',
      philosophy: 'Suara "miao" yang akrab di ladang dan rumah mengabadikan sahabat berbulu penjaga panen.'
    },
    zhuo: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Dinasti Song–Ming',
      history: 'Dahulu ditulis 卓, lalu ditambahkan radikal kayu (木) di bagian bawah untuk menegaskan bahwa benda ini terbuat dari papan kayu berkaki tegak. Meja tinggi baru populer di Tiongkok sejak era Dinasti Tang–Song menggantikan budaya duduk lesehan di tikar.',
      philosophy: 'Papan kayu yang ditinggikan mengubah cara manusia bekerja, menulis, dan makan bersama.'
    },

    // ==================== 11. PERJALANAN & INTERAKSI ====================
    gei: {
      formation: 'phonosemantic',
      trad: '給',
      era: 'Aksara Segel (小篆)',
      history: 'Memakai radikal benang sutra (糸/纟) dan 合 (hé, menyatukan). Makna awalnya adalah "pasokan yang cukup dan saling melengkapi", karena dahulu kain sutra merupakan barang berharga sekaligus alat bayar; dari arti memasok, maknanya bergeser menjadi "memberi".',
      philosophy: 'Memberi berawal dari kecukupan yang dibagikan untuk menyatukan hubungan antarmanusia.'
    },
    rang: {
      formation: 'phonosemantic',
      trad: '讓',
      era: 'Aksara Segel → Penyederhanaan 1956',
      history: 'Bentuk klasiknya 讓 memakai radikal ucapan (言) dan 襄 (xiāng). Dalam budaya kesopanan Tiongkok, makna aslinya adalah "mengalah dengan hormat" atau mempersilakan orang lain terlebih dahulu, sebelum juga dipakai dalam pola kalimat "membiarkan/menyuruh".',
      philosophy: 'Kerendahan hati lewat kata-kata yang mempersilakan orang lain adalah inti tata krama.'
    },
    'jie-meet': {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Segel (小篆)',
      history: 'Terdiri atas radikal tangan (扌) di kiri dan 妾 (qiè) sebagai penunjuk bunyi kuno di kanan. Makna dasarnya adalah "menyambung" dua ujung dengan tangan, atau menyambut dan menjemput tamu yang baru tiba.',
      philosophy: 'Uluran tangan menyambungkan jarak antara tuan rumah dan tamu yang datang.'
    },
    bang: {
      formation: 'phonosemantic',
      trad: '幫',
      era: 'Aksara Klerikal → Penyederhanaan 1956',
      history: 'Bentuk klasiknya 幫 memadukan bunyi 封/邦 dengan radikal kain pengikat sepatu (巾). Awalnya berarti bagian kain samping penguat kulit sepatu; karena penguat itu menopang bentuk sepatu agar kokoh, maknanya meluas menjadi "membantu dan mendukung".',
      philosophy: 'Bantuan yang tulus bagaikan jahitan penguat yang menjaga langkah seseorang tetap kokoh.'
    },
    dong: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Dinasti Tang–Song',
      history: 'Menggabungkan radikal hati/pikiran (忄) dengan 董 (dǒng, menata dan memeriksa dengan teliti). Ketika pikiran yang semula kusut atau bingung selesai ditata oleh hati, seseorang pun mencapai titik "paham" dan mengerti.',
      philosophy: 'Mengerti bukan sekadar mendengar kata, melainkan menatanya jernih di dalam hati.'
    },
    zhan: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Klerikal & Reguler',
      history: 'Memadukan komponen 立 (berdiri tegak) dan 占 (zhàn, menempati suatu titik). Selain berarti tindakan berdiri, pada zaman dinasti kuno 站 dipakai sebagai nama pos pergantian kuda kurir—yang kini menjadi kata modern untuk halte bus dan stasiun kereta.',
      philosophy: 'Berdiri menempati satu titik temu melahirkan ruang tunggu bagi para pelancong.'
    },
    'yuan-far': {
      formation: 'phonosemantic',
      trad: '遠',
      era: 'Tulang Ramalan → Penyederhanaan 1956',
      history: 'Memakai radikal jalan kaki (辶) bersama komponen bunyi 袁 (yuán) di bentuk klasik 遠, yang disederhanakan menjadi 元 (yuán) pada 1956. Setiap kata yang berimbuhan radikal 辶 selalu berhubungan dengan perjalanan, arah, atau jarak tempuh.',
      philosophy: 'Jauh tidak diukur hanya dengan mata, melainkan lewat langkah perjalanan yang ditempuh.'
    },
    piao: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Segel & Klerikal',
      history: 'Bentuk awalnya 票 melukiskan nyala api atau percikan bara ringan yang beterbangan ke atas (berubah wujud menjadi 覀 di atas 示). Karena kertas ringan mudah terbang seperti percikan api, huruf ini kemudian dipakai untuk menyebut secarik kertas tanda bukti atau tiket.',
      philosophy: 'Secarik kertas tanda bukti menjadi kunci akses menuju perjalanan dan pertunjukan.'
    },
    bie: {
      formation: 'compound',
      trad: '別',
      era: 'Tulang Ramalan & Aksara Segel',
      history: 'Bentuk klasiknya 別 menampilkan pisau (刂) yang memisahkan tulang dari daging, sehingga makna asalnya adalah "memisahkan" atau "berpisah" (seperti dalam kata 告别 perpisahan). Dari arti berbeda/terpisah, ia lalu berkembang menjadi kata larangan halus "jangan".',
      philosophy: 'Memisahkan jalan agar tidak melangkah ke arah yang keliru melahirkan kata "jangan".'
    },
    'hui-back': {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan, 回 digambar persis seperti pusaran air spiral yang berputar berulang kali kembali ke titik semula. Dalam tulisan persegi modern, garis spiral itu dirapikan menjadi dua kotak konsentris yang melambangkan gerak berbalik arah.',
      philosophy: 'Gerak melingkar yang selalu menuntun kembali ke titik asal adalah makna pulang.'
    },
    'xi-wash': {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Segel (小篆)',
      history: 'Menggabungkan radikal tiga tetes air (氵) dengan 先 (xiān, melangkah di depan/terlebih dahulu). Makna asalnya adalah membasuh kaki dengan air sebelum memasuki ruangan rumah atau upacara—yang kemudian meluas menjadi mencuci apa saja.',
      philosophy: 'Membasuh diri dengan air lebih dahulu adalah awal kebersihan sebelum melangkah.'
    },
    'lei-tired': {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan & Aksara Segel',
      history: 'Menggabungkan gambar petak sawah (田) di atas dengan tali pengikat atau gulungan benang (糸) di bawah. Dahulu bermakna menumpuk atau mengikat beban berat saat bekerja di ladang—beban yang menumpuk itulah yang membuat tubuh terasa lelah (lèi).',
      philosophy: 'Beban yang terus bertumpuk tanpa jeda pada akhirnya melahirkan rasa lelah.'
    },

    // ==================== 12. WARNA, PAKAIAN & SEBAB ====================
    'wan-done': {
      formation: 'phonosemantic',
      trad: null,
      era: 'Aksara Segel (小篆)',
      history: 'Memadukan simbol atap rumah (宀) di atas komponen 元 (yuán, kepala/utuh). Dalam Aksara Segel, makna awalnya adalah membangun atau memelihara rumah hingga utuh sempurna tanpa celah—sehingga berarti "lengkap" dan "selesai".',
      philosophy: 'Keutuhan suatu karya dari dasar hingga atapnya menandakan tugas telah selesai.'
    },
    song: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Tulang Ramalan & Aksara Segel',
      history: 'Di Tulang Ramalan, bagian dalamnya menggambarkan dua tangan memegang obor atau benda untuk mengiringi langkah kaki (辶) seseorang yang hendak bepergian jauh. Tradisi mengantar tamu hingga gerbang depan melestarikan arti "mengantar" dan "menghadiahi".',
      philosophy: 'Langkah mengiringi keberangkatan sesama menjadi wujud perhatian dan hadiah tulus.'
    },
    chuan: {
      formation: 'compound',
      trad: null,
      era: 'Aksara Segel (小篆)',
      history: 'Terdiri atas radikal gua/lubang (穴) di atas dan gambar gigi taring tajam (牙) di bawah—melukiskan tikus yang menggigit menembus lubang dinding. Dari arti dasar "menembus lubang", maknanya meluas ke aktivitas memasukkan tubuh menembus lubang baju: memakai pakaian.',
      philosophy: 'Dari gerak menembus celah sempit lahir kata untuk mengenakan pakaian.'
    },
    hong: {
      formation: 'phonosemantic',
      trad: '紅',
      era: 'Aksara Segel → Penyederhanaan 1956',
      history: 'Menggunakan radikal benang sutra (糸/纟) bersama 工 (gōng) sebagai penunjuk bunyi kuno. Di zaman klasik, warna merah pucat pada kain sutra hasil celupan pengrajin tekstil disebut 紅—yang kemudian menjadi kata umum untuk merah cerah lambang sukacita.',
      philosophy: 'Sehelai sutra yang diwarnai penuh semangat mengabadikan rona merah keberuntungan.'
    },
    bai: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Para ahli paleografi masih mendiskusikan gambar asalnya—antara berkas cahaya matahari yang terbit di cakrawala atau sebutir biji padi kupas berwarna putih cerah. Sejak zaman Shang, 白 konsisten dipakai untuk menggambarkan warna putih yang bersih dan terang.',
      philosophy: 'Kejernihan tanpa noda bagaikan cahaya pagi menjadi simbol warna putih dan ketulusan.'
    },
    lv: {
      formation: 'phonosemantic',
      trad: '綠',
      era: 'Aksara Segel → Penyederhanaan 1956',
      history: 'Memakai radikal benang sutra (糸/纟) dan komponen bunyi 录 (lù). Dalam tradisi pewarnaan tekstil Tiongkok kuno, sebagian besar nama warna pokok memakai radikal sutra karena kain sutra merupakan media pertama yang dicelup berbagai pewarna alami tumbuhan.',
      philosophy: 'Seni mencelup sutra dengan sari dedaunan menyatukan warna alam ke dalam busana.'
    },
    hei: {
      formation: 'pictograph',
      trad: null,
      era: 'Tulang Ramalan & Aksara Segel',
      history: 'Dalam Aksara Segel, 黑 adalah gambar jendela atau cerobong tungku yang bagian dalamnya menghitam karena jelaga dari kobaran api (炎/灬) di bawahnya. Karena jelaga asap menempel gelap di dinding batu, huruf ini menjadi kata bagi warna hitam.',
      philosophy: 'Jejak jelaga api yang menggelapkan ruang tungku melahirkan nama untuk warna hitam.'
    },
    se: {
      formation: 'compound',
      trad: null,
      era: 'Aksara Perunggu & Segel',
      history: 'Di Aksara Perunggu dan Segel, 色 menggambarkan sosok manusia membungkuk atau berlutut dekat satu sama lain, yang awalnya merujuk pada "rona atau ekspresi wajah" seseorang (脸色). Dari ekspresi dan rona tampak luar, maknanya meluas menjadi "warna" secara umum.',
      philosophy: 'Rona wajah yang tampak di permukaan menjadi jembatan makna menuju konsep warna.'
    },
    'shi-try': {
      formation: 'phonosemantic',
      trad: '試',
      era: 'Aksara Segel → Penyederhanaan 1956',
      history: 'Menggabungkan radikal ucapan (言/讠) dengan 式 (shì, pola/standar ukuran). Makna awalnya adalah menguji suatu ucapan atau kemampuan sesuai standar yang berlaku—sebelum meluas menjadi mencoba pakaian, makanan, atau ujian.',
      philosophy: 'Keberanian mencoba adalah cara menyelaraskan diri dengan ukuran dan pengalaman baru.'
    },
    yin: {
      formation: 'compound',
      trad: null,
      era: 'Tulang Ramalan (甲骨文, ~1200 SM)',
      history: 'Di Tulang Ramalan, 因 jelas melukiskan sosok manusia (大) berbaring nyaman di atas sehelai tikar anyaman atau bantal duduk (囗). Dari arti harfiah "beralas atau bersandar pada sesuatu", maknanya berkembang menjadi "berdasarkan sebab" dan "karena".',
      philosophy: 'Setiap akibat selalu bersandar pada suatu alas atau sebab yang mendahuluinya.'
    },
    suo: {
      formation: 'phonosemantic',
      trad: null,
      era: 'Tulang Ramalan & Aksara Segel',
      history: 'Memadukan gambar daun pintu (户) di kiri dengan kapak (斤) di kanan. Dalam kitab klasik, makna asalnya adalah suara menebang kayu yang terdengar dari tempat tinggal—sehingga berarti "tempat" atau "apa yang", lalu berpasangan dengan 以 menjadi penghubung "maka/sehingga" (所以).',
      philosophy: 'Menunjuk titik tempat yang jelas menjembatani alasan menjadi kesimpulan yang pasti.'
    },
    'guo-pass': {
      formation: 'phonosemantic',
      trad: '過',
      era: 'Aksara Segel → Penyederhanaan 1956',
      history: 'Bentuk klasiknya 過 memakai radikal jalan (辶) dan 咼; dalam penyederhanaan 1956 diganti komponen ringkas 寸 (ukuran/waktu) mengikuti tulisan kursif. Setiap aksi yang melangkah melewati batas ruang atau waktu melahirkan makna "melewati" sekaligus "pernah mengalami".',
      philosophy: 'Apa yang pernah kita lalui di perjalanan waktu tetap tertinggal sebagai pengalaman.'
    }
  };
})();
