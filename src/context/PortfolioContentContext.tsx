import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  defaultPortfolioContent,
  type PortfolioContent,
  type PortfolioSectionKey,
} from '../data/defaultPortfolioContent';

const LOCAL_STORAGE_KEY = 'awa_portfolio_cms_v2';
const LOCAL_STORAGE_CV_KEY = 'awa_portfolio_cms_cv_v2';
const FIRESTORE_COLLECTION = 'portfolio_content';

const SECTION_KEYS: PortfolioSectionKey[] = [
  'general',
  'cvFile',
  'projects',
  'experiences',
  'skills',
  'formations',
  'testimonials',
];

function deepMergeGeneral(
  defaults: PortfolioContent['general'],
  override?: Partial<PortfolioContent['general']>
): PortfolioContent['general'] {
  if (!override) return defaults;
  return {
    ...defaults,
    ...override,
    hero: { ...defaults.hero, ...(override.hero || {}) },
    profile: { ...defaults.profile, ...(override.profile || {}) },
    livreBlanc: { ...defaults.livreBlanc, ...(override.livreBlanc || {}) },
    contact: { ...defaults.contact, ...(override.contact || {}) },
  };
}

function mergeContent(
  overrides: Partial<PortfolioContent>
): PortfolioContent {
  return {
    general: deepMergeGeneral(defaultPortfolioContent.general, overrides.general),
    cvFile:
      overrides.cvFile !== undefined
        ? overrides.cvFile
        : defaultPortfolioContent.cvFile,
    projects: overrides.projects
      ? {
          enterpriseHeader: {
            ...defaultPortfolioContent.projects.enterpriseHeader,
            ...(overrides.projects.enterpriseHeader || {}),
          },
          webHeader: {
            ...defaultPortfolioContent.projects.webHeader,
            ...(overrides.projects.webHeader || {}),
          },
          items: Array.isArray(overrides.projects.items)
            ? overrides.projects.items
            : defaultPortfolioContent.projects.items,
        }
      : defaultPortfolioContent.projects,
    experiences: Array.isArray(overrides.experiences)
      ? overrides.experiences
      : defaultPortfolioContent.experiences,
    skills: overrides.skills
      ? {
          subtitle:
            overrides.skills.subtitle ?? defaultPortfolioContent.skills.subtitle,
          items: Array.isArray(overrides.skills.items)
            ? overrides.skills.items
            : defaultPortfolioContent.skills.items,
        }
      : defaultPortfolioContent.skills,
    formations: overrides.formations
      ? {
          subtitle:
            overrides.formations.subtitle ??
            defaultPortfolioContent.formations.subtitle,
          items: Array.isArray(overrides.formations.items)
            ? overrides.formations.items
            : defaultPortfolioContent.formations.items,
        }
      : defaultPortfolioContent.formations,
    testimonials: overrides.testimonials
      ? {
          subtitle:
            overrides.testimonials.subtitle ??
            defaultPortfolioContent.testimonials.subtitle,
          items: Array.isArray(overrides.testimonials.items)
            ? overrides.testimonials.items
            : defaultPortfolioContent.testimonials.items,
        }
      : defaultPortfolioContent.testimonials,
  };
}

function readLocalOverrides(): Partial<PortfolioContent> {
  const result: Partial<PortfolioContent> = {};
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      Object.assign(result, JSON.parse(raw) as Partial<PortfolioContent>);
    }
  } catch {
    // Ignore malformed cache
  }
  try {
    const rawCv = localStorage.getItem(LOCAL_STORAGE_CV_KEY);
    if (rawCv) {
      result.cvFile = JSON.parse(rawCv);
    }
  } catch {
    // Ignore malformed CV cache
  }
  return result;
}

function writeLocalOverrides(overrides: Partial<PortfolioContent>): boolean {
  const { cvFile, ...rest } = overrides;
  let ok = true;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(rest));
  } catch (err) {
    console.warn('[CMS] Stockage local saturé pour le contenu :', err);
    ok = false;
  }

  try {
    if (cvFile) {
      localStorage.setItem(LOCAL_STORAGE_CV_KEY, JSON.stringify(cvFile));
    } else if (cvFile === null) {
      localStorage.removeItem(LOCAL_STORAGE_CV_KEY);
    }
  } catch (err) {
    console.warn('[CMS] Stockage local saturé pour le CV :', err);
    ok = false;
  }
  return ok;
}

export interface SaveResult {
  ok: boolean;
  mode: 'firebase' | 'local';
  warning?: string;
}

interface PortfolioContentContextValue {
  content: PortfolioContent;
  isSyncing: boolean;
  isFirebaseConfigured: boolean;
  firebaseWriteWarning: string | null;
  saveSection: <K extends PortfolioSectionKey>(
    key: K,
    data: PortfolioContent[K]
  ) => Promise<SaveResult>;
  resetSection: (key: PortfolioSectionKey) => Promise<SaveResult>;
  importFullContent: (data: Partial<PortfolioContent>) => Promise<SaveResult>;
  refreshFromRemote: () => Promise<void>;
}

const PortfolioContentContext = createContext<PortfolioContentContextValue>({
  content: defaultPortfolioContent,
  isSyncing: false,
  isFirebaseConfigured: Boolean(db),
  firebaseWriteWarning: null,
  saveSection: async () => ({ ok: true, mode: 'local' }),
  resetSection: async () => ({ ok: true, mode: 'local' }),
  importFullContent: async () => ({ ok: true, mode: 'local' }),
  refreshFromRemote: async () => {},
});

export function PortfolioContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<PortfolioContent>(() =>
    mergeContent(readLocalOverrides())
  );
  const [isSyncing, setIsSyncing] = useState<boolean>(Boolean(db));
  const [firebaseWriteWarning, setFirebaseWriteWarning] = useState<string | null>(
    null
  );

  const refreshFromRemote = useCallback(async () => {
    if (!db) {
      setIsSyncing(false);
      return;
    }

    setIsSyncing(true);
    try {
      const snapshot = await getDocs(collection(db, FIRESTORE_COLLECTION));
      const remoteOverrides: Partial<PortfolioContent> = {};
      snapshot.forEach((docSnap) => {
        const key = docSnap.id as PortfolioSectionKey;
        if (SECTION_KEYS.includes(key)) {
          const payload = docSnap.data()?.data;
          if (payload !== undefined) {
            (remoteOverrides as Record<string, unknown>)[key] = payload;
          }
        }
      });

      if (Object.keys(remoteOverrides).length > 0) {
        const merged = mergeContent(remoteOverrides);
        setContent(merged);
        writeLocalOverrides(remoteOverrides);
      }
      setFirebaseWriteWarning(null);
    } catch (err) {
      console.warn('[CMS] Lecture Firebase ignorée, utilisation du contenu local :', err);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    refreshFromRemote();
  }, [refreshFromRemote]);

  // Instant cross-tab sync (e.g. editing in /admin and previewing / in another tab)
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === LOCAL_STORAGE_KEY || e.key === LOCAL_STORAGE_CV_KEY) {
        setContent(mergeContent(readLocalOverrides()));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const saveSection = useCallback(
    async <K extends PortfolioSectionKey>(
      key: K,
      data: PortfolioContent[K]
    ): Promise<SaveResult> => {
      const nextOverrides: Partial<PortfolioContent> = {
        ...readLocalOverrides(),
        [key]: data,
      };

      const localSaved = writeLocalOverrides(nextOverrides);
      setContent((prev) => mergeContent({ ...prev, [key]: data }));

      if (!db) {
        return {
          ok: localSaved,
          mode: 'local',
          warning: localSaved
            ? 'Enregistré en mode aperçu local (Firebase sera automatiquement utilisé sur le site en ligne).'
            : 'Le stockage local du navigateur est plein : cliquez sur « Sauvegarde » pour conserver vos modifications.',
        };
      }

      try {
        await setDoc(doc(db, FIRESTORE_COLLECTION, key), {
          data,
          updatedAt: serverTimestamp(),
        });
        setFirebaseWriteWarning(null);
        return { ok: true, mode: 'firebase' };
      } catch (err) {
        const msg =
          err instanceof Error && err.message.toLowerCase().includes('permission')
            ? 'Sauvegardé sur cet appareil, mais Firebase a bloqué l’écriture (règles Firestore à autoriser pour la collection portfolio_content).'
            : 'Sauvegardé en local, erreur de synchronisation Firebase.';
        console.error('[CMS] Erreur écriture Firebase :', err);
        setFirebaseWriteWarning(msg);
        return { ok: false, mode: 'local', warning: msg };
      }
    },
    []
  );

  const resetSection = useCallback(
    async (key: PortfolioSectionKey): Promise<SaveResult> => {
      const overrides = readLocalOverrides();
      delete overrides[key];
      writeLocalOverrides(overrides);
      setContent((prev) => ({
        ...prev,
        [key]: defaultPortfolioContent[key],
      }));

      if (!db) {
        return { ok: true, mode: 'local' };
      }

      try {
        await deleteDoc(doc(db, FIRESTORE_COLLECTION, key));
        return { ok: true, mode: 'firebase' };
      } catch (err) {
        console.warn('[CMS] Erreur suppression Firebase :', err);
        return {
          ok: false,
          mode: 'local',
          warning: 'Réinitialisé en local, vérifiez les règles Firestore.',
        };
      }
    },
    []
  );

  const importFullContent = useCallback(
    async (imported: Partial<PortfolioContent>): Promise<SaveResult> => {
      const merged = mergeContent(imported);
      const localSaved = writeLocalOverrides(merged);
      setContent(merged);

      if (!db) {
        return {
          ok: localSaved,
          mode: 'local',
          warning: localSaved
            ? undefined
            : 'Le stockage local du navigateur est plein.',
        };
      }

      try {
        await Promise.all(
          SECTION_KEYS.map((key) =>
            setDoc(doc(db!, FIRESTORE_COLLECTION, key), {
              data: merged[key],
              updatedAt: serverTimestamp(),
            })
          )
        );
        return { ok: true, mode: 'firebase' };
      } catch (err) {
        console.error('[CMS] Erreur import Firebase :', err);
        return {
          ok: false,
          mode: 'local',
          warning: 'Importé en local, mais Firebase a refusé l’écriture.',
        };
      }
    },
    []
  );

  return (
    <PortfolioContentContext.Provider
      value={{
        content,
        isSyncing,
        isFirebaseConfigured: Boolean(db),
        firebaseWriteWarning,
        saveSection,
        resetSection,
        importFullContent,
        refreshFromRemote,
      }}
    >
      {children}
    </PortfolioContentContext.Provider>
  );
}

export function usePortfolioContent() {
  return useContext(PortfolioContentContext);
}
