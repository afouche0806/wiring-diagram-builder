import React from 'react';
import { cn } from '@/lib/utils';

const CANVAS_W = 3000;
const CANVAS_H = 2000;

export const FOOTER_W = 1080;
export const FOOTER_H = 184;
const FOOTER_GAP = 44;
const FOOTER_MARGIN = 36;
const FOOTER_CHARS_PER_LINE = 52;
const FOOTER_LINE_H = 17;
// Wider fonts (bold names/titles) wrap sooner; keep these conservative so the
// computed height never ends up shorter than the rendered text.
const NAME_CHARS_PER_LINE = 34;
const TITLE_CHARS_PER_LINE = 40;
const CONTACT_CHARS_PER_LINE = 48;
const NAME_LINE_H = 26;
const TITLE_LINE_H = 22;
const CONTACT_LINE_H = 18;

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

const countLines = (text, charsPerLine = FOOTER_CHARS_PER_LINE) => {
  const value = String(text || '');
  if (!value.trim()) return 0;
  return value.split('\n').reduce((total, line) => total + Math.max(1, Math.ceil(line.length / charsPerLine)), 0);
};

export function getFooterHeight(info = {}, title = '') {
  const nameLines = countLines(info.companyName, NAME_CHARS_PER_LINE);
  const detailsLines = countLines(info.companyDetails);
  const contactLines = countLines(info.contactNo, CONTACT_CHARS_PER_LINE);
  const titleLines = countLines(title || info.title || 'Untitled diagram', TITLE_CHARS_PER_LINE);
  const infoLines = countLines(info.diagramInfo);
  const hasCompanyInfo = Boolean(info.companyName || info.companyDetails || info.contactNo);

  let leftHeight;
  if (hasCompanyInfo) {
    const parts = [];
    if (nameLines) parts.push(nameLines * NAME_LINE_H);
    if (detailsLines) parts.push(detailsLines * FOOTER_LINE_H);
    if (contactLines) parts.push(contactLines * CONTACT_LINE_H + 4);
    leftHeight = parts.reduce((sum, h) => sum + h, 0) + Math.max(0, parts.length - 1) * 4;
  } else {
    leftHeight = 15 + 4 + 17;
  }

  const titleHeight = titleLines ? titleLines * TITLE_LINE_H : TITLE_LINE_H;
  const infoHeight = infoLines ? infoLines * FOOTER_LINE_H + 4 : 18;
  const rightHeight = 15 + 4 + titleHeight + 4 + infoHeight;
  const contentHeight = Math.max(leftHeight, rightHeight, 104);
  // 44px vertical padding + border, plus a small safety allowance for wrapping.
  return Math.max(FOOTER_H, Math.ceil(contentHeight + 56));
}

/**
 * Place the title-block footer beneath the diagram contents, or at the bottom
 * centre of the sheet when the diagram is empty. Coordinates are in the canvas'
 * 3000x2000 logical space.
 */
export function getFooterRect(bounds, info = {}, title = '') {
  const height = getFooterHeight(info, title);
  if (!bounds) {
    return {
      left: (CANVAS_W - FOOTER_W) / 2,
      top: CANVAS_H - height - 48,
      width: FOOTER_W,
      height
    };
  }
  return {
    left: clamp(Math.round(bounds.centerX - FOOTER_W / 2), FOOTER_MARGIN, CANVAS_W - FOOTER_W - FOOTER_MARGIN),
    top: clamp(Math.round(bounds.maxY + FOOTER_GAP), FOOTER_MARGIN, CANVAS_H - height - FOOTER_MARGIN),
    width: FOOTER_W,
    height
  };
}

export default function DiagramFooter({ info, title, rect, onOpenInfo }) {
  const logoSrc = info.logo || '/branding/app-icon.png';
  const hasCompanyInfo = Boolean(info.companyName || info.companyDetails || info.contactNo);

  const handleClick = (e) => {
    e.stopPropagation();
    if (onOpenInfo) onOpenInfo();
  };

  return (
    <div
      data-diagram-footer
      role={onOpenInfo ? 'button' : undefined}
      tabIndex={onOpenInfo ? 0 : undefined}
      title={onOpenInfo ? 'Click to edit diagram details, company name and logo' : undefined}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (!onOpenInfo) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenInfo();
        }
      }}
      className={cn(
        "absolute flex select-none items-stretch gap-5 rounded-xl border-2 border-slate-300 bg-white px-6 py-5 text-slate-800 shadow-sm",
        onOpenInfo && "cursor-pointer transition hover:border-sky-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
      )}
      style={{
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        boxSizing: 'border-box'
      }}
    >
      <div className="flex w-40 shrink-0 items-center justify-center border-r border-slate-200 pr-5">
        <img
          src={logoSrc}
          alt=""
          draggable={false}
          className={cn(
            'object-contain',
            info.logo ? 'max-h-[104px] max-w-[150px]' : 'h-20 w-20 rounded-2xl'
          )}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 border-r border-slate-200 pr-5">
        {info.companyName && (
          <p className="shrink-0 whitespace-pre-wrap break-words text-[19px] font-bold leading-snug text-slate-900">{info.companyName}</p>
        )}
        {info.companyDetails && (
          <p className="shrink-0 whitespace-pre-wrap break-words text-[12px] leading-snug text-slate-600">
            {info.companyDetails}
          </p>
        )}
        {info.contactNo && (
          <p className="mt-1 shrink-0 whitespace-pre-wrap break-words text-[12px] font-semibold leading-snug text-slate-700">Contact: {info.contactNo}</p>
        )}
        {!hasCompanyInfo && (
          <div className="shrink-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Company details</p>
            <p className="mt-1 text-[12px] text-slate-400">Click to add company name, details and contact no.</p>
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
        <p className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Wiring diagram</p>
        <p className="shrink-0 whitespace-pre-wrap break-words text-[16px] font-bold leading-snug text-slate-900">{title?.trim() || 'Untitled diagram'}</p>
        {info.diagramInfo ? (
          <p className="mt-1 shrink-0 whitespace-pre-wrap break-words text-[12px] leading-snug text-slate-600">
            {info.diagramInfo}
          </p>
        ) : (
          <p className="mt-1 shrink-0 text-[12px] text-slate-400">Click to add diagram info.</p>
        )}
      </div>
    </div>
  );
}
