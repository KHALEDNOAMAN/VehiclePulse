#pragma once

#include <Arduino.h>
#include "config.h"
#include <vector>

enum class AlertType {
    NONE,
    OVERSPEED,
    OVERHEAT,
    LOW_FUEL,
    HARD_BRAKING,
    SHARP_TURN,
    LOW_BATTERY
};

class AlertSystem {
public:
    void update(float speed, float temp, float fuel, float brakeG, float lateralG, float batteryV) {
        active_alerts.clear();
        
        if (checkOverspeed(speed)) active_alerts.push_back({AlertType::OVERSPEED, "Overspeed Detected"});
        if (checkOverheat(temp)) active_alerts.push_back({AlertType::OVERHEAT, "Engine Overheat"});
        if (checkLowFuel(fuel)) active_alerts.push_back({AlertType::LOW_FUEL, "Low Fuel"});
        if (checkHardBraking(brakeG)) active_alerts.push_back({AlertType::HARD_BRAKING, "Hard Braking"});
        if (checkSharpTurn(lateralG)) active_alerts.push_back({AlertType::SHARP_TURN, "Sharp Turn"});
        if (checkLowBattery(batteryV)) active_alerts.push_back({AlertType::LOW_BATTERY, "Low Battery"});
    }

    struct Alert {
        AlertType type;
        String message;
    };

    std::vector<Alert> getActiveAlerts() {
        return active_alerts;
    }

private:
    std::vector<Alert> active_alerts;

    bool checkOverspeed(float speed) { return speed > ALERT_OVERSPEED_KMH; }
    bool checkOverheat(float temp) { return temp > ALERT_OVERHEAT_C; }
    bool checkLowFuel(float fuel) { return fuel < ALERT_LOW_FUEL_PCT; }
    bool checkHardBraking(float brakeG) { return brakeG < -0.5f; }
    bool checkSharpTurn(float lateralG) { return abs(lateralG) > 0.3f; }
    bool checkLowBattery(float voltage) { return voltage < 3.3f; }
};
