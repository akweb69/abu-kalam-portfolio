// 105 Realistic Production Projects Across 10 Categories
// Using verified Open-Source Unsplash WebP CDN URLs (?auto=format&fit=crop&w=800&q=75&fm=webp)

const u = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=75&fm=webp`;

const RAW_PROJECTS = [
  // =========================================================================
  // 1. E-COMMERCE (14 Projects)
  // =========================================================================
  {
    title: 'Velour & Co — Luxury Multi-Vendor Fashion & Watch Store',
    category: 'E-Commerce',
    year: '2026',
    client: 'Velour Maison Paris',
    metrics: '+168% Checkout Conversion • 0.3s Load',
    description:
      'Flagship luxury fashion & bespoke timepiece multi-vendor e-commerce platform with interactive 3D product inspection, instant Stripe Connect split payouts, and AI lookbook styling.',
    tags: ['React 18', 'Three.js', 'Node.js', 'MongoDB Native', 'Stripe Connect'],
    imageUrl: u('1441986300917-64674bd600d8'),
    featured: true,
  },
  {
    title: 'ElectroSphere — Next-Gen Consumer Electronics MegaMart',
    category: 'E-Commerce',
    year: '2026',
    client: 'ElectroSphere Retail Group',
    metrics: '85,000+ Daily SKUs • 99.98% Uptime',
    description:
      'High-speed electronics superstore with side-by-side spec comparison matrices, live flash-sale countdown queues, EMI financing calculator, and instant warranty registration.',
    tags: ['React', 'Vite', 'Express', 'MongoDB Native', 'Redis'],
    imageUrl: u('1498049794561-7780e7231661'),
    featured: true,
  },
  {
    title: 'Verdant Basket — 15-Minute Organic Grocery & Farm Delivery',
    category: 'E-Commerce',
    year: '2026',
    client: 'Verdant Foods Co.',
    metrics: '18-Min Avg Delivery • +92% Repeat Orders',
    description:
      'Hyper-local grocery e-commerce web app featuring dark-store geofencing, live rider GPS map tracking, recurring weekly produce boxes, and dynamic freshness discounts.',
    tags: ['MERN Stack', 'MongoDB Native', 'WebSockets', 'Tailwind CSS', 'Stripe'],
    imageUrl: u('1542838132-92c53300491e'),
    featured: false,
  },
  {
    title: 'KicksVault — Limited-Edition Sneaker Drop & Authentication Store',
    category: 'E-Commerce',
    year: '2026',
    client: 'KicksVault NYC',
    metrics: '50K Concurrent Raffle Users • 3D View',
    description:
      'Bot-protected sneaker release platform with interactive 360° 3D shoe rotation, live bid/ask stock-market style pricing, and NFC authenticity verification.',
    tags: ['Three.js', 'React 18', 'Node.js', 'MongoDB Native', 'GSAP'],
    imageUrl: u('1552346154-21d32810aba3'),
    featured: true,
  },
  {
    title: 'Lumina Gems — Bespoke 3D Diamond & Fine Jewelry Customizer',
    category: 'E-Commerce',
    year: '2025',
    client: 'Lumina Diamond Atelier',
    metrics: '+210% Custom Ring Orders • $4,200 AOV',
    description:
      'Luxury jewelry storefront allowing buyers to customize ring settings, metal carats, and GIA-certified diamonds in real-time 3D with custom engraving previews.',
    tags: ['Three.js', 'WebGL', 'React', 'MongoDB Native', 'Stripe'],
    imageUrl: u('1515562141207-7a88fb7ce338'),
    featured: false,
  },
  {
    title: 'Nordic Living — AR/3D Minimalist Furniture & Interior Store',
    category: 'E-Commerce',
    year: '2025',
    client: 'Nordic Home Copenhagen',
    metrics: '-44% Return Rate • +135% Engagement',
    description:
      'Scandinavian furniture e-commerce store with interactive room planner, fabric swatch customizer, and modular sofa builder with instant shipping volume calculation.',
    tags: ['React 18', 'Three.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    imageUrl: u('1555041469-a586c61ea9bc'),
    featured: false,
  },
  {
    title: 'Apex AutoParts — VIN-Matched Performance Car Parts Catalog',
    category: 'E-Commerce',
    year: '2025',
    client: 'Apex Motorsport Supply',
    metrics: '1.4M+ Fitment Records • 0.18s Search',
    description:
      'Automotive e-commerce powerhouse featuring instant vehicle Year/Make/Model/VIN fitment guarantee, schematic exploded diagrams, and wholesale mechanic accounts.',
    tags: ['MERN Stack', 'MongoDB Native', 'Elastic Search', 'Tailwind CSS'],
    imageUrl: u('1492144534655-ae79c964c9d7'),
    featured: false,
  },
  {
    title: 'GlowBotanica — Clean Cosmetics & Custom Shade Finder Store',
    category: 'E-Commerce',
    year: '2026',
    client: 'GlowBotanica Labs',
    metrics: '+154% Quiz-to-Cart Rate • 4.9★ UX',
    description:
      'Direct-to-consumer cosmetics platform with an interactive camera/quiz shade matcher, bundle builder, loyalty rewards points vault, and subscription auto-replenishment.',
    tags: ['React', 'GSAP', 'Node.js', 'MongoDB Native', 'Stripe'],
    imageUrl: u('1596462502278-27bfdc403348'),
    featured: false,
  },
  {
    title: 'TradeHub B2B — Global Wholesale & Bulk Manufacturing Marketplace',
    category: 'E-Commerce',
    year: '2025',
    client: 'TradeHub International',
    metrics: '$18M+ B2B GMV • Tiered MOQ Pricing',
    description:
      'B2B wholesale e-commerce portal supporting tiered MOQ pricing, RFQ quote negotiation chat, letter-of-credit invoicing, and container freight estimation.',
    tags: ['React 18', 'Express', 'MongoDB Native', 'WebSockets', 'Tailwind'],
    imageUrl: u('1586528116311-ad8dd3c8310d'),
    featured: false,
  },
  {
    title: 'BrewCraft — Specialty Coffee Roastery & Subscription Box Store',
    category: 'E-Commerce',
    year: '2025',
    client: 'BrewCraft Roasters',
    metrics: '12,000+ Monthly Subscribers • +88% Retention',
    description:
      'Interactive coffee subscription platform with grind-size selector, flavor-note radar charts, roast-date batch tracking, and flexible skip/pause subscriber portal.',
    tags: ['React', 'Vite', 'Node.js', 'MongoDB Native', 'Stripe Billing'],
    imageUrl: u('1495474472287-4d71bcdd2085'),
    featured: false,
  },
  {
    title: 'PetPals Direct — Smart Pet Nutrition & Vet Pharmacy Store',
    category: 'E-Commerce',
    year: '2025',
    client: 'PetPals Care Ltd.',
    metrics: '+125% Auto-Ship Signups • 60K Pet Profiles',
    description:
      'Personalized pet e-commerce store where owners create pet breed/age/weight profiles to receive tailored kibble portion plans and prescription vet approval workflows.',
    tags: ['MERN Stack', 'MongoDB Native', 'Tailwind CSS', 'Stripe'],
    imageUrl: u('1583337130417-3346a1be7dee'),
    featured: false,
  },
  {
    title: 'SoundWave Pro — Studio Musical Instruments & Audio Gear Shop',
    category: 'E-Commerce',
    year: '2025',
    client: 'SoundWave Audio',
    metrics: '+110% Gear Bundle Sales • Live Audio Samples',
    description:
      'Pro-audio e-commerce storefront featuring interactive pedalboard & studio rack builders, lossless audio sample previews on product cards, and trade-in valuation.',
    tags: ['React 18', 'WebAudio API', 'Node.js', 'MongoDB Native'],
    imageUrl: u('1511671782779-c97d3d27a1d4'),
    featured: false,
  },
  {
    title: 'BookHaven — Independent Digital & Print Bookstore Ecosystem',
    category: 'E-Commerce',
    year: '2025',
    client: 'BookHaven Publishing',
    metrics: '250K+ Titles Indexed • Instant Chapter Preview',
    description:
      'Modern bookstore with in-browser flipbook chapter previews, audiobook sample player, curated reading lists, and instant EPUB/PDF watermarked delivery.',
    tags: ['React', 'Node.js', 'MongoDB Native', 'Tailwind CSS'],
    imageUrl: u('1507842217343-583bb7270b66'),
    featured: false,
  },
  {
    title: 'FitGear Athletics — Custom Team Sportswear & Kit Configurator',
    category: 'E-Commerce',
    year: '2026',
    client: 'FitGear Sportswear',
    metrics: '3,400+ Club Orders • 3D Jersey Builder',
    description:
      'Athletic apparel store featuring a real-time 3D jersey & kit customizer where sports clubs upload logos, assign player names/numbers, and place bulk team orders.',
    tags: ['Three.js', 'React 18', 'Node.js', 'MongoDB Native', 'Stripe'],
    imageUrl: u('1517836357463-d25dfeac3438'),
    featured: false,
  },

  // =========================================================================
  // 2. SAAS PLATFORMS (14 Projects)
  // =========================================================================
  {
    title: 'NexusFlow AI — Enterprise Workflow Automation & BI SaaS',
    category: 'SaaS',
    year: '2026',
    client: 'NexusCloud Technologies',
    metrics: '42,000+ Active Teams • 99.99% Uptime SLA',
    description:
      'Multi-tenant B2B SaaS platform combining visual drag-and-drop workflow automation, predictive revenue intelligence, and real-time collaborative workspaces with RBAC.',
    tags: ['MERN Stack', 'MongoDB Native', 'WebSockets', 'Tailwind CSS', 'Stripe SaaS'],
    imageUrl: u('1551288049-bebda4e38f71'),
    featured: true,
  },
  {
    title: 'PulseCRM — AI-Driven Sales Pipeline & Lead Scoring Cloud',
    category: 'SaaS',
    year: '2026',
    client: 'PulseRevenue Corp',
    metrics: '+48% Deal Velocity • 1.8M Deals Tracked',
    description:
      'Next-gen B2B sales CRM with Kanban deal boards, automated email sequence tracking, AI call sentiment summaries, and native MongoDB real-time revenue forecasting.',
    tags: ['React 18', 'Node.js', 'MongoDB Native', 'WebSockets', 'Tailwind'],
    imageUrl: u('1460925895917-afdab827c52f'),
    featured: true,
  },
  {
    title: 'PeopleCore HR — Global Payroll, Attendance & Talent OS',
    category: 'SaaS',
    year: '2026',
    client: 'PeopleCore Enterprise',
    metrics: '120K+ Employees Managed • 1-Click Payroll',
    description:
      'All-in-one HRIS and payroll SaaS featuring org-chart visualizers, automated tax/payslip generation, PTO leave approval workflows, and 360° performance reviews.',
    tags: ['React', 'Express', 'MongoDB Native', 'PDFKit', 'Tailwind CSS'],
    imageUrl: u('1521737604893-d14cc237f11d'),
    featured: false,
  },
  {
    title: 'SprintBoard — Agile Engineering Project & Issue Tracker SaaS',
    category: 'SaaS',
    year: '2025',
    client: 'SprintBoard DevTools',
    metrics: 'Sub-20ms Keyboard UX • GitHub Sync',
    description:
      'Keyboard-first software project management SaaS with real-time sprint burndown charts, GitHub PR auto-linking, roadmaps, and multiplayer issue editing.',
    tags: ['React 18', 'WebSockets', 'MongoDB Native', 'Node.js', 'Tailwind'],
    imageUrl: u('1531403009284-440f080d1e12'),
    featured: false,
  },
  {
    title: 'OmniDesk — Multi-Channel Customer Support & AI Helpdesk SaaS',
    category: 'SaaS',
    year: '2026',
    client: 'OmniDesk CX Solutions',
    metrics: '-64% First Response Time • Live Chat SDK',
    description:
      'Unified customer support inbox consolidating Live Chat, Email, WhatsApp, and Instagram DMs with AI auto-drafted replies, SLA timers, and public knowledge base hosting.',
    tags: ['MERN Stack', 'WebSockets', 'MongoDB Native', 'OpenAI API'],
    imageUrl: u('1553877522-43269d4ea984'),
    featured: false,
  },
  {
    title: 'SocialPulse — Multi-Platform Content Scheduler & Analytics SaaS',
    category: 'SaaS',
    year: '2025',
    client: 'SocialPulse Media',
    metrics: '3.2M+ Scheduled Posts • Visual Calendar',
    description:
      'Social media management SaaS for agencies featuring drag-and-drop content calendars, client approval links, AI caption generation, and cross-channel engagement analytics.',
    tags: ['React', 'Node.js', 'MongoDB Native', 'Cron Queues', 'Tailwind'],
    imageUrl: u('1611162617474-5b21e879e113'),
    featured: false,
  },
  {
    title: 'MetricLens — Privacy-First Web & Product Analytics SaaS',
    category: 'SaaS',
    year: '2025',
    client: 'MetricLens IO',
    metrics: '2.1KB Tracking Script • 100M+ Events/Mo',
    description:
      'Cookie-free web analytics SaaS delivering real-time visitor globes, conversion funnel drop-off heatmaps, UTM attribution, and custom event telemetry.',
    tags: ['React 18', 'Three.js', 'Node.js', 'MongoDB TimeSeries'],
    imageUrl: u('1504868584819-f8e8b4b6d7e3'),
    featured: false,
  },
  {
    title: 'DocuSignet — LegalTech E-Signature & Contract Lifecycle SaaS',
    category: 'SaaS',
    year: '2025',
    client: 'DocuSignet Legal',
    metrics: 'Cryptographic Audit Trail • 99.9% Legal Compliance',
    description:
      'Secure document e-signature and contract templating SaaS with drag-and-drop signature fields, multi-party signing order, SHA-256 tamper-proof certificates, and reminders.',
    tags: ['React', 'Node.js', 'MongoDB Native', 'Canvas API', 'Stripe'],
    imageUrl: u('1450101499163-c8848c66ca85'),
    featured: false,
  },
  {
    title: 'CloudMonitor — Uptime Status Pages & Incident Alerting SaaS',
    category: 'SaaS',
    year: '2025',
    client: 'CloudMonitor SRE',
    metrics: '30-Second Global Pings • Branded Status Pages',
    description:
      'Infrastructure monitoring SaaS that pings APIs/websites from 18 global regions, dispatches instant Slack/SMS Pager alerts, and hosts custom-domain public status pages.',
    tags: ['MERN Stack', 'MongoDB Native', 'WebSockets', 'Tailwind CSS'],
    imageUrl: u('1558494949-ef010cbdcc31'),
    featured: false,
  },
  {
    title: 'FormCraft — Interactive Logic Forms & Survey Builder SaaS',
    category: 'SaaS',
    year: '2025',
    client: 'FormCraft Studio',
    metrics: '+74% Completion Rate • Conditional Branching',
    description:
      'Conversational form and survey builder with visual branching logic flowcharts, embedded payment collection, webhook integrations, and real-time response analytics.',
    tags: ['React 18', 'GSAP', 'Node.js', 'MongoDB Native', 'Stripe'],
    imageUrl: u('1517245386807-bb43f82c33c4'),
    featured: false,
  },
  {
    title: 'MailForge — Drag-and-Drop Email Marketing & Automation SaaS',
    category: 'SaaS',
    year: '2025',
    client: 'MailForge Growth',
    metrics: '99.4% Deliverability • Visual Journey Builder',
    description:
      'Email marketing automation platform with a responsive MJML visual block editor, audience segmentation filters, A/B subject testing, and click-map analytics.',
    tags: ['React', 'Node.js', 'MongoDB Native', 'AWS SES', 'Tailwind'],
    imageUrl: u('1563986768609-322da13575f3'),
    featured: false,
  },
  {
    title: 'Appointly — Team Calendar Scheduling & Booking SaaS',
    category: 'SaaS',
    year: '2025',
    client: 'Appointly Inc.',
    metrics: '850K+ Meetings Booked • Google/Zoom Sync',
    description:
      'Automated scheduling SaaS featuring round-robin sales team routing, timezone auto-detection, paid consultation Stripe checkout, and instant Zoom/Meet link generation.',
    tags: ['MERN Stack', 'MongoDB Native', 'Calendar API', 'Stripe'],
    imageUrl: u('1506784983877-45594efa4cbe'),
    featured: false,
  },
  {
    title: 'FeedbackLoop — Public Product Roadmap & Feature Voting SaaS',
    category: 'SaaS',
    year: '2025',
    client: 'FeedbackLoop HQ',
    metrics: '1,200+ SaaS Teams • Embeddable Changelog Widget',
    description:
      'Customer feedback portal where users upvote feature requests, view live Kanban product roadmaps, and receive in-app changelog release notifications.',
    tags: ['React 18', 'Node.js', 'MongoDB Native', 'Tailwind CSS'],
    imageUrl: u('1552664730-d307ca884978'),
    featured: false,
  },
  {
    title: 'FleetOps — Commercial Vehicle Telemetry & Fuel Management SaaS',
    category: 'SaaS',
    year: '2026',
    client: 'FleetOps Mobility',
    metrics: '-22% Fuel Costs • Live GPS Route Replay',
    description:
      'B2B fleet management SaaS tracking vehicle GPS locations, driver safety scores, preventative maintenance schedules, and fuel card expense anomalies.',
    tags: ['React', 'WebSockets', 'MongoDB Native', 'Mapbox GL', 'Node.js'],
    imageUrl: u('1519003722824-194d4455a60c'),
    featured: false,
  },

  // =========================================================================
  // 3. LANDING PAGES (12 Projects)
  // =========================================================================
  {
    title: 'Aether Pro — 3D Spatial Audio Hardware Launch Page',
    category: 'Landing Page',
    year: '2026',
    client: 'Aether Acoustics Lab',
    metrics: '99.8 Lighthouse Score • 34% Waitlist Conversion',
    description:
      'Scroll-choreographed hardware launch landing page where visitors deconstruct a spatial audio headset in real-time 3D while scrolling through acoustic engineering chapters.',
    tags: ['Three.js', 'GSAP ScrollTrigger', 'Lenis', 'React', 'Tailwind CSS'],
    imageUrl: u('1505740420928-5e560c06d30e'),
    featured: true,
  },
  {
    title: 'Solis GT — Electric Hypercar 3D Configurator & Reveal Page',
    category: 'Landing Page',
    year: '2026',
    client: 'Solis Motors Europe',
    metrics: '14,500+ VIP Reservations • 60 FPS WebGL',
    description:
      'Cinematic automotive reveal experience with real-time paint shader switching, aerodynamic wind-tunnel particle visualization, and 0-60 mph telemetry scroll tracks.',
    tags: ['Three.js', 'GSAP', 'React 18', 'Lenis', 'Tailwind CSS'],
    imageUrl: u('1503376780353-7e6692767b70'),
    featured: true,
  },
  {
    title: 'Synthetix AI — Next-Gen Foundation Model Launch & Waitlist',
    category: 'Landing Page',
    year: '2026',
    client: 'Synthetix Research',
    metrics: '280,000+ Waitlist Signups in 72 Hours',
    description:
      'Futuristic AI startup landing page featuring interactive neural particle fields, live token-speed benchmark comparisons, and a viral referral leaderboard.',
    tags: ['Three.js', 'GSAP', 'React', 'MongoDB Native', 'Tailwind'],
    imageUrl: u('1620712943543-bcc4688e7485'),
    featured: false,
  },
  {
    title: 'Chronos Titanium — Swiss Smart-Chronograph Product Showcase',
    category: 'Landing Page',
    year: '2026',
    client: 'Chronos Geneva',
    metrics: '+195% Pre-Order Conversion • Luxury Editorial',
    description:
      'Ultra-minimal luxury watch landing page with macro lighting transitions, sapphire crystal reflections, and scroll-pinned mechanical movement breakdowns.',
    tags: ['GSAP ScrollTrigger', 'Lenis', 'React 18', 'Tailwind CSS'],
    imageUrl: u('1523275335684-37898b6baf30'),
    featured: false,
  },
  {
    title: 'Veloce Carbon — Aero Road Bike 3D Interactive Microsite',
    category: 'Landing Page',
    year: '2025',
    client: 'Veloce Cycling Italy',
    metrics: 'Awwwards-Style Motion • 4.2m Avg Time on Page',
    description:
      'High-velocity sports product landing page with frame-by-frame carbon weave zoom, geometry calculator, and dealer test-ride booking funnel.',
    tags: ['Three.js', 'GSAP', 'React', 'Vite', 'Tailwind CSS'],
    imageUrl: u('1485965120184-e220f721d03e'),
    featured: false,
  },
  {
    title: 'Zenith Metal Card — Private Wealth & Neobank Launch Funnel',
    category: 'Landing Page',
    year: '2026',
    client: 'Zenith Financial',
    metrics: '41% Landing-to-KYC Conversion Rate',
    description:
      'Interactive fintech launch page featuring a cursor-tilting brushed-titanium 3D credit card, interactive cashback reward sliders, and instant tier comparison.',
    tags: ['Three.js', 'React 18', 'GSAP', 'Tailwind CSS'],
    imageUrl: u('1563013544-824ae1b704d3'),
    featured: false,
  },
  {
    title: 'Kinetix Studio — Creative Production Agency Showreel Site',
    category: 'Landing Page',
    year: '2025',
    client: 'Kinetix London',
    metrics: '+310% Inbound Enterprise Leads',
    description:
      'Bold agency portfolio landing page with magnetic cursor interactions, WebGL liquid image distortion, full-screen video showreels, and interactive project estimator.',
    tags: ['GSAP', 'Three.js Shaders', 'Lenis', 'React', 'Tailwind'],
    imageUrl: u('1558655146-d09347e92766'),
    featured: false,
  },
  {
    title: 'AeroDrone X1 — Autonomous 8K Cinema Drone Product Page',
    category: 'Landing Page',
    year: '2025',
    client: 'AeroRobotics Inc.',
    metrics: '$1.9M Launch Week Pre-Orders',
    description:
      'Immersive hardware landing page showcasing obstacle-avoidance lidar cones in 3D, interactive raw 8K footage comparison sliders, and flight-time calculators.',
    tags: ['Three.js', 'GSAP ScrollTrigger', 'React 18', 'Tailwind CSS'],
    imageUrl: u('1508614589041-895b88991e3e'),
    featured: false,
  },
  {
    title: 'BioLume — Longevity & Biotech Supplement Conversion Page',
    category: 'Landing Page',
    year: '2025',
    client: 'BioLume Health Sciences',
    metrics: '6.8% Cold Traffic Conversion Rate',
    description:
      'Science-backed health landing page with 3D molecular cellular animations, clinical trial data visualizations, doctor endorsements, and subscription bundle selector.',
    tags: ['Three.js', 'React', 'GSAP', 'Tailwind CSS', 'Stripe'],
    imageUrl: u('1532187863486-abf9dbad1b69'),
    featured: false,
  },
  {
    title: 'NovaConf 2026 — Global Developer Summit & Ticketing Page',
    category: 'Landing Page',
    year: '2026',
    client: 'Nova Developer Foundation',
    metrics: '15,000 Tickets Sold Out • 3D Badge Generator',
    description:
      'High-energy tech conference landing page where attendees generate custom 3D holographic speaker/attendee badges to share on X/LinkedIn with instant Stripe ticket checkout.',
    tags: ['Three.js', 'React 18', 'GSAP', 'Node.js', 'Stripe'],
    imageUrl: u('1540575467063-178a50c2df87'),
    featured: false,
  },
  {
    title: 'Oculus Vision — Spatial Computing & AR Glasses Teaser Site',
    category: 'Landing Page',
    year: '2026',
    client: 'Visionary Optics',
    metrics: '99/100 Performance • Spatial UI Demo',
    description:
      'Futuristic AR eyewear landing page simulating pass-through spatial windows right inside the browser viewport with eye-tracking cursor simulations.',
    tags: ['Three.js', 'GSAP', 'Lenis', 'React', 'Tailwind CSS'],
    imageUrl: u('1592478411213-6153e4ebc07d'),
    featured: false,
  },
  {
    title: 'PulseAudio — Lossless Hi-Fi Smart Speaker Launch Funnel',
    category: 'Landing Page',
    year: '2025',
    client: 'PulseAudio Berlin',
    metrics: '+145% Direct Pre-Sales • Acoustic Visualizer',
    description:
      'Sleek industrial-design product page with real-time soundwave shaders reacting to sample tracks and room-size acoustic calibration preview.',
    tags: ['WebAudio API', 'Three.js', 'GSAP', 'React', 'Tailwind'],
    imageUrl: u('1545454675-3531b543be5d'),
    featured: false,
  },

  // =========================================================================
  // 4. DROPSHIPPING STORES & ENGINES (10 Projects)
  // =========================================================================
  {
    title: 'DropPulse Global — Automated Multi-Supplier Dropshipping Engine',
    category: 'Dropshipping',
    year: '2026',
    client: 'DropPulse Commerce Network',
    metrics: '1.2M+ Orders Fulfilled • 4.6x Average ROAS',
    description:
      'All-in-one automated dropshipping storefront and command center with 1-click AliExpress/CJ product import, automated warehouse routing, and live TikTok/Meta ROAS tracking.',
    tags: ['Node.js', 'React', 'MongoDB Native', 'Supplier API', 'Stripe'],
    imageUrl: u('1566576912321-d58ddd7a6088'),
    featured: true,
  },
  {
    title: 'AuraSkin — High-Converting DTC Beauty & Skincare Dropship Store',
    category: 'Dropshipping',
    year: '2025',
    client: 'AuraBotanics Direct',
    metrics: '4.8x Return on Ad Spend • +62% AOV',
    description:
      'Direct-to-consumer skincare dropshipping brand featuring an interactive 60-second skin quiz funnel, tiered free-gift slide-out cart, and private-label automated dispatch.',
    tags: ['React', 'Tailwind CSS', 'GSAP', 'Node.js', 'MongoDB Native'],
    imageUrl: u('1522335789203-aabd1fc54bc9'),
    featured: false,
  },
  {
    title: 'LumiHome — Viral Smart LED & Ambient Lighting Dropship Store',
    category: 'Dropshipping',
    year: '2026',
    client: 'LumiHome Decor',
    metrics: '$140K/Mo TikTok Ad Scale • 5.2% Conv Rate',
    description:
      'Mobile-first viral gadget store featuring interactive room color-mood previewers, quantity-break bundle discounts (Buy 2 Save 20%), and 1-click post-purchase upsells.',
    tags: ['React 18', 'Vite', 'Node.js', 'MongoDB Native', 'Stripe'],
    imageUrl: u('1513506003901-1e6a229e2d15'),
    featured: false,
  },
  {
    title: 'PawComfort — Orthopedic Pet Bed & Accessories Dropship Funnel',
    category: 'Dropshipping',
    year: '2025',
    client: 'PawComfort Global',
    metrics: '+84% Bundle Take-Rate • Automated Tracking',
    description:
      'High-trust pet niche dropshipping store with size-calculator breed guides, UGC video review carousels, branded order tracking portal, and automated US/EU warehouse routing.',
    tags: ['MERN Stack', 'MongoDB Native', 'Tailwind CSS', 'Stripe'],
    imageUrl: u('1541599540903-216a46ca1dc0'),
    featured: false,
  },
  {
    title: 'PosturePro — Ergonomic Home Office & Wellness Dropship Brand',
    category: 'Dropshipping',
    year: '2025',
    client: 'PosturePro Wellness',
    metrics: '3.9x Meta ROAS • $94 Average Order Value',
    description:
      'Single-product and curated upsell funnel engineered for cold social traffic with before/after interactive sliders, chiropractor trust badges, and express checkout.',
    tags: ['React', 'GSAP', 'Node.js', 'MongoDB Native', 'Tailwind'],
    imageUrl: u('1593642632823-8f785ba67e45'),
    featured: false,
  },
  {
    title: 'ChefEdge — Japanese Damascus Kitchen Knife Dropship Store',
    category: 'Dropshipping',
    year: '2025',
    client: 'ChefEdge Culinary',
    metrics: '+175% Holiday Q4 Revenue • Custom Set Builder',
    description:
      'Premium culinary dropshipping store featuring an interactive knife-block set builder, custom blade engraving upsell, and automated gift-packaging fulfillment.',
    tags: ['React 18', 'Node.js', 'MongoDB Native', 'Stripe', 'Tailwind'],
    imageUrl: u('1556910103-1c02745aae4d'),
    featured: false,
  },
  {
    title: 'TrendVault — AI Winning-Product Spy & 1-Click Store Importer',
    category: 'Dropshipping',
    year: '2026',
    client: 'TrendVault Ecom',
    metrics: '50,000+ Tracked Ad Creatives • Margin Calculator',
    description:
      'Dropshipping intelligence platform that indexes high-performing social ads, calculates supplier shipping margins, and exports ready-to-sell product pages in one click.',
    tags: ['MERN Stack', 'MongoDB Native', 'Tailwind CSS', 'Rest API'],
    imageUrl: u('1551288049-bebda4e38f71'),
    featured: false,
  },
  {
    title: 'NomadPack — Anti-Theft Travel Gear & Tech Backpack Store',
    category: 'Dropshipping',
    year: '2025',
    client: 'NomadPack Gear',
    metrics: '4.4x ROAS • Interactive Compartment Hotspot View',
    description:
      'Travel niche dropshipping store with interactive image hotspots highlighting hidden pockets/USB ports, multi-currency geo-IP pricing, and bundle cross-sells.',
    tags: ['React', 'GSAP', 'Node.js', 'MongoDB Native', 'Stripe'],
    imageUrl: u('1553062407-98eeb64c6a62'),
    featured: false,
  },
  {
    title: 'HydroGlow — Smart Hydration Bottle & Fitness Funnel Store',
    category: 'Dropshipping',
    year: '2025',
    client: 'HydroGlow Active',
    metrics: '6.1% Mobile Checkout Conversion',
    description:
      'Ultra-fast mobile dropshipping funnel with color-swatch instant switching, hydration goal calculator, sticky mobile Add-to-Cart bar, and Apple Pay express checkout.',
    tags: ['React 18', 'Vite', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    imageUrl: u('1523362628745-0c100150b504'),
    featured: false,
  },
  {
    title: 'BabyBliss — Eco-Friendly Nursery & Smart Monitor Dropship Hub',
    category: 'Dropshipping',
    year: '2025',
    client: 'BabyBliss Family',
    metrics: '+95% Customer LTV • Gift Registry Funnel',
    description:
      'High-converting baby & parenting store featuring interactive baby registry creation, safety certification badges, and automated supplier stock-level protection.',
    tags: ['MERN Stack', 'MongoDB Native', 'Tailwind CSS', 'Stripe'],
    imageUrl: u('1515488042361-ee00e0ddd4e4'),
    featured: false,
  },

  // =========================================================================
  // 5. GAMING & ESPORTS PLATFORMS (10 Projects)
  // =========================================================================
  {
    title: 'Valkyrie Arena — WebGL Esports & Live Tournament Hub',
    category: 'Gaming',
    year: '2026',
    client: 'Valkyrie Interactive Studios',
    metrics: '85,000+ Concurrent Players • 12ms Matchmaking',
    description:
      'Competitive gaming portal and WebGL 3D armory featuring live tournament bracket progression, interactive 3D character skin inspection, clan management, and prize pool escrow.',
    tags: ['Three.js', 'WebSockets', 'React 18', 'Node.js', 'MongoDB Native'],
    imageUrl: u('1542751371-adc38448a05e'),
    featured: true,
  },
  {
    title: 'CyberForge 2099 — Interactive 3D Mech Armory & Game Store',
    category: 'Gaming',
    year: '2026',
    client: 'CyberForge Entertainment',
    metrics: '500K+ Pre-Orders • 60 FPS WebGL Shaders',
    description:
      'AAA sci-fi game universe portal featuring real-time 3D mech loadout customization, interactive faction map control, lore codex, and instant collector’s edition key vault.',
    tags: ['Three.js', 'GSAP', 'React 18', 'MongoDB Native', 'Stripe'],
    imageUrl: u('1538481199705-c710c4e965fc'),
    featured: true,
  },
  {
    title: 'SkinVault CS — 3D Weapon Skin Float Inspector & P2P Market',
    category: 'Gaming',
    year: '2026',
    client: 'SkinVault Exchange',
    metrics: '$4.2M Monthly Skin Volume • 3D Pattern Viewer',
    description:
      'In-browser 3D weapon skin marketplace where players inspect exact wear float values, sticker placements, and pattern seeds in Three.js with instant escrow trades.',
    tags: ['Three.js', 'React', 'Node.js', 'MongoDB Native', 'WebSockets'],
    imageUrl: u('1511512578047-dfb367046420'),
    featured: false,
  },
  {
    title: 'ApexGrid — Sim-Racing Telemetry & League Championship Portal',
    category: 'Gaming',
    year: '2025',
    client: 'ApexGrid Motorsport Esports',
    metrics: '18,000+ Sim Racers • Live Lap Telemetry',
    description:
      'Motorsport esports platform tracking lap-by-lap throttle/brake telemetry traces, steward incident reporting, constructor championship standings, and Elo driver ratings.',
    tags: ['React 18', 'Canvas API', 'WebSockets', 'MongoDB Native'],
    imageUrl: u('1547394765-185e1e68f34e'),
    featured: false,
  },
  {
    title: 'NexusGuild — MMORPG Raid Planner, DKP & Guild Management OS',
    category: 'Gaming',
    year: '2025',
    client: 'NexusGaming Network',
    metrics: '9,500+ Active Guilds • Discord Bot Sync',
    description:
      'Complete guild operating system featuring interactive 40-player raid roster builders, loot distribution ledgers, boss strategy map drawing boards, and Discord webhook sync.',
    tags: ['MERN Stack', 'MongoDB Native', 'Discord API', 'Tailwind CSS'],
    imageUrl: u('1552820728-8b83bb6b773f'),
    featured: false,
  },
  {
    title: 'CloudPlay X — Low-Latency Browser Game Streaming Portal',
    category: 'Gaming',
    year: '2026',
    client: 'CloudPlay Infrastructure',
    metrics: 'Sub-18ms WebRTC Input • Instant Play',
    description:
      'Cloud gaming web client with gamepad controller vibration support, friends party voice rooms, instant clip recording, and regional GPU server ping selector.',
    tags: ['WebRTC', 'React 18', 'Node.js', 'MongoDB Native', 'Tailwind'],
    imageUrl: u('1593305841991-05c297ba4575'),
    featured: false,
  },
  {
    title: 'ProCoach GG — 1-on-1 Esports Coaching & VOD Review Platform',
    category: 'Gaming',
    year: '2025',
    client: 'ProCoach Esports',
    metrics: '45,000+ Coaching Hours • Synced VOD Drawing',
    description:
      'Esports coaching marketplace featuring synchronized multiplayer video VOD review with telestrator drawing tools, rank progression tracking, and coach booking calendars.',
    tags: ['React', 'WebSockets', 'Canvas API', 'MongoDB Native', 'Stripe'],
    imageUrl: u('1560253023-3ec5d502959f'),
    featured: false,
  },
  {
    title: 'LootCrate 3D — Gamified Mystery Box & Digital Collectibles Hub',
    category: 'Gaming',
    year: '2025',
    client: 'LootVerse Studios',
    metrics: '60 FPS 3D Unbox Animation • Provably Fair',
    description:
      'Interactive 3D mystery crate unboxing experience with physics-driven particle explosions, provably fair cryptographic seed verification, and instant inventory trade-ups.',
    tags: ['Three.js', 'GSAP', 'React 18', 'Node.js', 'MongoDB Native'],
    imageUrl: u('1612287230202-1ff1d85d1bdf'),
    featured: false,
  },
  {
    title: 'IndieForge — Game Jam Hosting & Browser Playable Showcase',
    category: 'Gaming',
    year: '2025',
    client: 'IndieForge Community',
    metrics: '120,000+ Indie Submissions • WASM/WebGL Runner',
    description:
      'Community game jam platform hosting playable HTML5/WebGL/WASM builds directly in the browser with peer rating rubrics, devlog feeds, and creator tip jars.',
    tags: ['React', 'Node.js', 'MongoDB Native', 'Tailwind CSS'],
    imageUrl: u('1550745165-9bc0b252726f'),
    featured: false,
  },
  {
    title: 'StatTrack FPS — Real-Time Match Analytics & Aim Heatmap Portal',
    category: 'Gaming',
    year: '2025',
    client: 'StatTrack Analytics',
    metrics: '14M+ Matches Indexed • 2D/3D Map Heatmaps',
    description:
      'Competitive shooter analytics portal rendering player positioning heatmaps, headshot accuracy trends, weapon economy efficiency, and squad synergy scores.',
    tags: ['React 18', 'Three.js', 'MongoDB Native', 'Express', 'Tailwind'],
    imageUrl: u('1542751110-97427bbecf20'),
    featured: false,
  },

  // =========================================================================
  // 6. COURSE SELLING & EDTECH LMS (10 Projects)
  // =========================================================================
  {
    title: 'MasterCraft Academy — Cohort-Based Course Selling LMS',
    category: 'Course Selling',
    year: '2026',
    client: 'MasterCraft EdTech Collective',
    metrics: '$2.4M+ Creator Sales • 94% Completion Rate',
    description:
      'Premium course selling and interactive learning management system (LMS) with adaptive HLS video streaming, in-browser coding sandboxes, cohort live rooms, and verifiable PDF certificates.',
    tags: ['MERN Stack', 'Video HLS', 'MongoDB Native', 'Stripe', 'Tailwind CSS'],
    imageUrl: u('1516321318423-f06f85e504b3'),
    featured: true,
  },
  {
    title: 'SkillForge Pro — Tech Bootcamp & Multi-Instructor Marketplace',
    category: 'Course Selling',
    year: '2026',
    client: 'SkillForge Global Education',
    metrics: '120,000+ Enrolled Learners • 4.9★ Rating',
    description:
      'Multi-instructor course marketplace and live bootcamp platform with 1-on-1 mentorship booking, interactive project peer-review, and automated Stripe Connect revenue splits.',
    tags: ['React 18', 'Express', 'MongoDB Native', 'Stripe Connect', 'Vite'],
    imageUrl: u('1522202176988-66273c2fd55f'),
    featured: true,
  },
  {
    title: 'CodeLab Interactive — Browser-Based Full-Stack Coding Academy',
    category: 'Course Selling',
    year: '2026',
    client: 'CodeLab IO',
    metrics: '850K+ Code Challenges Passed • Zero Setup IDE',
    description:
      'Interactive programming course platform with a split-screen code editor, automated unit-test grading, AI hint assistant, and gamified XP streak leaderboards.',
    tags: ['React 18', 'Monaco Editor', 'Node.js', 'MongoDB Native', 'Stripe'],
    imageUrl: u('1461749280684-dccba630e2f6'),
    featured: false,
  },
  {
    title: 'MedPrep Elite — 3D Anatomy & Medical Board Exam LMS',
    category: 'Course Selling',
    year: '2025',
    client: 'MedPrep Institute',
    metrics: '98.2% Board Pass Rate • 3D Organ Explorer',
    description:
      'Medical education platform combining timed USMLE/PLAB question banks, spaced-repetition flashcards, and an interactive Three.js 3D anatomical layer viewer.',
    tags: ['Three.js', 'React', 'Node.js', 'MongoDB Native', 'Tailwind CSS'],
    imageUrl: u('1576091160399-112ba8d25d1d'),
    featured: false,
  },
  {
    title: 'DesignMastery — UI/UX & 3D Motion Creator Course Funnel',
    category: 'Course Selling',
    year: '2026',
    client: 'DesignMastery Studio',
    metrics: '$680K Launch Cohort • High-Converting Funnel',
    description:
      'Creator course platform featuring interactive curriculum previews, student portfolio showcases, Figma/Blender source file vaults, and 3-part installment checkout.',
    tags: ['React 18', 'GSAP', 'MongoDB Native', 'Stripe', 'Tailwind CSS'],
    imageUrl: u('1501504905252-473c47e087f8'),
    featured: false,
  },
  {
    title: 'LinguaFlow AI — Live Tutor & AI Speech Pronunciation Academy',
    category: 'Course Selling',
    year: '2025',
    client: 'LinguaFlow Global',
    metrics: '65,000+ Active Students • Real-Time Phonetics',
    description:
      'Language learning marketplace pairing structured video courses with AI voice pronunciation scoring and 1-click live tutor session packages.',
    tags: ['MERN Stack', 'WebAudio API', 'MongoDB Native', 'Stripe'],
    imageUrl: u('1523240795612-9a054b0db644'),
    featured: false,
  },
  {
    title: 'FinAcademy — Quantitative Trading & Financial Modeling School',
    category: 'Course Selling',
    year: '2025',
    client: 'FinAcademy Partners',
    metrics: '$1.1M Annual Subscriptions • Live Trading Rooms',
    description:
      'Financial education LMS offering tiered membership access, downloadable Excel/Python modeling templates, live market analysis rooms, and verified alumni directory.',
    tags: ['React', 'Node.js', 'MongoDB Native', 'WebSockets', 'Stripe'],
    imageUrl: u('1590283603385-17ffb3a7f29f'),
    featured: false,
  },
  {
    title: 'SoundAcademy — Music Production & Mixing Masterclass Portal',
    category: 'Course Selling',
    year: '2025',
    client: 'SoundAcademy LA',
    metrics: '40,000+ Producers • Multi-Track Stem Player',
    description:
      'Audio engineering course platform with a custom in-browser multi-track stem mixer (mute/solo vocals, drums, synths while watching the instructor mix).',
    tags: ['React 18', 'WebAudio API', 'MongoDB Native', 'Node.js'],
    imageUrl: u('1598488035139-bdbb2231ce04'),
    featured: false,
  },
  {
    title: 'CorpLearn Enterprise — B2B Employee Compliance & Onboarding LMS',
    category: 'Course Selling',
    year: '2025',
    client: 'CorpLearn Solutions',
    metrics: '320+ Corporate Clients • SCORM & Audit Reports',
    description:
      'B2B corporate training LMS allowing companies to buy bulk seat licenses, assign mandatory compliance tracks, and export department completion certificates.',
    tags: ['MERN Stack', 'MongoDB Native', 'Tailwind CSS', 'PDFKit'],
    imageUrl: u('1542744173-8e7e53415bb0'),
    featured: false,
  },
  {
    title: 'CreatorVault — Digital E-Book, Course & Template Storefront',
    category: 'Course Selling',
    year: '2026',
    client: 'CreatorVault Network',
    metrics: '0% Platform Fee • Instant License Key Delivery',
    description:
      'All-in-one digital product and mini-course storefront for solo creators with 1-click upsells, affiliate link generation, and email broadcast automation.',
    tags: ['React', 'Vite', 'Node.js', 'MongoDB Native', 'Stripe'],
    imageUrl: u('1434030216411-0b793f4b4173'),
    featured: false,
  },

  // =========================================================================
  // 7. INVENTORY MANAGEMENT & ERP SYSTEMS (10 Projects)
  // =========================================================================
  {
    title: 'StockMatrix ERP — Multi-Warehouse Inventory & Barcode System',
    category: 'Inventory Management',
    year: '2026',
    client: 'Matrix Global Supply Chain',
    metrics: '99.99% Stock Accuracy • 350,000+ Active SKUs',
    description:
      'Enterprise warehouse and inventory management system (WMS/ERP) with mobile barcode/QR scanning, automated low-stock purchase order generation, and multi-location transfers.',
    tags: ['React', 'Node.js', 'MongoDB Native', 'Barcode API', 'Express'],
    imageUrl: u('1553413077-190dd305871c'),
    featured: true,
  },
  {
    title: 'OmniChain WMS — 3D Warehouse Heatmap & Fleet Control',
    category: 'Inventory Management',
    year: '2026',
    client: 'OmniChain Freight & Retail',
    metrics: '-38% Fulfillment Time • Real-Time 3D Aisle Map',
    description:
      'Next-generation warehouse management portal featuring a Three.js 3D interactive warehouse rack capacity heatmap, picker route optimization, and B2B wholesale ordering.',
    tags: ['Three.js', 'React', 'Node.js', 'MongoDB Native', 'Tailwind CSS'],
    imageUrl: u('1580674285054-bed31e145f59'),
    featured: true,
  },
  {
    title: 'PharmaTrack — Medical Pharmacy Batch, Lot & Expiry ERP',
    category: 'Inventory Management',
    year: '2025',
    client: 'PharmaTrack Healthcare',
    metrics: 'Zero Expired Dispensing • FEFO Auto-Routing',
    description:
      'Regulated pharmacy inventory system enforcing First-Expire-First-Out (FEFO) stock picking, automated 60-day expiry alerts, Narcotics ledger logs, and supplier recalls.',
    tags: ['MERN Stack', 'MongoDB Native', 'Barcode Scanner', 'Tailwind'],
    imageUrl: u('1584308666744-24d5c474f2ae'),
    featured: false,
  },
  {
    title: 'BistroPOS — Restaurant Kitchen Display & Ingredient Recipe Stock',
    category: 'Inventory Management',
    year: '2025',
    client: 'BistroGroup Hospitality',
    metrics: '-29% Food Waste • Real-Time Recipe Deduction',
    description:
      'Cloud restaurant POS and kitchen inventory system that automatically deducts raw gram/liter ingredients on every table order and triggers vendor restock orders.',
    tags: ['React 18', 'WebSockets', 'Node.js', 'MongoDB Native', 'Tailwind'],
    imageUrl: u('1555396273-367ea4eb4db5'),
    featured: false,
  },
  {
    title: 'RetailSync POS — Multi-Branch Apparel Stock & Omnichannel ERP',
    category: 'Inventory Management',
    year: '2025',
    client: 'RetailSync Fashion Group',
    metrics: '45 Retail Branches Synced in <200ms',
    description:
      'Omnichannel retail POS and inventory hub synchronizing physical store barcode checkouts with online e-commerce stock levels by size, color, and season matrix.',
    tags: ['React', 'Express', 'MongoDB Native', 'WebSockets', 'Stripe Terminal'],
    imageUrl: u('1556742049-0cfed4f6a45d'),
    featured: false,
  },
  {
    title: 'BuildMat ERP — Construction Materials & Heavy Equipment Yard Tracker',
    category: 'Inventory Management',
    year: '2025',
    client: 'BuildMat Civil Corp',
    metrics: '$42M Assets Tracked • Job-Site Check-In/Out',
    description:
      'Construction inventory and tool-crib management platform tracking heavy machinery maintenance hours, job-site material dispatches, and contractor QR sign-outs.',
    tags: ['MERN Stack', 'MongoDB Native', 'QR API', 'Tailwind CSS'],
    imageUrl: u('1504307651254-35680f356dfd'),
    featured: false,
  },
  {
    title: 'ColdChain IoT — Refrigerated Logistics & Warehouse Temp Monitor',
    category: 'Inventory Management',
    year: '2026',
    client: 'ColdChain BioLogistics',
    metrics: '24/7 IoT Sensor Stream • Instant Excursion Alerts',
    description:
      'Cold-storage warehouse management system pairing pallet inventory tracking with live IoT temperature/humidity telemetry and automated compliance reporting.',
    tags: ['React 18', 'WebSockets', 'MongoDB TimeSeries', 'Node.js'],
    imageUrl: u('1587293852726-70cdb56c2866'),
    featured: false,
  },
  {
    title: 'AutoSpares WMS — Dealership Service Bay & Parts Bin Ledger',
    category: 'Inventory Management',
    year: '2025',
    client: 'Metro Auto Dealerships',
    metrics: '+41% Service Bay Turnaround • OEM Cross-Ref',
    description:
      'Automotive service center inventory system linking mechanic work orders directly to parts bin reservations, core return tracking, and OEM supplier catalogs.',
    tags: ['React', 'Node.js', 'MongoDB Native', 'Tailwind CSS'],
    imageUrl: u('1486262715619-67b85e0b08d3'),
    featured: false,
  },
  {
    title: 'GemVault ERP — High-Security Jewelry RFID & Consignment Tracker',
    category: 'Inventory Management',
    year: '2025',
    client: 'GemVault Bullion & Jewelry',
    metrics: '100% Daily RFID Audit in 4 Minutes',
    description:
      'High-value jewelry inventory ledger supporting bulk RFID tray scanning, live gold/silver spot-price revaluation, memo consignment tracking, and vault audit logs.',
    tags: ['MERN Stack', 'MongoDB Native', 'RFID Bridge', 'Tailwind'],
    imageUrl: u('1605100804763-247f67b3557e'),
    featured: false,
  },
  {
    title: 'TexMill ERP — Apparel Factory Yarn, Dyeing & Garment Production',
    category: 'Inventory Management',
    year: '2026',
    client: 'TexMill Garments Export',
    metrics: '1.8M Garments/Mo Tracked • Cutting-to-Shipment',
    description:
      'End-to-end RMG textile manufacturing ERP tracking yarn lot inventory, fabric dyeing shrinkage, cutting bundle tickets, sewing line WIP, and export packing lists.',
    tags: ['React 18', 'Node.js', 'MongoDB Native', 'Express', 'Tailwind'],
    imageUrl: u('1558769132-cb1aea458c5e'),
    featured: false,
  },

  // =========================================================================
  // 8. REAL ESTATE, HOSPITALITY & BOOKING PLATFORMS (9 Projects)
  // =========================================================================
  {
    title: 'Skyline 3D — Interactive Real Estate Virtual Tour & CRM Portal',
    category: 'Real Estate & Booking',
    year: '2026',
    client: 'Skyline Luxury Properties',
    metrics: '+240% International Buyer Inquiries • 3D Dollhouse',
    description:
      'Luxury real estate marketplace featuring interactive Three.js 3D floorplan walkthroughs, dynamic sun-light time-of-day sliders, mortgage calculators, and private viewing booking.',
    tags: ['Three.js', 'React 18', 'Node.js', 'MongoDB Native', 'Tailwind'],
    imageUrl: u('1600596542815-ffad4c1539a9'),
    featured: true,
  },
  {
    title: 'AzureVillas — Boutique Resort & Private Villa Booking Engine',
    category: 'Real Estate & Booking',
    year: '2026',
    client: 'Azure Hospitality Group',
    metrics: '0% OTA Commission • +155% Direct Bookings',
    description:
      'Direct hotel and villa reservation platform with real-time seasonal availability calendars, concierge yacht/chef add-ons, split group payments, and iCal channel sync.',
    tags: ['MERN Stack', 'MongoDB Native', 'Stripe', 'GSAP', 'Tailwind'],
    imageUrl: u('1582719508461-905c673771fd'),
    featured: false,
  },
  {
    title: 'AeroJet Charter — Private Aviation Empty-Leg & Jet Booking App',
    category: 'Real Estate & Booking',
    year: '2026',
    client: 'AeroJet Executive',
    metrics: '$6.8M Charter Bookings • 3D Cabin Interior',
    description:
      'Executive aviation booking platform with interactive 3D cabin seating layouts, nautical-mile flight range rings, instant quote generation, and catering preferences.',
    tags: ['Three.js', 'React 18', 'Node.js', 'MongoDB Native', 'Tailwind'],
    imageUrl: u('1540962351504-03099e0a754b'),
    featured: false,
  },
  {
    title: 'MediBook Care — Multi-Specialty Clinic & Telemedicine Booking',
    category: 'Real Estate & Booking',
    year: '2025',
    client: 'MediBook Health Network',
    metrics: '90,000+ Monthly Appointments • SMS Reminders',
    description:
      'Healthcare patient portal with specialist slot booking, insurance verification, WebRTC video consultations, and digital prescription PDF downloads.',
    tags: ['React', 'WebRTC', 'Node.js', 'MongoDB Native', 'Stripe'],
    imageUrl: u('1519494026892-80bbd2d6fd0d'),
    featured: false,
  },
  {
    title: 'CoWork Space — Flexible Desk, Studio & Meeting Room Booking OS',
    category: 'Real Estate & Booking',
    year: '2025',
    client: 'CoWork Collective',
    metrics: '18 Locations • Interactive Floorplan Seat Picker',
    description:
      'Coworking space management web app where members pick exact desks or podcast studios on an interactive SVG/3D floorplan map and unlock doors via mobile passes.',
    tags: ['React 18', 'Node.js', 'MongoDB Native', 'Stripe Billing'],
    imageUrl: u('1497366216548-37526070297c'),
    featured: false,
  },
  {
    title: 'StagePass — Interactive Concert Venue Seat Map & Ticketing Hub',
    category: 'Real Estate & Booking',
    year: '2026',
    client: 'StagePass Live Events',
    metrics: '100K+ Concurrent Seat Locks • 3D Stage View',
    description:
      'Event ticketing platform featuring a zoomable stadium seat map with real-time seat locking, 3D sightline preview from any row, and dynamic QR ticket wallets.',
    tags: ['Three.js', 'WebSockets', 'React', 'MongoDB Native', 'Stripe'],
    imageUrl: u('1514525253161-7a46d19cd819'),
    featured: false,
  },
  {
    title: 'YachtLux — Mediterranean Superyacht Charter & Itinerary Planner',
    category: 'Real Estate & Booking',
    year: '2025',
    client: 'YachtLux Monaco',
    metrics: '+180% Charter Inquiries • Interactive Route Map',
    description:
      'Luxury yacht charter platform with interactive island-hopping route planners, crew profiles, APA provisioning calculators, and VIP inquiry concierge.',
    tags: ['React 18', 'GSAP', 'Node.js', 'MongoDB Native', 'Tailwind'],
    imageUrl: u('1567899378494-47b22a2ae96a'),
    featured: false,
  },
  {
    title: 'DriveElite — Exotic & Electric Fleet Rental Reservation System',
    category: 'Real Estate & Booking',
    year: '2025',
    client: 'DriveElite Exotics',
    metrics: '94% Fleet Utilization • Instant License KYC',
    description:
      'Luxury vehicle rental platform with hourly/daily pricing matrices, airport VIP delivery scheduling, security deposit pre-authorization, and digital inspection logs.',
    tags: ['MERN Stack', 'MongoDB Native', 'Stripe', 'Tailwind CSS'],
    imageUrl: u('1549399542-7e3f8b79c341'),
    featured: false,
  },
  {
    title: 'PropManage Cloud — Landlord Tenant Portal & Automated Rent Ledger',
    category: 'Real Estate & Booking',
    year: '2025',
    client: 'PropManage Residential',
    metrics: '14,000+ Rental Units • 98% On-Time Auto-Pay',
    description:
      'Property management system connecting landlords, tenants, and maintenance contractors with ACH/card rent auto-pay, lease e-signing, and repair photo tickets.',
    tags: ['React', 'Node.js', 'MongoDB Native', 'Stripe Connect'],
    imageUrl: u('1560518883-ce09059eeffa'),
    featured: false,
  },

  // =========================================================================
  // 9. FINTECH, CRYPTO & WEB3 PLATFORMS (8 Projects)
  // =========================================================================
  {
    title: 'NovaPay DeFi — Cross-Chain Treasury & Quantitative Portfolio Hub',
    category: 'FinTech & Crypto',
    year: '2026',
    client: 'NovaPay Financial Labs',
    metrics: '$480M+ Volume Tracked • Sub-50ms Tick Updates',
    description:
      'Institutional-grade financial analytics and multi-chain treasury terminal offering real-time portfolio risk scoring, gas optimization, and smart invoice settlement.',
    tags: ['React 18', 'WebSockets', 'MongoDB Native', 'GSAP', 'Node.js'],
    imageUrl: u('1642790106117-e829e14a795f'),
    featured: true,
  },
  {
    title: 'PayFlow Global — Cross-Border Freelancer & Contractor Payout OS',
    category: 'FinTech & Crypto',
    year: '2026',
    client: 'PayFlow Fintech',
    metrics: '130+ Currencies • Instant Mass Payouts',
    description:
      'Global contractor billing and multi-currency wallet platform enabling companies to onboard remote teams, generate compliant tax forms, and settle invoices in 1 click.',
    tags: ['MERN Stack', 'MongoDB Native', 'Stripe Treasury', 'Tailwind'],
    imageUrl: u('1559526324-4b87b5e36e44'),
    featured: false,
  },
  {
    title: 'AlphaTerminal — Real-Time Stock & Options Flow Visualizer',
    category: 'FinTech & Crypto',
    year: '2025',
    client: 'AlphaQuant Analytics',
    metrics: '60 FPS WebGL Orderbook • Unusual Options Alerts',
    description:
      'High-frequency market intelligence terminal featuring institutional dark-pool flow scanners, options volatility surfaces in 3D, and custom webhook alerts.',
    tags: ['Three.js', 'WebSockets', 'React 18', 'MongoDB Native'],
    imageUrl: u('1611974789855-9c2a0a7236a3'),
    featured: false,
  },
  {
    title: 'SplitWise Pro — Corporate Expense Cards & Receipt OCR Platform',
    category: 'FinTech & Crypto',
    year: '2025',
    client: 'SpendControl Corp',
    metrics: '-75% Month-End Close Time • Virtual Cards',
    description:
      'Corporate spend management platform issuing instant virtual cards with per-department spend limits, automated receipt OCR matching, and ERP ledger sync.',
    tags: ['React', 'Node.js', 'MongoDB Native', 'Stripe Issuing'],
    imageUrl: u('1554224155-6726b3ff858f'),
    featured: false,
  },
  {
    title: 'SeedVault — Equity Crowdfunding & Startup Investor Data Room',
    category: 'FinTech & Crypto',
    year: '2025',
    client: 'SeedVault Ventures',
    metrics: '$34M+ Startup Capital Raised • SAFE Auto-Gen',
    description:
      'Regulated startup investment portal featuring cap-table dilution simulators, watermarked pitch-deck data rooms, accredited investor KYC, and escrow commitments.',
    tags: ['MERN Stack', 'MongoDB Native', 'Tailwind CSS', 'PDFKit'],
    imageUrl: u('1553729459-efe14ef6055d'),
    featured: false,
  },
  {
    title: 'Invoicely AI — Automated B2B Accounts Receivable & Factoring',
    category: 'FinTech & Crypto',
    year: '2025',
    client: 'Invoicely Finance',
    metrics: '+52% Faster Invoice Collection • Smart Dunning',
    description:
      'Automated B2B billing platform with branded payment portals, polite AI dunning follow-ups, early-payment discount sliders, and cashflow forecasting.',
    tags: ['React 18', 'Node.js', 'MongoDB Native', 'Stripe', 'Tailwind'],
    imageUrl: u('1454165804606-c3d57bc86b40'),
    featured: false,
  },
  {
    title: 'AetherDEX — Zero-Slippage Perpetual & Liquidity Pool Interface',
    category: 'FinTech & Crypto',
    year: '2026',
    client: 'Aether Protocol',
    metrics: '$1.1B+ Routed Volume • Sub-Second Quote',
    description:
      'Ultra-responsive decentralized exchange interface with TradingView advanced charting, multi-wallet connection, yield simulation sliders, and portfolio PnL cards.',
    tags: ['React 18', 'WebSockets', 'Tailwind CSS', 'GSAP', 'Node.js'],
    imageUrl: u('1639762681485-074b7f938ba0'),
    featured: false,
  },
  {
    title: 'TaxPilot — Automated E-Commerce & SaaS Global VAT/Sales Tax Engine',
    category: 'FinTech & Crypto',
    year: '2025',
    client: 'TaxPilot Compliance',
    metrics: '100% Nexus Threshold Tracking • 1-Click Filing',
    description:
      'Tax compliance dashboard connecting to Stripe and Shopify to track state/country economic nexus thresholds and generate ready-to-file VAT/GST returns.',
    tags: ['MERN Stack', 'MongoDB Native', 'Stripe API', 'Tailwind CSS'],
    imageUrl: u('1586486855514-8c633cc6fd38'),
    featured: false,
  },

  // =========================================================================
  // 10. AI & CUSTOM WEB APPLICATIONS (8 Projects)
  // =========================================================================
  {
    title: 'OmniStudio AI — Multi-Model Generative Text, Code & Image Workspace',
    category: 'AI & Custom Web',
    year: '2026',
    client: 'OmniStudio Labs',
    metrics: '95,000+ Creators • Streaming Canvas UI',
    description:
      'Unified generative AI workspace allowing teams to chain prompts across LLMs and image models on an infinite node canvas with shared prompt libraries and token billing.',
    tags: ['React 18', 'Node.js', 'MongoDB Native', 'Streaming SSE', 'Tailwind'],
    imageUrl: u('1677442136019-21780ecad995'),
    featured: true,
  },
  {
    title: 'LexiGuard AI — Legal Contract Risk Analyzer & Redline Assistant',
    category: 'AI & Custom Web',
    year: '2026',
    client: 'LexiGuard LegalTech',
    metrics: '-80% Contract Review Time • Clause Citation',
    description:
      'Custom AI web application that parses complex NDAs, MSAs, and vendor agreements, highlights high-risk indemnity clauses, and generates instant redline counter-proposals.',
    tags: ['MERN Stack', 'MongoDB Atlas Vector', 'React 18', 'Tailwind CSS'],
    imageUrl: u('1589829545856-d10d557cf95f'),
    featured: false,
  },
  {
    title: 'VoiceScribe Med — Clinical Doctor-Patient Ambient Note Generator',
    category: 'AI & Custom Web',
    year: '2026',
    client: 'VoiceScribe Health',
    metrics: 'Saves 2.5 Hrs/Day per Physician • SOAP Notes',
    description:
      'Healthcare web application that transcribes clinical consultations in real time and structures accurate ICD-10 coded SOAP medical notes for EHR export.',
    tags: ['React 18', 'WebAudio API', 'Node.js', 'MongoDB Native'],
    imageUrl: u('1576091160550-2173dba999ef'),
    featured: false,
  },
  {
    title: 'ArchVision 3D — AI Floorplan-to-3D Interior Render Web App',
    category: 'AI & Custom Web',
    year: '2026',
    client: 'ArchVision Design',
    metrics: '400K+ Rooms Rendered • Interactive 3D Extrusion',
    description:
      'Custom architectural web tool that converts 2D blueprint uploads into interactive Three.js 3D extruded rooms with AI interior style restyling.',
    tags: ['Three.js', 'React 18', 'Node.js', 'MongoDB Native', 'GSAP'],
    imageUrl: u('1600585154340-be6161a56a0c'),
    featured: false,
  },
  {
    title: 'TalentMatch AI — Automated Resume Parsing & Video Interview Portal',
    category: 'AI & Custom Web',
    year: '2025',
    client: 'TalentMatch Recruiting',
    metrics: '3.5x Faster Technical Hiring • Skill Radar',
    description:
      'Custom recruiting platform with asynchronous video interview rooms, live coding assessments, and AI candidate-to-job-description semantic matching.',
    tags: ['MERN Stack', 'WebRTC', 'MongoDB Native', 'Tailwind CSS'],
    imageUrl: u('1573496359142-b8d87734a5a2'),
    featured: false,
  },
  {
    title: 'DataPulse SQL — Natural Language to Database Query & Chart Studio',
    category: 'AI & Custom Web',
    year: '2025',
    client: 'DataPulse BI',
    metrics: 'Zero-SQL Executive Dashboards in 5 Seconds',
    description:
      'Business intelligence web app where non-technical executives ask questions in plain English to generate live MongoDB aggregation pipelines and interactive charts.',
    tags: ['React 18', 'Node.js', 'MongoDB Native', 'Chart Canvas'],
    imageUrl: u('1551288049-bebda4e38f71'),
    featured: false,
  },
  {
    title: 'fleetTrack Gov — Smart City Public Transit & Emergency Dispatch Portal',
    category: 'AI & Custom Web',
    year: '2025',
    client: 'Metro Civic Innovation',
    metrics: '1,200+ Transit Vehicles • Real-Time ETA Map',
    description:
      'Custom civic web platform displaying live commuter bus/train GPS locations, crowd-capacity indicators, and emergency dispatch routing.',
    tags: ['React', 'WebSockets', 'MongoDB Native', 'Node.js', 'Tailwind'],
    imageUrl: u('1519501025264-65ba15a82390'),
    featured: false,
  },
  {
    title: 'EventVerse 3D — Virtual Expo Hall & Interactive Booth Networking App',
    category: 'AI & Custom Web',
    year: '2026',
    client: 'EventVerse Global',
    metrics: '60,000+ Virtual Attendees • 3D Sponsor Booths',
    description:
      'Custom virtual exhibition platform featuring navigable 3D sponsor booths, spatial proximity video networking tables, and live lead-capture badges.',
    tags: ['Three.js', 'WebRTC', 'React 18', 'MongoDB Native', 'GSAP'],
    imageUrl: u('1511578314322-379afb476865'),
    featured: false,
  },
];

export const hundredPlusProjects = RAW_PROJECTS.map((item, i) => {
  const num = i + 1;
  return {
    order: num,
    index: String(num).padStart(2, '0'),
    title: item.title,
    category: item.category,
    year: item.year || '2026',
    client: item.client || 'Global Enterprise Partner',
    metrics: item.metrics || '+150% Conversion & Performance',
    description: item.description,
    challenge:
      item.challenge ||
      `Scaling ${item.title.split('—')[0].trim()} to handle high concurrency while maintaining sub-second page load times and frictionless mobile conversion.`,
    solution:
      item.solution ||
      `Engineered a full-stack ${item.tags.slice(0, 3).join(' + ')} architecture backed by native MongoDB connection pooling, edge image optimization, and interactive UI/UX polish.`,
    keyFeatures: item.keyFeatures || [
      `Custom ${item.category} Workflow & Responsive UI/UX`,
      'Sub-Second Load Speed & SEO Core Web Vitals Optimization',
      'Real-Time Admin Dashboard & Native MongoDB Atlas Sync',
      'Secure Authentication, Role Permissions & Payment/API Integration',
    ],
    tags: item.tags,
    liveUrl: '#inquire',
    githubUrl: 'https://github.com/abukalam',
    imageUrl: item.imageUrl,
    featured: Boolean(item.featured),
    createdAt: new Date(Date.now() - (105 - i) * 3600 * 1000),
    updatedAt: new Date(),
  };
});
