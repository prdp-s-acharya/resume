import {
  Activity,
  Cloud,
  Database,
  Network,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { ArchitectureBlueprintViewer } from '../components/ArchitectureBlueprintViewer';
import {
  CAPABILITIES,
  type BlueprintId,
  type CapabilityFilter,
} from '../data/profileData';

interface StackArchitecturePageProps {
  selectedFilter: CapabilityFilter;
  onSelectFilter: (filter: CapabilityFilter) => void;
  selectedBlueprintId: BlueprintId;
  onSelectBlueprint: (id: BlueprintId) => void;
  isDark: boolean;
}

const FILTER_OPTIONS: Array<{ id: CapabilityFilter; label: string }> = [
  { id: 'all', label: 'All Domains' },
  { id: 'backend', label: '.NET & Data' },
  { id: 'cloud', label: 'AWS & Resilience' },
  { id: 'security', label: 'DevSecOps & QA' },
];

function getCapabilityIcon(id: string) {
  switch (id) {
    case 'backend-engineering':
      return Server;
    case 'cloud-aws':
      return Cloud;
    case 'database-performance':
      return Database;
    case 'architecture-resilience':
      return Network;
    case 'testing-observability':
      return Activity;
    case 'devsecops-practices':
      return ShieldCheck;
    default:
      return Server;
  }
}

export function StackArchitecturePage({
  selectedFilter,
  onSelectFilter,
  selectedBlueprintId,
  onSelectBlueprint,
  isDark,
}: StackArchitecturePageProps) {
  const visibleCards = CAPABILITIES.filter(
    (card) => selectedFilter === 'all' || card.group === selectedFilter
  );

  return (
    <div className="flex flex-col gap-10 sm:gap-12">
      <section className="flex flex-col gap-6 border-b border-light-outline-variant dark:border-dark-outline-variant pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[12px] text-light-primary dark:text-dark-primary tracking-wide">
              03. Engineering Capabilities
            </span>
            <h1 className="font-display text-[34px] sm:text-[48px] leading-[1.08] tracking-[-0.015em] font-semibold text-light-on-surface dark:text-dark-on-surface headline-balance">
              Technical Stack &amp; Architecture
            </h1>
          </div>

          <div
            role="group"
            aria-label="Filter capability cards"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[6px] self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = selectedFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectFilter(opt.id)}
                  className={`px-3 py-1.5 font-mono text-[12px] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                    active
                      ? 'bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-medium'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-label="Technical capabilities"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
      >
        {visibleCards.map((card) => {
          const Icon = getCapabilityIcon(card.id);
          return (
            <article
              key={card.id}
              className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-[6px] p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3 border-b border-light-outline-variant dark:border-dark-outline-variant pb-3.5">
                  <h2 className="text-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {card.title}
                  </h2>
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      card.accent === 'primary'
                        ? 'text-light-primary dark:text-dark-primary'
                        : 'text-light-secondary dark:text-dark-secondary'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-[15px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {card.description}
                </p>
              </div>

              <div className="pt-4 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                <p className="font-mono text-[12.5px] leading-[1.8] text-light-on-surface dark:text-dark-on-surface">
                  {card.skills.map((skill, idx) => (
                    <span key={skill}>
                      {skill}
                      {idx < card.skills.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="mx-2 text-light-outline dark:text-dark-outline"
                        >
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </article>
          );
        })}
      </section>

      <ArchitectureBlueprintViewer
        selectedBlueprintId={selectedBlueprintId}
        onSelectBlueprint={onSelectBlueprint}
        isDark={isDark}
      />
    </div>
  );
}
