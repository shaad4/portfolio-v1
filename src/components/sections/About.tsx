import { LinkIcon } from '@/components/ui/LinkIcon';
import { SkeletonImage } from '@/components/ui/SkeletonImage';
import Link from 'next/link';
import { Medal } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { Football } from './Football';
import styles from './About.module.css';

export function About() {
  return (
    <section aria-labelledby="bio" className={styles.about}>
      <div className={styles.intro}>
        <figure className={styles.photo} data-pressable>
          <SkeletonImage src="/kerala.webp" width={1152} height={576} sizes="190px" alt="A houseboat on the Kerala backwaters at sunset" />
          <figcaption>Home in Kerala</figcaption>
        </figure>
        <h2 id="bio">Hi, I’m Shaad.</h2>
        <p>
          I’m a full-stack engineer based in Kerala, India. I work in English and Malayalam.
          I’m especially interested in what happens when someone uses a product for the first time.
        </p>
      </div>
      <p>
        That’s the idea behind <Link href="/work/loop" scroll={false}>Loop</Link>. I gave an AI agent a browser
        and a simple task, like finding a contact form. Watching it try, click by click, makes it easier to
        spot where a new visitor might get stuck.
      </p>
      <p>
        I also care about when software should pause. In <Link href="/work/relay" scroll={false}>Relay</Link>,
        I built a visual editor where a team can put a human review step between an AI draft and the
        send button. I wrote the workflow engine in Python and deployed it on Oracle Cloud.
      </p>

      <h3>Experience &amp; education</h3>
      <ul className={styles.history}>
        <li data-pressable>
          <SkeletonImage src="/brototype.jpg" width={38} height={38} alt="" />
          <div>
            <h4>Brocamp</h4>
            <p>Self-directed software trainee</p>
            <p>I build and deploy web apps, review code and plan work in sprints.</p>
          </div>
        </li>
        <li data-pressable>
          <SkeletonImage src="/calicut-university.png" width={38} height={38} alt="" />
          <div>
            <h4>University of Calicut <span>2022–2025</span></h4>
            <p>Bachelor of Computer Applications</p>
          </div>
        </li>
        <li data-pressable>
          <span className={styles.medal}><Medal aria-hidden="true" size={23} strokeWidth={1.65} /></span>
          <div>
            <h4>Codex Community Hackathon</h4>
            <p>Third place in Calicut</p>
          </div>
        </li>
      </ul>

      <h3>Working with others</h3>
      <p>
        At the Byte-Club buildathon, I led API development for <Link href="/work/hired" scroll={false}>HireD</Link>.
        Our five-person team built two web portals and a driver app. I documented the 21 APIs I wrote
        and worked with teammates to connect all three interfaces.
      </p>
      <p>
        I’m open to frontend, full-stack and AI engineering roles where I can work on both the interface
        and the systems behind it.
      </p>
      <Football />
      <div className={styles.contact}>
        <a href="#connect" aria-haspopup="dialog">Write to me <LinkIcon kind="email" /></a>
        <a href={portfolioData.resumeUrl} target="_blank" rel="noopener">View résumé <LinkIcon kind="resume" /></a>
      </div>
    </section>
  );
}
