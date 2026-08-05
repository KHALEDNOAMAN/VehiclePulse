import { Alert } from '../types';

interface Props {
  alerts: Alert[];
}

export const AlertPanel = ({ alerts }: Props) => {
  if (alerts.length === 0) return null;

  return (
    <div className="alert-panel">
      {alerts.map(alert => (
        <div key={alert.id} className="alert-card">
          ⚠️ {alert.message}
        </div>
      ))}
    </div>
  );
};
