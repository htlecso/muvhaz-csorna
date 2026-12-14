import { CONTACT_INFO } from '../data/siteConfig';
import { scrollToSectionById } from '../utils/editorialHelpers';
import type { ProgramViewTab } from './ProgramsSection';
import { FacebookIcon } from './SocialIcons';

interface NavbarProps {
  activeProgramTab: ProgramViewTab;
  onSelectProgramTab: (tab: ProgramViewTab) => void;
}

export function Navbar({ activeProgramTab, onSelectProgramTab }: NavbarProps) {
  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    scrollToSectionById(sectionId);
  };

  const handleProgramTabNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    tab: ProgramViewTab
  ) => {
    event.preventDefault();
    onSelectProgramTab(tab);
  };

  return (
    <header className="absolute inset-x-0 top-0 z-30 bg-gradient-to-b from-[#131715]/82 via-[#131715]/38 to-transparent">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-6 py-6 sm:px-10 lg:px-14 lg:py-8">
        {/* Bal felső sarok: minimalista CSVMK monogram / logó */}
        <a
          href="#kezdolap"
          onClick={(e) => handleNavClick(e, 'kezdolap')}
          aria-label="Csornai Városi Művelődési Központ — Kezdőlap"
          className="group inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c]"
        >
          <span className="border border-[#dcc69c]/40 bg-[#131715]/45 px-3 py-1.5 text-xs font-medium tracking-[0.28em] text-[#f6f4ef] backdrop-blur-xs transition-colors duration-200 group-hover:border-[#dcc69c] group-hover:text-[#dcc69c]">
            {CONTACT_INFO.monogram}
          </span>
        </a>

        {/* Középső diszkrét egyoldalas navigáció (desktop) */}
        <nav
          aria-label="Fő navigáció"
          className="hidden md:flex items-center gap-8 text-xs font-normal tracking-[0.18em] uppercase text-[#f6f4ef]/90"
        >
          <a
            href="#programok"
            onClick={(e) => handleProgramTabNavClick(e, 'upcoming')}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#dcc69c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c] ${
              activeProgramTab === 'upcoming' ? 'text-[#f6f4ef]' : 'text-[#f6f4ef]/80'
            }`}
          >
            Programok
          </a>
          <a
            href="#archivum"
            onClick={(e) => handleProgramTabNavClick(e, 'archive')}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#dcc69c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c] ${
              activeProgramTab === 'archive' ? 'text-[#dcc69c]' : 'text-[#f6f4ef]/80'
            }`}
          >
            Archívum
          </a>
          <a
            href="#elerhetoseg"
            onClick={(e) => handleNavClick(e, 'elerhetoseg')}
            className="relative py-2 whitespace-nowrap shrink-0 text-[#f6f4ef]/80 transition-colors duration-200 hover:text-[#dcc69c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c]"
          >
            Elérhetőség
          </a>
        </nav>

        {/* Jobb felső sarok: diszkrét Facebook link */}
        <div className="flex items-center gap-2 shrink-0" aria-label="Közösségi média">
          {CONTACT_INFO.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label} — ${CONTACT_INFO.institutionName}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#f6f4ef]/18 bg-[#131715]/35 text-[#f6f4ef]/85 backdrop-blur-xs transition-all duration-200 hover:border-[#dcc69c]/75 hover:bg-[#131715]/65 hover:text-[#dcc69c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c]"
            >
              <FacebookIcon className="h-[17px] w-[17px]" />
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
