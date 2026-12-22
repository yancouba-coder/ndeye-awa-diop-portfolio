import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle,
  Download,
  Lock,
  Mail,
  User,
  X,
} from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { resolveAssetSrc } from '../data/defaultPortfolioContent';

const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || '71d9be90-daa7-41f4-8a7d-f6dfee5916f9';

interface LivreBlancModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LivreBlancModal = ({ isOpen, onClose }: LivreBlancModalProps) => {
  const { content } = usePortfolioContent();
  const { pdfUrl } = content.general.livreBlanc;

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setStatus('idle');
      setErrorMsg('');
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === 'error') {
      setStatus('idle');
      setErrorMsg('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const firstName = formData.firstName.trim();
    const lastName = formData.lastName.trim();
    const email = formData.email.trim();

    if (!firstName || !lastName || !email) {
      setErrorMsg('Merci de renseigner votre prénom, votre nom et votre adresse e-mail.');
      setStatus('error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMsg('Veuillez saisir une adresse e-mail valide.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    // Capture the lead via BOTH Firebase Firestore and Web3Forms email notification
    // so an expired Firestore rule never blocks visitors from downloading the PDF.
    const firestoreTask = db
      ? addDoc(collection(db, 'downloads'), {
          firstName,
          lastName,
          email,
          createdAt: serverTimestamp(),
        })
          .then(() => true)
          .catch((err) => {
            console.warn('[Livre Blanc] Firestore bloqué ou indisponible :', err);
            return false;
          })
      : Promise.resolve(false);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 9000);

    const web3FormsTask = fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        from_name: 'Livre Blanc — Portfolio Awa Diop',
        subject: `[Livre Blanc] Nouveau téléchargement — ${firstName} ${lastName}`,
        name: `${firstName} ${lastName}`,
        email,
        replyto: email,
        message: `${firstName} ${lastName} (${email}) vient de télécharger votre Livre Blanc depuis www.awadiop.com.`,
        botcheck: '',
      }),
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({ success: false }));
        return Boolean(res.ok && data.success);
      })
      .catch((err) => {
        console.warn('[Livre Blanc] Notification Web3Forms ignorée :', err);
        return false;
      })
      .finally(() => window.clearTimeout(timeoutId));

    try {
      const [firestoreOk, emailOk] = await Promise.all([
        firestoreTask,
        web3FormsTask,
      ]);

      if (firestoreOk || emailOk || !db) {
        setStatus('success');
      } else {
        setErrorMsg(
          'Impossible de valider le formulaire pour le moment. Veuillez vérifier votre connexion et réessayer.'
        );
        setStatus('error');
      }
    } catch {
      setErrorMsg(
        'Une erreur temporaire est survenue. Veuillez réessayer dans quelques instants.'
      );
      setStatus('error');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-brand-espresso/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        className="relative w-full max-w-lg rounded-[8px] bg-brand-cream border border-brand-border overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1 bg-brand-terracotta" />

        <button
          id="livre-blanc-modal-close"
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full border border-brand-border bg-brand-paper flex items-center justify-center text-brand-stone hover:text-brand-ink hover:border-brand-terracotta transition-colors"
          aria-label="Fermer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-7 sm:p-8">
          {status === 'success' ? (
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 rounded-full bg-brand-terracotta-soft border border-brand-terracotta/25 flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8 text-brand-terracotta" />
              </div>
              <div className="space-y-2">
                <h3 className="font-heading text-2xl font-semibold text-brand-ink">
                  Merci {formData.firstName} !
                </h3>
                <p className="text-brand-stone text-sm leading-relaxed">
                  Votre demande a bien été enregistrée. Vous pouvez maintenant télécharger le livre blanc.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <a
                  href={pdfUrl || '/LIVRE BLANC - Ndeye Awa DIOP.pdf'}
                  download={
                    !pdfUrl || pdfUrl.startsWith('/')
                      ? 'LIVRE BLANC - Ndeye Awa DIOP.pdf'
                      : undefined
                  }
                  target={pdfUrl?.startsWith('http') ? '_blank' : undefined}
                  rel={pdfUrl?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="btn-primary py-3 px-6 text-sm no-underline"
                >
                  <Download className="w-4 h-4" />
                  <span>Télécharger le PDF</span>
                </a>
                <button onClick={onClose} className="btn-outline py-3 px-6 text-sm">
                  Fermer
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="pr-10 space-y-1">
                <h3 className="font-heading text-2xl font-semibold text-brand-ink">
                  Télécharger le livre blanc
                </h3>
                <p className="text-brand-muted text-xs">
                  Téléchargement immédiat · 100% gratuit
                </p>
              </div>

              <form
                id="livre-blanc-form"
                onSubmit={handleSubmit}
                className="space-y-4"
                noValidate
              >
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="lb-firstName"
                      className="block text-xs font-medium text-brand-stone mb-1.5"
                    >
                      Prénom *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
                      <input
                        type="text"
                        id="lb-firstName"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Marie"
                        className="ada-warm-input pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="lb-lastName"
                      className="block text-xs font-medium text-brand-stone mb-1.5"
                    >
                      Nom *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
                      <input
                        type="text"
                        id="lb-lastName"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Dupont"
                        className="ada-warm-input pl-10"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lb-email"
                    className="block text-xs font-medium text-brand-stone mb-1.5"
                  >
                    Adresse e-mail *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
                    <input
                      type="email"
                      id="lb-email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="marie@exemple.com"
                      className="ada-warm-input pl-10"
                    />
                  </div>
                </div>

                {status === 'error' && (
                  <p className="text-brand-terracotta-dark text-xs bg-brand-terracotta-soft border border-brand-terracotta/25 rounded-[4px] px-4 py-3">
                    {errorMsg || 'Une erreur est survenue. Veuillez réessayer.'}
                  </p>
                )}

                <button
                  id="livre-blanc-submit"
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <span>Envoi en cours…</span>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Télécharger le livre blanc</span>
                    </>
                  )}
                </button>

                <p className="text-center text-brand-muted text-xs flex items-center justify-center gap-1.5">
                  <Lock className="w-3 h-3" />
                  <span>Vos données sont confidentielles · Aucun spam</span>
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface LivreBlancProps {
  onOpenModal: () => void;
}

const LivreBlanc = ({ onOpenModal }: LivreBlancProps) => {
  const { content } = usePortfolioContent();
  const lb = content.general.livreBlanc;
  const coverSrc = resolveAssetSrc(lb.coverImage);

  return (
    <section id="livreblanc" className="py-10 sm:py-16 bg-brand-espresso text-brand-cream">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-6 sm:space-y-8">
        {/* Clean Left-Aligned Header */}
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#E89B7E]">
            <span className="w-8 h-[2px] bg-brand-terracotta rounded-full" />
            <span>{lb.kicker}</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-[40px] font-semibold text-brand-cream leading-tight">
            {lb.titlePrefix}{' '}
            <span className="text-[#E89B7E]">{lb.titleHighlight}</span>
          </h2>
          <p className="text-xs sm:text-base text-brand-cream/75 max-w-3xl leading-relaxed">
            {lb.intro}
          </p>
        </div>

        {/* Mobile: Book Cover FIRST -> 2x2 Highlights -> Cream CTA | Desktop: Highlights Left · Cover Center · CTA Right */}
        <div className="grid lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          {/* Book cover photography — FIRST on mobile, center on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div
              onClick={onOpenModal}
              className="group relative cursor-pointer h-full aspect-[4/3] lg:aspect-auto lg:min-h-[300px] rounded-[10px] sm:rounded-[8px] overflow-hidden border border-brand-cream/15"
            >
              {coverSrc && (
                <img
                  src={coverSrc}
                  alt="Livre Blanc par Ndeye Awa Diop"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              )}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                <span className="px-3 py-1 rounded-full bg-brand-terracotta text-brand-cream text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider">
                  Gratuit
                </span>
              </div>
            </div>
          </div>

          {/* 4 numbered pillars — SECOND on mobile in crisp 2x2 grid, Left column on desktop */}
          <div className="order-2 lg:order-1 lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3">
            {lb.highlights.map((point, i) => (
              <div
                key={i}
                className="rounded-[8px] border border-brand-cream/12 bg-white/[0.04] p-3 sm:p-4 flex flex-col lg:flex-row items-start gap-1.5 sm:gap-3"
              >
                <span className="font-heading font-semibold text-xs sm:text-sm text-[#E89B7E] shrink-0 lg:mt-0.5">
                  0{i + 1}
                </span>
                <p className="text-xs sm:text-sm text-brand-cream/85 leading-snug sm:leading-relaxed">
                  {point}
                </p>
              </div>
            ))}
          </div>

          {/* Warm Cream Conversion Card — THIRD */}
          <div className="order-3 lg:col-span-3">
            <div className="h-full rounded-[10px] sm:rounded-[8px] bg-brand-cream text-brand-ink p-5 sm:p-6 flex flex-col justify-between gap-5 sm:gap-6">
              <div className="space-y-2.5 sm:space-y-4">
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-brand-terracotta">
                  {lb.cardKicker}
                </p>
                <p className="font-heading text-3xl sm:text-4xl font-semibold text-brand-ink leading-none">
                  {lb.cardMetric}
                </p>
                <p className="text-xs sm:text-sm text-brand-stone leading-relaxed">
                  {lb.cardDescription}
                </p>
              </div>

              <button
                id="livre-blanc-section-cta"
                onClick={onOpenModal}
                className="w-full btn-ada-terracotta justify-between group"
              >
                <span>{lb.ctaLabel}</span>
                <span className="w-7 h-7 rounded-full bg-brand-ink text-brand-cream flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LivreBlanc;
