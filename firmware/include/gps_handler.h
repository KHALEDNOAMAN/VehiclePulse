#pragma once

#include <Arduino.h>
#include <TinyGPS++.h>
#include "config.h"

class GPSHandler {
public:
    void init() {
        Serial2.begin(9600, SERIAL_8N1, GPS_RX_PIN, GPS_TX_PIN);
        distance_traveled = 0.0;
        last_lat = 0.0;
        last_lng = 0.0;
    }

    void update() {
        while (Serial2.available() > 0) {
            if (gps.encode(Serial2.read())) {
                if (gps.location.isValid() && last_lat != 0.0) {
                     distance_traveled += TinyGPSPlus::distanceBetween(
                        last_lat, last_lng,
                        gps.location.lat(), gps.location.lng()
                     ) / 1000.0; // km
                }
                if (gps.location.isValid()) {
                    last_lat = gps.location.lat();
                    last_lng = gps.location.lng();
                }
            }
        }
    }

    float getSpeed() { return gps.speed.isValid() ? gps.speed.kmph() : 0.0; }
    
    struct Position { float lat; float lng; float altitude; };
    Position getPosition() {
        return {
            gps.location.isValid() ? (float)gps.location.lat() : 0.0f,
            gps.location.isValid() ? (float)gps.location.lng() : 0.0f,
            gps.altitude.isValid() ? (float)gps.altitude.meters() : 0.0f
        };
    }

    float getHeading() { return gps.course.isValid() ? gps.course.deg() : 0.0; }
    int getSatellites() { return gps.satellites.isValid() ? gps.satellites.value() : 0; }
    bool isValid() { return gps.location.isValid(); }
    float getDistanceTraveled() { return distance_traveled; }

private:
    TinyGPSPlus gps;
    float distance_traveled;
    float last_lat;
    float last_lng;
};
