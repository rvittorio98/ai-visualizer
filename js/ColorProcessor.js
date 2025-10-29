/**
 * Gestisce l'elaborazione dei colori e l'applicazione dell'effetto CC Toner
 */
import { ColorUtils } from './utils/ColorUtils.js';
import { LUMINANCE_THRESHOLDS } from '../config/presets.js';

export class ColorProcessor {
    constructor() {
        this.colors = {};
        this.offscreenCanvas = document.createElement('canvas');
        this.offscreenCtx = this.offscreenCanvas.getContext('2d', { 
            willReadFrequently: true 
        });
    }

    /**
     * Imposta i colori per le zone tonali
     */
    setColors(colorHex) {
        this.colors = {
            highlights: ColorUtils.hexToRgb(colorHex.highlights),
            brights: ColorUtils.hexToRgb(colorHex.brights),
            midtones: ColorUtils.hexToRgb(colorHex.midtones),
            darktones: ColorUtils.hexToRgb(colorHex.darktones),
            shadows: ColorUtils.hexToRgb(colorHex.shadows)
        };
    }

    /**
     * Elabora una regione del video con l'effetto CC Toner
     */
    processVideoRegion(video, region, blurAmount) {
        const { startX, startY, width, height, scaleX, scaleY } = region;
        const padding = blurAmount * 2;

        // Setup offscreen canvas
        this.offscreenCanvas.width = width + padding * 2;
        this.offscreenCanvas.height = height + padding * 2;

        // Applica blur e disegna il video
        if (blurAmount > 0) {
            this.offscreenCtx.filter = `blur(${blurAmount}px)`;
        }
        
        this.offscreenCtx.drawImage(
            video,
            Math.max(0, (startX - padding) * scaleX),
            Math.max(0, (startY - padding) * scaleY),
            (width + padding * 2) * scaleX,
            (height + padding * 2) * scaleY,
            0, 0, width + padding * 2, height + padding * 2
        );
        
        this.offscreenCtx.filter = 'none';

        // Applica CC Toner
        const imgData = this.offscreenCtx.getImageData(padding, padding, width, height);
        this.applyTonerEffect(imgData.data);
        this.offscreenCtx.putImageData(imgData, padding, padding);

        return {
            canvas: this.offscreenCanvas,
            sourceX: padding,
            sourceY: padding,
            sourceWidth: width,
            sourceHeight: height
        };
    }

    /**
     * Applica l'effetto toner ai dati dei pixel
     */
    applyTonerEffect(data) {
        // Verifica che i colori siano stati impostati
        if (!this.colors || !this.colors.highlights) {
            return;
        }

        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const luminance = ColorUtils.calculateLuminance(r, g, b);

            const targetColor = this.getColorForLuminance(luminance);

            data[i] = targetColor.r;
            data[i + 1] = targetColor.g;
            data[i + 2] = targetColor.b;
        }
    }

    /**
     * Determina il colore basato sulla luminanza
     */
    getColorForLuminance(luminance) {
        const { highlights, brights, midtones, darktones } = LUMINANCE_THRESHOLDS;

        if (luminance > highlights) {
            return this.colors.highlights;
        } else if (luminance > brights) {
            const t = (luminance - brights) / (highlights - brights);
            return ColorUtils.interpolateColors(this.colors.brights, this.colors.highlights, t);
        } else if (luminance > midtones) {
            const t = (luminance - midtones) / (brights - midtones);
            return ColorUtils.interpolateColors(this.colors.midtones, this.colors.brights, t);
        } else if (luminance > darktones) {
            const t = (luminance - darktones) / (midtones - darktones);
            return ColorUtils.interpolateColors(this.colors.darktones, this.colors.midtones, t);
        } else {
            const t = luminance / darktones;
            return ColorUtils.interpolateColors(this.colors.shadows, this.colors.darktones, t);
        }
    }
}
