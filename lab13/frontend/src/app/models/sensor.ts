export interface SensorInput {
  name: string;
  location: string;
  district: string;
  status: 'active' | 'inactive' | 'maintenance';
  batteryLevel: number;
  noiseLevel: number;
  isOnline: boolean;
}
export interface Sensor extends SensorInput { _id: string; }
export interface SensorPage { data: Sensor[]; pagination: { total: number }; }
export interface Summary {
  total: number; active: number; inactive: number; lowBattery: number;
  avgBattery: number | null; avgNoise: number | null; maxNoise: number | null;
}
