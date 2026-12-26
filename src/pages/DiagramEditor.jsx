import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDiagram, createDiagram, updateDiagram } from '@/lib/diagramStore';
import { componentMap, terminalPos, nodeSize, normalizeRotation } from '@/components/diagram/componentLibrary';
import { routeWire, pointsToPathSmooth, occupyPath } from '@/components/diagram/wireRouter';
import ComponentPalette from '@/components/diagram/ComponentPalette';
import DiagramNode from '@/components/diagram/DiagramNode';
import Wire from '@/components/diagram/Wire';
import TextLabel from '@/components/diagram/TextLabel';
import Toolbar from '@/components/diagram/Toolbar';
import ZoomControls from '@/components/diagram/ZoomControls';
import DiagramFooter, { getFooterRect } from '@/components/diagram/DiagramFooter';
import DiagramInfoDialog from '@/components/diagram/DiagramInfoDialog';
import { getDefaultPipeStyle, getPipeStyle } from '@/components/diagram/WireColorPicker';
import { useToast } from '@/components/ui/use-toast';
import { cn } from '@/lib/utils';

const CANVAS_W = 3000;
const CANVAS_H = 2000;
const SNAP_GRID = 24;
const VIEW_MARGIN = 48;
const MIN_ZOOM = 0.1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.15;

const uid = () => Math.random().toString(36).slice(2, 10);
const DEFAULT_TITLES = {
  layout: 'Untitled refrigeration layout',
  plumbing: 'Untitled plumbing diagram'
};
const defaultTitleFor = (category) => DEFAULT_TITLES[category] || 'Untitled diagram';

const normalizeDiagramInfo = (raw) => ({
  diagramInfo: typeof raw?.diagramInfo === 'string' ? raw.diagramInfo : '',
  companyName: typeof raw?.companyName === 'string' ? raw.companyName : '',
  companyDetails: typeof raw?.companyDetails === 'string' ? raw.companyDetails : '',
  contactNo: typeof raw?.contactNo === 'string' ? raw.contactNo : '',
  logo: typeof raw?.logo === 'string' ? raw.logo : ''
});
const emptyDiagramInfo = () => normalizeDiagramInfo({});

const getBoundsWithFooter = (contentBounds, info, title) => {
  if (!contentBounds) return null;
  const footer = getFooterRect(contentBounds, info, title);
  const minX = Math.min(contentBounds.minX, footer.left);
  const minY = Math.min(contentBounds.minY, footer.top);
  const maxX = Math.max(contentBounds.maxX, footer.left + footer.width);
  const maxY = Math.max(contentBounds.maxY, footer.top + footer.height);
  return {
    minX,
    minY,
    maxX,
    maxY,
    width: Math.max(1, maxX - minX),
    height: Math.max(1, maxY - minY),
    centerX: (minX + maxX) / 2,
    centerY: (minY + maxY) / 2
  };
};

const snapToGrid = (v, step = SNAP_GRID) => Math.round(v / step) * step;
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const clampZoom = (z) => clamp(z, MIN_ZOOM, MAX_ZOOM);

const getLayout = (zoomLevel, viewportWidth, viewportHeight) => {
  const scaledW = CANVAS_W * zoomLevel;
  const scaledH = CANVAS_H * zoomLevel;
  const contentW = Math.max(scaledW + VIEW_MARGIN * 2, viewportWidth);
  const contentH = Math.max(scaledH + VIEW_MARGIN * 2, viewportHeight);
  return {
    scaledW,
    scaledH,
    contentW,
    contentH,
    offsetX: (contentW - scaledW) / 2,
    offsetY: (contentH - scaledH) / 2
  };
};

const getContentBounds = (nodes, lines, labels) => {
  if (!nodes.length && !lines.length && !labels.length) return null;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (const node of nodes) {
    const { w, h } = nodeSize(componentMap[node.type], node.rotation);
    minX = Math.min(minX, node.x);
    minY = Math.min(minY, node.y);
    maxX = Math.max(maxX, node.x + w);
    maxY = Math.max(maxY, node.y + h);
  }
  for (const line of lines) {
    minX = Math.min(minX, line.x1, line.x2);
    minY = Math.min(minY, line.y1, line.y2);
    maxX = Math.max(maxX, line.x1, line.x2);
    maxY = Math.max(maxY, line.y1, line.y2);
  }
  for (const label of labels) {
    const labelW = Math.min(240, Math.max(24, (label.text?.length || 0) * 7 + 8));
    minX = Math.min(minX, label.x);
    minY = Math.min(minY, label.y);
    maxX = Math.max(maxX, label.x + labelW);
    maxY = Math.max(maxY, label.y + 24);
  }

  return {
    minX,
    minY,
    maxX,
    maxY,
    width: Math.max(1, maxX - minX),
    height: Math.max(1, maxY - minY),
    centerX: (minX + maxX) / 2,
    centerY: (minY + maxY) / 2
  };
};

export default function DiagramEditor({ initialCategory = 'hvac' }) {
  const { diagramId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [title, setTitle] = useState(defaultTitleFor(initialCategory));
  const [category, setCategory] = useState(initialCategory);
  const [isTemplate, setIsTemplate] = useState(false);
  const [diagramInfo, setDiagramInfo] = useState(emptyDiagramInfo);
  const [infoOpen, setInfoOpen] = useState(false);
  const [nodes, setNodes] = useState([]);
  const [wires, setWires] = useState([]);
  const [lines, setLines] = useState([]);
  const [labels, setLabels] = useState([]);
  const [tool, setTool] = useState(null);
  const [selectedNodes, setSelectedNodes] = useState(new Set());
  const [selectedWire, setSelectedWire] = useState(null);
  const [selectedLine, setSelectedLine] = useState(null);
  const [selectedLabel, setSelectedLabel] = useState(null);
  const [editingLabel, setEditingLabel] = useState(null);
  const [pendingTerm, setPendingTerm] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(!!diagramId);
  const [zoom, setZoom] = useState(1);
  const [wireColor, setWireColor] = useState('#ef4444');
  const [pipeStyle, setPipeStyle] = useState(() => getDefaultPipeStyle(initialCategory === 'plumbing' ? 'plumbing' : 'layout'));
  const [pipeColor, setPipeColor] = useState('');
  const layoutMode = category === 'layout';
  const plumbingMode = category === 'plumbing';
  const pipeMode = plumbingMode ? 'plumbing' : layoutMode ? 'layout' : null;
  const editorMode = plumbingMode ? 'plumbing' : layoutMode ? 'layout' : 'wiring';
  const [removing, setRemoving] = useState(false);
  const [linePreview, setLinePreview] = useState(null);
  const [panMode, setPanMode] = useState(false);
  const [spacePressed, setSpacePressed] = useState(false);
  const [isPanning, setIsPanning] = useState(false);
  const [partsOpen, setPartsOpen] = useState(() => (typeof window === 'undefined' ? true : window.innerWidth >= 1024));
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });
  const lineDraftRef = useRef(null);

  const canvasRef = useRef(null);
  const viewportRef = useRef(null);
  const renderedZoomRef = useRef(1);
  const zoomRef = useRef(1);
  const pendingViewRef = useRef(null);
  const initialViewRef = useRef(null);
  const spaceHeldRef = useRef(false);
  const viewApiRef = useRef({});
  const panSessionRef = useRef(null);

  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const saveToHistory = (newNodes, newWires, newLines, newLabels) => {
    const newState = JSON.stringify({ nodes: newNodes, wires: newWires, lines: newLines, labels: newLabels });
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newState);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const undo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      const state = JSON.parse(history[newIndex]);
      setNodes(state.nodes);
      setWires(state.wires);
      setLabels(state.labels);
      setHistoryIndex(newIndex);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      const state = JSON.parse(history[newIndex]);
      setNodes(state.nodes);
      setWires(state.wires);
      setLabels(state.labels);
      setHistoryIndex(newIndex);
    }
  };

  useEffect(() => {
    if (!diagramId) {
      saveToHistory([], [], [], []);
      return;
    }
    setLoading(true);
    getDiagram(diagramId)
      .then((d) => {
        setTitle(d.title || 'Untitled diagram');
        setCategory(d.category || 'hvac');
        setIsTemplate(Boolean(d.is_template));
        setPipeStyle(getDefaultPipeStyle(d.category === 'plumbing' ? 'plumbing' : 'layout'));
        try {
          const parsed = JSON.parse(d.diagram_data || '{"nodes":[],"wires":[],"lines":[]}');
          setNodes(parsed.nodes || []);
          setWires(parsed.wires || []);
          setLines(parsed.lines || []);
          setLabels(parsed.labels || []);
          setDiagramInfo(normalizeDiagramInfo(parsed.info));
          saveToHistory(parsed.nodes || [], parsed.wires || [], parsed.lines || [], parsed.labels || []);
        } catch {
          setNodes([]);
          setWires([]);
          setLines([]);
          setLabels([]);
          setDiagramInfo(emptyDiagramInfo());
          saveToHistory([], [], [], []);
        }
      })
      .catch((err) => {
        toast({ title: 'Could not load diagram', description: err.message, variant: 'destructive' });
      })
      .finally(() => setLoading(false));
  }, [diagramId]);

  // ---- Viewport helpers: fit, centre, pointer zoom and panning ----
  const getEffectiveView = (vp) => {
    const pending = pendingViewRef.current;
    return {
      zoom: pending?.zoom ?? renderedZoomRef.current,
      left: pending?.left ?? vp.scrollLeft,
      top: pending?.top ?? vp.scrollTop
    };
  };

  const applyView = (nextZoom, left, top) => {
    const vp = viewportRef.current;
    const nz = clampZoom(nextZoom);
    if (!vp) {
      zoomRef.current = nz;
      setZoom(nz);
      return;
    }
    const vw = vp.clientWidth;
    const vh = vp.clientHeight;
    const nextLayout = getLayout(nz, vw, vh);
    const target = {
      zoom: nz,
      left: clamp(left, 0, Math.max(0, nextLayout.contentW - vw)),
      top: clamp(top, 0, Math.max(0, nextLayout.contentH - vh))
    };
    zoomRef.current = nz;
    if (nz === renderedZoomRef.current) {
      pendingViewRef.current = null;
      vp.scrollLeft = target.left;
      vp.scrollTop = target.top;
      setZoom(nz);
    } else {
      pendingViewRef.current = target;
      setZoom(nz);
    }
  };

  const zoomAt = (nextZoom, clientX, clientY) => {
    const vp = viewportRef.current;
    if (!vp) return;
    const vw = vp.clientWidth;
    const vh = vp.clientHeight;
    const rect = vp.getBoundingClientRect();
    const anchorX = (clientX ?? rect.left + vw / 2) - rect.left;
    const anchorY = (clientY ?? rect.top + vh / 2) - rect.top;
    const state = getEffectiveView(vp);
    const oldLayout = getLayout(state.zoom, vw, vh);
    const logicalX = (state.left + anchorX - oldLayout.offsetX) / state.zoom;
    const logicalY = (state.top + anchorY - oldLayout.offsetY) / state.zoom;
    const nz = clampZoom(nextZoom);
    const nextLayout = getLayout(nz, vw, vh);
    applyView(nz, logicalX * nz + nextLayout.offsetX - anchorX, logicalY * nz + nextLayout.offsetY - anchorY);
  };

  const centerOnPoint = (targetZoom, logicalX, logicalY) => {
    const vp = viewportRef.current;
    if (!vp) return;
    const vw = vp.clientWidth;
    const vh = vp.clientHeight;
    const nz = clampZoom(targetZoom);
    const layout = getLayout(nz, vw, vh);
    applyView(nz, logicalX * nz + layout.offsetX - vw / 2, logicalY * nz + layout.offsetY - vh / 2);
  };

  const fitView = () => {
    const vp = viewportRef.current;
    if (!vp) return;
    const vw = vp.clientWidth;
    const vh = vp.clientHeight;
    const contentBounds = getContentBounds(nodes, lines, labels);
    if (!contentBounds) {
      const nz = clampZoom(Math.min((vw - VIEW_MARGIN * 2) / CANVAS_W, (vh - VIEW_MARGIN * 2) / CANVAS_H));
      centerOnPoint(nz, CANVAS_W / 2, CANVAS_H / 2);
      return;
    }
    const bounds = getBoundsWithFooter(contentBounds, diagramInfo, title);
    const padding = 48;
    const nz = clampZoom(Math.min((vw - padding * 2) / bounds.width, (vh - padding * 2) / bounds.height, 1.25));
    centerOnPoint(nz, bounds.centerX, bounds.centerY);
  };

  const centerView = () => {
    const vp = viewportRef.current;
    if (!vp) return;
    const state = getEffectiveView(vp);
    const contentBounds = getContentBounds(nodes, lines, labels);
    const bounds = getBoundsWithFooter(contentBounds, diagramInfo, title);
    if (bounds) centerOnPoint(state.zoom, bounds.centerX, bounds.centerY);
    else centerOnPoint(state.zoom, CANVAS_W / 2, CANVAS_H / 2);
  };

  const resetZoom = () => zoomAt(1);
  const zoomBy = (delta) => zoomAt(zoomRef.current + delta);

  viewApiRef.current = { getEffectiveView, applyView, zoomAt, cancelDrag: () => setDragging(null) };

  useLayoutEffect(() => {
    renderedZoomRef.current = zoom;
    const vp = viewportRef.current;
    const pending = pendingViewRef.current;
    if (vp && pending && pending.zoom === zoom) {
      vp.scrollLeft = pending.left;
      vp.scrollTop = pending.top;
      pendingViewRef.current = null;
    }
  }, [zoom, viewportSize]);

  // Measure the scroll viewport and keep layout in sync with resizes.
  useEffect(() => {
    if (loading) return;
    const vp = viewportRef.current;
    if (!vp) return;
    const updateSize = () => {
      setViewportSize((prev) => {
        const width = vp.clientWidth;
        const height = vp.clientHeight;
        return prev.width === width && prev.height === height ? prev : { width, height };
      });
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(vp);
    window.addEventListener('resize', updateSize);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, [loading]);

  // On open: fit saved diagrams to their contents, or centre a new blank sheet at 100%.
  useEffect(() => {
    if (loading || viewportSize.width === 0) return;
    const key = diagramId || 'new';
    if (initialViewRef.current === key) return;
    const frame = requestAnimationFrame(() => {
      initialViewRef.current = key;
      const bounds = getContentBounds(nodes, lines, labels);
      if (bounds) fitView();
      else centerOnPoint(1, CANVAS_W / 2, CANVAS_H / 2);
    });
    return () => cancelAnimationFrame(frame);
  }, [loading, viewportSize.width, viewportSize.height, diagramId, nodes, lines, labels]);

  // Ctrl/Cmd + wheel zoom, and two-finger pinch zoom/pan on touch screens.
  useEffect(() => {
    if (loading) return;
    const vp = viewportRef.current;
    if (!vp) return;

    const onWheel = (e) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      const factor = Math.exp(-e.deltaY * 0.0015);
      const api = viewApiRef.current;
      api.zoomAt(zoomRef.current * factor, e.clientX, e.clientY);
    };

    let pinch = null;
    const getPinch = (touches) => {
      const [a, b] = touches;
      return {
        distance: Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY) || 1,
        x: (a.clientX + b.clientX) / 2,
        y: (a.clientY + b.clientY) / 2
      };
    };
    const onTouchStart = (e) => {
      if (e.touches.length !== 2) return;
      const api = viewApiRef.current;
      api.cancelDrag?.();
      const vpRect = vp.getBoundingClientRect();
      const point = getPinch(e.touches);
      const state = api.getEffectiveView(vp);
      const layout = getLayout(state.zoom, vp.clientWidth, vp.clientHeight);
      pinch = {
        startDistance: point.distance,
        startZoom: state.zoom,
        logicalX: (state.left + point.x - vpRect.left - layout.offsetX) / state.zoom,
        logicalY: (state.top + point.y - vpRect.top - layout.offsetY) / state.zoom
      };
      if (e.cancelable) e.preventDefault();
    };
    const onTouchMove = (e) => {
      if (!pinch || e.touches.length !== 2) return;
      if (e.cancelable) e.preventDefault();
      const point = getPinch(e.touches);
      const vpRect = vp.getBoundingClientRect();
      const nz = clampZoom(pinch.startZoom * (point.distance / pinch.startDistance));
      const layout = getLayout(nz, vp.clientWidth, vp.clientHeight);
      viewApiRef.current.applyView(
        nz,
        pinch.logicalX * nz + layout.offsetX - (point.x - vpRect.left),
        pinch.logicalY * nz + layout.offsetY - (point.y - vpRect.top)
      );
    };
    const onTouchEnd = (e) => {
      if (e.touches.length < 2) pinch = null;
    };

    vp.addEventListener('wheel', onWheel, { passive: false });
    vp.addEventListener('touchstart', onTouchStart, { passive: false });
    vp.addEventListener('touchmove', onTouchMove, { passive: false });
    vp.addEventListener('touchend', onTouchEnd);
    vp.addEventListener('touchcancel', onTouchEnd);
    return () => {
      vp.removeEventListener('wheel', onWheel);
      vp.removeEventListener('touchstart', onTouchStart);
      vp.removeEventListener('touchmove', onTouchMove);
      vp.removeEventListener('touchend', onTouchEnd);
      vp.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [loading]);

  // Hold Space to pan with the mouse, regardless of the active tool.
  useEffect(() => {
    const isInteractive = (target) => !!target?.closest?.('input, textarea, select, button, [contenteditable="true"]');
    const onKeyDown = (e) => {
      if (e.code !== 'Space' || isInteractive(e.target)) return;
      e.preventDefault();
      if (!spaceHeldRef.current) {
        spaceHeldRef.current = true;
        setSpacePressed(true);
      }
    };
    const onKeyUp = (e) => {
      if (e.code !== 'Space') return;
      spaceHeldRef.current = false;
      setSpacePressed(false);
    };
    const clearSpace = () => {
      spaceHeldRef.current = false;
      setSpacePressed(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearSpace);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearSpace);
    };
  }, []);

  const onViewportMouseDownCapture = (e) => {
    const vp = viewportRef.current;
    if (!vp) return;
    const shouldPan = e.button === 1 || (e.button === 0 && (panMode || spaceHeldRef.current));
    if (!shouldPan) return;
    e.preventDefault();
    e.stopPropagation();
    const session = { startX: e.clientX, startY: e.clientY, left: vp.scrollLeft, top: vp.scrollTop };
    panSessionRef.current = session;
    setIsPanning(true);
    const onMove = (ev) => {
      vp.scrollLeft = session.left - (ev.clientX - session.startX);
      vp.scrollTop = session.top - (ev.clientY - session.startY);
    };
    const onUp = () => {
      panSessionRef.current = null;
      setIsPanning(false);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  // Dragging a node
  useEffect(() => {
    if (!dragging) return;
    const onMove = (e) => {
      if (e.touches && e.touches.length > 1) return;
      if (e.touches && e.cancelable) e.preventDefault();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const dx = (clientX - dragging.startX) / zoom;
      const dy = (clientY - dragging.startY) / zoom;
      if (dragging.kind === 'label') {
        setLabels((ls) =>
          ls.map((l) => (l.id === dragging.id ? { ...l, x: dragging.origX + dx, y: dragging.origY + dy } : l))
        );
      } else if (dragging.kind === 'line') {
        setLines((ls) =>
          ls.map((l) =>
            l.id === dragging.id
              ? { ...l, x1: dragging.origX1 + dx, y1: dragging.origY1 + dy, x2: dragging.origX2 + dx, y2: dragging.origY2 + dy }
              : l
          )
        );
      } else if (dragging.type === 'nodes') {
        setNodes((ns) => {
          const next = ns.map((n) => ({ ...n }));
          const candidates = new Map();
          for (const id of dragging.ids) {
            const n = next.find((x) => x.id === id);
            if (!n) continue;
            const { w, h } = nodeSize(componentMap[n.type], n.rotation);
            const nx = clamp(snapToGrid(dragging.origPositions[n.id].x + dx, SNAP_GRID), 0, CANVAS_W - w);
            const ny = clamp(snapToGrid(dragging.origPositions[n.id].y + dy, SNAP_GRID), 0, CANVAS_H - h);
            candidates.set(id, { x: nx, y: ny, w, h });
          }
          for (const [id, c] of candidates) {
            for (const on of next) {
              if (dragging.ids.includes(on.id)) continue;
              const onSize = nodeSize(componentMap[on.type], on.rotation);
              if (rectsOverlap(c.x, c.y, c.w, c.h, on.x, on.y, onSize.w, onSize.h, 2)) return ns;
            }
          }
          const cArr = Array.from(candidates.entries());
          for (let i = 0; i < cArr.length; i++) {
            for (let j = i + 1; j < cArr.length; j++) {
              const ci = cArr[i][1], cj = cArr[j][1];
              if (rectsOverlap(ci.x, ci.y, ci.w, ci.h, cj.x, cj.y, cj.w, cj.h, 2)) return ns;
            }
          }
          return next.map((n) => {
            const c = candidates.get(n.id);
            return c ? { ...n, x: c.x, y: c.y } : n;
          });
        });
      }
    };
    const onUp = () => setDragging(null);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onUp);
    window.addEventListener('touchcancel', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
      window.removeEventListener('touchcancel', onUp);
    };
  }, [dragging, zoom]);

  // Undo/Redo & Delete key
  useEffect(() => {
    const onKey = (e) => {
      if ((e.key === 'z' || e.key === 'Z') && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
        return;
      }
      if ((e.key === 'y' || e.key === 'Y') && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        redo();
        return;
      }
      if ((e.key === 'r' || e.key === 'R') && selectedNodes.size > 0) {
        const tag = e.target?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;
        e.preventDefault();
        rotateSelected(e.shiftKey ? -90 : 90);
        return;
      }
      if ((e.key === 'Delete' || e.key === 'Backspace') && (selectedNodes.size > 0 || selectedWire || selectedLine || selectedLabel)) {
        const tag = e.target?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        e.preventDefault();
        deleteSelected();
      }
      if (e.key === 'Escape') {
        setPendingTerm(null);
        setSelectedNodes(new Set());
        setSelectedWire(null);
        setSelectedLine(null);
        setSelectedLabel(null);
        setEditingLabel(null);
        setTool(null);
        setPanMode(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedNodes, selectedWire, selectedLine, selectedLabel, history, historyIndex, nodes, wires, lines, labels]);

  const getCanvasPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: (e.clientX - rect.left) / zoom, y: (e.clientY - rect.top) / zoom };
  };

  const getTerminalAbs = (nodeId, termId) => {
    const node = nodes.find((n) => n.id === nodeId);
    if (!node) return null;
    const comp = componentMap[node.type];
    const term = comp?.terminals.find((t) => t.id === termId);
    if (!term) return null;
    const { w, h } = nodeSize(comp, 0);
    const p = terminalPos(term, w, h, node.rotation);
    return { x: node.x + p.x, y: node.y + p.y };
  };

  // Wires and free-draw lines are re-routed around parts whenever parts move.
  // Each routed path claims its cells so the next one keeps its own space.
  const { wireRoutes } = useMemo(() => {
    const occupied = new Set();
    const wireRoutes = wires
      .map((w) => {
        const fromNode = nodes.find((n) => n.id === w.from.node);
        const toNode = nodes.find((n) => n.id === w.to.node);
        const from = fromNode ? getTerminalAbs(w.from.node, w.from.term) : null;
        const to = toNode ? getTerminalAbs(w.to.node, w.to.term) : null;
        if (!from || !to) return null;
        const pts = routeWire(from, fromNode, to, toNode, nodes, occupied);
        occupyPath(pts, occupied);
        return { id: w.id, color: w.color, pipeStyle: w.pipeStyle, pipeColor: w.pipeColor, from, to, d: pointsToPathSmooth(pts, 6) };
      })
      .filter(Boolean);
    return { wireRoutes };
  }, [wires, nodes]);

  // Auto-connect a newly placed part to the nearest terminal of the closest existing part
  const autoConnect = (newNode, currentNodes, currentWires) => {
    if (currentNodes.length === 0) return { nodes: [...currentNodes, newNode], wires: currentWires };
    const newComp = componentMap[newNode.type];
    if (!newComp) return { nodes: [...currentNodes, newNode], wires: currentWires };
    const newSize = nodeSize(newComp, 0);
    /** @type {{d: number, from: {node: string, term: string}, to: {node: string, term: string}} | null} */
    let best = null;
    currentNodes.forEach((n) => {
      const comp = componentMap[n.type];
      if (!comp) return;
      const cSize = nodeSize(comp, 0);
      comp.terminals.forEach((t) => {
        const tp = terminalPos(t, cSize.w, cSize.h, n.rotation);
        newComp.terminals.forEach((nt) => {
          const np = terminalPos(nt, newSize.w, newSize.h, newNode.rotation);
          const d = Math.hypot(n.x + tp.x - (newNode.x + np.x), n.y + tp.y - (newNode.y + np.y));
          if (!best || d < best.d) {
            best = { d, from: { node: n.id, term: t.id }, to: { node: newNode.id, term: nt.id } };
          }
        });
      });
    });
    if (best) {
      const newWire = pipeMode
        ? { id: uid(), from: best.from, to: best.to, pipeStyle, pipeColor }
        : { id: uid(), from: best.from, to: best.to, color: wireColor };
      return { nodes: [...currentNodes, newNode], wires: [...currentWires, newWire] };
    }
    return { nodes: [...currentNodes, newNode], wires: currentWires };
  };

  const rectsOverlap = (ax, ay, aw, ah, bx, by, bw, bh, pad = 2) => {
    return ax < bx + bw - pad && ax + aw > bx + pad && ay < by + bh - pad && ay + ah > by + pad;
  };

  const onCanvasMouseDown = (e) => {
    if (!canvasRef.current.contains(e.target) || panMode) return;
    if (tool === 'text') {
      const pos = getCanvasPos(e);
      const nl = { id: uid(), x: pos.x, y: pos.y, text: '' };
      const nextLabels = [...labels, nl];
      setLabels(nextLabels);
      setEditingLabel(nl.id);
      setSelectedLabel(nl.id);
      setSelectedNodes(new Set());
      setSelectedWire(null);
      setSelectedLine(null);
      saveToHistory(nodes, wires, lines, nextLabels);
      return;
    }
    if (tool === 'line') {
      const pos = getCanvasPos(e);
      const d = { x1: pos.x, y1: pos.y, x2: pos.x, y2: pos.y };
      lineDraftRef.current = d;
      setLinePreview(d);
      return;
    }
    if (tool) {
      const pos = getCanvasPos(e);
      const comp = componentMap[tool];
      const { w, h } = nodeSize(comp);
      const snappedX = clamp(snapToGrid(pos.x - w / 2, SNAP_GRID), 0, CANVAS_W - w);
      const snappedY = clamp(snapToGrid(pos.y - h / 2, SNAP_GRID), 0, CANVAS_H - h);
      const overlaps = nodes.some((n) => {
        const ns = nodeSize(componentMap[n.type], n.rotation);
        return rectsOverlap(snappedX, snappedY, w, h, n.x, n.y, ns.w, ns.h, 2);
      });
      if (overlaps) {
        toast({ title: 'Cannot place here', description: 'Components cannot overlap. Move existing parts first.', variant: 'destructive' });
        return;
      }
      const newNode = { id: uid(), type: tool, x: snappedX, y: snappedY };
      setNodes([...nodes, newNode]);
      setSelectedNodes(new Set([newNode.id]));
      setSelectedWire(null);
      saveToHistory([...nodes, newNode], wires, lines, labels);
    } else {
      setSelectedNodes(new Set());
      setSelectedWire(null);
      setPendingTerm(null);
    }
  };

  const onCanvasMouseMove = (e) => {
    if (pendingTerm) setMousePos(getCanvasPos(e));
    if (lineDraftRef.current) {
      const pos = getCanvasPos(e);
      lineDraftRef.current = { ...lineDraftRef.current, x2: pos.x, y2: pos.y };
      setLinePreview(lineDraftRef.current);
    }
  };

  const onNodeBodyMouseDown = (e, node) => {
    e.stopPropagation();
    if (panMode) return;
    if (removing) {
      setNodes((ns) => ns.filter((n) => n.id !== node.id));
      setWires((ws) => ws.filter((w) => w.from.node !== node.id && w.to.node !== node.id));
      return;
    }

    let newSelection = new Set(selectedNodes);

    if (e.shiftKey) {
      if (newSelection.has(node.id)) newSelection.delete(node.id);
      else newSelection.add(node.id);
    } else {
      if (!newSelection.has(node.id)) {
        newSelection = new Set([node.id]);
      }
    }
    setSelectedNodes(newSelection);

    setSelectedWire(null);
    setDragging({
      type: 'nodes',
      ids: Array.from(newSelection),
      startX: e.clientX,
      startY: e.clientY,
      origPositions: nodes.reduce((acc, n) => {
        if (newSelection.has(n.id)) {
          acc[n.id] = { x: n.x, y: n.y };
        }
        return acc;
      }, {})
    });
  };

  const onNodeBodyTouchStart = (e, node) => {
    if (!e.touches || e.touches.length !== 1 || panMode) return;
    e.stopPropagation();
    if (removing) {
      setNodes((ns) => ns.filter((n) => n.id !== node.id));
      setWires((ws) => ws.filter((w) => w.from.node !== node.id && w.to.node !== node.id));
      return;
    }
    const touch = e.touches[0];
    let newSelection = new Set(selectedNodes);
    if (!newSelection.has(node.id)) {
      newSelection = new Set([node.id]);
    }
    setSelectedNodes(newSelection);
    setSelectedWire(null);
    setDragging({
      type: 'nodes',
      ids: Array.from(newSelection),
      startX: touch.clientX,
      startY: touch.clientY,
      origPositions: nodes.reduce((acc, n) => {
        if (newSelection.has(n.id)) {
          acc[n.id] = { x: n.x, y: n.y };
        }
        return acc;
      }, {})
    });
  };

  const onTerminalClick = (nodeId, termId) => {
    if (!pendingTerm) {
      setPendingTerm({ node: nodeId, term: termId });
      setSelectedNodes(new Set());
      setSelectedWire(null);
      return;
    }
    if (pendingTerm.node === nodeId && pendingTerm.term === termId) {
      setPendingTerm(null);
      return;
    }
    const exists = wires.some(
      (w) =>
        (w.from.node === pendingTerm.node && w.from.term === pendingTerm.term && w.to.node === nodeId && w.to.term === termId) ||
        (w.from.node === nodeId && w.from.term === termId && w.to.node === pendingTerm.node && w.to.term === pendingTerm.term)
    );
    if (!exists) {
      setWires((ws) => [...ws, pipeMode
        ? { id: uid(), from: pendingTerm, to: { node: nodeId, term: termId }, pipeStyle, pipeColor }
        : { id: uid(), from: pendingTerm, to: { node: nodeId, term: termId }, color: wireColor }]);
    }
    setPendingTerm(null);
  };

  const onWireClick = (e, wireId) => {
    e.stopPropagation();
    if (removing) {
      setWires((ws) => ws.filter((w) => w.id !== wireId));
      return;
    }
    setSelectedWire(wireId);
    setSelectedNodes(new Set());
    setSelectedLine(null);
    setPendingTerm(null);
  };

  const onLineClick = (e, lineId) => {
    e.stopPropagation();
    if (removing) {
      setLines((ls) => ls.filter((l) => l.id !== lineId));
      return;
    }
    const line = lines.find((l) => l.id === lineId);
    if (!line) return;

    setSelectedLine(lineId);
    setSelectedNodes(new Set());
    setSelectedWire(null);
    setPendingTerm(null);

    setDragging({
      id: lineId,
      kind: 'line',
      startX: e.clientX,
      startY: e.clientY,
      origX1: line.x1,
      origY1: line.y1,
      origX2: line.x2,
      origY2: line.y2
    });
  };

  const onLabelBodyMouseDown = (e, label) => {
    e.stopPropagation();
    if (removing) {
      setLabels((ls) => ls.filter((l) => l.id !== label.id));
      return;
    }
    if (editingLabel) return;
    setSelectedLabel(label.id);
    setSelectedNodes(new Set());
    setSelectedWire(null);
    setSelectedLine(null);
    setPendingTerm(null);
    setDragging({ id: label.id, kind: 'label', startX: e.clientX, startY: e.clientY, origX: label.x, origY: label.y });
  };

  const startLabelEdit = (id) => {
    setEditingLabel(id);
    setSelectedLabel(id);
  };

  const endLabelEdit = () => {
    setEditingLabel(null);
    setLabels((ls) => ls.filter((l) => l.text.trim() !== ''));
  };

  const onLabelTextChange = (id, text) => {
    setLabels((ls) => ls.map((l) => (l.id === id ? { ...l, text } : l)));
  };

  const rotateSelected = (delta = 90) => {
    if (selectedNodes.size === 0) return;
    const nextNodes = nodes.map((n) => {
      if (!selectedNodes.has(n.id)) return n;
      const comp = componentMap[n.type];
      if (!comp) return n;
      const oldRot = normalizeRotation(n.rotation);
      const newRot = normalizeRotation(oldRot + delta);
      const oldSize = nodeSize(comp, oldRot);
      const newSize = nodeSize(comp, newRot);
      const cx = n.x + oldSize.w / 2;
      const cy = n.y + oldSize.h / 2;
      const nx = clamp(Math.round(cx - newSize.w / 2), 0, CANVAS_W - newSize.w);
      const ny = clamp(Math.round(cy - newSize.h / 2), 0, CANVAS_H - newSize.h);
      return { ...n, x: nx, y: ny, rotation: newRot };
    });
    setNodes(nextNodes);
    saveToHistory(nextNodes, wires, lines, labels);
  };

  const deleteSelected = () => {
    let nextNodes = nodes;
    let nextWires = wires;
    let nextLines = lines;
    let nextLabels = labels;
    
    if (selectedNodes.size > 0) {
      nextNodes = nodes.filter((n) => !selectedNodes.has(n.id));
      nextWires = wires.filter((w) => !selectedNodes.has(w.from.node) && !selectedNodes.has(w.to.node));
      setNodes(nextNodes);
      setWires(nextWires);
      setSelectedNodes(new Set());
    } else if (selectedWire) {
      nextWires = wires.filter((w) => w.id !== selectedWire);
      setWires(nextWires);
      setSelectedWire(null);
    } else if (selectedLine) {
      nextLines = lines.filter((l) => l.id !== selectedLine);
      setLines(nextLines);
      setSelectedLine(null);
    } else if (selectedLabel) {
      nextLabels = labels.filter((l) => l.id !== selectedLabel);
      setLabels(nextLabels);
      setSelectedLabel(null);
    }
    
    saveToHistory(nextNodes, nextWires, nextLines, nextLabels);
  };

  const serializeDiagram = (diagramTitle = title) => JSON.stringify({
    nodes,
    wires,
    lines,
    labels,
    title: diagramTitle,
    category,
    mode: editorMode,
    info: diagramInfo
  });

  const downloadJson = (filename) => {
    const blob = new Blob([serializeDiagram()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const baseTitle = title.trim() || defaultTitleFor(category);
      const savedTitle = isTemplate
        ? `${baseTitle.replace(/\s*\(Template\)\s*$/, '').trim() || defaultTitleFor(category)} (Template)`
        : baseTitle;
      const payload = {
        title: savedTitle,
        category,
        diagram_data: serializeDiagram(savedTitle),
        archived: false,
        is_template: isTemplate
      };
      if (diagramId) {
        await updateDiagram(diagramId, payload);
        if (savedTitle !== title) setTitle(savedTitle);
        toast({ title: isTemplate ? 'Template updated' : 'Diagram saved' });
      } else {
        const rec = await createDiagram(payload);
        if (savedTitle !== title) setTitle(savedTitle);
        toast({ title: 'Diagram saved' });
        if (rec?.id) navigate(`/editor/${rec.id}`, { replace: true });
      }
    } catch (err) {
      toast({ title: 'Save failed', description: err.message, variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAsTemplate = async () => {
    if (isTemplate) return;
    setSaving(true);
    try {
      const templateTitle = `${title.trim() || defaultTitleFor(category)} (Template)`;
      await createDiagram({
        title: templateTitle,
        category,
        diagram_data: serializeDiagram(templateTitle),
        is_template: true,
        archived: false
      });
      toast({ title: 'Template saved', description: `"${templateTitle}" is now available on the dashboard.` });
    } catch (err) {
      toast({ title: 'Template save failed', description: err.message, variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadJson = () => {
    try {
      downloadJson(`${title.trim() || 'diagram'}.json`);
      toast({ title: 'Diagram downloaded to your computer' });
    } catch (err) {
      toast({ title: 'Download failed', description: err.message, variant: 'destructive' });
    }
  };

  const closePartsIfNarrow = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) setPartsOpen(false);
  };

  const handleCategoryChange = (nextCategory) => {
    if (nextCategory === category) return;
    setCategory(nextCategory);
    setTool(null);
    setPendingTerm(null);
    if (nextCategory === 'plumbing' || nextCategory === 'layout') {
      setPipeStyle(getDefaultPipeStyle(nextCategory));
    }
  };

  const handleSelectTool = (nextTool) => {
    setTool(nextTool);
    setRemoving(false);
    setPanMode(false);
    closePartsIfNarrow();
  };

  const handleToggleRemove = () => {
    setTool(null);
    setRemoving((prev) => !prev);
    setPanMode(false);
    closePartsIfNarrow();
  };

  const handleTogglePan = () => {
    setPanMode((prev) => {
      const next = !prev;
      if (next) {
        setTool(null);
        setRemoving(false);
        setPendingTerm(null);
      }
      return next;
    });
  };

  const handleToggleParts = () => setPartsOpen((open) => !open);

  let hintText = plumbingMode
    ? 'Place plumbing fixtures and fittings, then click two matching ports to connect a pipe. Choose hot, cold, waste, vent or gas pipe in the toolbar.'
    : layoutMode
      ? 'Place refrigeration equipment, then click two matching ports to connect a pipe. Choose the pipe type and colour in the toolbar.'
      : 'Select a part in the Parts panel, then click the canvas to place it. Drag to move (snaps to grid). Click terminals to wire.';
  if (pendingTerm) {
    hintText = pipeMode ? 'Click another port to connect the pipe — Esc to cancel.' : 'Click another terminal to connect — Esc to cancel.';
  } else if (removing) {
    hintText = 'Remove mode: click a component or wire to delete it. Click “Remove Parts” again to exit.';
  } else if (panMode || spacePressed) {
    hintText = 'Pan mode: drag the canvas to move around. Release Space or turn off the Hand tool to return to editing.';
  } else if (tool === 'line') {
    hintText = 'Draw line: drag on the canvas (routes around components). Choose a color in the Parts panel.';
  } else if (tool === 'text') {
    hintText = 'Click the canvas to add a text label. Double-click a label to edit it.';
  } else if (tool) {
    hintText = `Placing ${componentMap[tool]?.label || 'part'} — click the canvas to drop (snaps to grid).`;
  } else if (selectedNodes.size > 0) {
    hintText = 'Drag to move. Press R to rotate 90° (Shift+R rotates back).';
  }

  const layout = getLayout(zoom, viewportSize.width, viewportSize.height);
  const gridSize = zoom < 0.55 ? SNAP_GRID * 4 : SNAP_GRID;
  const gridColor = zoom < 0.55 ? '#dbe3ec' : '#e2e8f0';

  const hasSelection = !!(selectedNodes.size > 0 || selectedWire || selectedLine || selectedLabel);
  const contentBounds = useMemo(() => getContentBounds(nodes, lines, labels), [nodes, lines, labels]);
  const footerRect = getFooterRect(contentBounds, diagramInfo, title);

  if (loading) return (
    <div className="flex h-screen items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-800" />
    </div>
  );

  return (
    <div className="flex h-screen flex-col bg-slate-50">
      <Toolbar
        title={title}
        category={category}
        onTitleChange={setTitle}
        onCategoryChange={handleCategoryChange}
        onBack={() => navigate('/')}
        onSave={handleSave}
        onSaveAsTemplate={handleSaveAsTemplate}
        onDownloadJson={handleDownloadJson}
        onDeleteSelected={deleteSelected}
        onRotateSelected={() => rotateSelected(90)}
        hasSelectedNodes={selectedNodes.size > 0}
        hasSelection={hasSelection}
        saving={saving}
        isTemplate={isTemplate}
        canvasRef={canvasRef}
        nodes={nodes}
        labels={labels}
        lines={lines}
        onUndo={undo}
        onRedo={redo}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
        partsOpen={partsOpen}
        onToggleParts={handleToggleParts}
        removing={removing}
        onToggleRemove={handleToggleRemove}
        wireColor={wireColor}
        onWireColorChange={setWireColor}
        pipeMode={pipeMode}
        pipeStyle={pipeStyle}
        onPipeStyleChange={setPipeStyle}
        pipeColor={pipeColor}
        onPipeColorChange={setPipeColor}
        info={diagramInfo}
        onOpenDiagramInfo={() => setInfoOpen(true)}
      />

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <ComponentPalette
          tool={tool}
          removing={removing}
          partsOpen={partsOpen}
          panMode={panMode}
          layoutMode={layoutMode}
          plumbingMode={plumbingMode}
          onClose={() => setPartsOpen(false)}
          onSelectTool={handleSelectTool}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <div
            ref={viewportRef}
            onMouseDownCapture={onViewportMouseDownCapture}
            className={cn(
              "relative flex-1 overflow-auto overscroll-contain bg-slate-200/70",
              (panMode || spacePressed) && "cursor-grab [&_*]:cursor-grab",
              isPanning && "cursor-grabbing select-none [&_*]:cursor-grabbing"
            )}
          >
            <div className="relative overflow-hidden" style={{ width: layout.contentW, height: layout.contentH }}>
              <div
                ref={canvasRef}
                onMouseDown={onCanvasMouseDown}
                onMouseMove={onCanvasMouseMove}
                className={cn('absolute', tool && !panMode && 'cursor-crosshair')}
                style={{
                  left: layout.offsetX,
                  top: layout.offsetY,
                  width: CANVAS_W,
                  height: CANVAS_H,
                  transform: `scale(${zoom})`,
                  transformOrigin: '0 0',
                  backgroundColor: '#ffffff',
                  backgroundImage:
                    `linear-gradient(${gridColor} 1px, transparent 1px), linear-gradient(90deg, ${gridColor} 1px, transparent 1px)`,
                  backgroundSize: `${gridSize}px ${gridSize}px`,
                  boxShadow: '0 0 0 1px rgba(148, 163, 184, 0.5), 0 18px 45px -22px rgba(15, 23, 42, 0.45)'
                }}
              >
                <svg className="absolute inset-0" width={CANVAS_W} height={CANVAS_H} style={{ overflow: 'visible' }}>
                  <defs>
                    <pattern id="wire-earth" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)">
                      <rect width="8" height="8" fill="#16a34a" />
                      <rect width="4" height="8" fill="#facc15" />
                    </pattern>
                  </defs>
                  <rect x={0} y={0} width={CANVAS_W} height={CANVAS_H} fill="none" pointerEvents="all" />
                  {wireRoutes.map((r) => (
                    <Wire
                      key={r.id}
                      d={r.d}
                      from={r.from}
                      to={r.to}
                      selected={selectedWire === r.id}
                      color={r.color}
                      pipeStyle={r.pipeStyle}
                      pipeColor={r.pipeColor}
                      onClick={(e) => onWireClick(e, r.id)}
                    />
                  ))}
                  {pendingTerm &&
                    (() => {
                      const from = getTerminalAbs(pendingTerm.node, pendingTerm.term);
                      if (!from) return null;
                      const previewPipe = pipeMode ? getPipeStyle(pipeStyle) : null;
                      const previewColor = previewPipe ? (pipeColor || previewPipe.color) : wireColor === 'earth' ? 'url(#wire-earth)' : wireColor;
                      return (
                        <path
                          d={`M ${from.x} ${from.y} L ${mousePos.x} ${mousePos.y}`}
                          fill="none"
                          stroke={previewColor}
                          strokeWidth={previewPipe ? previewPipe.width : 2}
                          strokeDasharray={previewPipe?.dash || '5 4'}
                        />
                      );
                    })()}
                </svg>

                {nodes.map((node) => (
                  <DiagramNode
                    key={node.id}
                    node={node}
                    selected={selectedNodes.has(node.id)}
                    pendingTerm={pendingTerm}
                    removing={removing}
                    panMode={panMode}
                    onBodyMouseDown={(e) => onNodeBodyMouseDown(e, node)}
                    onBodyTouchStart={(e) => onNodeBodyTouchStart(e, node)}
                    onTerminalClick={onTerminalClick}
                  />
                ))}

                {labels.map((label) => (
                  <TextLabel
                    key={label.id}
                    label={label}
                    selected={selectedLabel === label.id}
                    editing={editingLabel === label.id}
                    removing={removing}
                    onBodyMouseDown={onLabelBodyMouseDown}
                    onEdit={startLabelEdit}
                    onEndEdit={endLabelEdit}
                    onTextChange={onLabelTextChange}
                  />
                ))}

                <DiagramFooter info={diagramInfo} title={title} rect={footerRect} onOpenInfo={() => setInfoOpen(true)} />
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-1.5 border-t border-slate-200 bg-white px-3 py-2 sm:flex-row sm:items-center sm:gap-3">
            <p className="min-w-0 flex-1 text-[11px] font-medium leading-snug text-slate-600" title={hintText}>
              {hintText}
            </p>
            <div className="flex shrink-0 justify-center sm:justify-end">
              <ZoomControls
                zoom={zoom}
                onZoomOut={() => zoomBy(-ZOOM_STEP)}
                onZoomIn={() => zoomBy(ZOOM_STEP)}
                onResetZoom={resetZoom}
                onFit={fitView}
                onCenter={centerView}
                panMode={panMode}
                onTogglePan={handleTogglePan}
              />
            </div>
          </div>
        </div>
      </div>

      <DiagramInfoDialog
        open={infoOpen}
        onOpenChange={setInfoOpen}
        info={diagramInfo}
        onChange={setDiagramInfo}
      />
    </div>
  );
}