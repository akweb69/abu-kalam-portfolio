import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import {
  ArrowUpRight,
  ChevronRight,
  Check,
  Github,
  X,
  Lock,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const GITHUB_URL = 'https://github.com/akweb69';

const PROJECTS = [
  {
    id: 'amader-bazar',
    title: 'Amader Bazar Shop',
    category: 'E-Commerce',
    year: '2025',
    domain: 'amaderbazarshop.com',
    liveUrl: 'https://amaderbazarshop.com',
    githubUrl: GITHUB_URL,
    summary:
      'Full-stack MERN e-commerce storefront with a wide 6-column product grid, one-page checkout, Steadfast/Pathao/RedX courier API integration, Facebook Pixel & CAPI tracking, and custom admin panel.',
    overview:
      'Engineered from the ground up for high-volume retail operations in Bangladesh. Amader Bazar Shop combines a fast 6-column desktop catalog with a frictionless one-page checkout, automated multi-courier dispatch, server-side Facebook Conversion API deduplication, and a comprehensive inventory & order management suite.',
    highlights: [
      'Automated Steadfast, Pathao & RedX courier API booking with live parcel status sync.',
      'Server-side Facebook CAPI + browser Pixel event deduplication for accurate ad attribution.',
      'Custom admin dashboard with role-based permissions, stock alerts, and revenue analytics.',
    ],
    metrics: [
      { label: 'Checkout Flow', value: '1-Page' },
      { label: 'Courier APIs', value: '3 Integrated' },
      { label: 'Desktop Grid', value: '6-Column' },
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    mockupType: 'bazar',
  },
  {
    id: '1971-cleaning',
    title: '1971 Cleaning Service Limited',
    category: 'Web Apps',
    year: '2025',
    domain: '1971cleaning.co.uk',
    liveUrl: 'https://1971cleaning.co.uk',
    githubUrl: GITHUB_URL,
    summary:
      'Modern UK corporate cleaning platform with an interactive instant quote calculator, streamlined service booking flow, SEO-optimized pages, and an executive analytics admin dashboard.',
    overview:
      'Built for a UK commercial and residential cleaning company to convert organic visitors into scheduled bookings. Features a dynamic quote calculator that computes pricing by property type and frequency, paired with an executive dashboard tracking lead conversion and team assignments.',
    highlights: [
      'Interactive multi-step instant quote calculator with postcode and service-tier logic.',
      'SEO-optimized landing architecture with fast Core Web Vitals and semantic markup.',
      'Executive admin dashboard for booking pipelines, client records, and monthly KPIs.',
    ],
    metrics: [
      { label: 'Quote Flow', value: 'Instant' },
      { label: 'Region', value: 'UK Market' },
      { label: 'Architecture', value: 'REST API' },
    ],
    stack: ['React', 'Tailwind CSS', 'Express.js', 'MongoDB', 'REST API'],
    mockupType: 'cleaning',
  },
  {
    id: 'tk-gaming',
    title: 'TK Gaming',
    category: 'Full-Stack',
    year: '2025',
    domain: 'tkgaming.online',
    liveUrl: 'https://tkgaming.online',
    githubUrl: GITHUB_URL,
    summary:
      'Real-time online multiplayer board & casual gaming platform supporting Ludo, Carrom, and Call Bridge with tournament rooms, user wallets, and live leaderboards.',
    overview:
      'A low-latency multiplayer gaming hub built with React, Node.js, and Socket.io. Players can join public or private tournament rooms for Ludo, Carrom, and Call Bridge, manage in-app wallet balances, and compete on live seasonal leaderboards.',
    highlights: [
      'Real-time room lobbies and synchronized game state powered by Socket.io.',
      'Integrated user wallet system with transaction ledger and tournament prize distribution.',
      'Live seasonal leaderboards and Firebase-backed authentication for fast onboarding.',
    ],
    metrics: [
      { label: 'Game Modes', value: '3 Live' },
      { label: 'Transport', value: 'Socket.io' },
      { label: 'UI Focus', value: 'Mobile-First' },
    ],
    stack: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Firebase'],
    mockupType: 'gaming',
  },
  {
    id: 'unicdropex',
    title: 'Unicdropex',
    category: 'E-Commerce',
    year: '2024',
    domain: 'unicdropex.com',
    liveUrl: 'https://unicdropex.com',
    githubUrl: GITHUB_URL,
    summary:
      'Conversion-focused dropshipping and gadgets storefront with a dynamic cart drawer, variant filtering, fast checkout flow, and automated order status tracking.',
    overview:
      'Designed for rapid product testing and high-conversion gadget sales. Unicdropex features an instant slide-over cart drawer, multi-attribute variant selectors, streamlined mobile checkout, and a self-serve order tracking portal.',
    highlights: [
      'Dynamic slide-over cart drawer with live quantity updates and bundle upsell logic.',
      'Multi-variant product filtering by color, spec, and stock availability.',
      'Automated customer order status tracker with milestone progress indicators.',
    ],
    metrics: [
      { label: 'Cart UX', value: 'Slide Drawer' },
      { label: 'Tracking', value: 'Automated' },
      { label: 'UI System', value: 'Material UI' },
    ],
    stack: ['React', 'JavaScript', 'Node.js', 'MongoDB', 'Material UI'],
    mockupType: 'dropship',
  },
  {
    id: 'aura-parlor',
    title: 'Aura Parlor & Laser Center',
    category: 'Web Apps',
    year: '2024',
    domain: 'abukalam.netlify.app',
    liveUrl: 'https://abukalam.netlify.app',
    githubUrl: GITHUB_URL,
    summary:
      'Appointment booking and multi-session laser treatment tracking system featuring package progress tracking, automated reminders, and a staff schedule calendar.',
    overview:
      'A tailored clinic management and booking web application for a beauty parlor and laser center. Enables clients to book sessions online while staff track multi-session treatment packages, send automated follow-up reminders, and coordinate therapist calendars.',
    highlights: [
      'Multi-session laser package tracker showing completed vs. remaining sessions per client.',
      'Interactive staff schedule calendar preventing double-bookings across treatment rooms.',
      'JWT-secured staff & client portals with automated appointment reminder workflows.',
    ],
    metrics: [
      { label: 'Session Tracking', value: 'Multi-Step' },
      { label: 'Auth Security', value: 'JWT' },
      { label: 'Scheduling', value: 'Live Calendar' },
    ],
    stack: ['React', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT'],
    mockupType: 'aura',
  },
];

function pad2(n) {
  return String(n).padStart(2, '0');
}

function ProjectMockup({ project }) {
  return (
    <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1 overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0e0e18] shadow-lg shadow-black/40">
      {/* Browser Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#181829] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
        </div>
        <div className="flex items-center gap-1.5 rounded-md bg-black/35 px-3 py-0.5 font-mono text-[10px] text-slate-400">
          <Lock className="h-2.5 w-2.5 text-emerald-500" />
          <span>{project.domain}</span>
        </div>
        <div className="w-8" />
      </div>

      {/* Coded UI Screen */}
      <div className="aspect-[16/10] w-full overflow-hidden">
        {project.mockupType === 'bazar' && (
          <div className="p-4 sm:p-5 bg-gradient-to-br from-[#121220] to-[#19142b] h-full flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2.5">
              <span className="text-xs font-extrabold tracking-tight text-violet-300">
                AMADER BAZAR
              </span>
              <div className="flex-1 max-w-[200px] h-6 rounded-lg bg-white/5 border border-white/10 px-2.5 flex items-center justify-between">
                <span className="h-1.5 w-20 rounded bg-slate-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-violet-500/40" />
              </div>
              <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
                CAPI Active
              </span>
            </div>

            <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="rounded-lg border border-white/10 bg-[#1a192c] p-1.5"
                >
                  <div
                    className={`h-11 sm:h-14 rounded bg-gradient-to-br mb-1.5 ${
                      n % 2 === 0
                        ? 'from-violet-500/25 to-purple-500/10'
                        : 'from-white/10 to-white/5'
                    }`}
                  />
                  <div className="h-1.5 w-full rounded bg-slate-300/60 mb-1" />
                  <div className="h-1.5 w-2/3 rounded bg-violet-600/80" />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-12 gap-2 items-center rounded-xl border border-violet-500/20 bg-[#1a192c] p-2.5">
              <div className="col-span-8 flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-violet-500/15 text-violet-300">
                  Steadfast
                </span>
                <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-white/10 text-slate-300">
                  Pathao
                </span>
                <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-white/10 text-slate-300">
                  RedX
                </span>
              </div>
              <div className="col-span-4 flex justify-end">
                <span className="rounded-lg bg-violet-600 px-2.5 py-1 text-[9px] font-semibold text-white">
                  1-Page Checkout
                </span>
              </div>
            </div>
          </div>
        )}

        {project.mockupType === 'cleaning' && (
          <div className="p-4 sm:p-5 bg-gradient-to-br from-[#111322] to-[#161a30] h-full flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-md bg-sky-500/20 border border-sky-500/40 flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-sky-500" />
                </span>
                <span className="text-xs font-bold text-slate-100">
                  1971 Cleaning UK
                </span>
              </div>
              <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-sky-500/15 text-sky-300">
                Executive Dashboard
              </span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-7 rounded-xl border border-white/10 bg-[#1a1c30] p-3 flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-200">
                    Instant Quote Calculator
                  </span>
                  <span className="font-mono text-[9px] text-sky-400">GBP</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="h-6 rounded-md bg-sky-500/15 border border-sky-500/35 px-2 flex items-center text-[9px] font-semibold text-sky-300">
                    Commercial
                  </div>
                  <div className="h-6 rounded-md bg-white/5 px-2 flex items-center text-[9px] text-slate-400">
                    Residential
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[8px] text-slate-400">
                    <span>Area (sq ft)</span>
                    <span>2,400</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-700 overflow-hidden">
                    <div className="h-full w-2/3 bg-sky-500" />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-white/10">
                  <span className="font-mono text-xs font-bold text-white">
                    £185.00
                  </span>
                  <span className="rounded-md bg-sky-600 px-2.5 py-1 text-[9px] font-semibold text-white">
                    Book Slot
                  </span>
                </div>
              </div>

              <div className="col-span-5 rounded-xl border border-white/10 bg-[#1a1c30] p-3 flex flex-col justify-between">
                <span className="text-[9px] font-semibold text-slate-400">
                  Weekly Bookings
                </span>
                <div className="flex items-end gap-1.5 h-16 pt-2">
                  <div className="flex-1 bg-sky-500/25 rounded-t h-[45%]" />
                  <div className="flex-1 bg-sky-500/40 rounded-t h-[65%]" />
                  <div className="flex-1 bg-sky-500/35 rounded-t h-[55%]" />
                  <div className="flex-1 bg-sky-500/75 rounded-t h-[85%]" />
                  <div className="flex-1 bg-sky-500 rounded-t h-[100%]" />
                </div>
                <span className="font-mono text-[9px] text-emerald-400">
                  +28% conversion
                </span>
              </div>
            </div>
          </div>
        )}

        {project.mockupType === 'gaming' && (
          <div className="p-4 sm:p-5 bg-gradient-to-br from-[#120d24] via-[#17112e] to-[#0d091c] h-full flex flex-col justify-between gap-3 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-extrabold tracking-wide text-purple-200">
                  TK GAMING
                </span>
              </div>
              <span className="font-mono text-[9px] px-2 py-0.5 rounded-md border border-purple-500/30 bg-purple-500/15 text-purple-200">
                Wallet: $420.50
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-violet-500/50 bg-violet-600/25 p-2 text-center">
                <div className="text-[10px] font-bold text-white">Ludo</div>
                <div className="font-mono text-[8px] text-violet-200">
                  124 online
                </div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-center">
                <div className="text-[10px] font-semibold text-slate-200">
                  Carrom
                </div>
                <div className="font-mono text-[8px] text-slate-400">
                  86 online
                </div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-center">
                <div className="text-[10px] font-semibold text-slate-200">
                  Call Bridge
                </div>
                <div className="font-mono text-[8px] text-slate-400">
                  62 online
                </div>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-7 space-y-1.5">
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
                  <span className="font-mono text-[9px] text-slate-200">
                    Room #TK-402
                  </span>
                  <span className="rounded bg-violet-600 px-2 py-0.5 text-[8px] font-semibold">
                    Join Match
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
                  <span className="font-mono text-[9px] text-slate-200">
                    Pro Cup #18
                  </span>
                  <span className="rounded bg-emerald-600/80 px-2 py-0.5 text-[8px] font-semibold">
                    Live 4/4
                  </span>
                </div>
              </div>
              <div className="col-span-5 rounded-lg border border-purple-500/20 bg-white/[0.03] p-2 flex flex-col justify-between">
                <span className="font-mono text-[8px] uppercase text-purple-300">
                  Top Rank
                </span>
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px]">
                    <span>01. Rafi_X</span>
                    <span className="font-mono text-violet-300">2,840</span>
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-400">
                    <span>02. Nabil</span>
                    <span className="font-mono">2,610</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {project.mockupType === 'dropship' && (
          <div className="p-4 sm:p-5 bg-gradient-to-br from-[#101122] to-[#181530] h-full flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-tight text-indigo-300">
                UNICDROPEX
              </span>
              <span className="font-mono text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400">
                Order Tracking Live
              </span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-7 rounded-xl border border-white/10 bg-[#1a192e] p-3 flex flex-col justify-between gap-2">
                <div className="h-16 rounded-lg bg-gradient-to-tr from-indigo-500/20 via-violet-500/20 to-purple-500/10 border border-indigo-500/15 flex items-center justify-center">
                  <span className="font-mono text-[9px] text-indigo-300">
                    Smart Gadget Pro
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="h-3 w-3 rounded-full bg-white border border-indigo-500" />
                    <span className="h-3 w-3 rounded-full bg-indigo-500" />
                    <span className="h-3 w-3 rounded-full bg-slate-600" />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-white">
                    $49.00
                  </span>
                </div>
                <div className="h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-[9px] font-semibold text-white">
                  Add to Cart Drawer
                </div>
              </div>

              <div className="col-span-5 rounded-xl border border-white/10 bg-[#1a192e] p-3 flex flex-col justify-between">
                <span className="font-mono text-[9px] font-semibold text-slate-300">
                  Order #UD-819
                </span>
                <div className="space-y-2 my-1">
                  <div className="flex items-center gap-1.5 text-[9px] text-slate-200">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span>Confirmed</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] text-slate-200">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span>Dispatched</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] text-indigo-300 font-semibold">
                    <span className="h-2 w-2 rounded-full bg-indigo-500" />
                    <span>In Transit</span>
                  </div>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-700 overflow-hidden">
                  <div className="h-full w-4/5 bg-indigo-500" />
                </div>
              </div>
            </div>
          </div>
        )}

        {project.mockupType === 'aura' && (
          <div className="p-4 sm:p-5 bg-gradient-to-br from-[#161122] to-[#1d142c] h-full flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-tight text-white">
                AURA LASER CENTER
              </span>
              <span className="font-mono text-[9px] px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300">
                JWT Portal
              </span>
            </div>

            <div className="grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-6 rounded-xl border border-white/10 bg-[#1c172b] p-3 flex flex-col justify-between gap-2">
                <span className="text-[10px] font-bold text-slate-200">
                  Laser Package
                </span>
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[9px] text-slate-400">
                    <span>Sessions</span>
                    <span className="text-violet-300 font-semibold">
                      4 / 6 Done
                    </span>
                  </div>
                  <div className="grid grid-cols-6 gap-1">
                    <span className="h-2 rounded-sm bg-violet-600" />
                    <span className="h-2 rounded-sm bg-violet-600" />
                    <span className="h-2 rounded-sm bg-violet-600" />
                    <span className="h-2 rounded-sm bg-violet-600" />
                    <span className="h-2 rounded-sm bg-white/10" />
                    <span className="h-2 rounded-sm bg-white/10" />
                  </div>
                </div>
                <div className="rounded-md bg-emerald-500/10 px-2 py-1 text-[8px] font-medium text-emerald-400">
                  Auto-Reminder: Next Tue 4 PM
                </div>
              </div>

              <div className="col-span-6 rounded-xl border border-white/10 bg-[#1c172b] p-3 flex flex-col justify-between gap-2">
                <span className="text-[10px] font-bold text-slate-200">
                  Staff Calendar
                </span>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between rounded bg-violet-500/10 px-2 py-1 text-[8px]">
                    <span className="font-semibold text-violet-300">
                      11:00 AM
                    </span>
                    <span className="text-slate-300">Room 01</span>
                  </div>
                  <div className="flex items-center justify-between rounded bg-white/5 px-2 py-1 text-[8px]">
                    <span className="font-semibold text-slate-300">
                      02:30 PM
                    </span>
                    <span className="text-slate-400">Room 02</span>
                  </div>
                </div>
                <div className="h-5 rounded-md bg-violet-600 flex items-center justify-center text-[8px] font-semibold text-white">
                  New Appointment
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const headerRef = useRef(null);
  const cardRefs = useRef([]);
  const surfaceRefs = useRef([]);
  const dimRefs = useRef([]);

  // Clean bounded 3D Three.js cosmic particle & depth wave background
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 120);
    camera.position.set(0, 3.2, 24);

    // Subtle 3D particle wave field + floating depth stars
    const cols = 52;
    const rows = 26;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const baseY = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const c1 = new THREE.Color('#7c3aed');
    const c2 = new THREE.Color('#c084fc');
    const c3 = new THREE.Color('#38bdf8');

    let idx = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const x = (ix - cols / 2) * 1.15;
        const z = (iz - rows / 2) * 1.15 - 4;
        const y = Math.sin(ix * 0.25) * 0.9 + Math.cos(iz * 0.3) * 0.9 - 3.2;

        positions[idx * 3] = x;
        positions[idx * 3 + 1] = y;
        positions[idx * 3 + 2] = z;
        baseY[idx] = y;

        const t = (ix / cols + iz / rows) * 0.5;
        const col = t < 0.65 ? c1.clone().lerp(c2, t / 0.65) : c2.clone().lerp(c3, (t - 0.65) / 0.35);
        colors[idx * 3] = col.r;
        colors[idx * 3 + 1] = col.g;
        colors[idx * 3 + 2] = col.b;
        idx++;
      }
    }

    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    waveGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const waveMat = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const wavePoints = new THREE.Points(waveGeo, waveMat);
    scene.add(wavePoints);

    // Floating ambient 3D stars
    const starCount = 260;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 58;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 28;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 32 - 6;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.09,
      color: '#d8b4fe',
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const setSize = () => {
      const w = section.clientWidth || window.innerWidth;
      const h = section.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    setSize();

    const ro = new ResizeObserver(setSize);
    ro.observe(section);

    let mouseX = 0;
    let mouseY = 0;
    const onPointerMove = (e) => {
      const rect = section.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(section);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const posAttr = waveGeo.attributes.position;
      const arr = posAttr.array;

      let p = 0;
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows; iz++) {
          arr[p * 3 + 1] =
            baseY[p] +
            Math.sin(ix * 0.24 + t * 0.9) * 0.65 +
            Math.cos(iz * 0.28 + t * 0.75) * 0.55;
          p++;
        }
      }
      posAttr.needsUpdate = true;

      wavePoints.rotation.y = t * 0.035 + mouseX * 0.08;
      stars.rotation.y = -t * 0.02 + mouseX * 0.04;
      camera.position.x += (mouseX * 1.4 - camera.position.x) * 0.04;
      camera.position.y += (3.2 - mouseY * 0.8 - camera.position.y) * 0.04;
      camera.lookAt(0, -1, -4);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      waveGeo.dispose();
      waveMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
    };
  }, []);

  // Premium GSAP + ScrollTrigger choreography for header, cards & sticky stack depth
  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    if (!section || !header) return;

    const ctx = gsap.context(() => {
      // 1. Header reveal (replays cleanly on scroll enter / enterBack)
      const hTl = gsap.timeline({ paused: true });
      hTl.fromTo(
        header.children,
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.12, ease: 'power3.out' }
      );

      ScrollTrigger.create({
        trigger: header,
        start: 'top 85%',
        end: 'bottom 15%',
        onEnter: () => hTl.restart(true),
        onEnterBack: () => hTl.restart(true),
      });

      ScrollTrigger.create({
        trigger: header,
        start: 'top bottom',
        end: 'bottom top',
        onLeave: () => hTl.pause(0),
        onLeaveBack: () => hTl.pause(0),
      });

      // 2. Per-card GSAP entrance & sticky stack depth scrub
      cardRefs.current.forEach((cardEl, i) => {
        const surface = surfaceRefs.current[i];
        const dimOverlay = dimRefs.current[i];
        const nextCard = cardRefs.current[i + 1];
        if (!cardEl || !surface) return;

        // Entrance animation when card enters viewport
        const contentItems = surface.querySelectorAll('.gsap-card-item');
        const mockupBox = surface.querySelector('.gsap-card-mockup');

        const cardTl = gsap.timeline({
          scrollTrigger: {
            trigger: cardEl,
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        });

        cardTl.fromTo(
          surface,
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' }
        );

        if (mockupBox) {
          cardTl.fromTo(
            mockupBox,
            { opacity: 0, scale: 0.96, y: 18 },
            { opacity: 1, scale: 1, y: 0, duration: 0.65, ease: 'power3.out' },
            '-=0.52'
          );
        }

        if (contentItems.length) {
          cardTl.fromTo(
            contentItems,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.06,
              ease: 'power2.out',
            },
            '-=0.48'
          );
        }

        // Scroll-scrubbed GSAP depth scale & dim as the next card glides over
        if (nextCard && dimOverlay) {
          gsap.fromTo(
            surface,
            { scale: 1, y: 0 },
            {
              scale: 0.945,
              y: -10,
              ease: 'none',
              scrollTrigger: {
                trigger: nextCard,
                start: 'top 88%',
                end: 'top 18%',
                scrub: 0.55,
              },
            }
          );

          gsap.fromTo(
            dimOverlay,
            { opacity: 0 },
            {
              opacity: 0.28,
              ease: 'none',
              scrollTrigger: {
                trigger: nextCard,
                start: 'top 88%',
                end: 'top 18%',
                scrub: 0.55,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Escape key & body scroll lock for Case Study modal
  useEffect(() => {
    if (!activeProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#06050c] overflow-x-clip"
    >
      {/* Bounded Clean 3D Animated Background (Sticky inside section) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <canvas
            ref={canvasRef}
            className="h-full w-full block opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#06050c] via-transparent to-[#06050c]/95" />
          <div className="absolute top-[12%] right-[-8%] w-[520px] h-[520px] rounded-full bg-purple-700/14 blur-[160px]" />
          <div className="absolute bottom-[12%] left-[-8%] w-[500px] h-[500px] rounded-full bg-violet-600/12 blur-[160px]" />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-[1760px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Clean Editorial Title & Subtitle */}
        <div
          ref={headerRef}
          className="mb-10 sm:mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-violet-400">
                05. Selected Projects
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
              Full-Stack Products &amp;{' '}
              <span className="text-lavender-glow">Web Platforms</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed">
            Production web applications engineered with the MERN stack, real-time sockets, and conversion-focused UI architecture.
          </p>
        </div>

        {/* Full-Width Sticky Stacked Cards */}
        <div className="relative flex flex-col gap-8 sm:gap-12 lg:gap-16 pb-12 sm:pb-20">
          {PROJECTS.map((project, idx) => {
            const topOffset = isMobile ? 84 : 96 + idx * 18;
            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{
                  top: `${topOffset}px`,
                  zIndex: idx + 1,
                }}
                className="sticky will-change-transform origin-top"
              >
                <article
                  ref={(el) => {
                    surfaceRefs.current[idx] = el;
                  }}
                  className="group relative bg-[#11111c] border border-purple-500/20 hover:border-purple-400/45 rounded-3xl overflow-hidden shadow-[0_30px_70px_-20px_rgba(0,0,0,0.75),0_0_0_1px_rgba(168,85,247,0.08)] transition-colors duration-300"
                >
                  {/* Scroll-linked dimming overlay */}
                  <div
                    ref={(el) => {
                      dimRefs.current[idx] = el;
                    }}
                    className="absolute inset-0 rounded-3xl bg-[#09090f] opacity-0 pointer-events-none z-20 will-change-[opacity]"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] lg:min-h-[520px]">
                    {/* Left Column: Coded UI Preview Mockup */}
                    <div className="p-5 sm:p-7 lg:p-9 bg-[#0d0d17]/75 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-purple-500/15">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="gsap-card-mockup block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-2xl cursor-pointer"
                        aria-label={`Open Case Study for ${project.title}`}
                      >
                        <ProjectMockup project={project} />
                      </button>
                    </div>

                    {/* Right Column: Project Content */}
                    <div className="p-6 sm:p-8 lg:p-10 xl:p-12 flex flex-col justify-between gap-6">
                      <div>
                        {/* Top Meta Row */}
                        <div className="gsap-card-item flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs font-semibold text-violet-400">
                              {pad2(idx + 1)} / {pad2(PROJECTS.length)}
                            </span>
                            <span className="text-slate-700">•</span>
                            <span className="font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-full border border-violet-500/25 bg-violet-500/10 text-violet-300">
                              {project.category}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-slate-500">
                            {project.year}
                          </span>
                        </div>

                        {/* Title & Summary */}
                        <h3 className="gsap-card-item mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                          {project.title}
                        </h3>
                        <p className="gsap-card-item mt-3 text-sm sm:text-base leading-relaxed text-slate-400">
                          {project.summary}
                        </p>

                        {/* 3 Concise Feature Highlights */}
                        <ul className="gsap-card-item mt-5 space-y-2.5">
                          {project.highlights.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tech Stack Pills */}
                        <div className="gsap-card-item mt-6 flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono text-[11px] font-medium rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Action Row */}
                      <div className="gsap-card-item flex flex-wrap items-center gap-3 pt-5 border-t border-purple-500/15">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-violet-700"
                        >
                          <span>Live Site</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>

                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-purple-500/20 bg-white/[0.03] px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 transition-colors hover:border-violet-400/50 hover:text-violet-300 cursor-pointer"
                        >
                          <span>Case Study</span>
                          <ChevronRight className="h-4 w-4" />
                        </button>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/20 text-slate-300 transition-colors hover:border-violet-400/50 hover:text-violet-300"
                          aria-label={`GitHub repository for ${project.title}`}
                          title="View on GitHub"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          ACCESSIBLE CASE STUDY MODAL
      ===================================================================== */}
      {activeProject && (
        <div
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-purple-500/25 bg-[#11111c] shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-purple-500/15 bg-[#11111c]/95 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-violet-400">
                  {pad2(
                    PROJECTS.findIndex((p) => p.id === activeProject.id) + 1
                  )}
                </span>
                <span className="text-slate-700">/</span>
                <span className="font-mono text-xs font-medium px-2.5 py-0.5 rounded-full border border-violet-500/25 bg-violet-500/10 text-violet-300">
                  {activeProject.category}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {activeProject.year}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-purple-500/20 text-slate-400 transition-colors hover:border-purple-400/50 hover:text-white cursor-pointer"
                aria-label="Close Case Study Modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-7">
              <ProjectMockup project={activeProject} />

              <div>
                <h3
                  id="case-study-modal-title"
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                  {activeProject.overview}
                </p>
              </div>

              {/* Key Metrics Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {activeProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-purple-500/15 bg-white/[0.03] px-4 py-3"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {m.label}
                    </div>
                    <div className="mt-1 text-base font-bold text-white">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Technical Architecture Highlights */}
              <div className="rounded-xl border border-purple-500/15 bg-white/[0.02] p-5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3.5">
                  Technical Architecture &amp; Highlights
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {activeProject.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Full Tech Stack */}
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs font-medium rounded-lg border border-purple-500/20 bg-white/[0.04] px-3 py-1.5 text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-purple-500/15">
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
                >
                  <span>Open Live Site</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-purple-500/20 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-violet-400/50 hover:text-violet-300"
                >
                  <Github className="h-4 w-4" />
                  <span>View Source on GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
