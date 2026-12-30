import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const groups = [
  { title: 'Interfaces', tools: [['React','react'], ['Next.js','nextdotjs'], ['Tailwind','tailwindcss']], project: 'Groven' },
  { title: 'APIs & data', tools: [['Python','python'], ['FastAPI','fastapi'], ['PostgreSQL','postgresql']], project: 'HireD' },
  { title: 'AI & workflows', tools: [['MCP','modelcontextprotocol'], ['Kafka','apachekafka'], ['Docker','docker']], project: 'Relay' },
  { title: 'Real-time systems', tools: [['Django','django'], ['Redis','redis'], ['RabbitMQ','rabbitmq']], project: 'MetUps' },
];

export function Stack() {
  return (
    <section aria-label="Technology stack">
      {groups.map(({ title, tools, project }) => (
        <div className="mb-7 border-b border-(--border-main) pb-6" key={title}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-medium">{title}</h2>
            <Link className="flex min-h-8 items-center gap-1 text-sm text-(--muted) hover:text-(--accent)"
              href={`/work/${project.toLowerCase()}`} scroll={false}>
              {project} <ArrowUpRight size={14} />
            </Link>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[.9375rem] text-(--secondary)">
            {tools.map(([name, file]) => (
              <li className="flex items-center gap-2" key={name}>
                <Image src={`/skills/${file}.svg`} alt="" width={21} height={21}
                  className="size-6 rounded-md object-contain p-0.5 transition-transform hover:-rotate-6 dark:bg-white" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
