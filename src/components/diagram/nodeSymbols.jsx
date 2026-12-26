import React from 'react';

const S = { stroke: '#475569', strokeWidth: 2, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
const Sf = (fill = '#f1f5f9') => ({ ...S, fill });
const T = (x, y, txt, size = 10) => (
  <text x={x} y={y} fontSize={size} textAnchor="middle" fontWeight="700" fill="#334155" stroke="none">{txt}</text>
);
const dot = (cx, cy, r = 2.5) => <circle cx={cx} cy={cy} r={r} fill="#475569" stroke="none" />;

const motorCircle = (txt) => (
  <g {...S}>
    <circle cx={52} cy={26} r={16} fill="#e2e8f0" />
    <circle cx={52} cy={26} r={16} />
    <circle cx={52} cy={26} r={10} fill="#f8fafc" />
    {T(52, 30, txt, 10)}
    <path d="M36 26 h2 M66 26 h2 M52 10 v2 M52 42 v2" strokeWidth={1.5} />
  </g>
);

const threePhaseBox = (txt) => (
  <g {...S}>
    <rect x={30} y={10} width={44} height={34} rx={4} fill="#e2e8f0" />
    <rect x={30} y={10} width={44} height={34} rx={4} />
    <path d="M38 27 h28 M52 15 v24" strokeWidth={1.5} />
    {T(52, 52, txt, 8)}
  </g>
);

const breakerContact = (x, label) => (
  <g key={x}>
    <rect x={x - 6} y={16} width={12} height={34} rx={2} fill="#cbd5e1" stroke="#475569" strokeWidth={1.5} />
    <path d={`M${x} 21 v12`} strokeWidth={2} />
    <path d={`M${x - 5} 35 L${x + 5} 47`} strokeWidth={2.5} />
    {label ? <text x={x} y={12} fontSize={6} textAnchor="middle" fill="#334155" stroke="none" fontWeight="700">{label}</text> : null}
  </g>
);

// Symbols are authored in the 104-wide grid, centred on x=52. Parts whose
// card is narrower than 104 need an explicit viewport centred on that grid
// instead of letting the card width clip the right-hand side of the symbol.
const centredViewBox = (w) => `${52 - w / 2} 0 ${w} 74`;
const VIEWBOX_50 = centredViewBox(50);
const VIEWBOX_60 = centredViewBox(60);

export const SYMBOL_VIEWBOX = {
  breaker: VIEWBOX_50,
  breaker_1phase: VIEWBOX_50,
  breaker_10a: VIEWBOX_50,
  breaker_20a: VIEWBOX_50,
  cb_1p_5a: VIEWBOX_50,
  cb_1p_6a: VIEWBOX_50,
  cb_1p_16a: VIEWBOX_50,
  cb_1p_25a: VIEWBOX_50,
  cb_1p_32a: VIEWBOX_50,
  cb_1p_40a: VIEWBOX_50,
  cb_1p_63a: VIEWBOX_50,
  main_switch_1p: VIEWBOX_60,
  isolator_1p_30a: VIEWBOX_60,
  isolator_1p_60a: VIEWBOX_60,
  elcb_1p_63a: VIEWBOX_60,
  door_switch: VIEWBOX_50
};

const symbols = {
  rotary_compressor: (
    <g {...S}>
      <ellipse cx={52} cy={36} rx={26} ry={22} fill="#e2e8f0" />
      <ellipse cx={52} cy={36} rx={26} ry={22} />
      <rect x={36} y={10} width={32} height={14} rx={3} fill="#cbd5e1" />
      <rect x={36} y={10} width={32} height={14} rx={3} />
      <circle cx={52} cy={40} r={6} fill="#94a3b8" />
      {T(52, 58, 'COMP', 8)}
    </g>
  ),
  single_phase_compressor: (
    <g {...S}>
      <ellipse cx={52} cy={36} rx={26} ry={22} fill="#e2e8f0" />
      <ellipse cx={52} cy={36} rx={26} ry={22} />
      <rect x={34} y={10} width={36} height={14} rx={3} fill="#cbd5e1" />
      <rect x={34} y={10} width={36} height={14} rx={3} />
      {T(52, 21, 'C S R', 7)}
      <circle cx={52} cy={40} r={6} fill="#94a3b8" />
    </g>
  ),
  compressor_3phase: threePhaseBox('3~'),
  condenser_3phase: threePhaseBox('3~ FAN'),
  condenser_fan: (
    <g {...S}>
      <circle cx={52} cy={28} r={17} fill="#e2e8f0" />
      <circle cx={52} cy={28} r={17} />
      <circle cx={52} cy={28} r={4} fill="#475569" />
      <path d="M52 28 L52 12 M52 28 L66 36 M52 28 L38 36" strokeWidth={2.2} />
      <path d="M52 12 Q60 20 52 28 Q44 20 52 12" fill="#cbd5e1" stroke="none" />
    </g>
  ),
  blower_motor: motorCircle('M'),
  motor: motorCircle('M'),
  evaporator: (
    <g {...S}>
      <rect x={18} y={10} width={68} height={36} rx={3} />
      <path d="M26 46 L32 10 M38 46 L44 10 M50 46 L56 10 M62 46 L68 10" strokeWidth={1} />
    </g>
  ),
  heating_element: (
    <g {...S}>
      <path d="M20 37 L30 37 L35 47 L45 27 L55 47 L65 27 L75 47 L80 37 L90 37" strokeWidth={2} />
    </g>
  ),
  solenoid_valve: (
    <g {...S}>
      <path d="M30 10 L74 10 L52 30 Z" />
      <path d="M52 30 V60" />
      <rect x={42} y={60} width={20} height={10} rx={1} />
    </g>
  ),
  drain_heater: (
    <g {...S}>
      <path d="M20 30 Q35 15 52 30 T84 30" strokeWidth={2} />
      <path d="M20 45 Q35 30 52 45 T84 45" strokeWidth={2} />
    </g>
  ),
  '3-phase_overload': (
    <g {...S}>
      <rect x={20} y={15} width={64} height={30} rx={2} />
      {T(52, 33, 'OL', 10)}
    </g>
  ),
  thermostat: (
    <g {...S}>
      <path d="M52 8 V36" />
      <circle cx={52} cy={41} r={6} />
      <path d="M60 15 h6 M60 21 h6 M60 27 h6" strokeWidth={1.2} />
    </g>
  ),
  digital_controller: (
    <g {...S}>
      <rect x={20} y={8} width={64} height={42} rx={4} />
      <rect x={30} y={16} width={44} height={13} rx={1} strokeWidth={1.2} />
      {dot(38, 40, 1.8)}
      {dot(52, 40, 1.8)}
      {dot(66, 40, 1.8)}
    </g>
  ),
  contactor: (
    <g {...S}>
      <path d="M52 6 L58 20" />
      <rect x={40} y={26} width={24} height={16} rx={2} />
      <path d="M52 42 V68" />
    </g>
  ),
  capacitor: (
    <g {...S}>
      <rect x={38} y={14} width={28} height={42} rx={4} fill="#cbd5e1" />
      <rect x={38} y={14} width={28} height={42} rx={4} />
      <path d="M52 6 V14 M52 56 V68" strokeWidth={2.5} />
      <path d="M44 30 h16" strokeWidth={2} />
      <text x={52} y={48} fontSize={7} textAnchor="middle" fill="#334155" stroke="none" fontWeight="700">MF</text>
    </g>
  ),
  relay: (
    <g {...S}>
      <path d="M52 6 V22 M52 52 V68" />
      <rect x={36} y={22} width={32} height={30} rx={2} />
      {T(52, 41, 'CR', 9)}
    </g>
  ),
  auxiliary_2point: (
    <g {...S}>
      <path d="M15 6 V18 M15 18 L25 48 M15 58 V68" />
      {T(35, 34, 'NO/NC', 7)}
    </g>
  ),
  auxiliary: (
    <g {...S}>
      <path d="M10 6 V18 M10 18 L18 46 M10 54 V68" />
      <path d="M40 6 V18 M40 18 L32 46 M40 54 V68" />
      {T(25, 34, 'AUX', 8)}
    </g>
  ),
  transformer: (
    <g {...S}>
      <path d="M52 6 V16 M52 51 V68" />
      <circle cx={52} cy={27} r={11} />
      <circle cx={52} cy={40} r={11} />
    </g>
  ),
  pressure_switch: (
    <g {...S}>
      <path d="M52 10 L60 52" />
      {T(38, 42, 'PS', 9)}
    </g>
  ),
  crankcase_heater: (
    <g {...S}>
      <path d="M30 45 Q52 20 74 45" strokeWidth={2} />
      {T(52, 25, 'CCH', 9)}
    </g>
  ),
  precision_timer: (
    <g {...S}>
      <rect x={28} y={8} width={48} height={40} rx={4} />
      <circle cx={52} cy={26} r={11} strokeWidth={1.5} />
      <path d="M52 26 V20 M52 26 H57" strokeWidth={1.5} />
      {dot(36, 42, 1.8)}
      {dot(68, 42, 1.8)}
    </g>
  ),
  phase_failure_relay: (
    <g {...S}>
      <rect x={28} y={8} width={48} height={40} rx={4} />
      {T(52, 29, 'PFR', 8)}
    </g>
  ),
  potential_relay: (
    <g {...S}>
      <rect x={14} y={14} width={76} height={46} rx={4} fill="#f8fafc" />
      <rect x={14} y={14} width={76} height={46} rx={4} />
      <rect x={34} y={26} width={16} height={22} rx={2} strokeWidth={1.5} />
      <path d="M34 32 h16 M34 38 h16 M34 44 h16" strokeWidth={1} />
      <path d="M62 28 L54 46" strokeWidth={1.6} />
      <circle cx={62} cy={28} r={2} fill="#475569" stroke="none" />
      <circle cx={54} cy={46} r={2} fill="#475569" stroke="none" />
      {T(52, 68, 'POT RELAY', 6)}
    </g>
  ),
  battery: (
    <g {...S}>
      <path d="M52 6 V26 M34 26 H70 M46 36 H58 M52 36 V68" />
    </g>
  ),
  resistor: (
    <g {...S}>
      <path d="M52 6 V16 L40 24 L64 40 L40 56 L52 62 V68" />
    </g>
  ),
  switch: (
    <g {...S}>
      {dot(52, 12)}
      {dot(52, 62)}
      <path d="M52 14 L64 58" />
    </g>
  ),
  receptacle: (
    <g {...S}>
      <path d="M32 40 A20 20 0 0 1 72 40 M32 40 H72 M44 40 V28 M60 40 V28 M52 6 V20 M52 40 V68" />
    </g>
  ),
  breaker: (
    <g {...S}>{breakerContact(52)}</g>
  ),
  breaker_1phase: (
    <g {...S}>
      {breakerContact(52)}
      {T(36, 34, '1~', 8)}
    </g>
  ),
  light: (
    <g {...S}>
      <circle cx={52} cy={26} r={15} fill="#fef9c3" />
      <circle cx={52} cy={26} r={15} />
      <path d="M46 22 Q52 16 58 22 Q58 30 52 34 Q46 30 46 22" fill="#fde047" stroke="none" />
      <path d="M44 20 L60 36 M60 20 L44 36" strokeWidth={1.5} />
      <path d="M42 48 h20" strokeWidth={2} />
    </g>
  ),
  light_switch: (
    <g {...S}>
      {dot(52, 12)}
      {dot(52, 62)}
      <path d="M52 14 L64 58" />
    </g>
  ),
  breaker_10a: (
    <g>{breakerContact(52, '10A')}</g>
  ),
  breaker_20a: (
    <g>{breakerContact(52, '20A')}</g>
  ),
  cb_1p_5a: (
    <g>{breakerContact(52, '5A')}</g>
  ),
  cb_1p_6a: (
    <g>{breakerContact(52, '6A')}</g>
  ),
  cb_1p_16a: (
    <g>{breakerContact(52, '16A')}</g>
  ),
  cb_1p_25a: (
    <g>{breakerContact(52, '25A')}</g>
  ),
  cb_1p_32a: (
    <g>{breakerContact(52, '32A')}</g>
  ),
  cb_1p_40a: (
    <g>{breakerContact(52, '40A')}</g>
  ),
  cb_1p_63a: (
    <g>{breakerContact(52, '63A')}</g>
  ),
  main_switch_1p: (
    <g {...S}>
      <rect x={28} y={14} width={48} height={46} rx={4} fill="#f8fafc" />
      <rect x={28} y={14} width={48} height={46} rx={4} />
      <path d="M52 20 v14" strokeWidth={2.5} />
      <circle cx={52} cy={40} r={6} fill="#e2e8f0" />
      <path d="M52 40 L60 28" strokeWidth={2.5} />
      {T(52, 58, 'MAIN 1P', 7)}
    </g>
  ),
  isolator_1p_30a: (
    <g {...S}>
      <rect x={28} y={14} width={48} height={46} rx={4} fill="#f8fafc" />
      <rect x={28} y={14} width={48} height={46} rx={4} />
      <path d="M42 24 v28 M62 24 v28" strokeWidth={2} />
      <path d="M42 38 h20" strokeWidth={2.5} />
      {T(52, 60, 'ISO 30A', 7)}
    </g>
  ),
  isolator_1p_60a: (
    <g {...S}>
      <rect x={28} y={14} width={48} height={46} rx={4} fill="#f8fafc" />
      <rect x={28} y={14} width={48} height={46} rx={4} />
      <path d="M42 24 v28 M62 24 v28" strokeWidth={2} />
      <path d="M42 38 h20" strokeWidth={2.5} />
      {T(52, 60, 'ISO 60A', 7)}
    </g>
  ),
  isolator_3p_30a: (
    <g {...S}>
      <rect x={16} y={14} width={72} height={46} rx={4} fill="#f8fafc" />
      <rect x={16} y={14} width={72} height={46} rx={4} />
      <path d="M28 24 v28 M52 24 v28 M76 24 v28" strokeWidth={2} />
      <path d="M28 38 h48" strokeWidth={2.5} />
      {T(52, 60, 'ISO 30A 3P', 6)}
    </g>
  ),
  isolator_3p_60a: (
    <g {...S}>
      <rect x={16} y={14} width={72} height={46} rx={4} fill="#f8fafc" />
      <rect x={16} y={14} width={72} height={46} rx={4} />
      <path d="M28 24 v28 M52 24 v28 M76 24 v28" strokeWidth={2} />
      <path d="M28 38 h48" strokeWidth={2.5} />
      {T(52, 60, 'ISO 60A 3P', 6)}
    </g>
  ),
  main_3phase_breaker: (
    <g>
      {[24, 52, 80].map((x) => breakerContact(x))}
    </g>
  ),
  breaker_3phase: (
    <g>
      {[24, 52, 80].map((x) => breakerContact(x))}
    </g>
  ),
  manual_motor_starter: (
    <g {...S}>
      <rect x={14} y={10} width={76} height={36} rx={4} fill="#f8fafc" />
      <rect x={14} y={10} width={76} height={36} rx={4} />
      {[24, 52, 80].map((x) => (
        <g key={x}>
          <path d={`M${x} 10 V17 M${x} 39 V46`} />
          <circle cx={x} cy={17} r={1.6} fill="#475569" stroke="none" />
          <circle cx={x} cy={39} r={1.6} fill="#475569" stroke="none" />
          <path d={`M${x} 19 L${x + 5} 37`} strokeWidth={2} />
        </g>
      ))}
    </g>
  ),
  door_switch: (
    <g {...S}>
      <rect x={34} y={26} width={34} height={22} rx={3} fill="#f8fafc" />
      <rect x={34} y={26} width={34} height={22} rx={3} />
      <path d="M52 6 V26 M42 48 V68 M62 48 V68" strokeWidth={1.5} />
      <path d="M68 28 L74 12" strokeWidth={2} />
      <circle cx={74} cy={10} r={2.2} fill="#94a3b8" />
      <circle cx={44} cy={37} r={2} fill="#475569" stroke="none" />
      <circle cx={60} cy={33} r={2} fill="#475569" stroke="none" />
      <circle cx={60} cy={43} r={2} fill="#475569" stroke="none" />
      <path d="M44 37 L58 34" strokeWidth={1.6} />
    </g>
  ),
  cb_3p_16a: (
    <g>{[24, 52, 80].map((x) => breakerContact(x, '16A'))}</g>
  ),
  cb_3p_25a: (
    <g>{[24, 52, 80].map((x) => breakerContact(x, '25A'))}</g>
  ),
  cb_3p_32a: (
    <g>{[24, 52, 80].map((x) => breakerContact(x, '32A'))}</g>
  ),
  cb_3p_40a: (
    <g>{[24, 52, 80].map((x) => breakerContact(x, '40A'))}</g>
  ),
  cb_3p_63a: (
    <g>{[24, 52, 80].map((x) => breakerContact(x, '63A'))}</g>
  ),
  cb_3p_80a: (
    <g>{[24, 52, 80].map((x) => breakerContact(x, '80A'))}</g>
  ),
  cb_3p_100a: (
    <g>{[24, 52, 80].map((x) => breakerContact(x, '100A'))}</g>
  ),
  earth_leakage_63a: (
    <g>
      {[18, 38, 58, 78].map((x) => breakerContact(x))}
    </g>
  ),
  elcb_1p_63a: (
    <g {...S}>
      <rect x={30} y={10} width={44} height={36} rx={4} fill="#f8fafc" />
      <rect x={30} y={10} width={44} height={36} rx={4} />
      <path d="M44 16 v24" strokeWidth={2.5} />
      <path d="M40 26 l8 12" strokeWidth={2.5} />
      {T(64, 27, '63A', 8)}
    </g>
  ),
  single_plug: (
    <g {...S}>
      <rect x={30} y={18} width={44} height={34} rx={4} fill="#f8fafc" />
      <rect x={30} y={18} width={44} height={34} rx={4} />
      <circle cx={44} cy={35} r={4} />
      <circle cx={60} cy={35} r={4} />
      <path d="M52 52 v12" strokeWidth={2} />
    </g>
  ),
  double_plug: (
    <g {...S}>
      <rect x={22} y={18} width={60} height={34} rx={4} fill="#f8fafc" />
      <rect x={22} y={18} width={60} height={34} rx={4} />
      <circle cx={38} cy={35} r={3.5} />
      <circle cx={52} cy={35} r={3.5} />
      <circle cx={66} cy={35} r={3.5} />
      <path d="M52 52 v12" strokeWidth={2} />
    </g>
  ),
  downlighter: (
    <g {...S}>
      <path d="M20 20 L84 20 L74 50 L30 50 Z" />
      <circle cx={52} cy={35} r={8} />
    </g>
  ),
  '2way_light_switch': (
    <g {...S}>
      {dot(30, 20)}
      {dot(52, 60)}
      {dot(74, 20)}
      <path d="M52 58 L30 22 M52 58 L74 22" />
    </g>
  ),
  dimmer_switch: (
    <g {...S}>
      {dot(52, 35)}
      <circle cx={52} cy={35} r={15} />
      <path d="M52 20 V35 M52 35 L62 25" />
    </g>
  ),
  ceiling_fan: (
    <g {...S}>
      <circle cx={52} cy={27} r={15} />
      <path d="M52 27 L52 14 M52 27 L63 33 M52 27 L41 33" />
    </g>
  ),
  extractor_fan: (
    <g {...S}>
      <rect x={20} y={15} width={64} height={30} rx={2} />
      {T(52, 33, 'EXT', 10)}
    </g>
  ),
  stove: (
    <g {...S}>
      <rect x={20} y={10} width={64} height={40} rx={4} />
      {dot(40, 25)}
      {dot(64, 25)}
      {dot(40, 40)}
      {dot(64, 40)}
    </g>
  ),
  geyser: (
    <g {...S}>
      <rect x={30} y={10} width={44} height={40} rx={10} />
      {T(52, 35, 'GEY', 10)}
    </g>
  ),
  inverter: (
    <g {...S}>
      <rect x={20} y={15} width={64} height={30} rx={2} />
      {T(52, 33, 'INV', 10)}
    </g>
  ),
  solar_panels: (
    <g {...S}>
      <rect x={20} y={15} width={64} height={30} rx={2} />
      <path d="M25 20 H79 M25 30 H79 M25 40 H79 M40 15 V45 M64 15 V45" />
    </g>
  ),
  battery_12v: (
    <g {...S}>
      <rect x={34} y={18} width={36} height={30} rx={3} fill="#e2e8f0" />
      <rect x={34} y={18} width={36} height={30} rx={3} />
      <rect x={46} y={12} width={12} height={6} rx={1} fill="#94a3b8" />
      {T(52, 38, '12V', 10)}
    </g>
  ),
  battery_24v: (
    <g {...S}>
      <rect x={34} y={18} width={36} height={30} rx={3} fill="#e2e8f0" />
      <rect x={34} y={18} width={36} height={30} rx={3} />
      <rect x={46} y={12} width={12} height={6} rx={1} fill="#94a3b8" />
      {T(52, 38, '24V', 10)}
    </g>
  ),
  connecting_strip_10: (
    <g {...S}>
      <rect x={20} y={25} width={64} height={10} rx={2} />
      {[25, 37, 50, 63, 76].map((x) => [27, 33].map((y) => dot(x, y, 1.5)))}
    </g>
  ),
  x2_fan_condenser: (
    <g {...S}>
      <rect x={15} y={15} width={74} height={30} rx={2} />
      {T(52, 33, 'x2', 10)}
    </g>
  ),
  x3_fan_condenser: (
    <g {...S}>
      <rect x={15} y={15} width={74} height={30} rx={2} />
      {T(52, 33, 'x3', 10)}
    </g>
  ),
  ground: (
    <g {...S}>
      <path d="M52 10 V22 M32 22 H72 M38 29 H66 M44 36 H60" />
    </g>
  ),
  neutral_bar: (
    <g {...S}>
      <rect x={18} y={26} width={68} height={10} rx={2} />
      {[24, 32, 40, 48, 56, 64, 72, 80].map((x) => dot(x, 31, 2.2))}
    </g>
  ),
  earth_bar_10: (
    <g {...S}>
      <rect x={5} y={26} width={94} height={10} rx={2} fill="#dcfce7" />
      {[5.2, 15.6, 26, 36.4, 46.8, 57.2, 67.6, 78, 88.4, 98.8].map((x) => dot(x, 31, 2))}
    </g>
  ),
  neutral_bar_vertical: (
    <g {...S}>
      <rect x={19} y={5} width={12} height={64} rx={2} fill="#dbeafe" />
      {[0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85].map((o) => dot(25, 74 * o, 2))}
    </g>
  ),
  earth_bar_vertical: (
    <g {...S}>
      <rect x={19} y={3} width={12} height={68} rx={2} fill="#dcfce7" />
      {[0.05, 0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85, 0.95].map((o) => dot(25, 74 * o, 1.8))}
    </g>
  ),
  fuse: (
    <g {...S}>
      <path d="M52 6 V26 M52 48 V68" />
      <rect x={42} y={26} width={20} height={22} rx={2} />
      <path d="M42 37 H62" strokeWidth={1.2} />
    </g>
  ),
  junction: (
    <g {...S}>{dot(52, 27, 5)}</g>
  ),
  _default: (
    <g {...S}>
      <rect x={28} y={12} width={48} height={30} rx={4} />
      {T(52, 31, '?')}
    </g>
  )
};

export function NodeSymbol({ type }) {
  return symbols[type] || symbols._default;
}