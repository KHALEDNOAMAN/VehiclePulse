import { TripStats } from '../types';
import { formatSpeed } from '../utils/helpers';

interface Props {
  stats: TripStats;
}

export const TripInfo = ({ stats }: Props) => {
  const formatTime = (ms: number) => {
    const s = Math.floor(ms / 1000);
    const m = Math.floor(s / 60);
    const h = Math.floor(m / 60);
    return `${h.toString().padStart(2, '0')}:${(m % 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;
  };

  return (
    <div className="trip-info">
      <div className="trip-info-row">
        <span className="trip-info-label">Distance:</span>
        <span className="trip-info-value font-orbitron">{(stats.distance / 1000).toFixed(1)} km</span>
      </div>
      <div className="trip-info-row">
        <span className="trip-info-label">Duration:</span>
        <span className="trip-info-value font-orbitron">{formatTime(stats.duration)}</span>
      </div>
      <div className="trip-info-row">
        <span className="trip-info-label">Avg Speed:</span>
        <span className="trip-info-value font-orbitron">{formatSpeed(stats.avgSpeed)} km/h</span>
      </div>
      <div className="trip-info-row">
        <span className="trip-info-label">Max Speed:</span>
        <span className="trip-info-value font-orbitron">{formatSpeed(stats.maxSpeed)} km/h</span>
      </div>
      <div className="trip-info-row">
        <span className="trip-info-label">Fuel Used:</span>
        <span className="trip-info-value font-orbitron">{stats.fuelUsed.toFixed(1)} L</span>
      </div>
    </div>
  );
};
