import { closeDB, getOrConnectDB } from '../config/db.js';
import { hundredPlusProjects } from './projectsData.js';

export { hundredPlusProjects };
export const twelveRealisticProjects = hundredPlusProjects;

const initialSkills = [
  { name: 'Full-Stack Web Apps (MERN / Next.js)', category: 'Frontend', proficiency: 98, icon: 'atom' },
  { name: 'E-Commerce, SaaS & Custom Portals', category: 'Frontend', proficiency: 97, icon: 'shopping-bag' },
  { name: 'Three.js & WebGL 3D (Special Skill)', category: 'Frontend', proficiency: 94, icon: 'box' },
  { name: 'GSAP ScrollTrigger & Motion (Special Skill)', category: 'Frontend', proficiency: 96, icon: 'sparkles' },
  { name: 'Tailwind CSS & Ultra-Fast UI/UX', category: 'Frontend', proficiency: 98, icon: 'palette' },
  { name: 'Node.js, Express & REST/WebSockets', category: 'Backend', proficiency: 95, icon: 'server' },
  { name: 'MongoDB Native Driver & Atlas Cloud', category: 'Database', proficiency: 95, icon: 'database' },
  { name: 'Stripe Connect, ERP & API Integrations', category: 'Backend', proficiency: 93, icon: 'credit-card' },
];

const initialMessages = [
  {
    name: 'Marcus Vance',
    email: 'm.vance@luxeretail.io',
    phone: '+1 (415) 890-4321',
    company: 'LuxeRetail Global',
    budget: '$8,000 - $15,000',
    timeline: '1 - 2 Months',
    projectTitle: 'Velour & Co — Luxury Multi-Vendor Fashion & Watch Store',
    projectCategory: 'E-Commerce',
    subject: 'Project Inquiry: Velour & Co — Luxury Multi-Vendor Fashion & Watch Store',
    message:
      'Hi Abu Kalam, we loved the Velour & Co e-commerce showcase. We want to build a similar multi-vendor luxury watch store with 3D inspection and Stripe Connect. Let us schedule a call this week!',
    status: 'New',
    read: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

async function seed() {
  try {
    console.log('Connecting to MongoDB Atlas for seeding...');
    const db = await getOrConnectDB();

    console.log(`Seeding ${hundredPlusProjects.length} realistic projects across 10 categories...`);
    await db.collection('projects').deleteMany({});
    const projResult = await db.collection('projects').insertMany(hundredPlusProjects);
    console.log(`✅ Seeded ${projResult.insertedCount} projects into MongoDB Atlas.`);

    console.log('Seeding skills...');
    await db.collection('skills').deleteMany({});
    const skillResult = await db.collection('skills').insertMany(initialSkills);
    console.log(`✅ Seeded ${skillResult.insertedCount} skills into MongoDB Atlas.`);

    const msgCount = await db.collection('messages').countDocuments();
    if (msgCount === 0) {
      await db.collection('messages').insertMany(initialMessages);
      console.log('✅ Seeded sample client inquiry into MongoDB Atlas.');
    }

    console.log('🎉 MongoDB Atlas 105-Project Seed completed successfully!');
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    await closeDB();
    process.exit(0);
  }
}

const isDirectRun =
  process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('src/seed/seed.js');

if (isDirectRun) {
  seed();
}
