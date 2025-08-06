'use client';

import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Area, AreaChart, Legend
} from 'recharts';
import { TrendingUp, DollarSign, Calendar, Percent, Home, Calculator } from 'lucide-react';
import AIInsights from './AIInsights';
import ExportPDF from './ExportPDF';

interface AnalyticsProps {
  shortTermData: {
    nottiMensili: number;
    entrateLorde: number;
    costiTotali: number;
    utileNetto: number;
    utileAnnuale: number;
    roi: number;
  };
  traditionalData: {
    affittoLordo: number;
    costiTotali: number;
    nettoMensile: number;
    nettoAnnuale: number;
  };
  marketData: {
    prezzoNotte: number;
    occupancyRate: number;
    confidence: number;
  };
  aiCalculation?: {
    marketData: {
      prezzoNotte: number;
      occupancyRate: number;
      costiPulizia: number;
      costiFissi: number;
    };
    aiReasons: {
      prezzoMotivazione: string;
      occupancyMotivazione: string;
      puliziaMotivazione: string;
      costiMotivazione: string;
    };
    confidence: number;
  };
  propertyData?: any;
}

export default function AnalyticsDashboard({ shortTermData, traditionalData, marketData, aiCalculation, propertyData }: AnalyticsProps) {
  // Dati per grafico comparativo mensile
  const comparisonData = [
    {
      tipo: 'Affitto Breve',
      entrateLorde: shortTermData.entrateLorde,
      costi: shortTermData.costiTotali,
      netto: shortTermData.utileNetto
    },
    {
      tipo: 'Affitto Tradizionale',
      entrateLorde: traditionalData.affittoLordo,
      costi: traditionalData.costiTotali,
      netto: traditionalData.nettoMensile
    }
  ];

  // Dati per grafico annuale
  const yearlyData = [
    { mese: 'Gen', breve: shortTermData.utileNetto, tradizionale: traditionalData.nettoMensile },
    { mese: 'Feb', breve: shortTermData.utileNetto, tradizionale: traditionalData.nettoMensile },
    { mese: 'Mar', breve: shortTermData.utileNetto * 1.15, tradizionale: traditionalData.nettoMensile }, // Primavera +15%
    { mese: 'Apr', breve: shortTermData.utileNetto * 1.25, tradizionale: traditionalData.nettoMensile },
    { mese: 'Mag', breve: shortTermData.utileNetto * 1.35, tradizionale: traditionalData.nettoMensile },
    { mese: 'Giu', breve: shortTermData.utileNetto * 1.45, tradizionale: traditionalData.nettoMensile }, // Estate +45%
    { mese: 'Lug', breve: shortTermData.utileNetto * 1.55, tradizionale: traditionalData.nettoMensile },
    { mese: 'Ago', breve: shortTermData.utileNetto * 1.50, tradizionale: traditionalData.nettoMensile },
    { mese: 'Set', breve: shortTermData.utileNetto * 1.25, tradizionale: traditionalData.nettoMensile },
    { mese: 'Ott', breve: shortTermData.utileNetto * 1.10, tradizionale: traditionalData.nettoMensile },
    { mese: 'Nov', breve: shortTermData.utileNetto * 0.85, tradizionale: traditionalData.nettoMensile }, // Bassa stagione -15%
    { mese: 'Dic', breve: shortTermData.utileNetto * 0.90, tradizionale: traditionalData.nettoMensile }
  ];

  // Breakdown costi affitto breve
  const costiBreakdown = [
    { name: 'Commissioni Piattaforme', value: shortTermData.entrateLorde * 0.15, color: '#ef4444' },
    { name: 'Pulizie', value: (shortTermData.nottiMensili / 3) * 50, color: '#f97316' },
    { name: 'Costi Fissi', value: shortTermData.costiTotali - (shortTermData.entrateLorde * 0.15) - ((shortTermData.nottiMensili / 3) * 50), color: '#eab308' },
    { name: 'Utile Netto', value: shortTermData.utileNetto, color: '#22c55e' }
  ];

  const differenzaAnnuale = shortTermData.utileAnnuale - traditionalData.nettoAnnuale;
  const percentualeGuadagno = ((differenzaAnnuale / traditionalData.nettoAnnuale) * 100).toFixed(1);

  const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e'];

  return (
    <div className="space-y-6">
      {/* AI Insights Component */}
      {aiCalculation && (
        <AIInsights
          aiReasons={aiCalculation.aiReasons}
          marketData={aiCalculation.marketData}
          confidence={aiCalculation.confidence}
        />
      )}
      {/* Header Analytics */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-xl text-white">
        <h3 className="text-2xl font-bold mb-2">📊 Analisi AI Completa</h3>
        <p className="text-indigo-100">
          Analisi basata su algoritmi di machine learning e dati di mercato real-time
        </p>
        <div className="mt-4 flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Calculator className="w-5 h-5" />
            <span className="text-sm">Confidenza AI: {marketData.confidence}%</span>
          </div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5" />
            <span className="text-sm">Occupazione Prevista: {marketData.occupancyRate}%</span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Guadagno Extra Annuale</p>
              <p className="text-2xl font-bold text-green-600">+€{differenzaAnnuale.toLocaleString()}</p>
              <p className="text-sm text-green-500">+{percentualeGuadagno}% vs tradizionale</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Prezzo/Notte AI</p>
              <p className="text-2xl font-bold text-blue-600">€{marketData.prezzoNotte}</p>
              <p className="text-sm text-blue-500">Ottimizzato dinamicamente</p>
            </div>
            <Home className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Notti/Mese</p>
              <p className="text-2xl font-bold text-purple-600">{shortTermData.nottiMensili}</p>
              <p className="text-sm text-purple-500">{marketData.occupancyRate}% occupazione</p>
            </div>
            <Calendar className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-indigo-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">ROI Annuale</p>
              <p className="text-2xl font-bold text-indigo-600">{shortTermData.roi}%</p>
              <p className="text-sm text-indigo-500">Ritorno investimento</p>
            </div>
            <Percent className="w-8 h-8 text-indigo-500" />
          </div>
        </div>
      </div>

      {/* Grafico Comparativo */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h4 className="text-xl font-semibold mb-4">📈 Comparazione Mensile: Affitto Breve vs Tradizionale</h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="tipo" />
            <YAxis />
            <Tooltip formatter={(value) => [`€${value?.toLocaleString()}`, '']} />
            <Legend />
            <Bar dataKey="entrateLorde" fill="#3b82f6" name="Entrate Lorde" />
            <Bar dataKey="costi" fill="#ef4444" name="Costi Totali" />
            <Bar dataKey="netto" fill="#22c55e" name="Utile Netto" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Grafico Stagionalità */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h4 className="text-xl font-semibold mb-4">📅 Proiezione Guadagni Annuali (con Stagionalità)</h4>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={yearlyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mese" />
            <YAxis />
            <Tooltip formatter={(value) => [`€${value?.toLocaleString()}`, '']} />
            <Legend />
            <Area type="monotone" dataKey="breve" stackId="1" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.6} name="Affitto Breve" />
            <Area type="monotone" dataKey="tradizionale" stackId="2" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} name="Affitto Tradizionale" />
          </AreaChart>
        </ResponsiveContainer>
        <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-sm text-yellow-800">
            <strong>💡 Insight AI:</strong> Gli affitti brevi mostrano marcata stagionalità con picchi estivi (+55%) 
            che compensano ampiamente i periodi di bassa stagione, generando un ROI superiore del {percentualeGuadagno}% rispetto agli affitti tradizionali.
          </p>
        </div>
      </div>

      {/* Breakdown Costi */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h4 className="text-xl font-semibold mb-4">🥧 Breakdown Costi Affitto Breve</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={costiBreakdown}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({name, percent}) => `${name}: ${((percent || 0) * 100).toFixed(0)}%`}
              >
                {costiBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`€${value?.toLocaleString()}`, '']} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h4 className="text-xl font-semibold mb-4">🔍 Scenario Analysis</h4>
          <div className="space-y-4">
            <div className="border rounded-lg p-4">
              <h5 className="font-semibold text-green-600 mb-2">📈 Scenario Ottimistico (+20%)</h5>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>Occupazione: {Math.round(marketData.occupancyRate * 1.2)}%</div>
                <div>Prezzo: €{Math.round(marketData.prezzoNotte * 1.1)}/notte</div>
                <div>Utile Mensile: €{Math.round(shortTermData.utileNetto * 1.3).toLocaleString()}</div>
                <div>Utile Annuale: €{Math.round(shortTermData.utileAnnuale * 1.3).toLocaleString()}</div>
              </div>
            </div>

            <div className="border rounded-lg p-4">
              <h5 className="font-semibold text-blue-600 mb-2">📊 Scenario Realistico (Base)</h5>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>Occupazione: {marketData.occupancyRate}%</div>
                <div>Prezzo: €{marketData.prezzoNotte}/notte</div>
                <div>Utile Mensile: €{shortTermData.utileNetto.toLocaleString()}</div>
                <div>Utile Annuale: €{shortTermData.utileAnnuale.toLocaleString()}</div>
              </div>
            </div>

            <div className="border rounded-lg p-4">
              <h5 className="font-semibold text-orange-600 mb-2">📉 Scenario Conservativo (-15%)</h5>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>Occupazione: {Math.round(marketData.occupancyRate * 0.85)}%</div>
                <div>Prezzo: €{Math.round(marketData.prezzoNotte * 0.9)}/notte</div>
                <div>Utile Mensile: €{Math.round(shortTermData.utileNetto * 0.75).toLocaleString()}</div>
                <div>Utile Annuale: €{Math.round(shortTermData.utileAnnuale * 0.75).toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conclusioni AI */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-white" />
          </div>
          <h4 className="text-xl font-semibold text-green-800">🤖 Raccomandazioni AI</h4>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-lg">
            <h5 className="font-semibold text-green-700 mb-2">✅ Vantaggi Identificati</h5>
            <ul className="text-sm text-green-600 space-y-1">
              <li>• Guadagno extra di €{differenzaAnnuale.toLocaleString()}/anno (+{percentualeGuadagno}%)</li>
              <li>• ROI superiore grazie a pricing dinamico</li>
              <li>• Flessibilità stagionale ottimizzata</li>
              <li>• Mercato in crescita nel settore affitti brevi</li>
            </ul>
          </div>
          
          <div className="bg-white p-4 rounded-lg">
            <h5 className="font-semibold text-amber-700 mb-2">⚠️ Fattori da Considerare</h5>
            <ul className="text-sm text-amber-600 space-y-1">
              <li>• Gestione più intensiva rispetto ad affitto tradizionale</li>
              <li>• Variabilità stagionale da monitorare</li>
              <li>• Necessità di servizi professionali (pulizie, check-in)</li>
              <li>• Regolamentazioni locali in evoluzione</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Export PDF Component */}
      {propertyData && (
        <ExportPDF
          shortTermData={shortTermData}
          traditionalData={traditionalData}
          propertyData={propertyData}
          aiCalculation={aiCalculation}
        />
      )}
    </div>
  );
}