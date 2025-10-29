/**
 * Utilità per la gestione e conversione dei colori
 */

export class ColorUtils {
    /**
     * Converte un colore esadecimale in RGB
     */
    static hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }

    /**
     * Converte RGB in esadecimale
     */
    static rgbToHex(r, g, b) {
        return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }

    /**
     * Interpola linearmente tra due colori
     */
    static interpolateColors(color1, color2, t) {
        return {
            r: Math.round(color1.r * (1 - t) + color2.r * t),
            g: Math.round(color1.g * (1 - t) + color2.g * t),
            b: Math.round(color1.b * (1 - t) + color2.b * t)
        };
    }

    /**
     * Calcola la luminanza di un pixel RGB
     */
    static calculateLuminance(r, g, b) {
        return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    }
}
