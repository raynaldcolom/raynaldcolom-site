import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Newsletter() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setStatus('success');
    setEmail('');
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-rc-burgundy/10 border-y border-white/5">
      <div className="max-w-[1800px] mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="font-display text-3xl md:text-4xl mb-4">{t('newsletter.title')}</h3>
          <p className="text-white/60 mb-8">{t('newsletter.subtitle')}</p>

          {status === 'success' ? (
            <div className="flex items-center justify-center gap-3 text-rc-gold">
              <Check className="w-5 h-5" />
              <span>{t('newsletter.success')}</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('newsletter.placeholder')}
                required
                className="flex-1 bg-transparent border-white/20 focus:border-rc-gold text-white placeholder:text-white/40"
              />
              <Button
                type="submit"
                disabled={status === 'loading'}
                className="bg-rc-burgundy hover:bg-rc-burgundy/80 text-white px-6"
              >
                {status === 'loading' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    {t('newsletter.subscribe')}
                  </>
                )}
              </Button>
            </form>
          )}

          <p className="text-white/40 text-xs mt-6">{t('newsletter.privacy')}</p>
        </div>
      </div>
    </section>
  );
}
