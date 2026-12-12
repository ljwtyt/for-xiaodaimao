/**
 * Crystal Silver-Blue Aurora Christmas Tree Engine (v4)
 * Faithfully crafted after the user's reference aesthetic:
 * - Deep cosmic midnight sky with emerald-cyan, violet & magenta upper Aurora Borealis curtains
 * - Angular snow-capped mountain ridge along the distant horizon over a dark glassy frozen lake
 * - Subtle aurora reflections on the ice + 4 wide sweeping dotted vortex ripple rings beneath the tree
 * - ~3,600 ultra-fine, razor-crisp silver-white & glacier-blue stardust sparkles sculpted into drooping pine tiers
 * - Signature wide-orbiting luminous silver-white spiral light ribbon wrapping from apex to icy ground
 * - Procedural translucent ice-crystal snowflakes, miniature golden filigree bells & tiny ruby/gold/emerald/sapphire jewel baubles
 * - Faceted 5-pointed silver crystalline Topper Star with sharp optical anamorphic lens-flare spikes
 * - Subtle translucent romantic "love code" whispers fading softly along the far-left night sky
 * - Full interactivity preserved: 360° orbit, wheel zoom, 3D Heart & Galaxy morph, wand trail, hold-to-charge shockwave, clickable charms
 */
class AuroraChristmasScene {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.callbacks = callbacks;

    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    // 4 Refined Night Palettes — #1 "冰晶极光" matches the reference photo directly!
    this.themes = [
      {
        id: "crystal",
        name: "冰晶极光",
        skyTop: "#02050d",
        skyMid: "#060e1f",
        skyBot: "#081426",
        lakeTop: "#071324",
        lakeBot: "#030914",
        auroraLeft: ["rgba(38, 226, 178, 0.34)", "rgba(139, 92, 246, 0.28)", "rgba(38, 226, 178, 0)"],
        auroraRight: ["rgba(192, 68, 176, 0.32)", "rgba(99, 102, 241, 0.26)", "rgba(34, 211, 168, 0.34)"],
        lakeReflectL: "rgba(45, 212, 191, 0.16)",
        lakeReflectR: "rgba(168, 85, 247, 0.15)",
        pineCore: "rgba(148, 197, 245, 0.08)",
        stardustColors: ["#ffffff", "#f0f9ff", "#dbeafe", "#bae6fd", "#93c5fd", "#e0e7ff"],
        ribbonCore: "#ffffff",
        ribbonInner: "rgba(224, 242, 254, 0.85)",
        ribbonGlow: "rgba(147, 197, 253, 0.34)",
        rippleColor: "#dbeafe",
        starCore: "#ffffff",
        starGlow: "rgba(191, 219, 254, 0.78)",
        heartColors: ["#ff6b8b", "#fda4af", "#fbcfe8", "#ffffff", "#e0f2fe", "#fde68a"],
        fireworkColors: ["#e0f2fe", "#5eead4", "#c4b5fd", "#f472b6", "#fde68a"]
      },
      {
        id: "rosegold",
        name: "玫瑰星钻",
        skyTop: "#070410",
        skyMid: "#130a22",
        skyBot: "#1c102e",
        lakeTop: "#140b24",
        lakeBot: "#080412",
        auroraLeft: ["rgba(244, 114, 182, 0.32)", "rgba(167, 139, 250, 0.26)", "rgba(244, 114, 182, 0)"],
        auroraRight: ["rgba(251, 146, 60, 0.24)", "rgba(232, 121, 249, 0.28)", "rgba(244, 114, 182, 0.32)"],
        lakeReflectL: "rgba(244, 114, 182, 0.16)",
        lakeReflectR: "rgba(192, 132, 252, 0.15)",
        pineCore: "rgba(251, 207, 232, 0.08)",
        stardustColors: ["#ffffff", "#fff1f2", "#fce7f3", "#fbcfe8", "#fde68a", "#e9d5ff"],
        ribbonCore: "#ffffff",
        ribbonInner: "rgba(255, 241, 242, 0.85)",
        ribbonGlow: "rgba(249, 168, 212, 0.36)",
        rippleColor: "#fbcfe8",
        starCore: "#fff7ed",
        starGlow: "rgba(253, 186, 212, 0.78)",
        heartColors: ["#ff4d6d", "#ff8fab", "#fbcfe8", "#fde68a", "#ffffff", "#e879f9"],
        fireworkColors: ["#ff8fab", "#fde68a", "#d8b4fe", "#ffffff", "#fda4af"]
      },
      {
        id: "emerald",
        name: "极光翡翠",
        skyTop: "#020710",
        skyMid: "#061524",
        skyBot: "#0a1f30",
        lakeTop: "#071a29",
        lakeBot: "#030b14",
        auroraLeft: ["rgba(52, 211, 153, 0.36)", "rgba(56, 189, 248, 0.24)", "rgba(52, 211, 153, 0)"],
        auroraRight: ["rgba(139, 92, 246, 0.26)", "rgba(45, 212, 191, 0.32)", "rgba(52, 211, 153, 0.32)"],
        lakeReflectL: "rgba(52, 211, 153, 0.17)",
        lakeReflectR: "rgba(56, 189, 248, 0.15)",
        pineCore: "rgba(110, 231, 183, 0.09)",
        stardustColors: ["#ffffff", "#ecfdf5", "#d1fae5", "#a7f3d0", "#99f6e4", "#bae6fd"],
        ribbonCore: "#ffffff",
        ribbonInner: "rgba(254, 249, 195, 0.86)",
        ribbonGlow: "rgba(94, 234, 212, 0.34)",
        rippleColor: "#a7f3d0",
        starCore: "#fffbeb",
        starGlow: "rgba(253, 224, 71, 0.76)",
        heartColors: ["#34d399", "#f472b6", "#fda4af", "#fde68a", "#ffffff", "#5eead4"],
        fireworkColors: ["#34d399", "#5eead4", "#fde68a", "#f472b6", "#ffffff"]
      },
      {
        id: "champagne",
        name: "暖冬星金",
        skyTop: "#07050e",
        skyMid: "#130f20",
        skyBot: "#1c162b",
        lakeTop: "#141020",
        lakeBot: "#080610",
        auroraLeft: ["rgba(251, 191, 36, 0.28)", "rgba(244, 114, 182, 0.22)", "rgba(251, 191, 36, 0)"],
        auroraRight: ["rgba(167, 139, 250, 0.24)", "rgba(251, 191, 36, 0.26)", "rgba(52, 211, 153, 0.20)"],
        lakeReflectL: "rgba(251, 191, 36, 0.15)",
        lakeReflectR: "rgba(244, 114, 182, 0.14)",
        pineCore: "rgba(253, 230, 138, 0.08)",
        stardustColors: ["#ffffff", "#fffbeb", "#fef3c7", "#fde68a", "#fed7aa", "#f5f5f4"],
        ribbonCore: "#ffffff",
        ribbonInner: "rgba(254, 243, 199, 0.88)",
        ribbonGlow: "rgba(251, 191, 36, 0.34)",
        rippleColor: "#fef3c7",
        starCore: "#fffbeb",
        starGlow: "rgba(251, 191, 36, 0.80)",
        heartColors: ["#fb7185", "#fbbf24", "#fde68a", "#ffffff", "#fda4af", "#fffbeb"],
        fireworkColors: ["#fbbf24", "#fef08a", "#fb7185", "#ffffff", "#34d399"]
      }
    ];
    this.themeIndex = 0;

    // Subtle poetic "code whispers" rendered softly on the far-left background like the reference image
    this.whisperLines = [
      "def keep_warm(xiaodaimao):",
      "    coat = 'thick_and_cozy'",
      "    return '天冷了 多穿衣服'",
      "",
      "def starlight_tree(snow, aurora):",
      "    glow = 0.88 * aurora + snow",
      "    return crystal(glow ** 2)",
      "",
      "def sweet_coupons(for_cat):",
      "    tea  = free('小笨奶茶券')",
      "    cake = free('小笨蛋糕券')",
      "    return [tea, cake]",
      "",
      "def promise_to_cat():",
      "    mood = listen_first('小呆猫')",
      "    return '永远哄你 绝不冷战'",
      "",
      "while winter_is_cold:",
      "    puppy.stay_with('小呆猫')"
    ];

    // Pre-rendered crisp pinpoint sprite cache
    this.spriteCache = new Map();

    // Morph modes: "tree" | "heart" | "galaxy"
    this.morphMode = "tree";
    this.treeSculptAlpha = 0;

    // Camera & Orbit
    this.rotY = 0;
    this.rotVelY = 0.0032;
    this.baseAutoRot = 0.0032;
    this.tiltX = 0.075;
    this.targetTiltX = 0.075;
    this.zoom = 1.0;
    this.targetZoom = 1.0;
    this.pointerX = this.width * 0.5;
    this.pointerY = this.height * 0.5;

    // Pointer / Drag / Pinch / Hold-to-Charge
    this.activePointers = new Map();
    this.pinchStartDist = 0;
    this.pinchStartZoom = 1;
    this.isDragging = false;
    this.dragDist = 0;
    this.lastPointerX = 0;
    this.lastPointerY = 0;
    this.pointerDownAt = 0;
    this.isCharging = false;
    this.chargeLevel = 0;
    this.chargeX = 0;
    this.chargeY = 0;
    this.lastTapTime = 0;

    // 3-Beat Cinematic Intro State (1: Pure Aurora Sky -> 2: Pan Down & Dolly-In to Tree -> 3: Pets Reveal Beside Tree)
    this.isLit = false;
    this.assemblyProgress = 0;
    this.assemblyStartTime = 0;
    this.assemblyDuration = 3900; // Full sky-to-tree cinematic crane shot
    this.cameraZOffset = 2100;
    this.cameraYOffset = -40;
    this.skyPanOffset = this.height * 0.45; // Starts looking UP at pure aurora starry sky
    this.treeVisibility = 0;
    this.ribbonDrawProgress = 0;
    this.warpBoost = 0;
    this.introArrivedFired = false;

    // FX
    this.miracleStrength = 0;
    this.snowStorm = false;
    this.shockwaves = [];
    this.wandTrail = [];
    this.skyLanterns = [];

    // Scene collections
    this.stars = [];
    this.shootingStars = [];
    this.snow = [];
    this.particles = [];
    this.decorations = []; // Procedural snowflakes, golden bells & tiny jewel baubles on tree
    this.rippleDots = [];  // Sweeping dotted vortex rings on the icy lake
    this.ornaments = [];   // Clickable interactive charms
    this.projectedOrnaments = [];
    this.topperHitbox = { x: 0, y: 0, r: 36 };
    this.hoveredOrnamentId = null;
    this.hoveredTopper = false;
    this.fireworks = [];
    this.flyingWishes = [];

    // Particle Puppy & Kitty State (Materializes in Beat 3 right beside the Christmas tree!)
    this.petParticles = [];
    this.petsRevealed = false;
    this.petsRevealStart = 0;
    this.petsAppearProgress = 0;
    this.petsHop = 0;
    this.hoveredPets = false;
    this.petsHitbox = { x: 0, y: 0, rx: 68, ry: 44 };

    this.lastFrameTime = performance.now();
    this.nextShootingStarAt = performance.now() + 2600;

    this.resize();
    this.initBackground();
    this.initTreeAndDecorations();
    this.initParticlePets();
    this.bindEvents();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  get currentTheme() {
    return this.themes[this.themeIndex];
  }

  // Ultra-crisp pinpoint diamond-glow sprite (bright tight white core + delicate colored halo)
  getSprite(color) {
    let sp = this.spriteCache.get(color);
    if (sp) return sp;
    const size = 28;
    const off = document.createElement("canvas");
    off.width = size;
    off.height = size;
    const c = off.getContext("2d");
    const half = size / 2;
    const g = c.createRadialGradient(half, half, 0.2, half, half, half);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.16, "#ffffff");
    g.addColorStop(0.34, color);
    g.addColorStop(0.62, this.hexToRgba(color, 0.22));
    g.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, size, size);
    this.spriteCache.set(color, off);
    return off;
  }

  hexToRgba(hex, alpha) {
    if (!hex || hex[0] !== "#") return `rgba(255,255,255,${alpha})`;
    const clean = hex.length === 4
      ? hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3]
      : hex.slice(1);
    const num = parseInt(clean, 16);
    return `rgba(${(num >> 16) & 255},${(num >> 8) & 255},${num & 255},${alpha})`;
  }

  getTreeMetrics() {
    const minDim = Math.min(this.width, this.height);
    // Larger, more majestic final Christmas tree scale!
    const treeHeight = Math.max(360, Math.min(this.height * 0.67, 650)) * this.zoom;
    const maxRadius = Math.max(146, Math.min(treeHeight * 0.45, this.width * 0.37, 285));
    const centerX = this.width * 0.5;
    const centerY = this.height * 0.465;
    const fov = Math.max(600, minDim * 1.24);
    const horizonY = Math.min(this.height * 0.80, centerY + treeHeight * 0.465);
    return { treeHeight, maxRadius, centerX, centerY, fov, horizonY };
  }

  resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  initBackground() {
    this.stars = [];
    const starCount = Math.min(240, Math.floor((this.width * this.height) / 5600) + 110);
    const tints = ["#ffffff", "#e0f2fe", "#dbeafe", "#fef3c7", "#e9d5ff"];
    for (let i = 0; i < starCount; i++) {
      this.stars.push({
        x: Math.random(),
        y: Math.random() * 0.74,
        r: Math.random() * 1.45 + 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 1.8 + 0.5,
        depth: Math.random() * 0.8 + 0.2,
        color: tints[Math.floor(Math.random() * tints.length)]
      });
    }

    this.snow = [];
    const snowCount = Math.min(150, Math.floor(this.width / 10) + 50);
    for (let i = 0; i < snowCount; i++) {
      this.snow.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: Math.random() * 2.1 + 0.6,
        speedY: Math.random() * 0.62 + 0.22,
        swayAmp: Math.random() * 0.5 + 0.14,
        swayFreq: Math.random() * 0.013 + 0.004,
        phase: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.55 + 0.16
      });
    }
  }

  // Graceful evergreen profile with organic scalloped pine bough tiers
  pineRadiusFactor(t) {
    const tiers = 7;
    const tierU = (t * tiers) % 1;
    const scallop = 0.72 + 0.32 * Math.pow(tierU, 0.75);
    const cone = Math.pow(t, 0.90);
    return cone * scallop;
  }

  initTreeAndDecorations() {
    this.particles = [];

    const pushParticle = (spec) => {
      // 3D Volumetric Heart target
      const u = Math.random() * Math.PI * 2;
      const layer = Math.pow(Math.random(), 0.45);
      const hx = 16 * Math.pow(Math.sin(u), 3);
      const hy = -(13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u));
      const zThickness = (1 - Math.abs(Math.cos(u)) * 0.25) * 7.4;
      const hz = (Math.random() * 2 - 1) * zThickness * Math.sqrt(Math.max(0.05, 1 - layer * 0.45));
      const heartScale = 0.049 * (0.42 + 0.58 * layer);

      // 3D Starlight Kitty ("小呆猫" — round fluffy cat head + pointy ears + whiskers + heart crown!)
      let kx, ky, kz, kRole = "fur";
      const kr = Math.random();
      if (kr < 0.56) {
        // Fluffy 3D sphere head
        const phi = Math.acos(2 * Math.random() - 1);
        const theta = Math.random() * Math.PI * 2;
        const rad = 0.62 * (0.72 + 0.28 * Math.cbrt(Math.random()));
        kx = Math.sin(phi) * Math.cos(theta) * rad * 1.12;
        ky = Math.cos(phi) * rad * 0.92 + 0.06;
        kz = Math.sin(phi) * Math.sin(theta) * rad * 0.88;
      } else if (kr < 0.78) {
        // Two pointy cat ears
        const side = Math.random() < 0.5 ? -1 : 1;
        const h = Math.random(); // 0=base, 1=tip
        const spread = (1 - h) * 0.26;
        const ea = Math.random() * Math.PI * 2;
        kx = side * (0.38 + (1 - h) * 0.10) + Math.cos(ea) * spread;
        ky = -0.32 - h * 0.36;
        kz = Math.sin(ea) * spread * 0.55;
        kRole = h > 0.35 && Math.abs(Math.cos(ea)) < 0.5 ? "blush" : "fur";
      } else if (kr < 0.88) {
        // Floating glowing heart crown above head
        const ca = Math.random() * Math.PI * 2;
        const chx = 16 * Math.pow(Math.sin(ca), 3);
        const chy = -(13 * Math.cos(ca) - 5 * Math.cos(2 * ca) - 2 * Math.cos(3 * ca) - Math.cos(4 * ca));
        kx = chx * 0.015;
        ky = chy * 0.015 - 0.68;
        kz = (Math.random() - 0.5) * 0.14;
        kRole = "crown";
      } else {
        // Cute glowing whiskers & blushing cheeks
        const side = Math.random() < 0.5 ? -1 : 1;
        const row = Math.floor(Math.random() * 3) - 1;
        const wLen = Math.random();
        kx = side * (0.58 + wLen * 0.44);
        ky = 0.10 + row * 0.085 + wLen * row * 0.04;
        kz = 0.28 + (Math.random() - 0.5) * 0.12;
        kRole = "blush";
      }

      // 3D Spinning Galaxy target
      const arm = Math.floor(Math.random() * 3);
      const gDist = Math.pow(Math.random(), 0.66);
      const gAngle = arm * ((Math.PI * 2) / 3) + gDist * 5.9 + (Math.random() - 0.5) * 0.62;
      const gx = Math.cos(gAngle) * (0.16 + gDist * 1.50);
      const gz = Math.sin(gAngle) * (0.16 + gDist * 1.50);
      const gy = (Math.random() - 0.5) * (0.36 * (1 - gDist * 0.65));

      this.particles.push({
        ...spec,
        cx: spec.scatterX,
        cy: spec.scatterY,
        cz: spec.scatterZ,
        heartX: hx * heartScale,
        heartY: hy * heartScale - 0.04,
        heartZ: hz * 0.042,
        kittyX: kx,
        kittyY: ky,
        kittyZ: kz,
        kittyRole: kRole,
        galX: gx,
        galY: gy,
        galZ: gz
      });
    };

    // 1. Ultra-fine Crystalline Pine Branch Stardust (~2,950 crisp pinpoint sparkles arranged in natural bough clusters!)
    const branches = 72;
    for (let b = 0; b < branches; b++) {
      const tBranch = 0.06 + Math.pow(b / branches, 0.72) * 0.91;
      const baseAngle = b * 2.39996; // Golden angle distribution for organic 3D pine fullness!
      const branchMaxR = this.pineRadiusFactor(tBranch) * (0.90 + Math.random() * 0.14);
      const ptsPerBranch = Math.round(22 + tBranch * 36);

      for (let j = 0; j < ptsPerBranch; j++) {
        const u = Math.pow(Math.random(), 0.62); // denser near outer sparkling tips
        const spreadA = (Math.random() - 0.5) * (0.42 * (1 - u * 0.35));
        const a = baseAngle + spreadA;
        const rf = branchMaxR * (0.16 + 0.84 * u);
        // Gentle pine needle arch & tip droop
        const droop = Math.pow(u, 1.8) * 0.045 * (0.4 + tBranch * 0.6);
        const verticalNoise = (Math.random() - 0.5) * 0.026;
        const isGlint = Math.random() < 0.14;

        pushParticle({
          kind: isGlint ? "glint" : "dust",
          t: tBranch,
          tx: Math.cos(a) * rf,
          ty: tBranch - 0.5 + droop + verticalNoise,
          tz: Math.sin(a) * rf,
          scatterX: (Math.random() - 0.5) * 3.1,
          scatterY: (Math.random() - 0.5) * 2.1,
          scatterZ: (Math.random() - 0.5) * 2.9,
          size: isGlint ? Math.random() * 2.6 + 2.4 : Math.random() * 1.9 + 1.15,
          colorIdx: Math.floor(Math.random() * 6),
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: isGlint ? Math.random() * 3.4 + 1.8 : Math.random() * 1.9 + 0.7,
          alpha: isGlint ? 0.95 : 0.42 + u * 0.36
        });
      }
    }

    // 2. Sparkling Diamond Dust clinging along the Sweeping Wide Spiral Ribbon (~420 fine glints)
    const turns = 6.2;
    for (let i = 0; i < 420; i++) {
      const u = i / 420;
      const t = 0.025 + u * 0.96;
      const rf = (0.04 + Math.pow(t, 0.92) * 1.18);
      const angle = u * Math.PI * 2 * turns;
      const jitterR = (Math.random() - 0.5) * 0.05;
      const jitterY = (Math.random() - 0.5) * 0.014;
      pushParticle({
        kind: "ribbonDust",
        t,
        u,
        tx: Math.cos(angle) * (rf + jitterR),
        ty: t - 0.5 + jitterY,
        tz: Math.sin(angle) * (rf + jitterR),
        scatterX: (Math.random() - 0.5) * 3.2,
        scatterY: (Math.random() - 0.5) * 2.1,
        scatterZ: (Math.random() - 0.5) * 3.0,
        size: Math.random() * 2.2 + 1.6,
        colorIdx: i % 6,
        twinklePhase: u * 26,
        twinkleSpeed: 3.4,
        alpha: 0.76
      });
    }

    // 3. Soft Atmospheric Starlight Motes drifting around the tree (~95 particles)
    for (let i = 0; i < 95; i++) {
      const t = Math.random();
      const rf = (0.3 + t * 1.15) * (1.15 + Math.random() * 0.55);
      const angle = Math.random() * Math.PI * 2;
      pushParticle({
        kind: "halo",
        t,
        orbitSpeed: (Math.random() * 0.005 + 0.0018) * (Math.random() < 0.5 ? 1 : -1),
        orbitAngle: angle,
        orbitRF: rf,
        tx: Math.cos(angle) * rf,
        ty: t - 0.5,
        tz: Math.sin(angle) * rf,
        scatterX: (Math.random() - 0.5) * 3.2,
        scatterY: (Math.random() - 0.5) * 2.2,
        scatterZ: (Math.random() - 0.5) * 3.0,
        size: Math.random() * 2.0 + 1.2,
        colorIdx: Math.floor(Math.random() * 6),
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 1.9,
        alpha: 0.48
      });
    }

    // 4. Delicate Procedural Tree Decorations matching the reference image:
    //    - Translucent 6-point ice-crystal snowflakes
    //    - Miniature golden filigree bells
    //    - Tiny ruby red, warm gold, emerald & sapphire glossy micro-baubles
    this.decorations = [];

    // 10 delicate crystalline snowflakes
    for (let i = 0; i < 10; i++) {
      const t = 0.22 + (i / 10) * 0.68;
      this.decorations.push({
        type: "snowflake",
        t,
        angle: i * 2.25 + 0.6,
        radiusMult: 0.96 + (i % 2) * 0.08,
        size: 6.5 + (i % 3) * 2.2,
        spin: Math.random() * Math.PI
      });
    }

    // 8 miniature golden bells
    for (let i = 0; i < 8; i++) {
      const t = 0.20 + (i / 8) * 0.68;
      this.decorations.push({
        type: "bell",
        t,
        angle: i * 2.45 + 1.4,
        radiusMult: 0.92 + (i % 2) * 0.07,
        size: 7.5 + (i % 2) * 2.0
      });
    }

    // 26 tiny jewel-like glossy micro-baubles (ruby red, gold, emerald, cyan-blue)
    const jewelPalette = ["#ef4444", "#f59e0b", "#10b981", "#38bdf8", "#f43f5e", "#fbbf24"];
    for (let i = 0; i < 26; i++) {
      const t = 0.16 + Math.pow(i / 26, 0.82) * 0.80;
      this.decorations.push({
        type: "bauble",
        t,
        angle: i * 1.92 + 0.3,
        radiusMult: 0.88 + Math.random() * 0.16,
        size: 3.1 + Math.random() * 1.5,
        color: jewelPalette[i % jewelPalette.length]
      });
    }

    // 5. Dotted Swirling Vortex Ripple Rings on the Frozen Lake (matching the iconic base of the reference!)
    this.rippleDots = [];
    for (let ring = 0; ring < 4; ring++) {
      const baseR = 1.28 + ring * 0.44;
      const dots = 85 + ring * 30;
      for (let i = 0; i < dots; i++) {
        const u = i / dots;
        const angle = u * Math.PI * 2 + ring * 0.8;
        this.rippleDots.push({
          ring,
          angle,
          radius: baseR + (Math.random() - 0.5) * 0.08 + u * 0.14,
          size: Math.random() * 1.5 + 0.7,
          alpha: (0.62 - ring * 0.11) * (0.4 + 0.6 * Math.random()),
          phase: Math.random() * Math.PI * 2
        });
      }
    }
  }

  // ---- Offscreen High-Craft Chibi-to-Particle Sampler for Adorable Starlight Puppy (小狗) & Kitty (小呆猫) ----
  // Renders adorable chibi art onto an offscreen canvas and samples crisp colored starlight particles,
  // so every cute detail (floppy ears, puppy eyebrows, sparkling eyes, rosy cheeks, cat ears, bow, scarves)
  // is 100% unmistakably cute AND 100% made of live shimmering particles!
  initParticlePets() {
    this.petParticles = [];
    this.petAmbientSparks = [];

    const sampleArt = (drawFn, part, step = 2.4, extra = {}) => {
      const W = 240;
      const H = 170;
      const ox = W / 2;
      const oy = H / 2 + 8;
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const c = off.getContext("2d");
      c.save();
      c.translate(ox, oy);
      drawFn(c);
      c.restore();

      const img = c.getImageData(0, 0, W, H).data;
      for (let py = 0; py < H; py += step) {
        const yIdx = Math.round(py);
        if (yIdx >= H) continue;
        for (let px = 0; px < W; px += step) {
          const xIdx = Math.round(px);
          if (xIdx >= W) continue;
          const idx = (yIdx * W + xIdx) * 4;
          const a = img[idx + 3];
          if (a < 90) continue;

          const r = img[idx];
          const g = img[idx + 1];
          const b = img[idx + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const isDarkFeature = lum < 75; // crisp eyes, nose, cute mouth

          const tx = xIdx - ox + (isDarkFeature ? 0 : (Math.random() - 0.5) * 0.65);
          const ty = yIdx - oy + (isDarkFeature ? 0 : (Math.random() - 0.5) * 0.65);
          const sa = Math.random() * Math.PI * 2;
          const sd = 45 + Math.random() * 115;

          this.petParticles.push({
            tx,
            ty,
            sx: tx * 0.4 + Math.cos(sa) * sd,
            sy: 34 + Math.sin(sa) * sd * 0.35,
            r,
            g,
            b,
            colorCss: `rgb(${r},${g},${b})`,
            isDarkFeature,
            isHighlight: lum > 240,
            size: isDarkFeature ? 1.55 : (1.15 + Math.random() * 0.65),
            part,
            phase: Math.random() * Math.PI * 2,
            ...extra
          });
        }
      }
    };

    // 1. Sample Adorable Chibi Golden Puppy (body + head + floppy ears + eyebrows + sparkling eyes + scarf)
    sampleArt((c) => {
      c.save();
      c.translate(-37, 0);

      // Sitting body
      const bg = c.createRadialGradient(-2, 12, 3, 0, 16, 22);
      bg.addColorStop(0, "#fef3c7");
      bg.addColorStop(0.6, "#fbbf24");
      bg.addColorStop(1, "#d97706");
      c.fillStyle = bg;
      c.beginPath();
      c.ellipse(0, 16, 17.5, 14.5, 0, 0, Math.PI * 2);
      c.fill();

      // Cream belly & tucked paws
      c.fillStyle = "#fffbeb";
      c.beginPath();
      c.ellipse(1.5, 18.5, 9.2, 8.8, 0, 0, Math.PI * 2);
      c.fill();
      for (const px of [-6.8, 7.6]) {
        c.beginPath();
        c.ellipse(px, 27.5, 5.5, 3.8, 0, 0, Math.PI * 2);
        c.fill();
      }

      // Head
      c.save();
      c.translate(1, -6);

      // Iconic drooping floppy warm-brown puppy ears!
      for (const side of [-1, 1]) {
        c.save();
        c.translate(side * 17, -4);
        c.rotate(side * -0.18);
        c.fillStyle = "#c2610c";
        c.beginPath();
        c.ellipse(side * 3.5, 9.5, 7.2, 13.0, side * -0.15, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }

      // Chubby golden puppy head
      const hg = c.createRadialGradient(-3, -6, 3, 0, 0, 22);
      hg.addColorStop(0, "#fffbeb");
      hg.addColorStop(0.45, "#fde68a");
      hg.addColorStop(0.9, "#f59e0b");
      hg.addColorStop(1, "#d97706");
      c.fillStyle = hg;
      c.beginPath();
      c.ellipse(0, 0, 20, 18, 0, 0, Math.PI * 2);
      c.fill();

      // Cream muzzle cushion
      c.fillStyle = "#fffbeb";
      c.beginPath();
      c.ellipse(0, 5.5, 10.8, 7.8, 0, 0, Math.PI * 2);
      c.fill();

      // Iconic puppy Shiba eyebrow dots
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.ellipse(-7, -8.5, 2.8, 1.7, -0.2, 0, Math.PI * 2);
      c.ellipse(7, -8.5, 2.8, 1.7, 0.2, 0, Math.PI * 2);
      c.fill();

      // Big adorable sparkling puppy eyes
      for (const ex of [-7.5, 7.5]) {
        c.fillStyle = "#120a04";
        c.beginPath();
        c.arc(ex, -1.5, 4.1, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#ffffff";
        c.beginPath();
        c.arc(ex - 1.3, -3.0, 1.7, 0, Math.PI * 2);
        c.fill();
      }

      // Rosy blush
      c.fillStyle = "#fb7185";
      c.beginPath();
      c.ellipse(-12.8, 3.6, 3.8, 2.2, 0, 0, Math.PI * 2);
      c.ellipse(12.8, 3.6, 3.8, 2.2, 0, 0, Math.PI * 2);
      c.fill();

      // Shiny button nose + cute ω mouth
      c.fillStyle = "#1e0e04";
      c.beginPath();
      c.ellipse(0, 2.5, 3.6, 2.5, 0, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = "#2b1204";
      c.lineWidth = 2.0;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(0, 4.8);
      c.quadraticCurveTo(-2.8, 8.8, -5.6, 6.6);
      c.moveTo(0, 4.8);
      c.quadraticCurveTo(2.8, 8.8, 5.6, 6.6);
      c.stroke();

      // Cozy aurora-teal scarf
      c.strokeStyle = "#2dd4bf";
      c.lineWidth = 5.4;
      c.beginPath();
      c.moveTo(-12.5, 14.5);
      c.quadraticCurveTo(0, 20, 12.5, 14.5);
      c.stroke();
      c.strokeStyle = "#5eead4";
      c.lineWidth = 4.4;
      c.beginPath();
      c.moveTo(7.5, 16.5);
      c.lineTo(11, 25.5);
      c.stroke();

      c.restore();
      c.restore();
    }, "dog", 2.35);

    // 2. Sample Puppy Wagging Tail as its own animated particle group
    sampleArt((c) => {
      c.save();
      c.translate(-54, 19);
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(-16, -6, -14, -19);
      c.quadraticCurveTo(-6, -22, -3, -10);
      c.closePath();
      const tg = c.createLinearGradient(-15, -19, 0, 2);
      tg.addColorStop(0, "#fffbeb");
      tg.addColorStop(0.55, "#fde68a");
      tg.addColorStop(1, "#f59e0b");
      c.fillStyle = tg;
      c.fill();
      c.restore();
    }, "dogTail", 2.4, { pivotX: -54, pivotY: 19 });

    // 3. Sample Adorable Chibi Pearl-Pink Kitty (小呆猫)
    sampleArt((c) => {
      c.save();
      c.translate(37, 0);

      // Sitting body
      const bg = c.createRadialGradient(-2, 12, 2, 0, 17, 20);
      bg.addColorStop(0, "#ffffff");
      bg.addColorStop(0.65, "#fff1f2");
      bg.addColorStop(1, "#fbcfe8");
      c.fillStyle = bg;
      c.beginPath();
      c.ellipse(0, 17, 15.8, 13.8, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#ffffff";
      for (const px of [-5.4, 5.4]) {
        c.beginPath();
        c.ellipse(px, 27.5, 4.8, 3.4, 0, 0, Math.PI * 2);
        c.fill();
      }

      // Head
      c.save();
      c.translate(-1, -4.5);

      // Crisp pointy cat ears + strawberry pink inner ears
      for (const side of [-1, 1]) {
        c.beginPath();
        c.moveTo(side * 4.5, -13);
        c.lineTo(side * 16.2, -27.5);
        c.lineTo(side * 19, -8.5);
        c.closePath();
        c.fillStyle = "#fff1f2";
        c.fill();

        c.beginPath();
        c.moveTo(side * 7.8, -13.5);
        c.lineTo(side * 15, -23);
        c.lineTo(side * 16.5, -10.8);
        c.closePath();
        c.fillStyle = "#fb7185";
        c.fill();
      }

      // Round soft kitty head
      const hg = c.createRadialGradient(-3, -5, 3, 0, 0, 21);
      hg.addColorStop(0, "#ffffff");
      hg.addColorStop(0.65, "#fff1f2");
      hg.addColorStop(1, "#fbcfe8");
      c.fillStyle = hg;
      c.beginPath();
      c.ellipse(0, 0, 19, 16.6, 0, 0, Math.PI * 2);
      c.fill();

      // Cute ruby-pink ribbon bow on right ear
      c.fillStyle = "#fb7185";
      c.beginPath();
      c.ellipse(12.2, -16, 4.6, 3.0, -0.35, 0, Math.PI * 2);
      c.ellipse(18.5, -14.2, 4.2, 2.8, 0.35, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#fde68a";
      c.beginPath();
      c.arc(15.4, -15, 2.1, 0, Math.PI * 2);
      c.fill();

      // Sparkling kitty eyes
      for (const ex of [-7.0, 7.0]) {
        c.fillStyle = "#180c24";
        c.beginPath();
        c.arc(ex, -1.0, 3.9, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#ffffff";
        c.beginPath();
        c.arc(ex - 1.2, -2.5, 1.6, 0, Math.PI * 2);
        c.fill();
      }

      // Rosy kitty blush
      c.fillStyle = "#fb7185";
      c.beginPath();
      c.ellipse(-12, 3.5, 3.6, 2.1, 0, 0, Math.PI * 2);
      c.ellipse(12, 3.5, 3.6, 2.1, 0, 0, Math.PI * 2);
      c.fill();

      // Tiny pink nose + cute ω mouth
      c.fillStyle = "#f43f5e";
      c.beginPath();
      c.moveTo(-2.4, 1.8);
      c.lineTo(2.4, 1.8);
      c.lineTo(0, 4.3);
      c.closePath();
      c.fill();
      c.strokeStyle = "#881337";
      c.lineWidth = 1.8;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(0, 4.2);
      c.quadraticCurveTo(-2.5, 7.4, -5.0, 5.6);
      c.moveTo(0, 4.2);
      c.quadraticCurveTo(2.5, 7.4, 5.0, 5.6);
      c.stroke();

      // Cozy strawberry scarf
      c.strokeStyle = "#fb7185";
      c.lineWidth = 5.0;
      c.beginPath();
      c.moveTo(-11.5, 13.5);
      c.quadraticCurveTo(0, 18.8, 11.5, 13.5);
      c.stroke();
      c.strokeStyle = "#fda4af";
      c.lineWidth = 4.0;
      c.beginPath();
      c.moveTo(-6, 15.5);
      c.lineTo(-9.5, 24);
      c.stroke();

      c.restore();
      c.restore();
    }, "cat", 2.35);

    // 4. Sample Kitty Swaying Curled Tail
    sampleArt((c) => {
      c.save();
      c.translate(52, 20);
      c.strokeStyle = "#fbcfe8";
      c.lineWidth = 6.2;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(16, -2, 19, -19, 10, -25);
      c.stroke();
      c.restore();
    }, "catTail", 2.4, { pivotX: 52, pivotY: 20 });

    // 5. Sample Floating Pulsing Pink Heart Between Puppy & Kitty
    sampleArt((c) => {
      c.save();
      c.translate(0, -27);
      c.fillStyle = "#fb7185";
      c.beginPath();
      c.moveTo(0, 5);
      c.bezierCurveTo(-10, -2, -10, -11, -4.5, -11);
      c.bezierCurveTo(-1.3, -11, 0, -7.8, 0, -6.8);
      c.bezierCurveTo(0, -7.8, 1.3, -11, 4.5, -11);
      c.bezierCurveTo(10, -11, 10, -2, 0, 5);
      c.fill();
      c.restore();
    }, "heart", 2.2);

    // 6. Floating Ambient Magic Dust Motes drifting around the particle Puppy & Kitty
    const dustColors = ["#ffffff", "#fde68a", "#fbcfe8", "#bae6fd"];
    for (let i = 0; i < 42; i++) {
      this.petAmbientSparks.push({
        x: (Math.random() - 0.5) * 145,
        y: (Math.random() - 0.5) * 76,
        vy: -(0.14 + Math.random() * 0.28),
        size: 1.5 + Math.random() * 2.2,
        color: dustColors[i % dustColors.length],
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  setOrnaments(list) {
    this.ornaments = list.map((item) => ({ ...item }));
  }

  addOrnament(item, launchFromBottom = true) {
    this.ornaments.push({ ...item });
    if (launchFromBottom) {
      this.releaseSkyLanterns(3);
      this.flyingWishes.push({
        ornamentId: item.id,
        color: item.color || "#ffe599",
        icon: item.icon || "⭐",
        startX: this.width * 0.5,
        startY: this.height * 0.85,
        progress: 0,
        targetT: item.t,
        targetAngle: item.angle
      });
    }
  }

  // ---- Interactive Controls ----
  lightUp() {
    this.isLit = true;
    this.morphMode = "tree";
    this.assemblyProgress = 0;
    this.assemblyStartTime = performance.now();
    this.cameraZOffset = 2150;
    this.cameraYOffset = -55;
    this.skyPanOffset = this.height * 0.46;
    this.treeVisibility = 0;
    this.tiltX = 0.24;
    this.targetTiltX = 0.075;
    this.ribbonDrawProgress = 0;
    this.rotVelY = 0.014;
    this.miracleStrength = 0.6;
    this.introArrivedFired = false;
    this.petsRevealed = false;
    this.petsAppearProgress = 0;
    this.petsHop = 0;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.cx = p.tx;
      p.cy = p.ty;
      p.cz = p.tz;
    }

    // Beat 1: Two dreamy shooting stars streak across the open aurora sky
    setTimeout(() => this.spawnShootingStar(this.width * 0.78, this.height * 0.14), 220);
    setTimeout(() => this.spawnShootingStar(this.width * 0.42, this.height * 0.18), 760);

    // Beat 2->3: Arrival optical burst right as camera settles before the tree
    setTimeout(() => {
      if (this.morphMode !== "tree" || !this.isLit) return;
      const { centerX, centerY, treeHeight } = this.getTreeMetrics();
      this.miracleStrength = 1.35;
      this.spawnShockwave(centerX, centerY - treeHeight * 0.5, this.currentTheme.starCore);
      this.spawnFirework(centerX, centerY - treeHeight * 0.52, true);
    }, 3350);
  }

  replayFlyIn() {
    this.lightUp();
  }

  setMorphMode(mode) {
    this.morphMode = mode;
    this.miracleStrength = Math.max(this.miracleStrength, 0.9);
    this.rotVelY += mode === "galaxy" ? 0.024 : 0.016;
    const { centerX, centerY } = this.getTreeMetrics();
    this.spawnShockwave(centerX, centerY, mode === "heart" ? "#ff8fab" : this.currentTheme.starCore);
    if (mode === "heart") this.spawnFirework(centerX, centerY - 60, true);
    return this.morphMode;
  }

  cycleMorphMode() {
    const order = ["tree", "heart", "kitty", "galaxy"];
    const next = order[(order.indexOf(this.morphMode) + 1) % order.length];
    return this.setMorphMode(next);
  }

  triggerMeteorShower() {
    this.miracleStrength = Math.max(this.miracleStrength, 1.15);
    for (let i = 0; i < 16; i++) {
      setTimeout(() => {
        const sx = this.width * (0.25 + Math.random() * 0.72);
        const sy = this.height * (0.02 + Math.random() * 0.24);
        this.spawnShootingStar(sx, sy);
      }, i * 170 + Math.random() * 90);
    }
    this.releaseSkyLanterns(5);
  }

  releaseSkyLanterns(count = 4) {
    for (let i = 0; i < count; i++) {
      this.skyLanterns.push({
        x: this.width * (0.18 + Math.random() * 0.64),
        y: this.height * (0.76 + Math.random() * 0.16),
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(0.55 + Math.random() * 0.55),
        size: 8 + Math.random() * 6,
        phase: Math.random() * Math.PI * 2,
        life: 1.0
      });
    }
  }

  capturePosterDataURL({ title = "送给小呆猫的极光圣诞树", subtitle = "", dateStr = "" } = {}) {
    const out = document.createElement("canvas");
    const pw = 1080;
    const ph = 1440;
    out.width = pw;
    out.height = ph;
    const c = out.getContext("2d");

    // Background fill & aspect-cover blit from live 3D canvas
    c.fillStyle = "#030712";
    c.fillRect(0, 0, pw, ph);
    const srcW = this.canvas.width;
    const srcH = this.canvas.height;
    const scale = Math.max(pw / srcW, ph / srcH);
    const dw = srcW * scale;
    const dh = srcH * scale;
    c.drawImage(this.canvas, (pw - dw) / 2, (ph - dh) / 2, dw, dh);

    // Subtle bottom gradient vignette for poster typography
    const vg = c.createLinearGradient(0, ph * 0.70, 0, ph);
    vg.addColorStop(0, "rgba(3, 7, 18, 0)");
    vg.addColorStop(0.55, "rgba(3, 7, 18, 0.72)");
    vg.addColorStop(1, "rgba(3, 7, 18, 0.94)");
    c.fillStyle = vg;
    c.fillRect(0, ph * 0.70, pw, ph * 0.30);

    // Elegant framing border
    c.strokeStyle = "rgba(224, 242, 254, 0.26)";
    c.lineWidth = 2;
    c.strokeRect(36, 36, pw - 72, ph - 72);

    // Typography
    c.textAlign = "center";
    c.fillStyle = "rgba(240, 249, 255, 0.95)";
    c.font = `italic 56px "Snell Roundhand","Georgia",serif`;
    c.fillText("For My Little Cat", pw / 2, ph - 215);

    c.fillStyle = "#ffffff";
    c.font = `600 40px "PingFang SC","Microsoft YaHei",sans-serif`;
    c.fillText(title, pw / 2, ph - 148);

    c.fillStyle = "rgba(203, 213, 225, 0.88)";
    c.font = `400 24px "PingFang SC","Microsoft YaHei",sans-serif`;
    c.fillText(subtitle, pw / 2, ph - 102);

    c.fillStyle = "rgba(186, 230, 253, 0.72)";
    c.font = `400 20px "PingFang SC","Microsoft YaHei",sans-serif`;
    c.fillText(dateStr, pw / 2, ph - 62);

    return out.toDataURL("image/png");
  }

  toggleSnowStorm() {
    this.snowStorm = !this.snowStorm;
    this.miracleStrength = Math.max(this.miracleStrength, 0.4);
    return this.snowStorm;
  }

  triggerMiracle() {
    this.miracleStrength = 1.4;
    this.rotVelY += 0.022;
    const { centerX, centerY, treeHeight } = this.getTreeMetrics();
    this.spawnShockwave(centerX, centerY - treeHeight * 0.52, "#e0f2fe");
    this.spawnFirework(centerX, centerY - treeHeight * 0.52, true);
    this.spawnFirework(centerX - 150, centerY - treeHeight * 0.28, false);
    this.spawnFirework(centerX + 150, centerY - treeHeight * 0.28, false);
  }

  cycleTheme() {
    this.themeIndex = (this.themeIndex + 1) % this.themes.length;
    this.miracleStrength = Math.max(this.miracleStrength, 0.65);
    const { centerX, centerY } = this.getTreeMetrics();
    this.spawnShockwave(centerX, centerY, this.currentTheme.rippleColor);
    return this.currentTheme;
  }

  spawnShockwave(x, y, color = "#bae6fd") {
    this.shockwaves.push({
      x,
      y,
      r: 12,
      maxR: Math.min(this.width, this.height) * 0.55,
      alpha: 0.85,
      color
    });
  }

  launchFireworkShow() {
    const cx = this.width * 0.5;
    const spots = [
      { x: cx - this.width * 0.25, y: this.height * 0.24, heart: true, delay: 0 },
      { x: cx + this.width * 0.24, y: this.height * 0.22, heart: false, delay: 240 },
      { x: cx, y: this.height * 0.18, heart: true, delay: 500 },
      { x: cx - this.width * 0.17, y: this.height * 0.35, heart: false, delay: 780 },
      { x: cx + this.width * 0.18, y: this.height * 0.33, heart: true, delay: 1020 },
      { x: cx, y: this.height * 0.28, heart: true, delay: 1320 }
    ];
    spots.forEach((s) => {
      setTimeout(() => {
        this.spawnFirework(s.x, s.y, s.heart);
        this.spawnShockwave(s.x, s.y, s.heart ? "#f472b6" : "#bae6fd");
        if (window.celestialAudio) window.celestialAudio.playSoftPing();
      }, s.delay);
    });
  }

  spawnFirework(x, y, isHeart = false) {
    const colors = isHeart ? this.currentTheme.heartColors : this.currentTheme.fireworkColors;
    const primary = colors[Math.floor(Math.random() * colors.length)];
    const secondary = colors[Math.floor(Math.random() * colors.length)];
    const count = isHeart ? 62 : 52;

    for (let i = 0; i < count; i++) {
      let vx, vy;
      if (isHeart) {
        const a = (i / count) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(a), 3);
        const hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
        const scale = 0.20 + Math.random() * 0.04;
        vx = hx * scale;
        vy = hy * scale;
      } else {
        const a = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.15;
        const spd = Math.random() * 3.6 + 1.3;
        vx = Math.cos(a) * spd;
        vy = Math.sin(a) * spd;
      }

      this.fireworks.push({
        x,
        y,
        vx,
        vy,
        life: 1.0,
        decay: Math.random() * 0.011 + 0.010,
        size: Math.random() * 2.2 + 1.2,
        color: i % 3 === 0 ? secondary : primary,
        trail: []
      });
    }
  }

  spawnShootingStar(startX, startY) {
    const x = startX ?? Math.random() * this.width * 0.85 + this.width * 0.1;
    const y = startY ?? Math.random() * this.height * 0.28 + 18;
    const angle = Math.PI * (0.68 + Math.random() * 0.14);
    const speed = 12 + Math.random() * 6;
    this.shootingStars.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length: 105 + Math.random() * 75,
      life: 1.0
    });
  }

  project3D(x, y, z, metrics) {
    const cosY = Math.cos(this.rotY);
    const sinY = Math.sin(this.rotY);
    const rx = x * cosY - z * sinY;
    const rz = x * sinY + z * cosY;

    const cosX = Math.cos(this.tiltX);
    const sinX = Math.sin(this.tiltX);
    const ry = y * cosX - rz * sinX;
    const rz2 = y * sinX + rz * cosX;

    // Include cinematic sky-to-tree pan & far-to-near dolly camera offset!
    const depth = metrics.fov + rz2 + 280 + this.cameraZOffset;
    const scale = metrics.fov / Math.max(80, depth);
    return {
      sx: metrics.centerX + rx * scale,
      sy: metrics.centerY + this.skyPanOffset + (ry + this.cameraYOffset) * scale,
      scale,
      z: rz2
    };
  }

  // ---- Pass 1: Deep Cosmic Night Sky, Upper Emerald/Violet/Magenta Aurora, Subtle Love-Code Whispers & Stars ----
  drawSkyAndAurora(now, metrics) {
    const ctx = this.ctx;
    const theme = this.currentTheme;

    // Deep cosmic midnight sky down to horizon (expands to full screen while looking up at the sky)
    const skyBottom = Math.min(this.height, metrics.horizonY + this.skyPanOffset + 4);
    const skyGrad = ctx.createLinearGradient(0, 0, 0, Math.max(this.height * 0.78, skyBottom));
    skyGrad.addColorStop(0, theme.skyTop);
    skyGrad.addColorStop(0.65, theme.skyMid);
    skyGrad.addColorStop(1, theme.skyBot);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, this.width, this.height);

    // Sculpted Upper-Left & Upper-Right Arching Aurora Borealis Ribbons (sits fuller in sky during Beat 1!)
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const t = now * 0.00026;
    const skyHeroRatio = Math.min(1, Math.max(0, this.skyPanOffset / Math.max(1, this.height * 0.45)));
    const boost = 1 + this.miracleStrength * 0.32 + skyHeroRatio * 0.38;
    const auroraShiftY = skyHeroRatio * this.height * 0.14;

    const drawArchAurora = (xStart, xEnd, yBase, heightAmt, stops, phase, bend) => {
      const segs = 28;
      const topPts = [];
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const u = i / segs;
        const x = xStart + (xEnd - xStart) * u;
        const arch = Math.sin(u * Math.PI) * bend;
        const wave = Math.sin(u * 5.2 + t + phase) * 20 + Math.cos(u * 2.8 - t * 1.2 + phase) * 14;
        const y = yBase + arch + wave;
        topPts.push({ x, y });
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let i = segs; i >= 0; i--) {
        const u = i / segs;
        const pt = topPts[i];
        const curtain = (0.35 + 0.65 * Math.sin(u * Math.PI)) * heightAmt * boost;
        ctx.lineTo(pt.x, pt.y + curtain);
      }
      ctx.closePath();

      const g = ctx.createLinearGradient(xStart, yBase - 20, xEnd, yBase + heightAmt + 30);
      g.addColorStop(0, stops[0]);
      g.addColorStop(0.52, stops[1]);
      g.addColorStop(1, stops[2]);
      ctx.fillStyle = g;
      ctx.fill();
    };

    // Upper-left emerald -> twilight purple ribbon sweeping diagonally
    drawArchAurora(-40, this.width * 0.56, this.height * 0.03 + auroraShiftY, this.height * 0.19, theme.auroraLeft, 0.2, 42);
    // Upper-right magenta -> violet -> emerald glowing curtain
    drawArchAurora(this.width * 0.46, this.width + 40, this.height * 0.01 + auroraShiftY * 0.85, this.height * 0.25, theme.auroraRight, 2.4, 52);
    ctx.restore();

    // Subtle poetic "code whispers" softly fading in the far-left night sky (appears once arrived)
    if (this.width >= 760 && this.treeVisibility > 0.2) {
      ctx.save();
      ctx.font = `400 11.5px "Cascadia Code","JetBrains Mono","Consolas","PingFang SC",monospace`;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      const leftX = Math.max(24, this.width * 0.045);
      const startY = this.height * 0.17;
      const lineH = 19;
      for (let i = 0; i < this.whisperLines.length; i++) {
        const line = this.whisperLines[i];
        if (!line) continue;
        const edgeFade = Math.sin(((i + 1) / (this.whisperLines.length + 1)) * Math.PI);
        const drift = Math.sin(now * 0.0005 + i * 0.35) * 0.03;
        ctx.globalAlpha = Math.max(0.02, (0.14 + drift) * edgeFade * this.treeVisibility);
        ctx.fillStyle = i % 3 === 0 ? "#a5f3fc" : "#cbd5e1";
        ctx.fillText(line, leftX, startY + i * lineH);
      }
      ctx.restore();
    }

    // Crisp Twinkling Starfield (fills entire screen while looking up at the pure sky!)
    const pxOff = (this.pointerX - this.width * 0.5) * 0.010;
    const pyOff = (this.pointerY - this.height * 0.5) * 0.007;
    const starHorizonLimit = metrics.horizonY + this.skyPanOffset;

    for (let i = 0; i < this.stars.length; i++) {
      const s = this.stars[i];
      const sx = ((s.x * this.width - pxOff * s.depth) + this.width) % this.width;
      const sy = s.y * this.height * 1.25 - pyOff * s.depth;
      if (sy > starHorizonLimit) continue;
      const twinkle = 0.30 + 0.70 * (0.5 + 0.5 * Math.sin(now * 0.001 * s.speed + s.phase));

      ctx.globalAlpha = twinkle * 0.88;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Shooting stars
    if (now > this.nextShootingStarAt) {
      this.spawnShootingStar();
      this.nextShootingStarAt = now + 3800 + Math.random() * 5200;
    }

    for (let i = this.shootingStars.length - 1; i >= 0; i--) {
      const st = this.shootingStars[i];
      st.x += st.vx;
      st.y += st.vy;
      st.life -= 0.017;
      if (st.life <= 0) {
        this.shootingStars.splice(i, 1);
        continue;
      }
      const norm = Math.hypot(st.vx, st.vy);
      const tx = st.x - (st.vx / norm) * st.length;
      const ty = st.y - (st.vy / norm) * st.length;
      const grad = ctx.createLinearGradient(st.x, st.y, tx, ty);
      grad.addColorStop(0, `rgba(255, 255, 255, ${st.life})`);
      grad.addColorStop(0.35, `rgba(186, 230, 253, ${st.life * 0.6})`);
      grad.addColorStop(1, "rgba(186, 230, 253, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    }
  }

  // ---- Pass 2: Angular Distant Snowy Mountains + Dark Glassy Frozen Lake + Sweeping Ice Vortex Ripples ----
  drawMountainsAndFrozenLake(now, metrics) {
    const ctx = this.ctx;
    const theme = this.currentTheme;
    const hy = metrics.horizonY + this.skyPanOffset;
    const w = this.width;
    if (hy > this.height + 40) return; // Still tilted up looking at pure starry aurora sky!

    // 1. Subtle distant angular snow-dusted mountain silhouette along horizon (just like reference!)
    ctx.save();
    ctx.fillStyle = "#0b172a";
    ctx.beginPath();
    ctx.moveTo(0, hy);
    ctx.lineTo(w * 0.07, hy - 22);
    ctx.lineTo(w * 0.13, hy - 9);
    ctx.lineTo(w * 0.19, hy - 34);
    ctx.lineTo(w * 0.27, hy - 10);
    ctx.lineTo(w * 0.36, hy - 18);
    ctx.lineTo(w * 0.45, hy - 4);
    ctx.lineTo(w * 0.64, hy - 5);
    ctx.lineTo(w * 0.74, hy - 18);
    ctx.lineTo(w * 0.82, hy - 11);
    ctx.lineTo(w * 0.89, hy - 30);
    ctx.lineTo(w * 0.95, hy - 14);
    ctx.lineTo(w, hy - 20);
    ctx.lineTo(w, hy + 2);
    ctx.closePath();
    ctx.fill();

    // Subtle moonlit snow highlights on the peak ridges
    ctx.strokeStyle = "rgba(186, 230, 253, 0.22)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w * 0.16, hy - 22);
    ctx.lineTo(w * 0.19, hy - 34);
    ctx.lineTo(w * 0.23, hy - 20);
    ctx.moveTo(w * 0.86, hy - 20);
    ctx.lineTo(w * 0.89, hy - 30);
    ctx.lineTo(w * 0.92, hy - 20);
    ctx.stroke();

    // 2. Dark glassy frozen ice lake surface
    const lakeGrad = ctx.createLinearGradient(0, hy, 0, this.height);
    lakeGrad.addColorStop(0, theme.lakeTop);
    lakeGrad.addColorStop(0.45, "#050d1c");
    lakeGrad.addColorStop(1, theme.lakeBot);
    ctx.fillStyle = lakeGrad;
    ctx.fillRect(0, hy, w, this.height - hy);

    // Horizon mist gleam
    ctx.strokeStyle = "rgba(186, 230, 253, 0.16)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, hy + 0.5);
    ctx.lineTo(w, hy + 0.5);
    ctx.stroke();

    // Subtle colored Aurora Reflections on the dark icy lake (bottom-left & bottom-right)
    ctx.globalCompositeOperation = "lighter";
    const refL = ctx.createRadialGradient(w * 0.22, this.height * 0.92, 10, w * 0.22, this.height * 0.92, w * 0.28);
    refL.addColorStop(0, theme.lakeReflectL);
    refL.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = refL;
    ctx.fillRect(0, hy, w, this.height - hy);

    const refR = ctx.createRadialGradient(w * 0.84, this.height * 0.89, 10, w * 0.84, this.height * 0.89, w * 0.26);
    refR.addColorStop(0, theme.lakeReflectR);
    refR.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = refR;
    ctx.fillRect(0, hy, w, this.height - hy);

    // Soft tree reflection aura directly underneath the tree on the ice
    const baseY = metrics.centerY + this.skyPanOffset + metrics.treeHeight * 0.51;
    const poolGrad = ctx.createRadialGradient(
      metrics.centerX,
      baseY + 8,
      8,
      metrics.centerX,
      baseY + 8,
      metrics.maxRadius * 1.9
    );
    poolGrad.addColorStop(0, "rgba(186, 230, 253, 0.20)");
    poolGrad.addColorStop(0.5, "rgba(147, 197, 253, 0.07)");
    poolGrad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = poolGrad;
    ctx.beginPath();
    ctx.ellipse(metrics.centerX, baseY + 8, metrics.maxRadius * 1.9, 54, 0, 0, Math.PI * 2);
    ctx.fill();

    // 3. Signature Wide Dotted Swirling Vortex Ripples on the Frozen Lake (matching the reference photo!)
    if (this.treeSculptAlpha > 0.02) {
      const groundY3D = metrics.treeHeight * 0.50;

      // Delicate glowing continuous inner swirl arcs on the ice
      for (let rIdx = 0; rIdx < 3; rIdx++) {
        const rad = metrics.maxRadius * (1.22 + rIdx * 0.42);
        const startA = now * 0.00022 * (rIdx % 2 === 0 ? 1 : -1) + rIdx * 2.1;
        ctx.beginPath();
        const segs = 70;
        for (let i = 0; i <= segs; i++) {
          const a = startA + (i / segs) * Math.PI * 1.55;
          const p = this.project3D(Math.cos(a) * rad, groundY3D, Math.sin(a) * rad, metrics);
          if (i === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = theme.rippleColor;
        ctx.globalAlpha = this.treeSculptAlpha * (0.28 - rIdx * 0.06);
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }

      // Crisp dotted stardust vortex rings on the frozen lake
      const sp = this.getSprite(theme.rippleColor);
      for (let i = 0; i < this.rippleDots.length; i++) {
        const rd = this.rippleDots[i];
        const a = rd.angle + now * 0.00018 * (rd.ring % 2 === 0 ? 1 : -1);
        const rad = rd.radius * metrics.maxRadius;
        const p = this.project3D(Math.cos(a) * rad, groundY3D, Math.sin(a) * rad, metrics);
        const tw = 0.55 + 0.45 * Math.sin(now * 0.002 + rd.phase);
        const sz = rd.size * 2.2 * p.scale;
        ctx.globalAlpha = this.treeSculptAlpha * rd.alpha * tw;
        ctx.drawImage(sp, p.sx - sz, p.sy - sz, sz * 2, sz * 2);
      }
    }

    ctx.restore();
  }

  // ---- Pass 3: Whisper-Soft Crystalline Core + Signature Sweeping Silver-White 3D Spiral Light Ribbon ----
  drawSpiralLightRibbon(now, metrics, pass) {
    // pass === "back" draws behind particles; pass === "front" draws bright sweeping front arcs over particles!
    if (this.treeSculptAlpha <= 0.02) return;
    const ctx = this.ctx;
    const theme = this.currentTheme;
    const { treeHeight, maxRadius } = metrics;

    if (pass === "back") {
      // Very subtle misty pine silhouette core so the crystal tree reads effortlessly against the starry sky
      ctx.save();
      const topP = this.project3D(0, -treeHeight * 0.5, 0, metrics);
      const botP = this.project3D(0, treeHeight * 0.5, 0, metrics);
      const g = ctx.createRadialGradient(
        metrics.centerX,
        metrics.centerY + treeHeight * 0.06,
        12,
        metrics.centerX,
        metrics.centerY + treeHeight * 0.06,
        maxRadius * 1.12
      );
      g.addColorStop(0, theme.pineCore);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalAlpha = this.treeSculptAlpha;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(topP.sx, topP.sy);
      ctx.lineTo(botP.sx + maxRadius * 1.05 * botP.scale, botP.sy);
      ctx.lineTo(botP.sx - maxRadius * 1.05 * botP.scale, botP.sy);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Sweeping Luminous Silver-White Light Stream wrapping WIDE around the outside of the tree (6.2 graceful turns!)
    const turns = 6.2;
    const steps = 210;
    const maxStep = Math.max(2, Math.floor(steps * Math.min(1, this.ribbonDrawProgress)));
    const pts = [];
    for (let i = 0; i <= maxStep; i++) {
      const u = i / steps;
      const t = 0.015 + u * 0.985;
      // Extends slightly wider than the pine boughs, just like the iconic ribbon in the reference image!
      const r = maxRadius * (0.04 + Math.pow(t, 0.92) * 1.20);
      const a = u * Math.PI * 2 * turns;
      const p = this.project3D(Math.cos(a) * r, (t - 0.5) * treeHeight, Math.sin(a) * r, metrics);
      pts.push({ ...p, u });
    }

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";

    for (let i = 1; i < pts.length; i++) {
      const p0 = pts[i - 1];
      const p1 = pts[i];
      const avgZ = (p0.z + p1.z) * 0.5;
      const isFront = avgZ < 0;
      if ((pass === "front" && !isFront) || (pass === "back" && isFront)) continue;

      // Taper gently at the very apex, luminous and crisp across the body & bottom sweep
      const taper = Math.min(1, p1.u * 4.5) * (0.72 + 0.35 * p1.u);
      const depthFade = isFront ? 1.0 : 0.24;
      const w = Math.max(0.8, 2.3 * taper * p1.scale);

      // Soft ice-blue outer glow aura
      ctx.globalAlpha = this.treeSculptAlpha * depthFade * 0.45;
      ctx.strokeStyle = theme.ribbonGlow;
      ctx.lineWidth = w * 4.4;
      ctx.beginPath();
      ctx.moveTo(p0.sx, p0.sy);
      ctx.lineTo(p1.sx, p1.sy);
      ctx.stroke();

      // Inner bright ice-white glow
      ctx.globalAlpha = this.treeSculptAlpha * depthFade * 0.72;
      ctx.strokeStyle = theme.ribbonInner;
      ctx.lineWidth = w * 1.8;
      ctx.beginPath();
      ctx.moveTo(p0.sx, p0.sy);
      ctx.lineTo(p1.sx, p1.sy);
      ctx.stroke();

      // Razor-crisp pure white core filament (gives that authentic glowing light-stream look!)
      if (isFront) {
        ctx.globalAlpha = this.treeSculptAlpha * 0.95;
        ctx.strokeStyle = theme.ribbonCore;
        ctx.lineWidth = Math.max(0.7, w * 0.72);
        ctx.beginPath();
        ctx.moveTo(p0.sx, p0.sy);
        ctx.lineTo(p1.sx, p1.sy);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // ---- Helper Procedural Drawers for Delicate Reference Decorations ----
  drawSnowflake(ctx, x, y, r, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = "#e0f2fe";
    ctx.lineWidth = 1.05;
    ctx.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      // Tiny crystal side branches
      ctx.moveTo(0, -r * 0.55);
      ctx.lineTo(-r * 0.28, -r * 0.78);
      ctx.moveTo(0, -r * 0.55);
      ctx.lineTo(r * 0.28, -r * 0.78);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawGoldenBell(ctx, x, y, r, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    // Subtle warm golden aura
    const g = ctx.createRadialGradient(0, 0, 1, 0, 0, r * 1.9);
    g.addColorStop(0, "rgba(253, 224, 71, 0.45)");
    g.addColorStop(1, "rgba(253, 224, 71, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.9, 0, Math.PI * 2);
    ctx.fill();

    // Delicate golden bell filigree silhouette
    ctx.strokeStyle = "#fde68a";
    ctx.fillStyle = "rgba(245, 158, 11, 0.32)";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.85);
    ctx.bezierCurveTo(r * 0.65, -r * 0.75, r * 0.72, r * 0.25, r * 0.92, r * 0.58);
    ctx.lineTo(-r * 0.92, r * 0.58);
    ctx.bezierCurveTo(-r * 0.72, r * 0.25, -r * 0.65, -r * 0.75, 0, -r * 0.85);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Bell clapper
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.arc(0, r * 0.74, r * 0.20, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawJewelBauble(ctx, x, y, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    // Soft colored jewel glow
    const glow = ctx.createRadialGradient(x, y, 0.5, x, y, r * 2.4);
    glow.addColorStop(0, color);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, r * 2.4, 0, Math.PI * 2);
    ctx.fill();

    // Glossy sphere
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Tiny white glass specular dot
    ctx.fillStyle = "rgba(255,255,255,0.82)";
    ctx.beginPath();
    ctx.arc(x - r * 0.32, y - r * 0.32, r * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---- Pass 4: Crisp Stardust Particles + Procedural Decorations + Faceted 5-Point Lens-Flare Star + Clickable Charms ----
  drawParticlesAndDecorations(now, dt, metrics) {
    const ctx = this.ctx;
    const theme = this.currentTheme;
    const { treeHeight, maxRadius } = metrics;

    if (this.isLit) {
      const elapsed = now - this.assemblyStartTime;
      const raw = Math.min(1, elapsed / this.assemblyDuration);

      // Beat 1 (0 -> 0.28): Pure aurora starry sky (gentle micro-drift, tree still unseen in distance)
      // Beat 2 (0.22 -> 0.92): Silky crane pan down to horizon + dramatic dolly zoom from far to near!
      const panU = Math.min(1, Math.max(0, (raw - 0.18) / 0.64));
      const panEase = panU < 0.5
        ? 4 * panU * panU * panU
        : 1 - Math.pow(-2 * panU + 2, 3) / 2;

      const zoomU = Math.min(1, Math.max(0, (raw - 0.22) / 0.74));
      const zoomEase = 1 - Math.pow(1 - zoomU, 4);

      this.assemblyProgress = zoomEase;
      this.skyPanOffset = (1 - panEase) * (this.height * 0.46);
      this.cameraZOffset = (1 - zoomEase) * 2150;
      this.cameraYOffset = (1 - zoomEase) * -55;
      this.treeVisibility = Math.min(1, Math.max(0, (raw - 0.20) / 0.24));
      this.ribbonDrawProgress = Math.min(1, Math.max(0, (raw - 0.34) / 0.56));
      this.warpBoost = Math.sin(zoomU * Math.PI) * (zoomU > 0 && zoomU < 1 ? 1 : 0);

      // Beat 3 trigger: camera has arrived in front of the tree -> materialize particle puppy & kitty!
      if (raw >= 0.85 && !this.introArrivedFired) {
        this.introArrivedFired = true;
        this.petsRevealed = true;
        this.petsRevealStart = now;
        if (this.callbacks.onIntroArrived) {
          const anchor = this.getPetsAnchor(metrics);
          this.callbacks.onIntroArrived(anchor);
        }
      }
    } else {
      // Before "Light Up": Pure dreamy starry aurora sky fills the whole screen!
      this.skyPanOffset = this.height * 0.46;
      this.cameraZOffset = 2150;
      this.cameraYOffset = -55;
      this.treeVisibility = 0;
      this.ribbonDrawProgress = 0;
      this.warpBoost = 0;
    }

    const targetSculpt = !this.isLit
      ? 0
      : this.morphMode === "tree"
      ? this.treeVisibility
      : 0;
    this.treeSculptAlpha += (targetSculpt - this.treeSculptAlpha) * 0.14;

    if (this.treeVisibility <= 0.01) return; // Keep Beat 1 sky 100% pure & uncluttered!

    const lerpSpeed = Math.min(0.16, (dt / 16.67) * (this.isLit ? 0.095 : 0.06));
    const heartBeat = this.morphMode === "heart"
      ? 1 + 0.055 * Math.pow(Math.sin(now * 0.0038), 2)
      : 1;

    // Back side of sweeping silver light ribbon (behind particles)
    this.drawSpiralLightRibbon(now, metrics, "back");

    // Draw ~3,450 ultra-fine crystalline stardust particles
    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      let gx, gy, gz;
      if (!this.isLit || this.morphMode === "tree") {
        if (p.kind === "halo") {
          p.orbitAngle += p.orbitSpeed;
          gx = Math.cos(p.orbitAngle) * p.orbitRF;
          gy = p.ty + Math.sin(now * 0.0015 + p.twinklePhase) * 0.03;
          gz = Math.sin(p.orbitAngle) * p.orbitRF;
        } else {
          gx = p.tx;
          gy = p.ty;
          gz = p.tz;
        }
      } else if (this.morphMode === "heart") {
        gx = p.heartX * heartBeat * 1.48;
        gy = p.heartY * heartBeat * 1.18;
        gz = p.heartZ * heartBeat * 1.48;
      } else if (this.morphMode === "kitty") {
        const bob = Math.sin(now * 0.0028) * 0.025;
        gx = p.kittyX * 1.25;
        gy = (p.kittyY + bob) * 0.96;
        gz = p.kittyZ * 1.25;
      } else {
        const spin = now * 0.0005;
        const cs = Math.cos(spin);
        const sn = Math.sin(spin);
        gx = p.galX * cs - p.galZ * sn;
        gy = p.galY;
        gz = p.galX * sn + p.galZ * cs;
      }

      p.cx += (gx - p.cx) * lerpSpeed;
      p.cy += (gy - p.cy) * lerpSpeed;
      p.cz += (gz - p.cz) * lerpSpeed;

      const proj = this.project3D(p.cx * maxRadius, p.cy * treeHeight, p.cz * maxRadius, metrics);
      if (proj.scale <= 0.14) continue;

      const depthAlpha = Math.max(0.24, Math.min(1, (proj.scale - 0.52) * 1.65));
      let twinkle = 0.48 + 0.52 * Math.sin(now * 0.0022 * p.twinkleSpeed + p.twinklePhase);
      if (this.miracleStrength > 0.02) {
        twinkle = Math.min(1.45, twinkle + this.miracleStrength * 0.4);
      }

      let color;
      if (this.morphMode === "heart") {
        color = theme.heartColors[p.colorIdx % theme.heartColors.length];
      } else if (this.morphMode === "kitty") {
        color = p.kittyRole === "crown" ? "#fde047" : p.kittyRole === "blush" ? "#fb7185" : "#fff1f2";
      } else {
        color = theme.stardustColors[p.colorIdx % theme.stardustColors.length];
      }

      const sprite = this.getSprite(color);
      const drawSize = p.size * proj.scale * (this.morphMode === "heart" || this.morphMode === "kitty" ? 1.25 : 1.0);
      const alpha = Math.min(1, p.alpha * depthAlpha * twinkle) * this.treeVisibility;

      ctx.globalAlpha = alpha;
      ctx.drawImage(sprite, proj.sx - drawSize, proj.sy - drawSize, drawSize * 2, drawSize * 2);
    }
    ctx.restore();

    // Front bright sweeping silver light ribbon arcing cleanly across the front of the tree!
    this.drawSpiralLightRibbon(now, metrics, "front");

    // Procedural Snowflakes, Miniature Golden Bells & Jewel Micro-Baubles
    if (this.treeSculptAlpha > 0.05) {
      const decos = this.decorations.map((d) => {
        const r = this.pineRadiusFactor(d.t) * maxRadius * d.radiusMult;
        const proj = this.project3D(Math.cos(d.angle) * r, (d.t - 0.5) * treeHeight, Math.sin(d.angle) * r, metrics);
        return { d, proj };
      });
      decos.sort((a, b) => b.proj.z - a.proj.z);

      for (const { d, proj } of decos) {
        const isFront = proj.z < 35;
        const alpha = this.treeSculptAlpha * (isFront ? 0.92 : 0.34);
        const s = d.size * proj.scale;
        if (d.type === "snowflake") {
          this.drawSnowflake(ctx, proj.sx, proj.sy, s, d.spin + now * 0.00025, alpha * 0.85);
        } else if (d.type === "bell") {
          this.drawGoldenBell(ctx, proj.sx, proj.sy, s, alpha);
        } else {
          this.drawJewelBauble(ctx, proj.sx, proj.sy, s, d.color, alpha);
        }
      }
    }

    // Iconic Faceted 5-Pointed Silver Crystalline Topper Star with Sharp Anamorphic Lens-Flare Spikes!
    if (this.morphMode !== "heart" && this.morphMode !== "kitty" && this.treeVisibility > 0.05) {
      const starFade = this.treeVisibility;
      const starY = this.morphMode === "galaxy" ? 0 : -treeHeight * 0.5 - 16;
      const topProj = this.project3D(0, starY, 0, metrics);
      this.topperHitbox = { x: topProj.sx, y: topProj.sy, r: 36 * topProj.scale };

      const pulse = 1 + 0.10 * Math.sin(now * 0.0036) + this.miracleStrength * 0.32 + (this.hoveredTopper ? 0.18 : 0);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = starFade;

      // Soft circular halo
      const haloR = 52 * topProj.scale * pulse;
      const sg = ctx.createRadialGradient(topProj.sx, topProj.sy, 1, topProj.sx, topProj.sy, haloR);
      sg.addColorStop(0, "#ffffff");
      sg.addColorStop(0.24, theme.starCore);
      sg.addColorStop(0.55, theme.starGlow);
      sg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(topProj.sx, topProj.sy, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Long razor-sharp optical lens-flare spikes (horizontal, vertical & subtle diagonals — signature reference look!)
      ctx.translate(topProj.sx, topProj.sy);
      const drawFlare = (len, thick, rot, opacity) => {
        ctx.save();
        ctx.rotate(rot);
        ctx.globalAlpha = starFade * opacity;
        const lg = ctx.createLinearGradient(-len, 0, len, 0);
        lg.addColorStop(0, "rgba(255,255,255,0)");
        lg.addColorStop(0.5, "#ffffff");
        lg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.moveTo(-len, 0);
        ctx.quadraticCurveTo(0, -thick, len, 0);
        ctx.quadraticCurveTo(0, thick, -len, 0);
        ctx.fill();
        ctx.restore();
      };

      const sc = topProj.scale * pulse;
      drawFlare(78 * sc, 1.8, 0, 0.92);                 // Wide crisp horizontal anamorphic flare
      drawFlare(52 * sc, 1.7, Math.PI / 2, 0.85);       // Crisp vertical spike
      drawFlare(34 * sc, 1.2, Math.PI / 4, 0.58);       // Diagonal shimmer
      drawFlare(34 * sc, 1.2, -Math.PI / 4, 0.58);

      // Faceted 5-pointed silver-white crystalline star body
      ctx.globalAlpha = starFade * 0.98;
      const outerR = 16 * sc;
      const innerR = 6.5 * sc;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#bae6fd";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();
    }

    // Sleek Translucent Crystal Interactive Charms (refined & delicate so they harmonize with the silver tree!)
    this.projectedOrnaments = [];
    if (this.isLit && this.morphMode === "tree" && this.assemblyProgress > 0.65) {
      const ornFade = Math.min(1, (this.assemblyProgress - 0.65) / 0.35);
      const computed = this.ornaments.map((orn) => {
        const r = this.pineRadiusFactor(orn.t) * maxRadius * 1.08;
        const y = (orn.t - 0.5) * treeHeight;
        const x = Math.cos(orn.angle) * r;
        const z = Math.sin(orn.angle) * r;
        const proj = this.project3D(x, y, z, metrics);
        return { orn, proj };
      });

      computed.sort((a, b) => b.proj.z - a.proj.z);

      for (const { orn, proj } of computed) {
        const isHovered = this.hoveredOrnamentId === orn.id;
        const isFront = proj.z < 55;
        const depthAlpha = isFront ? 0.96 : 0.35;
        const bob = Math.sin(now * 0.0024 + orn.angle * 3) * 2.0;
        const sx = proj.sx;
        const sy = proj.sy + bob;
        const baseR = (isHovered ? 17.5 : 12.8) * proj.scale;

        this.projectedOrnaments.push({
          orn,
          sx,
          sy,
          r: Math.max(19, baseR + 6),
          z: proj.z
        });

        ctx.save();
        ctx.globalAlpha = ornFade * depthAlpha;

        // Delicate crystal aura
        const aura = ctx.createRadialGradient(sx, sy, 1, sx, sy, baseR * 2.2);
        aura.addColorStop(0, orn.color || "#bae6fd");
        aura.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(sx, sy, baseR * 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Frosted crystal orb
        ctx.fillStyle = "rgba(8, 16, 36, 0.72)";
        ctx.beginPath();
        ctx.arc(sx, sy, baseR, 0, Math.PI * 2);
        ctx.fill();

        ctx.lineWidth = isHovered ? 2.0 : 1.25;
        ctx.strokeStyle = isHovered ? "#ffffff" : (orn.color || "#e0f2fe");
        ctx.stroke();

        ctx.font = `${Math.round(baseR * 1.02)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(orn.icon || "⭐", sx, sy + 1);

        if (isHovered && isFront) {
          const label = orn.label || "查看星愿";
          ctx.font = `500 12px "PingFang SC","Microsoft YaHei",sans-serif`;
          const textW = ctx.measureText(label).width;
          const padX = 11;
          const pillW = textW + padX * 2;
          const pillH = 26;
          const px = sx - pillW / 2;
          const py = sy - baseR - pillH - 8;

          ctx.fillStyle = "rgba(6, 12, 28, 0.92)";
          ctx.strokeStyle = "rgba(224, 242, 254, 0.35)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(px, py, pillW, pillH, 13);
          else ctx.rect(px, py, pillW, pillH);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#f8fafc";
          ctx.fillText(label, sx, py + pillH / 2 + 0.5);
        }

        ctx.restore();
      }
    }

    // Flying newly hung wishes
    for (let i = this.flyingWishes.length - 1; i >= 0; i--) {
      const fw = this.flyingWishes[i];
      fw.progress += 0.025;
      const r = this.pineRadiusFactor(fw.targetT) * maxRadius * 1.08;
      const target = this.project3D(
        Math.cos(fw.targetAngle) * r,
        (fw.targetT - 0.5) * treeHeight,
        Math.sin(fw.targetAngle) * r,
        metrics
      );

      const u = Math.min(1, fw.progress);
      const easeU = 1 - Math.pow(1 - u, 3);
      const cx = fw.startX + (target.sx - fw.startX) * easeU + Math.sin(u * Math.PI) * 65;
      const cy = fw.startY + (target.sy - fw.startY) * easeU - Math.sin(u * Math.PI) * 85;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const sp = this.getSprite(fw.color);
      ctx.drawImage(sp, cx - 20, cy - 20, 40, 40);
      ctx.restore();

      if (fw.progress >= 1) {
        this.spawnFirework(target.sx, target.sy, true);
        this.spawnShockwave(target.sx, target.sy, fw.color);
        this.flyingWishes.splice(i, 1);
      }
    }
  }

  getPetsAnchor(metrics) {
    const isNarrow = this.width < 700;
    const offsetX = isNarrow
      ? Math.min(this.width * 0.27, metrics.maxRadius * 0.85)
      : Math.min(this.width * 0.29, metrics.maxRadius * 1.18);
    const x = metrics.centerX + offsetX;
    const y = metrics.centerY + this.skyPanOffset + metrics.treeHeight * 0.415;
    const scale = Math.max(0.92, Math.min(1.38, metrics.treeHeight / 445));
    return { x, y, scale };
  }

  // ---- Pass 5: True Particle-Formed Adorable Chibi Puppy (小狗) & Kitty (小呆猫) Beside the Tree ----
  drawParticlePets(now, metrics) {
    if (!this.petsRevealed || this.morphMode !== "tree") return;
    const ctx = this.ctx;
    const raw = Math.min(1, (now - this.petsRevealStart) / 1650);
    const ease = 1 - Math.pow(1 - raw, 3);
    this.petsAppearProgress = ease;

    if (this.petsHop > 0.005) this.petsHop *= 0.90;
    else this.petsHop = 0;

    const { x: baseX, y: baseY, scale } = this.getPetsAnchor(metrics);
    const hopOffsetY = -Math.sin(this.petsHop * Math.PI) * 16 * scale;
    const hoverScale = this.hoveredPets ? 1.07 : 1.0;
    const s = scale * hoverScale;

    this.petsHitbox = { x: baseX, y: baseY - 2 * s, rx: 88 * s, ry: 50 * s };

    // 1. Warm starlight reflection pool on the icy lake underneath Puppy & Kitty
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const pool = ctx.createRadialGradient(baseX, baseY + 31 * s, 4, baseX, baseY + 31 * s, 96 * s);
    pool.addColorStop(0, "rgba(253, 224, 138, 0.24)");
    pool.addColorStop(0.5, "rgba(249, 168, 212, 0.16)");
    pool.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.globalAlpha = ease;
    ctx.fillStyle = pool;
    ctx.beginPath();
    ctx.ellipse(baseX, baseY + 31 * s, 96 * s, 21 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. Render ~1,500 crisp colored starlight dots forming the adorable Chibi Puppy & Kitty!
    const swirl = (1 - ease) * 2.7;
    const dogBreath = Math.sin(now * 0.0032) * 1.25;
    const catBreath = Math.sin(now * 0.0032 + 1.1) * 1.15;
    const wag = Math.sin(now * (this.petsHop > 0.1 ? 0.022 : 0.0115)) * 0.36;
    const tailSway = Math.sin(now * 0.0038) * 0.18;
    const heartPulse = 1 + 0.12 * Math.sin(now * 0.005);
    const heartBob = Math.sin(now * 0.0038) * 3.0;
    const hopScatter = Math.sin(this.petsHop * Math.PI) * 2.2;

    ctx.save();
    for (let i = 0; i < this.petParticles.length; i++) {
      const p = this.petParticles[i];
      let lx = p.tx;
      let ly = p.ty;

      if (p.part === "dog") {
        ly += dogBreath;
      } else if (p.part === "dogTail") {
        const dx = lx - p.pivotX;
        const dy = ly - p.pivotY;
        const cs = Math.cos(wag);
        const sn = Math.sin(wag);
        lx = p.pivotX + dx * cs - dy * sn;
        ly = p.pivotY + dx * sn + dy * cs + dogBreath * 0.5;
      } else if (p.part === "cat") {
        ly += catBreath;
      } else if (p.part === "catTail") {
        const dx = lx - p.pivotX;
        const dy = ly - p.pivotY;
        const cs = Math.cos(tailSway);
        const sn = Math.sin(tailSway);
        lx = p.pivotX + dx * cs - dy * sn;
        ly = p.pivotY + dx * sn + dy * cs + catBreath * 0.5;
      } else if (p.part === "heart") {
        lx *= heartPulse;
        ly = -27 + (ly + 27) * heartPulse + heartBob;
      }

      // Gentle living starlight micro-shimmer on fur (keep eyes/nose crisp & steady!)
      if (!p.isDarkFeature && ease > 0.85) {
        lx += Math.sin(now * 0.0026 + p.phase) * 0.42;
        ly += Math.cos(now * 0.0022 + p.phase) * 0.42;
      }
      if (hopScatter > 0.05 && !p.isDarkFeature) {
        lx += Math.cos(p.phase) * hopScatter;
        ly += Math.sin(p.phase) * hopScatter;
      }

      // Spiral-in particle assembly from icy lake stardust
      const cs = Math.cos(swirl);
      const sn = Math.sin(swirl);
      const rsx = p.sx * cs - p.sy * sn;
      const rsy = p.sx * sn + p.sy * cs;
      const px = baseX + (rsx + (lx - rsx) * ease) * s;
      const py = baseY + hopOffsetY + (rsy + (ly - rsy) * ease) * s;

      const twinkle = p.isDarkFeature ? 1.0 : (0.72 + 0.28 * Math.sin(now * 0.0034 + p.phase));
      const radius = p.size * s * (p.isDarkFeature ? 1.02 : (0.9 + 0.18 * twinkle));

      ctx.globalAlpha = ease * (p.isDarkFeature ? 0.96 : 0.88 * twinkle);
      ctx.fillStyle = p.colorCss;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();

      // Selective luminous sparkle glints on brightest stardust dots
      if (p.isHighlight && twinkle > 0.93 && ease > 0.7) {
        const sp = this.getSprite("#ffffff");
        const gsz = radius * 3.0;
        ctx.globalAlpha = 0.48;
        ctx.drawImage(sp, px - gsz, py - gsz, gsz * 2, gsz * 2);
      }
    }
    ctx.restore();

    // 3. Ambient Rising Magic Sparkles drifting softly off the particle Puppy & Kitty
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < this.petAmbientSparks.length; i++) {
      const m = this.petAmbientSparks[i];
      m.y += m.vy;
      if (m.y < -52) {
        m.y = 32;
        m.x = (Math.random() - 0.5) * 145;
      }
      const sp = this.getSprite(m.color);
      const sz = m.size * s;
      const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(now * 0.0035 + m.phase));
      ctx.globalAlpha = ease * tw * 0.62;
      ctx.drawImage(sp, baseX + m.x * s - sz, baseY + m.y * s - sz, sz * 2, sz * 2);
    }
    ctx.restore();

    // 4. Subtle caption below Puppy & Kitty
    if (ease > 0.72) {
      ctx.save();
      ctx.globalAlpha = (ease - 0.72) / 0.28;
      ctx.font = `500 ${Math.round(11.5 * s)}px "PingFang SC","Microsoft YaHei",sans-serif`;
      ctx.textAlign = "center";
      ctx.fillStyle = this.hoveredPets ? "rgba(255, 241, 242, 0.96)" : "rgba(251, 207, 232, 0.76)";
      ctx.fillText("小狗 & 小呆猫", baseX, baseY + 45 * s);
      ctx.restore();
    }
  }

  drawInteractiveFX() {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    // Wand Cursor Stardust Trail
    for (let i = this.wandTrail.length - 1; i >= 0; i--) {
      const p = this.wandTrail[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.028;
      if (p.life <= 0) {
        this.wandTrail.splice(i, 1);
        continue;
      }
      const sp = this.getSprite(p.color);
      const sz = p.size * p.life;
      ctx.globalAlpha = p.life * 0.78;
      ctx.drawImage(sp, p.x - sz, p.y - sz, sz * 2, sz * 2);
    }

    // Hold-to-Charge Orb
    if (this.isCharging && this.chargeLevel > 0.08) {
      const r = 14 + this.chargeLevel * 42;
      const g = ctx.createRadialGradient(this.chargeX, this.chargeY, 2, this.chargeX, this.chargeY, r * 1.8);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.35, this.currentTheme.starCore);
      g.addColorStop(0.7, this.currentTheme.ribbonGlow);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(this.chargeX, this.chargeY, r * 1.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.6;
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.arc(this.chargeX, this.chargeY, r * 0.9, 0, Math.PI * 2 * this.chargeLevel);
      ctx.stroke();
    }

    // Shockwaves
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.r += (sw.maxR - sw.r) * 0.09 + 4.5;
      sw.alpha *= 0.92;
      if (sw.alpha < 0.02) {
        this.shockwaves.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = 2.2 * sw.alpha;
      ctx.globalAlpha = sw.alpha;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Floating Warm Sky Lanterns
    for (let i = this.skyLanterns.length - 1; i >= 0; i--) {
      const l = this.skyLanterns[i];
      l.x += l.vx + Math.sin(performance.now() * 0.0018 + l.phase) * 0.35;
      l.y += l.vy;
      l.life -= 0.0022;
      if (l.life <= 0 || l.y < -40) {
        this.skyLanterns.splice(i, 1);
        continue;
      }
      const glow = ctx.createRadialGradient(l.x, l.y, 1, l.x, l.y, l.size * 2.6);
      glow.addColorStop(0, "rgba(255, 243, 199, 0.95)");
      glow.addColorStop(0.42, "rgba(251, 191, 36, 0.52)");
      glow.addColorStop(1, "rgba(251, 146, 60, 0)");
      ctx.globalAlpha = Math.min(1, l.life * 1.4);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(l.x, l.y, l.size * 2.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#fef3c7";
      ctx.beginPath();
      ctx.ellipse(l.x, l.y, l.size * 0.42, l.size * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fireworks
    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const f = this.fireworks[i];
      f.trail.push({ x: f.x, y: f.y });
      if (f.trail.length > 7) f.trail.shift();

      f.vx *= 0.974;
      f.vy = f.vy * 0.974 + 0.032;
      f.x += f.vx;
      f.y += f.vy;
      f.life -= f.decay;

      if (f.life <= 0) {
        this.fireworks.splice(i, 1);
        continue;
      }

      if (f.trail.length > 1) {
        ctx.strokeStyle = f.color;
        ctx.lineWidth = f.size * 0.68;
        ctx.globalAlpha = f.life * 0.45;
        ctx.beginPath();
        ctx.moveTo(f.trail[0].x, f.trail[0].y);
        for (let t = 1; t < f.trail.length; t++) ctx.lineTo(f.trail[t].x, f.trail[t].y);
        ctx.stroke();
      }

      const sp = this.getSprite(f.color);
      const sz = f.size * 2.4;
      ctx.globalAlpha = f.life;
      ctx.drawImage(sp, f.x - sz, f.y - sz, sz * 2, sz * 2);
    }

    ctx.restore();
  }

  drawSnow(now) {
    const ctx = this.ctx;
    const speedMult = this.snowStorm ? 2.8 : 1.0;
    const windBase = ((this.pointerX - this.width * 0.5) / Math.max(1, this.width)) * 0.7;
    const wind = windBase + (this.snowStorm ? 2.3 : 0);
    const cx = this.width * 0.5;
    const cy = this.height * 0.48;

    ctx.fillStyle = "#e0f2fe";
    for (let i = 0; i < this.snow.length; i++) {
      const s = this.snow[i];
      s.y += s.speedY * speedMult;
      s.x += Math.sin(now * s.swayFreq + s.phase) * s.swayAmp * speedMult + wind;

      // Subtle radial outward rush during far-to-near fly-in!
      if (this.warpBoost > 0.02) {
        const dx = s.x - cx;
        const dy = s.y - cy;
        s.x += dx * 0.012 * this.warpBoost;
        s.y += dy * 0.012 * this.warpBoost;
      }

      if (s.y > this.height + 6 || s.y < -20 || s.x < -20 || s.x > this.width + 20) {
        s.y = this.warpBoost > 0.15 ? cy + (Math.random() - 0.5) * this.height * 0.6 : -6;
        s.x = Math.random() * this.width;
      }

      ctx.globalAlpha = this.snowStorm ? Math.min(0.95, s.alpha * 1.4) : s.alpha;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * (this.snowStorm ? 1.15 : 1 + this.warpBoost * 0.35), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  loop(now) {
    const dt = Math.min(40, now - this.lastFrameTime);
    this.lastFrameTime = now;

    if (!this.isDragging) {
      this.rotY += this.rotVelY * (dt / 16.67);
      this.rotVelY += (this.baseAutoRot - this.rotVelY) * 0.025;
      this.tiltX += (this.targetTiltX - this.tiltX) * 0.04;
    }
    this.zoom += (this.targetZoom - this.zoom) * 0.09;

    if (this.isDragging && this.dragDist < 10 && this.isLit) {
      const heldMs = now - this.pointerDownAt;
      if (heldMs > 260) {
        this.isCharging = true;
        this.chargeLevel = Math.min(1, (heldMs - 260) / 850);
        if (Math.random() < 0.7) {
          const ang = Math.random() * Math.PI * 2;
          const dist = 35 + Math.random() * 45;
          this.wandTrail.push({
            x: this.chargeX + Math.cos(ang) * dist,
            y: this.chargeY + Math.sin(ang) * dist,
            vx: -Math.cos(ang) * 2.2,
            vy: -Math.sin(ang) * 2.2,
            life: 0.72,
            size: 5,
            color: this.currentTheme.starCore
          });
        }
      }
    }

    if (this.miracleStrength > 0.005) this.miracleStrength *= 0.985;
    else this.miracleStrength = 0;

    const metrics = this.getTreeMetrics();
    this.drawSkyAndAurora(now, metrics);
    this.drawMountainsAndFrozenLake(now, metrics);
    this.drawParticlesAndDecorations(now, dt, metrics);
    this.drawParticlePets(now, metrics);
    this.drawInteractiveFX();
    this.drawSnow(now);

    requestAnimationFrame(this.loop);
  }

  hitTestOrnament(x, y) {
    for (let i = this.projectedOrnaments.length - 1; i >= 0; i--) {
      const item = this.projectedOrnaments[i];
      if (Math.hypot(x - item.sx, y - item.sy) <= item.r) return item.orn;
    }
    return null;
  }

  hitTestTopper(x, y) {
    if (!this.isLit || this.morphMode === "heart" || this.morphMode === "kitty") return false;
    return Math.hypot(x - this.topperHitbox.x, y - this.topperHitbox.y) <= this.topperHitbox.r;
  }

  hitTestPets(x, y) {
    if (!this.petsRevealed || this.morphMode !== "tree" || this.petsAppearProgress < 0.5) return false;
    const dx = (x - this.petsHitbox.x) / Math.max(1, this.petsHitbox.rx);
    const dy = (y - this.petsHitbox.y) / Math.max(1, this.petsHitbox.ry);
    return dx * dx + dy * dy <= 1.15;
  }

  emitWandTrail(x, y) {
    if (this.wandTrail.length > 85) return;
    const colors = this.currentTheme.fireworkColors;
    for (let i = 0; i < 2; i++) {
      this.wandTrail.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.85,
        vy: (Math.random() - 0.5) * 0.85 - 0.32,
        life: 0.80,
        size: Math.random() * 4.2 + 3.4,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  bindEvents() {
    window.addEventListener("resize", () => {
      this.resize();
      this.initBackground();
    });

    this.canvas.addEventListener(
      "wheel",
      (e) => {
        if (!this.isLit) return;
        e.preventDefault();
        const delta = -Math.sign(e.deltaY) * 0.08;
        this.targetZoom = Math.max(0.74, Math.min(1.36, this.targetZoom + delta));
      },
      { passive: false }
    );

    this.canvas.addEventListener("pointerdown", (e) => {
      this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.activePointers.size === 2) {
        const pts = Array.from(this.activePointers.values());
        this.pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        this.pinchStartZoom = this.targetZoom;
        this.isDragging = false;
        this.isCharging = false;
        return;
      }
      this.isDragging = true;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      this.chargeX = e.clientX;
      this.chargeY = e.clientY;
      this.dragDist = 0;
      this.pointerDownAt = performance.now();
      this.isCharging = false;
      this.chargeLevel = 0;
      this.canvas.setPointerCapture(e.pointerId);
    });

    this.canvas.addEventListener("pointermove", (e) => {
      this.pointerX = e.clientX;
      this.pointerY = e.clientY;

      if (this.activePointers.has(e.pointerId)) {
        this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }
      if (this.activePointers.size === 2 && this.pinchStartDist > 10) {
        const pts = Array.from(this.activePointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        this.targetZoom = Math.max(0.72, Math.min(1.42, this.pinchStartZoom * (dist / this.pinchStartDist)));
        return;
      }

      if (this.isLit) this.emitWandTrail(e.clientX, e.clientY);

      if (this.isDragging) {
        const dx = e.clientX - this.lastPointerX;
        const dy = e.clientY - this.lastPointerY;
        this.dragDist += Math.hypot(dx, dy);
        if (this.dragDist > 10) {
          this.isCharging = false;
          this.chargeLevel = 0;
        }
        this.rotY += dx * 0.0088;
        this.rotVelY = dx * 0.0052;
        this.tiltX = Math.max(-0.24, Math.min(0.30, this.tiltX + dy * 0.0036));
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;
        this.canvas.style.cursor = "grabbing";
        return;
      }

      if (!this.isLit) return;
      const hitOrn = this.hitTestOrnament(e.clientX, e.clientY);
      const hitStar = !hitOrn && this.hitTestTopper(e.clientX, e.clientY);
      const hitPets = !hitOrn && !hitStar && this.hitTestPets(e.clientX, e.clientY);
      this.hoveredOrnamentId = hitOrn ? hitOrn.id : null;
      this.hoveredTopper = hitStar;
      this.hoveredPets = hitPets;
      this.canvas.style.cursor = hitOrn || hitStar || hitPets ? "pointer" : "grab";
    });

    const endDrag = (e) => {
      this.activePointers.delete(e.pointerId);
      if (!this.isDragging) return;
      this.isDragging = false;
      this.canvas.style.cursor = "grab";

      if (this.isCharging && this.chargeLevel >= 0.35 && this.isLit) {
        this.isCharging = false;
        this.chargeLevel = 0;
        this.miracleStrength = 1.35;
        this.rotVelY += 0.025;
        this.spawnShockwave(e.clientX, e.clientY, this.currentTheme.starCore);
        this.spawnFirework(e.clientX, e.clientY, true);
        this.spawnFirework(e.clientX, e.clientY, false);
        if (this.callbacks.onChargeRelease) this.callbacks.onChargeRelease();
        return;
      }

      this.isCharging = false;
      this.chargeLevel = 0;

      if (this.dragDist < 10 && this.isLit) {
        const hitOrn = this.hitTestOrnament(e.clientX, e.clientY);
        if (hitOrn) {
          if (this.callbacks.onOrnamentClick) this.callbacks.onOrnamentClick(hitOrn);
          return;
        }
        if (this.hitTestTopper(e.clientX, e.clientY)) {
          this.triggerMiracle();
          if (this.callbacks.onTopperClick) this.callbacks.onTopperClick();
          return;
        }
        if (this.hitTestPets(e.clientX, e.clientY)) {
          this.petsHop = 1.0;
          this.spawnFirework(this.petsHitbox.x, this.petsHitbox.y - 34, true);
          if (this.callbacks.onPetsClick) {
            this.callbacks.onPetsClick({ x: this.petsHitbox.x, y: this.petsHitbox.y - this.petsHitbox.ry });
          }
          return;
        }

        const now = performance.now();
        if (now - this.lastTapTime < 310) {
          this.lastTapTime = 0;
          const nextMode = this.cycleMorphMode();
          if (this.callbacks.onMorphChange) this.callbacks.onMorphChange(nextMode);
          return;
        }
        this.lastTapTime = now;

        const isHeart = Math.random() < 0.52;
        this.spawnFirework(e.clientX, e.clientY, isHeart);
        if (this.callbacks.onSkyClick) this.callbacks.onSkyClick(isHeart);
      }
    };

    this.canvas.addEventListener("pointerup", endDrag);
    this.canvas.addEventListener("pointercancel", (e) => {
      this.activePointers.delete(e.pointerId);
      this.isDragging = false;
      this.isCharging = false;
      this.chargeLevel = 0;
    });
  }
}

window.AuroraChristmasScene = AuroraChristmasScene;
