const PLAYERS = {
    kasparov: {
        id: 'kasparov',
        name: 'Garry Kasparov',
        title: 'Baskının ve Hesaplamanın Efsanevi Kralı',
        era: '1985 - 2000 Dünya Şampiyonu',
        avatar: '👑',
        quote: '"Satranç, zihinsel bir işkencedir ve kazanmak için rakibinin iradesini kırmalısın."',
        description: 'Sen tam bir Kasparov’sun! Masada inanılmaz bir enerji, derin açılış hazırlığı ve rakibini boğan amansız bir saldırı gücün var. Rakibine nefes aldırmayı sevmiyor, her hamlede üzerinde psikolojik ve taktiksel baskı kuruyorsun.',
        traits: { aggression: 95, tactics: 90, positional: 85, defense: 60, endgame: 80, intuition: 75 },
        famousGame: 'Kasparov vs. Topalov (Wijk aan Zee 1999) - "Tarihin En Güzel Mat Kombinasyonu"',
        archetype: 'Dinamik Saldırgan & Taktik Deha'
    },
    tal: {
        id: 'tal',
        name: 'Mikhail Tal',
        title: 'Riga Büyücüsü',
        era: '1960 - 1961 Dünya Şampiyonu',
        avatar: '🧙‍♂️',
        quote: '"Rakibini 4x4=5 olan karanlık ve derin bir ormana çekmelisin. Çıkış yolunu sadece sen biliyorsan..."',
        description: 'Sen Mikhail Tal’sın! Kuralları hiçe sayan, tahtada kaos yaratan ve taş feda etmekten bir an bile çekinmeyen cesur bir sezgi ustasısın. Rakibin doğru hamleyi bulup bulamayacağını umursamazsın; sen tahtada yangın çıkarmayı seversin!',
        traits: { aggression: 100, tactics: 95, positional: 50, defense: 40, endgame: 60, intuition: 100 },
        famousGame: 'Tal vs. Botvinnik (Unvan Maçı 1960)',
        archetype: 'Kaos Yaratıcısı & Fedakâr Sanatçı'
    },
    fischer: {
        id: 'fischer',
        name: 'Bobby Fischer',
        title: 'Yalnız Mükemmeliyetçi',
        era: '1972 - 1975 Dünya Şampiyonu',
        avatar: '🏆',
        quote: '"Ben sadece rakibimin egosunu kırmayı seviyorum."',
        description: 'Sen Bobby Fischer’sın! Tam bir mükemmeliyetçi, sarsılmaz bir kararlılık ve açılıştan oyun sonuna kadar kusursuz bir hassasiyete sahipsin. Yarım puanlar veya berabere teklifleri sana göre değil; her maça mutlak zafer için çıkarsın.',
        traits: { aggression: 85, tactics: 90, positional: 90, defense: 75, endgame: 95, intuition: 80 },
        famousGame: 'Fischer vs. Spassky (Reykjavik 1972)',
        archetype: 'Kesinlik Aşığı & Mükemmeliyetçi'
    },
    karpov: {
        id: 'karpov',
        name: 'Anatoly Karpov',
        title: 'Pozisyonel Boğa Yılanı',
        era: '1975 - 1985 Dünya Şampiyonu',
        avatar: '🐍',
        quote: '"Geçer piyon, rakibin kalbine saplanmış bir hançer gibidir."',
        description: 'Sen Anatoly Karpov’sun! Rakibini yavaşça sıkan, hiç acele etmeyen ve rakibin en ufak zayıflığını acımasızca cezalandıran pozisyonel bir ustasın. Rakibin ne yapmak istediğini daha o düşünmeden engelleyen (profilaksi) harika bir stratejistsin.',
        traits: { aggression: 40, tactics: 70, positional: 100, defense: 95, endgame: 95, intuition: 70 },
        famousGame: 'Karpov vs. Kasparov (Unvan Maçı 1985, 9. Oyun)',
        archetype: 'Strateji Üstadı & Sıkıştırma Uzmanı'
    },
    capablanca: {
        id: 'capablanca',
        name: 'José Raúl Capablanca',
        title: 'Satranç Makinesi & Doğal Usta',
        era: '1921 - 1927 Dünya Şampiyonu',
        avatar: '✨',
        quote: '"Satrancı öğrenmek istiyorsanız, önce oyun sonunu öğrenmelisiniz."',
        description: 'Sen José Raúl Capablanca’sın! Satranç senin için efor harcamadan akan doğal bir müzik gibi. Karışık hesaplara girmeden en sade ve en doğru hamleyi sezgisel olarak bulursun. Oyun sonlarındaki zarafetin ve kayıpsız seri sergileme gücün eşsizdir.',
        traits: { aggression: 50, tactics: 75, positional: 90, defense: 85, endgame: 100, intuition: 95 },
        famousGame: 'Capablanca vs. Tartakower (Londra 1924)',
        archetype: 'Zarif Sezgi & Oyun Sonu Mimar'
    },
    carlsen: {
        id: 'carlsen',
        name: 'Magnus Carlsen',
        title: 'Modern Çağın Uzaylısı',
        era: '2013 - Günümüz (Tüm Zamanların En Yüksek ELO’su)',
        avatar: '🧠',
        quote: '"Eğer rakibim biraz bile pes etme belirtisi gösterirse, onu sonsuza kadar zorlarım."',
        description: 'Sen Magnus Carlsen’sin! Zayıf yönü olmayan, tamamen evrensel ve durdurulamaz bir dayanıklılığa sahip modern bir fenomensin. Berabere gibi görünen pozisyonlarda bile 100 hamle boyunca rakibini yorup hata yaptırma yeteneğin var.',
        traits: { aggression: 75, tactics: 85, positional: 95, defense: 90, endgame: 100, intuition: 90 },
        famousGame: 'Carlsen vs. Karjakin (Dünya Şampiyonası 2016, Tay-brayk)',
        archetype: 'Evrensel Canavar & Sabır Makinesi'
    },
    petrosian: {
        id: 'petrosian',
        name: 'Tigran Petrosian',
        title: 'Demir Tigran',
        era: '1963 - 1969 Dünya Şampiyonu',
        avatar: '🛡️',
        quote: '"Benim oyunumda tehlike yoktur. Eğer tehlike yoksa, kaybetme ihtimaliniz de yoktur."',
        description: 'Sen Tigran Petrosian’sın! Asla delinmez bir kale inşa eden, rakibin tüm tehditlerini daha doğmadan yok eden harika bir savunma dehasısın. Kalite feda ederek pozisyonu kilitlemek ve rakibini çaresiz bırakmak senin imza hareketin.',
        traits: { aggression: 30, tactics: 65, positional: 90, defense: 100, endgame: 80, intuition: 85 },
        famousGame: 'Petrosian vs. Spassky (Dünya Şampiyonası Maçı 1966)',
        archetype: 'Geçilmez Kale & Profilaksi Kralı'
    },
    alephino: {
        id: 'alephino',
        name: 'Alexander Alekhine',
        title: 'Fırtınalı Kombinasyon Şairi',
        era: '1927 - 1935 & 1937 - 1946 Dünya Şampiyonu',
        avatar: '🔥',
        quote: '"Zafer kazanmak için önce rakibinizin zihninde bir şüphe tohumu ekmelisiniz."',
        description: 'Sen Alexander Alekhine’sin! Şiddetli, karmaşık ve büyüleyici kombinasyonların tutkulu bir yaratıcısısın. Tahtanın her iki kanadında aynı anda saldırı başlatabilir, rakibinin sinir sistemini darmadağın edebilirsin.',
        traits: { aggression: 90, tactics: 95, positional: 75, defense: 55, endgame: 75, intuition: 85 },
        famousGame: 'Alekhine vs. Reti (Baden-Baden 1925)',
        archetype: 'Ateşli Taktisyen & Saldırı Şairi'
    }
};

const QUESTIONS = [
    {
        id: 1,
        category: 'Açılış & Felsefe',
        title: 'Oyunun Henüz Başındasın (Açılış Yaklaşımın)',
        question: 'Beyaz taşlarla oyuna başlıyorsun. Rakibini mat etmek veya üstünlük sağlamak için açılışta ilk hedefin ne olur?',
        options: [
            {
                text: 'Hemen piyonlarımı ve taşlarımı merkeze yığar, rakibime amansız bir atak başlatmak için keskin bir gambit oynarım.',
                weights: { aggression: 9, tactics: 8, intuition: 6, positional: 4, defense: 2, endgame: 3 }
            },
            {
                text: 'Rakibimin hamlelerine göre tahtayı karmakarışık bir hale getirir, onu bildiği teoriden saptırırım.',
                weights: { tactics: 9, intuition: 9, aggression: 7, positional: 3, defense: 2, endgame: 4 }
            },
            {
                text: 'Açılış teorisini en ince detayına kadar ezbere bilirim. En risksiz, rakibi adım adım daraltacak hamleyi yaparım.',
                weights: { positional: 9, endgame: 8, defense: 7, aggression: 4, tactics: 5, intuition: 5 }
            },
            {
                text: 'Acele etmem. Taşlarımı en doğal ve en uyumlu karelere geliştirir, rakibimin hata yapmasını sakince beklerim.',
                weights: { positional: 8, intuition: 8, endgame: 8, defense: 6, aggression: 3, tactics: 4 }
            }
        ]
    },
    {
        id: 2,
        category: 'Risk & Taktik',
        title: 'Risk ve Feda Kararı',
        question: 'Şah kanadında harika bir saldırı fırsatı belirdi ama bunun için Kaleni veya Vezirini feda etmen gerekiyor. Hesap tam net değil ama hislerin saldırının tutacağını söylüyor. Ne yaparsın?',
        options: [
            {
                text: 'Düşünmeden fedayı patlatırım! Tahtada kaos çıksın, rakibim paniklesin ve yanlış hamle yapsın!',
                weights: { intuition: 10, tactics: 9, aggression: 9, positional: 2, defense: 1, endgame: 2 }
            },
            {
                text: 'Son saniyeye kadar varyantları derinlemesine hesaplarım. Eğer mat veya ezici avantaj görüyorsam hiç tereddütsüz veririm.',
                weights: { tactics: 9, aggression: 8, positional: 6, intuition: 5, defense: 4, endgame: 5 }
            },
            {
                text: 'Belirsiz bir risk almak yerine pozisyonel üstünlüğümü korurum. Küçük avantajları biriktirmek daha garantidir.',
                weights: { positional: 9, defense: 8, endgame: 7, aggression: 3, tactics: 4, intuition: 4 }
            },
            {
                text: 'Önce rakibimin karşı saldırı ihtimallerini tamamen yok eder (profilaksi), ancak hiçbir riski yoksa taş kazanırım.',
                weights: { defense: 10, positional: 8, endgame: 6, aggression: 2, tactics: 4, intuition: 5 }
            }
        ]
    },
    {
        id: 3,
        category: 'Psikoloji & Baskı',
        title: 'Psikolojik Durum ve Baskı',
        question: 'Rakibin masada çok kendinden emin oturuyor, hamleleri hızlı yapıyor ve sana üstünlük kurduğunu hissettirmeye çalışıyor. Bu durumda ne hissedersin?',
        options: [
            {
                text: 'Bu beni daha da hırslandırır! Masaya kilitlenir, gözlerinin içine bakar ve onu tahtaya gömmek için daha sert oynarım.',
                weights: { aggression: 10, tactics: 7, positional: 6, intuition: 5, defense: 3, endgame: 4 }
            },
            {
                text: 'Hızlı oynaması beni ilgilendirmez. Oyun sonuna kadar sakince bekler, onu 80. hamlede pes ettirene kadar yorarım.',
                weights: { endgame: 10, defense: 8, positional: 8, intuition: 6, aggression: 4, tactics: 4 }
            },
            {
                text: 'Onu tuzağa düşürmek için bilerek zayıf görünen ama içinde gizli bir zehir barındıran beklenmedik bir hamle yaparım.',
                weights: { intuition: 9, tactics: 8, aggression: 6, positional: 4, defense: 3, endgame: 4 }
            },
            {
                text: 'Savunma taşlarımı kilit noktalara çekerim. Rakibim ne kadar zorlarsa zorlasın duvarımdan geçemez.',
                weights: { defense: 10, positional: 8, endgame: 5, aggression: 1, tactics: 4, intuition: 5 }
            }
        ]
    },
    {
        id: 4,
        category: 'Savunma & Kriz',
        title: 'Zorlu Savunma Pozisyonu',
        question: 'Kötü bir pozisyondasın, rakibin piyon önde ve üzerindeki baskı artıyor. Nasıl hareket edersin?',
        options: [
            {
                text: 'Pasif savunma yapmaktansa tüm gemileri yakar, rakip şaha karşı çılgınca bir karşı saldırı başlatırım.',
                weights: { aggression: 9, intuition: 8, tactics: 8, positional: 3, defense: 2, endgame: 2 }
            },
            {
                text: 'Soğukkanlılığımı korur, taşlarımı birer birer takas ederek oyunu eşit veya tutulabilir bir oyun sonuna taşırım.',
                weights: { endgame: 9, defense: 8, positional: 8, tactics: 5, intuition: 5, aggression: 3 }
            },
            {
                text: 'Pozisyonumu taş gibi kilitler, rakibe hiçbir sızma noktası bırakmam. Rakibimin sabrının tükenmesini beklerim.',
                weights: { defense: 10, positional: 9, endgame: 6, intuition: 5, aggression: 1, tactics: 3 }
            },
            {
                text: 'Rakibin en ufak bir taktiksel dikkatsizliğini kollar, anlık bir kombinezonla maçı bir hamlede çevirmeye çalışırım.',
                weights: { tactics: 9, intuition: 8, aggression: 6, defense: 5, positional: 4, endgame: 4 }
            }
        ]
    },
    {
        id: 5,
        category: 'Oyun Sonu Tekniği',
        title: 'Oyun Sonu Yaklaşımı',
        question: 'Tahtada sadece Şahlar ve Piyonlar kaldı (veya eşit at/fil oyun sonu). Bu aşamada kendine ne kadar güveniyorsun?',
        options: [
            {
                text: 'Oyun sonu benim sanat alanımdır! En ufak bir piyon üstünlüğünü veya daha iyi şah pozisyonunu zarafetle galibiyete çeviririm.',
                weights: { endgame: 10, positional: 9, intuition: 8, defense: 6, tactics: 5, aggression: 4 }
            },
            {
                text: 'Rakibim yorulana kadar hamleleri tekrarlar, onu mikro kararlarla yıpratıp hata yapmaya zorlarım.',
                weights: { endgame: 9, defense: 7, positional: 8, intuition: 7, aggression: 5, tactics: 5 }
            },
            {
                text: 'Oyun sonuna kalmaktan hoşlanmam; maçı zaten orta oyunda matla bitirmiş olmayı tercih ederim!',
                weights: { aggression: 9, tactics: 9, intuition: 5, positional: 3, defense: 2, endgame: 1 }
            },
            {
                text: 'Matematiksel olarak kesin kareleri hesaplar, hiçbir riske girmeden garantili beraberlik veya galibiyeti alırım.',
                weights: { positional: 8, defense: 8, tactics: 7, endgame: 8, intuition: 5, aggression: 3 }
            }
        ]
    },
    {
        id: 6,
        category: 'Taş Tercihi',
        title: 'Favori Satranç Taşın',
        question: 'Sana göre tahtadaki ruhunu en çok yansıtan taş hangisidir?',
        options: [
            {
                text: 'Vezir: Gücün, yıkımın ve rakip alanları darmadağın etmenin simgesi.',
                weights: { aggression: 9, tactics: 8, intuition: 6, positional: 4, defense: 2, endgame: 3 }
            },
            {
                text: 'At: Beklenmedik çatalları, geometrik sıçramaları ve mantık dışı hamleleriyle rakibin kafasını karıştıran taş.',
                weights: { intuition: 9, tactics: 9, aggression: 6, positional: 4, defense: 3, endgame: 4 }
            },
            {
                text: 'Kale & Geçer Piyon: Sabırla ilerleyen, oyun sonunda rakibin kalbine hançer gibi saplanan güç.',
                weights: { endgame: 9, positional: 9, defense: 7, intuition: 5, tactics: 5, aggression: 4 }
            },
            {
                text: 'Fil Çifti: Tahtanın çaprazlarını kontrol eden, uzun vadeli stratejik üstünlük sağlayan zarafet.',
                weights: { positional: 9, defense: 7, endgame: 8, tactics: 6, intuition: 6, aggression: 4 }
            }
        ]
    },
    {
        id: 7,
        category: 'Strateji & Hazırlık',
        title: 'Rakip Analizi ve Hazırlık',
        question: 'Büyük bir turnuva maçı öncesi rakibine nasıl hazırlanır sın?',
        options: [
            {
                text: 'Rakibimin oynadığı son 100 maçı inceler, açılış tercihlerindeki en ufak zayıflığı bulur ve evde o hatta çalışırım.',
                weights: { positional: 9, tactics: 8, defense: 7, endgame: 6, aggression: 5, intuition: 5 }
            },
            {
                text: 'Rakibin kim olduğu önemli değil. Ben kendi tarzımı oynar, tahtada üstünlüğümü kabul ettiririm.',
                weights: { aggression: 9, intuition: 8, tactics: 7, positional: 4, defense: 3, endgame: 3 }
            },
            {
                text: 'Rakibimin nefret ettiği, rahatsız olduğu ve karmaşık durumlara girmekten korktuğu pozisyon tiplerini seçerim.',
                weights: { intuition: 9, tactics: 8, aggression: 8, positional: 5, defense: 4, endgame: 4 }
            },
            {
                text: 'Sağlam bir açılış yapıp rakibimin hamle yapmasını beklerim. Oyun sırasındaki konsantrasyonum önceden yapılan hazırlıktan önemlidir.',
                weights: { endgame: 8, defense: 8, positional: 8, intuition: 7, tactics: 5, aggression: 3 }
            }
        ]
    },
    {
        id: 8,
        category: 'Felsefe & Güzellik',
        title: 'Estetik mi Yararlılık mı?',
        question: 'Senin için "Mükemmel Satranç Hamlesi" ne anlama gelir?',
        options: [
            {
                text: 'İzleyen herkesin ayağa kalkıp alkışlayacağı, beklenmedik ve estetik bir feda hamlesi.',
                weights: { intuition: 10, tactics: 9, aggression: 8, positional: 3, defense: 2, endgame: 3 }
            },
            {
                text: 'Rakibin gelecekteki 5 farklı planını tek hamlede kitleyen sessiz ama yıkıcı bir profilaktik hamle.',
                weights: { defense: 10, positional: 9, endgame: 6, intuition: 6, tactics: 4, aggression: 2 }
            },
            {
                text: 'Bilgisayar motorunun 0.00 dediği ama insanın oynaması imkansız olan kusursuz ve soğuk bir hamle.',
                weights: { positional: 9, endgame: 9, tactics: 8, defense: 7, intuition: 5, aggression: 4 }
            },
            {
                text: 'Rakip şahın etrafındaki savunmayı paramparça eden doğrudan bir atak hamlesi.',
                weights: { aggression: 9, tactics: 9, intuition: 6, positional: 4, defense: 2, endgame: 2 }
            }
        ]
    },
    {
        id: 9,
        category: 'Zaman & Hız',
        title: 'Zaman Yönetimi ve Yıldırım (Blitz)',
        question: 'Saatinde çok az zaman kaldığında (Zaman Sıkışması / Zeitnot) nasıl karar verirsin?',
        options: [
            {
                text: 'Sezgilerime güvenirim! Taşları hızlıca ileri sürer, rakibimi de paniğe sürüklerim.',
                weights: { intuition: 9, aggression: 8, tactics: 8, positional: 3, defense: 2, endgame: 3 }
            },
            {
                text: 'Baskı altında daha iyi hesap yaparım. Saniyeler içinde en derin taktiği bulur ve taşı doğru yere korum.',
                weights: { tactics: 10, aggression: 7, positional: 6, intuition: 5, defense: 4, endgame: 4 }
            },
            {
                text: 'Riskli hamlelerden kaçınır, pozisyonumu sağlam tutup zaman kazanmak için güvenli hamleler yaparım.',
                weights: { defense: 9, positional: 8, endgame: 7, intuition: 5, tactics: 4, aggression: 2 }
            },
            {
                text: 'Hata yapmamak için sadeleştirmeye gider, basit ve net hamlelerle pozisyonu basitleştiririm.',
                weights: { endgame: 9, positional: 8, intuition: 7, defense: 6, tactics: 5, aggression: 3 }
            }
        ]
    },
    {
        id: 10,
        category: 'Genel Bakış',
        title: 'Satrancın Sana Göre Anlamı',
        question: 'Satranç senin için temelde nedir?',
        options: [
            {
                text: 'İki zihnin savaşı ve rakibin iradesini darmadağın etme mücadelesi.',
                weights: { aggression: 10, tactics: 7, positional: 6, intuition: 5, defense: 3, endgame: 4 }
            },
            {
                text: 'Sonsuz olasılıklar içinde bir sanat, yaratıcılık ve güzellik arayışı.',
                weights: { intuition: 10, tactics: 8, aggression: 6, positional: 4, defense: 3, endgame: 4 }
            },
            {
                text: 'Kusursuz mantık, bilimsel kesinlik ve disiplinli bir strateji oyunu.',
                weights: { positional: 10, endgame: 9, defense: 7, tactics: 6, intuition: 5, aggression: 4 }
            },
            {
                text: 'Sabır, psikolojik dayanıklılık ve hataları minimize etme sanatı.',
                weights: { endgame: 9, defense: 9, positional: 8, intuition: 7, tactics: 5, aggression: 3 }
            }
        ]
    }
];
