#pragma once

#include <Adafruit_MPU6050.h>
#include <Adafruit_Sensor.h>
#include <Wire.h>

class IMUHandler {
public:
    bool init() {
        if (!mpu.begin()) {
            return false;
        }
        mpu.setAccelerometerRange(MPU6050_RANGE_4_G);
        return true;
    }

    void update() {
        sensors_event_t a, g, temp;
        mpu.getEvent(&a, &g, &temp);
        
        // Low-pass filter
        float alpha = 0.2;
        accelX = accelX * (1.0 - alpha) + a.acceleration.x * alpha;
        accelY = accelY * (1.0 - alpha) + a.acceleration.y * alpha;
        accelZ = accelZ * (1.0 - alpha) + a.acceleration.z * alpha;
    }

    struct Acceleration { float x; float y; float z; };
    Acceleration getAcceleration() { return {accelX, accelY, accelZ}; }

    struct GForce { float lateral; float longitudinal; };
    GForce getGForce() {
        return { accelY / 9.81f, accelX / 9.81f }; // Assuming X is forward, Y is lateral
    }

    bool detectHardBraking() {
        return (accelX / 9.81f) < -0.5f;
    }

    bool detectSharpTurn() {
        return abs(accelY / 9.81f) > 0.3f;
    }

private:
    Adafruit_MPU6050 mpu;
    float accelX = 0;
    float accelY = 0;
    float accelZ = 0;
};
