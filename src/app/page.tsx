import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { Experience } from '@/components/sections/Experience';
import { Education } from '@/components/sections/Education';
import { Skills } from '@/components/sections/Skills';
import { About } from '@/components/sections/About';
import { Footer } from '@/components/sections/Footer';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.portfolio} id="top">
      <a className="sr-only focus:not-sr-only" href="#projects">Skip to selected work</a>
      <Hero />
      <div className={styles.content}>
        <main>
          <Projects />
          <About />
          <Experience />
          <Education />
          <Skills />
        </main>
        <Footer />
      </div>
    </div>
  );
}
