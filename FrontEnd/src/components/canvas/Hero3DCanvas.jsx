import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Generates crisp, antialiased, colorful micro-flower & petal textures
 * on an offscreen Canvas so Three.js renders delicate colorful blossoms.
 */
function createColorfulFlowerTexture(variant, palette) {
  const size = 96;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  if (variant === 'sakura') {
    const petals = 5;
    for (let i = 0; i < petals; i++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((i * Math.PI * 2) / petals);

      const grad = ctx.createRadialGradient(0, -16, 2, 0, -20, 24);
      grad.addColorStop(0, palette.inner);
      grad.addColorStop(0.6, palette.outer);
      grad.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.bezierCurveTo(-13, -10, -14, -34, 0, -38);
      ctx.bezierCurveTo(14, -34, 13, -10, 0, -2);
      ctx.fill();
      ctx.restore();
    }

    const core = ctx.createRadialGradient(cx, cy, 1, cx, cy, 8);
    core.addColorStop(0, '#ffffff');
    core.addColorStop(0.55, palette.core);
    core.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
  } else if (variant === 'daisy') {
    const petals = 7;
    for (let i = 0; i < petals; i++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((i * Math.PI * 2) / petals);

      const grad = ctx.createRadialGradient(0, -14, 2, 0, -20, 24);
      grad.addColorStop(0, palette.inner);
      grad.addColorStop(0.55, palette.outer);
      grad.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.quadraticCurveTo(-9, -18, 0, -38);
      ctx.quadraticCurveTo(9, -18, 0, -2);
      ctx.fill();
      ctx.restore();
    }

    const core = ctx.createRadialGradient(cx, cy, 1, cx, cy, 9);
    core.addColorStop(0, '#fef08a');
    core.addColorStop(0.6, palette.core);
    core.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx.fill();
  } else if (variant === 'petal') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 5);

    const grad = ctx.createLinearGradient(-10, -24, 10, 24);
    grad.addColorStop(0, palette.inner);
    grad.addColorStop(0.6, palette.outer);
    grad.addColorStop(1, 'rgba(0,0,0,0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.bezierCurveTo(16, -10, 14, 16, 0, 26);
    ctx.bezierCurveTo(-14, 14, -15, -10, 0, -26);
    ctx.fill();
    ctx.restore();
  } else {
    const orb = ctx.createRadialGradient(cx, cy, 1, cx, cy, 38);
    orb.addColorStop(0, 'rgba(255, 255, 255, 1)');
    orb.addColorStop(0.3, palette.inner);
    orb.addColorStop(0.7, palette.outer);
    orb.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = orb;
    ctx.beginPath();
    ctx.arc(cx, cy, 38, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

const FLOWER_PALETTES = [
  { inner: 'rgba(255, 241, 242, 0.96)', outer: 'rgba(244, 114, 182, 0.85)', core: '#fbbf24' }, // Sakura Pink
  { inner: 'rgba(254, 249, 195, 0.96)', outer: 'rgba(251, 146, 60, 0.85)', core: '#f97316' },  // Marigold Gold
  { inner: 'rgba(224, 242, 254, 0.96)', outer: 'rgba(56, 189, 248, 0.85)', core: '#f472b6' },  // Sky Cyan
  { inner: 'rgba(243, 232, 255, 0.96)', outer: 'rgba(192, 132, 252, 0.85)', core: '#fde047' }, // Lavender Violet
  { inner: 'rgba(255, 228, 230, 0.96)', outer: 'rgba(251, 113, 133, 0.85)', core: '#fef08a' }, // Coral Rose
  { inner: 'rgba(209, 250, 229, 0.96)', outer: 'rgba(52, 211, 153, 0.82)', core: '#fbbf24' },  // Mint Emerald
];

export default function Hero3DCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06050c, 0.05);

    const camera = new THREE.PerspectiveCamera(
      52,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.1, 6.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Build colorful micro-flower & petal textures across 6 vibrant palettes
    const variants = ['sakura', 'daisy', 'petal'];
    const flowerTextures = FLOWER_PALETTES.flatMap((pal, idx) => [
      createColorfulFlowerTexture(variants[idx % variants.length], pal),
      createColorfulFlowerTexture('petal', pal),
    ]);
    const orbTex = createColorfulFlowerTexture('orb', FLOWER_PALETTES[3]);

    // 1. Delicate, Small Colorful Floating Flowers & Petals
    const flowerCount = 85;
    const flowerSprites = [];

    for (let i = 0; i < flowerCount; i++) {
      const tex = flowerTextures[i % flowerTextures.length];
      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: 0.65 + Math.random() * 0.3,
        depthWrite: false,
      });

      const sprite = new THREE.Sprite(mat);
      const baseX = (Math.random() - 0.5) * 16;
      const baseY = (Math.random() - 0.5) * 9;
      const baseZ = (Math.random() - 0.5) * 5.5 - 0.5;
      // Small, delicate flower sizes (0.065 to 0.15)
      const scale = 0.065 + Math.random() * 0.085;

      sprite.position.set(baseX, baseY, baseZ);
      sprite.scale.set(scale, scale, 1);
      mat.rotation = Math.random() * Math.PI * 2;

      worldGroup.add(sprite);
      flowerSprites.push({
        sprite,
        mat,
        baseX,
        baseY,
        speedY: 0.12 + Math.random() * 0.22,
        driftX: (Math.random() - 0.5) * 0.25,
        swayAmp: 0.2 + Math.random() * 0.4,
        swayFreq: 0.55 + Math.random() * 0.7,
        spinSpeed: (Math.random() - 0.5) * 0.7,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 2. Tiny Colorful Pollen Sparkles
    const pollenCount = 140;
    const pollenGeo = new THREE.BufferGeometry();
    const pollenPos = new Float32Array(pollenCount * 3);
    const pollenColors = new Float32Array(pollenCount * 3);

    const sparkleColors = [
      new THREE.Color('#f472b6'),
      new THREE.Color('#fbbf24'),
      new THREE.Color('#38bdf8'),
      new THREE.Color('#c084fc'),
      new THREE.Color('#34d399'),
    ];

    for (let i = 0; i < pollenCount; i++) {
      pollenPos[i * 3] = (Math.random() - 0.5) * 16;
      pollenPos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pollenPos[i * 3 + 2] = (Math.random() - 0.5) * 7;

      const chosen = sparkleColors[i % sparkleColors.length];
      pollenColors[i * 3] = chosen.r;
      pollenColors[i * 3 + 1] = chosen.g;
      pollenColors[i * 3 + 2] = chosen.b;
    }

    pollenGeo.setAttribute('position', new THREE.BufferAttribute(pollenPos, 3));
    pollenGeo.setAttribute('color', new THREE.BufferAttribute(pollenColors, 3));

    const pollenMat = new THREE.PointsMaterial({
      size: 0.08,
      map: orbTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      alphaTest: 0.01,
      blending: THREE.AdditiveBlending,
    });

    const pollenPoints = new THREE.Points(pollenGeo, pollenMat);
    worldGroup.add(pollenPoints);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const onResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let frameId;
    let isVisible = true;
    const clock = new THREE.Clock();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(mount);

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      targetX += (mouseX - targetX) * 0.045;
      targetY += (mouseY - targetY) * 0.045;

      for (let i = 0; i < flowerSprites.length; i++) {
        const f = flowerSprites[i];
        const yOffset = ((t * f.speedY + f.phase * 2) % 10) - 5;
        const xSway =
          Math.sin(t * f.swayFreq + f.phase) * f.swayAmp + t * f.driftX * 0.14;
        const wrappedX = ((((f.baseX + xSway + 8) % 16) + 16) % 16) - 8;

        const dx = wrappedX - targetX * 4.5;
        const dy = yOffset - -targetY * 3.0;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const push = dist < 2.0 ? (2.0 - dist) * 0.16 : 0;

        f.sprite.position.x = wrappedX + (dist > 0.01 ? (dx / dist) * push : 0);
        f.sprite.position.y = yOffset + (dist > 0.01 ? (dy / dist) * push : 0);
        f.mat.rotation += f.spinSpeed * 0.014;
      }

      pollenPoints.rotation.y = t * 0.018 + targetX * 0.06;
      pollenPoints.rotation.x = -targetY * 0.04;

      worldGroup.rotation.y = targetX * 0.07;
      worldGroup.rotation.x = -targetY * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      flowerTextures.forEach((t) => t.dispose());
      orbTex.dispose();
      flowerSprites.forEach((f) => f.mat.dispose());
      pollenGeo.dispose();
      pollenMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
      aria-hidden="true"
    />
  );
}
