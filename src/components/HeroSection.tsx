import { useEffect, useRef, useState } from 'react';
import { HERO_CONTENT, HERO_IMAGE } from '../data/siteConfig';
import { scrollToSectionById } from '../utils/editorialHelpers';
import {
  computeParallaxFrame,
  computeScrollProgress,
  lerp,
} from '../utils/parallaxMath';

interface HeroSectionProps {
  onOpenUpcomingPrograms?: () => void;
}

export function HeroSection({ onOpenUpcomingPrograms }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const photoLayerRef = useRef<HTMLDivElement | null>(null);
  const lightLayerRef = useRef<HTMLDivElement | null>(null);
  const scrollVeilRef = useRef<HTMLDivElement | null>(null);
  const textLayerRef = useRef<HTMLDivElement | null>(null);
  const captionLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) {
      return;
    }

    const finePointerQuery = window.matchMedia('(pointer: fine)');
    let enablePointer = finePointerQuery.matches;

    const state = {
      targetScroll: 0,
      currentScroll: 0,
      targetPointerX: 0,
      targetPointerY: 0,
      currentPointerX: 0,
      currentPointerY: 0,
    };

    let rafId: number | null = null;

    const applyFrame = () => {
      const frame = computeParallaxFrame({
        scrollProgress: state.currentScroll,
        pointerX: state.currentPointerX,
        pointerY: state.currentPointerY,
        enablePointer,
      });

      if (photoLayerRef.current) {
        photoLayerRef.current.style.transform = `perspective(1400px) translate3d(${frame.photoX.toFixed(2)}px, ${frame.photoY.toFixed(2)}px, 0) scale(${frame.photoScale.toFixed(4)}) rotateX(${frame.photoRotateX.toFixed(3)}deg) rotateY(${frame.photoRotateY.toFixed(3)}deg)`;
      }

      if (lightLayerRef.current) {
        lightLayerRef.current.style.transform = `translate3d(${frame.lightX.toFixed(2)}px, ${frame.lightY.toFixed(2)}px, 0)`;
      }

      if (scrollVeilRef.current) {
        scrollVeilRef.current.style.opacity = frame.scrollVeilOpacity.toFixed(3);
      }

      if (textLayerRef.current) {
        textLayerRef.current.style.transform = `translate3d(0, ${frame.textY.toFixed(2)}px, 0)`;
        textLayerRef.current.style.opacity = frame.textOpacity.toFixed(3);
      }

      if (captionLayerRef.current) {
        captionLayerRef.current.style.transform = `translate3d(${frame.captionX.toFixed(2)}px, ${frame.captionY.toFixed(2)}px, 0)`;
      }
    };

    const tick = () => {
      // Selymes, tehetetlenségi (lerp) simítás a prémium mozgásérzetért
      state.currentScroll = lerp(state.currentScroll, state.targetScroll, 0.11);
      state.currentPointerX = lerp(state.currentPointerX, state.targetPointerX, 0.065);
      state.currentPointerY = lerp(state.currentPointerY, state.targetPointerY, 0.065);

      applyFrame();

      const settled =
        Math.abs(state.currentScroll - state.targetScroll) < 0.0004 &&
        Math.abs(state.currentPointerX - state.targetPointerX) < 0.0004 &&
        Math.abs(state.currentPointerY - state.targetPointerY) < 0.0004;

      if (settled) {
        state.currentScroll = state.targetScroll;
        state.currentPointerX = state.targetPointerX;
        state.currentPointerY = state.targetPointerY;
        applyFrame();
        rafId = null;
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const updateScrollTarget = () => {
      const heroHeight = sectionRef.current?.offsetHeight || window.innerHeight || 900;
      state.targetScroll = computeScrollProgress(window.scrollY, heroHeight);
      scheduleTick();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!enablePointer || !sectionRef.current) {
        return;
      }
      const rect = sectionRef.current.getBoundingClientRect();
      if (event.clientY > rect.bottom + 80) {
        return;
      }
      const normX = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const normY = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      state.targetPointerX = normX;
      state.targetPointerY = normY;
      scheduleTick();
    };

    const handlePointerLeave = () => {
      state.targetPointerX = 0;
      state.targetPointerY = 0;
      scheduleTick();
    };

    const handlePointerCapabilityChange = (event: MediaQueryListEvent) => {
      enablePointer = event.matches;
      if (!enablePointer) {
        state.targetPointerX = 0;
        state.targetPointerY = 0;
      }
      scheduleTick();
    };

    updateScrollTarget();
    applyFrame();

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('resize', updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    finePointerQuery.addEventListener?.('change', handlePointerCapabilityChange);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', updateScrollTarget);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      finePointerQuery.removeEventListener?.('change', handlePointerCapabilityChange);
    };
  }, []);

  const handleScrollToPrograms = () => {
    if (onOpenUpcomingPrograms) {
      onOpenUpcomingPrograms();
      return;
    }
    scrollToSectionById('programok');
  };

  return (
    <section
      ref={sectionRef}
      id="kezdolap"
      aria-label="Bemutatkozás"
      className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-br from-[#131715] via-[#171d1a] to-[#1d2420] lg:block lg:h-screen lg:min-h-[680px] lg:max-h-[1040px]"
    >
      {/* =====================================================================
          JOBB OLDALI (MOBILON FELSŐ) ÉPÜLETFOTÓ + TÖBB-RÉTEGŰ PARALLAX SZÍNPAD
          1. Görgetéshez és mutatóhoz kötött 3D építészeti parallax réteg
          2. Ultra-smooth Ken Burns lassú közelítés és oldalirányú mozgás
          3. Független mélységsíkú meleg napfény-pászma és fénycsóva
          4. Észrevétlen alfa-maszk a sötét antracit-erdőzöld háttérbe
         ===================================================================== */}
      <div
        data-testid="hero-media-stage"
        className="hero-photo-mask relative h-[46vh] min-h-[320px] max-h-[440px] w-full shrink-0 overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:max-h-none lg:w-[66%] xl:w-[65%]"
      >
        {/* 1. Mélységsík: 3D parallax konténer + Ken Burns épületfotó */}
        <div
          ref={photoLayerRef}
          data-testid="hero-parallax-photo"
          className="h-full w-full will-change-transform"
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
        </div>

        {/* Finom sötétített környezeti tónus, amely kiemeli a meleg napfény-pászmát */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#131715]/52 via-[#131715]/16 to-[#131715]/60"
        />

        {/* 2. Mélységsík: Független parallax mozgású napfény- és atmoszféraréteg */}
        <div
          ref={lightLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          {/* Fő meleg napfény- / reflektor-pászma (lágy elmosású SVG gradient, soft-light réteg) */}
          <div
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

          {/* Másodlagos lágy arany napfény-fátyol (overlay réteg) */}
          <div
            className="animate-sunlight-ambient pointer-events-none absolute -inset-x-[35%] top-0 h-[36%] blur-xl mix-blend-overlay"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,244,214,0) 0%, rgba(255,242,208,0.44) 48%, rgba(220,198,156,0.18) 76%, rgba(220,198,156,0) 100%)',
            }}
          />

          {/* Finom, mutatóval elmozduló meleg pezsgőarany fénymező (high-end mélységérzet) */}
          <div
            className="pointer-events-none absolute -inset-[12%] hidden mix-blend-soft-light lg:block"
            style={{
              background:
                'radial-gradient(46% 42% at 56% 46%, rgba(255, 244, 214, 0.34) 0%, rgba(220, 198, 156, 0.14) 45%, rgba(220, 198, 156, 0) 78%)',
            }}
          />
        </div>

        {/* 3. Mélységsík: Görgetésre elmélyülő színházi sötétítő fátyol */}
        <div
          ref={scrollVeilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#131715] opacity-0 will-change-[opacity]"
        />
      </div>

      {/* Előtér építészeti aláírás a jobb alsó sarokban (finom ellenirányú parallax réteg) */}
      <div
        ref={captionLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-8 z-20 hidden items-center gap-3 will-change-transform lg:flex xl:right-14"
      >
        <span className="h-px w-10 bg-[#dcc69c]/45" />
        <span className="font-serif text-xs italic tracking-[0.06em] text-[#f6f4ef]/75 drop-shadow-xs">
          Szent István tér 36. · Csorna
        </span>
      </div>

      {/* =====================================================================
          BAL OLDALI (MOBILON ALSÓ) EDITORIAL SZÖVEGES TARTALOM (ELŐTÉR SÍK)
         ===================================================================== */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-6 pb-14 pt-6 sm:px-10 lg:h-full lg:px-14 lg:pb-16 lg:pt-24">
        <div
          ref={textLayerRef}
          data-testid="hero-parallax-text"
          className="max-w-[540px] will-change-transform lg:max-w-[510px] xl:max-w-[560px]"
        >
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
