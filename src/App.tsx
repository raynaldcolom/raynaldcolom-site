import { Suspense } from 'react';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Constellations } from '@/sections/Constellations';
import { MakingOf } from '@/sections/MakingOf';
import { Rayzup } from '@/sections/Rayzup';
import { Live } from '@/sections/Live';
import { Press } from '@/sections/Press';
import { Discography } from '@/sections/Discography';
import { Shop } from '@/sections/Shop';
import { Contact } from '@/sections/Contact';
import { Footer } from '@/sections/Footer';
import Admin from '@/pages/Admin';
import './App.css';

function GrainOverlay() {
  return <div className="grain" aria-hidden="true" />;
}

function SectionLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-rc-gold border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function App() {
  const isAdmin = window.location.pathname === '/admin';

  if (isAdmin) {
    return <Admin />;
  }

  return (
    <div className="min-h-screen bg-rc-black text-white">
      <GrainOverlay />
      <Navigation />
      <main>
        <Suspense fallback={<SectionLoader />}><Hero /></Suspense>
        <Suspense fallback={<SectionLoader />}><About /></Suspense>
        <Suspense fallback={<SectionLoader />}><Constellations /></Suspense>
        <Suspense fallback={<SectionLoader />}><MakingOf /></Suspense>
        <Suspense fallback={<SectionLoader />}><Rayzup /></Suspense>
        <Suspense fallback={<SectionLoader />}><Live /></Suspense>
        <Suspense fallback={<SectionLoader />}><Press /></Suspense>
        <Suspense fallback={<SectionLoader />}><Discography /></Suspense>
        <Suspense fallback={<SectionLoader />}><Shop /></Suspense>
        <Suspense fallback={<SectionLoader />}><Contact /></Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
