import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listDiagrams, createDiagram, updateDiagram, deleteDiagram } from '@/lib/diagramStore';
import { Button } from '@/components/ui/button';
import { Plus, Pencil, Trash2, Fan, Archive as ArchiveIcon, LayoutTemplate, Copy, Snowflake, Droplets, Upload } from 'lucide-react';
import { CATEGORY_STYLE } from '@/lib/categoryStyle';
import { useToast } from '@/components/ui/use-toast';
import { cn } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@/components/ui/alert-dialog';

export default function Home() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [allDiagrams, setAllDiagrams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const importRef = useRef(null);

  const templates = allDiagrams.filter((d) => d.is_template);
  const diagrams = allDiagrams.filter((d) => !d.is_template && !d.archived);

  const load = () => {
    setLoading(true);
    listDiagrams(100)
      .then(setAllDiagrams)
      .catch((err) => {
        toast({ title: 'Could not load diagrams', description: err.message, variant: 'destructive' });
      })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteDiagram(deleteTarget.id);
    setAllDiagrams((d) => d.filter((x) => x.id !== deleteTarget.id));
    toast({ title: 'Deleted', description: deleteTarget.is_template ? 'Template removed.' : 'Diagram removed.' });
    setDeleteTarget(null);
  };

  const handleArchive = async (id) => {
    await updateDiagram(id, { archived: true });
    setAllDiagrams((d) => d.map((x) => (x.id === id ? { ...x, archived: true } : x)));
    toast({ title: 'Moved to archive' });
  };

  const handleLoadJson = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const raw = JSON.parse(text);
      const data = typeof raw.diagram_data === 'string' ? JSON.parse(raw.diagram_data) : raw;
      if (!data || !Array.isArray(data.nodes)) {
        throw new Error('This file does not contain a valid saved diagram.');
      }
      const baseName = (raw.title || data.title || file.name.replace(/\.json$/i, '') || 'Untitled diagram').replace(/\s*\(Template\)\s*$/, '');
      const inferredCategory = data.category || raw.category || (data.mode === 'plumbing' ? 'plumbing' : data.mode === 'layout' ? 'layout' : 'hvac');
      const inferredMode = data.mode || (inferredCategory === 'plumbing' ? 'plumbing' : inferredCategory === 'layout' ? 'layout' : 'wiring');
      const rec = await createDiagram({
        title: baseName,
        category: inferredCategory,
        diagram_data: JSON.stringify({
          nodes: data.nodes || [],
          wires: data.wires || [],
          lines: data.lines || [],
          labels: data.labels || [],
          title: baseName,
          category: inferredCategory,
          mode: inferredMode,
          info: data.info || {}
        }),
        is_template: false,
        archived: false
      });
      navigate(`/editor/${rec.id}`);
    } catch (err) {
      toast({ title: 'Could not load JSON', description: err.message, variant: 'destructive' });
    }
  };

  const handleNewFromTemplate = async (t) => {
    try {
      const rec = await createDiagram({
        title: t.title.replace(/\s*\(Template\)\s*$/, '') + ' copy',
        category: t.category,
        diagram_data: t.diagram_data,
        is_template: false,
        archived: false
      });
      navigate(`/editor/${rec.id}`);
    } catch (err) {
      toast({ title: 'Failed to create from template', description: err.message, variant: 'destructive' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <header className="mb-10 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-slate-400 text-sm font-medium mb-2">
              <img
                src="/branding/app-icon.png"
                alt=""
                className="h-6 w-6 rounded-lg ring-1 ring-slate-900/10"
              />
              Wiring Studio
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Wiring Diagrams</h1>
            <p className="mt-1 text-slate-500">Design and save HVAC, electrical and plumbing diagrams.</p>
          </div>
          <img
            src="/branding/logo-schematic.webp"
            alt=""
            aria-hidden="true"
            className="h-20 w-20 shrink-0 rounded-2xl object-cover shadow-sm ring-1 ring-slate-900/10 sm:h-24 sm:w-24"
          />
        </header>

        <div className="mb-8 flex flex-wrap gap-3">
          <Button onClick={() => navigate('/editor')} className="gap-1.5">
            <Plus className="h-4 w-4" /> New Diagram
          </Button>
          <Button variant="outline" onClick={() => navigate('/layout')} className="gap-1.5 border-teal-200 text-teal-700 hover:bg-teal-50">
            <Snowflake className="h-4 w-4" /> New Refrigeration Layout
          </Button>
          <Button variant="outline" onClick={() => navigate('/plumbing')} className="gap-1.5 border-cyan-200 text-cyan-700 hover:bg-cyan-50">
            <Droplets className="h-4 w-4" /> New Plumbing Diagram
          </Button>
          <Button variant="outline" onClick={() => importRef.current?.click()} className="gap-1.5">
            <Upload className="h-4 w-4" /> Load JSON
          </Button>
          <input ref={importRef} type="file" accept="application/json,.json" className="hidden" onChange={handleLoadJson} />
          <Button variant="outline" onClick={() => navigate('/archive')} className="gap-1.5">
            <ArchiveIcon className="h-4 w-4" /> Archive
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-800" />
          </div>
        ) : (
          <>
            {templates.length > 0 && (
              <section className="mb-10">
                <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-500 uppercase tracking-wide">
                  <LayoutTemplate className="h-4 w-4" /> Templates
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {templates.map((t) => {
                    const style = CATEGORY_STYLE[t.category] || CATEGORY_STYLE.hvac;
                    const Icon = style.icon;
                    let count = 0;
                    try { count = JSON.parse(t.diagram_data || '{}').nodes?.length || 0; } catch { /* ignore */ }
                    return (
                      <div key={t.id} className="group relative rounded-2xl border border-dashed border-slate-300 bg-white p-5 shadow-sm transition hover:shadow-md">
                        <div className="flex items-start justify-between">
                          <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl', style.bg)}>
                            <LayoutTemplate className="h-5 w-5" style={{ color: style.color }} />
                          </div>
                          <span className={cn('rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide', style.bg, style.text)}>
                            {style.label || t.category}
                          </span>
                        </div>
                        <h3 className="mt-4 truncate text-base font-semibold text-slate-900">{t.title}</h3>
                        <p className="mt-0.5 text-xs text-slate-400">{count} component{count === 1 ? '' : 's'}</p>
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <Button size="sm" onClick={() => handleNewFromTemplate(t)} className="gap-1.5">
                            <Copy className="h-3.5 w-3.5" /> New from template
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigate(`/editor/${t.id}`)}
                            className="gap-1.5"
                            title="Edit template"
                          >
                            <Pencil className="h-3.5 w-3.5" /> Edit
                          </Button>
                          <button
                            onClick={() => setDeleteTarget({ id: t.id, is_template: true })}
                            className="ml-auto rounded-md p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition"
                            title="Delete template"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {diagrams.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white py-20 text-center">
                <p className="text-slate-400 mb-4">No diagrams yet.</p>
                <Button onClick={() => navigate('/editor')} className="gap-1.5">
                  <Plus className="h-4 w-4" /> Create your first diagram
                </Button>
              </div>
            ) : (
              <section>
                {templates.length > 0 && (
                  <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-500 uppercase tracking-wide">
                    <Fan className="h-4 w-4" /> Your Diagrams
                  </h2>
                )}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {diagrams.map((d) => {
                    const style = CATEGORY_STYLE[d.category] || CATEGORY_STYLE.hvac;
                    const Icon = style.icon;
                    let count = 0;
                    try { count = JSON.parse(d.diagram_data || '{}').nodes?.length || 0; } catch { /* ignore */ }
                    return (
                      <div
                        key={d.id}
                        className="group relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                      >
                        <div className="flex items-start justify-between">
                          <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl', style.bg)}>
                            <Icon className="h-5 w-5" style={{ color: style.color }} />
                          </div>
                          <span className={cn('rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide', style.bg, style.text)}>
                            {style.label || d.category}
                          </span>
                        </div>
                        <h3 className="mt-4 truncate text-base font-semibold text-slate-900">{d.title}</h3>
                        <p className="mt-0.5 text-xs text-slate-400">{count} component{count === 1 ? '' : 's'}</p>

                        <div className="mt-4 flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => navigate(`/editor/${d.id}`)} className="gap-1.5">
                            <Pencil className="h-3.5 w-3.5" /> Open
                          </Button>
                          <button
                            onClick={() => handleArchive(d.id)}
                            className="rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
                            title="Move to archive"
                          >
                            <ArchiveIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setDeleteTarget({ id: d.id, is_template: false })}
                            className="ml-auto rounded-md p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition"
                            title="Delete diagram"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </>
        )}
      </div>
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => { if (!open) setDeleteTarget(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{deleteTarget?.is_template ? 'Delete template?' : 'Delete diagram?'}</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The item will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}