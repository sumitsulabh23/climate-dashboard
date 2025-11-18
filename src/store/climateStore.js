import { create } from 'zustand';

/**
 * Zustand store for managing global climate data state
 * Handles real-time updates and alert logic
 */
const useClimateStore = create((set, get) => ({
  // Global climate indicators
  globalTempAnomaly: 1.2, // °C
  extremeEventIncrease: 8, // % YoY
  arcticWarming: 3.6, // 3x global average
  elNinoIndex: 0.8, // Oscillating between -2 and 2
  
  // Historical data for charts
  temperatureHistory: [],
  extremeWeatherHistory: [],
  elNinoHistory: [],
  
  // Regional data
  regionalData: {
    arctic: { temp: 2.5, iceLoss: 12.5 },
    antarctic: { temp: 1.8, iceLoss: 8.2 },
    tropical: { temp: 0.9, events: 15 },
    temperate: { temp: 1.1, events: 12 },
  },
  
  // Extreme weather events by type
  extremeEvents: {
    hurricanes: 18,
    wildfires: 25,
    floods: 32,
    droughts: 28,
    heatwaves: 35,
  },
  
  // Alerts
  alerts: [],
  
  // Real-time data stream
  dataStream: [],
  
  // Actions
  updateClimateData: (newData) => {
    const state = get();
    const updatedData = { ...state, ...newData };
    
    // Generate alerts based on thresholds
    const alerts = [];
    if (updatedData.globalTempAnomaly > 1.5) {
      alerts.push({
        id: Date.now(),
        type: 'high',
        message: `High Alert: Global temperature anomaly exceeds 1.5°C (${updatedData.globalTempAnomaly.toFixed(2)}°C)`,
        timestamp: new Date().toISOString(),
      });
    }
    
    const totalExtremeEvents = Object.values(updatedData.extremeEvents).reduce((a, b) => a + b, 0);
    if (totalExtremeEvents > 100) {
      alerts.push({
        id: Date.now() + 1,
        type: 'warning',
        message: `Warning: Extreme weather events threshold exceeded (${totalExtremeEvents} events)`,
        timestamp: new Date().toISOString(),
      });
    }
    
    // Add to data stream
    const streamEntry = {
      timestamp: new Date().toISOString(),
      tempAnomaly: updatedData.globalTempAnomaly,
      elNinoIndex: updatedData.elNinoIndex,
    };
    
    set({
      ...updatedData,
      alerts: [...alerts, ...state.alerts].slice(0, 10), // Keep last 10 alerts
      dataStream: [streamEntry, ...state.dataStream].slice(0, 50), // Keep last 50 entries
    });
  },
  
  addTemperatureDataPoint: (dataPoint) => {
    set((state) => ({
      temperatureHistory: [...state.temperatureHistory, dataPoint].slice(-30), // Keep last 30 points
    }));
  },
  
  addExtremeWeatherDataPoint: (dataPoint) => {
    set((state) => ({
      extremeWeatherHistory: [...state.extremeWeatherHistory, dataPoint].slice(-12), // Keep last 12 months
    }));
  },
  
  addElNinoDataPoint: (dataPoint) => {
    set((state) => ({
      elNinoHistory: [...state.elNinoHistory, dataPoint].slice(-24), // Keep last 24 months
    }));
  },
  
  clearAlerts: () => {
    set({ alerts: [] });
  },
}));

export default useClimateStore;

// Export getState for use outside of React components
export const getClimateState = () => useClimateStore.getState();

