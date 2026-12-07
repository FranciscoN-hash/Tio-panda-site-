import Experience3D from '@/components/3d';
import SmoothScroll from '@/components/layout/SmoothScroll';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero/Hero';
import Cinematic from '@/components/sections/Cinematic/Cinematic';
import Faq from '@/components/sections/Faq/Faq';
import Solutions from '@/components/sections/Solutions/Solutions';
import Training from '@/components/sections/Training/Training';
import Missions from '@/components/sections/Missions/Missions';
import Contact from '@/components/sections/Contact/Contact';
import About from '@/components/sections/About/About';

export default function Home() {
  return (
    <SmoothScroll>
      {/* Navegação global e experiência 3D do mascote. */}
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <Experience3D />
      <Header />
      <main id="conteudo" tabIndex={-1} className="relative z-10 outline-none">
        {/* Seção: apresentação principal. */}
        <Hero />
        {/* Seção: expedição cinematográfica do Tio Panda. */}
        <Cinematic />
        {/* Seção: missões de proteção, prevenção e salvamento. */}
        <Missions />
        {/* Seção: apresentação do responsável pelo Projeto Tio Panda. */}
        <About />
        {/* Seção: soluções e formatos de atuação. */}
        <Solutions />
        {/* Seção: treinamento em destaque e parceiros. */}
        <Training />
        {/* Seção: dúvidas frequentes. */}
        <Faq />
        {/* Seção: formatos e contato. */}
        <Contact />
      </main>
      {/* Rodapé institucional e atalho flutuante do WhatsApp. */}
      <Footer />
    </SmoothScroll>
  );
}
