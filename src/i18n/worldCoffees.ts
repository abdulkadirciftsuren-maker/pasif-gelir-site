// Dünya Kahve Atlası: ülke ülke kahve çeşitleri (4 dil).
// key: ilgili yazının translationKey'i (varsa, kartta "Devamını oku" bağlantısı çıkar).
// d: ne olduğu ve tadı; h: nasıl yapılır.
import type { Lang } from './ui';

export const worldCoffeePages = {
  tr: '/dunya-kahveleri/',
  de: '/de/kaffee-der-welt/',
  en: '/en/coffees-of-the-world/',
  ru: '/ru/kofe-mira/',
} as const;

export type Region = 'mideast' | 'europe' | 'africa' | 'asia' | 'americas';
export type Kind = 'black' | 'milk' | 'cold' | 'special';

export const regions: Record<Region, Record<Lang, string>> = {
  mideast: { tr: 'Türkiye ve Orta Doğu', de: 'Türkei & Nahost', en: 'Türkiye & Middle East', ru: 'Турция и Ближний Восток' },
  europe: { tr: 'Avrupa', de: 'Europa', en: 'Europe', ru: 'Европа' },
  africa: { tr: 'Afrika', de: 'Afrika', en: 'Africa', ru: 'Африка' },
  asia: { tr: 'Asya ve Okyanusya', de: 'Asien & Ozeanien', en: 'Asia & Oceania', ru: 'Азия и Океания' },
  americas: { tr: 'Amerika', de: 'Amerika', en: 'Americas', ru: 'Америка' },
};

export const kinds: Record<Kind, Record<Lang, string>> = {
  black: { tr: 'Sade', de: 'Schwarz', en: 'Black', ru: 'Чёрный' },
  milk: { tr: 'Sütlü', de: 'Mit Milch', en: 'With milk', ru: 'С молоком' },
  cold: { tr: 'Soğuk', de: 'Kalt', en: 'Cold', ru: 'Холодный' },
  special: { tr: 'Farklı', de: 'Besonders', en: 'Unusual', ru: 'Необычный' },
};

const countries = {
  TR: { tr: 'Türkiye', de: 'Türkei', en: 'Türkiye', ru: 'Турция' },
  SA: { tr: 'Suudi Arabistan ve Körfez', de: 'Saudi-Arabien & Golfstaaten', en: 'Saudi Arabia & the Gulf', ru: 'Саудовская Аравия и страны Залива' },
  YE: { tr: 'Yemen', de: 'Jemen', en: 'Yemen', ru: 'Йемен' },
  IT: { tr: 'İtalya', de: 'Italien', en: 'Italy', ru: 'Италия' },
  AT: { tr: 'Avusturya', de: 'Österreich', en: 'Austria', ru: 'Австрия' },
  DE: { tr: 'Almanya', de: 'Deutschland', en: 'Germany', ru: 'Германия' },
  PT: { tr: 'Portekiz', de: 'Portugal', en: 'Portugal', ru: 'Португалия' },
  ES: { tr: 'İspanya', de: 'Spanien', en: 'Spain', ru: 'Испания' },
  FR: { tr: 'Fransa', de: 'Frankreich', en: 'France', ru: 'Франция' },
  GR: { tr: 'Yunanistan', de: 'Griechenland', en: 'Greece', ru: 'Греция' },
  IE: { tr: 'İrlanda', de: 'Irland', en: 'Ireland', ru: 'Ирландия' },
  FI: { tr: 'Finlandiya', de: 'Finnland', en: 'Finland', ru: 'Финляндия' },
  BA: { tr: 'Bosna-Hersek', de: 'Bosnien und Herzegowina', en: 'Bosnia and Herzegovina', ru: 'Босния и Герцеговина' },
  ET: { tr: 'Etiyopya', de: 'Äthiopien', en: 'Ethiopia', ru: 'Эфиопия' },
  TZ: { tr: 'Doğu Afrika kıyısı (Zanzibar, Kenya)', de: 'Ostafrikanische Küste (Sansibar, Kenia)', en: 'East African coast (Zanzibar, Kenya)', ru: 'Побережье Восточной Африки (Занзибар, Кения)' },
  SN: { tr: 'Senegal', de: 'Senegal', en: 'Senegal', ru: 'Сенегал' },
  VN: { tr: 'Vietnam', de: 'Vietnam', en: 'Vietnam', ru: 'Вьетнам' },
  KR: { tr: 'Güney Kore', de: 'Südkorea', en: 'South Korea', ru: 'Южная Корея' },
  IN: { tr: 'Hindistan', de: 'Indien', en: 'India', ru: 'Индия' },
  ID: { tr: 'Endonezya', de: 'Indonesien', en: 'Indonesia', ru: 'Индонезия' },
  HK: { tr: 'Hong Kong', de: 'Hongkong', en: 'Hong Kong', ru: 'Гонконг' },
  JP: { tr: 'Japonya', de: 'Japan', en: 'Japan', ru: 'Япония' },
  AU: { tr: 'Avustralya ve Yeni Zelanda', de: 'Australien & Neuseeland', en: 'Australia & New Zealand', ru: 'Австралия и Новая Зеландия' },
  MX: { tr: 'Meksika', de: 'Mexiko', en: 'Mexico', ru: 'Мексика' },
  CU: { tr: 'Küba', de: 'Kuba', en: 'Cuba', ru: 'Куба' },
  CO: { tr: 'Kolombiya', de: 'Kolumbien', en: 'Colombia', ru: 'Колумбия' },
  BR: { tr: 'Brezilya', de: 'Brasilien', en: 'Brazil', ru: 'Бразилия' },
  US: { tr: 'ABD', de: 'USA', en: 'USA', ru: 'США' },
} satisfies Record<string, Record<Lang, string>>;

type Text = { d: string; h: string };
export interface WorldCoffee {
  id: string;
  /** Ad; dillere göre farklıysa nl ile değiştirilir */
  n: string;
  nl?: Partial<Record<Lang, string>>;
  cc: keyof typeof countries;
  r: Region;
  k: Kind;
  key?: string;
  tr: Text; de: Text; en: Text; ru: Text;
}

export const countryName = (c: WorldCoffee, lang: Lang) => countries[c.cc][lang];
export const coffeeName = (c: WorldCoffee, lang: Lang) => c.nl?.[lang] ?? c.n;

export const worldCoffees: WorldCoffee[] = [
  // ——— Türkiye ve Orta Doğu ———
  {
    id: 'turk-kahvesi', n: 'Türk kahvesi', nl: { de: 'Türkischer Mokka', en: 'Turkish coffee', ru: 'Кофе по-турецки' }, cc: 'TR', r: 'mideast', k: 'black', key: 'turkish-coffee-guide',
    tr: { d: 'Un gibi ince öğütülmüş kahve, suyla birlikte cezvede pişirilir ve süzülmeden, köpüğüyle fincana dökülür. Yoğun, dolgun ve kadifemsi bir tadı vardır. 2013\'te UNESCO somut olmayan kültürel miras listesine girdi.', h: 'Bir fincan (yaklaşık 70 ml) soğuk su, bir tepeleme tatlı kaşığı (7 g) kahve ve isteğe göre şekeri cezvede karıştır. Kısık ateşte ısıt, kabarmaya başlayınca köpüğü fincana paylaştır, kalanını da dök. Yanında su ve lokumla servis et.' },
    de: { d: 'Staubfein gemahlener Kaffee wird mit Wasser im Cezve gekocht und ungefiltert mit Schaum serviert. Kräftig, vollmundig, samtig. Seit 2013 immaterielles UNESCO-Kulturerbe.', h: 'Eine Tasse (ca. 70 ml) kaltes Wasser, einen gehäuften Teelöffel (7 g) Kaffee und nach Wunsch Zucker im Cezve verrühren. Langsam erhitzen; sobald er aufsteigt, den Schaum auf die Tasse verteilen und den Rest nachgießen. Mit Wasser und Lokum servieren.' },
    en: { d: 'Powder-fine coffee is simmered with water in a cezve and poured unfiltered, foam and all. Strong, full-bodied and velvety. Listed by UNESCO as intangible cultural heritage in 2013.', h: 'Stir one cup (about 70 ml) of cold water, one heaped teaspoon (7 g) of coffee and sugar to taste in a cezve. Heat slowly; when it starts to rise, spoon the foam into the cup and pour in the rest. Serve with water and Turkish delight.' },
    ru: { d: 'Кофе тончайшего помола варят с водой в джезве и наливают в чашку без фильтрации, вместе с пенкой. Насыщенный, плотный, бархатистый. С 2013 года — нематериальное наследие ЮНЕСКО.', h: 'Смешайте в джезве чашку (около 70 мл) холодной воды, чайную ложку с горкой (7 г) кофе и сахар по вкусу. Нагревайте медленно; когда кофе начнёт подниматься, разложите пенку по чашке и долейте остальное. Подавайте с водой и лукумом.' },
  },
  {
    id: 'dibek-kahvesi', n: 'Dibek kahvesi', nl: { ru: 'Кофе дибек' }, cc: 'TR', r: 'mideast', k: 'milk', key: 'dibek-guide',
    tr: { d: 'Adını kahvenin dövüldüğü taş havandan (dibek) alır. Türk kahvesinden biraz daha iri ve yumuşaktır; hazır karışımların çoğunda süt tozu ve damla sakızı bulunur.', h: 'Türk kahvesi gibi cezvede pişirilir. Bir fincan suya ya da süte 1,5–2 tatlı kaşığı dibek kahvesi koy, karıştır, kısık ateşte köpürene kadar pişir.' },
    de: { d: 'Benannt nach dem Steinmörser (dibek), in dem der Kaffee gestoßen wurde. Etwas gröber und milder als Türkischer Mokka; fertige Mischungen enthalten oft Milchpulver und Mastix.', h: 'Wie Türkischer Mokka im Cezve zubereiten: 1,5–2 Teelöffel pro Tasse Wasser oder Milch, verrühren und bei kleiner Hitze aufschäumen lassen.' },
    en: { d: 'Named after the stone mortar (dibek) the beans were pounded in. Slightly coarser and milder than Turkish coffee; ready blends often contain milk powder and mastic.', h: 'Make it like Turkish coffee in a cezve: 1.5–2 teaspoons per cup of water or milk, stir and heat gently until it foams.' },
    ru: { d: 'Назван по каменной ступке (дибек), в которой толкли зёрна. Чуть крупнее и мягче кофе по-турецки; в готовых смесях часто есть сухое молоко и мастика.', h: 'Готовят как кофе по-турецки в джезве: 1,5–2 чайные ложки на чашку воды или молока, размешать и нагреть на слабом огне до пенки.' },
  },
  {
    id: 'menengic', n: 'Menengiç kahvesi', nl: { de: 'Menengiç (Pistazienkaffee)', en: 'Menengiç (terebinth coffee)', ru: 'Менгенич (фисташковый «кофе»)' }, cc: 'TR', r: 'mideast', k: 'special', key: 'menengic-guide',
    tr: { d: 'Aslında kahve çekirdeğinden değil, kavrulmuş yabani fıstık (menengiç) meyvesinden yapılır, bu yüzden kafeinsizdir. Güneydoğu Anadolu\'nun yumuşak, fıstıksı ve kremamsı içeceğidir.', h: 'Bir fincan süte 2 tatlı kaşığı menengiç ezmesi ya da tozu koy, isteğe göre şeker ekle. Sürekli karıştırarak kısık ateşte köpürene kadar ısıt.' },
    de: { d: 'Wird nicht aus Kaffeebohnen, sondern aus gerösteten Früchten der wilden Pistazie (Terebinthe) gemacht und ist daher koffeinfrei. Mild, nussig und cremig, typisch für Südostanatolien.', h: '2 Teelöffel Menengiç-Paste oder -Pulver in eine Tasse Milch geben, nach Wunsch süßen und unter Rühren bei kleiner Hitze aufschäumen.' },
    en: { d: 'Made not from coffee beans but from roasted wild pistachio (terebinth) fruit, so it is caffeine-free. A mild, nutty, creamy drink from southeastern Türkiye.', h: 'Add 2 teaspoons of menengiç paste or powder to a cup of milk, sweeten if you like and heat gently, stirring, until it foams.' },
    ru: { d: 'Делается не из кофейных зёрен, а из обжаренных плодов дикой фисташки (терпентинного дерева), поэтому без кофеина. Мягкий, ореховый, сливочный напиток юго-востока Турции.', h: 'Положите 2 чайные ложки пасты или порошка менгенича в чашку молока, по желанию добавьте сахар и нагревайте, помешивая, до пенки.' },
  },
  {
    id: 'mirra', n: 'Mırra', nl: { de: 'Mırra', en: 'Mırra', ru: 'Мырра' }, cc: 'TR', r: 'mideast', k: 'black', key: 'mirra-guide',
    tr: { d: 'Mardin, Urfa ve çevresinin çok sert, acı ve koyu kahvesi. Saatlerce kaynatılıp dinlendirilir; kulpsuz küçük fincanlarda bir iki yudum ikram edilir. Fincanı geri vermeden masaya koymak geleneğe göre ayıptır.', h: 'İri çekilmiş, koyu kavrulmuş kahve bolca suyla uzun süre kaynatılır, dinlendirilip süzülür ve tekrar kaynatılır. Evde kolay yapılmaz; hazır mırra almak daha pratik.' },
    de: { d: 'Sehr starker, bitterer, dunkler Kaffee aus Mardin und Urfa. Er wird stundenlang gekocht und ruhen gelassen und in kleinen henkellosen Tassen nur in ein, zwei Schlucken gereicht.', h: 'Grob gemahlener, dunkel gerösteter Kaffee wird lange mit viel Wasser gekocht, abgesetzt, abgegossen und erneut gekocht. Zuhause aufwendig; fertiger Mırra ist praktischer.' },
    en: { d: 'A very strong, bitter, dark coffee from Mardin and Urfa. It is boiled and rested for hours and served in tiny handleless cups, just a sip or two.', h: 'Coarse, dark-roast coffee is boiled for a long time in lots of water, left to settle, strained and boiled again. Hard to make at home; ready-made mırra is easier.' },
    ru: { d: 'Очень крепкий, горький тёмный кофе из Мардина и Урфы. Его часами варят и отстаивают, а подают в маленьких чашках без ручки — на один-два глотка.', h: 'Крупно молотый кофе тёмной обжарки долго варят в большом количестве воды, отстаивают, процеживают и снова варят. Дома сложно — проще купить готовую мырру.' },
  },
  {
    id: 'arap-kahvesi', n: 'Arap kahvesi (qahwa)', nl: { de: 'Arabischer Kaffee (Qahwa)', en: 'Arabic coffee (qahwa)', ru: 'Арабский кофе (кахва)' }, cc: 'SA', r: 'mideast', k: 'black',
    tr: { d: 'Açık kavrulmuş kahve, bol kakule ve bazen safranla demlenir. Rengi altın sarısına yakın, tadı baharatlı ve hafiftir. Dallah denen ibrikten küçük kulpsuz fincanlara, hurmayla ikram edilir. 2015\'te UNESCO listesine girdi.', h: '500 ml suyu kaynat, 2–3 yemek kaşığı iri çekilmiş açık kavrum kahve ekle, kısık ateşte 10 dakika pişir. 1 tatlı kaşığı dövülmüş kakule ekle, 2 dakika daha pişir, telvesi çökünce fincanlara az az dök.' },
    de: { d: 'Hell gerösteter Kaffee wird mit viel Kardamom und manchmal Safran gekocht. Goldfarben, würzig und leicht. Aus der Dallah-Kanne in kleine henkellose Tassen gegossen, dazu Datteln. Seit 2015 UNESCO-Kulturerbe.', h: '500 ml Wasser aufkochen, 2–3 Esslöffel grob gemahlenen hellen Kaffee zugeben, 10 Minuten leise köcheln. 1 Teelöffel zerstoßenen Kardamom zugeben, 2 Minuten weiter köcheln, absetzen lassen und in kleinen Mengen ausschenken.' },
    en: { d: 'Lightly roasted coffee brewed with plenty of cardamom and sometimes saffron. Golden in colour, spiced and light. Poured from a dallah pot into small handleless cups and served with dates. On the UNESCO list since 2015.', h: 'Boil 500 ml of water, add 2–3 tablespoons of coarse light-roast coffee and simmer for 10 minutes. Add 1 teaspoon of crushed cardamom, simmer 2 more minutes, let it settle and pour a little into each cup.' },
    ru: { d: 'Кофе светлой обжарки варят с большим количеством кардамона, иногда с шафраном. Золотистый, пряный и лёгкий. Наливают из кофейника даллы в маленькие чашки без ручки и подают с финиками. С 2015 года в списке ЮНЕСКО.', h: 'Вскипятите 500 мл воды, добавьте 2–3 столовые ложки крупно молотого кофе светлой обжарки и варите 10 минут на слабом огне. Добавьте 1 чайную ложку толчёного кардамона, варите ещё 2 минуты, дайте отстояться и разливайте понемногу.' },
  },
  {
    id: 'qishr', n: 'Qishr', nl: { tr: 'Kışr', ru: 'Кишр' }, cc: 'YE', r: 'mideast', k: 'special',
    tr: { d: 'Kahvenin anavatanlarından Yemen\'de çekirdek yerine kurutulmuş kahve meyvesinin kabuğundan yapılır. Zencefil ve tarçınla demlenen, hafif, meyvemsi ve baharatlı bir içecektir; kafeini azdır.', h: '500 ml suya 2 yemek kaşığı kurutulmuş kahve meyvesi kabuğu (cascara), 1 tatlı kaşığı rendelenmiş zencefil ve bir parça tarçın koy. 10 dakika kaynat, süz, isteğe göre şekerle iç.' },
    de: { d: 'Im Jemen, einer der Urheimaten des Kaffees, wird er nicht aus Bohnen, sondern aus getrockneten Kaffeekirschenschalen gemacht. Mit Ingwer und Zimt gekocht: leicht, fruchtig, würzig und mit wenig Koffein.', h: '2 Esslöffel getrocknete Kaffeekirschenschalen (Cascara), 1 Teelöffel geriebenen Ingwer und ein Stück Zimt in 500 ml Wasser 10 Minuten kochen, abseihen, nach Wunsch süßen.' },
    en: { d: 'In Yemen, one of coffee\'s homelands, this is made from dried coffee cherry husks rather than beans. Brewed with ginger and cinnamon: light, fruity, spiced and low in caffeine.', h: 'Boil 2 tablespoons of dried coffee cherry husks (cascara), 1 teaspoon of grated ginger and a piece of cinnamon in 500 ml of water for 10 minutes, strain and sweeten to taste.' },
    ru: { d: 'В Йемене, одной из родин кофе, его делают не из зёрен, а из высушенной шелухи кофейных ягод. Варят с имбирём и корицей: лёгкий, фруктовый, пряный и с небольшим количеством кофеина.', h: 'Прокипятите 10 минут 2 столовые ложки сушёной шелухи кофейных ягод (каскары), 1 чайную ложку тёртого имбиря и кусочек корицы в 500 мл воды, процедите и подсластите по вкусу.' },
  },

  // ——— Avrupa ———
  {
    id: 'espresso', n: 'Espresso', nl: { ru: 'Эспрессо' }, cc: 'IT', r: 'europe', k: 'black', key: 'espresso-how-to',
    tr: { d: 'Sıcak suyun yüksek basınçla ince öğütülmüş kahveden 25–30 saniyede geçirilmesiyle yapılan kısa, yoğun kahve. Üstündeki kahverengi köpüğe crema denir. Latte, cappuccino ve diğer pek çok içeceğin temeli.', h: 'Çift shot için 18 g ince öğütülmüş kahveyi portafiltreye sıkıştır, 9 bar basınçla 25–30 saniyede yaklaşık 36 g espresso al.' },
    de: { d: 'Kurzer, konzentrierter Kaffee: Heißes Wasser wird mit hohem Druck in 25–30 Sekunden durch fein gemahlenen Kaffee gepresst. Der braune Schaum heißt Crema. Basis für Latte, Cappuccino und vieles mehr.', h: 'Für einen doppelten Shot 18 g fein gemahlenen Kaffee in den Siebträger tampen und mit 9 bar in 25–30 Sekunden etwa 36 g Espresso beziehen.' },
    en: { d: 'A short, concentrated coffee made by forcing hot water through finely ground coffee at high pressure in 25–30 seconds. The brown foam on top is called crema. The base of lattes, cappuccinos and many more.', h: 'For a double shot, tamp 18 g of finely ground coffee into the portafilter and pull about 36 g of espresso at 9 bar in 25–30 seconds.' },
    ru: { d: 'Короткий концентрированный кофе: горячая вода под высоким давлением за 25–30 секунд проходит через тонко молотый кофе. Коричневая пенка сверху — крема. Основа латте, капучино и многих других напитков.', h: 'Для двойной порции утрамбуйте 18 г тонко молотого кофе в портафильтр и пролейте около 36 г эспрессо при 9 барах за 25–30 секунд.' },
  },
  {
    id: 'cappuccino', n: 'Cappuccino', nl: { ru: 'Капучино' }, cc: 'IT', r: 'europe', k: 'milk', key: 'latte-cappuccino-flat-white',
    tr: { d: 'Espresso, sıcak süt ve kalın, kremamsı bir süt köpüğü. Adının, Kapuçin rahiplerinin kahverengi cübbesinden geldiği anlatılır. İtalyanlar onu genelde sadece sabah içer.', h: 'Bir espresso hazırla, 120–150 ml sütü 60–65 °C\'ye ısıtıp bol köpürt, köpüklü sütü espressonun üstüne dök.' },
    de: { d: 'Espresso, heiße Milch und eine dicke, cremige Milchschaumschicht. Der Name soll von den braunen Kutten der Kapuzinermönche kommen. In Italien trinkt man ihn meist nur morgens.', h: 'Einen Espresso zubereiten, 120–150 ml Milch auf 60–65 °C erhitzen und kräftig aufschäumen, dann über den Espresso gießen.' },
    en: { d: 'Espresso, hot milk and a thick, creamy layer of milk foam. The name is said to come from the brown robes of Capuchin friars. Italians usually drink it only in the morning.', h: 'Make an espresso, heat 120–150 ml of milk to 60–65 °C with plenty of foam and pour it over the espresso.' },
    ru: { d: 'Эспрессо, горячее молоко и толстый слой сливочной молочной пены. Название, как считается, связано с коричневыми рясами монахов-капуцинов. Итальянцы пьют его обычно только утром.', h: 'Приготовьте эспрессо, нагрейте 120–150 мл молока до 60–65 °C, хорошо взбейте и вылейте на эспрессо.' },
  },
  {
    id: 'caffe-latte', n: 'Caffè latte', nl: { ru: 'Латте' }, cc: 'IT', r: 'europe', k: 'milk', key: 'latte-cappuccino-flat-white',
    tr: { d: 'Espresso ve bol sıcak süt, üstünde ince bir köpük katmanı. Cappuccinodan daha sütlü ve yumuşaktır. İtalya\'da sadece "latte" dersen sana bir bardak süt gelir.', h: 'Bir espressonun üstüne 200–250 ml sıcak, hafif köpürtülmüş süt dök. Latte art denemek için en uygun içecek.' },
    de: { d: 'Espresso mit viel heißer Milch und einer dünnen Schaumschicht. Milchiger und milder als Cappuccino. Wer in Italien nur „latte“ bestellt, bekommt ein Glas Milch.', h: '200–250 ml heiße, leicht aufgeschäumte Milch über einen Espresso gießen. Ideal zum Üben von Latte Art.' },
    en: { d: 'Espresso with plenty of hot milk and a thin layer of foam. Milkier and softer than a cappuccino. Order just a "latte" in Italy and you will get a glass of milk.', h: 'Pour 200–250 ml of hot, lightly foamed milk over one espresso. The best drink for practising latte art.' },
    ru: { d: 'Эспрессо с большим количеством горячего молока и тонким слоем пены. Мягче и «молочнее» капучино. Если в Италии заказать просто «latte», принесут стакан молока.', h: 'Влейте 200–250 мл горячего, слегка вспененного молока в порцию эспрессо. Лучший напиток для тренировки латте-арта.' },
  },
  {
    id: 'macchiato', n: 'Caffè macchiato', nl: { ru: 'Макиато' }, cc: 'IT', r: 'europe', k: 'milk', key: 'espresso-drinks',
    tr: { d: '"Lekeli kahve" demek: bir espressonun üstüne bir kaşık süt köpüğü konur. Espressonun gücünü korur, sadece sertliğini biraz yumuşatır.', h: 'Bir espresso hazırla, üstüne bir iki kaşık süt köpüğü koy. Küçük espresso fincanında servis et.' },
    de: { d: '„Befleckter Kaffee“: ein Espresso mit einem Löffel Milchschaum. Behält die Kraft des Espressos und mildert ihn nur leicht.', h: 'Einen Espresso zubereiten und ein, zwei Löffel Milchschaum daraufgeben. In der kleinen Espressotasse servieren.' },
    en: { d: '"Stained coffee": an espresso marked with a spoonful of milk foam. It keeps the strength of the espresso and just softens the edge.', h: 'Make an espresso and top it with a spoonful or two of milk foam. Serve in a small espresso cup.' },
    ru: { d: '«Запятнанный кофе»: эспрессо с ложкой молочной пены. Сохраняет силу эспрессо и лишь немного смягчает его.', h: 'Приготовьте эспрессо и положите сверху одну-две ложки молочной пены. Подавайте в маленькой эспрессо-чашке.' },
  },
  {
    id: 'affogato', n: 'Affogato', nl: { ru: 'Аффогато' }, cc: 'IT', r: 'europe', k: 'special',
    tr: { d: '"Boğulmuş" anlamına gelir: bir top vanilyalı dondurmanın üstüne sıcak espresso dökülür. Hem tatlı hem kahve; yazın en kolay misafir ikramı.', h: 'Bir kaseye bir top vanilyalı dondurma koy, üstüne taze, sıcak bir espresso dök ve hemen kaşıkla servis et.' },
    de: { d: '„Ertränkt“: Heißer Espresso wird über eine Kugel Vanilleeis gegossen. Dessert und Kaffee in einem – das einfachste Sommerdessert für Gäste.', h: 'Eine Kugel Vanilleeis in ein Schälchen geben, einen frischen heißen Espresso darübergießen und sofort mit Löffel servieren.' },
    en: { d: '"Drowned": hot espresso poured over a scoop of vanilla ice cream. Dessert and coffee in one – the easiest summer treat for guests.', h: 'Put a scoop of vanilla ice cream in a small bowl, pour a fresh hot espresso over it and serve straight away with a spoon.' },
    ru: { d: '«Утопленный»: горячий эспрессо выливают на шарик ванильного мороженого. Десерт и кофе сразу — самое простое летнее угощение для гостей.', h: 'Положите шарик ванильного мороженого в пиалу, залейте свежим горячим эспрессо и сразу подавайте с ложкой.' },
  },
  {
    id: 'bicerin', n: 'Bicerin', nl: { ru: 'Бичерин' }, cc: 'IT', r: 'europe', k: 'special',
    tr: { d: 'Torino\'nun 18. yüzyıldan kalma içeceği: küçük bir cam bardakta yoğun sıcak çikolata, espresso ve üstte süt kreması katmanları. Karıştırılmadan içilir.', h: 'Bardağa 50 ml koyu sıcak çikolata dök, üstüne yavaşça bir espresso ekle, en üste hafif çırpılmış krema koy. Karıştırma.' },
    de: { d: 'Turiner Spezialität aus dem 18. Jahrhundert: dicke heiße Schokolade, Espresso und Sahne in Schichten in einem kleinen Glas. Wird nicht umgerührt.', h: '50 ml dicke heiße Schokolade ins Glas geben, vorsichtig einen Espresso darauf gießen und leicht geschlagene Sahne obenauf. Nicht umrühren.' },
    en: { d: 'An 18th-century speciality of Turin: layers of thick hot chocolate, espresso and cream in a small glass. Drunk without stirring.', h: 'Pour 50 ml of thick hot chocolate into a glass, gently add an espresso, then top with lightly whipped cream. Do not stir.' },
    ru: { d: 'Туринский напиток XVIII века: слои густого горячего шоколада, эспрессо и сливок в маленьком стакане. Пьют не размешивая.', h: 'Налейте в стакан 50 мл густого горячего шоколада, аккуратно добавьте эспрессо и сверху слегка взбитые сливки. Не размешивайте.' },
  },
  {
    id: 'wiener-melange', n: 'Wiener Melange', nl: { ru: 'Венский меланж' }, cc: 'AT', r: 'europe', k: 'milk', key: 'viennese-coffee-house',
    tr: { d: 'Viyana kahvehanelerinin klasiği: espresso, sıcak süt ve süt köpüğü. Cappuccinoya benzer ama biraz daha yumuşaktır; yanında mutlaka bir bardak su gelir.', h: 'Bir espresso ya da güçlü moka pot kahvesinin üstüne 120–150 ml sıcak, köpürtülmüş süt dök; bir bardak suyla servis et.' },
    de: { d: 'Der Klassiker im Wiener Kaffeehaus: Espresso, heiße Milch und Milchschaum. Ähnlich wie Cappuccino, aber etwas milder – immer mit einem Glas Wasser.', h: '120–150 ml heiße, aufgeschäumte Milch über einen Espresso oder starken Mokka gießen und mit einem Glas Wasser servieren.' },
    en: { d: 'The Viennese coffee-house classic: espresso, hot milk and milk foam. Similar to a cappuccino but a little milder, always served with a glass of water.', h: 'Pour 120–150 ml of hot foamed milk over an espresso or strong moka-pot coffee and serve with a glass of water.' },
    ru: { d: 'Классика венских кофеен: эспрессо, горячее молоко и молочная пена. Похож на капучино, но мягче; всегда подают со стаканом воды.', h: 'Влейте 120–150 мл горячего вспененного молока в эспрессо или крепкий кофе из гейзерной кофеварки и подайте со стаканом воды.' },
  },
  {
    id: 'einspanner', n: 'Einspänner', nl: { ru: 'Айншпеннер' }, cc: 'AT', r: 'europe', k: 'special', key: 'viennese-coffee-house',
    tr: { d: 'Cam bardakta sade, güçlü kahve ve üstünde bol krem şanti. Adı tek atlı arabadan gelir; arabacıların kahvesi kremanın altında daha uzun sıcak kaldığı anlatılır.', h: 'Bardağa bir iki shot espresso ya da güçlü kahve koy, üstüne şekersiz çırpılmış krema ekle. Karıştırmadan, kremanın içinden iç.' },
    de: { d: 'Starker schwarzer Kaffee im Glas mit einer üppigen Haube Schlagobers. Der Name kommt vom einspännigen Fiaker: Unter der Sahne blieb der Kaffee des Kutschers länger warm.', h: 'Ein oder zwei Espressi oder starken Kaffee ins Glas geben und mit ungesüßtem Schlagobers krönen. Ohne Umrühren durch die Sahne trinken.' },
    en: { d: 'Strong black coffee in a glass under a generous cap of whipped cream. Named after the one-horse carriage: under the cream the driver\'s coffee stayed warm longer.', h: 'Put one or two espressos or strong coffee in a glass and top with unsweetened whipped cream. Drink through the cream without stirring.' },
    ru: { d: 'Крепкий чёрный кофе в стакане под шапкой взбитых сливок. Название — от одноконной повозки: под сливками кофе извозчика дольше оставался горячим.', h: 'Налейте в стакан один-два эспрессо или крепкий кофе и выложите сверху несладкие взбитые сливки. Пейте, не размешивая.' },
  },
  {
    id: 'pharisaer', n: 'Pharisäer', nl: { tr: 'Pharisäer (Ferisi kahvesi)', en: 'Pharisäer (Pharisee coffee)', ru: 'Фарисей (Pharisäer)' }, cc: 'DE', r: 'europe', k: 'special',
    tr: { d: 'Kuzey Almanya\'nın (Nordfriesland) kahvesi: şekerli sıcak kahve, içine rom ve üstünde krem şanti. Hikâyeye göre köylüler, içkiyi sevmeyen papazdan romu kremanın altına saklamıştı. Alkollüdür.', h: 'Fincana 1–2 tatlı kaşığı şeker ve 2 cl rom koy, sıcak sade kahveyle doldur, üstüne krem şanti ekle. Karıştırmadan iç.' },
    de: { d: 'Spezialität aus Nordfriesland: süßer heißer Kaffee mit Rum unter einer Sahnehaube. Der Legende nach versteckten Bauern den Rum so vor ihrem strengen Pastor. Enthält Alkohol.', h: '1–2 Teelöffel Zucker und 2 cl Rum in die Tasse geben, mit heißem Kaffee auffüllen und Schlagsahne daraufsetzen. Nicht umrühren.' },
    en: { d: 'A North Frisian coffee: sweet hot coffee with rum hidden under whipped cream. Legend says farmers used it to hide the rum from their strict pastor. Contains alcohol.', h: 'Put 1–2 teaspoons of sugar and 2 cl of rum in a cup, fill with hot coffee and top with whipped cream. Drink without stirring.' },
    ru: { d: 'Кофе из Северной Фрисландии: сладкий горячий кофе с ромом под шапкой сливок. По легенде, крестьяне так прятали ром от строгого пастора. Содержит алкоголь.', h: 'Положите в чашку 1–2 чайные ложки сахара и 2 cl рома, залейте горячим кофе и украсьте взбитыми сливками. Пейте не размешивая.' },
  },
  {
    id: 'galao', n: 'Galão', nl: { ru: 'Галау' }, cc: 'PT', r: 'europe', k: 'milk',
    tr: { d: 'Portekiz\'in uzun cam bardakta servis edilen sütlü kahvesi: yaklaşık bir ölçü espressoya üç ölçü köpüklü süt. Latteden daha hafif ve sütlüdür.', h: 'Uzun bir bardağa 150–200 ml sıcak köpürtülmüş süt dök, üstüne yavaşça bir espresso ekle; katmanlar görünür.' },
    de: { d: 'Portugiesischer Milchkaffee im hohen Glas: etwa ein Teil Espresso auf drei Teile aufgeschäumte Milch. Leichter und milchiger als ein Latte.', h: '150–200 ml heiße, aufgeschäumte Milch in ein hohes Glas geben und langsam einen Espresso darauf gießen – so entstehen Schichten.' },
    en: { d: 'Portugal\'s milky coffee in a tall glass: roughly one part espresso to three parts foamed milk. Lighter and milkier than a latte.', h: 'Pour 150–200 ml of hot foamed milk into a tall glass and slowly add an espresso on top so the layers show.' },
    ru: { d: 'Португальский кофе с молоком в высоком стакане: примерно одна часть эспрессо на три части вспененного молока. Легче и «молочнее» латте.', h: 'Налейте в высокий стакан 150–200 мл горячего вспененного молока и медленно влейте сверху эспрессо, чтобы были видны слои.' },
  },
  {
    id: 'cortado', n: 'Cortado', nl: { ru: 'Кортадо' }, cc: 'ES', r: 'europe', k: 'milk', key: 'espresso-drinks',
    tr: { d: '"Kesilmiş" demek: espresso, yaklaşık aynı miktarda sıcak sütle yumuşatılır. Köpük çok azdır; küçük bir bardakta servis edilir.', h: 'Bir espressonun üstüne 30–40 ml sıcak, az köpüklü süt ekle. Küçük cam bardakta servis et.' },
    de: { d: '„Geschnitten“: Espresso wird mit etwa gleich viel warmer Milch abgemildert. Kaum Schaum, serviert im kleinen Glas.', h: '30–40 ml heiße, wenig geschäumte Milch zu einem Espresso geben und im kleinen Glas servieren.' },
    en: { d: '"Cut": an espresso softened with about the same amount of warm milk. Very little foam, served in a small glass.', h: 'Add 30–40 ml of hot, lightly foamed milk to one espresso and serve in a small glass.' },
    ru: { d: '«Разрезанный»: эспрессо смягчают примерно таким же количеством тёплого молока. Пены почти нет, подают в маленьком стакане.', h: 'Добавьте к эспрессо 30–40 мл горячего слегка вспененного молока и подайте в маленьком стакане.' },
  },
  {
    id: 'cafe-bombon', n: 'Café bombón', nl: { ru: 'Кофе бомбон' }, cc: 'ES', r: 'europe', k: 'milk',
    tr: { d: 'Valensiya\'dan çıkan tatlı kahve: cam bardağın dibinde şekerli yoğunlaştırılmış süt, üstünde espresso. İki katman güzel görünür, içmeden önce karıştırılır.', h: 'Küçük cam bardağa 1–2 yemek kaşığı şekerli yoğunlaştırılmış süt koy, üstüne yavaşça bir espresso dök. İçmeden önce karıştır.' },
    de: { d: 'Süßer Kaffee aus Valencia: unten gezuckerte Kondensmilch, darüber Espresso. Die zwei Schichten sehen schön aus und werden vor dem Trinken verrührt.', h: '1–2 Esslöffel gezuckerte Kondensmilch in ein kleines Glas geben und langsam einen Espresso darauf gießen. Vor dem Trinken umrühren.' },
    en: { d: 'A sweet coffee from Valencia: sweetened condensed milk at the bottom of the glass with espresso on top. The two layers look lovely and are stirred before drinking.', h: 'Put 1–2 tablespoons of sweetened condensed milk in a small glass and slowly pour an espresso on top. Stir before drinking.' },
    ru: { d: 'Сладкий кофе из Валенсии: на дне стакана сгущённое молоко, сверху эспрессо. Два слоя красиво смотрятся, перед питьём их размешивают.', h: 'Положите в маленький стакан 1–2 столовые ложки сгущёнки и медленно влейте сверху эспрессо. Перед питьём размешайте.' },
  },
  {
    id: 'cafe-au-lait', n: 'Café au lait', nl: { ru: 'Кофе с молоком (café au lait)' }, cc: 'FR', r: 'europe', k: 'milk',
    tr: { d: 'Fransız kahvaltısının kahvesi: güçlü filtre ya da French press kahve ile sıcak süt yarı yarıya. Geleneksel olarak büyük bir kâsede, kruvasanla içilir.', h: 'Güçlü bir filtre kahve hazırla, aynı miktarda sütü ısıt (köpürtmek şart değil) ve ikisini bir kâsede birleştir.' },
    de: { d: 'Der Frühstückskaffee Frankreichs: starker Filter- oder French-Press-Kaffee und heiße Milch je zur Hälfte, traditionell aus der großen Schale zum Croissant.', h: 'Einen starken Filterkaffee zubereiten, gleich viel Milch erhitzen (Aufschäumen nicht nötig) und beides in einer Schale mischen.' },
    en: { d: 'The French breakfast coffee: strong filter or French press coffee and hot milk in equal parts, traditionally drunk from a large bowl with a croissant.', h: 'Brew a strong filter coffee, heat the same amount of milk (no need to froth) and combine them in a bowl.' },
    ru: { d: 'Кофе французского завтрака: крепкий фильтр-кофе или кофе из френч-пресса и горячее молоко поровну, по традиции из большой пиалы с круассаном.', h: 'Сварите крепкий фильтр-кофе, нагрейте столько же молока (взбивать не обязательно) и смешайте в пиале.' },
  },
  {
    id: 'frappe', n: 'Frappé', nl: { ru: 'Фраппе' }, cc: 'GR', r: 'europe', k: 'cold',
    tr: { d: 'Yunanistan\'ın yaz kahvesi: hazır kahve, şeker ve az su çalkalanarak bol köpüklü hâle getirilir, üstüne buz ve soğuk su eklenir. 1957\'de Selanik fuarında tesadüfen bulunduğu anlatılır.', h: 'Bir kavanoza 2 tatlı kaşığı hazır kahve, isteğe göre şeker ve 2–3 yemek kaşığı su koy, kapağı kapatıp köpürene kadar çalkala. Buzlu bardağa dök, soğuk su ve istersen süt ekle.' },
    de: { d: 'Griechenlands Sommerkaffee: Instantkaffee, Zucker und etwas Wasser werden schaumig geschüttelt und mit Eis und kaltem Wasser aufgefüllt. Angeblich 1957 auf der Messe in Thessaloniki zufällig erfunden.', h: '2 Teelöffel Instantkaffee, nach Wunsch Zucker und 2–3 Esslöffel Wasser in einem Glas mit Deckel schaumig schütteln. In ein Glas mit Eis gießen, mit kaltem Wasser und nach Wunsch Milch auffüllen.' },
    en: { d: 'Greece\'s summer coffee: instant coffee, sugar and a little water shaken into a thick foam, then topped with ice and cold water. Said to have been invented by accident at the 1957 Thessaloniki fair.', h: 'Shake 2 teaspoons of instant coffee, sugar to taste and 2–3 tablespoons of water in a lidded jar until foamy. Pour over ice and top up with cold water and milk if you like.' },
    ru: { d: 'Летний кофе Греции: растворимый кофе, сахар и немного воды взбивают в густую пену, добавляют лёд и холодную воду. Говорят, его случайно придумали в 1957 году на ярмарке в Салониках.', h: 'Встряхните в банке с крышкой 2 чайные ложки растворимого кофе, сахар по вкусу и 2–3 столовые ложки воды до пены. Вылейте на лёд и долейте холодной водой и по желанию молоком.' },
  },
  {
    id: 'freddo-espresso', n: 'Freddo espresso', nl: { ru: 'Фреддо эспрессо' }, cc: 'GR', r: 'europe', k: 'cold',
    tr: { d: 'Yunan kafelerinde en çok içilen soğuk kahve: espresso buzla çalkalanır ve buzlu bardağa süzülür. Süt köpüğü eklenirse adı freddo cappuccino olur.', h: 'Çift espressoyu birkaç buz ve isteğe göre şekerle shaker\'da ya da el köpürtücüyle 10–15 saniye çalkala, buz dolu bardağa süz.' },
    de: { d: 'Der meistgetrunkene Eiskaffee in griechischen Cafés: Espresso wird mit Eis geschüttelt und auf Eis abgeseiht. Mit kaltem Milchschaum heißt er Freddo Cappuccino.', h: 'Einen doppelten Espresso mit etwas Eis und nach Wunsch Zucker 10–15 Sekunden shaken oder mit dem Milchaufschäumer mixen und auf Eis abseihen.' },
    en: { d: 'The most popular iced coffee in Greek cafés: espresso shaken with ice and strained over fresh ice. Add cold milk foam and it becomes a freddo cappuccino.', h: 'Shake a double espresso with a few ice cubes and sugar to taste for 10–15 seconds, or whizz it with a handheld frother, then strain over a glass of ice.' },
    ru: { d: 'Самый популярный холодный кофе в греческих кафе: эспрессо взбивают со льдом и процеживают в стакан со льдом. С холодной молочной пеной это уже фреддо капучино.', h: 'Взбейте двойной эспрессо с кубиками льда и сахаром по вкусу 10–15 секунд в шейкере или ручным капучинатором и процедите в стакан со льдом.' },
  },
  {
    id: 'irish-coffee', n: 'Irish coffee', nl: { tr: 'İrlanda kahvesi (Irish coffee)', ru: 'Кофе по-ирландски' }, cc: 'IE', r: 'europe', k: 'special', key: 'coffee-types',
    tr: { d: 'Sıcak kahve, İrlanda viskisi, esmer şeker ve üstte hafif çırpılmış krema. 1940\'larda İrlanda\'nın Foynes havalimanında üşüyen yolcular için yapıldığı anlatılır. Alkollüdür.', h: 'Isıtılmış bardağa 1–2 tatlı kaşığı esmer şeker ve 4 cl viski koy, sıcak kahveyle doldur, karıştır. Kaşığın sırtından hafif çırpılmış kremayı üstüne yavaşça dök.' },
    de: { d: 'Heißer Kaffee, irischer Whiskey, brauner Zucker und leicht geschlagene Sahne obenauf. Soll in den 1940ern am Flughafen Foynes für frierende Passagiere erfunden worden sein. Enthält Alkohol.', h: '1–2 Teelöffel braunen Zucker und 4 cl Whiskey in ein vorgewärmtes Glas geben, mit heißem Kaffee auffüllen und rühren. Leicht geschlagene Sahne über einen Löffelrücken obenauf gleiten lassen.' },
    en: { d: 'Hot coffee, Irish whiskey, brown sugar and lightly whipped cream on top. Said to have been created in the 1940s at Foynes airport in Ireland for cold passengers. Contains alcohol.', h: 'Put 1–2 teaspoons of brown sugar and 4 cl of whiskey in a warmed glass, fill with hot coffee and stir. Float lightly whipped cream on top over the back of a spoon.' },
    ru: { d: 'Горячий кофе, ирландский виски, коричневый сахар и слегка взбитые сливки сверху. Говорят, его придумали в 1940-х в аэропорту Фойнс для замёрзших пассажиров. Содержит алкоголь.', h: 'Положите в подогретый бокал 1–2 чайные ложки коричневого сахара и 4 cl виски, залейте горячим кофе и размешайте. Аккуратно выложите сливки сверху по обратной стороне ложки.' },
  },
  {
    id: 'kahvijuusto', n: 'Kaffeost / kahvijuusto', nl: { tr: 'Peynirli kahve (kahvijuusto)', de: 'Kaffee mit Käse (Kahvijuusto)', en: 'Coffee cheese (kahvijuusto)', ru: 'Кофе с сыром (кахвиюусто)' }, cc: 'FI', r: 'europe', k: 'special', key: 'finland-coffee',
    tr: { d: 'Kuzey Finlandiya ve Laponya geleneği: fırında kızartılmış yumuşak bir peynir küp küp fincana konur, üstüne sıcak kahve dökülür. Peynir yumuşar ve kaşıkla yenir.', h: 'Hellim gibi erimeyen bir peyniri küp küp kes, kuru tavada hafif kızart. Fincana birkaç küp koy, üstüne sıcak filtre kahve dök.' },
    de: { d: 'Brauch aus Nordfinnland und Lappland: Würfel eines gebackenen Frischkäses kommen in die Tasse, darüber heißer Kaffee. Der Käse wird weich und wird gelöffelt.', h: 'Einen nicht schmelzenden Käse (z. B. Halloumi) würfeln und trocken in der Pfanne anbräunen. Einige Würfel in die Tasse geben und mit heißem Filterkaffee übergießen.' },
    en: { d: 'A tradition from northern Finland and Lapland: cubes of baked cheese go into the cup and hot coffee is poured over them. The cheese softens and is eaten with a spoon.', h: 'Cube a cheese that does not melt (such as halloumi) and brown it in a dry pan. Put a few cubes in a cup and pour hot filter coffee over them.' },
    ru: { d: 'Традиция Северной Финляндии и Лапландии: кубики запечённого сыра кладут в чашку и заливают горячим кофе. Сыр размягчается, его едят ложкой.', h: 'Нарежьте кубиками нетающий сыр (например, халуми) и подрумяньте на сухой сковороде. Положите несколько кубиков в чашку и залейте горячим фильтр-кофе.' },
  },
  {
    id: 'bosna-kahvesi', n: 'Bosanska kahva', nl: { tr: 'Boşnak kahvesi', de: 'Bosnischer Kaffee', en: 'Bosnian coffee', ru: 'Кофе по-боснийски' }, cc: 'BA', r: 'europe', k: 'black',
    tr: { d: 'Türk kahvesinin kardeşi, ama farkı yapılışta: Önce su kaynatılır, sonra kahve eklenir. Bakır cezveyle (džezva) tepside, lokum ve kesme şekerle gelir; şeker ağza alınıp kahve üstünden yudumlanır.', h: 'Cezvede suyu kaynat, bir kısmını ayır. Ateşten alıp kahveyi ekle, karıştır, tekrar kısa süre ısıt; ayırdığın sıcak suyu ekleyip köpüğü toparla. Fincanı kendin doldur.' },
    de: { d: 'Verwandt mit dem Türkischen Mokka, aber anders zubereitet: Erst wird das Wasser gekocht, dann der Kaffee eingerührt. Kommt im Kupfer-Džezva mit Lokum und Würfelzucker, den man in den Mund nimmt.', h: 'Wasser im Džezva aufkochen und etwas davon abnehmen. Vom Herd nehmen, Kaffee einrühren, kurz erneut erhitzen und mit dem abgenommenen heißen Wasser den Schaum heben. Selbst einschenken.' },
    en: { d: 'A cousin of Turkish coffee, made differently: the water is boiled first, then the coffee is stirred in. It arrives in a copper džezva with lokum and a sugar cube that you hold in your mouth while sipping.', h: 'Boil water in the džezva and set a little aside. Take it off the heat, stir in the coffee, heat briefly again and add the reserved hot water to lift the foam. Pour your own cup.' },
    ru: { d: 'Родственник кофе по-турецки, но готовится иначе: сначала кипятят воду, потом всыпают кофе. Подают в медной джезве с лукумом и кусочком сахара, который держат во рту, отпивая кофе.', h: 'Вскипятите воду в джезве и отлейте немного. Снимите с огня, всыпьте кофе, размешайте, ещё раз ненадолго нагрейте и добавьте отлитую горячую воду, чтобы поднялась пенка. Наливайте себе сами.' },
  },

  // ——— Afrika ———
  {
    id: 'buna', n: 'Buna', nl: { tr: 'Buna (Etiyopya kahvesi)', de: 'Buna (äthiopischer Kaffee)', en: 'Buna (Ethiopian coffee)', ru: 'Буна (эфиопский кофе)' }, cc: 'ET', r: 'africa', k: 'black', key: 'ethiopian-coffee-ceremony',
    tr: { d: 'Kahvenin anavatanı Etiyopya\'da kahve bir törendir: yeşil çekirdekler misafirlerin önünde kavrulur, havanda dövülür ve jebena denen toprak demlikte pişirilir. Üç tur içilir; tütsü ve patlamış mısır eşlik eder.', h: 'Taze kavrulmuş kahveyi orta-ince öğüt, toprak ya da metal demlikte suyla kaynat, telvesi çökünce kulpsuz küçük fincanlara yüksekten dök. Şekerle, bazen tuz ya da tereyağıyla içilir.' },
    de: { d: 'In Äthiopien, der Heimat des Kaffees, ist Kaffee eine Zeremonie: Grüne Bohnen werden vor den Gästen geröstet, im Mörser zerstoßen und in der Tonkanne Jebena gekocht. Es gibt drei Runden, dazu Weihrauch und Popcorn.', h: 'Frisch gerösteten Kaffee mittelfein mahlen, in einer Ton- oder Metallkanne mit Wasser aufkochen, absetzen lassen und aus der Höhe in kleine henkellose Tassen gießen. Mit Zucker, manchmal mit Salz oder Butter.' },
    en: { d: 'In Ethiopia, coffee\'s birthplace, coffee is a ceremony: green beans are roasted in front of guests, pounded in a mortar and boiled in a clay pot called a jebena. Three rounds are served, with incense and popcorn.', h: 'Grind freshly roasted coffee medium-fine, boil it with water in a clay or metal pot, let the grounds settle and pour from a height into small handleless cups. Drunk with sugar, sometimes with salt or butter.' },
    ru: { d: 'В Эфиопии, на родине кофе, кофе — это церемония: зелёные зёрна обжаривают при гостях, толкут в ступке и варят в глиняном кувшине джебене. Подают три круга, с благовониями и попкорном.', h: 'Свежеобжаренный кофе смелите средне-мелко, сварите с водой в глиняном или металлическом кофейнике, дайте осесть гуще и наливайте с высоты в маленькие чашки без ручки. Пьют с сахаром, иногда с солью или маслом.' },
  },
  {
    id: 'kahawa-chungu', n: 'Kahawa chungu', nl: { ru: 'Кахава чунгу' }, cc: 'TZ', r: 'africa', k: 'black',
    tr: { d: 'Svahili dilinde "acı kahve". Zanzibar ve Mombasa sokaklarında satıcılar pirinç ibriklerle dolaşır, küçük fincanlara sert, sade kahve dökerler; bazen kakule ya da zencefil eklenir. Akşamları sohbetin kahvesidir.', h: 'Koyu kavrulmuş, ince çekilmiş kahveyi suyla kaynat, isteğe göre bir tutam kakule ya da zencefil ekle, telvesi çökünce küçük fincanlara dök.' },
    de: { d: 'Suaheli für „bitterer Kaffee“. In den Gassen von Sansibar und Mombasa ziehen Verkäufer mit Messingkannen umher und schenken starken schwarzen Kaffee in kleine Tassen, manchmal mit Kardamom oder Ingwer. Der Abendkaffee zum Plaudern.', h: 'Dunkel gerösteten, fein gemahlenen Kaffee mit Wasser aufkochen, nach Wunsch etwas Kardamom oder Ingwer zugeben, absetzen lassen und in kleine Tassen gießen.' },
    en: { d: 'Swahili for "bitter coffee". In the lanes of Zanzibar and Mombasa, vendors carry brass kettles and pour strong black coffee into tiny cups, sometimes with cardamom or ginger. The evening coffee for long conversations.', h: 'Boil finely ground dark-roast coffee with water, add a pinch of cardamom or ginger if you like, let it settle and pour into small cups.' },
    ru: { d: 'На суахили — «горький кофе». На улочках Занзибара и Момбасы продавцы ходят с латунными кофейниками и наливают крепкий чёрный кофе в маленькие чашки, иногда с кардамоном или имбирём. Вечерний кофе для бесед.', h: 'Сварите тонко молотый кофе тёмной обжарки с водой, по желанию добавьте щепотку кардамона или имбиря, дайте осесть и разлейте по маленьким чашкам.' },
  },
  {
    id: 'cafe-touba', n: 'Café Touba', nl: { tr: 'Touba kahvesi (Café Touba)', ru: 'Кофе Туба (Café Touba)' }, cc: 'SN', r: 'africa', k: 'special',
    tr: { d: 'Senegal\'in en sevilen kahvesi: çekirdekler Gine biberi (djar) ve bazen karanfille birlikte kavrulur. Adını kutsal şehir Touba\'dan alır. Baharatlı, hafif acımsı ve çok şekerli içilir.', h: 'Kahveyi bir tutam Gine biberi ya da karabiber ve bir iki karanfille birlikte öğüt, bez ya da kâğıt filtreden demle, bolca şekerle iç.' },
    de: { d: 'Senegals Lieblingskaffee: Die Bohnen werden mit Guineapfeffer (Djar) und manchmal Nelken geröstet. Benannt nach der heiligen Stadt Touba. Würzig, leicht scharf und sehr süß getrunken.', h: 'Kaffee mit einer Prise Guinea- oder schwarzem Pfeffer und ein, zwei Nelken mahlen, durch einen Stoff- oder Papierfilter brühen und gut süßen.' },
    en: { d: 'Senegal\'s favourite coffee: the beans are roasted with Guinea pepper (djar) and sometimes cloves. Named after the holy city of Touba. Spicy, slightly peppery and drunk very sweet.', h: 'Grind coffee with a pinch of Guinea or black pepper and a clove or two, brew through a cloth or paper filter and sweeten generously.' },
    ru: { d: 'Любимый кофе Сенегала: зёрна обжаривают с гвинейским перцем (джар) и иногда гвоздикой. Назван по святому городу Туба. Пряный, чуть острый, пьют очень сладким.', h: 'Смелите кофе со щепоткой гвинейского или чёрного перца и одной-двумя гвоздиками, заварите через тканевый или бумажный фильтр и хорошо подсластите.' },
  },

  // ——— Asya ve Okyanusya ———
  {
    id: 'ca-phe-sua-da', n: 'Cà phê sữa đá', nl: { tr: 'Vietnam buzlu kahvesi (cà phê sữa đá)', de: 'Vietnamesischer Eiskaffee (Cà phê sữa đá)', en: 'Vietnamese iced coffee (cà phê sữa đá)', ru: 'Вьетнамский кофе со льдом (ка фе суа да)' }, cc: 'VN', r: 'asia', k: 'cold',
    tr: { d: 'Koyu kavrulmuş (çoğu zaman robusta) kahve phin denen küçük metal filtreyle damla damla demlenir, şekerli yoğunlaştırılmış sütle karıştırılıp buzun üstüne dökülür. Çok güçlü ve tatlıdır.', h: 'Bardağa 2 yemek kaşığı yoğunlaştırılmış süt koy. Phin\'e 20 g kahve koy, 100 ml sıcak suyla 4–5 dakikada damlat. Karıştır ve buz dolu bardağa dök.' },
    de: { d: 'Dunkel gerösteter Kaffee (oft Robusta) tropft langsam durch den kleinen Metallfilter Phin, wird mit gezuckerter Kondensmilch verrührt und auf Eis gegossen. Sehr kräftig und süß.', h: '2 Esslöffel Kondensmilch ins Glas geben. 20 g Kaffee in den Phin füllen und mit 100 ml heißem Wasser 4–5 Minuten durchtropfen lassen. Umrühren und auf Eis gießen.' },
    en: { d: 'Dark-roast coffee (often robusta) drips slowly through a small metal phin filter, is stirred into sweetened condensed milk and poured over ice. Very strong and sweet.', h: 'Put 2 tablespoons of condensed milk in a glass. Fill the phin with 20 g of coffee and let 100 ml of hot water drip through in 4–5 minutes. Stir and pour over ice.' },
    ru: { d: 'Кофе тёмной обжарки (часто робуста) медленно капает через маленький металлический фильтр фин, смешивается со сгущённым молоком и выливается на лёд. Очень крепкий и сладкий.', h: 'Положите в стакан 2 столовые ложки сгущёнки. Засыпьте в фин 20 г кофе и дайте 100 мл горячей воды прокапать за 4–5 минут. Размешайте и вылейте на лёд.' },
  },
  {
    id: 'ca-phe-trung', n: 'Cà phê trứng', nl: { tr: 'Yumurtalı kahve (cà phê trứng)', de: 'Eierkaffee (Cà phê trứng)', en: 'Egg coffee (cà phê trứng)', ru: 'Кофе с яйцом (ка фе чунг)' }, cc: 'VN', r: 'asia', k: 'special',
    tr: { d: 'Hanoi\'nin ünlü kahvesi: güçlü kahvenin üstüne yumurta sarısı, şeker ve yoğunlaştırılmış sütle çırpılmış, tiramisuya benzeyen kremamsı bir köpük konur. 1946\'da süt kıtlığında bulunduğu anlatılır.', h: '1 yumurta sarısını 2 tatlı kaşığı yoğunlaştırılmış süt ve 1 tatlı kaşığı şekerle açık renkli ve kabarık olana kadar çırp. Küçük bir fincan güçlü sıcak kahvenin üstüne kaşıkla koy.' },
    de: { d: 'Hanois berühmter Kaffee: Auf starken Kaffee kommt ein cremiger Schaum aus Eigelb, Zucker und Kondensmilch, ähnlich wie Tiramisu. Soll 1946 bei Milchknappheit erfunden worden sein.', h: '1 Eigelb mit 2 Teelöffeln Kondensmilch und 1 Teelöffel Zucker hell und luftig aufschlagen und auf eine kleine Tasse starken heißen Kaffee löffeln.' },
    en: { d: 'Hanoi\'s famous coffee: strong coffee topped with a creamy foam of egg yolk, sugar and condensed milk that tastes a bit like tiramisu. Said to have been invented in 1946 during a milk shortage.', h: 'Whisk 1 egg yolk with 2 teaspoons of condensed milk and 1 teaspoon of sugar until pale and fluffy, then spoon it over a small cup of strong hot coffee.' },
    ru: { d: 'Знаменитый кофе Ханоя: на крепкий кофе выкладывают кремовую пену из желтка, сахара и сгущёнки — по вкусу похоже на тирамису. Говорят, его придумали в 1946 году, когда не хватало молока.', h: 'Взбейте 1 желток с 2 чайными ложками сгущёнки и 1 чайной ложкой сахара до светлой пышной массы и выложите ложкой на маленькую чашку крепкого горячего кофе.' },
  },
  {
    id: 'ca-phe-muoi', n: 'Cà phê muối', nl: { tr: 'Tuzlu kahve (cà phê muối)', de: 'Salzkaffee (Cà phê muối)', en: 'Salt coffee (cà phê muối)', ru: 'Солёный кофе (ка фе муой)' }, cc: 'VN', r: 'asia', k: 'special', key: 'salt-coffee',
    tr: { d: 'Vietnam\'ın Huế şehrinden: phin\'de demlenmiş kahve, yoğunlaştırılmış süt ve üstte hafif tuzlu çırpılmış krema. Tuz acılığı yumuşatır; tatlı, tuzlu ve acı aynı yudumda buluşur.', h: '50 ml sıvı kremayı 1 tatlı kaşığı yoğunlaştırılmış süt ve çok küçük bir tutam tuzla akışkan kalacak kadar çırp. Phin\'de demlenmiş, yoğunlaştırılmış sütlü kahvenin üstüne yavaşça dök.' },
    de: { d: 'Aus Huế in Vietnam: Phin-Kaffee mit Kondensmilch und einer leicht salzigen geschlagenen Sahne. Das Salz mildert die Bitterkeit – süß, salzig und herb in einem Schluck.', h: '50 ml Sahne mit 1 Teelöffel Kondensmilch und einer winzigen Prise Salz halbsteif schlagen und langsam über den Phin-Kaffee mit Kondensmilch gießen.' },
    en: { d: 'From Huế in Vietnam: phin-brewed coffee with condensed milk and a lightly salted whipped cream on top. The salt softens bitterness – sweet, salty and bitter in one sip.', h: 'Whip 50 ml of cream with 1 teaspoon of condensed milk and a tiny pinch of salt until thick but still pourable, then pour it slowly over phin coffee with condensed milk.' },
    ru: { d: 'Из вьетнамского Хюэ: кофе из фина со сгущёнкой и слегка солёными взбитыми сливками сверху. Соль смягчает горечь — сладкое, солёное и горькое в одном глотке.', h: 'Взбейте 50 мл сливок с 1 чайной ложкой сгущёнки и крошечной щепоткой соли до густой, но текучей массы и медленно вылейте на кофе из фина со сгущёнкой.' },
  },
  {
    id: 'dalgona', n: 'Dalgona', nl: { tr: 'Dalgona kahve', de: 'Dalgona-Kaffee', en: 'Dalgona coffee', ru: 'Кофе дальгона' }, cc: 'KR', r: 'asia', k: 'cold',
    tr: { d: 'Hazır kahve, şeker ve sıcak suyun eşit ölçüde çırpılmasıyla oluşan koyu, karamel renkli köpük soğuk sütün üstüne konur. 2020\'de dünyada çok yayıldı; adını Kore\'nin bal peteği şekerlemesinden alır.', h: '2 yemek kaşığı hazır kahve, 2 yemek kaşığı şeker ve 2 yemek kaşığı sıcak suyu mikser ya da çırpma teliyle kabarık bir krema olana kadar çırp. Buzlu soğuk sütün üstüne kaşıkla koy.' },
    de: { d: 'Instantkaffee, Zucker und heißes Wasser zu gleichen Teilen werden zu einem dicken, karamellfarbenen Schaum geschlagen und auf kalte Milch gesetzt. 2020 weltweit viral; benannt nach einer koreanischen Waben-Süßigkeit.', h: 'Je 2 Esslöffel Instantkaffee, Zucker und heißes Wasser mit Mixer oder Schneebesen zu einer festen Creme schlagen und auf kalte Milch mit Eis löffeln.' },
    en: { d: 'Equal parts instant coffee, sugar and hot water whipped into a thick, caramel-coloured foam and spooned onto cold milk. Went viral worldwide in 2020; named after a Korean honeycomb sweet.', h: 'Whip 2 tablespoons each of instant coffee, sugar and hot water with a mixer or whisk until thick and fluffy, then spoon onto cold milk with ice.' },
    ru: { d: 'Растворимый кофе, сахар и горячая вода в равных частях взбиваются в густую карамельную пену, которую выкладывают на холодное молоко. Стал вирусным в 2020 году; назван в честь корейской сотовой сладости.', h: 'Взбейте по 2 столовые ложки растворимого кофе, сахара и горячей воды миксером или венчиком до пышного крема и выложите на холодное молоко со льдом.' },
  },
  {
    id: 'hint-filtre-kahvesi', n: 'South Indian filter coffee', nl: { tr: 'Güney Hindistan filtre kahvesi', de: 'Südindischer Filterkaffee', ru: 'Южноиндийский фильтр-кофе' }, cc: 'IN', r: 'asia', k: 'milk',
    tr: { d: 'Kahve ve hindiba (cikori) karışımı, iki katlı metal bir filtrede yavaş yavaş damlatılır, sıcak süt ve şekerle karıştırılır. Bardak (tumbler) ile kâse (dabarah) arasında yüksekten dökülerek köpürtülür.', h: 'Filtrenin üst haznesine 2–3 yemek kaşığı kahve-hindiba karışımı koy, kaynar su dök, 10–15 dakika damlamasını bekle. 2–3 yemek kaşığı bu yoğun kahveyi 150 ml sıcak süt ve şekerle karıştır, iki kap arasında dökerek köpürt.' },
    de: { d: 'Eine Mischung aus Kaffee und Zichorie tropft langsam durch einen zweiteiligen Metallfilter und wird mit heißer Milch und Zucker gemischt. Zum Aufschäumen wird sie aus der Höhe zwischen Becher (Tumbler) und Schale (Dabarah) hin- und hergegossen.', h: '2–3 Esslöffel Kaffee-Zichorie-Mischung in den oberen Filter geben, mit kochendem Wasser übergießen und 10–15 Minuten tropfen lassen. 2–3 Esslöffel des Konzentrats mit 150 ml heißer Milch und Zucker mischen und durch Umgießen aufschäumen.' },
    en: { d: 'A blend of coffee and chicory drips slowly through a two-part metal filter and is mixed with hot milk and sugar. It is frothed by pouring it from a height between a tumbler and a dabarah bowl.', h: 'Put 2–3 tablespoons of coffee-chicory blend in the top chamber, pour in boiling water and let it drip for 10–15 minutes. Mix 2–3 tablespoons of the decoction with 150 ml of hot milk and sugar and froth by pouring between two cups.' },
    ru: { d: 'Смесь кофе и цикория медленно капает через двухъярусный металлический фильтр и смешивается с горячим молоком и сахаром. Пену взбивают, переливая напиток с высоты между стаканом (тамблер) и чашей (дабара).', h: 'Положите 2–3 столовые ложки кофе с цикорием в верхнюю часть фильтра, залейте кипятком и дайте прокапать 10–15 минут. Смешайте 2–3 столовые ложки концентрата со 150 мл горячего молока и сахаром и вспеньте, переливая из чашки в чашку.' },
  },
  {
    id: 'kopi-tubruk', n: 'Kopi tubruk', nl: { ru: 'Копи тубрук' }, cc: 'ID', r: 'asia', k: 'black',
    tr: { d: 'Endonezya\'nın, özellikle Cava\'nın gündelik kahvesi: iri çekilmiş kahve ve şeker doğrudan bardağa konur, üstüne kaynar su dökülür. Telve dibe çöker, kahve süzülmeden içilir. Türk kahvesine biraz benzer.', h: 'Bardağa 1–2 yemek kaşığı orta-iri çekilmiş kahve ve isteğe göre şeker koy, 150 ml kaynar su dök, karıştır. 3–4 dakika telvenin çökmesini bekle, dibe gelmeden iç.' },
    de: { d: 'Der Alltagskaffee Indonesiens, besonders auf Java: Grob gemahlener Kaffee und Zucker kommen direkt ins Glas und werden mit kochendem Wasser übergossen. Der Satz sinkt ab, getrunken wird ungefiltert – ein wenig wie Türkischer Mokka.', h: '1–2 Esslöffel mittelgrob gemahlenen Kaffee und nach Wunsch Zucker ins Glas geben, mit 150 ml kochendem Wasser aufgießen und umrühren. 3–4 Minuten absetzen lassen und den Satz im Glas lassen.' },
    en: { d: 'Indonesia\'s everyday coffee, especially on Java: coarse coffee and sugar go straight into the glass and boiling water is poured over. The grounds sink and it is drunk unfiltered – a little like Turkish coffee.', h: 'Put 1–2 tablespoons of medium-coarse coffee and sugar to taste in a glass, pour over 150 ml of boiling water and stir. Wait 3–4 minutes for the grounds to settle and stop before the bottom.' },
    ru: { d: 'Повседневный кофе Индонезии, особенно Явы: крупно молотый кофе и сахар засыпают прямо в стакан и заливают кипятком. Гуща оседает, пьют без фильтрации — немного похоже на кофе по-турецки.', h: 'Положите в стакан 1–2 столовые ложки кофе среднекрупного помола и сахар по вкусу, залейте 150 мл кипятка и размешайте. Подождите 3–4 минуты, пока осядет гуща, и не допивайте до дна.' },
  },
  {
    id: 'yuanyang', n: 'Yuenyeung', nl: { tr: 'Yuanyang (kahve + çay)', de: 'Yuenyeung (Kaffee + Tee)', en: 'Yuenyeung (coffee + tea)', ru: 'Юаньян (кофе + чай)' }, cc: 'HK', r: 'asia', k: 'milk',
    tr: { d: 'Hong Kong\'un "cha chaan teng" denen kafelerinin içeceği: kahve ile güçlü, sütlü Hong Kong çayının karışımı. Adı, hep çift gezen mandalina ördeğinden gelir. Sıcak ya da buzlu içilir.', h: 'Güçlü siyah çayı demleyip buharlaşmış ya da yoğunlaştırılmış sütle karıştır. 3 ölçü sütlü çayı 1 ölçü sıcak kahveyle birleştir, isteğe göre şeker ve buz ekle.' },
    de: { d: 'Getränk der Hongkonger „Cha Chaan Teng“-Cafés: eine Mischung aus Kaffee und starkem Hongkong-Milchtee. Benannt nach den Mandarinenten, die immer als Paar auftreten. Heiß oder mit Eis.', h: 'Starken Schwarztee brühen und mit Kondens- oder Kaffeemilch mischen. 3 Teile Milchtee mit 1 Teil heißem Kaffee verbinden, nach Wunsch süßen und mit Eis servieren.' },
    en: { d: 'A drink from Hong Kong\'s "cha chaan teng" cafés: coffee mixed with strong Hong Kong milk tea. Named after mandarin ducks, which always appear in pairs. Served hot or iced.', h: 'Brew strong black tea and mix it with evaporated or condensed milk. Combine 3 parts milk tea with 1 part hot coffee, sweeten if you like and serve hot or over ice.' },
    ru: { d: 'Напиток гонконгских кафе «ча чаан тенг»: смесь кофе с крепким гонконгским чаем с молоком. Назван в честь уток-мандаринок, которые всегда держатся парой. Пьют горячим или со льдом.', h: 'Заварите крепкий чёрный чай и смешайте со сгущённым или концентрированным молоком. Соедините 3 части чая с молоком и 1 часть горячего кофе, по желанию добавьте сахар и лёд.' },
  },
  {
    id: 'japon-buzlu-kahve', n: 'Japanese iced coffee', nl: { tr: 'Japon usulü buzlu kahve', de: 'Japanischer Eiskaffee', ru: 'Холодный кофе по-японски' }, cc: 'JP', r: 'asia', k: 'cold', key: 'v60-guide',
    tr: { d: 'Japonya\'nın kissaten denen klasik kahvehanelerinden yayılan yöntem: filtre kahve sıcak demlenir ama doğrudan buzun üstüne damlar. Hemen soğuduğu için aroması kaybolmaz; cold brew\'dan daha canlı ve meyvemsidir.', h: 'Sürahiye 120 g buz koy. V60\'ta 30 g kahveyi sadece 280 ml sıcak suyla demle; kahve doğrudan buzun üstüne aksın. Karıştır, buzlu bardağa dök.' },
    de: { d: 'Methode aus den klassischen japanischen Kissaten-Cafés: Filterkaffee wird heiß gebrüht, tropft aber direkt auf Eis. Weil er sofort abkühlt, bleibt das Aroma erhalten – lebendiger und fruchtiger als Cold Brew.', h: '120 g Eis in die Karaffe geben. 30 g Kaffee im V60 mit nur 280 ml heißem Wasser brühen und direkt auf das Eis tropfen lassen. Umrühren und auf Eis servieren.' },
    en: { d: 'A method from Japan\'s classic kissaten coffee shops: filter coffee is brewed hot but drips straight onto ice. Because it cools instantly the aroma stays – brighter and fruitier than cold brew.', h: 'Put 120 g of ice in the carafe. Brew 30 g of coffee in a V60 with just 280 ml of hot water so it drips straight onto the ice. Stir and pour over fresh ice.' },
    ru: { d: 'Способ из классических японских кофеен кисатэн: фильтр-кофе заваривают горячим, но он капает прямо на лёд. Мгновенно остывая, кофе сохраняет аромат — ярче и фруктовее колд брю.', h: 'Положите в графин 120 г льда. Заварите в V60 30 г кофе всего 280 мл горячей воды, чтобы кофе стекал прямо на лёд. Размешайте и налейте в стакан со льдом.' },
  },
  {
    id: 'flat-white', n: 'Flat white', nl: { ru: 'Флэт уайт' }, cc: 'AU', r: 'asia', k: 'milk', key: 'latte-cappuccino-flat-white',
    tr: { d: 'Avustralya ve Yeni Zelanda\'nın ikisinin de sahiplendiği kahve: çift espresso ve ince, ipeksi (mikro köpüklü) süt. Latteden küçük ve daha kahve tadındadır.', h: 'Çift espresso hazırla, 120 ml sütü çok az hava katarak ipeksi köpürt ve 160–180 ml\'lik fincanda espressonun üstüne dök.' },
    de: { d: 'Australien und Neuseeland beanspruchen ihn beide: doppelter Espresso mit feinem, seidigem Mikroschaum. Kleiner und kaffeebetonter als ein Latte.', h: 'Einen doppelten Espresso zubereiten, 120 ml Milch mit wenig Luft seidig aufschäumen und in einer 160–180-ml-Tasse über den Espresso gießen.' },
    en: { d: 'Both Australia and New Zealand claim it: a double espresso with thin, silky microfoam milk. Smaller and more coffee-forward than a latte.', h: 'Make a double espresso, steam 120 ml of milk with very little air into silky microfoam and pour it over the espresso in a 160–180 ml cup.' },
    ru: { d: 'Его считают своим и Австралия, и Новая Зеландия: двойной эспрессо и тонкое шелковистое молоко с микропеной. Меньше латте и с более выраженным вкусом кофе.', h: 'Приготовьте двойной эспрессо, взбейте 120 мл молока с минимумом воздуха до шелковистой микропены и влейте в эспрессо в чашке на 160–180 мл.' },
  },

  // ——— Amerika ———
  {
    id: 'cafe-de-olla', n: 'Café de olla', nl: { ru: 'Кафе де олья' }, cc: 'MX', r: 'americas', k: 'special',
    tr: { d: 'Meksika\'nın "tencere kahvesi": kil bir tencerede tarçın ve piloncillo (işlenmemiş esmer şeker) ile pişirilir. Baharatlı, tatlı ve sıcacıktır; kil tencere tadına toprak bir not katar.', h: '500 ml suya 1 tarçın çubuğu ve 40 g esmer şeker koy, şeker eriyene kadar kaynat. Ateşten alıp 3 yemek kaşığı iri çekilmiş kahve ekle, 5 dakika demlendir, süz.' },
    de: { d: 'Mexikos „Topfkaffee“: im Tontopf mit Zimt und Piloncillo (unraffiniertem Rohrzucker) gekocht. Würzig, süß und wärmend; der Tontopf gibt eine erdige Note.', h: '500 ml Wasser mit 1 Zimtstange und 40 g braunem Zucker aufkochen, bis der Zucker gelöst ist. Vom Herd nehmen, 3 Esslöffel grob gemahlenen Kaffee einrühren, 5 Minuten ziehen lassen und abseihen.' },
    en: { d: 'Mexico\'s "pot coffee": simmered in a clay pot with cinnamon and piloncillo (unrefined cane sugar). Spiced, sweet and warming; the clay adds an earthy note.', h: 'Boil 500 ml of water with 1 cinnamon stick and 40 g of brown sugar until the sugar dissolves. Take it off the heat, stir in 3 tablespoons of coarse coffee, steep for 5 minutes and strain.' },
    ru: { d: 'Мексиканский «кофе из горшка»: его варят в глиняном горшке с корицей и пилонсильо (нерафинированным тростниковым сахаром). Пряный, сладкий и согревающий; глина добавляет землистую нотку.', h: 'Вскипятите 500 мл воды с палочкой корицы и 40 г коричневого сахара, пока сахар не растворится. Снимите с огня, всыпьте 3 столовые ложки кофе крупного помола, настаивайте 5 минут и процедите.' },
  },
  {
    id: 'cafe-cubano', n: 'Café cubano', nl: { tr: 'Küba kahvesi (café cubano)', de: 'Kubanischer Kaffee (Café cubano)', en: 'Cuban coffee (café cubano)', ru: 'Кофе по-кубински (café cubano)' }, cc: 'CU', r: 'americas', k: 'black',
    tr: { d: 'Şekerle birlikte demlenen kısa, çok tatlı espresso. İlk damlalar şekerle çırpılarak "espumita" denen açık renkli bir köpük yapılır. Küba\'da ve Miami\'de günün her saatinde, küçük bardaklarda paylaşılarak içilir.', h: 'Moka pot\'u kur. Gelen ilk bir iki yemek kaşığı kahveyi 2 yemek kaşığı şekerle açık renkli krema olana kadar çırp. Kalan kahve gelince kremaya ekle, karıştır ve küçük fincanlara dök.' },
    de: { d: 'Ein kurzer, sehr süßer Espresso, mit Zucker gebrüht. Die ersten Tropfen werden mit Zucker zu einem hellen Schaum, der „Espumita“, geschlagen. Auf Kuba und in Miami zu jeder Tageszeit in kleinen Gläsern geteilt.', h: 'Mokkakanne aufsetzen. Die ersten ein, zwei Esslöffel Kaffee mit 2 Esslöffeln Zucker zu einer hellen Creme schlagen. Den restlichen Kaffee dazugießen, verrühren und in kleine Tassen füllen.' },
    en: { d: 'A short, very sweet espresso brewed with sugar. The first drops are whipped with sugar into a pale foam called "espumita". Shared from small cups at any hour in Cuba and Miami.', h: 'Start a moka pot. Whip the first tablespoon or two of coffee with 2 tablespoons of sugar into a pale cream. Add the rest of the coffee, stir and pour into small cups.' },
    ru: { d: 'Короткий, очень сладкий эспрессо, сваренный с сахаром. Первые капли взбивают с сахаром в светлую пенку «эспумиту». На Кубе и в Майами его пьют в любое время из маленьких чашек, делясь с друзьями.', h: 'Поставьте гейзерную кофеварку. Первые одну-две столовые ложки кофе взбейте с 2 столовыми ложками сахара в светлый крем. Влейте остальной кофе, размешайте и разлейте по маленьким чашкам.' },
  },
  {
    id: 'tinto', n: 'Tinto', nl: { ru: 'Тинто' }, cc: 'CO', r: 'americas', k: 'black', key: 'colombia-tinto',
    tr: { d: 'Kolombiya\'da sade siyah kahvenin adı. Küçük plastik bardaklarda, termoslu sokak satıcılarından alınır; hafif, genelde şekerli ve çok ucuzdur. Dünyanın en iyi kahvelerinden birini yetiştiren ülkenin günlük kahvesi.', h: '1 litre suya 40–50 g orta öğütülmüş kahve ve isteğe göre panela (esmer şeker) koy, kaynatıp 3–4 dakika demlendir, bez filtreden süz.' },
    de: { d: 'So heißt schwarzer Kaffee in Kolumbien. Er kommt in kleinen Plastikbechern von Straßenverkäufern mit Thermoskannen, ist leicht, meist gesüßt und sehr billig – der Alltagskaffee eines der besten Kaffeeländer.', h: '40–50 g mittelfein gemahlenen Kaffee und nach Wunsch Panela (Rohrzucker) in 1 Liter Wasser aufkochen, 3–4 Minuten ziehen lassen und durch einen Stofffilter seihen.' },
    en: { d: 'The Colombian name for plain black coffee. Sold in tiny plastic cups by street vendors with flasks; light, usually sweetened and very cheap – the everyday coffee of one of the world\'s best coffee-growing countries.', h: 'Bring 1 litre of water to the boil with 40–50 g of medium-ground coffee and panela (cane sugar) to taste, steep 3–4 minutes and strain through a cloth filter.' },
    ru: { d: 'Так в Колумбии называют простой чёрный кофе. Его продают в маленьких пластиковых стаканчиках уличные торговцы с термосами; лёгкий, обычно сладкий и очень дешёвый — повседневный кофе одной из лучших кофейных стран.', h: 'Доведите до кипения 1 литр воды с 40–50 г кофе среднего помола и панелой (тростниковым сахаром) по вкусу, настаивайте 3–4 минуты и процедите через тканевый фильтр.' },
  },
  {
    id: 'cafezinho', n: 'Cafezinho', nl: { ru: 'Кафезиньо' }, cc: 'BR', r: 'americas', k: 'black',
    tr: { d: 'Dünyanın en büyük kahve üreticisi Brezilya\'da "küçük kahve": küçük fincanlarda sert, tatlı, sade kahve. Evlerde, dükkânlarda, ofislerde misafire hemen ikram edilir; misafirperverliğin işaretidir.', h: 'Suyu şekerle birlikte ısıt, kaynamadan önce ateşten al, ince-orta çekilmiş kahveyi ekle, karıştır ve bez filtreden süz. Küçük fincanlarda servis et.' },
    de: { d: '„Kleiner Kaffee“ in Brasilien, dem größten Kaffeeproduzenten der Welt: starker, süßer schwarzer Kaffee in kleinen Tassen. Zu Hause, im Laden und im Büro sofort für Gäste – ein Zeichen der Gastfreundschaft.', h: 'Wasser mit Zucker erhitzen, kurz vor dem Kochen vom Herd nehmen, mittelfein gemahlenen Kaffee einrühren und durch einen Stofffilter seihen. In kleinen Tassen servieren.' },
    en: { d: '"Little coffee" in Brazil, the world\'s largest coffee producer: strong, sweet black coffee in small cups. Offered straight away to guests at home, in shops and offices – a sign of hospitality.', h: 'Heat water with sugar, take it off the heat just before it boils, stir in medium-fine coffee and strain through a cloth filter. Serve in small cups.' },
    ru: { d: '«Маленький кофе» в Бразилии, крупнейшем производителе кофе: крепкий, сладкий чёрный кофе в маленьких чашках. Его сразу предлагают гостям дома, в магазинах и офисах — знак гостеприимства.', h: 'Нагрейте воду с сахаром, снимите с огня перед закипанием, всыпьте кофе средне-мелкого помола, размешайте и процедите через тканевый фильтр. Подавайте в маленьких чашках.' },
  },
  {
    id: 'americano', n: 'Americano', nl: { ru: 'Американо' }, cc: 'US', r: 'americas', k: 'black', key: 'espresso-drinks',
    tr: { d: 'Espresso ve sıcak su: tadı filtre kahveye yakın ama espressonun aromasını taşır. İkinci Dünya Savaşı\'nda İtalya\'daki Amerikan askerlerinin espressoyu suyla incelttiği anlatılır.', h: 'Bir ya da iki espressonun üstüne 100–150 ml sıcak su ekle. Cremayı korumak için önce su, sonra espresso koyarsan adı "long black" olur.' },
    de: { d: 'Espresso mit heißem Wasser: schmeckt ähnlich wie Filterkaffee, aber mit Espresso-Aroma. Amerikanische Soldaten sollen im Zweiten Weltkrieg in Italien ihren Espresso so verdünnt haben.', h: '100–150 ml heißes Wasser zu ein oder zwei Espressi geben. Kommt zuerst das Wasser und dann der Espresso (Crema bleibt), heißt er „Long Black“.' },
    en: { d: 'Espresso topped up with hot water: close to filter coffee in taste but with espresso\'s aroma. American soldiers in Italy during the Second World War are said to have diluted their espresso this way.', h: 'Add 100–150 ml of hot water to one or two espressos. Water first and espresso on top (keeping the crema) is called a "long black".' },
    ru: { d: 'Эспрессо, разбавленный горячей водой: по вкусу близок к фильтр-кофе, но с ароматом эспрессо. Говорят, так разбавляли эспрессо американские солдаты в Италии во время Второй мировой войны.', h: 'Добавьте 100–150 мл горячей воды к одному-двум эспрессо. Если сначала налить воду, а сверху эспрессо (сохраняя крему), получится «лонг блэк».' },
  },
  {
    id: 'cold-brew', n: 'Cold brew', nl: { ru: 'Колд брю' }, cc: 'US', r: 'americas', k: 'cold', key: 'cold-brew-guide',
    tr: { d: 'İri çekilmiş kahvenin soğuk suda 12–24 saat demlenmesiyle yapılır. Hiç ısı görmediği için acılığı ve asiditesi azdır, tadı yumuşak ve çikolatamsıdır. Son yıllarda ABD\'den tüm dünyaya yayıldı.', h: '100 g iri çekilmiş kahveyi 1 litre soğuk suyla karıştır, buzdolabında 12–18 saat beklet, süz. Buz ve istersen sütle iç; konsantreyse suyla incelt.' },
    de: { d: 'Grob gemahlener Kaffee zieht 12–24 Stunden in kaltem Wasser. Weil er nie erhitzt wird, ist er wenig bitter und säurearm, weich und schokoladig. In den letzten Jahren von den USA aus weltweit beliebt.', h: '100 g grob gemahlenen Kaffee mit 1 Liter kaltem Wasser mischen, 12–18 Stunden im Kühlschrank ziehen lassen und filtern. Mit Eis und nach Wunsch Milch trinken; Konzentrat mit Wasser verdünnen.' },
    en: { d: 'Coarse coffee steeped in cold water for 12–24 hours. Because it never sees heat it is low in bitterness and acidity, smooth and chocolatey. It has spread from the USA around the world in recent years.', h: 'Mix 100 g of coarse coffee with 1 litre of cold water, leave in the fridge for 12–18 hours and strain. Drink over ice, with milk if you like; dilute concentrate with water.' },
    ru: { d: 'Кофе крупного помола настаивают в холодной воде 12–24 часа. Без нагрева он получается мягким, малокислотным, почти без горечи, с шоколадными нотами. В последние годы распространился из США по всему миру.', h: 'Смешайте 100 г кофе крупного помола с 1 литром холодной воды, оставьте в холодильнике на 12–18 часов и процедите. Пейте со льдом и по желанию с молоком; концентрат разбавьте водой.' },
  },
];
