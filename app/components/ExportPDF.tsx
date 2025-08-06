'use client';

import { useState } from 'react';
import { Download, Mail, Share2 } from 'lucide-react';

interface ExportPDFProps {
  shortTermData: any;
  traditionalData: any;
  propertyData: any;
  aiCalculation: any;
}

export default function ExportPDF({ shortTermData, traditionalData, propertyData, aiCalculation }: ExportPDFProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [showShareOptions, setShowShareOptions] = useState(false);

  const exportToPDF = async () => {
    setIsExporting(true);
    
    try {
      // Importa dinamicamente le librerie
      const jsPDF = (await import('jspdf')).default;
      const html2canvas = (await import('html2canvas')).default;

      // Crea un elemento temporaneo con i dati per il PDF
      const element = createPDFContent();
      document.body.appendChild(element);

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const filename = `preventivo-easyhost-${propertyData.posizione.replace(/\s+/g, '-').toLowerCase()}.pdf`;
      pdf.save(filename);

      // Rimuovi l'elemento temporaneo
      document.body.removeChild(element);
      
    } catch (error) {
      console.error('Errore durante l\'export PDF:', error);
      alert('Errore durante la generazione del PDF');
    } finally {
      setIsExporting(false);
    }
  };

  const createPDFContent = () => {
    const element = document.createElement('div');
    element.style.width = '800px';
    element.style.padding = '40px';
    element.style.backgroundColor = '#ffffff';
    element.style.fontFamily = 'Arial, sans-serif';
    element.style.position = 'absolute';
    element.style.left = '-9999px';

    const differenzaAnnuale = shortTermData.utileAnnuale - traditionalData.nettoAnnuale;
    const percentualeGuadagno = ((differenzaAnnuale / traditionalData.nettoAnnuale) * 100).toFixed(1);

    element.innerHTML = `
      <div style="text-align: center; margin-bottom: 40px;">
        <h1 style="color: #4f46e5; font-size: 28px; margin-bottom: 10px;">🏠 EasyHost</h1>
        <h2 style="color: #333; font-size: 22px; margin-bottom: 20px;">Analisi AI Preventivo Affitti Brevi</h2>
        <p style="color: #666; font-size: 14px;">Generato il ${new Date().toLocaleDateString('it-IT')}</p>
      </div>

      <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
        <h3 style="color: #333; font-size: 18px; margin-bottom: 15px;">📍 Dati Immobile</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div><strong>Posizione:</strong> ${propertyData.posizione}</div>
          <div><strong>Tipologia:</strong> ${propertyData.tipologia}</div>
          <div><strong>Superficie:</strong> ${propertyData.superficie} mq</div>
          <div><strong>Camere:</strong> ${propertyData.camere}</div>
          <div><strong>Bagni:</strong> ${propertyData.bagni}</div>
          <div><strong>Ospiti:</strong> ${propertyData.ospiti}</div>
        </div>
      </div>

      <div style="background: #ecfdf5; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
        <h3 style="color: #065f46; font-size: 18px; margin-bottom: 15px;">🤖 Parametri Calcolati dall'AI</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div><strong>Prezzo/Notte:</strong> €${aiCalculation.marketData.prezzoNotte}</div>
          <div><strong>Occupazione:</strong> ${aiCalculation.marketData.occupancyRate}%</div>
          <div><strong>Costo Pulizia:</strong> €${aiCalculation.marketData.costiPulizia}</div>
          <div><strong>Costi Fissi:</strong> €${aiCalculation.marketData.costiFissi}/mese</div>
        </div>
        <div style="margin-top: 15px; padding: 15px; background: #f0fdf4; border-left: 4px solid #22c55e;">
          <p style="margin: 0; font-size: 12px; color: #166534;">
            <strong>Confidenza AI:</strong> ${aiCalculation.confidence}% - I calcoli sono basati su analisi di mercato real-time e algoritmi di machine learning.
          </p>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-bottom: 30px;">
        <div style="background: #eff6ff; padding: 20px; border-radius: 8px;">
          <h3 style="color: #1e40af; font-size: 16px; margin-bottom: 15px;">💰 Affitto Breve</h3>
          <div style="margin-bottom: 10px;"><strong>Entrate Mensili:</strong> €${shortTermData.entrateLorde.toLocaleString()}</div>
          <div style="margin-bottom: 10px;"><strong>Costi Mensili:</strong> €${shortTermData.costiTotali.toFixed(0)}</div>
          <div style="margin-bottom: 10px; color: #059669; font-size: 18px;"><strong>Utile Netto/Mese:</strong> €${shortTermData.utileNetto.toFixed(0)}</div>
          <div style="color: #059669; font-size: 16px;"><strong>Utile Annuale:</strong> €${shortTermData.utileAnnuale.toLocaleString()}</div>
        </div>

        <div style="background: #fef7ff; padding: 20px; border-radius: 8px;">
          <h3 style="color: #7c2d12; font-size: 16px; margin-bottom: 15px;">🏘️ Affitto Tradizionale</h3>
          <div style="margin-bottom: 10px;"><strong>Affitto Mensile:</strong> €${traditionalData.affittoLordo.toLocaleString()}</div>
          <div style="margin-bottom: 10px;"><strong>Costi Mensili:</strong> €${traditionalData.costiTotali.toFixed(0)}</div>
          <div style="margin-bottom: 10px; color: #dc2626; font-size: 18px;"><strong>Utile Netto/Mese:</strong> €${traditionalData.nettoMensile.toFixed(0)}</div>
          <div style="color: #dc2626; font-size: 16px;"><strong>Utile Annuale:</strong> €${traditionalData.nettoAnnuale.toLocaleString()}</div>
        </div>
      </div>

      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 25px; border-radius: 8px; text-align: center; margin-bottom: 30px;">
        <h3 style="font-size: 20px; margin-bottom: 15px;">📈 Risultato Comparativo</h3>
        <div style="font-size: 24px; margin-bottom: 10px;"><strong>Guadagno Extra Annuale: +€${differenzaAnnuale.toLocaleString()}</strong></div>
        <div style="font-size: 18px;">Incremento del <strong>${percentualeGuadagno}%</strong> rispetto all'affitto tradizionale</div>
        <div style="font-size: 14px; margin-top: 10px; opacity: 0.9;">ROI: ${shortTermData.roi}% annuo</div>
      </div>

      <div style="background: #fffbeb; padding: 20px; border-radius: 8px; border-left: 4px solid #f59e0b;">
        <h3 style="color: #92400e; font-size: 16px; margin-bottom: 15px;">⚠️ Note Importanti</h3>
        <ul style="margin: 0; padding-left: 20px; color: #92400e; font-size: 14px;">
          <li>I calcoli sono basati su dati di mercato attuali e algoritmi AI</li>
          <li>I risultati reali possono variare in base a stagionalità ed eventi locali</li>
          <li>Con la gestione professionale EasyHost i guadagni possono aumentare del 20-40%</li>
          <li>Analisi valida per un periodo di 30 giorni dalla generazione</li>
        </ul>
      </div>

      <div style="margin-top: 40px; padding-top: 20px; border-top: 2px solid #e5e7eb; text-align: center; color: #6b7280;">
        <p style="margin: 0; font-size: 14px;">
          <strong>EasyHost</strong> - Agenzia Specializzata Affitti Brevi<br>
          📧 info@easyhost.it | 📞 +39 02 1234 5678<br>
          Questo documento è stato generato automaticamente dal nostro sistema AI
        </p>
      </div>
    `;

    return element;
  };

  const shareViaEmail = () => {
    const subject = `Preventivo Affitti Brevi - ${propertyData.posizione}`;
    const body = `
Ciao!

Ho appena fatto un'analisi con EasyHost per valutare i guadagni da affitti brevi.

Ecco i risultati principali:
🏠 Immobile: ${propertyData.tipologia} - ${propertyData.superficie}mq - ${propertyData.posizione}
💰 Guadagno mensile stimato: €${shortTermData.utileNetto.toFixed(0)}
📈 Incremento vs affitto tradizionale: +${((shortTermData.utileAnnuale - traditionalData.nettoAnnuale) / traditionalData.nettoAnnuale * 100).toFixed(1)}%

Per vedere l'analisi completa visita: https://easyhost.it

A presto!
    `;
    
    window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  const copyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      alert('Link copiato negli appunti!');
    });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
        <Share2 className="w-5 h-5 text-indigo-600" />
        <span>Condividi Risultati</span>
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={exportToPDF}
          disabled={isExporting}
          className="flex items-center justify-center space-x-2 bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
        >
          {isExporting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Generando...</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Scarica PDF</span>
            </>
          )}
        </button>
        
        <button
          onClick={shareViaEmail}
          className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Mail className="w-4 h-4" />
          <span>Invia Email</span>
        </button>
        
        <button
          onClick={copyLink}
          className="flex items-center justify-center space-x-2 bg-gray-600 text-white px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <Share2 className="w-4 h-4" />
          <span>Copia Link</span>
        </button>
      </div>
      
      <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
        <p className="text-sm text-green-700">
          💡 <strong>Suggerimento:</strong> Salva il PDF per confrontare con altre proprietà o per presentazioni a investitori.
        </p>
      </div>
    </div>
  );
}