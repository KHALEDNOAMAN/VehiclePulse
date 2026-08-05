#pragma once

#define WIFI_SSID "YOUR_WIFI_SSID"
#define WIFI_PASSWORD "YOUR_WIFI_PASSWORD"

#define MQTT_BROKER_IP "192.168.1.100"
#define MQTT_BROKER_PORT 1883

#define GPS_RX_PIN 16
#define GPS_TX_PIN 17

#define MPU6050_SDA_PIN 21
#define MPU6050_SCL_PIN 22

#define DS18B20_PIN 4
#define FUEL_POT_PIN 34
#define BATTERY_ADC_PIN 35

#define OLED_I2C_ADDRESS 0x3C

#define TOPIC_SPEED "vehicle/speed"
#define TOPIC_RPM "vehicle/rpm"
#define TOPIC_GPS "vehicle/gps"
#define TOPIC_IMU "vehicle/imu"
#define TOPIC_TEMP "vehicle/temp"
#define TOPIC_FUEL "vehicle/fuel"
#define TOPIC_ALERTS "vehicle/alerts"

#define TELEMETRY_RATE_MS 1000
#define ALERT_RATE_MS 500
#define SENSOR_READ_RATE_MS 100

#define ALERT_OVERSPEED_KMH 120.0
#define ALERT_OVERHEAT_C 95.0
#define ALERT_LOW_FUEL_PCT 15.0
