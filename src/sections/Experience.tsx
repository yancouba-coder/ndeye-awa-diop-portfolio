import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Target,
  Trophy,
  X,
} from 'lucide-react';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import type { ExperienceItem } from '../data/defaultPortfolioContent';

const Experience = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const { content } = usePortfolioContent();
  const experiences = content.experiences;

  const updateScrollState = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 2) {
      setScrollProgress(100);
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }
    const pct = Math.min(100, Math.max(0, (el.scrollLeft / maxScroll) * 100));
    setScrollProgress(pct);
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < maxScroll - 8);
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [experiences.length]);

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = window.innerWidth < 768 ? 320 : 440;
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    document.body.style.overflow = selectedExp ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedExp(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedExp]);

  return (
    <section className="py-10 sm:py-16 bg-brand-cream border-b border-brand-border overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-5 sm:space-y-7">
        {/* Clean Aligned Header + Right-Aligned Circular Arrow Controls on same row even on mobile */}
        <div className="flex items-end justify-between gap-3">
          <div className="space-y-1">
            <div className="editorial-kicker">
              <span className="w-8 h-[2px] bg-brand-terracotta rounded-full" />
              <span>Parcours</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-[40px] font-semibold text-brand-ink leading-tight">
              Expériences
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-ink text-brand-cream hover:bg-brand-terracotta disabled:opacity-35 disabled:hover:bg-brand-ink flex items-center justify-center transition-colors"
              aria-label="Expérience précédente"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-ink text-brand-cream hover:bg-brand-terracotta disabled:opacity-35 disabled:hover:bg-brand-ink flex items-center justify-center transition-colors"
              aria-label="Expérience suivante"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Fluid Horizontal Carousel */}
        <div
          ref={scrollContainerRef}
          onScroll={updateScrollState}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-2 -mx-5 px-5 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="w-[86vw] sm:w-[390px] lg:w-[410px] shrink-0 snap-start"
            >
              <div className="ada-warm-card ada-warm-card-hover p-6 h-full group flex flex-col relative overflow-hidden">
                <div
                  className="h-1.5 w-full rounded-full mb-5"
                  style={{ backgroundColor: exp.accentColor }}
                />

                <div className="mb-3 relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-2 text-brand-muted text-xs">
                    <div className="flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>Entreprise</span>
                    </div>
                    <div className="flex items-center gap-1.5 whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-semibold text-brand-ink group-hover:text-brand-terracotta transition-colors">
                    {exp.company}
                  </h3>
                </div>

                <p className="text-brand-terracotta font-medium text-sm mb-1">
                  {exp.role}
                </p>
                <p className="text-brand-muted text-[11px] font-semibold uppercase tracking-[0.14em] mb-4">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {exp.highlights.slice(0, 4).map((highlight, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-brand-sand/85 border border-brand-border text-brand-ink/85 text-xs font-medium"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedExp(exp)}
                  className="mt-auto pt-3.5 border-t border-brand-border/80 group/btn flex items-center justify-between text-brand-ink hover:text-brand-terracotta transition-colors text-sm font-medium"
                >
                  <span>Voir plus</span>
                  <span className="w-8 h-8 rounded-full bg-brand-ink text-brand-cream group-hover/btn:bg-brand-terracotta flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Subtle Progress Indicator */}
        <div className="h-1 bg-brand-linen rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-terracotta rounded-full transition-all duration-300"
            style={{ width: `${Math.max(25, scrollProgress)}%` }}
          />
        </div>
      </div>

      {/* Experience Detail Modal */}
      {selectedExp && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-brand-espresso/75 backdrop-blur-sm"
            onClick={() => setSelectedExp(null)}
          />

          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[12px] bg-brand-cream border border-brand-border shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="h-1.5 w-full"
              style={{ backgroundColor: selectedExp.accentColor }}
            />

            <div className="p-7 sm:p-9">
              <button
                onClick={() => setSelectedExp(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full border border-brand-border bg-brand-paper flex items-center justify-center text-brand-stone hover:text-brand-ink hover:border-brand-terracotta transition-colors"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6 pr-10">
                <div className="flex items-center gap-2 text-brand-terracotta text-xs font-semibold uppercase tracking-[0.16em] mb-2">
                  <Target className="w-4 h-4" />
                  <span>Impact Stratégique · {selectedExp.period}</span>
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-brand-ink mb-1">
                  {selectedExp.company}
                </h3>
                <p className="text-brand-terracotta font-medium text-sm mb-3">
                  {selectedExp.role}
                </p>
                <p className="text-brand-stone text-sm sm:text-base leading-relaxed whitespace-pre-line">
                  {selectedExp.story}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-brand-muted text-xs font-semibold uppercase tracking-[0.16em]">
                  <Trophy className="w-4 h-4 text-brand-terracotta" />
                  <span>Réalisations Clés</span>
                </div>
                <div className="grid gap-2.5">
                  {selectedExp.achievements.map((item, i) => (
                    <div
                      key={i}
                      className="flex gap-3 p-3.5 rounded-[10px] bg-brand-paper border border-brand-border"
                    >
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-terracotta-soft flex items-center justify-center mt-0.5">
                        <Check className="w-3 h-3 text-brand-terracotta" />
                      </span>
                      <p className="text-brand-ink/90 text-sm leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-brand-border flex flex-wrap gap-2">
                {selectedExp.highlights.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3.5 py-1.5 rounded-full bg-brand-sand text-brand-ink text-xs font-medium border border-brand-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Experience;
