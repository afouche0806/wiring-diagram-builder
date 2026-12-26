import React from 'react';
import { getPipeStyle } from '@/components/diagram/WireColorPicker';

export default function Wire({ d, from, to, selected, onClick, color, pipeStyle, pipeColor }) {
  const pipe = pipeStyle ? getPipeStyle(pipeStyle) : null;
  const effectivePipeColor = pipeColor || pipe?.color;
  const isEarth = !pipe && color === 'earth';
  const strokeColor = pipe ? effectivePipeColor : isEarth ? 'url(#wire-earth)' : (color || '#334155');
  const dotColor = pipe ? effectivePipeColor : isEarth ? '#16a34a' : (color || '#334155');
  const baseWidth = pipe ? pipe.width : 2;
  const dash = pipe?.dash || undefined;
  return (
    <g onClick={onClick} className="cursor-pointer">
      <path d={d} fill="none" stroke="transparent" strokeWidth={16} />
      <path
        d={d}
        fill="none"
        stroke="#0f172a"
        strokeOpacity={0.25}
        strokeWidth={selected ? baseWidth + 2.5 : baseWidth + 1.5}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d={d}
        fill="none"
        stroke={selected ? '#0ea5e9' : strokeColor}
        strokeWidth={selected ? baseWidth + 1 : baseWidth}
        strokeDasharray={dash}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx={from.x} cy={from.y} r={3} fill={selected ? '#0ea5e9' : dotColor} stroke="#0f172a" strokeOpacity={0.25} />
      <circle cx={to.x} cy={to.y} r={3} fill={selected ? '#0ea5e9' : dotColor} stroke="#0f172a" strokeOpacity={0.25} />
    </g>
  );
}