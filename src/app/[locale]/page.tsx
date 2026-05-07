import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Evaluation from '@/components/Evaluation';
import Donations from '@/components/Donations';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Evaluation />
        <Donations />
        <Footer />
      </main>
      <WhatsAppButton />
    </>
  );
}
