import { Code2, Database, FileText, Globe2, Layers3, Server, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Skills = () => {
  const skillCategories = [
    { title: 'Languages', icon: Code2, skills: portfolioData.skills.languages, tone: 'blue' },
    { title: 'Frameworks & libraries', icon: Layers3, skills: portfolioData.skills.frameworks, tone: 'teal' },
    { title: 'Databases', icon: Database, skills: portfolioData.skills.databases, tone: 'amber' },
    { title: 'Developer tools', icon: Wrench, skills: portfolioData.skills.tools, tone: 'blue' },
    { title: 'Platforms & services', icon: Globe2, skills: portfolioData.skills.services, tone: 'teal' },
    { title: 'Core areas', icon: Server, skills: portfolioData.skills.core, tone: 'amber' },
    { title: 'Relevant coursework', icon: FileText, skills: portfolioData.skills.coursework, tone: 'blue' }
  ];

  const toneStyles = {
    blue: { icon: 'bg-[#dceeff] text-[#0e5ca8]', border: 'hover:border-[#8fd1ff]' },
    teal: { icon: 'bg-[#d9f4ef] text-[#087f78]', border: 'hover:border-[#8bd7cc]' },
    amber: { icon: 'bg-[#fff0dc] text-[#a65a16]', border: 'hover:border-[#f0b268]' }
  };

  return (
    <section id="skills" className="bg-[#edf2f6] py-24 sm:py-32">
      <div className="section-shell">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">02 / Toolkit</p>
            <h2 className="section-title">Tools for the whole journey.</h2>
          </div>
          <p className="section-copy sm:max-w-sm sm:text-right">From low-level problem solving to production-ready interfaces and data systems.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            const styles = toneStyles[category.tone as keyof typeof toneStyles];
            return (
              <div key={category.title} className={`card-lift rounded-2xl border border-[#dce4ec] bg-white p-6 ${styles.border}`}>
                <div className="mb-5 flex items-center gap-3">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${styles.icon}`}><Icon size={21} /></span>
                  <h3 className="font-semibold text-[#16243a]">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => <span key={skill} className="rounded-full bg-[#f8fafb] px-3 py-1.5 text-xs font-medium text-[#52647d]">{skill}</span>)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
