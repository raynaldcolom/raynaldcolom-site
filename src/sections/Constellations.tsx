import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Constellations() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.4,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 85%',
          },
        });
      }

      gsap.utils.toArray<HTMLElement>('.const-fade-up').forEach((el: HTMLElement, i: number) => {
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
    <section id="constellations" ref={sectionRef} className="py-32 px-6 md:px-12">
      <div className="max-w-[1800px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <p className="text-rc-gold text-xs tracking-[0.3em] uppercase mb-4 const-fade-up font-body">
            {t('constellations.newAlbum')}
          </p>
          <h2 className="font-display font-bold text-5xl md:text-7xl mb-6 const-fade-up">
            {t('constellations.title')}
          </h2>
          <p className="text-white/60 text-lg mb-8 const-fade-up font-body">
            {t('constellations.featuring')}
          </p>
          <div className="space-y-6 text-white/70 leading-relaxed mb-8 const-fade-up font-body">
            <p>{t('constellations.p1')}</p>
            <p>{t('constellations.p2')}</p>
          </div>
          <a
            href="https://bfan.link/constellations-5"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-rc-burgundy hover:bg-rc-burgundy/80 text-white text-xs tracking-[0.2em] uppercase transition-all const-fade-up"
          >
            {t('constellations.listen')}
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
        <div className="order-1 lg:order-2">
          <img
            ref={imageRef}
            src="/cover-constellations.jpg"
            alt="Constellations Album"
            className="w-full h-auto img-reveal"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
