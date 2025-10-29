/**
 * Configurazione per l'applicazione Video Scanner
 */

export const DEFAULT_CONFIG = {
    scanner: {
        size: 150,
        minSize: 50,
        maxSize: 300,
        step: 10
    },
    blur: {
        amount: 8,
        min: 0,
        max: 30,
        step: 1
    },
    canvas: {
        width: 432,
        height: 540
    },
    performance: {
        throttleDelay: 16, // ~60fps
        enableCaching: true
    }
};

export const LUMINANCE_THRESHOLDS = {
    highlights: 0.8,
    brights: 0.6,
    midtones: 0.4,
    darktones: 0.2
};

// Coefficienti per il calcolo della luminanza (ITU-R BT.709)
export const LUMINANCE_COEFFICIENTS = {
    r: 0.299,
    g: 0.587,
    b: 0.114
};
