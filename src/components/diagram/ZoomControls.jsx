import React from 'react';
import { Crosshair, Hand, Maximize2, ZoomIn, ZoomOut } from 'lucide-react';
import { cn } from '@/lib/utils';

const iconButton = "inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-600 transition hover:bg-slate-100 hover:text-slate-900";

export default function ZoomControls({
  zoom,
  onZoomOut,
  onZoomIn,
  onResetZoom,
  onFit,
  onCenter,
  panMode,
  onTogglePan
}) {
  return (
    <div className="flex items-center gap-0.5 rounded-lg border border-slate-200 bg-white p-0.5 shadow-sm">
      <button
        type="button"
        onClick={onTogglePan}
        title="Pan tool (or hold Space and drag)"
        aria-label="Pan tool"
        aria-pressed={panMode}
        className={cn(iconButton, panMode && "bg-slate-900 text-white hover:bg-slate-800 hover:text-white")}
      >
        <Hand className="h-4 w-4" />
      </button>

      <span className="mx-0.5 h-5 w-px bg-slate-200" />

      <button type="button" onClick={onFit} title="Fit diagram to view" aria-label="Fit diagram to view" className={iconButton}>
        <Maximize2 className="h-4 w-4" />
      </button>
      <button type="button" onClick={onCenter} title="Centre diagram in view" aria-label="Centre diagram in view" className={iconButton}>
        <Crosshair className="h-4 w-4" />
      </button>

      <span className="mx-0.5 h-5 w-px bg-slate-200" />

      <button type="button" onClick={onZoomOut} title="Zoom out" aria-label="Zoom out" className={iconButton}>
        <ZoomOut className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={onResetZoom}
        title="Reset zoom to 100%"
        aria-label={`Current zoom ${Math.round(zoom * 100)}%. Reset to 100%`}
        className="h-8 min-w-[3.25rem] rounded-md px-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
      >
        {Math.round(zoom * 100)}%
      </button>
      <button type="button" onClick={onZoomIn} title="Zoom in" aria-label="Zoom in" className={iconButton}>
        <ZoomIn className="h-4 w-4" />
      </button>
    </div>
  );
}
