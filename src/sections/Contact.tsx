import { useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle,
  Download,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { toast } from 'sonner';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { openOrDownloadPdf } from '../lib/pdfUtils';

const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || '71d9be90-daa7-41f4-8a7d-f6dfee5916f9';

const Contact = () => {
  const { content } = usePortfolioContent();
  const { contact, cvUrl, brandWordmark } = content.general;
  const activeCvSrc = content.cvFile?.dataUrl || cvUrl;
  const activeCvName = content.cvFile?.fileName || 'Cv Awa Diop.pdf';

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.botcheck) return; // Honeypot anti-spam

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim() || 'Message depuis le portfolio';
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      toast.error('Merci de remplir tous les champs obligatoires.');
      return;
    }

    setIsSubmitting(true);

    // 1. Best-effort backup in Firebase Firestore (never blocks email delivery)
    const firestorePromise = db
      ? addDoc(collection(db, 'messages'), {
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          createdAt: serverTimestamp(),
        }).catch((err) => {
          console.warn('[Contact] Sauvegarde Firestore ignorée :', err);
          return null;
        })
      : Promise.resolve(null);

    // 2. Primary email delivery via Web3Forms with strict 12s timeout
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: 'Portfolio Awa Diop (awadiop.com)',
          subject: `[Portfolio] ${trimmedSubject} — ${trimmedName}`,
          name: trimmedName,
          email: trimmedEmail,
          replyto: trimmedEmail,
          sujet: trimmedSubject,
          message: trimmedMessage,
          botcheck: '',
        }),
      });

      const result = await response.json().catch(() => ({ success: false }));
      await firestorePromise;

      if (response.ok && result.success) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '', botcheck: '' });
        toast.success('Message envoyé avec succès ! Je vous répondrai sous 24h.');
      } else {
        throw new Error(result.message || "Erreur lors de l'envoi");
      }
    } catch (error) {
      console.error('Contact Form Error:', error);
      toast.error(
        'L’envoi a échoué. Vous pouvez m’écrire directement à ' +
          (contact.email || 'nad82467@gmail.com') +
          '.'
      );
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section className="pt-10 pb-8 sm:pt-16 sm:pb-10 bg-brand-sand/65">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-6 sm:space-y-8">
        {/* Clean Left-Aligned Single-Line Header */}
        <div className="space-y-1.5">
          <div className="editorial-kicker">
            <span className="w-8 h-[2px] bg-brand-terracotta rounded-full" />
            <span>{contact.kicker}</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-[40px] font-semibold text-brand-ink leading-tight">
            {contact.titlePrefix}{' '}
            <span className="text-brand-terracotta">{contact.titleHighlight}</span>
          </h2>
          <p className="text-brand-stone text-xs sm:text-base">{contact.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-5 sm:gap-8 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-3 sm:space-y-4">
            {/* Availability card with 4px left Terracotta bar */}
            {contact.availabilityTitle && (
              <div className="relative ada-warm-card p-4 pl-5 sm:p-6 sm:pl-7 overflow-hidden">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-brand-terracotta"
                />
                <p className="font-heading text-base sm:text-lg font-semibold text-brand-ink">
                  {contact.availabilityTitle}
                </p>
                {contact.availabilitySubtitle && (
                  <p className="text-brand-stone text-xs sm:text-sm mt-1">
                    {contact.availabilitySubtitle}
                  </p>
                )}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-1 gap-2.5 sm:gap-3">
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="col-span-2 sm:col-span-1 ada-warm-card ada-warm-card-hover p-3.5 sm:p-4 flex items-center gap-3 sm:gap-4 group no-underline"
                >
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-[8px] bg-brand-terracotta-soft flex items-center justify-center text-brand-terracotta group-hover:bg-brand-terracotta group-hover:text-brand-cream transition-colors shrink-0">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] sm:text-xs text-brand-muted">Email</p>
                    <p className="text-brand-ink font-medium text-xs sm:text-base truncate">
                      {contact.email}
                    </p>
                  </div>
                </a>
              )}

              {contact.phone && (
                <a
                  href={`tel:${contact.phoneHref || contact.phone.replace(/\s+/g, '')}`}
                  className="ada-warm-card ada-warm-card-hover p-3 sm:p-4 flex items-center gap-2.5 sm:gap-4 group no-underline"
                >
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-[8px] bg-brand-terracotta-soft flex items-center justify-center text-brand-terracotta group-hover:bg-brand-terracotta group-hover:text-brand-cream transition-colors shrink-0">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] sm:text-xs text-brand-muted">Téléphone</p>
                    <p className="text-brand-ink font-medium text-xs sm:text-base truncate">
                      {contact.phone}
                    </p>
                  </div>
                </a>
              )}

              {contact.linkedinUrl && (
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ada-warm-card ada-warm-card-hover p-3 sm:p-4 flex items-center gap-2.5 sm:gap-4 group no-underline"
                >
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-[8px] bg-brand-terracotta-soft flex items-center justify-center text-brand-terracotta group-hover:bg-brand-terracotta group-hover:text-brand-cream transition-colors shrink-0">
                    <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] sm:text-xs text-brand-muted">LinkedIn</p>
                    <p className="text-brand-ink font-medium text-xs sm:text-base truncate">
                      {contact.linkedinLabel || 'LinkedIn'}
                    </p>
                  </div>
                </a>
              )}
            </div>

            {activeCvSrc && (
              <button
                type="button"
                onClick={() => openOrDownloadPdf(activeCvSrc, activeCvName)}
                className="btn-outline w-full"
              >
                <Download className="w-4 h-4" />
                <span>Télécharger mon CV (PDF)</span>
              </button>
            )}
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="ada-warm-card p-6 sm:p-9">
              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-brand-terracotta-soft flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-brand-terracotta" />
                  </div>
                  <h3 className="font-heading text-2xl font-semibold text-brand-ink">
                    Message envoyé !
                  </h3>
                  <p className="text-brand-stone text-sm">
                    Merci pour votre message. Je vous répondrai dans les plus brefs délais.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        subject: '',
                        message: '',
                        botcheck: '',
                      });
                    }}
                    className="text-brand-terracotta text-sm font-semibold hover:underline underline-offset-4"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" name="contact">
                  {/* Invisible anti-spam honeypot */}
                  <input
                    type="text"
                    name="botcheck"
                    value={formData.botcheck}
                    onChange={handleChange}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-brand-stone mb-1.5">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="ada-warm-input"
                        placeholder="Jean Dupont"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-brand-stone mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="ada-warm-input"
                        placeholder="jean@exemple.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-medium text-brand-stone mb-1.5">
                      Sujet *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="ada-warm-input"
                    >
                      <option value="">Sélectionnez un sujet</option>
                      <option value="Opportunité CDI / CDD">Opportunité CDI / CDD</option>
                      <option value="Projet de communication">Projet de communication</option>
                      <option value="Collaboration">Collaboration</option>
                      <option value="Consulting">Consulting</option>
                      <option value="Autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-brand-stone mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="ada-warm-input resize-none"
                      placeholder="Décrivez votre projet..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-ada-terracotta justify-center py-3 disabled:opacity-60 disabled:cursor-not-allowed group"
                  >
                    {isSubmitting ? (
                      <span>Envoi en cours…</span>
                    ) : (
                      <>
                        <span>Envoyer le message</span>
                        <span className="w-7 h-7 rounded-full bg-brand-ink text-brand-cream flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Clean Compact Footer */}
        <footer className="pt-6 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-heading text-lg font-semibold text-brand-ink">
            {brandWordmark}
            <span className="text-brand-terracotta">.</span>
          </p>
          <p className="text-brand-muted text-xs">
            {contact.footerCopyright}
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 rounded-full bg-brand-ink text-brand-cream hover:bg-brand-terracotta flex items-center justify-center transition-colors"
            aria-label="Retour en haut"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
