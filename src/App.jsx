import Nav from './components/Nav';
import Hero from './components/Hero';
import Services from './components/Services';
import FeaturedWork from './components/FeaturedWork';
import Walrus from './components/Walrus';
import MoreProjects from './components/MoreProjects';
import Process from './components/Process';
import Pricing from './components/Pricing';
import WhyMe from './components/WhyMe';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VideoBackground from './components/ui/VideoBackground';

export default function App() {
  return (
    <>
      <VideoBackground />
      <Nav />
      <main id="main">
        <Hero />
        <Services />
        <FeaturedWork />
        <Walrus />
        <MoreProjects />
        <Process />
        <Pricing />
        <WhyMe />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
