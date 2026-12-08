import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import UseCases from './components/UseCases.jsx';
import ScreenTimeCalculator from './components/ScreenTimeCalculator.jsx';
import Features from './components/Features.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import FAQ from './components/FAQ.jsx';
import CTA from './components/CTA.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <UseCases />
        <ScreenTimeCalculator />
        <Features />
        <HowItWorks />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
