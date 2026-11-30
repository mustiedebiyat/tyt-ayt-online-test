import type { Question } from '../types/quiz';

export const SOZCUK_TURLERI_EXTRA_2: Question[] = [
  // =========================================================
  // 4. ZARF (Ek 5 Kolay, 5 Orta, 5 Zor = +15 Soru -> Toplam 30)
  // =========================================================
  {
    id: 'tyt-st-zf-k6',
    difficulty: 'kolay',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde durum zarfı kullanılmamıştır?',
    options: [
      'Öğretmen, yeni konuyu sınıfa açıkça anlattı.',
      'Yaşlı adam bastonuna yaslanarak yavaşça yürüdü.',
      'Kardeşim soruları dikkatlice okuyup işaretledi.',
      'Yarın sabah erken saatte müzeye gideceğiz.',
      'Çocuklar bahçede neşeyle koşup oynuyordu.',
    ],
    correctIndex: 3,
    explanation:
      'D’deki "yarın sabah" ve "erken saatte" ifadeleri zaman bildirdiği için zaman zarfıdır; durum zarfı yoktur.',
  },
  {
    id: 'tyt-st-zf-k7',
    difficulty: 'kolay',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde "ne zaman" sorusunun yanıtı olan bir zaman zarfı vardır?',
    options: [
      'Yazar, romanını akıcı bir dille kaleme almış.',
      'Bugün kütüphanede arkadaşlarımla buluşacağım.',
      'Çocuklar sınıfa sessizce girip sıralarına oturdu.',
      'Hava soğuyunca dışarıdaki saksıları içeri aldık.',
      'Bu konuyu anlamak için oldukça fazla çalıştım.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "buluşacağım" fiiline "Ne zaman?" sorusunu sorduğumuzda "bugün" yanıtını alırız; dolayısıyla zaman zarfıdır.',
  },
  {
    id: 'tyt-st-zf-k8',
    difficulty: 'kolay',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde miktar (azlık-çokluk) zarfı kullanılmamıştır?',
    options: [
      'Dün akşamki konserde salon oldukça kalabalıktı.',
      'Sınavdan önce biraz dinlenmek zihnini açacaktır.',
      'Bu yıl geçen yıldan daha fazla kitap okudum.',
      'Pek güzel bir sabaha uyanıp balkona çıktık.',
      'Misafirler salonun ortasındaki masaya oturdu.',
    ],
    correctIndex: 4,
    explanation:
      'E cümlesinde herhangi bir miktar veya derece belirten zarf yoktur.',
  },
  {
    id: 'tyt-st-zf-k9',
    difficulty: 'kolay',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde yer-yön bildiren sözcük ek almadığı için zarf görevindedir?',
    options: [
      'Aşağıya inip postacının getirdiği mektubu aldı.',
      'İçerisi havasız kalınca bütün pencereleri açtık.',
      'Dışarıdaki gürültü nedeniyle derse odaklanamadık.',
      'Kardeşim soğuk havada üşümemek için hemen içeri girdi.',
      'Yukarıdan düşen yapraklar bahçenin zeminini kapladı.',
    ],
    correctIndex: 3,
    explanation:
      'D’deki "içeri" sözcüğü ek almadan "girdi" fiilini yön bakımından belirttiği için yer-yön zarfıdır.',
  },
  {
    id: 'tyt-st-zf-k10',
    difficulty: 'kolay',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde soru anlamı bir soru zarfıyla sağlanmıştır?',
    options: [
      'Bu güzel kitabı sana kim tavsiye etti?',
      'Yarınki tiyatro oyununa saat kaçta gidiyoruz?',
      'Sınav sonuçları ne zaman açıklanacakmış?',
      'Masadaki defterlerden hangisini ödünç aldın?',
      'Bu akşam yemekte ne yemeyi tercih edersin?',
    ],
    correctIndex: 2,
    explanation:
      'C’deki "ne zaman" ifadesi fiilin gerçekleşme zamanını sorduğu için soru zarfıdır.',
  },
  {
    id: 'tyt-st-zf-o6',
    difficulty: 'orta',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde kesinlik anlamı taşıyan bir zarf kullanılmıştır?',
    options: [
      'Belki yarın öğleden sonra seni görmeye gelebilirim.',
      'Bu yılki yarışmada mutlaka dereceye gireceğim.',
      'Galiba anahtarları arabanın içinde unutmuşum.',
      'Hava açarsa akşama doğru yürüyüşe çıkabiliriz.',
      'Ara sıra eski fotoğraflara bakıp o günleri anarım.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "mutlaka" sözcüğü eyleme kesinlik anlamı katan zarftır. A ve C’de olasılık, E’de yineleme/sıklık zarfı vardır.',
  },
  {
    id: 'tyt-st-zf-o7',
    difficulty: 'orta',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde miktar zarfı bir başka zarfı derecelendirmiştir?',
    options: [
      'Çok çalışkan bir öğrenci olduğu için hemen fark edildi.',
      'Oldukça hızlı koşarak yarışı birinci tamamladı.',
      'Masadaki büyük vazoyu dikkatlice yerine koydu.',
      'En güzel şiirlerini gençlik yıllarında yazmıştı.',
      'Bu akşam yemekte çok lezzetli yemekler vardı.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "hızlı" durum zarfıdır; önündeki "oldukça" miktar zarfı, "hızlı" zarfını derecelendirmiştir. A, D ve E’de miktar zarfı sıfatı derecelendirir.',
  },
  {
    id: 'tyt-st-zf-o8',
    difficulty: 'orta',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde "soğuk" sözcüğü zarf görevinde kullanılmıştır?',
    options: [
      'Soğuk havalarda kalın giysiler giymeye özen gösterir.',
      'Bardağın içindeki soğuk suyu bir yudumda içti.',
      'Uzun süredir görüşemediğimiz komşumuz bize biraz soğuk davrandı.',
      'Kışın soğuğu bu bölgede aralık ayından itibaren hissedilir.',
      'Soğuk bir rüzgâr pencerenin aralığından içeri sızıyordu.',
    ],
    correctIndex: 2,
    explanation:
      'C’de "soğuk" sözcüğü "davrandı" fiilini durum bakımından ("nasıl davrandı?") belirttiği için durum zarfıdır.',
  },
  {
    id: 'tyt-st-zf-o9',
    difficulty: 'orta',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde "gündüz" veya "gece" sözcüğü zaman zarfı görevinde değildir?',
    options: [
      'Gece yıldızları izlemek için balkona çıktık.',
      'Gündüz ders çalışıp akşamları kitap okumayı severdi.',
      'Gece, şairlerin dizelerinde huzuru simgeleyen bir kavramdır.',
      'Dün gece yağmur hiç durmadan sabaha kadar yağdı.',
      'Yarın gündüz kütüphanede buluşup proje üzerinde çalışacağız.',
    ],
    correctIndex: 2,
    explanation:
      'C’de "Gece" sözcüğü eylemin zamanını belirtmemekte, bir kavramın adı olarak cümlenin öznesi (isim) görevini üstlenmektedir.',
  },
  {
    id: 'tyt-st-zf-o10',
    difficulty: 'orta',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde yineleme (tekrar) anlamı taşıyan bir zarf vardır?',
    options: [
      'Bu hatayı bir daha yapmamaya özen göstermelisin.',
      'Sınavdan önce bütün konuları hızlıca gözden geçirdi.',
      'Aşağı inip bahçedeki kapıyı kapattı.',
      'Çok güzel bir manzaraya karşı kahvemizi içtik.',
      'Dışarıda yoğun bir kar yağışı başlamıştı.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "bir daha" söz öbeği eyleme yineleme (tekrar) anlamı katan zarftır.',
  },
  {
    id: 'tyt-st-zf-z6',
    difficulty: 'zor',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde "ne" sözcüğü "niçin / neden" anlamında soru zarfı olarak kullanılmıştır?',
    options: [
      'Sana bu güzel hediyeyi ne zaman verdi?',
      'Akşama kadar burada oturup ne ağlıyorsun?',
      'Doğum gününde arkadaşlarına ne alacaksın?',
      'Ne gün tatil için yola çıkmayı planlıyorsunuz?',
      'Ne güzel bir bahar sabahına uyandık bugün!',
    ],
    correctIndex: 1,
    explanation:
      'B’de "ne ağlıyorsun?" ifadesindeki "ne" sözcüğü "neden, niçin ağlıyorsun?" anlamında soru zarfıdır. C’de zamir, D’de sıfat, E’de derecelendirme zarfıdır (ama soru değil ünlem anlamındadır).',
  },
  {
    id: 'tyt-st-zf-z7',
    difficulty: 'zor',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde bir edat öbeği cümlede durum zarfı (zarf tümleci) görevinde kullanılmıştır?',
    options: [
      'Sabaha kadar ders çalışıp eksiklerini tamamladı.',
      'Çocuklar zil çalınca rüzgâr gibi bahçeye koştu.',
      'Senin için bu kitabı kütüphaneden ayırttım.',
      'Bana göre bu roman yazarın en başarılı eseridir.',
      'Köye kadar yürüyerek güzel manzarayı izledik.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "rüzgâr gibi" edat öbeği "koştu" fiiline "nasıl koştu?" sorusuyla yanıt verdiği için durum zarfı görevindedir.',
  },
  {
    id: 'tyt-st-zf-z8',
    difficulty: 'zor',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde "en" üstünlük zarfı bir adlaşmış sıfatın veya sıfatın değil, doğrudan bir zarfın derecesini artırmıştır?',
    options: [
      'Sınıfın en çalışkan öğrencisi ödülünü aldı.',
      'Bu yarışmada parkuru en hızlı koşan sporcu birinci oldu.',
      'Kitaplıktaki en kalın romanı okumaya karar verdim.',
      'Bahçedeki en güzel gülleri misafirler için topladık.',
      'Şehrin en eski binası geçen yıl restore edildi.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "hızlı" sözcüğü "koşan" fiilimsisini belirten durum zarfıdır; başındaki "en" zarfı da bu zarfı derecelendirmiştir. Diğerlerinde sıfatı derecelendirir.',
  },
  {
    id: 'tyt-st-zf-z9',
    difficulty: 'zor',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde "yaklaşık / hemen hemen" anlamı katan bir zarf vardır?',
    options: [
      'Bu yolculuk neredeyse beş saat sürdü.',
      'Sabah erkenden kalkıp yürüyüşe çıktık.',
      'Kesinlikle bu toplantıya zamanında katılmalısın.',
      'Çocuklar odada sessizce resim çiziyordu.',
      'Dün akşamki konseri büyük bir ilgiyle izledik.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "neredeyse" sözcüğü cümleye yaklaşıklık anlamı katan zarftır.',
  },
  {
    id: 'tyt-st-zf-z10',
    difficulty: 'zor',
    subTopicId: 'zarf',
    stem: 'Aşağıdaki cümlelerin hangisinde aynı cümle içinde hem zaman zarfı hem de durum zarfı kullanılmıştır?',
    options: [
      'Yarın sabah erken saatte havaalanına gideceğiz.',
      'Dün akşam kardeşim ödevlerini dikkatlice tamamladı.',
      'Çocuklar bahçede neşeyle top oynuyordu.',
      'Bugün hava düne göre biraz daha serin.',
      'Misafirler salona girince hepimiz ayağa kalktık.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "Dün akşam" zaman zarfı, "dikkatlice" ise "tamamladı" fiilini niteleyen durum zarfıdır.',
  },

  // =========================================================
  // 5. EDAT - BAĞLAÇ - ÜNLEM (Ek 5 Kolay, 5 Orta, 5 Zor = +15 Soru -> Toplam 30)
  // =========================================================
  {
    id: 'tyt-st-eb-k6',
    difficulty: 'kolay',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde "kadar" edatı cümleye "karşılaştırma / eşitlik" anlamı katmıştır?',
    options: [
      'Akşama kadar kütüphanede ders çalıştık.',
      'Senin kadar düzenli not tutan bir öğrenci görmedim.',
      'İstasyona kadar yürüyüp orada biraz bekledik.',
      'Bu çanta yaklaşık on kilogram kadar geliyor.',
      'Sabaha kadar yağan yağmur toprağı yumuşattı.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "senin kadar" ifadesiyle iki kişinin düzenli not tutması karşılaştırılmıştır.',
  },
  {
    id: 'tyt-st-eb-k7',
    difficulty: 'kolay',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde "ama" bağlacı cümleye "koşul" anlamı katmıştır?',
    options: [
      'Çok çalıştı ama istediği sonucu alamadı.',
      'Sinemaya gidebilirsin ama ödevlerini bitirdikten sonra.',
      'Hava soğuktu ama yürüyüş yapmak yine de güzeldi.',
      'Kitabı eline aldı ama sadece birkaç sayfa okuyabildi.',
      'Seni aradım ama telefonuna ulaşamadım.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "ödevlerini bitirdikten sonra" koşulunu bağlayarak cümleye şart anlamı katmıştır; diğerlerinde karşıtlık bildirir.',
  },
  {
    id: 'tyt-st-eb-k8',
    difficulty: 'kolay',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde seslenme ünlemi kullanılmıştır?',
    options: [
      'Of, bu sıcak havada yürümek gerçekten çok yorucu!',
      'Ey Türk gençliği, birinci vazifen bağımsızlığı korumaktır!',
      'Aaa, sen de mi bu toplantıya katılacaktın!',
      'Oh, nihayet bütün ödevlerimi vaktinde bitirdim!',
      'Vah vah, zavallı kedi soğukta kalmış!',
    ],
    correctIndex: 1,
    explanation:
      'B’deki "Ey" sözcüğü doğrudan seslenme (hitap) bildiren bir ünlemdir.',
  },
  {
    id: 'tyt-st-eb-k9',
    difficulty: 'kolay',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde "ile" (-le / -la) sözcüğü cümleye "araç" anlamı katan bir edattır?',
    options: [
      'Kardeşimle birlikte hafta sonu müzeyi gezdik.',
      'Büyük bir heyecanla sınav sonuçlarını bekledik.',
      'Tahtaya renkli tebeşirle güzel bir harita çizdi.',
      'Defterle kitabı masanın üzerine yerleştirdi.',
      'Yağmurun başlamasıyla sokaklar bir anda boşaldı.',
    ],
    correctIndex: 2,
    explanation:
      'C’de "tebeşirle" ("Neyle çizdi?") araç bildiren edattır. A’da birliktelik, B’de durum, D’de bağlaç, E’de zaman/neden anlamı vardır.',
  },
  {
    id: 'tyt-st-eb-k10',
    difficulty: 'kolay',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde "ne ... ne" bağlacı cümleye olumsuzluk anlamı katmıştır?',
    options: [
      'Hem kitabını okudu hem de önemli yerlerin altını çizdi.',
      'Ne aradı ne de bir haber gönderdi bunca zaman.',
      'İster yarın gel ister hafta sonu uğra bize.',
      'Ya bu işi vaktinde bitirirsin ya da yardım istersin.',
      'Gerek öğretmenler gerek öğrenciler törene eksiksiz katıldı.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "ne ... ne" bağlacı olumlu görünen yükleme ("aradı / gönderdi") olumsuzluk ("aramadı ve göndermedi") anlamı katmıştır.',
  },
  {
    id: 'tyt-st-eb-o6',
    difficulty: 'orta',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde "diye" sözcüğü edat görevinde kullanılmıştır?',
    options: [
      'Seni çok özledik diye hafta sonu ziyarete geldik.',
      'Arkadaşım "Yarın görüşürüz." diye seslenerek ayrıldı.',
      'Bu kitabı mutlaka oku diye sana ödünç verdim.',
      'Öğretmen sınıfa girince "Herkes yerine otursun." diye uyardı.',
      'Cevapları kontrol etmeden kâğıdı teslim etme diye tembihledi.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "diye" sözcüğü "için" anlamında neden ilgisi kuran bir edat görevindedir (diğer seçeneklerde aktarma/amaç cümlelerini bağlama işlevindedir; özellikle A’da doğrudan "-diği için" anlamlı edattır).',
  },
  {
    id: 'tyt-st-eb-o7',
    difficulty: 'orta',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde "üzere" edatı cümleye "koşul / şart" anlamı katmıştır?',
    options: [
      'Treni yakalamak üzere hızlı adımlarla istasyona yürüdük.',
      'Yarın sabah geri getirmek üzere kitabımı alabilirsin.',
      'Konser birazdan başlamak üzere, yerlerimize geçelim.',
      'Yazar yeni romanını tamamlamak üzere masasına oturdu.',
      'Güneş batmak üzere olduğu için hava serinlemeye başladı.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "geri getirmek koşuluyla" anlamında şart ilişkisi kurmuştur. A ve D’de amaç, C ve E’de yaklaşıklık anlamı vardır.',
  },
  {
    id: 'tyt-st-eb-o8',
    difficulty: 'orta',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde "de / da" bağlacı cümleye "küçümseme / sitem / yakınma" değil, "eşitlik / ortaklık (dahi)" anlamı katmıştır?',
    options: [
      'Sınava hiç çalışmamış da yüksek not bekliyor!',
      'Bu projede senin kadar Ayşe de büyük emek harcadı.',
      'Sanki sen bu işi çok iyi biliyorsun da konuşuyorsun!',
      'O kadar tembihledim de yine anahtarları evde unutmuş.',
      'Bize haber vermeden gitmiş de hiç aramamış.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "Ayşe de" ifadesindeki "de" bağlacı "dahi, aynı şekilde" anlamıyla ortaklık kurmuştur; diğer seçeneklerde sitem/şaşkınlık/yakınma anlamı taşır.',
  },
  {
    id: 'tyt-st-eb-o9',
    difficulty: 'orta',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde edat cümlede zarf görevinde (durum/zaman/sebep bildiren tümleç içinde) kullanılmamıştır?',
    options: [
      'Kuş gibi hafif adımlarla merdivenleri çıktı.',
      'Yağmur yağdığı için pikniğe gidemedik.',
      'Bana göre bu tablo serginin en değerli eseriydi.',
      'Akşama kadar bahçedeki bütün işleri bitirdik.',
      'Büyük bir sabırla soruların tamamını çözdü.',
    ],
    correctIndex: 2,
    explanation:
      'C’de "bana göre" cümle dışı görecelik öbeği (edat öbeği) olarak değerlendirilir, eylemi durum/zaman/sebep bakımından belirten bir zarf tümleci değildir; A, B, D, E’deki edat öbekleri zarf tümlecidir.',
  },
  {
    id: 'tyt-st-eb-o10',
    difficulty: 'orta',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde ünlem, isim çekim eki alarak adlaşmıştır?',
    options: [
      'Eyvah, yine otobüsü kaçırdık!',
      'Mazlumların ahı bir gün elbette yerini bulur.',
      'Vah vah, küçük çocuk bisikletten düşmüş!',
      'Tüh, kalemimi kütüphanede bırakmışım!',
      'Hey, bu tarafa doğru gelir misin?',
    ],
    correctIndex: 1,
    explanation:
      'B’de "ah" ünlemi "-ı" iyelik ekini alarak "ahı" biçiminde isimleşmiştir.',
  },
  {
    id: 'tyt-st-eb-z6',
    difficulty: 'zor',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde "mi" soru edatı cümleye "pekiştirme" anlamı katmıştır?',
    options: [
      'Akşamki toplantıya sen de gelecek misin?',
      'Bahar geldi mi bu yaylalar rengârenk çiçeklerle dolar.',
      'Bize güzel mi güzel bir şehir manzarası çizdi.',
      'Bu zor soruyu kendi başına mı çözdün?',
      'Dışarı çıkmadan önce pencereleri kapattın mı?',
    ],
    correctIndex: 2,
    explanation:
      'C’de "güzel mi güzel" ikilemesinde "mi" edatı sıfatın anlamını pekiştirmiştir (B’de "zaman/koşul" anlamı katar).',
  },
  {
    id: 'tyt-st-eb-z7',
    difficulty: 'zor',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde "başka" sözcüğü edat ("-den başka" öbeği) görevinde kullanılmıştır?',
    options: [
      'Bu konuda başka bir fikrin varsa lütfen paylaş.',
      'Başkalarının eşyalarını izinsiz almamalıyız.',
      'Senden başka kimseye bu sırrı açmadım.',
      'Başka türlü davranmanı senden hiç beklemezdim.',
      'Yarınki gezi için başka bir otobüs ayarlanmış.',
    ],
    correctIndex: 2,
    explanation:
      'C’de "senden başka" ("haricinde, dışında") ayrılma hâl ekiyle kalıplaşarak edat görevi üstlenmiştir (A, D, E sıfat; B adlaşmış sıfat/zamir).',
  },
  {
    id: 'tyt-st-eb-z8',
    difficulty: 'zor',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde "oysa / halbuki" anlamında cümleleri birbirine bağlayan bir bağlaç vardır?',
    options: [
      'Çok çalışmıştı, oysa sınavda heyecanına yenik düştü.',
      'Yağmur yağdığı için maçı başka bir güne ertelediler.',
      'Hem kitap okuyor hem de önemli notlar alıyordu.',
      'Seninle gelirim fakat işlerimi bitirmem lazım.',
      'Ne zaman geleceğini kimseye söylememişti.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "oysa" bağlacı beklentinin tersine gelişen iki cümleyi karşıtlık içinde birbirine bağlamıştır.',
  },
  {
    id: 'tyt-st-eb-z9',
    difficulty: 'zor',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde "sonra" veya "önce" sözcüğü "-den" ekiyle öbekleşerek edat (ilgeç) görevi yapmıştır?',
    options: [
      'Önce ödevlerini bitir, sonra arkadaşlarınla oynarsın.',
      'Toplantıdan sonra bütün ekip yemek için dışarı çıktı.',
      'Sonra konuşuruz bu konuyu, şimdi vaktimiz yok.',
      'Daha önce böyle güzel bir sergi görmemiştim.',
      'Önceki yıl okulumuz il birincisi olmuştu.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "toplantıdan sonra" öbeğindeki "-den sonra" zaman ilgisi kuran bir edattır (A, C, D zarf; E sıfat).',
  },
  {
    id: 'tyt-st-eb-z10',
    difficulty: 'zor',
    subTopicId: 'edat-baglac-unlem',
    stem: 'Aşağıdaki cümlelerin hangisinde hem edat, hem bağlaç hem de ünlem bir arada kullanılmıştır?',
    options: [
      'Eyvah, senin için aldığım kitabı da evde unutmuşum!',
      'Ah, keşke o güzel günleri bir kez daha yaşayabilseydik!',
      'Senin gibi çalışkan ve dürüst bir dostla gurur duyuyorum.',
      'Of, dışarısı o kadar sıcak ki adım atacak hâlim kalmadı!',
      'Hey, bu paketi hemen masanın üzerine bırak!',
    ],
    correctIndex: 0,
    explanation:
      'A’da "eyvah" ünlem, "için" edat, "da" ise bağlaçtır; dolayısıyla üç tür aynı cümlede yer almıştır.',
  },

  // =========================================================
  // 6. FİİL VE FİİLDE ÇATI (Ek 5 Kolay, 5 Orta, 5 Zor = +15 Soru -> Toplam 30)
  // =========================================================
  {
    id: 'tyt-st-fc-k6',
    difficulty: 'kolay',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinde yüklem anlam bakımından "oluş fiili"dir?',
    options: [
      'Öğrenci masadaki kalın kitabı bir günde okudu.',
      'Sonbaharda ağaçların yaprakları yavaş yavaş sarardı.',
      'Kardeşim akşam yemeğinden sonra salonda oturdu.',
      'Misafirler gelir gelmez hepimiz ayağa kalktık.',
      'Öğretmen tahtaya yeni konunun başlığını yazdı.',
    ],
    correctIndex: 1,
    explanation:
      'B’deki "sarardı" fiili öznenin iradesi dışında zamanla kendiliğinden gerçekleşen bir değişimi anlattığı için oluş fiilidir.',
  },
  {
    id: 'tyt-st-fc-k7',
    difficulty: 'kolay',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinde sıfat-fiil (ortaç) kullanılmıştır?',
    options: [
      'Koşarak eve gelen çocuk annesine sarıldı.',
      'Ağaçtan dökülen yaprakları bahçeden topladık.',
      'Sabahları yürüyüş yapmak sağlığa çok iyi gelir.',
      'Eve varınca ellerini yıkayıp masaya oturdu.',
      'Kitap okumayı çocukluğundan beri çok severdi.',
    ],
    correctIndex: 1,
    explanation:
      'B’deki "dökülen" sözcüğü "-en" sıfat-fiil ekini alarak "yaprakları" ismini nitelemiştir.',
  },
  {
    id: 'tyt-st-fc-k8',
    difficulty: 'kolay',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinin yüklemi "istek kipi" ile çekimlenmiştir?',
    options: [
      'Bu akşam erken uyuyup yarın zinde kalkalım.',
      'Ödevlerini vaktinde teslim etmelisin.',
      'Keşke yarın hava güneşli olsa.',
      'Lütfen sınıfta sessizce yerlerinize oturun.',
      'Gelecek hafta hep birlikte müzeyi gezeceğiz.',
    ],
    correctIndex: 0,
    explanation:
      'A’daki "kalkalım" fiili "-a/-e" istek kipi 1. çoğul kişiyle çekimlenmiştir (B gereklilik, C dilek-şart, D emir, E gelecek zaman).',
  },
  {
    id: 'tyt-st-fc-k9',
    difficulty: 'kolay',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinin yüklemi nesnesine göre geçişsizdir?',
    options: [
      'Kardeşim masadaki kalemlerin tamamını kutuya koydu.',
      'Yazar yeni romanını iki yılda tamamladı.',
      'Küçük bebek salondaki koltukta mışıl mışıl uyudu.',
      'Öğretmen sınav kâğıtlarını büyük bir dikkatle inceledi.',
      'Annem misafirler için lezzetli bir börek yaptı.',
    ],
    correctIndex: 2,
    explanation:
      'C’deki "uyudu" fiili nesne alamadığı ("onu uyudu" denemediği) için geçişsizdir. Diğer fiillerin tamamı nesne alabilen geçişli fiillerdir.',
  },
  {
    id: 'tyt-st-fc-k10',
    difficulty: 'kolay',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinin yüklemi öznesine göre etken çatılıdır?',
    options: [
      'Okul bahçesindeki bütün çöpler sabahleyin toplandı.',
      'Sınav sonuçları okulun internet sitesinde duyuruldu.',
      'Kardeşim odasındaki dağınık kitapları özenle düzenledi.',
      'Tarihî köprü belediye ekiplerince baştan sona onarıldı.',
      'Yarışmada dereceye girenlerin isimleri sahnede okundu.',
    ],
    correctIndex: 2,
    explanation:
      'C’de "düzenledi" fiilini yapan gerçek özne ("kardeşim") bellidir ve fiilde edilgenlik eki (-l/-n) yoktur; bu yüzden etken çatılıdır.',
  },
  {
    id: 'tyt-st-fc-o6',
    difficulty: 'orta',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinde kurallı birleşik fiil (yeterlilik, tezlik, yaklaşma, sürerlilik) kullanılmıştır?',
    options: [
      'Bu ağır sandığı tek başıma rahatlıkla taşıyabilirim.',
      'Misafirlerimizi havaalanından alıp otele yerleştirdik.',
      'Zor durumda kalan arkadaşına hemen yardım etti.',
      'Söylenenleri duyunca yüzü birden soldu.',
      'Bütün gün çalıştıktan sonra evde biraz dinlendi.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "taşıyabilirim" fiili "-ebilmek" yeterlilik birleşik fiiliyle kurulmuş kurallı birleşik fiildir.',
  },
  {
    id: 'tyt-st-fc-o7',
    difficulty: 'orta',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinde "-l / -n" eki fiili edilgen değil, dönüşlü yapmıştır?',
    options: [
      'Bütün salon misafirlerin gelişi için özenle süslendi.',
      'Kayıp dosyalar görevliler tarafından arşivde bulundu.',
      'Küçük çocuk yeni oyuncağını görünce çok sevindi.',
      'Yarışmanın kuralları katılımcılara açıkça anlatıldı.',
      'Masadaki bütün tabaklar yemekten sonra yıkandı.',
    ],
    correctIndex: 2,
    explanation:
      'C’de "sevindi" fiilinde işi yapan da ("küçük çocuk") işten etkilenen de aynı gerçek özne olduğu için fiil dönüşlüdür.',
  },
  {
    id: 'tyt-st-fc-o8',
    difficulty: 'orta',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinde "ek-fiil" geniş zaman çekimiyle (gizli veya açık "-dır") bir isim cümlesini yüklem yapmıştır?',
    options: [
      'Çocukken her yaz köydeki dedemin yanına giderdik.',
      'İnsanı geliştiren en önemli etkinlik düzenli okumadır.',
      'Dün akşam televizyonda güzel bir belgesel izlemiş.',
      'Yarınki gezi için okul bahçesinde toplanacaktık.',
      'Soruyu biraz daha dikkatli okusaydın doğru çözerdin.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "okumadır" yüklemi isim-fiile ek-fiilin geniş zamanı ("-dır") getirilerek yüklem yapılmış bir isim cümlesidir.',
  },
  {
    id: 'tyt-st-fc-o9',
    difficulty: 'orta',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinde üç fiilimsi türüne (isim-fiil, sıfat-fiil, zarf-fiil) de örnek vardır?',
    options: [
      'Okuldan çıkıp eve giderken gördüğü kitapçıya uğramayı düşündü.',
      'Sabah erkenden uyanıp kahvaltısını yaptıktan sonra yola çıktı.',
      'Çalışmayı seven insanlar her zaman yeni şeyler öğrenir.',
      'Koşarak yanımıza gelen çocuk bize güzel bir haber verdi.',
      'Yazarın son romanını okumak için sabırsızlıkla bekliyorduk.',
    ],
    correctIndex: 0,
    explanation:
      'A’da "çıkıp / giderken" (zarf-fiil), "gördüğü" (sıfat-fiil) ve "uğramayı" (isim-fiil) olmak üzere üç fiilimsi türü de yer almaktadır.',
  },
  {
    id: 'tyt-st-fc-o10',
    difficulty: 'orta',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinde anlamca kaynaşmış (deyimleşmiş) birleşik fiil vardır?',
    options: [
      'Bu ağır koliyi yukarıya kolayca çıkarıverdi.',
      'Yaşlı adamın söylediklerine hiç kulak asmadı.',
      'Bütün hazırlıkları akşamdan eksiksiz tamamladı.',
      'Öğrenciler bahçede sessizce töreni izledi.',
      'Sabahki yağmurdan sonra hava birden serinledi.',
    ],
    correctIndex: 1,
    explanation:
      'B’deki "kulak asmadı" ("önemsememek, dinlememek") deyimleşerek anlamca kaynaşmış birleşik fiil oluşturmuştur.',
  },
  {
    id: 'tyt-st-fc-z6',
    difficulty: 'zor',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinin yüklemi nesne-yüklem ilişkisi bakımından ettirgen çatılıdır?',
    options: [
      'Şiddetli rüzgâr masadaki kâğıtların tamamını uçurdu.',
      'Annesi küçük çocuğa uyumadan önce güzel bir hikâye anlattırdı.',
      'Komik fıkrayı duyan bütün misafirler kahkahalarla güldü.',
      'Yağmur başlayınca bahçedeki çocukları içeri soktu.',
      'Buz tutan yolda ayağı kayınca neredeyse düşüyordu.',
    ],
    correctIndex: 1,
    explanation:
      'Geçişli bir fiilin "-r, -t, -tır" ekleriyle geçişlilik derecesinin artırılmasına ve işin başkasına yaptırılmasına ettirgen çatı denir. "Anlatmak" geçişlidir; "-tır" ekiyle "anlattırdı" ettirgen olmuştur. ("Uçmak" ve "gülmek" geçişsizdir; "uçurdu" oldurgandır.)',
  },
  {
    id: 'tyt-st-fc-z7',
    difficulty: 'zor',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinde "sözde özne" kullanılmıştır?',
    options: [
      'Çocuklar bayram için en güzel elbiselerini giyindi.',
      'Yeni açılan kütüphane törenle hizmete açıldı.',
      'İki kardeş uzun süren ayrılığın ardından kucaklaştı.',
      'Öğretmenimiz dersin başında önemli bir açıklama yaptı.',
      'Misafirler akşam yemeğinden sonra salonda dinlendi.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "açıldı" fiili edilgen çatılıdır; açma işini kimin yaptığı belirtilmediği için işten etkilenen "yeni açılan kütüphane" öbeği sözde öznedir.',
  },
  {
    id: 'tyt-st-fc-z8',
    difficulty: 'zor',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinde "-ecek / -acak" eki sıfat-fiil eki değil, çekimli fiil (gelecek zaman kip) eki olarak kullanılmıştır?',
    options: [
      'Okunacak kitapların listesini defterime kaydettim.',
      'Görülecek yerleri harita üzerinde tek tek işaretledik.',
      'Yarın sabah ilk trenle Eskişehir’e hareket edecek.',
      'Yapılacak işlerin tamamını öncelik sırasına koyduk.',
      'Söylenecek sözlerin hepsini toplantıda dile getirdi.',
    ],
    correctIndex: 2,
    explanation:
      'C’de "hareket edecek" sözcüğündeki "-ecek" eki yüklemin zamanını bildiren gelecek zaman kip ekidir; diğer seçeneklerde isimleri niteleyen sıfat-fiil ekidir.',
  },
  {
    id: 'tyt-st-fc-z9',
    difficulty: 'zor',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinde geçişli olduğu hâlde cümlede nesnesi açıkça yer almayan bir fiil vardır?',
    options: [
      'Sabah erkenden uyanıp uzun süre sahilde yürüdü.',
      'Kardeşim masanın başında sessizce oturup bekledi.',
      'Öğretmen sınıfa girince bütün öğrenciler ayağa kalktı.',
      'Akşam yemeğinden sonra salondaki koltukta uyudu.',
      'Yolda giderken eski bir arkadaşına rastladı.',
    ],
    correctIndex: 1,
    explanation:
      'B’de "bekledi" fiili nesne alabilen ("onu / otobüsü / arkadaşını bekledi") geçişli bir fiildir ancak bu cümlede nesne kullanılmamıştır. A, C, D, E’deki fiiller geçişsizdir.',
  },
  {
    id: 'tyt-st-fc-z10',
    difficulty: 'zor',
    subTopicId: 'fiil-cati',
    stem: 'Aşağıdaki cümlelerin hangisinde "-ş" eki fiile "birlikte yapma" anlamı katarak işteş çatı oluşturmuştur?',
    options: [
      'İki eski dost uzun yıllar sonra sokakta karşılaştı.',
      'İki arkadaş sınavdan sonra mektuplarla uzun süre yazıştı.',
      'Komşular kapının önünde durup uzun süre selamlaştı.',
      'Yaşanan yanlış anlamadan sonra iki arkadaş barıştı.',
      'Rüzgâr esince ağacın bütün kuşları bir anda uçuştu.',
    ],
    correctIndex: 4,
    explanation:
      'E’de "uçuştu" fiili öznenin ("kuşlar") eylemi hep birlikte aynı anda yaptığını bildiren birlikte işteş fiildir. Diğer seçenekler karşılıklı işteştir.',
  },
];
