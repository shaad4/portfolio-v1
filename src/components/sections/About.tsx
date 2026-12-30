import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

export function About() {
  return (
    <section aria-labelledby="bio" className="text-base leading-relaxed text-(--secondary)">
      <h2 id="bio" className="mb-4 font-medium text-(--text-main)">About me</h2>
      <p>I’m Shaad. I like working on the parts of a web app that people see and the services that make it work.</p>
      <p className="mt-4">On Relay, that meant building both the visual workflow editor and the engine that runs it. I also built an MCP server so people can run those workflows from ChatGPT or Claude.</p>
      <dl className="my-8 text-[.9375rem]">
        {[
          ['Recognition', 'Third place, Codex Community Hackathon, Calicut'],
          ['Training', 'Self-directed software trainee at Brocamp'],
          ['Education', 'BCA, University of Calicut · 2025'],
          ['Languages', 'English and Malayalam'],
        ].map(([label, detail]) => (
          <div key={label} className="grid gap-1 border-b border-(--border-main) py-3 sm:grid-cols-[8rem_1fr]">
            <dt className="text-(--muted)">{label}</dt><dd>{detail}</dd>
          </div>
        ))}
      </dl>
      <a className="inline-flex items-center gap-1 text-(--text-main) hover:underline" href={portfolioData.resumeUrl}>
        View résumé <ArrowUpRight size={16} />
      </a>
    </section>
  );
}
