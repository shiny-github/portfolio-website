import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Knowledge from './components/Knowledge';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Knowledge />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
