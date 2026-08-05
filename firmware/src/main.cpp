#include <Arduino.h>
#include <WiFi.h>
#include "config.h"
#include "gps_handler.h"
#include "imu_handler.h"
#include "engine_sim.h"
#include "telemetry.h"
#include "mqtt_client.h"
#include "display.h"
#include "alert_system.h"

WiFiClient espClient;
MQTTHandler mqttHandler(espClient);
GPSHandler gpsHandler;
IMUHandler imuHandler;
EngineSim engineSim;
DisplayHandler displayHandler;
AlertSystem alertSystem;

unsigned long lastTelemetryTime = 0;
unsigned long lastSensorTime = 0;

void setupWiFi() {
    delay(10);
    Serial.println();
    Serial.print("Connecting to ");
    Serial.println(WIFI_SSID);

    WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

    while (WiFi.status() != WL_CONNECTED) {
        delay(500);
        Serial.print(".");
    }

    Serial.println("");
    Serial.println("WiFi connected");
    Serial.println("IP address: ");
    Serial.println(WiFi.localIP());
}

void setup() {
    Serial.begin(115200);
    
    Wire.begin(MPU6050_SDA_PIN, MPU6050_SCL_PIN);
    
    if (!displayHandler.init()) {
        Serial.println("OLED init failed");
    }
    
    setupWiFi();
    mqttHandler.init();
    
    gpsHandler.init();
    if (!imuHandler.init()) {
        Serial.println("MPU6050 init failed");
    }
    engineSim.init();
}

void loop() {
    mqttHandler.update();
    
    unsigned long currentMillis = millis();
    
    if (currentMillis - lastSensorTime >= SENSOR_READ_RATE_MS) {
        lastSensorTime = currentMillis;
        
        gpsHandler.update();
        imuHandler.update();
        engineSim.update(gpsHandler.getSpeed());
        
        float batteryV = 3.7; 
        
        auto gforce = imuHandler.getGForce();
        alertSystem.update(gpsHandler.getSpeed(), engineSim.getTemperature(), engineSim.getFuelLevel(), gforce.longitudinal, gforce.lateral, batteryV);
        
        auto alerts = alertSystem.getActiveAlerts();
        if (!alerts.empty()) {
            displayHandler.showAlert(alerts[0].message);
            mqttHandler.publishAlert("WARNING", alerts[0].message);
        } else {
            displayHandler.showDashboard(gpsHandler.getSpeed(), engineSim.getRPM(), engineSim.getTemperature(), engineSim.getFuelLevel());
        }
    }
    
    if (currentMillis - lastTelemetryTime >= TELEMETRY_RATE_MS) {
        lastTelemetryTime = currentMillis;
        
        TelemetryPacket packet;
        packet.speed = gpsHandler.getSpeed();
        packet.rpm = engineSim.getRPM();
        auto pos = gpsHandler.getPosition();
        packet.lat = pos.lat;
        packet.lng = pos.lng;
        auto accel = imuHandler.getAcceleration();
        packet.accelX = accel.x;
        packet.accelY = accel.y;
        packet.accelZ = accel.z;
        packet.temp = engineSim.getTemperature();
        packet.fuel = engineSim.getFuelLevel();
        packet.battery = 3.7;
        packet.gear = engineSim.getGear();
        packet.heading = gpsHandler.getHeading();
        packet.distance = gpsHandler.getDistanceTraveled();
        auto gforce = imuHandler.getGForce();
        packet.gForceX = gforce.longitudinal;
        packet.gForceY = gforce.lateral;
        packet.timestamp = millis();

        String json = packet.toJSON();
        Serial.println(json); // JSON print to serial at 1Hz
        
        mqttHandler.publish(TOPIC_GPS, json);
    }
}
