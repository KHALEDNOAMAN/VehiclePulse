#pragma once

#include <WiFi.h>
#include <PubSubClient.h>
#include "config.h"

class MQTTHandler {
public:
    MQTTHandler(WiFiClient& wifiClient) : client(wifiClient) {}

    void init() {
        client.setServer(MQTT_BROKER_IP, MQTT_BROKER_PORT);
    }

    void connect() {
        while (!client.connected()) {
            Serial.print("Attempting MQTT connection...");
            String clientId = "ESP32Client-";
            clientId += String(random(0xffff), HEX);
            if (client.connect(clientId.c_str())) {
                Serial.println("connected");
            } else {
                Serial.print("failed, rc=");
                Serial.print(client.state());
                Serial.println(" try again in 5 seconds");
                delay(5000);
            }
        }
    }

    void update() {
        if (!client.connected()) {
            connect();
        }
        client.loop();
    }

    bool isConnected() {
        return client.connected();
    }

    void reconnect() {
        if (!client.connected()) {
            connect();
        }
    }

    void publish(const char* topic, const String& payload) {
        if (client.connected()) {
            client.publish(topic, payload.c_str());
        }
    }

    void publishAlert(const char* type, const String& message) {
        String payload = "{\"type\":\"" + String(type) + "\",\"message\":\"" + message + "\"}";
        publish(TOPIC_ALERTS, payload);
    }

private:
    PubSubClient client;
};
