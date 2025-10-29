/**
 * Gestisce il carosello di video con loop infinito
 */
export class VideoCarousel {
    constructor(containerElement, trackElement) {
        this.container = containerElement;
        this.track = trackElement;
        this.videos = [
            'rana.mp4',
            'cavaliere.mp4',
            'cellula.mp4',
            'drago.mp4',
            'spada.mp4',
            'bloom flower.mp4'
        ];
        this.videoContainers = [];
        this.isScrolling = false;
        this.scrollTimeout = null;
    }

    /**
     * Inizializza il carosello
     */
    initialize() {
        this.createVideoElements();
        this.setupInfiniteScroll();
        // Scroll iniziale al centro (dopo i primi 6 video)
        setTimeout(() => {
            this.container.scrollLeft = this.getItemWidth() * this.videos.length;
        }, 100);
    }

    /**
     * Crea gli elementi video (originali + copie per loop)
     */
    createVideoElements() {
        // Crea 3 set di video (18 totali) per loop più fluido
        const allVideos = [...this.videos, ...this.videos, ...this.videos];
        
        allVideos.forEach((videoName, index) => {
            const container = document.createElement('div');
            container.className = 'video-container';
            container.dataset.index = index;
            
            const video = document.createElement('video');
            video.src = `assets/${videoName}`;
            video.autoplay = true;
            video.loop = true;
            video.muted = true;
            video.playsInline = true;
            
            const canvas = document.createElement('canvas');
            canvas.className = 'effect-layer';
            canvas.width = 432;
            canvas.height = 540;
            
            container.appendChild(video);
            container.appendChild(canvas);
            this.track.appendChild(container);
            
            this.videoContainers.push({
                container,
                video,
                canvas
            });
        });
    }

    /**
     * Configura lo scroll infinito
     */
    setupInfiniteScroll() {
        // Scroll position check
        this.container.addEventListener('scroll', () => {
            clearTimeout(this.scrollTimeout);
            this.scrollTimeout = setTimeout(() => {
                this.checkScrollPosition();
            }, 50);
        });
        
        // Converti scroll verticale globale in scroll orizzontale del carosello
        window.addEventListener('wheel', (e) => {
            e.preventDefault();
            // Moltiplica per 2 per rendere lo scroll più fluido
            this.container.scrollLeft += e.deltaY * 2;
        }, { passive: false });
    }

    /**
     * Controlla la posizione dello scroll e resetta se necessario
     */
    checkScrollPosition() {
        const itemWidth = this.getItemWidth();
        const totalWidth = itemWidth * this.videos.length;
        const scrollLeft = this.container.scrollLeft;
        
        // Se scorri troppo a destra, resetta al centro
        if (scrollLeft >= totalWidth * 2) {
            this.container.scrollLeft = scrollLeft - totalWidth;
        }
        // Se scorri troppo a sinistra, resetta al centro
        else if (scrollLeft <= 0) {
            this.container.scrollLeft = scrollLeft + totalWidth;
        }
    }

    /**
     * Calcola la larghezza di un item (video + gap)
     */
    getItemWidth() {
        return 432 + 60; // width + gap
    }

    /**
     * Ottiene il video container attivo sotto il mouse
     */
    getActiveContainer(clientX, clientY) {
        return this.videoContainers.find(item => {
            const rect = item.container.getBoundingClientRect();
            return clientX >= rect.left && 
                   clientX <= rect.right && 
                   clientY >= rect.top && 
                   clientY <= rect.bottom;
        });
    }

    /**
     * Ottiene tutti i container video
     */
    getAllContainers() {
        return this.videoContainers;
    }
}
