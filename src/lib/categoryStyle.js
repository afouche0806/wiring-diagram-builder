import { Zap, Fan, Snowflake, Droplets } from 'lucide-react';

export const CATEGORY_STYLE = {
  hvac: { color: '#0ea5e9', bg: 'bg-sky-50', text: 'text-sky-700', icon: Fan },
  electrical: { color: '#f59e0b', bg: 'bg-amber-50', text: 'text-amber-700', icon: Zap },
  mixed: { color: '#8b5cf6', bg: 'bg-violet-50', text: 'text-violet-700', icon: Zap },
  layout: { label: 'Refrigeration', color: '#14b8a6', bg: 'bg-teal-50', text: 'text-teal-700', icon: Snowflake },
  plumbing: { label: 'Plumbing', color: '#0284c7', bg: 'bg-cyan-50', text: 'text-cyan-700', icon: Droplets }
};