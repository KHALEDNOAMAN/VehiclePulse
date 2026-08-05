import { VehicleState, Alert } from '../types';

export class AlertSystem {
  private alerts: Map<string, Alert> = new Map();
  private cooldowns: Map<string, number> = new Map();

  checkAlerts(state: VehicleState, now: number): Alert[] {
    this.checkCondition('overspeed', state.speed > 120, 'Overspeed Warning', now);
    this.checkCondition('overheat', state.engineTemp > 95, 'Engine Overheating', now);
    this.checkCondition('low_fuel', state.fuel < 15, 'Low Fuel Level', now);
    this.checkCondition('hard_brake', state.gForceY < -0.5, 'Hard Braking', now);
    
    return Array.from(this.alerts.values()).filter(a => a.active);
  }

  private checkCondition(type: Alert['type'], condition: boolean, message: string, now: number) {
    const cooldown = this.cooldowns.get(type) || 0;
    
    if (condition) {
      if (!this.alerts.has(type) && now > cooldown) {
        this.alerts.set(type, {
          id: `${type}-${now}`,
          type,
          message,
          timestamp: now,
          active: true
        });
      }
    } else {
      if (this.alerts.has(type)) {
        this.alerts.get(type)!.active = false;
        this.alerts.delete(type);
        this.cooldowns.set(type, now + 5000); // 5 sec cooldown
      }
    }
  }
}
