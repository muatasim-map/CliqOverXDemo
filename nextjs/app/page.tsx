import A from '@/components/sections/A';
import Intro from '@/components/sections/Intro';
import Navigation from '@/components/sections/Navigation';
import Hero from '@/components/sections/Hero';
import Statement from '@/components/sections/Statement';
import Work from '@/components/sections/Work';
import Again from '@/components/sections/Again';
import Showreel from '@/components/sections/Showreel';
import Capabilities from '@/components/sections/Capabilities';
import Method from '@/components/sections/Method';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';
import FluidCursor from '@/components/ui/FluidCursor';

export default function Page() {
  return (
    <>
      <A />
      <Intro />
      <Navigation />
      <main id="main">
        <Hero />
        <Statement />
        <Capabilities />
        <Work />
        <Again />
        <Showreel />
        <Method />
        <Contact />
      </main>
      <Footer />
      <Motion />
      <FluidCursor />
    </>
  );
}
