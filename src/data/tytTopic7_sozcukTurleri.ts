import type { Topic } from '../types/quiz';
import { SOZCUK_TURLERI_EXTRA_1 } from './tytTopic7_extra1';
import { SOZCUK_TURLERI_EXTRA_2 } from './tytTopic7_extra2';

export const TYT_TOPIC_7_SOZCUK_TURLERI: Topic = {
  id: 'tyt-sozcuk-turleri',
  exam: 'TYT',
  order: 7,
  title: 'Sözcük Türleri',
  description:
    'İsim, sıfat, zamir, zarf, edat-bağlaç-ünlem ile fiil ve fiilde çatı alt başlıklarında ayrıntılı dil bilgisi testleri.',
  subTopics: [
    {
      id: 'isim',
      title: 'İsim (Ad)',
      description:
        'Varlıklara ve kavramlara göre ad çeşitleri, hâl ve iyelik ekleri ile belirtili, belirtisiz ve zincirleme ad tamlamaları.',
    },
    {
      id: 'sifat',
      title: 'Sıfat (Ön Ad)',
      description:
        'Niteleme ve belirtme sıfatları, adlaşmış sıfat, pekiştirme, küçültme, kurallı birleşik sıfatlar ve sıfat tamlamaları.',
    },
    {
      id: 'zamir',
      title: 'Zamir (Adıl)',
      description:
        'Kişi, işaret, belgisiz, soru ve dönüşlülük zamirleri ile ilgi zamiri (-ki) ve iyelik zamirleri.',
    },
    {
      id: 'zarf',
      title: 'Zarf (Belirteç)',
      description:
        'Durum, zaman, yer-yön, miktar (azlık-çokluk) ve soru zarfları ile zarfların sıfat ve isimlerden ayrımı.',
    },
    {
      id: 'edat-baglac-unlem',
      title: 'Edat - Bağlaç - Ünlem',
      description:
        'Edatların cümleye kattığı anlamlar, bağlaçların bağlama görevleri, ünlemler ve çok işlevli sözcük ayrımı.',
    },
    {
      id: 'fiil-cati',
      title: 'Fiil ve Fiilde Çatı',
      description:
        'Fiil anlam ve yapıları, kip ve kişi ekleri, ek-fiil, fiilimsiler ile özne ve nesneye göre fiilde çatı.',
    },
  ],
  questions: [
    // =========================================================
    // 1. İSİM (5 Kolay, 5 Orta, 5 Zor = 15 Soru)
    // =========================================================
    {
      id: 'tyt-db-k1',
      difficulty: 'kolay',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde topluluk adı kullanılmıştır?',
      options: [
        'Masadaki kitapları düzenleyip raflara yerleştirdi.',
        'Yağmurdan sonra sokaklarda temiz bir hava vardı.',
        'Okul korosu bahar şenliği için yoğun bir prova yaptı.',
        'Sabah erkenden yürüyüşe çıkıp sahile indi.',
        'Çocuklar bahçedeki salıncakta neşeyle oynuyordu.',
      ],
      correctIndex: 2,
      explanation:
        '"Koro" sözcüğü çoğul eki (-lar/-ler) almadığı hâlde birden fazla kişiden oluşan bir topluluğu karşıladığı için topluluk adıdır.',
    },
    {
      id: 'tyt-db-k12',
      difficulty: 'kolay',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde belirtili isim tamlaması kullanılmıştır?',
      options: [
        'Bahçenin kapısı rüzgârın etkisiyle sertçe kapandı.',
        'Okul bahçesinde düzenlenen törene veliler de katıldı.',
        'Sabahları sıcak bir çay içmeden evden çıkmazdı.',
        'Yol kenarındaki çınar ağaçları gölge yapıyordu.',
        'Mavi kapaklı defterini çantasından özenle çıkardı.',
      ],
      correctIndex: 0,
      explanation:
        'A seçeneğinde "bahçenin kapısı" ve "rüzgârın etkisi" hem tamlayanı (-ın/-in) hem tamlananı (-ı/-i) ek almış belirtili isim tamlamalarıdır.',
    },
    {
      id: 'tyt-st-is-k3',
      difficulty: 'kolay',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde "da / de" sözcüğü ismin bulunma hâl eki değildir?',
      options: [
        'Kütüphanede sessizce ders çalışan öğrencileri gördüm.',
        'Çantamda unuttuğum notları nihayet bulabildim.',
        'Bu akşam da arkadaşlarla sahile yürümeye karar verdik.',
        'Yaz aylarında köydeki evimizin serinliği çok güzel olur.',
        'Masanın üzerinde duran kalemi bana uzatır mısın?',
      ],
      correctIndex: 2,
      explanation:
        'C seçeneğindeki "akşam da" ifadesinde yer alan "da" ayrı yazılan bağlaçtır; diğer seçeneklerdeki "-de/-da" ekleri bulunma durumu ekidir.',
    },
    {
      id: 'tyt-st-is-k4',
      difficulty: 'kolay',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde soyut anlamlı bir ad kullanılmıştır?',
      options: [
        'Balkondaki saksılarda yeni çiçekler açmaya başladı.',
        'Soğuk rüzgâr pencerenin camını hafifçe titretiyordu.',
        'İnsanlar arasındaki güven duygusu zamanla güçlenir.',
        'Mutfaktan gelen taze ekmek kokusu herkesi sevindirdi.',
        'Kitaplıktaki kalın ansiklopediyi masanın üzerine koydu.',
      ],
      correctIndex: 2,
      explanation:
        '"Güven" ve "duygu" beş duyu organıyla algılanamayan, zihinde kavranan soyut isimlerdir.',
    },
    {
      id: 'tyt-st-is-k5',
      difficulty: 'kolay',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde belirtisiz isim tamlaması vardır?',
      options: [
        'Evin penceresi sabah güneşiyle aydınlanıyordu.',
        'Öğretmen, sınıf listesini masanın üzerine bıraktı.',
        'Kalemin ucu kırılınca yenisini kutudan çıkardı.',
        'Yağmur damlaları toprağın kokusunu ortaya çıkardı.',
        'Çocuğun gülümsemesi odadaki herkesi mutlu etti.',
      ],
      correctIndex: 1,
      explanation:
        '"Sınıf listesi" tamlamasında tamlayan ("sınıf") ek almamış, tamlanan ("listesi") iyelik eki almıştır; bu nedenle belirtisiz isim tamlamasıdır.',
    },
    {
      id: 'tyt-db-o14',
      difficulty: 'orta',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde zincirleme isim tamlaması vardır?',
      options: [
        'Köy meydanındaki yaşlı çınar ağacının altında oturduk.',
        'Yazlık evin geniş balkonu denize bakıyordu.',
        'Şehir kütüphanesinin okuma salonu akşamları da açıktır.',
        'Eski ahşap masanın çekmecesinden sararmış mektuplar çıktı.',
        'Büyük şehirlerin gürültüsü insanı çabuk yoruyor.',
      ],
      correctIndex: 2,
      explanation:
        'C’de "şehir kütüphanesinin okuma salonu" en az üç isimden ve iç içe iki isim tamlamasından ("şehir kütüphanesi" + "okuma salonu") oluşan zincirleme isim tamlamasıdır.',
    },
    {
      id: 'tyt-st-is-o2',
      difficulty: 'orta',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde son sözcükte yer alan "-i / -ı" eki belirtme hâl eki değil, iyelik ekidir?',
      options: [
        'Elindeki kalemi masanın kenarına yavaşça bıraktı.',
        'Sabahki toplantıyı yarına ertelemek zorunda kaldık.',
        'Kardeşimin yeni aldığı kitabı bir günde okudum.',
        'Yıllar sonra doğduğu köyü yeniden görmeyi istedi.',
        'Bahçedeki ağacın yeni dökülen yaprağı gibi sararmıştı gökyüzü.',
      ],
      correctIndex: 4,
      explanation:
        'A ("kalemi"), B ("toplantıyı"), C ("kitabı") ve D ("köyü") belirtme hâl ekidir. E’de "gökyüzü" sözcüğündeki "-ü" iyelik ekidir ("gök + yüz + ü").',
    },
    {
      id: 'tyt-st-is-o3',
      difficulty: 'orta',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde tamlayanı ile tamlananı yer değiştirmiş bir isim tamlaması vardır?',
      options: [
        'Gözlerimin önünden gitmiyor hiç hatırası o güzel yaz günlerinin.',
        'Sessiz bir sonbahar akşamında sahil boyunca yürüdük.',
        'Masadaki dosyaların düzenlenmesi öğleye kadar sürdü.',
        'Yeni açılan sergiye sanatseverler yoğun ilgi gösterdi.',
        'Uzak dağların eteklerinde sis bulutları toplanmıştı.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "o güzel yaz günlerinin hatırası" tamlamasında tamlanan ("hatırası") başa, tamlayan ("o güzel yaz günlerinin") sona geçerek yer değiştirmiştir.',
    },
    {
      id: 'tyt-st-is-o4',
      difficulty: 'orta',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde tamlayanı düşmüş bir isim tamlaması vardır?',
      options: [
        'Masanın örtüsü yeni yıkandığı için tertemizdi.',
        'Kalemin kapağını bulamayınca başka bir kalem aldı.',
        'Evimiz, okulun hemen karşısındaki sokakta bulunuyor.',
        'Türkçe öğretmenleri sınav tarihini tahtaya yazdı.',
        'Rüzgârın sesi gece boyunca pencereden duyuldu.',
      ],
      correctIndex: 2,
      explanation:
        'C seçeneğindeki "evimiz" sözcüğü "(bizim) evimiz" anlamında iyelik eki almıştır ve tamlayanı ("bizim") cümlede söylenmediği için tamlayanı düşmüş isim tamlamasıdır.',
    },
    {
      id: 'tyt-st-is-o5',
      difficulty: 'orta',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde "-ler / -lar" çoğul eki eklendiği sözcüğe "abartma" anlamı katmıştır?',
      options: [
        'Öğrenciler bahçede sıraya geçip öğretmeni bekledi.',
        'Mustafa Kemaller hiçbir zaman tükenmez bu topraklarda.',
        'Sana ulaşabilmek için dünyaları aradım ama bulamadım.',
        'Akşamları ailece salonda oturup sohbet ederdik.',
        'Ayşe Hanımlar hafta sonu yaylaya gideceklermiş.',
      ],
      correctIndex: 2,
      explanation:
        'C’de "dünyaları aradım" ifadesinde "-lar" eki sözcüğe abartma anlamı katmıştır (B’de benzerlik, D’de genelleme, E’de aile anlamı vardır).',
    },
    {
      id: 'tyt-db-z4',
      difficulty: 'zor',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde bir sıfat, belirtisiz isim tamlamasının bütününü nitelemiştir?',
      options: [
        'Kırık camın parçalarını dikkatlice süpürgeyle topladı.',
        'Sıcak yaz günlerinde gölge bir yer arardık.',
        'Büyük bahçenin kapısı sabah erkenden açılırdı.',
        'Kırmızı arabanın lastiği yolun ortasında patladı.',
        'Yeni aldığım romanın son bölümünü çok beğendim.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "yaz günleri" belirtisiz isim tamlamasıdır ve başındaki "sıcak" sıfatı tek başına "yaz"ı değil, "yaz günleri" tamlamasının bütününü nitelemiştir.',
    },
    {
      id: 'tyt-st-is-z2',
      difficulty: 'zor',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde belirtili isim tamlamasının tamlayanı ile tamlananı arasına sıfat girmiştir?',
      options: [
        'Ahşap evin bahçesinde rengârenk güller açmıştı.',
        'Yazarın son romanı eleştirmenlerden tam not aldı.',
        'Çocukluk arkadaşımın düğününe katılmak için yola çıktım.',
        'Sabah serinliğinde yürüyüş yapmak sağlığa çok iyi gelir.',
        'Deniz manzaralı odanın balkonunda kahve içtik.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "yazarın romanı" belirtili isim tamlamasında tamlayan ("yazarın") ile tamlanan ("romanı") arasına "son" sıfatı girmiştir.',
    },
    {
      id: 'tyt-st-is-z3',
      difficulty: 'zor',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde "-den / -dan" ayrılma hâl eki, tamlayan eki ("-ın / -in") görevinde kullanılmıştır?',
      options: [
        'Sıcaktan bunalan çocuklar gölge bir köşeye çekildi.',
        'Sabah evden çıkarken şemsiyesini almayı unutmuş.',
        'Bu kitapların birçoğundan sınavda soru çıkabilir.',
        'Sorulardan ikisini zaman yetmediği için boş bıraktım.',
        'Arkadaşından aldığı notları akşam temize çekti.',
      ],
      correctIndex: 3,
      explanation:
        'D seçeneğindeki "sorulardan ikisi" ifadesi "soruların ikisi" anlamındadır; dolayısıyla "-dan" eki belirtili isim tamlamasında tamlayan eki görevi üstlenmiştir.',
    },
    {
      id: 'tyt-st-is-z4',
      difficulty: 'zor',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde tek bir tamlayana bağlanmış birden fazla tamlanan vardır?',
      options: [
        'Şehrin sokakları ve caddeleri sabah erken saatlerde yıkandı.',
        'Evin önündeki ağaçların yaprakları rüzgârla savruldu.',
        'Annemin yaptığı böreğin kokusu tüm apartmana yayıldı.',
        'Köyün ve kasabanın yolları kış gelmeden onarıldı.',
        'Kütüphanedeki rafların düzeni yeni görevliye emanet edildi.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "şehrin" tek tamlayanı, "sokakları" ve "caddeleri" olmak üzere iki ayrı tamlanana bağlanmıştır. (D’de ise iki tamlayan tek tamlanana bağlanmıştır.)',
    },
    {
      id: 'tyt-st-is-z5',
      difficulty: 'zor',
      subTopicId: 'isim',
      stem: 'Aşağıdaki cümlelerin hangisinde isim tamlaması sıfat görevinde kullanılmıştır?',
      options: [
        'Gümüş yüzüğü parmağına takınca çok sevindi.',
        'Yaz yağmuru toprağı kısa sürede yumuşattı.',
        'Fıstık yeşili bir kazak giyerek törene katılmıştı.',
        'Kitabın önsözünü okumadan bölümlere geçmem.',
        'Okul müdürü öğrencilere başarılar diledi.',
      ],
      correctIndex: 2,
      explanation:
        'C’de "fıstık yeşili" kendi içinde belirtisiz isim tamlamasıyken "kazak" isminin önüne gelerek onu renk bakımından niteleyen sıfat görevinde kullanılmıştır.',
    },

    // =========================================================
    // 2. SIFAT (5 Kolay, 5 Orta, 5 Zor = 15 Soru)
    // =========================================================
    {
      id: 'tyt-db-k4',
      difficulty: 'kolay',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde niteleme sıfatı kullanılmıştır?',
      options: [
        'Bu akşam birkaç arkadaşla sinemaya gideceğiz.',
        'Hangi kitabı seçeceğine henüz karar veremedi.',
        'Yorgun yolcular ağacın gölgesinde biraz dinlendi.',
        'Beş gün sonra okul gezisi için yola çıkıyoruz.',
        'O soruyu sınıfta sadece iki öğrenci çözebildi.',
      ],
      correctIndex: 2,
      explanation:
        '"Yorgun yolcular" tamlamasında "yorgun" sözcüğü "yolcular" ismini durum bakımından nitelediği için niteleme sıfatıdır.',
    },
    {
      id: 'tyt-st-sf-k2',
      difficulty: 'kolay',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde işaret sıfatı kullanılmıştır?',
      options: [
        'Bunu masanın üzerine bırakıp hemen dışarı çıktı.',
        'Şu binanın üçüncü katında eski bir kütüphane var.',
        'Onlar yarın sabahki trenle Ankara’ya hareket edecek.',
        'Ötekini değil, bana daha yakın olanı uzatır mısın?',
        'Burası yılın her mevsiminde turistlerin ilgisini çeker.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "şu" sözcüğü "bina" ismini işaret yoluyla belirttiği için işaret sıfatıdır. Diğer seçeneklerdeki "bunu, onlar, ötekini, burası" sözcükleri zamirdir.',
    },
    {
      id: 'tyt-st-sf-k3',
      difficulty: 'kolay',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde belgisiz sıfat vardır?',
      options: [
        'Bazı insanlar sabah erken kalkmayı hiç sevmez.',
        'Birkaçı bu konuda farklı bir görüş öne sürdü.',
        'Herkes kendi sorumluluğunu zamanında yerine getirdi.',
        'Hiçbiri söylenenleri ciddiye almamış gibi görünüyordu.',
        'Kimileri sessiz ortamlarda çalışmayı tercih eder.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "bazı" sözcüğü "insanlar" isminin önüne gelerek onu belirsiz biçimde belirttiği için belgisiz sıfattır. Diğer seçeneklerdekiler belgisiz zamirdir.',
    },
    {
      id: 'tyt-st-sf-k4',
      difficulty: 'kolay',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde soru anlamı bir sıfatla sağlanmıştır?',
      options: [
        'Akşamki toplantıya kimler katılacak?',
        'Bu paketi masanın üzerine nasıl koydun?',
        'Sınavda kaç soru çözdüğünü hatırlıyor musun?',
        'Dün akşam kütüphaneden kiminle birlikte çıktınız?',
        'Bütün gün evde oturup ne yaptın?',
      ],
      correctIndex: 2,
      explanation:
        'C’de "kaç soru" ifadesinde "kaç" sözcüğü "soru" ismini soru yoluyla belirttiği için soru sıfatıdır.',
    },
    {
      id: 'tyt-st-sf-k5',
      difficulty: 'kolay',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde sayı sıfatı kullanılmamıştır?',
      options: [
        'Yarışmada üçüncü olan öğrenciye madalya verildi.',
        'Öğretmen, öğrencileri ikişer kişilik gruplara ayırdı.',
        'Bu projeyi tamamlamak için tam dört ay çalıştık.',
        'Bir gün mutlaka bu güzel kasabaya geri döneceğim.',
        'Tarladan elde edilen ürünün yüzde yirmisi ayrıldı.',
      ],
      correctIndex: 3,
      explanation:
        'D’deki "bir gün" ifadesinde "bir" sözcüğü sayı anlamında değil, "herhangi bir" anlamında kullanıldığı için belgisiz sıfattır.',
    },
    {
      id: 'tyt-db-o3',
      difficulty: 'orta',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde adlaşmış sıfat kullanılmıştır?',
      options: [
        'Gençler, teknolojik yenilikleri çok hızlı takip ediyor.',
        'Yaşlı adam bastonuna dayanarak yavaşça yürüdü.',
        'Küçük çocuklar bahçedeki havuzun başında oynuyordu.',
        'Temiz sokaklar bir şehrin görünümünü güzelleştirir.',
        'Soğuk havalarda kalın giysiler giymeye özen gösteririm.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "genç insanlar" tamlamasındaki isim düşmüş, "genç" sıfatı çoğul eki alarak "gençler" biçiminde adlaşmış sıfat olmuştur.',
    },
    {
      id: 'tyt-st-sf-o2',
      difficulty: 'orta',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde bir isim hem niteleme hem belirtme sıfatı almıştır?',
      options: [
        'Uzun ve yorucu bir yolculuktan sonra köye ulaştık.',
        'Masanın üzerinde eski, kalın kitaplar duruyordu.',
        'Şu iki öğrenci ödevlerini herkesten önce teslim etti.',
        'Bazı akşamlar balkonda oturup yıldızları seyrederiz.',
        'Üçüncü katta geniş ve aydınlık daireler bulunuyordu.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "yolculuk" isminin önündeki "uzun" ve "yorucu" sözcükleri niteleme sıfatı, "bir" sözcüğü ise belgisiz (belirtme) sıfatıdır.',
    },
    {
      id: 'tyt-st-sf-o3',
      difficulty: 'orta',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde pekiştirme sıfatı kullanılmıştır?',
      options: [
        'Oda kapkaranlık görünüyordu perdeler çekilince.',
        'Bembeyaz bulutlar gökyüzünü baştan başa sarmıştı.',
        'Çocuk soruları çabucak çözüp yerinden kalktı.',
        'Yol boyunca hiç durmadan hızlıca yürüdük.',
        'Hava birdenbire soğuyunca eve dönmek zorunda kaldık.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "bembeyaz" sözcüğü "bulutlar" ismini nitelediği için pekiştirme sıfatıdır (A’da "kapkaranlık" fiili etkilediği için zarftır).',
    },
    {
      id: 'tyt-st-sf-o4',
      difficulty: 'orta',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde küçültme sıfatı vardır?',
      options: [
        'Büyükçe bir salonu sergi alanı olarak hazırladılar.',
        'Kardeşim henüz küçücüktü o yaz tatilinde.',
        'Azıcık beklesen seni kapıda karşılayacaktım.',
        'Çocuklar odada sessizce resim yapıyordu.',
        'Evden çıkalı henüz beş dakika bile olmadı.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "büyükçe" sözcüğü "-ce" küçültme ekini alarak "salon" ismini nitelediği için küçültme sıfatıdır.',
    },
    {
      id: 'tyt-st-sf-o5',
      difficulty: 'orta',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde unvan sıfatı kullanılmıştır?',
      options: [
        'Doktorun verdiği reçeteyi eczaneden hemen aldık.',
        'Avukat Kemal Bey davanın seyrini tamamen değiştirdi.',
        'Öğretmenimiz dersin başında önemli bir duyuru yaptı.',
        'Mühendisler yeni yapılacak köprü projesini inceledi.',
        'Komşumuz emekli olduktan sonra kasabaya yerleşti.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "Avukat" ve "Bey" sözcükleri özel isimle birlikte meslek ve saygı bildiren unvan sıfatları olarak kullanılmıştır.',
    },
    {
      id: 'tyt-db-z2',
      difficulty: 'zor',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde kurallı birleşik sıfat kullanılmıştır?',
      options: [
        'Açıkgöz satıcı müşterileri ikna etmek için çok uğraştı.',
        'Kırık camlı pencereyi değiştirmek için usta çağırdılar.',
        'Birkaç öğrenci kütüphanede sessizce araştırma yapıyordu.',
        'Vatansever gençler tören alanında erkenden toplandı.',
        'Birtakım sorunlar nedeniyle geziyi ertelemek zorunda kaldık.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "kırık cam" sıfat tamlamasına "-lı" yapım eki getirilerek oluşturulan "kırık camlı" söz öbeği "pencere" ismini niteleyen kurallı birleşik sıfattır (A ve D anlamca kaynaşmış birleşik sıfattır).',
    },
    {
      id: 'tyt-st-sf-z2',
      difficulty: 'zor',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde "-ki" eki sıfat türeten ek olarak kullanılmıştır?',
      options: [
        'Seninki yine sınavdan yüksek bir puan almış.',
        'Masadaki dosyaları toplayıp dolaba kaldırdı.',
        'Onun çantası ağırdı ama benimki oldukça hafifti.',
        'Bizimki bu yıl üniversite sınavına hazırlanıyor.',
        'O kadar yoruldum ki eve varır varmaz uyudum.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "masadaki" sözcüğündeki "-ki" bulunma hâl ekinden sonra gelerek "dosyalar" ismini belirten sıfat yapmıştır. A, C, D’de ilgi zamiri; E’de bağlaçtır.',
    },
    {
      id: 'tyt-st-sf-z3',
      difficulty: 'zor',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde bir sıfat, birden fazla ismi ortak biçimde nitelemiştir?',
      options: [
        'Sıcak yaz akşamları sahilde yürümek pek keyifli olur.',
        'Geniş bahçeli, ferah odalı bir ev kiralamak istiyoruz.',
        'Eski masa ve sandalyeleri marangoza tamir ettirdik.',
        'Uzun boylu, güler yüzlü adam bize yolu tarif etti.',
        'Birinci katın karanlık koridoru nihayet aydınlatıldı.',
      ],
      correctIndex: 2,
      explanation:
        'C’de "eski" sıfatı hem "masa" hem de "sandalyeler" isimlerini ortak biçimde nitelemiştir.',
    },
    {
      id: 'tyt-st-sf-z4',
      difficulty: 'zor',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde isim ile sıfatın yer değiştirip iyelik eki almasıyla kurulmuş bir kurallı birleşik sıfat vardır?',
      options: [
        'Geniş avlulu bir konakta misafir edildik.',
        'İki katlı okul binası geçen yaz boyandı.',
        'Kapısı açık bir dükkândan taze ekmek kokusu geliyordu.',
        'Renkli kapaklı defterleri raflara sırayla dizdik.',
        'Üç gün süren yoğun bir çalışmayı tamamladık.',
      ],
      correctIndex: 2,
      explanation:
        'C’de "açık kapı" sıfat tamlamasında isim ile sıfat yer değiştirmiş ve isme 3. tekil iyelik eki (-sı) getirilerek "kapısı açık (dükkân)" biçiminde kurallı birleşik sıfat oluşturulmuştur.',
    },
    {
      id: 'tyt-st-sf-z5',
      difficulty: 'zor',
      subTopicId: 'sifat',
      stem: 'Aşağıdaki cümlelerin hangisinde "doğru" sözcüğü sıfat görevinde kullanılmıştır?',
      options: [
        'Akşamüstü eve doğru yürürken eski bir dostuma rastladım.',
        'Zor zamanlarda insan doğru kararlar verebilmelidir.',
        'Soruyu doğru yanıtladığı için öğretmenden övgü aldı.',
        'Doğruyu söylemekten hiçbir koşulda çekinmemelisin.',
        'Sabaha doğru başlayan yağmur öğlene kadar sürdü.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "doğru kararlar" tamlamasında "doğru" ismin önünde yer aldığı için sıfattır. A ve E’de edat, C’de zarf, D’de adlaşmış sıfat (isim) görevindedir.',
    },

    // =========================================================
    // 3. ZAMİR (5 Kolay, 5 Orta, 5 Zor = 15 Soru)
    // =========================================================
    {
      id: 'tyt-db-k5',
      difficulty: 'kolay',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde zamir (adıl) kullanılmamıştır?',
      options: [
        'Bana verdiğin notları çantama özenle yerleştirdim.',
        'Bunu masanın üzerine bırakıp hemen dışarı çıktı.',
        'Herkes yeni açılan sergiyi büyük bir ilgiyle gezdi.',
        'Öğrenciler kütüphanedeki sessiz ortamda ders çalıştı.',
        'Kimin bu soruyu doğru çözdüğünü merak ediyorum.',
      ],
      correctIndex: 3,
      explanation:
        'A’da "bana" (kişi zamiri), B’de "bunu" (işaret zamiri), C’de "herkes" (belgisiz zamir), E’de "kimin" (soru zamiri) vardır. D’de zamir yoktur.',
    },
    {
      id: 'tyt-db-k13',
      difficulty: 'kolay',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde belgisiz zamir kullanılmıştır?',
      options: [
        'Bazı günler sahilde tek başına yürümeyi severdi.',
        'Birkaç kişi salonun girişinde sessizce bekliyordu.',
        'Kimse bu zorlu yarışmada pes etmeyi düşünmedi.',
        'Her öğrenci sınavdan önce son tekrarlarını yaptı.',
        'Bütün kitapları raflara alfabetik sırayla dizdi.',
      ],
      correctIndex: 2,
      explanation:
        'C’deki "kimse" sözcüğü isimlerin yerini belirsizlik yoluyla tutan belgisiz zamirdir. Diğer seçeneklerdeki "bazı, birkaç, her, bütün" sözcükleri belgisiz sıfattır.',
    },
    {
      id: 'tyt-st-zm-k3',
      difficulty: 'kolay',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde kişi (şahıs) zamiri vardır?',
      options: [
        'Onu masanın çekmecesinden çıkarıp bana gösterdi.',
        'Şunları rafların üst kısmına yerleştirir misin?',
        'Birçoğu bu etkinliğe katılmak için isim yazdırdı.',
        'Burası yılın her döneminde serin bir iklime sahiptir.',
        'Hangisini seçersen seç, ikisi de çok kaliteli.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "bana" (ben + -e) 1. tekil kişi zamiridir.',
    },
    {
      id: 'tyt-st-zm-k4',
      difficulty: 'kolay',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde dönüşlülük zamiri kullanılmıştır?',
      options: [
        'Bu ödevi tek başıma bitirmek beni çok sevindirdi.',
        'Bütün sorunları kendi çabasıyla çözmeyi başardı.',
        'Herkes aynı fikirde olmasa da saygıyı korumalıyız.',
        'Olayı baştan sona bize tüm ayrıntılarıyla anlattı.',
        'Neden bu kadar geç kaldığını kimseye söylemedi.',
      ],
      correctIndex: 1,
      explanation:
        'Türkçede "kendi" sözcüğü dönüşlülük zamiridir; B seçeneğinde "kendi" yer almaktadır.',
    },
    {
      id: 'tyt-st-zm-k5',
      difficulty: 'kolay',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde soru anlamı bir zamirle sağlanmıştır?',
      options: [
        'Toplantıya kaç kişi katılacak?',
        'Bu ağır koliyi yukarıya nasıl taşıdınız?',
        'Dün akşam telefonla kimi aradın?',
        'Sınav sonuçları ne zaman açıklanacak?',
        'Hangi kitabı ödünç almak istiyorsun?',
      ],
      correctIndex: 2,
      explanation:
        'C’deki "kimi" sözcüğü bir kişinin adını sorduğu ve ismin yerini tuttuğu için soru zamiridir.',
    },
    {
      id: 'tyt-db-o2',
      difficulty: 'orta',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde "-ki" ilgi zamiri olarak kullanılmıştır?',
      options: [
        'Akşamki toplantıda alınan kararlar herkese duyuruldu.',
        'Senin defterin masada duruyor, benimki ise çantamda.',
        'O kadar hızlı yürüdü ki ona yetişmekte zorlandık.',
        'Bahçedeki çiçeklerin tamamı güneşle birlikte açtı.',
        'Belli ki bu yılki şenlik oldukça coşkulu geçecek.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "benimki" sözcüğündeki "-ki" eki "benim defterim" tamlamasındaki "defterim" isminin yerini tuttuğu için ilgi zamiridir.',
    },
    {
      id: 'tyt-st-zm-o2',
      difficulty: 'orta',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde "o" sözcüğü kişi zamiri olarak kullanılmıştır?',
      options: [
        'O kitabı geçen yaz tatilinde bir solukta bitirmiştim.',
        'O, yıllardır mahalledeki herkese yardım eden iyi bir doktordu.',
        'Masanın kenarındaki o dosyayı bana uzatabilir misin?',
        'O, kırıldığı için tamirciye gönderdiğimiz eski saatti.',
        'O gün yağmur hiç durmadan sabaha kadar yağmıştı.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "o" sözcüğü bir insanın ("iyi bir doktordu") yerini tuttuğu için kişi zamiridir. A, C, E’de işaret sıfatı; D’de insan dışı bir varlığın ("saat") yerini tuttuğu için işaret zamiridir.',
    },
    {
      id: 'tyt-st-zm-o3',
      difficulty: 'orta',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde dönüşlülük zamiri, kişi zamirinin anlamını pekiştirme görevinde kullanılmıştır?',
      options: [
        'Kendi işini kendin görürsen kimseye muhtaç olmazsın.',
        'Bu güzel resmi ben kendim çizdim ve boyadım.',
        'Kardeşim kendi odasını her sabah düzenli olarak toplar.',
        'Herkes kendi düşüncesini özgürce ifade edebilmelidir.',
        'Zamanla kendi hatalarından ders çıkarmayı öğrendi.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "ben kendim" kullanımında dönüşlülük zamiri ("kendim"), kişi zamiri ("ben") ile birlikte kullanılarak özneyi pekiştirmiştir.',
    },
    {
      id: 'tyt-st-zm-o4',
      difficulty: 'orta',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde işaret zamiri yoktur?',
      options: [
        'Bunu bir kenara not et ki sonra unutmayasın.',
        'Şurası her zaman sakin ve huzurlu bir yerdir.',
        'Ötekini rafın alt gözünden alabilirsin.',
        'Bu yol doğrudan şehir merkezine çıkar.',
        'Bunları kutuya özenle yerleştirip kargoya verdik.',
      ],
      correctIndex: 3,
      explanation:
        'D’de "bu" sözcüğü "yol" ismini belirttiği için işaret sıfatıdır; diğer seçeneklerdeki "bunu, şurası, ötekini, bunları" işaret zamiridir.',
    },
    {
      id: 'tyt-st-zm-o5',
      difficulty: 'orta',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde bir zamir, isim tamlamasının tamlayanı görevinde kullanılmıştır?',
      options: [
        'Onun fikirleri toplantıdaki herkes tarafından beğenildi.',
        'Çocukların sesi bahçenin her köşesinden duyuluyordu.',
        'Kardeşim yeni aldığı kalemi masanın üstünde bıraktı.',
        'Yaz günlerinin sıcaklığı akşam saatlerinde azalır.',
        'Sınıf kapısının kilidi hafta sonu değiştirildi.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "onun fikirleri" belirtili isim tamlamasında tamlayan olan "onun" sözcüğü bir zamirdir.',
    },
    {
      id: 'tyt-db-z6',
      difficulty: 'zor',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde birden fazla zamir türüne örnek vardır?',
      options: [
        'Senin bu konudaki görüşlerini dikkatle dinledim.',
        'Herkes kendi sorumluluğunu bilirse sorun yaşanmaz.',
        'Bunu masanın üzerinden alıp rafa yerleştirdi.',
        'Onlar yarınki geziye katılmaktan son anda vazgeçti.',
        'Kimi insanlar sessiz ortamlarda daha verimli çalışır.',
      ],
      correctIndex: 1,
      explanation:
        'B seçeneğinde "herkes" (belgisiz zamir) ve "kendi" (dönüşlülük zamiri) olmak üzere iki farklı zamir türü bir arada kullanılmıştır.',
    },
    {
      id: 'tyt-st-zm-z2',
      difficulty: 'zor',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde hem tamlayanı hem tamlananı zamirden oluşan bir isim tamlaması vardır?',
      options: [
        'Onların hepsi sınavda üstün bir başarı gösterdi.',
        'Bizim sınıfımız yıl sonu şenliğine özenle hazırlandı.',
        'Öğrencilerin birkaçı kütüphanede kaynak tarıyordu.',
        'Benim defterim çantamda kaldığı için not alamadım.',
        'Şu adamın sözleri hepimizi derinden etkiledi.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "onların hepsi" belirtili isim tamlamasında tamlayan "onların" (kişi zamiri), tamlanan ise "hepsi" (belgisiz zamir) sözcüğüdür.',
    },
    {
      id: 'tyt-st-zm-z3',
      difficulty: 'zor',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde soru zamiri belirtili bir isim tamlamasının tamlayanı görevindedir?',
      options: [
        'Hangi öğrencinin projesi birincilik ödülü aldı?',
        'Kimin kitabı sıranın üzerinde kalmış olabilir?',
        'Sınavda kaçıncı soruda takıldığını söyledin mi?',
        'Bize bu akşam ne yemek yapacaksın?',
        'Tatilde nereye gitmeyi planlıyorsunuz?',
      ],
      correctIndex: 1,
      explanation:
        'B’de "kimin kitabı" belirtili isim tamlamasında tamlayan olan "kimin" sözcüğü soru zamiridir.',
    },
    {
      id: 'tyt-st-zm-z4',
      difficulty: 'zor',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde "bir" sözcüğü zamir (adıl) görevinde kullanılmıştır?',
      options: [
        'Bir gün mutlaka bu hayalini gerçekleştireceksin.',
        'Seninle benim düşüncelerimiz bu konuda bir değil.',
        'Biri kapıyı çalıp beklediği paketi teslim aldı.',
        'Bir saat içinde bütün hazırlıkları tamamladık.',
        'İki kardeş bir boyda olduğu için kıyafetleri uyuyordu.',
      ],
      correctIndex: 2,
      explanation:
        'C’de "biri" sözcüğü bir kişinin yerini belirsizlik yoluyla tuttuğu ve iyelik eki aldığı için belgisiz zamirdir.',
    },
    {
      id: 'tyt-st-zm-z5',
      difficulty: 'zor',
      subTopicId: 'zamir',
      stem: 'Aşağıdaki cümlelerin hangisinde "ne" sözcüğü zamir olarak kullanılmıştır?',
      options: [
        'Ne güzel bir sabaha uyandık bugün!',
        'Akşama kadar burada oturup ne bekliyorsun?',
        'Ne gün bizimle görüşmeye geleceksiniz?',
        'Bana neden böyle sert baktığını anlamadım.',
        'Ne senin ne de onun bu işten haberi vardı.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "ne bekliyorsun" ifadesinde "ne" sözcüğü "neyi/hangi şeyi" anlamında ismin yerini tuttuğu için soru zamiridir (A’da zarf, C’de sıfat, E’de bağlaçtır).',
    },

    // =========================================================
    // 4. ZARF (5 Kolay, 5 Orta, 5 Zor = 15 Soru)
    // =========================================================
    {
      id: 'tyt-db-k2',
      difficulty: 'kolay',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde durum zarfı kullanılmıştır?',
      options: [
        'Yarın sabah erken saatte yola çıkacağız.',
        'Çocuklar bahçede neşeyle oyun oynuyordu.',
        'Dışarıda yoğun bir kar yağışı başladı.',
        'Geçen yıl bu kasabayı ailece ziyaret etmiştik.',
        'Masadaki dosyaları raflara sırayla yerleştirdi.',
      ],
      correctIndex: 1,
      explanation:
        'B’deki "neşeyle" sözcüğü "oynuyordu" fiilini "nasıl?" sorusuna yanıt verecek şekilde durum bakımından belirttiği için durum zarfıdır.',
    },
    {
      id: 'tyt-st-zf-k2',
      difficulty: 'kolay',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde zaman zarfı vardır?',
      options: [
        'Soruları dikkatlice okuyup cevap kâğıdına işaretledi.',
        'İçeri girip masanın yanındaki sandalyeye oturdu.',
        'Konferans yarın öğleden sonra başlayacak.',
        'Bu yazıyı çok güzel bir üslupla kaleme almış.',
        'Çocuklar okul bahçesinde sessizce bekliyordu.',
      ],
      correctIndex: 2,
      explanation:
        'C’de "yarın öğleden sonra" ifadesi "başlayacak" fiilinin gerçekleşeceği zamanı ("ne zaman?") belirttiği için zaman zarfıdır.',
    },
    {
      id: 'tyt-st-zf-k3',
      difficulty: 'kolay',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde yer-yön zarfı kullanılmıştır?',
      options: [
        'İçeriye girer girmez sıcak çay ikram ettiler.',
        'Hava kararınca bütün çocuklar içeri girdi.',
        'Aşağıdaki dairede yaşlı bir ressam oturuyor.',
        'İleride büyük bir alışveriş merkezi inşa ediliyor.',
        'Yukarıdan gelen gürültü herkesi meraklandırdı.',
      ],
      correctIndex: 1,
      explanation:
        'Yer-yön zarfları ek almadan fiili yön bakımından belirtir. B’deki "içeri" sözcüğü ek almadığı için yer-yön zarfıdır; diğerlerindeki yer-yön bildiren sözcükler ek aldığı için isim veya sıfat olmuştur.',
    },
    {
      id: 'tyt-st-zf-k4',
      difficulty: 'kolay',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde miktar (azlık-çokluk) zarfı vardır?',
      options: [
        'Bütün gün çalıştığı için akşam çok yorulmuştu.',
        'Kardeşim resim yaparken özenli ve sabırlı davranır.',
        'Sabah erkenden kalkıp sahilde yürüyüş yaptık.',
        'Dün aldığım kitabı masanın üzerine bıraktım.',
        'Misafirler salona girince ayağa kalktık.',
      ],
      correctIndex: 0,
      explanation:
        'A’daki "çok" sözcüğü "yorulmuştu" fiilini miktar/derece bakımından ("ne kadar?") belirttiği için miktar zarfıdır.',
    },
    {
      id: 'tyt-st-zf-k5',
      difficulty: 'kolay',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde soru anlamı bir zarfla sağlanmıştır?',
      options: [
        'Sınavda hangi konudan daha çok soru çıktı?',
        'Bu güzel resmi senin için kim çizdi?',
        'Dün akşamki toplantıya neden katılmadın?',
        'Kütüphaneden kaç kitap ödünç aldın?',
        'Elindeki paketi kime teslim edeceksin?',
      ],
      correctIndex: 2,
      explanation:
        'C’deki "neden" sözcüğü fiilin gerçekleşme sebebini sorduğu için soru zarfıdır.',
    },
    {
      id: 'tyt-db-o1',
      difficulty: 'orta',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde yer-yön bildiren sözcük zarf görevinde kullanılmıştır?',
      options: [
        'Dışarıya çıkıp temiz havada biraz dolaşmak istedi.',
        'Aşağıdaki dairede yeni taşınan komşularımız oturuyor.',
        'Yağmur başlayınca eşyaları hızlıca içeri taşıdık.',
        'Yukarıdan gelen sesler herkesin dikkatini çekti.',
        'İleri görüşlü insanlar olayları önceden sezer.',
      ],
      correctIndex: 2,
      explanation:
        'Yer-yön zarfları ek almaz. C’deki "içeri" sözcüğü ek almadan "taşıdık" fiilini belirttiği için yer-yön zarfıdır. A ve D’de isim, B ve E’de sıfat görevindedir.',
    },
    {
      id: 'tyt-st-zf-o2',
      difficulty: 'orta',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde miktar zarfı bir sıfatı derecelendirmiştir?',
      options: [
        'Bugün bahçede oldukça fazla çalıştık.',
        'Çok güzel bir manzaraya karşı kahvaltı yaptık.',
        'Kardeşim sınavda soruları pek hızlı çözdü.',
        'Akşam yemeğinden sonra biraz dinlendik.',
        'Yarışmada diğerlerinden daha hızlı koştu.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "çok" miktar zarfı, "manzara" ismini niteleyen "güzel" sıfatının derecesini artırdığı için sıfatı derecelendiren zarftır (A, C, D, E’de fiili veya zarfı derecelendirmiştir).',
    },
    {
      id: 'tyt-st-zf-o3',
      difficulty: 'orta',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde "akşam" sözcüğü zaman zarfı olarak kullanılmamıştır?',
      options: [
        'Akşam bütün aile bir araya gelip yemek yiyeceğiz.',
        'Dün akşam televizyonda güzel bir belgesel izledik.',
        'Akşam, şairlerin dizelerinde sıkça işlenen bir temadır.',
        'Yarın akşam arkadaşlarla tiyatroya gitmeyi planlıyoruz.',
        'Hava serinleyince akşam sahilde biraz oturduk.',
      ],
      correctIndex: 2,
      explanation:
        'C seçeneğinde "akşam" sözcüğü bir zaman diliminin adı olarak özne görevinde kullanıldığı için isimdir; zaman zarfı değildir.',
    },
    {
      id: 'tyt-st-zf-o4',
      difficulty: 'orta',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde durum zarfı bir fiilimsiyi belirtmektedir?',
      options: [
        'Çocuklar sınıfa sessizce girip sıralarına oturdu.',
        'Konuşmacı salondaki dinleyicilere gülümseyerek baktı.',
        'Hızlı konuşan insanları takip etmek bazen güçleşir.',
        'Öğretmen, ödevleri titizlikle kontrol etti.',
        'Sabahları erken uyanmayı alışkanlık hâline getirdi.',
      ],
      correctIndex: 2,
      explanation:
        'C’de "hızlı" durum zarfı, "konuşan" sıfat-fiilini (fiilimsiyi) "nasıl konuşan?" sorusuyla belirttiği için fiilimsiyi niteleyen zarftır.',
    },
    {
      id: 'tyt-st-zf-o5',
      difficulty: 'orta',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde üstünlük zarfı başka bir zarfı derecelendirmiştir?',
      options: [
        'Sınıfın en çalışkan öğrencisi ödülünü alkışlar eşliğinde aldı.',
        'Bu yıl geçen yıla göre daha verimli çalışmalıyız.',
        'Çok zor bir problemi kısa sürede çözmeyi başardı.',
        'Az önce kapıdan çıkan kişi eski öğretmenimizdi.',
        'En güzel şiirlerini gençlik yıllarında yazmıştı.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "verimli" sözcüğü "çalışmalıyız" fiilini belirten zarf, önündeki "daha" sözcüğü ise o zarfı derecelendiren üstünlük zarfıdır (A ve E’de sıfatı derecelendirir).',
    },
    {
      id: 'tyt-db-z7',
      difficulty: 'zor',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde "kadar" sözcüğü oluşturduğu öbekle cümleye zaman zarfı görevi katmıştır?',
      options: [
        'Senin kadar düzenli çalışan bir öğrenci görmedim.',
        'Sabaha kadar ders çalışıp tüm eksiklerini tamamladı.',
        'Bu çanta yaklaşık beş kilogram kadar geliyor.',
        'Denize kadar yürüyüp orada biraz soluklandık.',
        'O kadar güzel konuştu ki herkes onu alkışladı.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "sabaha kadar" edat öbeği "ne zamana kadar ders çalışıp?" sorusuna yanıt vererek cümlede zaman zarfı (zarf tümleci) görevi üstlenmiştir.',
    },
    {
      id: 'tyt-st-zf-z2',
      difficulty: 'zor',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde "yalnız" sözcüğü zarf görevinde kullanılmıştır?',
      options: [
        'Yalnız insanlar kalabalık şehirlerde kendilerini daha çok hisseder.',
        'Bu akşam evde yalnız kalmak ve kitap okumak istiyorum.',
        'Seninle gelirim, yalnız işlerimi erken bitirmem gerekiyor.',
        'Bu zor görevi yalnız sen başarabilirsin diye düşündüm.',
        'Yalnızlık, bazı sanatçıların eserlerinde en belirgin temadır.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "yalnız" sözcüğü "kalmak" fiilimsisini durum bakımından ("nasıl kalmak?") belirttiği için zarftır. A’da sıfat, C’de bağlaç, D’de edat, E’de isimdir.',
    },
    {
      id: 'tyt-st-zf-z3',
      difficulty: 'zor',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde ikileme, diğerlerinden farklı bir sözcük türünde kullanılmıştır?',
      options: [
        'Konuşmacı düşüncelerini açık açık dile getirdi.',
        'Yavaş yavaş yürüyerek tepeye kadar tırmandık.',
        'Eğri büğrü yollardan geçip küçük bir köye vardık.',
        'Soruları tek tek inceleyip cevapları kontrol etti.',
        'Çocuklar bahçede koşa koşa oyun oynuyordu.',
      ],
      correctIndex: 2,
      explanation:
        'A ("açık açık"), B ("yavaş yavaş"), D ("tek tek") ve E ("koşa koşa") fiilleri belirttiği için zarftır. C’deki "eğri büğrü" ise "yollar" ismini nitelediği için sıfattır.',
    },
    {
      id: 'tyt-st-zf-z4',
      difficulty: 'zor',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde "pek" sözcüğü zarf görevinde kullanılmamıştır?',
      options: [
        'Bu bölgenin kışları pek soğuk geçer.',
        'Soruyu pek dikkatli okumadığı için hata yaptı.',
        'Arkadaşımın anlattığı fıkra pek hoşumuza gitti.',
        'Toprak uzun süre susuz kalınca taş gibi pek olmuştu.',
        'Akşamüstü hava pek rüzgârlı olduğundan balkonda oturamadık.',
      ],
      correctIndex: 3,
      explanation:
        'D’de "pek" sözcüğü "sert, katı" anlamında adlaşmış sıfat/isim soylu yüklem olarak kullanılmıştır. A, B, C ve E’de derecelendirme zarfıdır.',
    },
    {
      id: 'tyt-st-zf-z5',
      difficulty: 'zor',
      subTopicId: 'zarf',
      stem: 'Aşağıdaki cümlelerin hangisinde "nasıl" sözcüğü zarf görevinde kullanılmıştır?',
      options: [
        'Bize nasıl bir gelecek bırakacağımızı hiç düşündün mü?',
        'Bu karmaşık problemi kısa sürede nasıl çözdün?',
        'Nasıl bir kitap aradığınızı görevliye söyleyebilirsiniz.',
        'Nasıl bir insan olduğunu zamanla herkes anlayacaktır.',
        'Mağazadan nasıl bir elbise alacağına karar veremedi.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "nasıl çözdün" ifadesinde "nasıl" fiili sorduğu için soru zarfıdır. A, C, D, E’de isimleri ("gelecek, kitap, insan, elbise") belirttiği için soru sıfatıdır.',
    },

    // =========================================================
    // 5. EDAT - BAĞLAÇ - ÜNLEM (5 Kolay, 5 Orta, 5 Zor = 15 Soru)
    // =========================================================
    {
      id: 'tyt-db-k6',
      difficulty: 'kolay',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde "ile" sözcüğü bağlaç görevinde kullanılmıştır?',
      options: [
        'Kalemle defteri masanın üzerine düzenli bir şekilde koydu.',
        'Trenle yaptığımız yolculuk boyunca manzarayı izledik.',
        'Büyük bir heyecanla sınav sonuçlarının açıklanmasını bekledi.',
        'Arkadaşıyla birlikte okul kütüphanesinde araştırma yaptı.',
        'Yaptığı resimlerle herkesin beğenisini kazanmayı başardı.',
      ],
      correctIndex: 0,
      explanation:
        '"İle" yerine "ve" getirilebiliyorsa bağlaçtır. A’da "kalem ve defteri" denebildiği için bağlaçtır; diğerlerinde araç, durum veya birliktelik katan edattır.',
    },
    {
      id: 'tyt-st-eb-k2',
      difficulty: 'kolay',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde "için" edatı cümleye "amaç" anlamı katmıştır?',
      options: [
        'Hava çok soğuk olduğu için dışarı çıkmadık.',
        'Sınavda başarılı olmak için her gün düzenli çalışıyor.',
        'Bu güzel hediyen için sana çok teşekkür ederim.',
        'Senin için bu kitabı kütüphaneden ayırttım.',
        'Saatlerce yürüdüğümüz için ayaklarımız çok ağrıdı.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "başarılı olmak amacıyla" anlamı vardır; A ve E’de neden-sonuç, C’de karşılık/neden, D’de özgülük anlamı taşır.',
    },
    {
      id: 'tyt-st-eb-k3',
      difficulty: 'kolay',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde ünlem kullanılmıştır?',
      options: [
        'Eyvah, otobüsü kaçırdığımız için toplantıya geç kalacağız!',
        'Bahçedeki yaşlı ağaçların gölgesinde çay içtik.',
        'Yarınki gezi için gerekli tüm hazırlıkları tamamladık.',
        'Sabahın erken saatlerinde kuş sesleriyle uyandım.',
        'Kitabın son sayfasını da okuyup rafa kaldırdım.',
      ],
      correctIndex: 0,
      explanation:
        'A’daki "eyvah" sözcüğü korku, telaş ve şaşkınlık bildiren bir ünlemdir.',
    },
    {
      id: 'tyt-st-eb-k4',
      difficulty: 'kolay',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde bağlaç kullanılmamıştır?',
      options: [
        'Sinemaya gidecektik ama yağmur planımızı bozdu.',
        'Sen de bizimle gelirsen gezi daha eğlenceli olur.',
        'Kitapları ve defterleri sıranın üzerine düzenli dizdi.',
        'Çünkü bu konuda kimsenin görüşünü almamıştı.',
        'Sabah erkenden kalkıp sahil boyunca tempolu yürüdü.',
      ],
      correctIndex: 4,
      explanation:
        'A’da "ama", B’de "de", C’de "ve", D’de "çünkü" bağlaçtır. E’de bağlaç yoktur.',
    },
    {
      id: 'tyt-st-eb-k5',
      difficulty: 'kolay',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde "gibi" edatı cümleye "olasılık / tahmin" anlamı katmıştır?',
      options: [
        'Pamuk gibi yumuşacık bulutlar gökyüzünü süslüyordu.',
        'Bulutlar toplandı, birazdan yağmur yağacak gibi.',
        'Zil çalar çalmaz öğrenciler ok gibi yerlerinden fırladı.',
        'Eski arkadaşım eskisi gibi çok neşeli görünüyordu.',
        'Aslan gibi cesur bir kalbe sahipti genç sporcu.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "yağmur yağacak gibi" ifadesi cümleye olasılık/tahmin anlamı katmıştır; diğerlerinde benzetme veya eşitlik ilgisi kurar.',
    },
    {
      id: 'tyt-db-o11',
      difficulty: 'orta',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde "yalnız" sözcüğü edat (ilgeç) görevinde kullanılmıştır?',
      options: [
        'Yalnız insanlar kalabalıklar içinde bile kendini boşlukta hisseder.',
        'Bu akşam evde yalnız kalıp biraz dinlenmek istiyorum.',
        'Seninle dışarı çıkarım, yalnız hava kararmadan dönelim.',
        'Bu karmaşık problemi sınıfta yalnız sen çözebilirsin.',
        'Yalnızlık duygusu şairin son dönem şiirlerinde belirgindir.',
      ],
      correctIndex: 3,
      explanation:
        '"Yalnız" sözcüğü "sadece" anlamında kullanıldığında edattır. D’de "sadece sen" anlamında edattır; A’da sıfat, B’de zarf, C’de bağlaç ("ama"), E’de isimdir.',
    },
    {
      id: 'tyt-st-eb-o2',
      difficulty: 'orta',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde "ancak" sözcüğü bağlaç görevinde kullanılmıştır?',
      options: [
        'Bu zorlu işi ancak deneyimli bir ekip başarabilir.',
        'Elindeki malzemelerle ancak iki masa yapabildi.',
        'Yola erken çıktık ancak trafik nedeniyle geciktik.',
        'Köye akşamüstü ancak varabildik.',
        'Bu kadar parayla ancak küçük bir hediye alınabilir.',
      ],
      correctIndex: 2,
      explanation:
        'C’de "ancak" sözcüğü "ama, fakat" anlamında iki cümleyi birbirine bağladığı için bağlaçtır; diğerlerinde "sadece, en fazla, güçlükle" anlamında edat veya zarftır.',
    },
    {
      id: 'tyt-st-eb-o3',
      difficulty: 'orta',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde "göre" edatı cümleye "karşılaştırma" anlamı katmıştır?',
      options: [
        'Bana göre bu roman yazarın en başarılı eseridir.',
        'Hava durumuna göre hafta sonu pikniğe gideceğiz.',
        'Bu sınıf geçen yılki sınıfa göre çok daha çalışkan.',
        'Tam bize göre bir tatil yeri bulduğumuza sevindik.',
        'Yönetmeliğe göre başvuruların cuma günü bitmesi gerekiyor.',
      ],
      correctIndex: 2,
      explanation:
        'C’de bu sınıf ile geçen yılki sınıf çalışkanlık bakımından karşılaştırılmıştır; A’da görecelik, B ve E’de dayanak, D’de uygunluk anlamı vardır.',
    },
    {
      id: 'tyt-st-eb-o4',
      difficulty: 'orta',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde aslen ünlem olmadığı hâlde vurgu ve tonlamayla ünlem görevi kazanmış bir sözcük vardır?',
      options: [
        'Ah, keşke o güzel günlere geri dönebilseydik!',
        'Dikkat, zemin yeni silindiği için kaygan olabilir!',
        'Tüh, anahtarları yine evin içinde unutmuşum!',
        'Vah vah, küçük kedi soğukta üşümüş olmalı!',
        'Hey, masadaki kitabını almayı unuttun!',
      ],
      correctIndex: 1,
      explanation:
        '"Dikkat" aslen bir isimdir ancak B cümlesinde seslenme/uyarı amacıyla ünlem görevinde kullanılmıştır. Diğer seçeneklerdeki "ah, tüh, vah vah, hey" asıl ünlemlerdir.',
    },
    {
      id: 'tyt-st-eb-o5',
      difficulty: 'orta',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde bağlaç, eş görevli sözcükleri değil, iki farklı cümleyi birbirine bağlamıştır?',
      options: [
        'Masadaki kalemleri ve defterleri çantasına yerleştirdi.',
        'Hem kitap okumayı hem de müzik dinlemeyi çok severdi.',
        'Ne seni ne de kardeşini bu konuda üzmeyi isterim.',
        'Çok çalıştı fakat istediği sonucu elde edemedi.',
        'Sabah veya öğleden sonra kütüphanede buluşabiliriz.',
      ],
      correctIndex: 3,
      explanation:
        'D’de "fakat" bağlacı "Çok çalıştı" ve "istediği sonucu elde edemedi" şeklinde iki ayrı yüklemli cümleyi birbirine bağlamıştır.',
    },
    {
      id: 'tyt-db-z8',
      difficulty: 'zor',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde "doğru" sözcüğü edat (ilgeç) görevinde kullanılmıştır?',
      options: [
        'Zor zamanlarda bile doğru sözden şaşmamak gerekir.',
        'Sorduğum soruyu hiç tereddüt etmeden doğru yanıtladı.',
        'Akşama doğru sahilden esen rüzgâr serinlemeye başladı.',
        'Her zaman doğruyu savunan cesur bir duruş sergiledi.',
        'Söylediklerinin doğru çıkması hepimizi çok rahatlattı.',
      ],
      correctIndex: 2,
      explanation:
        '"-e doğru" yönelme/zaman ilgisi kurduğunda edat öbeği oluşturur. C’de "akşama doğru" zaman yaklaşıklığı bildiren edattır (A’da sıfat, B ve E’de zarf, D’de isim).',
    },
    {
      id: 'tyt-st-eb-z2',
      difficulty: 'zor',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde hem edat hem de bağlaç bir arada kullanılmıştır?',
      options: [
        'Senin gibi çalışkan ve azimli bir arkadaşla gurur duyuyorum.',
        'Yağmur yağdığı için evden şemsiyesiz çıkamadık.',
        'Kalemini masada bırakmış ama defterini yanına almış.',
        'Bu işi tamamlamak üzere sabah erkenden yola koyulduk.',
        'Sadece görevini yapmakla yetinir, kimseden övgü beklemezdi.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "gibi" (ve "arkadaşla"daki "-la") edat, "ve" ise bağlaçtır; dolayısıyla iki tür aynı cümlede yer almıştır.',
    },
    {
      id: 'tyt-st-eb-z3',
      difficulty: 'zor',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde "karşı" sözcüğü edat görevinde kullanılmıştır?',
      options: [
        'Karşı binanın balkonunda rengârenk çiçekler vardı.',
        'Sabaha karşı başlayan fırtına çatılarda hasara yol açtı.',
        'Söylenen haksız sözlere hiç çekinmeden karşı çıktı.',
        'Karşıya geçmek için yaya geçidinin yeşil ışığını bekledik.',
        'Karşımızdaki tepenin ardında güneş yavaşça batıyordu.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "sabaha karşı" öbeğindeki "-e karşı" edattır. A’da sıfat, C’de birleşik fiil/zarf ögesi, D ve E’de isim görevindedir.',
    },
    {
      id: 'tyt-st-eb-z4',
      difficulty: 'zor',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde "ki" bağlacı cümleye "kuşku / merak / endişe" anlamı katmıştır?',
      options: [
        'Beni dikkatle dinledi ki hata yapmasın.',
        'Acaba bu saatte beni neden arıyor ki?',
        'Sen ki en zor günlerimde hep yanımdaydın.',
        'Öyle hızlı koştu ki kimse ona yetişemedi.',
        'Yazmayı çok seviyor ki her gün günlük tutuyor.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "ki" bağlacı soru cümlesinin sonuna gelerek cümleye merak/kuşku anlamı katmıştır (A amaç, C pekiştirme, D sonuç, E neden anlamı taşır).',
    },
    {
      id: 'tyt-st-eb-z5',
      difficulty: 'zor',
      subTopicId: 'edat-baglac-unlem',
      stem: 'Aşağıdaki cümlelerin hangisinde "değil" edatı iki ögeyi birbirine bağlayan bir karşıtlık bağı kurmuştur?',
      options: [
        'Bugün hava dışarı çıkmak için pek uygun değil.',
        'Bu başarı sadece benim değil, bütün ekibin eseridir.',
        'Söylediklerin o kadar da zor şeyler değilmiş.',
        'Böyle davranman hiç de doğru değil bence.',
        'Yarınki toplantıya katılacak kişiler arasında o da yoktu.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "sadece benim değil, bütün ekibin" yapısında "değil" edatı olumsuzlama yoluyla iki tamlayanı karşıtlık içinde birbirine bağlamıştır.',
    },

    // =========================================================
    // 6. FİİL VE FİİLDE ÇATI (5 Kolay, 5 Orta, 5 Zor = 15 Soru)
    // =========================================================
    {
      id: 'tyt-db-k3',
      difficulty: 'kolay',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinde fiil, dilek (tasarlama) kiplerinden biriyle çekimlenmiştir?',
      options: [
        'Öğrenciler her sabah okul bahçesinde toplanıyor.',
        'Bu ödevi akşama kadar mutlaka bitirmelisin.',
        'Geçen hafta yeni bir roman okumaya başladım.',
        'Yarın arkadaşlarla müzeyi ziyaret edeceğiz.',
        'Kardeşim her gün düzenli olarak kitap okur.',
      ],
      correctIndex: 1,
      explanation:
        '"Bitirmelisin" fiili "-meli/-malı" gereklilik kipiyle (dilek kiplerinden biriyle) çekimlenmiştir. Diğer seçenekler haber (bildirme) kipleriyledir.',
    },
    {
      id: 'tyt-db-k9',
      difficulty: 'kolay',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinin yüklemi öznesine göre edilgen çatılıdır?',
      options: [
        'Öğretmen sınav kâğıtlarını dikkatle okudu.',
        'Bahçedeki kurumuş dallar görevlilerce budandı.',
        'Çocuklar okul bahçesinde sevinçle koşuşturdu.',
        'Kardeşim aynanın karşısında saçlarını taradı.',
        'İki eski arkadaş yıllar sonra sahilde kucaklaştı.',
      ],
      correctIndex: 1,
      explanation:
        '"Budandı" fiili "-n" edilgenlik ekini almıştır ve işi yapan gerçek özne belli değildir ("kurumuş dallar" sözde öznedir). Bu nedenle edilgendir.',
    },
    {
      id: 'tyt-db-k10',
      difficulty: 'kolay',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinde isim-fiil (ad-eylem) kullanılmıştır?',
      options: [
        'Koşan sporcular bitiş çizgisine hızla yaklaştı.',
        'Kitap okumak insanın kelime dağarcığını geliştirir.',
        'Eve gelir gelmez ellerini yıkayıp masaya oturdu.',
        'Solmuş yapraklar rüzgârın etkisiyle yere döküldü.',
        'Gülerek anlattığı hikâye herkesi neşelendirdi.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "okumak" sözcüğü "-mak" isim-fiil ekini alarak cümlede isim-fiil görevinde kullanılmıştır.',
    },
    {
      id: 'tyt-db-k11',
      difficulty: 'kolay',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinde birleşik yapılı bir fiil vardır?',
      options: [
        'Sabahki yürüyüşten sonra biraz dinlendi.',
        'Yaşlı adam ağır adımlarla merdivenleri çıktı.',
        'Zor bir durumla karşılaşınca hemen yardım etti.',
        'Bahçedeki güller ilkbaharla birlikte açtı.',
        'Akşam yemeğinden sonra salonda oturduk.',
      ],
      correctIndex: 2,
      explanation:
        'C’de "yardım etti" isim + yardımcı fiil ("etmek") yoluyla kurulmuş birleşik yapılı bir fiildir.',
    },
    {
      id: 'tyt-db-k15',
      difficulty: 'kolay',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinde zarf-fiil (bağ-fiil) kullanılmıştır?',
      options: [
        'Görülecek yerlerin listesini önceden hazırladı.',
        'Okula giderken yolda eski bir arkadaşıyla karşılaştı.',
        'Yazmayı çok sevdiği için sürekli deneme kaleme alırdı.',
        'Kırılan vazoyu masanın üzerinden dikkatlice kaldırdı.',
        'Anlattığı olayların gerçekliğini kimse sorgulamadı.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "giderken" sözcüğü "-ken" zarf-fiil ekini alarak "karşılaştı" fiilini zaman yönünden nitelemiştir.',
    },
    {
      id: 'tyt-st-fc-o1',
      difficulty: 'orta',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinin yüklemi birleşik zamanlı (çekimli) bir fiildir?',
      options: [
        'Her akşam yatmadan önce mutlaka yirmi sayfa kitap okur.',
        'Çocukluğumuzda bu sokakta sabahlara kadar oynardık.',
        'Yarınki gezi için okulun önünde erken saatte buluşacağız.',
        'Öğretmen tahtaya yazdığı soruyu öğrencilere tekrar okudu.',
        'Bu projeyi zamanında teslim etmek için çok çalışmalıyız.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "oynardık" (oyna-r-dı-k) geniş zamanın hikâyesiyle çekimlenmiş, iki kip eki alan birleşik zamanlı bir fiildir.',
    },
    {
      id: 'tyt-st-fc-o2',
      difficulty: 'orta',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinin yüklemi öznesine göre dönüşlü çatılıdır?',
      options: [
        'Bayram sabahı çocuklar en güzel kıyafetlerini giyindi.',
        'Bütün sokaklar şenlik için renkli bayraklarla süslendi.',
        'Kayıp dosyalar görevliler tarafından arşivde bulundu.',
        'Sınav sonuçları okul panosuna sabah erkenden asıldı.',
        'Bahçedeki kurumuş otlar belediye ekiplerince temizlendi.',
      ],
      correctIndex: 0,
      explanation:
        'A’da "giyindi" fiili "-n" dönüşlülük ekini almıştır; "çocuklar" gerçek öznesi hem işi yapan hem de işten etkilenen olduğu için dönüşlüdür. Diğer seçenekler edilgendir.',
    },
    {
      id: 'tyt-st-fc-o3',
      difficulty: 'orta',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinin yüklemi öznesine göre işteş çatılıdır?',
      options: [
        'Sabah erkenden uyanıp kahvaltısını hazırladı.',
        'İki eski arkadaş uzun bir aradan sonra istasyonda karşılaştı.',
        'Öğrenciler ders zili çalınca sınıflarına doğru yürüdü.',
        'Kütüphanedeki bütün kitaplar yeni raflara taşındı.',
        'Kardeşim aldığı güzel hediyeyi görünce çok sevindi.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "karşılaştı" fiili "-ş" ekini alarak iki öznenin işi karşılıklı yaptığını bildirdiği için işteş çatılıdır.',
    },
    {
      id: 'tyt-st-fc-o4',
      difficulty: 'orta',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinin yüklemi nesnesine göre geçişli bir fiildir?',
      options: [
        'Yorgun yolcu otobüse biner binmez derin bir uykuya daldı.',
        'Kardeşim masadaki kalın romanı bir günde okudu.',
        'Sınıf arkadaşlarıyla bahçede neşeyle gülüştüler.',
        'Küçük bebek annesinin kucağında mışıl mışıl uyudu.',
        'Yaşlı adam ağacın altındaki bankta saatlerce oturdu.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "okudu" fiili "kalın romanı" belirtili nesnesini aldığı ("onu okudu" denebildiği) için geçişli çatılıdır. Diğerleri nesne alamayan geçişsiz fiillerdir.',
    },
    {
      id: 'tyt-st-fc-o5',
      difficulty: 'orta',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinde kip (anlam) kayması vardır?',
      options: [
        'Dün akşam kütüphaneden iki yeni kitap ödünç aldım.',
        'Gelecek hafta sınıfça tarih müzesini geziyoruz.',
        'Bu konuyu anlamak için biraz daha soru çözmelisin.',
        'Az önce bahçeden gelen sesleri hepimiz duyduk.',
        'Öğrenciler teneffüs boyunca bahçede oyun oynadı.',
      ],
      correctIndex: 1,
      explanation:
        'B’de "gelecek hafta" gelecek zaman bildirmesine rağmen yüklem şimdiki zaman kipiyle ("geziyoruz") çekimlenerek gelecek zaman yerine kullanılmıştır.',
    },
    {
      id: 'tyt-db-z1',
      difficulty: 'zor',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinde sıfat-fiil adlaşmıştır?',
      options: [
        'Ağaçtan düşen yaprakları bir araya topladılar.',
        'Tanıdık simaları görünce yüzünde sıcak bir gülümseme belirdi.',
        'Sınava hazırlananlar bu konuda daha planlı hareket etmelidir.',
        'Okunacak kitapların listesini defterinin ilk sayfasına yazdı.',
        'Çalışkan öğrenciler her zaman öğretmenlerinin takdirini kazanır.',
      ],
      correctIndex: 2,
      explanation:
        'C’deki "hazırlananlar" sözcüğü "hazırlanan kişiler" anlamında önündeki isim düştüğü için adlaşmış sıfat-fiil olmuştur.',
    },
    {
      id: 'tyt-db-z3',
      difficulty: 'zor',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinde "-ma / -me" veya "-mak / -mek" ekini alan sözcük fiilimsi özelliğini yitirerek kalıcı ad olmuştur?',
      options: [
        'Sabahları erken kalkmayı artık bir alışkanlık hâline getirdi.',
        'Bu soruyu çözmek için biraz daha dikkatli düşünmelisin.',
        'Masadaki çakmağı kutunun içine koymayı unutma.',
        'Yüzme derslerine katılmak için spor salonuna kayıt yaptırdı.',
        'Konuşma sırasında ses tonunu iyi ayarlamak gerekir.',
      ],
      correctIndex: 2,
      explanation:
        'C’de "çakmağı" (çakmak) sözcüğü bir nesnenin kalıcı adı olmuştur ve olumsuzu ("çakmamak" şeklinde eylem anlamıyla) yapılamaz; dolayısıyla fiilimsi değil kalıcı addır.',
    },
    {
      id: 'tyt-db-z11',
      difficulty: 'zor',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinde ek-fiil (ek-eylem), diğerlerinden farklı bir görevde kullanılmıştır?',
      options: [
        'Çocukken her yaz mutlaka dedemin köyüne giderdik.',
        'O günlerde mahallenin en sakin sokağı bizimkiydi.',
        'Akşama kadar bahçede arkadaşlarıyla oyun oynuyormuş.',
        'Sınavdan önce bütün konuları eksiksiz tekrar edecekti.',
        'Soruları dikkatle okusaydı bu hatayı kesinlikle yapmazdı.',
      ],
      correctIndex: 1,
      explanation:
        'A ("giderdik"), C ("oynuyormuş"), D ("edecekti") ve E ("okusaydı / yapmazdı") seçeneklerinde ek-fiil basit zamanlı fiilleri birleşik zamanlı yapmıştır. B’de ise isim soylu sözcüğü ("bizimkiydi") yüklem yapmıştır.',
    },
    {
      id: 'tyt-db-z14',
      difficulty: 'zor',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinin yüklemi oldurgan çatılı bir fiildir?',
      options: [
        'Öğretmen, öğrencilere uzun bir şiir metnini okuttu.',
        'Şiddetli rüzgâr ağaçtaki olgun meyveleri yere düşürdü.',
        'Annesi küçük çocuğa akşam sütünü zorla içirdi.',
        'Usta, bozulan eski duvar saatini kısa sürede onarttı.',
        'Yazar, yeni romanını geçen ay okuyucularına tanıttı.',
      ],
      correctIndex: 1,
      explanation:
        'Geçişsiz bir fiilin "-r, -t, -tır" ekleriyle geçişli hâle getirilmesine oldurgan çatı denir. "Düşmek" geçişsizdir; "-ür" ekiyle "düşürdü" biçiminde geçişli yapılarak oldurgan olmuştur. Diğer seçeneklerdeki yüklemler (okuttu, içirdi, onarttı, tanıttı) ettirgendir.',
    },
    {
      id: 'tyt-st-fc-z5',
      difficulty: 'zor',
      subTopicId: 'fiil-cati',
      stem: 'Aşağıdaki cümlelerin hangisinde yüklem çatı bakımından incelenemez (çatı özelliği aranmaz)?',
      options: [
        'Sonbahar gelince parktaki bütün ağaçlar yapraklarını döktü.',
        'Masanın üzerinde duran eski albüm yıllardır açılmamıştı.',
        'Bu kasabanın en dikkat çekici özelliği sakinliği ve doğasıdır.',
        'Öğrenciler tören alanında büyük bir coşkuyla toplandı.',
        'Uzun bir bekleyişin ardından beklenen haber sonunda geldi.',
      ],
      correctIndex: 2,
      explanation:
        'Fiilde çatı yalnızca yüklemi fiil olan cümlelerde aranır. C seçeneğinin yüklemi ("sakinliği ve doğasıdır") isim tamlaması olduğu için bu cümlede çatı özelliği aranmaz.',
    },
    ...SOZCUK_TURLERI_EXTRA_1,
    ...SOZCUK_TURLERI_EXTRA_2,
  ],
};
