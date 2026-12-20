import { useState, type ReactNode } from 'react';
import {
  TrendingUp,
  Share2,
  Palette,
  FileText,
  BarChart3,
  PenTool,
  Users,
  Image,
  Figma,
  Video,
  Megaphone,
  Search,
  Mail,
  Globe,
  Lightbulb,
  Zap,
  Layout,
  Columns,
} from 'lucide-react';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import type { SkillDomain, SkillIconName } from '../data/defaultPortfolioContent';

type SkillCategory = 'Essentielles' | SkillDomain | 'Tout';

const SKILL_ICONS: Record<SkillIconName, ReactNode> = {
  Search: <Search className="w-4 h-4" />,
  Share2: <Share2 className="w-4 h-4" />,
  Lightbulb: <Lightbulb className="w-4 h-4" />,
  FileText: <FileText className="w-4 h-4" />,
  PenTool: <PenTool className="w-4 h-4" />,
  Globe: <Globe className="w-4 h-4" />,
  Figma: <Figma className="w-4 h-4" />,
  BarChart3: <BarChart3 className="w-4 h-4" />,
  TrendingUp: <TrendingUp className="w-4 h-4" />,
  Megaphone: <Megaphone className="w-4 h-4" />,
  Mail: <Mail className="w-4 h-4" />,
  Palette: <Palette className="w-4 h-4" />,
  Users: <Users className="w-4 h-4" />,
  Layout: <Layout className="w-4 h-4" />,
  Columns: <Columns className="w-4 h-4" />,
  Video: <Video className="w-4 h-4" />,
  Zap: <Zap className="w-4 h-4" />,
  Image: <Image className="w-4 h-4" />,
};

const categories: SkillCategory[] = [
  'Essentielles',
  'Digital',
  'Content',
  'Strategy',
  'Data',
  'Design',
  'Tout',
];

const Skills = () => {
  const { content } = usePortfolioContent();
  const { subtitle, items: skills } = content.skills;
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('Essentielles');

  const visibleSkills =
    activeCategory === 'Essentielles'
      ? skills.filter((s) => s.featured)
      : activeCategory === 'Tout'
        ? skills
        : skills.filter((s) => s.category === activeCategory);

  return (
    <section className="py-10 sm:py-16 bg-brand-sand/55 border-b border-brand-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-5 sm:space-y-7">
        {/* Clean Aligned Header Row + Single-Row Scrollable Filter Pills on Mobile */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="editorial-kicker">
              <span className="w-8 h-[2px] bg-brand-terracotta rounded-full" />
              <span>Expertise</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-[40px] font-semibold text-brand-ink leading-tight">
              Compétences
            </h2>
            <p className="text-xs sm:text-base text-brand-stone">{subtitle}</p>
          </div>

          {/* Domain Filter Tabs — clean single scrollable row on mobile, inline on desktop */}
          <div
            className="flex flex-nowrap overflow-x-auto scrollbar-hide gap-1.5 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 shrink-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-all ${
                    isActive
                      ? 'bg-brand-terracotta text-brand-cream'
                      : 'bg-brand-paper border border-brand-ink/12 text-brand-stone hover:border-brand-terracotta hover:text-brand-terracotta'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp 2-Column Grid on Mobile · Airy Wrap on Desktop */}
        <div className="ada-warm-card p-3.5 sm:p-7">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-3">
            {visibleSkills.map((skill) => (
              <div
                key={skill.id || skill.name}
                className="inline-flex items-center gap-2 sm:gap-2.5 px-3 py-2.5 sm:px-4 sm:py-3 rounded-[10px] bg-brand-cream border border-brand-border hover:border-brand-terracotta/60 hover:bg-brand-terracotta-soft/35 transition-colors min-w-0"
              >
                <span className="text-brand-terracotta shrink-0">
                  {SKILL_ICONS[skill.icon] || <Lightbulb className="w-4 h-4" />}
                </span>
                <span className="text-brand-ink text-xs sm:text-sm font-medium truncate">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
