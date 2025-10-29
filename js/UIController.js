/**
 * Gestisce i controlli dell'interfaccia utente
 */

export class UIController {
    constructor(elements, callbacks) {
        this.elements = elements;
        this.callbacks = callbacks;
        
        this.setupEventListeners();
    }

    /**
     * Configura i listener degli eventi
     */
    setupEventListeners() {
        // Blur slider (nascosto ma funzionante)
        this.elements.blurSlider.addEventListener('input', (e) => {
            const blur = parseInt(e.target.value);
            this.elements.blurValue.textContent = blur + 'px';
            if (this.callbacks.onBlurChange) {
                this.callbacks.onBlurChange(blur);
            }
        });

        // Color pickers
        const colorInputs = [
            'colorHighlights',
            'colorBrights',
            'colorMidtones',
            'colorDarktones',
            'colorShadows'
        ];

        colorInputs.forEach(inputName => {
            this.elements[inputName].addEventListener('input', () => {
                if (this.callbacks.onColorChange) {
                    this.callbacks.onColorChange(this.getCurrentColors());
                }
            });
        });
    }

    /**
     * Ottiene i colori correnti dai color picker
     */
    getCurrentColors() {
        return {
            highlights: this.elements.colorHighlights.value,
            brights: this.elements.colorBrights.value,
            midtones: this.elements.colorMidtones.value,
            darktones: this.elements.colorDarktones.value,
            shadows: this.elements.colorShadows.value
        };
    }

    /**
     * Ottiene il valore corrente dello slider blur
     */
    getBlurAmount() {
        return parseInt(this.elements.blurSlider.value);
    }
}
