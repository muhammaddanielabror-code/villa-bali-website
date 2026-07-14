/**
 * Scene Setup
 * Three.js scene, camera, renderer, and lighting
 */

let scene, camera, renderer, controls;
let animationId;
let isInitialized = false;

function initScene(container) {
    if (isInitialized) return;

    // Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87CEEB); // Sky blue
    scene.fog = new THREE.Fog(0x87CEEB, 50, 200);

    // Camera
    camera = new THREE.PerspectiveCamera(
        60,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    camera.position.set(20, 15, 20);

    // Renderer
    renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Controls
    initControls();

    // Lighting
    setupLighting();

    // Environment
    createEnvironment();

    // Handle resize
    window.addEventListener('resize', onWindowResize);

    isInitialized = true;
}

function initControls() {
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 10;
    controls.maxDistance = 50;
    controls.maxPolarAngle = Math.PI / 2.1; // Don't go below ground
    controls.target.set(0, 0, 0);
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.5;
}

function setupLighting() {
    // Ambient light for base illumination
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    // Main directional light (sun)
    const sunLight = new THREE.DirectionalLight(0xfff5e6, 1.2);
    sunLight.position.set(30, 50, 30);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 150;
    sunLight.shadow.camera.left = -50;
    sunLight.shadow.camera.right = 50;
    sunLight.shadow.camera.top = 50;
    sunLight.shadow.camera.bottom = -50;
    sunLight.shadow.bias = -0.0001;
    scene.add(sunLight);

    // Fill light from opposite side
    const fillLight = new THREE.DirectionalLight(0x88ccff, 0.3);
    fillLight.position.set(-20, 30, -20);
    scene.add(fillLight);

    // Hemisphere light for sky/ground color
    const hemiLight = new THREE.HemisphereLight(0x87CEEB, 0x3d5c3d, 0.4);
    scene.add(hemiLight);

    // Warm accent light
    const warmLight = new THREE.PointLight(0xffd700, 0.5, 30);
    warmLight.position.set(5, 8, 5);
    scene.add(warmLight);
}

function createEnvironment() {
    // Ground plane with grass-like color
    const groundGeometry = new THREE.PlaneGeometry(200, 200);
    const groundMaterial = new THREE.MeshStandardMaterial({
        color: 0x4a7c3f,
        roughness: 0.9,
        metalness: 0.0
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Add some terrain variation with smaller planes
    for (let i = 0; i < 5; i++) {
        const terrainGeometry = new THREE.PlaneGeometry(20, 20);
        const terrainMaterial = new THREE.MeshStandardMaterial({
            color: new THREE.Color().setHSL(0.25 + Math.random() * 0.1, 0.6, 0.3 + Math.random() * 0.2),
            roughness: 0.95
        });
        const terrain = new THREE.Mesh(terrainGeometry, terrainMaterial);
        terrain.rotation.x = -Math.PI / 2;
        terrain.position.set(
            (Math.random() - 0.5) * 100,
            0.01,
            (Math.random() - 0.5) * 100
        );
        terrain.receiveShadow = true;
        scene.add(terrain);
    }

    // Sky gradient (simple sphere)
    const skyGeometry = new THREE.SphereGeometry(150, 32, 32);
    const skyMaterial = new THREE.MeshBasicMaterial({
        color: 0x87CEEB,
        side: THREE.BackSide
    });
    const sky = new THREE.Mesh(skyGeometry, skyMaterial);
    scene.add(sky);

    // Add clouds
    createClouds();

    // Add distant mountains
    createMountains();
}

function createClouds() {
    const cloudGroup = new THREE.Group();

    for (let i = 0; i < 8; i++) {
        const cloud = createCloud();
        cloud.position.set(
            (Math.random() - 0.5) * 150,
            30 + Math.random() * 20,
            (Math.random() - 0.5) * 150
        );
        cloud.scale.setScalar(2 + Math.random() * 2);
        cloudGroup.add(cloud);
    }

    scene.add(cloudGroup);
}

function createCloud() {
    const cloud = new THREE.Group();
    const cloudMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.9,
        roughness: 1
    });

    // Create cloud from multiple spheres
    const sphereCount = 4 + Math.floor(Math.random() * 3);
    for (let i = 0; i < sphereCount; i++) {
        const radius = 2 + Math.random() * 2;
        const geometry = new THREE.SphereGeometry(radius, 8, 8);
        const sphere = new THREE.Mesh(geometry, cloudMaterial);
        sphere.position.set(
            (Math.random() - 0.5) * 6,
            (Math.random() - 0.5) * 2,
            (Math.random() - 0.5) * 4
        );
        sphere.castShadow = true;
        cloud.add(sphere);
    }

    return cloud;
}

function createMountains() {
    const mountainMaterial = new THREE.MeshStandardMaterial({
        color: 0x2d5016,
        roughness: 0.9
    });

    for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const distance = 80 + Math.random() * 30;
        const height = 15 + Math.random() * 25;

        const mountainGeometry = new THREE.ConeGeometry(
            15 + Math.random() * 10,
            height,
            6
        );
        const mountain = new THREE.Mesh(mountainGeometry, mountainMaterial);
        mountain.position.set(
            Math.cos(angle) * distance,
            height / 2 - 5,
            Math.sin(angle) * distance
        );
        mountain.castShadow = true;
        scene.add(mountain);
    }
}

function onWindowResize() {
    const container = document.getElementById('hero-canvas');
    if (!container) return;

    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
}

function animate() {
    animationId = requestAnimationFrame(animate);

    if (controls) {
        controls.update();
    }

    // Animate clouds slowly
    scene.children.forEach(child => {
        if (child.type === 'Group') {
            child.children.forEach(c => {
                if (c.type === 'Group' && c.children.length > 1) {
                    // Cloud animation
                    child.position.x += 0.01;
                    if (child.position.x > 80) {
                        child.position.x = -80;
                    }
                }
            });
        }
    });

    renderer.render(scene, camera);
}

function startAnimation() {
    if (!isInitialized) {
        console.error('Scene not initialized');
        return;
    }
    animate();
}

function stopAnimation() {
    if (animationId) {
        cancelAnimationFrame(animationId);
    }
}

function disposeScene() {
    stopAnimation();

    // Dispose geometries and materials
    scene.traverse(object => {
        if (object.geometry) {
            object.geometry.dispose();
        }
        if (object.material) {
            if (Array.isArray(object.material)) {
                object.material.forEach(m => m.dispose());
            } else {
                object.material.dispose();
            }
        }
    });

    if (renderer) {
        renderer.dispose();
    }

    window.removeEventListener('resize', onWindowResize);
    isInitialized = false;
}

// Export functions
window.initScene = initScene;
window.startAnimation = startAnimation;
window.stopAnimation = stopAnimation;
window.disposeScene = disposeScene;
window.getScene = () => scene;
window.getCamera = () => camera;
window.getRenderer = () => renderer;
window.getControls = () => controls;
