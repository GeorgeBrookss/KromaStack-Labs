import { useCallback, useState } from 'react';
import Header from './components/layout/Header/Header.jsx';
import Footer from './components/layout/Footer/Footer.jsx';
import Hero from './components/sections/Hero/Hero.jsx';
import About from './components/sections/About/About.jsx';
import Services from './components/sections/Services/Services.jsx';
import Process from './components/sections/Process/Process.jsx';
import Cases from './components/sections/Cases/Cases.jsx';
import ContactCta from './components/sections/ContactCta/ContactCta.jsx';
import ProjectModal from './components/modal/ProjectModal/ProjectModal.jsx';

export default function App() {
  const [isModalOpen, setModalOpen] = useState(false);
  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  return (
    <>
      <Header />
      <main id="topo">
        <Hero onStartProject={openModal} />
        <About />
        <Services />
        <Process />
        <Cases />
        <ContactCta onStartProject={openModal} />
      </main>
      <Footer />
      <ProjectModal open={isModalOpen} onClose={closeModal} />
    </>
  );
}
