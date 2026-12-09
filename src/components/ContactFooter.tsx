import { useState } from 'react';
import { CONTACT_INFO } from '../data/siteConfig';
import {
  formatMailtoHref,
  formatTelHref,
  scrollToSectionById,
} from '../utils/editorialHelpers';
import { FacebookIcon } from './SocialIcons';

export function ContactFooter() {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const telHref = formatTelHref(CONTACT_INFO.phoneDialNumber || CONTACT_INFO.phoneDisplay);
  const mailtoHref = formatMailtoHref(CONTACT_INFO.email);

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(CONTACT_INFO.address);
      }
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <footer
      id="elerhetoseg"
      aria-labelledby="elerhetoseg-cim"
      className="border-t border-[#dcc69c]/15 bg-gradient-to-b from-[#19201c] to-[#131715] pt-20 pb-12 sm:pt-24 sm:pb-14"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Bal oszlop: Intézmény neve, ügyfélszolgálat és kiemelt közösségi gombok */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#dcc69c]">
              Elérhetőségek
            </p>

            <h2
              id="elerhetoseg-cim"
              className="mt-4 text-[#f6f4ef] [text-wrap:balance]"
            >
              <span className="block font-sans text-2xl font-light tracking-[-0.015em] sm:text-3xl">
                Csornai Városi
              </span>
              <span className="mt-0.5 block font-serif text-3xl font-normal italic text-[#f3ebdc] sm:text-[2.15rem]">
                Művelődési Központ
              </span>
            </h2>

            <p className="mt-5 max-w-[42ch] text-sm font-light leading-relaxed text-[#f6f4ef]/68">
              {CONTACT_INFO.openingNote}
            </p>

            {/* Kiemelt linkek / gombok a hivatalos közösségi oldalakra */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {CONTACT_INFO.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-3 rounded-full border border-[#dcc69c]/45 bg-transparent px-5 py-2.5 text-sm font-normal tracking-[0.03em] text-[#f6f4ef] transition-all duration-200 hover:border-[#dcc69c] hover:bg-[#dcc69c]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dcc69c]/70 whitespace-nowrap"
                >
                  <span className="text-[#dcc69c] transition-colors duration-200 group-hover:text-[#f6f4ef]">
                    <FacebookIcon className="h-4 w-4" />
                  </span>
                  <span>{social.label}</span>
                  <span
                    aria-hidden="true"
                    className="text-[#dcc69c]/75 transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Jobb oszlop: Strukturált cím, telefon és e-mail lista */}
          <div className="lg:col-span-6 lg:pl-8">
            <dl className="divide-y divide-[#dcc69c]/16 border-y border-[#dcc69c]/16">
              <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
                <dt className="text-xs font-normal tracking-[0.2em] uppercase text-[#dcc69c]/85">
                  Cím
                </dt>
                <dd className="flex flex-wrap items-center gap-3 sm:justify-end">
                  <span className="text-[15px] font-light text-[#f6f4ef]">
                    {CONTACT_INFO.address}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex min-h-[36px] items-center text-[11px] font-normal tracking-[0.16em] uppercase text-[#dcc69c]/75 underline decoration-[#dcc69c]/30 underline-offset-4 transition-colors duration-200 hover:text-[#dcc69c] hover:decoration-[#dcc69c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c] cursor-pointer whitespace-nowrap"
                  >
                    {copiedAddress ? 'Másolva' : 'Másolás'}
                  </button>
                </dd>
              </div>

              <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
                <dt className="text-xs font-normal tracking-[0.2em] uppercase text-[#dcc69c]/85">
                  {CONTACT_INFO.phoneLabel}
                </dt>
                <dd>
                  <a
                    href={telHref}
                    className="inline-flex min-h-[40px] items-center text-[15px] font-light tabular-nums text-[#f6f4ef] transition-colors duration-200 hover:text-[#dcc69c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c]"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
                <dt className="text-xs font-normal tracking-[0.2em] uppercase text-[#dcc69c]/85">
                  E-mail
                </dt>
                <dd>
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[40px] items-center text-[15px] font-light text-[#f6f4ef] transition-colors duration-200 hover:text-[#dcc69c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c]"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Alsó lábléc sor */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#dcc69c]/12 pt-7 text-xs font-light text-[#f6f4ef]/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {CONTACT_INFO.institutionName}. Minden jog fenntartva.
          </p>

          <button
            type="button"
            onClick={() => scrollToSectionById('kezdolap')}
            className="inline-flex min-h-[40px] items-center gap-2 tracking-[0.14em] uppercase text-[#dcc69c]/75 transition-colors duration-200 hover:text-[#dcc69c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc69c] cursor-pointer whitespace-nowrap"
          >
            <span>Vissza az elejére</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
