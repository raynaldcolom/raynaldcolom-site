import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Shop() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.shop-fade-up').forEach((el: HTMLElement, i: number) => {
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
            delay: i * 0.05,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="shop" ref={sectionRef} className="py-32 px-6 md:px-12 bg-rc-dark">
      <div className="max-w-[1800px] mx-auto">
        <div className="text-center">
          <p className="text-rc-gold text-xs tracking-[0.3em] uppercase mb-4 shop-fade-up font-body">
            {t('shop.title')}
          </p>
          <h2 className="font-display font-bold text-5xl md:text-7xl mb-8 shop-fade-up">
            {t('shop.heading')}
          </h2>
          
          <div className="shop-fade-up flex flex-col items-center gap-6 mt-16">
            <ShoppingBag className="w-16 h-16 text-rc-gold/50" />
            <p className="text-2xl md:text-3xl font-display text-white/60">
              {t('shop.comingSoon')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
