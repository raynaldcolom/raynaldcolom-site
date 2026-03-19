import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const textRefs = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text reveal animation
      gsap.to(textRefs.current, {
        y: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power4.out',
        delay: 0.3,
      });

      // Fade up elements
      gsap.utils.toArray<HTMLElement>('.hero-fade-up').forEach((el: HTMLElement, i: number) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: 0.8 + i * 0.1,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen flex items-end pb-24 overflow-hidden"
    >
      {/* Background Image */}
      <img
        src="/hero.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/95" />

      <div className="relative z-10 px-6 md:px-12 max-w-[1800px] mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="text-rc-gold text-xs tracking-[0.3em] uppercase mb-4 hero-fade-up">
              {t('hero.newAlbum')}
            </p>
            <h1 className="font-display font-bold hero-text mb-6">
              <span className="text-reveal overflow-hidden block">
                <span ref={(el) => { if (el) textRefs.current[0] = el; }} className="block translate-y-full">
                  RAYNALD
                </span>
              </span>
              <span className="text-reveal overflow-hidden block">
                <span ref={(el) => { if (el) textRefs.current[1] = el; }} className="block translate-y-full text-rc-burgundy">
                  COLOM
                </span>
              </span>
            </h1>
            <p className="text-white/70 text-lg max-w-xl mb-8 hero-fade-up font-body">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-wrap gap-4 hero-fade-up">
              <a
                href="https://bfan.link/constellations-5"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-rc-burgundy hover:bg-rc-burgundy/80 text-white text-xs tracking-[0.2em] uppercase transition-all"
              >
                {t('hero.stream')}
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/raynaldcolom/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 border border-white/20 hover:border-rc-gold text-white text-xs tracking-[0.2em] uppercase transition-all"
              >
                {t('hero.instagram')}
              </a>
            </div>
          </div>
          <div className="lg:col-span-4 hidden lg:block text-right space-y-4 hero-fade-up">
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-white/40">{t('hero.featuring')}</p>
              <p className="text-sm font-body">Diego Amador</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-white/40">{t('hero.recognition')}</p>
              <p className="text-sm text-rc-gold font-body">{t('hero.choc')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
