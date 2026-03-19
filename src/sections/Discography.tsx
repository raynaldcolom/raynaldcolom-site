import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Disc3, Music2, Youtube, Apple, Headphones } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

interface StreamingLink {
  platform: string;
  url: string;
  icon: React.ElementType;
}

interface Album {
  id: string;
  title: string;
  year: string;
  image: string;
  links: StreamingLink[];
}

const albums: Album[] = [
  {
    id: 'constellations',
    title: 'Constellations',
    year: '2025',
    image: '/cover-constellations.jpg',
    links: [
      { platform: 'Spotify', url: 'https://open.spotify.com/album/1VRqh2bwWBPDFO2xOBic9K', icon: Music2 },
      { platform: 'Tidal', url: 'https://tidal.com/browse/album/463822882', icon: Headphones },
      { platform: 'YouTube Music', url: 'https://music.youtube.com/playlist?list=OLAK5uy_m20BV_W7zIdMxtao43pu4CyiK_QW9msDE', icon: Youtube },
    ],
  },
  {
    id: 'million-dreams',
    title: 'A Million Dreams',
    year: '2022',
    image: '/cover-a-million-dreams.jpg',
    links: [
      { platform: 'Apple Music', url: 'https://music.apple.com/us/album/a-million-dreams/1623104415', icon: Apple },
      { platform: 'Spotify', url: 'https://open.spotify.com/album/0HiNC6GoUYex84HDXgpGcO', icon: Music2 },
      { platform: 'Tidal', url: 'https://tidal.com/browse/album/221403268', icon: Headphones },
      { platform: 'Deezer', url: 'https://www.deezer.com/album/303744017', icon: Headphones },
      { platform: 'Bandcamp', url: 'https://raynaldcolom-whirlwind.bandcamp.com/album/a-million-dreams', icon: Disc3 },
      { platform: 'YouTube Music', url: 'https://www.youtube.com/playlist?list=OLAK5uy_mH_K0HmlT_2crMz5pM0-wtp3YrX4KDe9M', icon: Youtube },
    ],
  },
  {
    id: 'barcelona-session',
    title: 'The Barcelona Session',
    year: '2019',
    image: '/cover-the-barcelona-session.jpg',
    links: [
      { platform: 'Apple Music', url: 'https://music.apple.com/us/album/the-barcelona-session/1456946434', icon: Apple },
      { platform: 'Spotify', url: 'https://open.spotify.com/album/7uzUHeEpmTm3ipCPrS6Uyy', icon: Music2 },
      { platform: 'Tidal', url: 'https://tidal.com/browse/album/122515790', icon: Headphones },
      { platform: 'Bandcamp', url: 'https://freshsoundrecords1.bandcamp.com/album/the-barcelona-session', icon: Disc3 },
      { platform: 'YouTube Music', url: 'https://www.youtube.com/playlist?list=OLAK5uy_nT4C-ZAoB4UpxTXRb3tpJaZYX74PJTD9Q', icon: Youtube },
    ],
  },
  {
    id: 'evocacion',
    title: 'Evocación',
    year: '2012',
    image: '/cover-evocacion.jpg',
    links: [
      { platform: 'Apple Music', url: 'https://music.apple.com/us/album/evocaci%C3%B3n/529452235', icon: Apple },
      { platform: 'Spotify', url: 'https://open.spotify.com/album/7mFMCFtP6SVvyLSClgTm92', icon: Music2 },
    ],
  },
  {
    id: 'rise',
    title: 'Rise',
    year: '2012',
    image: '/cover-rise.jpg',
    links: [
      { platform: 'Apple Music', url: 'https://music.apple.com/us/album/rise/527836226', icon: Apple },
      { platform: 'Spotify', url: 'https://open.spotify.com/album/5tBJSRM04Xq3HLPdL0vg4i', icon: Music2 },
    ],
  },
  {
    id: 'sketches-groove',
    title: 'Sketches of Groove',
    year: '2007',
    image: '/cover-sketches-of-groove.jpg',
    links: [
      { platform: 'Spotify', url: 'https://open.spotify.com/album/4pxdRQnEQOw711ricEJ8GD', icon: Music2 },
    ],
  },
  {
    id: 'fifty-one',
    title: 'My Fifty One Minutes',
    year: '2005',
    image: '/cover-my-fifty-one-minutes.jpg',
    links: [
      { platform: 'Apple Music', url: 'https://music.apple.com/us/album/my-fifty-one-minutes/271602132', icon: Apple },
      { platform: 'Spotify', url: 'https://open.spotify.com/album/3kuvgv74PnmtyLvaB125am', icon: Music2 },
      { platform: 'Bandcamp', url: 'https://freshsoundrecords1.bandcamp.com/album/my-fifty-one-minutes', icon: Disc3 },
    ],
  },
];

export function Discography() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.discog-fade-up').forEach((el: HTMLElement, i: number) => {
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
    <section id="discography" ref={sectionRef} className="py-32 px-6 md:px-12 bg-rc-black">
      <div className="max-w-[1800px] mx-auto">
        <div className="text-center mb-16">
          <p className="text-rc-gold text-xs tracking-[0.3em] uppercase mb-4 discog-fade-up font-body">
            {t('discography.title')}
          </p>
          <h2 className="font-display font-bold text-5xl md:text-7xl discog-fade-up">
            {t('discography.heading')}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {albums.map((album) => (
            <div
              key={album.id}
              className="group discog-fade-up cursor-pointer"
              onClick={() => setSelectedAlbum(album)}
            >
              {/* Album Cover */}
              <div className="relative aspect-square overflow-hidden bg-rc-dark border border-white/5 hover:border-rc-gold/30 transition-all duration-500">
                <img
                  src={album.image}
                  alt={album.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-rc-burgundy flex items-center justify-center hover:bg-rc-burgundy/80 transition-colors">
                    <Play className="w-6 h-6 text-white ml-0.5" />
                  </div>
                </div>
              </div>

              {/* Album Title */}
              <div className="mt-4 text-center">
                <h3 className="font-display text-lg group-hover:text-rc-gold transition-colors">
                  {album.title}
                </h3>
                <p className="text-white/40 text-sm font-body">{album.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Album Detail Dialog */}
      <Dialog open={!!selectedAlbum} onOpenChange={() => setSelectedAlbum(null)}>
        <DialogContent className="bg-rc-dark border-white/10 text-white max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-3xl">
              {selectedAlbum?.title}
            </DialogTitle>
          </DialogHeader>

          {selectedAlbum && (
            <div className="space-y-6">
              <img
                src={selectedAlbum.image}
                alt={selectedAlbum.title}
                className="w-full aspect-square object-cover"
              />

              <div>
                <p className="text-rc-gold text-sm tracking-wider">{selectedAlbum.year}</p>
              </div>

              <div className="space-y-3">
                <p className="text-xs tracking-[0.2em] uppercase text-white/40 font-body">
                  Listen on
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {selectedAlbum.links.map((link) => (
                    <a
                      key={link.platform}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 border border-white/10 hover:border-rc-gold/50 hover:bg-white/5 transition-all"
                    >
                      <link.icon className="w-5 h-5 text-rc-gold" />
                      <span className="text-sm font-body">{link.platform}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
