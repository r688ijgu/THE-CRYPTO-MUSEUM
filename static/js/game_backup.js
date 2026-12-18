
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

// ==========================================
// THE CRYPTO MUSEUM - FIRST PERSON WORLD
// ==========================================

const startButton = document.getElementById("startButton");

let scene, camera, renderer;
let keys = {};
let isPlaying = false;
let yaw = 0;
let pitch = 0;

const clock = new THREE.Clock();

const ROOM_NAMES = [
    "ANCIENT CHAMBER",
    "SECRET LETTERS GALLERY",
    "MATRIX LAB",
    "LEGACY VAULT",
    "MODERN ENCRYPTION LAB",
    "KEY CHAMBER",
    "DIGITAL DNA CHAMBER"
];

const ROOM_INFO = [
    "CAESAR CIPHER",
    "PLAYFAIR CIPHER",
    "HILL CIPHER",
    "DES ENCRYPTION",
    "AES ENCRYPTION",
    "RSA ENCRYPTION",
    "SHA-256 HASHING"
];

const ROOM_SPACING = 18;
const ROOM_WIDTH = 16;
const ROOM_HEIGHT = 7;
const ROOM_DEPTH = 16;

let currentRoom = 0;
let terminal;
let infoPanel;
let hud;
let doorMeshes = [];

// ==========================================
// MATERIALS
// ==========================================

const materials = {
    floor: new THREE.MeshStandardMaterial({
        color: 0x171b22,
        roughness: 0.7
    }),

    wall: new THREE.MeshStandardMaterial({
        color: 0x252b35,
        roughness: 0.8
    }),

    ceiling: new THREE.MeshStandardMaterial({
        color: 0x10151d,
        roughness: 0.9
    }),

    gold: new THREE.MeshStandardMaterial({
        color: 0xd6b46a,
        metalness: 0.75,
        roughness: 0.25
    }),

    cyan: new THREE.MeshStandardMaterial({
        color: 0x39dff5,
        emissive: 0x087b91,
        emissiveIntensity: 1.5
    }),

    door: new THREE.MeshStandardMaterial({
        color: 0x795b2d,
        metalness: 0.8,
        roughness: 0.3
    })
};

// ==========================================
// START GAME
// ==========================================

startButton.addEventListener("click", startGame);

function startGame() {
    document.querySelector(".intro-screen").style.display = "none";

    createGameInterface();
    createWorld();
    createPlayer();
    createLighting();

    renderer.render(scene, camera);

    isPlaying = true;

    document.body.requestPointerLock();

    animate();
}

// ==========================================
// GAME INTERFACE
// ==========================================

function createGameInterface() {

    const gameUI = document.createElement("div");

    gameUI.id = "gameUI";

    gameUI.innerHTML = `
        <div id="gameHUD">
            <div class="hud-top">
                <div>
                    <small>LOCATION</small>
                    <strong id="roomName">ANCIENT CHAMBER</strong>
                </div>

                <div class="hud-stats">
                    <span>ARTIFACTS</span>
                    <strong id="artifactCount">0 / 7</strong>
                </div>
            </div>

            <div class="crosshair">+</div>

            <div class="interaction-hint" id="interactionHint">
                WASD MOVE &nbsp; | &nbsp; MOUSE LOOK
                <br>
                SHIFT RUN &nbsp; | &nbsp; E INTERACT
            </div>
        </div>

        <div id="infoPanel" class="hidden">
            <div class="panel-content">
                <button id="closePanel">✕</button>
                <p class="panel-label">CLASSIFIED ARCHIVE</p>
                <h2 id="panelTitle">ANCIENT CHAMBER</h2>
                <h3 id="panelAlgorithm">CAESAR CIPHER</h3>
                <p id="panelDescription"></p>
                <div class="panel-note">
                    CRYPTOGRAPHIC KNOWLEDGE ARCHIVE
                </div>
            </div>
        </div>

        <div id="gameMessage"></div>
    `;

    document.body.appendChild(gameUI);

    hud = document.getElementById("roomName");
    infoPanel = document.getElementById("infoPanel");

    document.getElementById("closePanel").addEventListener("click", () => {
        infoPanel.classList.add("hidden");
        document.body.requestPointerLock();
    });

    const style = document.createElement("style");

    style.textContent = `
        #gameUI {
            position: fixed;
            inset: 0;
            z-index: 20;
            color: white;
            font-family: Arial, sans-serif;
            pointer-events: none;
        }

        #gameHUD {
            position: absolute;
            inset: 0;
        }

        .hud-top {
            display: flex;
            justify-content: space-between;
            padding: 28px 35px;
            background: linear-gradient(#000a, transparent);
        }

        .hud-top small, .hud-stats span {
            display: block;
            color: #75dff0;
            font-size: 10px;
            letter-spacing: 3px;
            margin-bottom: 8px;
        }

        .hud-top strong {
            font-size: 16px;
            letter-spacing: 2px;
            color: #f2d28c;
        }

        .hud-stats {
            text-align: right;
        }

        .crosshair {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            color: #e5c77d;
            font-size: 25px;
            text-shadow: 0 0 10px #e5c77d;
        }

        .interaction-hint {
            position: absolute;
            bottom: 30px;
            width: 100%;
            text-align: center;
            color: #c3d2dc;
            font-size: 11px;
            line-height: 2;
            letter-spacing: 2px;
        }

        #infoPanel {
            pointer-events: auto;
            position: absolute;
            inset: 0;
            background: #02060ee8;
            display: grid;
            place-items: center;
            padding: 20px;
        }

        #infoPanel.hidden {
            display: none;
        }

        .panel-content {
            position: relative;
            width: min(550px, 95%);
            padding: 45px;
            background: #101a26;
            border: 1px solid #c9a65e;
            box-shadow: 0 0 60px #c9a65e25;
        }

        #closePanel {
            position: absolute;
            top: 15px;
            right: 20px;
            background: none;
            color: white;
            border: none;
            font-size: 22px;
            cursor: pointer;
        }

        .panel-label {
            color: #6deaff;
            font-size: 10px;
            letter-spacing: 3px;
        }

        .panel-content h2 {
            color: #f1d28c;
            margin: 22px 0;
            font-size: 26px;
        }

        .panel-content h3 {
            color: #6deaff;
            font-size: 15px;
            margin-bottom: 20px;
        }

        .panel-content p {
            line-height: 1.8;
        }

        .panel-note {
            margin-top: 30px;
            padding-top: 18px;
            border-top: 1px solid #ffffff25;
            color: #9baabb;
            font-size: 10px;
            letter-spacing: 2px;
        }

        #gameMessage {
            position: absolute;
            bottom: 100px;
            left: 50%;
            transform: translateX(-50%);
            color: #f1d28c;
            font-size: 12px;
            letter-spacing: 2px;
        }

        canvas {
            display: block;
        }
    `;

    document.head.appendChild(style);
}

// ==========================================
// CREATE WORLD
// ==========================================

function createWorld() {

    scene = new THREE.Scene();

    scene.background = new THREE.Color(0x080d15);
    scene.fog = new THREE.Fog(0x080d15, 15, 65);

    renderer = new THREE.WebGLRenderer({
        antialias: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    document.body.appendChild(renderer.domElement);

    // Seven enclosed rooms arranged along the Z axis
    for (let i = 0; i < 7; i++) {
        buildRoom(i);
    }

    createCorridors();
}

// ==========================================
// BUILD ONE ROOM
// ==========================================

function buildRoom(index) {

    const centerZ = -index * ROOM_SPACING;
    const w = ROOM_WIDTH;
    const h = ROOM_HEIGHT;
    const d = ROOM_DEPTH;

    const floor = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.4, d),
        materials.floor
    );

    floor.position.set(0, -0.2, centerZ);
    floor.receiveShadow = true;
    scene.add(floor);

    const ceiling = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.4, d),
        materials.ceiling
    );

    ceiling.position.set(0, h, centerZ);
    scene.add(ceiling);

    // Side walls
    addWall(w / 2, h / 2, centerZ, 0.4, h, d);
    addWall(-w / 2, h / 2, centerZ, 0.4, h, d);

    // Back wall
    if (index > 0) {
        addDoorWall(centerZ + d / 2, false, index - 1);
    } else {
        addWall(0, h / 2, centerZ + d / 2, w, h, 0.4);
    }

    // Front wall
    if (index < 6) {
        addDoorWall(centerZ - d / 2, true, index);
    } else {
        addWall(0, h / 2, centerZ - d / 2, w, h, 0.4);
    }

    addRoomDecorations(index, centerZ);
    addTerminal(index, centerZ);

    
}

function addWall(x, y, z, width, height, depth) {

    const wall = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, depth),
        materials.wall
    );

    wall.position.set(x, y, z);
    wall.castShadow = true;
    wall.receiveShadow = true;

    scene.add(wall);
}

// ==========================================
// DOOR WALLS
// ==========================================

function addDoorWall(z, isFront, roomIndex) {

    const openingWidth = 4;
    const wallThickness = 0.4;
    const sideWidth = (ROOM_WIDTH - openingWidth) / 2;

    addWall(
        -(openingWidth / 2 + sideWidth / 2),
        ROOM_HEIGHT / 2,
        z,
        sideWidth,
        ROOM_HEIGHT,
        wallThickness
    );

    addWall(
        openingWidth / 2 + sideWidth / 2,
        ROOM_HEIGHT / 2,
        z,
        sideWidth,
        ROOM_HEIGHT,
        wallThickness
    );

    addWall(
        0,
        ROOM_HEIGHT - 0.8,
        z,
        openingWidth,
        0.8,
        wallThickness
    );

    const door = new THREE.Mesh(
        new THREE.BoxGeometry(openingWidth, 5.8, 0.3),
        materials.door
    );

    door.position.set(0, 2.9, z);

    scene.add(door);

    doorMeshes.push({
        mesh: door,
        room: roomIndex,
        isFront,
        open: false
    });
}

// ==========================================
// CORRIDORS
// ==========================================

function createCorridors() {

    for (let i = 0; i < 6; i++) {

        const z = -i * ROOM_SPACING - ROOM_DEPTH / 2 - 1;

        const floor = new THREE.Mesh(
            new THREE.BoxGeometry(4, 0.4, 2),
            materials.floor
        );

        floor.position.set(0, -0.2, z);
        scene.add(floor);
    }
}

// ==========================================
// ROOM DECORATIONS
// ==========================================

function addRoomDecorations(index, centerZ) {

    // Gold vertical columns
    for (const x of [-6.8, 6.8]) {

        for (const zOffset of [-5, 5]) {

            const column = new THREE.Mesh(
                new THREE.BoxGeometry(0.55, 5.8, 0.55),
                materials.gold
            );

            column.position.set(
                x,
                2.9,
                centerZ + zOffset
            );

            scene.add(column);
        }
    }

    // Ceiling lights
    for (const x of [-4, 0, 4]) {

        const light = new THREE.PointLight(
            index % 2 === 0 ? 0xe4bd70 : 0x47dff5,
            20,
            13
        );

        light.position.set(x, 5.8, centerZ);
        scene.add(light);
    }

    // Wall information sign
    const plaque = new THREE.Mesh(
        new THREE.BoxGeometry(5, 1.8, 0.15),
        new THREE.MeshStandardMaterial({
            color: 0x111e2b,
            metalness: 0.6,
            roughness: 0.4
        })
    );

    plaque.position.set(0, 3.5, centerZ + 7.65);
    scene.add(plaque);

    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 256;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#111e2b";
    ctx.fillRect(0, 0, 1024, 256);

    ctx.fillStyle = "#e7c77e";
    ctx.font = "bold 65px Arial";
    ctx.textAlign = "center";
    ctx.fillText(ROOM_NAMES[index], 512, 105);

    ctx.fillStyle = "#6deaff";
    ctx.font = "36px Arial";
    ctx.fillText(ROOM_INFO[index], 512, 180);

    const texture = new THREE.CanvasTexture(canvas);

    const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(4.8, 1.2),
        new THREE.MeshBasicMaterial({
            map: texture
        })
    );

    sign.position.set(0, 3.5, centerZ + 7.55);
    sign.rotation.y = Math.PI;
    scene.add(sign);
}

// ==========================================
// TERMINALS
// ==========================================

function addTerminal(index, centerZ) {

    const pedestal = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 1.3, 1.8),
        materials.wall
    );

    pedestal.position.set(0, 0.65, centerZ - 1);
    scene.add(pedestal);

    const screen = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 0.8, 0.12),
        materials.cyan
    );

    screen.position.set(0, 1.8, centerZ - 1);
    scene.add(screen);

    const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.75, 0.07, 12, 48),
        materials.gold
    );

    ring.position.set(0, 2.6, centerZ - 1);
    ring.rotation.x = Math.PI / 2;

    scene.add(ring);

    if (index === 0) {
        terminal = new THREE.Vector3(0, 1.5, centerZ - 1);
    }
}

// ==========================================
// PLAYER
// ==========================================

function createPlayer() {

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    camera.position.set(0, 1.7, 5);
    camera.rotation.order = "YXZ";

    scene.add(camera);

    document.addEventListener("keydown", event => {
        keys[event.code] = true;

        if (event.code === "KeyE") {
            interact();
        }
    });

    document.addEventListener("keyup", event => {
        keys[event.code] = false;
    });

    document.addEventListener("mousemove", event => {

        if (document.pointerLockElement !== document.body) return;

        yaw -= event.movementX * 0.002;
        pitch -= event.movementY * 0.002;

        pitch = THREE.MathUtils.clamp(
            pitch,
            -Math.PI / 2.2,
            Math.PI / 2.2
        );

        camera.rotation.set(pitch, yaw, 0);
    });

    document.addEventListener("pointerlockchange", () => {

        if (document.pointerLockElement !== document.body) {
            showMessage("CLICK TO RESUME");
        }
    });

    document.addEventListener("click", () => {

        if (
            isPlaying &&
            !infoPanel.classList.contains("hidden") === false &&
            document.pointerLockElement !== document.body
        ) {
            document.body.requestPointerLock();
        }
    });
}

// ==========================================
// LIGHTING
// ==========================================

function createLighting() {

    const ambient = new THREE.AmbientLight(
        0xffffff,
        0.65
    );

    scene.add(ambient);

    const mainLight = new THREE.DirectionalLight(
        0xffe1a5,
        2
    );

    mainLight.position.set(5, 10, 5);
    mainLight.castShadow = true;

    scene.add(mainLight);
}

// ==========================================
// INTERACTION
// ==========================================

function interact() {

    if (document.pointerLockElement !== document.body) return;

    const distance = camera.position.distanceTo(terminal);

    if (distance < 4) {

        showRoomInformation(0);

        document.exitPointerLock();
    } else {

        showMessage("MOVE CLOSER TO THE TERMINAL");
    }
}

function showRoomInformation(index) {

    document.getElementById("panelTitle").textContent =
        ROOM_NAMES[index];

    document.getElementById("panelAlgorithm").textContent =
        ROOM_INFO[index];

    document.getElementById("panelDescription").textContent =
        "Welcome to the first chamber. This room introduces the " +
        "historical cryptographic algorithm. Study its mechanism, " +
        "understand the transformation, and prepare to solve " +
        "the chamber challenge.";

    infoPanel.classList.remove("hidden");
}

// ==========================================
// MESSAGES
// ==========================================

function showMessage(message) {

    const element = document.getElementById("gameMessage");

    if (!element) return;

    element.textContent = message;

    setTimeout(() => {
        element.textContent = "";
    }, 2500);
}

// ==========================================
// MOVEMENT
// ==========================================

function updateMovement(delta) {

    if (document.pointerLockElement !== document.body) return;

    const speed = keys["ShiftLeft"] ? 8 : 4;

    const forward = new THREE.Vector3(
        -Math.sin(yaw),
        0,
        -Math.cos(yaw)
    );

    const right = new THREE.Vector3(
        Math.cos(yaw),
        0,
        -Math.sin(yaw)
    );

    const movement = new THREE.Vector3();

    if (keys["KeyW"]) movement.add(forward);
    if (keys["KeyS"]) movement.sub(forward);
    if (keys["KeyD"]) movement.add(right);
    if (keys["KeyA"]) movement.sub(right);

    if (movement.lengthSq() > 0) {

        movement.normalize();
        movement.multiplyScalar(speed * delta);

        const nextPosition = camera.position.clone().add(movement);

        // Keep the player inside the current chamber for now
        const centerZ = -currentRoom * ROOM_SPACING;

        const minX = -7.2;
        const maxX = 7.2;

        const minZ = centerZ - 7.2;
        const maxZ = centerZ + 7.2;

        nextPosition.x = THREE.MathUtils.clamp(
            nextPosition.x,
            minX,
            maxX
        );

        nextPosition.z = THREE.MathUtils.clamp(
            nextPosition.z,
            minZ,
            maxZ
        );

        camera.position.x = nextPosition.x;
        camera.position.z = nextPosition.z;
    }
}

// ==========================================
// ANIMATION LOOP
// ==========================================

function animate() {

    if (!isPlaying) return;

    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);

    updateMovement(delta);

    renderer.render(scene, camera);
}

// ==========================================
// RESIZE
// ==========================================

window.addEventListener("resize", () => {

    if (!renderer || !camera) return;

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});
