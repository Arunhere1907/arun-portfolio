import { useLenis } from './hooks/useLenis';
import { Nav } from './components/Nav';
import { Cursor } from './components/Cursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Stats } from './components/Stats';
import Arsenal from './components/Arsenal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { arsenalTiles } from './content';

function App() {
  useLenis();

  return (
    <>
      <Nav />
      <Cursor />
      <ScrollProgress />
      <Hero />
      <About />
      <Projects />
      <Stats />
      <Arsenal tiles={arsenalTiles} />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
