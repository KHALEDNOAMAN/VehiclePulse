#pragma once

#include <Arduino.h>

struct TelemetryPacket {
    float speed;
    float rpm;
    float lat;
    float lng;
    float accelX;
    float accelY;
    float accelZ;
    float temp;
    float fuel;
    float battery;
    int gear;
    float heading;
    float distance;
    float gForceX;
    float gForceY;
    uint32_t timestamp;

    String toJSON() {
        char buffer[512];
        snprintf(buffer, sizeof(buffer),
            "{\"speed\":%.1f,\"rpm\":%.0f,\"lat\":%.6f,\"lng\":%.6f,\"accelX\":%.2f,\"accelY\":%.2f,\"accelZ\":%.2f,\"temp\":%.1f,\"fuel\":%.1f,\"battery\":%.2f,\"gear\":%d,\"heading\":%.1f,\"distance\":%.2f,\"gForceX\":%.2f,\"gForceY\":%.2f,\"timestamp\":%u}",
            speed, rpm, lat, lng, accelX, accelY, accelZ, temp, fuel, battery, gear, heading, distance, gForceX, gForceY, timestamp);
        return String(buffer);
    }

    String toCSV() {
        char buffer[256];
        snprintf(buffer, sizeof(buffer),
            "%.1f,%.0f,%.6f,%.6f,%.2f,%.2f,%.2f,%.1f,%.1f,%.2f,%d,%.1f,%.2f,%.2f,%.2f,%u",
            speed, rpm, lat, lng, accelX, accelY, accelZ, temp, fuel, battery, gear, heading, distance, gForceX, gForceY, timestamp);
        return String(buffer);
    }
};
