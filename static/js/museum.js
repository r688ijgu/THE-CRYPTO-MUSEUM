
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

// ============================================================
 //THE CRYPTO MUSEUM - ESCAPE THROUGH TIME
 //BLACK LUXURY EDITION | FIRST PERSON | 7 CHAMBERS
// FINAL SCENE: THE CRYPTO MASTER ARCHIVE
// ============================================================
// ==================== ARABIC MUSEUM VOICE GUIDE ====================

let guideVoice = null;

function loadGuideVoice() {
    if (!("speechSynthesis" in window)) {
        console.warn("Speech Synthesis is not supported.");
        return;
    }

    const voices = window.speechSynthesis.getVoices();

    // Prefer Egyptian Arabic voices
    guideVoice =
        voices.find(voice => voice.lang.toLowerCase() === "ar-eg") ||
        voices.find(voice => voice.lang.toLowerCase().startsWith("ar"));

    // Prefer voices with commonly feminine names when available
    const femaleNames = [
        "hoda", "salma", "zeina", "laila",
        "amira", "fatima", "female"
    ];

    const arabicVoices = voices.filter(voice =>
        voice.lang.toLowerCase().startsWith("ar")
    );

    const femaleVoice = arabicVoices.find(voice =>
        femaleNames.some(name =>
            voice.name.toLowerCase().includes(name)
        )
    );

    if (femaleVoice) {
        guideVoice = femaleVoice;
    }

    console.log(
        "Museum guide voice:",
        guideVoice ? guideVoice.name : "No Arabic voice found"
    );
}

// Load available voices
loadGuideVoice();

if ("speechSynthesis" in window) {
    window.speechSynthesis.addEventListener(
        "voiceschanged",
        loadGuideVoice
    );
}
// ================= VOICE GUIDE CONTROL =================

let guideEnabled = true;
// Speak Arabic guide narration
function speakGuide(text) {
    if (!guideEnabled) return;

    if (!("speechSynthesis" in window)) {
        console.warn("Your browser does not support voice narration.");
        return;
    }
    window.testArabicGuide = function () {
    const testText = "أهلاً بيكي في متحف التشفير. أنا مرشدتك الصوتية، وهشرحلك أسرار التشفير.";

    const voices = window.speechSynthesis.getVoices();

    console.log("Available voices:", voices.map(v => ({
        name: v.name,
        lang: v.lang
    })));

    speakGuide(testText);
};

    // Stop the previous narration
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = "ar-EG";
    utterance.rate = 0.88;
    utterance.pitch = 1.08;
    utterance.volume = 1;

    if (guideVoice) {
        utterance.voice = guideVoice;
    }

    window.speechSynthesis.speak(utterance);
}

// Stop the guide
function stopGuide() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
}
// ==================== SCENE ====================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080b12);
scene.fog = new THREE.Fog(0x080b12, 32, 100);

const camera = new THREE.PerspectiveCamera(
    75, window.innerWidth / window.innerHeight, 0.1, 180
);
camera.position.set(0, 1.7, 7);
camera.rotation.order = "YXZ";

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance"
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.domElement.id = "museumCanvas";
renderer.domElement.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;z-index:0;";
document.body.appendChild(renderer.domElement);

// ==================== LUXURY COLOR PALETTE ====================

const PALETTE = {
    black: 0x080b12,
    obsidian: 0x0d1119,
    wall: 0x151c27,
    wallLight: 0x1b2634,
    floor: 0x242c37,
    gold: 0xcaa45e,
    brightGold: 0xe8c47e,
    darkGold: 0x594322,
    cyan: 0x37d7e9,
    ivory: 0xe9e2d2
};

// ==================== LIGHTING ====================

scene.add(new THREE.HemisphereLight(0x8993a8, 0x08090d, 0.55));

const mainLight = new THREE.DirectionalLight(0xffe4b0, 1.15);
mainLight.position.set(5, 15, 8);
mainLight.castShadow = true;
mainLight.shadow.mapSize.set(2048, 2048);
scene.add(mainLight);

const fillLight = new THREE.DirectionalLight(0x64718d, 0.32);
fillLight.position.set(-8, 8, -8);
scene.add(fillLight);

// ==================== ROOM DATA ====================

const rooms = [
    {
        name: "ANCIENT CHAMBER",
        cipher: "CAESAR CIPHER",
        color: 0xc99c4c,
        hex: "#c99c4c",
        background: 0x0b0d12,
        description: "THE ART OF ANCIENT SECRET MESSAGES"
    },
    {
        name: "SECRET LETTERS GALLERY",
        cipher: "PLAYFAIR CIPHER",
        color: 0x36c5bd,
        hex: "#36c5bd",
        background: 0x0b1115,
        description: "HIDE YOUR MESSAGE IN LETTER PAIRS"
    },
    {
        name: "MATRIX CHAMBER",
        cipher: "HILL CIPHER",
        color: 0x9870e8,
        hex: "#9870e8",
        background: 0x100d18,
        description: "CRYPTOGRAPHY THROUGH LINEAR ALGEBRA"
    },
    {
        name: "LEGACY VAULT",
        cipher: "DES ENCRYPTION",
        color: 0xc77a4c,
        hex: "#c77a4c",
        background: 0x15100d,
        description: "THE CLASSIC DATA ENCRYPTION STANDARD"
    },
    {
        name: "MODERN LAB",
        cipher: "AES ENCRYPTION",
        color: 0x38d59a,
        hex: "#38d59a",
        background: 0x0b1411,
        description: "THE MODERN STANDARD OF SYMMETRIC ENCRYPTION"
    },
    {
        name: "KEY CHAMBER",
        cipher: "RSA ENCRYPTION",
        color: 0x5d9dff,
        hex: "#5d9dff",
        background: 0x0b111b,
        description: "THE POWER OF PUBLIC AND PRIVATE KEYS"
    },
    {
        name: "DIGITAL DNA",
        cipher: "SHA-256 HASHING",
        color: 0xc178ff,
        hex: "#c178ff",
        background: 0x120d18,
        description: "THE ONE-WAY WORLD OF DIGITAL FINGERPRINTS"
    }
];
// ================= ARABIC MUSEUM AUDIO GUIDE =================

const roomAudioLessons = [
    // 1. CAESAR CIPHER
    "أهلاً بيكي في غرفة قيصر. خوارزمية قيصر من أقدم طرق التشفير. فكرتها بسيطة: بنحرك كل حرف في الرسالة عدد ثابت من الخطوات داخل الأبجدية. مثلاً لو الإزاحة ثلاثة، حرف A بيتحول إلى D. ولفك التشفير بنرجع للخلف بنفس عدد الخطوات. الطريقة دي سهلة، لكنها مش آمنة حالياً.",

    // 2. PLAYFAIR CIPHER
    "أهلاً بيكي في غرفة بلايفير. هنا بنتعلم تشفير الحروف في أزواج بدل ما نشفر كل حرف لوحده. بنستخدم مربع خمسة في خمسة، وبنحدد مكان كل حرفين ونطبق قواعد الصف أو العمود أو المستطيل. وده بيخلي تحليل الرسائل أصعب من بعض الطرق القديمة.",

    // 3. HILL CIPHER
    "أهلاً بيكي في غرفة هيل. الخوارزمية دي مميزة لأنها بتستخدم الرياضيات والمصفوفات. بنحول الحروف لأرقام، وبعد كده بنضرب متجه الحروف في مصفوفة المفتاح، ونحسب الناتج باستخدام باقي القسمة على ستة وعشرين. وفك التشفير محتاج المصفوفة العكسية باستخدام الحساب بترديد ستة وعشرين.",

    // 4. DES
    "أهلاً بيكي في غرفة دي إي إس. دي إي إس اختصار لمعيار تشفير البيانات. دي خوارزمية تشفير متماثل، يعني بنستخدم نفس المفتاح للتشفير وفك التشفير. بتعالج البيانات في كتل حجمها أربعة وستين بت، وبتستخدم ست عشرة جولة من العمليات. لكنها قديمة ومبقاش استخدامها آمناً للأنظمة الحديثة.",

    // 5. AES
    "أهلاً بيكي في معمل إيه إي إس. دي من أشهر خوارزميات التشفير المتماثل الحديثة. بتستخدم مفتاح واحد للتشفير وفك التشفير، وبتتعامل مع كتل حجمها مية وتمانية وعشرين بت. أما طول المفتاح فممكن يكون مية وتمانية وعشرين أو مية واتنين وتسعين أو ميتين وستة وخمسين بت. وبتستخدم في حماية البيانات في تطبيقات كتير.",

    // 6. RSA
    "أهلاً بيكي في غرفة آر إس إيه. هنا عندنا نوع مختلف اسمه التشفير غير المتماثل. بنستخدم مفتاحين: مفتاح عام ممكن نشاركه مع الناس، ومفتاح خاص لازم نحافظ عليه. أمان الخوارزمية بيعتمد على صعوبة تحليل حاصل ضرب أعداد أولية كبيرة. وبتستخدم كمان في التوقيعات الرقمية.",

    // 7. SHA-256
    "أهلاً بيكي في غرفة إس إتش إيه تو فيفتي سكس. دي مش خوارزمية تشفير، دي دالة تجزئة. بتاخد أي رسالة وتحولها لبصمة رقمية طولها ميتين وستة وخمسين بت. أهم فرق إنها في اتجاه واحد، يعني مش بنستخدمها لفك التشفير واسترجاع الرسالة الأصلية."
];

// ==================== ALGORITHM HISTORY AND LESSONS ====================

const roomLessons = [
    {
        subtitle: "A CLASSICAL SUBSTITUTION CIPHER FROM ANCIENT ROME",
        sections: [
            {
                heading: "HISTORY",
                lines: [
                    "The Caesar cipher is named after Julius Caesar, who used it to protect military messages.",
                    "It is one of the best-known examples of a substitution cipher."
                ]
            },
            {
                heading: "HOW IT WORKS",
                lines: [
                    "Every plaintext letter is shifted by a fixed number of positions.",
                    "Encryption: E(x) = (x + k) mod 26.",
                    "Decryption: D(x) = (x - k) mod 26."
                ]
            },
            {
                heading: "EXAMPLE AND SECURITY",
                lines: [
                    "With a shift of 3: HELLO becomes KHOOR.",
                    "It is easy to understand but weak against brute force and frequency analysis.",
                    "It is useful for learning the foundations of substitution."
                ]
            }
        ]
    },
    {
        subtitle: "A DIGRAPH SUBSTITUTION CIPHER USING A 5 BY 5 KEY SQUARE",
        sections: [
            {
                heading: "HISTORY",
                lines: [
                    "The Playfair cipher was invented by Charles Wheatstone in the 19th century.",
                    "It was promoted by Lord Playfair and used for military communication."
                ]
            },
            {
                heading: "HOW IT WORKS",
                lines: [
                    "Build a 5 by 5 square from a keyword, combining I and J.",
                    "Split the plaintext into pairs of letters.",
                    "Same row: move right. Same column: move down. Rectangle: swap columns."
                ]
            },
            {
                heading: "EXAMPLE AND SECURITY",
                lines: [
                    "The keyword MONARCHY creates the cipher square.",
                    "The message is encrypted two letters at a time.",
                    "It hides single-letter frequencies better than simple substitution, but is not secure today."
                ]
            }
        ]
    },
    {
        subtitle: "A HILL CIPHER BASED ON LINEAR ALGEBRA",
        sections: [
            {
                heading: "HISTORY",
                lines: [
                    "The Hill cipher was invented by mathematician Lester S. Hill in 1929.",
                    "It applies concepts from matrices and modular arithmetic to cryptography."
                ]
            },
            {
                heading: "HOW IT WORKS",
                lines: [
                    "Convert letters into numbers: A = 0 through Z = 25.",
                    "Group letters into vectors and multiply by a key matrix.",
                    "Encryption: C = K × P mod 26."
                ]
            },
            {
                heading: "EXAMPLE AND SECURITY",
                lines: [
                    "A 2 by 2 key matrix transforms pairs of plaintext letters.",
                    "The key matrix must have an inverse modulo 26 for decryption.",
                    "It demonstrates mathematical encryption but is vulnerable to known-plaintext attacks."
                ]
            }
        ]
    },
    {
        subtitle: "THE DATA ENCRYPTION STANDARD",
        sections: [
            {
                heading: "HISTORY",
                lines: [
                    "DES was developed from IBM's Lucifer cipher and standardized in the 1970s.",
                    "It became an influential standard for commercial data encryption."
                ]
            },
            {
                heading: "HOW IT WORKS",
                lines: [
                    "DES is a symmetric block cipher with a 64-bit block size.",
                    "It uses a 56-bit effective key and a Feistel network.",
                    "The data passes through 16 rounds of processing."
                ]
            },
            {
                heading: "SECURITY AND LEGACY",
                lines: [
                    "Each round combines expansion, key mixing, substitution and permutation.",
                    "Its short key makes DES vulnerable to brute-force attacks.",
                    "AES replaced DES for modern security requirements."
                ]
            }
        ]
    },
    {
        subtitle: "THE ADVANCED ENCRYPTION STANDARD",
        sections: [
            {
                heading: "HISTORY",
                lines: [
                    "AES was selected by NIST in 2001 after an international competition.",
                    "The Rijndael algorithm, designed by Joan Daemen and Vincent Rijmen, was selected."
                ]
            },
            {
                heading: "HOW IT WORKS",
                lines: [
                    "AES is a symmetric block cipher with a 128-bit block size.",
                    "It supports 128-bit, 192-bit and 256-bit keys.",
                    "AES-128 uses 10 rounds: SubBytes, ShiftRows, MixColumns and AddRoundKey."
                ]
            },
            {
                heading: "SECURITY AND USES",
                lines: [
                    "AES-192 uses 12 rounds and AES-256 uses 14 rounds.",
                    "It is widely used to protect files, networks and stored information.",
                    "It is considered secure when correctly implemented and configured."
                ]
            }
        ]
    },
    {
        subtitle: "PUBLIC-KEY CRYPTOGRAPHY AND MATHEMATICAL KEYS",
        sections: [
            {
                heading: "HISTORY",
                lines: [
                    "RSA was introduced in 1977 by Rivest, Shamir and Adleman.",
                    "It became one of the best-known public-key cryptosystems."
                ]
            },
            {
                heading: "HOW IT WORKS",
                lines: [
                    "RSA uses a public key and a private key.",
                    "The keys are mathematically related through large prime numbers.",
                    "Encryption and decryption use modular exponentiation."
                ]
            },
            {
                heading: "SECURITY AND USES",
                lines: [
                    "RSA security relies on the difficulty of factoring large integers.",
                    "It is used in digital signatures and key establishment systems.",
                    "Real deployments require large keys and secure padding schemes."
                ]
            }
        ]
    },
    {
        subtitle: "A ONE-WAY CRYPTOGRAPHIC HASH FUNCTION",
        sections: [
            {
                heading: "HISTORY",
                lines: [
                    "SHA-256 belongs to the SHA-2 family, published by NIST in 2001.",
                    "It is designed to produce a 256-bit message digest."
                ]
            },
            {
                heading: "HOW IT WORKS",
                lines: [
                    "The input is padded and divided into 512-bit message blocks.",
                    "Each block updates an internal state through 64 processing rounds.",
                    "The final output is a 256-bit hash value."
                ]
            },
            {
                heading: "SECURITY AND USES",
                lines: [
                    "A hash function is not encryption and cannot be decrypted.",
                    "A small input change should produce a very different digest.",
                    "SHA-256 is used for integrity checks, digital signatures and security systems."
                ]
            }
        ]
    }
];

// ==================== GAME STATE ====================

let currentRoom = -1;
let roomMode = "lobby";

const lobbyGroup = new THREE.Group();
let activeRoomGroup = null;

let yaw = 0;
let pitch = 0;
let pointerLocked = false;
let canMove = false;
let transitionBusy = false;
let challengeOpen = false;
let roomUnlocked = false;
let introStarted = false;
let archiveActive = false;
let checkingAnswer = false;

let keys = {};
let artifactCount = 0;
let challengeConsole = null;
let exitPortal = null;
let lobbyOrb = null;
let archiveGroup = null;
let archivePanels = [];
let archiveStartTime = 0;
let messageTimeout = null;

const clock = new THREE.Clock();
const raycaster = new THREE.Raycaster();
const screenCenter = new THREE.Vector2(0, 0);

// ==================== MATERIAL HELPERS ====================

function makeMaterial(color, metalness = 0.3, roughness = 0.5) {
    return new THREE.MeshStandardMaterial({
        color,
        metalness,
        roughness
    });
}

const materials = {
    dark: makeMaterial(PALETTE.obsidian, 0.75, 0.25),
    gold: makeMaterial(PALETTE.gold, 0.92, 0.2),
    darkGold: makeMaterial(PALETTE.darkGold, 0.88, 0.28),
    glass: new THREE.MeshPhysicalMaterial({
        color: 0x18212e,
        metalness: 0.65,
        roughness: 0.12,
        transparent: true,
        opacity: 0.38,
        transmission: 0.3,
        side: THREE.DoubleSide
    })
};

function addBox(parent, x, y, z, w, h, d, material) {
    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        material
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
}

function addCylinder(
    parent, x, y, z, radius, height, material, segments = 32
) {
    const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, height, segments),
        material
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
}

function addRing(parent, x, y, z, radius, tube, material) {
    const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(radius, tube, 16, 64),
        material
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
}

function addLight(parent, color, intensity, x, y, z, distance = 30) {
    const light = new THREE.PointLight(color, intensity, distance);
    light.position.set(x, y, z);
    parent.add(light);
    return light;
}
// ================= GOLDEN LIGHT BEAMS =================

function addGoldenBeam(parent, x, y, z) {
    const geometry = new THREE.ConeGeometry(1.8, 8, 32, 1, true);

    const material = new THREE.MeshBasicMaterial({
        color: 0xffc96b,
        transparent: true,
        opacity: 0.09,
        side: THREE.DoubleSide,
        depthWrite: false
    });

    const beam = new THREE.Mesh(geometry, material);

    beam.position.set(x, y, z);
    beam.rotation.x = Math.PI;

    parent.add(beam);

    return beam;
}
// ================= FLOATING GOLDEN DUST =================

function addGoldenDust(parent, count = 120) {
    const geometry = new THREE.BufferGeometry();

    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 1] = Math.random() * 8 + 1;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

        phases[i] = Math.random() * Math.PI * 2;
        speeds[i] = 0.3 + Math.random() * 0.7;
    }

    geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
    );

    const material = new THREE.PointsMaterial({
        color: 0xffd477,
        size: 0.055,
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const dust = new THREE.Points(geometry, material);

    dust.userData.phases = phases;
    dust.userData.speeds = speeds;
    dust.userData.basePositions = positions.slice();

    parent.add(dust);

    parent.userData.goldenDust = dust;

    return dust;
}
// ================= GOLDEN PULSING LIGHTS =================

function addPulsingLight(parent, color, intensity, x, y, z, distance = 30) {
    const light = new THREE.PointLight(color, intensity, distance);

    light.position.set(x, y, z);
    parent.add(light);

    light.userData.baseIntensity = intensity;
    light.userData.pulseSpeed = 0.8 + Math.random() * 0.7;
    light.userData.pulseOffset = Math.random() * Math.PI * 2;

    pulsingLights.push(light);

    return light;
}

const pulsingLights = [];
// Reusable artifact position
const artifactWorldPosition = new THREE.Vector3();

// ==================== WALL TEXTURES ====================

function createTextTexture(title, subtitle, accent = "#caa45e") {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 512;

    const ctx = canvas.getContext("2d");

    const gradient = ctx.createLinearGradient(0, 0, 1024, 512);
    gradient.addColorStop(0, "#171d27");
    gradient.addColorStop(0.5, "#0d1119");
    gradient.addColorStop(1, "#080b12");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1024, 512);

    ctx.strokeStyle = "#594322";
    ctx.lineWidth = 18;
    ctx.strokeRect(10, 10, 1004, 492);

    ctx.strokeStyle = "#caa45e";
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, 968, 456);

    ctx.fillStyle = "#e8c47e";
    for (const x of [38, 986]) {
        for (const y of [38, 474]) {
            ctx.fillRect(x, y, 18, 18);
        }
    }

    ctx.textAlign = "center";
    ctx.shadowColor = "rgba(232,196,126,.5)";
    ctx.shadowBlur = 18;
    ctx.fillStyle = "#e8c47e";
    ctx.font = "bold 54px Georgia";
    ctx.fillText(title, 512, 190, 880);

    ctx.shadowBlur = 0;
    ctx.fillStyle = accent;
    ctx.font = "bold 29px Arial";

    const words = subtitle.split(" ");
    let line = "";
    let y = 275;

    for (const word of words) {
        const test = line + word + " ";

        if (ctx.measureText(test).width > 850) {
            ctx.fillText(line, 512, y);
            line = word + " ";
            y += 48;
        } else {
            line = test;
        }
    }

    if (line) ctx.fillText(line, 512, y);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}

// ==================== NORMAL WALL PANEL ====================

function addWallPanel(
    parent, x, y, z, title, subtitle, accent = "#caa45e", rotationY = 0
) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    group.rotation.y = rotationY;

    const frame = new THREE.Mesh(
        new THREE.BoxGeometry(7.35, 3.85, 0.25),
        makeMaterial(PALETTE.gold, 0.92, 0.2)
    );

    frame.position.z = -0.12;
    group.add(frame);

    const darkBacking = new THREE.Mesh(
        new THREE.PlaneGeometry(7.12, 3.62),
        new THREE.MeshBasicMaterial({ color: 0x080b12 })
    );
    darkBacking.position.z = 0.015;
    group.add(darkBacking);

    const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(7, 3.5),
        new THREE.MeshBasicMaterial({
            map: createTextTexture(title, subtitle, accent),
            side: THREE.DoubleSide
        })
    );
    panel.position.z = 0.035;
    group.add(panel);

    parent.add(group);
    return group;
}

// ==================== DETAILED EDUCATIONAL WALL PANELS ====================

function createEducationalTexture(title, subtitle, sections, accent) {
    const canvas = document.createElement("canvas");
    canvas.width = 1400;
    canvas.height = 1000;

    const ctx = canvas.getContext("2d");

    const bg = ctx.createLinearGradient(0, 0, 1400, 1000);
    bg.addColorStop(0, "#18202d");
    bg.addColorStop(0.5, "#0b111b");
    bg.addColorStop(1, "#070a10");

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1400, 1000);

    ctx.strokeStyle = "#8e6c36";
    ctx.lineWidth = 12;
    ctx.strokeRect(18, 18, 1364, 964);

    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(35, 35, 1330, 930);

    ctx.textAlign = "center";
    ctx.shadowColor = accent;
    ctx.shadowBlur = 18;
    ctx.fillStyle = accent;
    ctx.font = "bold 54px Georgia";
    ctx.fillText(title, 700, 112, 1240);

    ctx.shadowBlur = 0;
    ctx.fillStyle = "#d8e0eb";
    ctx.font = "25px Arial";
    ctx.fillText(subtitle, 700, 165, 1230);

    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(85, 205);
    ctx.lineTo(1315, 205);
    ctx.stroke();
    ctx.globalAlpha = 1;

    const top = 245;
    const gap = 18;
    const sectionHeight = Math.floor(
        (690 - gap * (sections.length - 1)) / sections.length
    );

    sections.forEach((section, index) => {
        const y = top + index * (sectionHeight + gap);

        ctx.fillStyle = "rgba(20, 30, 44, 0.92)";
        ctx.fillRect(75, y, 1250, sectionHeight);

        ctx.strokeStyle = "rgba(202,164,94,0.55)";
        ctx.lineWidth = 2;
        ctx.strokeRect(75, y, 1250, sectionHeight);

        ctx.fillStyle = accent;
        ctx.fillRect(75, y, 8, sectionHeight);

        ctx.textAlign = "left";
        ctx.fillStyle = accent;
        ctx.font = "bold 27px Arial";
        ctx.fillText(section.heading, 110, y + 42, 1160);

        ctx.fillStyle = "#e0e6ef";
        ctx.font = "22px Arial";

        let lineY = y + 80;
        const maxWidth = 1160;
        const lineHeight = 31;

        section.lines.forEach(text => {
            const words = text.split(" ");
            let line = "";

            for (const word of words) {
                const test = line ? `${line} ${word}` : word;

                if (ctx.measureText(test).width > maxWidth) {
                    ctx.fillText("• " + line, 115, lineY);
                    lineY += lineHeight;
                    line = word;
                } else {
                    line = test;
                }
            }

            if (line) {
                ctx.fillText("• " + line, 115, lineY);
                lineY += lineHeight;
            }
        });
    });

    ctx.textAlign = "center";
    ctx.fillStyle = "#d8bd83";
    ctx.font = "bold 23px Georgia";
    ctx.fillText(
        "THE CRYPTO MUSEUM  |  LEARN THE SCIENCE OF SECRETS",
        700,
        955
    );

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    return texture;
}

function addEducationalPanel(
    parent,
    x, y, z,
    title,
    subtitle,
    sections,
    accent,
    rotationY = 0
) {
    const group = new THREE.Group();

    group.position.set(x, y, z);
    group.rotation.y = rotationY;

    const width = 6.6;
    const height = 4.8;

    const frame = new THREE.Mesh(
        new THREE.BoxGeometry(width + 0.3, height + 0.3, 0.28),
        makeMaterial(PALETTE.darkGold, 0.9, 0.22)
    );
    frame.position.z = -0.12;
    group.add(frame);

    const innerFrame = new THREE.Mesh(
        new THREE.BoxGeometry(width + 0.12, height + 0.12, 0.12),
        makeMaterial(PALETTE.gold, 0.92, 0.18)
    );
    innerFrame.position.z = 0.015;
    group.add(innerFrame);

    const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(width, height),
        new THREE.MeshBasicMaterial({
            map: createEducationalTexture(
                title,
                subtitle,
                sections,
                accent
            ),
            side: THREE.DoubleSide
        })
    );

    panel.position.z = 0.09;
    group.add(panel);

    const glow = new THREE.PointLight(
        new THREE.Color(accent),
        12,
        5
    );
    glow.position.set(0, 0, 0.8);
    group.add(glow);

    parent.add(group);
    return group;
}

function addFloorGrid(parent, color) {
    const grid = new THREE.GridHelper(28, 28, color, 0x252b35);
    grid.position.y = 0.035;
    grid.material.transparent = true;
    grid.material.opacity = 0.18;
    parent.add(grid);
}

// ==================== USER INTERFACE ====================

function addStyles() {
    if (document.getElementById("cryptoMuseumStyles")) return;

    const style = document.createElement("style");
    style.id = "cryptoMuseumStyles";

    style.textContent = `
        #museumHUD {
            position:fixed;top:22px;left:22px;z-index:10;
            color:white;font-family:Arial,sans-serif;
            background:rgba(7,10,16,.9);
            border:1px solid rgba(202,164,94,.65);
            border-radius:5px;padding:15px 20px;
            min-width:230px;backdrop-filter:blur(12px);
            box-shadow:0 8px 35px rgba(0,0,0,.35);
            pointer-events:none;
        }
        .hud-title {
            color:#e8c47e;font-size:12px;
            letter-spacing:3px;margin-bottom:8px;
        }
        .hud-location {
            font-size:17px;font-weight:bold;margin-bottom:8px;
        }
        .hud-progress {color:#c5cbd5;font-size:12px;}
        #museumMessage {
            position:fixed;bottom:35px;left:50%;
            transform:translateX(-50%);z-index:15;
            background:rgba(5,8,14,.96);color:#eee5d5;
            border:1px solid rgba(202,164,94,.65);
            border-radius:4px;padding:14px 24px;
            font:14px Arial,sans-serif;text-align:center;
            max-width:90vw;line-height:1.6;
            pointer-events:none;
        }
        #transitionOverlay {
            position:fixed;inset:0;z-index:90;
            background:#000;opacity:0;pointer-events:none;
            transition:opacity 900ms ease;
        }
        #museumCrosshair {
            position:fixed;z-index:8;top:50%;left:50%;
            width:8px;height:8px;border:1px solid #e8c47e;
            border-radius:50%;transform:translate(-50%,-50%);
            pointer-events:none;
        }
        #challengeModal,#museumEnding {
            position:fixed;inset:0;z-index:100;display:none;
            align-items:center;justify-content:center;
            background:rgba(2,5,12,.96);
            backdrop-filter:blur(12px);
            font-family:Arial,sans-serif;color:white;
        }
        .challenge-card,.ending-card {
            box-sizing:border-box;width:min(650px,90vw);
            padding:38px;border:1px solid var(--room-color,#c99c4c);
            border-radius:5px;
            background:linear-gradient(145deg,#171c29,#090d15);
            box-shadow:0 0 60px rgba(202,164,94,.12);
            text-align:center;
        }
        .challenge-eyebrow {
            color:var(--room-color,#c99c4c);
            letter-spacing:4px;font-size:12px;margin-bottom:12px;
        }
        .challenge-card h2,.ending-card h1 {
            font-size:clamp(25px,4vw,38px);margin:10px 0 20px;
        }
        .challenge-question {
            color:#d5dbe5;line-height:1.8;
            font-size:16px;margin:20px 0;
        }
        .challenge-card input {
            box-sizing:border-box;width:100%;padding:16px;
            border-radius:4px;border:1px solid #8c7449;
            background:#0b101b;color:white;font-size:17px;
            text-align:center;outline:none;margin:12px 0;
        }
        .challenge-card input:focus {border-color:#e8c47e;}
        .challenge-button {
            width:100%;border:1px solid #e8c47e;
            border-radius:4px;padding:15px;color:#10131b;
            background:linear-gradient(110deg,#a77c39,#e8c47e);
            font-weight:bold;font-size:15px;cursor:pointer;margin-top:10px;
        }
        .challenge-button:disabled {opacity:.5;cursor:wait;}
        .challenge-hint {
            border:1px solid #594322;background:#111722;
            color:#c6b995;border-radius:4px;padding:12px;
            margin-top:16px;font-size:13px;line-height:1.6;
        }
        #challengeFeedback {
            min-height:25px;margin-top:14px;
            font-size:14px;line-height:1.6;
            white-space:pre-wrap;
        }
        #museumEnding .ending-card {border-color:#d7b66f;}
        .ending-score {
            font-size:24px;color:#e8c77e;margin:25px 0;
        }
        #cryptoIntroScreen {
            position:fixed;inset:0;z-index:9999;
            display:flex;align-items:center;justify-content:center;
            background:
                radial-gradient(ellipse at center,rgba(110,78,35,.25),transparent 60%),
                linear-gradient(135deg,#10131b,#05070c);
            opacity:1;transition:opacity 1s ease;
        }
        #cryptoIntroScreen button {
            padding:18px 45px;border:1px solid #e8c47e;
            background:linear-gradient(110deg,#9a7134,#e8c47e);
            color:#151515;font-weight:bold;letter-spacing:3px;
            cursor:pointer;font-size:15px;
        }
        #cryptoIntroScreen button:hover {
            background:#f0d08c;
            box-shadow:0 0 30px rgba(232,196,126,.4);
        }
        #museumArchiveHint {
            position:fixed;bottom:28px;left:50%;
            transform:translateX(-50%);z-index:30;
            color:#e8c47e;font:12px Arial,sans-serif;
            letter-spacing:3px;text-shadow:0 0 12px #caa45e;
            pointer-events:none;display:none;
        }
    `;

    document.head.appendChild(style);
}

function createInterface() {
    addStyles();

    const hud = document.createElement("div");
    hud.id = "museumHUD";
    document.body.appendChild(hud);

    const message = document.createElement("div");
    message.id = "museumMessage";
    message.textContent =
        "WASD: MOVE | MOUSE: LOOK | E: INTERACT | SHIFT: RUN";
    document.body.appendChild(message);

    const crosshair = document.createElement("div");
    crosshair.id = "museumCrosshair";
    document.body.appendChild(crosshair);

    const fade = document.createElement("div");
    fade.id = "transitionOverlay";
    document.body.appendChild(fade);

    const archiveHint = document.createElement("div");
    archiveHint.id = "museumArchiveHint";
    archiveHint.textContent = "THE CRYPTO MASTER ARCHIVE";
    document.body.appendChild(archiveHint);

    const challenge = document.createElement("div");
    challenge.id = "challengeModal";
    challenge.innerHTML = `
        <div class="challenge-card">
            <div class="challenge-eyebrow">CHAMBER CHALLENGE</div>
            <h2 id="challengeTitle"></h2>
            <div class="challenge-question" id="challengeQuestion"></div>
            <input id="challengeInput" autocomplete="off"
            spellcheck="false" placeholder="Enter your answer">
            <button class="challenge-button" id="challengeSubmit">
                SUBMIT ANSWER
            </button>
            <div id="challengeFeedback"></div>
            <div class="challenge-hint" id="challengeHint"></div>
        </div>
    `;
    document.body.appendChild(challenge);

    const ending = document.createElement("div");
    ending.id = "museumEnding";
    ending.innerHTML = `
        <div class="ending-card">
            <div class="challenge-eyebrow">MISSION COMPLETE</div>
            <h1>THE CRYPTO MASTER ARCHIVE</h1>
            <p class="challenge-question">
                You have unlocked the seven secrets of cryptography.
                The archive is now open.
            </p>
            <div class="ending-score">7 / 7 ARTIFACTS COLLECTED</div>
            <p>YOU HAVE MASTERED THE SEVEN SECRETS.</p>
        </div>
    `;
    document.body.appendChild(ending);
}

createInterface();

// ==================== INTRO ====================

function playMuseumStartSound() {
    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    const audio = new AudioContextClass();

    audio.resume().then(() => {
        const now = audio.currentTime;
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();

        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(523.25, now);
        oscillator.frequency.setValueAtTime(659.25, now + 0.3);
        oscillator.frequency.setValueAtTime(783.99, now + 0.6);

        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

        oscillator.connect(gain);
        gain.connect(audio.destination);

        oscillator.start(now);
        oscillator.stop(now + 1.5);

        setTimeout(() => audio.close(), 2000);
    });
}
// ================= VOICE GUIDE BUTTON =================

function createVoiceButton() {

    const voiceButton = document.createElement("button");

    voiceButton.id = "voiceGuideButton";
    voiceButton.innerHTML = "🔊 VOICE GUIDE: ON";

    voiceButton.style.position = "fixed";
    voiceButton.style.bottom = "25px";
    voiceButton.style.right = "25px";
    voiceButton.style.zIndex = "9999";
    voiceButton.style.padding = "13px 22px";
    voiceButton.style.background = "rgba(15, 12, 8, 0.9)";
    voiceButton.style.color = "#D4AF37";
    voiceButton.style.border = "1px solid #D4AF37";
    voiceButton.style.borderRadius = "30px";
    voiceButton.style.fontSize = "13px";
    voiceButton.style.fontWeight = "bold";
    voiceButton.style.letterSpacing = "1px";
    voiceButton.style.cursor = "pointer";
    voiceButton.style.boxShadow = "0 0 15px rgba(212,175,55,0.3)";

    voiceButton.addEventListener("click", () => {

        guideEnabled = !guideEnabled;

        if (!guideEnabled) {
            stopGuide();
            voiceButton.innerHTML = "🔇 VOICE GUIDE: OFF";
        } else {
            voiceButton.innerHTML = "🔊 VOICE GUIDE: ON";

            if (currentRoom >= 0 && roomAudioLessons[currentRoom]) {
                speakGuide(roomAudioLessons[currentRoom]);
            }
        }

    });

    document.body.appendChild(voiceButton);
}
function createIntro() {
    document.querySelectorAll(".intro-screen").forEach(el => el.remove());

    const oldIntro = document.getElementById("cryptoIntroScreen");
    if (oldIntro) oldIntro.remove();

    const intro = document.createElement("div");
    intro.id = "cryptoIntroScreen";

    intro.innerHTML = `
        <div style="text-align:center;max-width:750px;padding:35px;
                    color:white;font-family:Arial,sans-serif;">
            <div style="color:#e8c47e;letter-spacing:7px;
                        font-size:13px;margin-bottom:25px;">
                A JOURNEY THROUGH THE HISTORY OF SECRETS
            </div>
            <h1 style="font-size:clamp(38px,7vw,76px);line-height:1.1;
                       margin:0 0 20px;
                       color:#e8c47e;
                       text-shadow:0 0 35px rgba(225,180,100,.4);">
                THE CRYPTO<br>MUSEUM
            </h1>
            <p style="color:#c5cbd5;letter-spacing:4px;margin-bottom:40px;">
                ESCAPE THROUGH TIME
            </p>
            <button id="startButton" type="button">
                ENTER THE MUSEUM
            </button>
            <p style="color:#9299a8;font-size:12px;margin-top:25px;">
                WASD TO MOVE · MOUSE TO LOOK · E TO INTERACT
            </p>
        </div>
    `;

// ================= GOLDEN INTRO PARTICLES =================

const particleContainer = document.createElement("div");
particleContainer.className = "golden-particles";

for (let i = 0; i < 65; i++) {
    const particle = document.createElement("span");

    particle.className = "gold-particle";

    const size = Math.random() * 5 + 2;
    const duration = Math.random() * 8 + 7;
    const delay = Math.random() * 10;

    particle.style.left = Math.random() * 100 + "%";
    particle.style.bottom = Math.random() * 100 + "%";
    particle.style.width = size + "px";
    particle.style.height = size + "px";
    particle.style.animationDuration = duration + "s";
    particle.style.animationDelay = -delay + "s";

    particleContainer.appendChild(particle);
}

intro.appendChild(particleContainer);

    document.body.appendChild(intro);
         function startMuseum() {
        if (introStarted) return;

        introStarted = true;
        createVoiceButton();
        playMuseumStartSound();
        setTimeout(() => {
    speakGuide("أهلاً بيكي في متحف التشفير. أنا مرشدتك الصوتية، وهكون معاكي في رحلتنا للتعرف على أسرار التشفير.");
}, 1800);

        canMove = true;
        roomMode = "lobby";

        intro.style.opacity = "0";
        intro.style.pointerEvents = "none";

        showMessage(
            "WELCOME! WALK TOWARD THE CENTRAL GOLDEN CAESAR DOOR AND PRESS E."
        );

        setTimeout(() => intro.remove(), 1000);
        renderer.domElement.requestPointerLock?.();
    }

    document.getElementById("startButton")
        .addEventListener("click", startMuseum);

    document.addEventListener("keydown", function startWithEnter(event) {
        if (
            event.code === "Enter" &&
            !introStarted &&
            document.getElementById("cryptoIntroScreen")
        ) {
            event.preventDefault();
            startMuseum();
        }
    });

    document.getElementById("startButton").focus();
}
// ==================== HUD ====================

function updateHUD() {
    const hud = document.getElementById("museumHUD");

    const location = currentRoom < 0
        ? "GRAND LOBBY"
        : rooms[currentRoom].name;

    hud.innerHTML = `
        <div class="hud-title">THE CRYPTO MUSEUM</div>
        <div class="hud-location">${location}</div>
        <div class="hud-progress">ARTIFACTS: ${artifactCount} / 7</div>
    `;
}

function showMessage(message, duration = 3500) {
    const messageElement = document.getElementById("museumMessage");

    if (!messageElement) return;

    messageElement.textContent = message;
    messageElement.style.display = "block";

    clearTimeout(messageTimeout);

    if (duration > 0) {
        messageTimeout = setTimeout(() => {
            messageElement.style.display = "none";
        }, duration);
    }
}

// ==================== LOBBY ====================

function buildLobby() {
    const floorMat = makeMaterial(PALETTE.floor, 0.72, 0.2);
    const wallMat = makeMaterial(PALETTE.wall, 0.55, 0.42);
    const trimMat = makeMaterial(PALETTE.gold, 0.92, 0.2);
    const darkTrim = makeMaterial(PALETTE.darkGold, 0.9, 0.25);
    const blackDoor = makeMaterial(PALETTE.obsidian, 0.8, 0.22);

    addBox(lobbyGroup, 0, -0.25, 0, 34, 0.5, 34, floorMat);

    addBox(lobbyGroup, 0, 6, -17, 34, 12, 0.6, wallMat);
    addBox(lobbyGroup, -17, 6, 0, 0.6, 12, 34, wallMat);
    addBox(lobbyGroup, 17, 6, 0, 0.6, 12, 34, wallMat);
    addBox(lobbyGroup, 0, 6, 17, 34, 12, 0.6, wallMat);

    addBox(lobbyGroup, 0, 11.9, 0, 34, 0.4, 34, darkTrim);
    addBox(lobbyGroup, 0, 11.55, 0, 33.5, 0.12, 33.5, trimMat);

    for (let p = -12; p <= 12; p += 4) {
        addBox(lobbyGroup, p, 0.015, 0, 0.035, 0.025, 30, darkTrim);
        addBox(lobbyGroup, 0, 0.016, p, 30, 0.025, 0.035, darkTrim);
    }

    for (const x of [-14, -7, 7, 14]) {
        for (const z of [-14, 14]) {
            addBox(lobbyGroup, x, 5.4, z, 0.72, 10.8, 0.72, darkTrim);
            addBox(lobbyGroup, x, 5.4, z, 0.34, 10.5, 0.78, trimMat);
            addBox(lobbyGroup, x, 10.95, z, 1.25, 0.35, 1.25, trimMat);
            addBox(lobbyGroup, x, 0.35, z, 1.25, 0.5, 1.25, trimMat);
        }
    }

    for (let x = -12; x <= 12; x += 8) {
        for (let z = -12; z <= 12; z += 8) {
            addBox(
                lobbyGroup, x, 11.62, z, 2.2, 0.08, 2.2,
                new THREE.MeshBasicMaterial({ color: 0xcaa45e })
            );
            addLight(lobbyGroup, 0xffd99a, 75, x, 10.5, z, 20);
        }
    }

    addBox(lobbyGroup, -7, 4.5, 16.4, 0.8, 9, 0.8, trimMat);
    addBox(lobbyGroup, 7, 4.5, 16.4, 0.8, 9, 0.8, trimMat);
    addBox(lobbyGroup, 0, 9, 16.4, 14.8, 0.65, 0.8, trimMat);

    addWallPanel(
        lobbyGroup, 0, 8, -16.55,
        "THE CRYPTO MUSEUM",
        "ESCAPE THROUGH TIME | SEVEN CHAMBERS | ONE FINAL SECRET",
        "#37d7e9"
    );

    const doorXs = [0, -12, -8, -4, 4, 8, 12];

    rooms.forEach((room, i) => {
        const x = doorXs[i];

        addBox(lobbyGroup, x, 3.4, -13.8, 3.6, 7, 0.65, trimMat);
        addBox(lobbyGroup, x, 3.4, -13.42, 3.25, 6.65, 0.12, blackDoor);
        addBox(lobbyGroup, x, 3.4, -13.32, 2.95, 6.3, 0.06, darkTrim);

        addBox(
            lobbyGroup, x, 3.4, -13.24, 0.055, 5.5, 0.025,
            new THREE.MeshBasicMaterial({ color: room.color })
        );

        addBox(lobbyGroup, x, 7, -13.8, 3.9, 0.25, 0.9, trimMat);
        addRing(lobbyGroup, x, 3.5, -13.18, 0.55, 0.055, trimMat);

        const label = new THREE.Mesh(
            new THREE.PlaneGeometry(2.8, 1.05),
            new THREE.MeshBasicMaterial({
                map: createTextTexture(
                    room.cipher, `CHAMBER ${i + 1}`, room.hex
                ),
                side: THREE.DoubleSide
            })
        );

        label.position.set(x, 8.05, -13.2);
        lobbyGroup.add(label);
    });

    addCylinder(lobbyGroup, 0, 0.25, 0, 4.2, 0.5, darkTrim, 96);
    addCylinder(lobbyGroup, 0, 0.53, 0, 3.8, 0.12, trimMat, 96);
    addCylinder(lobbyGroup, 0, 1.3, 0, 0.22, 1.6, trimMat);

    const glassCase = new THREE.Mesh(
        new THREE.CylinderGeometry(2.55, 2.55, 4.7, 64, 1, true),
        materials.glass
    );
    glassCase.position.set(0, 3.1, 0);
    lobbyGroup.add(glassCase);

    addCylinder(lobbyGroup, 0, 0.85, 0, 2.55, 0.12, trimMat, 64);
    addCylinder(lobbyGroup, 0, 5.4, 0, 2.55, 0.12, trimMat, 64);

    lobbyOrb = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.35, 2),
        new THREE.MeshPhysicalMaterial({
            color: 0xe2bb70,
            metalness: 0.82,
            roughness: 0.14,
            emissive: 0x5b3610,
            emissiveIntensity: 0.65
        })
    );

    lobbyOrb.position.set(0, 3.2, 0);
    lobbyGroup.add(lobbyOrb);

    const centralRing1 = addRing(lobbyGroup, 0, 3.2, 0, 2.2, 0.055, trimMat);
    const centralRing2 = addRing(lobbyGroup, 0, 3.2, 0, 2.8, 0.035, trimMat);
    centralRing1.rotation.x = Math.PI / 2.4;
    centralRing2.rotation.x = -Math.PI / 2.8;

    addRing(
        lobbyGroup, 0, 3.2, 0, 3.05, 0.025,
        makeMaterial(PALETTE.cyan, 0.8, 0.2)
    );

    addLight(lobbyGroup, 0xffca74, 160, 0, 4, 0, 22);
    addLight(lobbyGroup, 0x37d7e9, 45, 0, 2, 0, 12);

    // LOBBY HISTORY EXHIBITION

    addEducationalPanel(
        lobbyGroup,
        -16.55, 6.2, -3,
        "ANCIENT CRYPTOGRAPHY",
        "THE FIRST ATTEMPTS TO HIDE SECRET MESSAGES",
        [
            {
                heading: "ANCIENT EGYPT",
                lines: [
                    "Unusual hieroglyphic symbols were sometimes used in inscriptions.",
                    "Symbol substitution helped create messages that were not immediately understood."
                ]
            },
            {
                heading: "ANCIENT GREECE",
                lines: [
                    "The Scytale was a transposition device used in ancient Sparta.",
                    "A message was written around a rod and read using a rod of matching size."
                ]
            },
            {
                heading: "ANCIENT ROME",
                lines: [
                    "Julius Caesar used a letter-shifting substitution cipher.",
                    "Each letter was replaced by another letter a fixed number of positions away."
                ]
            }
        ],
        "#d9ad64",
        Math.PI / 2
    );

    addEducationalPanel(
        lobbyGroup,
        16.55, 6.2, -3,
        "THE AGE OF CLASSICAL CIPHERS",
        "THE DEVELOPMENT OF SECRET WRITING",
        [
            {
                heading: "MONOALPHABETIC SUBSTITUTION",
                lines: [
                    "Letters were replaced according to a substitution alphabet.",
                    "Frequency analysis later made simple substitution easier to break."
                ]
            },
            {
                heading: "THE VIGENERE CIPHER",
                lines: [
                    "A keyword controlled multiple alphabet shifts.",
                    "It became known as a polyalphabetic substitution cipher."
                ]
            },
            {
                heading: "THE PLAYFAIR CIPHER",
                lines: [
                    "Invented by Charles Wheatstone in the 19th century.",
                    "It encrypts pairs of letters using a 5 by 5 key square."
                ]
            }
        ],
        "#36c5bd",
        -Math.PI / 2
    );

    addEducationalPanel(
        lobbyGroup,
        -16.55, 6.2, 7,
        "THE MACHINE AGE",
        "MECHANICAL SYSTEMS TRANSFORM CRYPTOGRAPHY",
        [
            {
                heading: "ENIGMA",
                lines: [
                    "A famous rotor-based cipher machine used by Nazi Germany.",
                    "Its enormous number of possible settings made codebreaking a major challenge."
                ]
            },
            {
                heading: "CODEBREAKING",
                lines: [
                    "Mathematicians and engineers developed methods to analyze encrypted traffic.",
                    "Cryptanalysis became essential to intelligence and wartime communication."
                ]
            },
            {
                heading: "THE DIGITAL TRANSITION",
                lines: [
                    "Computers changed the speed and complexity of encryption.",
                    "Cryptography became essential to digital communication."
                ]
            }
        ],
        "#c77a4c",
        Math.PI / 2
    );

    addEducationalPanel(
        lobbyGroup,
        16.55, 6.2, 7,
        "MODERN CRYPTOGRAPHY",
        "FROM DATA ENCRYPTION TO DIGITAL TRUST",
        [
            {
                heading: "DES AND AES",
                lines: [
                    "DES became an important historical data encryption standard.",
                    "AES later became the widely adopted modern symmetric encryption standard."
                ]
            },
            {
                heading: "PUBLIC-KEY CRYPTOGRAPHY",
                lines: [
                    "RSA introduced a practical public-key cryptosystem.",
                    "Public and private keys support encryption and digital signatures."
                ]
            },
            {
                heading: "HASH FUNCTIONS",
                lines: [
                    "SHA-256 creates a fixed-length 256-bit digest.",
                    "Hash functions support integrity checks and digital security."
                ]
            }
        ],
        "#5d9dff",
        -Math.PI / 2
    );

    const trigger = new THREE.Object3D();
    trigger.position.set(0, 1.7, -12.6);
    trigger.name = "caesarDoorTrigger";
    lobbyGroup.add(trigger);

    scene.add(lobbyGroup);
}

// ==================== ROOM ARCHITECTURE ====================

function buildRoomArchitecture(group, room) {
    const wallMat = makeMaterial(PALETTE.wall, 0.62, 0.38);
    const wallInset = makeMaterial(PALETTE.obsidian, 0.78, 0.25);
    const floorMat = makeMaterial(PALETTE.floor, 0.75, 0.2);
    const goldMat = makeMaterial(PALETTE.gold, 0.93, 0.18);
    const darkGold = makeMaterial(PALETTE.darkGold, 0.9, 0.25);
    const accentMat = makeMaterial(room.color, 0.8, 0.24);

    addBox(group, 0, -0.25, 0, 26, 0.5, 30, floorMat);

    addBox(group, 0, 6, -15, 26, 12, 0.6, wallMat);
    addBox(group, -13, 6, 0, 0.6, 12, 30, wallMat);
    addBox(group, 13, 6, 0, 0.6, 12, 30, wallMat);
    addBox(group, 0, 6, 15, 26, 12, 0.6, wallMat);

    addBox(group, 0, 11.6, 0, 26, 0.22, 30, darkGold);
    addBox(group, 0, 0.04, 0, 26, 0.12, 30, goldMat);

    for (const x of [-12.45, 12.45]) {
        addBox(group, x, 6, 0, 0.12, 11.2, 29, goldMat);
    }

    for (const z of [-14.5, 14.5]) {
        addBox(group, 0, 11.35, z, 25, 0.16, 0.12, goldMat);
        addBox(group, 0, 0.35, z, 25, 0.12, 0.12, darkGold);
    }

    for (const x of [-11, 11]) {
        for (const z of [-11, -5, 5, 11]) {
            addBox(group, x, 5.5, z, 0.68, 11, 0.68, darkGold);
            addBox(group, x, 5.5, z, 0.3, 10.6, 0.72, goldMat);
            addBox(group, x, 10.9, z, 1.05, 0.3, 1.05, goldMat);
            addBox(group, x, 0.25, z, 1.05, 0.35, 1.05, goldMat);
        }
    }

    addWallPanel(
        group, 0, 8, -14.55,
        room.cipher,
        room.description,
        room.hex
    );

    addWallPanel(
        group, -12.55, 5, -5,
        "HOW IT WORKS",
        "STUDY THE METHOD. UNDERSTAND THE KEY. SOLVE THE MESSAGE.",
        room.hex,
        Math.PI / 2
    );

    addWallPanel(
        group, 12.55, 5, -5,
        "YOUR MISSION",
        "FIND THE CORRECT ANSWER TO UNLOCK THE NEXT CHAMBER.",
        room.hex,
        -Math.PI / 2
    );

    addWallPanel(
        group, 0, 4.5, 14.55,
        "EXPLORE. LEARN. ESCAPE.",
        "SOLVE THE CHALLENGE THEN FIND THE GLOWING EXIT DOOR.",
        room.hex,
        Math.PI
    );

    addFloorGrid(group, PALETTE.gold);

    addBox(
        group, 0, 11.35, 0, 9, 0.12, 9,
        makeMaterial(PALETTE.obsidian, 0.85, 0.2)
    );

    addRing(group, 0, 10.9, 0, 4, 0.08, goldMat);
    addRing(group, 0, 10.85, 0, 3.2, 0.035, accentMat);

    addLight(group, room.color, 85, 0, 9.5, -3, 30);
    addLight(group, room.color, 48, -9, 6, 0, 20);
    addLight(group, room.color, 48, 9, 6, 0, 20);
    addPulsingLight(group, 0xffdfaa, 65, 0, 8, 9, 22);
    // ================= GOLDEN CEILING BEAMS =================

addGoldenBeam(group, -7, 7, 0);
addGoldenBeam(group, 0, 7, 0);
addGoldenBeam(group, 7, 7, 0);
addGoldenDust(group, 120);

    for (const x of [-10, 10]) {
        for (const z of [-10, 0, 10]) {
            addBox(group, x, 5.5, z, 0.35, 1.4, 0.25, goldMat);
            addPulsingLight(group, 0xffc878, 24, x, 5.5, z, 8);
        }
    }
}

// ==================== UNIQUE ROOM DECORATIONS ====================

function buildRoomDecor(group, index, room) {
    const gold = makeMaterial(PALETTE.gold, 0.94, 0.18);
    const darkGold = makeMaterial(PALETTE.darkGold, 0.9, 0.25);
    const black = makeMaterial(PALETTE.obsidian, 0.85, 0.22);
    const accent = makeMaterial(room.color, 0.82, 0.2);

    if (index === 0) {
        // CAESAR - ANCIENT VAULT
        for (const x of [-8, 8]) {
            for (const z of [-9, 0, 9]) {
                addCylinder(group, x, 3.2, z, 0.8, 6.4, gold);
                addCylinder(group, x, 6.6, z, 1.05, 0.35, darkGold);
                addCylinder(group, x, 0.3, z, 1.05, 0.35, darkGold);
                addRing(group, x, 3.2, z, 0.86, 0.055, accent);
            }
        }

        for (const x of [-10, 10]) {
            addLight(group, 0xffa33d, 90, x, 5, -2, 15);
        }

        addCylinder(group, 0, 2.5, -7, 2.2, 0.35, gold, 64);
        addCylinder(group, 0, 2.75, -7, 1.55, 0.15, black, 64);
        addRing(group, 0, 2.9, -7, 1.8, 0.08, gold);

        for (let i = 0; i < 12; i++) {
            const angle = i / 12 * Math.PI * 2;
            addBox(
                group,
                Math.cos(angle) * 2.1,
                3,
                -7 + Math.sin(angle) * 2.1,
                0.2, 0.2, 0.2, accent
            );
        }

        for (const x of [-5, 5]) {
            addRing(group, x, 7, -10, 1.1, 0.12, gold);
            addRing(group, x, 7, -10, 0.65, 0.07, darkGold);
        }

        addBox(group, 0, 8.8, -13.8, 8, 0.12, 0.2, gold);
    }

    if (index === 1) {
        // PLAYFAIR - SECRET LETTERS GALLERY
        for (let i = 0; i < 5; i++) {
            const x = -8 + i * 4;
            addBox(group, x, 4, -5, 2.2, 7, 0.25, materials.glass);
            addBox(group, x, 4, -4.82, 2.35, 7.15, 0.08, gold);
            addRing(group, x, 4, -4.6, 1.15, 0.055, accent);
        }

        for (let row = 0; row < 5; row++) {
            for (let col = 0; col < 5; col++) {
                const x = -4 + col * 2;
                const z = 3 + row * 1.5;

                addBox(group, x, 2.3, z, 1.25, 1.1, 0.12, black);
                addBox(group, x, 2.3, z - 0.08, 1.13, 0.045, 0.035, gold);
            }
        }

        addLight(group, 0x38e5dc, 95, 0, 7, 0, 28);

        for (let x = -8; x <= 8; x += 4) {
            addRing(group, x, 8.5, -10, 1.3, 0.06, gold);
        }

        addBox(group, 0, 0.12, 8, 18, 0.12, 0.15, accent);
    }

    if (index === 2) {
        // HILL - MATHEMATICAL MATRIX CHAMBER
        for (let i = 0; i < 4; i++) {
            const x = -7.5 + i * 5;
            addBox(group, x, 4, -6, 3.3, 5, 0.25, black);
            addBox(group, x, 4, -5.82, 3.1, 4.8, 0.08, darkGold);
            addRing(group, x, 4, -5.7, 1.45, 0.07, gold);
        }

        for (let i = 0; i < 6; i++) {
            addBox(group, -10 + i * 4, 0.12, 5, 0.08, 0.08, 12, accent);
        }

        addBox(group, 0, 1.5, -7, 6, 0.25, 4, gold);
        addBox(group, 0, 1.7, -7, 5.5, 0.1, 3.5, black);

        addLight(group, 0x9c6dff, 90, 0, 7, -1, 28);

        for (let i = 0; i < 5; i++) {
            addRing(group, -8 + i * 4, 8.5, 4, 1, 0.05, accent);
        }

        for (const x of [-8, 8]) {
            for (let y = 2; y <= 8; y += 2) {
                addBox(group, x, y, -13.9, 0.2, 0.2, 0.1, gold);
            }
        }
    }

    if (index === 3) {
        // DES - DARK COPPER VAULT
        for (const x of [-9, 9]) {
            addCylinder(group, x, 4, -6, 2, 8, black);
            addRing(group, x, 4, -4.8, 2.2, 0.18, gold);
            addRing(group, x, 4, -4.6, 1.65, 0.06, accent);
        }

        for (let i = 0; i < 5; i++) {
            const x = -8 + i * 4;
            addBox(group, x, 1.5, 5, 2.2, 2.5, 2.2, black);
            addBox(group, x, 2.8, 5, 2.4, 0.15, 2.4, gold);
            addRing(group, x, 3, 5, 0.8, 0.1, gold);
        }

        addLight(group, 0xff8249, 90, 0, 7, -3, 28);

        for (const x of [-10, 10]) {
            addBox(group, x, 8, 4, 0.25, 5, 0.25, gold);
        }

        for (let i = 0; i < 4; i++) {
            addBox(group, -6 + i * 4, 7, -13.9, 0.18, 2.2, 0.18, accent);
        }
    }

    if (index === 4) {
        // AES - MODERN LUXURY LAB
        for (const x of [-8, -4, 4, 8]) {
            addBox(group, x, 4, -6, 1.5, 7, 1.5, materials.glass);
            addRing(group, x, 4, -5.2, 1.3, 0.07, gold);
            addBox(group, x, 7.55, -6, 1.8, 0.12, 1.8, gold);
        }

        for (let i = 0; i < 8; i++) {
            addBox(group, -10 + i * 2.8, 0.2, 5, 0.08, 0.08, 10, gold);
        }

        addLight(group, 0x35ff9b, 100, 0, 7, 0, 30);

        for (let i = 0; i < 6; i++) {
            addRing(group, -10 + i * 4, 8, 7, 0.65, 0.05, accent);
        }

        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 4; col++) {
                addBox(
                    group,
                    -1.5 + col,
                    2.5 + row * 0.02,
                    -9 + row,
                    0.72, 0.12, 0.72,
                    row === col ? gold : black
                );
            }
        }
    }

    if (index === 5) {
        // RSA - ROYAL KEY CHAMBER
        addRing(group, -6, 4, -5, 2.2, 0.22, gold);
        addRing(group, 6, 4, -5, 2.2, 0.22, gold);
        addRing(group, -6, 4, -4.8, 1.8, 0.07, accent);
        addRing(group, 6, 4, -4.8, 1.8, 0.07, accent);

        addCylinder(group, -6, 1.5, -5, 0.45, 3, gold);
        addCylinder(group, 6, 1.5, -5, 0.45, 3, gold);

        addBox(group, 0, 3, -7, 4, 5, 0.4, black);
        addBox(group, 0, 3, -6.75, 3.7, 4.8, 0.12, darkGold);
        addRing(group, 0, 5, -6.6, 1.3, 0.12, gold);

        addLight(group, 0x559dff, 100, 0, 7, 0, 30);

        for (const x of [-9, 9]) {
            addRing(group, x, 7, 6, 1.1, 0.1, gold);
        }

        for (const x of [-4, 4]) {
            addCylinder(group, x, 5, 7, 0.12, 4, gold);
            addRing(group, x, 7, 7, 0.42, 0.07, accent);
        }
    }

    if (index === 6) {
        // SHA-256 - DIGITAL DNA CHAMBER
        for (let i = 0; i < 8; i++) {
            const angle = i / 8 * Math.PI * 2;
            const x = Math.cos(angle) * 7;
            const z = Math.sin(angle) * 7;

            addRing(group, x, 4, z, 1.4, 0.09, gold);
            addRing(group, x, 4, z, 1.05, 0.035, accent);
            addLight(group, room.color, 28, x, 4, z, 10);
        }

        for (let i = 0; i < 6; i++) {
            addCylinder(group, -8 + i * 3.2, 3.5, -7, 0.18, 7, gold);
        }

        addRing(group, 0, 4, -5, 3, 0.13, gold);
        addRing(group, 0, 4, -5, 2.55, 0.05, accent);

        addLight(group, 0xd17aff, 100, 0, 7, 0, 30);

        for (let i = 0; i < 12; i++) {
            const angle = i / 12 * Math.PI * 2;
            addBox(
                group,
                Math.cos(angle) * 9,
                7,
                Math.sin(angle) * 9,
                0.3, 0.3, 0.3, gold
            );
        }

        for (let i = 0; i < 8; i++) {
            const y = 1.5 + i * 0.65;
            const x = Math.sin(i * 0.8) * 2.3;
            addBox(group, x, y, -5, 0.12, 0.12, 1.5, accent);
        }
    }
}

// ==================== CRYPTO CHALLENGES ====================

function playfairSquare(key) {
    const alphabet = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
    const used = new Set();
    let result = "";

    for (const char of (key + alphabet)) {
        const c = char === "J" ? "I" : char;

        if (alphabet.includes(c) && !used.has(c)) {
            used.add(c);
            result += c;
        }
    }

    return result;
}

function playfairEncrypt(message, key) {
    const square = playfairSquare(key);
    const text = message.toUpperCase()
        .replace(/J/g, "I")
        .replace(/[^A-Z]/g, "");

    const pairs = [];

    for (let i = 0; i < text.length;) {
        const a = text[i];
        let b = text[i + 1];

        if (!b || a === b) {
            b = "X";
            i++;
        } else {
            i += 2;
        }

        pairs.push([a, b]);
    }

    return pairs.map(([a, b]) => {
        const ia = square.indexOf(a);
        const ib = square.indexOf(b);

        const ra = Math.floor(ia / 5);
        const ca = ia % 5;
        const rb = Math.floor(ib / 5);
        const cb = ib % 5;

        if (ra === rb) {
            return square[ra * 5 + (ca + 1) % 5] +
                square[rb * 5 + (cb + 1) % 5];
        }

        if (ca === cb) {
            return square[((ra + 1) % 5) * 5 + ca] +
                square[((rb + 1) % 5) * 5 + cb];
        }

        return square[ra * 5 + cb] + square[rb * 5 + ca];
    }).join("");
}

const playfairCiphertext = playfairEncrypt("HIDETHEGOLD", "MONARCHY");

const challenges = [
    {
        title: "THE CAESAR CHALLENGE",
        question: "A Roman message was shifted 3 letters forward. Decrypt this message: KHOOR ZRUOG",
        hint: "Move every encrypted letter 3 positions BACKWARD.",
        placeholder: "Enter the decrypted message",
        answer: "HELLO WORLD",
        explanation: "Excellent! Caesar Cipher replaces each letter by shifting it a fixed number of positions in the alphabet."
    },
    {
        title: "THE PLAYFAIR CHALLENGE",
        question: `The encrypted message is ${playfairCiphertext}. It was created using the Playfair cipher and the key MONARCHY. Recover the original message.`,
        hint: "Use a 5x5 key square. I and J share one cell.",
        placeholder: "Enter the original message",
        answer: "HIDE THE GOLD",
        explanation: "Correct! Playfair encrypts pairs of letters using a 5x5 key square."
    },
    {
        title: "THE HILL CHALLENGE",
        question: "A 2x2 Hill Cipher uses the key matrix [[3,3],[2,5]]. The encrypted pair is TC. Recover the original pair.",
        hint: "Use A=0, B=1, ... Z=25. The original pair is two letters.",
        placeholder: "Enter two letters",
        answer: "HI",
        explanation: "Well done! Hill Cipher uses matrix multiplication modulo 26."
    },
    {
        title: "THE DES VAULT",
        question: "DES processes data using a Feistel structure. How many rounds are performed in standard DES?",
        hint: "It is a two-digit number.",
        placeholder: "Enter the number of rounds",
        answer: "16",
        explanation: "Correct! DES uses 16 Feistel rounds and a 64-bit block size."
    },
    {
        title: "THE AES LAB",
        question: "How many encryption rounds does AES-128 use?",
        hint: "Remember: AES-128, AES-192 and AES-256 use different round counts.",
        placeholder: "Enter the number of rounds",
        answer: "10",
        explanation: "Excellent! AES-128 uses 10 rounds. AES is a modern symmetric cipher."
    },
    {
        title: "THE RSA KEY TEST",
        question: "RSA educational example: n = 55, d = 27. Decrypt ciphertext c = 13 using m = c^d mod n. What is the original number?",
        hint: "Calculate 13^27 mod 55.",
        placeholder: "Enter the original number",
        answer: "7",
        explanation: "Correct! 13^27 mod 55 = 52. RSA uses a public key and a private key. These tiny values are educational only, not secure."
    },
    {
        title: "THE FINAL HASH",
        question: "SHA-256 is a one-way hash function, not encryption. Enter HELLO and the museum will calculate its SHA-256 digest.",
        hint: "Enter the exact word HELLO.",
        placeholder: "Enter HELLO",
        answer: "HELLO",
        explanation: "You did it! SHA-256 creates a fixed-length 256-bit digest. It is not designed to be decrypted."
    }
];

// ==================== EXIT PORTAL ====================

function buildExitPortal(group, room) {
    const portal = new THREE.Group();
    portal.position.set(0, 0, 12.8);

    const gold = makeMaterial(PALETTE.gold, 0.9, 0.2);
    const darkGold = makeMaterial(PALETTE.darkGold, 0.9, 0.2);

    addBox(portal, -2.1, 3.1, 0, 0.35, 6.2, 0.5, gold);
    addBox(portal, 2.1, 3.1, 0, 0.35, 6.2, 0.5, gold);
    addBox(portal, 0, 6.15, 0, 4.5, 0.35, 0.5, gold);
    addBox(portal, 0, 0.2, 0, 4.5, 0.4, 0.5, darkGold);

    const surface = new THREE.Mesh(
        new THREE.PlaneGeometry(3.8, 5.6),
        new THREE.MeshBasicMaterial({
            color: room.color,
            transparent: true,
            opacity: 0.17,
            side: THREE.DoubleSide,
            depthWrite: false
        })
    );

    surface.position.set(0, 3.1, -0.12);
    portal.add(surface);

    const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.45, 0.055, 12, 80),
        new THREE.MeshStandardMaterial({
            color: PALETTE.brightGold,
            emissive: room.color,
            emissiveIntensity: 0.55,
            metalness: 0.85,
            roughness: 0.2
        })
    );

    ring.position.set(0, 3.1, -0.2);
    portal.add(ring);

    addLight(portal, room.color, 65, 0, 3.1, -0.8, 9);

    const label = createTextTexture(
        "EXIT TO NEXT CHAMBER",
        room.hex
    );

    const labelMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.5, 0.55),
        new THREE.MeshBasicMaterial({
            map: label,
            transparent: true,
            side: THREE.DoubleSide
        })
    );

    labelMesh.position.set(0, 6.8, -0.1);
    portal.add(labelMesh);

    group.add(portal);

    const trigger = new THREE.Object3D();
    trigger.position.set(0, 1.7, 11.5);
    group.add(trigger);

    exitPortal = {
        group: portal,
        surface,
        ring,
        trigger,
        unlocked: false
    };

    return exitPortal;
}

// ==================== CHAMBER BUILDER ====================

function buildChamber(index) {
    const room = rooms[index];

    if (!room) return;

    activeRoomGroup = new THREE.Group();
    activeRoomGroup.name = `CHAMBER_${index + 1}`;

    scene.add(activeRoomGroup);

    buildRoomArchitecture(activeRoomGroup, room);
    buildRoomDecor(activeRoomGroup, index, room);


// ================= EDUCATIONAL ROOM PANELS ====================

const lesson = roomLessons[index];

if (lesson) {
    // LEFT WALL - HISTORY AND HOW IT WORKS
    addEducationalPanel(
        activeRoomGroup,
        -11.95, 4.0, 0,
        room.cipher,
        lesson.subtitle,
        lesson.sections,
        room.hex,
        Math.PI / 2
    );

    // RIGHT WALL - CHAMBER LEARNING GUIDE
    addEducationalPanel(
        activeRoomGroup,
       11.95, 4.0, 0,
        `CHAMBER ${index + 1} / 7`,
        "YOUR CRYPTOGRAPHY LEARNING GUIDE",
        [
            {
                heading: "WHAT TO REMEMBER",
                lines: [
                    room.description,
                    "Understand the algorithm before attempting the challenge."
                ]
            },
            {
                heading: "YOUR MISSION",
                lines: [
                    "Visit the challenge terminal in the center of the chamber.",
                    "Read the question and enter the correct answer."
                ]
            },
            {
                heading: "NEXT STEP",
                lines: [
                    "After solving the challenge, the exit portal will unlock.",
                    "Explore the chamber, then continue your journey."
                ]
            }
        ],
        room.hex,
        -Math.PI / 2
    );
}
    // Main challenge terminal.
    const terminal = new THREE.Group();
    terminal.position.set(0, 0, -7);

    const black = makeMaterial(PALETTE.obsidian, 0.85, 0.2);
    const gold = makeMaterial(PALETTE.gold, 0.9, 0.2);
    const accent = makeMaterial(room.color, 0.8, 0.2);

    addBox(terminal, 0, 1.7, 0, 4.8, 3.5, 0.5, gold);
    addBox(terminal, 0, 1.7, 0.29, 4.55, 3.25, 0.16, black);

    addBox(terminal, 0, 3.5, 0.4, 4.4, 0.08, 0.08, accent);
    addBox(terminal, 0, 0.05, 0.4, 4.4, 0.08, 0.08, gold);

    addRing(terminal, 0, 3.1, 0.48, 0.3, 0.045, accent);
    addLight(terminal, room.color, 25, 0, 2, 1, 5);

    activeRoomGroup.add(terminal);

    challengeConsole = {
    position: new THREE.Vector3(0, 1.7, -7),
};

// GOLDEN CHALLENGE MARKER
const challengeMarker = new THREE.Group();

const markerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.75, 0.07, 12, 48),
    new THREE.MeshStandardMaterial({
        color: 0xffc857,
        emissive: 0xffa500,
        emissiveIntensity: 1.8,
        metalness: 0.85,
        roughness: 0.2
    })
);

markerRing.rotation.x = Math.PI / 2;
markerRing.position.set(0, 3.8, -7);

challengeMarker.add(markerRing);

const markerLight = new THREE.PointLight(
    0xffc857, 3, 9
);

markerLight.position.set(0, 4, -7);
challengeMarker.add(markerLight);

activeRoomGroup.add(challengeMarker);
activeRoomGroup.userData.challengeMarker = challengeMarker;
activeRoomGroup.userData.challengeMarkerRing = markerRing;

    // Central algorithm artifact.
    const artifact = new THREE.Group();
    artifact.position.set(0, 2, -12);

    const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.9, 2),
        new THREE.MeshStandardMaterial({
            color: PALETTE.brightGold,
            metalness: 0.85,
            roughness: 0.18,
            emissive: room.color,
            emissiveIntensity: 0.3
        })
    );

    artifact.add(core);

    const artifactRing1 = new THREE.Mesh(
        new THREE.TorusGeometry(1.35, 0.055, 12, 80),
        new THREE.MeshStandardMaterial({
            color: PALETTE.gold,
            metalness: 0.9,
            roughness: 0.18
        })
    );

    artifactRing1.rotation.x = Math.PI / 2;
    artifact.add(artifactRing1);

    const artifactRing2 = new THREE.Mesh(
        new THREE.TorusGeometry(1.55, 0.035, 12, 80),
        new THREE.MeshStandardMaterial({
            color: room.color,
            emissive: room.color,
            emissiveIntensity: 0.35
        })
    );

    artifactRing2.rotation.y = Math.PI / 2;
    artifact.add(artifactRing2);
    // ================= ARTIFACT ENERGY AURA =================

const energyAura = new THREE.Mesh(
    new THREE.TorusGeometry(2.0, 0.025, 16, 100),
    new THREE.MeshStandardMaterial({
        color: 0xffd477,
        emissive: 0xffb52e,
        emissiveIntensity: 1.2,
        metalness: 0.8,
        roughness: 0.2,
        transparent: true,
        opacity: 0.8
    })
);

energyAura.rotation.x = Math.PI / 2;
energyAura.position.y = -1.1;

artifact.add(energyAura);

artifact.userData.energyAura = energyAura;
// ================= INTERACTIVE ARTIFACT GLOW =================

const artifactGlow = new THREE.PointLight(
    room.color,
    0,
    9
);

artifactGlow.position.set(0, 0, 0);

artifact.add(artifactGlow);

artifact.userData.glowLight = artifactGlow;
    activeRoomGroup.add(artifact);

    activeRoomGroup.userData.artifact = artifact;
    activeRoomGroup.userData.artifactCore = core;
    activeRoomGroup.userData.artifactRings = [
        artifactRing1,
        artifactRing2
    ];

    
    buildExitPortal(activeRoomGroup, room);

    currentRoom = index;
    roomUnlocked = false;
    checkingAnswer = false;

    camera.position.set(0, 1.7, 7);
    yaw = 0;
    pitch = 0;

    camera.rotation.set(0, 0, 0);
    camera.rotation.order = "YXZ";

    updateHUD();
showMessage(
    `${room.cipher} CHAMBER — FIND THE TERMINAL AND SOLVE THE CHALLENGE`,
    4500
);

// ================= AUTOMATIC ROOM AUDIO GUIDE =================

stopGuide();

setTimeout(() => {
    speakGuide(roomAudioLessons[index]);
}, 1200);

}
// ==================== ROOM TRANSITIONS ====================

function transitionFade(callback) {
    const overlay = document.getElementById("transitionOverlay");

    if (!overlay) {
        callback();
        return;
    }

    overlay.style.transition = "opacity 0.55s ease";
    overlay.style.opacity = "1";

    setTimeout(() => {
        callback();

        setTimeout(() => {
            overlay.style.opacity = "0";
        }, 100);
    }, 600);
}

function enterFirstChamber() {
    if (transitionBusy) return;

    transitionBusy = true;
    canMove = false;

    transitionFade(() => {
        lobbyGroup.visible = false;

        currentRoom = 0;
        roomMode = "chamber";

        buildChamber(0);

        canMove = true;
        transitionBusy = false;

        if (document.pointerLockElement !== renderer.domElement) {
            renderer.domElement.requestPointerLock?.();
        }
    });
}

function disposeRoom(group) {
    if (!group) return;

    group.traverse(object => {
        if (object.geometry) {
            object.geometry.dispose();
        }

        if (object.material) {
            const list = Array.isArray(object.material)
                ? object.material
                : [object.material];

            for (const material of list) {
                if (
                    material === materials.dark ||
                    material === materials.glass ||
                    material === materials.gold ||
                    material === materials.darkGold
                ) {
                    continue;
                }

                if (material.map) material.map.dispose();
                material.dispose();
            }
        }
    });

    scene.remove(group);
}

function enterNextRoom() {
    if (transitionBusy || !roomUnlocked) return;

    if (currentRoom >= rooms.length - 1) {
        showEnding();
        return;
    }

    transitionBusy = true;
    canMove = false;

    transitionFade(() => {
        disposeRoom(activeRoomGroup);

        activeRoomGroup = null;
        challengeConsole = null;
        exitPortal = null;

        const nextIndex = currentRoom + 1;

        buildChamber(nextIndex);

        roomUnlocked = false;
        checkingAnswer = false;
        canMove = true;
        transitionBusy = false;
    });
}

// ==================== PLAYER INTERACTION ====================

function interact() {
    if (!canMove || transitionBusy || challengeOpen) return;

    if (roomMode === "lobby") {
        const lobbyDoor = new THREE.Vector3(0, 1.7, -12.6);

        if (camera.position.distanceTo(lobbyDoor) < 5.5) {
            enterFirstChamber();
        } else {
            showMessage("EXPLORE THE LOBBY AND APPROACH THE CAESAR GATE.");
        }

        return;
    }

    if (roomMode === "archive") {
        showMessage(
            "THE CRYPTO MASTER ARCHIVE IS OPEN. EXPLORE THE SEVEN SECRETS."
        );
        return;
    }

    if (roomMode === "chamber") {
        if (
            challengeConsole &&
            camera.position.distanceTo(challengeConsole.position) < 6.5
        ) {
            openChallenge();
            return;
        }

        if (
            exitPortal &&
            camera.position.distanceTo(exitPortal.trigger.position) < 5.5
        ) {
            if (roomUnlocked) {
                enterNextRoom();
            } else {
                showMessage("THE EXIT IS LOCKED. SOLVE THE CHALLENGE FIRST.");
            }

            return;
        }

        showMessage("MOVE CLOSER TO THE TERMINAL OR THE EXIT PORTAL.");
    }
}

// ==================== CHALLENGE SYSTEM ====================

function openChallenge() {
    if (challengeOpen || !challenges[currentRoom]) return;

    challengeOpen = true;
    checkingAnswer = false;
    canMove = false;

    const challenge = challenges[currentRoom];

    const modal = document.getElementById("challengeModal");
    const title = document.getElementById("challengeTitle");
    const question = document.getElementById("challengeQuestion");
    const hint = document.getElementById("challengeHint");
    const input = document.getElementById("challengeInput");
    const feedback = document.getElementById("challengeFeedback");
    const submit = document.getElementById("challengeSubmit");

    if (!modal || !title || !question || !input || !submit) {
        console.error("Challenge interface elements are missing.");
        challengeOpen = false;
        canMove = true;
        return;
    }

    title.textContent = challenge.title;
    question.textContent = challenge.question;

    if (hint) hint.textContent = challenge.hint;

    input.value = "";
    input.disabled = false;
    input.placeholder = challenge.placeholder;

    if (feedback) {
        feedback.textContent = "";
        feedback.style.color = "";
    }

    submit.disabled = false;
    submit.textContent = "SUBMIT ANSWER";

    modal.classList.add("visible");
    modal.style.display = "flex";

    input.focus();

    submit.onclick = checkAnswer;

    input.onkeydown = event => {
        if (event.key === "Enter") {
            event.preventDefault();
            checkAnswer();
        }
    };
}

function closeChallenge() {
    const modal = document.getElementById("challengeModal");

    if (modal) {
        modal.classList.remove("visible");
        modal.style.display = "none";
    }

    challengeOpen = false;
    checkingAnswer = false;

    if (!archiveActive && roomMode !== "archive") {
        canMove = true;
    }
}

function normalizeAnswer(value) {
    return String(value || "")
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "");
}

async function checkAnswer() {
    if (!challengeOpen || roomUnlocked || checkingAnswer) return;

    const input = document.getElementById("challengeInput");
    const feedback = document.getElementById("challengeFeedback");
    const submit = document.getElementById("challengeSubmit");

    if (!input) return;

    const entered = normalizeAnswer(input.value);
    const challenge = challenges[currentRoom];

    if (!entered) {
        if (feedback) {
            feedback.textContent = "ENTER YOUR ANSWER FIRST.";
            feedback.style.color = "#ff6868";
        }
        return;
    }

    checkingAnswer = true;

    if (submit) submit.disabled = true;

    let correct = false;

    if (currentRoom === 6) {
        if (entered === "HELLO") {
            try {
                const data = new TextEncoder().encode("HELLO");

                const hashBuffer = await crypto.subtle.digest(
                    "SHA-256",
                    data
                );

                const hashArray = Array.from(
                    new Uint8Array(hashBuffer)
                );

                const digest = hashArray
                    .map(byte => byte.toString(16).padStart(2, "0"))
                    .join("");

                correct = true;

                if (feedback) {
                    feedback.textContent =
                        "SHA-256 DIGEST: " + digest.toUpperCase();
                }
            } catch (error) {
                console.error("SHA-256 error:", error);

                if (feedback) {
                    feedback.textContent =
                        "SHA-256 REQUIRES A SECURE CONTEXT OR LOCALHOST.";
                    feedback.style.color = "#ff6868";
                }

                checkingAnswer = false;

                if (submit) submit.disabled = false;

                return;
            }
        }
    } else {
        correct = entered === normalizeAnswer(challenge.answer);
    }

    if (!correct) {
        if (feedback) {
            feedback.textContent = "INCORRECT ANSWER. TRY AGAIN!";
            feedback.style.color = "#ff6868";
        }

        checkingAnswer = false;

        if (submit) submit.disabled = false;

        return;
    }

    roomUnlocked = true;
    artifactCount++;

    if (feedback) {
        feedback.textContent +=
            (feedback.textContent ? "\n\n" : "") +
            challenge.explanation;
        feedback.style.color = "#65edb0";
    }

    input.disabled = true;

    if (exitPortal) {
        exitPortal.unlocked = true;

        if (exitPortal.surface) {
            exitPortal.surface.material.opacity = 0.48;
        }

        if (exitPortal.ring) {
            exitPortal.ring.material.emissiveIntensity = 1.5;
        }
    }

    updateHUD();

    showMessage(
        `CHAMBER ${currentRoom + 1} UNLOCKED — THE EXIT IS NOW OPEN!`,
        4000
    );

    if (submit) {
        submit.disabled = false;
        submit.textContent = "CONTINUE";

        submit.onclick = () => {
            if (!roomUnlocked) return;

            closeChallenge();

            if (currentRoom === rooms.length - 1) {
                showMessage(
                    "ALL SEVEN SECRETS HAVE BEEN MASTERED. FIND THE FINAL EXIT."
                );
            }
        };
    }

    checkingAnswer = false;
}

// ==================== CRYPTO MASTER ARCHIVE ====================

function createArchiveTexture() {
    const canvas = document.createElement("canvas");

    canvas.width = 1800;
    canvas.height = 1300;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#080b12";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#d6b36c";
    ctx.lineWidth = 12;
    ctx.strokeRect(22, 22, canvas.width - 44, canvas.height - 44);

    ctx.strokeStyle = "#65502d";
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, canvas.width - 84, canvas.height - 84);

    ctx.textAlign = "center";

    ctx.fillStyle = "#e9d19b";
    ctx.font = "bold 68px Georgia";
    ctx.fillText("THE CRYPTO MASTER ARCHIVE", canvas.width / 2, 135);

    ctx.fillStyle = "#45d9e9";
    ctx.font = "28px Arial";
    ctx.fillText(
        "SEVEN ALGORITHMS  •  SEVEN SECRETS",
        canvas.width / 2,
        190
    );

    ctx.strokeStyle = "#a88b53";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(110, 230);
    ctx.lineTo(1690, 230);
    ctx.stroke();

    const entries = [
        {
            name: "01  CAESAR CIPHER",
            color: "#d9ad64",
            example: "KHOOR ZRUOG  →  HELLO WORLD",
            description: "Shifts each letter by a fixed number of positions."
        },
        {
            name: "02  PLAYFAIR CIPHER",
            color: "#4de0d7",
            example: `${playfairCiphertext}  →  HIDETHEGOLD`,
            description: "Encrypts and decrypts pairs using a 5x5 key square."
        },
        {
            name: "03  HILL CIPHER",
            color: "#aa82ff",
            example: "TC  →  HI",
            description: "Uses matrix multiplication and modular arithmetic."
        },
        {
            name: "04  DES",
            color: "#e99564",
            example: "16 FEISTEL ROUNDS",
            description: "A symmetric block cipher built around a Feistel network."
        },
        {
            name: "05  AES-128",
            color: "#55d89a",
            example: "10 ENCRYPTION ROUNDS",
            description: "A modern symmetric block cipher using substitution and transformations."
        },
        {
            name: "06  RSA",
            color: "#66aaff",
            example: "13^27 mod 55 = 52",
            description: "An asymmetric cryptosystem based on public and private keys."
        },
        {
            name: "07  SHA-256",
            color: "#d38aff",
            example: "HELLO  →  256-BIT DIGEST",
            description: "A one-way cryptographic hash function. It is not decrypted."
        }
    ];

    const startY = 295;
    const rowHeight = 125;

    entries.forEach((entry, index) => {
        const y = startY + index * rowHeight;

        ctx.fillStyle = "#111925";
        ctx.fillRect(95, y, 1610, 108);

        ctx.strokeStyle = "#5c4a2e";
        ctx.lineWidth = 2;
        ctx.strokeRect(95, y, 1610, 108);

        ctx.fillStyle = entry.color;
        ctx.fillRect(95, y, 9, 108);

        ctx.textAlign = "left";
        ctx.fillStyle = entry.color;
        ctx.font = "bold 30px Arial";
        ctx.fillText(entry.name, 130, y + 38);

        ctx.fillStyle = "#f0e7d4";
        ctx.font = "bold 26px Arial";
        ctx.fillText(entry.example, 590, y + 39);

        ctx.fillStyle = "#b6c0cc";
        ctx.font = "22px Arial";
        ctx.fillText(entry.description, 130, y + 80);
    });

    ctx.textAlign = "center";
    ctx.fillStyle = "#e9d19b";
    ctx.font = "bold 35px Georgia";
    ctx.fillText(
        "YOU HAVE MASTERED THE SEVEN SECRETS",
        canvas.width / 2,
        1210
    );

    ctx.fillStyle = "#55d9e8";
    ctx.font = "22px Arial";
    ctx.fillText(
        "THE JOURNEY THROUGH THE HISTORY OF CRYPTOGRAPHY IS COMPLETE",
        canvas.width / 2,
        1250
    );

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    return texture;
}

function buildCryptoArchive() {
    if (archiveGroup) {
        disposeRoom(archiveGroup);
        archiveGroup = null;
    }

    archiveGroup = new THREE.Group();
    archiveGroup.name = "CRYPTO_MASTER_ARCHIVE";

    archiveGroup.position.set(0, -6.8, -1.8);
    archiveGroup.scale.setScalar(0.01);

    scene.add(archiveGroup);

    const boardMaterial = new THREE.MeshBasicMaterial({
        map: createArchiveTexture(),
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false
    });

    const board = new THREE.Mesh(
        new THREE.PlaneGeometry(13, 9.4),
        boardMaterial
    );

    board.position.set(0, 8.5, 0);
    archiveGroup.add(board);

    const gold = makeMaterial(PALETTE.gold, 0.92, 0.16);
    const darkGold = makeMaterial(PALETTE.darkGold, 0.9, 0.2);

    addBox(archiveGroup, 0, 13.22, -0.04, 13.2, 0.13, 0.12, gold);
    addBox(archiveGroup, 0, 3.78, -0.04, 13.2, 0.13, 0.12, gold);
    addBox(archiveGroup, -6.55, 8.5, -0.04, 0.13, 9.5, 0.12, darkGold);
    addBox(archiveGroup, 6.55, 8.5, -0.04, 0.13, 9.5, 0.12, darkGold);

    for (const x of [-6.2, 6.2]) {
        const beam = new THREE.Mesh(
            new THREE.CylinderGeometry(0.025, 0.025, 9.2, 8),
            new THREE.MeshBasicMaterial({
                color: PALETTE.cyan,
                transparent: true,
                opacity: 0.65
            })
        );

        beam.position.set(x, 8.5, -0.08);
        archiveGroup.add(beam);
    }

    const colors = rooms.map(room => room.color);
    archivePanels = [];

    for (let i = 0; i < 7; i++) {
        const angle = (i / 7) * Math.PI * 2;

        const orb = new THREE.Mesh(
            new THREE.IcosahedronGeometry(0.18, 1),
            new THREE.MeshStandardMaterial({
                color: colors[i],
                emissive: colors[i],
                emissiveIntensity: 1.2,
                metalness: 0.5,
                roughness: 0.2
            })
        );

        orb.position.set(
            Math.cos(angle) * 5.7,
            8.5 + Math.sin(angle) * 0.25,
            0.15
        );

        archiveGroup.add(orb);
        archivePanels.push(orb);
    }

    addLight(archiveGroup, PALETTE.brightGold, 110, 0, 4.2, 1, 18);
    addLight(archiveGroup, PALETTE.cyan, 45, 0, 9, 2, 12);

    archiveStartTime = clock.getElapsedTime();

    archiveGroup.userData.board = board;
    archiveGroup.userData.material = boardMaterial;
}

// ==================== FINAL ENDING ====================

function showEnding() {
    if (archiveActive || transitionBusy) return;

    transitionBusy = true;
    canMove = false;

    if (document.pointerLockElement) {
        document.exitPointerLock?.();
    }

    transitionFade(() => {
        if (activeRoomGroup) {
            disposeRoom(activeRoomGroup);
            activeRoomGroup = null;
        }

        roomMode = "archive";
        currentRoom = rooms.length - 1;

        challengeConsole = null;
        exitPortal = null;

        camera.position.set(0, 1.7, 7);
        yaw = 0;
        pitch = 0;

        camera.rotation.set(0, 0, 0);
        camera.rotation.order = "YXZ";

        archiveActive = true;

        buildCryptoArchive();

        canMove = true;
        transitionBusy = false;

        showMessage(
            "WELCOME TO THE CRYPTO MASTER ARCHIVE — EXPLORE THE SEVEN SECRETS",
            7000
        );

        updateHUD();

        renderer.domElement.requestPointerLock?.();
    });
}

// ==================== MOVEMENT ====================

function updateMovement(delta) {
    if (!canMove || challengeOpen || transitionBusy) return;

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

    const move = new THREE.Vector3();

    if (keys["KeyW"] || keys["ArrowUp"]) move.add(forward);
    if (keys["KeyS"] || keys["ArrowDown"]) move.sub(forward);
    if (keys["KeyD"] || keys["ArrowRight"]) move.add(right);
    if (keys["KeyA"] || keys["ArrowLeft"]) move.sub(right);

    if (move.lengthSq() > 0) {
        move.normalize();

        const speed =
            keys["ShiftLeft"] || keys["ShiftRight"] ? 8 : 4.5;

        camera.position.addScaledVector(move, speed * delta);
    }

    if (roomMode === "lobby" || roomMode === "archive") {
        camera.position.x = THREE.MathUtils.clamp(
            camera.position.x, -14, 14
        );

        camera.position.z = THREE.MathUtils.clamp(
            camera.position.z, -14, 14
        );
    } else {
        camera.position.x = THREE.MathUtils.clamp(
            camera.position.x, -11.5, 11.5
        );

        camera.position.z = THREE.MathUtils.clamp(
            camera.position.z, -13.5, 13.5
        );
    }

    camera.position.y = 1.7;
}

// ==================== INPUT EVENTS ====================

function setupInput() {
    document.addEventListener("keydown", event => {
        keys[event.code] = true;

        if (event.code === "KeyE" && !event.repeat) {
            interact();
        }

        if (event.code === "Escape" && challengeOpen) {
            closeChallenge();
        }
    });

    document.addEventListener("keyup", event => {
        keys[event.code] = false;
    });

    document.addEventListener("mousemove", event => {
        if (!pointerLocked || challengeOpen) return;

        const sensitivity = 0.002;

        yaw -= event.movementX * sensitivity;
        pitch -= event.movementY * sensitivity;

        pitch = THREE.MathUtils.clamp(
            pitch,
            -Math.PI / 2.5,
            Math.PI / 2.5
        );

        camera.rotation.set(pitch, yaw, 0);
    });

    renderer.domElement.addEventListener("click", () => {
        if (!pointerLocked && canMove && !challengeOpen) {
            renderer.domElement.requestPointerLock?.();
        }
    });

    document.addEventListener("pointerlockchange", () => {
        pointerLocked =
            document.pointerLockElement === renderer.domElement;
    });

    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );
    });
}

// ==================== ANIMATION ====================

function animate() {
    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.getElapsedTime();
    // ================= FLOATING GOLDEN DUST ANIMATION =================

if (activeRoomGroup?.userData.goldenDust) {
    const dust = activeRoomGroup.userData.goldenDust;

    const positions = dust.geometry.attributes.position.array;
    const basePositions = dust.userData.basePositions;
    const phases = dust.userData.phases;
    const speeds = dust.userData.speeds;

    for (let i = 0; i < phases.length; i++) {
        const index = i * 3;

        positions[index] =
            basePositions[index] +
            Math.sin(elapsed * speeds[i] + phases[i]) * 0.35;

        positions[index + 1] =
            basePositions[index + 1] +
            Math.sin(elapsed * speeds[i] * 1.4 + phases[i]) * 0.45;

        positions[index + 2] =
            basePositions[index + 2] +
            Math.cos(elapsed * speeds[i] + phases[i]) * 0.35;
    }

    dust.geometry.attributes.position.needsUpdate = true;
}
    // ================= GOLDEN LIGHT PULSE ANIMATION =================

pulsingLights.forEach((light) => {
    const base = light.userData.baseIntensity;
    const speed = light.userData.pulseSpeed;
    const offset = light.userData.pulseOffset;

    light.intensity =
        base * (0.82 + Math.sin(elapsed * speed + offset) * 0.18);
});
// ================= INTERACTIVE ARTIFACT GLOW =================

if (activeRoomGroup?.userData.artifact) {
    const artifact = activeRoomGroup.userData.artifact;
    const glow = artifact.userData.glowLight;

    if (glow) {
        artifact.getWorldPosition(artifactWorldPosition);

        const distance = camera.position.distanceTo(
            artifactWorldPosition
        );

        const targetIntensity = THREE.MathUtils.clamp(
            (12 - distance) / 12,
            0,
            1
        ) * 4;

        glow.intensity = THREE.MathUtils.lerp(
            glow.intensity,
            targetIntensity,
            delta * 3
        );
    }
}

    updateMovement(delta);

    if (lobbyOrb) {
        lobbyOrb.rotation.y += delta * 0.35;
        lobbyOrb.rotation.x += delta * 0.12;
    }

    if (activeRoomGroup?.userData.artifact) {
        const artifact = activeRoomGroup.userData.artifact;

        artifact.rotation.y += delta * 0.42;
        artifact.position.y = 2 + Math.sin(elapsed * 1.3) * 0.12;

        const rings = activeRoomGroup.userData.artifactRings || [];

        rings.forEach((ring, index) => {
            ring.rotation.z += delta * (index % 2 ? -0.4 : 0.35);
        });
        // ================= ENERGY AURA ANIMATION =================

const aura = artifact.userData.energyAura;

if (aura) {
    aura.rotation.z += delta * 0.65;

    const pulse = 0.65 + Math.sin(elapsed * 2) * 0.2;

    aura.material.opacity = pulse;
    aura.material.emissiveIntensity = 0.8 + pulse;
}
    }
// Animate golden challenge marker
if (activeRoomGroup?.userData.challengeMarker) {
    const marker = activeRoomGroup.userData.challengeMarker;

    marker.position.y = Math.sin(elapsed * 2) * 0.12;

    const ring = activeRoomGroup.userData.challengeMarkerRing;

    if (ring) {
        ring.rotation.y += delta * 0.5;
    }
}
    if (exitPortal?.ring) {
        exitPortal.ring.rotation.z += delta * 0.6;
    }

    if (archiveActive && archiveGroup) {
        const progress = Math.min(
            (elapsed - archiveStartTime) / 2.8,
            1
        );

        const eased = 1 - Math.pow(1 - progress, 3);

        archiveGroup.scale.setScalar(0.01 + eased * 0.99);

        archiveGroup.position.y =
            -6.8 + Math.sin(elapsed * 0.65) * 0.08;

        const boardMaterial = archiveGroup.userData.material;

        if (boardMaterial) {
            boardMaterial.opacity = eased;
        }

        archivePanels.forEach((orb, index) => {
            orb.rotation.y += delta * (0.4 + index * 0.03);
            orb.position.y =
                8.5 + Math.sin(elapsed * 1.6 + index) * 0.22;
        });
    }

    renderer.render(scene, camera);
}

// ==================== START GAME ====================

function startGame() {
    buildLobby();

    roomMode = "lobby";
    currentRoom = -1;

    archiveActive = false;
    archiveGroup = null;

    canMove = false;

    updateHUD();
    setupInput();
    createIntro();

    animate();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startGame);
} else {
    startGame();
}
