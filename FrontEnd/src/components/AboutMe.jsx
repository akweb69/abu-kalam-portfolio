import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aboutPortrait from '../assets/abu-kalam-about-portrait.png';

gsap.registerPlugin(ScrollTrigger);

const ABOUT_STATS = [
  { target: 105, suffix: '+', label: 'Projects Delivered' },
  { target: 5, suffix: '+ Yrs', label: 'Full-Stack Exp' },
  { target: 99, suffix: '%', label: 'Speed Score' },
  { target: 24, suffix: '/7', label: 'Global Delivery' },
];

/* ============================================================================
   Ring 1 (Outer): Sculpted 3D Extruded Typography (Zero Neon Glow)
   Starts with: Assalamu Alaikum -> Abu Kalam -> BSc Engineer -> Designations
   ============================================================================ */
const OUTER_SEGMENTS = [
  {
    text: 'ASSALAMU ALAIKUM',
    style: '3d-solid',
    fontWeight: '700',
    fontFamily: 'Georgia, "Times New Roman", serif',
    fontStyle: 'italic',
    sizeScale: 1.0,
    tracking: 0.1,
    faceTop: '#ecfdf5',
    faceBottom: '#a7f3d0',
    extrudeColors: ['#064e3b', '#047857', '#059669'],
    bevelHighlight: 'rgba(255, 255, 255, 0.55)',
  },
  {
    text: 'ABU KALAM',
    style: '3d-solid',
    fontWeight: '800',
    fontFamily: '"Space Grotesk", "Inter", system-ui, sans-serif',
    fontStyle: 'normal',
    sizeScale: 1.12,
    tracking: 0.13,
    faceTop: '#ffffff',
    faceBottom: '#d8b4fe',
    extrudeColors: ['#1e0744', '#3b0764', '#581c87'],
    bevelHighlight: 'rgba(255, 255, 255, 0.85)',
  },
  {
    text: 'BSC ENGINEER',
    style: '3d-solid',
    fontWeight: '700',
    fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    fontStyle: 'normal',
    sizeScale: 0.96,
    tracking: 0.14,
    faceTop: '#e0f2fe',
    faceBottom: '#7dd3fc',
    extrudeColors: ['#0c4a6e', '#0369a1', '#0284c7'],
    bevelHighlight: 'rgba(255, 255, 255, 0.6)',
  },
  {
    text: 'FULL-STACK ENGINEER',
    style: '3d-outline',
    fontWeight: '800',
    fontFamily: '"Space Grotesk", "Inter", system-ui, sans-serif',
    fontStyle: 'normal',
    sizeScale: 1.02,
    tracking: 0.11,
    faceTop: '#2e1065',
    faceBottom: '#13042b',
    stroke: '#e9d5ff',
    extrudeColors: ['#090218', '#1e0845', '#4c1d95'],
    bevelHighlight: 'rgba(255, 255, 255, 0.7)',
  },
  {
    text: '105+ PROJECTS',
    style: '3d-solid',
    fontWeight: '700',
    fontFamily: 'Georgia, "Times New Roman", serif',
    fontStyle: 'italic',
    sizeScale: 1.08,
    tracking: 0.08,
    faceTop: '#fef3c7',
    faceBottom: '#f59e0b',
    extrudeColors: ['#451a03', '#78350f', '#b45309'],
    bevelHighlight: 'rgba(255, 251, 235, 0.75)',
  },
  {
    text: 'SAAS & E-COMMERCE',
    style: '3d-solid',
    fontWeight: '700',
    fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    fontStyle: 'normal',
    sizeScale: 0.92,
    tracking: 0.14,
    faceTop: '#f1f5f9',
    faceBottom: '#94a3b8',
    extrudeColors: ['#0f172a', '#1e293b', '#334155'],
    bevelHighlight: 'rgba(255, 255, 255, 0.65)',
  },
  {
    text: '3D & GSAP MOTION',
    style: '3d-solid',
    fontWeight: '800',
    fontFamily: '"Space Grotesk", "Inter", system-ui, sans-serif',
    fontStyle: 'normal',
    sizeScale: 1.04,
    tracking: 0.12,
    faceTop: '#fae8ff',
    faceBottom: '#c084fc',
    extrudeColors: ['#2e0249', '#4a044e', '#701a75'],
    bevelHighlight: 'rgba(255, 255, 255, 0.75)',
  },
];

/* ============================================================================
   Ring 2 (Middle): 24 Senior Full-Stack Tech Stacks with Original Brand Logos
   ============================================================================ */
const TECH_STACK_LOGOS = [
  { name: 'TYPESCRIPT', color: '#3178C6', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'JAVASCRIPT', color: '#F7DF1E', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'REACT.JS', color: '#61DAFB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'NEXT.JS', color: '#FFFFFF', icon: 'https://cdn.simpleicons.org/nextdotjs/FFFFFF' },
  { name: 'TAILWIND', color: '#06B6D4', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'THREE.JS', color: '#FFFFFF', icon: 'https://cdn.simpleicons.org/threedotjs/FFFFFF' },
  { name: 'GSAP', color: '#88CE02', icon: 'https://cdn.simpleicons.org/greensock/88CE02' },
  { name: 'REDUX', color: '#764ABC', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg' },
  { name: 'NODE.JS', color: '#5FA04E', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'EXPRESS.JS', color: '#FFFFFF', icon: 'https://cdn.simpleicons.org/express/FFFFFF' },
  { name: 'NESTJS', color: '#E0234E', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg' },
  { name: 'GRAPHQL', color: '#E10098', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg' },
  { name: 'SOCKET.IO', color: '#FFFFFF', icon: 'https://cdn.simpleicons.org/socketdotio/FFFFFF' },
  { name: 'MONGODB', color: '#47A248', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  { name: 'POSTGRESQL', color: '#4169E1', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'PRISMA', color: '#38BDF8', icon: 'https://cdn.simpleicons.org/prisma/FFFFFF' },
  { name: 'REDIS', color: '#FF4438', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
  { name: 'DOCKER', color: '#2496ED', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'KUBERNETES', color: '#326CE5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-original.svg' },
  { name: 'AWS', color: '#FF9900', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
  { name: 'CLOUDFLARE', color: '#F38020', icon: 'https://cdn.simpleicons.org/cloudflare/F38020' },
  { name: 'GITHUB ACTIONS', color: '#2088FF', icon: 'https://cdn.simpleicons.org/githubactions/2088FF' },
  { name: 'NGINX', color: '#009639', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg' },
  { name: 'STRIPE', color: '#635BFF', icon: 'https://cdn.simpleicons.org/stripe/635BFF' },
];

/* ============================================================================
   Ring 3 (Inner, hugging globe rim): 13 Project Categories
   ============================================================================ */
const PROJECT_CATEGORIES = [
  'E-COMMERCE PLATFORMS',
  'MULTI-VENDOR MARKETPLACES',
  'SAAS DASHBOARDS',
  '3D & WEBGL WORLDS',
  'GSAP MOTION WEBSITES',
  'DROPSHIPPING PORTALS',
  'LMS & COURSE SELLING',
  'INVENTORY & POS SYSTEMS',
  'GAMING & ESPORTS HUBS',
  'CUSTOM ADMIN CMS',
  'AI & AUTOMATION TOOLS',
  'LANDING PAGES',
  'ENTERPRISE WEB PORTALS',
];

/* ============================================================================
   Compact Geographic World Map Polygons [lon, lat] in Degrees
   ============================================================================ */
const LAND_POLYGONS = [
  [
    [-168, 66], [-162, 70], [-140, 70], [-125, 71], [-110, 68], [-95, 69],
    [-82, 64], [-78, 53], [-64, 59], [-55, 52], [-60, 46], [-70, 42],
    [-76, 35], [-81, 25], [-83, 29], [-90, 29], [-97, 26], [-97, 19],
    [-90, 21], [-87, 16], [-83, 10], [-78, 8], [-82, 9], [-88, 13],
    [-95, 16], [-105, 20], [-110, 24], [-115, 31], [-121, 35], [-124, 41],
    [-125, 49], [-134, 56], [-148, 60], [-162, 55], [-166, 61],
  ],
  [
    [-44, 60], [-36, 66], [-22, 71], [-18, 79], [-32, 83], [-52, 82],
    [-68, 77], [-56, 70], [-51, 63],
  ],
  [
    [-78, 9], [-72, 11], [-62, 10], [-52, 5], [-49, 0], [-35, -6],
    [-38, -14], [-41, -22], [-48, -26], [-53, -34], [-62, -40], [-66, -47],
    [-68, -54], [-73, -53], [-75, -45], [-72, -35], [-71, -20], [-81, -5],
    [-79, 2],
  ],
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [10, 57],
    [14, 54], [20, 55], [24, 59], [28, 60], [32, 69], [42, 68], [58, 69],
    [60, 55], [48, 46], [39, 45], [30, 46], [28, 41], [23, 37], [19, 40],
    [14, 45], [16, 40], [12, 42], [8, 44], [3, 43], [-5, 36],
  ],
  [
    [5, 59], [8, 63], [14, 67], [20, 70], [29, 71], [31, 67], [25, 65],
    [21, 61], [18, 59], [14, 56], [11, 58],
  ],
  [[-6, 50], [1, 51], [1, 53], [-2, 58], [-6, 58], [-5, 54]],
  [[-10, 52], [-6, 52], [-6, 55], [-10, 54]],
  [
    [-17, 15], [-13, 28], [-6, 36], [10, 37], [11, 33], [20, 32], [32, 31],
    [35, 25], [43, 12], [51, 11], [45, 2], [40, -10], [35, -24], [28, -33],
    [18, -34], [14, -22], [12, -10], [9, 0], [9, 4], [2, 6], [-8, 5], [-15, 11],
  ],
  [[44, -25], [47, -25], [50, -15], [49, -12], [44, -18]],
  [
    [27, 40], [36, 37], [35, 31], [39, 22], [44, 13], [53, 17], [59, 22],
    [56, 26], [50, 29], [56, 27], [66, 25], [70, 22], [73, 19], [77, 8],
    [81, 16], [88, 22], [92, 22], [98, 16], [100, 13], [102, 4], [104, 1],
    [103, 9], [106, 10], [109, 14], [107, 21], [115, 22], [121, 25],
    [122, 31], [120, 36], [126, 38], [129, 35], [130, 42], [138, 46],
    [141, 54], [156, 51], [162, 59], [174, 65], [178, 67], [160, 70],
    [135, 72], [110, 74], [85, 73], [68, 70], [58, 68], [56, 52], [48, 46],
    [40, 42], [35, 41],
  ],
  [
    [130, 32], [135, 34], [140, 36], [142, 40], [145, 44], [141, 44],
    [139, 39], [135, 36], [131, 34],
  ],
  [[95, 5], [99, 2], [105, -5], [103, -6], [98, 0]],
  [[106, -6], [114, -8], [114, -7], [106, -6]],
  [[109, 1], [116, 6], [119, 1], [115, -3], [110, -2]],
  [[120, 18], [123, 14], [126, 7], [122, 7], [120, 14]],
  [
    [114, -22], [122, -18], [131, -12], [136, -12], [142, -11], [146, -18],
    [153, -27], [150, -37], [141, -38], [135, -34], [125, -33], [115, -34],
    [113, -26],
  ],
  [[167, -46], [171, -43], [174, -41], [178, -37], [174, -35], [172, -40], [166, -45]],
];

const HUB_COORDS = [
  [-74, 40.7], [-118, 34], [-46.6, -23.5], [-0.1, 51.5],
  [2.3, 48.8], [13.4, 52.5], [37.6, 55.7], [31.2, 30.0],
  [28.0, -26.2], [55.3, 25.2], [72.8, 19.1], [90.4, 23.8],
  [103.8, 1.3], [116.4, 39.9], [139.7, 35.7], [151.2, -33.9],
];

const THEME = {
  haloInner: 'rgba(155, 40, 196, 0.42)',
  haloOuter: 'rgba(107, 20, 166, 0.14)',
  sphereTop: '#19053d',
  sphereMid: '#360878',
  sphereBottom: '#4a0c96',
  glowLeft: 'rgba(138, 22, 184, 0.52)',
  glowRight: 'rgba(74, 14, 170, 0.45)',
  rimCore: '#e8c4ff',
  rimMid: '#9b4dff',
  rimOuter: 'rgba(142, 56, 255, 0.0)',
  dotRgb: [204, 158, 255],
  gridRgb: [195, 145, 255],
  lineRgb: [216, 168, 255],
  nodeRgb: [240, 210, 255],
  pulseRgb: [255, 220, 255],
};

function isPointInPolygon(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi || 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isLand(lon, lat) {
  for (let i = 0; i < LAND_POLYGONS.length; i++) {
    if (isPointInPolygon(lon, lat, LAND_POLYGONS[i])) return true;
  }
  return false;
}

function projectPoint(x, y, z, cosLon, sinLon, cosTilt, sinTilt, cx, cy, R) {
  const x1 = x * cosLon + z * sinLon;
  const z1 = -x * sinLon + z * cosLon;
  const y2 = y * cosTilt - z1 * sinTilt;
  const z2 = y * sinTilt + z1 * cosTilt;
  return { sx: cx + x1 * R, sy: cy - y2 * R, z: z2 };
}

function normalizeAngleDiff(angle, span = Math.PI * 2) {
  let a = ((angle % span) + span) % span;
  if (a > span * 0.5) a -= span;
  return a;
}

export default function AboutMe() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const badgeRef = useRef(null);
  const headlineRef = useRef(null);
  const bioRef = useRef(null);
  const statCardsRef = useRef([]);
  const statNumsRef = useRef([]);
  const portraitRef = useRef(null);
  const orbitStateRef = useRef({
    outerProgress: 0,
    techProgress: 0,
    catProgress: 0,
    entranceAlpha: 0,
    entranceOffset: 36,
    globeRiseOffset: 60,
    globeAlpha: 0.15,
  });

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const orbitState = orbitStateRef.current;

    // Preload all 24 original brand SVG logos for zero-jitter Canvas rendering
    const loadedLogos = TECH_STACK_LOGOS.map((tech) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = tech.icon;
      return { ...tech, img };
    });

    // GSAP drives sequential Scroll-In-View choreography + orbital loops + scroll-velocity boost
    const gsapCtx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });

      // Reset to initial state when completely offscreen; replay cleanly on every entry from top or bottom
      ScrollTrigger.create({
        trigger: section,
        start: 'top 78%',
        end: 'bottom 22%',
        onEnter: () => tl.restart(true),
        onEnterBack: () => tl.restart(true),
      });

      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onLeave: () => tl.pause(0),
        onLeaveBack: () => tl.pause(0),
      });

      // 1. Cosmic Globe Horizon rises smoothly into view
      tl.fromTo(
        orbitState,
        { globeRiseOffset: 65, globeAlpha: 0.12 },
        {
          globeRiseOffset: 0,
          globeAlpha: 1,
          duration: 0.95,
          ease: 'power3.out',
        },
        0
      );

      // 2. Eyebrow Badge pops in
      if (badgeRef.current) {
        tl.fromTo(
          badgeRef.current,
          { opacity: 0, y: -16, scale: 0.88 },
          { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.6)' },
          0.18
        );
      }

      // 3. Main Editorial Headline 3D-flips up
      if (headlineRef.current) {
        tl.fromTo(
          headlineRef.current,
          { opacity: 0, y: 26, rotateX: 24, transformPerspective: 900 },
          { opacity: 1, y: 0, rotateX: 0, duration: 0.75, ease: 'power3.out' },
          0.32
        );
      }

      // 4. Short Bio slides up
      if (bioRef.current) {
        tl.fromTo(
          bioRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          0.5
        );
      }

      // 5. Stat Cards stagger in one-by-one + synchronized GSAP number count-up
      const validCards = statCardsRef.current.filter(Boolean);
      if (validCards.length > 0) {
        tl.fromTo(
          validCards,
          { opacity: 0, y: 24, scale: 0.92, rotateX: 18, transformPerspective: 800 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            duration: 0.55,
            stagger: 0.11,
            ease: 'back.out(1.45)',
          },
          0.62
        );
      }

      ABOUT_STATS.forEach((stat, idx) => {
        const el = statNumsRef.current[idx];
        if (!el) return;
        const counter = { val: 0 };
        tl.to(
          counter,
          {
            val: stat.target,
            duration: 1.25,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = `${Math.round(counter.val)}${stat.suffix}`;
            },
            onComplete: () => {
              gsap.fromTo(
                el,
                { scale: 1.08 },
                { scale: 1, duration: 0.3, ease: 'power2.out' }
              );
            },
          },
          0.68 + idx * 0.11
        );
      });

      // 6. Curved 3D Extruded Orbital Designations emerge above the globe rim
      tl.fromTo(
        orbitState,
        { entranceAlpha: 0, entranceOffset: 34 },
        {
          entranceAlpha: 1,
          entranceOffset: 0,
          duration: 0.9,
          ease: 'power3.out',
        },
        0.98
      );

      // 7. Bottom-Center Portrait rises cleanly into the globe horizon
      if (portraitRef.current) {
        tl.fromTo(
          portraitRef.current,
          { opacity: 0, y: 56, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.95, ease: 'power3.out' },
          1.12
        );
      }

      const outerTween = gsap.to(orbitState, {
        outerProgress: -1,
        duration: 66,
        ease: 'none',
        repeat: -1,
      });

      const techTween = gsap.to(orbitState, {
        techProgress: 1,
        duration: 72,
        ease: 'none',
        repeat: -1,
      });

      const catTween = gsap.to(orbitState, {
        catProgress: -1,
        duration: 78,
        ease: 'none',
        repeat: -1,
      });

      let boostReset = null;
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = Math.min(Math.abs(self.getVelocity()) / 950, 2.0);
          const targetScale = 1 + velocity;
          outerTween.timeScale(targetScale);
          techTween.timeScale(targetScale);
          catTween.timeScale(targetScale);
          if (boostReset) boostReset.kill();
          boostReset = gsap.to([outerTween, techTween, catTween], {
            timeScale: 1,
            duration: 0.95,
            ease: 'power2.out',
          });
        },
      });
    }, sectionRef);

    // Precompute landmass dots
    const landDots = [];
    const latStep = 2.0;
    for (let lat = -60; lat <= 82; lat += latStep) {
      const latRad = (lat * Math.PI) / 180;
      const cosLat = Math.cos(latRad);
      const lonStep = Math.max(2.0, latStep / Math.max(0.22, cosLat));
      for (let lon = -180; lon < 180; lon += lonStep) {
        if (isLand(lon, lat)) {
          const lonRad = (lon * Math.PI) / 180;
          landDots.push({
            x: cosLat * Math.sin(lonRad),
            y: Math.sin(latRad),
            z: cosLat * Math.cos(lonRad),
            sizeScale:
              0.82 +
              ((((Math.sin(lon * 12.9898 + lat * 78.233) * 43758.5453) % 1) + 1) * 0.18),
          });
        }
      }
    }

    const hubs = HUB_COORDS.map(([lon, lat]) => {
      const latRad = (lat * Math.PI) / 180;
      const lonRad = (lon * Math.PI) / 180;
      return {
        x: Math.cos(latRad) * Math.sin(lonRad),
        y: Math.sin(latRad),
        z: Math.cos(latRad) * Math.cos(lonRad),
        phase: Math.random() * Math.PI * 2,
      };
    });

    const hubLinks = [];
    for (let i = 0; i < hubs.length; i++) {
      for (let j = i + 1; j < hubs.length; j++) {
        const dist = Math.hypot(
          hubs[i].x - hubs[j].x,
          hubs[i].y - hubs[j].y,
          hubs[i].z - hubs[j].z
        );
        if (dist < 0.88) hubLinks.push({ a: i, b: j });
      }
    }

    const pulses = Array.from({ length: 8 }, () => ({
      linkIdx: Math.floor(Math.random() * hubLinks.length),
      t: Math.random(),
      speed: 0.18 + Math.random() * 0.25,
      reverse: Math.random() > 0.5,
    }));

    const state = {
      lonOffset: -0.35,
      tiltX: 0.36,
      targetMouseX: 0,
      targetMouseY: 0,
      smoothMouseX: 0,
      smoothMouseY: 0,
    };

    let width = 0;
    let height = 0;
    let stars = [];
    let rimParticles = [];
    let outerCache = null;
    let techCache = null;
    let catCache = null;
    let isVisible = true;
    let rafId = null;
    let lastTime = performance.now();

    function buildOrbitalGlyphCache(w, h) {
      const isMobile = w < 640;
      const R = isMobile
        ? Math.max(w * 0.85, Math.max(h, 560) * 0.42)
        : Math.max(w * 0.62, h * 0.92);

      // Concentric radii above the globe rim (Desktop: designations only; Mobile: designations + tech logos)
      const rOuter = R + (isMobile ? 42 : 58);
      const rTech = R + (isMobile ? 16 : 42);
      const rCat = R + (isMobile ? 10 : 14);

      // 1. Ring 1: Outer Designations (Large & Bold)
      const baseFontSize = isMobile ? 18 : 44;
      const outerItems = [];
      let outerPhraseAngle = 0;

      OUTER_SEGMENTS.forEach((seg) => {
        const sz = Math.round(baseFontSize * seg.sizeScale);
        const font = `${seg.fontStyle} ${seg.fontWeight} ${sz}px ${seg.fontFamily}`;
        ctx.font = font;
        const trackingPx = sz * seg.tracking;

        Array.from(seg.text).forEach((ch) => {
          const cw = ctx.measureText(ch).width + trackingPx;
          const dTheta = cw / rOuter;
          outerItems.push({
            ch,
            sz,
            font,
            style: seg.style,
            faceTop: seg.faceTop,
            faceBottom: seg.faceBottom,
            stroke: seg.stroke,
            extrudeColors: seg.extrudeColors,
            bevelHighlight: seg.bevelHighlight,
            offsetAngle: outerPhraseAngle + dTheta * 0.5,
          });
          outerPhraseAngle += dTheta;
        });

        const sepSz = Math.round(baseFontSize * 0.7);
        const sepFont = `600 ${sepSz}px system-ui, sans-serif`;
        ctx.font = sepFont;
        const sepPad = sz * 0.72;
        const sepW = ctx.measureText('✦').width + sepPad * 2;
        const sepDTheta = sepW / rOuter;
        outerItems.push({
          ch: '✦',
          sz: sepSz,
          font: sepFont,
          style: 'separator',
          faceTop: '#f3e8ff',
          faceBottom: '#a855f7',
          extrudeColors: ['#1e0744', '#4c1d95'],
          offsetAngle: outerPhraseAngle + sepDTheta * 0.5,
        });
        outerPhraseAngle += sepDTheta;
      });

      const outerCopies = Math.max(1, Math.ceil((Math.PI * 2) / outerPhraseAngle));
      const outerSpan = outerCopies * outerPhraseAngle;
      outerCache = {
        rOuter,
        items: outerItems,
        copies: outerCopies,
        sectorAngle: outerPhraseAngle,
        span: outerSpan,
      };

      // 2. Ring 2: 24 Senior Full-Stack Tech Stacks WITH Original Brand Logos along the arc
      const techFontSize = isMobile ? 9.5 : 15;
      const iconSize = isMobile ? 13 : 22;
      const techFont = `700 ${techFontSize}px "Space Grotesk", "Inter", system-ui, sans-serif`;
      ctx.font = techFont;
      const techTracking = techFontSize * 0.14;

      const techItems = [];
      let techPhraseAngle = 0;

      loadedLogos.forEach((tech, idx) => {
        // Brand Logo slot
        const iconPad = isMobile ? 6 : 9;
        const iconAngle = (iconSize + iconPad) / rTech;
        techItems.push({
          type: 'icon',
          img: tech.img,
          color: tech.color,
          iconSize,
          phaseOffset: idx * 0.45,
          offsetAngle: techPhraseAngle + iconAngle * 0.5,
        });
        techPhraseAngle += iconAngle;

        // Tech Name characters
        Array.from(tech.name).forEach((ch) => {
          const cw = ctx.measureText(ch).width + techTracking;
          const dTheta = cw / rTech;
          techItems.push({
            type: 'char',
            ch,
            color: tech.color,
            offsetAngle: techPhraseAngle + dTheta * 0.5,
          });
          techPhraseAngle += dTheta;
        });

        // Gap / dot separator
        const sepW = ctx.measureText('•').width + (isMobile ? 16 : 26);
        const sepDTheta = sepW / rTech;
        techItems.push({
          type: 'sep',
          ch: '•',
          offsetAngle: techPhraseAngle + sepDTheta * 0.5,
        });
        techPhraseAngle += sepDTheta;
      });

      const techCopies = Math.max(1, Math.ceil((Math.PI * 2) / techPhraseAngle));
      const techSpan = techCopies * techPhraseAngle;
      techCache = {
        rTech,
        font: techFont,
        items: techItems,
        copies: techCopies,
        sectorAngle: techPhraseAngle,
        span: techSpan,
      };

      // 3. Ring 3: 13 Project Categories hugging the glowing globe rim
      const catFontSize = isMobile ? 9.5 : 13;
      const catFont = `600 ${catFontSize}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.font = catFont;
      const catTracking = catFontSize * 0.2;

      const catItems = [];
      let catPhraseAngle = 0;

      PROJECT_CATEGORIES.forEach((cat) => {
        Array.from(cat).forEach((ch) => {
          const cw = ctx.measureText(ch).width + catTracking;
          const dTheta = cw / rCat;
          catItems.push({
            ch,
            isSep: false,
            offsetAngle: catPhraseAngle + dTheta * 0.5,
          });
          catPhraseAngle += dTheta;
        });

        const sepW = ctx.measureText('✦').width + (isMobile ? 16 : 26);
        const sepDTheta = sepW / rCat;
        catItems.push({
          ch: '✦',
          isSep: true,
          offsetAngle: catPhraseAngle + sepDTheta * 0.5,
        });
        catPhraseAngle += sepDTheta;
      });

      const catCopies = Math.max(1, Math.ceil((Math.PI * 2) / catPhraseAngle));
      const catSpan = catCopies * catPhraseAngle;
      catCache = {
        rCat,
        font: catFont,
        items: catItems,
        copies: catCopies,
        sectorAngle: catPhraseAngle,
        span: catSpan,
      };
    }

    function buildCosmicDust(w, h) {
      const starCount = Math.min(120, Math.floor((w * h) / 12000));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.65,
        r: 0.45 + Math.random() * 1.1,
        alpha: 0.15 + Math.random() * 0.5,
        speed: 0.6 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
      }));

      rimParticles = Array.from({ length: 42 }, () => ({
        angle: -Math.PI * 0.82 + Math.random() * Math.PI * 0.64,
        offset: 4 + Math.random() * 34,
        r: 0.7 + Math.random() * 1.4,
        speed: 0.5 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function resize() {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildCosmicDust(width, height);
      buildOrbitalGlyphCache(width, height);
    }

    function onPointerMove(e) {
      const clientX = e.touches ? e.touches[0]?.clientX : e.clientX;
      const clientY = e.touches ? e.touches[0]?.clientY : e.clientY;
      if (clientX == null || clientY == null) return;
      state.targetMouseX = (clientX / Math.max(1, width) - 0.5) * 2;
      state.targetMouseY = (clientY / Math.max(1, height) - 0.5) * 2;
    }

    function renderOrbitalRings(cx, cy, isMobile, timeSec) {
      const alphaMaster = orbitState.entranceAlpha;
      if (alphaMaster <= 0.01 || !outerCache || !techCache || !catCache) return;

      const arcCy = cy + orbitState.entranceOffset;
      const maxVisibleHalfSpan = isMobile ? Math.PI * 0.4 : Math.PI * 0.45;

      // Subtle dashed guide arcs
      ctx.save();
      ctx.globalAlpha = 0.16 * alphaMaster;
      ctx.strokeStyle = '#d8a8ff';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 12]);
      ctx.beginPath();
      ctx.arc(cx, arcCy, (outerCache.rOuter + techCache.rTech) * 0.5, -Math.PI * 0.88, -Math.PI * 0.12);
      ctx.stroke();
      ctx.restore();

      // Ring 1: Sculpted 3D Extruded Designations (Zero Neon Glow)
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const outerBase = orbitState.outerProgress * outerCache.span;
      const depthStep = isMobile ? 0.85 : 1.35;

      for (let c = 0; c < outerCache.copies; c++) {
        const copyBase = outerBase + c * outerCache.sectorAngle;
        for (let i = 0; i < outerCache.items.length; i++) {
          const item = outerCache.items[i];
          const relAngle = normalizeAngleDiff(copyBase + item.offsetAngle, outerCache.span);
          if (Math.abs(relAngle) > maxVisibleHalfSpan) continue;

          const edgeFade = Math.max(
            0,
            Math.min(1, (maxVisibleHalfSpan - Math.abs(relAngle)) / 0.22)
          );
          const alpha = alphaMaster * edgeFade;
          if (alpha <= 0.01) continue;

          ctx.save();
          ctx.translate(cx, arcCy);
          ctx.rotate(relAngle);
          ctx.globalAlpha = alpha;
          ctx.font = item.font;

          const baseY = -outerCache.rOuter;

          // 1. Deep Drop Shadow (no neon blur, crisp 3D elevation)
          ctx.fillStyle = 'rgba(4, 1, 12, 0.72)';
          ctx.fillText(item.ch, depthStep * 2.2, baseY + depthStep * 4.2);

          // 2. Multi-Layer 3D Extrusion Wall (back-to-front)
          const layers = item.extrudeColors || [];
          for (let l = 0; l < layers.length; l++) {
            const dist = (layers.length - l) * depthStep;
            ctx.fillStyle = layers[l];
            ctx.fillText(item.ch, dist * 0.45, baseY + dist);
          }

          // 3. Top Metallic/Matte 3D Face Gradient
          const faceGrad = ctx.createLinearGradient(
            0,
            baseY - item.sz * 0.5,
            0,
            baseY + item.sz * 0.5
          );
          faceGrad.addColorStop(0, item.faceTop);
          faceGrad.addColorStop(1, item.faceBottom);

          if (item.style === '3d-outline') {
            ctx.fillStyle = faceGrad;
            ctx.fillText(item.ch, 0, baseY);
            ctx.lineWidth = isMobile ? 1.3 : 1.9;
            ctx.strokeStyle = item.stroke;
            ctx.strokeText(item.ch, 0, baseY);
          } else {
            ctx.fillStyle = faceGrad;
            ctx.fillText(item.ch, 0, baseY);
            if (item.bevelHighlight) {
              ctx.lineWidth = isMobile ? 0.4 : 0.65;
              ctx.strokeStyle = item.bevelHighlight;
              ctx.strokeText(item.ch, 0, baseY - 0.4);
            }
          }
          ctx.restore();
        }
      }
      ctx.restore();

      // Ring 2: 24 Senior Full-Stack Tech Stacks WITH Original Brand Logos (mobile only; hidden on desktop per request)
      if (isMobile) {
        ctx.save();
        ctx.font = techCache.font;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const techBase = orbitState.techProgress * techCache.span;
        for (let c = 0; c < techCache.copies; c++) {
          const copyBase = techBase + c * techCache.sectorAngle;
          for (let i = 0; i < techCache.items.length; i++) {
            const item = techCache.items[i];
            const relAngle = normalizeAngleDiff(copyBase + item.offsetAngle, techCache.span);
            if (Math.abs(relAngle) > maxVisibleHalfSpan) continue;

            const edgeFade = Math.max(
              0,
              Math.min(1, (maxVisibleHalfSpan - Math.abs(relAngle)) / 0.22)
            );
            const alpha = alphaMaster * edgeFade;
            if (alpha <= 0.01) continue;

            ctx.save();
            ctx.translate(cx, arcCy);
            ctx.rotate(relAngle);
            ctx.globalAlpha = alpha;

            if (item.type === 'icon') {
              const sz = item.iconSize;
              const pulse = 0.85 + 0.15 * Math.sin(timeSec * 2.6 + item.phaseOffset);
              ctx.save();
              ctx.globalAlpha = alpha * 0.28 * pulse;
              ctx.fillStyle = item.color;
              ctx.beginPath();
              ctx.arc(0, -techCache.rTech, sz * 0.72, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();

              if (item.img && item.img.complete && item.img.naturalWidth > 0) {
                ctx.drawImage(item.img, -sz * 0.5, -techCache.rTech - sz * 0.5, sz, sz);
              }
            } else if (item.type === 'sep') {
              ctx.fillStyle = 'rgba(216, 180, 254, 0.55)';
              ctx.fillText(item.ch, 0, -techCache.rTech);
            } else {
              ctx.fillStyle = 'rgba(243, 232, 255, 0.92)';
              ctx.shadowColor = item.color;
              ctx.shadowBlur = 8;
              ctx.fillText(item.ch, 0, -techCache.rTech);
            }
            ctx.restore();
          }
        }
        ctx.restore();
      }
    }

    function render(now) {
      if (!isVisible) {
        rafId = null;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const timeSec = now * 0.001;

      state.lonOffset += dt * 0.055;
      state.smoothMouseX += (state.targetMouseX - state.smoothMouseX) * 0.06;
      state.smoothMouseY += (state.targetMouseY - state.smoothMouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 640;
      const R = isMobile
        ? Math.max(width * 0.85, Math.max(height, 560) * 0.42)
        : Math.max(width * 0.62, height * 0.92);
      const crestY = isMobile ? height * 0.54 : height * 0.46;
      const cx = width * 0.5 + state.smoothMouseX * (isMobile ? 10 : 26);
      const cy =
        crestY + R + orbitState.globeRiseOffset + state.smoothMouseY * (isMobile ? 8 : 18);

      ctx.save();
      ctx.globalAlpha = orbitState.globeAlpha;

      // Ambient atmospheric halo behind planet crest
      const haloRadius = R * 0.55;
      const haloY = cy - R;
      const haloGrad = ctx.createRadialGradient(cx, haloY + 20, R * 0.02, cx, haloY, haloRadius);
      haloGrad.addColorStop(0, THEME.haloInner);
      haloGrad.addColorStop(0.45, THEME.haloOuter);
      haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.save();
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = haloGrad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = 0.45 + 0.55 * Math.sin(timeSec * s.speed + s.phase);
        ctx.fillStyle = `rgba(226, 204, 255, ${(s.alpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < rimParticles.length; i++) {
        const p = rimParticles[i];
        const px = cx + Math.cos(p.angle) * (R + p.offset);
        const py = cy + Math.sin(p.angle) * (R + p.offset);
        if (px < -10 || px > width + 10 || py < -10 || py > height + 10) continue;
        const twinkle = 0.25 + 0.75 * Math.sin(timeSec * p.speed + p.phase);
        ctx.fillStyle = `rgba(${THEME.nodeRgb[0]}, ${THEME.nodeRgb[1]}, ${THEME.nodeRgb[2]}, ${(0.55 * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // All 3 Concentric Curved GSAP Orbital Rings above the globe horizon
      renderOrbitalRings(cx, cy, isMobile, timeSec);

      // Outer atmospheric bloom around the sphere
      ctx.save();
      const outerBloom = ctx.createRadialGradient(cx, cy, R * 0.96, cx, cy, R * 1.1);
      outerBloom.addColorStop(0, THEME.rimMid);
      outerBloom.addColorStop(0.35, THEME.haloInner);
      outerBloom.addColorStop(1, THEME.rimOuter);
      ctx.globalAlpha = 0.72;
      ctx.fillStyle = outerBloom;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Clipped planet interior
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      const sphereGrad = ctx.createRadialGradient(cx, cy - R * 0.45, R * 0.05, cx, cy, R);
      sphereGrad.addColorStop(0, THEME.sphereTop);
      sphereGrad.addColorStop(0.62, THEME.sphereMid);
      sphereGrad.addColorStop(1, THEME.sphereBottom);
      ctx.fillStyle = sphereGrad;
      ctx.fillRect(0, 0, width, height);

      const leftGlow = ctx.createRadialGradient(
        width * 0.14,
        height * 0.96,
        10,
        width * 0.14,
        height * 0.96,
        Math.max(width * 0.45, 380)
      );
      leftGlow.addColorStop(0, THEME.glowLeft);
      leftGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = leftGlow;
      ctx.fillRect(0, 0, width, height);

      const rightGlow = ctx.createRadialGradient(
        width * 0.88,
        height * 0.95,
        10,
        width * 0.88,
        height * 0.95,
        Math.max(width * 0.45, 380)
      );
      rightGlow.addColorStop(0, THEME.glowRight);
      rightGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = rightGlow;
      ctx.fillRect(0, 0, width, height);

      const lonAngle = state.lonOffset + state.smoothMouseX * 0.18;
      const tiltAngle = state.tiltX + state.smoothMouseY * 0.1;
      const cosLon = Math.cos(lonAngle);
      const sinLon = Math.sin(lonAngle);
      const cosTilt = Math.cos(tiltAngle);
      const sinTilt = Math.sin(tiltAngle);

      ctx.strokeStyle = `rgba(${THEME.gridRgb[0]}, ${THEME.gridRgb[1]}, ${THEME.gridRgb[2]}, 0.08)`;
      ctx.lineWidth = 1;

      for (let lat = -40; lat <= 70; lat += 22) {
        const latRad = (lat * Math.PI) / 180;
        const cosLat = Math.cos(latRad);
        const sinLat = Math.sin(latRad);
        ctx.beginPath();
        let drawing = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const lonRad = (lon * Math.PI) / 180;
          const p = projectPoint(
            cosLat * Math.sin(lonRad),
            sinLat,
            cosLat * Math.cos(lonRad),
            cosLon,
            sinLon,
            cosTilt,
            sinTilt,
            cx,
            cy,
            R
          );
          if (p.z > 0.02) {
            if (!drawing) {
              ctx.moveTo(p.sx, p.sy);
              drawing = true;
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          } else {
            drawing = false;
          }
        }
        ctx.stroke();
      }

      for (let lon = -180; lon < 180; lon += 24) {
        const lonRad = (lon * Math.PI) / 180;
        const sinL = Math.sin(lonRad);
        const cosL = Math.cos(lonRad);
        ctx.beginPath();
        let drawing = false;
        for (let lat = -60; lat <= 80; lat += 6) {
          const latRad = (lat * Math.PI) / 180;
          const p = projectPoint(
            Math.cos(latRad) * sinL,
            Math.sin(latRad),
            Math.cos(latRad) * cosL,
            cosLon,
            sinLon,
            cosTilt,
            sinTilt,
            cx,
            cy,
            R
          );
          if (p.z > 0.02) {
            if (!drawing) {
              ctx.moveTo(p.sx, p.sy);
              drawing = true;
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          } else {
            drawing = false;
          }
        }
        ctx.stroke();
      }

      const baseDotRadius = Math.max(1.25, R * 0.0023);
      const [dr, dg, db] = THEME.dotRgb;
      for (let i = 0; i < landDots.length; i++) {
        const d = landDots[i];
        const p = projectPoint(d.x, d.y, d.z, cosLon, sinLon, cosTilt, sinTilt, cx, cy, R);
        if (p.z <= 0.01) continue;
        if (p.sx < -8 || p.sx > width + 8 || p.sy < -8 || p.sy > height + 8) continue;

        const limbFactor = Math.pow(1 - p.z, 1.8);
        const alpha = Math.min(0.88, 0.22 + p.z * 0.34 + limbFactor * 0.38);
        const radius = baseDotRadius * d.sizeScale * (0.65 + p.z * 0.45);
        ctx.fillStyle = `rgba(${dr}, ${dg}, ${db}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      const projectedHubs = hubs.map((h) =>
        projectPoint(h.x, h.y, h.z, cosLon, sinLon, cosTilt, sinTilt, cx, cy, R)
      );

      ctx.lineWidth = 0.9;
      for (let i = 0; i < hubLinks.length; i++) {
        const link = hubLinks[i];
        const pa = projectedHubs[link.a];
        const pb = projectedHubs[link.b];
        if (pa.z <= 0.06 || pb.z <= 0.06) continue;
        const linkAlpha = Math.min(pa.z, pb.z) * 0.38;
        ctx.strokeStyle = `rgba(${THEME.lineRgb[0]}, ${THEME.lineRgb[1]}, ${THEME.lineRgb[2]}, ${linkAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      }

      for (let i = 0; i < pulses.length; i++) {
        const pulse = pulses[i];
        pulse.t += dt * pulse.speed;
        if (pulse.t >= 1) {
          pulse.t = 0;
          pulse.linkIdx = Math.floor(Math.random() * hubLinks.length);
          pulse.reverse = Math.random() > 0.5;
        }
        const link = hubLinks[pulse.linkIdx];
        const ha = hubs[pulse.reverse ? link.b : link.a];
        const hb = hubs[pulse.reverse ? link.a : link.b];
        const t = pulse.t;
        let px = ha.x + (hb.x - ha.x) * t;
        let py = ha.y + (hb.y - ha.y) * t;
        let pz = ha.z + (hb.z - ha.z) * t;
        const len = Math.hypot(px, py, pz) || 1;
        px /= len;
        py /= len;
        pz /= len;

        const proj = projectPoint(px, py, pz, cosLon, sinLon, cosTilt, sinTilt, cx, cy, R);
        if (proj.z > 0.08) {
          const pAlpha = Math.sin(t * Math.PI) * proj.z * 0.95;
          const pGrad = ctx.createRadialGradient(proj.sx, proj.sy, 0, proj.sx, proj.sy, 7);
          pGrad.addColorStop(
            0,
            `rgba(${THEME.pulseRgb[0]}, ${THEME.pulseRgb[1]}, ${THEME.pulseRgb[2]}, ${pAlpha.toFixed(3)})`
          );
          pGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = pGrad;
          ctx.beginPath();
          ctx.arc(proj.sx, proj.sy, 7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = 0; i < projectedHubs.length; i++) {
        const ph = projectedHubs[i];
        if (ph.z <= 0.06) continue;
        const pulseGlow = 0.7 + 0.3 * Math.sin(timeSec * 2.2 + hubs[i].phase);
        const nodeAlpha = ph.z * 0.9 * pulseGlow;

        const nGrad = ctx.createRadialGradient(ph.sx, ph.sy, 0, ph.sx, ph.sy, 9);
        nGrad.addColorStop(
          0,
          `rgba(${THEME.nodeRgb[0]}, ${THEME.nodeRgb[1]}, ${THEME.nodeRgb[2]}, ${(nodeAlpha * 0.65).toFixed(3)})`
        );
        nGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = nGrad;
        ctx.beginPath();
        ctx.arc(ph.sx, ph.sy, 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 255, 255, ${nodeAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ph.sx, ph.sy, 2.0, 0, Math.PI * 2);
        ctx.fill();
      }

      const innerRim = ctx.createRadialGradient(cx, cy, R * 0.86, cx, cy, R);
      innerRim.addColorStop(0, 'rgba(0, 0, 0, 0)');
      innerRim.addColorStop(0.75, THEME.haloOuter);
      innerRim.addColorStop(0.95, THEME.haloInner);
      innerRim.addColorStop(1, THEME.rimCore);
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = innerRim;
      ctx.fillRect(0, 0, width, height);

      ctx.restore();

      ctx.save();
      ctx.globalAlpha = 0.95;
      ctx.strokeStyle = THEME.rimCore;
      ctx.lineWidth = 2.2;
      ctx.shadowColor = THEME.rimMid;
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(cx, cy, R, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
      ctx.restore();

      ctx.restore();

      rafId = requestAnimationFrame(render);
    }

    resize();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(render);
        }
      },
      { rootMargin: '150px 0px' }
    );
    observer.observe(section);

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      gsapCtx.revert();
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Me"
      className="relative z-10 w-full h-screen min-h-[680px] sm:min-h-[560px] bg-transparent overflow-hidden"
    >
      {/* Cosmic Purple Globe Horizon + Zero-Jitter GSAP Orbital Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
        }}
      />

      {/* Editorial About Header + GSAP Count-Up Glass Stats Bar (Upper Zone) */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 pt-[72px] sm:pt-[76px] text-center pointer-events-none">
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-300/25 backdrop-blur-md opacity-0"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] uppercase text-purple-200/90">
            About Me • B.Sc. Engineer
          </span>
        </div>

        <h2
          ref={headlineRef}
          className="mt-2 sm:mt-2.5 text-[22px] sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight opacity-0"
        >
          Engineering{' '}
          <span className="bg-gradient-to-r from-purple-200 via-fuchsia-200 to-amber-200 bg-clip-text text-transparent">
            High-Velocity Web, SaaS &amp; 3D Worlds
          </span>
        </h2>

        <p
          ref={bioRef}
          className="hidden sm:block mt-1.5 text-sm text-purple-100/75 max-w-xl mx-auto leading-relaxed opacity-0"
        >
          Full-Stack Software Engineer from Dhaka crafting ultra-fast E-Commerce, SaaS platforms &amp; interactive GSAP/Three.js experiences.
        </p>

        <div className="mt-3 sm:mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 max-w-sm sm:max-w-2xl mx-auto pointer-events-auto">
          {ABOUT_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              ref={(el) => {
                statCardsRef.current[idx] = el;
              }}
              className="px-3 py-2 rounded-xl bg-[#110529]/75 backdrop-blur-md border border-purple-300/20 hover:border-purple-300/45 transition-colors opacity-0"
            >
              <div
                ref={(el) => {
                  statNumsRef.current[idx] = el;
                }}
                className="text-base sm:text-lg md:text-xl font-bold tracking-tight text-white tabular-nums"
              >
                0{stat.suffix}
              </div>
              <div className="text-[10px] sm:text-[11px] font-medium tracking-wider uppercase text-purple-200/75">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transparent Profile Cutout — Clean Bottom Center (Unobstructed) */}
      <div
        ref={portraitRef}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 pointer-events-none flex justify-center items-end w-full opacity-0"
      >
        <img
          src={aboutPortrait}
          alt="Abu Kalam — Full-Stack Software Engineer"
          className="w-[70vw] max-w-[270px] max-h-[38vh] h-auto sm:w-auto sm:max-w-[88vw] sm:h-[48vh] sm:max-h-[600px] sm:min-h-[220px] object-contain object-bottom select-none"
          style={{
            maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
          }}
        />
      </div>
    </section>
  );
}
