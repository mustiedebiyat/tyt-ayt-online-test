import type { Topic } from '../types/quiz';

export const TYT_TOPIC_8_CUMLENIN_OGELERI: Topic = {
  id: 'tyt-cumlenin-ogeleri',
  exam: 'TYT',
  order: 8,
  title: 'Cümlenin Ögeleri',
  description:
    'Temel ve yardımcı ögeler (özne, yüklem, nesne, dolaylı tümleç, zarf tümleci), öge sıralanışı, ara söz ve cümlede vurgu.',
  questions: [
    // =========================================================
    // KOLAY (15)
    // =========================================================
    {
      id: 'tyt-db-k7',
      difficulty: 'kolay',
      stem: '"Sabahın erken saatlerinde esen serin rüzgâr, sahilde yürüyüş yapanları ferahlattı." cümlesinin öznesi aşağıdakilerden hangisidir?',
      options: [
        'Sabahın erken saatlerinde',
        'esen serin rüzgâr',
        'Sabahın erken saatlerinde esen serin rüzgâr',
        'sahilde yürüyüş yapanları',
        'ferahlattı',
      ],
      correctIndex: 2,
      explanation:
        '"Ferahlattı" yüklemine "Ferahlattan ne?" sorusu sorulduğunda "Sabahın erken saatlerinde esen serin rüzgâr" sıfat-fiil grubu bir bütün olarak özne olur.',
    },
    {
      id: 'tyt-db-k8',
      difficulty: 'kolay',
      stem: 'Aşağıdaki cümlelerin hangisinde belirtili nesne kullanılmıştır?',
      options: [
        'Öğrenciler bahçede sessizce tören için sıraya geçti.',
        'Kardeşim her sabah mutlaka bir bardak süt içer.',
        'Yağmur yağdığı için pikniği haftaya erteledik.',
        'Rüzgârın sesi gece boyunca pencereden duyuldu.',
        'Dedem boş zamanlarında ahşap oyuncaklar yapardı.',
      ],
      correctIndex: 2,
      explanation:
        'C’de "pikniği" sözcüğü "Neyi erteledik?" sorusuna yanıt verip belirtme hâl eki (-i) aldığı için belirtili nesnedir.',
    },
    {
      id: 'tyt-db-k14',
      difficulty: 'kolay',
      stem: '"Yazarın son kitabı geçen hafta bütün kitapçılarda satışa sunuldu." cümlesinin yüklemi aşağıdakilerden hangisidir?',
      options: [
        'sunuldu',
        'satışa sunuldu',
        'bütün kitapçılarda satışa sunuldu',
        'geçen hafta',
        'Yazarın son kitabı',
      ],
      correctIndex: 1,
      explanation:
        '"Satışa sunulmak" anlamca kaynaşmış bir birleşik eylem grubudur; bölünemez ve birlikte yüklem olur.',
    },
    {
      id: 'tyt-co-k4',
      difficulty: 'kolay',
      stem: 'Aşağıdaki cümlelerin hangisinde gizli özne vardır?',
      options: [
        'Bahçedeki yaşlı çınar ağacı gölgesiyle bizi serinletti.',
        'Dün akşam kütüphaneden iki yeni roman ödünç aldım.',
        'Öğrenciler tören alanında erkenden sıraya geçti.',
        'Güneş, dağların ardından yavaşça yükseliyordu.',
        'Rüzgâr, masadaki kâğıtların tamamını yere savurdu.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "ödünç aldım" yükleminin öznesi cümlede açıkça yazılmamıştır; kişi ekinden "ben" olduğu anlaşılır, dolayısıyla gizli öznedir.',
    },
    {
      id: 'tyt-co-k5',
      difficulty: 'kolay',
      stem: '"Öğrenciler okulun geniş bahçesinde neşeyle oyun oynuyordu." cümlesinde "okulun geniş bahçesinde" söz öbeği hangi ögedir?',
      options: [
        'Özne',
        'Belirtili Nesne',
        'Belirtisiz Nesne',
        'Dolaylı Tümleç (Yer Tamlayıcısı)',
        'Zarf Tümleci',
      ],
      correctIndex: 3,
      explanation:
        '"Nerede oyun oynuyordu?" sorusuna yanıt veren ve bulunma hâl eki (-de) alan "okulun geniş bahçesinde" söz öbeği dolaylı tümleçtir.',
    },
    {
      id: 'tyt-co-k6',
      difficulty: 'kolay',
      stem: '"Babam her hafta sonu bize taze meyve getirir." cümlesinin öge dizilişi aşağıdakilerden hangisidir?',
      options: [
        'Özne - Zarf Tümleci - Dolaylı Tümleç - Belirtisiz Nesne - Yüklem',
        'Özne - Dolaylı Tümleç - Zarf Tümleci - Belirtili Nesne - Yüklem',
        'Belirtisiz Nesne - Zarf Tümleci - Dolaylı Tümleç - Özne - Yüklem',
        'Özne - Zarf Tümleci - Belirtili Nesne - Dolaylı Tümleç - Yüklem',
        'Zarf Tümleci - Özne - Dolaylı Tümleç - Belirtisiz Nesne - Yüklem',
      ],
      correctIndex: 0,
      explanation:
        'Babam (Özne) / her hafta sonu (Zarf Tümleci) / bize (Dolaylı Tümleç) / taze meyve (Belirtisiz Nesne) / getirir (Yüklem).',
    },
    {
      id: 'tyt-co-k7',
      difficulty: 'kolay',
      stem: 'Aşağıdaki cümlelerin hangisinde zarf tümleci yoktur?',
      options: [
        'Yarın sabah erkenden Ankara’ya gideceğiz.',
        'Çocuklar soruları dikkatle okuyup yanıtladı.',
        'Masanın üzerindeki kitapları raflara düzenli dizdi.',
        'Sınıfımızdaki öğrenciler bu yıl çok çalıştı.',
        'Kütüphanedeki sessiz masalar öğrencilerle doluydu.',
      ],
      correctIndex: 4,
      explanation:
        'E’de "Kütüphanedeki sessiz masalar" (Özne) + "öğrencilerle doluydu" (Yüklem) ögelerinden oluşur; zarf tümleci yoktur.',
    },
    {
      id: 'tyt-co-k8',
      difficulty: 'kolay',
      stem: 'Aşağıdaki cümlelerin hangisi yalnızca özne ve yüklemden oluşmaktadır?',
      options: [
        'Kardeşim akşam yemeğinden sonra hemen odasına çekildi.',
        'İnsanı yaşama bağlayan en güçlü duygu umuttur.',
        'Öğretmenimiz dersin sonunda önemli bir duyuru yaptı.',
        'Yaz aylarında köyümüzün havası çok serin olur.',
        'Dün akşamki konserde salon tamamen doluydu.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "İnsanı yaşama bağlayan en güçlü duygu" (Özne) ve "umuttur" (Yüklem) olmak üzere yalnızca iki temel öge vardır.',
    },
    {
      id: 'tyt-co-k9',
      difficulty: 'kolay',
      stem: '"Yaşlı çınar ağacının altında yıllardır bekleyen bank, nihayet yenilendi." cümlesindeki "nihayet" sözcüğü hangi ögedir?',
      options: [
        'Özne',
        'Belirtisiz Nesne',
        'Dolaylı Tümleç',
        'Zarf Tümleci',
        'Yüklem',
      ],
      correctIndex: 3,
      explanation:
        '"Nihayet" sözcüğü yüklemi ("yenilendi") zaman/durum bakımından tamamladığı için zarf tümlecidir.',
    },
    {
      id: 'tyt-co-k10',
      difficulty: 'kolay',
      stem: 'Aşağıdaki cümlelerin hangisinde belirtisiz nesne kullanılmıştır?',
      options: [
        'Akşamüstü sahilde uzun bir yürüyüş yaptık.',
        'Bu güzel tabloyu salonun en aydınlık duvarına astık.',
        'Misafirler bahçedeki kamelyada neşeyle sohbet etti.',
        'Sabah erkenden okulun bahçesinde toplandık.',
        'Kardeşim büyük bir dikkatle masadaki kitabı inceledi.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "Ne yaptık?" sorusuna yanıt veren "uzun bir yürüyüş" belirtme hâl eki almadığı için belirtisiz nesnedir (B ve E’de belirtili nesne vardır).',
    },
    {
      id: 'tyt-co-k11',
      difficulty: 'kolay',
      stem: '"Kitap okumak, insanın ufkunu genişletir." cümlesinin öge dizilişi aşağıdakilerden hangisidir?',
      options: [
        'Özne - Belirtili Nesne - Yüklem',
        'Belirtisiz Nesne - Özne - Yüklem',
        'Özne - Dolaylı Tümleç - Yüklem',
        'Zarf Tümleci - Belirtili Nesne - Yüklem',
        'Özne - Zarf Tümleci - Yüklem',
      ],
      correctIndex: 0,
      explanation:
        '"Kitap okumak" (Özne) / "insanın ufkunu" (Belirtili Nesne) / "genişletir" (Yüklem).',
    },
    {
      id: 'tyt-co-k12',
      difficulty: 'kolay',
      stem: 'Aşağıdaki cümlelerin hangisinde yüklem sonda değildir (devrik cümledir)?',
      options: [
        'Güneşin ilk ışıkları odanın penceresinden içeri süzüldü.',
        'Unutamıyorum çocukluğumun geçtiği o yemyeşil köyü.',
        'Bütün öğrenciler kütüphanede sessizce sınavlarına hazırlanıyordu.',
        'Sabah erkenden kalkıp sahil boyunca tempolu yürüdük.',
        'Yeni açılan sergi sanatseverlerden yoğun ilgi gördü.',
      ],
      correctIndex: 1,
      explanation:
        'B cümlesinin yüklemi ("Unutamıyorum") cümlenin başında yer aldığı için devrik cümledir.',
    },
    {
      id: 'tyt-co-k13',
      difficulty: 'kolay',
      stem: '"Masadaki bütün evraklar görevliler tarafından özenle arşivlendi." cümlesinde "Masadaki bütün evraklar" öbeği hangi ögedir?',
      options: [
        'Gerçek Özne',
        'Sözde Özne',
        'Belirtili Nesne',
        'Belirtisiz Nesne',
        'Dolaylı Tümleç',
      ],
      correctIndex: 1,
      explanation:
        'Yüklem ("arşivlendi") edilgen çatılı olduğu için işten etkilenen "Masadaki bütün evraklar" öbeği sözde öznedir.',
    },
    {
      id: 'tyt-co-k14',
      difficulty: 'kolay',
      stem: 'Aşağıdaki cümlelerin hangisinde "nereden" sorusunun yanıtı olan bir dolaylı tümleç vardır?',
      options: [
        'Bütün gün evde oturup yeni romanını tamamladı.',
        'Uzaklardan gelen tren sesi gecenin sessizliğini bozdu.',
        'Öğrenciler kütüphaneden yeni çıkmıştı.',
        'Arkadaşına doğum günü için anlamlı bir hediye aldı.',
        'Sabahki toplantıdan sonra doğrudan okuluna döndü.',
      ],
      correctIndex: 2,
      explanation:
        'C’de "Nereden çıkmıştı?" sorusunun yanıtı olan "kütüphaneden" sözcüğü doğrudan cümlenin dolaylı tümlecidir.',
    },
    {
      id: 'tyt-co-k15',
      difficulty: 'kolay',
      stem: '"Küçük kız, elindeki rengârenk balonları gökyüzüne doğru bıraktı." cümlesinde "elindeki rengârenk balonları" öbeği hangi ögedir?',
      options: [
        'Özne',
        'Belirtili Nesne',
        'Belirtisiz Nesne',
        'Dolaylı Tümleç',
        'Zarf Tümleci',
      ],
      correctIndex: 1,
      explanation:
        '"Neyi bıraktı?" sorusuna yanıt veren "elindeki rengârenk balonları" öbeği belirtili nesnedir.',
    },

    // =========================================================
    // ORTA (15)
    // =========================================================
    {
      id: 'tyt-db-o4',
      difficulty: 'orta',
      stem: '"Şehrin gürültüsünden uzaklaşmak isteyen herkes, hafta sonları bu sakin kasabaya gelir." cümlesinin öge dizilişi aşağıdakilerden hangisidir?',
      options: [
        'Özne - Zarf Tümleci - Dolaylı Tümleç - Yüklem',
        'Belirtisiz Nesne - Zarf Tümleci - Dolaylı Tümleç - Yüklem',
        'Özne - Dolaylı Tümleç - Zarf Tümleci - Yüklem',
        'Zarf Tümleci - Özne - Dolaylı Tümleç - Yüklem',
        'Özne - Zarf Tümleci - Belirtili Nesne - Yüklem',
      ],
      correctIndex: 0,
      explanation:
        'Özne: "Şehrin gürültüsünden uzaklaşmak isteyen herkes", Zarf Tümleci: "hafta sonları", Dolaylı Tümleç: "bu sakin kasabaya", Yüklem: "gelir".',
    },
    {
      id: 'tyt-db-o5',
      difficulty: 'orta',
      stem: 'Aşağıdaki cümlelerin hangisinde yer-yön bildiren sözcük zarf tümleci görevinde kullanılmıştır?',
      options: [
        'Aşağıya inip bahçedeki çiçekleri suladı.',
        'Dışarıdaki gürültü herkesi rahatsız etmeye başladı.',
        'Hava soğuyunca misafirler içeri girdi.',
        'Yukarıdan gelen sesleri dikkatle dinledik.',
        'İleri görüşlü yöneticiler krizleri önceden önler.',
      ],
      correctIndex: 2,
      explanation:
        'Yer-yön zarfları ek almaz. C’deki "içeri" sözcüğü ek almadan fiili belirttiği için zarf tümlecidir; A ve D’de dolaylı tümleç, B ve E’de sıfattır.',
    },
    {
      id: 'tyt-db-o6',
      difficulty: 'orta',
      stem: 'Aşağıdaki cümlelerin hangisinde ara söz, nesnenin açıklayıcısı olarak kullanılmıştır?',
      options: [
        'Doğup büyüdüğü yere, o şirin sahil kasabasına, yıllar sonra döndü.',
        'En yakın arkadaşını, lise yıllarından beri tanıdığı Mehmet’i, havaalanında karşıladı.',
        'Bu kitabın yazarı, çağdaş edebiyatımızın usta kalemi, yeni bir ödül aldı.',
        'Geçen yaz, temmuz ayının en sıcak günlerinde, yaylaya çıkmıştık.',
        'İzmir’e, Ege’nin incisine, bu bahar tekrar gitmeyi planlıyorum.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "lise yıllarından beri tanıdığı Mehmet’i" ara sözü, cümlenin belirtili nesnesi olan "En yakın arkadaşını" ögesini açıklamaktadır. A ve E’de dolaylı tümlecin, C’de öznenin, D’de zarf tümlecinin açıklayıcısıdır.',
    },
    {
      id: 'tyt-db-o7',
      difficulty: 'orta',
      stem: 'Aşağıdaki cümlelerin hangisinde cümle vurgusu dolaylı tümleç üzerindedir?',
      options: [
        'Öğretmen, yeni konuyu tahtada ayrıntılı biçimde anlattı.',
        'Sabahki trenle gelen yolcular istasyondan hızla ayrıldı.',
        'Bütün sınıf bu güzel haberi büyük bir sevinçle karşıladı.',
        'Yıllardır aradığı nadir kitabı sonunda eski bir sahafta buldu.',
        'Kardeşim dün akşam aldığı ödevi erkenden bitirdi.',
      ],
      correctIndex: 3,
      explanation:
        'Fiil cümlelerinde vurgu yüklemden hemen önceki ögededir. D’de "buldu" yükleminden hemen önce gelen "eski bir sahafta" dolaylı tümleç olduğu için vurgu dolaylı tümleçtedir.',
    },
    {
      id: 'tyt-db-o8',
      difficulty: 'orta',
      stem: 'Aşağıdaki cümlelerin hangisinde yüklem isim tamlamasından oluştuğu için bölünemez?',
      options: [
        'Bu başarının ardındaki en büyük etken düzenli çalışmadır.',
        'Kasabanın en işlek caddesi sabah saatlerinde çok sakindi.',
        'Bütün hayatı boyunca tek hayali iyi bir yazar olmaktı.',
        'O günlerde mahallenin en neşeli yeri okul bahçesiydi.',
        'Yıllar geçse de unutulmayan tek şey güzel bir hatıradır.',
      ],
      correctIndex: 3,
      explanation:
        'D seçeneğinin yüklemi olan "okul bahçesiydi" belirtisiz isim tamlamasından oluştuğu için söz öbeği olarak bölünemez. Diğer seçeneklerde sıfat tamlaması veya isim-fiil öbeği vardır.',
    },
    {
      id: 'tyt-db-o9',
      difficulty: 'orta',
      stem: 'Aşağıdaki cümlelerin hangisinde soru, özneyi buldurmaya yöneliktir?',
      options: [
        'Dün akşamki toplantıda kimi savundunuz?',
        'Yarınki geziye katılacakların listesini kim hazırladı?',
        'Bu güzel tabloyu salonun hangi duvarına asacaksınız?',
        'Sınav sonuçlarının ne zaman açıklanacağını duydunuz mu?',
        'Akşam yemeğinden sonra nereye gitmeyi düşünüyorsunuz?',
      ],
      correctIndex: 1,
      explanation:
        'B’deki "kim" sorusuna verilecek yanıt ("Öğretmen hazırladı." gibi) cümlenin öznesi olduğu için soru özneyi buldurmaya yöneliktir.',
    },
    {
      id: 'tyt-db-o10',
      difficulty: 'orta',
      stem: '"Genç şairin ilk şiir kitabı, edebiyat dünyasında büyük bir heyecan uyandırdı." cümlesinde aşağıdaki ögelerden hangisi yoktur?',
      options: [
        'Özne',
        'Dolaylı Tümleç',
        'Belirtisiz Nesne',
        'Zarf Tümleci',
        'Yüklem',
      ],
      correctIndex: 3,
      explanation:
        'Özne: "Genç şairin ilk şiir kitabı", Dolaylı Tümleç: "edebiyat dünyasında", Belirtisiz Nesne: "büyük bir heyecan", Yüklem: "uyandırdı". Cümlede zarf tümleci yoktur.',
    },
    {
      id: 'tyt-db-o12',
      difficulty: 'orta',
      stem: 'Aşağıdaki cümlelerin hangisinde edat tümleci (ilgeç tümleci) kullanılmıştır?',
      options: [
        'Çocuklar güneş batınca neşe içinde evlerine döndü.',
        'Bu ağır sandığı arkadaşımın yardımıyla yukarı çıkardık.',
        'Yıllardır görmediği dostunu görünce sevinçten ağladı.',
        'Sabahın ilk ışıklarıyla birlikte yola çıkmaya karar verdik.',
        'Konuşmacı salondaki dinleyicilere dönerek teşekkür etti.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "Neyle / kimin yardımıyla çıkardık?" sorusuna yanıt veren "arkadaşımın yardımıyla" öbeği araç bildiren edat tümlecidir.',
    },
    {
      id: 'tyt-db-o13',
      difficulty: 'orta',
      stem: 'Aşağıdaki cümlelerin hangisinde cümle dışı unsur (bağlaç, ünlem veya seslenme) vardır?',
      options: [
        'Okulun bahçesinde toplanan öğrenciler sessizce bekledi.',
        'Arkadaşlar, yarınki deneme sınavı saat dokuzda başlayacak.',
        'Masanın üzerinde duran kalemleri kutuya yerleştirdi.',
        'Yaz tatilinde ailesiyle birlikte Karadeniz turuna çıktı.',
        'Yeni aldığı romanı iki günde büyük bir keyifle okudu.',
      ],
      correctIndex: 1,
      explanation:
        'B’de yer alan "Arkadaşlar" seslenme (hitap) sözcüğü cümlenin herhangi bir ögesi olmadığı için cümle dışı unsurdur.',
    },
    {
      id: 'tyt-db-o15',
      difficulty: 'orta',
      stem: 'Aşağıdaki cümlelerin hangisi öge sayısı bakımından diğerlerinden farklıdır?',
      options: [
        'Sabahları serin havada yürümeyi çok sever.',
        'Kardeşim dün aldığı kitabı masanın üzerine koydu.',
        'Yaşlı kadın dışarıyı uzun süre izledi.',
        'Ünlü ressam yeni sergisi için aylarca çalıştı.',
        'Kuşların cıvıltısı sabahın sessizliğini bozuyordu.',
      ],
      correctIndex: 4,
      explanation:
        'A (4 öge: Zarf Tümleci - Belirtili Nesne - Zarf Tümleci - Yüklem), B (4 öge), C (4 öge) ve D (4 öge) seçenekleri dört ögeli iken E ("Kuşların cıvıltısı / sabahın sessizliğini / bozuyordu") üç ögeden oluşmaktadır.',
    },
    {
      id: 'tyt-co-o11',
      difficulty: 'orta',
      stem: '"Bu romanın sürükleyici anlatımı, okuru daha ilk sayfalardan itibaren içine çekiyor." cümlesinin öge sıralanışı aşağıdakilerden hangisidir?',
      options: [
        'Özne - Belirtili Nesne - Zarf Tümleci - Dolaylı Tümleç - Yüklem',
        'Özne - Belirtili Nesne - Dolaylı Tümleç - Zarf Tümleci - Yüklem',
        'Belirtisiz Nesne - Belirtili Nesne - Zarf Tümleci - Yüklem',
        'Özne - Zarf Tümleci - Dolaylı Tümleç - Yüklem',
        'Özne - Dolaylı Tümleç - Belirtili Nesne - Yüklem',
      ],
      correctIndex: 0,
      explanation:
        'Bu romanın sürükleyici anlatımı (Özne) / okuru (Belirtili Nesne) / daha ilk sayfalardan itibaren (Zarf Tümleci) / içine (Dolaylı Tümleç) / çekiyor (Yüklem).',
    },
    {
      id: 'tyt-co-o12',
      difficulty: 'orta',
      stem: 'Aşağıdaki cümlelerin hangisinde "ne" sorusu belirtisiz nesneyi buldurmaya yöneliktir?',
      options: [
        'Bu akşam yemekte ne var?',
        'Seni bu kadar üzen şey ne?',
        'Kırtasiyeden kendine ne aldın?',
        'Yarınki toplantıda ne konuşulacak?',
        'Sokaktan gelen bu gürültü de ne?',
      ],
      correctIndex: 2,
      explanation:
        'C’de "aldın" yükleminin gizli öznesi "sen"dir; dolayısıyla "Ne aldın?" sorusu belirtisiz nesneyi buldurur. A, B, D, E’de özne veya yüklemi buldurur.',
    },
    {
      id: 'tyt-co-o13',
      difficulty: 'orta',
      stem: '"Okulun bahçesindeki ağaçların dalları, ilkbaharın gelmesiyle birlikte yeniden yeşerdi." cümlesinde aşağıdaki ögelerden hangisi yoktur?',
      options: [
        'Özne',
        'Dolaylı Tümleç',
        'Zarf Tümleci',
        'Yüklem',
        'Zarf Tümleci / Edat Tümleci',
      ],
      correctIndex: 1,
      explanation:
        'Özne: "Okulun bahçesindeki ağaçların dalları" (dikkat: "Okulun bahçesindeki" sıfat olduğu için özne grubunun içindedir!), Zarf Tümleci: "ilkbaharın gelmesiyle birlikte", Zarf Tümleci: "yeniden", Yüklem: "yeşerdi". Cümlede dolaylı tümleç yoktur.',
    },
    {
      id: 'tyt-co-o14',
      difficulty: 'orta',
      stem: 'Aşağıdaki cümlelerin hangisinde birden fazla dolaylı tümleç kullanılmıştır?',
      options: [
        'Yazar, çocukluk yıllarını büyük bir özlemle anlattı.',
        'Sabah evden çıkıp hızlı adımlarla durağa yürüdü.',
        'Köyden şehre göç eden aileler yeni bir düzen kurdu.',
        'Masadaki mektubu alıp çekmeceye özenle yerleştirdi.',
        'Öğrenciler bahçede toplanarak öğretmeni bekledi.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "evden" (nereden?) ve "durağa" (nereye?) olmak üzere iki ayrı dolaylı tümleç vardır (C’de "köyden şehre" sıfat-fiil grubunun içindedir).',
    },
    {
      id: 'tyt-co-o15',
      difficulty: 'orta',
      stem: 'Aşağıdaki cümlelerin hangisinde özne bir isim-fiil grubundan oluşmaktadır?',
      options: [
        'Her sabah düzenli yürüyüş yapmak insanı zinde tutar.',
        'Sınavı kazanan öğrenciler büyük bir sevinç yaşadı.',
        'Masanın üzerindeki kitaplar özenle raflara dizildi.',
        'Dün akşam izlediğimiz film hepimizi çok etkiledi.',
        'Usta yazarın son öyküsü derginin yeni sayısında yayımlandı.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "Her sabah düzenli yürüyüş yapmak" öbeği "-mak" isim-fiiliyle kurulmuş bir isim-fiil grubudur ve cümlenin öznesidir.',
    },

    // =========================================================
    // ZOR (15)
    // =========================================================
    {
      id: 'tyt-db-z5',
      difficulty: 'zor',
      stem: '"Sanatçının yıllar içinde olgunlaşan gözlem gücü, eserlerindeki her ayrıntıyı canlı kılıyor." cümlesinin ögeleri aşağıdakilerin hangisinde doğru sırayla verilmiştir?',
      options: [
        'Özne - Dolaylı Tümleç - Belirtili Nesne - Yüklem',
        'Özne - Belirtili Nesne - Zarf Tümleci - Yüklem',
        'Özne - Belirtili Nesne - Yüklem',
        'Zarf Tümleci - Özne - Belirtili Nesne - Yüklem',
        'Özne - Belirtisiz Nesne - Dolaylı Tümleç - Yüklem',
      ],
      correctIndex: 2,
      explanation:
        'Özne: "Sanatçının yıllar içinde olgunlaşan gözlem gücü", Belirtili Nesne: "eserlerindeki her ayrıntıyı", Yüklem: "canlı kılıyor" (birleşik eylem). Toplam 3 ögeden oluşur.',
    },
    {
      id: 'tyt-db-z9',
      difficulty: 'zor',
      stem: 'Aşağıdaki cümlelerin hangisinde "mi" soru edatı, özneyi buldurmaya yönelik kullanılmıştır?',
      options: [
        'Bu zorlu görevi gerçekten sen mi üstlendin?',
        'Yarınki toplantıya yeni müdürümüz de katılacak mı?',
        'Masadaki kitapları kütüphaneye dün mü götürdün?',
        'Bana verdiğin o güzel romanı bitirdin mi?',
        'Arkadaşlarınla buluşmak için sahile mi gideceksin?',
      ],
      correctIndex: 0,
      explanation:
        '"mi" soru edatı hangi ögeden sonra gelirse o ögeyi buldurur. A’da "sen" öznesinden sonra geldiği için özneyi buldurmaya yöneliktir.',
    },
    {
      id: 'tyt-db-z10',
      difficulty: 'zor',
      stem: 'Aşağıdaki cümlelerin hangisinde cümle vurgusu zarf tümleci üzerindedir?',
      options: [
        'Yeni açılan kütüphane öğrencilere sessiz bir ortam sunuyor.',
        'Yazar, ilk romanını gençlik yıllarında büyük bir heyecanla yazmış.',
        'Bütün sınıf dönem sonu gezisi için okul bahçesinde toplandı.',
        'Bu tarihi yapıyı geçen yıl uzman bir ekip onardı.',
        'Kardeşim masanın üzerindeki dosyaları bana uzattı.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "yazmış" yükleminden hemen önce gelen "büyük bir heyecanla" ögesi zarf tümlecidir; dolayısıyla cümle vurgusu zarf tümleci üzerindedir.',
    },
    {
      id: 'tyt-db-z12',
      difficulty: 'zor',
      stem: 'Aşağıdaki cümlelerin hangisinde birleşik fiil ögesi olduğu için yüklem söz öbeğinden oluşmuştur?',
      options: [
        'Yolcuların tamamı otobüsün kalkmasını sabırsızlıkla bekledi.',
        'Yıllarca aynı mahallede oturan komşular sonunda taşındı.',
        'Öğretmen, öğrencilerin yazdığı bütün metinleri dikkatlice gözden geçirdi.',
        'Sabahın ilk ışıklarıyla birlikte kuşlar ötmeye başladı.',
        'Elindeki ağır paketi masanın kenarına yavaşça bıraktı.',
      ],
      correctIndex: 2,
      explanation:
        'C seçeneğinin yüklemi olan "gözden geçirdi" deyimleşmiş birleşik bir fiil öbeği olduğu için bölünemez ve birlikte yüklem olur. Diğer seçeneklerde yüklemler tek sözcükten oluşur.',
    },
    {
      id: 'tyt-db-z13',
      difficulty: 'zor',
      stem: 'Aşağıdaki cümlelerin hangisinin öge sıralanışı "Zarf Tümleci - Özne - Belirtili Nesne - Dolaylı Tümleç - Yüklem" biçimindedir?',
      options: [
        'Dün akşam kardeşim masadaki kitabı bana getirdi.',
        'Öğretmenimiz her derste bize yeni bilgiler öğretir.',
        'Sabah erkenden bütün öğrenciler bahçede toplandı.',
        'Annem mutfakta lezzetli yemekler hazırlıyor.',
        'Yarınki sınav için herkes kütüphanede ders çalıştı.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "Dün akşam" (Zarf Tümleci) / "kardeşim" (Özne) / "masadaki kitabı" (Belirtili Nesne) / "bana" (Dolaylı Tümleç) / "getirdi" (Yüklem).',
    },
    {
      id: 'tyt-db-z15',
      difficulty: 'zor',
      stem: '"Edebiyat, insanın iç dünyasını ve toplumsal gerçekleri estetik bir biçimde yansıtan en köklü sanattır." cümlesinin öznesi ve yüklemi aşağıdakilerin hangisinde doğru belirtilmiştir?',
      options: [
        'Özne: Edebiyat / Yüklem: sanattır',
        'Özne: Edebiyat, insanın iç dünyasını / Yüklem: yansıtan en köklü sanattır',
        'Özne: Edebiyat / Yüklem: insanın iç dünyasını ve toplumsal gerçekleri estetik bir biçimde yansıtan en köklü sanattır',
        'Özne: İnsanın iç dünyası / Yüklem: en köklü sanattır',
        'Özne: Edebiyat / Yüklem: estetik bir biçimde yansıtan en köklü sanattır',
      ],
      correctIndex: 2,
      explanation:
        '"insanın iç dünyasını ve toplumsal gerçekleri estetik bir biçimde yansıtan en köklü sanat" sıfat-fiil öbeğiyle kurulmuş tek bir sıfat tamlamasıdır; tamlamalar bölünemediği için tamamı yüklemdir.',
    },
    {
      id: 'tyt-co-z7',
      difficulty: 'zor',
      stem: 'Aşağıdaki cümlelerin hangisinde vurgulanan öge "yüklem"dir?',
      options: [
        'Dün akşam sahilde eski bir arkadaşımla karşılaştım.',
        'Bu kitabın en etkileyici bölümü şüphesiz son bölümüdür.',
        'Öğrenciler konferans salonunda konuşmacıyı dikkatle dinledi.',
        'Yarın sabah ilk uçakla İstanbul’a hareket edeceğiz.',
        'Yağmur yağdığı için bahçedeki masaları içeri taşıdık.',
      ],
      correctIndex: 1,
      explanation:
        'İsim cümlelerinde vurgu doğrudan yüklemin üzerindedir. B’de yüklem ("son bölümüdür") isim tamlaması olduğu için cümle vurgusu yüklemdedir.',
    },
    {
      id: 'tyt-co-z8',
      difficulty: 'zor',
      stem: '"Dün akşam izlediğimiz tiyatro oyunu, salondaki bütün izleyicilere unutulmaz bir sanat şöleni yaşattı." cümlesinde aşağıdaki ögelerden hangisi yoktur?',
      options: [
        'Özne',
        'Dolaylı Tümleç',
        'Belirtisiz Nesne',
        'Zarf Tümleci',
        'Yüklem',
      ],
      correctIndex: 3,
      explanation:
        'Dikkat: "Dün akşam izlediğimiz tiyatro oyunu" bir bütün olarak öznedir ("Dün akşam" sıfat-fiil grubunun içindedir, bağımsız zarf tümleci değildir!). Dolaylı Tümleç: "salondaki bütün izleyicilere", Belirtisiz Nesne: "unutulmaz bir sanat şöleni", Yüklem: "yaşattı". Dolayısıyla zarf tümleci yoktur.',
    },
    {
      id: 'tyt-co-z9',
      difficulty: 'zor',
      stem: 'Aşağıdaki cümlelerin hangisinde ara söz, cümlenin herhangi bir ögesinin açıklayıcısı değildir (bağımsız ara cümledir)?',
      options: [
        'Başkente, Ankara’ya, bu yıl ikinci kez gidiyorum.',
        'Bu kararı —siz de hak vereceksiniz ki— tek başıma almadım.',
        'En sevdiğim mevsimde, sonbaharda, yaprakların rengini izlerim.',
        'Dayım, annemin en büyük ağabeyi, yarın bizi ziyarete gelecek.',
        'Masadaki eski defteri, lise günlüğümü, yıllar sonra açtım.',
      ],
      correctIndex: 1,
      explanation:
        'B’deki "siz de hak vereceksiniz ki" ifadesi herhangi bir ögeyi açıklamayan, cümle dışı unsur sayılan bağımsız bir ara cümledir.',
    },
    {
      id: 'tyt-co-z10',
      difficulty: 'zor',
      stem: 'Aşağıdaki cümlelerin hangisinde "de / da" bağlacı vurguyu kendisinden önceki ögenin üzerine çekmiştir?',
      options: [
        'Bu zor soruyu sınavda Ahmet de çözmüş.',
        'Bahçedeki bütün çiçekleri sabahleyin suladım.',
        'Öğrenciler kütüphaneden yeni çıkan kitapları aldı.',
        'Yarın akşamki toplantıya herkes zamanında gelecek.',
        'Kardeşim odasındaki çalışma masasını düzenli tutar.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "de" bağlacı "Ahmet" öznesinden sonra gelerek vurguyu yüklemden önceki ögeden alıp kendi önündeki "Ahmet" öznesine çekmiştir.',
    },
    {
      id: 'tyt-co-z11',
      difficulty: 'zor',
      stem: '"Bana göre, bu sorunun çözümü sabırlı olmaktır." cümlesinde altı çizilebilecek ögelerden "Bana göre" ifadesi cümlede hangi görevi üstlenmiştir?',
      options: [
        'Dolaylı Tümleç',
        'Zarf Tümleci (Edat Tümleci / Cümle Dışı Unsur olarak sınıflanan görecelik ögesi)',
        'Özne',
        'Belirtisiz Nesne',
        'Yüklem',
      ],
      correctIndex: 1,
      explanation:
        '"Bana göre" gibi görecelik bildiren edat öbekleri yükleme soru sorularak bulunamadığı için cümle çözümlemesinde cümle dışı unsur veya edat/zarf tümleci olarak değerlendirilir; kesinlikle dolaylı tümleç değildir.',
    },
    {
      id: 'tyt-co-z12',
      difficulty: 'zor',
      stem: 'Aşağıdaki cümlelerin hangisinde özne eksikliğinden kaynaklanan ya da öge ortaklığıyla bağlanmış sıralı bir yapı vardır?',
      options: [
        'Sabah erken kalktı, kahvaltısını yapıp evden çıktı.',
        'Çocuklar bahçede koşuyor, anneleri ise bankta oturuyordu.',
        'Yağmur birden bastırdı, sokaktaki insanlar şemsiyelerini açtı.',
        'Güneş battı, şehrin ışıkları birer birer yanmaya başladı.',
        'Kapı açıldı, içeriye güler yüzlü bir misafir girdi.',
      ],
      correctIndex: 0,
      explanation:
        'A’da iki cümle ("Sabah erken kalktı" ve "kahvaltısını yapıp evden çıktı") ortak gizli özne ("o") ile bağlanmıştır. Diğer seçeneklerde her cümlenin öznesi ayrıdır.',
    },
    {
      id: 'tyt-co-z13',
      difficulty: 'zor',
      stem: 'Aşağıdaki cümlelerin hangisinde "kimse" sözcüğü cümlenin dolaylı tümleci içinde yer almıştır?',
      options: [
        'Kimse bu konuda üzerine düşen görevi ihmal etmedi.',
        'Yıllar boyunca hiç kimseye en ufak bir kırgınlık duymadı.',
        'Dün akşam sokakta kimseyi göremeden eve döndüm.',
        'Bu sırrı sınıfımızdaki kimsenin bilmesini istemiyordu.',
        'Kimseye danışmadan aldığı bu karar hepimizi şaşırttı.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "Kime kırgınlık duymadı?" sorusunun yanıtı olan "hiç kimseye" doğrudan cümlenin dolaylı tümlecidir (E’de "Kimseye danışmadan" zarf tümleci grubunun içindedir).',
    },
    {
      id: 'tyt-co-z14',
      difficulty: 'zor',
      stem: '"Şehrin kıyısında, denizle gökyüzünün birleştiği o sessiz tepede, rüzgâr her akşam eski bir şarkıyı fısıldar." cümlesinin öge dizilişi aşağıdakilerden hangisidir?',
      options: [
        'Dolaylı Tümleç - Özne - Zarf Tümleci - Belirtili Nesne - Yüklem',
        'Zarf Tümleci - Özne - Dolaylı Tümleç - Belirtili Nesne - Yüklem',
        'Dolaylı Tümleç - Zarf Tümleci - Özne - Belirtisiz Nesne - Yüklem',
        'Özne - Dolaylı Tümleç - Zarf Tümleci - Belirtili Nesne - Yüklem',
        'Dolaylı Tümleç - Dolaylı Tümleç - Özne - Zarf Tümleci - Belirtili Nesne - Yüklem',
      ],
      correctIndex: 0,
      explanation:
        '"Şehrin kıyısında, denizle gökyüzünün birleştiği o sessiz tepede" ara sözü/açıklamalı öge bütünlüğüyle tek bir Dolaylı Tümleçtir / "rüzgâr" (Özne) / "her akşam" (Zarf Tümleci) / "eski bir şarkıyı" (Belirtili Nesne) / "fısıldar" (Yüklem).',
    },
    {
      id: 'tyt-co-z15',
      difficulty: 'zor',
      stem: 'Aşağıdaki cümlelerin hangisinde soru, zarf tümlecini buldurmaya yönelik değildir?',
      options: [
        'Bu projeyi tek başına nasıl tamamladın?',
        'Bu zorlu ödevi akşama kadar niçin bitirmedin?',
        'Köye kadar yürümek yaklaşık ne kadar sürdü?',
        'Kütüphaneden aldığın kitapları ne zaman iade edeceksin?',
        'Soruyu çözerken hangi yöntemden yararlandın?',
      ],
      correctIndex: 4,
      explanation:
        'E’de "hangi yöntemden" ("Neyden yararlandın?") sorusu dolaylı tümleci buldurmaya yöneliktir. Diğer seçeneklerdeki "nasıl, niçin, ne kadar, ne zaman" soruları zarf tümlecini buldurur.',
    },
  ],
};
