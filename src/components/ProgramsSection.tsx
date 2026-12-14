import { useEffect, useMemo, useState } from 'react';
import { FEATURED_PROGRAMS, type ProgramItem } from '../data/siteConfig';
import { formatProgramAriaDate, scrollToSectionById } from '../utils/editorialHelpers';
import { partitionPrograms } from '../utils/programArchive';

export type ProgramViewTab = 'upcoming' | 'archive';

interface ProgramsSectionProps {
  activeTab: ProgramViewTab;
  onChangeTab: (tab: ProgramViewTab) => void;
}

export function ProgramsSection({ activeTab, onChangeTab }: ProgramsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activePoster, setActivePoster] = useState<ProgramItem | null>(null);
  const [failedPosters, setFailedPosters] = useState<Record<string, boolean>>({});
  const [now, setNow] = useState<Date>(() => new Date());

  // Automatikus időpont-ellenőrzés (éjfélkor / fülre visszatéréskor magától archivál)
  useEffect(() => {
    const refreshClock = () => setNow(new Date());
    const intervalId = window.setInterval(refreshClock, 60_000);
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refreshClock();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const { upcoming, archived } = useMemo(
    () => partitionPrograms(FEATURED_PROGRAMS, now),
    [now]
  );

  const isArchiveView = activeTab === 'archive';
  const displayedPrograms = isArchiveView ? archived : upcoming;

  const toggleProgram = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  useEffect(() => {
    setExpandedId(null);
  }, [activeTab]);

  useEffect(() => {
    if (!activePoster) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePoster(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePoster]);

  return (
    <section
      id="programok"
      aria-labelledby="programok-cim"
      className="relative border-t border-[#dcc69c]/15 bg-gradient-to-b from-[#161c19] to-[#19201c] py-20 sm:py-24 lg:py-28"
    >
      {/* Horgony az #archivum hivatkozáshoz */}
      <span id="archivum" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        {/* Szekció fejléc */}
        <div className="flex flex-col justify-between gap-6 pb-8 sm:flex-row sm:items-end lg:pb-10">
          <div>
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#dcc69c]">
              {isArchiveView ? 'Lezajlott események' : 'Kiemelt események'}
            </p>
            <h2
              id="programok-cim"
              className="mt-3 text-[#f6f4ef] [text-wrap:balance]"
            >
              {isArchiveView ? (
                <>
                  <span className="font-sans text-3xl font-light tracking-[-0.02em] sm:text-4xl">
                    Program{' '}
                  </span>
                  <span className="font-serif text-3xl font-normal italic text-[#f3ebdc] sm:text-4xl">
                    archívum
                  </span>
                </>
              ) : (
                <>
                  <span className="font-sans text-3xl font-light tracking-[-0.02em] sm:text-4xl">
                    Aktuális{' '}
                  </span>
                  <span className="font-serif text-3xl font-normal italic text-[#f3ebdc] sm:text-4xl">
                    programok
                  </span>
                </>
              )}
            </h2>
          </div>

          <p className="max-w-xs text-xs font-light leading-relaxed text-[#f6f4ef]/60 sm:text-right">
            {isArchiveView
              ? 'Korábbi rendezvényeink és kulturális estjeink visszatekintő gyűjteménye.'
              : 'Közelgő ünnepi rendezvényeink és kulturális eseményeink Csornán.'}
          </p>
        </div>

        {/* Minimalista, vonalas editorial fülváltó: Aktuális programok / Archívum */}
        <div
          role="tablist"
          aria-label="Programok nézet választó"
          className="mb-10 flex flex-wrap items-center gap-8 border-b border-[#dcc69c]/18 sm:gap-10 lg:mb-12"
        >
          <button
            type="button"
            role="tab"
            id="tab-aktualis"
            aria-selected={!isArchiveView}
            aria-controls="panel-programlista"
            onClick={() => onChangeTab('upcoming')}
            className={`relative inline-flex min-h-[44px] items-center gap-2.5 pb-3.5 text-xs tracking-[0.18em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c] cursor-pointer whitespace-nowrap ${
              !isArchiveView
                ? 'font-medium text-[#f6f4ef]'
                : 'font-normal text-[#f6f4ef]/55 hover:text-[#dcc69c]'
            }`}
          >
            <span>Aktuális programok</span>
            <span
              className={`font-serif text-sm tabular-nums ${
                !isArchiveView ? 'text-[#dcc69c]' : 'text-[#f6f4ef]/40'
              }`}
            >
              {upcoming.length}
            </span>
            {!isArchiveView && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-[2px] bg-[#dcc69c]"
              />
            )}
          </button>

          <button
            type="button"
            role="tab"
            id="tab-archivum"
            aria-selected={isArchiveView}
            aria-controls="panel-programlista"
            onClick={() => onChangeTab('archive')}
            className={`relative inline-flex min-h-[44px] items-center gap-2.5 pb-3.5 text-xs tracking-[0.18em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c] cursor-pointer whitespace-nowrap ${
              isArchiveView
                ? 'font-medium text-[#f6f4ef]'
                : 'font-normal text-[#f6f4ef]/55 hover:text-[#dcc69c]'
            }`}
          >
            <span>Archívum</span>
            <span
              className={`font-serif text-sm tabular-nums ${
                isArchiveView ? 'text-[#dcc69c]' : 'text-[#f6f4ef]/40'
              }`}
            >
              {archived.length}
            </span>
            {isArchiveView && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-[2px] bg-[#dcc69c]"
              />
            )}
          </button>
        </div>

        {/* Minimalista, nagy plakátos editorial programmegjelenítés */}
        <div
          id="panel-programlista"
          role="tabpanel"
          aria-labelledby={isArchiveView ? 'tab-archivum' : 'tab-aktualis'}
          className="divide-y divide-[#dcc69c]/18 border-y border-[#dcc69c]/18"
        >
          {displayedPrograms.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-2xl font-normal italic text-[#f3ebdc]/85">
                {isArchiveView
                  ? 'Még nincsenek archivált események.'
                  : 'Jelenleg nincs meghirdetett közelgő program.'}
              </p>
              {!isArchiveView && archived.length > 0 && (
                <button
                  type="button"
                  onClick={() => onChangeTab('archive')}
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#dcc69c]/45 px-6 py-2 text-xs font-normal tracking-[0.16em] uppercase text-[#f6f4ef] transition-colors duration-200 hover:border-[#dcc69c] hover:bg-[#dcc69c]/10 hover:text-[#dcc69c] cursor-pointer"
                >
                  <span>Archívum megtekintése</span>
                  <span aria-hidden="true" className="text-[#dcc69c]">
                    —
                  </span>
                </button>
              )}
            </div>
          ) : (
            displayedPrograms.map((program) => {
              const isExpanded = expandedId === program.id;
              const detailsPanelId = `program-reszletek-${program.id}`;
              const hasPoster = Boolean(program.posterSrc && !failedPosters[program.id]);

              return (
                <article
                  key={program.id}
                  className="py-10 sm:py-12 lg:py-14"
                >
                  <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Bal oldal: Dátum, időpont, cím és részletes leírás */}
                    <div
                      className={
                        hasPoster
                          ? 'flex flex-col justify-between lg:col-span-7 lg:py-2'
                          : 'lg:col-span-12'
                      }
                    >
                      {/* Dátum és kezdési időpont sor */}
                      <div
                        className="flex flex-wrap items-baseline justify-between gap-6 border-b border-[#dcc69c]/14 pb-6"
                        aria-label={formatProgramAriaDate(program)}
                      >
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`font-serif text-5xl font-normal leading-none tabular-nums sm:text-[3.5rem] ${
                              isArchiveView ? 'text-[#dcc69c]/65' : 'text-[#dcc69c]'
                            }`}
                          >
                            {program.day}
                          </span>
                          <div className="flex flex-col">
                            <span className="text-base font-medium tracking-[0.06em] text-[#f6f4ef]">
                              {program.month}
                            </span>
                            <span className="mt-0.5 text-xs font-light tabular-nums text-[#f6f4ef]/55">
                              {program.yearAndWeekday}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-baseline gap-3">
                          {isArchiveView && (
                            <>
                              <span className="text-[11px] font-normal tracking-[0.2em] uppercase text-[#dcc69c]/70">
                                Lezajlott
                              </span>
                              <span aria-hidden="true" className="text-[#dcc69c]/30">
                                ·
                              </span>
                            </>
                          )}
                          <span className="text-[11px] font-normal tracking-[0.18em] uppercase text-[#f6f4ef]/45">
                            Kezdés
                          </span>
                          <span className="font-sans text-xl font-medium tabular-nums tracking-[0.04em] text-[#f6f4ef]">
                            {program.time}
                          </span>
                        </div>
                      </div>

                      {/* Kategória, helyszín, cím és leírás */}
                      <div className="mt-7">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-normal tracking-[0.16em] uppercase text-[#dcc69c]/85">
                          <span>{program.category}</span>
                          <span aria-hidden="true" className="text-[#dcc69c]/40">
                            ·
                          </span>
                          <span>{program.venue}</span>
                        </div>

                        <h3 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#f6f4ef] sm:text-4xl [text-wrap:balance]">
                          {program.title}
                        </h3>

                        <p className="mt-5 max-w-[54ch] text-base font-light leading-[1.75] text-[#f6f4ef]/80">
                          {program.description}
                        </p>

                        {program.companionNote && (
                          <p
                            className={`mt-4 max-w-[54ch] text-[15px] font-normal leading-relaxed ${
                              isArchiveView ? 'text-[#dcc69c]/75' : 'text-[#dcc69c]'
                            }`}
                          >
                            {program.companionNote}
                          </p>
                        )}

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                          {!isArchiveView && program.ticketUrl && (
                            <a
                              href={program.ticketUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#dcc69c] bg-[#dcc69c]/14 px-5 py-2 text-xs font-medium tracking-[0.14em] uppercase text-[#f6f4ef] transition-colors duration-200 hover:bg-[#dcc69c]/24 hover:text-[#ffffff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dcc69c] whitespace-nowrap"
                            >
                              <span>{program.ticketUrlLabel || 'Online jegyvásárlás'}</span>
                              <span aria-hidden="true" className="text-[#dcc69c]">
                                ↗
                              </span>
                            </a>
                          )}

                          {program.facebookEventUrl && (
                            <a
                              href={program.facebookEventUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#dcc69c]/45 bg-transparent px-5 py-2 text-xs font-normal tracking-[0.14em] uppercase text-[#f6f4ef] transition-colors duration-200 hover:border-[#dcc69c] hover:bg-[#dcc69c]/10 hover:text-[#dcc69c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c] whitespace-nowrap"
                            >
                              <span>{program.facebookEventLabel || 'Facebook esemény'}</span>
                              <span aria-hidden="true" className="text-[#dcc69c]">
                                ↗
                              </span>
                            </a>
                          )}

                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            aria-controls={detailsPanelId}
                            onClick={() => toggleProgram(program.id)}
                            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#dcc69c]/32 px-5 py-2 text-xs font-normal tracking-[0.14em] uppercase text-[#f6f4ef]/88 transition-colors duration-200 hover:border-[#dcc69c] hover:bg-[#dcc69c]/10 hover:text-[#dcc69c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c] cursor-pointer whitespace-nowrap"
                          >
                            <span>{isExpanded ? 'Részletek elrejtése' : 'További részletek'}</span>
                            <span aria-hidden="true" className="text-sm leading-none text-[#dcc69c]">
                              {isExpanded ? '−' : '+'}
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* Lenyitható részletes programleírás */}
                      {isExpanded && (
                        <div
                          id={detailsPanelId}
                          className="mt-6 border-t border-[#dcc69c]/14 pt-6"
                        >
                          <p className="max-w-[56ch] text-sm font-light leading-[1.75] text-[#f6f4ef]/75">
                            {program.ticketNote}
                          </p>
                          <div className="mt-5">
                            <button
                              type="button"
                              onClick={() => scrollToSectionById('elerhetoseg')}
                              className="inline-flex min-h-[40px] items-center gap-2 text-xs font-normal tracking-[0.14em] uppercase text-[#dcc69c] transition-colors duration-200 hover:text-[#f6f4ef] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c] cursor-pointer whitespace-nowrap"
                            >
                              <span>Érdeklődés az elérhetőségeken</span>
                              <span aria-hidden="true">—</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Jobb oldal: Nagy méretű alapértelmezett eseményplakát / borítókép */}
                    {hasPoster && program.posterSrc && (
                      <div className="flex justify-center lg:col-span-5 lg:justify-end">
                        <button
                          type="button"
                          onClick={() => setActivePoster(program)}
                          aria-label={`Plakát megtekintése teljes méretben: ${program.title}`}
                          className={`group/poster flex w-full flex-col items-start gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dcc69c] lg:items-end cursor-pointer ${
                            program.posterOrientation === 'landscape'
                              ? 'max-w-[500px] lg:max-w-[520px]'
                              : 'max-w-[400px] sm:max-w-[430px] lg:max-w-[440px]'
                          }`}
                        >
                          <span
                            className={`block w-full overflow-hidden border bg-[#131715] p-2 shadow-2xl transition-colors duration-200 group-hover/poster:border-[#dcc69c]/80 ${
                              isArchiveView ? 'border-[#dcc69c]/22' : 'border-[#dcc69c]/32'
                            }`}
                          >
                            <img
                              src={program.posterSrc}
                              alt={program.posterAlt || program.title}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedPosters((prev) => ({ ...prev, [program.id]: true }))
                              }
                              className={`h-auto w-full object-contain transition-all duration-300 group-hover/poster:scale-[1.015] ${
                                isArchiveView ? 'opacity-90 group-hover/poster:opacity-100' : ''
                              }`}
                            />
                          </span>
                          <span className="text-[11px] font-normal tracking-[0.18em] uppercase text-[#dcc69c]/80 transition-colors duration-200 group-hover/poster:text-[#f6f4ef]">
                            Teljes méret megnyitása ↗
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>

      {/* Plakát nagyító nézet (Lightbox) */}
      {activePoster && activePoster.posterSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Eseményplakát: ${activePoster.title}`}
          onClick={() => setActivePoster(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c0f0e]/90 p-4 backdrop-blur-xs sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] max-w-2xl flex-col items-center gap-4"
          >
            <div className="flex w-full items-center justify-between gap-4">
              <p className="font-serif text-lg italic text-[#f3ebdc]">
                {activePoster.title}
              </p>
              <button
                type="button"
                onClick={() => setActivePoster(null)}
                aria-label="Plakát bezárása"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#dcc69c]/45 bg-[#131715]/80 px-4 py-1.5 text-xs font-normal tracking-[0.14em] uppercase text-[#f6f4ef] transition-colors duration-200 hover:border-[#dcc69c] hover:text-[#dcc69c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dcc69c] cursor-pointer whitespace-nowrap"
              >
                <span>Bezárás</span>
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="overflow-hidden border border-[#dcc69c]/30 bg-[#131715] p-1.5 shadow-2xl">
              <img
                src={activePoster.posterSrc}
                alt={activePoster.posterAlt || activePoster.title}
                referrerPolicy="no-referrer"
                className="max-h-[80vh] w-auto max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
