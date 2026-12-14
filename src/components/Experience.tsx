import { Briefcase, GraduationCap, HeartHandshake } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Experience = () => {
  return (
    <section id="experience" className="bg-[#101a2b] py-24 text-white sm:py-32">
      <div className="section-shell">
        <div className="mb-14">
          <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#8fd1ff]"><span className="h-px w-8 bg-[#e49a45]" />02 / Journey</p>
          <h2 className="max-w-2xl font-serif text-4xl leading-tight tracking-[-0.03em] text-white sm:text-5xl">Learning, shipping, and showing up.</h2>
        </div>

        <div className="relative ml-2 border-l border-white/15 pl-8 sm:ml-5 sm:pl-12">
          {portfolioData.experience.map((item) => {
            const isEducation = item.type === 'education';
            const Icon = isEducation ? GraduationCap : Briefcase;
            return (
              <article key={item.title} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[49px] top-0 flex h-9 w-9 items-center justify-center rounded-full border-4 border-[#101a2b] bg-[#1271c4] text-white sm:-left-[65px]"><Icon size={15} /></span>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8fd1ff]">{item.period}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">{item.title}</h3>
                <p className="mt-2 text-base font-medium text-[#e49a45]">{item.organization}</p>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-[#b7c5d5]">{item.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-14 rounded-2xl border border-white/10 bg-white/[0.06] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d9f4ef] text-[#087f78]"><HeartHandshake size={21} /></span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8fd1ff]">Community leadership</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{portfolioData.volunteer[0].title}</h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-[#b7c5d5]">{portfolioData.volunteer[0].description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
