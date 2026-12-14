/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProgramsSection, type ProgramViewTab } from './components/ProgramsSection';
import { scrollToSectionById } from './utils/editorialHelpers';

function readInitialProgramTab(): ProgramViewTab {
  if (typeof window !== 'undefined' && window.location.hash === '#archivum') {
    return 'archive';
  }
  return 'upcoming';
}

export default function App() {
  const [activeProgramTab, setActiveProgramTab] = useState<ProgramViewTab>(readInitialProgramTab);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#archivum') {
        setActiveProgramTab('archive');
      } else if (window.location.hash === '#programok') {
        setActiveProgramTab('upcoming');
      }
    };

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleSelectProgramTab = useCallback((tab: ProgramViewTab, shouldScroll = false) => {
    setActiveProgramTab(tab);

    if (typeof window !== 'undefined') {
      const targetHash = tab === 'archive' ? '#archivum' : '#programok';
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
    }

    if (shouldScroll) {
      scrollToSectionById('programok');
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#131715] via-[#171d1a] to-[#1d2420] text-[#f6f4ef]">
      <Navbar
        activeProgramTab={activeProgramTab}
        onSelectProgramTab={(tab) => handleSelectProgramTab(tab, true)}
      />
      <main>
        <HeroSection onOpenUpcomingPrograms={() => handleSelectProgramTab('upcoming', true)} />
        <ProgramsSection
          activeTab={activeProgramTab}
          onChangeTab={(tab) => handleSelectProgramTab(tab, false)}
        />
      </main>
      <ContactFooter />
    </div>
  );
}
