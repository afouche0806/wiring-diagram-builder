import React from 'react';
import { ArrowLeft, Save, Trash2, LayoutTemplate, Undo2, Redo2, PanelLeft, MoreHorizontal, Info, RotateCw, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import ExportButton from '@/components/diagram/ExportButton';
import WireColorPicker, { PipePicker, PipeColorPicker } from '@/components/diagram/WireColorPicker';

const CATEGORIES = [
  { value: 'hvac', label: 'HVAC', color: '#0ea5e9' },
  { value: 'electrical', label: 'Electrical', color: '#f59e0b' },
  { value: 'mixed', label: 'Mixed', color: '#8b5cf6' },
  { value: 'layout', label: 'Refrigeration Layout', color: '#14b8a6' },
  { value: 'plumbing', label: 'Plumbing', color: '#0284c7' }
];

export default function Toolbar({
  title,
  category,
  onTitleChange,
  onCategoryChange,
  onBack,
  onSave,
  onSaveAsTemplate,
  onDownloadJson,
  onDeleteSelected,
  onRotateSelected,
  hasSelectedNodes,
  hasSelection,
  saving,
  isTemplate = false,
  canvasRef,
  nodes,
  labels = [],
  lines,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  partsOpen,
  onToggleParts,
  removing,
  onToggleRemove,
  wireColor,
  onWireColorChange,
  pipeMode,
  pipeStyle,
  onPipeStyleChange,
  pipeColor,
  onPipeColorChange,
  info,
  onOpenDiagramInfo
}) {
  return (
    <header className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-3 py-2 sm:px-4">
      <div className="flex min-w-0 flex-1 basis-[280px] items-center gap-1.5">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="h-8 w-8 shrink-0"
          title="Back to diagrams"
          aria-label="Back to diagrams"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>

        <Button
          variant={partsOpen ? "secondary" : "outline"}
          size="sm"
          onClick={onToggleParts}
          className="h-8 shrink-0 gap-1.5 px-2"
          title={partsOpen ? "Hide parts panel" : "Show parts panel"}
          aria-expanded={partsOpen}
          aria-controls="parts-panel"
        >
          <PanelLeft className="h-4 w-4" /> Parts
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={onToggleRemove}
          className={cn(
            "h-8 shrink-0 gap-1.5 px-2",
            removing
              ? "border-red-600 bg-red-600 text-white hover:bg-red-700 hover:text-white"
              : "text-red-600 hover:bg-red-50 hover:text-red-700"
          )}
          title={removing ? "Stop removing parts" : "Remove parts"}
          aria-label={removing ? "Stop removing parts" : "Remove parts"}
          aria-pressed={removing}
        >
          <Trash2 className="h-4 w-4" />
          <span className="hidden sm:inline">{removing ? 'Removing' : 'Remove'}</span>
        </Button>

        {pipeMode ? (
          <>
            <PipePicker value={pipeStyle} onChange={onPipeStyleChange} mode={pipeMode} compact />
            <PipeColorPicker value={pipeColor} onChange={onPipeColorChange} pipeStyle={pipeStyle} compact />
          </>
        ) : (
          <WireColorPicker value={wireColor} onChange={onWireColorChange} compact />
        )}

        <input
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Untitled diagram"
          aria-label="Diagram title"
          className="h-8 min-w-[90px] flex-1 rounded-md border border-transparent px-2 text-sm font-medium text-slate-800 hover:border-slate-200 focus:border-slate-400 focus:outline-none lg:max-w-xs"
        />
        {isTemplate && (
          <span
            className="shrink-0 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700"
            title="You are editing a template. Save updates the template in place."
          >
            Template
          </span>
        )}
      </div>

      <div className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-lg border border-slate-200 p-0.5">
        {CATEGORIES.map((c) => (
          <button
            key={c.value}
            type="button"
            onClick={() => onCategoryChange(c.value)}
            className={cn(
              "flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition",
              category === c.value ? "bg-slate-900 text-white" : "text-slate-500 hover:bg-slate-50"
            )}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
            {c.label}
          </button>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <div className="flex items-center gap-0.5 rounded-lg border border-slate-200 p-0.5">
          <Button variant="ghost" size="sm" onClick={onUndo} disabled={!canUndo} className="h-7 w-7 px-0" title="Undo (Ctrl/Cmd+Z)" aria-label="Undo">
            <Undo2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={onRedo} disabled={!canRedo} className="h-7 w-7 px-0" title="Redo (Ctrl/Cmd+Shift+Z or Ctrl/Cmd+Y)" aria-label="Redo">
            <Redo2 className="h-4 w-4" />
          </Button>
        </div>

        {hasSelectedNodes && (
          <Button
            variant="outline"
            size="sm"
            onClick={onRotateSelected}
            className="h-8 gap-1.5 px-2"
            title="Rotate selected 90° (R) — Shift+R rotates back"
            aria-label="Rotate selected"
          >
            <RotateCw className="h-4 w-4" /> <span className="hidden sm:inline">Rotate</span>
          </Button>
        )}

        {hasSelection && (
          <Button
            variant="outline"
            size="sm"
            onClick={onDeleteSelected}
            className="h-8 gap-1.5 px-2 text-red-600 hover:bg-red-50 hover:text-red-700"
            title="Delete selected (Del/Backspace)"
            aria-label="Delete selected"
          >
            <Trash2 className="h-4 w-4" /> <span className="hidden sm:inline">Delete</span>
          </Button>
        )}

        <Button
          variant="outline"
          size="sm"
          onClick={onOpenDiagramInfo}
          className="h-8 gap-1.5 px-2"
          title="Diagram info, company name and logo"
          aria-label="Diagram info"
        >
          <Info className="h-4 w-4" /> <span className="hidden sm:inline">Diagram info</span>
        </Button>

        <span title="Export PNG/PDF">
          <ExportButton canvasRef={canvasRef} nodes={nodes} lines={lines} labels={labels} title={title} info={info} />
        </span>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-8 w-8 px-0" title="More actions" aria-label="More actions">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {!isTemplate && (
              <DropdownMenuItem onClick={onSaveAsTemplate} disabled={saving} className="gap-2">
                <LayoutTemplate className="h-4 w-4" /> Save as Template
              </DropdownMenuItem>
            )}
            <DropdownMenuItem onClick={onDownloadJson} className="gap-2">
              <Download className="h-4 w-4" /> Download JSON
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          size="sm"
          onClick={onSave}
          disabled={saving}
          className="h-8 gap-1.5 px-2.5"
          title={isTemplate ? 'Save template changes' : 'Save diagram'}
        >
          <Save className="h-4 w-4" /> {saving ? 'Saving…' : isTemplate ? 'Save template' : 'Save'}
        </Button>
      </div>
    </header>
  );
}
