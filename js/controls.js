/**
 * Controls & Interactions
 * Handles user interactions with 3D scene
 */

let raycaster;
let mouse;
let hoveredObject = null;
let clickableObjects = [];
let interactionEnabled = true;

// Hotspot configuration
const hotspots = {
    serenity: [
        { id: 'pool', position: { x: -4, y: 1, z: 0 }, label: 'Private Pool' },
        { id: 'living', position: { x: 2, y: 2, z: 3 }, label: 'Living Area' },
        { id: 'garden', position: { x: 6, y: 1, z: 4 }, label: 'Zen Garden' }
    ],
    harmony: [
        { id: 'pool', position: { x: -4, y: 1, z: 0 }, label: 'Infinity Pool' },
        { id: 'rooftop', position: { x: 0, y: 6, z: 0 }, label: 'Rooftop Terrace' },
        { id: 'gym', position: { x: 6, y: 1.5, z: -2 }, label: 'Private Gym' }
    ],
    tranquility: [
        { id: 'view', position: { x: -3, y: 2, z: 3 }, label: 'Sunset View' },
        { id: 'terrace', position: { x: 6, y: 1, z: 3 }, label: 'Garden Terrace' }
    ],
    elegance: [
        { id: 'rooftop', position: { x: 0, y: 6, z: 0 }, label: 'Rooftop Pool' },
        { id: 'cinema', position: { x: -4, y: 2, z: -2 }, label: 'Cinema Room' },
        { id: 'cellar', position: { x: 5, y: 1, z: 2 }, label: 'Wine Cellar' }
    ],
    bliss: [
        { id: 'forest', position: { x: 8, y: 3, z: -4 }, label: 'Forest View' },
        { id: 'yoga', position: { x: 7, y: 1, z: 3 }, label: 'Yoga Deck' },
        { id: 'spa', position: { x: -5, y: 1, z: 3 }, label: 'Spa Room' }
    ],
    zen: [
        { id: 'pond', position: { x: 8, y: 0.5, z: -5 }, label: 'Koi Pond' },
        { id: 'zen', position: { x: 6, y: 1, z: 4 }, label: 'Zen Garden' },
        { id: 'tea', position: { x: 3, y: 2, z: -3 }, label: 'Tea Space' }
    ]
};

function initControlsInteraction() {
    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();

    // Setup event listeners
    const container = document.getElementById('hero-canvas');
    if (container) {
        container.addEventListener('mousemove', onMouseMove);
        container.addEventListener('click', onMouseClick);
        container.addEventListener('touchstart', onTouchStart, { passive: false });
    }

    // Create hotspot markers
    createHotspotMarkers();
}

function createHotspotMarkers() {
    // Hotspot markers will be created when a villa is loaded
}

function addHotspotsToScene(villaType) {
    // Remove existing hotspots
    const existingHotspots = scene.children.filter(child => child.userData.isHotspot);
    existingHotspots.forEach(hotspot => scene.remove(hotspot));

    const villaHotspots = hotspots[villaType];
    if (!villaHotspots) return;

    clickableObjects = [];

    villaHotspots.forEach(hotspot => {
        const marker = createHotspotMarker(hotspot);
        marker.position.set(hotspot.position.x, hotspot.position.y, hotspot.position.z);
        marker.userData.isHotspot = true;
        marker.userData.hotspotData = hotspot;
        scene.add(marker);
        clickableObjects.push(marker);
    });
}

function createHotspotMarker(hotspot) {
    const marker = new THREE.Group();

    // Pulsing ring
    const ringGeometry = new THREE.RingGeometry(0.4, 0.6, 32);
    const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0xffd700,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.userData.isRing = true;
    marker.add(ring);

    // Center dot
    const dotGeometry = new THREE.CircleGeometry(0.2, 16);
    const dotMaterial = new THREE.MeshBasicMaterial({
        color: 0xffd700,
        transparent: true,
        opacity: 1
    });
    const dot = new THREE.Mesh(dotGeometry, dotMaterial);
    dot.position.z = 0.01;
    marker.add(dot);

    // Point light for glow
    const light = new THREE.PointLight(0xffd700, 0.5, 3);
    marker.add(light);

    return marker;
}

function onMouseMove(event) {
    if (!interactionEnabled) return;

    const container = document.getElementById('hero-canvas');
    if (!container) return;

    // Calculate mouse position in normalized device coordinates
    const rect = container.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    // Raycast
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(clickableObjects, true);

    // Update cursor
    container.style.cursor = intersects.length > 0 ? 'pointer' : 'grab';

    // Handle hover
    if (intersects.length > 0) {
        const object = intersects[0].object;
        let hotspotMarker = object;

        // Find parent hotspot marker
        while (hotspotMarker.parent && !hotspotMarker.userData.isHotspot) {
            hotspotMarker = hotspotMarker.parent;
        }

        if (hotspotMarker.userData.isHotspot && hotspotMarker !== hoveredObject) {
            // Exit previous hover
            if (hoveredObject) {
                exitHotspotHover(hoveredObject);
            }
            // Enter new hover
            enterHotspotHover(hotspotMarker);
            hoveredObject = hotspotMarker;
        }

        // Show tooltip
        if (hotspotMarker.userData.isHotspot) {
            showHotspotTooltip(hotspotMarker.userData.hotspotData, event.clientX, event.clientY);
        }
    } else {
        // Hide tooltip
        hideHotspotTooltip();

        // Exit hover
        if (hoveredObject) {
            exitHotspotHover(hoveredObject);
            hoveredObject = null;
        }
    }
}

function onMouseClick(event) {
    if (!interactionEnabled) return;

    const container = document.getElementById('hero-canvas');
    if (!container) return;

    const rect = container.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(clickableObjects, true);

    if (intersects.length > 0) {
        const object = intersects[0].object;
        let hotspotMarker = object;

        while (hotspotMarker.parent && !hotspotMarker.userData.isHotspot) {
            hotspotMarker = hotspotMarker.parent;
        }

        if (hotspotMarker.userData.isHotspot) {
            onHotspotClick(hotspotMarker.userData.hotspotData);
        }
    }
}

function onTouchStart(event) {
    if (!interactionEnabled || event.touches.length !== 1) return;

    const touch = event.touches[0];
    onMouseClick({
        clientX: touch.clientX,
        clientY: touch.clientY
    });
}

function enterHotspotHover(marker) {
    // Scale up animation
    const scale = 1.3;
    marker.scale.set(scale, scale, scale);

    // Change ring color
    marker.children.forEach(child => {
        if (child.userData.isRing) {
            child.material.color.setHex(0xffffff);
            child.material.opacity = 1;
        }
    });
}

function exitHotspotHover(marker) {
    // Scale down animation
    marker.scale.set(1, 1, 1);

    // Reset ring color
    marker.children.forEach(child => {
        if (child.userData.isRing) {
            child.material.color.setHex(0xffd700);
            child.material.opacity = 0.8;
        }
    });
}

function onHotspotClick(hotspotData) {
    // Show info panel or navigate to details
    showHotspotInfo(hotspotData);
}

let tooltipElement = null;

function showHotspotTooltip(hotspotData, x, y) {
    if (!tooltipElement) {
        tooltipElement = document.createElement('div');
        tooltipElement.className = 'hotspot-tooltip';
        tooltipElement.style.cssText = `
            position: fixed;
            padding: 8px 16px;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            border-radius: 4px;
            font-size: 14px;
            pointer-events: none;
            z-index: 100;
            transform: translate(-50%, -100%);
            margin-top: -10px;
            opacity: 0;
            transition: opacity 0.2s ease;
        `;
        document.body.appendChild(tooltipElement);
    }

    tooltipElement.textContent = hotspotData.label;
    tooltipElement.style.left = x + 'px';
    tooltipElement.style.top = y + 'px';
    tooltipElement.style.opacity = '1';
}

function hideHotspotTooltip() {
    if (tooltipElement) {
        tooltipElement.style.opacity = '0';
    }
}

function showHotspotInfo(hotspotData) {
    // Could expand to show more info
    console.log('Hotspot clicked:', hotspotData);
}

function disableInteraction() {
    interactionEnabled = false;
}

function enableInteraction() {
    interactionEnabled = true;
}

// Animate hotspots (pulsing effect)
function animateHotspots(time) {
    clickableObjects.forEach((marker, index) => {
        if (marker.userData.isHotspot) {
            const pulse = 1 + Math.sin(time * 2 + index) * 0.1;
            const ring = marker.children.find(c => c.userData.isRing);
            if (ring && hoveredObject !== marker) {
                ring.scale.set(pulse, pulse, 1);
                ring.material.opacity = 0.6 + Math.sin(time * 2 + index) * 0.2;
            }
        }
    });
}

// Export functions
window.initControlsInteraction = initControlsInteraction;
window.addHotspotsToScene = addHotspotsToScene;
window.animateHotspots = animateHotspots;
window.disableInteraction = disableInteraction;
window.enableInteraction = enableInteraction;
