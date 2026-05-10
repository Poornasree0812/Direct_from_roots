
/**
 * AI Logic for Raithe-Raju.
 * Rule-based recommendation engine for MVP.
 * Modular design allows future replacement with real ML models.
 */

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  score: number; // 0-100
  type: 'CROP' | 'MARKET' | 'SUSTAINABILITY';
}

const SEASONAL_DATA: Record<string, string[]> = {
  'summer': ['Watermelon', 'Mango', 'Cucumber', 'Muskmelon', 'Gourd'],
  'monsoon': ['Rice', 'Corn', 'Cotton', 'Groundnut', 'Turmeric'],
  'winter': ['Wheat', 'Mustard', 'Carrot', 'Peas', 'Spinach'],
};

export function getSeason(): 'summer' | 'monsoon' | 'winter' {
  const month = new Date().getMonth(); // 0-11
  if (month >= 2 && month <= 5) return 'summer';
  if (month >= 6 && month <= 9) return 'monsoon';
  return 'winter';
}

/**
 * Generates recommendations for Farmers based on seasonal trends.
 */
export function getFarmerIntelligence(): Recommendation[] {
  const season = getSeason();
  const trending = SEASONAL_DATA[season];

  return [
    {
      id: 'f1',
      title: `High Demand: ${trending[0]}`,
      description: `Historical data shows a 25% spike in ${trending[0]} demand during ${season}. Consider planting now.`,
      score: 92,
      type: 'CROP'
    },
    {
      id: 'f2',
      title: 'Market Price Alert',
      description: 'Organic Pulses are currently trading at ₹120/kg at near markets. Check your inventory.',
      score: 85,
      type: 'MARKET'
    },
    {
      id: 'f3',
      title: 'Eco-Impact Tip',
      description: 'Using organic waste for compost could reduce your input costs by 15% this season.',
      score: 78,
      type: 'SUSTAINABILITY'
    }
  ];
}

/**
 * Calculates Sustainability Score based on food miles.
 * Higher score = Lower distance.
 */
export function calculateSustainabilityScore(distanceKm: number): number {
  if (distanceKm <= 5) return 95;
  if (distanceKm <= 20) return 80;
  if (distanceKm <= 50) return 60;
  return 40;
}

/**
 * Estimates CO2 saved in grams vs typical supermarket chains (often 1000km+ transport).
 */
export function estimateCarbonSaving(distanceKm: number, weightKg: number): number {
  const superMarketDistance = 1000;
  const emissionPerKmGram = 120; // Avg light truck
  const saving = (superMarketDistance - distanceKm) * (weightKg / 100) * emissionPerKmGram;
  return Math.max(0, Math.round(saving));
}

export type WasteCategory = 'CROP_RESIDUE' | 'ORGANIC_WASTE' | 'DAIRY_WASTE' | 'RECYCLABLE';

export interface WasteListing {
  id: string;
  farmerId: string;
  category: WasteCategory;
  quantity: string;
  description: string;
  isAvailable: boolean;
}
