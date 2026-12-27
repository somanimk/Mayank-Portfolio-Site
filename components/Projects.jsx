import { projects } from "@/lib/portfolio";
import ActionIcon from "./ActionIcon";
import Section, { Tags } from "./Section";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Independent product" title="Tripfolio, built end to end." description="A live full-stack product I designed, built, tested and launched on my own.">
      {projects.map(project => <article key={project.name} className="rounded-2xl border border-gray-300 p-5 dark:border-white/25 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 dark:border-white/15 md:flex-row md:items-start">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-pink-300 px-3 py-1 text-xs font-medium text-pink-700 dark:border-pink-300/40 dark:text-pink-300">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-pink-500" />{project.status}
            </p>
            <h3 className="font-Ovo text-3xl sm:text-4xl">{project.name}</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-white/60">{project.role}</p>
            <p className="mt-4 body-copy text-gray-700 dark:text-white/80">{project.tagline}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
            {project.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={link.primary ? "button-primary" : "button-secondary"}>
              {link.label} <ActionIcon name="external" /><span className="sr-only"> (opens in a new tab)</span>
            </a>)}
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-4 border-b border-gray-200 py-6 dark:border-white/15 sm:grid-cols-4">
          {project.stats.map(stat => <div key={stat.label} className="flex flex-col">
            <dt className="text-sm text-gray-500 dark:text-white/60">{stat.label}</dt>
            <dd className="order-first font-Ovo text-3xl">{stat.value}</dd>
          </div>)}
        </dl>

        <div className="grid gap-8 py-6 lg:grid-cols-2">
          <div>
            <h4 className="mb-2 font-semibold">The problem</h4>
            <p className="mb-6 body-copy text-gray-600 dark:text-white/75">{project.problem}</p>
            <h4 className="mb-2 font-semibold">Live now</h4>
            <ul className="list-disc space-y-2 pl-5 body-copy text-gray-600 marker:text-pink-500 dark:text-white/75">
              {project.liveNow.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="mb-2 font-semibold">How it is built</h4>
            <ul className="mb-6 list-disc space-y-2 pl-5 body-copy text-gray-600 marker:text-pink-500 dark:text-white/75">
              {project.highlights.map(item => <li key={item}>{item}</li>)}
            </ul>
            {project.comingNext && <>
              <h4 className="mb-2 font-semibold">Coming next</h4>
              <p className="body-copy text-gray-600 dark:text-white/75">{project.comingNext}</p>
            </>}
          </div>
        </div>
        <Tags items={project.tags} />
      </article>)}
    </Section>
  );
}
