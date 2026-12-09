import { useState } from 'react';
import { HERO_CONTENT, HERO_IMAGE } from '../data/siteConfig';
import { scrollToSectionById } from '../utils/editorialHelpers';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  const handleScrollToPrograms = () => {
    scrollToSectionById('programok');
  };

  return (
    <section
      id="kezdolap"
      aria-label="Bemutatkozás"
      className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-br from-[#131715] via-[#171d1a] to-[#1d2420] lg:block lg:h-screen lg:min-h-[680px] lg:max-h-[1040px]"
    >
      {/* =====================================================================
          JOBB OLDALI (MOBILON FELSŐ) ÉPÜLETFOTÓ + FILMES ANIMÁCIÓS RÉTEGEK
          1. Ultra-smooth Ken Burns lassú közelítés és oldalirányú mozgás
          2. SVG/CSS alapú meleg napfény-pászma (felső szinttől a bejáratig)
          3. Lágy színátmenetes maszk a sötét háttérbe való észrevétlen olvadáshoz
         ===================================================================== */}
      <div
        data-testid="hero-media-stage"
        className="hero-photo-mask relative h-[46vh] min-h-[320px] max-h-[440px] w-full shrink-0 overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:max-h-none lg:w-[66%] xl:w-[65%]"
      >
        {!imageError ? (
          <img
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="animate-ken-burns h-full w-full select-none object-cover object-[35%_44%] lg:object-[10%_46%]"
          />
        ) : (
          /* Tartalék építészeti háttér, ha a kép nem tölthető be */
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#232b26] via-[#1a211d] to-[#131715] p-8 text-center">
            <p className="font-serif text-lg italic text-[#dcc69c]/75">
              Csornai Városi Művelődési Központ — 9300 Csorna, Szent István tér 36.
            </p>
          </div>
        )}

        {/* Finom sötétített környezeti tónus, amely kiemeli a meleg napfény-pászmát */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#131715]/52 via-[#131715]/16 to-[#131715]/60"
        />

        {/* 1. Fő meleg napfény- / reflektor-pászma (lágy elmosású SVG gradient, soft-light réteg) */}
        <div
          aria-hidden="true"
          data-testid="sunlight-sweep-beam"
          className="animate-sunlight-sweep pointer-events-none absolute -inset-x-[35%] top-0 h-[52%] blur-2xl mix-blend-soft-light"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <defs>
              <linearGradient id="warmSunlightBeam" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fff4d6" stopOpacity="0" />
                <stop offset="26%" stopColor="#f5dfb3" stopOpacity="0.48" />
                <stop offset="50%" stopColor="#fff8e6" stopOpacity="0.96" />
                <stop offset="74%" stopColor="#dcc69c" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#dcc69c" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="100" height="100" fill="url(#warmSunlightBeam)" />
          </svg>
        </div>

        {/* 2. Másodlagos lágy arany napfény-fátyol (overlay réteg a homlokzat meleg kiemeléséhez) */}
        <div
          aria-hidden="true"
          className="animate-sunlight-ambient pointer-events-none absolute -inset-x-[35%] top-0 h-[36%] blur-xl mix-blend-overlay"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,244,214,0) 0%, rgba(255,242,208,0.44) 48%, rgba(220,198,156,0.18) 76%, rgba(220,198,156,0) 100%)',
          }}
        />
      </div>

      {/* =====================================================================
          BAL OLDALI (MOBILON ALSÓ) EDITORIAL SZÖVEGES TARTALOM
         ===================================================================== */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-6 pb-14 pt-6 sm:px-10 lg:h-full lg:px-14 lg:pb-16 lg:pt-24">
        <div className="max-w-[540px] lg:max-w-[510px] xl:max-w-[560px]">
          {/* Felső apró, ritkított nagybetűs címke */}
          <p className="animate-editorial-reveal text-[11px] font-medium tracking-[0.26em] text-[#dcc69c] sm:text-xs">
            {HERO_CONTENT.kicker}
          </p>

          {/* Főcím: letisztult sans-serif + klasszikus talpas dőlt kiemelés */}
          <h1 className="animate-editorial-reveal-delay-1 mt-6 text-[#f6f4ef] [text-wrap:balance]">
            <span className="block font-sans text-[clamp(2.25rem,4vw,3.6rem)] font-light leading-[1.12] tracking-[-0.02em]">
              {HERO_CONTENT.titlePrimary}
            </span>
            <span className="mt-1 block font-serif text-[clamp(2.55rem,4.5vw,4.15rem)] font-normal italic leading-[1.06] tracking-[-0.01em] text-[#f3ebdc]">
              {HERO_CONTENT.titleAccent}
            </span>
          </h1>

          {/* Rövid bevezető szöveg */}
          <p className="animate-editorial-reveal-delay-2 mt-7 max-w-[44ch] text-[15px] font-light leading-[1.75] text-[#f6f4ef]/80 sm:text-base">
            {HERO_CONTENT.lead}
          </p>

          {/* Átlátszó, vékony keretes, lekerekített gomb: Aktuális programok — */}
          <div className="animate-editorial-reveal-delay-3 mt-10">
            <button
              type="button"
              onClick={handleScrollToPrograms}
              className="group inline-flex min-h-[48px] items-center gap-4 rounded-full border border-[#dcc69c]/50 bg-transparent px-7 py-3 text-sm font-normal tracking-[0.04em] text-[#f6f4ef] transition-all duration-200 hover:border-[#dcc69c] hover:bg-[#dcc69c]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dcc69c]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#131715] whitespace-nowrap cursor-pointer"
            >
              <span>{HERO_CONTENT.ctaLabel}</span>
              <span
                aria-hidden="true"
                className="inline-block text-[#dcc69c] transition-transform duration-200 group-hover:translate-x-1"
              >
                —
              </span>
            </button>
          </div>
        </div>

        {/* Diszkrét alsó görgetési jelző (csak desktop nézetben) */}
        <div className="pointer-events-auto absolute bottom-8 left-14 hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={handleScrollToPrograms}
            className="group inline-flex items-center gap-3 py-1 text-[11px] font-normal tracking-[0.22em] uppercase text-[#dcc69c]/65 transition-colors duration-200 hover:text-[#dcc69c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c] cursor-pointer"
          >
            <span className="h-px w-8 bg-[#dcc69c]/40 transition-all duration-200 group-hover:w-12 group-hover:bg-[#dcc69c]" />
            <span>Műsor és információk</span>
          </button>
        </div>
      </div>
    </section>
  );
}
