import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = portfolioData.personal.tagline;

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex += 1;
      } else {
        clearInterval(typingInterval);
      }
    }, 55);

    return () => clearInterval(typingInterval);
  }, [fullText]);

  const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative overflow-hidden bg-[#101a2b] text-white">
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.14)_1px,transparent_1px)] [background-size:56px_56px]" />
      <div className="absolute -right-32 top-24 h-80 w-80 rounded-full bg-[#1271c4]/30 blur-3xl" />
      <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#087f78]/20 blur-3xl" />

      <div className="section-shell relative flex min-h-[720px] items-center pb-20 pt-36 lg:min-h-[780px]">
        <div className="grid w-full gap-16 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
          <div className="max-w-3xl">
            <div className="animate-fade-in mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#8fd1ff]">
              <span className="h-px w-10 bg-[#e49a45]" />
              Software engineer · full stack
            </div>

            <h1 className="animate-fade-in-up font-serif text-6xl leading-[0.98] tracking-[-0.05em] text-white sm:text-8xl">
              Shivansh
              <span className="block text-[#8fd1ff]">Chaurasiya.</span>
            </h1>

            <div className="animate-fade-in-up delay-200 mt-8 flex min-h-8 items-center text-lg text-[#dce4ec] sm:text-xl">
              <span>{typedText}</span>
              <span className="animate-blink ml-1 text-[#e49a45]">|</span>
            </div>

            <p className="animate-fade-in-up delay-300 mt-6 max-w-2xl text-base leading-7 text-[#b7c5d5] sm:text-lg">
              {portfolioData.personal.intro}
            </p>

            <div className="animate-fade-in-up delay-400 mt-9 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollTo('#projects')}
                className="group inline-flex items-center gap-2 rounded-full bg-[#e49a45] px-5 py-3 text-sm font-bold text-[#101a2b] transition hover:bg-[#f0b268]"
              >
                Explore my work
                <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/70 hover:bg-white/10"
              >
                Start a conversation
              </button>
            </div>

            <div className="animate-fade-in-up delay-500 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#b7c5d5]">
              <span className="flex items-center gap-2"><MapPin size={16} className="text-[#8fd1ff]" />{portfolioData.personal.location}</span>
              <span className="h-1 w-1 rounded-full bg-[#e49a45]" />
              <span>Available for meaningful work</span>
            </div>
          </div>

          <div className="animate-fade-in-up delay-300 lg:pb-3">
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-8">
              <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8fd1ff]">At a glance</span>
                <span className="h-2 w-2 rounded-full bg-[#63d19f] shadow-[0_0_0_5px_rgba(99,209,159,.12)]" />
              </div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-8">
                <div><p className="font-serif text-4xl text-white">900<span className="text-[#e49a45]">+</span></p><p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#9cacc0]">LeetCode problems</p></div>
                <div><p className="font-serif text-4xl text-white">300<span className="text-[#e49a45]">+</span></p><p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#9cacc0]">Codeforces problems</p></div>
                <div><p className="font-serif text-4xl text-white">14</p><p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#9cacc0]">Production PRs shipped</p></div>
                <div><p className="font-serif text-4xl text-white">8.2</p><p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#9cacc0]">CPI at IIIT Jabalpur</p></div>
              </div>
              <div className="mt-8 flex gap-3 border-t border-white/10 pt-5">
                <a aria-label="GitHub" href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 p-2.5 text-[#b7c5d5] transition hover:border-[#8fd1ff] hover:text-[#8fd1ff]"><Github size={18} /></a>
                <a aria-label="LinkedIn" href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 p-2.5 text-[#b7c5d5] transition hover:border-[#8fd1ff] hover:text-[#8fd1ff]"><Linkedin size={18} /></a>
                <a aria-label="Email" href={`mailto:${portfolioData.personal.email}`} className="rounded-full border border-white/15 p-2.5 text-[#b7c5d5] transition hover:border-[#8fd1ff] hover:text-[#8fd1ff]"><Mail size={18} /></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button type="button" onClick={() => scrollTo('#about')} aria-label="Scroll to about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#8fd1ff] transition hover:text-white">
        <ArrowDown size={22} className="animate-bounce" />
      </button>
    </section>
  );
};

export default Hero;
