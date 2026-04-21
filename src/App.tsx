import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ForWhom from './components/ForWhom';
import Product from './components/Product';
import Program from './components/Program';
import Advantages from './components/Advantages';
import Testimonials from './components/Testimonials';
import Author from './components/Author';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import StickyButton from './components/StickyButton';

export default function App() {
  return (
    <div className="bg-stone-950 text-stone-100 overflow-x-hidden">
      <Navbar />
      <Hero />
      <ForWhom />
      <Product />
      <Program />
      <Advantages />
      <Testimonials />
      <Author />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
      <StickyButton />
    </div>
  );
}
