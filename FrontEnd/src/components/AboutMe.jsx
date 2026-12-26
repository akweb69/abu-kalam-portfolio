import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aboutPortrait from '../assets/abu-kalam-about-portrait.png';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_MARQUEE_TEXT =
  'ABU KALAM   ✦   FULL-STACK ENGINEER   ✦   105+ PROJECTS   ✦   SAAS & E-COMMERCE   ✦   3D & GSAP MOTION';
const MOBILE_MARQUEE_TEXT =
  'ABU KALAM   ✦   FULL-STACK ENGINEER   ✦   105+ PROJECTS   ✦   3D & GSAP';
const INNER_ORBIT_TEXT =
  'REACT  •  NEXT.JS  •  NODE.JS  •  MONGODB  •  THREE.JS  •  GSAP  •  DHAKA';

/* ============================================================================
   Compact Geographic World Map Polygons [lon, lat] in Degrees
   ============================================================================ */
const LAND_POLYGONS = [
  // North America
  [
    [-168, 66], [-162, 70], [-140, 70], [-125, 71], [-110, 68], [-95, 69],
    [-82, 64], [-78, 53], [-64, 59], [-55, 52], [-60, 46], [-70, 42],
    [-76, 35], [-81, 25], [-83, 29], [-90, 29], [-97, 26], [-97, 19],
    [-90, 21], [-87, 16], [-83, 10], [-78, 8], [-82, 9], [-88, 13],
    [-95, 16], [-105, 20], [-110, 24], [-115, 31], [-121, 35], [-124, 41],
    [-125, 49], [-134, 56], [-148, 60], [-162, 55], [-166, 61],
  ],
  // Greenland
  [
    [-44, 60], [-36, 66], [-22, 71], [-18, 79], [-32, 83], [-52, 82],
    [-68, 77], [-56, 70], [-51, 63],
  ],
  // South America
  [
    [-78, 9], [-72, 11], [-62, 10], [-52, 5], [-49, 0], [-35, -6],
    [-38, -14], [-41, -22], [-48, -26], [-53, -34], [-62, -40], [-66, -47],
    [-68, -54], [-73, -53], [-75, -45], [-72, -35], [-71, -20], [-81, -5],
    [-79, 2],
  ],
  // Europe
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [10, 57],
    [14, 54], [20, 55], [24, 59], [28, 60], [32, 69], [42, 68], [58, 69],
    [60, 55], [48, 46], [39, 45], [30, 46], [28, 41], [23, 37], [19, 40],
    [14, 45], [16, 40], [12, 42], [8, 44], [3, 43], [-5, 36],
  ],
  // Scandinavia
  [
    [5, 59], [8, 63], [14, 67], [20, 70], [29, 71], [31, 67], [25, 65],
    [21, 61], [18, 59], [14, 56], [11, 58],
  ],
  // UK & Ireland
  [[-6, 50], [1, 51], [1, 53], [-2, 58], [-6, 58], [-5, 54]],
  [[-10, 52], [-6, 52], [-6, 55], [-10, 54]],
  // Africa
  [
    [-17, 15], [-13, 28], [-6, 36], [10, 37], [11, 33], [20, 32], [32, 31],
    [35, 25], [43, 12], [51, 11], [45, 2], [40, -10], [35, -24], [28, -33],
    [18, -34], [14, -22], [12, -10], [9, 0], [9, 4], [2, 6], [-8, 5], [-15, 11],
  ],
  // Madagascar
  [[44, -25], [47, -25], [50, -15], [49, -12], [44, -18]],
  // Middle East & Asia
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
  // Japan
  [
    [130, 32], [135, 34], [140, 36], [142, 40], [145, 44], [141, 44],
    [139, 39], [135, 36], [131, 34],
  ],
  // Indonesia
  [[95, 5], [99, 2], [105, -5], [103, -6], [98, 0]],
  [[106, -6], [114, -8], [114, -7], [106, -6]],
  [[109, 1], [116, 6], [119, 1], [115, -3], [110, -2]],
  // Philippines
  [[120, 18], [123, 14], [126, 7], [122, 7], [120, 14]],
  // Australia
  [
    [114, -22], [122, -18], [131, -12], [136, -12], [142, -11], [146, -18],
    [153, -27], [150, -37], [141, -38], [135, -34], [125, -33], [115, -34],
    [113, -26],
  ],
  // New Zealand
  [[167, -46], [171, -43], [174, -41], [178, -37], [174, -35], [172, -40], [166, -45]],
];

const HUB_COORDS = [
  [-74, 40.7],    // New York
  [-118, 34],     // Los Angeles
  [-46.6, -23.5], // Sao Paulo
  [-0.1, 51.5],   // London
  [2.3, 48.8],    // Paris
  [13.4, 52.5],   // Berlin
  [37.6, 55.7],   // Moscow
  [31.2, 30.0],   // Cairo
  [28.0, -26.2],  // Johannesburg
  [55.3, 25.2],   // Dubai
  [72.8, 19.1],   // Mumbai
  [90.4, 23.8],   // Dhaka
  [103.8, 1.3],   // Singapore
  [116.4, 39.9],  // Beijing
  [139.7, 35.7],  // Tokyo
  [151.2, -33.9], // Sydney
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
  return {
    sx: cx + x1 * R,
    sy: cy - y2 * R,
    z: z2,
  };
}

export default function AboutMe() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const marqueeWrapRef = useRef(null);
  const stage3dRef = useRef(null);
  const orbitGroupRef = useRef(null);
  const innerOrbitGroupRef = useRef(null);
  const [arcGeo, setArcGeo] = useState({
    width: 1280,
    height: 800,
    cx: 640,
    cy: 1164,
    rOuter: 936,
    rInner: 908,
    isMobile: false,
    sectors: 4,
    innerSectors: 5,
  });

  useEffect(() => {
    const section = sectionRef.current;
    const marqueeWrap = marqueeWrapRef.current;
    const stage3d = stage3dRef.current;
    const orbitGroup = orbitGroupRef.current;
    const innerOrbitGroup = innerOrbitGroupRef.current;
    if (!section || !marqueeWrap || !stage3d || !orbitGroup || !innerOrbitGroup) return;

    const outerStepDeg = 360 / arcGeo.sectors;
    const innerStepDeg = 360 / arcGeo.innerSectors;

    const ctx = gsap.context(() => {
      // 3D planetary ring entrance
      gsap.fromTo(
        stage3d,
        { opacity: 0, rotateX: 26, scale: 0.94, y: 24 },
        {
          opacity: 1,
          rotateX: 7,
          scale: 1,
          y: 0,
          duration: 1.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      );

      // Outer primary orbital ring (right-to-left over crest)
      const outerTween = gsap.fromTo(
        orbitGroup,
        { rotation: 0 },
        {
          rotation: -outerStepDeg,
          svgOrigin: `${arcGeo.cx} ${arcGeo.cy}`,
          duration: arcGeo.isMobile ? 16 : 22,
          ease: 'none',
          repeat: -1,
          force3D: true,
        }
      );

      // Inner counter-orbiting tech ring for 3D parallax depth
      const innerTween = gsap.fromTo(
        innerOrbitGroup,
        { rotation: 0 },
        {
          rotation: innerStepDeg,
          svgOrigin: `${arcGeo.cx} ${arcGeo.cy}`,
          duration: arcGeo.isMobile ? 22 : 30,
          ease: 'none',
          repeat: -1,
          force3D: true,
        }
      );

      // Scroll-velocity kinetic boost (studio-grade GSAP timeScale)
      let boostReset = null;
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = Math.min(Math.abs(self.getVelocity()) / 900, 1.8);
          const targetScale = 1 + velocity;
          outerTween.timeScale(targetScale);
          innerTween.timeScale(targetScale);
          if (boostReset) boostReset.kill();
          boostReset = gsap.to([outerTween, innerTween], {
            timeScale: 1,
            duration: 0.95,
            ease: 'power2.out',
          });
        },
      });
    }, sectionRef);

    // Subtle 3D mouse tilt on desktop
    const quickRotX = gsap.quickTo(stage3d, 'rotateX', {
      duration: 0.8,
      ease: 'power3.out',
    });
    const quickRotY = gsap.quickTo(stage3d, 'rotateY', {
      duration: 0.8,
      ease: 'power3.out',
    });

    const handleMouseMove = (e) => {
      if (window.innerWidth < 768) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      quickRotY(nx * 3.2);
      quickRotX(7 - ny * 2.4);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      ctx.revert();
    };
  }, [arcGeo.cx, arcGeo.cy, arcGeo.innerSectors, arcGeo.isMobile, arcGeo.sectors]);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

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

    // Precompute network hubs & links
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
    let isVisible = true;
    let rafId = null;
    let lastTime = performance.now();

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

      const isMobile = width < 640;
      const R = isMobile
        ? Math.max(width * 0.85, height * 0.42)
        : Math.max(width * 0.62, height * 0.92);
      const crestY = isMobile ? height * 0.38 : height * 0.34;
      setArcGeo({
        width,
        height,
        cx: width * 0.5,
        cy: crestY + R,
        rOuter: R + (isMobile ? 28 : 44),
        rInner: R + (isMobile ? 11 : 17),
        isMobile,
        sectors: isMobile ? 3 : 4,
        innerSectors: isMobile ? 4 : 5,
      });
    }

    function onPointerMove(e) {
      const clientX = e.touches ? e.touches[0]?.clientX : e.clientX;
      const clientY = e.touches ? e.touches[0]?.clientY : e.clientY;
      if (clientX == null || clientY == null) return;
      state.targetMouseX = (clientX / Math.max(1, width) - 0.5) * 2;
      state.targetMouseY = (clientY / Math.max(1, height) - 0.5) * 2;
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
        ? Math.max(width * 0.85, height * 0.42)
        : Math.max(width * 0.62, height * 0.92);
      const crestY = isMobile ? height * 0.38 : height * 0.34;
      const cx = width * 0.5 + state.smoothMouseX * (isMobile ? 10 : 26);
      const cy = crestY + R + state.smoothMouseY * (isMobile ? 8 : 18);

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

      // Twinkling stars & rim dust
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

      // Faint curved graticule lines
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

      // 3D-projected dotted world map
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

      // Network hub nodes, constellation links & traveling light pulses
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

      // Inner atmospheric Fresnel rim
      const innerRim = ctx.createRadialGradient(cx, cy, R * 0.86, cx, cy, R);
      innerRim.addColorStop(0, 'rgba(0, 0, 0, 0)');
      innerRim.addColorStop(0.75, THEME.haloOuter);
      innerRim.addColorStop(0.95, THEME.haloInner);
      innerRim.addColorStop(1, THEME.rimCore);
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = innerRim;
      ctx.fillRect(0, 0, width, height);

      ctx.restore();

      // Luminous horizon rim highlight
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
      className="relative z-10 w-full h-screen min-h-[560px] bg-transparent overflow-hidden"
    >
      {/* Cosmic Purple Globe Horizon Canvas — feathered top & bottom for zero seam */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 16%, black 86%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 16%, black 86%, transparent 100%)',
        }}
      />

      {/* 3D GSAP Dual-Ring Curved Orbital Marquee Following the Globe Horizon */}
      <div
        ref={marqueeWrapRef}
        className="absolute inset-0 z-10 pointer-events-none select-none overflow-hidden"
        style={{
          perspective: '1200px',
          maskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        <div
          ref={stage3dRef}
          className="w-full h-full will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <svg
            width="100%"
            height="100%"
            viewBox={`0 0 ${arcGeo.width} ${arcGeo.height}`}
            className="w-full h-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="about-orbit-text-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d8b4fe" />
                <stop offset="50%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
              <path
                id="about-globe-orbit-outer"
                d={`M ${arcGeo.cx} ${arcGeo.cy + arcGeo.rOuter} A ${arcGeo.rOuter} ${arcGeo.rOuter} 0 1 1 ${arcGeo.cx} ${arcGeo.cy - arcGeo.rOuter} A ${arcGeo.rOuter} ${arcGeo.rOuter} 0 1 1 ${arcGeo.cx} ${arcGeo.cy + arcGeo.rOuter}`}
              />
              <path
                id="about-globe-orbit-inner"
                d={`M ${arcGeo.cx} ${arcGeo.cy + arcGeo.rInner} A ${arcGeo.rInner} ${arcGeo.rInner} 0 1 1 ${arcGeo.cx} ${arcGeo.cy - arcGeo.rInner} A ${arcGeo.rInner} ${arcGeo.rInner} 0 1 1 ${arcGeo.cx} ${arcGeo.cy + arcGeo.rInner}`}
              />
            </defs>

            {/* Subtle Dashed Orbital Guide Arc */}
            <circle
              cx={arcGeo.cx}
              cy={arcGeo.cy}
              r={(arcGeo.rOuter + arcGeo.rInner) * 0.5 + (arcGeo.isMobile ? 2 : 3)}
              fill="none"
              stroke="rgba(216, 168, 255, 0.14)"
              strokeWidth="1"
              strokeDasharray="3 10"
            />

            {/* Outer Primary 3D Luminous Track */}
            <g ref={orbitGroupRef}>
              {Array.from({ length: arcGeo.sectors }).map((_, idx) => {
                const angle = idx * (360 / arcGeo.sectors);
                return (
                  <g key={`outer-${idx}`} transform={`rotate(${angle} ${arcGeo.cx} ${arcGeo.cy})`}>
                    <text
                      fill="url(#about-orbit-text-grad)"
                      fontSize={arcGeo.isMobile ? 11.5 : 19}
                      fontWeight="700"
                      letterSpacing={arcGeo.isMobile ? '0.16em' : '0.22em'}
                      style={{
                        textTransform: 'uppercase',
                        filter: 'drop-shadow(0 0 14px rgba(192, 132, 252, 0.55))',
                      }}
                    >
                      <textPath
                        href="#about-globe-orbit-outer"
                        startOffset="50%"
                        textAnchor="middle"
                      >
                        {arcGeo.isMobile ? MOBILE_MARQUEE_TEXT : DESKTOP_MARQUEE_TEXT}
                      </textPath>
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Inner Counter-Orbiting Depth Ring */}
            <g ref={innerOrbitGroupRef}>
              {Array.from({ length: arcGeo.innerSectors }).map((_, idx) => {
                const angle = idx * (360 / arcGeo.innerSectors);
                return (
                  <g key={`inner-${idx}`} transform={`rotate(${angle} ${arcGeo.cx} ${arcGeo.cy})`}>
                    <text
                      fill="rgba(216, 180, 254, 0.56)"
                      fontSize={arcGeo.isMobile ? 8.5 : 11}
                      fontWeight="500"
                      letterSpacing={arcGeo.isMobile ? '0.22em' : '0.3em'}
                      style={{ textTransform: 'uppercase' }}
                    >
                      <textPath
                        href="#about-globe-orbit-inner"
                        startOffset="50%"
                        textAnchor="middle"
                      >
                        {INNER_ORBIT_TEXT}
                      </textPath>
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
      </div>

      {/* Transparent Profile Cutout — Bottom Center (locked inside globe horizon on mobile & desktop) */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 pointer-events-none flex justify-center items-end w-full">
        <img
          src={aboutPortrait}
          alt="Abu Kalam — Full-Stack Software Engineer"
          className="w-[86vw] max-w-[360px] max-h-[52vh] h-auto sm:w-auto sm:max-w-[88vw] sm:h-[58vh] sm:max-h-[720px] sm:min-h-[240px] object-contain object-bottom select-none"
          style={{
            maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
          }}
        />
      </div>
    </section>
  );
}
