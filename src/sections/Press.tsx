import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const quotes = [
  {
    text: 'press.quote1',
    source: 'press.quote1Source',
    award: 'press.quote1Award',
  },
  {
    text: 'press.quote2',
    source: 'press.quote2Source',
  },
  {
    text: 'press.quote3',
    source: 'press.quote3Source',
  },
  {
    text: 'press.quote4',
    source: 'press.quote4Source',
  },
];

const publications = ['La Vanguardia', 'El Periódico', 'JazzThing', 'Concerto'];

export function Press() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.press-fade-up').forEach((el: HTMLElement, i: number) => {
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
    <section id="press" ref={sectionRef} className="py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/press-photo.jpg"
          alt=""
          className="w-full h-full object-cover opacity-40"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-rc-black/60 via-rc-black/50 to-rc-black/70" />
      </div>

      <div className="max-w-[1800px] mx-auto relative z-10">
        <p className="text-rc-gold text-xs tracking-[0.3em] uppercase mb-4 text-center press-fade-up font-body">
          {t('press.title')}
        </p>
        <h2 className="font-display font-bold text-4xl md:text-6xl mb-16 text-center press-fade-up">
          {t('press.heading')}
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          {quotes.map((quote, index) => (
            <div
              key={index}
              className="press-fade-up bg-rc-black/70 backdrop-blur-sm p-8 rounded-sm border border-white/10"
            >
              <p className="text-2xl md:text-3xl text-white leading-relaxed mb-6 italic font-display">
                "{t(quote.text)}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-px bg-rc-gold" />
                <div>
                  <p className="text-white font-medium font-body">{t(quote.source)}</p>
                  {quote.award && <p className="text-white/50 text-sm font-body">{t(quote.award)}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center press-fade-up">
          <p className="text-white/40 text-sm mb-4 font-body">{t('press.alsoFeatured')}</p>
          <div className="flex flex-wrap justify-center gap-8 text-white/60 text-sm tracking-wider uppercase font-body">
            {publications.map((pub) => (
              <span key={pub}>{pub}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
