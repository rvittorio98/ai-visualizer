/**
 * Gestisce il rendering del video e l'applicazione degli effetti
 */
import { ColorProcessor } from './ColorProcessor.js';

export class VideoScanner {
    constructor(videoElement, canvasElement, outlineElement) {
        this.video = videoElement;
        this.canvas = canvasElement;
        this.ctx = canvasElement.getContext('2d', { 
            willReadFrequently: false, 
            alpha: true 
        });
        this.outline = outlineElement;
        
        this.colorProcessor = new ColorProcessor();
        
        this.mouseX = -1000;
        this.mouseY = -1000;
        this.scannerSize = 150;
        this.blurAmount = 8;
        this.colors = null; // Inizializzato
        
        this.isRendering = false;
        this.frameId = null;
    }

    /**
     * Imposta le dimensioni del canvas
     */
    setCanvasSize(width, height) {
        this.canvas.width = width;
        this.canvas.height = height;
    }

    /**
     * Aggiorna la posizione del mouse
     */
    updateMousePosition(x, y) {
        this.mouseX = x;
        this.mouseY = y;
    }

    /**
     * Imposta la dimensione dello scanner
     */
    setScannerSize(size) {
        this.scannerSize = size;
    }

    /**
     * Imposta l'intensità del blur
     */
    setBlurAmount(amount) {
        this.blurAmount = amount;
    }

    /**
     * Imposta i colori per l'effetto toner
     */
    setColors(colors) {
        this.colorProcessor.setColors(colors);
        this.colors = colors; // Salva per verificare che siano impostati
    }

    /**
     * Avvia il rendering
     */
    startRendering() {
        if (this.isRendering) return;
        this.isRendering = true;
        this.render();
    }

    /**
     * Ferma il rendering
     */
    stopRendering() {
        this.isRendering = false;
        if (this.frameId) {
            cancelAnimationFrame(this.frameId);
            this.frameId = null;
        }
    }

    /**
     * Loop di rendering principale
     */
    render() {
        if (!this.isRendering) return;

        if (this.video.readyState < 2) {
            this.frameId = requestAnimationFrame(() => this.render());
            return;
        }

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        if (this.mouseX > 0 && this.mouseY > 0) {
            this.renderScannerEffect();
        }

        this.frameId = requestAnimationFrame(() => this.render());
    }

    /**
     * Renderizza l'effetto scanner nell'area del mouse
     */
    renderScannerEffect() {
        // Verifica che i colori siano stati impostati
        if (!this.colors) return;
        
        // Effetto 146x146 - uguale al rettangolo interno bianco
        const effectSize = 146;
        const halfSize = 73;
        
        // Calcola la posizione iniziale centrata sul mouse
        const startX = Math.max(0, Math.floor(this.mouseX - halfSize));
        const startY = Math.max(0, Math.floor(this.mouseY - halfSize));
        const endX = Math.min(this.canvas.width, Math.ceil(this.mouseX + halfSize));
        const endY = Math.min(this.canvas.height, Math.ceil(this.mouseY + halfSize));
        const width = endX - startX;
        const height = endY - startY;

        // Calcola le scale per il video
        const scaleX = this.video.videoWidth / this.canvas.width;
        const scaleY = this.video.videoHeight / this.canvas.height;

        // Processa la regione
        const region = {
            startX, startY, width, height, scaleX, scaleY
        };

        const result = this.colorProcessor.processVideoRegion(
            this.video, 
            region, 
            this.blurAmount
        );

        // Disegna sul canvas principale
        this.ctx.drawImage(
            result.canvas,
            result.sourceX, result.sourceY, 
            result.sourceWidth, result.sourceHeight,
            startX, startY, width, height
        );
    }
}
