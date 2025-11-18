/**
 * Climate data simulator utility
 * Generates realistic climate data with scientific values
 */

/**
 * Generate a random value within a range with slight variation
 */
const randomVariation = (base, variance = 0.1) => {
  return base + (Math.random() * 2 - 1) * variance;
};

/**
 * Simulate El Niño oscillation
 * Oscillates between -2 (La Niña) and 2 (El Niño)
 */
export const simulateElNino = (previousValue = 0.8) => {
  // Oscillating pattern with some randomness
  const oscillation = Math.sin(Date.now() / 100000) * 1.5;
  const random = (Math.random() - 0.5) * 0.3;
  return Math.max(-2, Math.min(2, oscillation + random));
};

/**
 * Simulate temperature anomaly with gradual changes
 */
export const simulateTemperatureAnomaly = (previousValue = 1.2) => {
  // Gradual increase with small fluctuations
  const trend = 0.0001; // Very slight upward trend
  const fluctuation = (Math.random() - 0.5) * 0.05;
  return Math.max(0.8, Math.min(2.0, previousValue + trend + fluctuation));
};

/**
 * Simulate extreme weather events with seasonal variation
 */
export const simulateExtremeEvents = (baseEvents) => {
  const seasonalFactor = 1 + Math.sin(Date.now() / 1000000) * 0.2;
  return Object.keys(baseEvents).reduce((acc, key) => {
    acc[key] = Math.max(0, Math.floor(baseEvents[key] * seasonalFactor * randomVariation(1, 0.15)));
    return acc;
  }, {});
};

/**
 * Simulate regional temperature data
 */
export const simulateRegionalData = (baseData) => {
  return Object.keys(baseData).reduce((acc, region) => {
    acc[region] = {
      ...baseData[region],
      temp: randomVariation(baseData[region].temp, 0.1),
      ...(baseData[region].iceLoss && {
        iceLoss: Math.max(0, randomVariation(baseData[region].iceLoss, 1)),
      }),
      ...(baseData[region].events && {
        events: Math.max(0, Math.floor(randomVariation(baseData[region].events, 2))),
      }),
    };
    return acc;
  }, {});
};

/**
 * Calculate extreme event increase percentage
 */
export const calculateExtremeEventIncrease = (currentEvents, previousEvents) => {
  const currentTotal = Object.values(currentEvents).reduce((a, b) => a + b, 0);
  const previousTotal = Object.values(previousEvents).reduce((a, b) => a + b, 0);
  if (previousTotal === 0) return 8; // Default
  return ((currentTotal - previousTotal) / previousTotal) * 100;
};

/**
 * Generate historical data points for charts
 */
export const generateHistoricalData = (months = 12) => {
  const data = [];
  const now = Date.now();
  
  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now - i * 30 * 24 * 60 * 60 * 1000);
    data.push({
      month: date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      timestamp: date.toISOString(),
      tempAnomaly: 1.2 + (Math.random() - 0.5) * 0.3,
      extremeEvents: Math.floor(120 + (Math.random() - 0.5) * 20),
      elNinoIndex: Math.sin(i / 6) * 1.5 + (Math.random() - 0.5) * 0.3,
    });
  }
  
  return data;
};

