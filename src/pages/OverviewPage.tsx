import { useState } from 'react';
import { ArrowRight, ExternalLink, Server } from 'lucide-react';
import {
  FOCUS_DOMAINS,
  OVERVIEW_HIGHLIGHTS,
  PROFILE,
  ROLE_CASE_STUDIES,
  type CapabilityFilter,
  type PageId,
  type RoleFilter,
} from '../data/profileData';

interface OverviewPageProps {
  onNavigate: (page: PageId) => void;
  onOpenRole: (role: Exclude<RoleFilter, 'all'>) => void;
  onOpenDomain: (domain: Exclude<CapabilityFilter, 'all'>) => void;
}

export function OverviewPage({
  onNavigate,
  onOpenRole,
  onOpenDomain,
}: OverviewPageProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pb-10 sm:pb-12 border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="lg:col-span-6 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[12px] text-light-primary dark:text-dark-primary tracking-wide">
              01. Profile · {PROFILE.location}
            </span>
            <h1 className="font-display text-[36px] sm:text-[48px] leading-[1.08] tracking-[-0.015em] font-semibold text-light-on-surface dark:text-dark-on-surface headline-balance">
              Backend architecture built for resilience and scale.
            </h1>
            <p className="text-[16px] leading-[1.65] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-[54ch]">
              {PROFILE.name} is a Senior Backend Software Engineer specializing in .NET 8/10 microservices, distributed integration hubs, and event-driven AWS systems across enterprise telecom and global tax platforms.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('experience')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[14px] font-medium bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded-[6px] hover:bg-light-primary-container dark:hover:opacity-90 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary dark:focus-visible:ring-offset-dark-surface"
            >
              <span>Explore Experience</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-[14px] font-medium text-light-secondary dark:text-dark-secondary hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary rounded-[4px] py-1"
            >
              Contact &amp; Availability
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 flex">
          <div className="w-full min-h-[260px] lg:min-h-[340px] rounded-[6px] overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container relative">
            {imageError ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 text-center bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-variant/50 dark:from-dark-surface-container-low dark:via-dark-surface-container dark:to-dark-surface-variant/40">
                <Server
                  className="w-8 h-8 text-light-primary dark:text-dark-primary"
                  aria-hidden="true"
                />
                <span className="font-display text-[22px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Distributed Systems &amp; AWS
                </span>
                <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  .NET 8 · AWS Fargate · Lambda · Polly
                </span>
              </div>
            ) : (
              <img
                src={PROFILE.heroImage}
                alt="Architectural scale model illustrating a central middleware hub connecting modular distributed systems"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover block"
              />
            )}
          </div>
        </div>
      </section>

      <section
        aria-label="Key career metrics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 sm:pb-12 border-b border-light-outline-variant dark:border-dark-outline-variant"
      >
        {OVERVIEW_HIGHLIGHTS.map((item) => (
          <div key={item.value} className="flex flex-col gap-1.5">
            <span
              className={`font-display text-[34px] leading-none font-semibold tabular-nums ${
                item.tone === 'primary'
                  ? 'text-light-primary dark:text-dark-primary'
                  : 'text-light-secondary dark:text-dark-secondary'
              }`}
            >
              {item.value}
            </span>
            <p className="text-[14px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {item.label}
            </p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-6 pb-10 sm:pb-12 border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[12px] text-light-secondary dark:text-dark-secondary tracking-wide">
              Selected Experience
            </span>
            <h2 className="font-display text-[28px] sm:text-[32px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Career &amp; Production Systems
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('experience')}
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-light-primary dark:text-dark-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View all case studies & experience</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-y border-light-outline-variant dark:border-dark-outline-variant">
          {ROLE_CASE_STUDIES.map((role) => (
            <button
              key={role.id}
              type="button"
              onClick={() => onOpenRole(role.id)}
              className="group w-full text-left py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-light-surface-container-low/70 dark:hover:bg-dark-surface-container-low/70 transition-colors duration-150 px-2 -mx-2 rounded-[4px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              <div className="flex flex-col gap-1.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  <span
                    className={
                      role.id === 'accenture'
                        ? 'text-light-primary dark:text-dark-primary font-medium'
                        : 'text-light-secondary dark:text-dark-secondary font-medium'
                    }
                  >
                    {role.statusLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{role.period}</span>
                </div>
                <h3 className="font-display text-[24px] leading-snug font-semibold text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors">
                  {role.company} — {role.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {role.summary}
                </p>
              </div>

              <div className="flex flex-col lg:items-end gap-2 shrink-0">
                <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {role.technologies.slice(0, 3).join(' · ')}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-light-primary dark:text-dark-primary">
                  <span>Read case study & experience</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[12px] text-light-primary dark:text-dark-primary tracking-wide">
              Core Domains
            </span>
            <h2 className="font-display text-[28px] sm:text-[32px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Engineering Focus
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('stack')}
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-light-secondary dark:text-dark-secondary hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open full stack &amp; blueprints</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {FOCUS_DOMAINS.map((domain) => (
            <button
              key={domain.filter}
              type="button"
              onClick={() => onOpenDomain(domain.filter)}
              className="group h-full text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary rounded-[6px] p-6 flex flex-col justify-between gap-5 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              <div className="flex flex-col gap-2">
                <h3 className="text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors">
                  {domain.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {domain.summary}
                </p>
              </div>
              <span className="font-mono text-[12px] text-light-secondary dark:text-dark-secondary pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
                {domain.highlights}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-[6px] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5 max-w-2xl">
          <h2 className="font-display text-[26px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            Education &amp; Direct Links
          </h2>
          <p className="text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {PROFILE.education.institution} · {PROFILE.education.degree} ·{' '}
            <span className="font-mono text-[13px] text-light-secondary dark:text-dark-secondary tabular-nums">
              {PROFILE.education.cgpa} · {PROFILE.education.period}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <a
            href={PROFILE.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors whitespace-nowrap"
          >
            <span>LinkedIn</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.gitHubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors whitespace-nowrap"
          >
            <span>GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary rounded-[6px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Send a message</span>
          </button>
        </div>
      </section>
    </div>
  );
}
