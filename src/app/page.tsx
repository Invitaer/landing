import About from '@/components/About';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import ScrollEffects from '@/components/ScrollEffects';
import Signup from '@/components/Signup';
import Templates from '@/components/Templates';

export default function Home() {
  return (
    <>
      <ScrollEffects />
      <Header />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <Templates />
        <Signup />
      </main>
      <Footer />
    </>
  );
}
