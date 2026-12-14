import { Award, Code2, Medal, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Achievements = () => {
  const iconMap = { trophy: Trophy, code: Code2, award: Award, medal: Medal };

  return (
    <section className="bg-[#edf2f6] py-24 sm:py-32">
      <div className="section-shell">
        <div className="mb-12">
          <p className="eyebrow">05 / Recognition</p>
          <h2 className="section-title">A habit of going a little further.</h2>
        </div>

        <div className="mb-12 grid gap-4 md:grid-cols-2">
          {portfolioData.codingProfiles.map((profile) => {
            const Icon = iconMap[profile.icon as keyof typeof iconMap];
            return (
              <div key={profile.title} className="card-lift rounded-2xl bg-[#101a2b] p-6 text-white sm:p-8">
                <div className="flex items-start justify-between gap-5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#dceeff] text-[#0e5ca8]"><Icon size={23} /></span>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#8fd1ff]">Competitive programming</span>
                </div>
                <h3 className="mt-8 font-serif text-3xl tracking-tight">{profile.title}</h3>
                <div className="mt-3 flex items-center gap-3"><span className="text-lg font-semibold text-[#e49a45]">{profile.metric}</span><span className="h-1 w-1 rounded-full bg-[#b7c5d5]" /><span className="text-sm text-[#b7c5d5]">{profile.description}</span></div>
              </div>
            );
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {portfolioData.achievements.map((achievement) => {
            const Icon = iconMap[achievement.icon as keyof typeof iconMap];
            return (
              <div key={achievement.title} className="card-lift rounded-2xl border border-[#dce4ec] bg-white p-6">
                <Icon className="text-[#a65a16]" size={23} />
                <h3 className="mt-7 text-lg font-semibold text-[#16243a]">{achievement.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#52647d]">{achievement.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
