import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';

interface NavbarProps {
  onOpenEnquiry: (context?: string) => void;
}

export function Navbar({ onOpenEnquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'bg-[#141C1A]/95 backdrop-blur-md border-b border-[#DDE8E7]/12'
          : 'bg-gradient-to-b from-[#141C1A]/85 via-[#141C1A]/40 to-transparent border-b border-transparent'
      }`}
    >
      <div className="page-container flex h-20 items-center justify-between">
        {/* Brand mark: 28px serif BOND + small spaced uppercase CHAUFFEUR */}
        <a
          href="#top"
          className="group flex items-baseline gap-2.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#DDE8E7] py-1"
          aria-label="Bond Chauffeur — Home"
        >
          <span className="font-serif text-[28px] font-semibold leading-none tracking-[0.06em] text-[#F6F9F8]">
            BOND
          </span>
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-[#DDE8E7]/90">
            CHAUFFEUR
          </span>
        </a>

        {/* Desktop navigation links: 15px sans in sage */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-[15px] font-medium text-[#DDE8E7]/95 transition-colors duration-200 hover:text-white focus:outline-none focus-visible:underline underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA: flat sage rectangle with dark text */}
        <div className="hidden md:block">
          <button
            type="button"
            onClick={() => onOpenEnquiry()}
            className="inline-flex h-11 items-center justify-center bg-[#DDE8E7] px-6 font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-[#141C1A] transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE8E7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141C1A]"
          >
            Enquire Now
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center text-[#DDE8E7] md:hidden cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#DDE8E7]"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DDE8E7]/12 bg-[#141C1A] px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 font-sans text-[15px] text-[#DDE8E7] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
              className="mt-2 inline-flex h-12 w-full items-center justify-center bg-[#DDE8E7] font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-[#141C1A] cursor-pointer"
            >
              Enquire Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
