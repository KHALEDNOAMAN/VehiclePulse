export interface VehicleState {
  speed: number;
  rpm: number;
  gear: number;
  heading: number;
  fuel: number;
  engineTemp: number;
  battery: number;
  gForceX: number;
  gForceY: number;
  distance: number;
  position: { x: number; y: number };
  steeringAngle: number;
  throttle: number;
  brake: number;
  isNightMode: boolean;
}

export interface Alert {
  id: string;
  type: 'overspeed' | 'overheat' | 'low_fuel' | 'hard_brake';
  message: string;
  timestamp: number;
  active: boolean;
}

export interface TripStats {
  distance: number;
  avgSpeed: number;
  maxSpeed: number;
  fuelUsed: number;
  duration: number;
  topGear: number;
}

export interface GaugeConfig {
  min: number;
  max: number;
  warningThreshold: number;
  dangerThreshold: number;
  unit: string;
  label: string;
}
