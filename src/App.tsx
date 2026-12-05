/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { TopEmergencyStrip } from './components/TopEmergencyStrip';
import { ClinicProvider, useClinic } from './context/ClinicContext';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { SpecialtiesPage } from './pages/SpecialtiesPage';
import { TeamPage } from './pages/TeamPage';

function AppShell() {
  const { currentPage } = useClinic();

  if (currentPage === 'admin') {
    return <AdminPage />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <TopEmergencyStrip
        variant={currentPage === 'rendez-vous' ? 'booking' : 'default'}
      />
      <Header />
      <main className="flex-1 flex flex-col">
        {currentPage === 'accueil' && <HomePage />}
        {currentPage === 'a-propos' && <AboutPage />}
        {currentPage === 'specialites' && <SpecialtiesPage />}
        {currentPage === 'equipe-medicale' && <TeamPage />}
        {currentPage === 'rendez-vous' && <BookingPage />}
        {currentPage === 'contact' && <ContactPage />}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ClinicProvider>
      <AppShell />
    </ClinicProvider>
  );
}
