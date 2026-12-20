import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Plus,
  Star,
  Trash2,
} from 'lucide-react';
import {
  EDITORIAL_ACCENT_COLORS,
  type EducationItem,
  type ExperienceItem,
  type FormationsContent,
  type SkillDomain,
  type SkillIconName,
  type SkillItem,
  type SkillsContent,
  type TestimonialItem,
  type TestimonialsContent,
} from '../../data/defaultPortfolioContent';

// ─── Color Picker Pill Swatches ─────────────────────────────────────────────
const AccentColorPicker = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (color: string) => void;
}) => (
  <div className="flex items-center gap-2">
    {EDITORIAL_ACCENT_COLORS.map((c) => (
      <button
        key={c.value}
        type="button"
        onClick={() => onChange(c.value)}
        title={c.label}
        className={`w-6 h-6 rounded-full transition-transform ${
          value === c.value
            ? 'ring-2 ring-offset-2 ring-brand-ink scale-110'
            : 'opacity-75 hover:opacity-100'
        }`}
        style={{ backgroundColor: c.value }}
      />
    ))}
  </div>
);

// ═════════════════════════════════════════════════════════════════════════════
// 1. EXPERIENCES EDITOR
// ═════════════════════════════════════════════════════════════════════════════
export function ExperiencesEditor({
  value,
  onChange,
}: {
  value: ExperienceItem[];
  onChange: (next: ExperienceItem[]) => void;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const update = (id: string, patch: Partial<ExperienceItem>) => {
    onChange(value.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= value.length) return;
    const next = [...value];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
  };

  const add = () => {
    const id = `exp-${Date.now()}`;
    const item: ExperienceItem = {
      id,
      company: 'Nouvelle entreprise',
      role: 'Chargée de communication',
      period: '2026 - Présent',
      description: 'CDI / Mission',
      highlights: ['Stratégie', 'Digital', 'Brand Content'],
      accentColor: '#B85032',
      story: 'Décrivez votre mission et votre rôle au sein de cette entreprise...',
      achievements: ['Première réalisation clé', 'Deuxième réalisation clé'],
    };
    onChange([item, ...value]);
    setExpandedId(id);
  };

  const remove = (id: string) => {
    if (!window.confirm('Supprimer cette expérience ?')) return;
    onChange(value.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-brand-stone">
          {value.length} expérience{value.length > 1 ? 's' : ''} affichée
          {value.length > 1 ? 's' : ''} dans le parcours horizontal.
        </p>
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-terracotta hover:bg-brand-terracotta-dark text-brand-cream text-xs font-medium transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Ajouter une expérience</span>
        </button>
      </div>

      {value.map((exp, idx) => {
        const isOpen = expandedId === exp.id;
        return (
          <div key={exp.id} className="ada-warm-card overflow-hidden">
            <div className="h-1 w-full" style={{ backgroundColor: exp.accentColor }} />
            <div className="p-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : exp.id)}
                className="text-left min-w-0 flex-1"
              >
                <p className="font-heading text-base font-semibold text-brand-ink truncate">
                  {exp.company}
                </p>
                <p className="text-xs text-brand-muted truncate">
                  {exp.role} · {exp.period}
                </p>
              </button>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => move(idx, -1)}
                  disabled={idx === 0}
                  className="p-2 rounded-[6px] text-brand-stone hover:bg-brand-sand disabled:opacity-30"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => move(idx, 1)}
                  disabled={idx === value.length - 1}
                  className="p-2 rounded-[6px] text-brand-stone hover:bg-brand-sand disabled:opacity-30"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => remove(exp.id)}
                  className="p-2 rounded-[6px] text-brand-stone hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : exp.id)}
                  className="p-2 rounded-[6px] text-brand-ink hover:bg-brand-sand"
                >
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {isOpen && (
              <div className="p-5 border-t border-brand-border bg-brand-cream/40 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Entreprise
                    </label>
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => update(exp.id, { company: e.target.value })}
                      className="ada-warm-input text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Poste occupé
                    </label>
                    <input
                      type="text"
                      value={exp.role}
                      onChange={(e) => update(exp.id, { role: e.target.value })}
                      className="ada-warm-input text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Période
                    </label>
                    <input
                      type="text"
                      value={exp.period}
                      onChange={(e) => update(exp.id, { period: e.target.value })}
                      className="ada-warm-input text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Type / Sous-titre (ex. Alternance Stratégique)
                    </label>
                    <input
                      type="text"
                      value={exp.description}
                      onChange={(e) =>
                        update(exp.id, { description: e.target.value })
                      }
                      className="ada-warm-input text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-brand-stone mb-1.5">
                    Couleur de la barre supérieure
                  </label>
                  <AccentColorPicker
                    value={exp.accentColor}
                    onChange={(accentColor) => update(exp.id, { accentColor })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-brand-stone mb-1">
                    Tags compétences (séparés par des virgules)
                  </label>
                  <input
                    type="text"
                    value={exp.highlights.join(', ')}
                    onChange={(e) =>
                      update(exp.id, {
                        highlights: e.target.value
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean),
                      })
                    }
                    className="ada-warm-input text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-brand-stone mb-1">
                    Résumé détaillé (fenêtre Voir plus)
                  </label>
                  <textarea
                    rows={4}
                    value={exp.story}
                    onChange={(e) => update(exp.id, { story: e.target.value })}
                    className="ada-warm-input text-sm resize-y"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-brand-stone mb-1">
                    Réalisations clés (1 réalisation par ligne)
                  </label>
                  <textarea
                    rows={4}
                    value={exp.achievements.join('\n')}
                    onChange={(e) =>
                      update(exp.id, {
                        achievements: e.target.value
                          .split('\n')
                          .map((a) => a.trim())
                          .filter(Boolean),
                      })
                    }
                    className="ada-warm-input text-sm resize-y"
                  />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 2. SKILLS EDITOR
// ═════════════════════════════════════════════════════════════════════════════
const SKILL_DOMAINS: SkillDomain[] = [
  'Digital',
  'Content',
  'Strategy',
  'Data',
  'Design',
];

const SKILL_ICON_OPTIONS: { value: SkillIconName; label: string }[] = [
  { value: 'Search', label: 'Loupe (SEO/SEA)' },
  { value: 'Share2', label: 'Réseaux sociaux' },
  { value: 'Lightbulb', label: 'Ampoule (Stratégie)' },
  { value: 'FileText', label: 'Document (Contenu)' },
  { value: 'PenTool', label: 'Plume (Rédaction)' },
  { value: 'Globe', label: 'Web / Site' },
  { value: 'Figma', label: 'Figma' },
  { value: 'BarChart3', label: 'Graphique (Data)' },
  { value: 'TrendingUp', label: 'Croissance' },
  { value: 'Megaphone', label: 'Publicité / Ads' },
  { value: 'Mail', label: 'Email / Brevo' },
  { value: 'Palette', label: 'Créa / Design' },
  { value: 'Users', label: 'Communauté' },
  { value: 'Video', label: 'Vidéo' },
  { value: 'Image', label: 'Photo / Visuel' },
  { value: 'Layout', label: 'Gestion de projet' },
  { value: 'Columns', label: 'Tableaux / Trello' },
  { value: 'Zap', label: 'Performance' },
];

export function SkillsEditor({
  value,
  onChange,
}: {
  value: SkillsContent;
  onChange: (next: SkillsContent) => void;
}) {
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState<SkillDomain>('Digital');
  const [newIcon, setNewIcon] = useState<SkillIconName>('Lightbulb');
  const [newFeatured, setNewFeatured] = useState(true);

  const addSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    const item: SkillItem = {
      id: `skill-${Date.now()}`,
      name: trimmed,
      category: newCat,
      icon: newIcon,
      featured: newFeatured,
    };
    onChange({ ...value, items: [item, ...value.items] });
    setNewName('');
  };

  const toggleFeatured = (id: string) => {
    onChange({
      ...value,
      items: value.items.map((s) =>
        s.id === id ? { ...s, featured: !s.featured } : s
      ),
    });
  };

  const updateCategory = (id: string, category: SkillDomain) => {
    onChange({
      ...value,
      items: value.items.map((s) => (s.id === id ? { ...s, category } : s)),
    });
  };

  const removeSkill = (id: string) => {
    onChange({
      ...value,
      items: value.items.filter((s) => s.id !== id),
    });
  };

  return (
    <div className="space-y-6">
      <div className="ada-warm-card p-5 space-y-3">
        <label className="block text-xs font-medium text-brand-stone">
          Sous-titre de la section Compétences
        </label>
        <input
          type="text"
          value={value.subtitle}
          onChange={(e) => onChange({ ...value, subtitle: e.target.value })}
          className="ada-warm-input text-sm"
        />
      </div>

      {/* Add New Skill Form */}
      <form
        onSubmit={addSkill}
        className="ada-warm-card p-5 space-y-4 bg-brand-sand/40"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-terracotta">
          Ajouter une compétence ou un outil
        </p>
        <div className="grid sm:grid-cols-3 gap-3">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Ex : Notion, HubSpot, Klaviyo..."
            className="ada-warm-input text-sm"
          />
          <select
            value={newCat}
            onChange={(e) => setNewCat(e.target.value as SkillDomain)}
            className="ada-warm-input text-sm"
          >
            {SKILL_DOMAINS.map((d) => (
              <option key={d} value={d}>
                Domaine : {d}
              </option>
            ))}
          </select>
          <select
            value={newIcon}
            onChange={(e) => setNewIcon(e.target.value as SkillIconName)}
            className="ada-warm-input text-sm"
          >
            {SKILL_ICON_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                Icône : {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-brand-ink cursor-pointer">
            <input
              type="checkbox"
              checked={newFeatured}
              onChange={(e) => setNewFeatured(e.target.checked)}
              className="accent-[#B85032] w-4 h-4"
            />
            <span>Afficher dans l’onglet « Essentielles » par défaut</span>
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-terracotta hover:bg-brand-terracotta-dark text-brand-cream text-xs font-medium transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Ajouter</span>
          </button>
        </div>
      </form>

      {/* Skills List */}
      <div className="ada-warm-card p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-brand-border">
          <p className="text-xs font-medium text-brand-stone">
            Cliquez sur l’étoile pour mettre en avant dans « Essentielles » (
            {value.items.filter((s) => s.featured).length} sélectionnées).
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {value.items.map((skill) => (
            <div
              key={skill.id}
              className="flex items-center justify-between gap-2 p-2.5 pl-3 rounded-[8px] bg-brand-cream border border-brand-border"
            >
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={() => toggleFeatured(skill.id)}
                  title={
                    skill.featured
                      ? 'Retirer des Essentielles'
                      : 'Mettre dans les Essentielles'
                  }
                  className={`p-1 rounded-full transition-colors ${
                    skill.featured
                      ? 'text-brand-terracotta'
                      : 'text-brand-muted hover:text-brand-ink'
                  }`}
                >
                  <Star
                    className={`w-4 h-4 ${skill.featured ? 'fill-current' : ''}`}
                  />
                </button>
                <span className="text-sm font-medium text-brand-ink truncate">
                  {skill.name}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <select
                  value={skill.category}
                  onChange={(e) =>
                    updateCategory(skill.id, e.target.value as SkillDomain)
                  }
                  className="text-[11px] bg-brand-paper border border-brand-border rounded-[6px] px-2 py-1 text-brand-stone"
                >
                  {SKILL_DOMAINS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => removeSkill(skill.id)}
                  className="p-1.5 rounded-[6px] text-brand-muted hover:text-red-700 hover:bg-red-50"
                  title="Supprimer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 3. FORMATIONS EDITOR
// ═════════════════════════════════════════════════════════════════════════════
export function FormationsEditor({
  value,
  onChange,
}: {
  value: FormationsContent;
  onChange: (next: FormationsContent) => void;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const update = (id: string, patch: Partial<EducationItem>) => {
    onChange({
      ...value,
      items: value.items.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    });
  };

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= value.items.length) return;
    const next = [...value.items];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange({ ...value, items: next });
  };

  const add = () => {
    const id = `edu-${Date.now()}`;
    const item: EducationItem = {
      id,
      school: 'Nouvelle école',
      degree: 'Intitulé du diplôme',
      period: '2025 - 2026',
      location: 'Ville',
      accentColor: '#B85032',
      story: 'Présentation rapide de la formation...',
      modules: ['Module principal 1', 'Module principal 2'],
    };
    onChange({ ...value, items: [...value.items, item] });
    setExpandedId(id);
  };

  const remove = (id: string) => {
    if (!window.confirm('Supprimer cette formation ?')) return;
    onChange({ ...value, items: value.items.filter((i) => i.id !== id) });
  };

  return (
    <div className="space-y-4">
      <div className="ada-warm-card p-5 space-y-3">
        <label className="block text-xs font-medium text-brand-stone">
          Sous-titre de la section Formations
        </label>
        <input
          type="text"
          value={value.subtitle}
          onChange={(e) => onChange({ ...value, subtitle: e.target.value })}
          className="ada-warm-input text-sm"
        />
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-terracotta hover:bg-brand-terracotta-dark text-brand-cream text-xs font-medium transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Ajouter une formation</span>
        </button>
      </div>

      {value.items.map((edu, idx) => {
        const isOpen = expandedId === edu.id;
        return (
          <div key={edu.id} className="ada-warm-card overflow-hidden">
            <div className="h-1 w-full" style={{ backgroundColor: edu.accentColor }} />
            <div className="p-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : edu.id)}
                className="text-left min-w-0 flex-1 flex items-center gap-3"
              >
                <span className="w-7 h-7 rounded-full bg-brand-sand text-brand-ink font-heading text-xs font-semibold flex items-center justify-center shrink-0">
                  0{idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-base font-semibold text-brand-ink truncate">
                    {edu.school}
                  </p>
                  <p className="text-xs text-brand-muted truncate">
                    {edu.degree} · {edu.period}
                  </p>
                </div>
              </button>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => move(idx, -1)}
                  disabled={idx === 0}
                  title="Monter"
                  className="p-2 rounded-[6px] text-brand-stone hover:bg-brand-sand disabled:opacity-30"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => move(idx, 1)}
                  disabled={idx === value.items.length - 1}
                  title="Descendre"
                  className="p-2 rounded-[6px] text-brand-stone hover:bg-brand-sand disabled:opacity-30"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => remove(edu.id)}
                  title="Supprimer"
                  className="p-2 rounded-[6px] text-brand-stone hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : edu.id)}
                  className="p-2 rounded-[6px] text-brand-ink hover:bg-brand-sand"
                >
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {isOpen && (
              <div className="p-5 border-t border-brand-border bg-brand-cream/40 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      École / Établissement
                    </label>
                    <input
                      type="text"
                      value={edu.school}
                      onChange={(e) => update(edu.id, { school: e.target.value })}
                      className="ada-warm-input text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Diplôme
                    </label>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => update(edu.id, { degree: e.target.value })}
                      className="ada-warm-input text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Période
                    </label>
                    <input
                      type="text"
                      value={edu.period}
                      onChange={(e) => update(edu.id, { period: e.target.value })}
                      className="ada-warm-input text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Ville
                    </label>
                    <input
                      type="text"
                      value={edu.location}
                      onChange={(e) => update(edu.id, { location: e.target.value })}
                      className="ada-warm-input text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-brand-stone mb-1.5">
                    Couleur d’accent
                  </label>
                  <AccentColorPicker
                    value={edu.accentColor}
                    onChange={(accentColor) => update(edu.id, { accentColor })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-brand-stone mb-1">
                    Présentation du cursus
                  </label>
                  <textarea
                    rows={3}
                    value={edu.story}
                    onChange={(e) => update(edu.id, { story: e.target.value })}
                    className="ada-warm-input text-sm resize-y"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-brand-stone mb-1">
                    Modules majeurs (1 module par ligne)
                  </label>
                  <textarea
                    rows={4}
                    value={edu.modules.join('\n')}
                    onChange={(e) =>
                      update(edu.id, {
                        modules: e.target.value
                          .split('\n')
                          .map((m) => m.trim())
                          .filter(Boolean),
                      })
                    }
                    className="ada-warm-input text-sm resize-y"
                  />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 4. TESTIMONIALS EDITOR
// ═════════════════════════════════════════════════════════════════════════════
export function TestimonialsEditor({
  value,
  onChange,
}: {
  value: TestimonialsContent;
  onChange: (next: TestimonialsContent) => void;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const update = (id: string, patch: Partial<TestimonialItem>) => {
    onChange({
      ...value,
      items: value.items.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    });
  };

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= value.items.length) return;
    const next = [...value.items];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange({ ...value, items: next });
  };

  const add = () => {
    const id = `avis-${Date.now()}`;
    const item: TestimonialItem = {
      id,
      name: 'Prénom Nom',
      role: 'Poste · Entreprise',
      content: 'Texte de la recommandation LinkedIn...',
      accentColor: '#B85032',
    };
    onChange({ ...value, items: [item, ...value.items] });
    setExpandedId(id);
  };

  const remove = (id: string) => {
    if (!window.confirm('Supprimer cet avis ?')) return;
    onChange({ ...value, items: value.items.filter((i) => i.id !== id) });
  };

  return (
    <div className="space-y-4">
      <div className="ada-warm-card p-5 space-y-3">
        <label className="block text-xs font-medium text-brand-stone">
          Phrase d’introduction de la section Avis
        </label>
        <textarea
          rows={2}
          value={value.subtitle}
          onChange={(e) => onChange({ ...value, subtitle: e.target.value })}
          className="ada-warm-input text-sm resize-y"
        />
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs text-brand-stone">
          {value.items.length} recommandation{value.items.length > 1 ? 's' : ''}
        </p>
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-terracotta hover:bg-brand-terracotta-dark text-brand-cream text-xs font-medium transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Ajouter un avis</span>
        </button>
      </div>

      {value.items.map((item, idx) => {
        const isOpen = expandedId === item.id;
        return (
          <div key={item.id} className="ada-warm-card overflow-hidden">
            <div className="h-1 w-full" style={{ backgroundColor: item.accentColor }} />
            <div className="p-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : item.id)}
                className="text-left min-w-0 flex-1"
              >
                <p className="font-heading text-sm sm:text-base font-semibold text-brand-ink truncate">
                  {item.name}
                </p>
                <p className="text-xs text-brand-muted truncate">{item.role}</p>
              </button>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => move(idx, -1)}
                  disabled={idx === 0}
                  title="Monter"
                  className="p-2 rounded-[6px] text-brand-stone hover:bg-brand-sand disabled:opacity-30"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => move(idx, 1)}
                  disabled={idx === value.items.length - 1}
                  title="Descendre"
                  className="p-2 rounded-[6px] text-brand-stone hover:bg-brand-sand disabled:opacity-30"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => remove(item.id)}
                  title="Supprimer"
                  className="p-2 rounded-[6px] text-brand-stone hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  className="p-2 rounded-[6px] text-brand-ink hover:bg-brand-sand"
                >
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {isOpen && (
              <div className="p-5 border-t border-brand-border bg-brand-cream/40 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Nom de la personne
                    </label>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => update(item.id, { name: e.target.value })}
                      className="ada-warm-input text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Poste / Entreprise
                    </label>
                    <input
                      type="text"
                      value={item.role}
                      onChange={(e) => update(item.id, { role: e.target.value })}
                      className="ada-warm-input text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-brand-stone mb-1.5">
                    Couleur d’accent
                  </label>
                  <AccentColorPicker
                    value={item.accentColor}
                    onChange={(accentColor) => update(item.id, { accentColor })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-brand-stone mb-1">
                    Recommandation
                  </label>
                  <textarea
                    rows={5}
                    value={item.content}
                    onChange={(e) => update(item.id, { content: e.target.value })}
                    className="ada-warm-input text-sm resize-y"
                  />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
