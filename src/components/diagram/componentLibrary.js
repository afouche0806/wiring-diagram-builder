import {
  Cpu, Fan, AirVent, Thermometer, Zap, BatteryCharging, ToggleLeft,
  ArrowLeftRight, Gauge, Battery, Plug, Shield, Lightbulb, Cog,
  CircleDot, Layers, AlignJustify, Timer, ZapOff, Snowflake,
  Refrigerator, Warehouse, Droplets, Flame, Waves, Bath, ShowerHead,
  Toilet, CookingPot, CornerDownRight
} from 'lucide-react';

const LR = [{ id: 'L', side: 'top' }, { id: 'R', side: 'bottom' }];
const LRE = [{ id: 'L', side: 'top' }, { id: 'R', side: 'bottom' }, { id: 'E', side: 'left', offset: 0.5 }];

const rawComponentLibrary = [
  {
    category: 'HVAC',
    accent: '#0ea5e9',
    components: [
      { type: 'rotary_compressor', label: 'Rotary Compressor', icon: Cpu, color: '#0ea5e9', width: 50, showTerminalLabels: true, terminals: [
        { id: 'T1', label: 'R', side: 'top', offset: 0.5 },
        { id: 'T2', label: 'S', side: 'left', offset: 0.7 },
        { id: 'T3', label: 'C', side: 'right', offset: 0.7 },
        { id: 'S1', label: 'S1', side: 'bottom', offset: 0.5 },
        { id: 'E', label: 'E', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'single_phase_compressor', label: 'Single Phase Compressor', icon: Cpu, color: '#0ea5e9', width: 50, terminals: [
        { id: 'C', side: 'top', offset: 0.5 },
        { id: 'S', side: 'left', offset: 0.7 },
        { id: 'R', side: 'right', offset: 0.7 },
        { id: 'G', side: 'bottom', offset: 0.5 },
        { id: 'E', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'compressor_3phase', label: '3-Phase Compressor', icon: Cpu, color: '#0ea5e9', terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'E', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'condenser_fan', label: 'Condenser Fan', icon: Fan, color: '#0ea5e9', width: 50, terminals: LR },
      { type: 'x2_fan_condenser', label: 'x2 Fan Condenser', icon: Fan, color: '#0ea5e9', terminals: [
        { id: 'L1', side: 'top', offset: 0.3 },
        { id: 'L2', side: 'top', offset: 0.7 },
        { id: 'T1', side: 'bottom', offset: 0.3 },
        { id: 'T2', side: 'bottom', offset: 0.7 }
      ] },
      { type: 'x3_fan_condenser', label: 'x3 Fan Condenser', icon: Fan, color: '#0ea5e9', terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'T1', side: 'bottom', offset: 0.2 },
        { id: 'T2', side: 'bottom', offset: 0.5 },
        { id: 'T3', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'condenser_3phase', label: '3-Phase Condenser', icon: Fan, color: '#0ea5e9', terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'T1', side: 'bottom', offset: 0.2 },
        { id: 'T2', side: 'bottom', offset: 0.5 },
        { id: 'T3', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'evaporator', label: 'Evaporator', icon: AirVent, color: '#0ea5e9', width: 50, terminals: [
        { id: 'L', side: 'top', offset: 0.33 },
        { id: 'R', side: 'top', offset: 0.66 },
        { id: 'B1', side: 'bottom', offset: 0.33 },
        { id: 'B2', side: 'bottom', offset: 0.66 }
      ] },
      { type: 'heating_element', label: 'Heating Element', icon: Zap, color: '#0ea5e9', width: 50, terminals: LR },
      { type: 'solenoid_valve', label: 'Solenoid Valve', icon: Zap, color: '#0ea5e9', width: 50, terminals: LR },
      { type: 'drain_heater', label: 'Drain Heater', icon: Zap, color: '#0ea5e9', width: 50, terminals: LR },
      { type: 'blower_motor', label: 'Blower Motor', icon: Fan, color: '#0ea5e9', width: 50, terminals: LR },
      { type: 'thermostat', label: 'Thermostat', icon: Thermometer, color: '#0ea5e9', width: 50, terminals: [
        { id: 'L', side: 'top', offset: 0.25 },
        { id: 'C', side: 'top', offset: 0.75 },
        { id: 'N', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'digital_controller', label: 'Digital Controller', icon: Cpu, color: '#0ea5e9', width: 72, terminals: [
        { id: 'L', side: 'top', offset: 0.2 },
        { id: 'TS', side: 'top', offset: 0.5 },
        { id: 'N', side: 'top', offset: 0.8 },
        { id: 'COM', side: 'bottom', offset: 0.2 },
        { id: 'NO', side: 'bottom', offset: 0.5 },
        { id: 'NC', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'contactor', label: 'Contactor', icon: Zap, color: '#0ea5e9', width: 120, showTerminalLabels: true, terminals: [
        { id: 'A1', label: 'A1', side: 'top', offset: 0.07 },
        { id: 'NO_TOP', label: 'NO', side: 'top', offset: 0.24 },
        { id: 'L1', label: 'L1', side: 'top', offset: 0.413 },
        { id: 'L2', label: 'L2', side: 'top', offset: 0.587 },
        { id: 'L3', label: 'L3', side: 'top', offset: 0.76 },
        { id: 'NC_TOP', label: 'NC', side: 'top', offset: 0.93 },
        { id: 'A2', label: 'A2', side: 'bottom', offset: 0.07 },
        { id: 'NO_BOT', label: 'NO', side: 'bottom', offset: 0.24 },
        { id: 'T1', label: 'T1', side: 'bottom', offset: 0.413 },
        { id: 'T2', label: 'T2', side: 'bottom', offset: 0.587 },
        { id: 'T3', label: 'T3', side: 'bottom', offset: 0.76 },
        { id: 'NC_BOT', label: 'NC', side: 'bottom', offset: 0.93 }
      ] },
      { type: 'auxiliary_2point', label: 'Auxiliary', icon: ToggleLeft, color: '#0ea5e9', width: 50, terminals: [
        { id: 'NO', side: 'top', offset: 0.3 },
        { id: 'NC', side: 'bottom', offset: 0.3 }
      ] },
      { type: 'capacitor', label: 'Capacitor', icon: BatteryCharging, color: '#0ea5e9', width: 50, terminals: LR },
      { type: 'relay', label: 'Relay', icon: ToggleLeft, color: '#0ea5e9', width: 50, terminals: LR },
      { type: 'transformer', label: 'Transformer', icon: ArrowLeftRight, color: '#0ea5e9', width: 50, terminals: [
        { id: 'L1', side: 'top', offset: 0.3 }, { id: 'L2', side: 'top', offset: 0.7 },
        { id: 'R1', side: 'bottom', offset: 0.3 }, { id: 'R2', side: 'bottom', offset: 0.7 },
        { id: 'T1', side: 'left', offset: 0.5 }, { id: 'T2', side: 'right', offset: 0.5 }
      ] },
      { type: 'phase_failure_relay', label: 'Phase Failure Relay', icon: ZapOff, color: '#0ea5e9', width: 50, terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: '95', side: 'bottom', offset: 0.25 },
        { id: '96', side: 'bottom', offset: 0.75 }
      ] },
      { type: '3-phase_overload', label: '3-Phase Overload', icon: Shield, color: '#0ea5e9', terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'T1', side: 'bottom', offset: 0.2 },
        { id: 'T2', side: 'bottom', offset: 0.5 },
        { id: 'T3', side: 'bottom', offset: 0.8 },
        { id: '95', side: 'bottom', offset: 0.25 },
        { id: '96', side: 'bottom', offset: 0.4 },
        { id: '97', side: 'bottom', offset: 0.6 },
        { id: '98', side: 'bottom', offset: 0.75 }
      ] },
      { type: 'lp_switch', label: 'LP Switch', icon: Gauge, color: '#0ea5e9', width: 50, terminals: LRE },
      { type: 'hp_switch', label: 'HP Switch', icon: Gauge, color: '#0ea5e9', width: 50, terminals: LRE },
      { type: 'dual_lp_hp_switch', label: 'Dual LP/HP Switch', icon: Gauge, color: '#0ea5e9', terminals: [
        { id: 'LP1', side: 'top', offset: 0.25 },
        { id: 'LP2', side: 'top', offset: 0.75 },
        { id: 'HP1', side: 'bottom', offset: 0.25 },
        { id: 'HP2', side: 'bottom', offset: 0.75 },
        { id: 'E', side: 'left', offset: 0.5 }
      ] },
      { type: 'start_capacitor', label: 'Start Capacitor', icon: BatteryCharging, color: '#0ea5e9', width: 50, terminals: LR },
      { type: 'run_capacitor', label: 'Run Capacitor', icon: BatteryCharging, color: '#0ea5e9', width: 50, terminals: LR },
      { type: 'x2_fan_evaporator', label: 'x2 Fan Evaporator', icon: Fan, color: '#0ea5e9', terminals: [
        { id: 'T1', side: 'top', offset: 0.3 },
        { id: 'T2', side: 'top', offset: 0.7 },
        { id: 'B1', side: 'bottom', offset: 0.3 },
        { id: 'B2', side: 'bottom', offset: 0.7 }
      ] },
      { type: 'x3_fan_evaporator', label: 'x3 Fan Evaporator', icon: Fan, color: '#0ea5e9', terminals: [
        { id: 'T1', side: 'top', offset: 0.2 },
        { id: 'T2', side: 'top', offset: 0.5 },
        { id: 'T3', side: 'top', offset: 0.8 },
        { id: 'B1', side: 'bottom', offset: 0.2 },
        { id: 'B2', side: 'bottom', offset: 0.5 },
        { id: 'B3', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'x4_fan_evaporator', label: 'x4 Fan Evaporator', icon: Fan, color: '#0ea5e9', terminals: [
        { id: 'T1', side: 'top', offset: 0.15 },
        { id: 'T2', side: 'top', offset: 0.4 },
        { id: 'T3', side: 'top', offset: 0.65 },
        { id: 'T4', side: 'top', offset: 0.9 },
        { id: 'B1', side: 'bottom', offset: 0.15 },
        { id: 'B2', side: 'bottom', offset: 0.4 },
        { id: 'B3', side: 'bottom', offset: 0.65 },
        { id: 'B4', side: 'bottom', offset: 0.9 }
      ] },
      { type: 'auxiliary', label: 'Auxiliary (4-Point)', icon: ToggleLeft, color: '#0ea5e9', width: 50, terminals: [
        { id: '1', side: 'top', offset: 0.2 },
        { id: '2', side: 'top', offset: 0.8 },
        { id: '3', side: 'bottom', offset: 0.2 },
        { id: '4', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'potential_relay', label: 'Potential Relay', icon: ToggleLeft, color: '#0ea5e9', showTerminalLabels: true, terminals: [
        // 5 top-left (2 connection dots), 2 top-right (2 connection dots),
        // 4 bottom-left (4 connection dots), 1 bottom-right (2 connection dots).
        { id: '5', label: '5', side: 'top', offset: 0.14 },
        { id: '5b', label: '5', side: 'top', offset: 0.28 },
        { id: '2', label: '2', side: 'top', offset: 0.72 },
        { id: '2b', label: '2', side: 'top', offset: 0.86 },
        { id: '4', label: '4', side: 'bottom', offset: 0.12 },
        { id: '4b', label: '4', side: 'bottom', offset: 0.24 },
        { id: '4c', label: '4', side: 'bottom', offset: 0.36 },
        { id: '4d', label: '4', side: 'bottom', offset: 0.48 },
        { id: '1', label: '1', side: 'bottom', offset: 0.72 },
        { id: '1b', label: '1', side: 'bottom', offset: 0.86 }
      ] },
      { type: 'digital_timer', label: 'Digital Timer', icon: Timer, color: '#0ea5e9', width: 50, terminals: [
        { id: '1', side: 'top', offset: 0.25 }, { id: '2', side: 'top', offset: 0.75 },
        { id: '3', side: 'bottom', offset: 0.25 }, { id: '4', side: 'bottom', offset: 0.75 }
      ] },
      { type: 'analog_timer', label: 'Analog Timer', icon: Timer, color: '#0ea5e9', width: 50, terminals: [
        { id: '1', side: 'top', offset: 0.25 }, { id: '2', side: 'top', offset: 0.75 },
        { id: '3', side: 'bottom', offset: 0.25 }, { id: '4', side: 'bottom', offset: 0.75 }
      ] },
      { type: 'precision_timer', label: 'Precision Timer (Defrost)', icon: Timer, color: '#0ea5e9', width: 60, terminals: [
        { id: '1', side: 'top', offset: 0.2 }, { id: '2', side: 'top', offset: 0.5 }, { id: '3', side: 'top', offset: 0.8 },
        { id: '4', side: 'bottom', offset: 0.35 }, { id: '5', side: 'bottom', offset: 0.65 }
      ] },
      { type: 'crankcase_heater', label: 'Crankcase Heater', icon: Zap, color: '#0ea5e9', width: 50, terminals: LR },
    ]
  },
  {
    category: 'Electrical',
    accent: '#f59e0b',
    components: [
      { type: 'stove', label: 'Stove', icon: Cog, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'geyser', label: 'Geyser', icon: Cog, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'inverter', label: 'Inverter', icon: ArrowLeftRight, color: '#f59e0b', width: 50, terminals: [
        { id: 'DC_IN1', side: 'top', offset: 0.2 }, { id: 'DC_IN2', side: 'top', offset: 0.8 },
        { id: 'AC_OUT1', side: 'bottom', offset: 0.2 }, { id: 'AC_OUT2', side: 'bottom', offset: 0.8 },
        { id: 'AUX1', side: 'left', offset: 0.2 }, { id: 'AUX2', side: 'left', offset: 0.8 },
        { id: 'AUX3', side: 'right', offset: 0.2 }, { id: 'AUX4', side: 'right', offset: 0.8 }
      ] },
      { type: 'solar_panels', label: 'Solar Panels', icon: Zap, color: '#f59e0b', terminals: [
        { id: 'POS', side: 'top', offset: 0.3 },
        { id: 'NEG', side: 'top', offset: 0.7 },
        { id: 'E', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'battery_12v', label: '12V Battery', icon: Battery, color: '#f59e0b', width: 50, terminals: [
        { id: 'POS', side: 'top', offset: 0.3 },
        { id: 'NEG', side: 'bottom', offset: 0.3 }
      ] },
      { type: 'battery_24v', label: '24V Battery', icon: Battery, color: '#f59e0b', width: 50, terminals: [
        { id: 'POS', side: 'top', offset: 0.3 },
        { id: 'NEG', side: 'bottom', offset: 0.3 }
      ] },
      { type: 'single_plug', label: 'Single Plug', icon: Plug, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'double_plug', label: 'Double Plug', icon: Plug, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'downlighter', label: 'Downlighter', icon: Lightbulb, color: '#f59e0b', width: 50, terminals: LR },
      { type: '2way_light_switch', label: '2-Way Switch', icon: ToggleLeft, color: '#f59e0b', width: 50, terminals: [
        { id: 'COM', side: 'top', offset: 0.5 },
        { id: 'L1', side: 'bottom', offset: 0.3 },
        { id: 'L2', side: 'bottom', offset: 0.7 },
        { id: 'E', side: 'left', offset: 0.5 }
      ] },
      { type: 'dimmer_switch', label: 'Dimmer Switch', icon: ToggleLeft, color: '#f59e0b', width: 50, terminals: LRE },
      { type: 'ceiling_fan', label: 'Ceiling Fan', icon: Fan, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'extractor_fan', label: 'Extractor Fan', icon: Fan, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'breaker', label: 'Breaker', icon: Shield, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'breaker_1phase', label: '1-Phase Breaker', icon: Shield, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'breaker_3phase', label: '3-Phase Breaker', icon: Layers, color: '#f59e0b', terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'T1', side: 'bottom', offset: 0.2 },
        { id: 'T2', side: 'bottom', offset: 0.5 },
        { id: 'T3', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'manual_motor_starter', label: 'Manual Motor Starter', icon: Zap, color: '#f59e0b', width: 104, terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'T1', side: 'bottom', offset: 0.2 },
        { id: 'T2', side: 'bottom', offset: 0.5 },
        { id: 'T3', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'door_switch', label: 'Door Switch (Micro Switch)', icon: ToggleLeft, color: '#f59e0b', width: 50, terminals: [
        { id: 'COM', side: 'top', offset: 0.5 },
        { id: 'NO', side: 'bottom', offset: 0.3 },
        { id: 'NC', side: 'bottom', offset: 0.7 }
      ] },
      { type: 'light', label: 'Light', icon: Lightbulb, color: '#f59e0b', width: 50, terminals: LRE },
      { type: 'light_switch', label: 'Light Switch', icon: ToggleLeft, color: '#f59e0b', width: 50, terminals: LRE },
      { type: 'main_switch_1p', label: 'Main Switch 1P', icon: ToggleLeft, color: '#f59e0b', width: 60, terminals: [
        { id: 'L_in', side: 'top', offset: 0.35 },
        { id: 'N_in', side: 'top', offset: 0.65 },
        { id: 'L_out', side: 'bottom', offset: 0.35 },
        { id: 'N_out', side: 'bottom', offset: 0.65 }
      ] },
      { type: 'isolator_1p_30a', label: 'Isolator 1P 30A', icon: ToggleLeft, color: '#f59e0b', width: 60, terminals: [
        { id: 'L_in', side: 'top', offset: 0.35 },
        { id: 'N_in', side: 'top', offset: 0.65 },
        { id: 'L_out', side: 'bottom', offset: 0.35 },
        { id: 'N_out', side: 'bottom', offset: 0.65 }
      ] },
      { type: 'isolator_1p_60a', label: 'Isolator 1P 60A', icon: ToggleLeft, color: '#f59e0b', width: 60, terminals: [
        { id: 'L_in', side: 'top', offset: 0.35 },
        { id: 'N_in', side: 'top', offset: 0.65 },
        { id: 'L_out', side: 'bottom', offset: 0.35 },
        { id: 'N_out', side: 'bottom', offset: 0.65 }
      ] },
      { type: 'isolator_3p_30a', label: 'Isolator 3P 30A', icon: ToggleLeft, color: '#f59e0b', width: 104, terminals: [
        { id: 'L1_in', side: 'top', offset: 0.2 },
        { id: 'L2_in', side: 'top', offset: 0.5 },
        { id: 'L3_in', side: 'top', offset: 0.8 },
        { id: 'L1_out', side: 'bottom', offset: 0.2 },
        { id: 'L2_out', side: 'bottom', offset: 0.5 },
        { id: 'L3_out', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'isolator_3p_60a', label: 'Isolator 3P 60A', icon: ToggleLeft, color: '#f59e0b', width: 104, terminals: [
        { id: 'L1_in', side: 'top', offset: 0.2 },
        { id: 'L2_in', side: 'top', offset: 0.5 },
        { id: 'L3_in', side: 'top', offset: 0.8 },
        { id: 'L1_out', side: 'bottom', offset: 0.2 },
        { id: 'L2_out', side: 'bottom', offset: 0.5 },
        { id: 'L3_out', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'breaker_10a', label: '10A Breaker', icon: Shield, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'breaker_20a', label: '20A Breaker', icon: Shield, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'cb_1p_5a', label: '5A MCB 1P', icon: Shield, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'cb_1p_6a', label: '6A MCB 1P', icon: Shield, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'cb_1p_16a', label: '16A MCB 1P', icon: Shield, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'cb_1p_25a', label: '25A MCB 1P', icon: Shield, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'cb_1p_32a', label: '32A MCB 1P', icon: Shield, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'cb_1p_40a', label: '40A MCB 1P', icon: Shield, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'cb_1p_63a', label: '63A MCB 1P', icon: Shield, color: '#f59e0b', width: 50, terminals: LR },
      { type: 'main_3phase_breaker', label: 'Main 3P Breaker', icon: Layers, color: '#f59e0b', terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'T1', side: 'bottom', offset: 0.2 },
        { id: 'T2', side: 'bottom', offset: 0.5 },
        { id: 'T3', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'cb_3p_16a', label: '16A MCB 3P', icon: Layers, color: '#f59e0b', width: 104, terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'T1', side: 'bottom', offset: 0.2 },
        { id: 'T2', side: 'bottom', offset: 0.5 },
        { id: 'T3', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'cb_3p_25a', label: '25A MCB 3P', icon: Layers, color: '#f59e0b', width: 104, terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'T1', side: 'bottom', offset: 0.2 },
        { id: 'T2', side: 'bottom', offset: 0.5 },
        { id: 'T3', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'cb_3p_32a', label: '32A MCB 3P', icon: Layers, color: '#f59e0b', width: 104, terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'T1', side: 'bottom', offset: 0.2 },
        { id: 'T2', side: 'bottom', offset: 0.5 },
        { id: 'T3', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'cb_3p_40a', label: '40A MCB 3P', icon: Layers, color: '#f59e0b', width: 104, terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'T1', side: 'bottom', offset: 0.2 },
        { id: 'T2', side: 'bottom', offset: 0.5 },
        { id: 'T3', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'cb_3p_63a', label: '63A MCB 3P', icon: Layers, color: '#f59e0b', width: 104, terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'T1', side: 'bottom', offset: 0.2 },
        { id: 'T2', side: 'bottom', offset: 0.5 },
        { id: 'T3', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'cb_3p_80a', label: '80A MCB 3P', icon: Layers, color: '#f59e0b', width: 104, terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'T1', side: 'bottom', offset: 0.2 },
        { id: 'T2', side: 'bottom', offset: 0.5 },
        { id: 'T3', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'cb_3p_100a', label: '100A MCB 3P', icon: Layers, color: '#f59e0b', width: 104, terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'T1', side: 'bottom', offset: 0.2 },
        { id: 'T2', side: 'bottom', offset: 0.5 },
        { id: 'T3', side: 'bottom', offset: 0.8 }
      ] },
      { type: 'earth_leakage_63a', label: '63A ELCB 3P', icon: Shield, color: '#f59e0b', terminals: [
        { id: 'L1', side: 'top', offset: 0.2 },
        { id: 'L2', side: 'top', offset: 0.5 },
        { id: 'L3', side: 'top', offset: 0.8 },
        { id: 'N', side: 'top', offset: 0.95 },
        { id: 'T1', side: 'bottom', offset: 0.2 },
        { id: 'T2', side: 'bottom', offset: 0.5 },
        { id: 'T3', side: 'bottom', offset: 0.8 },
        { id: 'TN', side: 'bottom', offset: 0.95 }
      ] },
      { type: 'elcb_1p_63a', label: 'ELCB 1P+N 63A', icon: Shield, color: '#f59e0b', width: 60, terminals: [
        { id: 'L_in', side: 'top', offset: 0.35 },
        { id: 'N_in', side: 'top', offset: 0.65 },
        { id: 'L_out', side: 'bottom', offset: 0.35 },
        { id: 'N_out', side: 'bottom', offset: 0.65 }
      ] },
      { type: 'connecting_strip_10', label: '10-Point Strip', icon: AlignJustify, color: '#1f2937', width: 50, terminals: [
        { id: 'T1', side: 'top', offset: 0.1 }, { id: 'T2', side: 'top', offset: 0.3 },
        { id: 'T3', side: 'top', offset: 0.5 }, { id: 'T4', side: 'top', offset: 0.7 },
        { id: 'T5', side: 'top', offset: 0.9 },
        { id: 'B1', side: 'bottom', offset: 0.1 }, { id: 'B2', side: 'bottom', offset: 0.3 },
        { id: 'B3', side: 'bottom', offset: 0.5 }, { id: 'B4', side: 'bottom', offset: 0.7 },
        { id: 'B5', side: 'bottom', offset: 0.9 }
      ] },
      { type: 'junction', label: 'Junction', icon: CircleDot, color: '#f59e0b', width: 50, terminals: [
        { id: 'T1', side: 'top', offset: 0.25 }, { id: 'T2', side: 'top', offset: 0.75 },
        { id: 'B1', side: 'bottom', offset: 0.25 }, { id: 'B2', side: 'bottom', offset: 0.75 }
      ] },
      { type: 'neutral_bar', label: '8-Point Neutral Bar', icon: AlignJustify, color: '#1f2937', width: 104, terminals: [
        { id: '1', side: 'top', offset: 0.15 },
        { id: '2', side: 'top', offset: 0.25 },
        { id: '3', side: 'top', offset: 0.35 },
        { id: '4', side: 'top', offset: 0.45 },
        { id: '5', side: 'top', offset: 0.55 },
        { id: '6', side: 'top', offset: 0.65 },
        { id: '7', side: 'top', offset: 0.75 },
        { id: '8', side: 'top', offset: 0.85 }
      ] },
      { type: 'earth_bar_10', label: '10-Point Earth Bar', icon: AlignJustify, color: '#1f2937', width: 104, terminals: [
        { id: '1', side: 'top', offset: 0.05 }, { id: '2', side: 'top', offset: 0.15 },
        { id: '3', side: 'top', offset: 0.25 }, { id: '4', side: 'top', offset: 0.35 },
        { id: '5', side: 'top', offset: 0.45 }, { id: '6', side: 'top', offset: 0.55 },
        { id: '7', side: 'top', offset: 0.65 }, { id: '8', side: 'top', offset: 0.75 },
        { id: '9', side: 'top', offset: 0.85 }, { id: '10', side: 'top', offset: 0.95 }
      ] },
      { type: 'neutral_bar_vertical', label: 'Vertical 8-Point Neutral Bar', icon: AlignJustify, color: '#1f2937', width: 50, terminals: [
        { id: '1', side: 'right', offset: 0.15 },
        { id: '2', side: 'right', offset: 0.25 },
        { id: '3', side: 'right', offset: 0.35 },
        { id: '4', side: 'right', offset: 0.45 },
        { id: '5', side: 'right', offset: 0.55 },
        { id: '6', side: 'right', offset: 0.65 },
        { id: '7', side: 'right', offset: 0.75 },
        { id: '8', side: 'right', offset: 0.85 }
      ] },
      { type: 'earth_bar_vertical', label: 'Vertical 10-Point Earth Bar', icon: AlignJustify, color: '#1f2937', width: 50, terminals: [
        { id: '1', side: 'right', offset: 0.05 }, { id: '2', side: 'right', offset: 0.15 },
        { id: '3', side: 'right', offset: 0.25 }, { id: '4', side: 'right', offset: 0.35 },
        { id: '5', side: 'right', offset: 0.45 }, { id: '6', side: 'right', offset: 0.55 },
        { id: '7', side: 'right', offset: 0.65 }, { id: '8', side: 'right', offset: 0.75 },
        { id: '9', side: 'right', offset: 0.85 }, { id: '10', side: 'right', offset: 0.95 }
      ] }
    ]
  },
  {
    category: 'Refrigeration Layout',
    accent: '#14b8a6',
    layout: true,
    components: [
      { type: 'cold_room', label: 'Cold Room Box', icon: Warehouse, color: '#14b8a6', width: 168, height: 104, layout: true, terminals: [
        { id: 'SUCTION', side: 'bottom', offset: 62 / 210 },
        { id: 'LIQUID', side: 'bottom', offset: 0.5 },
        { id: 'DRAIN', side: 'bottom', offset: 148 / 210 }
      ] },
      { type: 'display_fridge', label: 'Display Fridge', icon: Refrigerator, color: '#14b8a6', width: 120, height: 96, layout: true, terminals: [
        { id: 'SUCTION', side: 'bottom', offset: 38 / 150 },
        { id: 'LIQUID', side: 'bottom', offset: 0.5 },
        { id: 'DRAIN', side: 'bottom', offset: 112 / 150 }
      ] },
      { type: 'upright_display_fridge', label: 'Upright Display Fridge', icon: Refrigerator, color: '#14b8a6', width: 96, height: 136, layout: true, terminals: [
        { id: 'SUCTION', side: 'bottom', offset: 38 / 120 },
        { id: 'LIQUID', side: 'bottom', offset: 0.5 },
        { id: 'DRAIN', side: 'bottom', offset: 82 / 120 }
      ] },
      { type: 'chest_freezer', label: 'Chest Freezer', icon: Snowflake, color: '#14b8a6', width: 136, height: 96, layout: true, terminals: [
        { id: 'SUCTION', side: 'bottom', offset: 42 / 170 },
        { id: 'LIQUID', side: 'bottom', offset: 0.5 },
        { id: 'DRAIN', side: 'bottom', offset: 128 / 170 }
      ] },
      { type: 'remote_condenser', label: 'Remote Condenser', icon: Fan, color: '#0ea5e9', width: 120, height: 88, layout: true, terminals: [
        { id: 'SUCTION', side: 'top', offset: 52 / 150 },
        { id: 'LIQUID', side: 'top', offset: 98 / 150 }
      ] },
      { type: 'layout_thermostat', label: 'Thermostat', icon: Thermometer, color: '#14b8a6', width: 60, height: 54, layout: true, terminals: [
        { id: 'COM', side: 'right', offset: 24 / 90 },
        { id: 'NO', side: 'right', offset: 40 / 90 },
        { id: 'SENSOR', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'defrost_thermostat', label: 'Defrost Thermostat', icon: Timer, color: '#14b8a6', width: 60, height: 54, layout: true, terminals: [
        { id: 'COM', side: 'right', offset: 24 / 90 },
        { id: 'NO', side: 'right', offset: 40 / 90 },
        { id: 'SENSOR', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'layout_defrost_timer', label: 'Defrost Timer', icon: Timer, color: '#14b8a6', width: 60, height: 54, layout: true, terminals: [
        { id: 'COM', side: 'right', offset: 22 / 90 },
        { id: 'NO', side: 'right', offset: 34 / 90 },
        { id: 'NC', side: 'right', offset: 46 / 90 }
      ] }
    ]
  },
  {
    category: 'Pipe Line Components',
    accent: '#0284c7',
    layout: true,
    components: [
      { type: 'layout_solenoid_valve', label: 'Solenoid Valve', icon: ToggleLeft, color: '#0284c7', width: 38.4, height: 60, layout: true, terminals: [
        { id: 'IN', side: 'top', offset: 0.5 },
        { id: 'OUT', side: 'bottom', offset: 0.5 },
        { id: 'A1', side: 'right', offset: 43 / 100 },
        { id: 'A2', side: 'right', offset: 53 / 100 }
      ] },
      { type: 'filter_drier', label: 'Filter Drier', icon: Layers, color: '#0284c7', width: 38.4, height: 60, layout: true, terminals: [
        { id: 'IN', side: 'top', offset: 0.5 },
        { id: 'OUT', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'sight_glass', label: 'Sight Glass', icon: CircleDot, color: '#0284c7', width: 38.4, height: 60, layout: true, terminals: [
        { id: 'IN', side: 'top', offset: 0.5 },
        { id: 'OUT', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'check_valve', label: 'Check Valve', icon: ArrowLeftRight, color: '#0284c7', width: 38.4, height: 60, layout: true, terminals: [
        { id: 'IN', side: 'top', offset: 0.5 },
        { id: 'OUT', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'ball_valve', label: 'Ball Valve', icon: Cog, color: '#0284c7', width: 38.4, height: 60, layout: true, terminals: [
        { id: 'IN', side: 'top', offset: 0.5 },
        { id: 'OUT', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'expansion_valve', label: 'Expansion Valve (TXV)', icon: Cog, color: '#0284c7', width: 38.4, height: 60, layout: true, terminals: [
        { id: 'IN', side: 'top', offset: 0.5 },
        { id: 'OUT', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'external_expansion_valve', label: 'External Expansion Valve', icon: Cog, color: '#0284c7', width: 38.4, height: 60, layout: true, terminals: [
        { id: 'IN', side: 'top', offset: 0.5 },
        { id: 'OUT', side: 'bottom', offset: 0.5 },
        { id: 'EQ', side: 'right', offset: 0.58 }
      ] },
      { type: 'tee_piece', label: 'T Piece', icon: Layers, color: '#0284c7', width: 50.4, height: 50.4, layout: true, terminals: [
        { id: 'IN', side: 'top', offset: 28 / 84 },
        { id: 'OUT', side: 'bottom', offset: 28 / 84 },
        { id: 'BRANCH', side: 'right', offset: 0.5 }
      ] },
      { type: 'layout_lp_switch', label: 'LP Switch', icon: Gauge, color: '#0284c7', width: 50.4, height: 46.8, layout: true, terminals: [
        { id: 'LP', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'layout_hp_switch', label: 'HP Switch', icon: Gauge, color: '#0284c7', width: 50.4, height: 46.8, layout: true, terminals: [
        { id: 'HP', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'dual_pressure_switch', label: 'Dual Pressure Switch (HP/LP)', icon: Gauge, color: '#0284c7', width: 64.8, height: 46.8, layout: true, terminals: [
        { id: 'LP', side: 'bottom', offset: 32 / 108 },
        { id: 'HP', side: 'bottom', offset: 76 / 108 }
      ] }
    ]
  },
  {
    category: 'Plumbing',
    accent: '#0284c7',
    layout: true,
    plumbing: true,
    components: [
      { type: 'wash_basin', label: 'Wash Basin', icon: Waves, color: '#0284c7', width: 120, height: 96, layout: true, terminals: [
        { id: 'HOT', side: 'top', offset: 0.3 },
        { id: 'COLD', side: 'top', offset: 0.7 },
        { id: 'WASTE', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'bath_tub', label: 'Bath', icon: Bath, color: '#0284c7', width: 168, height: 96, layout: true, terminals: [
        { id: 'HOT', side: 'top', offset: 0.25 },
        { id: 'COLD', side: 'top', offset: 0.75 },
        { id: 'WASTE', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'shower', label: 'Shower', icon: ShowerHead, color: '#0284c7', width: 96, height: 96, layout: true, terminals: [
        { id: 'HOT', side: 'top', offset: 30 / 96 },
        { id: 'COLD', side: 'top', offset: 66 / 96 },
        { id: 'WASTE', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'wc_toilet', label: 'Toilet (WC)', icon: Toilet, color: '#0284c7', width: 96, height: 120, layout: true, terminals: [
        { id: 'COLD', side: 'top', offset: 0.5 },
        { id: 'WASTE', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'bidet', label: 'Bidet', icon: Droplets, color: '#0284c7', width: 96, height: 96, layout: true, terminals: [
        { id: 'HOT', side: 'top', offset: 0.3 },
        { id: 'COLD', side: 'top', offset: 0.7 },
        { id: 'WASTE', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'kitchen_sink', label: 'Kitchen Sink', icon: CookingPot, color: '#0284c7', width: 120, height: 96, layout: true, terminals: [
        { id: 'HOT', side: 'top', offset: 0.3 },
        { id: 'COLD', side: 'top', offset: 0.7 },
        { id: 'WASTE', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'floor_gully', label: 'Floor Gully', icon: CircleDot, color: '#0284c7', width: 96, height: 72, layout: true, terminals: [
        { id: 'IN', label: 'IN', side: 'top', offset: 0.5 },
        { id: 'OUT', label: 'OUT', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'french_drain', label: 'French Drain', icon: Waves, color: '#78716c', width: 180, height: 96, layout: true, terminals: [
        { id: 'IN', label: 'IN', side: 'left', offset: 0.5 },
        { id: 'OUT', label: 'OUT', side: 'right', offset: 0.5 }
      ] },
      { type: 'council_main_110', label: 'Main Waste Line 110 mm (Council)', icon: AlignJustify, color: '#57534e', width: 180, height: 72, layout: true, terminals: [
        { id: 'IN', label: 'IN', side: 'left', offset: 0.5 },
        { id: 'OUT', label: 'OUT', side: 'right', offset: 0.5 }
      ] },
      { type: 'plumbing_geyser', label: 'Geyser', icon: Flame, color: '#dc2626', width: 144, height: 96, layout: true, terminals: [
        { id: 'HOT', side: 'top', offset: 0.75 },
        { id: 'RELIEF', side: 'right', offset: 0.25 },
        { id: 'COLD', side: 'left', offset: 0.75 },
        { id: 'DRAIN', side: 'left', offset: 0.9 }
      ] },
      { type: 'geyser_safety_valve', label: 'Geyser Safety Valve', icon: Shield, color: '#dc2626', width: 48, height: 48, layout: true, terminals: [
        { id: 'IN', side: 'left', offset: 0.5 },
        { id: 'OUT', side: 'right', offset: 0.5 },
        { id: 'DRIP', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'basin_mixer_tap', label: 'Basin Mixer Tap', icon: Waves, color: '#0891b2', width: 48, height: 48, layout: true, terminals: [
        { id: 'OUT', side: 'top', offset: 0.5 },
        { id: 'HOT', side: 'bottom', offset: 0.25 },
        { id: 'COLD', side: 'bottom', offset: 0.75 }
      ] },
      { type: 'bath_mixer_tap', label: 'Bath Mixer Tap', icon: Bath, color: '#0891b2', width: 48, height: 48, layout: true, terminals: [
        { id: 'OUT', side: 'top', offset: 0.5 },
        { id: 'HOT', side: 'bottom', offset: 0.25 },
        { id: 'COLD', side: 'bottom', offset: 0.75 }
      ] },
      { type: 'garden_tap', label: 'Garden Tap', icon: Droplets, color: '#0891b2', width: 48, height: 48, layout: true, terminals: [
        { id: 'OUT', side: 'top', offset: 0.5 },
        { id: 'IN', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'washing_machine_tap', label: 'Washing Machine Tap', icon: Droplets, color: '#0891b2', width: 96, height: 96, layout: true, terminals: [
        { id: 'OUT', side: 'top', offset: 0.5 },
        { id: 'IN', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'angle_valve', label: 'Angle Valve', icon: ToggleLeft, color: '#0891b2', width: 96, height: 96, layout: true, terminals: [
        { id: 'OUT', side: 'right', offset: 0.5 },
        { id: 'IN', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'pressure_reducing_valve', label: 'Pressure Reducing Valve', icon: Gauge, color: '#0891b2', width: 48, height: 48, layout: true, terminals: [
        { id: 'IN', side: 'left', offset: 0.5 },
        { id: 'OUT', side: 'right', offset: 0.5 }
      ] },
      { type: 'non_return_valve', label: 'Non-Return Valve', icon: ArrowLeftRight, color: '#0891b2', width: 96, height: 72, layout: true, terminals: [
        { id: 'IN', side: 'left', offset: 0.5 },
        { id: 'OUT', side: 'right', offset: 0.5 }
      ] },
      { type: 'vacuum_breaker', label: 'Vacuum Breaker', icon: Shield, color: '#0891b2', width: 48, height: 48, layout: true, terminals: [
        { id: 'IN', label: 'IN', side: 'bottom', offset: 0.5 },
        { id: 'AIR', label: 'AIR', side: 'top', offset: 0.5 }
      ] },
      { type: 'p_trap', label: 'P-Trap', icon: Waves, color: '#64748b', width: 120, height: 108, layout: true, terminals: [
        { id: 'IN', label: 'IN', side: 'top', offset: 42 / 120 },
        { id: 'OUT', label: 'OUT', side: 'right', offset: 40 / 108 }
      ] },
      { type: 'bottle_trap', label: 'Bottle Trap', icon: Waves, color: '#64748b', width: 96, height: 108, layout: true, terminals: [
        { id: 'IN', label: 'IN', side: 'top', offset: 0.5 },
        { id: 'OUT', label: 'OUT', side: 'right', offset: 62 / 108 }
      ] },
      { type: 'plumbing_tee', label: 'Pipe Tee', icon: Layers, color: '#64748b', width: 48, height: 48, layout: true, terminals: [
        { id: 'IN', label: 'IN', side: 'left', offset: 0.5 },
        { id: 'OUT', label: 'OUT', side: 'right', offset: 0.5 },
        { id: 'BRANCH', label: 'BRANCH', side: 'top', offset: 0.5 }
      ] },
      { type: 'tee_1_2', label: 'T Piece 1/2"', icon: Layers, color: '#64748b', width: 48, height: 48, layout: true, terminals: [
        { id: 'IN', label: 'IN', side: 'left', offset: 0.5 },
        { id: 'OUT', label: 'OUT', side: 'right', offset: 0.5 },
        { id: 'BRANCH', label: 'BRANCH', side: 'top', offset: 0.5 }
      ] },
      { type: 'tee_3_4', label: 'T Piece 3/4"', icon: Layers, color: '#64748b', width: 48, height: 48, layout: true, terminals: [
        { id: 'IN', label: 'IN', side: 'left', offset: 0.5 },
        { id: 'OUT', label: 'OUT', side: 'right', offset: 0.5 },
        { id: 'BRANCH', label: 'BRANCH', side: 'top', offset: 0.5 }
      ] },
      { type: 'elbow_1_2', label: 'Elbow 1/2"', icon: CornerDownRight, color: '#64748b', width: 48, height: 48, layout: true, terminals: [
        { id: 'IN', label: 'IN', side: 'left', offset: 0.5 },
        { id: 'OUT', label: 'OUT', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'elbow_3_4', label: 'Elbow 3/4"', icon: CornerDownRight, color: '#64748b', width: 48, height: 48, layout: true, terminals: [
        { id: 'IN', label: 'IN', side: 'left', offset: 0.5 },
        { id: 'OUT', label: 'OUT', side: 'bottom', offset: 0.5 }
      ] },
      { type: 'water_meter', label: 'Water Meter', icon: Gauge, color: '#64748b', width: 120, height: 84, layout: true, terminals: [
        { id: 'IN', side: 'left', offset: 0.5 },
        { id: 'OUT', side: 'right', offset: 0.5 }
      ] },
      { type: 'booster_pump', label: 'Booster Pump', icon: Cog, color: '#64748b', width: 132, height: 96, layout: true, terminals: [
        { id: 'IN', side: 'left', offset: 0.5 },
        { id: 'OUT', side: 'right', offset: 0.5 }
      ] }
    ]
  }
];

// Plain-language display names. Internal `type` values stay unchanged so saved
// diagrams keep loading; `aka` keeps the familiar trade abbreviation discoverable.
const PART_NAMES = {
  rotary_compressor: { label: 'Rotary compressor' },
  single_phase_compressor: { label: 'Single-phase compressor' },
  compressor_3phase: { label: 'Three-phase compressor', aka: '3-phase compressor' },
  condenser_fan: { label: 'Condenser fan' },
  x2_fan_condenser: { label: '2-fan condenser', aka: 'x2 fan condenser' },
  x3_fan_condenser: { label: '3-fan condenser', aka: 'x3 fan condenser' },
  condenser_3phase: { label: 'Three-phase condenser', aka: '3-phase condenser' },
  evaporator: { label: 'Evaporator' },
  heating_element: { label: 'Heating element' },
  solenoid_valve: { label: 'Solenoid valve' },
  drain_heater: { label: 'Drain heater' },
  blower_motor: { label: 'Blower motor' },
  thermostat: { label: 'Thermostat' },
  digital_controller: { label: 'Digital controller' },
  contactor: { label: 'Contactor' },
  auxiliary_2point: { label: 'Auxiliary contact', aka: '2-terminal auxiliary (NO/NC)' },
  capacitor: { label: 'Capacitor' },
  relay: { label: 'Relay' },
  transformer: { label: 'Transformer' },
  phase_failure_relay: { label: 'Phase-failure relay', aka: 'Phase failure relay' },
  '3-phase_overload': { label: 'Three-phase overload relay', aka: '3-phase overload' },
  lp_switch: { label: 'Low-pressure switch', aka: 'LP switch' },
  hp_switch: { label: 'High-pressure switch', aka: 'HP switch' },
  dual_lp_hp_switch: { label: 'Dual low/high-pressure switch', aka: 'Dual LP/HP switch' },
  start_capacitor: { label: 'Start capacitor' },
  run_capacitor: { label: 'Run capacitor' },
  x2_fan_evaporator: { label: '2-fan evaporator', aka: 'x2 fan evaporator' },
  x3_fan_evaporator: { label: '3-fan evaporator', aka: 'x3 fan evaporator' },
  x4_fan_evaporator: { label: '4-fan evaporator', aka: 'x4 fan evaporator' },
  auxiliary: { label: 'Auxiliary contact (4 terminals)', aka: '4-point auxiliary' },
  potential_relay: { label: 'Potential relay' },
  digital_timer: { label: 'Digital timer' },
  analog_timer: { label: 'Analog timer' },
  precision_timer: { label: 'Defrost timer', aka: 'Precision timer' },
  crankcase_heater: { label: 'Crankcase heater' },
  stove: { label: 'Stove' },
  geyser: { label: 'Geyser' },
  inverter: { label: 'Inverter' },
  solar_panels: { label: 'Solar panel array', aka: 'Solar panels' },
  battery_12v: { label: '12V battery' },
  battery_24v: { label: '24V battery' },
  single_plug: { label: 'Single plug' },
  double_plug: { label: 'Double plug' },
  downlighter: { label: 'Downlight', aka: 'Downlighter' },
  '2way_light_switch': { label: 'Two-way light switch', aka: '2-way switch' },
  dimmer_switch: { label: 'Dimmer switch' },
  ceiling_fan: { label: 'Ceiling fan' },
  extractor_fan: { label: 'Extractor fan' },
  breaker: { label: 'Breaker' },
  breaker_1phase: { label: 'Single-phase breaker', aka: '1-phase breaker' },
  breaker_3phase: { label: 'Three-phase breaker', aka: '3-phase breaker' },
  manual_motor_starter: { label: 'Manual motor starter', aka: 'MMS' },
  door_switch: { label: 'Door switch (micro switch)', aka: 'Door switch' },
  light: { label: 'Light' },
  light_switch: { label: 'Light switch' },
  main_switch_1p: { label: 'Single-pole main switch', aka: 'Main switch 1P' },
  isolator_1p_30a: { label: '30A single-pole isolator', aka: 'Isolator 1P 30A' },
  isolator_1p_60a: { label: '60A single-pole isolator', aka: 'Isolator 1P 60A' },
  isolator_3p_30a: { label: '30A three-pole isolator', aka: 'Isolator 3P 30A' },
  isolator_3p_60a: { label: '60A three-pole isolator', aka: 'Isolator 3P 60A' },
  breaker_10a: { label: '10A breaker' },
  breaker_20a: { label: '20A breaker' },
  cb_1p_5a: { label: '5A single-pole breaker', aka: '5A MCB 1P' },
  cb_1p_6a: { label: '6A single-pole breaker', aka: '6A MCB 1P' },
  cb_1p_16a: { label: '16A single-pole breaker', aka: '16A MCB 1P' },
  cb_1p_25a: { label: '25A single-pole breaker', aka: '25A MCB 1P' },
  cb_1p_32a: { label: '32A single-pole breaker', aka: '32A MCB 1P' },
  cb_1p_40a: { label: '40A single-pole breaker', aka: '40A MCB 1P' },
  cb_1p_63a: { label: '63A single-pole breaker', aka: '63A MCB 1P' },
  main_3phase_breaker: { label: 'Three-pole main breaker', aka: 'Main 3P breaker' },
  cb_3p_16a: { label: '16A three-pole breaker', aka: '16A MCB 3P' },
  cb_3p_25a: { label: '25A three-pole breaker', aka: '25A MCB 3P' },
  cb_3p_32a: { label: '32A three-pole breaker', aka: '32A MCB 3P' },
  cb_3p_40a: { label: '40A three-pole breaker', aka: '40A MCB 3P' },
  cb_3p_63a: { label: '63A three-pole breaker', aka: '63A MCB 3P' },
  cb_3p_80a: { label: '80A three-pole breaker', aka: '80A MCB 3P' },
  cb_3p_100a: { label: '100A three-pole breaker', aka: '100A MCB 3P' },
  earth_leakage_63a: { label: '63A three-pole earth-leakage breaker', aka: '63A ELCB 3P' },
  elcb_1p_63a: { label: '63A earth-leakage breaker (1P+N)', aka: 'ELCB 1P+N 63A' },
  connecting_strip_10: { label: '10-point terminal strip', aka: '10-point strip' },
  junction: { label: 'Junction' },
  neutral_bar: { label: '8-point neutral bar' },
  earth_bar_10: { label: '10-point earth bar' },
  neutral_bar_vertical: { label: '8-point vertical neutral bar', aka: 'Vertical neutral bar' },
  earth_bar_vertical: { label: '10-point vertical earth bar', aka: 'Vertical earth bar' },
  cold_room: { label: 'Cold room box', aka: 'Walk-in cold room' },
  display_fridge: { label: 'Display fridge', aka: 'Serve-over display' },
  upright_display_fridge: { label: 'Upright display fridge', aka: 'Glass-door merchandiser' },
  chest_freezer: { label: 'Chest freezer', aka: 'Island freezer' },
  remote_condenser: { label: 'Remote condenser', aka: 'Condensing unit' },
  layout_solenoid_valve: { label: 'Solenoid valve', aka: 'With A1/A2 coil terminals' },
  filter_drier: { label: 'Filter drier' },
  sight_glass: { label: 'Sight glass' },
  check_valve: { label: 'Check valve', aka: 'Non-return valve' },
  ball_valve: { label: 'Ball valve', aka: 'Shut-off valve' },
  expansion_valve: { label: 'Expansion valve (TXV)', aka: 'Thermostatic expansion valve' },
  external_expansion_valve: { label: 'External expansion valve', aka: 'TXV with external equalizer' },
  tee_piece: { label: 'T piece', aka: 'Pipe tee' },
  layout_lp_switch: { label: 'LP switch', aka: 'Low-pressure switch' },
  layout_hp_switch: { label: 'HP switch', aka: 'High-pressure switch' },
  dual_pressure_switch: { label: 'Dual pressure switch', aka: 'HP/LP switch' },
  layout_thermostat: { label: 'Thermostat', aka: 'Room thermostat · COM/NO control' },
  defrost_thermostat: { label: 'Defrost thermostat', aka: 'Defrost stat' },
  layout_defrost_timer: { label: 'Defrost timer', aka: 'Defrost control timer' },
  wash_basin: { label: 'Wash basin', aka: 'Hand basin · hot, cold and waste' },
  bath_tub: { label: 'Bath', aka: 'Bathtub · hot, cold and waste' },
  shower: { label: 'Shower', aka: 'Shower tray and mixer' },
  wc_toilet: { label: 'Toilet (WC)', aka: 'WC suite · cistern and pan' },
  bidet: { label: 'Bidet' },
  kitchen_sink: { label: 'Kitchen sink', aka: 'Sink · hot, cold and waste' },
  floor_gully: { label: 'Floor gully', aka: 'Floor drain' },
  french_drain: { label: 'French drain', aka: 'Perforated drain trench' },
  council_main_110: { label: 'Main waste line 110 mm (Council)', aka: 'Council sewer main · 110 mm' },
  plumbing_geyser: { label: 'Geyser', aka: 'Hot water cylinder · hot, cold, relief and drain' },
  geyser_safety_valve: { label: 'Geyser safety valve', aka: 'Temperature and pressure relief valve' },
  basin_mixer_tap: { label: 'Basin mixer tap', aka: 'Mixer · hot, cold and mixed outlet' },
  bath_mixer_tap: { label: 'Bath mixer tap', aka: 'Bath mixer · hot, cold and mixed outlet' },
  garden_tap: { label: 'Garden tap', aka: 'Bibcock' },
  washing_machine_tap: { label: 'Washing machine tap', aka: 'Washing machine cock' },
  angle_valve: { label: 'Angle valve', aka: 'Angle stop valve' },
  pressure_reducing_valve: { label: 'Pressure reducing valve', aka: 'PRV' },
  non_return_valve: { label: 'Non-return valve', aka: 'NRV · check valve' },
  vacuum_breaker: { label: 'Vacuum breaker', aka: 'Air gap / backflow preventer' },
  p_trap: { label: 'P-trap', aka: 'Waste trap' },
  bottle_trap: { label: 'Bottle trap', aka: 'Basin bottle trap' },
  plumbing_tee: { label: 'Pipe tee', aka: 'Pipe junction' },
  tee_1_2: { label: 'T piece 1/2"', aka: '1/2-inch tee' },
  tee_3_4: { label: 'T piece 3/4"', aka: '3/4-inch tee' },
  elbow_1_2: { label: 'Elbow 1/2"', aka: '1/2-inch 90° elbow' },
  elbow_3_4: { label: 'Elbow 3/4"', aka: '3/4-inch 90° elbow' },
  water_meter: { label: 'Water meter' },
  booster_pump: { label: 'Booster pump', aka: 'Pressure pump' }
};

export const componentLibrary = rawComponentLibrary.map((cat) => ({
  ...cat,
  components: cat.components.map((comp) => {
    const names = PART_NAMES[comp.type];
    return names ? { ...comp, ...names } : comp;
  })
}));

export const componentMap = Object.fromEntries(
  componentLibrary.flatMap(cat => cat.components.map(c => [c.type, c]))
);

export const NODE_W = 104;
export const NODE_H = 74;

export function normalizeRotation(rotation = 0) {
  const value = Math.round((Number(rotation) || 0) / 90) * 90;
  return ((value % 360) + 360) % 360;
}

export function nodeSize(comp, rotation = 0) {
  const w = comp?.width || NODE_W;
  const h = comp?.height || NODE_H;
  const rot = normalizeRotation(rotation);
  return rot === 90 || rot === 270 ? { w: h, h: w } : { w, h };
}

export function terminalPos(term, w = NODE_W, h = NODE_H, rotation = 0) {
  const o = term.offset ?? 0.5;
  let p;
  switch (term.side) {
    case 'left': p = { x: 0, y: o * h }; break;
    case 'right': p = { x: w, y: o * h }; break;
    case 'top': p = { x: o * w, y: 0 }; break;
    case 'bottom': p = { x: o * w, y: h }; break;
    default: p = { x: 0, y: 0 };
  }
  const rot = normalizeRotation(rotation);
  if (rot === 90) return { x: h - p.y, y: p.x };
  if (rot === 180) return { x: w - p.x, y: h - p.y };
  if (rot === 270) return { x: p.y, y: w - p.x };
  return p;
}