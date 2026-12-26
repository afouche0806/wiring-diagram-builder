import { base44 } from '@/api/base44Client';
import { appParams } from '@/lib/app-params';

const STORAGE_KEY = 'wiring_diagram_builder_records_v1';
const remoteEnabled = Boolean(appParams.appId);

const nowIso = () => new Date().toISOString();
const makeLocalId = () => `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const isLocalId = (id) => typeof id === 'string' && id.startsWith('local-');

const readLocal = () => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeLocal = (records) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (err) {
    if (err?.name === 'QuotaExceededError' || err?.code === 22 || err?.code === 1014) {
      throw new Error('Local storage is full. Delete some old diagrams or use a smaller logo image.');
    }
    throw err;
  }
};

const sortNewest = (records) =>
  [...records].sort((a, b) => String(b.created_date || '').localeCompare(String(a.created_date || '')));

const createLocal = (data = {}) => {
  const record = {
    id: makeLocalId(),
    title: data.title || 'Untitled diagram',
    category: data.category || 'hvac',
    diagram_data: data.diagram_data || '{"nodes":[],"wires":[],"lines":[],"labels":[]}',
    is_template: Boolean(data.is_template),
    archived: Boolean(data.archived),
    created_date: nowIso(),
    updated_date: nowIso()
  };
  const records = readLocal();
  records.push(record);
  writeLocal(records);
  return record;
};

const updateLocal = (id, patch = {}) => {
  const records = readLocal();
  const index = records.findIndex((r) => r.id === id);
  const updated = {
    ...(index >= 0 ? records[index] : { id, created_date: nowIso() }),
    ...patch,
    id,
    updated_date: nowIso()
  };
  if (index >= 0) records[index] = updated;
  else records.push(updated);
  writeLocal(records);
  return updated;
};

const deleteLocal = (id) => {
  const records = readLocal().filter((r) => r.id !== id);
  writeLocal(records);
  return { id };
};

export async function listDiagrams(limit = 100) {
  const local = readLocal();
  if (remoteEnabled) {
    try {
      const rows = await base44.entities.WiringDiagram.list('-created_date', limit);
      const remoteRows = Array.isArray(rows) ? rows : [];
      const remoteIds = new Set(remoteRows.map((r) => r.id));
      const merged = [...remoteRows, ...local.filter((r) => !remoteIds.has(r.id))];
      return sortNewest(merged).slice(0, limit);
    } catch (err) {
      console.warn('Base44 unavailable, using local diagram storage.', err);
    }
  }
  return sortNewest(local).slice(0, limit);
}

export async function getDiagram(id) {
  if (remoteEnabled && !isLocalId(id)) {
    try {
      return await base44.entities.WiringDiagram.get(id);
    } catch (err) {
      const local = readLocal().find((r) => r.id === id);
      if (local) return local;
      throw err;
    }
  }
  const local = readLocal().find((r) => r.id === id);
  if (!local) throw new Error('Diagram not found.');
  return local;
}

export async function createDiagram(data) {
  if (remoteEnabled) {
    try {
      return await base44.entities.WiringDiagram.create(data);
    } catch (err) {
      console.warn('Base44 unavailable, saving diagram locally.', err);
    }
  }
  return createLocal(data);
}

export async function updateDiagram(id, patch) {
  if (remoteEnabled && !isLocalId(id)) {
    try {
      return await base44.entities.WiringDiagram.update(id, patch);
    } catch (err) {
      console.warn('Base44 unavailable, updating diagram locally.', err);
    }
  }
  return updateLocal(id, patch);
}

export async function deleteDiagram(id) {
  if (remoteEnabled && !isLocalId(id)) {
    try {
      return await base44.entities.WiringDiagram.delete(id);
    } catch (err) {
      console.warn('Base44 unavailable, deleting diagram locally.', err);
    }
  }
  return deleteLocal(id);
}
