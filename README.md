# 🏠 EasyHost - Sito Web Agenzia Affitti Brevi

Un sito web professionale per un'agenzia specializzata nella gestione di appartamenti e ville per affitti brevi su Airbnb e Booking.com, con calcolatore AI integrato per preventivi automatici.

## ✨ Caratteristiche Principali

### 🧮 **Calcolatore Preventivi AI Avanzato**
- **Calcoli AI Automatici**: L'utente inserisce solo dati base (posizione, superficie, camere), l'AI calcola automaticamente prezzi ottimali, tasso di occupazione, costi pulizia e gestione
- **Algoritmi Smart**: Analisi di 50+ parametri di mercato con machine learning
- **Comparazione Completa**: Confronto dettagliato affitto breve vs tradizionale
- **Grafici Professionali**: Dashboard con charts interattivi (Recharts)
- **Analisi Stagionale**: Proiezioni mensili con variazioni stagionali
- **Export PDF**: Genera report professionali scaricabili
- **Scenario Analysis**: Visualizza scenari ottimistico, realistico e conservativo
- **ROI Calculator**: Calcolo automatico del ritorno sull'investimento

### 🎨 **Design Moderno**
- Design responsive e mobile-first
- Gradienti e effetti glass morphism
- Animazioni fluide e micro-interazioni
- Palette colori professionale (indigo/purple)
- Tipografia ottimizzata con font Geist

### 📱 **Sezioni Complete**
- **Hero Section** con CTA prominenti
- **Statistiche** dell'agenzia (200+ proprietà gestite)
- **Servizi** (AI Pricing, Multi-Platform, Gestione Completa)
- **Chi Siamo** con value proposition
- **Contatti** e footer completo

## 🚀 Tecnologie Utilizzate

- **Framework**: Next.js 15 con App Router
- **Styling**: Tailwind CSS 4 + animazioni custom
- **Linguaggio**: TypeScript con strict mode
- **Charts**: Recharts per grafici professionali
- **Icons**: Lucide React per icone moderne
- **PDF Export**: jsPDF + html2canvas
- **Font**: Geist Sans & Geist Mono
- **AI/ML**: Algoritmi proprietari per calcoli market data
- **Deployment**: Ottimizzato per Vercel

## 📦 Installazione e Avvio

```bash
# Clona il repository
git clone [repository-url]

# Installa le dipendenze
pnpm install

# Avvia il server di sviluppo
pnpm dev

# Build per produzione
pnpm build
pnpm start
```

Apri [http://localhost:3000](http://localhost:3000) per vedere il risultato.

## 📁 Struttura del Progetto

```
easyhost-website/
├── app/
│   ├── components/
│   │   ├── Calculator.tsx         # Calcolatore AI principale
│   │   ├── AnalyticsDashboard.tsx # Dashboard con grafici
│   │   ├── AIInsights.tsx         # Spiegazioni calcoli AI
│   │   └── ExportPDF.tsx          # Export PDF dei risultati
│   ├── services/
│   │   └── aiCalculator.ts        # Algoritmi AI e calcoli
│   ├── page.tsx                  # Homepage con CTA
│   ├── layout.tsx               # Layout globale
│   └── globals.css              # Stili + animazioni
├── public/                      # Assets statici
└── README.md                   # Documentazione completa
```

## 🎯 Funzionalità Avanzate del Calcolatore AI

### 🤖 **Input Semplificato + AI**:
L'utente inserisce solo:
- **Posizione** (es. "Roma Centro", "Milano Navigli")
- **Tipologia** (appartamento, villa, monolocale, etc.)
- **Superficie, camere, bagni, ospiti**

L'AI calcola automaticamente:
- **Prezzo ottimale/notte** basato su 20+ fattori
- **Tasso di occupazione realistico** per la zona
- **Costi pulizia** calibrati su superficie e tipologia
- **Costi fissi mensili** (utenze, internet, manutenzione)

### 📊 **Dashboard Analytics Completa**:
- **KPI Cards**: Guadagno extra, ROI, confidenza AI
- **Grafici Comparativi**: Bar chart affitto breve vs tradizionale
- **Proiezione Annuale**: Area chart con stagionalità 
- **Breakdown Costi**: Pie chart dettagliato
- **Scenario Analysis**: Ottimistico/Realistico/Conservativo

### 🧠 **Algoritmi AI Avanzati**:
```typescript
// Calcolo prezzo AI con multiple variabili
const prezzoNotte = basePrice * 
  tipologiaMultiplier * 
  superficieMultiplier * 
  ospiteMultiplier * 
  qualityBonus * 
  locationPremium

// Occupancy rate dinamico
const occupancyRate = baseOccupancy + 
  qualityBonus + 
  seasonalAdjustment + 
  competitionFactor
```

### 📄 **Export e Condivisione**:
- **PDF Report**: Export automatico con grafici e analisi
- **Email Sharing**: Condivisione via email
- **Link Copying**: Copia link per condivisione social

## 🎨 Personalizzazione

### Colori Brand:
- **Primario**: Indigo (#4f46e5)
- **Secondario**: Purple (#7c3aed)
- **Accento**: Blue-50 to Indigo-100 gradient

### Tipografia:
- **Headings**: Geist Sans Bold
- **Body**: Geist Sans Regular
- **Code**: Geist Mono

## 📱 Responsiveness

Il sito è completamente responsive con breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## ⚡ Performance

- **Core Web Vitals** ottimizzati
- **Lazy loading** per immagini
- **Font optimization** automatica
- **CSS minificato** in produzione

## 🔧 Personalizzazione Aziendale

Per adattare il sito alla tua agenzia:

1. **Brand**: Modifica logo e nome in `layout.tsx` e `page.tsx`
2. **Contatti**: Aggiorna footer con i tuoi dati
3. **Statistiche**: Personalizza numeri nella sezione stats
4. **Servizi**: Modifica descrizioni servizi
5. **Colori**: Personalizza palette in `globals.css`

## 🚀 Deploy

### Vercel (Raccomandato):
```bash
# Connetti il repository a Vercel
vercel

# O deploy manuale
vercel --prod
```

### Altre Piattaforme:
- **Netlify**: `npm run build` + deploy cartella `out/`
- **AWS S3**: Hosting statico
- **Digital Ocean**: App Platform

## 📞 Supporto

Per supporto tecnico o personalizzazioni:
- Email: [tuo-email]
- GitHub Issues: [repository-issues]

## 📄 Licenza

Questo progetto è rilasciato sotto licenza MIT. Vedi `LICENSE` per dettagli.

---

**🏠 EasyHost** - Massimizza i tuoi guadagni dagli affitti brevi
