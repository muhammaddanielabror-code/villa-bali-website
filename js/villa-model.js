/**
 * Villa Model
 * Creates 3D villa models using Three.js primitives
 */

let villaModels = {};
let currentVilla = null;

// Color palettes for different villa styles
const villaPalettes = {
    serenity: {
        wall: 0xf5f0e8,
        roof: 0x8b4513,
        pool: 0x40e0d0,
        wood: 0xdeb887,
        vegetation: 0x228b22
    },
    harmony: {
        wall: 0xffffff,
        roof: 0x2f4f4f,
        pool: 0x00ced1,
        wood: 0x8b7355,
        vegetation: 0x2e8b57
    },
    tranquility: {
        wall: 0xfaebd7,
        roof: 0xd2691e,
        pool: 0x48d1cc,
        wood: 0xbc8f8f,
        vegetation: 0x3cb371
    },
    elegance: {
        wall: 0xfafafa,
        roof: 0x1a1a1a,
        pool: 0x00bfff,
        wood: 0x4a4a4a,
        vegetation: 0x1e5631
    },
    bliss: {
        wall: 0xf5f5dc,
        roof: 0x556b2f,
        pool: 0x20b2aa,
        wood: 0xa0522d,
        vegetation: 0x006400
    },
    zen: {
        wall: 0xf0f0f0,
        roof: 0x696969,
        pool: 0x87ceeb,
        wood: 0x808080,
        vegetation: 0x2e8b57
    }
};

function createVilla(villaType) {
    const palette = villaPalettes[villaType] || villaPalettes.serenity;
    const villa = new THREE.Group();
    villa.userData.type = villaType;

    // Create main building
    const building = createBuilding(palette);
    villa.add(building);

    // Create pool based on villa type
    const pool = createPool(palette, villaType);
    villa.add(pool);

    // Create garden/landscaping
    const garden = createGarden(palette, villaType);
    villa.add(garden);

    // Create outdoor structures
    const structures = createOutdoorStructures(palette, villaType);
    villa.add(structures);

    // Create decorative elements
    const decorations = createDecorations(palette, villaType);
    villa.add(decorations);

    villaModels[villaType] = villa;
    return villa;
}

function createBuilding(palette) {
    const building = new THREE.Group();

    // Main structure
    const mainGeometry = new THREE.BoxGeometry(8, 4, 6);
    const mainMaterial = new THREE.MeshStandardMaterial({
        color: palette.wall,
        roughness: 0.7,
        metalness: 0.1
    });
    const main = new THREE.Mesh(mainGeometry, mainMaterial);
    main.position.y = 2;
    main.castShadow = true;
    main.receiveShadow = true;
    building.add(main);

    // Roof - traditional style
    const roofGeometry = new THREE.ConeGeometry(6, 3, 4);
    const roofMaterial = new THREE.MeshStandardMaterial({
        color: palette.roof,
        roughness: 0.8
    });
    const roof = new THREE.Mesh(roofGeometry, roofMaterial);
    roof.position.y = 5.5;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    building.add(roof);

    // Wing building
    const wingGeometry = new THREE.BoxGeometry(4, 3, 5);
    const wingMaterial = new THREE.MeshStandardMaterial({
        color: palette.wall,
        roughness: 0.7,
        metalness: 0.1
    });
    const wing = new THREE.Mesh(wingGeometry, wingMaterial);
    wing.position.set(5, 1.5, 0);
    wing.castShadow = true;
    wing.receiveShadow = true;
    building.add(wing);

    // Wing roof
    const wingRoofGeometry = new THREE.ConeGeometry(3.5, 2, 4);
    const wingRoof = new THREE.Mesh(wingRoofGeometry, roofMaterial);
    wingRoof.position.set(5, 4, 0);
    wingRoof.rotation.y = Math.PI / 4;
    wingRoof.castShadow = true;
    building.add(wingRoof);

    // Windows
    const windowMaterial = new THREE.MeshStandardMaterial({
        color: 0x87ceeb,
        roughness: 0.1,
        metalness: 0.9
    });

    for (let i = 0; i < 3; i++) {
        const windowGeometry = new THREE.BoxGeometry(0.1, 1.5, 1);
        const windowMesh = new THREE.Mesh(windowGeometry, windowMaterial);
        windowMesh.position.set(4.01, 2.5, -1.5 + i * 1.5);
        building.add(windowMesh);
    }

    // Door
    const doorGeometry = new THREE.BoxGeometry(0.1, 2.5, 1.5);
    const doorMaterial = new THREE.MeshStandardMaterial({
        color: palette.wood,
        roughness: 0.6
    });
    const door = new THREE.Mesh(doorGeometry, doorMaterial);
    door.position.set(4.01, 1.25, 0);
    building.add(door);

    return building;
}

function createPool(palette, villaType) {
    const pool = new THREE.Group();

    // Pool shape varies by villa type
    let poolWidth = 6;
    let poolDepth = 4;
    let poolHeight = 0.3;

    if (villaType === 'harmony') {
        poolWidth = 8;
        poolDepth = 5;
    } else if (villaType === 'tranquility') {
        poolWidth = 5;
        poolDepth = 3;
    }

    // Pool basin
    const poolGeometry = new THREE.BoxGeometry(poolWidth, poolHeight, poolDepth);
    const poolMaterial = new THREE.MeshStandardMaterial({
        color: palette.pool,
        roughness: 0.2,
        metalness: 0.3,
        transparent: true,
        opacity: 0.8
    });
    const poolMesh = new THREE.Mesh(poolGeometry, poolMaterial);
    poolMesh.position.set(-4, 0.15, 0);
    poolMesh.receiveShadow = true;
    pool.add(poolMesh);

    // Pool edge
    const edgeMaterial = new THREE.MeshStandardMaterial({
        color: 0xd4a574,
        roughness: 0.9
    });

    // Pool deck
    const deckGeometry = new THREE.BoxGeometry(poolWidth + 1, 0.15, poolDepth + 1);
    const deck = new THREE.Mesh(deckGeometry, edgeMaterial);
    deck.position.set(-4, 0.05, 0);
    deck.receiveShadow = true;
    pool.add(deck);

    // Pool loungers
    for (let i = 0; i < 2; i++) {
        const lounger = createPoolLounger(palette.wood);
        lounger.position.set(-4 + (i === 0 ? -2 : 2), 0.2, 2.5);
        lounger.rotation.y = Math.PI;
        pool.add(lounger);
    }

    return pool;
}

function createPoolLounger(color) {
    const lounger = new THREE.Group();

    // Frame
    const frameGeometry = new THREE.BoxGeometry(0.8, 0.15, 2);
    const frameMaterial = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.7
    });
    const frame = new THREE.Mesh(frameGeometry, frameMaterial);
    frame.castShadow = true;
    lounger.add(frame);

    // Cushion
    const cushionGeometry = new THREE.BoxGeometry(0.7, 0.1, 1.8);
    const cushionMaterial = new THREE.MeshStandardMaterial({
        color: 0xf5f5f5,
        roughness: 0.9
    });
    const cushion = new THREE.Mesh(cushionGeometry, cushionMaterial);
    cushion.position.y = 0.12;
    lounger.add(cushion);

    return lounger;
}

function createGarden(palette, villaType) {
    const garden = new THREE.Group();

    // Create trees
    const treeCount = 8 + Math.floor(Math.random() * 4);
    for (let i = 0; i < treeCount; i++) {
        const angle = (i / treeCount) * Math.PI * 2;
        const distance = 10 + Math.random() * 5;
        const tree = createTree(palette.vegetation);
        tree.position.set(
            Math.cos(angle) * distance,
            0,
            Math.sin(angle) * distance
        );
        tree.scale.setScalar(0.8 + Math.random() * 0.5);
        garden.add(tree);
    }

    // Create bushes
    for (let i = 0; i < 10; i++) {
        const bush = createBush(palette.vegetation);
        bush.position.set(
            (Math.random() - 0.5) * 25,
            0,
            (Math.random() - 0.5) * 25
        );
        bush.scale.setScalar(0.5 + Math.random() * 0.5);
        garden.add(bush);
    }

    // Grass patches
    for (let i = 0; i < 5; i++) {
        const grassGeometry = new THREE.CircleGeometry(2 + Math.random() * 2, 8);
        const grassMaterial = new THREE.MeshStandardMaterial({
            color: new THREE.Color().setHSL(0.28, 0.5 + Math.random() * 0.2, 0.35),
            roughness: 0.95
        });
        const grass = new THREE.Mesh(grassGeometry, grassMaterial);
        grass.rotation.x = -Math.PI / 2;
        grass.position.set(
            (Math.random() - 0.5) * 20,
            0.01,
            (Math.random() - 0.5) * 20
        );
        grass.receiveShadow = true;
        garden.add(grass);
    }

    return garden;
}

function createTree(leafColor) {
    const tree = new THREE.Group();

    // Trunk
    const trunkGeometry = new THREE.CylinderGeometry(0.2, 0.3, 3, 8);
    const trunkMaterial = new THREE.MeshStandardMaterial({
        color: 0x8b4513,
        roughness: 0.9
    });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.y = 1.5;
    trunk.castShadow = true;
    tree.add(trunk);

    // Foliage layers
    const foliageMaterial = new THREE.MeshStandardMaterial({
        color: leafColor,
        roughness: 0.9
    });

    for (let i = 0; i < 3; i++) {
        const foliageGeometry = new THREE.SphereGeometry(1.5 - i * 0.3, 8, 8);
        const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
        foliage.position.y = 3.5 + i * 0.8;
        foliage.castShadow = true;
        tree.add(foliage);
    }

    return tree;
}

function createBush(color) {
    const bush = new THREE.Group();
    const bushMaterial = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.9
    });

    for (let i = 0; i < 3; i++) {
        const sphereGeometry = new THREE.SphereGeometry(0.5 + Math.random() * 0.3, 6, 6);
        const sphere = new THREE.Mesh(sphereGeometry, bushMaterial);
        sphere.position.set(
            (Math.random() - 0.5) * 0.8,
            0.4,
            (Math.random() - 0.5) * 0.8
        );
        sphere.castShadow = true;
        bush.add(sphere);
    }

    return bush;
}

function createOutdoorStructures(palette, villaType) {
    const structures = new THREE.Group();

    // Gazebo / Pavilion
    const gazebo = createGazebo(palette.wood);
    gazebo.position.set(6, 0, 4);
    gazebo.scale.setScalar(0.8);
    structures.add(gazebo);

    // Path to villa
    for (let i = 0; i < 5; i++) {
        const stoneGeometry = new THREE.BoxGeometry(0.8, 0.1, 0.8);
        const stoneMaterial = new THREE.MeshStandardMaterial({
            color: 0x888888,
            roughness: 0.9
        });
        const stone = new THREE.Mesh(stoneGeometry, stoneMaterial);
        stone.position.set(-2 - i * 1.2, 0.05, 0);
        stone.rotation.y = Math.random() * 0.3;
        stone.receiveShadow = true;
        structures.add(stone);
    }

    // Lanterns
    for (let i = 0; i < 4; i++) {
        const lantern = createLantern();
        const angle = (i / 4) * Math.PI * 2;
        lantern.position.set(
            Math.cos(angle) * 8,
            0,
            Math.sin(angle) * 8
        );
        structures.add(lantern);
    }

    return structures;
}

function createGazebo(woodColor) {
    const gazebo = new THREE.Group();

    // Platform
    const platformGeometry = new THREE.CylinderGeometry(2, 2, 0.3, 8);
    const platformMaterial = new THREE.MeshStandardMaterial({
        color: woodColor,
        roughness: 0.8
    });
    const platform = new THREE.Mesh(platformGeometry, platformMaterial);
    platform.position.y = 0.15;
    platform.receiveShadow = true;
    gazebo.add(platform);

    // Pillars
    for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const pillarGeometry = new THREE.CylinderGeometry(0.1, 0.12, 2.5, 6);
        const pillarMaterial = new THREE.MeshStandardMaterial({
            color: woodColor,
            roughness: 0.8
        });
        const pillar = new THREE.Mesh(pillarGeometry, pillarMaterial);
        pillar.position.set(
            Math.cos(angle) * 1.7,
            1.55,
            Math.sin(angle) * 1.7
        );
        pillar.castShadow = true;
        gazebo.add(pillar);
    }

    // Roof
    const roofGeometry = new THREE.ConeGeometry(2.5, 1.5, 6);
    const roofMaterial = new THREE.MeshStandardMaterial({
        color: 0x654321,
        roughness: 0.8
    });
    const roof = new THREE.Mesh(roofGeometry, roofMaterial);
    roof.position.y = 3.3;
    roof.rotation.y = Math.PI / 6;
    roof.castShadow = true;
    gazebo.add(roof);

    return gazebo;
}

function createLantern() {
    const lantern = new THREE.Group();

    // Post
    const postGeometry = new THREE.CylinderGeometry(0.05, 0.05, 1.5, 6);
    const postMaterial = new THREE.MeshStandardMaterial({
        color: 0x2f2f2f,
        roughness: 0.7
    });
    const post = new THREE.Mesh(postGeometry, postMaterial);
    post.position.y = 0.75;
    lantern.add(post);

    // Light housing
    const housingGeometry = new THREE.BoxGeometry(0.3, 0.4, 0.3);
    const housingMaterial = new THREE.MeshStandardMaterial({
        color: 0x333333,
        roughness: 0.5,
        metalness: 0.5
    });
    const housing = new THREE.Mesh(housingGeometry, housingMaterial);
    housing.position.y = 1.7;
    lantern.add(housing);

    // Light
    const lightGeometry = new THREE.BoxGeometry(0.2, 0.3, 0.2);
    const lightMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffaa,
        emissive: 0xffaa00,
        emissiveIntensity: 0.5
    });
    const light = new THREE.Mesh(lightGeometry, lightMaterial);
    light.position.y = 1.7;
    lantern.add(light);

    // Point light
    const pointLight = new THREE.PointLight(0xffaa00, 0.3, 5);
    pointLight.position.y = 1.7;
    lantern.add(pointLight);

    return lantern;
}

function createDecorations(palette, villaType) {
    const decorations = new THREE.Group();

    // Decorative rocks / boulders
    for (let i = 0; i < 6; i++) {
        const rockGeometry = new THREE.DodecahedronGeometry(0.3 + Math.random() * 0.3, 0);
        const rockMaterial = new THREE.MeshStandardMaterial({
            color: 0x888888,
            roughness: 0.9
        });
        const rock = new THREE.Mesh(rockGeometry, rockMaterial);
        rock.position.set(
            (Math.random() - 0.5) * 20,
            0.2,
            (Math.random() - 0.5) * 20
        );
        rock.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );
        rock.castShadow = true;
        decorations.add(rock);
    }

    // Small pond (for some villas)
    if (villaType === 'zen' || villaType === 'bliss') {
        const pondGeometry = new THREE.CircleGeometry(2, 16);
        const pondMaterial = new THREE.MeshStandardMaterial({
            color: 0x4a90a4,
            roughness: 0.3,
            metalness: 0.2
        });
        const pond = new THREE.Mesh(pondGeometry, pondMaterial);
        pond.rotation.x = -Math.PI / 2;
        pond.position.set(8, 0.05, -5);
        decorations.add(pond);

        // Lily pads
        for (let i = 0; i < 3; i++) {
            const lilyGeometry = new THREE.CircleGeometry(0.3, 8);
            const lilyMaterial = new THREE.MeshStandardMaterial({
                color: 0x228b22,
                roughness: 0.9,
                side: THREE.DoubleSide
            });
            const lily = new THREE.Mesh(lilyGeometry, lilyMaterial);
            lily.rotation.x = -Math.PI / 2;
            lily.position.set(
                8 + (Math.random() - 0.5) * 2,
                0.1,
                -5 + (Math.random() - 0.5) * 2
            );
            decorations.add(lily);
        }
    }

    return decorations;
}

function addVillaToScene(villaType) {
    if (!scene) {
        console.error('Scene not initialized');
        return;
    }

    // Remove current villa
    if (currentVilla) {
        scene.remove(currentVilla);
    }

    // Create new villa
    let villa = villaModels[villaType];
    if (!villa) {
        villa = createVilla(villaType);
    }

    villa.position.set(0, 0, 0);
    scene.add(villa);
    currentVilla = villa;

    // Animate camera to focus on villa
    animateCameraToVilla();
}

function animateCameraToVilla() {
    if (!controls) return;

    const targetPosition = new THREE.Vector3(15, 10, 15);
    const targetLookAt = new THREE.Vector3(0, 2, 0);

    // Disable auto-rotate during animation
    controls.autoRotate = false;

    // Simple animation
    const startPosition = camera.position.clone();
    const startTarget = controls.target.clone();
    const duration = 1500;
    const startTime = Date.now();

    function animateStep() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutCubic(progress);

        camera.position.lerpVectors(startPosition, targetPosition, eased);
        controls.target.lerpVectors(startTarget, targetLookAt, eased);

        if (progress < 1) {
            requestAnimationFrame(animateStep);
        } else {
            controls.autoRotate = true;
        }
    }

    animateStep();
}

function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

function resetCamera() {
    if (!controls) return;

    const targetPosition = new THREE.Vector3(25, 20, 25);
    const targetLookAt = new THREE.Vector3(0, 0, 0);
    const duration = 1000;
    const startTime = Date.now();
    const startPosition = camera.position.clone();
    const startTarget = controls.target.clone();

    function animateStep() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutCubic(progress);

        camera.position.lerpVectors(startPosition, targetPosition, eased);
        controls.target.lerpVectors(startTarget, targetLookAt, eased);

        if (progress < 1) {
            requestAnimationFrame(animateStep);
        }
    }

    animateStep();
}

// Export functions
window.createVilla = createVilla;
window.addVillaToScene = addVillaToScene;
window.resetCamera = resetCamera;
window.villaModels = villaModels;
