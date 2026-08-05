#pragma once

#include <Arduino.h>

class EngineSim {
public:
    void init() {
        rpm = 800; // Idle RPM
        temperature = 25.0; // Ambient
        fuel_level = 100.0;
        gear = 1;
    }

    void update(float speed) {
        // Simple gear logic
        if (speed < 20) gear = 1;
        else if (speed < 40) gear = 2;
        else if (speed < 60) gear = 3;
        else if (speed < 80) gear = 4;
        else gear = 5;

        // RPM simulation based on speed and gear
        if (speed < 1.0) {
            rpm = 800;
        } else {
            rpm = (speed / (gear * 20.0)) * 3000.0 + 1000; 
            if (rpm > 6500) rpm = 6500;
        }

        // Temperature model
        if (rpm > 2000) {
            temperature += 0.01 * (rpm / 1000.0);
        } else {
            temperature -= 0.005;
        }
        if (temperature > 105.0) temperature = 105.0;
        if (temperature < 25.0) temperature = 25.0;

        // Fuel consumption
        fuel_level -= (rpm / 6000.0) * 0.001;
        if (fuel_level < 0.0) fuel_level = 0.0;
    }

    int getGear() { return gear; }
    float getRPM() { return rpm; }
    float getTemperature() { return temperature; }
    float getFuelLevel() { return fuel_level; }

private:
    float rpm;
    float temperature;
    float fuel_level;
    int gear;
};
