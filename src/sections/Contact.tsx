import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Loader2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.contact-fade-up').forEach((el: HTMLElement, i: number) => {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setStatus('success');
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <section id="contact" ref={sectionRef} className="py-32 px-6 md:px-12 bg-rc-dark">
      <div className="max-w-[1800px] mx-auto grid lg:grid-cols-2 gap-16">
        <div>
          <p className="text-rc-gold text-xs tracking-[0.3em] uppercase mb-4 contact-fade-up font-body">
            {t('contact.title')}
          </p>
          <h2 className="font-display font-bold text-5xl md:text-7xl mb-8 contact-fade-up">
            {t('contact.heading')}
          </h2>
          <div className="space-y-6 contact-fade-up">
            <div className="border-b border-white/10 pb-6">
              <p className="text-xs tracking-[0.2em] uppercase text-white/40 mb-2 font-body">
                {t('contact.press')}
              </p>
              <a
                href="mailto:prodraynaldcolom@gmail.com"
                className="text-xl hover:text-rc-gold transition-colors font-body"
              >
                prodraynaldcolom@gmail.com
              </a>
            </div>
            <div className="border-b border-white/10 pb-6">
              <p className="text-xs tracking-[0.2em] uppercase text-white/40 mb-2 font-body">
                {t('contact.booking')}
              </p>
              <a
                href="mailto:raynaldcolom.booking@gmail.com"
                className="text-xl hover:text-rc-gold transition-colors font-body"
              >
                raynaldcolom.booking@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="bg-rc-black p-8 md:p-12 contact-fade-up">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label
                htmlFor="name"
                className="block text-xs tracking-[0.2em] uppercase text-white/40 mb-3 font-body"
              >
                {t('contact.name')}
              </label>
              <Input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full bg-transparent border-b border-white/20 py-3 focus:border-rc-gold text-white rounded-none"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-xs tracking-[0.2em] uppercase text-white/40 mb-3 font-body"
              >
                {t('contact.email')}
              </label>
              <Input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full bg-transparent border-b border-white/20 py-3 focus:border-rc-gold text-white rounded-none"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-xs tracking-[0.2em] uppercase text-white/40 mb-3 font-body"
              >
                {t('contact.message')}
              </label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                required
                className="w-full bg-transparent border-b border-white/20 py-3 focus:border-rc-gold text-white resize-none rounded-none"
              />
            </div>

            <Button
              type="submit"
              disabled={status === 'loading' || status === 'success'}
              className="w-full py-4 bg-rc-burgundy hover:bg-rc-burgundy/80 text-white text-xs tracking-[0.2em] uppercase h-auto"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {t('contact.sending')}
                </>
              ) : status === 'success' ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  {t('contact.success')}
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  {t('contact.send')}
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
