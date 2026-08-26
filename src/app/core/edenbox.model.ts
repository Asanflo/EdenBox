export interface SensorData {
  temperature: number;
  humidity: number;
  soilMoisture: number;
  light: number;
  fan: boolean;
  fanAutoMode: boolean;
  ledUv: boolean;
  timestamp: number;
}
