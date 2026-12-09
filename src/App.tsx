/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProgramsSection } from './components/ProgramsSection';

export default function App() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#131715] via-[#171d1a] to-[#1d2420] text-[#f6f4ef]">
      <Navbar />
      <main>
        <HeroSection />
        <ProgramsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
