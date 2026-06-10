export type Faq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  overview: string;
  image: string;
  outcomes: string[];
  benefits: string[];
  deliverables: string[];
  process: string[];
  faq: Faq[];
};

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  headline: string;
  summary: string;
  image: string;
  challenge: string;
  strategy: string;
  execution: string[];
  results: string[];
  metrics: { label: string; value: string }[];
  services: string[];
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  author: string;
  sections: { heading: string; body: string }[];
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/case-studies/", label: "Case Studies" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/portfolio/", label: "Portfolio" },
  { href: "/blog/", label: "Blog" },
  { href: "/contact/", label: "Contact" }
];

export const metrics = [
  { value: "£2M+", label: "Revenue Generated" },
  { value: "50M+", label: "Views Generated" },
  { value: "100+", label: "Campaigns Managed" },
  { value: "4.8x", label: "Average ROAS Lift" }
];

export const clientLogos = [
  "Northline",
  "Aster & Co",
  "Urban Haus",
  "Solace Fitness",
  "Luxe Dental",
  "Morrow Labs"
];

export const services: Service[] = [
  {
    slug: "social-media-management",
    title: "Social Media Management",
    short:
      "Daily strategy, publishing, community management, and performance reporting for brands that want a sharper social presence.",
    overview:
      "We build and manage social channels that look premium, move fast, and convert attention into measurable pipeline. Your brand gets a consistent publishing rhythm, proactive community care, and content decisions tied to commercial goals.",
    image:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1400&q=80",
    outcomes: ["Higher qualified reach", "Sharper brand positioning", "Consistent content cadence"],
    benefits: [
      "Platform-specific strategy for Instagram, TikTok, LinkedIn, Facebook, and YouTube Shorts.",
      "Monthly growth plans aligned with launches, offers, and revenue targets.",
      "Community management that protects brand tone while encouraging action.",
      "Clear reporting that shows what content is building audience, leads, and sales."
    ],
    deliverables: [
      "Monthly social strategy and content calendar",
      "Caption writing, scheduling, and publishing",
      "Community management playbook",
      "Weekly performance insights",
      "Monthly growth report and strategy call"
    ],
    process: [
      "Audit current channels and competitor positioning.",
      "Define audience segments, content pillars, and conversion moments.",
      "Produce and publish weekly content batches.",
      "Review analytics, comments, and pipeline signals.",
      "Refine the calendar around the strongest-performing formats."
    ],
    faq: [
      {
        question: "Can you manage every platform?",
        answer:
          "Yes. We prioritise the platforms that fit your audience and goals, then build a content system that can be adapted across secondary channels."
      },
      {
        question: "Do you handle community management?",
        answer:
          "Yes. We can manage replies, moderation, escalation rules, and proactive engagement using an agreed brand tone and response framework."
      },
      {
        question: "How quickly will we see results?",
        answer:
          "Most clients see stronger engagement and content clarity in the first month, with compounding reach and lead quality typically improving over 60 to 90 days."
      }
    ]
  },
  {
    slug: "paid-advertising",
    title: "Paid Advertising",
    short:
      "Performance media for Meta, TikTok, LinkedIn, and Google campaigns built around profitable acquisition.",
    overview:
      "We plan, launch, and optimise paid campaigns that connect strong creative with disciplined media buying. Every campaign is structured around clean tracking, conversion quality, and scalable spend.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    outcomes: ["More qualified leads", "Improved ROAS", "Cleaner attribution"],
    benefits: [
      "Full-funnel campaign structure for prospecting, retargeting, and conversion.",
      "Creative testing frameworks that reveal what your audience actually responds to.",
      "Tracking setup guidance for pixels, UTMs, events, and CRM handoff.",
      "Budget pacing and optimisation routines designed to reduce wasted spend."
    ],
    deliverables: [
      "Campaign architecture and media plan",
      "Audience and creative testing matrix",
      "Ad copy and creative direction",
      "Weekly optimisation log",
      "Performance dashboard and monthly analysis"
    ],
    process: [
      "Clarify offer, funnel, conversion target, and attribution model.",
      "Build campaign structure and creative testing plan.",
      "Launch controlled tests with clean naming and reporting.",
      "Scale winners and cut weak spend quickly.",
      "Use performance insights to guide future creative production."
    ],
    faq: [
      {
        question: "Which ad platforms do you manage?",
        answer:
          "We manage Meta, TikTok, LinkedIn, Google, and YouTube campaigns, then recommend the best mix based on audience, budget, and sales cycle."
      },
      {
        question: "Do you create the ads too?",
        answer:
          "Yes. We can create static, motion, UGC-style, and video ad concepts, or collaborate with your internal creative team."
      },
      {
        question: "What ad budget do we need?",
        answer:
          "Most growth programmes start with at least £3,000 per month in media spend so we can test properly and make decisions from reliable data."
      }
    ]
  },
  {
    slug: "content-creation",
    title: "Content Creation",
    short:
      "High-performing short-form video, social assets, campaign creative, and conversion-led content systems.",
    overview:
      "We turn brand stories, founder expertise, customer proof, and product moments into content that earns attention. The output is polished, platform-native, and built for organic and paid performance.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80",
    outcomes: ["Better content velocity", "More usable creative", "Stronger brand recall"],
    benefits: [
      "Content pillars that keep your message consistent without becoming repetitive.",
      "Short-form video systems built for hooks, retention, and clear calls to action.",
      "Creative assets that can be reused across organic, paid, email, and landing pages.",
      "Production workflows that reduce founder and team time."
    ],
    deliverables: [
      "Creative strategy and content briefs",
      "Short-form video scripts and edits",
      "Static and carousel social assets",
      "UGC-style ad concepts",
      "Content performance review"
    ],
    process: [
      "Map brand narrative, audience objections, and proof points.",
      "Create a monthly shot list and script bank.",
      "Produce content batches with platform-specific variations.",
      "Edit for pace, clarity, subtitles, and conversion.",
      "Analyse winners and feed insights into the next batch."
    ],
    faq: [
      {
        question: "Can you work with footage we already have?",
        answer:
          "Yes. We can repurpose existing footage, testimonials, webinars, podcasts, and product clips into polished social-first assets."
      },
      {
        question: "Do you offer filming days?",
        answer:
          "Yes. For UK clients we can plan production days, direct the shoot, and turn the footage into a monthly content pipeline."
      },
      {
        question: "How many assets do we receive?",
        answer:
          "That depends on the package, but every plan includes a clear deliverable schedule before production begins."
      }
    ]
  },
  {
    slug: "influencer-marketing",
    title: "Influencer Marketing",
    short:
      "Creator partnerships, outreach, negotiation, and campaign management for credible brand advocacy.",
    overview:
      "We help brands identify creators who can move the right audience, negotiate fair partnerships, and turn influencer activity into measurable campaign impact.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
    outcomes: ["Creator-led reach", "Authentic proof", "Campaign-ready content"],
    benefits: [
      "Creator selection based on audience quality, engagement health, and brand fit.",
      "Outreach and negotiation that protects your budget and deliverables.",
      "Campaign briefs that give creators structure without stripping authenticity.",
      "Reporting that connects creator activity to reach, traffic, and sales signals."
    ],
    deliverables: [
      "Creator shortlist and outreach tracker",
      "Campaign brief and deliverable agreement",
      "Negotiation and usage rights guidance",
      "Launch coordination",
      "Influencer performance report"
    ],
    process: [
      "Define audience, product angle, and campaign objective.",
      "Shortlist creators and verify profile quality.",
      "Negotiate deliverables, timelines, usage, and fees.",
      "Coordinate content approvals and launch windows.",
      "Measure performance and identify repeat partners."
    ],
    faq: [
      {
        question: "Do you work with micro-influencers?",
        answer:
          "Yes. Micro-influencers are often the best fit when a brand needs trust, niche relevance, and efficient testing before scaling."
      },
      {
        question: "Can we use creator content in ads?",
        answer:
          "Yes, when usage rights are agreed. We help define rights upfront so strong creator content can support paid campaigns."
      },
      {
        question: "Do you guarantee sales from influencers?",
        answer:
          "No ethical agency can guarantee creator sales, but we structure partnerships around audience quality, conversion paths, and measurable objectives."
      }
    ]
  },
  {
    slug: "branding",
    title: "Branding",
    short:
      "Brand positioning, visual systems, campaign identity, and social-first creative direction.",
    overview:
      "We sharpen how your brand looks, sounds, and shows up online. The goal is a premium identity that feels consistent across every customer touchpoint and strong enough to support growth.",
    image:
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1400&q=80",
    outcomes: ["Clearer positioning", "Premium visual identity", "More consistent campaigns"],
    benefits: [
      "Positioning that separates your brand from crowded competitors.",
      "Visual direction built for social feeds, landing pages, pitch decks, and paid ads.",
      "Messaging frameworks that make offers easier to explain and sell.",
      "Brand guidelines your team can actually use."
    ],
    deliverables: [
      "Brand audit and positioning brief",
      "Messaging framework",
      "Visual direction and social templates",
      "Campaign identity system",
      "Brand guidelines"
    ],
    process: [
      "Audit current identity, audience perception, and competitor space.",
      "Define positioning, voice, and proof-led messaging.",
      "Create visual direction and flexible social templates.",
      "Apply the system to priority campaigns and channels.",
      "Document standards for internal and external use."
    ],
    faq: [
      {
        question: "Can you refresh an existing brand?",
        answer:
          "Yes. Many clients need a strategic refresh rather than a complete rebrand, especially when the core business is strong but the digital presence feels behind."
      },
      {
        question: "Do you design logos?",
        answer:
          "We can create or refine logos as part of a wider identity system, but our focus is making the whole brand work across growth channels."
      },
      {
        question: "Will we receive templates?",
        answer:
          "Yes. We create reusable templates and guidelines so your team can keep the brand consistent after launch."
      }
    ]
  },
  {
    slug: "strategy-consulting",
    title: "Strategy & Consulting",
    short:
      "Senior growth guidance for founders and marketing teams that need a sharper social and paid media operating system.",
    overview:
      "We help leadership teams make better decisions about channels, budgets, content, offers, and measurement. Consulting can be standalone or layered into an execution retainer.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1400&q=80",
    outcomes: ["Clearer growth priorities", "Better team execution", "Reduced wasted spend"],
    benefits: [
      "Objective review of your current marketing performance and bottlenecks.",
      "Practical growth roadmap your team can execute without guesswork.",
      "Better alignment between founders, sales, marketing, and creative teams.",
      "Advisory support for launches, hiring, tooling, and reporting."
    ],
    deliverables: [
      "Growth audit",
      "90-day strategy roadmap",
      "Channel and budget recommendations",
      "Content and paid media operating rhythm",
      "Executive strategy sessions"
    ],
    process: [
      "Review goals, current performance, offers, and funnel data.",
      "Identify constraints and highest-leverage opportunities.",
      "Build a prioritised 90-day roadmap.",
      "Support execution through weekly or monthly advisory sessions.",
      "Review outcomes and refine the operating system."
    ],
    faq: [
      {
        question: "Is consulting suitable if we already have a team?",
        answer:
          "Yes. Consulting is ideal for internal teams that need senior direction, external perspective, and a practical plan."
      },
      {
        question: "Can you audit our agency or freelancers?",
        answer:
          "Yes. We can review strategy, reporting, creative quality, campaign structure, and operating rhythm without disrupting existing relationships."
      },
      {
        question: "How often are consulting sessions?",
        answer:
          "Most clients choose weekly sessions during launches or monthly sessions for strategic oversight."
      }
    ]
  }
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "aster-co-lead-generation",
    client: "Aster & Co",
    industry: "Premium Homeware",
    headline: "From quiet social presence to a high-converting launch engine",
    summary:
      "A paid and organic content system helped a premium homeware brand turn a product launch into measurable revenue and long-term audience growth.",
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1400&q=80",
    challenge:
      "Aster & Co had beautiful products but inconsistent content, limited paid media structure, and no clear launch journey for new collections.",
    strategy:
      "5X Media rebuilt the brand's content pillars, launched a conversion-led Meta campaign, and created short-form product storytelling for organic and retargeting audiences.",
    execution: [
      "Reframed the launch around room transformations and customer pain points.",
      "Produced Reels, carousels, product stills, and UGC-style ads.",
      "Built prospecting and retargeting campaigns with offer-specific landing page UTMs.",
      "Optimised creative weekly based on hook retention, add-to-cart quality, and ROAS."
    ],
    results: [
      "Scaled paid spend while maintaining profitable acquisition.",
      "Increased email signups before the launch window.",
      "Established a repeatable content and launch calendar."
    ],
    metrics: [
      { value: "4.7x", label: "Blended ROAS" },
      { value: "£340K", label: "Launch Revenue" },
      { value: "1.8M", label: "Organic Views" }
    ],
    services: ["Paid Advertising", "Content Creation", "Social Media Management"]
  },
  {
    slug: "solace-fitness-community-growth",
    client: "Solace Fitness",
    industry: "Health & Fitness",
    headline: "Building a creator-led acquisition funnel for a fitness studio",
    summary:
      "A local studio expanded into three UK cities with creator partnerships, paid social, and community-first content.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1400&q=80",
    challenge:
      "Solace Fitness needed to fill classes in new locations without relying on discount-heavy promotions.",
    strategy:
      "We combined local creator partnerships with always-on paid social and a weekly content rhythm built around member stories.",
    execution: [
      "Mapped local creator audiences around each launch city.",
      "Created a 30-day content calendar for founder, coach, and member content.",
      "Launched paid campaigns for trial passes and retargeted warm video viewers.",
      "Tracked trial booking quality and class attendance by campaign source."
    ],
    results: [
      "Created a stronger local reputation before each opening.",
      "Reduced trial pass acquisition costs.",
      "Built a library of creator content for paid amplification."
    ],
    metrics: [
      { value: "312%", label: "Follower Growth" },
      { value: "41%", label: "Lower CPA" },
      { value: "680+", label: "Trial Passes" }
    ],
    services: ["Influencer Marketing", "Paid Advertising", "Social Media Management"]
  },
  {
    slug: "morrow-labs-b2b-growth",
    client: "Morrow Labs",
    industry: "B2B SaaS",
    headline: "Turning technical expertise into LinkedIn pipeline",
    summary:
      "A B2B SaaS company used thought leadership, paid LinkedIn, and a sharper content system to drive qualified demo requests.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80",
    challenge:
      "Morrow Labs had strong product expertise but struggled to communicate value in a way that attracted senior buyers.",
    strategy:
      "We developed a LinkedIn-first strategy combining founder-led thought leadership, customer proof, and paid amplification of high-intent assets.",
    execution: [
      "Built messaging around operational outcomes rather than technical features.",
      "Created weekly founder posts, carousels, and customer proof assets.",
      "Launched LinkedIn campaigns targeting senior operations and finance leaders.",
      "Aligned campaign reporting with CRM pipeline stages."
    ],
    results: [
      "Increased demo quality and reduced low-fit enquiries.",
      "Made founder content a reliable top-of-funnel asset.",
      "Improved sales conversations with clearer proof points."
    ],
    metrics: [
      { value: "86", label: "Qualified Demos" },
      { value: "5.2x", label: "Pipeline ROI" },
      { value: "29%", label: "Higher Close Rate" }
    ],
    services: ["Strategy & Consulting", "Paid Advertising", "Content Creation"]
  },
  {
    slug: "luxe-dental-brand-refresh",
    client: "Luxe Dental",
    industry: "Private Healthcare",
    headline: "A premium social identity for a clinic expanding across London",
    summary:
      "A brand refresh and patient-led content strategy helped a private dental group attract more high-value consultations.",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80",
    challenge:
      "The clinic's social presence felt generic and did not reflect the premium patient experience or cosmetic dentistry expertise.",
    strategy:
      "We rebuilt the visual system, introduced patient education content, and created a paid consultation funnel around signature treatments.",
    execution: [
      "Redesigned templates for testimonials, clinician explainers, and treatment journeys.",
      "Produced Reels and carousels answering high-intent patient questions.",
      "Created Meta lead campaigns for Invisalign and composite bonding.",
      "Improved form follow-up scripts and lead qualification."
    ],
    results: [
      "Lifted consultation requests from social channels.",
      "Improved perceived brand quality across every post type.",
      "Created reusable education assets for reception and treatment coordinators."
    ],
    metrics: [
      { value: "144", label: "Consultation Requests" },
      { value: "67%", label: "Lower CPL" },
      { value: "3.9x", label: "Ad ROAS" }
    ],
    services: ["Branding", "Content Creation", "Paid Advertising"]
  },
  {
    slug: "urban-haus-retail-scale",
    client: "Urban Haus",
    industry: "Retail & Lifestyle",
    headline: "Scaling always-on paid social without losing brand quality",
    summary:
      "A lifestyle retailer improved creative testing, catalogue campaigns, and social proof to scale acquisition across the UK and EU.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80",
    challenge:
      "Urban Haus had plateaued after early paid media wins and needed fresh creative, cleaner campaign structure, and better reporting.",
    strategy:
      "We rebuilt the account into a testing and scaling structure, introduced weekly creative sprints, and used customer proof to improve conversion confidence.",
    execution: [
      "Restructured Meta campaigns for creative learning and efficient retargeting.",
      "Created ad variants around product bundles, lifestyle moments, and reviews.",
      "Introduced weekly performance reviews across spend, creative, and landing pages.",
      "Developed content guidelines for seasonal product drops."
    ],
    results: [
      "Unlocked profitable scale after a stagnant quarter.",
      "Improved catalogue campaign efficiency.",
      "Gave the internal team a repeatable creative testing rhythm."
    ],
    metrics: [
      { value: "58%", label: "Revenue Lift" },
      { value: "3.4x", label: "ROAS" },
      { value: "22%", label: "AOV Increase" }
    ],
    services: ["Paid Advertising", "Content Creation", "Strategy & Consulting"]
  },
  {
    slug: "northline-logistics-authority",
    client: "Northline",
    industry: "Logistics",
    headline: "Making an established logistics firm visible to modern buyers",
    summary:
      "A strategic LinkedIn and paid content programme helped a logistics provider win attention in a traditionally low-visibility sector.",
    image:
      "https://images.unsplash.com/photo-1501700493788-fa1a4fc9fe62?auto=format&fit=crop&w=1400&q=80",
    challenge:
      "Northline had a strong operational reputation but little digital authority, making it harder to reach procurement and operations leaders.",
    strategy:
      "We created a leadership content programme, industry insight reports, and paid LinkedIn campaigns for high-intent buyer segments.",
    execution: [
      "Built a content calendar around reliability, compliance, and cost control.",
      "Created leadership posts, animated explainers, and downloadable guides.",
      "Launched targeted LinkedIn campaigns for procurement and supply chain leaders.",
      "Connected lead sources to sales follow-up and proposal tracking."
    ],
    results: [
      "Improved brand authority in a competitive B2B market.",
      "Generated qualified inbound conversations.",
      "Equipped sales with stronger proof-led content."
    ],
    metrics: [
      { value: "37", label: "Sales Opportunities" },
      { value: "£1.2M", label: "Pipeline Influenced" },
      { value: "214%", label: "LinkedIn Reach Lift" }
    ],
    services: ["Strategy & Consulting", "Content Creation", "Paid Advertising"]
  }
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "5X Media gave us the structure and creative confidence we were missing. The work looked premium, but more importantly it moved revenue.",
    name: "Amelia Hart",
    role: "Founder",
    company: "Aster & Co"
  },
  {
    quote:
      "They understood the commercial target from day one. Every content decision was connected to bookings, conversion, and brand trust.",
    name: "Marcus Reed",
    role: "Managing Director",
    company: "Solace Fitness"
  },
  {
    quote:
      "Our LinkedIn presence finally sounds like us and sells like a serious B2B brand. Demo quality improved within the first quarter.",
    name: "Priya Nair",
    role: "Chief Revenue Officer",
    company: "Morrow Labs"
  },
  {
    quote:
      "The team brought polish, pace, and accountability. We knew what was being tested, why it mattered, and how it was performing.",
    name: "Elliot James",
    role: "Growth Lead",
    company: "Urban Haus"
  }
];

export const homeFaqs: Faq[] = [
  {
    question: "What does 5X Media do?",
    answer:
      "5X Media helps brands grow through social media management, content creation, paid advertising, influencer campaigns, branding, and growth consulting."
  },
  {
    question: "Do you work with businesses outside the UK?",
    answer:
      "Yes. We serve clients across the UK and internationally, with remote strategy, production, and campaign management workflows."
  },
  {
    question: "What type of clients are the best fit?",
    answer:
      "We are best suited to ambitious brands with a proven offer, a desire to scale, and the budget to invest in consistent creative and media."
  },
  {
    question: "Can you handle both organic and paid social?",
    answer:
      "Yes. We often combine organic content, paid media, and creator partnerships so brand visibility and conversion work together."
  },
  {
    question: "How long are your retainers?",
    answer:
      "Most retainers begin with a three-month growth sprint, then move into ongoing monthly optimisation and scale."
  },
  {
    question: "Do you create content for us?",
    answer:
      "Yes. We can create strategy, scripts, static assets, video edits, UGC-style concepts, ad creative, and platform-specific content calendars."
  },
  {
    question: "Do you guarantee results?",
    answer:
      "We do not guarantee revenue or platform outcomes, but we do guarantee a disciplined strategy, transparent reporting, and consistent optimisation."
  },
  {
    question: "Can you work with our in-house team?",
    answer:
      "Yes. We regularly support internal marketing, sales, and creative teams with strategy, execution, systems, and senior guidance."
  },
  {
    question: "How do we start?",
    answer:
      "Book a free strategy call. We will review your goals, current channels, budget, and growth opportunities before recommending a plan."
  },
  {
    question: "Do you take deposits online?",
    answer:
      "Yes. New clients can pay onboarding deposits through the Paystack deposit page once a scope has been agreed."
  }
];

export const processSteps = [
  {
    title: "Discovery Call",
    text: "We unpack goals, audience, performance, offer, and what needs to change."
  },
  {
    title: "Growth Strategy",
    text: "You receive a practical roadmap covering content, paid media, conversion, and reporting."
  },
  {
    title: "Content Production",
    text: "We produce the assets needed to show up consistently and test with confidence."
  },
  {
    title: "Campaign Launch",
    text: "Organic and paid activity goes live with clean tracking, naming, and reporting."
  },
  {
    title: "Optimization & Scale",
    text: "We double down on winners, remove waste, and keep improving creative quality."
  }
];

export const pricingPackages = [
  {
    name: "Starter",
    price: 1800,
    description:
      "For brands ready to professionalise social content and establish a reliable monthly rhythm.",
    features: [
      "Social audit and 30-day content plan",
      "12 social posts or short-form edits per month",
      "Caption writing and publishing support",
      "Monthly performance report",
      "One strategy call per month"
    ],
    cta: "Start With Starter"
  },
  {
    name: "Growth",
    price: 4200,
    description:
      "The most popular plan for brands that want content, paid ads, and optimisation working together.",
    features: [
      "Full social and paid media strategy",
      "24 social assets or short-form edits per month",
      "Meta or TikTok campaign management",
      "Creative testing and weekly optimisation",
      "Monthly reporting dashboard",
      "Bi-weekly growth calls"
    ],
    cta: "Choose Growth",
    highlighted: true
  },
  {
    name: "Scale",
    price: 8500,
    description:
      "For ambitious brands with bigger goals, multi-channel paid media, and advanced creative needs.",
    features: [
      "Multi-channel growth strategy",
      "40+ content assets per month",
      "Meta, TikTok, LinkedIn, or Google management",
      "Influencer campaign support",
      "Advanced reporting and CRM alignment",
      "Weekly strategy and optimisation calls"
    ],
    cta: "Scale With 5X"
  }
];

export const team = [
  {
    name: "Maya Collins",
    role: "Managing Director",
    bio: "Growth strategist focused on building premium social systems that connect brand clarity with revenue performance.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Daniel Brooks",
    role: "Paid Media Lead",
    bio: "Performance marketer specialising in Meta, TikTok, LinkedIn, and creative testing frameworks for scaling brands.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Aisha Grant",
    role: "Creative Director",
    bio: "Social-first creative lead turning brand stories, campaigns, and product moments into assets that earn attention.",
    image:
      "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Leo Whitmore",
    role: "Strategy Consultant",
    bio: "Advises founders and marketing teams on channel priorities, measurement, launch planning, and growth operations.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80"
  }
];

export const portfolioItems = [
  {
    title: "Luxury Product Carousel",
    category: "Social Media",
    image:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "TikTok Launch Campaign",
    category: "Content",
    image:
      "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Meta Retargeting Creative",
    category: "Advertising",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Clinic Brand Refresh",
    category: "Branding",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Founder-Led LinkedIn Series",
    category: "Social Media",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "UGC Ad Sprint",
    category: "Advertising",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Short-Form Video Batch",
    category: "Content",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Premium Social Identity",
    category: "Branding",
    image:
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=900&q=80"
  }
];

export const blogPosts: BlogPost[] = [
  {
    slug: "social-media-growth-strategy-uk-brands",
    title: "How UK Brands Can Build a Social Media Growth Strategy That Converts",
    category: "Social Media Marketing",
    date: "2026-05-14",
    readTime: "7 min read",
    excerpt:
      "A practical framework for turning social media from inconsistent posting into a measurable growth channel.",
    image:
      "https://images.unsplash.com/photo-1611162618479-ee3d24aaef0b?auto=format&fit=crop&w=1400&q=80",
    author: "5X Media Strategy Team",
    sections: [
      {
        heading: "Start With Commercial Intent",
        body:
          "A useful social strategy begins with the business outcome. Decide whether the next quarter is about qualified leads, product sales, launch awareness, community trust, or founder authority. That goal should shape every content pillar and campaign decision."
      },
      {
        heading: "Build Content Around Proof",
        body:
          "The strongest brands do not only post inspiration. They show customer results, product education, behind-the-scenes quality, founder perspective, and clear answers to buying objections."
      },
      {
        heading: "Measure Signals That Matter",
        body:
          "Reach matters, but it is only one signal. Track saves, profile actions, link clicks, content-assisted enquiries, creative performance, and CRM outcomes where possible."
      }
    ]
  },
  {
    slug: "paid-social-creative-testing",
    title: "The Creative Testing System Behind Profitable Paid Social",
    category: "Advertising",
    date: "2026-04-28",
    readTime: "6 min read",
    excerpt:
      "Why paid social performance is increasingly won by creative systems, not media buying tricks.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    author: "5X Media Paid Media Team",
    sections: [
      {
        heading: "Creative Is The Variable",
        body:
          "Most paid social accounts fail because they do not test enough meaningful creative angles. Hooks, proof, format, offer clarity, and landing page fit matter more than tiny audience tweaks."
      },
      {
        heading: "Separate Learning From Scaling",
        body:
          "Testing campaigns should be designed to learn quickly, while scaling campaigns should protect spend efficiency. Mixing those jobs can hide strong ideas or overfund weak ones."
      },
      {
        heading: "Feed Insights Back Into Content",
        body:
          "Paid media reveals which messages attract action. Those insights should inform organic content, website copy, email, and future creative production."
      }
    ]
  },
  {
    slug: "brand-positioning-for-social-first-companies",
    title: "Brand Positioning for Social-First Companies",
    category: "Branding",
    date: "2026-03-19",
    readTime: "5 min read",
    excerpt:
      "How to create a premium brand presence that feels consistent across feeds, ads, landing pages, and sales conversations.",
    image:
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1400&q=80",
    author: "5X Media Creative Team",
    sections: [
      {
        heading: "Positioning Before Templates",
        body:
          "Design templates will not solve unclear positioning. Before creating visuals, define the customer, the problem, the promise, and the evidence that makes the promise believable."
      },
      {
        heading: "Make The Brand Usable",
        body:
          "A brand system should help teams publish faster. That means practical rules for typography, colour, image treatment, social formats, and campaign adaptations."
      },
      {
        heading: "Premium Does Not Mean Cold",
        body:
          "The best premium brands feel confident, specific, and useful. Social content should retain human energy while keeping visual and verbal standards high."
      }
    ]
  },
  {
    slug: "content-strategy-for-founders",
    title: "A Founder-Led Content Strategy That Does Not Drain Your Calendar",
    category: "Content Strategy",
    date: "2026-02-26",
    readTime: "8 min read",
    excerpt:
      "How founders can build authority with a repeatable content system instead of one-off bursts of posting.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=80",
    author: "5X Media Content Team",
    sections: [
      {
        heading: "Capture Thinking, Not Just Footage",
        body:
          "Founder content works when it captures perspective. Weekly prompts, voice notes, customer questions, and sales call insights can become a reliable source of posts."
      },
      {
        heading: "Create Formats That Repeat",
        body:
          "Recurring formats reduce decision fatigue. Use opinion posts, lessons learned, customer problem breakdowns, product context, and short video explainers."
      },
      {
        heading: "Protect The Founder's Time",
        body:
          "A strong system lets the founder approve direction and record focused inputs, while the team handles scripting, editing, publishing, and performance review."
      }
    ]
  },
  {
    slug: "growth-marketing-dashboard-metrics",
    title: "The Growth Marketing Metrics Worth Reviewing Every Month",
    category: "Growth Marketing",
    date: "2026-01-31",
    readTime: "6 min read",
    excerpt:
      "A simple monthly reporting structure for founders who need clarity on content, paid media, and pipeline.",
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=80",
    author: "5X Media Strategy Team",
    sections: [
      {
        heading: "Separate Activity From Impact",
        body:
          "Posting volume and campaign spend only tell you what happened. Impact metrics show whether the activity improved reach quality, conversion, pipeline, and revenue."
      },
      {
        heading: "Review Creative Performance",
        body:
          "Strong dashboards include the creative that won, the creative that failed, and the reason each result matters for the next production cycle."
      },
      {
        heading: "Connect Marketing To Sales",
        body:
          "Track lead quality, booked calls, show rates, close rates, and revenue where possible. Without sales feedback, marketing optimisation is incomplete."
      }
    ]
  }
];

export const openPositions = [
  {
    title: "Paid Social Strategist",
    location: "Remote, UK preferred",
    type: "Full-time",
    summary:
      "Lead campaign planning, optimisation, reporting, and creative testing across Meta, TikTok, and LinkedIn."
  },
  {
    title: "Short-Form Video Editor",
    location: "Remote",
    type: "Contract",
    summary:
      "Edit high-retention social videos, UGC-style ads, and campaign assets for premium consumer and B2B brands."
  },
  {
    title: "Account Growth Manager",
    location: "Hybrid London / Remote",
    type: "Full-time",
    summary:
      "Manage client communication, growth roadmaps, delivery timelines, and monthly strategy reviews."
  }
];
