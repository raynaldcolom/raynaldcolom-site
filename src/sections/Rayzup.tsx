import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Music, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Rayzup() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.rayzup-fade-up').forEach((el: HTMLElement, i: number) => {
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
    <section id="rayzup" ref={sectionRef} className="py-32 px-6 md:px-12 bg-rc-black relative overflow-hidden">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="text-center mb-20 rayzup-fade-up">
          <img 
            src="/rayzup_logo_white.png" 
            alt="RAYZUP!" 
            className="mx-auto h-20 md:h-28 w-auto mb-6"
          />
          <p className="text-rc-gold text-xs tracking-[0.3em] uppercase font-body">
            {t('rayzup.subtitle')}
          </p>
        </div>

        {/* Film Scoring */}
        <div className="mb-24 rayzup-fade-up">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-rc-gold text-xs tracking-[0.3em] uppercase mb-2 font-body">
                {t('rayzup.filmScoring')}
              </p>
              <h3 className="font-display font-bold text-4xl md:text-5xl mb-2">{t('rayzup.filmTitle')}</h3>
              <p className="text-white/60 text-sm tracking-wider mb-8 font-body">{t('rayzup.directedBy')}</p>

              <div className="space-y-4">
                <p className="text-xs tracking-[0.2em] uppercase text-white/40 font-body">{t('rayzup.featuredTracks')}</p>
                <a
                  href="https://foehnrecords.bandcamp.com/track/raynald-colom-pay-the-price-feat-mabreezee-simbat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 border border-white/10 hover:border-rc-burgundy hover:bg-white/5 transition-all group"
                >
                  <div className="w-10 h-10 bg-rc-burgundy/20 flex items-center justify-center">
                    <Music className="w-5 h-5 text-rc-gold" />
                  </div>
                  <div>
                    <p className="font-medium text-sm group-hover:text-rc-gold transition-colors font-body">Pay The Price</p>
                    <p className="text-xs text-white/50 font-body">feat. Mabreezee Simbat</p>
                  </div>
                </a>
                <a
                  href="https://open.spotify.com/album/2R0UFWDJ9wSNaPOlseADit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 border border-white/10 hover:border-rc-burgundy hover:bg-white/5 transition-all group"
                >
                  <div className="w-10 h-10 bg-rc-burgundy/20 flex items-center justify-center">
                    <Music className="w-5 h-5 text-rc-gold" />
                  </div>
                  <div>
                    <p className="font-medium text-sm group-hover:text-rc-gold transition-colors font-body">It Was Meant To Be</p>
                    <p className="text-xs text-white/50 font-body">Spotify</p>
                  </div>
                </a>
              </div>

              {/* Film Clip */}
              <div className="mt-8">
                <p className="text-xs tracking-[0.2em] uppercase text-white/40 mb-4 font-body">{t('rayzup.filmClip')}</p>
                <a
                  href="https://youtu.be/uQq9dQ3pJ8c?si=z1vBrW7sW4emLngA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block aspect-video bg-rc-dark relative overflow-hidden group cursor-pointer border border-white/10"
                >
                  <img
                    src="/esmorza-thumbnail.png"
                    alt="Raynald Colom performing"
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-70 transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-rc-burgundy/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-black/50">
                      <Play className="w-6 h-6 text-white ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/80 px-2 py-1 rounded text-xs text-white/80 flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    {t('rayzup.watchScene')}
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="border-l-2 border-rc-gold pl-8 space-y-6 text-lg md:text-xl text-white/90 font-body leading-relaxed">
                <p className="italic">
                  I personally met Raynald at a Slum Village concert, though I had been a fan of his for decades. He is a total musician, a <em>homo musicalis</em> who overflows with melody, rhythm, groove, and swing in every movement, in his words and in his silences.
                </p>
                <p className="italic">
                  I had the fortune of collaborating with him for the first time on the first version of <em>El día del Watusi</em>, which we premiered at Paral·lel 62, amplifying the theatricality of his charismatic stage presence. It was crystal clear to me that Raynald also had to appear in my feature film debut, because no one but him could illuminate it with the beauty of his music.
                </p>
                <p className="italic">
                  When we were about to shoot the sequences featuring Raynald and his band—performing the two unreleased tracks he composed expressly for us, which became the seed of this new musical project of his—I communicated the following to the team exactly as I'm telling you now: Even though one of the basic principles of <em>Esmorza amb mi</em> was that our film must not fall into the trap of aspirationality, the part with Raynald had to be, without a shadow of a doubt, the most aspirational part of the entire film.
                </p>
                <p className="italic">
                  Because nowadays, walking into a bar in the center of Barcelona and finding yourself face-to-face with a musical genius giving away his talent to a small group of lucky people—without even having to pay a cover—is more of a wish than a reality. A bar where Raynald plays often is the bar I would want to have right downstairs from my home.
                </p>
              </div>
              <p className="text-rc-gold mt-6 font-display text-2xl italic">{t('rayzup.directorQuote')}</p>
              <p className="text-white/40 text-sm mt-6 font-body">— {t('rayzup.director')}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 my-16" />

        {/* 3io Project */}
        <div className="mb-24 rayzup-fade-up">
          <p className="text-rc-gold text-xs tracking-[0.3em] uppercase mb-4 text-center font-body">{t('rayzup.project3io')}</p>
          <h3 className="font-display font-bold text-5xl md:text-7xl text-center mb-16">3io</h3>

          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            <div className="bg-rc-dark/50 p-8 border border-white/10">
              <p className="text-xl md:text-2xl italic leading-relaxed mb-6 font-body">
                "{t('rayzup.quote1')}"
              </p>
              <p className="text-white/50 text-sm font-body">— {t('rayzup.quote1Author')}</p>
            </div>

            <div className="bg-rc-burgundy/10 p-8 border border-rc-burgundy/30 flex flex-col justify-center">
              <p className="text-2xl md:text-3xl font-display text-rc-gold leading-tight mb-6">
                "{t('rayzup.quote2')}"
              </p>
              <p className="text-white/70 font-body">— {t('rayzup.quote1Author')}</p>
            </div>
          </div>

          {/* 3io Video */}
          <div className="max-w-4xl mx-auto">
            <p className="text-white/60 text-center mb-6 font-body">{t('rayzup.videoTitle')}</p>
            <a
              href="https://www.youtube.com/watch?v=x3ikvQ1--Bg"
              target="_blank"
              rel="noopener noreferrer"
              className="block aspect-video bg-rc-dark relative overflow-hidden group cursor-pointer border border-white/10"
            >
              <img
                src="/3io-thumbnail.png"
                alt="3io plays Bad Brains"
                className="w-full h-full object-cover opacity-90 group-hover:opacity-70 transition-opacity duration-500"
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
          </div>
        </div>

        <div className="border-t border-white/10 my-16" />

        {/* Wholeness */}
        <div className="rayzup-fade-up">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-rc-gold text-xs tracking-[0.3em] uppercase mb-4 font-body">{t('rayzup.visualWorks')}</p>
              <h3 className="font-display font-bold text-4xl md:text-6xl mb-4">{t('rayzup.wholenessTitle')}</h3>
              <p className="text-white/60 text-lg mb-8 font-body">{t('rayzup.videoArt')}</p>
              <p className="text-white/70 leading-relaxed font-body">{t('rayzup.wholenessDesc')}</p>
            </div>

            <a
              href="https://youtu.be/QF1IoprrwYk"
              target="_blank"
              rel="noopener noreferrer"
              className="block aspect-video bg-rc-dark relative overflow-hidden group cursor-pointer border border-white/10"
            >
              <img
                src="/wholeness-thumbnail.png"
                alt="Wholeness - Video Art"
                className="w-full h-full object-cover opacity-90 group-hover:opacity-70 transition-opacity duration-500"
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
          </div>
        </div>
      </div>
    </section>
  );
}
