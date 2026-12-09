/**
 * ============================================================================
 * CSORNAI VÁROSI MŰVELŐDÉSI KÖZPONT — SZERKESZTHETŐ TARTALMI KONFIGURÁCIÓ
 * ============================================================================
 * Ebben a fájlban egyetlen helyen módosíthatók:
 *  1. A nyitókép elérési útja (alapértelmezett csatolt épületfotó: muvhaz-csorna.jpg)
 *  2. A nyitószekció szövegei
 *  3. Az aktuális valós programok (időrendben, plakáttal és jegylinkkel)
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
  /** Esemény címe */
  title: string;
  /** Rövid leírás */
  description: string;
  /** Opcionális kiegészítő programsor (pl. kapcsolódó vásár vagy jegyinformáció) */
  companionNote?: string;
  /** Kezdési időpont (pl. "10:00") */
  time: string;
  /** Helyszín */
  venue: string;
  /** Részletesebb tudnivalók (lenyitáskor jelenik meg) */
  ticketNote: string;
  /** Opcionális online jegyvásárlási hivatkozás */
  ticketUrl?: string;
  /** Opcionális jegyvásárlási gomb felirata */
  ticketUrlLabel?: string;
  /** Opcionális eseményplakát elérési útja */
  posterSrc?: string;
  /** Opcionális eseményplakát akadálymentes leírása */
  posterAlt?: string;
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
   3. AKTUÁLIS PROGRAMOK (csak valós, megadott események időrendben)
   ---------------------------------------------------------------------------- */
export const FEATURED_PROGRAMS: ProgramItem[] = [
  {
    id: 'szintetikus-jegpalya-megnyito-2026',
    category: 'Téli élmény',
    day: '12',
    month: 'december',
    yearAndWeekday: '2026 · szombat',
    title: 'Szintetikus jégpálya — Ünnepélyes megnyitó',
    description:
      'Lokálpatrióta vállalkozók összefogásával szintetikus jégpálya nyílik a Városháza előtti téren. A megnyitón a gyerekeknek kis meglepetéssel is készülünk! Találkozzunk a pályán, és szerezzünk együtt felejthetetlen téli élményeket Csornán.',
    companionNote:
      'Nyitvatartás: december 12. – január 17-ig · Köszönjük a Suzuki Molnárnak, Funtek Józsefnek, Petes Károlynak és Varga Péternek!',
    time: '10:00',
    venue: 'Városháza előtti tér',
    ticketNote:
      'Köszönjük a Suzuki Molnárnak, Funtek Józsefnek, Petes Károlynak és Varga Péternek, hogy hozzájárultak a kezdeményezés megvalósításához! Jegyárak: felnőtt 1000 Ft, diák 500 Ft, korcsolyakölcsönzés 1000 Ft/pár (6 éves kor alatt ingyenes, saját jégkorcsolyával is használható). Hétvégén és tanítási szünetben 10:00–20:00, iskolaidőben hétfőtől péntekig 14:15–19:45 között várja a korcsolyázókat.',
    posterSrc: '/assets/aistudio/jegpalya_5721cf38.jpeg',
    posterAlt:
      'Szintetikus Jégpálya Csornán eseményplakát — megnyitó december 12., szombat 10:00, Városháza előtti tér',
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
      'Belépőjegyek online a Tixa rendszerében, valamint személyesen a Csornai Városi Művelődési Központ jegypénztárában válthatók.',
    ticketUrl: 'https://www.tixa.hu/mihangunkmelyebb-csorna',
    ticketUrlLabel: 'Online jegyvásárlás',
    posterSrc: '/assets/aistudio/aradi-varga_duo_8a523742.jpg',
    posterAlt:
      'A mi hangunk mélyebb — új Aradi Varga Show plakát, Csorna Városi Művelődési Központ, 2027. január 16. szombat 19:00',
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
  openingNote: 'Ügyfélszolgálat és jegypénztár: H–P 9:00–17:00',
  socials: [
    {
      name: 'Facebook',
      label: 'Facebook',
      handle: 'muvhazcsorna',
      url: 'https://www.facebook.com/muvhazcsorna',
    },
  ],
};
