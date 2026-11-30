import { useRef } from 'react';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Hero from './components/Hero.jsx';
import Nav from './components/Nav.jsx';
import Work from './components/Work.jsx';
import { useReveal } from './hooks/useReveal.js';

export default function App() {
  const pageRef = useRef(null);
  useReveal(pageRef);

  return (
    <div ref={pageRef} className="page">
      <a className="skip-link" href="#work">Skip to work</a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <About />
        <Contact />
      </main>
    </div>
  );
}
