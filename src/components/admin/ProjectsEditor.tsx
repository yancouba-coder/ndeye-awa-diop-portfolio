import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  defaultPortfolioContent,
  resolveAssetSrc,
  type MediaGalleryItem,
  type ProjectGroup,
  type ProjectItem,
  type ProjectsContent,
} from '../../data/defaultPortfolioContent';
import ImageField from './ImageField';

interface ProjectsEditorProps {
  value: ProjectsContent;
  onChange: (next: ProjectsContent) => void;
}

export default function ProjectsEditor({ value, onChange }: ProjectsEditorProps) {
  const [activeGroup, setActiveGroup] = useState<ProjectGroup>('enterprise');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredItems = value.items.filter((p) => p.group === activeGroup);

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    onChange({
      ...value,
      items: value.items.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    });
  };

  const moveProject = (id: string, direction: -1 | 1) => {
    const groupIndices = value.items
      .map((item, idx) => (item.group === activeGroup ? idx : -1))
      .filter((idx) => idx !== -1);

    const posInGroup = groupIndices.findIndex(
      (idx) => value.items[idx].id === id
    );
    const targetPos = posInGroup + direction;
    if (posInGroup < 0 || targetPos < 0 || targetPos >= groupIndices.length) {
      return;
    }

    const fromIdx = groupIndices[posInGroup];
    const toIdx = groupIndices[targetPos];
    const nextItems = [...value.items];
    [nextItems[fromIdx], nextItems[toIdx]] = [nextItems[toIdx], nextItems[fromIdx]];
    onChange({ ...value, items: nextItems });
  };

  const deleteProject = (id: string) => {
    if (!window.confirm('Supprimer définitivement ce projet ?')) return;
    onChange({
      ...value,
      items: value.items.filter((item) => item.id !== id),
    });
    if (expandedId === id) setExpandedId(null);
  };

  const addProject = () => {
    const newId = `projet-${Date.now()}`;
    const newItem: ProjectItem =
      activeGroup === 'enterprise'
        ? {
            id: newId,
            group: 'enterprise',
            title: 'Nouveau projet entreprise',
            category: 'Communication 360°',
            description: 'Courte accroche résumant le projet en une phrase.',
            image: 'default:m-comme-mutuelle',
            tags: ['Stratégie', 'Communication'],
            challenge: 'Décrivez le défi initial du projet...',
            solution: 'Décrivez votre approche et les actions mises en place...',
            results: ['Premier résultat clé obtenu', 'Deuxième résultat marquant'],
          }
        : {
            id: newId,
            group: 'web',
            title: 'Nouveau site web',
            subtitle: 'Projet créé de A à Z',
            category: 'Site Web créé de A à Z',
            cardBadgeLabel: 'Site Web A à Z',
            cardMetaLabel: 'Accueil & Mobile',
            url: 'https://',
            displayUrl: 'monsite.fr',
            description: 'Présentation concise du site et de votre rôle sur le projet.',
            image: 'default:soawa-site',
            mobileImage: 'default:soawa-mobile',
            stageBg: 'linear-gradient(135deg, #F5ECE4 0%, #EADCD0 100%)',
            tags: ['Site Web A à Z', 'UX/UI'],
            challenge: 'Décrivez le besoin client...',
            solution: 'Décrivez la conception et la mise en ligne...',
            results: ['Site complet livré de A à Z'],
          };

    onChange({
      ...value,
      items: [...value.items, newItem],
    });
    setExpandedId(newId);
  };

  const updateGalleryItem = (
    project: ProjectItem,
    mediaId: string,
    patch: Partial<MediaGalleryItem>
  ) => {
    const nextGallery = (project.mediaGallery || []).map((m) =>
      m.id === mediaId ? { ...m, ...patch } : m
    );
    updateProject(project.id, { mediaGallery: nextGallery });
  };

  const addGalleryItem = (project: ProjectItem) => {
    const nextItem: MediaGalleryItem = {
      id: `media-${Date.now()}`,
      label: 'Nouveau visuel',
      caption: 'Description de cette création graphique ou capture.',
      type: 'image',
      src: 'default:soawa-kit',
      aspect: 'landscape',
    };
    updateProject(project.id, {
      mediaGallery: [...(project.mediaGallery || []), nextItem],
    });
  };

  const removeGalleryItem = (project: ProjectItem, mediaId: string) => {
    updateProject(project.id, {
      mediaGallery: (project.mediaGallery || []).filter((m) => m.id !== mediaId),
    });
  };

  const headerKey =
    activeGroup === 'enterprise' ? 'enterpriseHeader' : 'webHeader';
  const currentHeader = value[headerKey];

  return (
    <div className="space-y-6">
      {/* Sub-tabs: Enterprise vs Web */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-full bg-brand-sand border border-brand-border">
          <button
            type="button"
            onClick={() => setActiveGroup('enterprise')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
              activeGroup === 'enterprise'
                ? 'bg-brand-ink text-brand-cream'
                : 'text-brand-stone hover:text-brand-ink'
            }`}
          >
            Projets d’entreprises (
            {value.items.filter((p) => p.group === 'enterprise').length})
          </button>
          <button
            type="button"
            onClick={() => setActiveGroup('web')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
              activeGroup === 'web'
                ? 'bg-brand-ink text-brand-cream'
                : 'text-brand-stone hover:text-brand-ink'
            }`}
          >
            Sites web &amp; marques (
            {value.items.filter((p) => p.group === 'web').length})
          </button>
        </div>

        <button
          type="button"
          onClick={addProject}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-terracotta hover:bg-brand-terracotta-dark text-brand-cream text-xs font-medium transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Ajouter un projet</span>
        </button>
      </div>

      {/* Section Intro Texts */}
      <div className="ada-warm-card p-5 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-terracotta">
          Titre de la rubrique
        </p>
        <div className="grid sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-brand-stone mb-1">
              Sur-titre
            </label>
            <input
              type="text"
              value={currentHeader.kicker}
              onChange={(e) =>
                onChange({
                  ...value,
                  [headerKey]: { ...currentHeader, kicker: e.target.value },
                })
              }
              className="ada-warm-input text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-brand-stone mb-1">
              Titre (début)
            </label>
            <input
              type="text"
              value={currentHeader.titlePrefix}
              onChange={(e) =>
                onChange({
                  ...value,
                  [headerKey]: { ...currentHeader, titlePrefix: e.target.value },
                })
              }
              className="ada-warm-input text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-brand-stone mb-1">
              Titre (mot en terracotta)
            </label>
            <input
              type="text"
              value={currentHeader.titleHighlight}
              onChange={(e) =>
                onChange({
                  ...value,
                  [headerKey]: { ...currentHeader, titleHighlight: e.target.value },
                })
              }
              className="ada-warm-input text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-brand-stone mb-1">
            Sous-titre
          </label>
          <input
            type="text"
            value={currentHeader.subtitle}
            onChange={(e) =>
              onChange({
                ...value,
                [headerKey]: { ...currentHeader, subtitle: e.target.value },
              })
            }
            className="ada-warm-input text-sm"
          />
        </div>
      </div>

      {/* Project Cards List */}
      <div className="space-y-3">
        {filteredItems.map((project, index) => {
          const isOpen = expandedId === project.id;
          const defaultProject = defaultPortfolioContent.projects.items.find(
            (d) => d.id === project.id
          );

          return (
            <div
              key={project.id}
              className={`ada-warm-card overflow-hidden transition-opacity ${
                project.hidden ? 'opacity-65' : ''
              }`}
            >
              {/* Accordion Header */}
              <div className="p-4 flex items-center justify-between gap-3 bg-brand-paper">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : project.id)}
                  className="flex items-center gap-3.5 min-w-0 flex-1 text-left"
                >
                  <div className="w-12 h-12 rounded-[8px] overflow-hidden border border-brand-border bg-brand-sand shrink-0">
                    {project.image && (
                      <img
                        src={resolveAssetSrc(project.image)}
                        alt={project.title}
                        className="w-full h-full object-cover object-top"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-heading text-sm sm:text-base font-semibold text-brand-ink truncate">
                        {project.title}
                      </p>
                      {project.featured && (
                        <span className="px-2 py-0.5 rounded-full bg-brand-terracotta-soft text-brand-terracotta-dark text-[10px] font-semibold">
                          Mis en avant
                        </span>
                      )}
                      {project.hidden && (
                        <span className="px-2 py-0.5 rounded-full bg-brand-sand text-brand-muted text-[10px] font-medium">
                          Masqué
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-brand-muted truncate">
                      {project.category}
                      {project.displayUrl ? ` · ${project.displayUrl}` : ''}
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveProject(project.id, -1)}
                    disabled={index === 0}
                    className="p-2 rounded-[6px] text-brand-stone hover:bg-brand-sand disabled:opacity-30"
                    title="Monter"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveProject(project.id, 1)}
                    disabled={index === filteredItems.length - 1}
                    className="p-2 rounded-[6px] text-brand-stone hover:bg-brand-sand disabled:opacity-30"
                    title="Descendre"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateProject(project.id, { hidden: !project.hidden })
                    }
                    className="p-2 rounded-[6px] text-brand-stone hover:bg-brand-sand"
                    title={project.hidden ? 'Afficher sur le site' : 'Masquer du site'}
                  >
                    {project.hidden ? (
                      <EyeOff className="w-4 h-4 text-brand-terracotta" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteProject(project.id)}
                    className="p-2 rounded-[6px] text-brand-stone hover:text-red-700 hover:bg-red-50"
                    title="Supprimer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : project.id)}
                    className="p-2 rounded-[6px] text-brand-ink hover:bg-brand-sand"
                    title={isOpen ? 'Réduire' : 'Modifier'}
                  >
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Expanded Editor Body */}
              {isOpen && (
                <div className="p-5 border-t border-brand-border bg-brand-cream/40 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Titre du projet
                      </label>
                      <input
                        type="text"
                        value={project.title}
                        onChange={(e) =>
                          updateProject(project.id, { title: e.target.value })
                        }
                        className="ada-warm-input text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Catégorie / Badge
                      </label>
                      <input
                        type="text"
                        value={project.category}
                        onChange={(e) =>
                          updateProject(project.id, { category: e.target.value })
                        }
                        className="ada-warm-input text-sm"
                      />
                    </div>
                  </div>

                  {project.group === 'web' && (
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-brand-stone mb-1">
                          Lien du site (optionnel)
                        </label>
                        <input
                          type="url"
                          value={project.url || ''}
                          onChange={(e) =>
                            updateProject(project.id, { url: e.target.value })
                          }
                          placeholder="https://monsite.fr"
                          className="ada-warm-input text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-brand-stone mb-1">
                          Texte affiché dans la pastille
                        </label>
                        <input
                          type="text"
                          value={project.displayUrl || ''}
                          onChange={(e) =>
                            updateProject(project.id, { displayUrl: e.target.value })
                          }
                          placeholder="soawa.fr"
                          className="ada-warm-input text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-brand-stone mb-1">
                          Sous-titre / Note
                        </label>
                        <input
                          type="text"
                          value={project.subtitle || project.cardMetaLabel || ''}
                          onChange={(e) =>
                            updateProject(project.id, {
                              subtitle: e.target.value,
                              cardMetaLabel: e.target.value,
                            })
                          }
                          className="ada-warm-input text-sm"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Description courte (visible sur la carte)
                    </label>
                    <textarea
                      rows={2}
                      value={project.description}
                      onChange={(e) =>
                        updateProject(project.id, { description: e.target.value })
                      }
                      className="ada-warm-input text-sm resize-y"
                    />
                  </div>

                  {/* Images */}
                  <div className="grid lg:grid-cols-2 gap-4">
                    <ImageField
                      label={
                        project.group === 'web'
                          ? 'Capture écran ordinateur (principale)'
                          : 'Photo principale de la carte'
                      }
                      value={project.image}
                      defaultValue={defaultProject?.image}
                      previewAspect={
                        project.group === 'enterprise' ? 'portrait' : 'landscape'
                      }
                      onChange={(src) => updateProject(project.id, { image: src })}
                    />

                    {project.group === 'web' && (
                      <ImageField
                        label="Capture écran téléphone (ou 2e écran)"
                        value={project.mobileImage || ''}
                        defaultValue={defaultProject?.mobileImage}
                        previewAspect="portrait"
                        onChange={(src) =>
                          updateProject(project.id, { mobileImage: src })
                        }
                      />
                    )}
                  </div>

                  {project.group === 'web' && (
                    <div className="flex flex-wrap gap-5 pt-1">
                      <label className="inline-flex items-center gap-2 text-xs font-medium text-brand-ink cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(project.featured)}
                          onChange={(e) =>
                            updateProject(project.id, {
                              featured: e.target.checked,
                            })
                          }
                          className="accent-[#B85032] w-4 h-4"
                        />
                        <span>Afficher en grande carte mise en avant (style SOAWA)</span>
                      </label>
                      <label className="inline-flex items-center gap-2 text-xs font-medium text-brand-ink cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(project.isDualScreen)}
                          onChange={(e) =>
                            updateProject(project.id, {
                              isDualScreen: e.target.checked,
                            })
                          }
                          className="accent-[#B85032] w-4 h-4"
                        />
                        <span>Format double écran (sans encoche téléphone)</span>
                      </label>
                    </div>
                  )}

                  {/* Tags */}
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Tags (séparés par des virgules)
                    </label>
                    <input
                      type="text"
                      value={project.tags.join(', ')}
                      onChange={(e) =>
                        updateProject(project.id, {
                          tags: e.target.value
                            .split(',')
                            .map((t) => t.trim())
                            .filter(Boolean),
                        })
                      }
                      className="ada-warm-input text-sm"
                    />
                  </div>

                  {/* Challenge & Solution */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Le Challenge (dans la fenêtre détails)
                      </label>
                      <textarea
                        rows={3}
                        value={project.challenge}
                        onChange={(e) =>
                          updateProject(project.id, { challenge: e.target.value })
                        }
                        className="ada-warm-input text-sm resize-y"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        La Stratégie (dans la fenêtre détails)
                      </label>
                      <textarea
                        rows={3}
                        value={project.solution}
                        onChange={(e) =>
                          updateProject(project.id, { solution: e.target.value })
                        }
                        className="ada-warm-input text-sm resize-y"
                      />
                    </div>
                  </div>

                  {/* Results list */}
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Impact &amp; Résultats (1 résultat par ligne)
                    </label>
                    <textarea
                      rows={4}
                      value={project.results.join('\n')}
                      onChange={(e) =>
                        updateProject(project.id, {
                          results: e.target.value
                            .split('\n')
                            .map((r) => r.trim())
                            .filter(Boolean),
                        })
                      }
                      className="ada-warm-input text-sm resize-y"
                    />
                  </div>

                  {/* Optional Media Gallery (SOAWA, M comme Mutuelle, etc.) */}
                  {project.group === 'web' && (
                    <div className="pt-4 border-t border-brand-border space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-terracotta">
                            Galerie créations &amp; visuels ({project.mediaGallery?.length || 0})
                          </p>
                          <p className="text-[11px] text-brand-muted">
                            Visuels affichés dans la modale (et en vignettes sous la carte mise en avant).
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => addGalleryItem(project)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-brand-paper border border-brand-border hover:border-brand-terracotta text-xs font-medium text-brand-ink"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Ajouter un visuel</span>
                        </button>
                      </div>

                      {project.mediaGallery && project.mediaGallery.length > 0 && (
                        <div className="grid sm:grid-cols-2 gap-3">
                          {project.mediaGallery.map((media) => (
                            <div
                              key={media.id}
                              className="p-3.5 rounded-[10px] bg-brand-paper border border-brand-border space-y-2.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <input
                                  type="text"
                                  value={media.label}
                                  onChange={(e) =>
                                    updateGalleryItem(project, media.id, {
                                      label: e.target.value,
                                    })
                                  }
                                  placeholder="Nom de l'onglet"
                                  className="ada-warm-input text-xs py-1.5 font-medium"
                                />
                                <button
                                  type="button"
                                  onClick={() => removeGalleryItem(project, media.id)}
                                  className="p-1.5 rounded-[6px] text-brand-muted hover:text-red-700 hover:bg-red-50 shrink-0"
                                  title="Supprimer ce visuel"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <input
                                type="text"
                                value={media.caption}
                                onChange={(e) =>
                                  updateGalleryItem(project, media.id, {
                                    caption: e.target.value,
                                  })
                                }
                                placeholder="Légende"
                                className="ada-warm-input text-xs py-1.5"
                              />

                              {media.type === 'video' ? (
                                <input
                                  type="text"
                                  value={media.src}
                                  onChange={(e) =>
                                    updateGalleryItem(project, media.id, {
                                      src: e.target.value,
                                    })
                                  }
                                  placeholder="/videos/ma-video.mp4"
                                  className="ada-warm-input text-xs py-1.5"
                                />
                              ) : (
                                <ImageField
                                  label="Image"
                                  value={media.src}
                                  previewAspect="square"
                                  onChange={(src) =>
                                    updateGalleryItem(project, media.id, { src })
                                  }
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
