# Video Scanner - Motion Design Portfolio

Un'applicazione web interattiva per l'elaborazione video in tempo reale con effetti di color grading.

## 📁 Struttura del Progetto

```
test_01/
├── portfolio.html          # File HTML principale
├── assets/                 # Risorse multimediali
│   └── rana.mp4           # Video di esempio
├── css/                    # Fogli di stile
│   └── styles.css         # Stili principali dell'applicazione
├── js/                     # Moduli JavaScript
│   ├── app.js             # Applicazione principale e orchestrazione
│   ├── VideoScanner.js    # Gestione del rendering e dello scanner
│   ├── ColorProcessor.js  # Elaborazione dei colori e CC Toner
│   ├── CustomCursor.js    # Cursore personalizzato
│   ├── UIController.js    # Controlli dell'interfaccia
│   └── utils/
│       └── ColorUtils.js  # Utilità per la gestione dei colori
└── config/                 # File di configurazione
    └── presets.js         # Configurazioni predefinite
```

## 🚀 Caratteristiche

- **Scanner Video Interattivo**: Effetti in tempo reale che seguono il movimento del mouse
- **CC Toner Effect**: Color grading con 5 zone tonali completamente personalizzabili
- **Blur Regolabile**: Da 0 a 30px per effetti morbidi
- **Cursore Personalizzato**: Design professionale con mirino SVG
- **Architettura Modulare**: Codice organizzato e manutenibile

## 🎨 Zone Tonali

Il sistema utilizza 5 zone tonali che puoi personalizzare con i color picker:

1. **Highlights** - Zone più luminose (luminosità > 80%)
2. **Brights** - Zone chiare (luminosità 60-80%)
3. **Midtones** - Toni medi (luminosità 40-60%)
4. **Darktones** - Toni scuri (luminosità 20-40%)
5. **Shadows** - Ombre (luminosità < 20%)

## 🛠️ Utilizzo

1. Apri `portfolio.html` in un browser moderno (Chrome, Firefox, Safari, Edge)
2. Muovi il mouse sul video per applicare gli effetti
3. Usa i controlli laterali per:
   - Regolare la dimensione dello scanner (50-300px)
   - Modificare l'intensità del blur (0-30px)
   - Personalizzare i colori di ogni zona tonale

## ⚙️ Configurazione

Modifica `config/presets.js` per:
- Aggiungere nuovi preset di colori
- Modificare le dimensioni predefinite
- Regolare i parametri di performance

## 📊 Performance

- Rendering ottimizzato con RequestAnimationFrame (~60fps)
- Canvas offscreen per l'elaborazione
- Elaborazione selettiva solo dell'area scanner
- Gestione efficiente della memoria

## 🔧 Requisiti Tecnici

- Browser con supporto ES6 Modules
- HTML5 Canvas API
- Supporto video HTML5

## 📝 Note di Sviluppo

- L'applicazione usa ES6 modules (`type="module"`)
- Non richiede build tools o bundler
- Completamente client-side, nessun server necessario

## 🎯 Possibili Estensioni Future

- Export delle configurazioni
- Supporto per più formati video
- Controlli avanzati (contrast, saturation, hue)
- Mobile responsive design
- Salvataggio snapshot del frame elaborato
- Timeline per effetti animati

## 📄 Licenza

Progetto personale per portfolio.
