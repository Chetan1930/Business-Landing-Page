import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import TechStack from './components/TechStack';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-dark-950 transition-colors duration-300">
        <Header />
        <main>
          <Hero />
          <Services />
          <WhyChooseUs />
          <Portfolio />
          <Process />
          <TechStack />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    </ThemeProvider>
  );
}

export default App;
