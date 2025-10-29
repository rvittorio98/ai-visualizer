/**
 * Gestisce il cursore personalizzato
 */

export class CustomCursor {
    constructor(cursorElement, svgElement) {
        this.cursor = cursorElement;
        this.svg = svgElement;
        this.size = 150;
        this.isActive = false;
        this.initializeCursor();
    }

    /**
     * Inizializza il cursore con dimensioni fisse
     */
    initializeCursor() {
        this.svg.setAttribute('width', '150');
        this.svg.setAttribute('height', '150');
        this.svg.setAttribute('viewBox', '0 0 150 150');
        
        // Elementi del cursore
        this.elements = {
            mainRect: document.getElementById('cursorMainRect'),
            lineH: document.getElementById('cursorLineH'),
            lineV: document.getElementById('cursorLineV'),
            centerRect: document.getElementById('cursorCenterRect'),
            corners: document.querySelectorAll('.corner-square')
        };
    }

    /**
     * Aggiorna la posizione del cursore
     */
    updatePosition(x, y) {
        this.cursor.style.left = x + 'px';
        this.cursor.style.top = y + 'px';
    }

    /**
     * Attiva stato hover (espande il cursore)
     */
    activate() {
        if (!this.isActive) {
            this.isActive = true;
            this.cursor.classList.remove('cursor-inactive');
            this.cursor.classList.add('cursor-active');
            this.animateToActive();
            this.setColor('#ffffff'); // Bianco all'hover
        }
    }

    /**
     * Disattiva stato hover (riduce il cursore)
     */
    deactivate() {
        if (this.isActive) {
            this.isActive = false;
            this.cursor.classList.remove('cursor-active');
            this.cursor.classList.add('cursor-inactive');
            this.animateToInactive();
            this.setColor('#000000'); // Nero al non hover
        }
    }

    /**
     * Anima verso stato attivo
     */
    animateToActive() {
        // Rettangolo principale: 25x25 -> 146x146
        this.elements.mainRect.setAttribute('x', '2');
        this.elements.mainRect.setAttribute('y', '2');
        this.elements.mainRect.setAttribute('width', '146');
        this.elements.mainRect.setAttribute('height', '146');
        
        // Linea orizzontale: 40px -> 70px
        this.elements.lineH.setAttribute('x1', '40');
        this.elements.lineH.setAttribute('x2', '110');
        
        // Linea verticale: 40px -> 70px
        this.elements.lineV.setAttribute('y1', '40');
        this.elements.lineV.setAttribute('y2', '110');
        
        // Centro: 6x6 -> 8x8
        this.elements.centerRect.setAttribute('x', '71');
        this.elements.centerRect.setAttribute('y', '71');
        this.elements.centerRect.setAttribute('width', '8');
        this.elements.centerRect.setAttribute('height', '8');
        
        // Quadrati agli angoli: 0x0 -> 8x8 centrati sui vertici
        this.elements.corners[0].setAttribute('x', '-2');    // top-left (2-4)
        this.elements.corners[0].setAttribute('y', '-2');
        this.elements.corners[0].setAttribute('width', '8');
        this.elements.corners[0].setAttribute('height', '8');
        
        this.elements.corners[1].setAttribute('x', '144');   // top-right (148-4)
        this.elements.corners[1].setAttribute('y', '-2');
        this.elements.corners[1].setAttribute('width', '8');
        this.elements.corners[1].setAttribute('height', '8');
        
        this.elements.corners[2].setAttribute('x', '-2');    // bottom-left (2-4)
        this.elements.corners[2].setAttribute('y', '144');
        this.elements.corners[2].setAttribute('width', '8');
        this.elements.corners[2].setAttribute('height', '8');
        
        this.elements.corners[3].setAttribute('x', '144');   // bottom-right (148-4)
        this.elements.corners[3].setAttribute('y', '144');
        this.elements.corners[3].setAttribute('width', '8');
        this.elements.corners[3].setAttribute('height', '8');
    }

    /**
     * Anima verso stato inattivo
     */
    animateToInactive() {
        // Rettangolo principale: 146x146 -> 25x25
        this.elements.mainRect.setAttribute('x', '62.5');
        this.elements.mainRect.setAttribute('y', '62.5');
        this.elements.mainRect.setAttribute('width', '25');
        this.elements.mainRect.setAttribute('height', '25');
        
        // Linea orizzontale: 70px -> 40px
        this.elements.lineH.setAttribute('x1', '55');
        this.elements.lineH.setAttribute('x2', '95');
        
        // Linea verticale: 70px -> 40px
        this.elements.lineV.setAttribute('y1', '55');
        this.elements.lineV.setAttribute('y2', '95');
        
        // Centro: 8x8 -> 6x6
        this.elements.centerRect.setAttribute('x', '72');
        this.elements.centerRect.setAttribute('y', '72');
        this.elements.centerRect.setAttribute('width', '6');
        this.elements.centerRect.setAttribute('height', '6');
        
        // Quadrati agli angoli: 8x8 -> 0x0 (invisibili, centrati)
        this.elements.corners.forEach(corner => {
            corner.setAttribute('x', '75');
            corner.setAttribute('y', '75');
            corner.setAttribute('width', '0');
            corner.setAttribute('height', '0');
        });
    }

    /**
     * Mostra il cursore
     */
    show() {
        this.cursor.style.display = 'block';
    }

    /**
     * Nasconde il cursore
     */
    hide() {
        this.cursor.style.display = 'none';
    }
    
    /**
     * Cambia il colore del cursore
     */
    setColor(color) {
        this.elements.mainRect.setAttribute('stroke', color);
        this.elements.lineH.setAttribute('stroke', color);
        this.elements.lineV.setAttribute('stroke', color);
        this.elements.centerRect.setAttribute('fill', color);
        this.elements.corners.forEach(corner => {
            corner.setAttribute('fill', color);
        });
    }
}
