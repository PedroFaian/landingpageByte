import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Manifesto from './components/Manifesto';
import Process from './components/Process';
import CTAFinal from './components/CTAFinal';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="w-full flex flex-col bg-[#0A0D12]">
      <Navbar />
      <Hero />
      <Features />
      <Manifesto />
      <Process />
      <CTAFinal />
      <Footer />
    </main>
  );
}
