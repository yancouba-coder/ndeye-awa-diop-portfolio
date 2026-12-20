import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Lightbulb,
  Lock,
  Play,
  Target,
  Trophy,
  X,
} from 'lucide-react';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import {
  resolveAssetSrc,
  type ProjectItem,
} from '../data/defaultPortfolioContent';

// ─── Creative Laptop + Smartphone Studio Mockup Showcase ─────────────────────
const DeviceShowcase = ({
  url,
  desktopImg,
  mobileImg,
  alt,
  stageBg,
  compact = false,
  isDualScreen = false,
}: {
  url: string;
  desktopImg: string;
  mobileImg?: string;
  alt: string;
  stageBg?: string;
  compact?: boolean;
  isDualScreen?: boolean;
}) => {
  const resolvedDesktop = resolveAssetSrc(desktopImg);
  const resolvedMobile = resolveAssetSrc(mobileImg);

  return (
    <div
      className={`relative rounded-[10px] sm:rounded-[12px] overflow-hidden border border-brand-ink/10 ${
        compact
          ? 'px-2.5 pt-7 pb-3.5 sm:px-4 sm:pt-9 sm:pb-5'
          : 'px-4 sm:px-8 pt-10 sm:pt-11 pb-6 sm:pb-9'
      }`}
      style={{
        background:
          stageBg || 'linear-gradient(135deg, #F5ECE4 0%, #EADCD0 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full bg-brand-paper/45 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-brand-terracotta/15 blur-2xl"
      />

      {/* Floating URL / Label chip */}
      {url && (
        <div
          className={`absolute z-10 inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-brand-paper/90 backdrop-blur-sm border border-brand-ink/10 font-medium text-brand-ink ${
            compact
              ? 'top-2 left-2 px-2 py-0.5 text-[9px] sm:top-3 sm:left-3.5 sm:px-2.5 sm:py-1 sm:text-[11px]'
              : 'top-3 left-3.5 px-2.5 py-1 text-[11px]'
          }`}
        >
          <Lock className="w-2.5 h-2.5 text-brand-terracotta shrink-0" />
          <span className="truncate max-w-[110px] sm:max-w-none">{url}</span>
        </div>
      )}

      {/* Laptop + Overlapping Phone / Second Screen Stage */}
      <div className="relative flex items-end justify-center">
        {/* MacBook-style Laptop */}
        <div
          className={`relative transition-transform duration-500 group-hover:-translate-y-1 ${
            resolvedMobile ? 'w-[86%] mr-[10%]' : 'w-[94%]'
          }`}
        >
          <div className="rounded-t-[10px] sm:rounded-t-[12px] bg-[#191614] p-[5px] sm:p-[7px] pb-[6px] shadow-[0_22px_38px_-14px_rgba(25,22,20,0.42)] border border-white/10">
            <div className="flex justify-center mb-[3px]">
              <span className="w-1 h-1 rounded-full bg-white/25" />
            </div>
            <div className="rounded-[4px] overflow-hidden aspect-[16/10] bg-brand-paper">
              {resolvedDesktop && (
                <img
                  src={resolvedDesktop}
                  alt={`${alt} — vue ordinateur`}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              )}
            </div>
          </div>
          <div className="relative -mx-[4%] h-[8px] sm:h-[10px] rounded-b-[10px] bg-gradient-to-b from-[#E3DBD2] via-[#D2C7BB] to-[#B7AA9C] shadow-[0_12px_20px_-8px_rgba(25,22,20,0.35)]">
            <div className="mx-auto w-12 sm:w-16 h-[3px] rounded-b-full bg-[#9D9083]/70" />
          </div>
        </div>

        {/* Overlapping Modern Smartphone (or Tablet/Second Mockup Screen) */}
        {resolvedMobile && (
          <div
            className={`absolute right-0 bottom-0 z-20 transition-transform duration-500 group-hover:-translate-y-2.5 ${
              isDualScreen
                ? 'w-[34%]'
                : compact
                  ? 'w-[27%]'
                  : 'w-[26%] sm:w-[25%]'
            }`}
          >
            <div
              className={`${
                isDualScreen
                  ? 'rounded-[10px] p-[4px]'
                  : 'rounded-[14px] sm:rounded-[18px] p-[3.5px] sm:p-[5px]'
              } bg-[#191614] shadow-[0_22px_36px_-10px_rgba(25,22,20,0.52)] ring-1 ring-white/20`}
            >
              <div
                className={`relative overflow-hidden bg-brand-paper ${
                  isDualScreen
                    ? 'rounded-[7px] aspect-[4/4.8]'
                    : 'rounded-[11px] sm:rounded-[13px] aspect-[9/18.5]'
                }`}
              >
                {!isDualScreen && (
                  <div className="absolute top-1.5 left-1/2 -translate-x-1/2 z-10 w-7 sm:w-9 h-[5px] sm:h-[6px] rounded-full bg-[#191614]" />
                )}
                <img
                  src={resolvedMobile}
                  alt={`${alt} — vue mobile`}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Projects = () => {
  const { content } = usePortfolioContent();
  const { enterpriseHeader, webHeader, items } = content.projects;

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeMediaId, setActiveMediaId] = useState<string>('site');

  const visibleItems = items.filter((p) => !p.hidden);
  const enterpriseProjects = visibleItems.filter((p) => p.group === 'enterprise');
  const webProjects = visibleItems.filter((p) => p.group === 'web');
  const featuredWebProjects = webProjects.filter((p) => p.featured);
  const gridWebProjects = webProjects.filter((p) => !p.featured);

  const openProject = (project: ProjectItem, initialMediaId?: string) => {
    setSelectedProject(project);
    setActiveMediaId(initialMediaId || project.mediaGallery?.[0]?.id || 'site');
  };

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  const activeMedia =
    selectedProject?.mediaGallery?.find((m) => m.id === activeMediaId) ||
    selectedProject?.mediaGallery?.[0];

  return (
    <section className="py-10 sm:py-16 bg-brand-sand/55 border-b border-brand-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-10 sm:space-y-14">
        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* 1. PROJETS D'ENTREPRISES (EN PREMIER) — 2-PER-ROW ON MOBILE         */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        {enterpriseProjects.length > 0 && (
          <div className="space-y-5 sm:space-y-7">
            <div className="space-y-1.5">
              <div className="editorial-kicker">
                <span className="w-8 h-[2px] bg-brand-terracotta rounded-full" />
                <span>{enterpriseHeader.kicker}</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-[40px] font-semibold text-brand-ink leading-tight">
                {enterpriseHeader.titlePrefix}{' '}
                <span className="text-brand-terracotta">
                  {enterpriseHeader.titleHighlight}
                </span>
              </h2>
              <p className="text-xs sm:text-base text-brand-stone">
                {enterpriseHeader.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {enterpriseProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => openProject(project)}
                  className="group relative cursor-pointer rounded-[12px] overflow-hidden border border-brand-ink/12 aspect-[3/4.1] sm:aspect-[3/4] bg-brand-espresso"
                >
                  <img
                    src={resolveAssetSrc(project.image)}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />

                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(25, 22, 20, 0.05) 0%, rgba(25, 22, 20, 0.28) 45%, rgba(25, 22, 20, 0.9) 100%)',
                    }}
                  />

                  <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 right-2.5">
                    <span className="inline-block max-w-full truncate px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-brand-cream/95 text-brand-ink text-[9px] sm:text-[11px] font-medium">
                      {project.category}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 flex flex-col justify-end gap-2">
                    <div className="space-y-1 pr-7 sm:pr-10">
                      <h3 className="font-heading text-sm sm:text-xl font-semibold text-brand-cream leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-[11px] sm:text-[13px] leading-snug sm:leading-relaxed text-brand-cream/85 line-clamp-2 sm:line-clamp-none">
                        {project.description}
                      </p>
                    </div>

                    <span
                      className="absolute bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-brand-ink text-brand-cream border border-brand-cream/20 group-hover:bg-brand-terracotta flex items-center justify-center transition-colors"
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* 2. SITES WEB & UNIVERS DE MARQUE — LAPTOP + PHONE CREATIVE SHOWCASE */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        {webProjects.length > 0 && (
          <div className="space-y-5 sm:space-y-7 pt-8 sm:pt-10 border-t border-brand-border">
            <div className="space-y-1.5">
              <div className="editorial-kicker">
                <span className="w-8 h-[2px] bg-brand-terracotta rounded-full" />
                <span>{webHeader.kicker}</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-[40px] font-semibold text-brand-ink leading-tight">
                {webHeader.titlePrefix}{' '}
                <span className="text-brand-terracotta">
                  {webHeader.titleHighlight}
                </span>
              </h2>
              <p className="text-xs sm:text-base text-brand-stone">
                {webHeader.subtitle}
              </p>
            </div>

            {/* Featured Split Cards (e.g. SOAWA 360°) */}
            {featuredWebProjects.map((project) => {
              const stripItems =
                project.mediaGallery
                  ?.filter((m) =>
                    project.featuredStripIds?.length
                      ? project.featuredStripIds.includes(m.id)
                      : m.type === 'image' && m.id !== 'site'
                  )
                  .slice(0, 4) || [];

              return (
                <article
                  key={project.id}
                  className="group ada-warm-card p-4 sm:p-7"
                >
                  <div className="grid lg:grid-cols-12 gap-5 lg:gap-7 items-center">
                    <div className="lg:col-span-6 space-y-2.5 sm:space-y-3">
                      <div
                        className="cursor-pointer"
                        onClick={() => openProject(project, 'site')}
                      >
                        <DeviceShowcase
                          url={project.displayUrl || project.title}
                          desktopImg={project.image}
                          mobileImg={project.mobileImage}
                          alt={project.title}
                          stageBg={project.stageBg}
                          isDualScreen={project.isDualScreen}
                        />
                      </div>

                      {stripItems.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                          {stripItems.map((item) => (
                            <button
                              key={item.id}
                              onClick={() => openProject(project, item.id)}
                              className="group/thumb relative aspect-[4/3] rounded-[10px] overflow-hidden border border-brand-border bg-brand-sand text-left focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                            >
                              <img
                                src={resolveAssetSrc(item.src)}
                                alt={`${project.title} — ${item.label}`}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                                loading="lazy"
                              />
                              <div
                                className="absolute inset-0 flex items-end p-2"
                                style={{
                                  background:
                                    'linear-gradient(transparent 35%, rgba(25, 22, 20, 0.78) 100%)',
                                }}
                              >
                                <span className="text-[11px] font-medium text-brand-cream leading-tight">
                                  {item.label}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-6 space-y-3.5 sm:space-y-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-brand-terracotta-soft text-brand-terracotta-dark text-xs font-medium">
                          {project.category}
                        </span>
                        {project.subtitle && (
                          <span className="text-xs text-brand-muted">
                            {project.subtitle}
                          </span>
                        )}
                      </div>

                      <h3 className="font-heading text-xl sm:text-3xl font-semibold text-brand-ink leading-snug">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-base text-brand-stone leading-relaxed">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 sm:px-3 py-1 rounded-full bg-brand-sand text-brand-ink text-[11px] sm:text-xs font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                        <button
                          onClick={() =>
                            openProject(project, stripItems[0]?.id || 'site')
                          }
                          className="btn-ada-soft text-xs sm:text-sm group/btn"
                        >
                          <span>
                            {project.mediaGallery?.some((m) => m.type === 'video')
                              ? 'Voir les créations & vidéo'
                              : 'Voir les créations'}
                          </span>
                          <span className="w-7 h-7 rounded-full bg-brand-ink text-brand-cream flex items-center justify-center transition-transform group-hover/btn:translate-x-0.5">
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </button>

                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline py-2 sm:py-2.5 px-4 sm:px-5 text-xs sm:text-sm no-underline"
                          >
                            <span>Visiter {project.displayUrl || 'le site'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Bottom Grid — 2-per-row on mobile (balanced full-width last item if odd), 3-col on desktop */}
            {gridWebProjects.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
                {gridWebProjects.map((project, idx) => {
                  const isOddLastOnMobile =
                    gridWebProjects.length % 2 === 1 &&
                    idx === gridWebProjects.length - 1;

                  return (
                    <article
                      key={project.id}
                      className={`group ada-warm-card ada-warm-card-hover p-3 sm:p-4 flex flex-col justify-between gap-3 sm:gap-4 ${
                        isOddLastOnMobile ? 'col-span-2 md:col-span-1' : ''
                      }`}
                    >
                      <div className="space-y-2.5 sm:space-y-4">
                        <div
                          className="cursor-pointer"
                          onClick={() => openProject(project)}
                        >
                          <DeviceShowcase
                            url={project.displayUrl || project.title}
                            desktopImg={project.image}
                            mobileImg={project.mobileImage}
                            alt={project.title}
                            stageBg={project.stageBg}
                            compact
                            isDualScreen={project.isDualScreen}
                          />
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-brand-terracotta-soft text-brand-terracotta-dark text-[10px] sm:text-[11px] font-medium">
                            {project.cardBadgeLabel || project.category}
                          </span>
                          {project.cardMetaLabel && (
                            <span className="hidden sm:inline text-[11px] text-brand-muted">
                              {project.cardMetaLabel}
                            </span>
                          )}
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-heading text-sm sm:text-lg font-semibold text-brand-ink leading-snug group-hover:text-brand-terracotta transition-colors">
                            {project.title}
                          </h4>
                          <p className="text-[11px] sm:text-sm text-brand-stone leading-snug sm:leading-relaxed line-clamp-3 sm:line-clamp-none">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      <div className="pt-2.5 sm:pt-3 border-t border-brand-border flex items-center justify-between gap-2">
                        {project.url ? (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-brand-terracotta hover:underline underline-offset-4 no-underline"
                          >
                            <span>Visiter</span>
                            <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          </a>
                        ) : (
                          <button
                            onClick={() => openProject(project)}
                            className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-brand-terracotta hover:underline underline-offset-4"
                          >
                            <span>Voir le projet</span>
                          </button>
                        )}
                        <button
                          onClick={() => openProject(project)}
                          className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-brand-ink text-brand-cream hover:bg-brand-terracotta flex items-center justify-center transition-colors shrink-0"
                          aria-label={`Voir ${project.title}`}
                        >
                          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* CASE STUDY MODAL                                                    */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {selectedProject && selectedProject.group === 'enterprise' && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6">
          <div
            className="absolute inset-0 bg-brand-espresso/75 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          />

          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[16px] bg-brand-cream border border-brand-border shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full bg-brand-terracotta" />

            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full border border-brand-border bg-brand-paper/95 backdrop-blur-sm flex items-center justify-center text-brand-stone hover:text-brand-ink hover:border-brand-terracotta transition-colors"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid md:grid-cols-2 gap-0">
              {/* Left Visual Side — Full-height photo preserving faces */}
              <div className="relative min-h-[300px] sm:min-h-[360px] md:min-h-[540px] bg-brand-sand">
                <img
                  src={resolveAssetSrc(selectedProject.image)}
                  alt={selectedProject.title}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>

              {/* Right Content Side — Original split layout adapted to Warm Terracotta DA */}
              <div className="p-7 sm:p-10 space-y-7">
                <div className="pr-8 space-y-2.5">
                  <div className="flex items-center gap-2 text-brand-terracotta text-xs sm:text-sm font-medium">
                    <Target className="w-4 h-4 shrink-0" />
                    <span>Le Défi</span>
                  </div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-brand-ink leading-tight">
                    {selectedProject.title}
                  </h3>
                  <p className="text-brand-stone italic text-sm sm:text-[15px] leading-relaxed pt-1 whitespace-pre-line">
                    « {selectedProject.challenge} »
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-brand-muted text-xs font-semibold uppercase tracking-[0.16em]">
                    <Lightbulb className="w-4 h-4 text-[#C88A3B] shrink-0" />
                    <span>La Stratégie</span>
                  </div>
                  <p className="text-brand-ink/85 text-sm leading-relaxed whitespace-pre-line">
                    {selectedProject.solution}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-brand-muted text-xs font-semibold uppercase tracking-[0.16em]">
                    <Trophy className="w-4 h-4 text-[#5C6847] shrink-0" />
                    <span>Impact et Résultats</span>
                  </div>
                  <div className="grid gap-2.5">
                    {selectedProject.results.map((result, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 px-4 py-3 rounded-[12px] bg-brand-paper border border-brand-border"
                      >
                        <span className="w-2 h-2 rounded-full bg-brand-terracotta shrink-0" />
                        <p className="text-brand-ink text-xs sm:text-[13px] leading-snug">
                          {result}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedProject && selectedProject.group === 'web' && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6">
          <div
            className="absolute inset-0 bg-brand-espresso/75 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          />

          <div
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-[12px] bg-brand-cream border border-brand-border shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-brand-cream/95 backdrop-blur-md border-b border-brand-border">
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-terracotta">
                  {selectedProject.category}
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-semibold text-brand-ink truncate">
                  {selectedProject.title}
                </h3>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                {selectedProject.url && (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-terracotta text-brand-cream text-xs font-medium hover:bg-brand-terracotta-dark transition-colors no-underline"
                  >
                    <span>Visiter {selectedProject.displayUrl || 'le site'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-10 h-10 rounded-full border border-brand-border bg-brand-paper flex items-center justify-center text-brand-stone hover:text-brand-ink hover:border-brand-terracotta transition-colors"
                  aria-label="Fermer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {selectedProject.mediaGallery && selectedProject.mediaGallery.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.mediaGallery.map((media) => {
                      const isCurrent = activeMedia?.id === media.id;
                      return (
                        <button
                          key={media.id}
                          onClick={() => setActiveMediaId(media.id)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all ${
                            isCurrent
                              ? 'bg-brand-ink text-brand-cream'
                              : 'bg-brand-paper border border-brand-border text-brand-stone hover:border-brand-terracotta hover:text-brand-terracotta'
                          }`}
                        >
                          {media.type === 'video' && (
                            <Play className="w-3 h-3 fill-current" />
                          )}
                          {media.label}
                        </button>
                      );
                    })}
                  </div>

                  {activeMedia && (
                    <div className="rounded-[12px] overflow-hidden border border-brand-border bg-brand-sand/70">
                      <div className="flex items-center justify-center p-3 sm:p-5">
                        {activeMedia.type === 'video' ? (
                          <video
                            key={activeMedia.src}
                            src={resolveAssetSrc(activeMedia.src)}
                            controls
                            playsInline
                            className="max-h-[480px] w-auto rounded-[10px] bg-black"
                          />
                        ) : activeMedia.id === 'site' &&
                          selectedProject.displayUrl ? (
                          <div className="w-full max-w-3xl">
                            <DeviceShowcase
                              url={selectedProject.displayUrl}
                              desktopImg={selectedProject.image}
                              mobileImg={selectedProject.mobileImage}
                              alt={selectedProject.title}
                              stageBg={selectedProject.stageBg}
                              isDualScreen={selectedProject.isDualScreen}
                            />
                          </div>
                        ) : (
                          <img
                            src={resolveAssetSrc(activeMedia.src)}
                            alt={activeMedia.caption}
                            className={`rounded-[10px] object-contain ${
                              activeMedia.aspect === 'portrait'
                                ? 'max-h-[520px] w-auto'
                                : 'max-h-[480px] w-full'
                            }`}
                          />
                        )}
                      </div>
                      {activeMedia.caption && (
                        <div className="px-5 py-3 bg-brand-paper border-t border-brand-border">
                          <p className="text-xs sm:text-sm text-brand-stone">
                            <span className="font-semibold text-brand-ink">
                              {activeMedia.label} :
                            </span>{' '}
                            {activeMedia.caption}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="max-w-3xl mx-auto">
                  <DeviceShowcase
                    url={selectedProject.displayUrl || selectedProject.title}
                    desktopImg={selectedProject.image}
                    mobileImg={selectedProject.mobileImage}
                    alt={selectedProject.title}
                    stageBg={selectedProject.stageBg}
                    isDualScreen={selectedProject.isDualScreen}
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full bg-brand-sand text-brand-ink text-xs font-medium border border-brand-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {selectedProject.url && (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm:hidden btn-primary text-xs py-2.5 px-5 no-underline"
                  >
                    <span>Visiter {selectedProject.displayUrl || 'le site'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="ada-warm-card p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-terracotta">
                    <Target className="w-4 h-4" />
                    <span>Le Défi</span>
                  </div>
                  <p className="text-sm sm:text-[15px] text-brand-stone italic leading-relaxed whitespace-pre-line">
                    « {selectedProject.challenge} »
                  </p>
                </div>

                <div className="ada-warm-card p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-muted">
                    <Lightbulb className="w-4 h-4 text-[#C88A3B]" />
                    <span>La Stratégie</span>
                  </div>
                  <p className="text-sm sm:text-[15px] text-brand-ink/85 leading-relaxed whitespace-pre-line">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="rounded-[12px] bg-brand-sand/80 border border-brand-border p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-muted">
                  <Trophy className="w-4 h-4 text-[#5C6847]" />
                  <span>Impact et Résultats</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {selectedProject.results.map((result, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3.5 rounded-[12px] bg-brand-paper border border-brand-border"
                    >
                      <span className="w-2 h-2 rounded-full bg-brand-terracotta shrink-0" />
                      <p className="text-sm text-brand-ink leading-snug">{result}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
