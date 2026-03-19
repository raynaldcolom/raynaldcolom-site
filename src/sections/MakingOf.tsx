import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function MakingOf() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.making-fade-up').forEach((el: HTMLElement, i: number) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
            },
            delay: i * 0.1,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="makingof" ref={sectionRef} className="py-32 px-6 md:px-12 bg-rc-dark">
      <div className="max-w-[1800px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-rc-gold text-xs tracking-[0.3em] uppercase mb-4 making-fade-up font-body">
              {t('makingOf.behindScenes')}
            </p>
            <h2 className="font-display font-bold text-4xl md:text-6xl mb-6 making-fade-up">
              {t('makingOf.title')}
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed making-fade-up font-body">
              {t('makingOf.description')}
            </p>
            <a
              href="https://youtu.be/DVEofror_7U"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-rc-burgundy hover:bg-rc-burgundy/80 text-white text-xs tracking-[0.2em] uppercase transition-all making-fade-up"
            >
              <Play className="w-4 h-4" />
              {t('makingOf.watch')}
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="making-fade-up">
            <a
              href="https://youtu.be/DVEofror_7U"
              target="_blank"
              rel="noopener noreferrer"
              className="block aspect-video bg-rc-black relative overflow-hidden group cursor-pointer"
            >
              <img
                src="/video-thumb.png"
                alt="The Making of CONSTELLATIONS"
                className="w-full h-full object-cover opacity-90 group-hover:opacity-70 transition-opacity duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-rc-burgundy/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-black/50">
                  <Play className="w-8 h-8 text-white ml-1" />
                </div>
              </div>
              <div className="absolute bottom-4 right-4 bg-black/80 px-3 py-1 rounded text-xs text-white/80 flex items-center gap-2">
                <ExternalLink className="w-4 h-4" />
                YouTube
              </div>
            </a>
            <p className="text-white/40 text-xs mt-4 text-center font-body">{t('makingOf.studio')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
