import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import { LanguageSwitcher } from './LanguageSwitcher';

const navItems = [
  { key: 'about', href: '#about' },
  { key: 'constellations', href: '#constellations' },
  { key: 'video', href: '#makingof' },
  { key: 'rayzup', href: '#rayzup' },
  { key: 'live', href: '#live' },
  { key: 'press', href: '#press' },
  { key: 'discography', href: '#discography' },
  { key: 'shop', href: '#shop' },
  { key: 'contact', href: '#contact' },
];

export function Navigation() {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 px-6 md:px-12 py-6 flex justify-between items-center transition-all duration-500 ${
          isScrolled ? 'bg-rc-black/90 backdrop-blur-md' : 'mix-blend-difference'
        }`}
      >
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          className="hover:opacity-80 transition-opacity"
        >
          <img 
            src="/rayzup_logo_white.png" 
            alt="Raynald Colom" 
            className="h-8 w-auto"
          />
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="nav-link hover-line text-white/80 hover:text-white transition-colors"
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}
          <LanguageSwitcher />
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <LanguageSwitcher />
          <button
            aria-label="Open menu"
            className="text-white"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-rc-black z-50 flex-col items-center justify-center gap-6 text-2xl font-display transition-transform duration-500 ${
          isMobileMenuOpen ? 'flex translate-x-0' : 'hidden translate-x-full'
        }`}
      >
        <button
          aria-label="Close menu"
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute top-6 right-6 text-white"
        >
          <X className="w-8 h-8" />
        </button>
        {navItems.map((item) => (
          <a
            key={item.key}
            href={item.href}
            onClick={(e) => handleNavClick(e, item.href)}
            className="hover:text-rc-gold transition-colors"
          >
            {t(`nav.${item.key}`)}
          </a>
        ))}
      </div>
    </>
  );
}
