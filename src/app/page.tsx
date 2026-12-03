import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Ticker from '@/components/Ticker';
import Transform from '@/components/Transform';
import ClipWall from '@/components/ClipWall';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import Niches from '@/components/Niches';
import Compare from '@/components/Compare';
import Process from '@/components/Process';
import Pricing from '@/components/Pricing';
import BookingSection from '@/components/BookingSection';
import FAQ from '@/components/FAQ';
import FounderQuote from '@/components/FounderQuote';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main style={{ position: 'relative' }}>
        <Hero />
        <Ticker />
        <Transform />
        <ClipWall />
        <Stats />
        <Services />
        <Niches />
        <Compare />
        <Process />
        <Pricing />
        <BookingSection />
        <FAQ />
        <FounderQuote />
      </main>
      <Footer />
    </>
  );
}
