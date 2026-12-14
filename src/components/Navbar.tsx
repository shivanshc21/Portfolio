import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Journey', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' }
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? 'border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="section-shell flex h-[76px] items-center justify-between">
        <a
          href="#home"
          onClick={(event) => scrollToSection(event, '#home')}
          className="group flex items-center gap-3"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1271c4] font-serif text-lg font-bold text-white transition-transform group-hover:rotate-6">
            SC
          </span>
          <span className={`hidden text-sm font-semibold tracking-wide sm:block ${isScrolled ? 'text-[#16243a]' : 'text-white'}`}>
            Shivansh Chaurasiya
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(event) => scrollToSection(event, link.href)}
              className={`relative text-sm font-medium transition-colors ${
                isScrolled ? 'text-[#52647d] hover:text-[#1271c4]' : 'text-white/80 hover:text-white'
              }`}
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#e49a45] transition-all duration-300 hover:w-full" />
            </a>
          ))}
        </div>

        <a
          href="#contact"
          onClick={(event) => scrollToSection(event, '#contact')}
          className={`hidden rounded-full px-4 py-2 text-sm font-semibold transition md:block ${
            isScrolled
              ? 'bg-[#16243a] text-white hover:bg-[#24344d]'
              : 'border border-white/40 text-white hover:border-white hover:bg-white/10'
          }`}
        >
          Let&apos;s talk
        </a>

        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          className={`rounded-lg p-2 md:hidden ${isScrolled ? 'text-[#16243a]' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen((open) => !open)}
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 shadow-lg md:hidden">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(event) => scrollToSection(event, link.href)}
                className="block rounded-lg px-3 py-3 text-sm font-medium text-[#52647d] transition hover:bg-[#edf2f6] hover:text-[#1271c4]"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
