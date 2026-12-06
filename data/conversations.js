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
    }
  ];
})();
