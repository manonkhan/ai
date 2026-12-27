// Calm 2D Line-Art Dhaka Scene (Soft Gray Palette):
// 3 Characters in Back + 4 in Front, Smooth Rounded Trees,
// 10% Opacity Line-Art Road & Markings, Non-Overlapping Messenger Chats (Blue Up, Reply Bottom)
(function () {
  const canvas = document.getElementById("lineArtWorld");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let W = 0;
  let H = 0;
  let dpr = 1;
  let time = 0;

  const INK = "#475569";
  const INK_LIGHT = "#94a3b8";

  // Cute Web Audio Synthesizer
  let audioCtx = null;
  const soundEnabled = true;

  function unlockAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function playCuteSound(type) {
    if (!soundEnabled || !audioCtx || audioCtx.state !== "running") return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "pop") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(840, now + 0.08);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.start(now);
        osc.stop(now + 0.095);
      } else if (type === "angry") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(210, now + 0.12);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        osc.start(now);
        osc.stop(now + 0.135);
      } else if (type === "hurt") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(240, now + 0.18);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        osc.start(now);
        osc.stop(now + 0.195);
      } else if (type === "jump") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(620, now + 0.11);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.125);
      }
    } catch (_) {}
  }

  const logoDomains = {
    GPT: "chatgpt.com",
    CLD: "claude.ai",
    GEM: "gemini.google.com",
    PS: "adobe.com",
    CAP: "capcut.com",
    CUR: "cursor.com",
    HF: "higgsfield.ai",
    GPLUS: "gemini.google.com"
  };

  const loadedLogos = {};
  Object.entries(logoDomains).forEach(([key, domain]) => {
    const img = new Image();
    img.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
    loadedLogos[key] = img;
  });

  const heroQuestions = [
    "Google Plus?",
    "ChatGPT please?",
    "Claude Pro?",
    "Gemini AI?",
    "Adobe AI?",
    "Cursor Pro?"
  ];
  let questionIdx = 1;

  const hurtReactions = [
    "Nobody helps.",
    "So hurt.",
    "Need AI."
  ];
  let hurtIdx = 0;

  // Front line #1: Red-Head Hero
  const redMan = {
    xRatio: 0.22,
    yRatio: 0.90,
    targetXRatio: null,
    targetYRatio: null,
    facing: 1,
    walkCycle: 0,
    jumpY: 0,
    jumpVy: 0,
    bubble: "Google Plus?",
    bubbleTimer: 260,
    typingTimer: 0,
    hurtTimer: 180,
    autoTimer: 180
  };

  const keys = { left: false, right: false, up: false, down: false };

  const clouds = [
    { xRatio: 0.14, y: 22, scale: 0.85, speed: 0.000045 },
    { xRatio: 0.48, y: 16, scale: 0.72, speed: 0.000035 },
    { xRatio: 0.80, y: 24, scale: 0.9, speed: 0.00004 }
  ];

  const airItems = Array.from({ length: 16 }, (_, i) => ({
    kind: i % 2 === 0 ? "leaf" : "paper",
    xRatio: Math.random(),
    y: 25 + Math.random() * 145,
    vx: 0.0002 + Math.random() * 0.00022,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.016,
    size: 0.8 + Math.random() * 0.45
  }));

  // 4 Characters in Back + 4 in Front (Higgsfield, Google AI Plus desk, Adobe desk, Cursor) + Red-Head Hero
  const npcs = [
    // Back line (3)
    { side: "far", xRatio: 0.24, yRatio: 0.44, persona: "woman", aiKey: "GPT", reply: "No way.", angryTimer: 0, jumpY: 0, jumpVy: 0, bubbleTimer: 0, typingTimer: 0 },
    { side: "far", xRatio: 0.50, yRatio: 0.44, persona: "man", aiKey: "CLD", reply: "Go away.", angryTimer: 0, jumpY: 0, jumpVy: 0, bubbleTimer: 0, typingTimer: 0 },
    { side: "far", xRatio: 0.76, yRatio: 0.44, persona: "kid", aiKey: "CAP", reply: "I'm busy.", angryTimer: 0, jumpY: 0, jumpVy: 0, bubbleTimer: 0, typingTimer: 0 },

    // Front line (4 AI + 1 Red-Head Hero): Higgsfield first left, then Google AI Plus (desk), Adobe (desk), Cursor
    { side: "near", xRatio: 0.11, yRatio: 0.90, persona: "man", pose: "stand", aiKey: "HF", reply: "Rendering now.", angryTimer: 0, jumpY: 0, jumpVy: 0, bubbleTimer: 0, typingTimer: 0 },
    { side: "near", xRatio: 0.32, yRatio: 0.90, persona: "woman", pose: "desk", aiKey: "GPLUS", reply: "Using Gemini.", angryTimer: 0, jumpY: 0, jumpVy: 0, bubbleTimer: 0, typingTimer: 0 },
    { side: "near", xRatio: 0.58, yRatio: 0.90, persona: "woman", pose: "desk", aiKey: "PS", reply: "Leave me.", angryTimer: 0, jumpY: 0, jumpVy: 0, bubbleTimer: 0, typingTimer: 0 },
    { side: "near", xRatio: 0.82, yRatio: 0.90, persona: "man", pose: "stand", aiKey: "CUR", reply: "Not now.", angryTimer: 0, jumpY: 0, jumpVy: 0, bubbleTimer: 0, typingTimer: 0 }
  ];

  // Track placed bubble boxes each frame so chats NEVER overlap
  let placedBubbles = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.parentElement.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawDhakaSkyline(baseY) {
    ctx.save();
    ctx.strokeStyle = "rgba(100, 116, 139, 0.12)";
    ctx.fillStyle = "rgba(100, 116, 139, 0.015)";
    ctx.lineWidth = 1.1;
    ctx.lineJoin = "round";

    const sX = W * 0.06;
    const sW = W * 0.15;
    ctx.beginPath();
    ctx.rect(sX, baseY - 38, sW, 38);
    ctx.rect(sX + sW * 0.22, baseY - 52, sW * 0.56, 52);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(sX + sW * 0.5, baseY - 26, 6, 0, Math.PI * 2);
    ctx.stroke();

    const mX = W * 0.29;
    ctx.save();
    ctx.fillStyle = "rgba(239, 65, 45, 0.11)";
    ctx.beginPath();
    ctx.arc(mX, baseY - 22, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.moveTo(mX - 6, baseY);
    ctx.lineTo(mX - 6, baseY - 42);
    ctx.lineTo(mX + 6, baseY - 42);
    ctx.lineTo(mX + 6, baseY);
    ctx.rect(mX - 15, baseY - 30, 5, 30);
    ctx.rect(mX + 10, baseY - 30, 5, 30);
    ctx.stroke();

    const hX = W * 0.37;
    const hW = W * 0.18;
    ctx.beginPath();
    ctx.moveTo(hX, baseY);
    ctx.quadraticCurveTo(hX + hW * 0.25, baseY - 34, hX + hW * 0.5, baseY);
    ctx.quadraticCurveTo(hX + hW * 0.75, baseY - 42, hX + hW, baseY);
    ctx.stroke();

    const lX = W * 0.59;
    const lW = W * 0.13;
    ctx.beginPath();
    ctx.rect(lX, baseY - 32, lW, 32);
    ctx.arc(lX + lW * 0.5, baseY - 32, 10, Math.PI, 0);
    ctx.moveTo(lX - 4, baseY);
    ctx.lineTo(lX - 4, baseY - 46);
    ctx.moveTo(lX + lW + 4, baseY);
    ctx.lineTo(lX + lW + 4, baseY - 46);
    ctx.stroke();

    const smX = W * 0.85;
    const smH = 84;
    ctx.beginPath();
    [46, 34, 23, 12].forEach((halfW, idx) => {
      const peak = baseY - (smH - idx * 12);
      ctx.moveTo(smX - halfW, baseY);
      ctx.lineTo(smX, peak);
      ctx.lineTo(smX + halfW, baseY);
    });
    ctx.stroke();

    ctx.restore();
  }

  // Simple Continuous Single-Line Botanical Floral Tree (matching uploaded reference)
  function drawBotanicalTree(x, groundY, scale, swayPhase) {
    const sway = Math.sin(time * 0.015 + swayPhase) * 1.3;
    ctx.save();
    ctx.translate(x, groundY);
    ctx.scale(scale, scale);
    ctx.strokeStyle = "rgba(100, 116, 139, 0.45)";
    ctx.lineWidth = 1.35;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Continuous flared ground-to-trunk curve
    ctx.beginPath();
    ctx.moveTo(-22, 0);
    ctx.quadraticCurveTo(-4, 0, -2.5, -18);
    ctx.quadraticCurveTo(-2, -32, -8 + sway * 0.3, -44);
    ctx.moveTo(22, 0);
    ctx.quadraticCurveTo(4, 0, 2.5, -18);
    ctx.quadraticCurveTo(2, -32, 8 + sway * 0.3, -42);
    ctx.stroke();

    // Flowing organic branches + small oval leaves + 3-petal blossoms
    const branches = [
      { tx: -22 + sway, ty: -48, cx: -10, cy: -36 },
      { tx: -16 + sway, ty: -64, cx: -8, cy: -48 },
      { tx: 0 + sway, ty: -72, cx: -2, cy: -52 },
      { tx: 16 + sway, ty: -63, cx: 8, cy: -48 },
      { tx: 23 + sway, ty: -47, cx: 12, cy: -36 }
    ];

    branches.forEach((b, i) => {
      ctx.beginPath();
      ctx.moveTo(i < 2 ? -2 : i === 2 ? 0 : 2, -26);
      ctx.quadraticCurveTo(b.cx, b.cy, b.tx, b.ty);
      ctx.stroke();

      // Small oval leaf along branch
      const lx = (b.cx + b.tx) * 0.5;
      const ly = (b.cy + b.ty) * 0.5;
      ctx.beginPath();
      ctx.ellipse(lx + (i % 2 === 0 ? -4 : 4), ly, 4.2, 2.2, i % 2 === 0 ? -0.5 : 0.5, 0, Math.PI * 2);
      ctx.stroke();

      // Simple 3-petal tulip blossom at branch tip
      ctx.beginPath();
      ctx.arc(b.tx, b.ty - 3.5, 4.5, 0, Math.PI);
      ctx.moveTo(b.tx - 4.5, b.ty - 3.5);
      ctx.quadraticCurveTo(b.tx - 2.5, b.ty - 9, b.tx, b.ty - 5.5);
      ctx.quadraticCurveTo(b.tx + 2.5, b.ty - 9, b.tx + 4.5, b.ty - 3.5);
      ctx.stroke();
    });

    ctx.restore();
  }

  function drawCloud(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-24, 6);
    ctx.quadraticCurveTo(-30, -4, -16, -6);
    ctx.quadraticCurveTo(-8, -16, 6, -10);
    ctx.quadraticCurveTo(18, -14, 22, -2);
    ctx.quadraticCurveTo(30, 2, 24, 6);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  function drawAirItems() {
    airItems.forEach((item) => {
      const x = item.xRatio * W;
      const y = item.y + Math.sin(time * 0.025 + item.phase) * 5;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(item.rot);
      ctx.scale(item.size, item.size);

      if (item.kind === "paper") {
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "rgba(100, 116, 139, 0.42)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(-5, -3.5, 10, 7, 1.5);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = "rgba(100, 116, 139, 0.14)";
        ctx.strokeStyle = "rgba(100, 116, 139, 0.42)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-5, 0);
        ctx.quadraticCurveTo(0, -4.5, 5, 0);
        ctx.quadraticCurveTo(0, 4.5, -5, 0);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  // Non-overlapping Official Minimal Modern Rounded Chat Box (Dark Gray Hero UP, Light Gray Reply BOTTOM)
  function drawMessengerBubble(x, preferredY, text, tone = "friend", isTyping = false) {
    ctx.save();
    ctx.font = "500 10px Inter, sans-serif";
    const hasGooglePlus = !isTyping && tone === "hero" && text.toLowerCase().includes("google plus");
    const extraIconW = hasGooglePlus ? 24 : 0;
    const padX = 10;
    const w = isTyping ? 36 : Math.ceil(ctx.measureText(text).width) + padX * 2 + extraIconW;
    const h = 22;
    const bx = Math.max(8, Math.min(W - w - 8, x - w / 2));
    let by = Math.max(h + 6, preferredY);

    // Prevent overlapping any already-placed bubble
    for (let attempt = 0; attempt < 6; attempt++) {
      const top = by - h;
      const bottom = by + 6;
      const collides = placedBubbles.some(
        (b) => bx < b.right + 4 && bx + w > b.left - 4 && top < b.bottom + 3 && bottom > b.top - 3
      );
      if (!collides) break;
      by += tone === "hero" ? -(h + 6) : h + 6;
      by = Math.max(h + 4, Math.min(H - 8, by));
    }

    placedBubbles.push({ left: bx, right: bx + w, top: by - h, bottom: by + 6 });

    // Official minimal modern palette: Dark Gray for Hero, Light Gray for Replies
    if (tone === "hero") {
      ctx.fillStyle = "#334155";
      ctx.strokeStyle = "#334155";
    } else {
      ctx.fillStyle = "#f1f5f9";
      ctx.strokeStyle = "#cbd5e1";
    }
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.roundRect(bx, by - h, w, h, 11);
    ctx.fill();
    if (tone !== "hero") ctx.stroke();

    // Smooth rounded chat tail
    const tailX = Math.max(bx + 10, Math.min(bx + w - 10, x));
    ctx.beginPath();
    ctx.moveTo(tailX - 4, by);
    ctx.lineTo(tailX, by + 4.5);
    ctx.lineTo(tailX + 4, by);
    ctx.closePath();
    ctx.fill();

    if (isTyping) {
      for (let d = 0; d < 3; d++) {
        const bounce = Math.sin(time * 0.14 - d * 0.9) * 1.5;
        ctx.fillStyle = tone === "hero" ? "#ffffff" : "#64748b";
        ctx.beginPath();
        ctx.arc(bx + 11 + d * 7, by - h / 2 + bounce, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (hasGooglePlus) {
      const gImg = loadedLogos.GPLUS;
      const iconX = bx + 14;
      const iconY = by - h / 2;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(iconX, iconY, 6.5, 0, Math.PI * 2);
      ctx.fill();
      if (gImg && gImg.complete && gImg.naturalWidth > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(iconX, iconY, 5, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(gImg, iconX - 5, iconY - 5, 10, 10);
        ctx.restore();
      } else {
        ctx.fillStyle = "#334155";
        ctx.font = "700 7px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("G+", iconX, iconY + 0.5);
      }

      ctx.fillStyle = "#ffffff";
      ctx.font = "500 10px Inter, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(text, bx + 24, iconY + 0.5);
    } else {
      ctx.fillStyle = tone === "hero" ? "#ffffff" : "#334155";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, bx + w / 2, by - h / 2 + 0.5);
    }

    ctx.restore();
  }

  function drawFlyingAiBot(x, y, aiKey, bobOffset, humanX, humanY, scale = 1) {
    const hoverY = y + Math.sin(time * 0.025 + bobOffset) * 2.8;
    const hoverX = x + Math.cos(time * 0.02 + bobOffset) * 1.8;

    ctx.save();
    ctx.setLineDash([2, 2.5]);
    ctx.strokeStyle = "rgba(239, 65, 45, 0.28)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(humanX, humanY);
    ctx.lineTo(hoverX, hoverY + 8 * scale);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.translate(hoverX, hoverY);
    ctx.scale(scale, scale);

    const wing = Math.sin(time * 0.09 + bobOffset) * 0.2;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(-16, 0, 4.2, 2, -0.3 + wing, 0, Math.PI * 2);
    ctx.ellipse(16, 0, 4.2, 2, 0.3 - wing, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.roundRect(-13, -13, 26, 26, 8);
    ctx.fill();
    ctx.stroke();

    const img = loadedLogos[aiKey];
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(-10, -10, 20, 20, 5);
      ctx.clip();
      ctx.drawImage(img, -10, -10, 20, 20);
      ctx.restore();
    } else {
      ctx.fillStyle = INK;
      ctx.font = "700 7.5px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(aiKey, 0, 0.5);
    }
    ctx.restore();
  }

  function drawCharacter(x, groundY, opts) {
    const {
      isRedHero = false,
      isHurt = false,
      isAngry = false,
      persona = "man",
      pose = "stand",
      facing = 1,
      walkCycle = 0,
      jumpY = 0,
      aiKey = null,
      bobOffset = 0,
      bubble = "",
      bubbleTimer = 0,
      typingTimer = 0,
      scale = 1
    } = opts;

    const y = groundY + jumpY;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (pose === "desk") {
      // Minimal 2D Desk & Laptop (for Google AI Plus & Adobe working on a desk!)
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(-20, -16);
      ctx.lineTo(22, -16);
      ctx.moveTo(-15, -16);
      ctx.lineTo(-15, 0);
      ctx.moveTo(17, -16);
      ctx.lineTo(17, 0);
      ctx.stroke();

      // Laptop on desk
      ctx.beginPath();
      ctx.moveTo(1, -17);
      ctx.lineTo(13, -17);
      ctx.lineTo(17, -28);
      ctx.stroke();

      const typingBob = Math.sin(time * 0.14 + bobOffset) * 1.1;
      const hx = -9;
      const hy = -35 + typingBob;

      if (persona === "woman") {
        ctx.beginPath();
        ctx.arc(hx, hy, 6.4, Math.PI * 0.85, Math.PI * 2.15);
        ctx.lineTo(hx - 5.5, hy + 9);
        ctx.stroke();
      }

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(hx, hy, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(hx + 2, hy - 0.5, 0.9, 0, Math.PI * 2);
      ctx.fill();

      // Seated torso
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(hx - 4, hy + 6, 8, 12, 2);
      ctx.fill();
      ctx.stroke();

      // Typing arm
      ctx.beginPath();
      ctx.moveTo(hx + 2, hy + 10);
      ctx.lineTo(4, -18);
      ctx.stroke();

      ctx.restore();

      if (aiKey) {
        drawFlyingAiBot(x + 16 * scale, y - 50 * scale, aiKey, bobOffset, x, y - 35 * scale, scale);
      }

      const bubbleY = y - 62 * scale;
      if (typingTimer > 0) {
        drawMessengerBubble(x, bubbleY, "", "friend", true);
      } else if (bubbleTimer > 0 && bubble) {
        drawMessengerBubble(x, bubbleY, bubble, isAngry ? "angry" : "friend", false);
      }
      return;
    }

    const legSwing = Math.sin(walkCycle) * 4.5;
    const armWave = Math.sin(time * 0.03 + bobOffset) * 1.8;

    ctx.beginPath();
    ctx.moveTo(-2, -12);
    ctx.lineTo(-3.5 + legSwing, 0);
    ctx.moveTo(2, -12);
    ctx.lineTo(3.5 - legSwing, 0);
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    if (persona === "woman") {
      ctx.beginPath();
      ctx.moveTo(-3.5, -25);
      ctx.lineTo(3.5, -25);
      ctx.lineTo(6, -10);
      ctx.lineTo(-6, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.roundRect(-4.5, -25, 9, 13, 2.5);
      ctx.fill();
      ctx.stroke();
    }

    ctx.beginPath();
    if (isHurt) {
      ctx.moveTo(-4, -22);
      ctx.lineTo(-6, -12);
      ctx.moveTo(4, -22);
      ctx.lineTo(6, -12);
    } else if (isAngry) {
      ctx.moveTo(-4, -22);
      ctx.lineTo(-9, -30);
      ctx.moveTo(4, -22);
      ctx.lineTo(9, -30);
    } else {
      ctx.moveTo(-4, -22);
      ctx.lineTo(-7.5 * facing, -16);
      ctx.moveTo(4, -22);
      ctx.lineTo(8.5 * facing, -26 + armWave);
    }
    ctx.stroke();

    if (persona === "woman") {
      ctx.beginPath();
      ctx.arc(0, -31, 6.4, Math.PI * 0.85, Math.PI * 2.15);
      ctx.lineTo(5.5, -22);
      ctx.stroke();
    } else if (persona === "kid") {
      ctx.beginPath();
      ctx.arc(0, -32, 5.5, Math.PI, 0);
      ctx.lineTo(7.5 * facing, -32);
      ctx.stroke();
    }

    ctx.fillStyle = isRedHero ? "#ef412d" : "#ffffff";
    ctx.beginPath();
    ctx.arc(0, -31, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isRedHero ? "#ffffff" : INK;
    ctx.beginPath();
    ctx.arc(2 * facing, -31.5, 0.9, 0, Math.PI * 2);
    ctx.fill();

    if (isAngry) {
      ctx.strokeStyle = "#ef412d";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(0, -35);
      ctx.lineTo(4 * facing, -33);
      ctx.stroke();
    }

    ctx.restore();

    if (aiKey) {
      drawFlyingAiBot(x - 15 * scale, y - 44 * scale, aiKey, bobOffset, x, y - 31 * scale, scale);
    }

    // Blue (Hero) always UP (y - 84 * scale), Reply always BOTTOM (y - 54 * scale)
    const bubbleY = isRedHero ? y - 84 * scale : y - 54 * scale;
    if (typingTimer > 0) {
      drawMessengerBubble(x, bubbleY, "", isRedHero ? "hero" : "friend", true);
    } else if (bubbleTimer > 0 && bubble) {
      drawMessengerBubble(x, bubbleY, bubble, isRedHero ? "hero" : isAngry ? "angry" : "friend", false);
    }
  }

  function nextHeroQuestion() {
    const q = heroQuestions[questionIdx % heroQuestions.length];
    questionIdx++;
    return q;
  }

  function update() {
    time++;

    const speedX = 0.00095;
    const speedY = 0.0032;
    let moving = false;

    if (keys.left) {
      redMan.xRatio -= speedX;
      redMan.facing = -1;
      moving = true;
      redMan.targetXRatio = null;
    }
    if (keys.right) {
      redMan.xRatio += speedX;
      redMan.facing = 1;
      moving = true;
      redMan.targetXRatio = null;
    }
    if (keys.up) {
      redMan.yRatio -= speedY;
      moving = true;
      redMan.targetYRatio = null;
    }
    if (keys.down) {
      redMan.yRatio += speedY;
      moving = true;
      redMan.targetYRatio = null;
    }

    if (!moving && redMan.targetXRatio !== null && redMan.targetYRatio !== null) {
      const dx = redMan.targetXRatio - redMan.xRatio;
      const dy = redMan.targetYRatio - redMan.yRatio;
      if (Math.abs(dx) > 0.004 || Math.abs(dy) > 0.008) {
        if (Math.abs(dx) > 0.004) {
          redMan.xRatio += Math.sign(dx) * speedX;
          redMan.facing = dx > 0 ? 1 : -1;
        }
        if (Math.abs(dy) > 0.008) {
          redMan.yRatio += Math.sign(dy) * speedY;
        }
        moving = true;
      } else {
        redMan.targetXRatio = null;
        redMan.targetYRatio = null;
      }
    }

    if (moving) {
      redMan.walkCycle += 0.12;
      redMan.autoTimer = 0;
    } else {
      redMan.walkCycle = 0;
      redMan.autoTimer++;
      if (redMan.autoTimer > 300) {
        redMan.autoTimer = 0;
        const pick = npcs[Math.floor(Math.random() * npcs.length)];
        redMan.targetXRatio = pick.xRatio - 0.03;
        redMan.targetYRatio = pick.yRatio;
      }
    }

    redMan.xRatio = Math.max(0.05, Math.min(0.94, redMan.xRatio));
    redMan.yRatio = Math.max(0.44, Math.min(0.92, redMan.yRatio));

    if (redMan.jumpY < 0 || redMan.jumpVy !== 0) {
      redMan.jumpY += redMan.jumpVy;
      redMan.jumpVy += 0.45;
      if (redMan.jumpY >= 0) {
        redMan.jumpY = 0;
        redMan.jumpVy = 0;
      }
    }
    if (redMan.typingTimer > 0) redMan.typingTimer--;
    if (redMan.bubbleTimer > 0) redMan.bubbleTimer--;
    if (redMan.hurtTimer > 0) {
      redMan.hurtTimer--;
      if (redMan.hurtTimer === 1) {
        redMan.bubble = hurtReactions[hurtIdx % hurtReactions.length];
        hurtIdx++;
        redMan.bubbleTimer = 160;
        playCuteSound("hurt");
      }
    }

    npcs.forEach((npc) => {
      if (npc.jumpY < 0 || npc.jumpVy !== 0) {
        npc.jumpY += npc.jumpVy;
        npc.jumpVy += 0.45;
        if (npc.jumpY >= 0) {
          npc.jumpY = 0;
          npc.jumpVy = 0;
        }
      }
      if (npc.typingTimer > 0) npc.typingTimer--;
      if (npc.bubbleTimer > 0) npc.bubbleTimer--;
      if (npc.angryTimer > 0) npc.angryTimer--;

      const closeX = Math.abs(redMan.xRatio - npc.xRatio) < 0.04;
      const closeY = Math.abs(redMan.yRatio - npc.yRatio) < 0.06;

      if (closeX && closeY && npc.bubbleTimer === 0 && npc.typingTimer === 0) {
        redMan.bubble = nextHeroQuestion();
        redMan.bubbleTimer = 130;
        playCuteSound("pop");

        npc.typingTimer = 38;
        npc.bubbleTimer = 180;
        npc.angryTimer = 180;
        npc.jumpVy = -3.2;
        setTimeout(() => playCuteSound("angry"), 550);

        redMan.hurtTimer = 95;
      }
    });

    clouds.forEach((c) => {
      c.xRatio += c.speed;
      if (c.xRatio > 1.08) c.xRatio = -0.08;
    });

    airItems.forEach((item) => {
      item.xRatio += item.vx;
      item.rot += item.rotSpeed;
      if (item.xRatio > 1.06) {
        item.xRatio = -0.06;
        item.y = 25 + Math.random() * 145;
      }
    });
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    placedBubbles = [];

    const farSidewalkY = Math.round(H * 0.44);
    const roadTopY = farSidewalkY + 6;
    const roadBottomY = Math.round(H * 0.72);
    const nearSidewalkY = Math.round(H * 0.90);

    // 1. Low-Opacity Dhaka City Skyline
    drawDhakaSkyline(farSidewalkY);

    // 2. Slow Moving Clouds
    clouds.forEach((c) => drawCloud(c.xRatio * W, c.y, c.scale));

    // 3. Visible Line-Art Road on the Other Side & Clear Dashed Road Markings
    ctx.save();
    ctx.strokeStyle = "rgba(71, 85, 105, 0.16)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, farSidewalkY);
    ctx.lineTo(W, farSidewalkY);
    ctx.moveTo(0, roadTopY);
    ctx.lineTo(W, roadTopY);
    ctx.moveTo(0, roadBottomY);
    ctx.lineTo(W, roadBottomY);
    ctx.stroke();

    // Clear dashed center lane road markings
    ctx.setLineDash([16, 12]);
    ctx.strokeStyle = "rgba(71, 85, 105, 0.24)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, (roadTopY + roadBottomY) / 2);
    ctx.lineTo(W, (roadTopY + roadBottomY) / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Front walkway line
    ctx.strokeStyle = INK_LIGHT;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, nearSidewalkY);
    ctx.lineTo(W, nearSidewalkY);
    ctx.stroke();
    ctx.restore();

    // 4. Simple Single-Line Botanical Trees in Background
    drawBotanicalTree(W * 0.05, nearSidewalkY, 0.92, 0.2);
    drawBotanicalTree(W * 0.39, farSidewalkY, 0.72, 1.5);
    drawBotanicalTree(W * 0.93, nearSidewalkY, 0.90, 2.7);

    // 5. Air Simulation: Flying Papers & Leaves
    drawAirItems();

    // 6. Draw Hero FIRST for bubble placement priority (Blue UP), then NPCs (Reply BOTTOM)
    const drawList = [
      ...npcs.map((npc, idx) => ({
        yRatio: npc.yRatio,
        draw: () =>
          drawCharacter(npc.xRatio * W, H * npc.yRatio, {
            isAngry: npc.angryTimer > 0,
            persona: npc.persona,
            pose: npc.pose || "stand",
            facing: idx % 2 === 0 ? 1 : -1,
            aiKey: npc.aiKey,
            bobOffset: idx * 1.3,
            jumpY: npc.jumpY,
            bubble: npc.reply,
            bubbleTimer: npc.bubbleTimer,
            typingTimer: npc.typingTimer,
            scale: npc.side === "far" ? 0.78 : 0.92
          })
      })),
      {
        yRatio: redMan.yRatio,
        draw: () => {
          const depthScale = 0.78 + ((redMan.yRatio - 0.44) / (0.92 - 0.44)) * 0.22;
          drawCharacter(redMan.xRatio * W, H * redMan.yRatio, {
            isRedHero: true,
            isHurt: redMan.hurtTimer > 0,
            persona: "man",
            facing: redMan.facing,
            walkCycle: redMan.walkCycle,
            jumpY: redMan.jumpY,
            aiKey: null,
            bubble: redMan.bubble,
            bubbleTimer: redMan.bubbleTimer,
            typingTimer: redMan.typingTimer,
            scale: depthScale
          });
        }
      }
    ];

    drawList.sort((a, b) => a.yRatio - b.yRatio);
    drawList.forEach((item) => item.draw());
  }

  function loop() {
    update();
    render();
    requestAnimationFrame(loop);
  }

  canvas.addEventListener("click", (e) => {
    unlockAudio();
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    redMan.targetXRatio = Math.max(0.05, Math.min(0.94, clickX / W));
    redMan.targetYRatio = Math.max(0.44, Math.min(0.92, clickY / H));
    redMan.typingTimer = 28;
    redMan.bubble = nextHeroQuestion();
    redMan.bubbleTimer = 160;
    playCuteSound("pop");
  });

  window.addEventListener("keydown", (e) => {
    unlockAudio();
    if (document.activeElement && ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
      return;
    }
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = true;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = true;
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
      e.preventDefault();
      keys.up = true;
    }
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
      e.preventDefault();
      keys.down = true;
    }
    if (e.key === " " && redMan.jumpY === 0) {
      e.preventDefault();
      redMan.jumpVy = -5.5;
      playCuteSound("jump");
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = false;
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") keys.up = false;
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") keys.down = false;
  });

  window.addEventListener("resize", resize);
  resize();
  loop();
})();
