import React from 'react';

const S = { stroke: '#475569', strokeWidth: 2, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
const panel = { fill: '#f8fafc' };
const metal = { fill: '#e2e8f0' };
const glass = { fill: '#e0f2fe' };
const coldWater = { fill: '#dbeafe' };

const label = (x, y, text, size = 8) => (
  <text x={x} y={y} fontSize={size} textAnchor="middle" fontWeight="700" fill="#64748b" stroke="none">{text}</text>
);

const port = (x, y, text, align = 'middle', labelBelow = false) => (
  <text
    x={align === 'start' ? x + 7 : align === 'end' ? x - 7 : x}
    y={labelBelow ? y + 12 : y - 7}
    fontSize={6.5}
    textAnchor={align}
    fontWeight="700"
    fill="#64748b"
    stroke="none"
  >
    {text}
  </text>
);

const symbols = {
  cold_room: (
    <g {...S} transform="scale(0.8)">
      <rect x={10} y={16} width={190} height={92} rx={8} {...metal} />
      <rect x={10} y={16} width={190} height={92} rx={8} />
      <path d="M18 28 H192 M18 96 H192" stroke="#94a3b8" strokeWidth={1.2} />
      <rect x={24} y={34} width={62} height={54} rx={4} {...panel} />
      <rect x={24} y={34} width={62} height={54} rx={4} />
      <rect x={32} y={42} width={46} height={24} rx={2} {...glass} />
      <rect x={32} y={42} width={46} height={24} rx={2} />
      <path d="M55 44 V64 M45 54 H65 M48 47 L62 61 M62 47 L48 61" stroke="#38bdf8" strokeWidth={1.4} />
      <path d="M78 48 V74" strokeWidth={2.5} />
      <rect x={98} y={34} width={90} height={54} rx={4} {...panel} />
      <rect x={98} y={34} width={90} height={54} rx={4} />
      <path d="M143 34 V88" stroke="#94a3b8" strokeWidth={1.2} />
      <path d="M103 78 H133 M153 78 H183" stroke="#94a3b8" strokeWidth={1.5} />
      <path d="M137 56 V66 M143 56 V66" strokeWidth={2} />
      {label(55, 103, 'COLD ROOM', 8)}
      {port(62, 130, 'SUCTION')}
      {port(105, 130, 'LIQUID')}
      {port(148, 130, 'DRAIN')}
    </g>
  ),
  display_fridge: (
    <g {...S} transform="scale(0.8)">
      <rect x={8} y={22} width={134} height={62} rx={6} {...metal} />
      <rect x={8} y={22} width={134} height={62} rx={6} />
      <path d="M8 48 H142" stroke="#94a3b8" strokeWidth={1.5} />
      <path d="M16 48 Q16 30 36 30 H130 Q138 30 138 48" {...glass} />
      <path d="M16 48 Q16 30 36 30 H130 Q138 30 138 48" />
      <path d="M28 48 V36 M48 48 V34 M68 48 V34 M88 48 V34 M108 48 V34 M126 48 V36" stroke="#94a3b8" strokeWidth={1.2} />
      <path d="M20 62 H130" stroke="#94a3b8" strokeWidth={1.2} />
      <path d="M20 62 V74 M130 62 V74" strokeWidth={1.5} />
      <path d="M28 84 V90 M122 84 V90" strokeWidth={2} />
      {label(75, 103, 'DISPLAY FRIDGE', 7.5)}
      {port(38, 120, 'SUCTION')}
      {port(75, 120, 'LIQUID')}
      {port(112, 120, 'DRAIN')}
    </g>
  ),
  upright_display_fridge: (
    <g {...S} transform="scale(0.8)">
      <rect x={14} y={10} width={92} height={126} rx={6} {...metal} />
      <rect x={14} y={10} width={92} height={126} rx={6} />
      <rect x={22} y={18} width={76} height={104} rx={3} {...glass} />
      <rect x={22} y={18} width={76} height={104} rx={3} />
      {[38, 58, 78, 98].map((y) => (
        <path key={y} d={`M22 ${y} H98`} stroke="#94a3b8" strokeWidth={1.2} />
      ))}
      <path d="M60 18 V122" stroke="#94a3b8" strokeWidth={1} />
      <path d="M92 48 V72" strokeWidth={2.5} />
      <path d="M22 128 H98" stroke="#94a3b8" strokeWidth={1.5} />
      <path d="M28 136 V142 M88 136 V142" strokeWidth={2} />
      {label(60, 148, 'UPRIGHT DISPLAY', 7)}
      {port(38, 170, 'SUCTION')}
      {port(60, 170, 'LIQUID')}
      {port(82, 170, 'DRAIN')}
    </g>
  ),
  chest_freezer: (
    <g {...S} transform="scale(0.8)">
      <rect x={8} y={34} width={154} height={56} rx={6} {...metal} />
      <rect x={8} y={34} width={154} height={56} rx={6} />
      <rect x={16} y={24} width={138} height={14} rx={3} {...glass} />
      <rect x={16} y={24} width={138} height={14} rx={3} />
      <path d="M85 24 V38" stroke="#94a3b8" strokeWidth={1.5} />
      <path d="M20 58 H150" stroke="#94a3b8" strokeWidth={1.2} />
      <path d="M24 90 V96 M146 90 V96" strokeWidth={2} />
      {label(85, 105, 'CHEST FREEZER', 7.5)}
      {port(42, 120, 'SUCTION')}
      {port(85, 120, 'LIQUID')}
      {port(128, 120, 'DRAIN')}
    </g>
  ),
  remote_condenser: (
    <g {...S} transform="scale(0.8)">
      <rect x={12} y={26} width={126} height={58} rx={6} {...metal} />
      <rect x={12} y={26} width={126} height={58} rx={6} />
      <circle cx={52} cy={55} r={20} {...panel} />
      <circle cx={52} cy={55} r={20} />
      <circle cx={52} cy={55} r={5} fill="#94a3b8" />
      <path d="M52 55 L52 37 M52 55 L68 64 M52 55 L36 64" strokeWidth={2} />
      <path d="M84 38 V72 M92 38 V72 M100 38 V72 M108 38 V72 M116 38 V72" stroke="#94a3b8" strokeWidth={1.2} />
      <path d="M24 84 V90 M126 84 V90" strokeWidth={2} />
      {label(75, 101, 'REMOTE CONDENSER', 7.5)}
      {port(52, 0, 'SUCTION', 'middle', true)}
      {port(98, 0, 'LIQUID', 'middle', true)}
    </g>
  ),
  layout_solenoid_valve: (
    <g {...S} transform="scale(0.6)">
      <path d="M32 0 V28 M32 68 V100" strokeWidth={2.5} />
      <path d="M20 28 L32 48 L44 28 Z" {...panel} />
      <path d="M20 68 L32 48 L44 68 Z" {...panel} />
      <rect x="46" y="40" width="14" height="16" rx="2" {...metal} />
      <path d="M32 48 H46" strokeWidth={2} />
      <path d="M60 43 H64 M60 53 H64" strokeWidth={1.8} />
      <rect x="2" y="82" width="60" height="15" rx="2" fill="#ffffff" stroke="none" />
      {label(32, 92, 'SOLENOID', 7)}
    </g>
  ),
  filter_drier: (
    <g {...S} transform="scale(0.6)">
      <path d="M32 0 V22 M32 76 V100" strokeWidth={2.5} />
      <rect x="18" y="22" width="28" height="54" rx="10" {...metal} />
      <path d="M18 34 H46 M18 46 H46 M18 58 H46 M18 70 H46" stroke="#94a3b8" strokeWidth={1.2} />
      <rect x="2" y="80" width="60" height="17" rx="2" fill="#ffffff" stroke="none" />
      {label(32, 86.5, 'FILTER', 7)}
      {label(32, 94, 'DRIER', 7)}
    </g>
  ),
  sight_glass: (
    <g {...S} transform="scale(0.6)">
      <path d="M32 0 V32 M32 66 V100" strokeWidth={2.5} />
      <circle cx="32" cy="49" r="17" {...glass} />
      <circle cx="32" cy="49" r="9" {...panel} />
      <path d="M32 42 V56" stroke="#38bdf8" strokeWidth={1.6} />
      <rect x="2" y="80" width="60" height="17" rx="2" fill="#ffffff" stroke="none" />
      {label(32, 86.5, 'SIGHT', 7)}
      {label(32, 94, 'GLASS', 7)}
    </g>
  ),
  check_valve: (
    <g {...S} transform="scale(0.6)">
      <path d="M32 0 V30 M32 64 V100" strokeWidth={2.5} />
      <path d="M20 30 L32 54 L44 30 Z" {...panel} />
      <path d="M20 58 H44" strokeWidth={2.5} />
      <rect x="2" y="80" width="60" height="17" rx="2" fill="#ffffff" stroke="none" />
      {label(32, 86.5, 'CHECK', 7)}
      {label(32, 94, 'VALVE', 7)}
    </g>
  ),
  ball_valve: (
    <g {...S} transform="scale(0.6)">
      <path d="M32 0 V34 M32 64 V100" strokeWidth={2.5} />
      <circle cx="32" cy="49" r="15" {...panel} />
      <path d="M32 34 V22 M22 22 H42" strokeWidth={2.2} />
      <rect x="2" y="80" width="60" height="17" rx="2" fill="#ffffff" stroke="none" />
      {label(32, 86.5, 'BALL', 7)}
      {label(32, 94, 'VALVE', 7)}
    </g>
  ),
  expansion_valve: (
    <g {...S} transform="scale(0.6)">
      <path d="M32 0 V30 M32 68 V100" strokeWidth={2.5} />
      <path d="M20 30 L32 49 L44 30 Z" {...panel} />
      <path d="M20 68 L32 49 L44 68 Z" {...panel} />
      <rect x="22" y="14" width="20" height="6" rx="2" {...metal} />
      <path d="M32 20 V30" strokeWidth={1.5} />
      <circle cx="52" cy="18" r="5" {...glass} />
      <path d="M32 17 H47" strokeWidth={1.3} />
      <rect x="2" y="80" width="60" height="17" rx="2" fill="#ffffff" stroke="none" />
      {label(32, 86.5, 'EXPANSION', 6.5)}
      {label(32, 94, 'VALVE', 5.5)}
    </g>
  ),
  external_expansion_valve: (
    <g {...S} transform="scale(0.6)">
      <path d="M32 0 V30 M32 68 V100" strokeWidth={2.5} />
      <path d="M20 30 L32 49 L44 30 Z" {...panel} />
      <path d="M20 68 L32 49 L44 68 Z" {...panel} />
      <rect x="22" y="14" width="20" height="6" rx="2" {...metal} />
      <path d="M32 20 V30" strokeWidth={1.5} />
      <path d="M44 58 H64" strokeWidth={2.2} />
      <rect x="2" y="80" width="60" height="17" rx="2" fill="#ffffff" stroke="none" />
      {label(32, 86.5, 'EXT', 6.5)}
      {label(32, 94, 'TXV', 6.5)}
    </g>
  ),
  tee_piece: (
    <g {...S} transform="scale(0.6)">
      <path d="M28 0 V84 M28 42 H84" strokeWidth={2.5} />
      <circle cx="28" cy="42" r="6" {...panel} />
      {label(56, 68, 'TEE', 8.5)}
    </g>
  ),
  layout_lp_switch: (
    <g {...S} transform="scale(0.6)">
      <rect x="14" y="6" width="56" height="38" rx="6" {...metal} />
      <circle cx="42" cy="25" r="13" {...panel} />
      <path d="M42 25 L51 16" strokeWidth={2} />
      <path d="M42 44 V78" strokeWidth={2.5} />
      {label(42, 60, 'LP SWITCH', 7.5)}
    </g>
  ),
  layout_hp_switch: (
    <g {...S} transform="scale(0.6)">
      <rect x="14" y="6" width="56" height="38" rx="6" {...metal} />
      <circle cx="42" cy="25" r="13" {...panel} />
      <path d="M42 25 L33 16" strokeWidth={2} />
      <path d="M42 44 V78" strokeWidth={2.5} />
      {label(42, 60, 'HP SWITCH', 7.5)}
    </g>
  ),
  dual_pressure_switch: (
    <g {...S} transform="scale(0.6)">
      <rect x="8" y="6" width="92" height="38" rx="6" {...metal} />
      <circle cx="32" cy="25" r="12" {...panel} />
      <path d="M32 25 L40 17" strokeWidth={1.8} />
      <circle cx="76" cy="25" r="12" {...panel} />
      <path d="M76 25 L68 17" strokeWidth={1.8} />
      <text x="32" y="52" fontSize="6.5" textAnchor="middle" fontWeight="700" fill="#64748b" stroke="none">LP</text>
      <text x="76" y="52" fontSize="6.5" textAnchor="middle" fontWeight="700" fill="#64748b" stroke="none">HP</text>
      <path d="M32 44 V78 M76 44 V78" strokeWidth={2.5} />
      {label(54, 64, 'DUAL SWITCH', 7)}
    </g>
  ),
  layout_thermostat: (
    <g {...S} transform="scale(0.6)">
      <rect x="16" y="8" width="68" height="44" rx="6" {...metal} />
      <rect x="24" y="16" width="52" height="20" rx="3" {...glass} />
      <text x="50" y="30" fontSize="10" textAnchor="middle" fontWeight="700" fill="#334155" stroke="none">18°C</text>
      <circle cx="32" cy="43" r="3" {...panel} />
      <circle cx="42" cy="43" r="3" {...panel} />
      <path d="M84 24 H100 M84 40 H100" strokeWidth={1.8} />
      <path d="M50 52 V90" strokeWidth={2.5} />
      <rect x="6" y="56" width="88" height="15" rx="2" fill="#ffffff" stroke="none" />
      {label(50, 67, 'THERMOSTAT', 7.5)}
    </g>
  ),
  defrost_thermostat: (
    <g {...S} transform="scale(0.6)">
      <rect x="16" y="8" width="68" height="44" rx="6" {...metal} />
      <circle cx="50" cy="30" r="16" {...panel} />
      <circle cx="50" cy="30" r="4" fill="#94a3b8" />
      <path d="M50 30 L60 20" strokeWidth={2} />
      <path d="M50 14 V18 M50 42 V46 M34 30 H38 M62 30 H66" stroke="#38bdf8" strokeWidth={1.5} />
      <path d="M84 24 H100 M84 40 H100" strokeWidth={1.8} />
      <path d="M50 52 V90" strokeWidth={2.5} />
      <rect x="4" y="54" width="92" height="19" rx="2" fill="#ffffff" stroke="none" />
      {label(50, 62, 'DEFROST', 7)}
      {label(50, 70, 'THERMOSTAT', 7)}
    </g>
  ),
  layout_defrost_timer: (
    <g {...S} transform="scale(0.6)">
      <rect x="16" y="8" width="68" height="44" rx="6" {...metal} />
      <circle cx="50" cy="30" r="16" {...panel} />
      <circle cx="50" cy="30" r="3" fill="#94a3b8" />
      <path d="M50 30 V18 M50 30 L60 35" strokeWidth={2} />
      <path d="M50 14 V17 M66 30 H63 M50 46 V43 M34 30 H37" stroke="#64748b" strokeWidth={1.3} />
      <path d="M84 22 H100 M84 34 H100 M84 46 H100" strokeWidth={1.8} />
      <rect x="4" y="54" width="92" height="19" rx="2" fill="#ffffff" stroke="none" />
      {label(50, 62, 'DEFROST', 7)}
      {label(50, 70, 'TIMER', 7)}
    </g>
  ),
  wash_basin: (
    <g {...S}>
      <rect x={16} y={18} width={88} height={48} rx={20} {...metal} />
      <rect x={16} y={18} width={88} height={48} rx={20} />
      <rect x={25} y={25} width={70} height={33} rx={14} fill="#ffffff" />
      <ellipse cx={60} cy={41} rx={18} ry={9} {...coldWater} stroke="#38bdf8" strokeWidth={1.2} />
      <circle cx={60} cy={42} r={2.8} fill="#94a3b8" stroke="none" />
      <path d="M60 18 V11 H46 V16" strokeWidth={2.2} />
      <circle cx={46} cy={16} r={1.8} fill="#475569" stroke="none" />
      {label(60, 61, 'BASIN', 6.5)}
      {port(36, 0, 'HOT', 'middle', true)}
      {port(84, 0, 'COLD', 'middle', true)}
      {port(60, 96, 'WASTE', 'start')}
    </g>
  ),
  bath_tub: (
    <g {...S}>
      <rect x={10} y={20} width={148} height={50} rx={20} {...metal} />
      <rect x={10} y={20} width={148} height={50} rx={20} />
      <rect x={20} y={27} width={128} height={36} rx={14} fill="#ffffff" />
      <path d="M34 45 H134" stroke="#7dd3fc" strokeWidth={5} strokeLinecap="round" />
      <path d="M84 20 V13 H64 V18" strokeWidth={2.2} />
      <circle cx={64} cy={18} r={1.8} fill="#475569" stroke="none" />
      <circle cx={84} cy={55} r={2.8} fill="#94a3b8" stroke="none" />
      {label(84, 62, 'BATH', 6.5)}
      {port(42, 0, 'HOT', 'middle', true)}
      {port(126, 0, 'COLD', 'middle', true)}
      {port(84, 96, 'WASTE', 'start')}
    </g>
  ),
  shower: (
    <g {...S}>
      <rect x={18} y={22} width={60} height={48} rx={12} {...metal} />
      <rect x={18} y={22} width={60} height={48} rx={12} />
      <rect x={25} y={28} width={46} height={36} rx={8} fill="#ffffff" />
      <circle cx={48} cy={46} r={9} {...coldWater} stroke="#38bdf8" strokeWidth={1.2} />
      <circle cx={48} cy={46} r={3} fill="#94a3b8" stroke="none" />
      <path d="M30 22 V14 M66 22 V14 M48 22 V10" strokeWidth={2} />
      <path d="M26 14 H34 M62 14 H70 M43 10 H53" strokeWidth={2.2} />
      {label(48, 62, 'SHOWER', 6)}
      {port(30, 0, 'HOT', 'middle', true)}
      {port(66, 0, 'COLD', 'middle', true)}
      {port(48, 96, 'WASTE', 'start')}
    </g>
  ),
  wc_toilet: (
    <g {...S}>
      <rect x={24} y={24} width={48} height={28} rx={6} {...metal} />
      <rect x={24} y={24} width={48} height={28} rx={6} />
      <path d="M24 34 H72" stroke="#94a3b8" strokeWidth={1.2} />
      <rect x={43} y={34} width={10} height={8} rx={2} fill="#ffffff" />
      <path d="M32 52 V58 M64 52 V58" strokeWidth={2.5} />
      <ellipse cx={48} cy={82} rx={24} ry={26} fill="#ffffff" />
      <ellipse cx={48} cy={82} rx={15} ry={17} {...coldWater} stroke="#38bdf8" strokeWidth={1.2} />
      <circle cx={48} cy={90} r={2.5} fill="#94a3b8" stroke="none" />
      {label(26, 114, 'WC', 8)}
      {port(48, 0, 'COLD', 'middle', true)}
      {port(48, 120, 'WASTE', 'start')}
    </g>
  ),
  bidet: (
    <g {...S}>
      <rect x={20} y={22} width={56} height={48} rx={24} {...metal} />
      <rect x={20} y={22} width={56} height={48} rx={24} />
      <rect x={28} y={29} width={40} height={34} rx={16} fill="#ffffff" />
      <ellipse cx={48} cy={46} rx={11} ry={10} {...coldWater} stroke="#38bdf8" strokeWidth={1.2} />
      <circle cx={48} cy={51} r={2.2} fill="#94a3b8" stroke="none" />
      <path d="M48 22 V15 H38 V19" strokeWidth={2} />
      {label(28, 86, 'BIDET', 6.2)}
      {port(29, 0, 'HOT', 'middle', true)}
      {port(67, 0, 'COLD', 'middle', true)}
      {port(48, 96, 'WASTE', 'start')}
    </g>
  ),
  kitchen_sink: (
    <g {...S}>
      <rect x={12} y={20} width={96} height={46} rx={8} {...metal} />
      <rect x={12} y={20} width={96} height={46} rx={8} />
      <rect x={18} y={26} width={38} height={34} rx={5} fill="#ffffff" />
      <rect x={64} y={26} width={38} height={34} rx={5} fill="#ffffff" />
      <circle cx={37} cy={52} r={2.8} fill="#94a3b8" stroke="none" />
      <circle cx={83} cy={52} r={2.8} fill="#94a3b8" stroke="none" />
      <path d="M60 20 V11 H46 V16" strokeWidth={2.2} />
      {label(60, 62, 'SINK', 6.2)}
      {port(36, 0, 'HOT', 'middle', true)}
      {port(84, 0, 'COLD', 'middle', true)}
      {port(60, 96, 'WASTE', 'start')}
    </g>
  ),
  floor_gully: (
    <g {...S}>
      <rect x={28} y={18} width={40} height={36} rx={5} {...metal} />
      <rect x={28} y={18} width={40} height={36} rx={5} />
      {[34, 40, 46, 52, 58, 64].map((x) => (
        <path key={x} d={`M${x} 24 V48`} stroke="#94a3b8" strokeWidth={1.5} />
      ))}
      {label(24, 64, 'GULLY', 6.2)}
      {port(48, 0, 'IN', 'middle', true)}
      {port(48, 72, 'OUT', 'start')}
    </g>
  ),
  french_drain: (
    <g {...S}>
      <rect x={8} y={20} width={164} height={54} rx={10} fill="#f5f5f4" stroke="#a8a29e" strokeWidth={1.5} />
      {[[24, 32], [42, 64], [62, 30], [84, 66], [106, 32], [128, 64], [150, 32], [164, 60]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={3} fill="#d6d3d1" stroke="none" />
      ))}
      <path d="M0 48 H180" stroke="#78716c" strokeWidth={7} />
      {[28, 52, 76, 100, 124, 148].map((x) => (
        <circle key={`hole-${x}`} cx={x} cy={48} r={1.8} fill="#f8fafc" stroke="none" />
      ))}
      {label(90, 88, 'FRENCH DRAIN', 6.5)}
      {port(0, 48, 'IN', 'start')}
      {port(180, 48, 'OUT', 'end')}
    </g>
  ),
  council_main_110: (
    <g {...S}>
      <path d="M0 36 H180" stroke="#57534e" strokeWidth={10} />
      <path d="M0 36 H180" stroke="#d6d3d1" strokeWidth={2} strokeDasharray="10 6" />
      <rect x={54} y={16} width={72} height={40} rx={7} fill="#f5f5f4" stroke="#78716c" strokeWidth={1.5} />
      {label(90, 32, 'COUNCIL MAIN', 6.2)}
      {label(90, 43, '110 mm', 6.6)}
      {port(0, 36, 'IN', 'start')}
      {port(180, 36, 'OUT', 'end')}
    </g>
  ),
  plumbing_geyser: (
    <g {...S}>
      <rect x={18} y={22} width={108} height={46} rx={23} {...metal} />
      <rect x={18} y={22} width={108} height={46} rx={23} />
      <path d="M32 22 V68 M112 22 V68" stroke="#94a3b8" strokeWidth={1.2} />
      <path d="M48 42 H62 L68 34 L76 50 L84 42 H96" stroke="#f97316" strokeWidth={2} />
      <circle cx={96} cy={57} r={4} {...glass} stroke="#38bdf8" strokeWidth={1.2} />
      {label(72, 62, 'GEYSER', 6.5)}
      {port(108, 0, 'HOT', 'middle', true)}
      {port(144, 24, 'RELIEF', 'end')}
      {port(0, 72, 'COLD', 'start', true)}
      <text x={7} y={92} fontSize={6.2} fontWeight="700" fill="#64748b" stroke="none">DRAIN</text>
    </g>
  ),
  geyser_safety_valve: (
    <g {...S}>
      <path d="M0 24 H12 M36 24 H48" strokeWidth={3.5} />
      <path d="M12 24 L20 15 H28 L36 24 L28 33 H20 Z" {...panel} />
      <path d="M24 15 V8 H32" strokeWidth={1.8} />
      <path d="M24 33 V40 H30" strokeWidth={1.8} />
      {label(24, 26.5, 'SAFETY', 4.2)}
      {port(0, 24, 'IN', 'start')}
      {port(48, 24, 'OUT', 'end')}
      {port(24, 48, 'DRIP', 'end')}
    </g>
  ),
  basin_mixer_tap: (
    <g {...S}>
      <rect x={7} y={25} width={34} height={9} rx={4} {...metal} />
      <rect x={7} y={25} width={34} height={9} rx={4} />
      <path d="M24 25 V8" strokeWidth={2} />
      <path d="M14 25 V19 M34 25 V19" strokeWidth={1.8} />
      <circle cx={14} cy={16} r={3.2} {...panel} />
      <circle cx={34} cy={16} r={3.2} {...panel} />
      <path d="M14 13.5 V18.5 M11.5 16 H16.5 M34 13.5 V18.5 M31.5 16 H36.5" stroke="#94a3b8" strokeWidth={0.9} />
      {label(24, 31.2, 'BASIN', 4.6)}
      {port(24, 0, 'OUT', 'start', true)}
      {port(12, 48, 'HOT', 'middle')}
      {port(36, 48, 'COLD', 'middle')}
    </g>
  ),
  bath_mixer_tap: (
    <g {...S}>
      <rect x={7} y={25} width={34} height={9} rx={4} {...metal} />
      <rect x={7} y={25} width={34} height={9} rx={4} />
      <path d="M24 25 V8" strokeWidth={2} />
      <path d="M14 25 V19 M34 25 V19" strokeWidth={1.8} />
      <circle cx={14} cy={16} r={3.2} {...panel} />
      <circle cx={34} cy={16} r={3.2} {...panel} />
      <path d="M14 13.5 V18.5 M11.5 16 H16.5 M34 13.5 V18.5 M31.5 16 H36.5" stroke="#94a3b8" strokeWidth={0.9} />
      {label(24, 31.2, 'BATH', 4.6)}
      {port(24, 0, 'OUT', 'start', true)}
      {port(12, 48, 'HOT', 'middle')}
      {port(36, 48, 'COLD', 'middle')}
    </g>
  ),
  garden_tap: (
    <g {...S}>
      <path d="M24 48 V32 M24 16 V0" strokeWidth={3} />
      <rect x={15} y={16} width={18} height={16} rx={4} {...metal} />
      <rect x={15} y={16} width={18} height={16} rx={4} />
      <circle cx={24} cy={8} r={4} {...panel} />
      <circle cx={24} cy={8} r={4} />
      <path d="M24 4 V12 M20 8 H28" strokeWidth={1.2} />
      <path d="M33 25 H40 V33" strokeWidth={1.6} />
      {label(24, 22, 'GARDEN', 4.2)}
      {label(24, 29, 'TAP', 4.5)}
      {port(24, 0, 'OUT', 'start', true)}
      {port(24, 48, 'IN', 'start')}
    </g>
  ),
  washing_machine_tap: (
    <g {...S}>
      <path d="M48 96 V62 M48 34 V0" strokeWidth={5} />
      <rect x={34} y={34} width={28} height={28} rx={7} {...metal} />
      <rect x={34} y={34} width={28} height={28} rx={7} />
      <circle cx={48} cy={24} r={7} {...panel} />
      <circle cx={48} cy={24} r={7} />
      <path d="M48 17 V31 M41 24 H55" strokeWidth={1.8} />
      <rect x={62} y={42} width={12} height={12} rx={2} {...panel} />
      <rect x={62} y={42} width={12} height={12} rx={2} />
      {label(48, 78, 'WASHING TAP', 5.4)}
      {port(48, 0, 'OUT', 'start', true)}
      {port(48, 96, 'IN', 'start')}
    </g>
  ),
  angle_valve: (
    <g {...S}>
      <path d="M48 96 V62 Q48 48 62 48 H96" strokeWidth={6} />
      <circle cx={48} cy={54} r={11} {...panel} />
      <circle cx={48} cy={54} r={11} />
      <path d="M48 43 V28 M38 28 H58" strokeWidth={2.4} />
      <circle cx={48} cy={54} r={3} fill="#94a3b8" stroke="none" />
      {label(22, 80, 'ANGLE', 6)}
      {label(22, 88, 'VALVE', 6)}
      {port(96, 48, 'OUT', 'end')}
      {port(48, 96, 'IN', 'start')}
    </g>
  ),
  pressure_reducing_valve: (
    <g {...S}>
      <path d="M0 24 H12 M36 24 H48" strokeWidth={4} />
      <path d="M12 24 L24 13 L36 24 L24 35 Z" {...panel} />
      <path d="M24 13 V9" strokeWidth={1.8} />
      <circle cx={24} cy={7} r={4} {...glass} stroke="#38bdf8" strokeWidth={1.2} />
      <path d="M24 7 L27 4" strokeWidth={1.4} />
      {label(24, 26, 'PRV', 5.5)}
      {port(0, 24, 'IN', 'start')}
      {port(48, 24, 'OUT', 'end')}
    </g>
  ),
  non_return_valve: (
    <g {...S}>
      <path d="M0 36 H32 M60 36 H96" strokeWidth={5} />
      <path d="M32 22 L60 36 L32 50 Z" {...panel} />
      <path d="M60 22 V50" strokeWidth={2.5} />
      {label(48, 64, 'NON-RETURN', 5.8)}
      {port(0, 36, 'IN', 'start')}
      {port(96, 36, 'OUT', 'end')}
    </g>
  ),
  vacuum_breaker: (
    <g {...S}>
      <path d="M24 48 V36" strokeWidth={4} />
      <rect x={10} y={14} width={28} height={22} rx={5} {...metal} />
      <rect x={10} y={14} width={28} height={22} rx={5} />
      <path d="M24 14 V6 M19 6 H29" strokeWidth={1.8} />
      {label(24, 24, 'VACUUM', 4.6)}
      {label(24, 32, 'BREAKER', 4.6)}
      {port(24, 0, 'AIR', 'start', true)}
      {port(24, 48, 'IN', 'end')}
    </g>
  ),
  p_trap: (
    <g {...S}>
      <path d="M42 0 V50 C42 88 78 88 78 50 V40 H120" strokeWidth={7} />
      <path d="M42 62 C42 83 78 83 78 62" stroke="#7dd3fc" strokeWidth={2.5} />
      <circle cx={42} cy={18} r={3} fill="#94a3b8" stroke="none" />
      {label(84, 100, 'P-TRAP', 6.2)}
      {port(42, 0, 'IN', 'start', true)}
      {port(120, 40, 'OUT', 'end')}
    </g>
  ),
  bottle_trap: (
    <g {...S}>
      <path d="M48 0 V48" strokeWidth={6} />
      <rect x={28} y={44} width={40} height={50} rx={14} {...metal} />
      <rect x={28} y={44} width={40} height={50} rx={14} />
      <rect x={35} y={64} width={26} height={24} rx={9} {...coldWater} stroke="#38bdf8" strokeWidth={1.2} />
      <path d="M68 62 H96" strokeWidth={5} />
      <path d="M36 86 H60" strokeWidth={2.4} />
      {label(48, 104, 'BOTTLE TRAP', 5.8)}
      {port(48, 0, 'IN', 'start', true)}
      {port(96, 62, 'OUT', 'end')}
    </g>
  ),
  plumbing_tee: (
    <g {...S}>
      <path d="M0 24 H48 M24 0 V24" strokeWidth={4} />
      <circle cx={24} cy={24} r={6} {...panel} />
      {label(24, 44, 'PIPE TEE', 5.2)}
      {port(0, 24, 'IN', 'start')}
      {port(48, 24, 'OUT', 'end')}
      {port(24, 0, 'BR', 'end', true)}
    </g>
  ),
  tee_1_2: (
    <g {...S}>
      <path d="M0 24 H48 M24 0 V24" strokeWidth={4} />
      <circle cx={24} cy={24} r={6} {...panel} />
      {label(24, 44, 'TEE 1/2"', 5.4)}
      {port(0, 24, 'IN', 'start')}
      {port(48, 24, 'OUT', 'end')}
      {port(24, 0, 'BR', 'end', true)}
    </g>
  ),
  tee_3_4: (
    <g {...S}>
      <path d="M0 24 H48 M24 0 V24" strokeWidth={4} />
      <circle cx={24} cy={24} r={6} {...panel} />
      {label(24, 44, 'TEE 3/4"', 5.4)}
      {port(0, 24, 'IN', 'start')}
      {port(48, 24, 'OUT', 'end')}
      {port(24, 0, 'BR', 'end', true)}
    </g>
  ),
  elbow_1_2: (
    <g {...S}>
      <path d="M0 24 H16 Q24 24 24 32 V48" strokeWidth={4} />
      {label(35, 16, 'ELBOW', 5.4)}
      {label(35, 24, '1/2"', 5.6)}
      {port(0, 24, 'IN', 'start')}
      {port(24, 48, 'OUT', 'start')}
    </g>
  ),
  elbow_3_4: (
    <g {...S}>
      <path d="M0 24 H16 Q24 24 24 32 V48" strokeWidth={4} />
      {label(35, 16, 'ELBOW', 5.4)}
      {label(35, 24, '3/4"', 5.6)}
      {port(0, 24, 'IN', 'start')}
      {port(24, 48, 'OUT', 'start')}
    </g>
  ),
  water_meter: (
    <g {...S}>
      <path d="M0 42 H36 M84 42 H120" strokeWidth={5} />
      <rect x={32} y={37} width={8} height={10} rx={2} {...metal} />
      <rect x={80} y={37} width={8} height={10} rx={2} {...metal} />
      <circle cx={60} cy={42} r={23} {...metal} />
      <circle cx={60} cy={42} r={23} />
      <circle cx={60} cy={42} r={14} {...glass} stroke="#38bdf8" strokeWidth={1.2} />
      <path d="M60 42 L67 34" strokeWidth={2} />
      <path d="M60 29 V32 M60 52 V55 M47 42 H50 M70 42 H73" stroke="#64748b" strokeWidth={1.2} />
      {label(60, 78, 'WATER METER', 5.9)}
      {port(0, 42, 'IN', 'start')}
      {port(120, 42, 'OUT', 'end')}
    </g>
  ),
  booster_pump: (
    <g {...S}>
      <path d="M0 48 H40 M92 48 H132" strokeWidth={5} />
      <circle cx={66} cy={48} r={26} {...metal} />
      <circle cx={66} cy={48} r={26} />
      <circle cx={66} cy={48} r={16} {...panel} />
      <circle cx={66} cy={48} r={4} fill="#94a3b8" stroke="none" />
      <path d="M66 48 L66 32 M66 48 L80 56 M66 48 L52 56" strokeWidth={2.2} />
      <path d="M44 76 H88" strokeWidth={2.5} />
      {label(66, 89, 'BOOSTER PUMP', 5.8)}
      {port(0, 48, 'IN', 'start')}
      {port(132, 48, 'OUT', 'end')}
    </g>
  )
};

export function LayoutSymbol({ type }) {
  return symbols[type] || null;
}
