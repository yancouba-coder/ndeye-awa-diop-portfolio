import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import type { TestimonialItem } from '../data/defaultPortfolioContent';

const getInitials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

const TestimonialCard = ({ item }: { item: TestimonialItem }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxLength = 285;

  const shouldTruncate = item.content.length > maxLength;
  const displayText = isExpanded
    ? item.content
    : shouldTruncate
      ? `${item.content.substring(0, maxLength)}…`
      : item.content;

  return (
    <article className="ada-warm-card overflow-hidden h-full flex flex-col">
      <div className="h-1 w-full" style={{ backgroundColor: item.accentColor }} />
      <div className="p-6 sm:p-7 flex flex-col flex-1 gap-5">
        {/* Author Header at the TOP */}
        <div className="flex items-center gap-3.5 pb-4 border-b border-brand-border">
          <div className="w-11 h-11 rounded-full bg-brand-terracotta-soft text-brand-terracotta-dark font-heading font-semibold text-sm flex items-center justify-center shrink-0">
            {getInitials(item.name)}
          </div>
          <div className="min-w-0">
            <h3 className="font-heading text-base font-semibold text-brand-ink leading-tight truncate">
              {item.name}
            </h3>
            <p className="text-brand-muted text-xs mt-0.5 leading-snug">{item.role}</p>
          </div>
        </div>

        {/* Review Content */}
        <div className="flex-1">
          <p className="text-brand-stone text-sm sm:text-[15px] leading-relaxed whitespace-pre-line">
            {displayText}
          </p>
          {shouldTruncate && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-brand-terracotta hover:text-brand-terracotta-dark text-xs font-semibold mt-3 inline-flex items-center hover:underline underline-offset-4"
            >
              {isExpanded ? 'Voir moins' : 'Voir plus'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

const Testimonials = () => {
  const { content } = usePortfolioContent();
  const { subtitle, items: testimonials } = content.testimonials;
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = window.innerWidth < 768 ? 310 : 420;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="testimonials"
      className="py-10 sm:py-16 bg-brand-cream border-b border-brand-border overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-5 sm:space-y-7">
        {/* Left-Aligned Header + Right-Aligned Carousel Controls on SAME row */}
        <div className="flex items-end justify-between gap-3">
          <div className="space-y-1.5">
            <div className="editorial-kicker">
              <span className="w-8 h-[2px] bg-brand-terracotta rounded-full" />
              <span>Témoignages</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-[40px] font-semibold text-brand-ink leading-tight">
              Ils m’ont fait <span className="text-brand-terracotta">confiance</span>
            </h2>
            <p className="text-brand-stone text-xs sm:text-base max-w-2xl">
              {subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => scroll('left')}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-ink text-brand-cream hover:bg-brand-terracotta flex items-center justify-center transition-colors"
              aria-label="Avis précédent"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-ink text-brand-cream hover:bg-brand-terracotta flex items-center justify-center transition-colors"
              aria-label="Avis suivant"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-2 -mx-5 px-5 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {testimonials.map((item) => (
            <div key={item.id} className="w-[86vw] sm:w-[390px] shrink-0 snap-start">
              <TestimonialCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
