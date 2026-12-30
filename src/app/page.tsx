import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { About } from '@/components/sections/About';
import { Footer } from '@/components/sections/Footer';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.portfolio} id="top">
      <a className="skip-link" href="#projects">Skip to selected work</a>
      <Hero />
      <div className={styles.content}>
        <main>
          <Projects />
          <About />
        </main>
        <Footer />
      </div>
    </div>
  );
}
