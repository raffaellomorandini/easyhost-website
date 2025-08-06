'use client';

import { useState, useEffect } from 'react';
import { calculateAIMarketData, calculateTraditionalRental } from '../services/aiCalculator';
import AnalyticsDashboard from './AnalyticsDashboard';
import { Sparkles, Brain, TrendingUp } from 'lucide-react';

interface PropertyData {
  posizione: string;
  tipologia: string;
  superficie: number;
  camere: number;
  bagni: number;
  ospiti: number;
}

interface CalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Calculator({ isOpen, onClose }: CalculatorProps) {
  const [propertyData, setPropertyData] = useState<PropertyData>({
    posizione: '',
    tipologia: 'appartamento',
    superficie: 80,
    camere: 2,
    bagni: 1,
    ospiti: 4
  });
  
  const [aiCalculation, setAiCalculation] = useState<any>(null);
  const [shortTermResult, setShortTermResult] = useState<any>(null);
  const [traditionalResult, setTraditionalResult] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [currentStep, setCurrentStep] = useState<'input' | 'results'>('input');

  const calcolaPreventivo = async () => {
    if (!propertyData.posizione || propertyData.superficie === 0) {
      alert('Compila tutti i campi obbligatori');
      return;
    }

    setIsCalculating(true);
    
    // Simula calcolo AI (nella realtà chiamerebbero API esterne)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Calcolo AI dei parametri di mercato
    const aiData = calculateAIMarketData(propertyData);
    setAiCalculation(aiData);
    
    // Calcolo affitto breve
    const nottiMensili = Math.round(30 * (aiData.marketData.occupancyRate / 100));
    const entrateLorde = nottiMensili * aiData.marketData.prezzoNotte;
    const costiCommissioni = entrateLorde * (aiData.marketData.commissioni / 100);
    const costiPuliziaTotal = (nottiMensili / 3) * aiData.marketData.costiPulizia;
    const costiTotali = costiCommissioni + costiPuliziaTotal + aiData.marketData.costiFissi;
    const utileNetto = entrateLorde - costiTotali;
    const utileAnnuale = utileNetto * 12;
    
    const shortTerm = {
      nottiMensili,
      entrateLorde,
      costiCommissioni,
      costiPuliziaTotal,
      costiTotali,
      utileNetto,
      utileAnnuale,
      roi: parseFloat(((utileAnnuale / (propertyData.superficie * 2000)) * 100).toFixed(1))
    };
    
    // Calcolo affitto tradizionale
    const traditional = calculateTraditionalRental(propertyData);
    
    setShortTermResult(shortTerm);
    setTraditionalResult(traditional);
    setIsCalculating(false);
    setCurrentStep('results');
  };

  const handleInputChange = (field: keyof PropertyData, value: string | number) => {
    setPropertyData(prev => ({
      ...prev,
      [field]: typeof value === 'string' ? value : Number(value)
    }));
  };

  const resetCalculator = () => {
    setCurrentStep('input');
    setAiCalculation(null);
    setShortTermResult(null);
    setTraditionalResult(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-7xl w-full max-h-[95vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Calcolatore AI Preventivi</h2>
                <p className="text-gray-600">Powered by Machine Learning & Market Data</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                {currentStep === 'input' ? 'Inserimento Dati' : 'Analisi Completa'}
              </span>
              <span className="text-sm text-gray-500">
                {currentStep === 'input' ? '1/2' : '2/2'}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                style={{ width: currentStep === 'input' ? '50%' : '100%' }}
              ></div>
            </div>
          </div>
          
          {currentStep === 'input' ? (
            /* Input Form */
            <div className="max-w-2xl mx-auto">
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <Sparkles className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold mb-2">Inserisci i Dati del tuo Immobile</h3>
                  <p className="text-gray-600">La nostra AI calcolerà automaticamente prezzi, occupancy e costi ottimali</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      📍 Posizione/Città *
                    </label>
                    <input
                      type="text"
                      value={propertyData.posizione}
                      onChange={(e) => handleInputChange('posizione', e.target.value)}
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                      placeholder="es. Roma Centro, Milano Navigli, Firenze Centro..."
                    />
                    <p className="text-xs text-gray-500 mt-1">Più preciso inserisci la posizione, più accurata sarà l'analisi AI</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      🏠 Tipologia Immobile
                    </label>
                    <select
                      value={propertyData.tipologia}
                      onChange={(e) => handleInputChange('tipologia', e.target.value)}
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    >
                      <option value="monolocale">Monolocale</option>
                      <option value="appartamento">Appartamento</option>
                      <option value="villa">Villa</option>
                      <option value="casa-vacanze">Casa Vacanze</option>
                      <option value="loft">Loft</option>
                      <option value="attico">Attico</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      📐 Superficie (mq) *
                    </label>
                    <input
                      type="number"
                      value={propertyData.superficie}
                      onChange={(e) => handleInputChange('superficie', e.target.value)}
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                      min="20"
                      max="500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      🛏️ Numero Camere
                    </label>
                    <select
                      value={propertyData.camere}
                      onChange={(e) => handleInputChange('camere', e.target.value)}
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    >
                      {[1,2,3,4,5,6].map(n => (
                        <option key={n} value={n}>{n} Camera{n > 1 ? 'e' : ''}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      🚿 Numero Bagni
                    </label>
                    <select
                      value={propertyData.bagni}
                      onChange={(e) => handleInputChange('bagni', e.target.value)}
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    >
                      {[1,2,3,4].map(n => (
                        <option key={n} value={n}>{n} Bagno{n > 1 ? 'i' : ''}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      👥 Capacità Massima Ospiti
                    </label>
                    <select
                      value={propertyData.ospiti}
                      onChange={(e) => handleInputChange('ospiti', e.target.value)}
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    >
                      {[1,2,3,4,5,6,7,8,10,12].map(n => (
                        <option key={n} value={n}>{n} Ospite{n > 1 ? 'i' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                  <div className="flex items-center space-x-2 mb-3">
                    <Brain className="w-5 h-5 text-indigo-600" />
                    <h4 className="font-semibold text-indigo-800">🤖 Cosa Calcolerà la nostra AI</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                      <span className="text-indigo-700">Prezzo ottimale per notte</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                      <span className="text-indigo-700">Tasso di occupazione realistico</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                      <span className="text-indigo-700">Costi pulizia e gestione</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                      <span className="text-indigo-700">Comparazione con affitto tradizionale</span>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={calcolaPreventivo}
                  disabled={isCalculating || !propertyData.posizione || propertyData.superficie === 0}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isCalculating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Elaborazione AI in corso...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>🚀 Analizza con AI</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* Results Dashboard */
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="w-8 h-8 text-green-500" />
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Analisi Completata!</h3>
                    <p className="text-gray-600">Ecco la tua analisi AI completa e comparativa</p>
                  </div>
                </div>
                <button
                  onClick={resetCalculator}
                  className="px-4 py-2 text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
                >
                  🔄 Nuova Analisi
                </button>
              </div>

              {shortTermResult && traditionalResult && aiCalculation && (
                <AnalyticsDashboard
                  shortTermData={shortTermResult}
                  traditionalData={traditionalResult}
                  marketData={{
                    prezzoNotte: aiCalculation.marketData.prezzoNotte,
                    occupancyRate: aiCalculation.marketData.occupancyRate,
                    confidence: aiCalculation.confidence
                  }}
                  aiCalculation={aiCalculation}
                  propertyData={propertyData}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}