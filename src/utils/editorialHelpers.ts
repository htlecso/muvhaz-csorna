import type { ContactInfo, ProgramItem } from '../data/siteConfig';

/**
 * Telefonszám átalakítása szabványos `tel:` hivatkozássá.
 * Megtartja a kezdő `+` jelet és a számjegyeket, eltávolítja a szóközöket és kötőjeleket.
 */
export function formatTelHref(phoneDisplay: string): string {
  const trimmed = phoneDisplay.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) {
    return '';
  }
  return `tel:${hasPlus ? '+' : ''}${digits}`;
}

/**
 * E-mail cím átalakítása szabványos `mailto:` hivatkozássá.
 */
export function formatMailtoHref(email: string): string {
  const cleaned = email.trim();
  if (!cleaned || !cleaned.includes('@')) {
    return '';
  }
  return `mailto:${cleaned}`;
}

/**
 * Teljes, akadálymentes magyar dátum- és időpontleírás összeállítása egy programhoz.
 */
export function formatProgramAriaDate(program: Pick<ProgramItem, 'day' | 'month' | 'yearAndWeekday' | 'time'>): string {
  return `${program.month} ${program.day}., ${program.yearAndWeekday}, ${program.time}`;
}

/**
 * Ellenőrzi, hogy az oldal alapvető szerkeszthető adatai hiánytalanok-e.
 */
export function validateEditorialData(
  imageSrc: string,
  programs: ProgramItem[],
  contact: ContactInfo
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!imageSrc.trim()) {
    errors.push('Hiányzik a nyitókép elérési útja.');
  }

  if (programs.length === 0) {
    errors.push('Legalább egy kiemelt program megadása szükséges.');
  }

  for (const item of programs) {
    if (!item.title.trim() || !item.description.trim() || !item.time.trim() || !item.day.trim()) {
      errors.push(`Hiányos programadat: ${item.id || '(névtelen)'}`);
    }
  }

  if (!contact.institutionName.trim() || !contact.address.trim()) {
    errors.push('Hiányzik az intézmény neve vagy címe.');
  }

  if (!formatTelHref(contact.phoneDisplay)) {
    errors.push('Érvénytelen telefonszám formátum.');
  }

  if (!formatMailtoHref(contact.email)) {
    errors.push('Érvénytelen e-mail cím.');
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Kényelmes, akadálymentes görgetés a megadott szekcióhoz (figyelembe véve a
 * `prefers-reduced-motion` beállítást).
 */
export function scrollToSectionById(sectionId: string): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return false;
  }

  const target = document.getElementById(sectionId);
  if (!target) {
    return false;
  }

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  target.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });

  return true;
}
