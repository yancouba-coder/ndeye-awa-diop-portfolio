import { useEffect, useMemo, useRef, useState } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import {
  AlertTriangle,
  BookOpen,
  Briefcase,
  Check,
  Cloud,
  Download,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  HardDrive,
  Home,
  Inbox,
  Loader2,
  LogOut,
  Mail,
  MessageSquareQuote,
  RotateCcw,
  Save,
  Sparkles,
  Upload,
  User,
  Wrench,
} from 'lucide-react';
import { toast } from 'sonner';
import { db } from '../lib/firebase';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import {
  defaultPortfolioContent,
  EDITORIAL_ACCENT_COLORS,
  type PortfolioContent,
  type PortfolioSectionKey,
} from '../data/defaultPortfolioContent';
import { estimateJsonSizeKb } from '../lib/imageUtils';
import ImageField from '../components/admin/ImageField';
import PdfField from '../components/admin/PdfField';
import ProjectsEditor from '../components/admin/ProjectsEditor';
import {
  ExperiencesEditor,
  FormationsEditor,
  SkillsEditor,
  TestimonialsEditor,
} from '../components/admin/SectionsEditor';

interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt?: { seconds: number; nanoseconds: number };
}

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt?: { seconds: number; nanoseconds: number };
}

type AdminTab =
  | 'accueil'
  | 'profil'
  | 'projets'
  | 'experiences'
  | 'competences'
  | 'formations'
  | 'avis'
  | 'livreblanc'
  | 'messages';

const AUTH_SESSION_KEY = 'awa_admin_session_v1';

const TAB_TO_SECTION: Record<AdminTab, PortfolioSectionKey> = {
  accueil: 'general',
  profil: 'general',
  livreblanc: 'general',
  messages: 'general',
  projets: 'projects',
  experiences: 'experiences',
  competences: 'skills',
  formations: 'formations',
  avis: 'testimonials',
};

const NAV_TABS: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
  { id: 'accueil', label: 'Accueil & Contact', icon: <Home className="w-4 h-4" /> },
  { id: 'profil', label: 'Profil & Chiffres', icon: <User className="w-4 h-4" /> },
  { id: 'projets', label: 'Projets', icon: <FolderKanban className="w-4 h-4" /> },
  { id: 'experiences', label: 'Expériences', icon: <Briefcase className="w-4 h-4" /> },
  { id: 'competences', label: 'Compétences', icon: <Wrench className="w-4 h-4" /> },
  { id: 'formations', label: 'Formations', icon: <GraduationCap className="w-4 h-4" /> },
  { id: 'avis', label: 'Avis', icon: <MessageSquareQuote className="w-4 h-4" /> },
  {
    id: 'livreblanc',
    label: 'Livre Blanc & Contacts',
    icon: <BookOpen className="w-4 h-4" />,
  },
  { id: 'messages', label: 'Messages reçus', icon: <Inbox className="w-4 h-4" /> },
];

export default function Admin() {
  const {
    content,
    isFirebaseConfigured,
    firebaseWriteWarning,
    saveSection,
    resetSection,
    importFullContent,
  } = usePortfolioContent();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    () => sessionStorage.getItem(AUTH_SESSION_KEY) === '1'
  );
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('accueil');
  const [draft, setDraft] = useState<PortfolioContent>(content);
  const [isSaving, setIsSaving] = useState(false);

  // Leads state (Livre Blanc downloads) & Contact Messages
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoadingLeads, setIsLoadingLeads] = useState(false);
  const [leadsError, setLeadsError] = useState('');
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);

  const importInputRef = useRef<HTMLInputElement>(null);

  const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';

  // Ensure /admin is never indexed by search engines
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Espace Édition — Awa Diop';
    const metaRobots = document.querySelector('meta[name="robots"]');
    const prevRobots = metaRobots?.getAttribute('content') || '';
    if (metaRobots) {
      metaRobots.setAttribute('content', 'noindex, nofollow');
    }
    return () => {
      document.title = prevTitle;
      if (metaRobots && prevRobots) {
        metaRobots.setAttribute('content', prevRobots);
      }
    };
  }, []);

  // Keep draft synced when remote content finishes loading (if untouched)
  useEffect(() => {
    setDraft(content);
  }, [content]);

  // Load Livre Blanc leads after login
  useEffect(() => {
    if (!isAuthenticated) return;
    if (!db) {
      setLeadsError('');
      return;
    }

    const fetchLeads = async () => {
      setIsLoadingLeads(true);
      try {
        const q = query(collection(db!, 'downloads'), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        const data: Lead[] = [];
        snapshot.forEach((docSnap) => {
          data.push({ id: docSnap.id, ...docSnap.data() } as Lead);
        });
        setLeads(data);
        setLeadsError('');
      } catch (err) {
        console.error('Erreur chargement leads :', err);
        setLeadsError(
          'Impossible de charger les contacts Livre Blanc. Vérifiez votre configuration Firebase.'
        );
      } finally {
        setIsLoadingLeads(false);
      }
    };

    fetchLeads();

    const fetchMessages = async () => {
      setIsLoadingMessages(true);
      try {
        const q = query(collection(db!, 'messages'), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        const data: ContactMessage[] = [];
        snapshot.forEach((docSnap) => {
          data.push({ id: docSnap.id, ...docSnap.data() } as ContactMessage);
        });
        setMessages(data);
      } catch (err) {
        console.warn('Chargement messages ignoré :', err);
      } finally {
        setIsLoadingMessages(false);
      }
    };

    fetchMessages();
  }, [isAuthenticated]);

  const currentSectionKey = TAB_TO_SECTION[activeTab];

  const isCvDirty = useMemo(() => {
    return JSON.stringify(draft.cvFile) !== JSON.stringify(content.cvFile);
  }, [draft.cvFile, content.cvFile]);

  const isDirty = useMemo(() => {
    const sectionChanged =
      JSON.stringify(draft[currentSectionKey]) !==
      JSON.stringify(content[currentSectionKey]);
    return activeTab === 'accueil' ? sectionChanged || isCvDirty : sectionChanged;
  }, [draft, content, currentSectionKey, activeTab, isCvDirty]);

  const estimatedDocKb = useMemo(
    () => estimateJsonSizeKb(draft[currentSectionKey]),
    [draft, currentSectionKey]
  );

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem(AUTH_SESSION_KEY, '1');
      setAuthError('');
    } else {
      setAuthError('Mot de passe incorrect');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    setIsAuthenticated(false);
    setPassword('');
  };

  const handlePublish = async () => {
    if (estimatedDocKb > 950) {
      toast.error(
        `Cette section pèse ${estimatedDocKb} Ko (limite Firebase : 950 Ko). Remplacez une image lourde par un lien externe ou réduisez le nombre de photos.`
      );
      return;
    }

    setIsSaving(true);
    try {
      const result = await saveSection(
        currentSectionKey,
        draft[currentSectionKey]
      );

      let cvResult = result;
      if (activeTab === 'accueil' && isCvDirty) {
        cvResult = await saveSection('cvFile', draft.cvFile);
      }

      const finalOk = result.ok && cvResult.ok;
      const finalMode =
        result.mode === 'firebase' && cvResult.mode === 'firebase'
          ? 'firebase'
          : 'local';

      if (finalMode === 'firebase' && finalOk) {
        toast.success('Modifications publiées en ligne !');
      } else if (finalOk) {
        toast.success('Modifications enregistrées en aperçu local !', {
          description:
            'Sur votre site en ligne (Vercel + Firebase), elles seront publiées pour tous vos visiteurs.',
        });
      } else {
        toast.warning('Sauvegardé sur cet appareil uniquement', {
          description: cvResult.warning || result.warning,
        });
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelChanges = () => {
    setDraft((prev) => ({
      ...prev,
      [currentSectionKey]: content[currentSectionKey],
      ...(activeTab === 'accueil' ? { cvFile: content.cvFile } : {}),
    }));
    toast.info('Modifications annulées.');
  };

  const handleResetSection = async () => {
    if (
      !window.confirm(
        'Revenir aux textes et images d’origine pour cette section ?'
      )
    ) {
      return;
    }
    setIsSaving(true);
    try {
      await resetSection(currentSectionKey);
      if (activeTab === 'accueil') {
        await resetSection('cvFile');
      }
      toast.success('Section réinitialisée par défaut.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sauvegarde-portfolio-awa-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Sauvegarde téléchargée.');
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<PortfolioContent>;
      await importFullContent(parsed);
      toast.success('Sauvegarde restaurée avec succès !');
    } catch {
      toast.error('Fichier de sauvegarde invalide.');
    } finally {
      if (importInputRef.current) importInputRef.current.value = '';
    }
  };

  const handleExportLeadsCsv = () => {
    if (leads.length === 0) return;
    const header = ['Prénom', 'Nom', 'Email', 'Date'];
    const rows = leads.map((l) => {
      const dateStr = l.createdAt
        ? new Date(l.createdAt.seconds * 1000).toLocaleString('fr-FR')
        : '';
      return [l.firstName, l.lastName, l.email, dateStr]
        .map((cell) => `"${String(cell || '').replace(/"/g, '""')}"`)
        .join(';');
    });
    const csv = '\uFEFF' + [header.join(';'), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `contacts-livre-blanc-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Helpers to update nested `general` draft cleanly
  const updateGeneral = (patch: Partial<PortfolioContent['general']>) => {
    setDraft((prev) => ({ ...prev, general: { ...prev.general, ...patch } }));
  };

  const updateHero = (patch: Partial<PortfolioContent['general']['hero']>) => {
    setDraft((prev) => ({
      ...prev,
      general: {
        ...prev.general,
        hero: { ...prev.general.hero, ...patch },
      },
    }));
  };

  const updateProfile = (
    patch: Partial<PortfolioContent['general']['profile']>
  ) => {
    setDraft((prev) => ({
      ...prev,
      general: {
        ...prev.general,
        profile: { ...prev.general.profile, ...patch },
      },
    }));
  };

  const updateContact = (
    patch: Partial<PortfolioContent['general']['contact']>
  ) => {
    setDraft((prev) => ({
      ...prev,
      general: {
        ...prev.general,
        contact: { ...prev.general.contact, ...patch },
      },
    }));
  };

  const updateLivreBlanc = (
    patch: Partial<PortfolioContent['general']['livreBlanc']>
  ) => {
    setDraft((prev) => ({
      ...prev,
      general: {
        ...prev.general,
        livreBlanc: { ...prev.general.livreBlanc, ...patch },
      },
    }));
  };

  // ═══════════════════════════════════════════════════════════════════════════
  // LOGIN SCREEN
  // ═══════════════════════════════════════════════════════════════════════════
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-brand-cream flex items-center justify-center p-4">
        <div className="w-full max-w-md ada-warm-card p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-brand-terracotta" />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-terracotta mb-2">
            Espace personnel
          </p>
          <h1 className="font-heading text-2xl font-semibold text-brand-ink mb-2">
            Gérer mon portfolio
          </h1>
          <p className="text-brand-stone text-sm mb-6">
            Connectez-vous pour modifier vos textes, photos, projets et consulter vos contacts Livre Blanc.
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mot de passe"
              className="ada-warm-input"
              autoFocus
            />
            {authError && (
              <p className="text-xs text-brand-terracotta-dark bg-brand-terracotta-soft px-3 py-2 rounded-[4px]">
                {authError}
              </p>
            )}
            <button type="submit" className="w-full btn-primary py-3">
              Se connecter
            </button>
            <a
              href="/"
              className="block text-center text-xs text-brand-muted mt-4 hover:text-brand-terracotta no-underline"
            >
              ← Retour au site
            </a>
          </form>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // AUTHENTICATED ADMIN STUDIO
  // ═══════════════════════════════════════════════════════════════════════════
  return (
    <div className="min-h-screen bg-brand-cream text-brand-ink pb-28">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 bg-brand-paper/95 backdrop-blur-md border-b border-brand-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-heading text-lg font-semibold text-brand-ink">
              {draft.general.brandWordmark}
              <span className="text-brand-terracotta">.</span>
            </span>
            <span className="hidden sm:inline-block h-4 w-[1px] bg-brand-border" />
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-brand-stone">
              <Sparkles className="w-3.5 h-3.5 text-brand-terracotta" />
              Espace d’édition
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${
                isFirebaseConfigured
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-brand-sand text-brand-stone border border-brand-border'
              }`}
              title={
                isFirebaseConfigured
                  ? 'Les modifications sont synchronisées en direct sur Firebase Firestore.'
                  : 'En local sans clés Firebase, vos modifications sont visibles instantanément dans ce navigateur.'
              }
            >
              {isFirebaseConfigured ? (
                <>
                  <Cloud className="w-3 h-3" />
                  <span>Firebase en ligne</span>
                </>
              ) : (
                <>
                  <HardDrive className="w-3 h-3" />
                  <span>Aperçu local</span>
                </>
              )}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-brand-terracotta-soft hover:bg-brand-terracotta text-brand-ink hover:text-brand-cream text-xs font-medium transition-colors no-underline"
            >
              <span>Voir le site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-brand-paper border border-brand-border hover:border-brand-terracotta text-brand-stone hover:text-brand-ink text-xs font-medium transition-colors"
              title="Télécharger une copie de sécurité de tout le site"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Sauvegarde</span>
            </button>

            <input
              ref={importInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportBackup}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-brand-paper border border-brand-border hover:border-brand-terracotta text-brand-stone hover:text-brand-ink text-xs font-medium transition-colors"
              title="Restaurer une sauvegarde JSON"
            >
              <Upload className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Importer</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-brand-sand hover:bg-brand-ink text-brand-stone hover:text-brand-cream text-xs font-medium transition-colors"
              title="Se déconnecter"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Quitter</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-6">
        {/* Firestore Rules Helper Banner (only shown if Firebase blocked a write) */}
        {firebaseWriteWarning && (
          <div className="mb-6 ada-warm-card p-4 border-l-4 border-l-brand-terracotta bg-brand-terracotta-soft/40 space-y-2">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-brand-terracotta-dark shrink-0 mt-0.5" />
              <div className="text-xs text-brand-ink space-y-1.5">
                <p className="font-semibold">{firebaseWriteWarning}</p>
                <p className="text-brand-stone">
                  Dans la console Firebase → Firestore Database → onglet <strong>Règles</strong>, autorisez la lecture et l’écriture sur la collection <code className="px-1.5 py-0.5 rounded bg-brand-paper">portfolio_content</code> :
                </p>
                <pre className="p-2.5 rounded-[6px] bg-brand-paper border border-brand-border text-[11px] overflow-x-auto">
{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /downloads/{docId} { allow read, write: if true; }
    match /portfolio_content/{docId} { allow read, write: if true; }
    match /messages/{docId} { allow read, write: if true; }
  }
}`}
                </pre>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 lg:sticky lg:top-20">
            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
              {NAV_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2.5 px-4 py-2.5 rounded-[10px] text-xs sm:text-sm font-medium whitespace-nowrap transition-all shrink-0 text-left ${
                      isActive
                        ? 'bg-brand-ink text-brand-cream'
                        : 'bg-brand-paper border border-brand-border text-brand-stone hover:border-brand-terracotta hover:text-brand-ink'
                    }`}
                  >
                    <span className={isActive ? 'text-[#E89B7E]' : 'text-brand-terracotta'}>
                      {tab.icon}
                    </span>
                    <span>{tab.label}</span>
                    {tab.id === 'livreblanc' && leads.length > 0 && (
                      <span
                        className={`ml-auto px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          isActive
                            ? 'bg-brand-terracotta text-brand-cream'
                            : 'bg-brand-terracotta-soft text-brand-terracotta-dark'
                        }`}
                      >
                        {leads.length}
                      </span>
                    )}
                    {tab.id === 'messages' && messages.length > 0 && (
                      <span
                        className={`ml-auto px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          isActive
                            ? 'bg-brand-terracotta text-brand-cream'
                            : 'bg-brand-terracotta-soft text-brand-terracotta-dark'
                        }`}
                      >
                        {messages.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Editor Workspace */}
          <main className="lg:col-span-9 space-y-6">
            {/* Section Title & Reset Button */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-brand-border">
              <div>
                <h1 className="font-heading text-2xl font-semibold text-brand-ink">
                  {NAV_TABS.find((t) => t.id === activeTab)?.label}
                </h1>
                <p className="text-xs sm:text-sm text-brand-stone mt-0.5">
                  Modifiez vos contenus librement puis cliquez sur « Publier les modifications ».
                </p>
              </div>
              {activeTab !== 'messages' && (
                <button
                  type="button"
                  onClick={handleResetSection}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-brand-paper border border-brand-border hover:border-brand-terracotta text-brand-stone hover:text-brand-terracotta text-xs font-medium transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Réinitialiser cette section</span>
                </button>
              )}
            </div>

            {/* ── TAB 1: ACCUEIL & CONTACT ────────────────────────────────── */}
            {activeTab === 'accueil' && (
              <div className="space-y-6">
                {/* Top Announcement Bar */}
                <div className="ada-warm-card p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-terracotta">
                      Bandeau supérieur &amp; CV
                    </p>
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-brand-ink cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draft.general.showAnnouncementBar}
                        onChange={(e) =>
                          updateGeneral({ showAnnouncementBar: e.target.checked })
                        }
                        className="accent-[#B85032] w-4 h-4"
                      />
                      <span>Afficher le bandeau noir tout en haut</span>
                    </label>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Message du bandeau
                      </label>
                      <input
                        type="text"
                        value={draft.general.announcementText}
                        onChange={(e) =>
                          updateGeneral({ announcementText: e.target.value })
                        }
                        className="ada-warm-input text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Nom affiché dans la barre de menu
                      </label>
                      <input
                        type="text"
                        value={draft.general.brandWordmark}
                        onChange={(e) =>
                          updateGeneral({ brandWordmark: e.target.value })
                        }
                        className="ada-warm-input text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Texte du bouton CV
                      </label>
                      <input
                        type="text"
                        value={draft.general.cvLabel}
                        onChange={(e) =>
                          updateGeneral({ cvLabel: e.target.value })
                        }
                        className="ada-warm-input text-sm"
                      />
                    </div>
                  </div>

                  <PdfField
                    label="Fichier CV (PDF)"
                    cvFile={draft.cvFile}
                    cvUrl={draft.general.cvUrl}
                    defaultUrl={defaultPortfolioContent.general.cvUrl}
                    defaultFileName="Cv Awa Diop.pdf"
                    onChangeFile={(cvFile) =>
                      setDraft((prev) => ({ ...prev, cvFile }))
                    }
                    onChangeUrl={(cvUrl) => updateGeneral({ cvUrl })}
                  />
                </div>

                {/* Hero Content & Portrait */}
                <div className="ada-warm-card p-5 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-terracotta">
                      Section Accueil (Hero)
                    </p>
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-brand-ink cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draft.general.hero.showBadge}
                        onChange={(e) =>
                          updateHero({ showBadge: e.target.checked })
                        }
                        className="accent-[#B85032] w-4 h-4"
                      />
                      <span>Afficher la pastille de disponibilité</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Texte de la pastille
                    </label>
                    <input
                      type="text"
                      value={draft.general.hero.badgeText}
                      onChange={(e) => updateHero({ badgeText: e.target.value })}
                      className="ada-warm-input text-sm"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Prénom
                      </label>
                      <input
                        type="text"
                        value={draft.general.hero.firstName}
                        onChange={(e) => updateHero({ firstName: e.target.value })}
                        className="ada-warm-input text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Nom
                      </label>
                      <input
                        type="text"
                        value={draft.general.hero.lastName}
                        onChange={(e) => updateHero({ lastName: e.target.value })}
                        className="ada-warm-input text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Titre / Poste recherché
                    </label>
                    <input
                      type="text"
                      value={draft.general.hero.role}
                      onChange={(e) => updateHero({ role: e.target.value })}
                      className="ada-warm-input text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Phrase d’accroche
                    </label>
                    <textarea
                      rows={3}
                      value={draft.general.hero.intro}
                      onChange={(e) => updateHero({ intro: e.target.value })}
                      className="ada-warm-input text-sm resize-y"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Bouton principal
                      </label>
                      <input
                        type="text"
                        value={draft.general.hero.primaryCtaLabel}
                        onChange={(e) =>
                          updateHero({ primaryCtaLabel: e.target.value })
                        }
                        className="ada-warm-input text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Bouton secondaire (CV)
                      </label>
                      <input
                        type="text"
                        value={draft.general.hero.secondaryCtaLabel}
                        onChange={(e) =>
                          updateHero({ secondaryCtaLabel: e.target.value })
                        }
                        className="ada-warm-input text-sm"
                      />
                    </div>
                  </div>

                  <ImageField
                    label="Photo de profil (Accueil)"
                    value={draft.general.hero.profileImage}
                    defaultValue={defaultPortfolioContent.general.hero.profileImage}
                    previewAspect="portrait"
                    helperText="Format portrait conseillé. La photo est automatiquement optimisée avant enregistrement."
                    onChange={(src) => updateHero({ profileImage: src })}
                  />
                </div>

                {/* Contact & Footer */}
                <div className="ada-warm-card p-5 sm:p-6 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-terracotta">
                    Contact &amp; Réseaux
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Adresse e-mail
                      </label>
                      <input
                        type="email"
                        value={draft.general.contact.email}
                        onChange={(e) => updateContact({ email: e.target.value })}
                        className="ada-warm-input text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Téléphone affiché
                      </label>
                      <input
                        type="text"
                        value={draft.general.contact.phone}
                        onChange={(e) =>
                          updateContact({
                            phone: e.target.value,
                            phoneHref: e.target.value.replace(/\s+/g, ''),
                          })
                        }
                        className="ada-warm-input text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Lien LinkedIn
                      </label>
                      <input
                        type="url"
                        value={draft.general.contact.linkedinUrl}
                        onChange={(e) =>
                          updateContact({ linkedinUrl: e.target.value })
                        }
                        className="ada-warm-input text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Texte disponibilité (section Contact)
                      </label>
                      <input
                        type="text"
                        value={draft.general.contact.availabilityTitle}
                        onChange={(e) =>
                          updateContact({ availabilityTitle: e.target.value })
                        }
                        className="ada-warm-input text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Sous-titre section Contact
                    </label>
                    <input
                      type="text"
                      value={draft.general.contact.subtitle}
                      onChange={(e) => updateContact({ subtitle: e.target.value })}
                      className="ada-warm-input text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Mention pied de page (Footer)
                    </label>
                    <input
                      type="text"
                      value={draft.general.contact.footerCopyright}
                      onChange={(e) =>
                        updateContact({ footerCopyright: e.target.value })
                      }
                      className="ada-warm-input text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ── TAB 2: PROFIL & CHIFFRES ────────────────────────────────── */}
            {activeTab === 'profil' && (
              <div className="space-y-6">
                <div className="ada-warm-card p-5 sm:p-6 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-terracotta">
                    Les 4 cartes chiffres clés
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {draft.general.profile.stats.map((stat, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-[10px] bg-brand-cream border border-brand-border space-y-3 relative overflow-hidden pl-5"
                      >
                        <span
                          className="absolute left-0 top-0 bottom-0 w-1"
                          style={{ backgroundColor: stat.barColor }}
                        />
                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <label className="block text-[11px] font-medium text-brand-stone mb-1">
                              Chiffre
                            </label>
                            <input
                              type="text"
                              value={stat.value}
                              onChange={(e) => {
                                const nextStats = [...draft.general.profile.stats];
                                nextStats[idx] = {
                                  ...nextStats[idx],
                                  value: e.target.value,
                                };
                                updateProfile({ stats: nextStats });
                              }}
                              className="ada-warm-input text-sm font-semibold"
                            />
                          </div>
                          <div className="col-span-2">
                            <label className="block text-[11px] font-medium text-brand-stone mb-1">
                              Couleur de barre
                            </label>
                            <div className="flex items-center gap-2 pt-2">
                              {EDITORIAL_ACCENT_COLORS.map((c) => (
                                <button
                                  key={c.value}
                                  type="button"
                                  onClick={() => {
                                    const nextStats = [
                                      ...draft.general.profile.stats,
                                    ];
                                    nextStats[idx] = {
                                      ...nextStats[idx],
                                      barColor: c.value,
                                    };
                                    updateProfile({ stats: nextStats });
                                  }}
                                  className={`w-5 h-5 rounded-full ${
                                    stat.barColor === c.value
                                      ? 'ring-2 ring-offset-2 ring-brand-ink'
                                      : 'opacity-70'
                                  }`}
                                  style={{ backgroundColor: c.value }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <div>
                          <label className="block text-[11px] font-medium text-brand-stone mb-1">
                            Texte descriptif
                          </label>
                          <input
                            type="text"
                            value={stat.label}
                            onChange={(e) => {
                              const nextStats = [...draft.general.profile.stats];
                              nextStats[idx] = {
                                ...nextStats[idx],
                                label: e.target.value,
                              };
                              updateProfile({ stats: nextStats });
                            }}
                            className="ada-warm-input text-sm"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="ada-warm-card p-5 sm:p-6 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-terracotta">
                    Carte présentation &amp; photo trophée
                  </p>
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Titre principal
                    </label>
                    <input
                      type="text"
                      value={draft.general.profile.title}
                      onChange={(e) => updateProfile({ title: e.target.value })}
                      className="ada-warm-input text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Paragraphe visible directement
                    </label>
                    <textarea
                      rows={4}
                      value={draft.general.profile.leadParagraph}
                      onChange={(e) =>
                        updateProfile({ leadParagraph: e.target.value })
                      }
                      className="ada-warm-input text-sm resize-y"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Suite du texte (après clic sur « Voir plus... »)
                    </label>
                    <textarea
                      rows={4}
                      value={draft.general.profile.expandedParagraph}
                      onChange={(e) =>
                        updateProfile({ expandedParagraph: e.target.value })
                      }
                      className="ada-warm-input text-sm resize-y"
                    />
                  </div>
                  <ImageField
                    label="Photo à droite de la présentation"
                    value={draft.general.profile.awardImage}
                    defaultValue={defaultPortfolioContent.general.profile.awardImage}
                    previewAspect="portrait"
                    onChange={(src) => updateProfile({ awardImage: src })}
                  />
                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Légende discrète sur la photo
                    </label>
                    <input
                      type="text"
                      value={draft.general.profile.awardCaption}
                      onChange={(e) =>
                        updateProfile({ awardCaption: e.target.value })
                      }
                      className="ada-warm-input text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ── TAB 3: PROJETS ──────────────────────────────────────────── */}
            {activeTab === 'projets' && (
              <ProjectsEditor
                value={draft.projects}
                onChange={(projects) =>
                  setDraft((prev) => ({ ...prev, projects }))
                }
              />
            )}

            {/* ── TAB 4: EXPÉRIENCES ──────────────────────────────────────── */}
            {activeTab === 'experiences' && (
              <ExperiencesEditor
                value={draft.experiences}
                onChange={(experiences) =>
                  setDraft((prev) => ({ ...prev, experiences }))
                }
              />
            )}

            {/* ── TAB 5: COMPÉTENCES ──────────────────────────────────────── */}
            {activeTab === 'competences' && (
              <SkillsEditor
                value={draft.skills}
                onChange={(skills) => setDraft((prev) => ({ ...prev, skills }))}
              />
            )}

            {/* ── TAB 6: FORMATIONS ───────────────────────────────────────── */}
            {activeTab === 'formations' && (
              <FormationsEditor
                value={draft.formations}
                onChange={(formations) =>
                  setDraft((prev) => ({ ...prev, formations }))
                }
              />
            )}

            {/* ── TAB 7: AVIS ─────────────────────────────────────────────── */}
            {activeTab === 'avis' && (
              <TestimonialsEditor
                value={draft.testimonials}
                onChange={(testimonials) =>
                  setDraft((prev) => ({ ...prev, testimonials }))
                }
              />
            )}

            {/* ── TAB 8: LIVRE BLANC & CONTACTS ───────────────────────────── */}
            {activeTab === 'livreblanc' && (
              <div className="space-y-6">
                {/* Editable Livre Blanc Content */}
                <div className="ada-warm-card p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-terracotta">
                      Contenu de la section Livre Blanc
                    </p>
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-brand-ink cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draft.general.livreBlanc.showBanner}
                        onChange={(e) =>
                          updateLivreBlanc({ showBanner: e.target.checked })
                        }
                        className="accent-[#B85032] w-4 h-4"
                      />
                      <span>Afficher le pop-up discret en bas à droite</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Introduction
                    </label>
                    <textarea
                      rows={3}
                      value={draft.general.livreBlanc.intro}
                      onChange={(e) =>
                        updateLivreBlanc({ intro: e.target.value })
                      }
                      className="ada-warm-input text-sm resize-y"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-brand-stone mb-1">
                      Les 4 points clés (1 point par ligne)
                    </label>
                    <textarea
                      rows={5}
                      value={draft.general.livreBlanc.highlights.join('\n')}
                      onChange={(e) =>
                        updateLivreBlanc({
                          highlights: e.target.value
                            .split('\n')
                            .map((h) => h.trim())
                            .filter(Boolean),
                        })
                      }
                      className="ada-warm-input text-sm resize-y"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Texte du bouton CTA
                      </label>
                      <input
                        type="text"
                        value={draft.general.livreBlanc.ctaLabel}
                        onChange={(e) =>
                          updateLivreBlanc({ ctaLabel: e.target.value })
                        }
                        className="ada-warm-input text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-brand-stone mb-1">
                        Lien du PDF Livre Blanc
                      </label>
                      <input
                        type="text"
                        value={draft.general.livreBlanc.pdfUrl}
                        onChange={(e) =>
                          updateLivreBlanc({ pdfUrl: e.target.value })
                        }
                        className="ada-warm-input text-sm"
                      />
                    </div>
                  </div>

                  <ImageField
                    label="Photo de couverture du Livre Blanc"
                    value={draft.general.livreBlanc.coverImage}
                    defaultValue={
                      defaultPortfolioContent.general.livreBlanc.coverImage
                    }
                    previewAspect="landscape"
                    onChange={(src) => updateLivreBlanc({ coverImage: src })}
                  />
                </div>

                {/* Existing Leads Table + CSV Export */}
                <div className="ada-warm-card overflow-hidden">
                  <div className="px-6 py-4 border-b border-brand-border bg-brand-sand/60 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-heading text-lg font-semibold text-brand-ink">
                        Contacts collectés ({leads.length})
                      </h2>
                      <p className="text-xs text-brand-muted">
                        Personnes ayant téléchargé votre Livre Blanc
                      </p>
                    </div>
                    {leads.length > 0 && (
                      <button
                        type="button"
                        onClick={handleExportLeadsCsv}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-brand-ink hover:bg-brand-terracotta text-brand-cream text-xs font-medium transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Exporter en CSV (Excel)</span>
                      </button>
                    )}
                  </div>

                  {leadsError && (
                    <div className="p-4 bg-brand-terracotta-soft text-xs text-brand-terracotta-dark">
                      {leadsError}
                    </div>
                  )}

                  <div className="overflow-x-auto">
                    {isLoadingLeads ? (
                      <div className="py-14 flex flex-col items-center justify-center text-brand-muted">
                        <Loader2 className="w-6 h-6 animate-spin mb-2 text-brand-terracotta" />
                        <p className="text-xs">Chargement des contacts...</p>
                      </div>
                    ) : !isFirebaseConfigured ? (
                      <div className="py-12 px-6 text-center text-brand-muted text-sm">
                        Les contacts collectés apparaissent ici automatiquement sur votre site en ligne connecté à Firebase.
                      </div>
                    ) : leads.length === 0 ? (
                      <div className="py-12 text-center text-brand-muted text-sm">
                        Aucun téléchargement enregistré pour le moment.
                      </div>
                    ) : (
                      <table className="w-full text-left text-sm text-brand-stone">
                        <thead className="text-xs bg-brand-sand/40 text-brand-muted border-b border-brand-border">
                          <tr>
                            <th className="px-6 py-3 font-medium">Nom &amp; Prénom</th>
                            <th className="px-6 py-3 font-medium">Email</th>
                            <th className="px-6 py-3 font-medium text-right">Date</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-border">
                          {leads.map((lead) => {
                            const date = lead.createdAt
                              ? new Date(lead.createdAt.seconds * 1000)
                              : new Date();
                            return (
                              <tr
                                key={lead.id}
                                className="hover:bg-brand-sand/40 transition-colors"
                              >
                                <td className="px-6 py-3.5 text-brand-ink font-medium">
                                  {lead.firstName} {lead.lastName}
                                </td>
                                <td className="px-6 py-3.5 text-brand-terracotta underline underline-offset-4">
                                  <a href={`mailto:${lead.email}`}>{lead.email}</a>
                                </td>
                                <td className="px-6 py-3.5 text-right text-brand-muted text-xs">
                                  {date.toLocaleDateString('fr-FR', {
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  })}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>
              </div>
            )}
            {/* ── TAB 9: MESSAGES REÇUS ───────────────────────────────────── */}
            {activeTab === 'messages' && (
              <div className="space-y-4">
                <div className="ada-warm-card overflow-hidden">
                  <div className="px-6 py-4 border-b border-brand-border bg-brand-sand/60">
                    <h2 className="font-heading text-lg font-semibold text-brand-ink">
                      Messages du formulaire de contact ({messages.length})
                    </h2>
                    <p className="text-xs text-brand-muted">
                      Envoyés directement sur votre e-mail via Web3Forms et archivés ici dès que Firebase est actif.
                    </p>
                  </div>

                  {isLoadingMessages ? (
                    <div className="py-14 flex flex-col items-center justify-center text-brand-muted">
                      <Loader2 className="w-6 h-6 animate-spin mb-2 text-brand-terracotta" />
                      <p className="text-xs">Chargement des messages...</p>
                    </div>
                  ) : !isFirebaseConfigured ? (
                    <div className="py-12 px-6 text-center text-brand-muted text-sm">
                      Vos messages archivés apparaissent ici automatiquement sur votre site en ligne connecté à Firebase.
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="py-12 px-6 text-center text-brand-muted text-sm">
                      Aucun message archivé pour le moment. Les messages envoyés arrivent également directement dans votre boîte mail.
                    </div>
                  ) : (
                    <div className="divide-y divide-brand-border">
                      {messages.map((msg) => {
                        const date = msg.createdAt
                          ? new Date(msg.createdAt.seconds * 1000)
                          : new Date();
                        return (
                          <div key={msg.id} className="p-5 sm:p-6 space-y-3">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="font-heading text-base font-semibold text-brand-ink">
                                    {msg.name}
                                  </p>
                                  <span className="px-2.5 py-0.5 rounded-full bg-brand-terracotta-soft text-brand-terracotta-dark text-[11px] font-medium">
                                    {msg.subject}
                                  </span>
                                </div>
                                <a
                                  href={`mailto:${msg.email}`}
                                  className="text-xs text-brand-terracotta hover:underline underline-offset-4"
                                >
                                  {msg.email}
                                </a>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-xs text-brand-muted">
                                  {date.toLocaleDateString('fr-FR', {
                                    day: 'numeric',
                                    month: 'short',
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  })}
                                </span>
                                <a
                                  href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-ink hover:bg-brand-terracotta text-brand-cream text-xs font-medium transition-colors no-underline"
                                >
                                  <Mail className="w-3.5 h-3.5" />
                                  <span>Répondre</span>
                                </a>
                              </div>
                            </div>
                            <p className="text-sm text-brand-stone leading-relaxed whitespace-pre-line bg-brand-cream p-4 rounded-[8px] border border-brand-border">
                              {msg.message}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Floating Bottom Publish Bar */}
      {isDirty && (
        <div className="fixed bottom-4 inset-x-4 z-50 pointer-events-none">
          <div className="pointer-events-auto max-w-[760px] mx-auto rounded-full bg-brand-ink text-brand-cream px-5 py-3 shadow-2xl border border-white/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-terracotta animate-pulse shrink-0" />
              <span className="font-medium">Modifications non publiées</span>
              {estimatedDocKb > 700 && (
                <span className="text-[11px] text-[#E89B7E]">
                  ({estimatedDocKb} / 950 Ko)
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCancelChanges}
                disabled={isSaving}
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-brand-cream text-xs font-medium transition-colors"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handlePublish}
                disabled={isSaving}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-brand-terracotta hover:bg-brand-terracotta-dark text-brand-cream text-xs font-semibold transition-colors disabled:opacity-60"
              >
                {isSaving ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Save className="w-3.5 h-3.5" />
                )}
                <span>
                  {isSaving ? 'Publication...' : 'Publier les modifications'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Saved Indicator when clean */}
      {!isDirty && (
        <div className="fixed bottom-4 right-5 z-40 hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-paper/90 border border-brand-border text-[11px] text-brand-muted shadow-sm">
          <Check className="w-3.5 h-3.5 text-emerald-700" />
          <span>Tout est à jour</span>
        </div>
      )}
    </div>
  );
}
