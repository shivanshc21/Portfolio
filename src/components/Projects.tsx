import { ArrowUpRight, Github } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Projects = () => {
  return (
    <section id="projects" className="bg-white py-24 sm:py-32">
      <div className="section-shell">
        <div className="mb-14 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">03 / Selected work</p>
            <h2 className="section-title">Systems designed to do more than demo well.</h2>
          </div>
          <p className="section-copy lg:max-w-sm lg:text-right">A few projects where architecture, reliability, and a clear user experience meet.</p>
        </div>

        <div className="space-y-5">
          {portfolioData.projects.map((project, index) => (
            <article key={project.title} className="card-lift group relative overflow-hidden rounded-2xl border border-[#dce4ec] bg-[#f8fafb] p-6 sm:p-8 lg:p-10">
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-[#dceeff] opacity-60 blur-3xl transition group-hover:opacity-100" />
              <div className="relative grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-[#1271c4]">0{index + 1}</span>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#d9f4ef] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#087f78]">{project.category}</span>
                      {'github' in project && project.github && (
                        <a aria-label={`${project.title} on GitHub`} href={project.github} target="_blank" rel="noopener noreferrer" className="rounded-full p-2 text-[#52647d] transition hover:bg-white hover:text-[#1271c4]"><Github size={18} /></a>
                      )}
                    </div>
                  </div>
                  <h3 className="font-serif text-3xl tracking-[-0.03em] text-[#101a2b] sm:text-4xl">{project.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-[#a65a16]">{project.subtitle}</p>
                  <p className="mt-5 max-w-md text-sm leading-7 text-[#52647d]">{project.description}</p>
                </div>

                <div>
                  <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#6d7d93]">What I built</p>
                  <ul className="space-y-3">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-sm leading-6 text-[#24344d]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e49a45]" />{feature}</li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-2 border-t border-[#dce4ec] pt-5">
                    {project.techStack.map((tech) => <span key={tech} className="rounded-full border border-[#dce4ec] bg-white px-3 py-1.5 text-xs font-medium text-[#52647d]">{tech}</span>)}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="absolute bottom-7 right-7 text-[#c4d0dc] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#1271c4]" size={22} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
