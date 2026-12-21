import { useEffect, useState } from 'react';
import {
  ARCHITECTURE_BLUEPRINTS,
  type ArchitectureNode,
  type BlueprintId,
} from '../data/profileData';

interface ArchitectureBlueprintViewerProps {
  selectedBlueprintId: BlueprintId;
  onSelectBlueprint: (id: BlueprintId) => void;
  isDark: boolean;
}

export function ArchitectureBlueprintViewer({
  selectedBlueprintId,
  onSelectBlueprint,
  isDark,
}: ArchitectureBlueprintViewerProps) {
  const blueprint =
    ARCHITECTURE_BLUEPRINTS.find((item) => item.id === selectedBlueprintId) ??
    ARCHITECTURE_BLUEPRINTS[0];

  const [selectedNodeId, setSelectedNodeId] = useState<string>(blueprint.nodes[0].id);

  useEffect(() => {
    setSelectedNodeId(blueprint.nodes[1]?.id ?? blueprint.nodes[0].id);
  }, [blueprint.id]);

  const activeNode: ArchitectureNode =
    blueprint.nodes.find((n) => n.id === selectedNodeId) ?? blueprint.nodes[0];

  const palette = isDark
    ? {
        canvasBg: '#1C1C1A',
        gridDot: '#353533',
        edge: '#8A726B',
        labelBg: '#1C1C1A',
        labelText: '#DDC0B8',
        primaryFill: '#2E1810',
        primaryStroke: '#FFB59F',
        primaryTitle: '#FFB59F',
        secondaryFill: '#122926',
        secondaryStroke: '#93D2C8',
        secondaryTitle: '#93D2C8',
        neutralFill: '#262523',
        neutralStroke: '#57423C',
        neutralTitle: '#E5E2DF',
        layerText: '#B7A7A1',
      }
    : {
        canvasBg: '#F6F3F0',
        gridDot: '#DDC0B8',
        edge: '#8A726B',
        labelBg: '#F6F3F0',
        labelText: '#57423C',
        primaryFill: '#FFFFFF',
        primaryStroke: '#882C0E',
        primaryTitle: '#882C0E',
        secondaryFill: '#FFFFFF',
        secondaryStroke: '#286860',
        secondaryTitle: '#286860',
        neutralFill: '#FFFFFF',
        neutralStroke: '#DDC0B8',
        neutralTitle: '#1C1C1A',
        layerText: '#57423C',
      };

  const getNodeStyle = (node: ArchitectureNode) => {
    if (node.tone === 'primary') {
      return {
        fill: palette.primaryFill,
        stroke: palette.primaryStroke,
        title: palette.primaryTitle,
      };
    }
    if (node.tone === 'secondary') {
      return {
        fill: palette.secondaryFill,
        stroke: palette.secondaryStroke,
        title: palette.secondaryTitle,
      };
    }
    return {
      fill: palette.neutralFill,
      stroke: palette.neutralStroke,
      title: palette.neutralTitle,
    };
  };

  const getEdgeCoords = (fromId: string, toId: string) => {
    const from = blueprint.nodes.find((n) => n.id === fromId);
    const to = blueprint.nodes.find((n) => n.id === toId);
    if (!from || !to) return null;

    const fromCx = from.x + from.width / 2;
    const fromCy = from.y + from.height / 2;
    const toCx = to.x + to.width / 2;
    const toCy = to.y + to.height / 2;

    if (Math.abs(fromCx - toCx) < 40) {
      const startY = fromCy > toCy ? from.y : from.y + from.height;
      const endY = fromCy > toCy ? to.y + to.height : to.y;
      return {
        x1: fromCx,
        y1: startY,
        x2: toCx,
        y2: endY,
        lx: fromCx,
        ly: (startY + endY) / 2,
      };
    }

    const startX = fromCx < toCx ? from.x + from.width : from.x;
    const endX = fromCx < toCx ? to.x : to.x + to.width;
    const startY = from.y + from.height / 2;
    const endY = to.y + to.height / 2;

    return {
      x1: startX,
      y1: startY,
      x2: endX,
      y2: endY,
      lx: (startX + endX) / 2,
      ly: (startY + endY) / 2 - 8,
    };
  };

  const getEdgeGeometry = (
    fromId: string,
    toId: string,
    route?: 'elbow-up'
  ) => {
    const from = blueprint.nodes.find((n) => n.id === fromId);
    const to = blueprint.nodes.find((n) => n.id === toId);
    if (!from || !to) return null;

    const fromCx = from.x + from.width / 2;
    const fromCy = from.y + from.height / 2;
    const toCx = to.x + to.width / 2;
    const toCy = to.y + to.height / 2;

    if (route === 'elbow-up') {
      const startX = fromCx > toCx ? from.x : from.x + from.width;
      const startY = from.y + from.height / 2;
      const endX = toCx;
      const endY = to.y + to.height;
      return {
        d: `M ${startX} ${startY} L ${endX} ${startY} L ${endX} ${endY}`,
        lx: (startX + endX) / 2,
        ly: startY - 12,
      };
    }

    if (Math.abs(fromCx - toCx) < 40) {
      const startY = fromCy > toCy ? from.y : from.y + from.height;
      const endY = fromCy > toCy ? to.y + to.height : to.y;
      return {
        d: `M ${fromCx} ${startY} L ${toCx} ${endY}`,
        lx: fromCx,
        ly: (startY + endY) / 2,
      };
    }

    const startX = fromCx < toCx ? from.x + from.width : from.x;
    const endX = fromCx < toCx ? to.x : to.x + to.width;
    const startY = from.y + from.height / 2;
    const endY = to.y + to.height / 2;

    return {
      d: `M ${startX} ${startY} L ${endX} ${endY}`,
      lx: (startX + endX) / 2,
      ly: (startY + endY) / 2 - 8,
    };
  };

  return (
    <section
      aria-labelledby="architecture-blueprints-heading"
      className="flex flex-col gap-6 pt-10 border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-mono text-[12px] text-light-primary dark:text-dark-primary tracking-wide">
            Reference Systems
          </span>
          <h2
            id="architecture-blueprints-heading"
            className="font-display text-[28px] sm:text-[34px] leading-tight font-semibold text-light-on-surface dark:text-dark-on-surface headline-balance"
          >
            Production Architecture Blueprints
          </h2>
          <p className="text-[15px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Select a documented production system and inspect any node to review its responsibility and technologies.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Select architecture blueprint"
          className="inline-flex items-center p-1 bg-light-surface-container dark:bg-dark-surface-container rounded-[6px] border border-light-outline-variant dark:border-dark-outline-variant self-start lg:self-auto"
        >
          {ARCHITECTURE_BLUEPRINTS.map((item) => {
            const active = item.id === blueprint.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectBlueprint(item.id)}
                className={`px-3.5 py-2 text-[12px] font-mono rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                  active
                    ? 'bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-medium'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-[6px] overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-2 text-[12px] font-mono text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>
              {blueprint.company} · {blueprint.project}
            </span>
            <span>Interactive diagram · Click any node</span>
          </div>

          <div className="w-full overflow-x-auto p-3 sm:p-4 flex-1 flex items-center">
            <svg
              viewBox="0 0 760 330"
              role="img"
              aria-label={`${blueprint.project} architecture diagram`}
              className="w-full min-w-[600px] h-auto block"
            >
              <defs>
                <pattern
                  id={`arch-dots-${blueprint.id}`}
                  width="20"
                  height="20"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="1.5" cy="1.5" r="1" fill={palette.gridDot} opacity="0.55" />
                </pattern>
                <marker
                  id={`arch-arrow-${blueprint.id}`}
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 8 5 L 0 9 z" fill={palette.edge} />
                </marker>
              </defs>

              <rect
                x="0"
                y="0"
                width="760"
                height="330"
                rx="4"
                fill={palette.canvasBg}
              />
              <rect
                x="0"
                y="0"
                width="760"
                height="330"
                rx="4"
                fill={`url(#arch-dots-${blueprint.id})`}
              />

              {blueprint.edges.map((edge) => {
                const coords = getEdgeGeometry(edge.from, edge.to, edge.route);
                if (!coords) return null;
                return (
                  <g key={`${edge.from}-${edge.to}`}>
                    <path
                      d={coords.d}
                      fill="none"
                      stroke={palette.edge}
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                      markerEnd={`url(#arch-arrow-${blueprint.id})`}
                    />
                    {edge.label && (() => {
                      const labelWidth = Math.max(44, edge.label.length * 6.6 + 12);
                      return (
                        <g>
                          <rect
                            x={coords.lx - labelWidth / 2}
                            y={coords.ly - 8}
                            width={labelWidth}
                            height="16"
                            rx="3"
                            fill={palette.labelBg}
                          />
                          <text
                            x={coords.lx}
                            y={coords.ly + 3}
                            textAnchor="middle"
                            fontSize="9.5"
                            fontFamily="Spline Sans Mono, ui-monospace, monospace"
                            fill={palette.labelText}
                          >
                            {edge.label}
                          </text>
                        </g>
                      );
                    })()}
                  </g>
                );
              })}

              {blueprint.nodes.map((node) => {
                const style = getNodeStyle(node);
                const isSelected = node.id === activeNode.id;
                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    aria-label={`${node.title} — ${node.layer}`}
                    onClick={() => setSelectedNodeId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedNodeId(node.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <rect
                      x={node.x}
                      y={node.y}
                      width={node.width}
                      height={node.height}
                      rx="5"
                      fill={style.fill}
                      stroke={style.stroke}
                      strokeWidth={isSelected ? 2.5 : 1.2}
                    />
                    <text
                      x={node.x + 14}
                      y={node.y + 24}
                      fontSize="10"
                      fontFamily="Spline Sans Mono, ui-monospace, monospace"
                      fill={palette.layerText}
                    >
                      {node.layer}
                    </text>
                    <text
                      x={node.x + 14}
                      y={node.y + 46}
                      fontSize="13.5"
                      fontWeight="600"
                      fontFamily="Commissioner, system-ui, sans-serif"
                      fill={style.title}
                    >
                      {node.title}
                    </text>
                    <text
                      x={node.x + 14}
                      y={node.y + node.height - 14}
                      fontSize="10"
                      fontFamily="Spline Sans Mono, ui-monospace, monospace"
                      fill={palette.layerText}
                    >
                      {node.technologies.slice(0, 2).join(' · ')}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <aside className="lg:col-span-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-[6px] p-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[12px] text-light-secondary dark:text-dark-secondary">
              {activeNode.layer}
            </span>
            <h3 className="font-display text-[26px] leading-tight font-semibold text-light-on-surface dark:text-dark-on-surface">
              {activeNode.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {activeNode.detail}
            </p>
          </div>

          <div className="pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2">
            <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Components in this node
            </span>
            <p className="font-mono text-[13px] text-light-on-surface dark:text-dark-on-surface leading-relaxed">
              {activeNode.technologies.join(' · ')}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
