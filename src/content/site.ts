/**
 * Single source of truth for the Dropwing Groups website.
 * Pages, structured data (JSON-LD), the sitemap and llms.txt all read from here,
 * so a fact changed once is changed everywhere.
 *
 * Anything marked `// CHECK:` is a fact Santhosh should confirm before launch.
 */

export const site = {
  name: "Dropwing Groups",
  legalName: "Dropwing Groups",
  url: "https://dropwinggroups.com",
  tagline: "One group. Every capability your business needs to grow.",
  description:
    "Dropwing Groups is a Chennai-based group of four companies covering brand design, software and apps, AI automation and digital marketing, with one team and one point of contact for businesses in India and worldwide.",
  founded: "2025",
  foundingMonth: "January 2025",
  city: "Chennai",
  region: "Tamil Nadu",
  country: "India",
  countryCode: "IN",
  udyam: "UDYAM-TN-24-0165743",
  teamSize: "30+", // he stated 30 to 40 people across the companies
  email: "dropwinggroups@gmail.com", // CHECK: switch to an address on dropwinggroups.com when ready
  whatsapp: "919363900110",
  whatsappDisplay: "+91 93639 00110",
  social: {
    linkedin: "https://www.linkedin.com/company/dropwinggroups",
    instagram: "https://www.instagram.com/dropwinggroups",
    facebook: "https://www.facebook.com/dropwinggroups",
  },
  hours: "Monday to Saturday, 10:00 to 19:00 IST",
};

export const waLink = (text = "Hi Dropwing Groups, I'd like to discuss a project.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export type CompanySlug = "design-studio" | "fenixa-solutions" | "persynix" | "grovia";

export type Company = {
  slug: CompanySlug;
  name: string;
  short: string;
  discipline: string;
  accent: string; // brand colour of the company
  accentSoft: string;
  logo?: string; // path in /public, white artwork for dark panels
  wordmark?: string; // used when no logo file is in the repo yet
  oneLiner: string;
  pitch: string;
  promise: string;
  services: string[]; // service slugs
  outcomes: string[];
  externalUrl?: string;
  lead?: string; // leader name, see `people`
};

export const companies: Company[] = [
  {
    slug: "design-studio",
    name: "Dropwing Design Studio",
    short: "Design Studio",
    discipline: "Brand & Design",
    accent: "#E0303F",
    accentSoft: "#FDECEE",
    logo: "/brand/dds.webp",
    oneLiner: "Brands people remember, from the logo to the last poster.",
    pitch:
      "Your brand is the first thing customers see. The studio designs logos, brand identities, social media creatives and everything you print, so your business looks as good as the work it does.",
    promise: "Every file is yours: source files, print-ready exports and a simple brand guide.",
    services: ["brand-identity", "social-media-creatives", "print-and-event-design", "ui-ux-design"],
    outcomes: ["Logo and brand kit", "Social media templates", "Print-ready files", "Brand guidelines"],
    lead: "Johan J Anil",
  },
  {
    slug: "fenixa-solutions",
    name: "Fenixa Solutions",
    short: "Fenixa",
    discipline: "Software & Technology",
    accent: "#1D5BFF",
    accentSoft: "#E8EFFF",
    wordmark: "FENIXA", // CHECK: drop the official Fenixa logo into /public/brand/fenixa.svg
    oneLiner: "Websites, apps and software built properly, then kept running.",
    pitch:
      "Fenixa engineers websites, mobile apps, custom software and the cloud behind them, with security built in from day one. It also builds InternalX, the operations platform the group runs on.",
    promise: "Clean, documented code that you own, hosted where you choose.",
    services: [
      "website-development",
      "mobile-app-development",
      "custom-software-and-saas",
      "cloud-and-devops",
      "cybersecurity",
    ],
    outcomes: ["Fast, SEO-ready websites", "iOS and Android apps", "Dashboards and portals", "Security audits"],
    externalUrl: "https://fenixasolutions.com",
    lead: "Ashwin Kumaran", // CHECK: confirm who is listed for Fenixa
  },
  {
    slug: "persynix",
    name: "PerSyniX",
    short: "PerSyniX",
    discipline: "AI & Automation",
    accent: "#14B8E6",
    accentSoft: "#E3F7FD",
    logo: "/brand/persynix.webp",
    oneLiner: "Let software handle the repetitive work.",
    pitch:
      "PerSyniX applies AI and automation to the parts of a business that eat time: follow-ups, data entry, reports and customer questions. It connects the tools you already use and adds AI where it pays off.",
    promise: "Automations you can see, test and switch off, with a human in charge.",
    services: ["workflow-automation", "ai-chatbots-and-assistants", "ai-and-data-solutions"],
    outcomes: ["Automated workflows", "WhatsApp and web chatbots", "AI assistants", "Dashboards from your data"],
    lead: "Daksha Bordekar",
  },
  {
    slug: "grovia",
    name: "Grovia",
    short: "Grovia",
    discipline: "Digital Marketing",
    accent: "#16A34A",
    accentSoft: "#E8F7EE",
    logo: "/brand/grovia.webp",
    oneLiner: "Get found, get chosen, get customers back.",
    pitch:
      "Grovia handles the marketing that brings customers in: search, AI search, Google and Meta ads, social media and your Google Business Profile. Clear reports, no vanity numbers.",
    promise: "Monthly reports in plain language: what we spent, what it brought, what we change next.",
    services: ["seo-and-geo", "google-and-meta-ads", "social-media-marketing", "google-business-profile"],
    outcomes: ["Higher search rankings", "Visibility in AI answers", "Leads from ads", "More local enquiries"],
    lead: "Yazhini Phalanivel", // CHECK: taken from the current site
  },
];

export type Service = {
  slug: string;
  name: string;
  company: CompanySlug;
  summary: string;
  intro: string;
  includes: string[];
  idealFor: string[];
  faqs: { q: string; a: string }[];
  keywords: string[];
};

export const services: Service[] = [
  // ---------------- Design Studio ----------------
  {
    slug: "brand-identity",
    name: "Logo & Brand Identity",
    company: "design-studio",
    summary: "A logo and visual identity that makes your business instantly recognisable.",
    intro:
      "We start with your business, your customers and your competitors, then design a logo and a complete identity around it: colours, typography, and how it all appears on a shop board, an Instagram post or an invoice.",
    includes: [
      "Discovery call and competitor review",
      "Logo concepts with revisions",
      "Colour palette and typography",
      "Logo variations for every use (icon, horizontal, mono)",
      "Brand guidelines document",
      "Source files and print-ready exports",
    ],
    idealFor: ["New businesses and startups", "Shops and restaurants refreshing their look", "Companies launching a new product"],
    faqs: [
      { q: "Do I own the logo?", a: "Yes. Once the project is paid, the logo, source files and all usage rights are yours." },
      { q: "Can you redesign an existing logo?", a: "Yes. We can refresh your current logo so existing customers still recognise it, or design a new one from scratch." },
    ],
    keywords: ["logo design Chennai", "brand identity design", "branding agency India"],
  },
  {
    slug: "social-media-creatives",
    name: "Social Media Creatives",
    company: "design-studio",
    summary: "Scroll-stopping posts, reels covers and ad creatives in your brand style.",
    intro:
      "Consistent, on-brand content for Instagram, LinkedIn, Facebook and WhatsApp. We design posts, carousels, story templates and ad creatives your team can reuse.",
    includes: ["Post and carousel designs", "Story and reel cover templates", "Ad creatives for Meta and Google", "Festival and offer campaigns", "Editable templates for your team"],
    idealFor: ["Brands posting every week", "Businesses running paid ads", "Teams without an in-house designer"],
    faqs: [
      { q: "Can you also post them for us?", a: "Yes. Grovia, our marketing company, can plan, schedule and manage your social media using the same designs." },
    ],
    keywords: ["social media post design", "Instagram creatives Chennai"],
  },
  {
    slug: "print-and-event-design",
    name: "Print, Event & Collateral Design",
    company: "design-studio",
    summary: "Business cards, banners, posters, ID cards and brochures, ready for the printer.",
    intro:
      "Everything that gets printed: visiting cards, letterheads, flex banners, standees, posters, brochures, menus and event ID cards, all delivered in the exact sizes and formats your printer needs.",
    includes: ["Visiting cards and letterheads", "Flex banners, standees and posters", "Brochures, menus and flyers", "Event ID cards and badges", "Print-ready files with bleed and CMYK"],
    idealFor: ["Shops and restaurants", "Events, colleges and conferences", "Companies needing stationery"],
    faqs: [{ q: "Do you handle printing?", a: "We prepare print-ready files and can coordinate with a printer you choose." }],
    keywords: ["banner design Chennai", "visiting card design", "event ID card design"],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    company: "design-studio",
    summary: "Interfaces for websites and apps that look premium and are easy to use.",
    intro:
      "We design how your website or app looks and works, screen by screen, in Figma. Designs are handed to Fenixa, our software company, so what gets built matches what you approved.",
    includes: ["User flows and wireframes", "High-fidelity screens in Figma", "Clickable prototype", "Design system and components", "Developer handoff"],
    idealFor: ["New apps and websites", "Products that feel dated or confusing"],
    faqs: [{ q: "Can you design and build?", a: "Yes. The studio designs it and Fenixa builds it, with one point of contact for you." }],
    keywords: ["UI UX design Chennai", "app design agency"],
  },
  // ---------------- Fenixa ----------------
  {
    slug: "website-development",
    name: "Website Development",
    company: "fenixa-solutions",
    summary: "Fast, mobile-first websites that rank on Google and turn visitors into enquiries.",
    intro:
      "From a five-page business site to a full web platform, we build websites that load fast, work on every phone, rank on search engines and make it easy for customers to contact you.",
    includes: [
      "Business websites and landing pages",
      "E-commerce and online ordering",
      "Web apps, dashboards and portals",
      "SEO-ready structure and analytics",
      "Hosting, domain and email setup",
      "Maintenance and updates after launch",
    ],
    idealFor: ["Local businesses going online", "Startups launching a product", "Companies replacing an outdated site"],
    faqs: [
      { q: "How long does a website take?", a: "A focused business website usually takes a few weeks. We give you a written timeline with the quote before we start." },
      { q: "Will I be able to update it myself?", a: "Yes, if you want to. We can add an editor for text, images and blog posts, or handle updates for you." },
    ],
    keywords: ["website development Chennai", "web design company India", "ecommerce website development"],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    company: "fenixa-solutions",
    summary: "iOS and Android apps for customers, staff and operations.",
    intro:
      "We design and build mobile apps for ordering, bookings, delivery, field teams and internal operations, with an admin panel to run it all and publishing on the App Store and Play Store.",
    includes: ["Android and iOS apps", "Admin dashboard", "Payments, notifications and maps", "App Store and Play Store publishing", "Updates and support"],
    idealFor: ["Restaurants and shops taking orders", "Service businesses with bookings", "Startups building an MVP"],
    faqs: [{ q: "Do you build for both Android and iOS?", a: "Yes. We usually build one cross-platform app that runs on both, which keeps cost and maintenance down." }],
    keywords: ["mobile app development Chennai", "Android app developers India"],
  },
  {
    slug: "custom-software-and-saas",
    name: "Custom Software & SaaS",
    company: "fenixa-solutions",
    summary: "Internal tools, portals and SaaS products built around how you actually work.",
    intro:
      "When spreadsheets and off-the-shelf apps stop fitting, we build software around your process: CRMs, inventory, billing, client portals and full SaaS platforms. It is the same kind of work behind InternalX, our own operations platform.",
    includes: ["Requirements and architecture", "Web-based internal tools and CRMs", "Multi-user roles and permissions", "SaaS platforms with subscriptions", "Integrations with your existing tools"],
    idealFor: ["Growing SMEs", "Founders building a product", "Teams stuck in spreadsheets"],
    faqs: [{ q: "Who owns the code?", a: "You do. We hand over the code, documentation and access to everything we set up." }],
    keywords: ["custom software development Chennai", "SaaS development company India"],
  },
  {
    slug: "cloud-and-devops",
    name: "Cloud, Hosting & DevOps",
    company: "fenixa-solutions",
    summary: "Reliable hosting, deployments and monitoring on AWS, Google Cloud, Azure or your own servers.",
    intro:
      "We set up and look after the infrastructure behind your software: servers, containers, backups, monitoring and automatic deployments, so releases are routine and downtime is rare.",
    includes: ["Cloud setup and migration", "Docker and CI/CD pipelines", "Backups and disaster recovery", "Monitoring and alerts", "Cost reviews"],
    idealFor: ["Products moving to production", "Teams with fragile manual deployments"],
    faqs: [{ q: "Can you work with our existing server?", a: "Yes. We review what you have first and improve it rather than replace it for the sake of it." }],
    keywords: ["DevOps services India", "AWS setup Chennai"],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    company: "fenixa-solutions",
    summary: "Security reviews and hardening for your websites, apps, cloud and team.",
    intro:
      "We find weak points before someone else does: website and app security testing, cloud and access reviews, secure coding practices and simple training for your team.",
    includes: ["Website and app security testing", "Cloud and access control review", "Secrets and password hygiene", "Secure code review", "Clear report with fixes in priority order"],
    idealFor: ["Businesses handling customer data", "Startups preparing for clients or investors"],
    faqs: [{ q: "Will testing break our live site?", a: "No. Testing is agreed in writing beforehand and planned so your customers are not affected." }],
    keywords: ["cybersecurity services Chennai", "website security audit India"],
  },
  // ---------------- PerSyniX ----------------
  {
    slug: "workflow-automation",
    name: "Workflow Automation",
    company: "persynix",
    summary: "Connect your apps and automate follow-ups, data entry and reports.",
    intro:
      "We map how work moves through your business, then automate the repetitive steps with tools like n8n, Make and Zapier or custom code: leads into your CRM, invoices out on time, reports in your inbox every morning.",
    includes: ["Process mapping", "Automations with n8n, Make or Zapier", "CRM, sheets, email and WhatsApp integrations", "Error alerts and logs", "Handover and training"],
    idealFor: ["Teams doing the same task every day", "Businesses using many disconnected apps"],
    faqs: [{ q: "What if an automation fails?", a: "Every automation has alerts and logs, so failures are visible and fixed quickly rather than silent." }],
    keywords: ["business process automation India", "n8n automation agency"],
  },
  {
    slug: "ai-chatbots-and-assistants",
    name: "AI Chatbots & Assistants",
    company: "persynix",
    summary: "WhatsApp and website assistants that answer customers and capture leads, day and night.",
    intro:
      "We build AI assistants trained on your products, prices and policies. They answer common questions, take enquiries and bookings, and hand over to a person when they should.",
    includes: ["Website and WhatsApp chatbots", "Answers from your own documents", "Lead capture into your CRM", "Human handover rules", "Usage reports"],
    idealFor: ["Businesses with repeat customer questions", "Teams missing enquiries after hours"],
    faqs: [{ q: "Will the bot make things up?", a: "We limit it to your approved information and set clear rules for when it should hand over to your team." }],
    keywords: ["AI chatbot development India", "WhatsApp chatbot for business"],
  },
  {
    slug: "ai-and-data-solutions",
    name: "AI & Data Solutions",
    company: "persynix",
    summary: "Machine learning, analytics and dashboards that turn your data into decisions.",
    intro:
      "From clean dashboards to custom machine learning models, we help you use the data you already have: forecasting, classification, document processing and analytics.",
    includes: ["Data cleanup and pipelines", "Dashboards and reports", "Custom ML models", "Document and image processing", "AI features inside your product"],
    idealFor: ["Companies sitting on unused data", "Products adding AI features"],
    faqs: [{ q: "Do we need a lot of data?", a: "Not always. We check what you have first and tell you honestly whether AI is worth it." }],
    keywords: ["AI ML development company India", "data analytics services Chennai"],
  },
  // ---------------- Grovia ----------------
  {
    slug: "seo-and-geo",
    name: "SEO & GEO",
    company: "grovia",
    summary: "Rank on Google and get recommended in AI answers from ChatGPT, Gemini and Perplexity.",
    intro:
      "Search has changed. People still Google, and they now also ask AI assistants. We optimise your site for both: technical SEO, content, local search and generative engine optimisation (GEO) so AI tools understand and cite your business.",
    includes: ["Technical SEO audit and fixes", "Keyword and content strategy", "Local SEO for your area", "GEO: structured data, llms.txt and AI-ready content", "Monthly ranking and traffic reports"],
    idealFor: ["Businesses that depend on enquiries", "Sites with traffic but no leads"],
    faqs: [
      { q: "What is GEO?", a: "Generative engine optimisation: making your business easy for AI assistants to find, understand and recommend, alongside classic search engines." },
      { q: "How soon will we see results?", a: "Technical fixes help quickly; rankings build over months. We report progress every month so you can see the trend." },
    ],
    keywords: ["SEO company Chennai", "GEO generative engine optimisation", "local SEO India"],
  },
  {
    slug: "google-and-meta-ads",
    name: "Google & Meta Ads",
    company: "grovia",
    summary: "Paid campaigns on Google, Instagram and Facebook that bring measurable leads.",
    intro:
      "We plan, run and improve ad campaigns with clear goals and tracking from the first day, so you know what each rupee or dollar brought in.",
    includes: ["Campaign strategy and targeting", "Ad copy and creatives with the Design Studio", "Conversion tracking", "Weekly optimisation", "Plain-language monthly reports"],
    idealFor: ["Launches and offers", "Businesses wanting leads this month"],
    faqs: [{ q: "Is the ad budget included in your fee?", a: "No. You pay ad platforms directly and keep full ownership of your ad accounts." }],
    keywords: ["Google Ads agency Chennai", "Meta ads management India"],
  },
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    company: "grovia",
    summary: "A steady, on-brand presence on Instagram, LinkedIn and Facebook.",
    intro:
      "Content calendars, scripts for reels, posting and community management, with designs from the Design Studio so everything looks like one brand.",
    includes: ["Monthly content calendar", "Reel and video scripts", "Posting and scheduling", "Comment and message handling", "Monthly insights"],
    idealFor: ["Brands that want to post consistently", "Founders without time for social media"],
    faqs: [{ q: "Do you shoot videos?", a: "We write scripts and plan shoots; production can be arranged per project." }],
    keywords: ["social media marketing Chennai", "Instagram marketing agency"],
  },
  {
    slug: "google-business-profile",
    name: "Google Business Profile & Local SEO",
    company: "grovia",
    summary: "Show up on Google Maps when people nearby search for what you sell.",
    intro:
      "For shops, restaurants, clinics and service businesses, your Google Business Profile is often the first impression. We set it up properly and keep it active with photos, posts and review replies.",
    includes: ["Profile setup and verification help", "Categories, services and photos", "Weekly posts and offers", "Review strategy and replies", "Local citations"],
    idealFor: ["Shops and restaurants", "Clinics and service businesses", "Anyone relying on walk-ins"],
    faqs: [{ q: "Can you get us more reviews?", a: "We set up simple ways for happy customers to leave reviews. We never buy or fake reviews." }],
    keywords: ["Google My Business optimisation Chennai", "local SEO for shops"],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const companyBySlug = (slug: string) => companies.find((c) => c.slug === slug);
export const servicesFor = (c: CompanySlug) => services.filter((s) => s.company === c);

/** Needs a visitor can pick in the "What do you need?" builder. */
export const needs: { id: string; label: string; company: CompanySlug; service: string }[] = [
  { id: "logo", label: "Logo & branding", company: "design-studio", service: "brand-identity" },
  { id: "creatives", label: "Social media designs", company: "design-studio", service: "social-media-creatives" },
  { id: "print", label: "Banners, cards & print", company: "design-studio", service: "print-and-event-design" },
  { id: "website", label: "A website", company: "fenixa-solutions", service: "website-development" },
  { id: "store", label: "Online store or ordering", company: "fenixa-solutions", service: "website-development" },
  { id: "app", label: "A mobile app", company: "fenixa-solutions", service: "mobile-app-development" },
  { id: "software", label: "Custom software or CRM", company: "fenixa-solutions", service: "custom-software-and-saas" },
  { id: "security", label: "Security check", company: "fenixa-solutions", service: "cybersecurity" },
  { id: "automation", label: "Automate repetitive work", company: "persynix", service: "workflow-automation" },
  { id: "chatbot", label: "AI chatbot", company: "persynix", service: "ai-chatbots-and-assistants" },
  { id: "seo", label: "Rank on Google & AI", company: "grovia", service: "seo-and-geo" },
  { id: "ads", label: "Google & Meta ads", company: "grovia", service: "google-and-meta-ads" },
  { id: "social", label: "Manage our social media", company: "grovia", service: "social-media-marketing" },
  { id: "maps", label: "Show up on Google Maps", company: "grovia", service: "google-business-profile" },
];

export const process = [
  { n: "01", title: "Talk", text: "A short call or WhatsApp chat about your business, goals and budget. No jargon, no obligation." },
  { n: "02", title: "Plan & quote", text: "A written scope, timeline and fixed quote, with the right companies from the group on your team." },
  { n: "03", title: "Design", text: "You see the look and feel before anything is built, and changes are part of the plan." },
  { n: "04", title: "Build", text: "Regular updates you can actually follow. One point of contact owns your project end to end." },
  { n: "05", title: "Launch & grow", text: "We launch, hand over everything you own, then stay on for support, marketing and improvements." },
];

export const principles = [
  { title: "One point of contact", text: "Design, software, automation and marketing, coordinated by one person who owns your project." },
  { title: "Written quotes, no surprises", text: "Scope, price and timeline agreed in writing before work starts." },
  { title: "You own everything", text: "Code, designs, accounts and data are yours, handed over with documentation." },
  { title: "Confidential by default", text: "We are happy to sign an NDA before you share your idea." },
  { title: "Built to be found", text: "Every website ships fast, mobile-first, and ready for Google and AI search." },
  { title: "Here after launch", text: "Support, updates and growth work continue for as long as you want them." },
];

export const audiences = [
  {
    title: "For local businesses",
    kicker: "Chennai and across India",
    text: "Shops, restaurants, clinics, schools and service businesses that want to look professional, be found on Google and Maps, and take orders and bookings online.",
    points: ["Logo, boards and menus", "Website or ordering app", "Google Maps and reviews", "Instagram that brings customers"],
  },
  {
    title: "For startups & global teams",
    kicker: "India, the Middle East, Europe, the US",
    text: "Founders and companies that need a dependable product team: MVPs, SaaS platforms, AI features and growth marketing, delivered remotely with clear communication and overlap with your working hours.",
    points: ["MVPs and SaaS platforms", "AI and automation", "Cloud and security", "Launch and growth marketing"],
  },
];

/** CHECK: confirm names, titles and who is listed before launch. LinkedIn links are from the current site. */
export const people = [
  { name: "Santhosh V", role: "Founder & Managing Director", org: "Dropwing Groups", linkedin: "https://www.linkedin.com/in/santhosh---v" },
  { name: "Johan J Anil", role: "Co-founder & CEO", org: "Dropwing Design Studio", linkedin: "https://www.linkedin.com/in/johan-j-anil/" },
  { name: "Ashwin Kumaran", role: "Co-founder & CEO", org: "Fenixa Solutions", linkedin: "https://www.linkedin.com/in/ashwin-kumaran-92b6b831b/" },
  { name: "Daksha Bordekar", role: "Co-founder & CEO", org: "PerSyniX", linkedin: "https://www.linkedin.com/in/daksha-bordekar-630a46303/" },
  { name: "Yazhini Phalanivel", role: "CEO", org: "Grovia", linkedin: "https://www.linkedin.com/in/yazhini-phalanivel-2403b433a/" },
];

/**
 * Work. CHECK: client projects are written without client names.
 * Get each client's permission before naming them or adding screenshots.
 */
export const work = [
  {
    title: "InternalX",
    client: "Built in-house by Fenixa Solutions",
    company: "fenixa-solutions" as CompanySlug,
    category: "Operations platform",
    summary:
      "The group's own operations platform: tasks, projects, tickets, timesheets, expenses, CRM and team chat with role-based access for interns, staff and leadership, plus an MCP server so AI tools can work inside it.",
    tags: ["SaaS", "Role-based access", "AI-ready (MCP)"],
  },
  {
    title: "Courier management platform",
    client: "International courier business",
    company: "fenixa-solutions" as CompanySlug,
    category: "Logistics SaaS",
    summary:
      "Shipment booking, tracking and an admin console for an international courier operation, built as a multi-user web platform.",
    tags: ["Web platform", "Admin console", "Integrations"],
  },
  {
    title: "Food brand app & website",
    client: "Restaurant brand, Chennai",
    company: "fenixa-solutions" as CompanySlug,
    category: "Ordering app",
    summary: "A website and ordering app for a local food brand, designed so regulars can reorder in a few taps.",
    tags: ["Mobile app", "Website", "Local business"],
  },
  {
    title: "Event identity & print",
    client: "Student technology events, Chennai",
    company: "design-studio" as CompanySlug,
    category: "Brand & print",
    summary: "Identity, social media creatives, posters, banners and ID cards for large student tech events.",
    tags: ["Identity", "Social", "Print"],
  },
];

export const faqs = [
  { q: "Where is Dropwing Groups based?", a: "We are based in Chennai, Tamil Nadu, India, and work with clients across India and internationally, in person or remotely." },
  { q: "What does Dropwing Groups do?", a: "Dropwing Groups is a group of four companies: Dropwing Design Studio (branding and design), Fenixa Solutions (websites, apps, software and cybersecurity), PerSyniX (AI and automation) and Grovia (digital marketing, SEO and ads)." },
  { q: "Do you work with international clients?", a: "Yes. We work remotely with clients outside India, with written scopes, regular updates and meeting times that overlap with your working hours." },
  { q: "How much does a project cost?", a: "It depends on scope. After a short call we send a written quote with a fixed price and timeline, so you know the cost before work begins." },
  { q: "Do I own the code and designs?", a: "Yes. When the project is paid for, the code, designs, files and accounts are yours, handed over with documentation." },
  { q: "Will you sign an NDA?", a: "Yes. We are happy to sign a non-disclosure agreement before you share details of your idea or business." },
  { q: "Do I need to deal with four different companies?", a: "No. You get one point of contact who brings in the right people from each company and owns the outcome." },
  { q: "Is Dropwing Groups a registered company?", a: `Yes. Dropwing Groups is a registered MSME in India (Udyam registration ${"UDYAM-TN-24-0165743"}).` },
];

export const industries = [
  {
    slug: "restaurants-and-food",
    name: "Restaurants & food brands",
    problem: "Customers find you on Google Maps and Instagram first, then expect to order in a few taps.",
    solution: "Menu and brand design, an ordering website or app, Google Business Profile, and Instagram that fills tables.",
    services: ["brand-identity", "mobile-app-development", "google-business-profile", "social-media-marketing"],
  },
  {
    slug: "retail-and-shops",
    name: "Retail shops & showrooms",
    problem: "Walk-ins depend on being found nearby, and repeat customers want to buy without visiting.",
    solution: "Shop boards and print, an online store, local SEO and WhatsApp-based ordering and follow-ups.",
    services: ["print-and-event-design", "website-development", "google-business-profile", "ai-chatbots-and-assistants"],
  },
  {
    slug: "clinics-and-healthcare",
    name: "Clinics & healthcare",
    problem: "Patients search, compare reviews and want to book without calling during busy hours.",
    solution: "A trustworthy website with appointment requests, a booking assistant, local SEO and careful data security.",
    services: ["website-development", "ai-chatbots-and-assistants", "google-business-profile", "cybersecurity"],
  },
  {
    slug: "schools-colleges-and-events",
    name: "Schools, colleges & events",
    problem: "Admissions and events need a strong identity, a clear website and lots of creatives, fast.",
    solution: "Event identities, posters, ID cards and social campaigns, plus websites and registration systems.",
    services: ["print-and-event-design", "social-media-creatives", "website-development", "workflow-automation"],
  },
  {
    slug: "logistics-and-operations",
    name: "Logistics & operations",
    problem: "Bookings, tracking, billing and staff updates live in spreadsheets and phone calls.",
    solution: "Custom portals and internal tools, automated updates to customers, dashboards and secure cloud hosting.",
    services: ["custom-software-and-saas", "workflow-automation", "ai-and-data-solutions", "cloud-and-devops"],
  },
  {
    slug: "startups-and-saas",
    name: "Startups & SaaS",
    problem: "You need a product, a brand and first customers, with a small budget and no time to manage five vendors.",
    solution: "MVP design and build, AI features, launch branding and growth marketing from one accountable team.",
    services: ["ui-ux-design", "custom-software-and-saas", "ai-and-data-solutions", "seo-and-geo"],
  },
];

export const nav = [
  { href: "/companies/", label: "Companies" },
  { href: "/services/", label: "Services" },
  { href: "/industries/", label: "Industries" },
  { href: "/work/", label: "Work" },
  { href: "/about/", label: "About" },
  { href: "/careers/", label: "Careers" },
];
