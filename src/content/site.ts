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
    "Dropwing Groups is a Chennai group of four companies for brand design, software and apps, AI and automation, and digital marketing, with one point of contact.",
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
  hours: "Monday to Saturday, 10:00 to 19:00 IST", // CHECK: confirm working hours and the "reply within one working day" promise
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
    services: ["brand-identity", "social-media-creatives", "print-and-event-design", "ui-ux-design", "packaging-design", "pitch-decks", "motion-and-video", "illustration-and-icons"],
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
      "ecommerce-development",
      "api-integrations",
      "cloud-and-devops",
      "devsecops",
      "cloud-migration",
      "cybersecurity",
      "security-testing",
      "maintenance-and-support",
    ],
    outcomes: ["Fast, SEO-ready websites", "iOS and Android apps", "Dashboards and portals", "Automated, secure deployments", "Security testing reports", "Lower cloud bills"],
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
    services: ["ai-agents", "rag-assistants", "ai-chatbots-and-assistants", "ai-integration", "workflow-automation", "machine-learning", "computer-vision", "ai-and-data-solutions"],
    outcomes: ["AI agents with approvals", "Answers from your own documents", "Automated workflows", "Forecasts and predictions", "Vision systems on site", "Dashboards from your data"],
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
    services: ["seo-and-geo", "google-and-meta-ads", "social-media-marketing", "google-business-profile", "content-and-copywriting", "email-and-whatsapp-marketing", "analytics-and-tracking", "reviews-and-reputation", "creator-campaigns"],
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
      { q: "Do you design ready-to-post sets?", a: "Yes. We deliver each month's designs as a ready set with captions space and sizes for every platform, plus editable templates for your team." },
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
      "We design how your website or app looks and works, screen by screen, in Figma, and hand over developer-ready specs and components so what gets built matches what you approved.",
    includes: ["User flows and wireframes", "High-fidelity screens in Figma", "Clickable prototype", "Design system and components", "Developer handoff"],
    idealFor: ["New apps and websites", "Products that feel dated or confusing"],
    faqs: [{ q: "Do you test designs with users?", a: "Yes. We can run quick tests with a clickable prototype before development, so problems are fixed while they are cheap to fix." }],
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
    name: "Data Pipelines & Dashboards",
    company: "persynix",
    summary: "Clean data pipelines and live dashboards that turn scattered data into decisions.",
    intro:
      "From clean dashboards to custom machine learning models, we help you use the data you already have: forecasting, classification, document processing and analytics.",
    includes: ["Data cleanup and pipelines", "Warehouse or database setup", "Live dashboards and reports", "Document and form data extraction", "Scheduled reports by email or WhatsApp"],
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
    includes: ["Campaign strategy and targeting", "Ad copy and creatives", "Conversion tracking", "Weekly optimisation", "Plain-language monthly reports"],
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
  // ---------------- Design Studio (added) ----------------
  {
    slug: "packaging-design",
    name: "Packaging & Label Design",
    company: "design-studio",
    summary: "Boxes, pouches, labels and bottle wraps that stand out on a shelf and print correctly.",
    intro:
      "Packaging is often the first thing a customer touches. We design boxes, pouches, labels and wraps around your brand, with the dielines, barcodes and regulatory text placed correctly so the printer gets files that just work.",
    includes: ["Packaging concepts and mockups", "Labels, stickers and bottle wraps", "Dielines and print specifications", "Barcode and mandatory label areas", "Print-ready files for your converter"],
    idealFor: ["Food, cosmetic and consumer brands", "Products moving into retail or e-commerce", "Brands refreshing tired packaging"],
    faqs: [
      { q: "Do you work from my printer's dieline?", a: "Yes. Send us the dieline from your printer and we design to it exactly. If you don't have one yet, we can draft it with you." },
      { q: "Can you show it in 3D before printing?", a: "Yes. You see realistic mockups of the box or label before anything goes to print." },
    ],
    keywords: ["packaging design Chennai", "label design India", "product packaging designer"],
  },
  {
    slug: "pitch-decks",
    name: "Pitch Decks & Presentations",
    company: "design-studio",
    summary: "Investor decks, sales decks and company profiles that read clearly and look premium.",
    intro:
      "We turn your story and numbers into a deck people actually follow: clear structure, one idea per slide, charts that make the point, and a design system your team can keep using.",
    includes: ["Story structure and slide outline", "Slide design in Google Slides, PowerPoint or Keynote", "Charts, diagrams and icons", "Company profile and sales deck versions", "Editable master template"],
    idealFor: ["Founders raising funds", "Sales teams pitching clients", "Companies preparing a company profile"],
    faqs: [{ q: "Can you work in our existing template?", a: "Yes. We can polish your current template or design a new master that your team can reuse." }],
    keywords: ["pitch deck design India", "presentation design Chennai", "investor deck designer"],
  },
  {
    slug: "motion-and-video",
    name: "Motion Graphics & Video Editing",
    company: "design-studio",
    summary: "Reels, explainers, logo animations and edited videos that keep people watching.",
    intro:
      "Short-form video is where attention is. We edit reels and ads, animate logos and explainers, and add captions and motion graphics in your brand style, sized for every platform.",
    includes: ["Reels and short ad edits", "Logo animation and intros", "Explainer and product videos", "Captions, subtitles and motion text", "Exports for Instagram, YouTube and LinkedIn"],
    idealFor: ["Brands posting reels every week", "Product launches and campaigns", "Event highlight videos"],
    faqs: [{ q: "Do you shoot the video too?", a: "We focus on editing and motion graphics. Share your raw footage, or we can create animated videos that need no shoot at all." }],
    keywords: ["motion graphics Chennai", "reel editing services", "logo animation India"],
  },
  {
    slug: "illustration-and-icons",
    name: "Illustration & Icon Sets",
    company: "design-studio",
    summary: "Custom illustrations, mascots and icon sets that make your brand feel your own.",
    intro:
      "Stock images make every brand look the same. We draw custom illustrations, characters and icon families for websites, apps, packaging and social media, all in one consistent style.",
    includes: ["Spot and hero illustrations", "Mascots and characters", "Icon sets for web and apps", "Infographics", "Vector source files"],
    idealFor: ["Apps and SaaS products", "Brands building a distinct look", "Education and children's content"],
    faqs: [{ q: "Will I get vector files?", a: "Yes. Every illustration and icon is delivered as editable vector files plus web-ready exports." }],
    keywords: ["custom illustration India", "icon set design", "mascot design Chennai"],
  },
  // ---------------- Fenixa (added) ----------------
  {
    slug: "devsecops",
    name: "DevSecOps & CI/CD",
    company: "fenixa-solutions",
    summary: "Automated build, test and deploy pipelines with security checks built in.",
    intro:
      "Every change you ship should be tested, scanned and deployed the same way, every time. We set up pipelines that build and test your code, scan dependencies and containers for known vulnerabilities, keep secrets out of the repository and deploy with one click or automatically.",
    includes: ["CI/CD pipelines on GitHub Actions, GitLab or similar", "Automated tests in the pipeline", "Dependency, container and secret scanning", "Infrastructure as code", "Staging and production environments", "Rollback and release process"],
    idealFor: ["Teams deploying by hand today", "Products that need audit-ready security", "Startups scaling their engineering"],
    faqs: [
      { q: "What is DevSecOps, in plain words?", a: "It means security checks run automatically every time code changes, instead of once a year. Problems are caught before they reach your customers." },
      { q: "Can you work with our existing repository?", a: "Yes. We add pipelines and checks to your current codebase without changing how your developers write code." },
    ],
    keywords: ["DevSecOps services India", "CI/CD pipeline setup", "DevOps company Chennai"],
  },
  {
    slug: "cloud-migration",
    name: "Cloud Migration & Cost Optimisation",
    company: "fenixa-solutions",
    summary: "Move to the cloud safely, then stop paying for what you don't use.",
    intro:
      "We plan and carry out moves from shared hosting or on-premise servers to AWS, Google Cloud or Azure, with backups and a rollback plan. For teams already in the cloud, we review the bill line by line and right-size what's running.",
    includes: ["Current setup and cost review", "Migration plan with downtime window", "Data and application migration", "Right-sizing and reserved capacity", "Cost alerts and monthly review"],
    idealFor: ["Businesses outgrowing shared hosting", "Teams with a rising cloud bill", "Companies moving off old servers"],
    faqs: [{ q: "Will my site go down during the move?", a: "We plan the move to avoid downtime, and where a short switchover is needed, we schedule it at a time you choose." }],
    keywords: ["cloud migration services India", "AWS cost optimisation", "cloud consulting Chennai"],
  },
  {
    slug: "security-testing",
    name: "Security Testing (VAPT)",
    company: "fenixa-solutions",
    summary: "Vulnerability assessment and penetration testing for websites, apps, APIs and cloud.",
    intro:
      "We test your systems the way an attacker would, with your written permission and within an agreed scope, then give you a clear report: what we found, how serious it is, and exactly how to fix it. After you fix, we retest.",
    includes: ["Scope and rules of engagement in writing", "Web, mobile app and API testing", "Cloud and network configuration review", "Report with severity and fix steps", "Retest after fixes"],
    idealFor: ["Products handling customer data", "Companies preparing for client security reviews", "Apps before a major launch"],
    faqs: [
      { q: "Is the testing safe for my live system?", a: "We agree the scope, timing and methods with you first, and can test a staging copy instead of production." },
      { q: "Is the report confidential?", a: "Yes. We sign an NDA and share the report only with the people you name." },
    ],
    keywords: ["VAPT services Chennai", "penetration testing India", "web application security testing"],
  },
  {
    slug: "api-integrations",
    name: "APIs & System Integrations",
    company: "fenixa-solutions",
    summary: "Connect your website, apps, payment gateways, CRM and ERP so data flows on its own.",
    intro:
      "When systems don't talk to each other, people copy data by hand. We design and build APIs and integrations between your software, payment gateways, logistics partners, accounting tools and CRMs, with logging so you can see every sync.",
    includes: ["REST and webhook APIs", "Payment gateway integration", "CRM, ERP and accounting integrations", "Shipping and logistics partner APIs", "Logging, retries and alerts"],
    idealFor: ["Businesses copying data between tools", "Products adding payments or partners", "Companies replacing spreadsheets"],
    faqs: [{ q: "Can you integrate with a tool that has no public API?", a: "Often yes, through exports, webhooks or the tool's partner options. We check what's possible before we quote." }],
    keywords: ["API development India", "payment gateway integration", "system integration Chennai"],
  },
  {
    slug: "ecommerce-development",
    name: "E-commerce Stores",
    company: "fenixa-solutions",
    summary: "Online stores with payments, inventory and delivery, ready to sell from day one.",
    intro:
      "We build online stores on Shopify, WooCommerce or a custom stack, with Indian and international payment gateways, inventory, coupons, shipping integrations and an admin your team can run without help.",
    includes: ["Store design and product setup", "Payment gateway and COD options", "Inventory, coupons and offers", "Shipping and delivery integrations", "Order notifications by email and WhatsApp"],
    idealFor: ["Brands selling online for the first time", "Shops moving off marketplaces", "D2C brands scaling up"],
    faqs: [{ q: "Shopify or custom?", a: "Shopify is fastest for most stores. We recommend custom only when your business needs something a platform can't do, and explain why." }],
    keywords: ["ecommerce website development Chennai", "Shopify developer India", "online store development"],
  },
  {
    slug: "maintenance-and-support",
    name: "Maintenance & Support Plans",
    company: "fenixa-solutions",
    summary: "Updates, backups, monitoring and fixes on a simple monthly plan.",
    intro:
      "Software needs care after launch. Our plans cover security updates, backups, uptime monitoring, small changes and a clear way to reach us when something breaks, for websites and apps we built or ones built by someone else.",
    includes: ["Security and dependency updates", "Daily backups and restore tests", "Uptime monitoring and alerts", "Monthly hours for changes", "Priority support channel"],
    idealFor: ["Businesses without an in-house developer", "Sites built by a previous agency", "Apps that must stay online"],
    faqs: [{ q: "Can you support a site you didn't build?", a: "Yes. We start with a short audit so we know what we're taking on, then put it on a plan." }],
    keywords: ["website maintenance Chennai", "app support services India", "AMC website"],
  },
  // ---------------- PerSyniX (added) ----------------
  {
    slug: "ai-agents",
    name: "AI Agents",
    company: "persynix",
    summary: "AI that carries out multi-step work: research, drafting, updating systems, with you in control.",
    intro:
      "An AI agent doesn't just answer; it acts. We build agents that read emails and documents, look things up, draft replies, update your CRM or sheets and hand anything uncertain to a person, with logs of every step and limits on what they're allowed to do.",
    includes: ["Use-case and risk review", "Agents connected to your tools", "Approval steps for anything important", "Action logs and monitoring", "Cost and usage controls"],
    idealFor: ["Teams drowning in repetitive admin", "Sales and support operations", "Back-office processes with clear rules"],
    faqs: [{ q: "Will the agent act without asking?", a: "Only where you allow it. Anything that sends, pays or changes important data can be set to wait for a person's approval." }],
    keywords: ["AI agent development India", "agentic AI services", "AI automation Chennai"],
  },
  {
    slug: "rag-assistants",
    name: "RAG Knowledge Assistants",
    company: "persynix",
    summary: "Assistants that answer from your own documents, with sources, not from guesswork.",
    intro:
      "Retrieval-augmented generation (RAG) lets an AI answer using your manuals, policies, contracts and knowledge base, and show where each answer came from. We build these for internal teams and for customers, with access controls so people only see what they're allowed to.",
    includes: ["Document ingestion and cleanup", "Search index and embeddings", "Answers with source links", "Role-based access to documents", "Quality testing and feedback loop"],
    idealFor: ["Support teams answering the same questions", "Companies with large policy or product documents", "Training and onboarding"],
    faqs: [
      { q: "What is RAG?", a: "It's a way of making an AI look up the right passages in your documents first, then answer from them, so answers are grounded in your content." },
      { q: "Is our data used to train public models?", a: "No. We use providers and settings that don't train on your data, or can host models privately when needed." },
    ],
    keywords: ["RAG development India", "AI knowledge base assistant", "document chatbot Chennai"],
  },
  {
    slug: "ai-integration",
    name: "AI Integration for Existing Apps",
    company: "persynix",
    summary: "Add AI features to the software you already have: summaries, search, extraction, writing help.",
    intro:
      "You don't need a new product to use AI. We add features like smart search, document extraction, summaries, classification and writing assistance to your existing website, app or internal tool, using the right model for the job and keeping costs predictable.",
    includes: ["Feature and model selection", "Integration with OpenAI, Anthropic, Google or open models", "Prompt design and evaluation", "Guardrails and fallback behaviour", "Usage and cost monitoring"],
    idealFor: ["SaaS products adding AI features", "Internal tools with lots of text", "Teams processing forms and documents"],
    faqs: [{ q: "Which AI model do you use?", a: "Whichever fits the task, budget and privacy needs. We compare options on your real examples before choosing." }],
    keywords: ["LLM integration services", "AI features for apps", "generative AI development India"],
  },
  {
    slug: "machine-learning",
    name: "Custom Machine Learning Models",
    company: "persynix",
    summary: "Forecasting, prediction and classification models trained on your data.",
    intro:
      "When the answer is in your data, a custom model can find it: demand forecasts, churn and risk prediction, lead scoring, anomaly detection. We clean the data, train and test the model honestly, and deploy it where your team can use it.",
    includes: ["Data review and feasibility check", "Feature engineering and training", "Honest accuracy testing", "Deployment as an API or dashboard", "Monitoring and retraining plan"],
    idealFor: ["Businesses with years of sales or operations data", "Teams making repeated predictions by hand", "Products that need scoring or ranking"],
    faqs: [{ q: "How much data do we need?", a: "It depends on the problem. We look at your data first and tell you plainly whether a model will help before you invest." }],
    keywords: ["machine learning development India", "forecasting model services", "ML consulting Chennai"],
  },
  {
    slug: "computer-vision",
    name: "Computer Vision",
    company: "persynix",
    summary: "Software that sees: detection, counting, inspection and reading text from images and video.",
    intro:
      "We build vision systems that detect objects, count items, check quality, read number plates and documents, or watch camera feeds for events, running in the cloud or on edge devices on site.",
    includes: ["Use-case and camera review", "Dataset collection and labelling", "Detection and recognition models", "Edge or cloud deployment", "Alerts and dashboards"],
    idealFor: ["Manufacturing and quality checks", "Retail and footfall analytics", "Fleet, safety and site monitoring"],
    faqs: [{ q: "Can it run without internet?", a: "Yes. Models can run on edge devices on site and send only results or alerts." }],
    keywords: ["computer vision development India", "object detection services", "OCR solutions Chennai"],
  },
  // ---------------- Grovia (added) ----------------
  {
    slug: "content-and-copywriting",
    name: "Content & Copywriting",
    company: "grovia",
    summary: "Website copy, blogs and posts written to rank, persuade and sound like you.",
    intro:
      "Words sell. We write website pages, blogs, product descriptions, ads and social captions that answer real customer questions, use the terms people search for, and keep your brand voice consistent everywhere.",
    includes: ["Website and landing page copy", "SEO blog articles", "Product and service descriptions", "Ad and social captions", "Brand voice guide"],
    idealFor: ["New websites needing copy", "Brands that want to rank with content", "Teams without a writer"],
    faqs: [{ q: "Do you write in Tamil and other languages?", a: "Tell us the languages you need and we'll confirm what we can deliver before we start." }],
    keywords: ["content writing services Chennai", "SEO copywriting India", "website copywriter"],
  },
  {
    slug: "email-and-whatsapp-marketing",
    name: "Email & WhatsApp Marketing",
    company: "grovia",
    summary: "Campaigns and automated messages that bring customers back, sent with their consent.",
    intro:
      "Your existing customers are your cheapest growth. We set up email and WhatsApp Business campaigns, welcome and follow-up sequences and offer broadcasts, only to people who opted in, and measure what each message earns.",
    includes: ["List setup and opt-in forms", "Welcome and follow-up sequences", "Offer and festival campaigns", "WhatsApp Business templates", "Open, click and sales reports"],
    idealFor: ["Shops and restaurants with repeat customers", "E-commerce brands", "Service businesses with follow-ups"],
    faqs: [{ q: "Is bulk WhatsApp messaging allowed?", a: "We only message people who opted in, through approved WhatsApp Business tools and templates, so your number stays in good standing." }],
    keywords: ["WhatsApp marketing services India", "email marketing Chennai", "customer retention campaigns"],
  },
  {
    slug: "analytics-and-tracking",
    name: "Analytics & Conversion Tracking",
    company: "grovia",
    summary: "Know exactly which channel, page and ad brings your enquiries and sales.",
    intro:
      "Most businesses can't say where their customers come from. We set up Google Analytics, Tag Manager, ad pixels and call and WhatsApp tracking properly, then build one simple dashboard that shows what's working.",
    includes: ["Google Analytics 4 and Tag Manager setup", "Meta and Google Ads conversion tracking", "Form, call and WhatsApp click tracking", "Looker Studio dashboard", "Monthly insights"],
    idealFor: ["Businesses running ads", "Sites with forms or online sales", "Owners who want one clear report"],
    faqs: [{ q: "Is tracking privacy-friendly?", a: "We set up consent where required and track actions, not personal details." }],
    keywords: ["GA4 setup services", "conversion tracking India", "marketing analytics Chennai"],
  },
  {
    slug: "reviews-and-reputation",
    name: "Reviews & Reputation",
    company: "grovia",
    summary: "More genuine reviews, thoughtful replies and a reputation that wins the click.",
    intro:
      "People read reviews before they call. We set up simple ways for happy customers to leave genuine reviews, reply to every review professionally, and watch what's said about you online so nothing goes unanswered.",
    includes: ["Review request links, QR codes and messages", "Replies to Google and social reviews", "Monitoring of mentions", "Handling of negative feedback", "Monthly reputation report"],
    idealFor: ["Restaurants, clinics and shops", "Service businesses competing locally", "Brands with unanswered reviews"],
    faqs: [{ q: "Do you post fake reviews?", a: "Never. We only help real customers leave honest reviews, which is also what Google's rules require." }],
    keywords: ["online reputation management India", "Google review management", "review replies Chennai"],
  },
  {
    slug: "creator-campaigns",
    name: "Creator & Influencer Campaigns",
    company: "grovia",
    summary: "Campaigns with creators who actually reach your customers, planned and measured.",
    intro:
      "We find creators whose audience matches your customers, agree clear deliverables, brief them on your brand and track the results with codes and links, so you pay for reach that converts, not just followers.",
    includes: ["Creator search and shortlisting", "Briefs and agreements", "Content review before posting", "Tracking links and codes", "Results report"],
    idealFor: ["Consumer brands and launches", "Restaurants and local events", "D2C products"],
    faqs: [{ q: "Do you work with small creators?", a: "Yes. Smaller local creators often bring better results for local businesses than large accounts." }],
    keywords: ["influencer marketing Chennai", "creator campaigns India", "influencer agency"],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const companyBySlug = (slug: string) => companies.find((c) => c.slug === slug);
export const servicesFor = (c: CompanySlug) => {
  const order = companies.find((x) => x.slug === c)?.services ?? [];
  const list = services.filter((s) => s.company === c);
  return [...order.map((slug) => list.find((s) => s.slug === slug)).filter((s): s is Service => !!s), ...list.filter((s) => !order.includes(s.slug))];
};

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
  { id: "packaging", label: "Packaging or labels", company: "design-studio", service: "packaging-design" },
  { id: "deck", label: "Pitch deck", company: "design-studio", service: "pitch-decks" },
  { id: "video", label: "Reels & motion graphics", company: "design-studio", service: "motion-and-video" },
  { id: "devsecops", label: "DevOps & DevSecOps", company: "fenixa-solutions", service: "devsecops" },
  { id: "vapt", label: "Penetration testing", company: "fenixa-solutions", service: "security-testing" },
  { id: "agent", label: "AI agent", company: "persynix", service: "ai-agents" },
  { id: "rag", label: "AI on our documents (RAG)", company: "persynix", service: "rag-assistants" },
  { id: "ml", label: "ML model or forecasting", company: "persynix", service: "machine-learning" },
  { id: "content", label: "Content & copywriting", company: "grovia", service: "content-and-copywriting" },
  { id: "whatsapp", label: "WhatsApp & email campaigns", company: "grovia", service: "email-and-whatsapp-marketing" },
];

export const process = [
  { n: "01", title: "Talk", text: "A short call or WhatsApp chat about your business, goals and budget. No jargon, no obligation." },
  { n: "02", title: "Plan & quote", text: "A written scope, timeline and fixed quote, with the right companies from the group on your team." },
  { n: "03", title: "Design", text: "You see the designs, screens or architecture before anything is built, and changes are part of the plan." },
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
 * Work. ICMS and Kunti Rolls named with Santhosh's OK (21 Dec 2026).
 * Add screenshots only with each client's permission.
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
    title: "ICMS",
    client: "International Courier Management System",
    company: "fenixa-solutions" as CompanySlug,
    category: "Logistics SaaS",
    summary:
      "A courier management platform for international shipping: shipment booking, carrier integration, tracking, customer KYC and a multi-role admin console, with super-admin controls and mobile apps on the roadmap.",
    tags: ["Web platform", "Carrier integration", "KYC", "Admin console"],
  },
  {
    title: "Kunti Rolls",
    client: "Food brand",
    company: "fenixa-solutions" as CompanySlug,
    category: "Ordering app & website",
    summary: "A website and ordering app for Kunti Rolls, designed so regulars can browse the menu and reorder in a few taps. In progress.",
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

/** Tools the teams work with, by company. Names only, no logos. */
export const tools: Record<CompanySlug, string[]> = {
  "design-studio": ["Figma", "Adobe Illustrator", "Photoshop", "After Effects", "Premiere Pro", "InDesign", "Canva", "Blender"],
  "fenixa-solutions": ["Next.js", "React", "Node.js", "Python", "Django", "Flutter", "PostgreSQL", "Supabase", "Docker", "AWS", "Google Cloud", "GitHub Actions", "Cloudflare", "Shopify"],
  persynix: ["OpenAI", "Claude", "Gemini", "LangChain", "PyTorch", "Hugging Face", "n8n", "Zapier", "OpenCV", "Vector databases"],
  grovia: ["Google Ads", "Meta Ads", "Google Analytics 4", "Tag Manager", "Search Console", "Looker Studio", "WhatsApp Business", "Mailchimp"],
};
