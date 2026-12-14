import { ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Contact = () => {
  return (
    <section id="contact" className="bg-white py-24 sm:py-32">
      <div className="section-shell">
        <div className="rounded-3xl bg-[#1271c4] px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_.8fr] lg:items-end">
            <div>
              <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#dceeff]"><span className="h-px w-8 bg-[#e49a45]" />06 / Contact</p>
              <h2 className="max-w-2xl font-serif text-5xl leading-[1.02] tracking-[-0.04em] sm:text-6xl">Have a problem worth solving?</h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-[#dceeff]">I&apos;m open to conversations about software engineering opportunities, thoughtful products, and systems that need a reliable hand.</p>
              <a href={`mailto:${portfolioData.personal.email}`} className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#0e5ca8] transition hover:bg-[#fff0dc]">
                Email me
                <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            <div className="space-y-3">
              <a href={`mailto:${portfolioData.personal.email}`} className="flex items-center gap-4 rounded-xl border border-white/20 bg-white/10 p-4 transition hover:bg-white/15"><Mail size={19} /><span className="text-sm">{portfolioData.personal.email}</span></a>
              <a href={`tel:${portfolioData.personal.phone}`} className="flex items-center gap-4 rounded-xl border border-white/20 bg-white/10 p-4 transition hover:bg-white/15"><Phone size={19} /><span className="text-sm">{portfolioData.personal.phone}</span></a>
              <div className="flex gap-3 pt-2">
                <a aria-label="GitHub" href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 p-3 transition hover:border-white hover:bg-white/10"><Github size={19} /></a>
                <a aria-label="LinkedIn" href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 p-3 transition hover:border-white hover:bg-white/10"><Linkedin size={19} /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
