'use client';

import { useState } from 'react';
import Calculator from './components/Calculator';



export default function Home() {
  const [showCalculator, setShowCalculator] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="text-2xl font-bold text-indigo-600">🏠 EasyHost</div>
            <nav className="hidden md:flex space-x-8">
              <a href="#servizi" className="text-gray-700 hover:text-indigo-600">Servizi</a>
              <a href="#calcolatore" className="text-gray-700 hover:text-indigo-600">Calcolatore</a>
              <a href="#contatti" className="text-gray-700 hover:text-indigo-600">Contatti</a>
            </nav>
            <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
              Consulenza Gratuita
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Massimizza i tuoi <span className="text-indigo-600">Guadagni</span> dagli Affitti Brevi
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Gestiamo i tuoi appartamenti e ville su Airbnb e Booking con intelligenza artificiale, 
              ottimizzazione prezzi e servizio clienti 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setShowCalculator(true)}
                className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700"
              >
                🧮 Calcola i tuoi Guadagni
              </button>
              <button className="bg-white text-indigo-600 border-2 border-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-50">
                📞 Parlaci del tuo Immobile
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistiche */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">200+</div>
              <div className="text-gray-600">Proprietà Gestite</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">+35%</div>
              <div className="text-gray-600">Aumento Guadagni Medio</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">95%</div>
              <div className="text-gray-600">Tasso di Occupazione</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">4.8★</div>
              <div className="text-gray-600">Rating Medio Ospiti</div>
            </div>
          </div>
        </div>
      </section>

      {/* Servizi */}
      <section id="servizi" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">I Nostri Servizi</h2>
            <p className="text-xl text-gray-600">Gestione completa per massimizzare i tuoi guadagni</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-2xl font-bold mb-4">Pricing Dinamico AI</h3>
              <p className="text-gray-600">
                Algoritmi di intelligenza artificiale ottimizzano i prezzi in tempo reale 
                basandosi su domanda, eventi locali e concorrenza.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-2xl font-bold mb-4">Gestione Multi-Piattaforma</h3>
              <p className="text-gray-600">
                Gestiamo i tuoi annunci su Airbnb, Booking, Vrbo e altre piattaforme 
                con sincronizzazione automatica calendari.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">🧹</div>
              <h3 className="text-2xl font-bold mb-4">Servizi Completi</h3>
              <p className="text-gray-600">
                Pulizie professionali, check-in automatizzato, manutenzione, 
                assistenza ospiti 24/7 e gestione completa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Modal */}
      <Calculator isOpen={showCalculator} onClose={() => setShowCalculator(false)} />

      {/* Chi Siamo */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Perché Scegliere EasyHost?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="text-indigo-600 mt-1">✅</div>
                  <div>
                    <h3 className="font-semibold">Esperienza e Risultati</h3>
                    <p className="text-gray-600">Oltre 200 proprietà gestite con un aumento medio dei guadagni del 35%</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="text-indigo-600 mt-1">✅</div>
                  <div>
                    <h3 className="font-semibold">Tecnologia Avanzata</h3>
                    <p className="text-gray-600">Algoritmi AI per pricing dinamico e automazione completa</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="text-indigo-600 mt-1">✅</div>
                  <div>
                    <h3 className="font-semibold">Servizio Completo</h3>
                    <p className="text-gray-600">Dalla gestione degli annunci alla manutenzione, ci occupiamo di tutto</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="text-indigo-600 mt-1">✅</div>
                  <div>
                    <h3 className="font-semibold">Trasparenza Totale</h3>
                    <p className="text-gray-600">Report dettagliati e dashboard per monitorare ogni aspetto</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-8 rounded-xl text-white">
              <h3 className="text-2xl font-bold mb-4">🚀 Inizia Subito</h3>
              <p className="mb-6">Ottieni una valutazione gratuita del potenziale della tua proprietà</p>
              <ul className="space-y-2 mb-6">
                <li>✓ Analisi di mercato gratuita</li>
                <li>✓ Preventivo personalizzato</li>
                <li>✓ Strategia di ottimizzazione</li>
                <li>✓ Nessun impegno iniziale</li>
              </ul>
              <button className="w-full bg-white text-indigo-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Consulenza Gratuita
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Pronto a Massimizzare i tuoi Guadagni?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Unisciti a centinaia di proprietari che hanno aumentato i loro guadagni con EasyHost
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setShowCalculator(true)}
              className="bg-white text-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              🧮 Usa il Calcolatore
            </button>
            <button className="bg-indigo-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-400 transition-colors">
              📞 Chiamaci Ora
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contatti" className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4">🏠 EasyHost</div>
              <p className="text-gray-400">
                La tua agenzia di fiducia per la gestione di affitti brevi
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Servizi</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Gestione Airbnb</li>
                <li>Gestione Booking</li>
                <li>Pricing Dinamico</li>
                <li>Pulizie e Manutenzione</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Supporto</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Consulenza Gratuita</li>
                <li>Guide e Risorse</li>
                <li>FAQ</li>
                <li>Assistenza 24/7</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contatti</h3>
              <ul className="space-y-2 text-gray-400">
                <li>📧 info@easyhost.it</li>
                <li>📞 +39 02 1234 5678</li>
                <li>📍 Milano, Italia</li>
                <li>🕒 Lun-Ven 9:00-18:00</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 EasyHost. Tutti i diritti riservati.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}