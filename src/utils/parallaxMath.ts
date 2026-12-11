/**
 * Tiszta matematikai segédfüggvények a több-rétegű (scroll + mutató)
 * editorial parallax hatáshoz. Mellékhatásmentes, egységtesztelhető.
 */

export interface ParallaxInput {
  /** Görgetési haladás 0 (tetején) és 1 (hero elhagyva) között */
  scrollProgress: number;
  /** Normalizált mutató X pozíció -1 (bal) és +1 (jobb) között */
  pointerX: number;
  /** Normalizált mutató Y pozíció -1 (fent) és +1 (lent) között */
  pointerY: number;
  /** Desktop finom mutató engedélyezve van-e */
  enablePointer: boolean;
}

export interface ParallaxFrame {
  /** Épületfotó réteg transzformációi */
  photoX: number;
  photoY: number;
  photoScale: number;
  photoRotateX: number;
  photoRotateY: number;
  /** Napfény- és atmoszféraréteg eltolása */
  lightX: number;
  lightY: number;
  /** Bal oldali editorial szövegréteg eltolása és áttetszősége */
  textY: number;
  textOpacity: number;
  /** Előtér építészeti felirat / keret réteg eltolása */
  captionX: number;
  captionY: number;
  /** Görgetés közbeni finom sötétítő fátyol */
  scrollVeilOpacity: number;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * clamp(factor, 0, 1);
}

/**
 * Kiszámítja a hero szekció görgetési előrehaladását [0, 1] tartományban.
 */
export function computeScrollProgress(scrollY: number, heroHeight: number): number {
  if (heroHeight <= 0) {
    return 0;
  }
  return clamp(scrollY / heroHeight, 0, 1);
}

/**
 * Kiszámítja a több-rétegű, kifinomult építészeti parallax rétegek értékeit.
 * Minden érték GPU-gyorsított transform / opacity tulajdonságokhoz készül.
 */
export function computeParallaxFrame(input: ParallaxInput): ParallaxFrame {
  const s = clamp(input.scrollProgress, 0, 1);
  const px = input.enablePointer ? clamp(input.pointerX, -1, 1) : 0;
  const py = input.enablePointer ? clamp(input.pointerY, -1, 1) : 0;

  // 1. Épületfotó: mélyebb sík (lassabb süllyedés görgetéskor + finom 3D dőlés és enyhe nagyítás)
  const photoX = -px * 20 || 0;
  const photoY = s * 115 - py * 12 || 0;
  const photoScale = 1.07 + s * 0.1;
  const photoRotateY = px * 1.75 || 0;
  const photoRotateX = -py * 1.15 || 0;

  // 2. Meleg napfény / fénycsóva réteg: köztes sík (saját fény-eltolással)
  const lightX = px * 34 || 0;
  const lightY = -s * 42 + py * 24 || 0;

  // 3. Előtér editorial szöveg: enyhe ellentétes felfelé úszás és lágy halványulás
  const textY = -s * 46 || 0;
  const textOpacity = clamp(1 - s * 0.72, 0.28, 1);

  // 4. Előtér építészeti aláírás (Szent István tér 36. · Csorna): előtér mélységérzet
  const captionX = px * 10 || 0;
  const captionY = -s * 24 + py * 6 || 0;

  // 5. Görgetés közbeni mozi-fátyol a programok szekcióba való átmenethez
  const scrollVeilOpacity = clamp(s * 0.58, 0, 0.58);

  return {
    photoX,
    photoY,
    photoScale,
    photoRotateX,
    photoRotateY,
    lightX,
    lightY,
    textY,
    textOpacity,
    captionX,
    captionY,
    scrollVeilOpacity,
  };
}
