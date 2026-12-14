(function () {
  'use strict';

  window.HANZI_CONVERSATIONS = [
    // ==================== 1. SAPAAN PAGI & KABAR ====================
    {
      id: 'sapaan-pagi',
      title: 'Sapaan Pagi & Kabar',
      titleHanzi: '早安问好',
      level: 'HSK 1',
      partnerName: 'Lin',
      partnerSeal: '林',
      partnerRole: 'Teman lama',
      setting: 'Kamu bertemu temanmu Lin pada pagi hari yang cerah dan berencana minum teh sore nanti.',
      turns: [
        {
          npc: {
            hanzi: '早上好！你好吗？',
            pinyin: 'Zǎoshang hǎo! Nǐ hǎo ma?',
            meaning: 'Selamat pagi! Apa kabarmu?'
          },
          goal: 'Balas sapaan pagi dan katakan kabarmu sangat baik.',
          options: [
            {
              hanzi: '早上好！我很好。你呢？',
              pinyin: 'Zǎoshang hǎo! Wǒ hěn hǎo. Nǐ ne?',
              meaning: 'Selamat pagi! Saya baik. Bagaimana denganmu?',
              correct: true,
              feedback: 'Tepat! Balasan alami untuk menanyakan kabar balik.'
            },
            {
              hanzi: '晚上好！我吃米。',
              pinyin: 'Wǎnshang hǎo! Wǒ chī mǐ.',
              meaning: 'Selamat malam! Saya makan beras.',
              correct: false,
              feedback: 'Kurang pas: 晚上 (wǎnshang) untuk malam hari, bukan pagi.'
            },
            {
              hanzi: '我不去学校。',
              pinyin: 'Wǒ bú qù xuéxiào.',
              meaning: 'Saya tidak pergi ke sekolah.',
              correct: false,
              feedback: 'Kalimat ini membicarakan pergi ke sekolah, bukan menjawab kabar.'
            }
          ],
          builderTokens: ['早上', '好', '我', '很好', '你', '呢'],
          builderDistractors: ['晚上', '不']
        },
        {
          npc: {
            hanzi: '我也很好！今天你忙吗？',
            pinyin: 'Wǒ yě hěn hǎo! Jīntiān nǐ máng ma?',
            meaning: 'Saya juga baik! Hari ini kamu sibuk?'
          },
          goal: 'Jawab bahwa hari ini kamu tidak sibuk.',
          options: [
            {
              hanzi: '今天我不忙，我有时间。',
              pinyin: 'Jīntiān wǒ bù máng, wǒ yǒu shíjiān.',
              meaning: 'Hari ini saya tidak sibuk, saya ada waktu.',
              correct: true,
              feedback: 'Bagus! 不忙 artinya tidak sibuk dan 有时间 berarti ada waktu.'
            },
            {
              hanzi: '今天很忙，明天见。',
              pinyin: 'Jīntiān hěn máng, míngtiān jiàn.',
              meaning: 'Hari ini sangat sibuk, sampai jumpa besok.',
              correct: false,
              feedback: 'Artinya kamu sangat sibuk, padahal misimu bilang kamu tidak sibuk.'
            },
            {
              hanzi: '我明天去喝茶。',
              pinyin: 'Wǒ míngtiān qù hē chá.',
              meaning: 'Saya besok pergi minum teh.',
              correct: false,
              feedback: 'Belum menjawab pertanyaan apakah kamu sibuk hari ini (今天).'
            }
          ],
          builderTokens: ['今天', '我', '不忙', '我有', '时间'],
          builderDistractors: ['明天', '很忙']
        },
        {
          npc: {
            hanzi: '太好了！下午我们去喝茶，好吗？',
            pinyin: 'Tài hǎo le! Xiàwǔ wǒmen qù hē chá, hǎo ma?',
            meaning: 'Bagus sekali! Sore nanti kita pergi minum teh, bagaimana?'
          },
          goal: 'Setujui ajakan minum teh dan katakan kamu sangat suka teh.',
          options: [
            {
              hanzi: '好！我爱喝茶。',
              pinyin: 'Hǎo! Wǒ ài hē chá.',
              meaning: 'Baik! Saya suka sekali minum teh.',
              correct: true,
              feedback: 'Cocok! 爱喝茶 (ài hē chá) menunjukkan kamu sangat menyukai teh.'
            },
            {
              hanzi: '我不喝水，我吃鱼。',
              pinyin: 'Wǒ bù hē shuǐ, wǒ chī yú.',
              meaning: 'Saya tidak minum air, saya makan ikan.',
              correct: false,
              feedback: 'Ini menolak minum dan malah membahas makan ikan.'
            },
            {
              hanzi: '下午下雨了。',
              pinyin: 'Xiàwǔ xià yǔ le.',
              meaning: 'Sore hari turun hujan.',
              correct: false,
              feedback: 'Ini komentar cuaca, belum menjawab "好吗？" (mau atau tidak).'
            }
          ],
          builderTokens: ['好', '我', '爱', '喝', '茶'],
          builderDistractors: ['不', '吃']
        },
        {
          npc: {
            hanzi: '那下午三点见！',
            pinyin: 'Nà xiàwǔ sān diǎn jiàn!',
            meaning: 'Kalau begitu sampai jumpa jam tiga sore!'
          },
          goal: 'Konfirmasi pertemuan jam tiga nanti dan ucapkan sampai jumpa.',
          options: [
            {
              hanzi: '好的，三点见！',
              pinyin: 'Hǎo de, sān diǎn jiàn!',
              meaning: 'Oke, sampai jumpa jam tiga!',
              correct: true,
              feedback: 'Sempurna! Mengulang jam pertemuan memastikan tidak salah janji.'
            },
            {
              hanzi: '早安，八点见！',
              pinyin: 'Zǎo’ān, bā diǎn jiàn!',
              meaning: 'Selamat pagi, sampai jumpa jam delapan!',
              correct: false,
              feedback: 'Waktunya tidak cocok: Lin mengajak jam 3 sore (三点), bukan jam 8 (八点).'
            },
            {
              hanzi: '请问，你去哪里？',
              pinyin: 'Qǐngwèn, nǐ qù nǎlǐ?',
              meaning: 'Permisi tanya, kamu pergi ke mana?',
              correct: false,
              feedback: 'Sudah sepakat bertemu minum teh, tidak perlu bertanya pergi ke mana lagi.'
            }
          ],
          builderTokens: ['好的', '三', '点', '见'],
          builderDistractors: ['八', '明天']
        }
      ],
      closing: {
        hanzi: '下午见，小心走！',
        pinyin: 'Xiàwǔ jiàn, xiǎoxīn zǒu!',
        meaning: 'Sampai ketemu sore nanti, hati-hati di jalan!'
      }
    },

    // ==================== 2. DI KEDAI TEH & MAKAN ====================
    {
      id: 'kedai-teh',
      title: 'Di Kedai Teh & Makan',
      titleHanzi: '吃菜喝茶',
      level: 'HSK 1',
      partnerName: 'Pemilik Kedai',
      partnerSeal: '茶',
      partnerRole: 'Pelayan kedai makan',
      setting: 'Kamu duduk di sebuah kedai teh dan memesan makanan segar serta minuman.',
      turns: [
        {
          npc: {
            hanzi: '你好！请问你要吃什么？',
            pinyin: 'Nǐ hǎo! Qǐngwèn nǐ yào chī shénme?',
            meaning: 'Halo! Permisi tanya, kamu mau makan apa?'
          },
          goal: 'Pesan hidangan sayur dan ikan.',
          options: [
            {
              hanzi: '我要吃菜和鱼。',
              pinyin: 'Wǒ yào chī cài hé yú.',
              meaning: 'Saya mau makan sayur/masakan dan ikan.',
              correct: true,
              feedback: 'Tepat! 我要 (wǒ yào) adalah ungkapan standar saat memesan.'
            },
            {
              hanzi: '我去看书。',
              pinyin: 'Wǒ qù kàn shū.',
              meaning: 'Saya pergi membaca buku.',
              correct: false,
              feedback: '看书 berarti membaca buku, tidak menjawab pertanyaan makanan.'
            },
            {
              hanzi: '这是我的朋友。',
              pinyin: 'Zhè shì wǒ de péngyou.',
              meaning: 'Ini adalah teman saya.',
              correct: false,
              feedback: 'Tidak nyambung dengan pertanyaan pelayan tentang pesanan.'
            }
          ],
          builderTokens: ['我', '要吃', '菜', '和', '鱼'],
          builderDistractors: ['茶', '看书']
        },
        {
          npc: {
            hanzi: '好的！今天的鱼很新鲜。你要喝什么？',
            pinyin: 'Hǎo de! Jīntiān de yú hěn xīnxiān. Nǐ yào hē shénme?',
            meaning: 'Baik! Ikan hari ini sangat segar. Kamu mau minum apa?'
          },
          goal: 'Katakan kamu mau minum teh dan sedikit air.',
          options: [
            {
              hanzi: '我要喝茶和水。',
              pinyin: 'Wǒ yào hē chá hé shuǐ.',
              meaning: 'Saya mau minum teh dan air.',
              correct: true,
              feedback: 'Mantap! Singkat, jelas, dan langsung menjawab pesanan minuman.'
            },
            {
              hanzi: '我有很多菜。',
              pinyin: 'Wǒ yǒu hěn duō cài.',
              meaning: 'Saya punya banyak sayur.',
              correct: false,
              feedback: 'Pelayan menanyakan minuman (要喝什么), bukan jumlah sayur.'
            },
            {
              hanzi: '我不吃米。',
              pinyin: 'Wǒ bù chī mǐ.',
              meaning: 'Saya tidak makan nasi/beras.',
              correct: false,
              feedback: 'Belum menjawab minuman apa yang ingin kamu pesan.'
            }
          ],
          builderTokens: ['我', '要喝', '茶', '和', '水'],
          builderDistractors: ['鱼', '吃']
        },
        {
          npc: {
            hanzi: '你一个人吃吗？',
            pinyin: 'Nǐ yí gè rén chī ma?',
            meaning: 'Kamu makan sendirian (satu orang)?'
          },
          goal: 'Jawab bukan sendirian, ada dua orang bersama temanmu.',
          options: [
            {
              hanzi: '不是，我和朋友两个人。',
              pinyin: 'Bú shì, wǒ hé péngyou liǎng gè rén.',
              meaning: 'Bukan, saya dan teman berdua.',
              correct: true,
              feedback: 'Benar! 不是 menyangkal pertanyaan dan 两个人 berarti dua orang.'
            },
            {
              hanzi: '是的，我十岁了。',
              pinyin: 'Shì de, wǒ shí suì le.',
              meaning: 'Ya, saya berumur sepuluh tahun.',
              correct: false,
              feedback: '十岁 artinya umur 10 tahun, bukan jumlah orang yang makan.'
            },
            {
              hanzi: '朋友在家休息。',
              pinyin: 'Péngyou zài jiā xiūxi.',
              meaning: 'Teman sedang istirahat di rumah.',
              correct: false,
              feedback: 'Jika temanmu di rumah, berarti kamu sendirian—tidak sesuai tugas.'
            }
          ],
          builderTokens: ['不是', '我和', '朋友', '两', '个人'],
          builderDistractors: ['是的', '一']
        },
        {
          npc: {
            hanzi: '明白！菜一共四十块，可以吗？',
            pinyin: 'Míngbai! Cài yígòng sìshí kuài, kěyǐ ma?',
            meaning: 'Mengerti! Masakannya total 40 yuan, boleh?'
          },
          goal: 'Setujui harganya dan ucapkan terima kasih.',
          options: [
            {
              hanzi: '可以，谢谢你！',
              pinyin: 'Kěyǐ, xièxie nǐ!',
              meaning: 'Boleh, terima kasih!',
              correct: true,
              feedback: 'Sopan dan tepat! 可以 artinya boleh/oke.'
            },
            {
              hanzi: '不，我不听话。',
              pinyin: 'Bù, wǒ bù tīnghuà.',
              meaning: 'Tidak, saya tidak menuruti perkataan.',
              correct: false,
              feedback: 'Tidak nyambung dengan persetujuan harga pesanan.'
            },
            {
              hanzi: '这里有十个人。',
              pinyin: 'Zhèlǐ yǒu shí gè rén.',
              meaning: 'Di sini ada sepuluh orang.',
              correct: false,
              feedback: 'Tidak menjawab pertanyaan soal total harga 40 yuan.'
            }
          ],
          builderTokens: ['可以', '谢谢', '你'],
          builderDistractors: ['不', '十']
        }
      ],
      closing: {
        hanzi: '谢谢！请慢吃，茶来了！',
        pinyin: 'Xièxie! Qǐng màn chī, chá lái le!',
        meaning: 'Terima kasih! Silakan makan pelan-pelan, tehnya sudah datang!'
      }
    },

    // ==================== 3. KENALAN & KELUARGA ====================
    {
      id: 'kenalan-keluarga',
      title: 'Kenalan & Keluarga',
      titleHanzi: '认识朋友',
      level: 'HSK 1',
      partnerName: 'Lin',
      partnerSeal: '女',
      partnerRole: 'Teman baru',
      setting: 'Kamu berkenalan dengan teman baru dan saling bercerita tentang anggota keluarga di rumah.',
      turns: [
        {
          npc: {
            hanzi: '你好！我叫小林。你呢？',
            pinyin: 'Nǐ hǎo! Wǒ jiào Xiǎolín. Nǐ ne?',
            meaning: 'Halo! Saya Xiao Lin. Kalau kamu?'
          },
          goal: 'Balas sapaan dan katakan namamu (misalnya Da Ming).',
          options: [
            {
              hanzi: '你好！我叫大明。',
              pinyin: 'Nǐ hǎo! Wǒ jiào Dàmíng.',
              meaning: 'Halo! Nama saya Da Ming.',
              correct: true,
              feedback: 'Lancar! 我叫 (wǒ jiào) dipakai untuk menyebut nama sendiri.'
            },
            {
              hanzi: '这是我的妈妈。',
              pinyin: 'Zhè shì wǒ de māma.',
              meaning: 'Ini adalah ibu saya.',
              correct: false,
              feedback: 'Xiao Lin menanyakan namamu, bukan menunjuk ibu.'
            },
            {
              hanzi: '我不认识他。',
              pinyin: 'Wǒ bú rènshi tā.',
              meaning: 'Saya tidak kenal dia.',
              correct: false,
              feedback: 'Kurang tepat untuk membalas perkenalan diri.'
            }
          ],
          builderTokens: ['你好', '我', '叫', '大明'],
          builderDistractors: ['他', '妈妈']
        },
        {
          npc: {
            hanzi: '大明，你家有几口人？',
            pinyin: 'Dàmíng, nǐ jiā yǒu jǐ kǒu rén?',
            meaning: 'Da Ming, keluargamu ada berapa orang?'
          },
          goal: 'Jawab di rumah ada tiga orang: ibu, kakak perempuan, dan kamu.',
          options: [
            {
              hanzi: '我家有三口人：妈妈、姐姐和我。',
              pinyin: 'Wǒ jiā yǒu sān kǒu rén: māma, jiějie hé wǒ.',
              meaning: 'Keluarga saya ada 3 orang: ibu, kakak perempuan, dan saya.',
              correct: true,
              feedback: 'Lengkap! Kata 口 (mulut) dipakai sebagai satuan jumlah anggota keluarga.'
            },
            {
              hanzi: '我家有一条大鱼。',
              pinyin: 'Wǒ jiā yǒu yì tiáo dà yú.',
              meaning: 'Rumah saya punya satu ikan besar.',
              correct: false,
              feedback: 'Bukan jumlah anggota keluarga ya.'
            },
            {
              hanzi: '我今天在学校。',
              pinyin: 'Wǒ jīntiān zài xuéxiào.',
              meaning: 'Saya hari ini di sekolah.',
              correct: false,
              feedback: 'Ini menjawab lokasi, bukan jumlah orang di rumah (几口人).'
            }
          ],
          builderTokens: ['我家', '有', '三口人', '妈妈', '姐姐', '和我'],
          builderDistractors: ['学校', '四']
        },
        {
          npc: {
            hanzi: '真好！你姐姐多大了？',
            pinyin: 'Zhēn hǎo! Nǐ jiějie duō dà le?',
            meaning: 'Senangnya! Kakak perempuanmu umurnya berapa?'
          },
          goal: 'Jawab dia tahun ini berumur 25 tahun.',
          options: [
            {
              hanzi: '她今年二十五岁。',
              pinyin: 'Tā jīnnián èrshíwǔ suì.',
              meaning: 'Dia tahun ini berumur 25 tahun.',
              correct: true,
              feedback: 'Tepat! Pakai 她 (dia perempuan) dan 岁 (tahun usia).'
            },
            {
              hanzi: '他今年五岁。',
              pinyin: 'Tā jīnnián wǔ suì.',
              meaning: 'Dia (laki-laki) tahun ini berumur 5 tahun.',
              correct: false,
              feedback: 'Perhatikan radikalnya: 他 untuk laki-laki dan umurnya juga hanya 5 tahun.'
            },
            {
              hanzi: '我姐姐很爱花。',
              pinyin: 'Wǒ jiějie hěn ài huā.',
              meaning: 'Kakak perempuan saya sangat suka bunga.',
              correct: false,
              feedback: 'Belum menjawab pertanyaan umur (多大了).'
            }
          ],
          builderTokens: ['她', '今年', '二十', '五', '岁'],
          builderDistractors: ['他', '明天']
        },
        {
          npc: {
            hanzi: '她现在在学校学习吗？',
            pinyin: 'Tā xiànzài zài xuéxiào xuéxí ma?',
            meaning: 'Apakah dia sekarang belajar di sekolah?'
          },
          goal: 'Jawab ya, dia belajar di sekolah, dan kamu sangat menyayangi keluargamu.',
          options: [
            {
              hanzi: '是的，她在学校。我爱我家！',
              pinyin: 'Shì de, tā zài xuéxiào. Wǒ ài wǒ jiā!',
              meaning: 'Ya, dia di sekolah. Saya cinta keluarga/rumah saya!',
              correct: true,
              feedback: 'Bagus sekali! Hangat dan penuh dengan Hanzi yang sudah kamu pelajari.'
            },
            {
              hanzi: '她在家喝茶。',
              pinyin: 'Tā zài jiā hē chá.',
              meaning: 'Dia sedang minum teh di rumah.',
              correct: false,
              feedback: 'Tugasmu menjawab ya, dia berada di sekolah (在学校).'
            },
            {
              hanzi: '我在学校看书。',
              pinyin: 'Wǒ zài xuéxiào kàn shū.',
              meaning: 'Saya membaca buku di sekolah.',
              correct: false,
              feedback: 'Yang ditanyakan adalah kakak perempuanmu (她), bukan dirimu (我).'
            }
          ],
          builderTokens: ['是的', '她', '在学校', '我爱', '我家'],
          builderDistractors: ['在家', '他']
        }
      ],
      closing: {
        hanzi: '太好了！我们现在是好朋友了。',
        pinyin: 'Tài hǎo le! Wǒmen xiànzài shì hǎo péngyou le.',
        meaning: 'Bagus sekali! Kita sekarang sudah menjadi teman baik.'
      }
    },

    // ==================== 4. CUACA & RENCANA BESOK ====================
    {
      id: 'cuaca-rencana',
      title: 'Cuaca & Rencana Besok',
      titleHanzi: '天晴山林',
      level: 'HSK 1–2',
      partnerName: 'Ming',
      partnerSeal: '明',
      partnerRole: 'Teman kuliah',
      setting: 'Kamu dan Ming membahas cuaca hujan hari ini dan rencana pergi ke gunung besok pagi.',
      turns: [
        {
          npc: {
            hanzi: '你看！今天天好吗？',
            pinyin: 'Nǐ kàn! Jīntiān tiān hǎo ma?',
            meaning: 'Lihat! Hari ini cuacanya bagus tidak?'
          },
          goal: 'Katakan hari ini turun hujan dan cuacanya tidak cerah.',
          options: [
            {
              hanzi: '今天下雨了，不晴。',
              pinyin: 'Jīntiān xià yǔ le, bù qíng.',
              meaning: 'Hari ini turun hujan, tidak cerah.',
              correct: true,
              feedback: 'Tepat! 下雨 berarti turun hujan dan 不晴 berarti tidak cerah.'
            },
            {
              hanzi: '今天是晴天，很炎。',
              pinyin: 'Jīntiān shì qíngtiān, hěn yán.',
              meaning: 'Hari ini cerah, sangat terik.',
              correct: false,
              feedback: 'Tugasmu mengatakan hari ini hujan (下雨), bukan cerah.'
            },
            {
              hanzi: '我吃新鲜的菜。',
              pinyin: 'Wǒ chī xīnxiān de cài.',
              meaning: 'Saya makan sayur yang segar.',
              correct: false,
              feedback: 'Topik ini tentang cuaca hari ini, bukan makanan.'
            }
          ],
          builderTokens: ['今天', '下雨', '了', '不', '晴'],
          builderDistractors: ['晴天', '明天']
        },
        {
          npc: {
            hanzi: '那明天呢？明天晴吗？',
            pinyin: 'Nà míngtiān ne? Míngtiān qíng ma?',
            meaning: 'Kalau besok bagaimana? Apakah besok cerah?'
          },
          goal: 'Jawab besok cuacanya cerah, kita bisa pergi ke gunung melihat hutan dan bunga.',
          options: [
            {
              hanzi: '明天是晴天，我们可以去山林看花。',
              pinyin: 'Míngtiān shì qíngtiān, wǒmen kěyǐ qù shānlín kàn huā.',
              meaning: 'Besok cerah, kita bisa pergi ke hutan gunung melihat bunga.',
              correct: true,
              feedback: 'Mantap! Menggabungkan 晴天, 山林, dan 看花 dalam satu kalimat alami.'
            },
            {
              hanzi: '明天没有日，只有月。',
              pinyin: 'Míngtiān méiyǒu rì, zhǐyǒu yuè.',
              meaning: 'Besok tidak ada matahari, hanya ada bulan.',
              correct: false,
              feedback: 'Tidak menjawab apakah besok cerah dan rencana ke gunung.'
            },
            {
              hanzi: '我昨天去河水了。',
              pinyin: 'Wǒ zuótiān qù héshuǐ le.',
              meaning: 'Saya kemarin pergi ke sungai.',
              correct: false,
              feedback: 'Ming bertanya tentang besok (明天), bukan kemarin.'
            }
          ],
          builderTokens: ['明天', '是晴天', '我们', '可以去', '山林看花'],
          builderDistractors: ['下雨', '在家']
        },
        {
          npc: {
            hanzi: '好啊！明天几点从家走？',
            pinyin: 'Hǎo a! Míngtiān jǐ diǎn cóng jiā zǒu?',
            meaning: 'Boleh! Besok jam berapa berangkat dari rumah?'
          },
          goal: 'Usulkan berangkat pagi-pagi jam tujuh dari rumah.',
          options: [
            {
              hanzi: '我们早上七点从家走。',
              pinyin: 'Wǒmen zǎoshang qī diǎn cóng jiā zǒu.',
              meaning: 'Kita berangkat dari rumah jam tujuh pagi.',
              correct: true,
              feedback: 'Bagus! 从家走 memakai karakter 从 (dari) dan 走 (jalan).'
            },
            {
              hanzi: '我们晚上九点回家。',
              pinyin: 'Wǒmen wǎnshang jiǔ diǎn huí jiā.',
              meaning: 'Kita pulang ke rumah jam sembilan malam.',
              correct: false,
              feedback: 'Yang ditanyakan jam berangkat (几点从家走), bukan jam pulang.'
            },
            {
              hanzi: '我不去大海，我怕水。',
              pinyin: 'Wǒ bú qù dàhǎi, wǒ pà shuǐ.',
              meaning: 'Saya tidak pergi ke laut, saya takut air.',
              correct: false,
              feedback: 'Rencananya ke gunung/hutan, bukan ke laut.'
            }
          ],
          builderTokens: ['我们', '早上', '七点', '从家', '走'],
          builderDistractors: ['晚上', '九点']
        },
        {
          npc: {
            hanzi: '山上有小河，我们要多喝水吗？',
            pinyin: 'Shānshang yǒu xiǎohé, wǒmen yào duō hē shuǐ ma?',
            meaning: 'Di gunung ada sungai kecil, apakah kita harus banyak minum air?'
          },
          goal: 'Jawab iya, kita harus banyak minum air dan jangan lupa istirahat.',
          options: [
            {
              hanzi: '是的，我们要多喝水，也要休息。',
              pinyin: 'Shì de, wǒmen yào duō hē shuǐ, yě yào xiūxi.',
              meaning: 'Ya, kita harus banyak minum air dan juga beristirahat.',
              correct: true,
              feedback: 'Benar! 多喝水 dan 休息 pas sekali untuk kegiatan mendaki.'
            },
            {
              hanzi: '不，山里有大火。',
              pinyin: 'Bù, shānlǐ yǒu dàhuǒ.',
              meaning: 'Tidak, di gunung ada api besar.',
              correct: false,
              feedback: 'Tidak masuk akal untuk menolak minum air saat ke gunung.'
            },
            {
              hanzi: '小草和小花很大。',
              pinyin: 'Xiǎocǎo hé xiǎohuā hěn dà.',
              meaning: 'Rumput kecil dan bunga kecil sangat besar.',
              correct: false,
              feedback: 'Kalimat ini kontradiktif dan tidak menjawab pertanyaan Ming.'
            }
          ],
          builderTokens: ['是的', '我们要', '多喝水', '也要', '休息'],
          builderDistractors: ['不要', '大火']
        }
      ],
      closing: {
        hanzi: '好！今天晚上早休息，明天见！',
        pinyin: 'Hǎo! Jīntiān wǎnshang zǎo xiūxi, míngtiān jiàn!',
        meaning: 'Baik! Malam ini istirahat lebih awal ya, sampai jumpa besok!'
      }
    },

    // ==================== 5. BELAJAR DI SEKOLAH ====================
    {
      id: 'belajar-sekolah',
      title: 'Belajar di Sekolah',
      titleHanzi: '学校学习',
      level: 'HSK 1–2',
      partnerName: 'Teman Kelas',
      partnerSeal: '学',
      partnerRole: 'Teman sekelas',
      setting: 'Saat istirahat di sekolah, teman kelasmu mengajak berlatih membaca dan berbicara Mandarin.',
      turns: [
        {
          npc: {
            hanzi: '你在看什么书？',
            pinyin: 'Nǐ zài kàn shénme shū?',
            meaning: 'Kamu sedang membaca buku apa?'
          },
          goal: 'Jawab kamu sedang membaca buku baru bahasa Mandarin.',
          options: [
            {
              hanzi: '我在看中文新书。',
              pinyin: 'Wǒ zài kàn Zhōngwén xīnshū.',
              meaning: 'Saya sedang membaca buku baru bahasa Mandarin.',
              correct: true,
              feedback: 'Tepat! Pola 在 + 看 (sedang membaca) + 新书 (buku baru) sangat alami.'
            },
            {
              hanzi: '我在家吃鱼。',
              pinyin: 'Wǒ zài jiā chī yú.',
              meaning: 'Saya sedang makan ikan di rumah.',
              correct: false,
              feedback: 'Temanmu melihatmu memegang buku di sekolah, bukan makan ikan di rumah.'
            },
            {
              hanzi: '这本书很慢。',
              pinyin: 'Zhè běn shū hěn màn.',
              meaning: 'Buku ini sangat lambat.',
              correct: false,
              feedback: 'Kata sifat 慢 (lambat) tidak cocok untuk mendeskripsikan buku.'
            }
          ],
          builderTokens: ['我', '在看', '中文', '新', '书'],
          builderDistractors: ['喝茶', '吃']
        },
        {
          npc: {
            hanzi: '你学得快吗？',
            pinyin: 'Nǐ xué de kuài ma?',
            meaning: 'Apakah kamu belajarnya cepat?'
          },
          goal: 'Jawab dulu lambat, tetapi sekarang sudah cukup cepat.',
          options: [
            {
              hanzi: '早先很慢，现在我学得很快！',
              pinyin: 'Zǎoxiān hěn màn, xiànzài wǒ xué de hěn kuài!',
              meaning: 'Awalnya lambat, sekarang saya belajarnya sangat cepat!',
              correct: true,
              feedback: 'Keren! Membandingkan 慢 (lambat) dan 快 (cepat) dengan jelas.'
            },
            {
              hanzi: '我很大，我不怕。',
              pinyin: 'Wǒ hěn dà, wǒ bú pà.',
              meaning: 'Saya sangat besar, saya tidak takut.',
              correct: false,
              feedback: 'Tidak menjawab apakah proses belajarmu cepat atau lambat.'
            },
            {
              hanzi: '我不说中国话。',
              pinyin: 'Wǒ bù shuō Zhōngguóhuà.',
              meaning: 'Saya tidak berbicara bahasa Mandarin.',
              correct: false,
              feedback: 'Ini menolak berbicara Mandarin, bukan menjawab kecepatan belajar.'
            }
          ],
          builderTokens: ['早先', '很慢', '现在', '我学得', '很快'],
          builderDistractors: ['不学', '明天']
        },
        {
          npc: {
            hanzi: '真好！你每天早上都练习说话吗？',
            pinyin: 'Zhēn hǎo! Nǐ měitiān zǎoshang dōu liànxí shuōhuà ma?',
            meaning: 'Bagus! Apakah kamu setiap pagi berlatih berbicara?'
          },
          goal: 'Jawab ya, kamu juga mendengarkan guru berbicara dan membaca bersama teman.',
          options: [
            {
              hanzi: '是的，我也听老师说话，和朋友看书。',
              pinyin: 'Shì de, wǒ yě tīng lǎoshī shuōhuà, hé péngyou kàn shū.',
              meaning: 'Ya, saya juga mendengarkan guru berbicara dan membaca bersama teman.',
              correct: true,
              feedback: 'Lengkap! Memadukan 听 (dengar), 说 (bicara), dan 看书 (membaca).'
            },
            {
              hanzi: '不，我每天去海边看草。',
              pinyin: 'Bù, wǒ měitiān qù hǎibiān kàn cǎo.',
              meaning: 'Tidak, saya setiap hari ke pantai melihat rumput.',
              correct: false,
              feedback: 'Kurang nyambung dengan latihan belajar pagi hari.'
            },
            {
              hanzi: '老师现在不在学校。',
              pinyin: 'Lǎoshī xiànzài bú zài xuéxiào.',
              meaning: 'Guru sekarang tidak berada di sekolah.',
              correct: false,
              feedback: 'Belum menjawab kebiasaan latihan belajarmu setiap pagi.'
            }
          ],
          builderTokens: ['是的', '我也', '听老师', '说话', '和朋友', '看书'],
          builderDistractors: ['回家', '海边']
        },
        {
          npc: {
            hanzi: '下午我们一起再学，好吗？',
            pinyin: 'Xiàwǔ wǒmen yìqǐ zài xué, hǎo ma?',
            meaning: 'Sore nanti kita belajar bersama lagi, mau?'
          },
          goal: 'Setujui ajakan dan bilang sore nanti kamu tidak sibuk.',
          options: [
            {
              hanzi: '好！下午我不忙，我们一起学。',
              pinyin: 'Hǎo! Xiàwǔ wǒ bù máng, wǒmen yìqǐ xué.',
              meaning: 'Baik! Sore saya tidak sibuk, ayo belajar bersama.',
              correct: true,
              feedback: 'Bagus sekali! Menunjukkan semangat belajar bersama.'
            },
            {
              hanzi: '不好，现在下雨了。',
              pinyin: 'Bù hǎo, xiànzài xià yǔ le.',
              meaning: 'Tidak bagus, sekarang sedang hujan.',
              correct: false,
              feedback: 'Tugasmu menerima ajakan belajar bersama di sekolah.'
            },
            {
              hanzi: '请问，门在哪里？',
              pinyin: 'Qǐngwèn, mén zài nǎlǐ?',
              meaning: 'Permisi tanya, pintunya di mana?',
              correct: false,
              feedback: 'Pertanyaan lokasi pintu tidak menjawab ajakan belajar sore.'
            }
          ],
          builderTokens: ['好', '下午', '我不忙', '我们', '一起学'],
          builderDistractors: ['不好', '很忙']
        }
      ],
      closing: {
        hanzi: '好朋友一起学，天天向上！',
        pinyin: 'Hǎo péngyou yìqǐ xué, tiāntiān xiàngshàng!',
        meaning: 'Sahabat belajar bersama, setiap hari makin maju!'
      }
    },

    // ==================== 6. BERTANYA ARAH & WAKTU ====================
    {
      id: 'tanya-arah',
      title: 'Bertanya Arah & Waktu',
      titleHanzi: '问门问时',
      level: 'HSK 1–2',
      partnerName: 'Pejalan Kaki',
      partnerSeal: '问',
      partnerRole: 'Warga setempat',
      setting: 'Kamu sedang mencari gedung sekolah di jalan dan bertanya letak gerbang serta jam saat ini.',
      turns: [
        {
          npc: {
            hanzi: '你好！你有什么问题吗？',
            pinyin: 'Nǐ hǎo! Nǐ yǒu shénme wèntí ma?',
            meaning: 'Halo! Ada yang ingin kamu tanyakan?'
          },
          goal: 'Tanya dengan sopan di mana letak sekolah.',
          options: [
            {
              hanzi: '请问，学校在哪里？',
              pinyin: 'Qǐngwèn, xuéxiào zài nǎlǐ?',
              meaning: 'Permisi tanya, sekolah ada di mana?',
              correct: true,
              feedback: 'Sopan dan jelas! 请问 mengawali pertanyaan kepada orang yang baru ditemui.'
            },
            {
              hanzi: '学校有很多小木头。',
              pinyin: 'Xuéxiào yǒu hěn duō xiǎo mùtou.',
              meaning: 'Sekolah punya banyak kayu kecil.',
              correct: false,
              feedback: 'Ini kalimat pernyataan, bukan bertanya letak sekolah.'
            },
            {
              hanzi: '我吃老米和菜。',
              pinyin: 'Wǒ chī lǎo mǐ hé cài.',
              meaning: 'Saya makan beras lama dan sayur.',
              correct: false,
              feedback: 'Tidak berkaitan dengan menanyakan arah sekolah.'
            }
          ],
          builderTokens: ['请问', '学校', '在', '哪里'],
          builderDistractors: ['家', '什么']
        },
        {
          npc: {
            hanzi: '学校就在前面那个大门里，不远。',
            pinyin: 'Xuéxiào jiù zài qiánmiàn nàge dàmén lǐ, bù yuǎn.',
            meaning: 'Sekolah tepat di dalam gerbang besar di depan itu, tidak jauh.'
          },
          goal: 'Tanya apakah berjalan kaki ke sana cepat atau tidak.',
          options: [
            {
              hanzi: '走路去快吗？',
              pinyin: 'Zǒulù qù kuài ma?',
              meaning: 'Jalan kaki ke sana cepatkah?',
              correct: true,
              feedback: 'Singkat dan tepat sasaran! 走路 berarti berjalan kaki.'
            },
            {
              hanzi: '那个门很歪吗？',
              pinyin: 'Nàge mén hěn wāi ma?',
              meaning: 'Apakah pintu itu sangat miring?',
              correct: false,
              feedback: 'Menanyakan apakah pintu miring tentu bukan tujuan kita bertanya.'
            },
            {
              hanzi: '我有六本书。',
              pinyin: 'Wǒ yǒu liù běn shū.',
              meaning: 'Saya punya enam buku.',
              correct: false,
              feedback: 'Tidak nyambung dengan jarak menuju sekolah.'
            }
          ],
          builderTokens: ['走路', '去', '快', '吗'],
          builderDistractors: ['慢', '回家']
        },
        {
          npc: {
            hanzi: '很快！走五分钟就到了。',
            pinyin: 'Hěn kuài! Zǒu wǔ fēnzhōng jiù dào le.',
            meaning: 'Sangat cepat! Jalan lima menit sudah sampai.'
          },
          goal: 'Tanyakan sekarang sudah jam berapa.',
          options: [
            {
              hanzi: '请问，现在几点了？',
              pinyin: 'Qǐngwèn, xiànzài jǐ diǎn le?',
              meaning: 'Permisi tanya, sekarang jam berapa?',
              correct: true,
              feedback: 'Tepat! 现在几点了 adalah kalimat standar menanyakan jam.'
            },
            {
              hanzi: '今年是哪一年？',
              pinyin: 'Jīnnián shì nǎ yì nián?',
              meaning: 'Tahun ini tahun berapa?',
              correct: false,
              feedback: 'Kamu perlu tahu jam sekarang (几点), bukan tahun sekarang.'
            },
            {
              hanzi: '我不怕下雨。',
              pinyin: 'Wǒ bú pà xià yǔ.',
              meaning: 'Saya tidak takut hujan.',
              correct: false,
              feedback: 'Tidak menanyakan waktu saat ini.'
            }
          ],
          builderTokens: ['请问', '现在', '几', '点', '了'],
          builderDistractors: ['年', '明天']
        },
        {
          npc: {
            hanzi: '现在八点，时间还早，别怕晚！',
            pinyin: 'Xiànzài bā diǎn, shíjiān hái zǎo, bié pà wǎn!',
            meaning: 'Sekarang jam delapan, waktunya masih pagi/awal, jangan takut terlambat!'
          },
          goal: 'Ucapkan terima kasih dan bilang kamu berangkat jalan sekarang.',
          options: [
            {
              hanzi: '太好了，谢谢你！我走了。',
              pinyin: 'Tài hǎo le, xièxie nǐ! Wǒ zǒu le.',
              meaning: 'Syukurlah, terima kasih! Saya jalan dulu.',
              correct: true,
              feedback: 'Natural! 我走了 biasa diucapkan saat berpamitan berangkat.'
            },
            {
              hanzi: '晚安，我在家休息。',
              pinyin: 'Wǎn’ān, wǒ zài jiā xiūxi.',
              meaning: 'Selamat tidur, saya istirahat di rumah.',
              correct: false,
              feedback: 'Sekarang jam 8 pagi dan kamu sedang menuju sekolah.'
            },
            {
              hanzi: '你去学校吗？',
              pinyin: 'Nǐ qù xuéxiào ma?',
              meaning: 'Apakah kamu pergi ke sekolah?',
              correct: false,
              feedback: 'Jangan lupa berterima kasih dan berpamitan sesuai tugas.'
            }
          ],
          builderTokens: ['太好了', '谢谢', '你', '我', '走了'],
          builderDistractors: ['晚安', '不']
        }
      ],
      closing: {
        hanzi: '不客气，慢走！祝你安好！',
        pinyin: 'Bú kèqi, màn zǒu! Zhù nǐ ānhǎo!',
        meaning: 'Sama-sama, hati-hati di jalan! Semoga selalu aman dan baik!'
      }
    },

    // ==================== 7. JADWAL, JAM & AKHIR PEKAN ====================
    {
      id: 'jadwal-kerja',
      title: 'Jadwal, Jam & Akhir Pekan',
      titleHanzi: '时间与休息',
      level: 'HSK 1',
      partnerName: 'Rekan Kerja',
      partnerSeal: '班',
      partnerRole: 'Teman sekantor',
      setting: 'Kamu dan rekan kantormu mengecek tanggal hari ini, jam pulang kerja, serta rencana libur akhir pekan.',
      turns: [
        {
          npc: {
            hanzi: '请问，今天几号？星期几？',
            pinyin: 'Qǐngwèn, jīntiān jǐ hào? Xīngqījǐ?',
            meaning: 'Permisi tanya, hari ini tanggal berapa? Hari apa?'
          },
          goal: 'Jawab hari ini tanggal 10 bulan ini dan hari Jumat.',
          options: [
            {
              hanzi: '今天十号，星期五。',
              pinyin: 'Jīntiān shí hào, xīngqīwǔ.',
              meaning: 'Hari ini tanggal 10, hari Jumat.',
              correct: true,
              feedback: 'Tepat! Pola tanggal memakai 号 (hào) dan hari dalam pekan memakai 星期 + angka.'
            },
            {
              hanzi: '今天十点半。',
              pinyin: 'Jīntiān shí diǎn bàn.',
              meaning: 'Hari ini jam setengah sebelas.',
              correct: false,
              feedback: '十点半 adalah jam 10.30, bukan tanggal dan hari.'
            },
            {
              hanzi: '星期天我不上班。',
              pinyin: 'Xīngqītiān wǒ bú shàngbān.',
              meaning: 'Hari Minggu saya tidak masuk kerja.',
              correct: false,
              feedback: 'Belum menjawab tanggal dan hari untuk hari ini.'
            }
          ],
          builderTokens: ['今天', '十号', '星期', '五'],
          builderDistractors: ['十点', '明天']
        },
        {
          npc: {
            hanzi: '太好了！明天星期六，你想去医院还是去书店？',
            pinyin: 'Tài hǎo le! Míngtiān xīngqīliù, nǐ xiǎng qù yīyuàn háishi qù shūdiàn?',
            meaning: 'Bagus sekali! Besok Sabtu, kamu ingin pergi ke rumah sakit atau ke toko buku?'
          },
          goal: 'Katakan besok libur kerja, kamu ingin pergi ke toko buku membeli buku baru.',
          options: [
            {
              hanzi: '明天我休息，我想去书店买新书。',
              pinyin: 'Míngtiān wǒ xiūxi, wǒ xiǎng qù shūdiàn mǎi xīnshū.',
              meaning: 'Besok saya libur, saya ingin ke toko buku membeli buku baru.',
              correct: true,
              feedback: 'Bagus! 想 + kata kerja menyatakan keinginan atau rencana.'
            },
            {
              hanzi: '我今天在医院吃午饭。',
              pinyin: 'Wǒ jīntiān zài yīyuàn chī wǔfàn.',
              meaning: 'Saya hari ini makan siang di rumah sakit.',
              correct: false,
              feedback: 'Rekanmu menanyakan rencanamu untuk besok (明天).'
            },
            {
              hanzi: '书店没有电脑。',
              pinyin: 'Shūdiàn méiyǒu diànnǎo.',
              meaning: 'Toko buku tidak punya komputer.',
              correct: false,
              feedback: 'Belum menjawab tujuanmu pergi ke mana besok.'
            }
          ],
          builderTokens: ['明天', '我休息', '我想去', '书店', '买新书'],
          builderDistractors: ['医院', '上班']
        },
        {
          npc: {
            hanzi: '真不错！你今天晚上几点下班？',
            pinyin: 'Zhēn búcuò! Nǐ jīntiān wǎnshang jǐ diǎn xiàbān?',
            meaning: 'Mantap! Malam ini kamu pulang kerja jam berapa?'
          },
          goal: 'Jawab kamu pulang kerja jam setengah tujuh malam.',
          options: [
            {
              hanzi: '我晚上六点半下班。',
              pinyin: 'Wǒ wǎnshang liù diǎn bàn xiàbān.',
              meaning: 'Saya pulang kerja jam setengah tujuh malam (06.30).',
              correct: true,
              feedback: 'Akurat! 六点半 artinya pukul 6 lewat 30 menit.'
            },
            {
              hanzi: '我早上八点上课。',
              pinyin: 'Wǒ zǎoshang bā diǎn shàngkè.',
              meaning: 'Saya jam delapan pagi masuk kelas.',
              correct: false,
              feedback: 'Yang ditanyakan jam pulang kerja malam ini (晚上几点下班).'
            },
            {
              hanzi: '我喜欢喝热茶。',
              pinyin: 'Wǒ xǐhuan hē rèchá.',
              meaning: 'Saya suka minum teh hangat.',
              correct: false,
              feedback: 'Tidak menjawab jam pulang kerja.'
            }
          ],
          builderTokens: ['我', '晚上', '六点', '半', '下班'],
          builderDistractors: ['早上', '上课']
        },
        {
          npc: {
            hanzi: '下班以后你会做晚饭吗？',
            pinyin: 'Xiàbān yǐhòu nǐ huì zuò wǎnfàn ma?',
            meaning: 'Setelah pulang kerja apakah kamu bisa memasak makan malam?'
          },
          goal: 'Jawab ya, kamu bisa memasak nasi dan masakan sayur.',
          options: [
            {
              hanzi: '会，我会做米饭和菜。',
              pinyin: 'Huì, wǒ huì zuò mǐfàn hé cài.',
              meaning: 'Bisa, saya bisa memasak nasi dan lauk sayur.',
              correct: true,
              feedback: 'Tepat! 会 (huì) dipakai untuk keterampilan yang dipelajari seperti memasak.'
            },
            {
              hanzi: '不会，我的手机很新。',
              pinyin: 'Bú huì, wǒ de shǒujī hěn xīn.',
              meaning: 'Tidak bisa, ponsel saya sangat baru.',
              correct: false,
              feedback: 'Tugasmu menjawab bisa memasak nasi dan sayur.'
            },
            {
              hanzi: '小猫在桌子下面。',
              pinyin: 'Xiǎomāo zài zhuōzi xiàmiàn.',
              meaning: 'Kucing kecil di bawah meja.',
              correct: false,
              feedback: 'Tidak berkaitan dengan pertanyaan bisa memasak atau tidak.'
            }
          ],
          builderTokens: ['会', '我会', '做', '米饭', '和菜'],
          builderDistractors: ['不会', '电脑']
        }
      ],
      closing: {
        hanzi: '太厉害了！祝你周末开心！',
        pinyin: 'Tài lìhai le! Zhù nǐ zhōumò kāixīn!',
        meaning: 'Hebat sekali! Selamat menikmati akhir pekan!'
      }
    },

    // ==================== 8. MENJEMPUT & NAIK KENDARAAN ====================
    {
      id: 'naik-taksi',
      title: 'Menjemput & Naik Kendaraan',
      titleHanzi: '坐车出行',
      level: 'HSK 2',
      partnerName: 'Teman Perjalanan',
      partnerSeal: '车',
      partnerRole: 'Rekan seperjalanan',
      setting: 'Kamu baru tiba di kota lain, dijemput teman di stasiun, lalu memilih transportasi bersama.',
      turns: [
        {
          npc: {
            hanzi: '欢迎你来！你是今天早上到的吗？',
            pinyin: 'Huānyíng nǐ lái! Nǐ shì jīntiān zǎoshang dào de ma?',
            meaning: 'Selamat datang! Apakah kamu tibanya pagi hari ini?'
          },
          goal: 'Jawab kamu tiba tadi pagi, dan ucapkan terima kasih sudah datang menjemput.',
          options: [
            {
              hanzi: '是的，我是早上到的，谢谢你来接我。',
              pinyin: 'Shì de, wǒ shì zǎoshang dào de, xièxie nǐ lái jiē wǒ.',
              meaning: 'Ya, saya tibanya pagi hari, terima kasih sudah datang menjemput saya.',
              correct: true,
              feedback: 'Sangat natural! Pola 是……的 menekankan waktu kejadian yang sudah berlangsung.'
            },
            {
              hanzi: '我是坐学校来的。',
              pinyin: 'Wǒ shì zuò xuéxiào lái de.',
              meaning: 'Saya datang naik sekolah.',
              correct: false,
              feedback: '学校 (sekolah) bukan kendaraan, dan belum menjawab waktu tiba pagi ini.'
            },
            {
              hanzi: '我不认识这个车站。',
              pinyin: 'Wǒ bú rènshi zhège chēzhàn.',
              meaning: 'Saya tidak kenal stasiun ini.',
              correct: false,
              feedback: 'Belum menjawab pertanyaan kapan kamu tiba.'
            }
          ],
          builderTokens: ['是的', '我是', '早上到的', '谢谢你', '来接我'],
          builderDistractors: ['晚上', '送']
        },
        {
          npc: {
            hanzi: '不客气！从车站到饭店远不远？',
            pinyin: 'Bú kèqi! Cóng chēzhàn dào fàndiàn yuǎn bu yuǎn?',
            meaning: 'Sama-sama! Dari stasiun ke restoran/hotel jauh atau tidak?'
          },
          goal: 'Jawab agak jauh, sarankan lebih baik naik taksi saja.',
          options: [
            {
              hanzi: '有一点远，我们还是坐出租车吧。',
              pinyin: 'Yǒu yìdiǎn yuǎn, wǒmen háishi zuò chūzūchē ba.',
              meaning: 'Agak jauh, kita sebaiknya naik taksi saja.',
              correct: true,
              feedback: 'Mantap! Pola 还是……吧 memberi usulan pilihan yang lebih praktis.'
            },
            {
              hanzi: '很近，但是我有两张电影票。',
              pinyin: 'Hěn jìn, dànshì wǒ yǒu liǎng zhāng diànyǐngpiào.',
              meaning: 'Sangat dekat, tapi saya punya dua tiket bioskop.',
              correct: false,
              feedback: 'Tidak menyarankan naik taksi dan membahas tiket bioskop.'
            },
            {
              hanzi: '饭店有很多小猫。',
              pinyin: 'Fàndiàn yǒu hěn duō xiǎomāo.',
              meaning: 'Di restoran ada banyak kucing kecil.',
              correct: false,
              feedback: 'Tidak menjawab jarak maupun pilihan kendaraan.'
            }
          ],
          builderTokens: ['有一点', '远', '我们还是', '坐', '出租车吧'],
          builderDistractors: ['走路', '近']
        },
        {
          npc: {
            hanzi: '好！你的东西多吗？我来帮你拿。',
            pinyin: 'Hǎo! Nǐ de dōngxi duō ma? Wǒ lái bāng nǐ ná.',
            meaning: 'Baik! Barangmu banyak? Biar saya bantu bawakan.'
          },
          goal: 'Jawab tidak banyak, terima kasih atas bantuannya, biar kamu bawa sendiri saja.',
          options: [
            {
              hanzi: '不多，谢谢你帮忙！我自己来吧。',
              pinyin: 'Bù duō, xièxie nǐ bāngmáng! Wǒ zìjǐ lái ba.',
              meaning: 'Tidak banyak, terima kasih bantuannya! Biar saya bawa sendiri saja.',
              correct: true,
              feedback: 'Sopan sekali! 帮忙 artinya membantu dan 自己 berarti diri sendiri.'
            },
            {
              hanzi: '别给我买票！',
              pinyin: 'Bié gěi wǒ mǎi piào!',
              meaning: 'Jangan belikan saya tiket!',
              correct: false,
              feedback: 'Nada kalimat terlalu keras dan topik sedang membahas barang bawaan.'
            },
            {
              hanzi: '我没听懂你的话。',
              pinyin: 'Wǒ méi tīngdǒng nǐ de huà.',
              meaning: 'Saya tidak mengerti perkataanmu.',
              correct: false,
              feedback: 'Tugasmu menjawab tawaran bantuan membawa barang.'
            }
          ],
          builderTokens: ['不多', '谢谢你', '帮忙', '我', '自己来吧'],
          builderDistractors: ['很多', '别']
        },
        {
          npc: {
            hanzi: '那我们上车吧！下午你想去哪里玩？',
            pinyin: 'Nà wǒmen shàngchē ba! Xiàwǔ nǐ xiǎng qù nǎlǐ wán?',
            meaning: 'Kalau begitu ayo naik mobil! Sore nanti kamu ingin jalan-jalan ke mana?'
          },
          goal: 'Katakan nanti sore kamu ingin temanmu mengantar dan memperkenalkan makanan enak.',
          options: [
            {
              hanzi: '下午请你带我去吃好吃的菜！',
              pinyin: 'Xiàwǔ qǐng nǐ dài wǒ qù chī hǎochī de cài!',
              meaning: 'Sore nanti tolong ajak saya makan masakan yang enak!',
              correct: true,
              feedback: 'Akrab dan alami! Kalimat beruntun 请你带我去吃 sangat sering dipakai.'
            },
            {
              hanzi: '我现在很累，别说话。',
              pinyin: 'Wǒ xiànzài hěn lèi, bié shuōhuà.',
              meaning: 'Saya sekarang sangat lelah, jangan bicara.',
              correct: false,
              feedback: 'Terlalu ketus kepada teman yang baru menjemputmu.'
            },
            {
              hanzi: '我昨天回家了。',
              pinyin: 'Wǒ zuótiān huí jiā le.',
              meaning: 'Saya kemarin sudah pulang ke rumah.',
              correct: false,
              feedback: 'Bertentangan dengan situasi bahwa kamu baru saja tiba.'
            }
          ],
          builderTokens: ['下午', '请你', '带我去', '吃', '好吃的菜'],
          builderDistractors: ['喝水', '别']
        }
      ],
      closing: {
        hanzi: '没问题！让我给你介绍最好的饭店。',
        pinyin: 'Méi wèntí! Ràng wǒ gěi nǐ jièshào zuì hǎo de fàndiàn.',
        meaning: 'Tidak masalah! Biar saya perkenalkan restoran terbaik untukmu.'
      }
    },

    // ==================== 9. PULANG KERJA & RENCANA SANTAI ====================
    {
      id: 'rencana-wisata',
      title: 'Pulang Kerja & Rencana Santai',
      titleHanzi: '下班之后',
      level: 'HSK 2',
      partnerName: 'Teman Serumah',
      partnerSeal: '回',
      partnerRole: 'Teman satu rumah',
      setting: 'Kamu baru pulang kerja dengan wajah lelah, lalu mengobrol santai dengan teman serumah.',
      turns: [
        {
          npc: {
            hanzi: '你回来了！今天工作做完了吗？',
            pinyin: 'Nǐ huílai le! Jīntiān gōngzuò zuòwán le ma?',
            meaning: 'Kamu sudah pulang! Pekerjaan hari ini sudah selesai dikerjakan?'
          },
          goal: 'Jawab sudah selesai semua, tetapi hari ini sangat lelah.',
          options: [
            {
              hanzi: '做完了，但是今天很累。',
              pinyin: 'Zuòwán le, dànshì jīntiān hěn lèi.',
              meaning: 'Sudah selesai dikerjakan, tetapi hari ini sangat lelah.',
              correct: true,
              feedback: 'Tepat! Komplemen hasil 做完 (zuòwán) menegaskan aksi sudah tuntas.'
            },
            {
              hanzi: '我还没洗水果。',
              pinyin: 'Wǒ hái méi xǐ shuǐguǒ.',
              meaning: 'Saya belum mencuci buah.',
              correct: false,
              feedback: 'Belum menjawab apakah pekerjaan kantor hari ini sudah selesai (做完).'
            },
            {
              hanzi: '我明天送你回学校。',
              pinyin: 'Wǒ míngtiān sòng nǐ huí xuéxiào.',
              meaning: 'Besok saya antar kamu kembali ke sekolah.',
              correct: false,
              feedback: 'Tidak menjawab pertanyaan tentang pekerjaan hari ini.'
            }
          ],
          builderTokens: ['做完了', '但是', '今天', '很', '累'],
          builderDistractors: ['没做', '快']
        },
        {
          npc: {
            hanzi: '那你先去洗手，然后休息一下吧！',
            pinyin: 'Nà nǐ xiān qù xǐshǒu, ránhòu xiūxi yíxià ba!',
            meaning: 'Kalau begitu cuci tangan dulu, lalu istirahatlah sebentar!'
          },
          goal: 'Setujui, bilang kamu mau cuci tangan dan minum secangkir air dulu.',
          options: [
            {
              hanzi: '好的，我去洗洗手，喝点水。',
              pinyin: 'Hǎo de, wǒ qù xǐxishǒu, hē diǎn shuǐ.',
              meaning: 'Baik, saya cuci tangan sebentar lalu minum sedikit air.',
              correct: true,
              feedback: 'Natural! Reduplikasi 洗洗手 memberi kesan santai dan sebentar.'
            },
            {
              hanzi: '不要，我要穿新衣服出门。',
              pinyin: 'Bú yào, wǒ yào chuān xīn yīfu chūmén.',
              meaning: 'Tidak mau, saya mau pakai baju baru keluar pintu.',
              correct: false,
              feedback: 'Tadi kamu bilang sangat lelah dan tugasmu menerima saran istirahat.'
            },
            {
              hanzi: '桌子上的票是我的。',
              pinyin: 'Zhuōzi shàng de piào shì wǒ de.',
              meaning: 'Tiket di atas meja itu milik saya.',
              correct: false,
              feedback: 'Topik saat ini adalah mencuci tangan dan istirahat sebentar.'
            }
          ],
          builderTokens: ['好的', '我去', '洗洗手', '喝点', '水'],
          builderDistractors: ['出门', '吃']
        },
        {
          npc: {
            hanzi: '桌子上还有红茶和米饭，你想看看电影吗？',
            pinyin: 'Zhuōzi shàng hái yǒu hóngchá hé mǐfàn, nǐ xiǎng kànkan diànyǐng ma?',
            meaning: 'Di atas meja masih ada teh hitam dan nasi, kamu mau nonton film sebentar?'
          },
          goal: 'Jawab setelah makan malam kamu mau menonton sebentar bersamanya.',
          options: [
            {
              hanzi: '好啊！吃过晚饭，我们一起看看。',
              pinyin: 'Hǎo a! Chīguo wǎnfàn, wǒmen yìqǐ kànkan.',
              meaning: 'Boleh! Setelah makan malam, kita tonton sebentar bersama.',
              correct: true,
              feedback: 'Mantap! 看看 memakai reduplikasi kata kerja untuk aktivitas santai.'
            },
            {
              hanzi: '我没去过电影院。',
              pinyin: 'Wǒ méi qùguo diànyǐngyuàn.',
              meaning: 'Saya belum pernah pergi ke bioskop.',
              correct: false,
              feedback: 'Temanmu mengajak nonton santai di rumah, belum menjawab mau atau tidak.'
            },
            {
              hanzi: '电脑坏了，我不能上班。',
              pinyin: 'Diànnǎo huài le, wǒ bù néng shàngbān.',
              meaning: 'Komputer rusak, saya tidak bisa kerja.',
              correct: false,
              feedback: 'Tidak nyambung dengan ajakan menonton setelah makan.'
            }
          ],
          builderTokens: ['好啊', '吃过', '晚饭', '我们一起', '看看'],
          builderDistractors: ['不看', '睡觉']
        },
        {
          npc: {
            hanzi: '明天周末，要不要早上送我到车站？',
            pinyin: 'Míngtiān zhōumò, yào bu yào zǎoshang sòng wǒ dào chēzhàn?',
            meaning: 'Besok akhir pekan, mau antar saya ke stasiun pagi-pagi?'
          },
          goal: 'Jawab tentu saja, besok pagi kamu akan mengantarnya dengan mobil.',
          options: [
            {
              hanzi: '没问题，明天早上我开车送你！',
              pinyin: 'Méi wèntí, míngtiān zǎoshang wǒ kāichē sòng nǐ!',
              meaning: 'Tidak masalah, besok pagi saya menyetir mengantarmu!',
              correct: true,
              feedback: 'Bagus sekali! 送你 (sòng nǐ) tepat dipakai untuk mengantar seseorang.'
            },
            {
              hanzi: '因为下雨，所以我很喜欢绿色。',
              pinyin: 'Yīnwèi xià yǔ, suǒyǐ wǒ hěn xǐhuan lǜsè.',
              meaning: 'Karena hujan, maka saya suka warna hijau.',
              correct: false,
              feedback: 'Tidak menjawab permintaan teman untuk mengantar ke stasiun.'
            },
            {
              hanzi: '你别回来太晚！',
              pinyin: 'Nǐ bié huílai tài wǎn!',
              meaning: 'Kamu jangan pulang terlalu malam!',
              correct: false,
              feedback: 'Belum menjawab apakah kamu bersedia mengantarnya besok pagi.'
            }
          ],
          builderTokens: ['没问题', '明天早上', '我开车', '送', '你'],
          builderDistractors: ['接', '晚上']
        }
      ],
      closing: {
        hanzi: '太谢谢你了！先吃饭休息吧。',
        pinyin: 'Tài xièxie nǐ le! Xiān chīfàn xiūxi ba.',
        meaning: 'Terima kasih banyak! Ayo makan dan istirahat dulu.'
      }
    },

    // ==================== 10. BELANJA & MEMILIH WARNA ====================
    {
      id: 'pilih-warna',
      title: 'Belanja & Memilih Warna',
      titleHanzi: '选色试穿',
      level: 'HSK 2',
      partnerName: 'Penjaga Toko',
      partnerSeal: '色',
      partnerRole: 'Penjaga toko pakaian',
      setting: 'Kamu masuk ke sebuah toko pakaian baru dan memilih warna baju sambil mencobanya.',
      turns: [
        {
          npc: {
            hanzi: '欢迎光临！您来过这家新店吗？',
            pinyin: 'Huānyíng guānglín! Nín láiguo zhè jiā xīn diàn ma?',
            meaning: 'Selamat datang! Apakah Anda pernah datang ke toko baru ini?'
          },
          goal: 'Jawab belum pernah ke sini, katakan kamu ingin melihat-lihat pakaian.',
          options: [
            {
              hanzi: '没来过，我想进去看看衣服。',
              pinyin: 'Méi láiguo, wǒ xiǎng jìnqu kànkan yīfu.',
              meaning: 'Belum pernah datang, saya ingin masuk melihat-lihat pakaian.',
              correct: true,
              feedback: 'Tepat! Bentuk negatif pengalaman 过 selalu memakai 没 (没来过), bukan 不.'
            },
            {
              hanzi: '不来过，我是做菜的。',
              pinyin: 'Bù láiguo, wǒ shì zuòcài de.',
              meaning: 'Tidak pernah datang, saya tukang masak.',
              correct: false,
              feedback: 'Tata bahasa keliru: pengalaman 过 harus dinegasikan dengan 没 (没来过), bukan 不.'
            },
            {
              hanzi: '我已经做完作业了。',
              pinyin: 'Wǒ yǐjīng zuòwán zuòyè le.',
              meaning: 'Saya sudah selesai mengerjakan PR.',
              correct: false,
              feedback: 'Tidak berkaitan dengan pertanyaan apakah pernah datang ke toko.'
            }
          ],
          builderTokens: ['没来过', '我想', '进去', '看看', '衣服'],
          builderDistractors: ['不来过', '买票']
        },
        {
          npc: {
            hanzi: '您喜欢什么颜色？这里有白色的、绿色的和黑色的。',
            pinyin: 'Nín xǐhuan shénme yánsè? Zhèlǐ yǒu báisè de, lǜsè de hé hēisè de.',
            meaning: 'Anda suka warna apa? Di sini ada yang putih, hijau, dan hitam.'
          },
          goal: 'Tanyakan apakah ada yang berwarna merah karena kamu menyukai warna merah.',
          options: [
            {
              hanzi: '有红色的吗？因为我喜欢红色。',
              pinyin: 'Yǒu hóngsè de ma? Yīnwèi wǒ xǐhuan hóngsè.',
              meaning: 'Ada yang berwarna merah? Karena saya suka warna merah.',
              correct: true,
              feedback: 'Bagus! Frasa 红色的 berarti "(barang) yang berwarna merah" dan 因为 memberi alasan.'
            },
            {
              hanzi: '我只要白色的猫。',
              pinyin: 'Wǒ zhǐ yào báisè de māo.',
              meaning: 'Saya hanya mau kucing berwarna putih.',
              correct: false,
              feedback: 'Ini toko pakaian, bukan toko hewan peliharaan.'
            },
            {
              hanzi: '黑色太高了，我不喝。',
              pinyin: 'Hēisè tài gāo le, wǒ bù hē.',
              meaning: 'Hitam terlalu tinggi, saya tidak minum.',
              correct: false,
              feedback: 'Susunan kata ini tidak masuk akal untuk memilih warna baju.'
            }
          ],
          builderTokens: ['有', '红色的吗', '因为我', '喜欢', '红色'],
          builderDistractors: ['黑色', '所以']
        },
        {
          npc: {
            hanzi: '有！这件红色的很好看，您以前穿过吗？',
            pinyin: 'Yǒu! Zhè jiàn hóngsè de hěn hǎokàn, nín yǐqián chuānguò ma?',
            meaning: 'Ada! Yang merah ini bagus sekali, apakah Anda sebelumnya pernah memakainya?'
          },
          goal: 'Jawab kamu belum pernah memakai warna merah, jadi kamu ingin mencobanya sebentar.',
          options: [
            {
              hanzi: '我没穿过红色的，所以想试试。',
              pinyin: 'Wǒ méi chuānguò hóngsè de, suǒyǐ xiǎng shìshi.',
              meaning: 'Saya belum pernah memakai yang merah, jadi ingin mencoba sebentar.',
              correct: true,
              feedback: 'Sempurna! Memadukan 没穿过 (belum pernah pakai), 所以 (maka), dan 试试 (coba sebentar).'
            },
            {
              hanzi: '我穿过绿色，所以我不买。',
              pinyin: 'Wǒ chuānguò lǜsè, suǒyǐ wǒ bù mǎi.',
              meaning: 'Saya pernah pakai hijau, jadi saya tidak beli.',
              correct: false,
              feedback: 'Belum menjawab apakah kamu pernah memakai warna merah dan ingin mencoba.'
            },
            {
              hanzi: '房间里有一张大桌子。',
              pinyin: 'Fángjiān lǐ yǒu yì zhāng dà zhuōzi.',
              meaning: 'Di dalam kamar ada satu meja besar.',
              correct: false,
              feedback: 'Tidak nyambung dengan tawaran mencoba baju merah.'
            }
          ],
          builderTokens: ['我', '没穿过', '红色的', '所以想', '试试'],
          builderDistractors: ['黑色的', '不试']
        },
        {
          npc: {
            hanzi: '您穿这件红色的非常好看！还要别的颜色吗？',
            pinyin: 'Nín chuān zhè jiàn hóngsè de fēicháng hǎokàn! Hái yào bié de yánsè ma?',
            meaning: 'Anda memakai yang merah ini sangat bagus! Mau warna lainnya juga?'
          },
          goal: 'Katakan kamu juga ingin melihat yang hijau, karena harganya sangat terjangkau.',
          options: [
            {
              hanzi: '我也要看看绿色的，谢谢你！',
              pinyin: 'Wǒ yě yào kànkan lǜsè de, xièxie nǐ!',
              meaning: 'Saya juga mau lihat-lihat yang warna hijau, terima kasih!',
              correct: true,
              feedback: 'Pas sekali! 绿色的 merujuk pada baju yang berwarna hijau.'
            },
            {
              hanzi: '别给我看白色的票。',
              pinyin: 'Bié gěi wǒ kàn báisè de piào.',
              meaning: 'Jangan perlihatkan tiket putih ke saya.',
              correct: false,
              feedback: 'Tidak berkaitan dengan memilih warna pakaian.'
            },
            {
              hanzi: '我走了，明天要去医院。',
              pinyin: 'Wǒ zǒu le, míngtiān yào qù yīyuàn.',
              meaning: 'Saya pergi dulu, besok mau ke rumah sakit.',
              correct: false,
              feedback: 'Belum menjawab apakah mau melihat warna lain.'
            }
          ],
          builderTokens: ['我也要', '看看', '绿色的', '谢谢', '你'],
          builderDistractors: ['黑色的', '不要']
        }
      ],
      closing: {
        hanzi: '好的，请这边试穿！欢迎下次再来。',
        pinyin: 'Hǎo de, qǐng zhèbiān shìchuān! Huānyíng xià cì zài lái.',
        meaning: 'Baik, silakan coba di sebelah sini! Selamat datang kembali lain kali.'
      }
    }
  ];

  window.HANZI_GRAMMAR = [
    {
      id: 'gr-hui',
      pattern: '会 + Kata Kerja',
      level: 'HSK 1',
      title: 'Bisa karena belajar / terampil',
      explanation: 'Dipakai untuk menyatakan kemampuan yang dikuasai melalui belajar atau latihan (seperti berbicara bahasa asing, memasak, mengemudi). Bentuk negatifnya adalah 不会 (bú huì).',
      example: {
        hanzi: '我会做中国菜。',
        pinyin: 'Wǒ huì zuò Zhōngguócài.',
        meaning: 'Saya bisa memasak masakan Tiongkok.'
      }
    },
    {
      id: 'gr-xiang',
      pattern: '想 + Kata Kerja',
      level: 'HSK 1',
      title: 'Ingin / berencana melakukan sesuatu',
      explanation: 'Menunjukkan niat, keinginan, atau rencana di dalam hati sebelum bertindak. Untuk menolak keinginan, gunakan 不想 (bù xiǎng).',
      example: {
        hanzi: '周末我想去书店买书。',
        pinyin: 'Zhōumò wǒ xiǎng qù shūdiàn mǎi shū.',
        meaning: 'Akhir pekan saya ingin pergi ke toko buku membeli buku.'
      }
    },
    {
      id: 'gr-zai',
      pattern: '在 + Tempat + Kata Kerja',
      level: 'HSK 1',
      title: 'Menyatakan lokasi suatu aksi',
      explanation: 'Dalam tata bahasa Mandarin, keterangan tempat (在 + lokasi) diletakkan SEBELUM kata kerja, bukan di akhir kalimat seperti bahasa Indonesia.',
      example: {
        hanzi: '她在医院工作。',
        pinyin: 'Tā zài yīyuàn gōngzuò.',
        meaning: 'Dia bekerja di rumah sakit.'
      }
    },
    {
      id: 'gr-time',
      pattern: 'Jam + 点 (+ 分 / 半)',
      level: 'HSK 1',
      title: 'Menyebut waktu jam dan setengah',
      explanation: 'Gunakan 点 (diǎn) untuk pukul, 分 (fēn) untuk menit, dan 半 (bàn) untuk lewat 30 menit. Catatan penting: pukul 2 selalu memakai 两点 (liǎng diǎn), bukan 二点.',
      example: {
        hanzi: '我早上七点半去学校。',
        pinyin: 'Wǒ zǎoshang qī diǎn bàn qù xuéxiào.',
        meaning: 'Saya pergi ke sekolah pukul tujuh lewat tiga puluh pagi.'
      }
    },
    {
      id: 'gr-shide',
      pattern: '是 + [Waktu/Tempat/Cara] + Kata Kerja + 的',
      level: 'HSK 2',
      title: 'Menekankan detail kejadian yang sudah terjadi',
      explanation: 'Dipakai saat kejadiannya sudah pasti terjadi di masa lampau, dan pembicara ingin menyoroti kapan, di mana, atau dengan cara apa hal itu terjadi. Pada bentuk negatif, hanya 不 boleh diletakkan sebelum 是 (不是……的).',
      example: {
        hanzi: '我们是坐出租车来的。',
        pinyin: 'Wǒmen shì zuò chūzūchē lái de.',
        meaning: 'Kami datang dengan naik taksi.'
      }
    },
    {
      id: 'gr-haishi',
      pattern: '还是……吧',
      level: 'HSK 2',
      title: 'Memberi saran atau pilihan lebih baik',
      explanation: 'Setelah mempertimbangkan situasi (misalnya jarak jauh atau cuaca hujan), 还是……吧 dipakai untuk mengusulkan pilihan yang dirasa paling bijak.',
      example: {
        hanzi: '外面下雨了，我们还是在家喝茶吧。',
        pinyin: 'Wàimiàn xià yǔ le, wǒmen háishi zài jiā hē chá ba.',
        meaning: 'Di luar hujan, sebaiknya kita minum teh di rumah saja.'
      }
    },
    {
      id: 'gr-wan',
      pattern: 'Kata Kerja + 完 (+ 了)',
      level: 'HSK 2',
      title: 'Komplemen hasil: tuntas dikerjakan',
      explanation: 'Menempelkan 完 tepat di belakang kata kerja menegaskan bahwa aktivitas tersebut sudah rampung atau habis. Bentuk negatifnya wajib memakai 没 / 没有 (还没做完).',
      example: {
        hanzi: '我吃完了午饭再去看书。',
        pinyin: 'Wǒ chīwán le wǔfàn zài qù kàn shū.',
        meaning: 'Setelah saya selesai makan siang, baru pergi membaca buku.'
      }
    },
    {
      id: 'gr-redup',
      pattern: 'AA / A一A / A了A / AB一下',
      level: 'HSK 2',
      title: 'Reduplikasi kata kerja (santai & sebentar)',
      explanation: 'Mengulang kata kerja (看看, 试试) atau menambahkan 一下 (休息一下) membuat nada kalimat terdengar lebih santai, sopan, dan menunjukkan aksi berlangsung sebentar atau bersifat mencoba.',
      example: {
        hanzi: '你试试这件红色的衣服吧！',
        pinyin: 'Nǐ shìshi zhè jiàn hóngsè de yīfu ba!',
        meaning: 'Coba deh baju berwarna merah ini sebentar!'
      }
    },
    {
      id: 'gr-guo',
      pattern: 'Kata Kerja + 过',
      level: 'HSK 2',
      title: 'Pengalaman di masa lalu (pernah / belum)',
      explanation: 'Partikel aspek 过 di belakang kata kerja menyatakan pengalaman yang pernah dialami sebelumnya. Untuk menyatakan "belum pernah", gunakan 没 / 没有 + Kata Kerja + 过 (tanpa 了).',
      example: {
        hanzi: '我没去过那个新店。',
        pinyin: 'Wǒ méi qùguo nàge xīn diàn.',
        meaning: 'Saya belum pernah pergi ke toko baru itu.'
      }
    },
    {
      id: 'gr-yinwei',
      pattern: '因为……，所以……',
      level: 'HSK 2',
      title: 'Menyatakan hubungan sebab dan akibat',
      explanation: '因为 (karena) memperkenalkan alasan, sedangkan 所以 (maka / oleh karena itu) memperkenalkan hasilnya. Keduanya boleh dipakai berpasangan atau salah satu saja.',
      example: {
        hanzi: '因为今天很累，所以我想早点休息。',
        pinyin: 'Yīnwèi jīntiān hěn lèi, suǒyǐ wǒ xiǎng zǎodiǎn xiūxi.',
        meaning: 'Karena hari ini sangat lelah, maka saya ingin istirahat lebih awal.'
      }
    }
  ];
})();
