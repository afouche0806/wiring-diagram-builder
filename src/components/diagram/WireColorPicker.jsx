import React from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

export const PHASE_COLORS = [
  { value: '#ef4444', label: 'Red (L1)' },
  { value: '#ffffff', label: 'White (L2)' },
  { value: '#3b82f6', label: 'Blue (L3)' },
  { value: '#8b4513', label: 'Brown' },
  { value: '#f97316', label: 'Orange' },
  { value: '#eab308', label: 'Yellow' },
  { value: '#6b7280', label: 'Grey' },
  { value: '#ec4899', label: 'Pink' },
  { value: '#a855f7', label: 'Purple' },
  { value: '#000000', label: 'Neutral (Black)' },
  { value: 'earth', label: 'Earth (Green/Yellow)' }
];

export const PIPE_STYLES = [
  { id: 'suction', label: 'Suction line', color: '#2563eb', width: 4, dash: '' },
  { id: 'liquid', label: 'Liquid line', color: '#dc2626', width: 2.5, dash: '' },
  { id: 'drain', label: 'Drain line', color: '#64748b', width: 2.5, dash: '7 4' },
  { id: 'hotgas', label: 'Hot gas line', color: '#9333ea', width: 3, dash: '9 4' },
  { id: 'control', label: 'Electrical wire (control)', color: '#111827', width: 1.8, dash: '5 3' }
];

export const PLUMBING_PIPE_STYLES = [
  { id: 'plumbing_cold', label: 'Cold water', color: '#0284c7', width: 4, dash: '' },
  { id: 'plumbing_hot', label: 'Hot water', color: '#dc2626', width: 4, dash: '' },
  { id: 'plumbing_waste', label: 'Waste / soil', color: '#78716c', width: 5.5, dash: '' },
  { id: 'plumbing_vent', label: 'Vent', color: '#64748b', width: 2.5, dash: '7 4' },
  { id: 'plumbing_gas', label: 'Gas', color: '#ca8a04', width: 3.5, dash: '10 4' },
  { id: 'plumbing_council', label: 'Council main 110 mm', color: '#44403c', width: 7, dash: '' }
];

const ALL_PIPE_STYLES = [...PIPE_STYLES, ...PLUMBING_PIPE_STYLES];

export const PIPE_COLORS = [
  { value: '', label: 'Type default' },
  { value: '#000000', label: 'Black' },
  { value: '#111827', label: 'Armaflex' },
  { value: '#b87333', label: 'Copper' },
  { value: '#ffffff', label: 'White' },
  { value: '#6b7280', label: 'Grey' },
  { value: '#2563eb', label: 'Blue' },
  { value: '#dc2626', label: 'Red' },
  { value: '#16a34a', label: 'Green' },
  { value: '#eab308', label: 'Yellow' },
  { value: '#9333ea', label: 'Purple' }
];

export function getPipeStyle(id) {
  return ALL_PIPE_STYLES.find((p) => p.id === id) || PIPE_STYLES[0];
}

export function getPipeStyles(mode = 'layout') {
  return mode === 'plumbing' ? PLUMBING_PIPE_STYLES : PIPE_STYLES;
}

export function getDefaultPipeStyle(mode = 'layout') {
  return getPipeStyles(mode)[0].id;
}

export function getPipeColorLabel(value) {
  return PIPE_COLORS.find((c) => c.value === (value || ''))?.label || 'Type default';
}

const pipeColorSwatch = (color) => ({
  background: color,
  boxShadow: color === '#ffffff' ? 'inset 0 0 0 1px #cbd5e1' : undefined
});

export function PipeColorPicker({ value = '', onChange, pipeStyle = 'suction', compact = false }) {
  const typeDefault = getPipeStyle(pipeStyle).color;
  const effective = value || typeDefault;
  const label = getPipeColorLabel(value);

  if (compact) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            title={`Pipe colour: ${label}`}
            aria-label={`Pipe colour: ${label}`}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-slate-300" style={pipeColorSwatch(effective)} />
            <span className="hidden md:inline">Colour</span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-60 max-w-[calc(100vw-1rem)] p-2">
          <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Pipe colour</p>
          <div className="grid grid-cols-2 gap-1">
            {PIPE_COLORS.map((c) => {
              const active = (value || '') === c.value;
              const swatch = c.value || typeDefault;
              return (
                <DropdownMenuItem
                  key={c.value || 'default'}
                  onClick={() => onChange(c.value)}
                  className={cn(
                    'flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[11px]',
                    active && 'bg-slate-100 font-semibold'
                  )}
                >
                  <span className="h-4 w-4 shrink-0 rounded-full border border-slate-300" style={pipeColorSwatch(swatch)} />
                  <span className="min-w-0 flex-1 truncate">{c.label}</span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0 text-slate-700" />}
                </DropdownMenuItem>
              );
            })}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <div className="mb-4">
      <div className="mb-2 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-slate-500" />
        <h3 className="text-xs font-semibold text-slate-700">Pipe Colour</h3>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {PIPE_COLORS.map((c) => {
          const swatch = c.value || typeDefault;
          const active = (value || '') === c.value;
          return (
            <button
              key={c.value || 'default'}
              type="button"
              onClick={() => onChange(c.value)}
              title={c.label}
              aria-label={c.label}
              className={cn(
                'h-7 w-7 rounded-full border-2 transition',
                active ? 'border-slate-900 ring-1 ring-slate-900' : 'border-slate-300'
              )}
              style={pipeColorSwatch(swatch)}
            />
          );
        })}
      </div>
    </div>
  );
}

export function PipeSwatch({ style, className }) {
  return (
    <span className={cn('inline-flex shrink-0 items-center justify-center', className)}>
      <span
        className="block w-full rounded-full"
        style={{
          height: Math.max(2, Math.min(5, style.width)),
          background: style.dash ? `repeating-linear-gradient(90deg, ${style.color} 0 5px, transparent 5px 8px)` : style.color
        }}
      />
    </span>
  );
}

export function PipePicker({ value, onChange, compact = false, mode = 'layout' }) {
  const styles = getPipeStyles(mode);
  const selected = styles.find((p) => p.id === value) || styles[0];

  if (compact) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            title={`Pipe type: ${selected.label}`}
            aria-label={`Pipe type: ${selected.label}`}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            <PipeSwatch style={selected} className="h-3 w-5" />
            <span className="hidden md:inline">Pipe</span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-64 max-w-[calc(100vw-1rem)] p-2">
          <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Pipe type</p>
          <div className="space-y-1">
            {styles.map((p) => {
              const active = value === p.id;
              return (
                <DropdownMenuItem
                  key={p.id}
                  onClick={() => onChange(p.id)}
                  className={cn('flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[11px]', active && 'bg-slate-100 font-semibold')}
                >
                  <PipeSwatch style={p} className="h-3 w-7" />
                  <span className="min-w-0 flex-1">{p.label}</span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0 text-slate-700" />}
                </DropdownMenuItem>
              );
            })}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <div className="mb-4">
      <div className="mb-2 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-teal-500" />
        <h3 className="text-xs font-semibold text-slate-700">Pipe Type</h3>
      </div>
      <div className="space-y-1">
        {styles.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onChange(p.id)}
            className={cn(
              'flex w-full items-center gap-2 rounded-md border px-2 py-1.5 text-left text-[11px] transition',
              value === p.id ? 'border-slate-900 bg-slate-50 font-semibold text-slate-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            )}
          >
            <PipeSwatch style={p} className="h-3 w-7" />
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const swatchStyle = (value) =>
  value === 'earth'
    ? { background: 'repeating-linear-gradient(45deg, #16a34a 0 4px, #facc15 4px 8px)' }
    : { background: value };

export function WireSwatch({ value, className }) {
  return (
    <span
      className={cn('inline-block shrink-0 rounded-full border border-slate-300', className)}
      style={swatchStyle(value)}
    />
  );
}

export default function WireColorPicker({ value, onChange, compact = false }) {
  const selected = PHASE_COLORS.find((c) => c.value === value);

  if (compact) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            title={`Wire colour: ${selected?.label || 'Custom'}`}
            aria-label={`Wire colour: ${selected?.label || 'Custom'}`}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            <WireSwatch value={value} className="h-4 w-4" />
            <span className="hidden md:inline">Wire</span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-72 max-w-[calc(100vw-1rem)] p-2">
          <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Wire colour</p>
          <div className="grid grid-cols-2 gap-1">
            {PHASE_COLORS.map((c) => {
              const active = value === c.value;
              return (
                <DropdownMenuItem
                  key={c.value}
                  onClick={() => onChange(c.value)}
                  title={c.label}
                  className={cn(
                    'flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[11px]',
                    active && 'bg-slate-100 font-semibold'
                  )}
                >
                  <WireSwatch value={c.value} className="h-4 w-4" />
                  <span className="min-w-0 flex-1 truncate">{c.label}</span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0 text-slate-700" />}
                </DropdownMenuItem>
              );
            })}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <div className="mb-4">
      <div className="mb-2 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-slate-400" />
        <h3 className="text-xs font-semibold text-slate-700">Wire Color</h3>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {PHASE_COLORS.map((c) => (
          <button
            key={c.value}
            type="button"
            onClick={() => onChange(c.value)}
            title={c.label}
            aria-label={c.label}
            className={cn(
              'h-7 w-7 rounded-full border-2 transition',
              value === c.value ? 'border-slate-900 ring-1 ring-slate-900' : 'border-slate-300'
            )}
            style={swatchStyle(c.value)}
          />
        ))}
      </div>
    </div>
  );
}
