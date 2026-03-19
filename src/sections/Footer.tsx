import { useTranslation } from 'react-i18next';
import { Instagram, Youtube, Music2, Facebook } from 'lucide-react';

export function Footer() {
  const { t } = useTranslation();

  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/raynaldcolom/?hl=en', label: 'Instagram' },
    { icon: Youtube, href: 'https://www.youtube.com/', label: 'YouTube' },
    { icon: Music2, href: 'https://bfan.link/constellations-5', label: 'Spotify' },
    { icon: Facebook, href: '#', label: 'Facebook' },
  ];

  return (
    <footer className="py-12 px-6 md:px-12 border-t border-white/5 bg-rc-black">
      <div className="max-w-[1800px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <p className="text-white/40 text-xs tracking-wider font-body">{t('footer.copyright')}</p>
            <p className="text-white/40 text-xs font-body">{t('footer.photoCredit')}</p>
          </div>

          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-rc-gold transition-colors"
                aria-label={link.label}
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
