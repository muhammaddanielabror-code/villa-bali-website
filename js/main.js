/**
 * Main Entry Point
 * Initializes all modules and handles app lifecycle
 */

// App state
const AppState = {
    isLoaded: false,
    currentVilla: 'serenity',
    isHeroVisible: true
};

// Initialize application
function initApp() {
    console.log('🏝️ Villa Bali - Initializing...');

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', onDOMReady);
    } else {
        onDOMReady();
    }
}

function onDOMReady() {
    console.log('📄 DOM Ready - Starting initialization...');

    // Initialize UI handlers first
    initUI();

    // Initialize 3D scene
    init3DScene();

    // Initialize animations
    initAllAnimations();

    // Mark as loaded
    AppState.isLoaded = true;

    // Hide loading screen after everything is ready
    setTimeout(() => {
        hideLoadingScreen();
        console.log('✅ Villa Bali - Ready!');
    }, 2500);
}

function init3DScene() {
    const heroContainer = document.getElementById('hero-canvas');

    if (!heroContainer) {
        console.error('Hero container not found');
        return;
    }

    // Initialize Three.js scene
    initScene(heroContainer);

    // Create default villa
    createVilla(AppState.currentVilla);
    addVillaToScene(AppState.currentVilla);

    // Initialize interactions
    initControlsInteraction();
    addHotspotsToScene(AppState.currentVilla);

    // Start animation loop
    startAnimation();

    // Enhanced animation loop
    function enhancedAnimate() {
        requestAnimationFrame(enhancedAnimate);

        const time = performance.now() * 0.001;

        // Animate hotspots
        if (typeof animateHotspots === 'function') {
            animateHotspots(time);
        }

        // Update controls
        if (typeof updateControls === 'function') {
            updateControls();
        }

        // Render scene
        renderer.render(scene, camera);
    }

    enhancedAnimate();

    // Add villa card hover listeners
    initVillaCard3DHover();
}

function initVillaCard3DHover() {
    const villaCards = document.querySelectorAll('.villa-card');

    villaCards.forEach(card => {
        const villaId = card.dataset.villa;
        if (!villaId) return;

        card.addEventListener('mouseenter', () => {
            // Change to this villa in 3D scene
            if (AppState.currentVilla !== villaId) {
                AppState.currentVilla = villaId;

                // Create villa if not exists
                if (!villaModels[villaId]) {
                    createVilla(villaId);
                }

                // Switch villa in scene
                addVillaToScene(villaId);
                addHotspotsToScene(villaId);
            }
        });
    });
}

// Handle visibility change (pause 3D when not visible)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden - could pause animation
        console.log('⏸️ Page hidden - pausing 3D');
    } else {
        // Page is visible - resume animation
        console.log('▶️ Page visible - resuming 3D');
    }
});

// Handle page resize
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Trigger Three.js resize
        if (typeof onWindowResize === 'function') {
            onWindowResize();
        }
    }, 250);
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (typeof disposeScene === 'function') {
        disposeScene();
    }
});

// Utility: Preload images
function preloadImages(urls) {
    urls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Initialize app when script loads
initApp();

// Export for debugging
window.AppState = AppState;
window.reloadVilla = (villaId) => {
    AppState.currentVilla = villaId;
    createVilla(villaId);
    addVillaToScene(villaId);
    addHotspotsToScene(villaId);
};
