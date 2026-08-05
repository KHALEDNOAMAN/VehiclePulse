import { VehicleState } from '../types';

export class VehiclePhysics {
  // Constants
  private maxSpeed = 240;
  private gearRatios = [3.5, 2.2, 1.5, 1.0, 0.75, 0.6];
  private finalDrive = 3.4;
  private wheelRadius = 0.3; // meters
  private dragCoefficient = 0.3;
  private mass = 1500; // kg
  
  // State
  private state: VehicleState = {
    speed: 0,
    rpm: 800,
    gear: 1,
    heading: 0,
    fuel: 100,
    engineTemp: 80,
    battery: 12.4,
    gForceX: 0,
    gForceY: 0,
    distance: 0,
    position: { x: 0, y: 0 },
    steeringAngle: 0,
    throttle: 0,
    brake: 0,
    isNightMode: false
  };

  update(dt: number, throttle: number, brake: number, steering: number): VehicleState {
    const dtSeconds = dt / 1000;
    
    // Steering & Heading
    this.state.steeringAngle = steering * 30; // Max 30 degrees
    const turnRate = this.state.speed > 5 ? (steering * 40) / (this.state.speed / 20) : 0; 
    this.state.heading += turnRate * dtSeconds;
    
    // Position
    const speedMs = this.state.speed / 3.6;
    this.state.position.x += speedMs * Math.sin(this.state.heading * Math.PI / 180) * dtSeconds;
    this.state.position.y -= speedMs * Math.cos(this.state.heading * Math.PI / 180) * dtSeconds;
    this.state.distance += speedMs * dtSeconds;
    
    // Acceleration
    const currentGearRatio = this.gearRatios[this.state.gear - 1];
    const engineForce = throttle * 5000 * currentGearRatio;
    const brakeForce = brake * 15000;
    const dragForce = 0.5 * this.dragCoefficient * 1.2 * (speedMs * speedMs);
    const rollingResistance = 300 * Math.sign(speedMs);
    
    let netForce = engineForce - dragForce - rollingResistance;
    if (this.state.speed > 0 || brake > 0) {
        netForce -= brakeForce * Math.sign(speedMs);
    }
    
    let acceleration = netForce / this.mass;
    if (this.state.speed < 1 && throttle === 0) acceleration = 0;
    
    // Speed
    this.state.speed = Math.max(0, this.state.speed + (acceleration * dtSeconds * 3.6));
    if (this.state.speed > this.maxSpeed) this.state.speed = this.maxSpeed;
    if (this.state.speed < 0.5 && throttle === 0) this.state.speed = 0;
    
    // G-Force
    this.state.gForceY = acceleration / 9.81;
    this.state.gForceX = (speedMs * speedMs / Math.max(1, (1 / (Math.abs(turnRate)+0.01)))) / 9.81 * Math.sign(steering);
    if (Math.abs(this.state.gForceX) > 1.5) this.state.gForceX = 1.5 * Math.sign(this.state.gForceX);
    
    // RPM & Gears
    const targetRpm = Math.max(800, (this.state.speed / 3.6) * 60 / (2 * Math.PI * this.wheelRadius) * currentGearRatio * this.finalDrive);
    this.state.rpm += (targetRpm - this.state.rpm) * 10 * dtSeconds;
    if (this.state.rpm > 8000) this.state.rpm = 8000;
    
    // Auto shifting
    if (this.state.rpm > 6500 && this.state.gear < 6) this.state.gear++;
    else if (this.state.rpm < 2000 && this.state.gear > 1) this.state.gear--;
    
    // Fuel & Temp
    const fuelConsumptionRate = 0.0001 + (this.state.rpm / 8000) * 0.0005 * throttle;
    this.state.fuel = Math.max(0, this.state.fuel - fuelConsumptionRate * dtSeconds * 100);
    
    const heatGeneration = (this.state.rpm / 8000) * 5 * throttle;
    const cooling = (this.state.speed / 100) * 2 + 1;
    this.state.engineTemp += (heatGeneration - cooling) * dtSeconds;
    if (this.state.engineTemp < 80) this.state.engineTemp = 80;
    
    this.state.throttle = throttle;
    this.state.brake = brake;
    
    return { ...this.state };
  }
  
  toggleNightMode() {
    this.state.isNightMode = !this.state.isNightMode;
  }
}
