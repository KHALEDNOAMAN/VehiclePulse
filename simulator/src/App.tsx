import { useState, useEffect, useRef } from 'react';
import { VehiclePhysics } from './engine/VehiclePhysics';
import { AlertSystem } from './engine/AlertSystem';
import { VehicleState, Alert, TripStats } from './types';
import { Speedometer } from './components/Speedometer';
import { Tachometer } from './components/Tachometer';
import { FuelGauge } from './components/FuelGauge';
import { TempGauge } from './components/TempGauge';
import { GForceMeter } from './components/GForceMeter';
import { MiniMap } from './components/MiniMap';
import { AlertPanel } from './components/AlertPanel';
import { TripInfo } from './components/TripInfo';
import { RoadView } from './components/RoadView';

function App() {
  const [vehicleState, setVehicleState] = useState<VehicleState | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [tripStats, setTripStats] = useState<TripStats>({
    distance: 0,
    avgSpeed: 0,
    maxSpeed: 0,
    fuelUsed: 0,
    duration: 0,
    topGear: 1
  });

  const physicsRef = useRef(new VehiclePhysics());
  const alertSystemRef = useRef(new AlertSystem());
  const keys = useRef<{ [key: string]: boolean }>({});
  const lastTime = useRef(performance.now());
  const startTime = useRef(performance.now());

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = true; };
    const handleKeyUp = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = false;
      if (e.key.toLowerCase() === 'n') physicsRef.current.toggleNightMode();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    let animationFrameId: number;

    const loop = (time: number) => {
      const dt = time - lastTime.current;
      lastTime.current = time;

      let throttle = 0;
      let brake = 0;
      let steering = 0;

      if (keys.current['w']) throttle = 1;
      if (keys.current['s']) brake = 1;
      if (keys.current['a']) steering = -1;
      if (keys.current['d']) steering = 1;

      const newState = physicsRef.current.update(dt, throttle, brake, steering);
      setVehicleState(newState);

      const newAlerts = alertSystemRef.current.checkAlerts(newState, time);
      setAlerts(newAlerts);

      setTripStats(prev => {
        const duration = time - startTime.current;
        return {
          distance: newState.distance,
          avgSpeed: (newState.distance / (duration / 1000)) * 3.6 || 0,
          maxSpeed: Math.max(prev.maxSpeed, newState.speed),
          fuelUsed: 100 - newState.fuel,
          duration,
          topGear: Math.max(prev.topGear, newState.gear)
        };
      });

      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!vehicleState) return <div style={{ color: 'white' }}>Loading...</div>;

  return (
    <div className="dashboard-container">
      <AlertPanel alerts={alerts} />
      <RoadView state={vehicleState} />
      <div className="panel-container">
        <MiniMap x={vehicleState.position.x} y={vehicleState.position.y} />
        <GForceMeter gX={vehicleState.gForceX} gY={vehicleState.gForceY} />
        <Tachometer rpm={vehicleState.rpm} gear={vehicleState.gear} />
        <Speedometer speed={vehicleState.speed} />
        <FuelGauge fuel={vehicleState.fuel} />
        <TempGauge temp={vehicleState.engineTemp} />
        <TripInfo stats={tripStats} />
      </div>
    </div>
  );
}

export default App;
