import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  ROLE_CASE_STUDIES,
  type BlueprintId,
  type RoleFilter,
} from '../data/profileData';

interface ExperiencePageProps {
  selectedRole: RoleFilter;
  onSelectRole: (role: RoleFilter) => void;
  onInspectBlueprint: (blueprintId: BlueprintId) => void;
}

const ROLE_TABS: Array<{ id: RoleFilter; label: string }> = [
  { id: 'all', label: 'All Roles (2)' },
  { id: 'accenture', label: 'Accenture · 2024–Present' },
  { id: 'ltimindtree', label: 'LTIMindtree · 2021–2024' },
];

export function ExperiencePage({
  selectedRole,
  onSelectRole,
  onInspectBlueprint,
}: ExperiencePageProps) {
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({
    accenture: true,
    ltimindtree: true,
  });

  const visibleRoles = ROLE_CASE_STUDIES.filter(
    (role) => selectedRole === 'all' || role.id === selectedRole
  );

  const toggleRoleDetails = (id: string) => {
    setExpandedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col gap-10 sm:gap-12">
      <section className="flex flex-col gap-6 border-b border-light-outline-variant dark:border-dark-outline-variant pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[12px] text-light-primary dark:text-dark-primary tracking-wide">
              02. Career &amp; Systems Deep-Dive
            </span>
            <h1 className="font-display text-[34px] sm:text-[48px] leading-[1.08] tracking-[-0.015em] font-semibold text-light-on-surface dark:text-dark-on-surface headline-balance">
              Experience &amp; Case Studies
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Select role to inspect"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[6px] self-start lg:self-auto"
          >
            {ROLE_TABS.map((tab) => {
              const active = selectedRole === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectRole(tab.id)}
                  className={`px-3 py-1.5 font-mono text-[12px] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                    active
                      ? 'bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-medium'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="flex flex-col gap-8">
        {visibleRoles.map((role) => {
          const isExpanded = expandedMap[role.id] ?? true;
          return (
            <article
              key={role.id}
              className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-[6px] p-6 sm:p-8 flex flex-col gap-8"
            >
              <header className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-light-outline-variant dark:border-dark-outline-variant pb-6">
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] tabular-nums">
                    <span
                      className={
                        role.id === 'accenture'
                          ? 'text-light-primary dark:text-dark-primary font-medium'
                          : 'text-light-secondary dark:text-dark-secondary font-medium'
                      }
                    >
                      {role.statusLabel}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-light-outline-variant dark:text-dark-outline-variant"
                    >
                      ·
                    </span>
                    <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {role.period}
                    </span>
                  </div>
                  <h2 className="font-display text-[26px] sm:text-[30px] leading-tight font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {role.company} — {role.title}
                  </h2>
                  <p className="text-[18px] sm:text-[20px] font-medium text-light-secondary dark:text-dark-secondary">
                    {role.project}
                  </p>
                </div>

                <div className="flex flex-col lg:items-end gap-2.5 lg:pt-1">
                  <p className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {role.technologies.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => onInspectBlueprint(role.blueprintId)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-light-primary dark:text-dark-primary hover:underline underline-offset-4 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-[4px]"
                  >
                    <span>Inspect architecture diagram</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </header>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 flex flex-col gap-5 lg:pr-6 lg:border-r lg:border-light-outline-variant dark:lg:border-dark-outline-variant">
                  <h3 className="font-mono text-[12px] text-light-primary dark:text-dark-primary tracking-wide">
                    {role.panelHeading}
                  </h3>
                  <div className="flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                    {role.metrics.map((metric, idx) => (
                      <div
                        key={metric.value}
                        className={`flex flex-col gap-1.5 ${idx === 0 ? 'pb-5' : 'pt-5'}`}
                      >
                        <span
                          className={`font-display leading-tight font-semibold tabular-nums ${
                            idx === 0 ? 'text-[30px]' : 'text-[20px]'
                          } ${
                            metric.tone === 'primary'
                              ? 'text-light-primary dark:text-dark-primary'
                              : 'text-light-secondary dark:text-dark-secondary'
                          }`}
                        >
                          {metric.value}
                        </span>
                        <p className="text-[14px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-8 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-mono text-[12px] text-light-secondary dark:text-dark-secondary tracking-wide">
                      Key Engineering Contributions ({role.contributions.length})
                    </h3>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleRoleDetails(role.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[12px] text-light-on-surface dark:text-dark-on-surface bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{isExpanded ? 'Collapse Details' : 'Expand Details'}</span>
                    </button>
                  </div>

                  {isExpanded ? (
                    <ul className="flex flex-col gap-3.5 list-none m-0 p-0">
                      {role.contributions.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-baseline gap-3 text-[15px] leading-relaxed text-light-on-surface dark:text-dark-on-surface"
                        >
                          <span
                            aria-hidden="true"
                            className="font-mono text-[12px] text-light-primary dark:text-dark-primary shrink-0 tabular-nums"
                          >
                            0{idx + 1}.
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant italic py-2">
                      {role.contributions.length} engineering contributions collapsed. Select Expand Details to view.
                    </p>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
