import React from 'react';
import { Type, X } from 'lucide-react';
import { componentLibrary } from '@/components/diagram/componentLibrary';
import { cn } from '@/lib/utils';

export default function ComponentPalette({
  tool,
  removing,
  partsOpen,
  panMode,
  layoutMode,
  plumbingMode,
  onClose,
  onSelectTool
}) {
  return (
    <>
      {partsOpen && (
        <button
          type="button"
          aria-label="Close parts panel"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[1px] lg:hidden"
        />
      )}

      <aside
        id="parts-panel"
        aria-label="Parts"
        aria-hidden={!partsOpen}
        className={cn(
          "flex w-72 shrink-0 flex-col border-r border-slate-200 bg-white",
          "max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-50 max-lg:shadow-2xl max-lg:transition-transform max-lg:duration-200",
          partsOpen ? "max-lg:translate-x-0" : "max-lg:pointer-events-none max-lg:-translate-x-full",
          !partsOpen && "lg:hidden"
        )}
      >
        <div className="flex items-start justify-between gap-2 border-b border-slate-200 px-3 py-2.5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Parts</p>
            <p className="mt-0.5 text-[11px] leading-snug text-slate-400">Pick a part, then click the canvas to place it.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            title="Close parts panel"
            aria-label="Close parts panel"
            className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          <button
            type="button"
            onClick={() => onSelectTool(null)}
            className={cn(
              "mb-2 flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition",
              tool === null && !removing && !panMode
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            )}
          >
            Select / Move
          </button>
          <button
            type="button"
            onClick={() => onSelectTool('text')}
            className={cn(
              "mb-2 flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition",
              tool === 'text' && !panMode
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            )}
          >
            <Type className="h-4 w-4" /> Add Text
          </button>

          {componentLibrary
            .filter((cat) => {
              if (plumbingMode) return !!cat.plumbing;
              if (layoutMode) return !!cat.layout && !cat.plumbing;
              return !cat.layout && !cat.plumbing;
            })
            .map((cat) => (
            <div key={cat.category} className="mb-4">
              <div className="mb-2 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: cat.accent }} />
                <h3 className="text-xs font-semibold text-slate-700">{cat.category}</h3>
              </div>
              <div className="space-y-1">
                {cat.components.map((c) => {
                  const Icon = c.icon;
                  const active = tool === c.type && !panMode;
                  return (
                    <button
                      key={c.type}
                      type="button"
                      onClick={() => onSelectTool(c.type)}
                      title={c.aka ? `${c.label} — also known as ${c.aka}` : c.label}
                      className={cn(
                        "flex w-full items-center gap-2.5 rounded-lg border px-2 py-1.5 text-left transition",
                        active
                          ? "border-slate-900 bg-slate-50 ring-1 ring-slate-900"
                          : "border-slate-200 hover:bg-slate-50"
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" style={{ color: c.color }} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] font-semibold leading-tight text-slate-700">{c.label}</span>
                        {c.aka && (
                          <span className="mt-0.5 block text-[10px] leading-tight text-slate-400">{c.aka}</span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </>
  );
}
