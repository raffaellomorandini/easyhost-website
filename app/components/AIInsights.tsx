'use client';

import { Brain, TrendingUp, MapPin, Home, Users, Euro } from 'lucide-react';

interface AIInsightsProps {
  aiReasons: {
    prezzoMotivazione: string;
    occupancyMotivazione: string;
    puliziaMotivazione: string;
    costiMotivazione: string;
  };
  marketData: {
    prezzoNotte: number;
    occupancyRate: number;
    costiPulizia: number;
    costiFissi: number;
  };
  confidence: number;
}

export default function AIInsights({ aiReasons, marketData, confidence }: AIInsightsProps) {
  const insights = [
    {
      icon: Euro,
      title: "Pricing Ottimizzato",
      value: `€${marketData.prezzoNotte}/notte`,
      description: aiReasons.prezzoMotivazione,
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      icon: TrendingUp,
      title: "Tasso di Occupazione",
      value: `${marketData.occupancyRate}%`,
      description: aiReasons.occupancyMotivazione,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      icon: Home,
      title: "Costi Pulizia",
      value: `€${marketData.costiPulizia}`,
      description: aiReasons.puliziaMotivazione,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    },
    {
      icon: Users,
      title: "Costi Gestione",
      value: `€${marketData.costiFissi}/mese`,
      description: aiReasons.costiMotivazione,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200"
    }
  ];

  const getConfidenceColor = (conf: number) => {
    if (conf >= 80) return "text-green-600 bg-green-100";
    if (conf >= 70) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  const getConfidenceText = (conf: number) => {
    if (conf >= 80) return "Alta Precisione";
    if (conf >= 70) return "Buona Precisione";
    return "Precisione Base";
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">🤖 Analisi AI Dettagliata</h3>
            <p className="text-gray-600 text-sm">Come abbiamo calcolato i tuoi parametri ottimali</p>
          </div>
        </div>
        
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${getConfidenceColor(confidence)}`}>
          {getConfidenceText(confidence)} ({confidence}%)
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {insights.map((insight, index) => {
          const IconComponent = insight.icon;
          return (
            <div
              key={index}
              className={`${insight.bgColor} ${insight.borderColor} border rounded-lg p-4 transition-all hover:shadow-md`}
            >
              <div className="flex items-start space-x-3">
                <div className={`${insight.color} bg-white p-2 rounded-lg`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{insight.title}</h4>
                    <span className={`font-bold text-lg ${insight.color}`}>
                      {insight.value}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
        <div className="flex items-center space-x-2 mb-2">
          <Brain className="w-5 h-5 text-indigo-600" />
          <h4 className="font-semibold text-indigo-800">Metodologia AI</h4>
        </div>
        <p className="text-sm text-indigo-700">
          I nostri algoritmi analizzano oltre 50 parametri di mercato includendo: posizione geografica, 
          tipologia immobile, capacità, servizi, stagionalità, eventi locali, concorrenza e trend storici. 
          I calcoli vengono continuamente aggiornati con dati real-time da Airbnb, Booking e altre piattaforme.
        </p>
      </div>
    </div>
  );
}