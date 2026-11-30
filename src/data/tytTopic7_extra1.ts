import type { Question } from '../types/quiz';

export const SOZCUK_TURLERI_EXTRA_1: Question[] = [
  // =========================================================
  // 1. İSİM (Ek 5 Kolay, 5 Orta, 5 Zor = +15 Soru -> Toplam 30)
  // =========================================================
  {
    id: 'tyt-st-is-k6',
    difficulty: 'kolay',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde özel ad kullanılmıştır?',
    options: [
      'Sabah erkenden kalkıp bahçedeki çiçekleri suladık.',
      'Kardeşimle birlikte Ankara’daki büyük müzeyi gezdik.',
      'Masadaki defterleri çantama yerleştirip dışarı çıktım.',
      'Akşamüstü sahilde yürüyüş yapmak hepimize iyi geldi.',
      'Yağmur başlayınca herkes şemsiyesini açıp yürüdü.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneğinde yer alan "Ankara" tek bir şehri karşılayan özel addır.',
  },
  {
    id: 'tyt-st-is-k7',
    difficulty: 'kolay',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde ismin yönelme durumu (-e / -a) ekini almış bir sözcük vardır?',
    options: [
      'Kitapları masanın üst kısmında düzenli bir şekilde topladı.',
      'Çocuklar bahçede neşeyle top oynuyordu.',
      'Okuldan dönerken yol kenarından taze çiçek topladık.',
      'Öğrenciler zil çalınca hızlıca sınıfa girdi.',
      'Kardeşim dün akşam aldığı romanı bitirmiş.',
    ],
    correctIndex: 3,
    explanation:
      'D seçeneğindeki "sınıfa" sözcüğü ismin "-a" yönelme hâl ekini almıştır.',
  },
  {
    id: 'tyt-st-is-k8',
    difficulty: 'kolay',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde somut anlamlı bir ad, cümlede "mecaz / soyut" anlam kazanmıştır?',
    options: [
      'Kış aylarında dağların zirvesi beyaz karla kaplanır.',
      'Bana karşı gösterdiği bu soğuk tavır beni çok üzdü.',
      'Masanın kenarındaki kırık bardağı dikkatlice kaldırdı.',
      'Bahçedeki yaşlı elma ağacı bu yıl çok meyve verdi.',
      'Sabah içtiğimiz sıcak çay içimizi hemen ısıttı.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "soğuk" sözcüğü ısı anlamını yitirip "ilgisiz, samimiyetsiz" anlamında soyut bir nitelik bildirmiştir.',
  },
  {
    id: 'tyt-st-is-k9',
    difficulty: 'kolay',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde küçültme eki (-cik / -cık) almış bir isim vardır?',
    options: [
      'Küçücük elleriyle masadaki kalemi sıkıca tuttu.',
      'Tepeciğin ardında gün batımı harika görünüyordu.',
      'Azıcık sabredersen bütün işler yoluna girecektir.',
      'Minicik kedi süt içtikten sonra minderde uyudu.',
      'İncecik bir yağmur sabah boyunca hiç durmadan yağdı.',
    ],
    correctIndex: 1,
    explanation:
      'B’deki "tepeciğin" ("tepecik") sözcüğü bir isim köküne "-cik" küçültme eki getirilerek oluşturulmuş küçültme ismidir. Diğerleri sıfat veya zarftır.',
  },
  {
    id: 'tyt-st-is-k10',
    difficulty: 'kolay',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde birden fazla çoğul eki (-lar / -ler) almış sözcük vardır?',
    options: [
      'Ağaçların yaprakları sonbaharla birlikte sararmaya başladı.',
      'Yazar, yeni kitabında çocukluk anılarını içtenlikle anlatmış.',
      'Bahçedeki çiçekler sabah güneşinde çok canlı görünüyordu.',
      'Öğrenciler kütüphanedeki büyük masada sessizce ders çalışıyordu.',
      'Misafirler akşam yemeğinin ardından salonda kahve içti.',
    ],
    correctIndex: 0,
    explanation:
      'A seçeneğinde "ağaçların" ve "yaprakları" olmak üzere iki sözcük "-lar" çoğul eki almıştır.',
  },
  {
    id: 'tyt-st-is-o6',
    difficulty: 'orta',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde "-den / -dan" ayrılma hâl eki cümleye "neden-sonuç" anlamı katmıştır?',
    options: [
      'Sabah evden çıkarken anahtarları vestiyerde unutmuşum.',
      'Kütüphaneden ödünç aldığım romanı iki günde bitirdim.',
      'Aşırı sıcaktan bunalan çocuklar gölge bir yer aradı.',
      'Pencereden dışarıya bakarken eski bir komşumu gördüm.',
      'Yolun sağından yürüyerek okulun kapısına ulaştık.',
    ],
    correctIndex: 2,
    explanation:
      'C’de "sıcaktan bunalan" ifadesindeki "-tan" eki bunalmanın nedenini bildirdiği için cümleye neden-sonuç ilişkisi katmıştır.',
  },
  {
    id: 'tyt-st-is-o7',
    difficulty: 'orta',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde belirtisiz isim tamlaması yoktur?',
    options: [
      'Okul çantasını akşamdan hazırlayıp kapının yanına koydu.',
      'Güneş gözlüğünü masanın üzerinde unutunca geri döndü.',
      'Köy meydanında düzenlenen şenliğe tüm halk katıldı.',
      'Eski evin geniş bahçesinde rengârenk güller açmıştı.',
      'Türkçe dersinde yazım kurallarıyla ilgili sorular çözdük.',
    ],
    correctIndex: 3,
    explanation:
      'A ("okul çantası"), B ("güneş gözlüğü"), C ("köy meydanı"), E ("Türkçe dersi / yazım kuralları") belirtisiz isim tamlamasıdır. D’deki "eski evin geniş bahçesi" ise belirtili isim tamlamasıdır.',
  },
  {
    id: 'tyt-st-is-o8',
    difficulty: 'orta',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde isim tamlamasının tamlayanı ile tamlananı arasına başka türde sözcükler girmiştir?',
    options: [
      'Denizin hırçın dalgaları kıyıdaki kayalara çarpıyordu.',
      'Yaz akşamlarının serinliği insanı her zaman dinlendirir.',
      'Eski konağın kapısı yıllardır hiç açılmamıştı.',
      'Tarihî müzenin sergisi hafta sonu ziyarete açılacak.',
      'Çocuğun bisikleti bahçedeki ağacın altında duruyordu.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "denizin dalgaları" belirtili isim tamlamasında tamlayan ile tamlanan arasına "hırçın" sıfatı girmiştir; diğer seçeneklerde tamlayan ile tamlanan arasına sözcük girmemiştir.',
  },
  {
    id: 'tyt-st-is-o9',
    difficulty: 'orta',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde "tamlama" (isim veya sıfat tamlaması) oluşturmayan, yalın hâlde kullanılmış bir topluluk adı vardır?',
    options: [
      'Askerî birlik, gece yarısı sınır bölgesine doğru hareket etti.',
      'Sürü, gün batımında tepenin yamacından aşağıya doğru indi.',
      'Okulun halk oyunları ekibi festivalde birincilik kazandı.',
      'Yeni kurulan meclis ilk toplantısını yarın gerçekleştirecek.',
      'Deneyimli jüri yarışmadaki bütün eserleri tek tek inceledi.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "sürü" topluluk adı herhangi bir sıfat ya da isim tamlamasının ögesi olmadan tek başına özne görevinde kullanılmıştır. Diğerlerinde sıfat veya isim tamlaması içindedir.',
  },
  {
    id: 'tyt-st-is-o10',
    difficulty: 'orta',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde tamlananı düşmüş bir isim tamlaması vardır?',
    options: [
      'Bu güzel kitapların hepsi kardeşiminmiş.',
      'Masanın örtüsü yeni yıkandığı için bembeyazdı.',
      'Bahçedeki ağaçların yaprakları rüzgârla savruldu.',
      'Senin defterini akşamüstü kütüphanede gördüm.',
      'Öğretmenimizin verdiği ödevleri zamanında tamamladık.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "kardeşiminmiş" yüklemi "kardeşimin (kitapları) imiş" anlamındadır; tamlayan ("kardeşimin") söylenmiş, tamlanan ("kitapları") düşmüştür.',
  },
  {
    id: 'tyt-st-is-z6',
    difficulty: 'zor',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde tamlayanı cümle (yan cümlecik / fiilimsi grubu değil, doğrudan isimleşmiş söz öbeği) değil, tamlananı sıfat almış bir belirtili isim tamlaması vardır?',
    options: [
      'Genç şairin ilk şiirleri edebiyat dergilerinde yayımlandı.',
      'Eski mahallenin sokakları artık eskisi gibi kalabalık değil.',
      'Kardeşimin kalemi masanın çekmecesinde kalmış.',
      'Sabah güneşinin ışığı odanın her köşesini aydınlattı.',
      'Yağmur suyunun biriktiği çukurlar kısa sürede temizlendi.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "genç şairin ilk şiirleri" tamlamasında tamlanan ("şiirleri") "ilk" sıfatını almıştır (diğerlerinde tamlananlar yalın sıfat almamıştır).',
  },
  {
    id: 'tyt-st-is-z7',
    difficulty: 'zor',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde "iyelik eki" ile "belirtme durumu eki" aynı sözcük üzerinde art arda kullanılmıştır?',
    options: [
      'Kalemini masanın üzerine bırakıp odadan çıktı.',
      'Bahçedeki çiçekleri sabah erkenden suladık.',
      'Çocuklar oyun oynarken topu komşunun bahçesine kaçırdı.',
      'Kütüphanedeki kitapları raflara düzenli biçimde dizdik.',
      'Akşam yemeğinden sonra salondaki lambayı kapattı.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "kalemini" (kalem + i [3. tekil iyelik] + n + i [belirtme hâl eki]) sözcüğünde iyelik ve belirtme durumu ekleri art arda yer almıştır.',
  },
  {
    id: 'tyt-st-is-z8',
    difficulty: 'zor',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde zincirleme isim tamlamasının tamlayanı da kendi içinde bir isim tamlamasıdır?',
    options: [
      'Türkçe öğretmeninin ders notları bütün sınıfa dağıtıldı.',
      'Kardeşimin okul çantasının fermuarı dün bozulmuş.',
      'Masanın örtüsünün kenarındaki danteller el emeğiydi.',
      'Evin bahçe kapısının kilidi geçen hafta değiştirildi.',
      'Yağmurun toprak kokusu bütün sokağı sarmıştı.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "Türkçe öğretmeninin ders notları" zincirleme isim tamlamasında tamlayan olan "Türkçe öğretmeni" kendi içinde belirtisiz isim tamlamasıdır (ayrıca tamlanan "ders notları" da belirtisiz isim tamlamasıdır).',
  },
  {
    id: 'tyt-st-is-z9',
    difficulty: 'zor',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde "-ki" eki, isim tamlamasında düşen tamlananın yerini tutmuştur?',
    options: [
      'Masadaki dosyaları toplayıp dolaba yerleştirdi.',
      'Senin ödevin çok düzenli olmuş ama Ali’ninki daha ayrıntılı.',
      'Yarınki toplantıda önemli kararlar alınması bekleniyor.',
      'Dün akşamki konserde salon tamamen doluydu.',
      'Öyle hızlı koştu ki kimse ona yetişemedi.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "Ali’ninki" ("Ali’nin ödevi") yapısında "-ki" ilgi zamiri, tamlanan olan "ödevi" isminin yerini tutmuştur.',
  },
  {
    id: 'tyt-st-is-z10',
    difficulty: 'zor',
    subTopicId: 'isim',
    stem: 'Aşağıdaki cümlelerin hangisinde takısız isim tamlaması (veya ham maddeden yapılmış nesneyi bildiren ad öbeği) örneği vardır?',
    options: [
      'Gümüş yüzük vitrindeki bütün takılar arasında hemen dikkat çekiyordu.',
      'Yaz akşamları sahilde yürümek insanı çok dinlendirir.',
      'Çocukluk anılarımı eski bir deftere özenle yazdım.',
      'Okul bahçesinde düzenlenen törene bütün öğrenciler katıldı.',
      'Şehrin sokakları sabahın ilk ışıklarıyla birlikte hareketlendi.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "gümüş yüzük" öbeğinde tamlayan ("gümüş") tamlananın ("yüzük") neden yapıldığını bildirdiği için geleneksel dil bilgisinde takısız isim tamlaması (yapım/ham madde sıfatı) olarak sınıflanır.',
  },

  // =========================================================
  // 2. SIFAT (Ek 5 Kolay, 5 Orta, 5 Zor = +15 Soru -> Toplam 30)
  // =========================================================
  {
    id: 'tyt-st-sf-k6',
    difficulty: 'kolay',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde sıra sayı sıfatı kullanılmıştır?',
    options: [
      'Yarışmada ikinci olan sporcu kürsüye davet edildi.',
      'Okul bahçesine beş yeni fidan daha diktik.',
      'Öğrenciler sınıfa ikişer kişilik gruplar hâlinde girdi.',
      'Tarladan bu yıl üç ton buğday elde edildi.',
      'Masadaki kitapların yarısını hafta sonu okudum.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "ikinci" sözcüğü "-nci" ekini alarak bir sırayı belirttiği için sıra sayı sıfatıdır.',
  },
  {
    id: 'tyt-st-sf-k7',
    difficulty: 'kolay',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde üleştirme sayı sıfatı vardır?',
    options: [
      'Her öğrenciye üçer soru sorulmasına karar verildi.',
      'Dördüncü katta geniş ve aydınlık bir daire tuttuk.',
      'Bu kitabı tamamlamak tam altı ayımızı aldı.',
      'Gelirin yüzde onu eğitim burslarına ayrıldı.',
      'Yarım ekmekle hazırlanan sandviçleri çantamıza koyduk.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "üçer soru" tamlamasında "-er" ekiyle kurulan "üçer" sözcüğü üleştirme sayı sıfatıdır.',
  },
  {
    id: 'tyt-st-sf-k8',
    difficulty: 'kolay',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde kesir sayı sıfatı kullanılmıştır?',
    options: [
      'Sınavda beşinci soruyu çözerken biraz zorlandım.',
      'Pasta yaparken yarım bardak süt kullanmamız gerekiyor.',
      'Bahçedeki ağaçların altına iki bank yerleştirildi.',
      'Öğrenciler sıraya birer metre arayla dizildi.',
      'Bu roman yaklaşık dört yüz sayfadan oluşuyor.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "yarım bardak" ifadesindeki "yarım" sözcüğü bir bütünün parçasını bildirdiği için kesir sayı sıfatıdır.',
  },
  {
    id: 'tyt-st-sf-k9',
    difficulty: 'kolay',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde işaret sıfatı kullanılmamıştır?',
    options: [
      'Bu kitabı geçen yaz tatilinde bir solukta okumuştum.',
      'Şu sokaktan sağa dönerseniz kütüphaneye ulaşırsınız.',
      'Öteki masada oturan öğrenci benim sınıf arkadaşımdır.',
      'O, her zaman sözünün arkasında duran güvenilir bir insandır.',
      'Böyle durumlarda sakin kalabilmek gerçekten önemlidir.',
    ],
    correctIndex: 3,
    explanation:
      'D’deki "o" sözcüğü bir insanın yerini tuttuğu için kişi zamiridir; diğerlerindeki "bu, şu, öteki, böyle" sözcükleri isimlerin önünde işaret sıfatıdır.',
  },
  {
    id: 'tyt-st-sf-k10',
    difficulty: 'kolay',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde belgisiz sıfat kullanılmamıştır?',
    options: [
      'Bazı öğrenciler sınavdan önce kütüphanede tekrar yaptı.',
      'Birkaç dakika içinde bütün hazırlıklar tamamlandı.',
      'Hiçbir insan bu kadar haksızlığa sessiz kalamaz.',
      'Her sabah parkta yarım saat tempolu yürüyüş yaparım.',
      'Herkes kendi düşüncesini toplantıda açıkça dile getirdi.',
    ],
    correctIndex: 4,
    explanation:
      'E’deki "herkes" sözcüğü ismin önüne gelmeyip doğrudan ismin yerini tuttuğu için belgisiz zamirdir. Diğerlerindeki "bazı, birkaç, hiçbir, her" belgisiz sıfattır.',
  },
  {
    id: 'tyt-st-sf-o6',
    difficulty: 'orta',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde soru anlamı bir sıfatla sağlanmamıştır?',
    options: [
      'Hangi yoldan gidersek köye daha çabuk varırız?',
      'Bu projede kaç öğrenci aktif olarak görev aldı?',
      'Nasıl bir kitap okursan kendini daha mutlu hissedersin?',
      'Toplantıdaki konuşmaları kim not alacak?',
      'Sınavda kaçıncı soruda zaman kaybettiğini fark ettin?',
    ],
    correctIndex: 3,
    explanation:
      'D’deki "kim" sözcüğü bir kişinin yerini tutan soru zamiridir; diğerlerindeki "hangi, kaç, nasıl, kaçıncı" isimleri nitelediği/belirttiği için soru sıfatıdır.',
  },
  {
    id: 'tyt-st-sf-o7',
    difficulty: 'orta',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde "bir" sözcüğü sayı sıfatı olarak kullanılmıştır?',
    options: [
      'Bir akşam mutlaka bize uğrayıp çayımızı içmelisiniz.',
      'Bu zorlu görevi sadece bir günde eksiksiz tamamladık.',
      'Bir gün gelir bütün bu emeklerinin karşılığını alırsın.',
      'İkimiz de aynı konuda bir görüşe sahip olduğumuzu fark ettik.',
      'Bir insanın başarısı azmiyle doğrudan ilişkilidir.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "bir günde" ("iki veya üç günde değil, tek bir günde") sayı değeri taşıdığı için asıl sayı sıfatıdır; diğerlerinde belgisiz sıfat veya "aynı" anlamındadır.',
  },
  {
    id: 'tyt-st-sf-o8',
    difficulty: 'orta',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde hem niteleme hem de işaret sıfatı almış bir isim vardır?',
    options: [
      'Şu eski konağın bahçesinde yıllardır kimse oturmuyor.',
      'Yüksek dağların zirvelerinde hâlâ kar görünüyordu.',
      'Birkaç çalışkan öğrenci kütüphanede araştırma yapıyordu.',
      'Bütün güzel anılarımız o defterin sayfalarında saklıydı.',
      'Taze sıcak ekmeklerin kokusu tüm sokağa yayıldı.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "konak" ismi hem "şu" işaret sıfatını hem de "eski" niteleme sıfatını almıştır.',
  },
  {
    id: 'tyt-st-sf-o9',
    difficulty: 'orta',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde adlaşmış sıfat yoktur?',
    options: [
      'Küçükler büyüklerin sözünü her zaman saygıyla dinlemelidir.',
      'Zenginler yardıma muhtaç insanlara destek olmayı görev bildi.',
      'Sıcaklar bastırınca herkes yaylalara çıkmaya başladı.',
      'İhtiyar adam ağır adımlarla parktaki banka oturdu.',
      'Yaralılar ambulanslarla en yakın hastaneye sevk edildi.',
    ],
    correctIndex: 3,
    explanation:
      'D’de "ihtiyar adam" ifadesinde "adam" ismi düşmediği için "ihtiyar" sıfatı adlaşmamış, niteleme sıfatı olarak kalmıştır.',
  },
  {
    id: 'tyt-st-sf-o10',
    difficulty: 'orta',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde pekiştirme sıfatı kullanılmamıştır?',
    options: [
      'Masmasvi gökyüzünün altında huzurla dinlendik.',
      'Tertemiz sokaklar mahalle sakinlerinin özeniyle korunuyordu.',
      'Yemyeşil vadilerden geçerek yaylaya ulaştık.',
      'Sımsıcak bir gülümsemeyle misafirleri kapıda karşıladı.',
      'Çocuklar ödevlerini çabucak bitirip oyun oynamaya çıktı.',
    ],
    correctIndex: 4,
    explanation:
      'E’deki "çabucak" küçültme eki almış bir zarftır; pekiştirme sıfatı değildir.',
  },
  {
    id: 'tyt-st-sf-z6',
    difficulty: 'zor',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde sıfat tamlaması, bir başka ismin sıfatı (kurallı birleşik sıfat) görevinde kullanılmıştır?',
    options: [
      'İki odalı küçük bir daire kiralayıp oraya yerleştik.',
      'Mavi gökyüzünün altında uzun süre sohbet ettik.',
      'Eski kitapların sayfaları zamanla sararmaya başlamıştı.',
      'Kardeşim yeni aldığı kalemi okulda unutmuş.',
      'Bahçedeki yüksek ağaçlar yaz sıcağında gölge yapıyordu.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "iki oda" sıfat tamlamasına "-lı" eki getirilerek kurulan "iki odalı" birleşik sıfatı, "daire" ismini nitelemiştir.',
  },
  {
    id: 'tyt-st-sf-z7',
    difficulty: 'zor',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde türemiş sıfat kullanılmamıştır?',
    options: [
      'Kırık camları değiştirmek için sabah usta çağırdık.',
      'Çalışkan öğrenciler her zaman düzenli bir planla ilerler.',
      'Tuzlu yemeklerden uzak durması gerektiğini doktor söyledi.',
      'Kuru yapraklar rüzgârla birlikte bahçeye savruldu.',
      'Bilgili insanlar karşılaştıkları sorunlara soğukkanlı yaklaşır.',
    ],
    correctIndex: 3,
    explanation:
      'D’deki "kuru" sözcüğü yapım eki almamış basit yapılı bir sıfattır. A ("kır-ık"), B ("çalış-kan"), C ("tuz-lu"), E ("bilgi-li") türemiş sıfatlardır.',
  },
  {
    id: 'tyt-st-sf-z8',
    difficulty: 'zor',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde bir sıfat, başka bir ismi niteleyen sıfat-fiil (ortaç) olarak kullanılmıştır?',
    options: [
      'Ağaçtan düşen elmaları sepete özenle yerleştirdi.',
      'Yağmur başlayınca bahçedeki masaları içeri aldık.',
      'Çok güzel bir manzaraya karşı kahvaltı yaptık.',
      'Bu dar sokaktan büyük araçların geçmesi oldukça zor.',
      'Yeni öğretmenimiz derslere büyük bir enerjiyle giriyor.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "düşen" sözcüğü "-en" sıfat-fiil ekini alarak "elmalar" ismini niteleyen sıfat görevinde kullanılmıştır.',
  },
  {
    id: 'tyt-st-sf-z9',
    difficulty: 'zor',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde "-ce / -ca" eki sıfatlara "yaklaşıklık / küçültme" anlamı katmıştır?',
    options: [
      'Yıllarca aynı mahallede komşuluk yaptık.',
      'İnsanca yaşamak herkesin en doğal hakkıdır.',
      'Genişçe bir bahçesi olan tek katlı bir ev beğendik.',
      'Ailece hafta sonu pikniğe gitmeye karar verdik.',
      'Bence bu konuyu toplantıda tekrar görüşmeliyiz.',
    ],
    correctIndex: 2,
    explanation:
      'C’de "genişçe" sözcüğü "-çe" küçültme ekini alarak "genişe yakın, oldukça geniş" anlamıyla "bahçe" ismini niteleyen küçültme sıfatı yapmıştır.',
  },
  {
    id: 'tyt-st-sf-z10',
    difficulty: 'zor',
    subTopicId: 'sifat',
    stem: 'Aşağıdaki cümlelerin hangisinde adlaşmış sıfat başka bir ismin tamlayanı görevinde kullanılmıştır?',
    options: [
      'Yaşlıların tecrübelerinden her zaman yararlanmak gerekir.',
      'Gençler yeni fikirlere açık olmalı ve çok okumalıdır.',
      'Küçükler bayram sabahı büyüklerini ziyaret etti.',
      'Doğruyu söylemekten hiçbir zaman çekinmemelisin.',
      'Sıcaklar nedeniyle akşam olmadan dışarı çıkmadık.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "yaşlıların tecrübelerinden" belirtili isim tamlamasında tamlayan olan "yaşlıların" sözcüğü ("yaşlı insanların") adlaşmış sıfattır.',
  },

  // =========================================================
  // 3. ZAMİR (Ek 5 Kolay, 5 Orta, 5 Zor = +15 Soru -> Toplam 30)
  // =========================================================
  {
    id: 'tyt-st-zm-k6',
    difficulty: 'kolay',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde işaret zamiri kullanılmıştır?',
    options: [
      'Bu kitabı sana ödünç verebilirim.',
      'Şunları masanın üzerinden alıp kutuya koyar mısın?',
      'Şu mahallede çocukluğumun en güzel yılları geçti.',
      'O akşam sahilde oturup gün batımını izledik.',
      'Böyle bir havada dışarı çıkmak çok keyifli olur.',
    ],
    correctIndex: 1,
    explanation:
      'B’deki "şunları" sözcüğü bir ismin yerini işaret yoluyla tuttuğu için işaret zamiridir. Diğerlerindeki "bu, şu, o, böyle" sıfattır.',
  },
  {
    id: 'tyt-st-zm-k7',
    difficulty: 'kolay',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde kişi zamiri yönelme durumu (-e / -a) eki almıştır?',
    options: [
      'Senin bu başarını bütün sınıf alkışladı.',
      'Bizimle yarınki geziye katılmak ister misin?',
      'Sana söylediğim notları mutlaka gözden geçir.',
      'Onlar tatil boyunca köyde dedemlere yardım etti.',
      'Beni telefonla arayıp güzel haberi verdi.',
    ],
    correctIndex: 2,
    explanation:
      'C’de "sana" (sen + -e) 2. tekil kişi zamirinin yönelme hâl eki almış biçimidir.',
  },
  {
    id: 'tyt-st-zm-k8',
    difficulty: 'kolay',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde belgisiz zamir vardır?',
    options: [
      'Bazı insanlar sabah erken kalkmayı alışkanlık edinir.',
      'Birkaç öğrenci kütüphanede sessizce ödev yapıyordu.',
      'Birçoğu bu yarışmaya aylar öncesinden hazırlanmıştı.',
      'Her çocuk oyun oynamayı ve eğlenmeyi sever.',
      'Kimi akşamlar balkonda oturup kitap okurum.',
    ],
    correctIndex: 2,
    explanation:
      'C’deki "birçoğu" sözcüğü isimlerin yerini belirsizlik yoluyla tuttuğu için belgisiz zamirdir. Diğerlerindeki "bazı, birkaç, her, kimi" belgisiz sıfattır.',
  },
  {
    id: 'tyt-st-zm-k9',
    difficulty: 'kolay',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde soru zamiri kullanılmıştır?',
    options: [
      'Dün akşam telefonla ne kadar konuştunuz?',
      'Çarşıdan gelirken bize ne aldın?',
      'Yarınki sınava nasıl hazırlandın?',
      'Toplantı saat kaçta başlayacakmış?',
      'Hangi filmi izlemek istediğine karar verdin mi?',
    ],
    correctIndex: 1,
    explanation:
      'B’deki "ne" sözcüğü alınan nesnenin adını sorduğu ve ismin yerini tuttuğu için soru zamiridir.',
  },
  {
    id: 'tyt-st-zm-k10',
    difficulty: 'kolay',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde birden fazla kişi zamiri kullanılmıştır?',
    options: [
      'Ben her zaman senin bu konudaki düşüncelerine değer veririm.',
      'Onlar yarın sabahki uçakla İzmir’e gidecekmiş.',
      'Bize getirdiği hediyeleri masanın üzerine bıraktı.',
      'Sizi okulun önünde yarım saat boyunca bekledik.',
      'Bunu bana kardeşin dün akşam teslim etti.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "ben" ve "senin" olmak üzere iki kişi zamiri kullanılmıştır (E’deki "bunu" işaret zamiri, "bana" kişi zamiridir).',
  },
  {
    id: 'tyt-st-zm-o6',
    difficulty: 'orta',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde "burası, şurası, orası" gibi yer bildiren bir işaret zamiri kullanılmamıştır?',
    options: [
      'Burası yılın her mevsiminde ziyaretçilerin ilgisini çeker.',
      'Orası çocukluğumun geçtiği en huzurlu kasabaydı.',
      'Şurası sergi için ayırdığımız en geniş salondur.',
      'Buralarda eskiden çok güzel meyve bahçeleri varmış.',
      'Bu mahallede herkes birbirini yakından tanır.',
    ],
    correctIndex: 4,
    explanation:
      'E’de "bu" sözcüğü "mahalle" ismini belirttiği için işaret sıfatıdır; diğer seçeneklerde yer bildiren işaret zamirleri vardır.',
  },
  {
    id: 'tyt-st-zm-o7',
    difficulty: 'orta',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde "kimi" sözcüğü zamir görevinde kullanılmıştır?',
    options: [
      'Kimi zaman sahilde tek başıma yürümek isterim.',
      'Kimi yazarlar eserlerinde kendi yaşamlarından izler taşır.',
      'Kimi beni destekledi, kimi ise bu karara karşı çıktı.',
      'Kimi günlerde hava aniden soğuyup yağmur yağardı.',
      'Kimi kitaplar insanın dünyaya bakışını tamamen değiştirir.',
    ],
    correctIndex: 2,
    explanation:
      'C’de "kimi" sözcüğü "bazı insanlar" yerine kullanıldığı için belgisiz zamirdir. Diğer seçeneklerde isimlerin önüne geldiği için belgisiz sıfattır.',
  },
  {
    id: 'tyt-st-zm-o8',
    difficulty: 'orta',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde iyelik zamiri (iyelik eki) kullanılmamıştır?',
    options: [
      'Kitabım çantanın en alt gözünde kalmış.',
      'Eviniz okulun hemen yanındaki sokaktaymış.',
      'Defteri masanın üzerine düzenli biçimde bıraktı.',
      'Kalemler büyük bir kutuda düzenli duruyordu.',
      'Arabamız bakım için sabah servise bırakıldı.',
    ],
    correctIndex: 3,
    explanation:
      'D seçeneğinde hiçbir sözcükte iyelik eki (iyelik zamiri) kullanılmamıştır; diğer seçeneklerde sırasıyla "kitabım", "eviniz", "defteri" ve "arabamız" sözcüklerinde iyelik eki vardır.',
  },
  {
    id: 'tyt-st-zm-o9',
    difficulty: 'orta',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde "kendi" dönüşlülük zamiri, bir isim tamlamasının tamlayanı görevindedir?',
    options: [
      'Bu resmi ben kendim yapıp sergide sergiledim.',
      'Başkasının değil, kendisinin emeğiyle bu noktaya geldi.',
      'Yazar, bütün zorlukları hiç destek almadan kendisi aştı.',
      'Kendi kendine konuşurken birden kapının çaldığını duydum.',
      'Öğrenciler soruları kimseye sormadan kendileri çözdü.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "kendisinin emeği" belirtili isim tamlamasında tamlayan olan "kendisinin" sözcüğü dönüşlülük zamiridir.',
  },
  {
    id: 'tyt-st-zm-o10',
    difficulty: 'orta',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde "-ki" ilgi zamiri kullanılmamıştır?',
    options: [
      'Senin sınavın iyi geçmiş, benimki ise biraz zordu.',
      'Bizim bahçedeki ağaçlar çiçek açtı ama komşununki henüz açmadı.',
      'Ahmet’in kalemi mavi renkli, Zeynep’inki ise siyah.',
      'Dünkü toplantıda alınan kararlar panoya asıldı.',
      'Onun çantası ağırdı, seninki ise oldukça hafifti.',
    ],
    correctIndex: 3,
    explanation:
      'D’deki "dünkü" sözcüğünde bulunan "-kü" zaman bildiren bir sözcüğe gelerek sıfat yapan "-ki" ekidir; ilgi zamiri değildir.',
  },
  {
    id: 'tyt-st-zm-z6',
    difficulty: 'zor',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde zamir, cümlede belirtili nesne görevinde kullanılmıştır?',
    options: [
      'Herkes bahçedeki tören için erkenden hazırlandı.',
      'Onu yıllar sonra eski okulun önünde gördüm.',
      'Bize verilen görevleri büyük bir özenle tamamladık.',
      'Kendi elleriyle hazırladığı pastayı misafirlere ikram etti.',
      'Şurası geçen yıl yenilenen tarihî bir konaktır.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "onu" ("Kimi gördüm?") kişi zamiri belirtme hâl eki alarak cümlenin belirtili nesnesi görevinde kullanılmıştır.',
  },
  {
    id: 'tyt-st-zm-z7',
    difficulty: 'zor',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde bir zamir, edat ile öbekleşerek edat öbeği oluşturmuştur?',
    options: [
      'Senin gibi sabırlı ve anlayışlı bir arkadaşa herkes güvenir.',
      'Bu kitapları masanın üzerinden alıp rafa yerleştirdim.',
      'Bütün gün evde oturup yarınki sınava çalıştı.',
      'Öğrenciler öğretmenin anlattıklarını dikkatle not aldı.',
      'Akşamüstü sahilde yürürken eski bir komşumuza rastladık.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "senin" kişi zamiri "gibi" edatıyla birleşerek "senin gibi" edat öbeğini oluşturmuştur.',
  },
  {
    id: 'tyt-st-zm-z8',
    difficulty: 'zor',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde aynı cümle içinde hem işaret zamiri hem de kişi zamiri vardır?',
    options: [
      'Bunu bana geçen hafta kütüphanede arkadaşım verdi.',
      'Onlar yarın sabah ilk uçakla İstanbul’a gidecek.',
      'Şunları masanın üzerine özenle yerleştirmelisin.',
      'Kimse bu konuda senin kadar titiz davranmadı.',
      'Kendisi bütün soruları kısa sürede doğru yanıtladı.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "bunu" işaret zamiri, "bana" ise 1. tekil kişi zamiridir.',
  },
  {
    id: 'tyt-st-zm-z9',
    difficulty: 'zor',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde soru zamiri cümlenin öznesi görevindedir?',
    options: [
      'Bu güzel tabloyu kime hediye etmeyi düşünüyorsun?',
      'Masadaki kalemlerin arasından hangisini beğendin?',
      'Bu zorlu problemi sınıfta kim çözdü?',
      'Dün akşamki davete kimleri çağırdınız?',
      'Yaz tatilinde ailenle birlikte nereye gideceksin?',
    ],
    correctIndex: 2,
    explanation:
      'C’de "kim" soru zamiri doğrudan eylemi yapan özneyi sorduğu için cümlenin öznesi görevindedir (A ve E dolaylı tümleç, B ve D belirtili nesne).',
  },
  {
    id: 'tyt-st-zm-z10',
    difficulty: 'zor',
    subTopicId: 'zamir',
    stem: 'Aşağıdaki cümlelerin hangisinde "başkası" veya "biri" gibi bir belgisiz zamir, isim tamlamasının tamlananı olmuştur?',
    options: [
      'Öğrencilerin biri yarışmada birincilik ödülü kazandı.',
      'Başkalarının düşüncelerine her zaman saygı duymalıyız.',
      'Birisi kapının önündeki paketi içeri getirmiş.',
      'Hiçbiri bu konunun ayrıntılarını tam olarak bilmiyordu.',
      'Kimileri sessiz ortamlarda daha verimli çalışır.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "öğrencilerin biri" belirtili isim tamlamasında tamlanan olan "biri" sözcüğü belgisiz zamirdir.',
  },
];
