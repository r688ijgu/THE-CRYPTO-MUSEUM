
/* ============================================================
   THE CRYPTO MUSEUM — PRACTICAL CRYPTO LAB
   Standalone add-on. Does not modify museum.js or Three.js scene.
   ============================================================ */
(() => {
  "use strict";

  const STYLE_ID = "cryptoLabStyles";
  const OVERLAY_ID = "cryptoLabOverlay";
  let rsaKeyPair = null;
  let activeAlgorithm = "caesar";

  const algorithms = [
    { id: "caesar", name: "CAESAR", kind: "Classical", note: "A substitution cipher that shifts each English letter by a fixed number." },
    { id: "playfair", name: "PLAYFAIR", kind: "Classical", note: "Encrypts pairs of letters using a 5×5 key square. I and J share one cell." },
    { id: "hill", name: "HILL", kind: "Classical", note: "Encrypts letter pairs using matrix multiplication modulo 26." },
    { id: "des", name: "DES", kind: "Modern / Legacy", note: "A legacy 56-bit block cipher. Included for historical demonstration only; it is not secure today." },
    { id: "aes", name: "AES", kind: "Modern", note: "AES-GCM authenticated encryption. A key is derived from your passphrase using PBKDF2." },
    { id: "rsa", name: "RSA", kind: "Public-key", note: "RSA-OAEP public-key encryption. Generate a key pair, then encrypt and decrypt a short message." },
    { id: "sha256", name: "SHA-256", kind: "Hash", note: "Creates a one-way 256-bit digest. Hashing is not encryption, so there is no decrypt operation." }
  ];

  const $ = (selector, root = document) => root.querySelector(selector);

  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #cryptoLabLaunch {
        display:block; margin:16px auto 0; padding:13px 30px;
        border:1px solid rgba(92,220,230,.75); border-radius:3px;
        background:rgba(8,18,28,.88); color:#8feaf0;
        font:700 12px Arial,sans-serif; letter-spacing:3px;
        cursor:pointer; transition:.2s ease;
        box-shadow:0 0 18px rgba(55,205,220,.12);
      }
      #cryptoLabLaunch:hover {
        background:rgba(30,65,75,.72); box-shadow:0 0 25px rgba(55,205,220,.28);
        transform:translateY(-1px);
      }
      #${OVERLAY_ID} {
        position:fixed; inset:0; z-index:100000; display:none;
        overflow:auto; padding:24px; box-sizing:border-box;
        background:radial-gradient(ellipse at 50% 0%,rgba(28,57,68,.55),transparent 55%),rgba(3,6,12,.97);
        color:#eef3f6; font-family:Arial,Helvetica,sans-serif;
      }
      #${OVERLAY_ID}.open { display:block; }
      #${OVERLAY_ID} * { box-sizing:border-box; }
      #${OVERLAY_ID} .cl-shell { max-width:1120px; margin:0 auto; }
      #${OVERLAY_ID} .cl-top {
        display:flex; justify-content:space-between; align-items:center;
        gap:18px; border-bottom:1px solid rgba(215,177,103,.35);
        padding:8px 0 20px; margin-bottom:22px;
      }
      #${OVERLAY_ID} .cl-brand { color:#e8c47e; font-size:11px; letter-spacing:4px; }
      #${OVERLAY_ID} .cl-title {
        margin:9px 0 0; color:#f5dfad; font-size:clamp(27px,4vw,43px);
        letter-spacing:3px; text-shadow:0 0 24px rgba(224,183,112,.18);
      }
      #${OVERLAY_ID} .cl-close {
        border:1px solid rgba(232,196,126,.5); background:transparent;
        color:#f1d59b; padding:11px 16px; cursor:pointer; letter-spacing:1px;
      }
      #${OVERLAY_ID} .cl-close:hover { background:rgba(232,196,126,.12); }
      #${OVERLAY_ID} .cl-subtitle { color:#aeb9c4; line-height:1.6; max-width:760px; }
      #${OVERLAY_ID} .cl-layout {
        display:grid; grid-template-columns:220px minmax(0,1fr); gap:20px; align-items:start;
      }
      #${OVERLAY_ID} .cl-nav, #${OVERLAY_ID} .cl-panel {
        border:1px solid rgba(130,161,176,.22);
        background:linear-gradient(145deg,rgba(15,25,37,.96),rgba(7,12,20,.96));
        box-shadow:0 15px 45px rgba(0,0,0,.25);
      }
      #${OVERLAY_ID} .cl-nav { padding:12px; }
      #${OVERLAY_ID} .cl-nav-label {
        color:#7e9aa8; font-size:10px; letter-spacing:2px; padding:8px 10px 12px;
      }
      #${OVERLAY_ID} .cl-tab {
        display:flex; width:100%; justify-content:space-between; gap:8px;
        text-align:left; margin:4px 0; padding:13px 11px;
        color:#c8d2dc; border:1px solid transparent; background:transparent;
        cursor:pointer; letter-spacing:1px; font-size:11px;
      }
      #${OVERLAY_ID} .cl-tab small { color:#6e8492; font-size:9px; }
      #${OVERLAY_ID} .cl-tab:hover { background:rgba(78,144,158,.1); }
      #${OVERLAY_ID} .cl-tab.active {
        color:#f1d59b; border-color:rgba(232,196,126,.35);
        background:rgba(191,146,72,.1);
      }
      #${OVERLAY_ID} .cl-panel { padding:clamp(18px,3vw,30px); min-height:520px; }
      #${OVERLAY_ID} .cl-panel-head {
        display:flex; align-items:flex-start; justify-content:space-between; gap:15px;
        border-bottom:1px solid rgba(130,161,176,.18); padding-bottom:17px; margin-bottom:22px;
      }
      #${OVERLAY_ID} .cl-panel h2 { margin:0 0 8px; color:#e9c783; letter-spacing:2px; font-size:23px; }
      #${OVERLAY_ID} .cl-kind {
        color:#8feaf0; border:1px solid rgba(143,234,240,.25);
        padding:6px 9px; font-size:9px; letter-spacing:1px; white-space:nowrap;
      }
      #${OVERLAY_ID} .cl-note { margin:0; color:#9baab6; line-height:1.6; font-size:13px; }
      #${OVERLAY_ID} .cl-field { margin:17px 0; }
      #${OVERLAY_ID} .cl-field label {
        display:block; color:#d5bd8d; font-size:10px; letter-spacing:2px;
        margin-bottom:8px; text-transform:uppercase;
      }
      #${OVERLAY_ID} input, #${OVERLAY_ID} textarea, #${OVERLAY_ID} select {
        width:100%; border:1px solid rgba(132,167,184,.32);
        background:#080f18; color:#eef3f6; border-radius:2px;
        padding:13px 14px; outline:none; font:13px Consolas,monospace;
      }
      #${OVERLAY_ID} textarea { min-height:110px; resize:vertical; line-height:1.5; }
      #${OVERLAY_ID} input:focus, #${OVERLAY_ID} textarea:focus, #${OVERLAY_ID} select:focus {
        border-color:#73d9df; box-shadow:0 0 0 2px rgba(115,217,223,.08);
      }
      #${OVERLAY_ID} .cl-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; }
      #${OVERLAY_ID} .cl-actions { display:flex; flex-wrap:wrap; gap:10px; margin:20px 0; }
      #${OVERLAY_ID} .cl-btn {
        border:1px solid rgba(232,196,126,.55); color:#f1d59b;
        background:rgba(174,127,54,.12); padding:12px 17px;
        cursor:pointer; font-size:10px; font-weight:700; letter-spacing:1.5px;
      }
      #${OVERLAY_ID} .cl-btn.primary {
        color:#071016; background:#d9b777; border-color:#d9b777;
      }
      #${OVERLAY_ID} .cl-btn:hover { filter:brightness(1.13); }
      #${OVERLAY_ID} .cl-output {
        min-height:90px; padding:15px; white-space:pre-wrap; overflow-wrap:anywhere;
        color:#a8f0e9; background:#050a10; border:1px solid rgba(115,217,223,.23);
        font:13px/1.6 Consolas,monospace;
      }
      #${OVERLAY_ID} .cl-status { min-height:20px; margin:10px 0; color:#9edbd5; font-size:12px; line-height:1.5; }
      #${OVERLAY_ID} .cl-warning {
        border-left:2px solid #d9b777; background:rgba(217,183,119,.07);
        color:#c5b89e; padding:11px 13px; margin-top:18px; font-size:11px; line-height:1.6;
      }
      #${OVERLAY_ID} .cl-footer {
        color:#667985; font-size:10px; letter-spacing:1px; text-align:center;
        padding:24px 0 5px;
      }
      @media (max-width:760px) {
        #${OVERLAY_ID} { padding:12px; }
        #${OVERLAY_ID} .cl-layout { grid-template-columns:1fr; }
        #${OVERLAY_ID} .cl-nav { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); }
        #${OVERLAY_ID} .cl-nav-label { grid-column:1/-1; }
        #${OVERLAY_ID} .cl-panel { min-height:0; }
        #${OVERLAY_ID} .cl-grid { grid-template-columns:1fr; }
      }
    `;
    document.head.appendChild(style);
  }

  function buildOverlay() {
    if (document.getElementById(OVERLAY_ID)) return;
    const overlay = document.createElement("section");
    overlay.id = OVERLAY_ID;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Practical Cryptography Lab");
    overlay.innerHTML = `
      <div class="cl-shell">
        <header class="cl-top">
          <div>
            <div class="cl-brand">THE CRYPTO MUSEUM // INTERACTIVE ARCHIVE</div>
            <h1 class="cl-title">PRACTICAL CRYPTO LAB</h1>
          </div>
          <button class="cl-close" id="clClose" type="button">CLOSE ✕</button>
        </header>
        <p class="cl-subtitle">Experiment with the seven cryptographic techniques. Choose an algorithm, enter your data, and run the operation. Your inputs are processed in this browser.</p>
        <div class="cl-layout">
          <nav class="cl-nav" aria-label="Cryptographic algorithms">
            <div class="cl-nav-label">SELECT ALGORITHM</div>
            ${algorithms.map(a => `<button class="cl-tab${a.id === activeAlgorithm ? " active" : ""}" data-alg="${a.id}" type="button"><span>${a.name}</span><small>${a.kind}</small></button>`).join("")}
          </nav>
          <main class="cl-panel" id="clPanel"></main>
        </div>
        <div class="cl-footer">EDUCATIONAL DEMONSTRATION · NOT FOR PROTECTING REAL SECRETS</div>
      </div>`;
    document.body.appendChild(overlay);

    $("#clClose", overlay).addEventListener("click", closeLab);
    overlay.addEventListener("click", e => {
      if (e.target === overlay) closeLab();
    });
    overlay.querySelectorAll("[data-alg]").forEach(btn => {
      btn.addEventListener("click", () => selectAlgorithm(btn.dataset.alg));
    });
    renderPanel();
  }

  function openLab() {
    const overlay = document.getElementById(OVERLAY_ID);
    if (!overlay) return;
    overlay.classList.add("open");
    document.body.classList.add("crypto-lab-open");
    window.cryptoLabOpen = true;
    const first = $("#clInput", overlay);
    if (first) first.focus();
  }

  function closeLab() {
    const overlay = document.getElementById(OVERLAY_ID);
    if (overlay) overlay.classList.remove("open");
    document.body.classList.remove("crypto-lab-open");
    window.cryptoLabOpen = false;
    const launch = document.getElementById("cryptoLabLaunch");
    if (launch) launch.focus();
  }

  function selectAlgorithm(id) {
    if (!algorithms.some(a => a.id === id)) return;
    activeAlgorithm = id;
    document.querySelectorAll("#cryptoLabOverlay [data-alg]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.alg === id);
    });
    renderPanel();
  }

  function renderPanel() {

    const panel = $("#clPanel");
    const algorithm = algorithms.find(a => a.id === activeAlgorithm);
    if (!panel || !algorithm) return;

    let shared = `
      <div class="cl-panel-head">
        <div>
          <h2>${algorithm.name} CIPHER</h2>
          <p class="cl-note">${algorithm.note}</p>
        </div>
        <span class="cl-kind">${algorithm.kind}</span>
      </div>`;

    let body = "";

    if (activeAlgorithm === "caesar") {
      body = `
        <div class="cl-field">
          <label for="clInput">Message</label>
          <textarea id="clInput" placeholder="Enter your message">HELLO WORLD</textarea>
        </div>
        <div class="cl-grid">
          <div class="cl-field">
            <label for="clKey">Shift value (0–25)</label>
            <input id="clKey" type="number" min="0" max="25" value="3">
          </div>
          <div class="cl-field">
            <label for="clMode">Operation</label>
            <select id="clMode">
              <option value="encrypt">Encrypt</option>
              <option value="decrypt">Decrypt</option>
            </select>
          </div>
        </div>
        <div class="cl-actions">
          <button class="cl-btn primary" id="clRun">RUN CAESAR CIPHER</button>
        </div>
        <div class="cl-warning">
          Encryption shifts letters forward. Decryption shifts them backward using the same key.
        </div>`;
    } else if (activeAlgorithm === "playfair") {
      body = `
        <div class="cl-field">
          <label for="clInput">Message</label>
          <textarea id="clInput" placeholder="Enter your message">HELLO WORLD</textarea>
        </div>
        <div class="cl-grid">
          <div class="cl-field">
            <label for="clKey">Keyword</label>
            <input id="clKey" value="MONARCHY">
          </div>
          <div class="cl-field">
            <label for="clMode">Operation</label>
            <select id="clMode">
              <option value="encrypt">Encrypt</option>
              <option value="decrypt">Decrypt</option>
            </select>
          </div>
        </div>
        <div class="cl-actions">
          <button class="cl-btn primary" id="clRun">RUN PLAYFAIR CIPHER</button>
        </div>
        <div class="cl-warning">
          Playfair works on letter pairs. J is treated as I, and X may be inserted between repeated letters or at the end.
        </div>`;
    } else if (activeAlgorithm === "hill") {
      body = `
        <div class="cl-field">
          <label for="clInput">Message</label>
          <textarea id="clInput" placeholder="Enter your message">HELP</textarea>
        </div>
        <div class="cl-grid">
          <div class="cl-field">
            <label for="clKey">2×2 Key Matrix (a,b,c,d)</label>
            <input id="clKey" value="3,3,2,5">
          </div>
          <div class="cl-field">
            <label for="clMode">Operation</label>
            <select id="clMode">
              <option value="encrypt">Encrypt</option>
              <option value="decrypt">Decrypt</option>
            </select>
          </div>
        </div>
        <div class="cl-actions">
          <button class="cl-btn primary" id="clRun">RUN HILL CIPHER</button>
        </div>
        <div class="cl-warning">
          The key matrix must be invertible modulo 26. The default matrix is [[3,3],[2,5]]. An X may be added when the message has an odd number of letters.
        </div>`;
    } else if (activeAlgorithm === "des") {
      body = `
        <div class="cl-field">
          <label for="clInput">Message / Base64 ciphertext</label>
          <textarea id="clInput" placeholder="Enter plaintext to encrypt or Base64 ciphertext to decrypt">HELLO WORLD</textarea>
        </div>
        <div class="cl-grid">
          <div class="cl-field">
            <label for="clKey">DES Key (exactly 8 characters)</label>
            <input id="clKey" value="12345678" maxlength="8">
          </div>
          <div class="cl-field">
            <label for="clMode">Operation</label>
            <select id="clMode">
              <option value="encrypt">Encrypt</option>
              <option value="decrypt">Decrypt</option>
            </select>
          </div>
        </div>
        <div class="cl-actions">
          <button class="cl-btn primary" id="clRun">RUN DES</button>
        </div>
        <div class="cl-warning">
          DES is obsolete and insecure. This historical demonstration uses DES-ECB with PKCS7 padding through CryptoJS. Do not use it for real data.
        </div>`;
    } else if (activeAlgorithm === "aes") {
      body = `
        <div class="cl-field">
          <label for="clInput">Message / Encrypted package</label>
          <textarea id="clInput" placeholder="Enter text to encrypt, or paste the complete JSON package to decrypt">HELLO WORLD</textarea>
        </div>
        <div class="cl-field">
          <label for="clKey">Passphrase</label>
          <input id="clKey" type="password" value="museum-demo-passphrase" autocomplete="off">
        </div>
        <div class="cl-actions">
          <button class="cl-btn primary" id="clRun">ENCRYPT WITH AES-GCM</button>
          <button class="cl-btn" id="clAesDecrypt">DECRYPT PACKAGE</button>
        </div>
        <div class="cl-warning">
          AES-GCM uses a fresh random salt and IV for every encryption. Keep the passphrase safe; the encrypted JSON package contains the salt, IV, and ciphertext, but not the passphrase.
        </div>`;
    } else if (activeAlgorithm === "rsa") {
      body = `
        <div class="cl-field">
          <label for="clInput">Message / Base64 ciphertext</label>
          <textarea id="clInput" placeholder="Enter a short message to encrypt">HELLO FROM THE CRYPTO MUSEUM</textarea>
        </div>
        <div class="cl-actions">
          <button class="cl-btn" id="clRsaGenerate">GENERATE RSA-2048 KEY PAIR</button>
          <button class="cl-btn primary" id="clRun">ENCRYPT MESSAGE</button>
          <button class="cl-btn" id="clRsaDecrypt">DECRYPT CIPHERTEXT</button>
        </div>
        <div class="cl-status" id="clKeyStatus">No RSA key pair generated yet.</div>
        <div class="cl-warning">
          Generate a key pair before encrypting. This demo keeps the private key in memory only; refreshing the page clears it. RSA-OAEP with SHA-256 accepts short messages only (about 190 bytes with a 2048-bit key).
        </div>`;
    } else if (activeAlgorithm === "sha256") {
      body = `
        <div class="cl-field">
          <label for="clInput">Text to hash</label>
          <textarea id="clInput" placeholder="Enter any text">HELLO</textarea>
        </div>
        <div class="cl-actions">
          <button class="cl-btn primary" id="clRun">GENERATE SHA-256 HASH</button>
        </div>
        <div class="cl-warning">
          SHA-256 is a one-way hash function, not encryption. It does not use a decryption key, and the original message cannot be recovered from the digest.
        </div>`;
    }

    panel.innerHTML = shared + body + `
      <div class="cl-field">
        <label>Result</label>
        <div class="cl-output" id="clOutput">Your result will appear here.</div>
      </div>
      <div class="cl-status" id="clStatus" aria-live="polite"></div>`;

    const run = $("#clRun", panel);
    if (run) run.addEventListener("click", runCurrentOperation);

    const aesDecrypt = $("#clAesDecrypt", panel);
    if (aesDecrypt) aesDecrypt.addEventListener("click", decryptAES);

    const rsaGenerate = $("#clRsaGenerate", panel);
    if (rsaGenerate) rsaGenerate.addEventListener("click", generateRSA);

    const rsaDecrypt = $("#clRsaDecrypt", panel);
    if (rsaDecrypt) rsaDecrypt.addEventListener("click", decryptRSA);
  }

  function setResult(value, status = "Operation completed.") {
    const output = $("#clOutput");
    const statusBox = $("#clStatus");
    if (output) output.textContent = value;
    if (statusBox) statusBox.textContent = status;
  }

  function inputValue(id) {
    const el = document.getElementById(id);
    return el ? el.value : "";
  }

  function cleanLetters(text) {
    return text.toUpperCase().replace(/J/g, "I").replace(/[^A-Z]/g, "");
  }

  function caesar(text, shift) {
    return [...text].map(ch => {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        return String.fromCharCode(65 + ((code - 65 + shift + 2600) % 26));
      }
      if (code >= 97 && code <= 122) {
        return String.fromCharCode(97 + ((code - 97 + shift + 2600) % 26));
      }
      return ch;
    }).join("");
  }

  function playfairSquare(key) {
    const alphabet = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
    const chars = cleanLetters(key) + alphabet;
    const unique = [...new Set(chars)].filter(ch => ch !== "J");
    return Array.from({ length: 5 }, (_, r) => unique.slice(r * 5, r * 5 + 5));
  }

  function playfairPairs(text, decrypting) {
    const s = cleanLetters(text);

    if (decrypting) {
      if (s.length % 2) {
        throw new Error("Playfair ciphertext must contain an even number of letters.");
      }
      return s.match(/.{2}/g) || [];
    }

    const pairs = [];
    for (let i = 0; i < s.length;) {
      const first = s[i];
      const second = s[i + 1];

      if (!second) {
        pairs.push(first + "X");
        i++;
      } else if (first === second) {
        pairs.push(first + "X");
        i++;
      } else {
        pairs.push(first + second);
        i += 2;
      }
    }
    return pairs;
  }

  function playfair(text, key, decrypting) {
    const square = playfairSquare(key);

    const locate = ch => {
      for (let r = 0; r < 5; r++) {
        const c = square[r].indexOf(ch);
        if (c !== -1) return [r, c];
      }
      throw new Error("Invalid Playfair character.");
    };

    return playfairPairs(text, decrypting).map(pair => {
      const [r1, c1] = locate(pair[0]);
      const [r2, c2] = locate(pair[1]);

      if (r1 === r2) {
        const step = decrypting ? 4 : 1;
        return square[r1][(c1 + step) % 5] +
               square[r2][(c2 + step) % 5];
      }

      if (c1 === c2) {
        const step = decrypting ? 4 : 1;
        return square[(r1 + step) % 5][c1] +
               square[(r2 + step) % 5][c2];
      }

      return square[r1][c2] + square[r2][c1];
    }).join("");
  }

  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  function modInverse(a, m) {
    a = mod(a, m);
    for (let x = 1; x < m; x++) {
      if (mod(a * x, m) === 1) return x;
    }
    throw new Error("The key matrix is not invertible modulo 26.");
  }

  function hill(text, keyText, decrypting) {
    const values = keyText.split(",").map(v => Number(v.trim()));

    if (values.length !== 4 || values.some(v => !Number.isInteger(v))) {
      throw new Error("Enter four integer values, for example: 3,3,2,5.");
    }

    let [a, b, c, d] = values.map(v => mod(v, 26));

    if (decrypting) {
      const detInv = modInverse(a * d - b * c, 26);
      [a, b, c, d] = [
        mod(detInv * d, 26),
        mod(-detInv * b, 26),
        mod(-detInv * c, 26),
        mod(detInv * a, 26)
      ];
    }

    let s = cleanLetters(text);
    if (!s.length) throw new Error("Enter at least one English letter.");
    if (s.length % 2) s += "X";

    let result = "";
    for (let i = 0; i < s.length; i += 2) {
      const x = s.charCodeAt(i) - 65;
      const y = s.charCodeAt(i + 1) - 65;

      result += String.fromCharCode(65 + mod(a * x + b * y, 26));
      result += String.fromCharCode(65 + mod(c * x + d * y, 26));
    }
    return result;
  }

  async function runCurrentOperation() {
    try {
      const text = inputValue("clInput");
      const key = inputValue("clKey");
      const mode = inputValue("clMode");

      if (activeAlgorithm === "caesar") {
        const shift = Number(key);
        if (!Number.isInteger(shift) || shift < 0 || shift > 25) {
          throw new Error("Shift must be an integer between 0 and 25.");
        }
        setResult(caesar(text, mode === "decrypt" ? -shift : shift));
        return;
      }

      if (activeAlgorithm === "playfair") {
        if (!cleanLetters(key)) throw new Error("Enter a valid keyword.");
        setResult(playfair(text, key, mode === "decrypt"));
        return;
      }

      if (activeAlgorithm === "hill") {
        setResult(hill(text, key, mode === "decrypt"));
        return;
      }

      if (activeAlgorithm === "des") {
        if (key.length !== 8) {
          throw new Error("DES key must contain exactly 8 characters.");
        }
        const result = await runDES(text, key, mode);
        setResult(result);
        return;
      }

      if (activeAlgorithm === "aes") {
        await encryptAES();
        return;
      }

      if (activeAlgorithm === "rsa") {
        await encryptRSA();
        return;
      }

      if (activeAlgorithm === "sha256") {
        const result = await sha256(text);
        setResult(result, "SHA-256 digest generated successfully.");
      }
    } catch (error) {
      setResult("Operation failed.", error.message || String(error));
    }
  }

  function loadCryptoJS() {
    if (window.CryptoJS) return Promise.resolve(window.CryptoJS);

    if (window.cryptoJSPromise) return window.cryptoJSPromise;

    window.cryptoJSPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/crypto-js/4.2.0/crypto-js.min.js";
      script.onload = () => {
        if (window.CryptoJS) resolve(window.CryptoJS);
        else reject(new Error("CryptoJS loaded but is unavailable."));
      };
      script.onerror = () => reject(new Error("Could not load CryptoJS. Check your internet connection."));
      document.head.appendChild(script);
    });

    return window.cryptoJSPromise;
  }

  async function runDES(message, key, mode) {
    const CryptoJS = await loadCryptoJS();
    const keyWords = CryptoJS.enc.Utf8.parse(key);

    if (mode === "encrypt") {
      const encrypted = CryptoJS.DES.encrypt(
        message,
        keyWords,
        {
          mode: CryptoJS.mode.ECB,
          padding: CryptoJS.pad.Pkcs7
        }
      );
      return encrypted.toString();
    }

    const decrypted = CryptoJS.DES.decrypt(
      message.trim(),
      keyWords,
      {
        mode: CryptoJS.mode.ECB,
        padding: CryptoJS.pad.Pkcs7
      }
    );

    const result = decrypted.toString(CryptoJS.enc.Utf8);
    if (!result) throw new Error("Decryption failed. Check the ciphertext and key.");
    return result;
  }

  function ensureWebCrypto() {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("Web Crypto is unavailable. Run the project using localhost or HTTPS.");
    }
  }

  function toBase64(bytes) {
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
  }

  function fromBase64(value) {
    const binary = atob(value);
    return Uint8Array.from(binary, ch => ch.charCodeAt(0));
  }

  function bytesToHex(bytes) {
    return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
  }

  async function deriveAESKey(passphrase, salt) {
    ensureWebCrypto();

    const encoder = new TextEncoder();
    const material = await crypto.subtle.importKey(
      "raw",
      encoder.encode(passphrase),
      "PBKDF2",
      false,
      ["deriveKey"]
    );

    return crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt,
        iterations: 250000,
        hash: "SHA-256"
      },
      material,
      {
        name: "AES-GCM",
        length: 256
      },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function encryptAES() {
    ensureWebCrypto();

    const message = inputValue("clInput");
    const passphrase = inputValue("clKey");

    if (!message) throw new Error("Enter a message to encrypt.");
    if (!passphrase) throw new Error("Enter a passphrase.");

    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveAESKey(passphrase, salt);

    const encrypted = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      key,
      new TextEncoder().encode(message)
    );

    const packageData = {
      algorithm: "AES-256-GCM",
      kdf: "PBKDF2-SHA256",
      iterations: 250000,
      salt: toBase64(salt),
      iv: toBase64(iv),
      ciphertext: toBase64(new Uint8Array(encrypted))
    };

    setResult(JSON.stringify(packageData, null, 2),
      "AES-GCM encryption successful. Copy the complete JSON package to decrypt later.");
  }

  async function decryptAES() {
    try {
      ensureWebCrypto();

      const raw = inputValue("clInput");
      const passphrase = inputValue("clKey");

      if (!raw.trim()) throw new Error("Paste the encrypted JSON package.");
      if (!passphrase) throw new Error("Enter the original passphrase.");

      const packageData = JSON.parse(raw);

      if (packageData.algorithm !== "AES-256-GCM") {
        throw new Error("This is not a supported AES-GCM package.");
      }

      const salt = fromBase64(packageData.salt);
      const iv = fromBase64(packageData.iv);
      const ciphertext = fromBase64(packageData.ciphertext);

      const key = await deriveAESKey(passphrase, salt);

      const decrypted = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv },
        key,
        ciphertext
      );

      const result = new TextDecoder().decode(decrypted);
      setResult(result, "AES-GCM decryption successful.");
    } catch (error) {
      setResult("Decryption failed.", error.message || "Wrong passphrase or invalid ciphertext.");
    }
  }

  async function generateRSA() {
    try {
      ensureWebCrypto();

      rsaKeyPair = await crypto.subtle.generateKey(
        {
          name: "RSA-OAEP",
          modulusLength: 2048,
          publicExponent: new Uint8Array([1, 0, 1]),
          hash: "SHA-256"
        },
        true,
        ["encrypt", "decrypt"]
      );

      const status = $("#clKeyStatus");
      if (status) {
        status.textContent = "RSA-2048 key pair generated. Public and private keys are ready in memory.";
      }

      setResult("RSA-2048 key pair generated successfully.",
        "You can now encrypt a short message using the public key.");
    } catch (error) {
      setResult("Key generation failed.", error.message || String(error));
    }
  }

  async function encryptRSA() {
    ensureWebCrypto();

    if (!rsaKeyPair) {
      throw new Error("Generate an RSA key pair first.");
    }

    const message = inputValue("clInput");
    if (!message) throw new Error("Enter a message to encrypt.");

    const encrypted = await crypto.subtle.encrypt(
      { name: "RSA-OAEP" },
      rsaKeyPair.publicKey,
      new TextEncoder().encode(message)
    );

    setResult(toBase64(new Uint8Array(encrypted)),
      "RSA encryption successful. Copy the Base64 ciphertext before decrypting.");
  }

  async function decryptRSA() {
    try {
      ensureWebCrypto();

      if (!rsaKeyPair) {
        throw new Error("Generate the RSA key pair first. The private key is stored only in memory.");
      }

      const ciphertext = inputValue("clInput").trim();
      if (!ciphertext) throw new Error("Paste the Base64 ciphertext.");

      const decrypted = await crypto.subtle.decrypt(
        { name: "RSA-OAEP" },
        rsaKeyPair.privateKey,
        fromBase64(ciphertext)
      );

      setResult(new TextDecoder().decode(decrypted),
        "RSA decryption successful.");
    } catch (error) {
      setResult("RSA decryption failed.", error.message || String(error));
    }
  }

  async function sha256(message) {
    ensureWebCrypto();

    const digest = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(message)
    );

    return bytesToHex(new Uint8Array(digest));
  }

  function installLaunchButton() {
    if (document.getElementById("cryptoLabLaunch")) return true;

    const intro = document.getElementById("cryptoIntroScreen");
    if (!intro) return false;

    const startButton = document.getElementById("startButton");
    if (!startButton) return false;

    const button = document.createElement("button");
    button.id = "cryptoLabLaunch";
    button.type = "button";
    button.textContent = "⚡ OPEN PRACTICAL CRYPTO LAB";

    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      openLab();
    });

    startButton.insertAdjacentElement("afterend", button);
    return true;
  }

  function initialize() {
    addStyles();
    buildOverlay();

    if (installLaunchButton()) return;

    const observer = new MutationObserver(() => {
      if (installLaunchButton()) {
        observer.disconnect();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Stop watching after 30 seconds if the intro has not appeared.
    window.setTimeout(() => observer.disconnect(), 30000);
  }

  // Prevent museum movement controls from responding while the lab is open.
  document.addEventListener("keydown", event => {
    if (!window.cryptoLabOpen) return;

    if (event.key === "Escape") {
      event.preventDefault();
      event.stopImmediatePropagation();
      closeLab();
      return;
    }

    event.stopImmediatePropagation();
  }, true);

  // Release pointer lock when entering the lab.
  const originalOpenLab = openLab;
  openLab = function () {
    if (document.pointerLockElement && document.exitPointerLock) {
      document.exitPointerLock();
    }
    originalOpenLab();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }

  // Expose small controls for debugging from the browser console.
  window.CryptoLab = {
    open: openLab,
    close: closeLab,
    algorithms: algorithms.map(a => a.name)
  };

})();
