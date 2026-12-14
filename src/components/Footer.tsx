import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Footer = () => {
  return (
    <footer className="bg-[#101a2b] text-white">
      <div className="section-shell py-10">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-2xl tracking-tight">{portfolioData.personal.name}</p>
            <p className="mt-2 text-sm text-[#9cacc0]">Software engineer building with care.</p>
          </div>
          <div className="flex items-center gap-3">
            <a aria-label="GitHub" href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 p-2.5 text-[#b7c5d5] transition hover:border-[#8fd1ff] hover:text-[#8fd1ff]"><Github size={17} /></a>
            <a aria-label="LinkedIn" href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 p-2.5 text-[#b7c5d5] transition hover:border-[#8fd1ff] hover:text-[#8fd1ff]"><Linkedin size={17} /></a>
            <a aria-label="Email" href={`mailto:${portfolioData.personal.email}`} className="rounded-full border border-white/15 p-2.5 text-[#b7c5d5] transition hover:border-[#8fd1ff] hover:text-[#8fd1ff]"><Mail size={17} /></a>
            <a aria-label="Back to top" href="#home" className="ml-3 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20"><ArrowUp size={17} /></a>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-6 text-xs text-[#7f91a7]">© {new Date().getFullYear()} {portfolioData.personal.name}. Built with intention.</div>
      </div>
    </footer>
  );
};

export default Footer;
