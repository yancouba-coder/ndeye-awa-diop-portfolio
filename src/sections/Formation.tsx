import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  GraduationCap,
  Lightbulb,
  MapPin,
  X,
} from 'lucide-react';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import type { EducationItem } from '../data/defaultPortfolioContent';

const Formation = () => {
  const { content } = usePortfolioContent();
  const { subtitle, items: education } = content.formations;
  const [selectedEdu, setSelectedEdu] = useState<EducationItem | null>(null);

  return (
    <section className="py-10 sm:py-16 bg-brand-cream border-b border-brand-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-6 sm:space-y-8">
        {/* Clean Single-Line Left-Aligned Header */}
        <div className="space-y-1.5">
          <div className="editorial-kicker">
            <span className="w-8 h-[2px] bg-brand-terracotta rounded-full" />
            <span>Éducation</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-[40px] font-semibold text-brand-ink leading-tight">
            Formations &amp; <span className="text-brand-terracotta">diplômes</span>
          </h2>
          <p className="text-brand-stone text-xs sm:text-base">{subtitle}</p>
        </div>

        {/* 2-per-row Editorial Grid on Mobile · Balanced 2x2 (4) or 3-col on Desktop */}
        <div
          className={`grid grid-cols-2 gap-3 sm:gap-6 ${
            education.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'
          }`}
        >
          {education.map((edu, index) => {
            const isOddLastOnMobile =
              education.length % 2 === 1 && index === education.length - 1;

            return (
              <article
                key={edu.id}
                className={`group relative ada-warm-card ada-warm-card-hover p-3.5 sm:p-6 flex flex-col justify-between ${
                  isOddLastOnMobile ? 'col-span-2 md:col-span-1' : ''
                }`}
              >
                <div>
                  <div
                    className="h-1 w-10 sm:w-14 rounded-full mb-3 sm:mb-5"
                    style={{ backgroundColor: edu.accentColor }}
                  />

                  <div className="flex items-center justify-between text-[10px] sm:text-xs text-brand-muted mb-2">
                    <span className="inline-flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-terracotta" />
                      <span>0{index + 1}</span>
                    </span>
                    <span className="whitespace-nowrap">{edu.period}</span>
                  </div>

                  <h3 className="font-heading text-base sm:text-2xl font-semibold text-brand-ink mb-1 sm:mb-1.5 group-hover:text-brand-terracotta transition-colors leading-tight">
                    {edu.school}
                  </h3>
                  <p className="text-brand-terracotta text-xs sm:text-sm font-medium mb-2 sm:mb-3 leading-snug">
                    {edu.degree}
                  </p>
                  <p className="text-brand-stone text-[11px] sm:text-sm leading-relaxed mb-3.5 sm:mb-5 line-clamp-3 sm:line-clamp-none">
                    {edu.story}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedEdu(edu)}
                  className="pt-3 sm:pt-4 border-t border-brand-border inline-flex items-center justify-between text-xs sm:text-sm font-medium text-brand-ink hover:text-brand-terracotta transition-colors w-full"
                >
                  <span>Détails</span>
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-brand-ink text-brand-cream group-hover:bg-brand-terracotta flex items-center justify-center transition-colors shrink-0">
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Education Detail Modal */}
      {selectedEdu && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-brand-ink/80 backdrop-blur-sm"
            onClick={() => setSelectedEdu(null)}
          />

          <div
            className="relative w-full max-w-2xl rounded-[12px] bg-brand-cream text-brand-ink border border-brand-border overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="h-1.5 w-full"
              style={{ backgroundColor: selectedEdu.accentColor }}
            />

            <div className="p-7 sm:p-9">
              <button
                onClick={() => setSelectedEdu(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full border border-brand-border bg-brand-paper flex items-center justify-center text-brand-stone hover:text-brand-ink"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6 pr-10">
                <div className="flex items-center gap-2 text-brand-terracotta text-xs font-semibold uppercase tracking-[0.16em] mb-2">
                  <BookOpen className="w-4 h-4" />
                  <span>Curriculum &amp; Objectifs</span>
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-brand-ink mb-1">
                  {selectedEdu.school}
                </h3>
                <p className="text-brand-terracotta font-medium text-sm mb-3">
                  {selectedEdu.degree}
                </p>
                <p className="text-brand-stone text-sm sm:text-base leading-relaxed whitespace-pre-line">
                  {selectedEdu.story}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-brand-muted text-xs font-semibold uppercase tracking-[0.16em]">
                  <Lightbulb className="w-4 h-4 text-brand-terracotta" />
                  <span>Modules Majeurs</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {selectedEdu.modules.map((item, i) => (
                    <div
                      key={i}
                      className="flex gap-3 items-center p-3.5 rounded-[10px] bg-brand-paper border border-brand-border"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-terracotta shrink-0" />
                      <p className="text-brand-ink text-xs sm:text-sm leading-snug">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-brand-border flex items-center justify-between text-brand-muted text-xs">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Promotion {selectedEdu.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {selectedEdu.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Formation;
