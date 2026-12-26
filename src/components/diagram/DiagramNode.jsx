import React from 'react';
import { componentMap, terminalPos, nodeSize, normalizeRotation } from '@/components/diagram/componentLibrary';
import { NodeSymbol, SYMBOL_VIEWBOX } from '@/components/diagram/nodeSymbols';
import { LayoutSymbol } from '@/components/diagram/layoutSymbols';
import { cn } from '@/lib/utils';

export default function DiagramNode({ node, selected, pendingTerm, removing, panMode, onBodyMouseDown, onBodyTouchStart, onTerminalClick }) {
  const comp = componentMap[node.type];
  if (!comp) return null;
  const Icon = comp.icon;
  const rotation = normalizeRotation(node.rotation);
  const base = nodeSize(comp, 0);
  const { w, h } = nodeSize(comp, rotation);
  const viewBox = comp.layout ? `0 0 ${base.w} ${base.h}` : (SYMBOL_VIEWBOX[node.type] || `0 0 ${base.w} ${base.h}`);
  // Narrow cards use the shorter trade name so the caption stays readable
  // inside the component border without covering the symbol.
  const displayLabel = base.w < 80 && comp.aka ? comp.aka : comp.label;

  // One visible label per unique terminal label on each side, positioned at
  // the centre of its connection dots so grouped terminals (e.g. 2x "5")
  // print only once, while same-named top/bottom points stay separate.
  const terminalLabelGroups = [];
  if (comp.showTerminalLabels) {
    const byLabel = new Map();
    for (const t of comp.terminals) {
      const label = t.label ?? t.id;
      const key = `${t.side}:${label}`;
      let group = byLabel.get(key);
      if (!group) {
        group = { key, label, side: t.side, points: [] };
        byLabel.set(key, group);
        terminalLabelGroups.push(group);
      }
      group.points.push(terminalPos(t, base.w, base.h, rotation));
    }
    for (const group of terminalLabelGroups) {
      group.x = group.points.reduce((sum, p) => sum + p.x, 0) / group.points.length;
      group.y = group.points.reduce((sum, p) => sum + p.y, 0) / group.points.length;
    }
  }

  return (
    <div
      className="absolute select-none"
      style={{ left: node.x, top: node.y, width: w, height: h }}
    >
      <div
        onMouseDown={(e) => {
          if (!panMode) onBodyMouseDown && onBodyMouseDown(e);
        }}
        onTouchStart={(e) => {
          if (!panMode && onBodyTouchStart) onBodyTouchStart(e);
        }}
        title={comp.aka ? `${comp.label} · ${comp.aka}` : comp.label}
        style={{
          position: 'absolute',
          left: (w - base.w) / 2,
          top: (h - base.h) / 2,
          width: base.w,
          height: base.h,
          transform: `rotate(${rotation}deg)`,
          transformOrigin: 'center'
        }}
        className={cn(
          "rounded-xl border-2 bg-white shadow-sm flex flex-col items-center justify-center gap-1 transition-shadow",
          panMode ? "cursor-grab touch-auto" : "cursor-move touch-none",
          selected ? "border-sky-500 ring-2 ring-sky-200 shadow-md" : removing ? "border-red-300 hover:border-red-500 hover:bg-red-50" : "border-slate-300 hover:shadow-md"
        )}
      >
        <svg className="absolute inset-0" viewBox={viewBox} width="100%" height="100%">
          {comp.layout ? <LayoutSymbol type={node.type} /> : <NodeSymbol type={node.type} />}
        </svg>
        <div className="absolute -right-1.5 -top-1.5 flex items-center gap-0.5 rounded border border-slate-300 bg-gradient-to-b from-white to-slate-300 px-1 py-0.5 shadow-sm">
          <Icon className="h-2.5 w-2.5" style={{ color: comp.color }} />
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-b from-slate-400 to-slate-600 ring-1 ring-slate-500" />
        </div>

        {!comp.layout && (
          <div
            className={cn(
              "pointer-events-none absolute inset-x-0.5 bottom-1.5 z-[5] flex justify-center"
            )}
          >
            <span
              className={cn(
                "block max-w-full break-words rounded-sm bg-white/90 px-0.5 text-center text-[7.5px] font-semibold leading-[1.05] text-slate-700",
                selected ? "text-sky-900" : "",
                removing && "text-red-700"
              )}
            >
              {displayLabel}
            </span>
          </div>
        )}
      </div>

      {terminalLabelGroups.map((g) => {
        const style = {};
        if (g.side === 'top') {
          style.left = g.x;
          style.top = 8;
          style.transform = 'translateX(-50%)';
        } else if (g.side === 'bottom') {
          style.left = g.x;
          style.bottom = 8;
          style.transform = 'translateX(-50%)';
        } else if (g.side === 'left') {
          style.left = 8;
          style.top = g.y;
          style.transform = 'translateY(-50%)';
        } else {
          style.right = 8;
          style.top = g.y;
          style.transform = 'translateY(-50%)';
        }
        return (
          <span
            key={`label-${g.key}`}
            aria-hidden="true"
            className="pointer-events-none absolute z-20 rounded-sm bg-white/85 px-0.5 text-[9px] font-bold leading-none text-slate-700"
            style={style}
          >
            {g.label}
          </span>
        );
      })}

      {comp.terminals.map((t) => {
        const p = terminalPos(t, base.w, base.h, rotation);
        const isPending = pendingTerm && pendingTerm.node === node.id && pendingTerm.term === t.id;
        const termLabel = t.label ?? t.id;
        return (
          <button
            key={t.id}
            type="button"
            title={`${comp.label}${comp.aka ? ` (${comp.aka})` : ''} · Terminal ${termLabel}`}
            aria-label={`${comp.label} terminal ${termLabel}`}
            onMouseDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => { if (!panMode) e.stopPropagation(); }}
            onClick={(e) => { e.stopPropagation(); if (!panMode) onTerminalClick(node.id, t.id); }}
            className={cn(
              "absolute z-10 h-3 w-3 rounded-full border-2 border-slate-700 bg-white transition-colors hover:border-sky-600 hover:bg-sky-400 after:absolute after:-inset-2 after:content-['']",
              isPending && "scale-125 border-sky-600 bg-sky-500"
            )}
            style={{ left: p.x - 6, top: p.y - 6 }}
          />
        );
      })}
    </div>
  );
}