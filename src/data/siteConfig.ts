/**
 * ============================================================================
 * CSORNAI VÁROSI MŰVELŐDÉSI KÖZPONT — SZERKESZTHETŐ TARTALMI KONFIGURÁCIÓ
 * ============================================================================
 * Ebben a fájlban egyetlen helyen módosíthatók:
 *  1. A nyitókép elérési útja (alapértelmezett csatolt épületfotó: muvhaz-csorna.jpg)
 *  2. A nyitószekció szövegei
 *  3. Az aktuális valós programok (időrendben, plakáttal, jegy- és Facebook-linkkel)
 *  4. Az intézmény elérhetőségei és hivatalos Facebook-oldala
 */

export interface ProgramItem {
  /** Egyedi azonosító */
  id: string;
  /** Program műfaja / kategóriája (szöveges feliratként jelenik meg, kapszulák nélkül) */
  category: string;
  /** Nap száma (pl. "12") */
  day: string;
  /** Hónap magyarul (pl. "december") */
  month: string;
  /** Év és hét napja (pl. "2026 · szombat") */
  yearAndWeekday: string;
  /** Opcionális ISO dátum (pl. "2026-12-20T17:00") — hiányában a magyar dátummezőkből számolódik */
  isoDate?: string;
  /** Esemény címe */
  title: string;
  /** Rövid leírás */
  description: string;
  /** Opcionális kiegészítő programsor (pl. kapcsolódó vásár vagy jegyinformáció) */
  companionNote?: string;
  /** Kezdési időpont (pl. "19:00") */
  time: string;
  /** Helyszín */
  venue: string;
  /** Részletesebb tudnivalók (lenyitáskor jelenik meg) */
  ticketNote: string;
  /** Opcionális online jegyvásárlási hivatkozás */
  ticketUrl?: string;
  /** Opcionális jegyvásárlási gomb felirata */
  ticketUrlLabel?: string;
  /** Opcionális Facebook-esemény vagy bejegyzés hivatkozás */
  facebookEventUrl?: string;
  /** Opcionális Facebook gomb felirata (alapértelmezett: "Facebook esemény") */
  facebookEventLabel?: string;
  /** Opcionális eseményplakát / borítókép elérési útja */
  posterSrc?: string;
  /** Opcionális eseményplakát akadálymentes leírása */
  posterAlt?: string;
  /** Kép tájolása a harmonikus megjelenítéshez */
  posterOrientation?: 'portrait' | 'landscape';
}

export interface SocialLink {
  name: 'Facebook';
  label: string;
  handle: string;
  url: string;
}

export interface ContactInfo {
  institutionName: string;
  monogram: string;
  address: string;
  phoneLabel: string;
  phoneDisplay: string;
  phoneDialNumber: string;
  email: string;
  openingNote: string;
  socials: SocialLink[];
}

/* ----------------------------------------------------------------------------
   1. ÉPÜLETFOTÓ (muvhaz-csorna.jpg)
   Saját tárhelyen történő használatnál a `src` értéke egyszerűen átírható
   pl. "./muvhaz-csorna.jpg" elérési útra.
   ---------------------------------------------------------------------------- */
export const HERO_IMAGE = {
  src: '/assets/aistudio/muvhaz-csorna_09154bf4.jpg',
  alt: 'A Csornai Városi Művelődési Központ épületének homlokzata a MŰVELŐDÉSI KÖZPONT felirattal, zöld fák lombkoronájával keretezve',
};

/* ----------------------------------------------------------------------------
   2. HERO SZEKCIÓ SZÖVEGEI
   ---------------------------------------------------------------------------- */
export const HERO_CONTENT = {
  kicker: 'KULTÚRA • KÖZÖSSÉG • ÉLMÉNY',
  titlePrimary: 'Csornai Városi',
  titleAccent: 'Művelődési Központ',
  lead: 'Városunk kulturális otthona: koncertek, színházi estek, kiállítások és közösségi programok egy helyen.',
  ctaLabel: 'Aktuális programok',
};

/* ----------------------------------------------------------------------------
   3. AKTUÁLIS PROGRAMOK (valós, megadott események időrendben)
   ---------------------------------------------------------------------------- */
export const FEATURED_PROGRAMS: ProgramItem[] = [
  {
    id: 'meteorock-unnepi-jotekonysagi-koncert-2026',
    category: 'Jótékonysági koncert',
    day: '12',
    month: 'december',
    yearAndWeekday: '2026 · szombat',
    title: 'MeteoRock Ünnepi jótékonysági koncert',
    description:
      'A MeteoRock zenekar idei ingyenes szezonzáró ünnepi koncertje a jótékonyság jegyében, Kéry Mónika megsegítéséhez.',
    companionNote: 'Ingyenes jótékonysági koncert · Kéry Mónika megsegítéséhez',
    time: '19:00',
    venue: 'Városi Művelődési Központ, Csorna',
    ticketNote:
      'A belépés ingyenes. A koncert a jótékonyság jegyében, Kéry Mónika megsegítéséért kerül megrendezésre a Városi Művelődési Központ Csorna és a MeteoRock zenekar szervezésében.',
    facebookEventUrl: 'https://www.facebook.com/events/1464850315733858',
    posterSrc: '/assets/events/fb_1464850315733858.jpg',
    posterAlt:
      'MeteoRock Ünnepi jótékonysági koncert plakát — 2026. december 12. szombat 19:00, Városi Művelődési Központ Csorna',
    posterOrientation: 'landscape',
  },
  {
    id: 'iii-adventi-gyertyagyujtas-2026',
    category: 'Csornai Advent',
    day: '13',
    month: 'december',
    yearAndWeekday: '2026 · vasárnap',
    title: 'III. adventi gyertyagyújtás',
    description:
      'Közreműködnek a Csornai Széchenyi István Általános Iskola tanulói.',
    companionNote: '14–19-ig: adventi vásár a Zenepavilon környékén',
    time: '17:00',
    venue: 'Zenepavilon',
    ticketNote:
      '„A karácsony csodája” — verses, dalos, táncos műsor a Csornai Széchenyi István Általános Iskola versmondói, táncosai és a Széchenyi Énekegyüttes előadásában (felkészítő tanárok: Simon Anikó és Szabó Rita). Ünnepi szónok: Erlitz Anita lelkész. 15 órától kézműves foglalkozás és papírszínház várja a gyerekeket és családokat a Művelődési Központban.',
    posterSrc:
      '/assets/aistudio/939636900_1798507135614617_980362656905852108_n_dae31a27.jpg',
    posterAlt:
      'Csornai Advent 2026 — III. gyertyagyújtás eseményplakát, december 13. vasárnap 17 óra, Zenepavilon',
    posterOrientation: 'portrait',
  },
  {
    id: 'iv-adventi-gyertyagyujtas-2026',
    category: 'Csornai Advent',
    day: '20',
    month: 'december',
    yearAndWeekday: '2026 · vasárnap',
    title: '4. adventi gyertyagyújtás',
    description:
      '„Meghitt karácsonyi dallamok rézfúvós hangszereken” — A Christmas Turné Band koncertje a Zenepavilonban.',
    companionNote: '14–19-ig: adventi vásár a Zenepavilon környékén',
    time: '17:00',
    venue: 'Zenepavilon',
    ticketNote:
      '15 órától kézműves foglalkozás és papírszínház várja a gyerekeket, családokat a Városi Művelődési Központban. Ünnepi szónok: Winkler Zsolt plébános. 14–19 óráig adventi vásár a Zenepavilon környékén.',
    facebookEventUrl:
      'https://www.facebook.com/photo/?fbid=1806117294853601&set=a.501609855304358',
    facebookEventLabel: 'Facebook bejegyzés',
    posterSrc: '/assets/events/fb_1806117294853601.jpg',
    posterAlt:
      'Csornai Advent 2026 — 4. gyertyagyújtás plakát, december 20. vasárnap 17 óra, A Christmas Turné Band koncertje a Zenepavilonban',
    posterOrientation: 'portrait',
  },
  {
    id: 'aradi-varga-show-a-mi-hangunk-melyebb-2027',
    category: 'Aradi–Varga Show',
    day: '16',
    month: 'január',
    yearAndWeekday: '2027 · szombat',
    title: 'A mi hangunk mélyebb — Aradi–Varga Show',
    description:
      'Ajándékozzon nevetést karácsonyra! Lepje meg szeretteit egy közös élménnyel: 2027. január 16-án Csornára érkezik az Aradi–Varga páros legújabb műsora — vadonatúj poénok és hamisítatlan Aradi–Varga-humor egy estén.',
    companionNote: 'Jegyek online és személyesen a Városi Művelődési Központban',
    time: '19:00',
    venue: 'Városi Művelődési Központ, Csorna',
    ticketNote:
      'Belépőjegyek online a Tixa rendszerében, valamint személyesen a Csornai Városi Művelődési Központ jegypénztárában válthatók (H–P 08:00–15:30).',
    ticketUrl: 'https://www.tixa.hu/mihangunkmelyebb-csorna',
    ticketUrlLabel: 'Online jegyvásárlás',
    posterSrc: '/assets/aistudio/aradi-varga_duo_8a523742.jpg',
    posterAlt:
      'A mi hangunk mélyebb — új Aradi Varga Show plakát, Csorna Városi Művelődési Központ, 2027. január 16. szombat 19:00',
    posterOrientation: 'portrait',
  },
  {
    id: 'a-sziv-utjai-kiallitas-konyvbemutato-2027',
    category: 'Kiállítás · Könyvbemutató',
    day: '05',
    month: 'február',
    yearAndWeekday: '2027 · péntek',
    title: 'A Szív Útjai — kiállításmegnyitó, könyvbemutató és felolvasóest',
    description:
      'Kozma Alexandra Victoria első egyéni festménykiállítása, valamint A Szív Útja című könyv magyar nyelvű megjelenésének bemutatója és felolvasóestje Csornán.',
    companionNote: 'Időtartam: 17:00–18:30',
    time: '17:00',
    venue: 'Városi Művelődési Központ, Csorna',
    ticketNote:
      'Különleges irodalmi és képzőművészeti este, ahol A Szív Útja magyar nyelvű kiadása és az általa inspirált A Szív Útjai festménykollekció egyszerre mutatkozik be.',
    facebookEventUrl: 'https://www.facebook.com/events/1131186673218579',
    posterSrc: '/assets/events/fb_1131186673218579.jpg',
    posterAlt:
      'A Szív Útjai kiállításmegnyitó, könyvbemutató és felolvasóest Csornán — 2027. február 5. péntek 17:00',
    posterOrientation: 'landscape',
  },
  {
    id: 'susu-a-sarkany-kalandjai-2027',
    category: 'Zenés mesejáték',
    day: '07',
    month: 'február',
    yearAndWeekday: '2027 · vasárnap',
    title: 'SÜSÜ, a sárkány kalandjai',
    description:
      'Csukás István és Bergendy István kedvenc meséje nagyszínházi forgó díszlettel, szemkápráztató jelmezekkel, 2 méteres Süsüvel és eredeti, újrahangszerelt zenével.',
    companionNote: 'Jegyár: 5 900 Ft (2 éves korig ölben ülve ingyenes) · 16:00–17:30',
    time: '16:00',
    venue: 'Városi Művelődési Központ, Csorna',
    ticketNote:
      'A Gerbo Produkció előadása 5–12 éveseknek ajánlott. Jegyár gyermeknek és felnőttnek egységesen 5 900 Ft; 2 éves korig ölben ülve ingyenes. Online jegyvásárlás a Jegy.hu oldalon, személyesen a VMK jegypénztárában (H–P 08:00–15:30).',
    ticketUrl:
      'https://www.jegy.hu/program/susu-a-sarkany-kalandjai-zenes-mesejatek-201147/1550160',
    ticketUrlLabel: 'Online jegyvásárlás',
    facebookEventUrl: 'https://www.facebook.com/events/2301015817141447',
    posterSrc: '/assets/events/fb_2301015817141447.jpg',
    posterAlt:
      'SÜSÜ, a sárkány kalandjai — zenés mesejáték plakát, 2027. február 7. vasárnap 16:00, Városi Művelődési Központ Csorna',
    posterOrientation: 'landscape',
  },
  {
    id: 'fulop-viktor-onallo-estje-bolcsek-teglaja-2027',
    category: 'Dumaszínház · Humor',
    day: '13',
    month: 'február',
    yearAndWeekday: '2027 · szombat',
    title: 'Fülöp Viktor önálló estje — Bölcsek téglája',
    description:
      'Fülöp Viktor „Bölcsek téglája” című önálló stand-up estje Csornán, a Dumaszínház szervezésében. Műsorvezető: Csenki Attila.',
    companionNote: 'Műsorvezető: Csenki Attila',
    time: '18:00',
    venue: 'Városi Művelődési Központ, Csorna',
    ticketNote:
      'Az előadás egy fergeteges humorú nyomozás a mindennapi „főurak” — karbantartók, burkolók, fűtésszerelők és ingatlanosok — világában. Jegyek online a Dumaszínház Jegy.hu felületén válthatók.',
    ticketUrl:
      'https://dumaszinhaz.jegy.hu/program/bolcsek-teglaja-fulop-viktor-onallo-estje-musorvezeto-csenki-attila-200534/1541759',
    ticketUrlLabel: 'Online jegyvásárlás',
    facebookEventUrl: 'https://www.facebook.com/events/1719145786495946',
    posterSrc: '/assets/events/fb_1719145786495946.jpg',
    posterAlt:
      'Fülöp Viktor önálló estje Csornán (Mv. Csenki Attila) — 2027. február 13. szombat 18:00',
    posterOrientation: 'landscape',
  },
  {
    id: 'mosolyorszag-kiralynoje-operett-2027',
    category: 'Operett · Színház',
    day: '14',
    month: 'február',
    yearAndWeekday: '2027 · vasárnap',
    title: 'Mosolyország királynője — operett',
    description:
      'A legendás Németh Marika életét színpadra álmodó kétfelvonásos új magyar operett komédia, Kálmán Imre és Lehár Ferenc legszebb slágereivel.',
    companionNote: 'Mosoly Muzsika Produkció — Nagy Ibolya énekesnővel · 15:00–17:15',
    time: '15:00',
    venue: 'Városi Művelődési Központ, Csorna',
    ticketNote:
      'A kétfelvonásos operett Németh Marika születésének 100., halálának 30. évfordulója alkalmából készült. Jegyek online a Jegy.hu oldalon és személyesen a Városi Művelődési Központban válthatók.',
    ticketUrl:
      'https://nagyibolya.jegy.hu/program/kalman-lehar-pozsgai-mosolyorszag-kiralynoje-198205/1514245',
    ticketUrlLabel: 'Online jegyvásárlás',
    facebookEventUrl: 'https://www.facebook.com/events/1123066330625786',
    posterSrc: '/assets/events/fb_1123066330625786.jpg',
    posterAlt:
      'Mosolyország királynője operett plakát — 2027. február 14. vasárnap 15:00, Városi Művelődési Központ Csorna',
    posterOrientation: 'landscape',
  },
  {
    id: 'peter-sramek-jojj-velem-valentin-napi-turne-2027',
    category: 'Valentin-napi koncert',
    day: '19',
    month: 'február',
    yearAndWeekday: '2027 · péntek',
    title: 'Peter Srámek — Jöjj velem! Valentin-napi turné',
    description:
      'Peter Šrámek élő zenekaros Valentin-napi nagykoncertje Csornán: az RTL+ „A Király” filmzenei album saját dalai mellett Zámbó Jimmy legnépszerűbb slágerei is felcsendülnek vendégművészek közreműködésével.',
    companionNote: 'Kapunyitás: 18:00 · Jegyek 12 900 Ft-tól',
    time: '19:00',
    venue: 'Városi Művelődési Központ, Csorna',
    ticketNote:
      'A Mistral Music bemutatja: romantikus, nosztalgikus élő zenekaros est a Valentin-nap hangulatában. Kapunyitás 18:00, kezdés 19:00. Jegyek online a Jegyshop rendszerében válthatók (Bronz 12 900 Ft, Silver 14 300 Ft, Gold 15 700 Ft).',
    ticketUrl: 'https://jegyshop.com/e/peter-sramek-jojj-velem-csorna',
    ticketUrlLabel: 'Online jegyvásárlás',
    facebookEventUrl: 'https://www.facebook.com/events/1186175503985407',
    posterSrc: '/assets/events/fb_1186175503985407.jpg',
    posterAlt:
      'Peter Srámek — Jöjj velem! Valentin-napi élő nagykoncert plakát, 2027. február 19. péntek 19:00, Csorna VMK',
    posterOrientation: 'landscape',
  },
  {
    id: 'apostol-55-jubileumi-koncert-2027',
    category: 'Jubileumi koncert',
    day: '10',
    month: 'március',
    yearAndWeekday: '2027 · szerda',
    title: 'Apostol 55 — Jubileumi Koncert',
    description:
      'Az Apostol együttes 55 éves jubileumi koncertje Csornán, a Városi Művelődési Központ színpadán.',
    companionNote: 'Elővételi jegyár: 8 000 Ft · 19:00–21:00',
    time: '19:00',
    venue: 'Városi Művelődési Központ, Csorna',
    ticketNote:
      'Jegyek online kaphatók a Funcode rendszerében (elővételben 8 000 Ft). Szervezők: BerettyóRendezvény és Városi Művelődési Központ Csorna (Szent István tér 36.).',
    ticketUrl: 'https://nagytamasev.funcode.hu/events/189618',
    ticketUrlLabel: 'Online jegyvásárlás',
    facebookEventUrl: 'https://www.facebook.com/events/1545812467371563',
    posterSrc: '/assets/events/fb_1545812467371563.jpg',
    posterAlt:
      'Apostol 55 Jubileumi Koncert plakát — 2027. március 10. szerda 19:00, Városi Művelődési Központ Csorna',
    posterOrientation: 'portrait',
  },
];

/* ----------------------------------------------------------------------------
   4. ELÉRHETŐSÉGEK ÉS HIVATALOS FACEBOOK-OLDAL
   ---------------------------------------------------------------------------- */
export const CONTACT_INFO: ContactInfo = {
  institutionName: 'Csornai Városi Művelődési Központ',
  monogram: 'CSVMK',
  address: '9300 Csorna, Szent István tér 36.',
  phoneLabel: 'Telefon, fax',
  phoneDisplay: '96/261-251',
  phoneDialNumber: '+36 96 261 251',
  email: 'muvhaz@csorna.hu',
  openingNote: 'Ügyfélszolgálat és jegypénztár: H–P 08:00–15:30',
  socials: [
    {
      name: 'Facebook',
      label: 'Facebook',
      handle: 'muvhazcsorna',
      url: 'https://www.facebook.com/muvhazcsorna',
    },
  ],
};
