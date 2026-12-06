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
  "Content as a Service",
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
  slug: string;
  title: string;
  /** client headline from "Vid Headings" (sentence case; styled in caps where needed) */
  headline: string;
  /** opening line of the story, shown as a large statement */
  hook: string;
  /** remaining story paragraphs */
  story: string[];
  /** the "Watch this video…" line */
  watchLine: string;
  /** deliverables from "Services – Bullet points" */
  points: string[];
  /** stock loop used for cards, hero and as a fallback */
  video: { src: string; poster: string };
  /** client explainer video (self-hosted MP4) */
  explainer?: { src: string; poster?: string };
};

/** Client explainer reels (vertical 9:16), re-encoded to 540x960 H.264 in public/videos/explainers. */
const explainer = (slug: string) => ({
  src: `/videos/explainers/${slug}.mp4`,
  poster: `/videos/explainers/${slug}.jpg`,
});

export const servicesIntro =
  "From advisory to execution, our integrated services are aimed at scaling your business. We ensure your offerings are trusted, preferred, visible and widely accepted vis-à-vis your competition.";

/**
 * Sources: "Services – Bullet points" (titles, order, points) and "Vid Headings" (headline, story, watch line).
 * Copy is the client's; only obvious typos and punctuation were fixed.
 */
export const services: Service[] = [
  {
    no: "01",
    slug: "advisory-consulting",
    explainer: explainer("advisory-consulting"),
    title: "Advisory & Consulting",
    headline: "Stop bleeding your bottom line. Build strategies to decrease time from ideation to execution.",
    hook: "Leadership is a *lonely* journey.",
    story: [
      "Most entrepreneurs want to innovate and keep pace with evolving tech advancement and customer expectations. Yet they struggle to break away from established beliefs and past experiences that once made them successful.",
      "The bitter truth is that what brought them here today may not take them where they need to be tomorrow.",
    ],
    watchLine: "Watch this short video to discover how Roakfield can advise in shaping your leadership transformation journey.",
    points: [
      "Business model restructuring to optimise productivity",
      "Build efficient talent management processes",
      "Advice on tech adoption, integration and collaboration",
      "Create a customer-first org culture that inspires customers, employees and investors",
    ],
    video: { src: "/videos/consulting.mp4", poster: "/videos/consulting.jpg" },
  },
  {
    no: "02",
    slug: "sop-process-optimisation",
    title: "SOP & Process Optimisation",
    headline: "Embark on the journey of transforming your role from business manager to architect of growth.",
    hook: "The ultimate measure of successful entrepreneurship is not how hard you work. It’s how much you can *grow* your business.",
    story: [
      "95% of entrepreneurs get tied up in the daily grind of managing operations and mitigating crises — ignoring the fact that nurturing winning cultures and transforming businesses into resilient, growth-driven engines is their true role.",
      "At Roakfield, we design and institutionalise Standard Operating Procedures to give you the freedom to architect the future of your business.",
    ],
    watchLine: "If you are trapped firefighting day-to-day issues, then this video is for you.",
    points: [
      "Create workflow design to build consistency and scalability",
      "Preserve institutional knowledge and reduce people dependencies",
      "Empower leadership to move from operational firefighting to leaderboard-driven management",
      "Standardise workflow management with the RACI model",
    ],
    video: { src: "/videos/sop.mp4", poster: "/videos/sop.jpg" },
  },
  {
    no: "03",
    slug: "marketing",
    explainer: explainer("marketing"),
    title: "Marketing",
    headline: "Stop buying leads. Start with being organically discoverable.",
    hook: "Most SMEs fear marketing uncertainty, mistaking growth investment for an *avoidable expense*.",
    story: [
      "Either because they have burnt their fingers engaging agencies without seeing measurable returns, or simply misunderstood what marketing truly accomplishes.",
      "At Roakfield we believe that businesses can survive — but not scale sustainably — by depending entirely on referrals, personal relationships and repeat customers.",
    ],
    watchLine: "If you are a founder or entrepreneur struggling to turn marketing into a predictable, scalable engine of business growth, then watch this video.",
    points: [
      "Create a marketing playbook aimed at gaining high visibility",
      "Design BTL, ATL & digital promotional activities",
      "Run performance marketing",
      "Generate qualified leads",
    ],
    video: { src: "/videos/performance.mp4", poster: "/videos/performance.jpg" },
  },
  {
    no: "04",
    slug: "personal-branding",
    explainer: explainer("personal-branding"),
    title: "Personal Branding",
    headline: "Begin leveraging your professional currency to command influence and discover opportunities.",
    hook: "Your biggest influencer isn’t an agency, an advertisement or an algorithm. It’s *you*.",
    story: [
      "Personal Branding is not about popularity. It is about professional influence, credibility and commercial relevance. It highlights your perspective, philosophy and expertise — the story that makes you one among many.",
      "At Roakfield we strongly believe your Personal Branding is your strongest negotiating muscle, not a mere PR activity.",
    ],
    watchLine: "Watch this video and discover how Personal Branding can give you a distinctive edge in a crowded marketplace.",
    points: [
      "Establish authority as a thought leader",
      "Create quality content to differentiate and highlight your niche",
      "Promote to gain visibility and generate demand",
      "Attract credible clientele to monetise",
    ],
    video: { src: "/videos/personal.mp4", poster: "/videos/personal.jpg" },
  },
  {
    no: "05",
    slug: "gtm-strategy",
    explainer: explainer("gtm-strategy"),
    title: "GTM Strategy",
    headline: "Start turning your business into the client’s first choice among options.",
    hook: "You may have the best product in the world. But if your target customers don’t know you exist, you’re not building a *business*.",
    story: [
      "You’re merely running an R&D laboratory — pouring money, time and effort into creating something the market may never discover.",
      "At Roakfield we go beyond identifying your target audience. We work alongside you to uncover the problems your ideal customers struggle with most, understand their unmet needs and position your product as a distinctive, compelling solution.",
    ],
    watchLine: "Watch this video to see how successful businesses have crafted their GTM strategy to reach their target audience and build desire for their products.",
    points: [
      "Align and equip your partner & vendor ecosystem with the organisation",
      "Identify your ICP (Ideal Customer Profile) and potential market size",
      "Strategise the distribution and channel model for reach and expansion",
      "Drive excellence through seamless cross-functional collaboration",
    ],
    video: { src: "/videos/gtm.mp4", poster: "/videos/gtm.jpg" },
  },
  {
    no: "06",
    slug: "product-branding",
    explainer: explainer("product-branding"),
    title: "Product Branding",
    headline: "Start building a product customers desire, trust and choose.",
    hook: "You may arm your product with the latest technology, superior features and *exceptional* quality.",
    story: [
      "Yet, in a crowded marketplace, if your product fails to claim a distinctive place in the customer’s mind, you are left competing on price rather than commanding preference.",
      "At Roakfield, we understand a fundamental truth about human buying behaviour: customers gravitate towards brands they recognise and trust — even before they begin rationalising features, evaluating benefits and comparing prices.",
    ],
    watchLine: "Watch this video to discover how branding can make your product the preferred choice.",
    points: [
      "Create a product branding communication playbook that is recognisable and desirable",
      "Position the product and create a differentiated identity",
      "Uncover the customer pain points the product solves and create a distinctive purpose",
      "Define a brand promise that builds trust and stickiness",
    ],
    video: { src: "/videos/branding.mp4", poster: "/videos/branding.jpg" },
  },
  {
    no: "07",
    slug: "customer-experience",
    explainer: explainer("customer-experience"),
    title: "Customer Experience",
    headline: "Turn every customer interaction into a memorable, lasting experience.",
    hook: "Almost every product category is *overcrowded* with competing brands.",
    story: [
      "As a result, customers are spoilt for choice and increasingly demanding.",
      "At Roakfield, we recognise a fundamental shift in consumer behaviour. Customers are no longer interested in buying your products until you make them see the problem your product solves. And that demands meaningful customer engagement like never before.",
    ],
    watchLine: "Watch this video to understand how customer experience is influencing buying decisions.",
    points: [
      "Build an organisational culture around a customer-first approach",
      "Build customer engagement campaigns that create brand advocates",
      "Make communication effective, personalised, proactive and responsive",
      "Create brand advocates",
    ],
    video: { src: "/videos/experience.mp4", poster: "/videos/experience.jpg" },
  },
  {
    no: "08",
    slug: "ai-disruption",
    explainer: explainer("ai-disruption"),
    title: "AI Disruption",
    headline: "Ensure generative AI recommends your business to customers actively searching for the categories you play in.",
    hook: "Only a handful of entrepreneurs truly understand how AI will *disrupt* their businesses.",
    story: [
      "Some underestimate its impact. Many misunderstand its potential. And most haven’t even realised what’s coming.",
      "Whether you choose to embrace AI or ignore it, at Roakfield we know for a fact that your customers are already using generative AI. Ignoring AI is making you invisible, even today, to customers actively searching for what you offer. If they can’t discover you, how will you ever sell to them?",
    ],
    watchLine: "Watch this video to discover what you are risking by delaying the adoption of generative AI in your business.",
    points: [
      "Build AI search visibility and brand presence through GEO, AEO and SEO optimisation",
      "Develop AI cloning and video production",
    ],
    video: { src: "/videos/ai.mp4", poster: "/videos/ai.jpg" },
  },
  {
    no: "09",
    slug: "content-as-a-service",
    explainer: explainer("content-as-a-service"),
    title: "CaaS (Content as a Service)",
    headline: "Start creating content your audience engages with and remembers.",
    hook: "Content is *king*.",
    story: [
      "Whether you run a B2B, B2C or D2C organisation, content has become a critical business asset.",
      "At Roakfield, we understand that in a world flooded with millions of pieces of content uploaded every day, creating quality content that commands attention, builds trust and influences choice is the real differentiator.",
    ],
    watchLine: "Watch this video on how to build a successful content strategy.",
    points: [
      "Content strategy and creative concepts",
      "Pre-production — scripts, ghost-writing, storyboards and campaign planning",
      "Production — podcasts, audio-visual (AV), UGC, studio chroma video, reels, carousels and statics",
      "Post-production — editing, graphics, B-roll and BGM",
    ],
    video: { src: "/videos/studio.mp4", poster: "/videos/studio.jpg" },
  },
  {
    no: "10",
    slug: "social-currency",
    explainer: explainer("social-currency"),
    title: "Social Currency",
    headline: "Ensure customers take pride in owning your brand, rather than struggling to stay relevant.",
    hook: "Demand generation is *expensive*.",
    story: [
      "That’s why it’s necessary to go beyond simply acquiring customers. Businesses must create compelling content and memorable experiences at every point of contact to turn customers into enthusiastic advocates.",
      "At Roakfield we believe your social currency is built only when people voluntarily talk about your business in your absence, share your content and take pride in recommending your product.",
    ],
    watchLine: "Watch this video to understand why social currency is a critical success factor in today’s attention economy.",
    points: [
      "Brand perception and emotional connect",
      "Create brand equity",
      "Customer community development",
      "Build brand advocacy",
    ],
    video: { src: "/videos/handshake.mp4", poster: "/videos/handshake.jpg" },
  },
  {
    no: "11",
    slug: "talent-management",
    explainer: explainer("talent-management"),
    title: "Talent Management",
    headline: "Avoid struggling to attract and retain Gen Z — and risking your growth edge.",
    hook: "Leadership is often challenged managing *Gen Z*, as the traditional rules of employee engagement don’t seem to apply to them.",
    story: [
      "With Gen Z expected to make up nearly one-third of the global workforce by 2030, we at Roakfield believe post-Covid talent management demands a fundamental rethink.",
    ],
    watchLine: "Discover in this video how Gen Z perceives employment and how to restructure your talent management strategy.",
    points: [
      "Employee engagement and R&R (Reward & Recognition) programs",
      "Resource planning and tech enablement to optimise productivity",
      "Plan the ELJ (employee lifecycle journey)",
      "Implement the RACI model",
    ],
    video: { src: "/videos/talent.mp4", poster: "/videos/talent.jpg" },
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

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
