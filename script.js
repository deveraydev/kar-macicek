(() => {
  const SVG_NS = "http://www.w3.org/2000/svg";
  const QUOTE_TEXT =
    "“Karım ister de ben ona animasyonlu bir buket ile açılan web sitesi yapmaz mıyım?”";

  const stage = document.getElementById("stage");
  const bouquetMaster = document.getElementById("bouquet-master");
  const mainQuote = document.getElementById("mainQuote");
  const replayBtn = document.getElementById("replayBtn");

  const layers = {
    backWrap: document.getElementById("layer-back-wrap"),
    stems: document.getElementById("layer-stems"),
    leaves: document.getElementById("layer-leaves"),
    babysBreath: document.getElementById("layer-babys-breath"),
    flowers: document.getElementById("layer-flowers"),
    frontWrap: document.getElementById("layer-front-wrap"),
    ribbon: document.getElementById("layer-ribbon"),
    sparkles: document.getElementById("layer-sparkles"),
  };

  let timers = [];
  let petalsActive = false;

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [key, value] of Object.entries(attrs)) {
      el.setAttribute(key, value);
    }
    return el;
  }

  function clearTimers() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  }

  function schedule(fn, delay) {
    const id = setTimeout(fn, delay);
    timers.push(id);
  }

  /* 1. Arka Ambalaj Kağıtları */
  function buildBackWrap() {
    const shapes = [
      // Ortadaki yüksek koyu kadife kağıt
      {
        d: "M 300 495 L 155 125 Q 300 68 445 125 Z",
        fill: "url(#wrapBackGrad)",
        stroke: "url(#goldEdgeGrad)",
        strokeWidth: "1.6",
        delay: 0.05,
      },
      // Sol dış kanat
      {
        d: "M 300 495 L 92 210 Q 160 118 278 148 Z",
        fill: "url(#wrapBackGrad)",
        stroke: "url(#goldEdgeGrad)",
        strokeWidth: "1.4",
        delay: 0.16,
      },
      // Sağ dış kanat
      {
        d: "M 300 495 L 508 210 Q 440 118 322 148 Z",
        fill: "url(#wrapBackGrad)",
        stroke: "url(#goldEdgeGrad)",
        strokeWidth: "1.4",
        delay: 0.16,
      },
      // İç krem pelür kağıt katmanı (bukete derinlik katar)
      {
        d: "M 300 485 L 138 195 Q 230 120 300 142 Q 370 120 462 195 Z",
        fill: "url(#wrapInnerGrad)",
        stroke: "rgba(255, 244, 230, 0.45)",
        strokeWidth: "1",
        delay: 0.28,
      },
    ];

    shapes.forEach((s) => {
      const path = createSvgEl("path", {
        d: s.d,
        fill: s.fill,
        stroke: s.stroke,
        "stroke-width": s.strokeWidth,
        class: "wrap-piece",
        style: `animation-delay: ${s.delay}s`,
      });
      layers.backWrap.appendChild(path);
    });
  }

  /* 2. Çiçek Sapları */
  function buildStems() {
    const stemCoords = [
      { d: "M 284 592 Q 294 510 185 250", width: 4.2, color: "#1f4d3a", delay: 0.38 },
      { d: "M 316 592 Q 306 510 415 250", width: 4.2, color: "#1f4d3a", delay: 0.38 },
      { d: "M 290 604 Q 296 510 240 190", width: 4.5, color: "#275d46", delay: 0.44 },
      { d: "M 310 604 Q 304 510 360 190", width: 4.5, color: "#275d46", delay: 0.44 },
      { d: "M 300 614 Q 300 490 300 165", width: 5, color: "#2d6a4f", delay: 0.48 },
      { d: "M 276 585 Q 292 505 155 315", width: 3.8, color: "#1b4332", delay: 0.52 },
      { d: "M 324 585 Q 308 505 445 315", width: 3.8, color: "#1b4332", delay: 0.52 },
      { d: "M 295 608 Q 298 500 230 335", width: 4.5, color: "#255942", delay: 0.56 },
      { d: "M 305 608 Q 302 500 370 335", width: 4.5, color: "#255942", delay: 0.56 },
    ];

    stemCoords.forEach((st) => {
      const path = createSvgEl("path", {
        d: st.d,
        stroke: st.color,
        "stroke-width": st.width,
        class: "stem-path",
      });
      layers.stems.appendChild(path);
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
      path.style.animationDelay = `${st.delay}s`;
    });
  }

  /* 3. Okaliptüs ve Gül Yaprakları */
  function buildLeaves() {
    const leafList = [
      { x: 158, y: 245, angle: -62, scale: 1.05, light: false, delay: 0.65 },
      { x: 132, y: 288, angle: -78, scale: 1.12, light: true, delay: 0.72 },
      { x: 150, y: 345, angle: -50, scale: 0.95, light: false, delay: 0.78 },
      { x: 205, y: 175, angle: -34, scale: 1.0, light: true, delay: 0.7 },
      { x: 258, y: 145, angle: -18, scale: 0.92, light: false, delay: 0.74 },
      { x: 342, y: 145, angle: 18, scale: 0.92, light: false, delay: 0.74 },
      { x: 395, y: 175, angle: 34, scale: 1.0, light: true, delay: 0.7 },
      { x: 442, y: 245, angle: 62, scale: 1.05, light: false, delay: 0.65 },
      { x: 468, y: 288, angle: 78, scale: 1.12, light: true, delay: 0.72 },
      { x: 450, y: 345, angle: 50, scale: 0.95, light: false, delay: 0.78 },
      { x: 195, y: 382, angle: -35, scale: 0.9, light: true, delay: 0.85 },
      { x: 405, y: 382, angle: 35, scale: 0.9, light: true, delay: 0.85 },
      { x: 280, y: 135, angle: -6, scale: 0.85, light: true, delay: 0.8 },
      { x: 320, y: 135, angle: 6, scale: 0.85, light: true, delay: 0.8 },
    ];

    leafList.forEach((lf) => {
      const wrapper = createSvgEl("g", {
        transform: `translate(${lf.x}, ${lf.y}) rotate(${lf.angle}) scale(${lf.scale})`,
      });

      const inner = createSvgEl("g", {
        class: "leaf-shape",
        style: `animation-delay: ${lf.delay}s`,
      });

      const leafPath = createSvgEl("path", {
        d: "M 0 0 C -20 -18, -22 -55, 0 -80 C 22 -55, 20 -18, 0 0 Z",
        fill: lf.light ? "url(#leafLight)" : "url(#leafDark)",
        stroke: "rgba(183, 228, 199, 0.28)",
        "stroke-width": "0.9",
      });

      const vein = createSvgEl("path", {
        d: "M 0 -4 L 0 -66",
        stroke: "rgba(216, 243, 220, 0.35)",
        "stroke-width": "1",
        "stroke-linecap": "round",
      });

      inner.appendChild(leafPath);
      inner.appendChild(vein);
      wrapper.appendChild(inner);
      layers.leaves.appendChild(wrapper);
    });
  }

  /* 4. Cipso (Gelin Çiçeği) Dalları */
  function buildBabysBreath() {
    const sprigs = [
      { x: 145, y: 205 },
      { x: 172, y: 162 },
      { x: 230, y: 136 },
      { x: 370, y: 136 },
      { x: 428, y: 162 },
      { x: 455, y: 205 },
      { x: 132, y: 332 },
      { x: 468, y: 332 },
      { x: 265, y: 122 },
      { x: 335, y: 122 },
    ];

    sprigs.forEach((sp, i) => {
      const cluster = createSvgEl("g", { transform: `translate(${sp.x}, ${sp.y})` });
      const offsets = [
        [0, 0, 4.2],
        [-11, -9, 3.2],
        [10, -11, 3.4],
        [-7, 10, 2.8],
        [12, 6, 3.0],
      ];

      offsets.forEach(([ox, oy, r], j) => {
        const dotGroup = createSvgEl("g", { transform: `translate(${ox}, ${oy})` });
        const dot = createSvgEl("circle", {
          cx: 0,
          cy: 0,
          r,
          fill: j % 2 === 0 ? "#fff9f0" : "#fce6b4",
          class: "cipso-dot",
          style: `animation-delay: ${(0.95 + i * 0.05 + j * 0.04).toFixed(2)}s`,
        });
        dotGroup.appendChild(dot);
        cluster.appendChild(dotGroup);
      });

      layers.babysBreath.appendChild(cluster);
    });
  }

  /* 5. Katmanlı Çiçek Oluşturucu (Gül / Şakayık / Ranunkulus) */
  function drawFlower({ x, y, radius, palette, baseDelay }) {
    const flowerGroup = createSvgEl("g", {
      transform: `translate(${x}, ${y})`,
    });

    const rings = [
      { count: 8, w: radius * 0.58, h: radius * 1.0, fill: `url(#${palette}Outer)`, offset: 0, delay: 0 },
      { count: 7, w: radius * 0.5, h: radius * 0.78, fill: `url(#${palette}Mid)`, offset: 22, delay: 0.18 },
      { count: 6, w: radius * 0.4, h: radius * 0.56, fill: `url(#${palette}Inner)`, offset: 48, delay: 0.34 },
      { count: 5, w: radius * 0.28, h: radius * 0.36, fill: `url(#${palette}Outer)`, offset: 15, delay: 0.48 },
    ];

    rings.forEach((ring) => {
      const step = 360 / ring.count;
      for (let i = 0; i < ring.count; i++) {
        const angle = i * step + ring.offset;
        const rotGroup = createSvgEl("g", {
          transform: `rotate(${angle.toFixed(1)})`,
        });

        const w = ring.w;
        const h = ring.h;
        // Organik kavisli taç yaprak yolu (0,0 merkezli)
        const d = `M 0 0 C ${(-w * 0.75).toFixed(1)} ${(-h * 0.3).toFixed(1)}, ${(-w * 0.95).toFixed(1)} ${(-h * 0.92).toFixed(1)}, 0 ${(-h).toFixed(1)} C ${(w * 0.95).toFixed(1)} ${(-h * 0.92).toFixed(1)}, ${(w * 0.75).toFixed(1)} ${(-h * 0.3).toFixed(1)}, 0 0 Z`;

        const petal = createSvgEl("path", {
          d,
          fill: ring.fill,
          stroke: "rgba(255, 245, 240, 0.22)",
          "stroke-width": "0.8",
          class: "petal-shape",
          style: `animation-delay: ${(baseDelay + ring.delay + i * 0.035).toFixed(2)}s`,
        });

        rotGroup.appendChild(petal);
        flowerGroup.appendChild(rotGroup);
      }
    });

    // Çiçek tomurcuk merkezi
    const core = createSvgEl("circle", {
      cx: 0,
      cy: 0,
      r: (radius * 0.14).toFixed(1),
      fill: palette === "crimson" ? "#ffd166" : "#fff3d6",
      stroke: "rgba(180, 90, 40, 0.35)",
      "stroke-width": "1.2",
      class: "flower-core",
      style: `animation-delay: ${(baseDelay + 0.65).toFixed(2)}s`,
    });

    flowerGroup.appendChild(core);
    layers.flowers.appendChild(flowerGroup);
  }

  function buildFlowers() {
    // Arkadan öne doğru 15 çiçeklik kubbe kompozisyonu
    const bouquetLayout = [
      // Arka sıra
      { x: 300, y: 158, radius: 44, palette: "crimson", baseDelay: 1.15 },
      { x: 240, y: 182, radius: 42, palette: "champagne", baseDelay: 1.28 },
      { x: 360, y: 182, radius: 42, palette: "champagne", baseDelay: 1.28 },
      { x: 182, y: 232, radius: 44, palette: "blush", baseDelay: 1.4 },
      { x: 418, y: 232, radius: 44, palette: "blush", baseDelay: 1.4 },
      { x: 156, y: 302, radius: 38, palette: "lilac", baseDelay: 1.54 },
      { x: 444, y: 302, radius: 38, palette: "lilac", baseDelay: 1.54 },

      // Orta sıra
      { x: 300, y: 222, radius: 52, palette: "blush", baseDelay: 1.65 },
      { x: 226, y: 276, radius: 49, palette: "crimson", baseDelay: 1.78 },
      { x: 374, y: 276, radius: 49, palette: "crimson", baseDelay: 1.78 },
      { x: 196, y: 350, radius: 42, palette: "champagne", baseDelay: 1.92 },
      { x: 404, y: 350, radius: 42, palette: "champagne", baseDelay: 1.92 },

      // Ön ana sıra
      { x: 262, y: 344, radius: 48, palette: "blush", baseDelay: 2.08 },
      { x: 338, y: 344, radius: 48, palette: "blush", baseDelay: 2.08 },

      // Merkez yıldız kadife gül
      { x: 300, y: 294, radius: 58, palette: "crimson", baseDelay: 2.25 },
    ];

    bouquetLayout.forEach(drawFlower);
  }

  /* 6. Ön Ambalaj Katlamaları */
  function buildFrontWrap() {
    const frontShapes = [
      // Alt koni etek
      {
        d: "M 282 468 L 242 595 Q 300 622 358 595 L 318 468 Z",
        fill: "url(#wrapFrontGrad)",
        stroke: "url(#goldEdgeGrad)",
        strokeWidth: "1.4",
        delay: 2.8,
      },
      // Sol ön katlama
      {
        d: "M 300 482 L 132 325 Q 198 408 300 448 Z",
        fill: "url(#wrapFrontGrad)",
        stroke: "url(#goldEdgeGrad)",
        strokeWidth: "1.6",
        delay: 2.9,
      },
      // Sağ ön katlama
      {
        d: "M 300 482 L 468 325 Q 402 408 300 448 Z",
        fill: "url(#wrapFrontGrad)",
        stroke: "url(#goldEdgeGrad)",
        strokeWidth: "1.6",
        delay: 2.95,
      },
      // Ön orta parlak vurgu katmanı
      {
        d: "M 300 478 L 208 386 Q 300 432 392 386 Z",
        fill: "rgba(247, 231, 211, 0.14)",
        stroke: "rgba(245, 208, 138, 0.45)",
        strokeWidth: "1",
        delay: 3.05,
      },
    ];

    frontShapes.forEach((s) => {
      const path = createSvgEl("path", {
        d: s.d,
        fill: s.fill,
        stroke: s.stroke,
        "stroke-width": s.strokeWidth,
        class: "wrap-front-piece",
        style: `animation-delay: ${s.delay}s`,
      });
      layers.frontWrap.appendChild(path);
    });
  }

  /* 7. Altın Saten Kurdele ve Fiyonk */
  function buildRibbon() {
    const ribbonParts = [
      // Sol kurdele kuyruğu
      {
        d: "M 294 472 Q 262 528 240 582 L 260 572 L 270 590 Q 288 532 300 476 Z",
        fill: "url(#ribbonDarkGrad)",
        delay: 3.15,
      },
      // Sağ kurdele kuyruğu
      {
        d: "M 306 472 Q 338 528 360 582 L 340 572 L 330 590 Q 312 532 300 476 Z",
        fill: "url(#ribbonDarkGrad)",
        delay: 3.15,
      },
      // Kuşak bandı
      {
        d: "M 272 456 Q 300 468 328 456 L 323 482 Q 300 492 277 482 Z",
        fill: "url(#ribbonGrad)",
        delay: 3.1,
      },
      // Sol fiyonk kanadı
      {
        d: "M 298 468 C 242 426, 205 478, 256 498 C 276 505, 292 486, 298 468 Z",
        fill: "url(#ribbonGrad)",
        delay: 3.22,
      },
      // Sağ fiyonk kanadı
      {
        d: "M 302 468 C 358 426, 395 478, 344 498 C 324 505, 308 486, 302 468 Z",
        fill: "url(#ribbonGrad)",
        delay: 3.22,
      },
      // Fiyonk düğümü
      {
        d: "M 287 460 Q 300 452 313 460 Q 317 470 313 480 Q 300 486 287 480 Q 283 470 287 460 Z",
        fill: "#fbe2a8",
        delay: 3.3,
      },
    ];

    ribbonParts.forEach((p) => {
      const path = createSvgEl("path", {
        d: p.d,
        fill: p.fill,
        stroke: "rgba(255, 248, 220, 0.35)",
        "stroke-width": "0.9",
        class: "ribbon-part",
        style: `animation-delay: ${p.delay}s`,
      });
      layers.ribbon.appendChild(path);
    });
  }

  /* 8. Buket Üzerinde Parlayan Yıldızlar */
  function buildSparkles() {
    const stars = [
      { x: 185, y: 185, s: 0.9, delay: 2.5 },
      { x: 418, y: 192, s: 0.85, delay: 2.9 },
      { x: 300, y: 120, s: 1.05, delay: 3.2 },
      { x: 145, y: 270, s: 0.75, delay: 3.5 },
      { x: 455, y: 278, s: 0.8, delay: 3.1 },
      { x: 265, y: 262, s: 0.7, delay: 3.8 },
      { x: 342, y: 315, s: 0.75, delay: 4.1 },
    ];

    stars.forEach((st) => {
      const g = createSvgEl("g", { transform: `translate(${st.x}, ${st.y}) scale(${st.s})` });
      const star = createSvgEl("path", {
        d: "M 0 -10 Q 1.5 -1.5 10 0 Q 1.5 1.5 0 10 Q -1.5 1.5 -10 0 Q -1.5 -1.5 0 -10 Z",
        fill: "#fff3cc",
        class: "sparkle-star",
        style: `animation-delay: ${st.delay}s`,
      });
      g.appendChild(star);
      layers.sparkles.appendChild(g);
    });
  }

  /* Mesaj kelimelerini kademeli animasyona hazırla */
  function prepareQuoteWords() {
    mainQuote.innerHTML = "";
    const words = QUOTE_TEXT.split(" ");
    words.forEach((word, index) => {
      const span = document.createElement("span");
      span.className = "quote-word";
      span.textContent = word;
      span.style.transitionDelay = `${(0.25 + index * 0.085).toFixed(2)}s`;
      mainQuote.appendChild(span);
      if (index < words.length - 1) {
        mainQuote.appendChild(document.createTextNode(" "));
      }
    });
  }

  /* Tüm Buket Animasyonunu Başlat / Sıfırla */
  function startExperience() {
    clearTimers();
    stage.classList.remove("revealed");
    bouquetMaster.classList.remove("is-swaying");
    petalsActive = false;

    Object.values(layers).forEach((layer) => {
      layer.innerHTML = "";
    });

    prepareQuoteWords();

    // Katmanları sırayla inşa et
    buildBackWrap();
    buildStems();
    buildLeaves();
    buildBabysBreath();
    buildFlowers();
    buildFrontWrap();
    buildRibbon();
    buildSparkles();

    // Buket tamamlanınca hafif salınım ve uçuşan yapraklar başlasın
    schedule(() => {
      bouquetMaster.classList.add("is-swaying");
      petalsActive = true;
    }, 3650);

    // Mesaj panelini aç
    schedule(() => {
      stage.classList.add("revealed");
    }, 3950);
  }

  /* ========================
     CANVAS ATMOSFER & YAPRAKLAR
     ======================== */
  const canvas = document.getElementById("atmosphere-canvas");
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  const fireflies = [];
  const fallingPetals = [];
  const burstPetals = [];

  const petalColors = ["#ff4d6d", "#ff8fa3", "#ffb3c6", "#f5d08a", "#e0aaff"];

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    fireflies.length = 0;
    fallingPetals.length = 0;

    const starCount = width < 600 ? 34 : 58;
    for (let i = 0; i < starCount; i++) {
      fireflies.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.5,
        vy: -(Math.random() * 0.25 + 0.08),
        vx: (Math.random() - 0.5) * 0.2,
        phase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.35 ? "245, 208, 138" : "255, 165, 195",
      });
    }

    const petalCount = width < 600 ? 14 : 24;
    for (let i = 0; i < petalCount; i++) {
      fallingPetals.push(createFallingPetal(true));
    }
  }

  function createFallingPetal(randomY = false) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -25,
      size: Math.random() * 6 + 5,
      vy: Math.random() * 0.7 + 0.35,
      vx: (Math.random() - 0.5) * 0.6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      swayPhase: Math.random() * Math.PI * 2,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
      opacity: Math.random() * 0.45 + 0.25,
    };
  }

  function spawnTouchBurst(clientX, clientY) {
    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.4;
      const speed = Math.random() * 3.2 + 1.4;
      burstPetals.push({
        x: clientX,
        y: clientY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        size: Math.random() * 5 + 4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.12,
        life: 1,
        decay: Math.random() * 0.014 + 0.012,
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
      });
    }
  }

  function drawPetalShape(x, y, size, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-size * 0.7, -size * 0.4, -size * 0.6, -size * 1.3, 0, -size * 1.5);
    ctx.bezierCurveTo(size * 0.6, -size * 1.3, size * 0.7, -size * 0.4, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, width, height);

    // Yıldız tozu
    fireflies.forEach((f) => {
      f.y += f.vy;
      f.x += f.vx;
      f.phase += 0.025;

      if (f.y < -10) {
        f.y = height + 10;
        f.x = Math.random() * width;
      }

      const alpha = 0.2 + ((Math.sin(f.phase) + 1) / 2) * 0.6;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${f.color}, ${alpha.toFixed(2)})`;
      ctx.fill();
    });

    // Buket açıldıktan sonra yavaşça süzülen gül yaprakları
    if (petalsActive) {
      fallingPetals.forEach((p, idx) => {
        p.swayPhase += 0.02;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.45;
        p.y += p.vy;
        p.rot += p.vrot;

        if (p.y > height + 30) {
          fallingPetals[idx] = createFallingPetal(false);
        }

        drawPetalShape(p.x, p.y, p.size, p.rot, p.color, p.opacity);
      });
    }

    // Dokununca / tıklayınca dağılan yapraklar
    for (let i = burstPetals.length - 1; i >= 0; i--) {
      const b = burstPetals[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.045; // hafif yerçekimi
      b.vx *= 0.985;
      b.rot += b.vrot;
      b.life -= b.decay;

      if (b.life <= 0) {
        burstPetals.splice(i, 1);
        continue;
      }

      drawPetalShape(b.x, b.y, b.size, b.rot, b.color, b.life * 0.85);
    }

    requestAnimationFrame(animateCanvas);
  }

  // Etkileşim Dinleyicileri
  replayBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    startExperience();
  });

  window.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    spawnTouchBurst(e.clientX, e.clientY);
  });

  window.addEventListener("resize", () => {
    resizeCanvas();
  });

  // Başlat
  resizeCanvas();
  initParticles();
  animateCanvas();
  startExperience();
})();
