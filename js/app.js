/**
 * Applicazione principale Video Scanner
 */
import { VideoScanner } from './VideoScanner.js';
import { CustomCursor } from './CustomCursor.js';
import { UIController } from './UIController.js';
import { VideoCarousel } from './VideoCarousel.js';
import { DEFAULT_CONFIG } from '../config/presets.js';

class App {
    constructor() {
        this.scanners = [];
        this.activeScanner = null;
        this.initializeElements();
        this.initializeCarousel();
        this.initializeCustomCursor();
        this.initializeUIController();
        this.setupEventListeners();
    }

    /**
     * Inizializza i riferimenti agli elementi DOM
     */
    initializeElements() {
        this.elements = {
            carouselContainer: document.getElementById('carouselContainer'),
            carouselTrack: document.getElementById('carouselTrack'),
            customCursor: document.getElementById('customCursor'),
            cursorSvg: document.getElementById('cursorSvg'),
            blurSlider: document.getElementById('blurSlider'),
            blurValue: document.getElementById('blurValue'),
            colorHighlights: document.getElementById('colorHighlights'),
            colorBrights: document.getElementById('colorBrights'),
            colorMidtones: document.getElementById('colorMidtones'),
            colorDarktones: document.getElementById('colorDarktones'),
            colorShadows: document.getElementById('colorShadows'),
            controls: document.querySelector('.controls')
        };
    }

    /**
     * Inizializza il carosello video
     */
    initializeCarousel() {
        this.carousel = new VideoCarousel(
            this.elements.carouselContainer,
            this.elements.carouselTrack
        );
        this.carousel.initialize();
        
        // Crea uno scanner per ogni video
        const containers = this.carousel.getAllContainers();
        containers.forEach(item => {
            const scanner = new VideoScanner(item.video, item.canvas);
            scanner.setCanvasSize(432, 540);
            scanner.setScannerSize(150);
            scanner.setBlurAmount(DEFAULT_CONFIG.blur.amount);
            this.scanners.push({ scanner, container: item.container });
            
            // Avvia rendering quando il video è pronto
            item.video.addEventListener('loadedmetadata', () => scanner.startRendering());
            if (item.video.readyState >= 2) {
                scanner.startRendering();
            }
        });
    }

    /**
     * Inizializza il cursore personalizzato
     */
    initializeCustomCursor() {
        this.cursor = new CustomCursor(
            this.elements.customCursor,
            this.elements.cursorSvg
        );
    }

    /**
     * Inizializza il controller UI
     */
    initializeUIController() {
        this.uiController = new UIController(this.elements, {
            onBlurChange: (blur) => this.handleBlurChange(blur),
            onColorChange: (colors) => this.handleColorChange(colors)
        });

        // Imposta i colori iniziali su tutti gli scanner
        const initialColors = this.uiController.getCurrentColors();
        this.scanners.forEach(({ scanner }) => scanner.setColors(initialColors));
    }

    /**
     * Configura gli event listener
     */
    setupEventListeners() {
        // Salva l'ultima posizione del mouse
        this.lastMouseX = 0;
        this.lastMouseY = 0;
        
        // Mostra il cursore all'inizio
        this.cursor.show();
        
        // Mouse move globale
        document.addEventListener('mousemove', (e) => {
            this.lastMouseX = e.clientX;
            this.lastMouseY = e.clientY;
            this.updateScannerPositions();
        });

        // Mouse leave dalla window
        document.addEventListener('mouseleave', () => {
            this.scanners.forEach(({ scanner }) => {
                scanner.updateMousePosition(-1000, -1000);
            });
            this.cursor.hide();
        });
        
        // Aggiorna posizioni anche durante lo scroll
        this.elements.carouselContainer.addEventListener('scroll', () => {
            this.updateScannerPositions();
        });
    }
    
    /**
     * Aggiorna le posizioni degli scanner in base alla posizione corrente del mouse
     */
    updateScannerPositions() {
        // Aggiorna posizione cursore
        this.cursor.updatePosition(this.lastMouseX, this.lastMouseY);
        
        // Trova il video container attivo
        const activeItem = this.carousel.getActiveContainer(this.lastMouseX, this.lastMouseY);
        
        if (activeItem) {
            // Calcola posizione relativa al video
            const rect = activeItem.container.getBoundingClientRect();
            const canvasX = (this.lastMouseX - rect.left) * (432 / rect.width);
            const canvasY = (this.lastMouseY - rect.top) * (540 / rect.height);
            
            // Aggiorna solo lo scanner attivo
            this.scanners.forEach(({ scanner, container }) => {
                if (container === activeItem.container) {
                    scanner.updateMousePosition(canvasX, canvasY);
                } else {
                    scanner.updateMousePosition(-1000, -1000);
                }
            });
            
            this.cursor.show();
            this.cursor.activate(); // Espande il cursore
        } else {
            // Nessun video sotto il mouse
            this.scanners.forEach(({ scanner }) => {
                scanner.updateMousePosition(-1000, -1000);
            });
            this.cursor.deactivate(); // Riduce il cursore
            // Mantieni il cursore visibile anche fuori dai video
        }
    }

    /**
     * Gestisce il cambio di blur
     */
    handleBlurChange(blur) {
        this.scanners.forEach(({ scanner }) => scanner.setBlurAmount(blur));
    }

    /**
     * Gestisce il cambio di colori
     */
    handleColorChange(colors) {
        this.scanners.forEach(({ scanner }) => scanner.setColors(colors));
    }
}

// Inizializza l'applicazione quando il DOM è pronto
document.addEventListener('DOMContentLoaded', () => {
    new App();
});
