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
  const geometry = new THREE.SphereGeometry(1.75, 28, 20);
  const posAttr = geometry.attributes.position;
  const count = posAttr.count;

  const morphSculpt = new Float32Array(count * 3);
  const morphOrganic = new Float32Array(count * 3);

  const v = new THREE.Vector3();
  const dir = new THREE.Vector3();

  for (let i = 0; i < count; i++) {
    v.fromBufferAttribute(posAttr, i);
    dir.copy(v).normalize();

    // Morph Target 0: Asymmetric Lobed Stretch
    const sx = 1 + 0.35 * Math.sin(dir.y * Math.PI + 0.6);
    const sy = 1 + 0.25 * Math.cos(dir.x * Math.PI);
    morphSculpt[i * 3] = v.x * sx;
    morphSculpt[i * 3 + 1] = v.y * sy;
    morphSculpt[i * 3 + 2] = v.z * (1 + 0.28 * Math.sin(dir.z * 2.5));

    // Morph Target 1: Organic Pear / Bulge Deformation (matches AnimatedMorphSphere)
    const bulge = 1 + 0.36 * Math.sin(dir.y * 2.4 + 0.4) + 0.22 * Math.cos(dir.x * 2.6);
    morphOrganic[i * 3] = v.x * bulge;
    morphOrganic[i * 3 + 1] = v.y * (1 + 0.24 * dir.y);
    morphOrganic[i * 3 + 2] = v.z * bulge;
  }

  geometry.morphAttributes.position = [
    new THREE.BufferAttribute(morphSculpt, 3),
    new THREE.BufferAttribute(morphOrganic, 3),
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

    const width = container.clientWidth || window.innerWidth * 0.5;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.2, 100);
    camera.position.set(0, 3.2, 5.2);

    const scene = new THREE.Scene();

    // Matches Three.js webgl_morphtargets_sphere dual red/green point lights
    const light1 = new THREE.PointLight(0xff2200, 380, 100);
    light1.position.set(10, 10, 10);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x22ff00, 110, 100);
    light2.position.set(-10, -10, -10);
    scene.add(light2);

    scene.add(new THREE.AmbientLight(0x2a1414, 1.4));

    const geometry = buildMorphSphereGeometry();
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.48,
      metalness: 0.12,
      flatShading: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.z = Math.PI / 2;
    mesh.morphTargetInfluences = [0, 0];
    mesh.morphTargetDictionary = { sculpt: 0, organic: 1 };
    scene.add(mesh);

    const discTexture = createDiscTexture();
    const pointsMaterial = new THREE.PointsMaterial({
      size: 6,
      sizeAttenuation: false,
      color: 0xffffff,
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
    const speed = 0.5;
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

      if (mesh.morphTargetInfluences[1] <= 0 || mesh.morphTargetInfluences[1] >= 1) {
        sign *= -1;
      }

      controls.update();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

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
      ro.disconnect();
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
      className="relative w-full min-h-screen lg:h-screen bg-white overflow-hidden"
    >
      <div className="w-full h-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center">
        {/* Left Column: Three.js WebGL Morph Targets Sphere */}
        <div
          ref={containerRef}
          className="w-full h-[52vh] lg:h-full min-h-[380px] cursor-grab active:cursor-grabbing"
        />

        {/* Right Column: Clean White Space Ready for Content */}
        <div className="w-full h-[48vh] lg:h-full" />
      </div>
    </section>
  );
}
