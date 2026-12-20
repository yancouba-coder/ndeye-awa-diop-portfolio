import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Linkedin, Mail } from 'lucide-react';
import { usePortfolioContent } from '../context/PortfolioContentContext';

gsap.registerPlugin(ScrollTrigger);

const Profile = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const { content } = usePortfolioContent();
  const { profile, contact } = content.general;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.stat-bar-card', {
        y: 14,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-10 sm:py-14 bg-brand-cream border-b border-brand-border"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-6">
        {/* 4 Tight, Balanced Stat Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {profile.stats.map((stat, idx) => (
            <div
              key={`${stat.label}-${idx}`}
              className="stat-bar-card relative ada-warm-card p-5 pl-6 overflow-hidden flex flex-col justify-between gap-2.5"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-1"
                style={{ backgroundColor: stat.barColor }}
              />
              <p className="font-heading text-3xl sm:text-4xl font-semibold text-brand-ink leading-none">
                {stat.value}
              </p>
              <p className="text-[13px] sm:text-sm text-brand-stone leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Clean Bio Card — Centered Title, No Availability Badge, No CV/Livre Blanc Buttons */}
        <div className="ada-warm-card p-6 sm:p-9 lg:p-10">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-brand-ink leading-snug">
              {profile.title}
            </h2>

            <div className="text-brand-stone text-sm sm:text-[15px] leading-relaxed space-y-3">
              <p className="text-brand-ink/90 text-[15px] sm:text-base leading-relaxed whitespace-pre-line">
                {profile.leadParagraph}
              </p>
              {isExpanded && profile.expandedParagraph && (
                <p className="whitespace-pre-line">{profile.expandedParagraph}</p>
              )}
              {profile.expandedParagraph && (
                <div>
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="text-brand-terracotta font-medium text-sm hover:underline underline-offset-4"
                  >
                    {isExpanded ? 'Voir moins' : 'Voir plus...'}
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              {contact.linkedinUrl && (
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-sand text-brand-ink text-xs font-medium border border-brand-border hover:border-brand-terracotta hover:text-brand-terracotta transition-colors no-underline"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-sand text-brand-ink text-xs font-medium border border-brand-border hover:border-brand-terracotta hover:text-brand-terracotta transition-colors no-underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{contact.email}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
