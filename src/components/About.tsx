import { CheckCircle2, Code2, ShieldCheck, Workflow } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const About = () => {
  const highlights = [
    { icon: ShieldCheck, text: portfolioData.about.highlights[0] },
    { icon: Code2, text: portfolioData.about.highlights[1] },
    { icon: CheckCircle2, text: portfolioData.about.highlights[2] },
    { icon: Workflow, text: portfolioData.about.highlights[3] }
  ];

  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <div className="section-shell">
        <div className="grid gap-14 lg:grid-cols-[.78fr_1.22fr] lg:gap-24">
          <div>
            <p className="eyebrow">01 / Profile</p>
            <h2 className="section-title">Curious about how things work — serious about making them work.</h2>
            <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-[#087f78]">
              <span className="h-2 w-2 rounded-full bg-[#63d19f]" />
              Currently studying at IIIT Jabalpur
            </div>
          </div>

          <div>
            <p className="section-copy text-lg leading-8">{portfolioData.about.description}</p>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="card-lift flex items-start gap-4 rounded-xl border border-[#dce4ec] bg-[#f8fafb] p-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#d9f4ef] text-[#087f78]"><Icon size={18} /></span>
                    <p className="pt-1 text-sm font-medium leading-6 text-[#24344d]">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
