/**
 * All site copy lives here (source: Roakfield Business Profile – Version 1).
 * Wrap words in *asterisks* to render them as red serif-italic emphasis.
 */

export const brand = {
  name: "Roakfield",
  legalName: "Roakfield Business Consultants",
  tagline: "From boardroom thinking to hands-on execution.",
  phone: "+91-9718049057",
  phoneHref: "tel:+919718049057",
  email: "consult@roakfield.com",
  emailHref: "mailto:consult@roakfield.com",
  address: ["G3, H-183, H Block, Sector 63", "Noida, Uttar Pradesh 201301"],
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=H-183+H+Block+Sector+63+Noida+Uttar+Pradesh+201301",
  ctaPrimary: "Book a free consultation",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "Founder", href: "#founder" },
  { label: "Who We Serve", href: "#who-we-serve" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Roakfield Business Consultants — Noida, India",
  lines: ["From *boardroom*", "thinking to", "*hands-on* execution."],
  sub: "Strategy, brand, content, go-to-market and marketing, all under one roof. We turn ambition into market relevance, enduring value and profitable growth.",
  fullscreenLine: ["Rediscover your purpose.", "Redefine your *growth*."],
  video: { src: "/videos/hero.mp4", poster: "/videos/hero.jpg" },
};

export const about = {
  eyebrow: "About us — Who we are",
  manifesto:
    "Roakfield is a boutique consulting practice. We believe branding is not merely a component of marketing — it is the very *foundation*. It shapes perception, builds trust, drives preference and creates a sustainable engine to *scale profitably*.",
  body: "We advise, strategise, architect and execute powerful transformation journeys for businesses and professionals — bringing true strengths to the forefront, unlocking untapped potential and turning ambition into market relevance, enduring value and profitable growth. All under one roof.",
  stats: [
    {
      kind: "count" as const,
      value: 30,
      suffix: "+",
      label: "Years",
      text: "Leadership experience with global brands like Apple and Bose.",
    },
    {
      kind: "ring" as const,
      value: 360,
      suffix: "°",
      label: "Approach",
      text: "Strategy, brand, content, GTM and marketing all under one roof.",
    },
    {
      kind: "word" as const,
      value: 0,
      suffix: "",
      label: "In-house",
      text: "Content studio, capabilities and infrastructure to execute what we recommend.",
    },
  ],
};

export const marqueeWords = [
  "Strategy",
  "Brand",
  "Content",
  "Go-To-Market",
  "Performance",
  "AI Search",
  "SOPs",
  "Talent",
  "Growth",
];

export const purpose = {
  eyebrow: "Purpose & mission — What drives us",
  statement:
    "Our purpose is to build internal efficiencies and strengthen our clients’ *market relevance* — creating an enduring value proposition and driving *sustainable growth* for businesses and individuals.",
  rediscover: {
    title: "Rediscover your purpose. Redefine your growth.",
    text: "What if the pursuit of revenue is taking you away from why you started? At Roakfield, we realign ambition with purpose, leveraging your experience, strengths and market realities. We turn your vision into actionable strategies, systems & processes and memorable customer experiences — delivering measurable, sustainable growth with defined timelines at an unbeatable price.",
  },
};

/** Source: "Roakfield – Products – Home Page" (client doc). Typos fixed, meaning unchanged. */
export const products = {
  eyebrow: "What we offer — Our products",
  title: "Our products",
  // Section intro written for the site (not in the client doc) — confirm with client.
  intro:
    "Three integrated programs that take you from vision to execution — strategy, brand and demand, all under one roof.",
  items: [
    {
      no: "01",
      name: "Business Transformation Program",
      tagline: "Reclaim your leadership",
      intro:
        "We advise and consult on building winning strategies — a strong foundation that plugs profit leaks and mitigates operational barriers, with a clear focus on accelerating a sustainable growth journey from vision to execution.",
      points: [
        { lead: "Talent & resource planning", text: "Talent management and resource planning to optimise productivity." },
        { lead: "Customer-first experience", text: "Building a favourable, customer-first experience across every touchpoint." },
        { lead: "Workflow design", text: "Workflow designs that drive process compliance and free leadership to focus on scaling." },
      ],
      video: { src: "/videos/consulting.mp4", poster: "/videos/consulting.jpg" },
    },
    {
      no: "02",
      name: "Branding & Equity",
      tagline: "Build trust in the market",
      intro:
        "A good product is just the beginning. We help you create a brand that commands respect, earns trust and stays top-of-mind for your customers in today’s attention economy.",
      points: [
        { lead: "Product Branding", text: "Create a distinct identity, perceived value and emotional connection around your products and services." },
        { lead: "Personal Branding", text: "Build your social currency to establish credibility as a thought leader and amplify your market influence." },
        { lead: "Company Branding", text: "Build organisational culture and reputation — core values that live in the minds of customers, employees and investors." },
      ],
      video: { src: "/videos/branding.mp4", poster: "/videos/branding.jpg" },
    },
    {
      no: "03",
      name: "CAAS & Demand Generation",
      fullName: "Content As A Service & Demand Generation",
      tagline: "Build visibility, relevance and demand",
      intro:
        "Your products are great. But without a legitimate content strategy and a compelling story, nobody discovers their value. Marketing turns brand value into market demand only when the content is engaging and solution-focused.",
      points: [
        { lead: "CAAS", text: "End-to-end content creation — scripting, live shoots and podcasts to AI-clone videos, with ghost writing, editing and motion graphics." },
        { lead: "Marketing Program", text: "Structured to go beyond visibility — designed to generate measurable outcomes." },
        { lead: "GEO", text: "Generative Engine Optimisation: in an AI-driven world, being discovered and recommended by generative AI is becoming a business survival imperative." },
      ],
      video: { src: "/videos/studio.mp4", poster: "/videos/studio.jpg" },
    },
  ],
};

export type Service = {
  no: string;
  title: string;
  text: string;
  tags: string[];
  video: { src: string; poster: string };
};

export const servicesIntro =
  "From advisory to execution, our integrated services are aimed at scaling your business. We ensure your offerings are trusted, preferred, visible and widely accepted vis-à-vis your competition.";

export const services: Service[] = [
  {
    no: "01",
    title: "Consulting & Advisory",
    text: "Strategic advisory and management consulting for leaders navigating a changing market. We sharpen your value proposition. Thereafter we roll up our sleeves and execute alongside you as an extended growth arm.",
    tags: ["Strategic advisory", "Management consulting", "Value proposition"],
    video: { src: "/videos/consulting.mp4", poster: "/videos/consulting.jpg" },
  },
  {
    no: "02",
    title: "Product Branding & Social Currency",
    text: "Brand equity, positioning and transformation. We define what your brand stands for and the emotion it owns, so customers choose you over near-identical alternatives — and build the social currency that turns customers into proud ambassadors.",
    tags: ["Brand equity", "Positioning", "Social currency"],
    video: { src: "/videos/branding.mp4", poster: "/videos/branding.jpg" },
  },
  {
    no: "03",
    title: "Brand Experience",
    text: "Brand experience is the sum of every interaction — website, social media, digital touchpoints, BTL activities and founder profile. We design it around solutions, convenience and experience, so your brand is discoverable, desirable and unforgettable.",
    tags: ["Website", "Social & digital", "BTL activations"],
    video: { src: "/videos/experience.mp4", poster: "/videos/experience.jpg" },
  },
  {
    no: "04",
    title: "Personal Branding",
    text: "For entrepreneurs, consultants, CXOs, corporate leaders and angel investors. We identify your niche, elevate your professional standing and establish you as an authority — creating the halo effect that attracts clients, alliances, board seats and opportunities.",
    tags: ["Niche & authority", "Thought leadership", "Halo effect"],
    video: { src: "/videos/personal.mp4", poster: "/videos/personal.jpg" },
  },
  {
    no: "05",
    title: "Go-To-Market Strategy",
    text: "We define your ideal customer profile and market opportunity, then create a compelling route to market to reach, engage and convert customers — aligning cross-functional teams around a customer-first GTM that is scalable and profitable.",
    tags: ["ICP", "Route to market", "Conversion"],
    video: { src: "/videos/gtm.mp4", poster: "/videos/gtm.jpg" },
  },
  {
    no: "06",
    title: "Content Strategy & Studio",
    text: "Narrative-led content built on your customers’ aspirations and pain points. Produced end-to-end in our in-house studio — statics, reels, explainers, videos, carousels, podcasts and AI-led video — to build trust and drive engagement.",
    tags: ["Reels & video", "Podcasts", "AI-led video"],
    video: { src: "/videos/studio.mp4", poster: "/videos/studio.jpg" },
  },
  {
    no: "07",
    title: "Performance Marketing",
    text: "Demand generation that pays back: paid campaigns on Google, Meta, LinkedIn and YouTube, landing pages and conversion funnels, lead-quality tracking and continuous optimisation — with transparent reporting on CPL, CAC and ROAS.",
    tags: ["Google & Meta", "Funnels", "ROAS reporting"],
    video: { src: "/videos/performance.mp4", poster: "/videos/performance.jpg" },
  },
  {
    no: "08",
    title: "SOP Creation",
    text: "Growth stalls when a business depends on individuals rather than systems. We document and standardise your core processes — sales, operations, customer service, hiring — into clear SOPs with owners, checklists, timelines and KPIs.",
    tags: ["Process design", "Checklists & KPIs", "Scalability"],
    video: { src: "/videos/sop.mp4", poster: "/videos/sop.jpg" },
  },
  {
    no: "09",
    title: "Talent Management",
    text: "We help you build an employee-first culture that attracts and inspires the right talent. We advise on how to attract, acquire, develop and retain people, and on team structures aligned to strategy.",
    tags: ["Culture", "Hiring & retention", "Team structure"],
    video: { src: "/videos/talent.mp4", poster: "/videos/talent.jpg" },
  },
  {
    no: "10",
    title: "AI Search Optimization (GEO)",
    text: "Customers increasingly ask ChatGPT, Perplexity, Gemini and Copilot who to buy from. We make your business discoverable, understandable and credible to AI assistants — through an AI-ready website, a consistent digital presence and meaningful content.",
    tags: ["GEO", "AI-ready website", "Digital presence"],
    video: { src: "/videos/ai.mp4", poster: "/videos/ai.jpg" },
  },
];

export const founder = {
  eyebrow: "Leadership — Meet our Founder & CEO",
  name: "Raja Basu",
  role: "Founder & CEO, Roakfield Business Consultants",
  titles: ["Business Coach", "Strategist", "Growth Architect", "Transformation Leader"],
  photo: "/images/raja-basu.png",
  quote:
    "Every strategy must move beyond the boardroom to deliver *tangible* business results.",
  bio: [
    "With over 30 years of impactful leadership across Retail, B2B, B2C and D2C sectors, Mr. Basu brings a rare combination of corporate leadership, strategic thinking and entrepreneurial execution, backed by extensive exposure to international business environments.",
    "He has held senior leadership positions with global conglomerates including Apple and Bose, building a strong track record in business transformation, revenue growth, operational excellence and market expansion.",
    "He has led thousands of professionals, built high-performing cross-functional teams and managed complex stakeholder relationships across geographies. His philosophy is rooted in teamwork, accountability and performance metrics.",
    "Today he brings this experience to SMEs, entrepreneurs and business leaders through Strategic Advisory, Management Consulting and hands-on execution — going beyond advisory to take ownership of implementation.",
  ],
  highlights: ["30+ years leadership", "Apple", "Bose", "Retail · B2B · B2C · D2C", "Led thousands"],
};

export const pillars = {
  eyebrow: "Our philosophy",
  title: "Three pillars of business growth",
  items: [
    {
      no: "01",
      title: "Consulting & Advisory to build strategy",
      text: "Every business has a bigger story waiting to unfold. We uncover its true potential, challenge conventional thinking and craft winning strategies that turn ambition into direction, clarity and sustainable growth.",
    },
    {
      no: "02",
      title: "Business Accelerator Program to scale business",
      text: "We unlock capabilities and strengthen foundations — aligning leadership, processes with market dynamics in order to turn growth opportunities into a sustainable, scalable business.",
    },
    {
      no: "03",
      title: "Turning strategies into action",
      text: "Through smart technology adoption and strategic outsourcing, we elevate operational excellence, optimise costs and deliver tangible, measurable business growth.",
    },
  ],
};

export const whyUs = {
  eyebrow: "The Roakfield advantage — Why choose us",
  hook: "What if leads aren’t the problem?",
  story: [
    "When sales begin to stagnate, the first instinct is to hire a marketing agency and generate more leads. Ads go live. Leads pour in. The sales team makes endless calls and presentations — only to discover most leads have little intent to buy.",
    "At Roakfield, we diagnose the root cause before prescribing unique strategies for your specific goals — then take corrective action to enable your sales team to drive the top line.",
  ],
  badge: "All at affordable pricing",
  points: [
    {
      title: "One growth ecosystem",
      text: "One partner handles strategy, another content, a third marketing — and momentum is lost in between. We bring everything together and own the journey from boardroom to results.",
    },
    {
      title: "Headcount cost optimized, deliverables maximized",
      text: "Your internal team isn’t left stitching strategies to execution. Business transformation should never become another task.",
    },
    {
      title: "In-house capability",
      text: "Executive leadership with exposure to global conglomerates, backed by our own infrastructure and content studio.",
    },
  ],
};

export const segments = [
  {
    name: "MSMEs",
    challenge: "Owners absorbed in daily demands often end up building a job for themselves.",
    help: "Business Accelerator Program: position your brand as the preferred choice, generate demand and grow sustainably with a clear focus on profitability.",
    video: "/videos/consulting.mp4",
  },
  {
    name: "Start-up Founders",
    challenge:
      "Bootstrapped founders work in the business, with little time to work on it to earn market trust and generate demand.",
    help: "Build social currency that consumers value and create a compelling proposition to attract funding.",
    video: "/videos/gtm.mp4",
  },
  {
    name: "Angel Investors",
    challenge: "For angel investors, reputation is the greatest leverage.",
    help: "Personal Branding: attract high-calibre founders and command a larger stake without committing proportionately more capital.",
    video: "/videos/handshake.mp4",
  },
  {
    name: "Corporate Leaders & CXOs",
    challenge: "Experience alone doesn’t open doors if the right people don’t know you.",
    help: "Expand your influence and industry standing; open doors to leadership roles, board access and network opportunities.",
    video: "/videos/personal.mp4",
  },
  {
    name: "Consultants & Freelancers",
    challenge: "In-demand expertise, but seldom discoverable or able to sell their offerings.",
    help: "Build visibility, enter the consideration set, attract high-value corporates and monetise your specialised offerings.",
    video: "/videos/laptop.mp4",
  },
];

export const process = {
  eyebrow: "How we work",
  title: "From strategy to transformation",
  steps: [
    {
      no: "01",
      title: "Discover",
      text: "We start with your business goal and uncover the growth barriers beneath the surface.",
    },
    {
      no: "02",
      title: "Build the Brand",
      text: "Strengthen your value proposition and positioning; restructure teams where needed.",
    },
    {
      no: "03",
      title: "Design the Playbook",
      text: "Marketing playbook, content, GTM strategy and SOPs built to scale.",
    },
    {
      no: "04",
      title: "Deploy & Scale",
      text: "Demand generation and performance marketing, with hands-on execution and ownership.",
    },
  ],
};

export const cta = {
  title: "Let’s unlock your growth engine",
  text: "Book a free consultation session with us. We’ll share quick tips on how to build your brand, sharpen your go-to-market and unlock your growth engine.",
};

export const menuVideos = ["/videos/abstract.mp4", "/videos/tunnel.mp4"];
