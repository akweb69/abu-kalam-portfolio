import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

function createDiscTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.beginPath();
    ctx.arc(32, 32, 26, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function buildMorphSphereGeometry() {
  const geometry = new THREE.IcosahedronGeometry(1.75, 4);
  const posAttr = geometry.attributes.position;
  const count = posAttr.count;

  const morphSpike = new Float32Array(count * 3);
  const morphWave = new Float32Array(count * 3);

  const v = new THREE.Vector3();
  const dir = new THREE.Vector3();

  for (let i = 0; i < count; i++) {
    v.fromBufferAttribute(posAttr, i);
    dir.copy(v).normalize();

    // Morph Target 0: Faceted Crystalline Star
    const spikeFactor =
      1 + 0.48 * Math.sin(dir.x * 4.2) * Math.cos(dir.y * 4.2) * Math.sin(dir.z * 4.2);
    morphSpike[i * 3] = v.x * spikeFactor;
    morphSpike[i * 3 + 1] = v.y * spikeFactor;
    morphSpike[i * 3 + 2] = v.z * spikeFactor;

    // Morph Target 1: Organic Sculpted Ripple
    const waveFactor = 1 + 0.32 * Math.sin(dir.y * 5.0 + dir.x * 3.0);
    morphWave[i * 3] = v.x * waveFactor;
    morphWave[i * 3 + 1] = v.y * waveFactor;
    morphWave[i * 3 + 2] = v.z * waveFactor;
  }

  geometry.morphAttributes.position = [
    new THREE.BufferAttribute(morphSpike, 3),
    new THREE.BufferAttribute(morphWave, 3),
  ];

  return geometry;
}

export default function ShowcaseSection() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    if (!section || !container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.2, 100);
    camera.position.set(0, 2.2, 5.4);

    const scene = new THREE.Scene();

    // Clean Studio Lighting for White Background
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const light1 = new THREE.PointLight(0xa855f7, 85, 40);
    light1.position.set(6, 6, 6);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x38bdf8, 65, 40);
    light2.position.set(-6, -5, -4);
    scene.add(light2);

    const geometry = buildMorphSphereGeometry();
    const material = new THREE.MeshStandardMaterial({
      color: 0x2e1065,
      metalness: 0.58,
      roughness: 0.22,
      flatShading: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.z = Math.PI / 2;
    mesh.morphTargetInfluences = [0, 0];
    mesh.morphTargetDictionary = { spike: 0, wave: 1 };
    scene.add(mesh);

    const discTexture = createDiscTexture();
    const pointsMaterial = new THREE.PointsMaterial({
      size: 8,
      sizeAttenuation: false,
      color: 0x9333ea,
      map: discTexture,
      alphaTest: 0.5,
      transparent: true,
    });

    const points = new THREE.Points(geometry, pointsMaterial);
    points.morphTargetInfluences = mesh.morphTargetInfluences;
    points.morphTargetDictionary = mesh.morphTargetDictionary;
    mesh.add(points);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;

    const clock = new THREE.Clock();
    let sign = 1;
    const speed = 0.48;
    let isVisible = true;
    let rafId = null;

    const animate = () => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      const delta = Math.min(clock.getDelta(), 0.05);
      const step = delta * speed;

      mesh.rotation.y += step;
      mesh.morphTargetInfluences[1] = Math.max(
        0,
        Math.min(1, mesh.morphTargetInfluences[1] + step * sign)
      );
      mesh.morphTargetInfluences[0] = 1 - mesh.morphTargetInfluences[1];

      if (mesh.morphTargetInfluences[1] <= 0 || mesh.morphTargetInfluences[1] >= 1) {
        sign *= -1;
      }

      controls.update();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          clock.getDelta();
          rafId = requestAnimationFrame(animate);
        }
      },
      { rootMargin: '150px 0px' }
    );
    observer.observe(section);

    window.addEventListener('resize', handleResize);
    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      geometry.dispose();
      material.dispose();
      pointsMaterial.dispose();
      discTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="showcase"
      ref={sectionRef}
      aria-label="3D Morph Targets Sphere Showcase"
      className="relative w-full h-screen min-h-[540px] bg-white overflow-hidden"
    >
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />
    </section>
  );
}
