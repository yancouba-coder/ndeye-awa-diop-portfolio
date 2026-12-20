import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { usePortfolioContent } from '../context/PortfolioContentContext';

interface LivreBlancBannerProps {
  onOpenModal: () => void;
}

const LivreBlancBanner = ({ onOpenModal }: LivreBlancBannerProps) => {
  const { content } = usePortfolioContent();
  const lb = content.general.livreBlanc;

  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (!lb.showBanner) return;
    const dismissedKey = 'lb-banner-dismissed';
    if (sessionStorage.getItem(dismissedKey)) return;

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 6000);

    return () => clearTimeout(timer);
  }, [lb.showBanner]);

  const handleDismiss = () => {
    setIsDismissed(true);
    sessionStorage.setItem('lb-banner-dismissed', '1');
    setTimeout(() => setIsVisible(false), 250);
  };

  const handleOpen = () => {
    handleDismiss();
    onOpenModal();
  };

  if (!lb.showBanner || !isVisible || isDismissed) return null;

  return (
    <div
      id="livre-blanc-banner"
      className="fixed bottom-5 right-5 z-[150] max-w-[290px] sm:max-w-[310px]"
    >
      <div className="relative ada-warm-card shadow-editorial-hover overflow-hidden p-4 pl-5 pr-10">
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-1 bg-brand-terracotta"
        />

        <button
          id="livre-blanc-banner-close"
          onClick={handleDismiss}
          className="absolute top-3 right-3 w-7 h-7 rounded-full border border-brand-border bg-brand-sand flex items-center justify-center text-brand-stone hover:text-brand-ink"
          aria-label="Fermer"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="space-y-2.5">
          <div>
            <p className="font-heading text-sm font-semibold text-brand-ink leading-snug">
              {lb.bannerTitle}
            </p>
            <p className="text-brand-stone text-xs mt-1 leading-relaxed">
              {lb.bannerText}
            </p>
          </div>

          <button
            id="livre-blanc-banner-cta"
            onClick={handleOpen}
            className="w-full inline-flex items-center justify-between pl-4 pr-1.5 py-1.5 bg-brand-terracotta hover:bg-brand-terracotta-dark rounded-full text-brand-cream text-xs font-medium transition-colors"
          >
            <span>{lb.bannerCta}</span>
            <span className="w-6 h-6 rounded-full bg-brand-ink text-brand-cream flex items-center justify-center">
              <ArrowRight className="w-3 h-3" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LivreBlancBanner;
