import { portfolioData } from '@/data/portfolioData';

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mt-14 border-t border-(--border-main) pt-8">
      <h2 id="about-heading" className="text-2xl font-semibold tracking-tight">About me</h2>
      <div className="mt-5 max-w-prose space-y-4 text-[1.0625rem] leading-relaxed text-(--secondary)">
        <p>
          I’m Shaad, a full-stack and AI engineer in Kerala. I work on both sides of a
          product, from the React and Next.js interfaces people use to the Python services
          that power them.
        </p>
        <p>
          On Relay, I connected a visual editor to a workflow engine using FastAPI and
          PostgreSQL. I also built an MCP server so people can run workflows from ChatGPT or Claude.
        </p>
        <p>
          I earned my BCA at the University of Calicut in 2025 and have been building
          projects through Brocamp’s software training program. I placed third at the
          Codex Community Hackathon in Calicut.
        </p>
        <p>
          I’m open to full-stack and AI engineering roles.{' '}
          <a className="underline underline-offset-4" href={portfolioData.resumeUrl}>View my résumé (PDF)</a>
        </p>
      </div>
    </section>
  );
}
