interface PropertyData {
  posizione: string;
  tipologia: string;
  superficie: number;
  camere: number;
  bagni: number;
  ospiti: number;
}

interface MarketData {
  prezzoNotte: number;
  occupancyRate: number;
  costiPulizia: number;
  costiFissi: number;
  commissioni: number;
}

interface AICalculationResult {
  marketData: MarketData;
  aiReasons: {
    prezzoMotivazione: string;
    occupancyMotivazione: string;
    puliziaMotivazione: string;
    costiMotivazione: string;
  };
  confidence: number;
}

// Database simulato di prezzi per zona (in una vera app verrebbe da API esterna)
const ZONE_DATA = {
  'roma centro': { basePrice: 180, multiplier: 1.4, occupancy: 85 },
  'roma': { basePrice: 120, multiplier: 1.2, occupancy: 78 },
  'milano centro': { basePrice: 160, multiplier: 1.3, occupancy: 82 },
  'milano': { basePrice: 110, multiplier: 1.1, occupancy: 75 },
  'firenze centro': { basePrice: 140, multiplier: 1.25, occupancy: 80 },
  'firenze': { basePrice: 100, multiplier: 1.0, occupancy: 72 },
  'venezia': { basePrice: 200, multiplier: 1.5, occupancy: 88 },
  'napoli centro': { basePrice: 90, multiplier: 0.9, occupancy: 70 },
  'napoli': { basePrice: 70, multiplier: 0.8, occupancy: 65 },
  'torino': { basePrice: 85, multiplier: 0.85, occupancy: 68 },
  'bologna': { basePrice: 95, multiplier: 0.9, occupancy: 72 },
  'palermo': { basePrice: 75, multiplier: 0.75, occupancy: 62 },
  'catania': { basePrice: 70, multiplier: 0.7, occupancy: 60 },
  'bari': { basePrice: 80, multiplier: 0.8, occupancy: 65 },
  'genova': { basePrice: 90, multiplier: 0.85, occupancy: 68 },
  'default': { basePrice: 80, multiplier: 0.8, occupancy: 65 }
};

const TIPOLOGIA_MULTIPLIER = {
  'monolocale': 0.7,
  'appartamento': 1.0,
  'villa': 1.8,
  'casa-vacanze': 1.3,
  'loft': 1.4,
  'attico': 1.6
};

export function calculateAIMarketData(propertyData: PropertyData): AICalculationResult {
  const { posizione, tipologia, superficie, camere, bagni, ospiti } = propertyData;
  
  // 1. Analisi della posizione
  const locationKey = posizione.toLowerCase();
  const zoneData = Object.keys(ZONE_DATA).find(key => 
    locationKey.includes(key)
  ) || 'default';
  
  const baseZoneData = ZONE_DATA[zoneData as keyof typeof ZONE_DATA];
  
  // 2. Calcolo prezzo per notte con AI
  const tipologiaMultiplier = TIPOLOGIA_MULTIPLIER[tipologia as keyof typeof TIPOLOGIA_MULTIPLIER] || 1.0;
  
  // Fattori di correzione intelligenti
  const superficieMultiplier = Math.max(0.6, Math.min(2.0, superficie / 80)); // Normalizzato su 80mq
  const ospiteMultiplier = Math.max(0.8, Math.min(1.8, ospiti / 4)); // Normalizzato su 4 ospiti
  const camereMultiplier = Math.max(0.7, Math.min(1.6, camere / 2)); // Normalizzato su 2 camere
  const bagniBonus = bagni > 1 ? 1.1 : 1.0;
  
  const prezzoNotte = Math.round(
    baseZoneData.basePrice * 
    tipologiaMultiplier * 
    superficieMultiplier * 
    ospiteMultiplier * 
    camereMultiplier * 
    bagniBonus
  );
  
  // 3. Calcolo tasso di occupazione
  const baseOccupancy = baseZoneData.occupancy;
  const qualityBonus = (bagni > 1 ? 3 : 0) + (superficie > 100 ? 5 : 0) + (tipologia === 'villa' ? 8 : 0);
  const occupancyRate = Math.min(95, Math.max(50, baseOccupancy + qualityBonus));
  
  // 4. Calcolo costi pulizia (basato su superficie e tipologia)
  const basePulizia = superficie < 50 ? 40 : 
                     superficie < 80 ? 55 : 
                     superficie < 120 ? 70 : 90;
  const tipologiaPuliziaBonus = tipologia === 'villa' ? 20 : tipologia === 'appartamento' ? 0 : -10;
  const costiPulizia = Math.max(30, basePulizia + tipologiaPuliziaBonus);
  
  // 5. Calcolo costi fissi mensili (utenze, internet, manutenzione, etc.)
  const baseCostiFissi = superficie < 50 ? 200 : 
                        superficie < 80 ? 280 : 
                        superficie < 120 ? 350 : 450;
  const tipologiaCostiBonus = tipologia === 'villa' ? 150 : tipologia === 'attico' ? 80 : 0;
  const costiFissi = baseCostiFissi + tipologiaCostiBonus;
  
  // 6. Commissioni (standard 15% ma può variare)
  const commissioni = 15;
  
  // 7. Calcolo livello di confidenza
  const hasGoodLocation = zoneData !== 'default';
  const hasCompleteData = superficie > 0 && camere > 0 && ospiti > 0;
  const confidence = hasGoodLocation && hasCompleteData ? 85 : hasGoodLocation ? 70 : 60;
  
  return {
    marketData: {
      prezzoNotte,
      occupancyRate,
      costiPulizia,
      costiFissi,
      commissioni
    },
    aiReasons: {
      prezzoMotivazione: `Prezzo calcolato considerando: posizione ${zoneData !== 'default' ? 'riconosciuta' : 'generica'} (${baseZoneData.basePrice}€ base), tipologia ${tipologia} (${(tipologiaMultiplier * 100 - 100).toFixed(0)}%), superficie ${superficie}mq (${(superficieMultiplier * 100 - 100).toFixed(0)}%), capacità ${ospiti} ospiti`,
      
      occupancyMotivazione: `Occupazione stimata al ${occupancyRate}% basata su: mercato locale ${baseZoneData.occupancy}% + bonus qualità immobile (+${qualityBonus}%)`,
      
      puliziaMotivazione: `Costo pulizia €${costiPulizia} calcolato su: superficie ${superficie}mq (€${basePulizia} base) + tipologia ${tipologia} (${tipologiaPuliziaBonus >= 0 ? '+' : ''}€${tipologiaPuliziaBonus})`,
      
      costiMotivazione: `Costi fissi €${costiFissi}/mese includono: utenze, internet, manutenzione, assicurazione. Basato su superficie ${superficie}mq (€${baseCostiFissi}) + extra tipologia (€${tipologiaCostiBonus})`
    },
    confidence
  };
}

// Calcolo comparazione con affitto tradizionale
export function calculateTraditionalRental(propertyData: PropertyData) {
  const { superficie, camere, posizione } = propertyData;
  
  const locationKey = posizione.toLowerCase();
  const zoneData = Object.keys(ZONE_DATA).find(key => 
    locationKey.includes(key)
  ) || 'default';
  
  // Prezzi affitto tradizionale per mq (stima)
  const TRADITIONAL_PRICES = {
    'roma centro': 25,
    'roma': 18,
    'milano centro': 23,
    'milano': 16,
    'firenze centro': 20,
    'firenze': 14,
    'venezia': 22,
    'napoli centro': 12,
    'napoli': 9,
    'torino': 11,
    'bologna': 13,
    'palermo': 8,
    'catania': 7,
    'bari': 9,
    'genova': 11,
    'default': 10
  };
  
  const pricePerSqm = TRADITIONAL_PRICES[zoneData as keyof typeof TRADITIONAL_PRICES];
  const baseRent = superficie * pricePerSqm;
  
  // Bonus per numero di camere
  const camereBonus = camere > 2 ? baseRent * 0.15 : 0;
  const affittoMensile = Math.round(baseRent + camereBonus);
  
  // Costi per proprietario nell'affitto tradizionale
  const costiTradizionali = {
    tasse: affittoMensile * 0.21, // Cedolare secca 21%
    amministrazione: superficie > 80 ? 150 : 100,
    manutenzioneOrdinaria: affittoMensile * 0.05,
    assicurazione: 50,
    vuotiFisiologici: affittoMensile * 0.08 // 1 mese di vuoto all'anno
  };
  
  const costiTotaliTradizionali = Object.values(costiTradizionali).reduce((a, b) => a + b, 0);
  const nettoTradizionale = affittoMensile - costiTotaliTradizionali;
  
  return {
    affittoLordo: affittoMensile,
    costi: costiTradizionali,
    costiTotali: costiTotaliTradizionali,
    nettoMensile: Math.round(nettoTradizionale),
    nettoAnnuale: Math.round(nettoTradizionale * 12)
  };
}