import { hundredPlusProjects } from '../data/projectsData.js';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const ASYMMETRIC_SPANS = [
  'lg:col-span-7',
  'lg:col-span-5 lg:mt-16',
  'lg:col-span-12',
  'lg:col-span-5',
  'lg:col-span-7 lg:mt-14',
  'lg:col-span-7',
  'lg:col-span-5 lg:mt-16',
  'lg:col-span-12',
  'lg:col-span-5',
  'lg:col-span-7 lg:mt-14',
  'lg:col-span-7',
  'lg:col-span-5 lg:mt-14',
];

const ASYMMETRIC_ASPECTS = [
  'h-[390px] sm:h-[460px]',
  'h-[380px] sm:h-[440px]',
  'h-[410px] sm:h-[500px]',
  'h-[380px] sm:h-[450px]',
  'h-[390px] sm:h-[460px]',
  'h-[390px] sm:h-[460px]',
  'h-[380px] sm:h-[440px]',
  'h-[410px] sm:h-[500px]',
  'h-[380px] sm:h-[450px]',
  'h-[390px] sm:h-[460px]',
  'h-[390px] sm:h-[460px]',
  'h-[380px] sm:h-[450px]',
];

export const fallbackProjects = hundredPlusProjects.map((p, idx) => ({
  ...p,
  _id: p._id || `work-${String(idx + 1).padStart(3, '0')}`,
  index: p.index || String(idx + 1).padStart(2, '0'),
  year: p.year || '2026',
  spanClass: ASYMMETRIC_SPANS[idx % ASYMMETRIC_SPANS.length],
  aspectClass: ASYMMETRIC_ASPECTS[idx % ASYMMETRIC_ASPECTS.length],
}));

let memoryCachedProjects = null;

export async function fetchProjects() {
  if (memoryCachedProjects && memoryCachedProjects.length >= 100) {
    return memoryCachedProjects;
  }
  try {
    const res = await fetch(`${API_BASE}/projects`);
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    if (data.success && Array.isArray(data.data) && data.data.length > 0) {
      const mapped = data.data.map((p, idx) => ({
        ...p,
        index: p.index || String(idx + 1).padStart(2, '0'),
        year: p.year || '2026',
        spanClass: ASYMMETRIC_SPANS[idx % ASYMMETRIC_SPANS.length],
        aspectClass: ASYMMETRIC_ASPECTS[idx % ASYMMETRIC_ASPECTS.length],
      }));
      memoryCachedProjects = mapped;
      return mapped;
    }
    return fallbackProjects;
  } catch (err) {
    return fallbackProjects;
  }
}

export async function sendMessage(formData) {
  const res = await fetch(`${API_BASE}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  return res.json();
}
