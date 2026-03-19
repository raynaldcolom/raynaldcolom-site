import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Ticket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export interface Concert {
  id: string;
  date: string;
  month: string;
  year: string;
  time: string;
  venue: string;
  city: string;
  country: string;
  note?: string;
  tagType: 'guest' | 'special' | 'festival' | 'headline';
  ticketUrl?: string;
  ticketStatus: 'available' | 'soon' | 'tba';
}

export function Live() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const [concerts, setConcerts] = useState<Concert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/concerts-get')
      .then(r => r.json())
      .then(data => { setConcerts(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (loading || concerts.length === 0) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.live-fade-up').forEach((el: HTMLElement, i: number) => {
        gsap.fromTo(el, { opacity: 0, y: 30 }, {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' }, delay: i * 0.05,
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [loading, concerts]);

  const getTagLabel = (type: string) => ({ headline: 'Constellations', festival: 'Festival', guest: 'Guest', special: 'Special Project' }[type] || type);
  const getTagStyles = (type: string) => ({ guest: 'border-rc-gold/30 text-rc-gold/70', special: 'border-rc-gold/30 text-rc-gold/70', festival: 'border-rc-burgundy text-rc-burgundy', headline: 'border-rc-burgundy text-rc-burgundy' }[type] || 'border-white/20 text-white/50');

  return (
    <section id="live" ref={sectionRef} className="py-32 px-6 md:px-12 bg-rc-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.05) 35px, rgba(255,255,255,.05) 70px)' }} />
      </div>
      <div className="max-w-[1800px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div>
            <p className="text-rc-gold text-xs tracking-[0.3em] uppercase mb-4 live-fade-up font-body">{t('live.onTour')}</p>
            <h2 className="font-display font-bold text-5xl md:text-7xl live-fade-up">{t('live.title')}</h2>
          </div>
          <p className="text-white/60 text-sm tracking-wider live-fade-up font-body">{t('live.tour2026')}</p>
        </div>
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-rc-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-0 border-t border-white/10">
            {concerts.map((concert, index) => (
              <div key={concert.id || index} className="group grid md:grid-cols-12 gap-4 md:gap-8 items-center py-8 border-b border-white/10 hover:bg-white/5 transition-colors duration-300 live-fade-up">
                <div className="md:col-span-2">
                  <p className="text-rc-gold font-display text-2xl md:text-3xl font-bold">{concert.month} {concert.date}</p>
                  <p className="text-white/40 text-sm tracking-wider font-body">{concert.year} • {concert.time}</p>
                </div>
                <div className="md:col-span-5">
                  <h3 className="font-display text-xl md:text-2xl font-medium mb-1 group-hover:text-rc-gold transition-colors">{concert.venue}</h3>
                  <p className="text-white/60 font-body">{concert.city}, {concert.country}</p>
                </div>
                <div className="md:col-span-3">
                  {concert.note && <p className="text-white/50 text-sm italic mb-2 font-body">{concert.note}</p>}
                  <span className={`inline-block px-3 py-1 border text-xs tracking-wider uppercase font-body ${getTagStyles(concert.tagType)}`}>
                    {getTagLabel(concert.tagType)}
                  </span>
                </div>
                <div className="md:col-span-2 text-right">
                  {concert.ticketStatus === 'available' && concert.ticketUrl ? (
                    <a href={concert.ticketUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-rc-burgundy hover:bg-rc-burgundy/80 text-white text-xs tracking-[0.15em] uppercase transition-all opacity-80 hover:opacity-100">
                      <Ticket className="w-4 h-4" />{t('live.tickets')}<ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </a>
                  ) : concert.ticketStatus === 'soon' ? (
                    <span className="px-6 py-3 border border-white/20 text-white/40 text-xs tracking-[0.15em] uppercase font-body">{t('live.onSaleSoon')}</span>
                  ) : (
                    <span className="px-6 py-3 border border-white/20 text-white/40 text-xs tracking-[0.15em] uppercase font-body">{t('live.tba')}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="mt-12 text-center live-fade-up">
          <p className="text-white/40 text-sm italic font-body">{t('live.moreDates')}</p>
        </div>
      </div>
    </section>
  );
}
