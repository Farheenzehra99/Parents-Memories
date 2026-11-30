export interface WalidainInfo {
  titleUrdu: string;
  titleEnglish: string;
  tagline: string;
  ammiName: string;
  babaName: string;
  bio: string;
  quranAyat: {
    arabic: string;
    urduTranslation: string;
    englishTranslation: string;
    reference: string;
  };
}

export interface BookPageItem {
  id: string;
  pageNumber: number;
  title: string;
  subtitle: string;
  imageSrc: string;
  dateOrEra: string;
  caption: string;
  urduNote: string;
  isPlaceholder?: boolean;
}

export interface QuoteItem {
  id: string;
  author: "Ammi" | "Baba";
  textUrdu: string;
  textEnglish: string;
  context: string;
}

export interface PrayerItem {
  id: string;
  name: string;
  category: "4 Qul" | "Surah" | "Durood & Dua";
  arabic: string;
  transliteration?: string;
  urdu: string;
  english: string;
  reward: string;
}

export interface TributeItem {
  id: string;
  name: string;
  relation: string;
  date: string;
  message: string;
  canDelete?: boolean;
}

export const memorialData: {
  walidainInfo: WalidainInfo;
  bookPages: BookPageItem[];
  quotes: QuoteItem[];
  prayers: PrayerItem[];
  tributes: TributeItem[];
} = {
  walidainInfo: {
    titleUrdu: "یادوں کی بیٹھک",
    titleEnglish: "Yaadon Ki Baithak",
    tagline: "ہمارے پیارے امی اور بابا جان کی یادوں کا گھر",
    ammiName: "محترمہ امی جان",
    babaName: "محترم بابا جان",
    bio: "Hamare walidain—jinki mamta aur shafqat ne hamare aashiyanay ko sajaya, aur jinki mehnat aur tarbiyat ne hamein jeena sikhaya. Unki yaadein aur unke sikhaye hue usool hamare dilon mein chiragh ban kar hamesha roshan rahenge.",
    quranAyat: {
      arabic: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
      urduTranslation: "Aye mere Rab! Tu mere walidain par reham farma jaisa ke unhon ne bachpan mein meri parwarish ki thi.",
      englishTranslation: "My Lord, have mercy upon them as they brought me up when I was small.",
      reference: "Surah Al-Isra (17:24)"
    }
  },

  bookPages: [
    {
      id: "page-1",
      pageNumber: 1,
      title: "Haseen Safar Ka Aaghaz",
      subtitle: "Ammi Aur Baba Ka Saath",
      imageSrc: "/photos/wedding-memory.jpg",
      dateOrEra: "Sunehri Daur",
      caption: "Do naik dilon ka saath jis ne ek pur-sukoon aur muhabbat bhara aashiyana qayam kiya.",
      urduNote: "محبت، وفا اور خلوص کا وہ سفر جس کی چھاؤں میں پورا خاندان پروان چڑھا۔"
    },
    {
      id: "page-2",
      pageNumber: 2,
      title: "Puri Family Ka Sath",
      subtitle: "Eid Aur Khushiyon Ke Lamhaat",
      imageSrc: "/photos/family-gathering.jpg",
      dateOrEra: "Eid Gathering",
      caption: "Jab sab bachay unke gird jama hote the, aur Baba-Ammi ke chehre khushi se damak uthte the.",
      urduNote: "گھر کی اصل رونق تو والدین کے دم قدم سے تھی، ان کے بغیر ہر عید ادھوری ہے۔"
    },
    {
      id: "page-3",
      pageNumber: 3,
      title: "Haramain Ka Muqaddas Safar",
      subtitle: "Hajj & Umrah Ki Yaadein",
      imageSrc: "/photos/umrah-journey.jpg",
      dateOrEra: "Muqaddas Safar",
      caption: "Khana-e-Kaba aur Roza-e-Rasool ﷺ par dono ke labon par tamam bacchon aur khandaan ke liye duayein.",
      urduNote: "حرم کی مقدس فضاؤں میں مانگی گئی وہ دعائیں جو آج بھی ہمارے لیے ڈھال ہیں۔"
    },
    {
      id: "page-4",
      pageNumber: 4,
      title: "Poton Aur Nawason Ke Sath",
      subtitle: "Dada-Dadi & Nana-Nani Ka Pyaar",
      imageSrc: "/photos/grandchildren.jpg",
      dateOrEra: "Bacchon Ki Khushiyan",
      caption: "Bacchon ko seene se laga kar meethi meethi kahaniyan aur naseehatein sunana.",
      urduNote: "چھوٹوں کے سر پر وہ شفقت بھرا ہاتھ جس کی ٹھنڈک زندگی بھر محسوس رہے گی۔"
    },
    {
      id: "page-5",
      pageNumber: 5,
      title: "Ghar Ka Dastarkhwan",
      subtitle: "Ammi Ki Mamta Aur Baba Ka Saaya",
      imageSrc: "/photos/home-kitchen.jpg",
      dateOrEra: "Rozmarrah Ki Yaadein",
      caption: "Baba ka sukoon se aana aur Ammi ka sab ke liye pyaar se khana sajane ka wo be-misaal andaz.",
      urduNote: "ایک میز پر سب کا ہنسنا، بولنا اور والدین کی مسکراہٹ—زندگی کا سب سے بڑا سرمایہ تھا۔"
    },
    {
      id: "page-6",
      pageNumber: 6,
      title: "Aapki Nayi Tasweer Ka Safha",
      subtitle: "Nayi Photo Yahan Add Karein",
      imageSrc: "/photos/photo-placeholder-1.jpg",
      dateOrEra: "Yaadgaar Lamha",
      caption: "Aap is safhay par apni ammi ya baba ki koi bhi nayi tasweer public/photos/ folder mein daal sakti hain.",
      urduNote: "یہ صفحہ خاص آپ کے لیے خالی رکھا گیا ہے، یہاں آپ اپنی پسندیدہ یاد شامل کر سکتی ہیں۔",
      isPlaceholder: true
    },
    {
      id: "page-7",
      pageNumber: 7,
      title: "Khaas Yaadon Ka Safha",
      subtitle: "Nayi Photo Yahan Add Karein",
      imageSrc: "/photos/photo-placeholder-2.jpg",
      dateOrEra: "Hamesha Mehfooz",
      caption: "Khandaan ki koi purani tasweer ya safar ki tasweer yahan aasaani se add ho sakti hai.",
      urduNote: "والدین کی ہر تصویر ایک مکمل داستان ہے، جو نسلوں تک محفوظ رہے گی۔",
      isPlaceholder: true
    }
  ],

  quotes: [
    {
      id: "quote-1",
      author: "Ammi",
      textUrdu: "بیٹا! نماز کبھی مت چھوڑنا، نماز دل کا سکون ہے اور ہر مشکل میں اللہ سے مدد مانگنے کا ذریعہ ہے۔",
      textEnglish: "Never abandon your prayer; it is peace for your heart and the key to seeking Allah's help in every hardship.",
      context: "Ammi Ki Rozaana Ki Naseehat"
    },
    {
      id: "quote-2",
      author: "Baba",
      textUrdu: "رزقِ حلال اور محنت میں کبھی شرم مت کرنا، ایمانداری سے کمائی گئی سوکھی روٹی بھی عزت دیتی ہے۔",
      textEnglish: "Never hesitate from hard work and honest earning; even dry bread earned with honesty brings dignity.",
      context: "Baba Ka Zindagi Ka Sabaq"
    },
    {
      id: "quote-3",
      author: "Ammi",
      textUrdu: "اپنوں سے کبھی رنجش مت رکھنا، معاف کر دینے والے دل اللہ کو سب سے زیادہ پیارے ہوتے ہیں۔",
      textEnglish: "Never hold grudges against your loved ones; the forgiving hearts are most beloved to Allah.",
      context: "Ammi Ka Rishte Nibhane Ka Andaaz"
    },
    {
      id: "quote-4",
      author: "Baba",
      textUrdu: "مصیبت کے وقت گھبرانا نہیں، اللہ پر بھروسہ رکھنا، اندھیری رات کے بعد ہی اجالا ہوتا ہے۔",
      textEnglish: "Do not lose courage during trials; trust in Allah, for dawn always follows the darkest night.",
      context: "Baba Ki Himmat Aur Istiqamat"
    },
    {
      id: "quote-5",
      author: "Ammi",
      textUrdu: "تم سب بہن بھائی مل جل کر رہنا، تمہارا ایک دوسرے کے ساتھ کھڑے ہونا میری روح کو سکون دے گا۔",
      textEnglish: "Always stand united as brothers and sisters; your love for each other brings eternal peace to my soul.",
      context: "Ammi Ka Aakhri Paighaam"
    },
    {
      id: "quote-6",
      author: "Baba",
      textUrdu: "کسی کا حق کبھی مت مارنا، انسان کی اصل دولت اس کا کردار اور اچھا اخلاق ہے۔",
      textEnglish: "Never usurp anyone's right; a person's true wealth is their character and good conduct.",
      context: "Baba Ki Tarbiyat"
    }
  ],

  prayers: [
    {
      id: "fatiha",
      name: "Surah Al-Hamd (Al-Fatiha)",
      category: "Surah",
      arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
      urdu: "سب تعریفیں اللہ ہی کے لیے ہیں جو تمام جہانوں کا پالنے والا ہے۔ نہایت مہربان بہت رحم فرمانے والا ہے۔ روزِ جزا کا مالک ہے۔ ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں۔ ہمیں سیدھے راستے پر چلا۔",
      english: "All praise is for Allah, the Lord of all worlds. The Entirely Merciful, the Especially Merciful. Sovereign of the Day of Recompense. It is You we worship and You we ask for help. Guide us to the straight path.",
      reward: "Umm-ul-Quran • Har bimari aur roohani shifa"
    },
    {
      id: "durood",
      name: "Durood-e-Pak",
      category: "Durood & Dua",
      arabic: "اَللّٰهُمَّ صَلِّ عَلٰی مُحَمَّدٍ وَّآلِ مُحَمَّدٍ وَّعَجِّلْ فَرَجَهُمْ أَجْمَعِيْنَ",
      transliteration: "Allahumma salli 'ala Muhammadin wa aali Muhammadin wa 'ajjil farajahum ajma'een.",
      urdu: "اے اللہ! محمد اور آلِ محمد پر رحمت نازل فرما اور ان سب کے ظہور میں تعجیل فرما۔",
      english: "O Allah, send Your blessings upon Muhammad and the family of Muhammad, and hasten the reappearance of them all.",
      reward: "10 darajaat bulandi • 10 gunaah maaf • 10 rehmatein"
    },
    {
      id: "walidainDua",
      name: "Walidain Ke Liye Quranic Dua",
      category: "Durood & Dua",
      arabic: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
      urdu: "اے میرے پروردگار! تو ان دونوں پر رحم فرما جیسا کہ انہوں نے بچپن میں میری پرورش کی تھی۔",
      english: "My Lord, have mercy upon them as they brought me up when I was small.",
      reward: "Walidain ke liye sab se behtareen Quranic tohfa"
    },
    {
      id: "ikhlas",
      name: "Surah Al-Ikhlas (Qul Huwallahu Ahad)",
      category: "4 Qul",
      arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
      urdu: "کہو کہ وہ اللہ ایک ہے۔ اللہ بے نیاز ہے۔ نہ اس کی کوئی اولاد ہے اور نہ وہ کسی کی اولاد ہے۔ اور نہ کوئی اس کا ہمسر ہے۔",
      english: "Say, He is Allah, [who is] One. Allah, the Eternal Refuge. He neither begets nor is born, Nor is there to Him any equivalent.",
      reward: "1/3 Quran parhne ke barabar azeem ajar"
    },
    {
      id: "falaq",
      name: "Surah Al-Falaq",
      category: "4 Qul",
      arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
      urdu: "کہو کہ میں صبح کے رب کی پناہ مانگتا ہوں۔ ہر اس چیز کے شر سے جو اس نے پیدا کی۔ اور اندھیری رات کے شر سے جب وہ چھا جائے۔ اور گرہوں میں پھونکنے والیوں کے شر سے۔ اور حسد کرنے والے کے شر سے جب وہ حسد کرے۔",
      english: "Say, I seek refuge in the Lord of daybreak. From the evil of that which He created. And from the evil of darkness when it settles. And from the evil of the blowers in knots. And from the evil of an envier when he envies.",
      reward: "Tamam shar aur buraiyon se hifazat"
    },
    {
      id: "nas",
      name: "Surah An-Nas",
      category: "4 Qul",
      arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ",
      urdu: "کہو کہ میں لوگوں کے پروردگار کی پناہ مانگتا ہوں۔ لوگوں کے بادشاہ کی۔ لوگوں کے معبود برحق کی۔ وسوسہ ڈالنے والے، پیچھے ہٹ جانے والے کے شر سے۔ جو لوگوں کے دلوں میں وسوسہ ڈالتا ہے۔ خواہ وہ جنات میں سے ہو یا انسانوں میں سے۔",
      english: "Say, I seek refuge in the Lord of mankind. The Sovereign of mankind. The God of mankind. From the evil of the retreating whisperer. Who whispers into the breasts of mankind. From among the jinn and mankind.",
      reward: "Qalb ki safayi aur shaitani waswason se hifazat"
    },
    {
      id: "kafiroon",
      name: "Surah Al-Kafiroon",
      category: "4 Qul",
      arabic: "قُلْ يَا أَيُّهَا الْكَافِرُونَ ۝ لَا أَعْبُدُ مَا تَعْبُدُونَ ۝ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ ۝ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ لَكُمْ دِينُكُمْ وَلِيَ دِينِ",
      urdu: "کہہ دو کہ اے کافرو! میں ان کی عبادت نہیں کرتا جن کی تم عبادت کرتے ہو۔ اور نہ تم اس کی عبادت کرنے والے ہو جس کی میں عبادت کرتا ہوں۔ اور نہ میں ان کی عبادت کروں گا جن کی تم نے عبادت کی۔ اور نہ تم اس کی عبادت کرنے والے ہو جس کی میں عبادت کرتا ہوں۔ تمہارے لیے تمہارا دین ہے اور میرے لیے میرا دین۔",
      english: "Say, O disbelievers, I do not worship what you worship. Nor are you worshippers of what I worship. Nor will I be a worshipper of what you worship. Nor will you be worshippers of what I worship. For you is your religion, and for me is my religion.",
      reward: "1/4 Quran ka sawab • Shirk se mukammal bezaari"
    },
    {
      id: "astaghfar",
      name: "Astaghfar",
      category: "Durood & Dua",
      arabic: "أَسْتَغْفِرُ اللَّهَ رَبِّي مِنْ كُلِّ ذَنْبٍ وَأَتُوبُ إِلَيْهِ",
      urdu: "میں اللہ سے بخشش طلب کرتا ہوں جو میرا پروردگار ہے ہر گناہ سے، اور اسی کی بارگاہ میں توبہ کرتا ہوں۔",
      english: "I seek forgiveness from Allah, my Lord, from every sin and I turn to Him in repentance.",
      reward: "Gunahon ki maghfirat aur rooh ki pakeezgi"
    },
    {
      id: "yaseen",
      name: "Surah Yaseen (Qalb-ul-Quran)",
      category: "Surah",
      arabic: "يس ۝ وَالْقُرْآنِ الْحَكِيمِ ۝ إِنَّكَ لَمِنَ الْمُرْسَلِينَ ۝ عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ ۝ تَنزِيلَ الْعَزِيزِ الرَّحِيمِ ۝ لِتُنذِرَ قَوْمًا مَّا أُنذِرَ آبَاؤُهُمْ فَهُمْ غَافِلُونَ",
      urdu: "یاسین۔ قسم ہے حکمت والے قرآن کی۔ بے شک آپ ضرور رسولوں میں سے ہیں۔ سیدھے راستے پر۔ یہ نہایت زبردست اور رحم والے اللہ کا نازل کیا ہوا ہے۔ تاکہ آپ ایسے لوگوں کو ڈرائیں جن کے باپ دادا کو نہیں ڈرایا گیا تھا سو وہ غافل ہیں۔",
      english: "Ya-Seen. By the wise Qur'an. Indeed you are from among the messengers. On a straight path. A revelation of the Exalted in Might, the Merciful. That you may warn a people whose forefathers were not warned, so they are unaware.",
      reward: "Quran ka Dil • 10 martaba mukammal Quran ka sawab • Marhoomeen ki maghfirat"
    },
    {
      id: "mulk",
      name: "Surah Al-Mulk (Tabarakallazi)",
      category: "Surah",
      arabic: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ۝ الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا وَهُوَ الْعَزِيزُ الْغَفُورُ",
      urdu: "بہت برکت والا ہے وہ جس کے ہاتھ میں ساری بادشاہی ہے اور وہ ہر چیز پر قادر ہے۔ جس نے موت اور زندگی کو پیدا کیا تاکہ تمہیں آزمائے کہ تم میں سے اچھے عمل والا کون ہے، اور وہ زبردست بخشنے والا ہے۔",
      english: "Blessed is He in whose hand is dominion, and He is over all things competent. [He] who created death and life to test you [as to] which of you is best in deed - and He is the Exalted in Might, the Forgiving.",
      reward: "Azaab-e-Qabar se nijat dilane wali azeem Surah"
    }
  ],

  tributes: [
    {
      id: "tribute-1",
      name: "Farheen (Aapki Beti)",
      relation: "Beti",
      date: "Dua-e-Maghfirat",
      message: "Ammi aur Baba jaan! Aap dono meri dunya the. Aapka saya sar se utha toh andaza hua ke baap ki shafqat aur maa ki god kitni bari naimat thi. Allah pak aap dono ko Jannat-ul-Firdous mein aala tareen muqaam ata farmaye aur hum sab ko aapke liye sadqah-e-jariya banaye. Ameen.",
      canDelete: true
    },
    {
      id: "tribute-2",
      name: "Khandaan & Rishtedaar",
      relation: "Khandaan",
      date: "Hamesha Yaad",
      message: "Bhai jan aur Bhabhi dono intehayi mukhlis, mehman-nawaz aur naik insaan the. Unka ghar hamesha sab ke liye khula rehta tha. Allah Ta'ala unke darajaat buland farmaye.",
      canDelete: true
    }
  ]
};
