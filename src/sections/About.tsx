import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal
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

      // Fade up animations
      gsap.utils.toArray<HTMLElement>('.about-fade-up').forEach((el: HTMLElement, i: number) => {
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
    <section id="about" ref={sectionRef} className="py-32 px-6 md:px-12 bg-rc-dark">
      <div className="max-w-[1800px] mx-auto grid lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <img
            ref={imageRef}
            src="/portrait.jpg"
            alt="Raynald Colom"
            className="w-full h-auto mb-4 img-reveal"
            loading="lazy"
          />
          <p className="text-white/40 text-xs font-body">{t('about.photoCredit')}</p>
        </div>
        <div className="lg:col-span-7 lg:pt-24">
          <p className="text-rc-gold text-xs tracking-[0.3em] uppercase mb-4 about-fade-up font-body">
            {t('about.title')}
          </p>
          <h2 className="font-display font-bold text-4xl md:text-6xl mb-8 leading-tight about-fade-up">
            {t('about.heading')}
          </h2>
          <div className="space-y-6 text-white/70 text-lg leading-relaxed mb-12 about-fade-up font-body">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <p>{t('about.p3')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
