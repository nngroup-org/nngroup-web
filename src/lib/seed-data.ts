import type {
  CMSStorePayload,
  CountryMarket,
  EcommerceProduct,
  Enquiry,
  InsightArticle,
  Sector,
  SiteSettings,
  Testimonial,
  TravelPackage,
} from "@/types/cms";

export const SEED_SETTINGS: SiteSettings = {
  id: "default",
  brand_name: "NN GROUP",
  brand_subtitle: "NOOR ALA NOOR",
  brand_tagline: "GLOBAL TRADING & TOURISM",
  hero_eyebrow: "GLOBAL BUSINESS SOLUTIONS",
  hero_title: "One Partner for Global Growth",
  hero_subtitle:
    "End-to-end solutions for business setup, travel, visa, tourism, e-commerce and luxury real estate across the Middle East, India and beyond.",
  hero_image:
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1800&q=85",
  hero_primary_cta: "Explore Our Services",
  hero_secondary_cta: "Watch Our Story",
  hero_badge_value: "10+",
  hero_badge_label: "Years of Experience",
  about_eyebrow: "ABOUT NN GROUP",
  about_title: "We help individuals and businesses set up, expand and succeed globally.",
  about_highlight_word: "succeed",
  about_description:
    "NN Group (Noor Ala Noor Global Trading & Tourism) is a multi-sector business group providing integrated solutions in business setup, global travel & tourism, e-commerce, and luxury real estate. With a strong presence across GCC and Asia, we help individuals and businesses grow with confidence.",
  stat_clients: "5,000+",
  stat_clients_label: "Clients Served",
  stat_countries: "6+",
  stat_countries_label: "Countries Presence",
  stat_experience: "10+",
  stat_experience_label: "Years of Experience",
  network_eyebrow: "OUR GLOBAL NETWORK",
  network_title: "A Growing International Presence.",
  network_description:
    "Serving clients across the GCC, India, Southeast Asia and beyond with dedicated regional desks and licensed partners.",
  cta_title: "Let's Build Your Global Success Story.",
  cta_subtitle:
    "Get expert guidance for business setup, travel, visa, e-commerce or real estate investment. Our team is ready to help you.",
  phone: "+91 98461 67851",
  whatsapp: "+919846167851",
  email: "info@nngroup.com",
  address: "Kerala, India & Dubai, UAE",
  story_video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
};

export const SEED_SECTORS: Sector[] = [
  {
    id: "sec-business",
    slug: "business-setup",
    title: "Business Setup & Registrations",
    short_title: "Business Setup & Registrations",
    eyebrow: "CORPORATE FORMATION & LICENSING",
    tagline: "Launch Your Company Across GCC & India Without Friction",
    description:
      "Company formation, licensing, trade registrations and complete business setup support in India, UAE, Saudi Arabia, Qatar, Bahrain and more.",
    hero_description:
      "From UAE Mainland & Freezone licenses to Saudi MISA approvals, PRO services, and corporate banking — our dedicated corporate advisors handle every regulatory milestone end to end.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85",
    hero_image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
    icon: "briefcase",
    stats: [
      { value: "1,800+", label: "Companies Incorporated" },
      { value: "6", label: "GCC & Asia Jurisdictions" },
      { value: "5 Days", label: "Average License Turnaround" },
      { value: "100%", label: "Compliance Success Rate" },
    ],
    highlights: [
      "100% Foreign Ownership Mainland & Freezone Licensing",
      "Dedicated PRO, Golden Visa & Investor Residency Desk",
      "Corporate Bank Account Opening Assistance (UAE, KSA, India)",
      "VAT, Corporate Tax Registration & Annual Compliance",
      "Trademark Registration & Trade Name Reservation",
      "Virtual Office, Flexi-Desk & Commercial Ejari Support",
    ],
    offerings: [
      {
        id: "bs-1",
        title: "UAE Freezone Starter",
        subtitle: "Ideal for consultants, digital agencies & e-commerce founders",
        price: "AED 12,900",
        badge: "Most Popular",
        features: [
          "100% Foreign Ownership Trade License",
          "Up to 3 Business Activities Included",
          "Establishment Card & 1 Investor Visa Allocation",
          "Corporate Bank Account Advisory",
          "Zero Personal Income Tax Jurisdiction",
        ],
      },
      {
        id: "bs-2",
        title: "Dubai Mainland Executive",
        subtitle: "Trade directly across UAE & bid on government contracts",
        price: "AED 21,500",
        badge: "Full Market Access",
        features: [
          "DED Dubai Mainland Commercial / Professional License",
          "100% Expat Ownership (Eligible Activities)",
          "MOA Drafting, Court Notarization & Initial Approval",
          "2-Year Investor Visa + Emirates ID Processing",
          "Dedicated Account Manager & PRO Support",
        ],
      },
      {
        id: "bs-3",
        title: "Saudi MISA & GCC Expansion",
        subtitle: "Enter Saudi Arabia, Qatar, or Bahrain with regional compliance",
        price: "Custom Quote",
        badge: "Enterprise",
        features: [
          "Saudi MISA Investment License & CR Issuance",
          "Chamber of Commerce & ZATCA Tax Setup",
          "Local Office Lease & Saudization Advisory",
          "Cross-Border Entity Structuring (GCC + India)",
          "Executive Residency & Family Sponsorship",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Jurisdiction & Activity Advisory",
        description:
          "We map your business model to the optimal Mainland, Freezone, or GCC structure to minimize costs and maximize operational freedom.",
      },
      {
        step: "02",
        title: "Name Reservation & Approvals",
        description:
          "Fast-track trade name registration, initial government approvals, and notarized Memorandum of Association.",
      },
      {
        step: "03",
        title: "License Issuance & Visas",
        description:
          "Receive your official trade license, establishment card, investor residency visa, and Emirates ID seamlessly.",
      },
      {
        step: "04",
        title: "Corporate Banking & Tax Launch",
        description:
          "We coordinate bank interviews, VAT/Corporate Tax registration, and ongoing annual renewals so you stay 100% compliant.",
      },
    ],
    faqs: [
      {
        question: "Can I own 100% of my company in the UAE or Saudi Arabia?",
        answer:
          "Yes. Both UAE Mainland (for over 1,000 commercial and industrial activities), all UAE Freezones, and Saudi MISA entities allow 100% foreign ownership.",
      },
      {
        question: "How fast can my trade license be issued?",
        answer:
          "Most UAE Freezone licenses are issued within 3 to 5 business days, and Mainland licenses typically complete within 5 to 8 working days.",
      },
      {
        question: "Do I need to travel in person to start the process?",
        answer:
          "No. We initiate name reservation, initial approvals, and corporate documentation remotely. You only need to visit briefly for biometrics and bank verification if required.",
      },
    ],
    display_order: 1,
    active: true,
  },
  {
    id: "sec-travel",
    slug: "travel-visa",
    title: "Travel, Visa & Tourism",
    short_title: "Travel, Visa & Tourism",
    eyebrow: "GLOBAL MOBILITY & LUXURY TOURISM",
    tagline: "Seamless Visas, Curated Holidays & Executive Travel",
    description:
      "Visa assistance, flight booking, holiday packages, hotel reservations and complete travel support for individuals and groups.",
    hero_description:
      "Experience stress-free international travel with our IATA-aligned ticketing desk, rapid GCC & Schengen visa processing, luxury holiday curation, and dedicated corporate travel management.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85",
    hero_image:
      "https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&w=1800&q=85",
    icon: "plane",
    stats: [
      { value: "25,000+", label: "Visas Approved" },
      { value: "98.6%", label: "Approval Rate" },
      { value: "40+", label: "Holiday Destinations" },
      { value: "24/7", label: "Travel Concierge Desk" },
    ],
    highlights: [
      "Express UAE, Saudi, Qatar & Bahrain Tourist & Visit Visas",
      "Schengen, UK, US & Malaysia Visa Documentation & Appointments",
      "Bespoke Family Holidays, Honeymoons & Luxury Resorts",
      "Executive Corporate Travel Desk & Group MICE Bookings",
      "VIP Umrah Packages with 5-Star Makkah & Madinah Hotels",
      "Global Flight Ticketing, Airport Transfers & Travel Insurance",
    ],
    offerings: [
      {
        id: "tv-1",
        title: "Express GCC Tourist Visas",
        subtitle: "30-day & 60-day single/multi-entry UAE, Saudi & Qatar visas",
        price: "From AED 350",
        badge: "24–48 Hr Express",
        features: [
          "100% Online Document Submission via WhatsApp",
          "Travel Insurance & Confirmed Dummy Itinerary Included",
          "Airport-to-Airport Visa Change Packages",
          "Dedicated Visa Specialist Review",
        ],
      },
      {
        id: "tv-2",
        title: "Curated Luxury Holidays",
        subtitle: "Handpicked itineraries across Dubai, Maldives, Georgia & Turkey",
        price: "From AED 2,499",
        badge: "All-Inclusive",
        features: [
          "4-Star & 5-Star Handpicked Hotels with Breakfast",
          "Private Chauffeur Transfers & Guided Excursions",
          "Return International Flights & Visa Assistance",
          "24/7 On-Trip Concierge Support",
        ],
      },
      {
        id: "tv-3",
        title: "Corporate Travel Management",
        subtitle: "Dedicated travel desk for growing GCC & Indian enterprises",
        price: "Monthly Retainer",
        badge: "B2B Desk",
        features: [
          "Negotiated Corporate Airfares & Flexible Changes",
          "Consolidated Monthly Invoicing & Expense Reports",
          "Executive Delegation Visas & Hotel Blocks",
          "Priority Emergency Rebooking Worldwide",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Share Your Destination & Dates",
        description:
          "Tell us where you're heading — whether a quick business visa, family getaway, or executive group trip.",
      },
      {
        step: "02",
        title: "Curated Proposal & Visa Audit",
        description:
          "Our specialists prepare tailored flight/hotel itineraries and verify every visa document to maximize approval speed.",
      },
      {
        step: "03",
        title: "Instant Confirmation & E-Visas",
        description:
          "Receive confirmed e-tickets, hotel vouchers, and approved e-visas directly to your email and WhatsApp.",
      },
      {
        step: "04",
        title: "24/7 Journey Concierge",
        description:
          "Travel with peace of mind knowing our support desk is available around the clock for changes or upgrades.",
      },
    ],
    faqs: [
      {
        question: "How quickly can I get a Dubai or Saudi e-Visa?",
        answer:
          "Standard UAE & Saudi tourist e-visas are processed in 24 to 72 hours, with express same-day options available for urgent travelers.",
      },
      {
        question: "Can holiday packages be customized for families or groups?",
        answer:
          "Absolutely. Every package is 100% customizable — from hotel star rating and halal dining preferences to private tours and flight classes.",
      },
      {
        question: "Do you assist with Schengen and UK visa documentation?",
        answer:
          "Yes, we provide end-to-end file preparation, cover letters, VFS appointment scheduling, and travel insurance for Schengen, UK, Canada, and US visas.",
      },
    ],
    display_order: 2,
    active: true,
  },
  {
    id: "sec-ecommerce",
    slug: "ecommerce",
    title: "E-Commerce Solutions",
    short_title: "E-Commerce Solutions",
    eyebrow: "DIGITAL COMMERCE & CURATED STOREFRONT",
    tagline: "Launch, Scale & Shop High-Converting Commerce Brands",
    description:
      "Launch, manage and grow your online business with our end-to-end e-commerce solutions — from store setup to operations and marketing.",
    hero_description:
      "Discover our curated NN Group flagship products and explore our turnkey e-commerce launchpad — powering high-converting storefronts, Amazon/Noon marketplace onboarding, fulfillment, and performance growth across GCC and India.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
    hero_image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=85",
    icon: "shopping-cart",
    stats: [
      { value: "320+", label: "Online Stores Launched" },
      { value: "4.9★", label: "Average Storefront Rating" },
      { value: "GCC + IN", label: "Cross-Border Fulfillment" },
      { value: "3.4x", label: "Average Client ROAS" },
    ],
    highlights: [
      "Custom High-Speed Next.js & Shopify Storefront Engineering",
      "Amazon.ae, Noon, Talabat & Flipkart Seller Onboarding",
      "GCC Payment Gateways (Stripe, Telr, Tabby, Tamara, Razorpay, COD)",
      "Catalog Photography, Product Copy & Inventory Automation",
      "Last-Mile GCC & India Courier Integrations (Aramex, DHL, Shiprocket)",
      "Meta, Google & TikTok Performance Marketing",
    ],
    offerings: [
      {
        id: "ec-1",
        title: "Storefront Launchpad",
        subtitle: "Complete brand store ready to accept orders in 14 days",
        price: "AED 6,500",
        badge: "Fast Launch",
        features: [
          "Mobile-First Luxury UI Storefront + CMS",
          "Payment Gateway + Cash-on-Delivery Setup",
          "Up to 100 Products Uploaded & Optimized",
          "WhatsApp Order Alerts & Courier Sync",
        ],
      },
      {
        id: "ec-2",
        title: "Marketplace Accelerator",
        subtitle: "Dominate Amazon.ae, Noon & regional marketplaces",
        price: "AED 9,800",
        badge: "High Volume",
        features: [
          "Seller Account Verification & Brand Registry",
          "SEO-Rich A+ Listings & Keyword Optimization",
          "FBA / Noon Express Warehouse Prep Guidance",
          "Sponsored Ads Setup & Monthly Analytics",
        ],
      },
      {
        id: "ec-3",
        title: "Managed Commerce Operations",
        subtitle: "Your outsourced e-commerce growth & fulfillment team",
        price: "AED 4,900 / mo",
        badge: "Full Service",
        features: [
          "Daily Order & Inventory Management",
          "Paid Ads Management (Meta, Google, TikTok)",
          "Conversion Rate Optimization & Email/WhatsApp Flows",
          "Monthly Revenue & Profitability Reporting",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Product & Market Blueprint",
        description:
          "We analyze regional demand, pricing margins, and competitor positioning across GCC and Indian marketplaces.",
      },
      {
        step: "02",
        title: "Storefront & Gateway Build",
        description:
          "We design and launch a fast, mobile-first storefront integrated with local payment gateways, BNPL, and COD.",
      },
      {
        step: "03",
        title: "Fulfillment & Marketplace Sync",
        description:
          "Connect real-time inventory across your website, Amazon, Noon, and regional courier networks.",
      },
      {
        step: "04",
        title: "Performance Scaling",
        description:
          "Drive profitable customer acquisition through targeted social, search, and WhatsApp retention campaigns.",
      },
    ],
    faqs: [
      {
        question: "Can I sell in both UAE/GCC and India from one platform?",
        answer:
          "Yes. We build multi-currency storefronts supporting AED, SAR, QAR, and INR with region-aware shipping and payment gateways.",
      },
      {
        question: "Do you handle both D2C websites and Amazon/Noon stores?",
        answer:
          "Yes — we launch standalone D2C brands and also manage full marketplace onboarding, listings, and ads on Amazon.ae, Noon, and Flipkart.",
      },
      {
        question: "Can I order NN Group's featured products wholesale or retail?",
        answer:
          "Yes! Browse our curated product showcase right on this page and submit an instant order or wholesale quote request.",
      },
    ],
    display_order: 3,
    active: true,
  },
  {
    id: "sec-realestate",
    slug: "real-estate",
    title: "Real Estate & Properties",
    short_title: "Real Estate & Properties",
    eyebrow: "LUXURY PROPERTIES & GCC INVESTMENTS",
    tagline: "Prime Residential, Commercial & Golden Visa Real Estate",
    description:
      "Luxury villas, waterfront apartments, high-yield off-plan investments, commercial offices and full property management across UAE, GCC & India.",
    hero_description:
      "Acquire high-yield real estate across Dubai, Abu Dhabi, Riyadh, and Kerala with NN Group's RERA-aligned property advisory — from off-plan developer launches and Golden Visa residences to commercial workspaces and turnkey leasing.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
    hero_image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
    icon: "building",
    stats: [
      { value: "500+", label: "Properties Advised" },
      { value: "8.5%", label: "Avg. Net Rental Yield" },
      { value: "150+", label: "Verified Developments" },
      { value: "10-Yr", label: "Golden Visa Eligibility" },
    ],
    highlights: [
      "Direct Developer Access (Emaar, Damac, Sobha, Aldar & Nakheel)",
      "UAE 10-Year Golden Visa Property Qualification Support",
      "High-Yield Off-Plan & Post-Handover Payment Plans",
      "Commercial Offices, Retail Showrooms & Warehouse Leasing",
      "End-to-End Property Management, Snagging & Tenant Placement",
      "Cross-Border Mortgage Advisory & Title Deed Registration",
    ],
    offerings: [
      {
        id: "re-1",
        title: "Off-Plan Investment Desk",
        subtitle: "Early-access developer launches with flexible payment plans",
        price: "From AED 750K",
        badge: "High ROI",
        features: [
          "0% Agency Commission on Direct Developer Units",
          "Curated 7–10% Projected Net Rental Yields",
          "Flexible 60/40 & Post-Handover Payment Plans",
          "Full Escrow & DLD Verification Included",
        ],
      },
      {
        id: "re-2",
        title: "Golden Visa Luxury Homes",
        subtitle: "Ready waterfront apartments & villas qualifying for 10-year residency",
        price: "From AED 2.0M",
        badge: "Golden Visa",
        features: [
          "10-Year UAE Golden Visa Application Included",
          "Private Guided Site Visits & Video Walkthroughs",
          "Immediate Rental Income or Ready-to-Move-In Units",
          "Dedicated Conveyancing & Bank Mortgage Support",
        ],
      },
      {
        id: "re-3",
        title: "Commercial & Asset Management",
        subtitle: "Turnkey offices, retail spaces & hands-free landlord management",
        price: "Custom Retainer",
        badge: "B2B & Landlords",
        features: [
          "Grade-A Business Bay, DIFC & Mainland Office Leasing",
          "Ejari Registration & Fit-Out Coordination",
          "Short-Term Holiday Home & Annual Tenant Management",
          "Quarterly Yield Reports & Maintenance Oversight",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Investment & Lifestyle Brief",
        description:
          "Define your budget, target ROI, Golden Visa goals, or commercial workspace requirements with our property advisors.",
      },
      {
        step: "02",
        title: "Curated Shortlist & Private Tours",
        description:
          "Compare verified developer inventory, floor plans, and rental comps — in person in Dubai or via live virtual walkthroughs.",
      },
      {
        step: "03",
        title: "Reservation & DLD Conveyancing",
        description:
          "We handle SPA review, escrow payment milestones, NOC clearance, and seamless Dubai Land Department title transfer.",
      },
      {
        step: "04",
        title: "Handover, Leasing & Golden Visa",
        description:
          "From snagging inspection and furnishing to tenant placement and 10-year residency processing, we manage every detail.",
      },
    ],
    faqs: [
      {
        question: "Can foreign nationals own 100% freehold property in Dubai?",
        answer:
          "Yes. International buyers enjoy 100% freehold ownership in designated prime communities across Dubai including Downtown, Marina, Palm Jumeirah, Business Bay, and Dubai Hills.",
      },
      {
        question: "Does buying property qualify me for the UAE 10-Year Golden Visa?",
        answer:
          "Yes. Qualifying ready or off-plan real estate investments in the UAE make you and your family eligible for the 10-year UAE Golden Visa, and our team handles the full residency process.",
      },
      {
        question: "Can NN Group manage and rent out my property while I live abroad?",
        answer:
          "Absolutely. Our asset management desk handles furnishing, tenant vetting, Ejari contracts, rent collection, and maintenance so you earn passive income effortlessly.",
      },
    ],
    display_order: 4,
    active: true,
  },
];

export const SEED_PRODUCTS: EcommerceProduct[] = [
  {
    id: "prod-1",
    name: "Royal Al-Noor Oud Eau de Parfum",
    slug: "royal-al-noor-oud",
    category: "Luxury Fragrances",
    price: 345,
    compare_price: 420,
    currency: "AED",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
    badge: "Bestseller",
    rating: 4.9,
    reviews_count: 128,
    stock: 42,
    short_description:
      "Artisanal Cambodian oud layered with saffron, ambergris, and Damascus rose in a hand-finished 100ml flacon.",
    featured: true,
  },
  {
    id: "prod-2",
    name: "Emirates Reserve Medjool Gift Hamper",
    slug: "emirates-reserve-medjool-hamper",
    category: "Gourmet & Dates",
    price: 195,
    compare_price: 240,
    currency: "AED",
    image:
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=85",
    badge: "Corporate Gift",
    rating: 5.0,
    reviews_count: 86,
    stock: 110,
    short_description:
      "Hand-selected jumbo Medjool dates stuffed with roasted Iranian pistachios and almonds in an emerald velvet box.",
    featured: true,
  },
  {
    id: "prod-3",
    name: "Malabar Gold Reserve Cardamom & Spices",
    slug: "malabar-gold-spices-collection",
    category: "Spices & Agro",
    price: 140,
    compare_price: 175,
    currency: "AED",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=85",
    badge: "Direct Export",
    rating: 4.8,
    reviews_count: 64,
    stock: 200,
    short_description:
      "Single-origin Idukki green cardamom, Tellicherry black pepper, and organic saffron curated from Kerala estates.",
    featured: true,
  },
  {
    id: "prod-4",
    name: "Sovereign Emerald Executive Watch",
    slug: "sovereign-emerald-watch",
    category: "Executive Lifestyle",
    price: 1290,
    compare_price: 1550,
    currency: "AED",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    badge: "Limited Edition",
    rating: 4.9,
    reviews_count: 41,
    stock: 18,
    short_description:
      "Sapphire-crystal automatic timepiece with deep forest emerald sunburst dial and brushed champagne gold bezel.",
    featured: true,
  },
  {
    id: "prod-5",
    name: "Executive Leather Travel Weekender",
    slug: "executive-leather-weekender",
    category: "Executive Lifestyle",
    price: 780,
    compare_price: 920,
    currency: "AED",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
    badge: "New Arrival",
    rating: 4.8,
    reviews_count: 37,
    stock: 29,
    short_description:
      "Full-grain calfskin cabin bag engineered for GCC business travelers with dedicated laptop and passport vault.",
    featured: false,
  },
  {
    id: "prod-6",
    name: "Arabian Majlis Brass Coffee Set",
    slug: "arabian-majlis-coffee-set",
    category: "Home & Hospitality",
    price: 460,
    compare_price: 540,
    currency: "AED",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=85",
    badge: "Artisan Craft",
    rating: 4.9,
    reviews_count: 52,
    stock: 34,
    short_description:
      "Hand-engraved gold-toned Dallah pot with six porcelain finjan cups for luxury corporate hospitality.",
    featured: false,
  },
];

export const SEED_TRAVEL_PACKAGES: TravelPackage[] = [
  {
    id: "trv-1",
    title: "Dubai Luxury Skyline & Desert Escape",
    destination: "Dubai, UAE",
    country: "UAE",
    category: "Holiday Package",
    duration: "5 Days / 4 Nights",
    price: "AED 2,850",
    image:
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1000&q=85",
    badge: "Top Seller",
    inclusions: [
      "5-Star Downtown Hotel with Breakfast",
      "Burj Khalifa At The Top & Marina Dhow Cruise",
      "VIP Sunset Desert Safari with BBQ Dinner",
      "30-Day UAE Tourist Visa & Private Transfers",
    ],
    featured: true,
  },
  {
    id: "trv-2",
    title: "Saudi Express Business & Tourist e-Visa",
    destination: "Riyadh & Jeddah",
    country: "Saudi Arabia",
    category: "Visa Service",
    duration: "24–48 Hours",
    price: "AED 580",
    image:
      "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=1000&q=85",
    badge: "Fast Track",
    inclusions: [
      "1-Year Multiple Entry Tourist / Visit e-Visa",
      "Mandatory Medical Travel Insurance Included",
      "End-to-End Online Document Verification",
      "Hotel & Flight Itinerary Support",
    ],
    featured: true,
  },
  {
    id: "trv-3",
    title: "VIP Umrah Spiritual Retreat",
    destination: "Makkah & Madinah",
    country: "Saudi Arabia",
    category: "Umrah & Pilgrimage",
    duration: "7 Days / 6 Nights",
    price: "AED 3,950",
    image:
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1000&q=85",
    badge: "5-Star Haram View",
    inclusions: [
      "Clock Tower / Haram-View 5-Star Accommodation",
      "Umrah Visa + High-Speed Haramain Train Tickets",
      "Guided Ziyarat Tours in Makkah & Madinah",
      "Private Airport Chauffeur & Group Coordinator",
    ],
    featured: true,
  },
  {
    id: "trv-4",
    title: "Maldives Overwater Villa Retreat",
    destination: "Malé Atolls",
    country: "Maldives",
    category: "Holiday Package",
    duration: "4 Days / 3 Nights",
    price: "AED 5,400",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=85",
    badge: "Honeymoon Pick",
    inclusions: [
      "Private Overwater Pool Villa (Half-Board)",
      "Return Speedboat / Seaplane Transfers",
      "Floating Breakfast & Sunset Dolphin Cruise",
      "Zero-Hassle Arrival Concierge",
    ],
    featured: true,
  },
];

export const SEED_COUNTRIES: CountryMarket[] = [
  {
    id: "cnt-uae",
    name: "UAE",
    code: "AE",
    flag: "🇦🇪",
    region: "GCC",
    hub_city: "Dubai & Abu Dhabi",
    description:
      "Our primary GCC commercial hub for Mainland & Freezone company formation, Golden Visas, luxury tourism, and e-commerce fulfillment.",
    services: [
      "Mainland & Freezone Setup",
      "Golden Visa & PRO",
      "Dubai Tourism & Visas",
      "E-Commerce & Fulfillment",
    ],
    office_address: "Business Bay, Dubai, United Arab Emirates",
    active: true,
  },
  {
    id: "cnt-ksa",
    name: "Saudi Arabia",
    code: "SA",
    flag: "🇸🇦",
    region: "GCC",
    hub_city: "Riyadh & Jeddah",
    description:
      "Supporting Vision 2030 market entry with MISA foreign investment licenses, corporate travel, Umrah services, and wholesale trading.",
    services: [
      "MISA Company Formation",
      "Saudi Business & Umrah Visas",
      "B2B Wholesale Trade",
      "Corporate Mobility",
    ],
    office_address: "Olaya Business District, Riyadh, Saudi Arabia",
    active: true,
  },
  {
    id: "cnt-qatar",
    name: "Qatar",
    code: "QA",
    flag: "🇶🇦",
    region: "GCC",
    hub_city: "Doha",
    description:
      "Dedicated advisory for Qatar Financial Centre (QFC) & LLC setups, family/visit visas, and GCC trade logistics.",
    services: [
      "QFC & LLC Setup",
      "Qatar Visit & Family Visas",
      "Corporate Travel Desk",
      "Import & Distribution",
    ],
    office_address: "West Bay, Doha, State of Qatar",
    active: true,
  },
  {
    id: "cnt-bahrain",
    name: "Bahrain",
    code: "BH",
    flag: "🇧🇭",
    region: "GCC",
    hub_city: "Manama",
    description:
      "Cost-effective 100% foreign-owned commercial registrations, fintech & trading setups, and cross-causeway GCC logistics.",
    services: [
      "WLL Company Setup",
      "Bahrain e-Visa & Residency",
      "Regional Trade Desk",
    ],
    office_address: "Diplomatic Area, Manama, Bahrain",
    active: true,
  },
  {
    id: "cnt-india",
    name: "India",
    code: "IN",
    flag: "🇮🇳",
    region: "South Asia",
    hub_city: "Kerala (Kochi & Calicut)",
    description:
      "Our operational headquarters in Kerala powering global visa processing, Indian company & GST registrations, e-commerce tech, and agro-export sourcing.",
    services: [
      "Pvt Ltd, LLP & Export Setup",
      "Outbound GCC & Global Visas",
      "D2C E-Commerce Engineering",
      "Spice & FMCG Export",
    ],
    office_address: "NN Group Towers, Kerala, India",
    active: true,
  },
  {
    id: "cnt-malaysia",
    name: "Malaysia",
    code: "MY",
    flag: "🇲🇾",
    region: "Southeast Asia",
    hub_city: "Kuala Lumpur",
    description:
      "Strategic Southeast Asian gateway for halal trade sourcing, Malaysia tourist & business visas, and cross-border e-commerce expansion.",
    services: [
      "Sdn Bhd Advisory",
      "Malaysia Visas & Holidays",
      "Halal FMCG Sourcing",
    ],
    office_address: "KLCC Commercial Corridor, Kuala Lumpur, Malaysia",
    active: true,
  },
];

export const SEED_TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Ahmed R.",
    role: "Business Owner",
    location: "Dubai",
    sector: "Business Setup",
    quote:
      "NN Group made our company setup in UAE smooth and hassle-free. Highly professional team from trade license to corporate banking!",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
  {
    id: "test-2",
    name: "Fathima S.",
    role: "Traveler",
    location: "Qatar",
    sector: "Travel & Visa",
    quote:
      "Excellent support for our family visa and travel plans. The process was simple, transparent and well-guided from start to finish.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
  {
    id: "test-3",
    name: "Riyas K.",
    role: "E-Commerce Client",
    location: "India",
    sector: "E-Commerce",
    quote:
      "Their e-commerce setup helped us launch our online store quickly and start generating GCC & India sales within weeks.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
  {
    id: "test-4",
    name: "Salman Al-Harbi",
    role: "Property Investor",
    location: "Riyadh",
    sector: "Real Estate",
    quote:
      "NN Group guided our Dubai Hills villa acquisition and 10-year Golden Visa seamlessly. Transparent numbers and zero stress.",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
];

export const SEED_INSIGHTS: InsightArticle[] = [
  {
    id: "ins-1",
    slug: "uae-mainland-vs-freezone-2026-guide",
    title: "UAE Mainland vs. Freezone in 2026: Choosing the Right Structure",
    category: "Business Setup",
    excerpt:
      "A practical breakdown of 100% foreign ownership, corporate tax thresholds, visa quotas, and banking requirements for founders expanding to Dubai.",
    content:
      "Expanding into the United Arab Emirates remains one of the highest-ROI strategic moves for global founders. With 100% foreign ownership now standard across both Mainland and Freezones, the choice comes down to where your customers sit, your banking needs, and your long-term visa footprint.\n\nMainland companies licensed by Dubai DED can trade directly across the UAE local market and bid on government tenders without an intermediary. Freezone entities offer streamlined remote incorporation, zero customs duty inside the zone, and attractive startup packages for consulting, digital commerce, and international trading.\n\nAt NN Group, our corporate structuring advisors model your 3-year license, office, and visa costs upfront so there are zero surprises after launch.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85",
    author: "NN Corporate Advisory",
    read_time: "5 min read",
    published_at: "2026-11-18",
    featured: true,
  },
  {
    id: "ins-2",
    slug: "gcc-unified-tourist-visa-guide",
    title: "Navigating GCC Business & Family Visas Across 6 Key Markets",
    category: "Travel & Visa",
    excerpt:
      "Everything executives and families need to know about fast-track e-visas, multi-entry passes, and seamless cross-border travel in the Middle East.",
    content:
      "Cross-border mobility across the UAE, Saudi Arabia, Qatar, and Bahrain has never been faster — provided your documentation is airtight. From Saudi multi-entry e-visas to Dubai 60-day visit extensions and VIP Umrah packages, proactive document verification eliminates costly delays.\n\nOur travel & visa concierge handles passport validity audits, compliant travel insurance, confirmed itineraries, and embassy appointments under one roof.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=85",
    author: "NN Mobility Desk",
    read_time: "4 min read",
    published_at: "2026-11-05",
    featured: false,
  },
  {
    id: "ins-3",
    slug: "scaling-d2c-ecommerce-gcc-india",
    title: "How D2C Brands Scale Cross-Border E-Commerce Between India & GCC",
    category: "E-Commerce",
    excerpt:
      "From Cash-on-Delivery optimization and Tabby/Tamara BNPL to Amazon.ae fulfillment — the playbook for high-converting regional stores.",
    content:
      "The GCC e-commerce market continues to outpace global growth, driven by high mobile penetration and strong appetite for luxury fragrances, gourmet foods, fashion, and lifestyle goods.\n\nWinning in the region requires mobile-first storefronts that load in under 2 seconds, localized AED/SAR pricing, WhatsApp-assisted checkout, and reliable last-mile fulfillment. NN Group combines storefront engineering with cross-border logistics to take brands from concept to profitable scale.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85",
    author: "NN Digital Commerce",
    read_time: "6 min read",
    published_at: "2026-10-22",
    featured: false,
  },
  {
    id: "ins-4",
    slug: "dubai-real-estate-golden-visa-2026-guide",
    title: "Dubai Real Estate & 10-Year Golden Visa: Investor Guide 2026",
    category: "Real Estate",
    excerpt:
      "How global investors are securing 8%+ net rental yields and UAE Golden Visa residency through prime freehold communities.",
    content:
      "Dubai continues to lead global luxury real estate performance, combining zero property tax, strong population inflows, and investor-friendly escrow regulations.\n\nWhether targeting high-yield off-plan apartments in Business Bay or family villas in Dubai Hills, working with an experienced advisory ensures verified developer allocations, transparent service charges, and smooth Golden Visa processing.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
    author: "NN Real Estate Advisory",
    read_time: "5 min read",
    published_at: "2026-10-10",
    featured: false,
  },
];

export const SEED_ENQUIRIES: Enquiry[] = [
  {
    id: "enq-101",
    full_name: "Tariq Al-Mansoori",
    email: "tariq@almansooriventures.ae",
    phone: "+971 50 482 1190",
    sector: "Business Setup & Registrations",
    country: "UAE",
    message: "Looking to set up a Dubai Mainland trading LLC with 3 investor/partner visas.",
    source: "sector-business-setup",
    status: "qualified",
    created_at: "2026-12-20T09:15:00Z",
  },
  {
    id: "enq-102",
    full_name: "Nadia Rahman",
    email: "nadia.r@gmail.com",
    phone: "+974 5512 9981",
    sector: "Travel, Visa & Tourism",
    country: "Qatar",
    message: "Need 5-day Dubai luxury family holiday package for 4 adults + 2 kids in January.",
    source: "sector-travel-visa",
    status: "new",
    created_at: "2026-12-20T14:30:00Z",
  },
  {
    id: "enq-103",
    full_name: "Arjun Menon",
    email: "arjun@malabarbotanicals.in",
    phone: "+91 98470 22341",
    sector: "E-Commerce Solutions",
    country: "India",
    message: "Want to launch our D2C perfume store in UAE + Amazon.ae seller onboarding.",
    source: "sector-ecommerce",
    status: "contacted",
    created_at: "2026-12-19T11:45:00Z",
  },
  {
    id: "enq-104",
    full_name: "Khalid Bin Zayed",
    email: "khalid@gulfcapital.sa",
    phone: "+966 54 881 2040",
    sector: "Real Estate & Properties",
    country: "UAE",
    message: "Interested in 2BR Marina waterfront apartment eligible for 10-year UAE Golden Visa.",
    source: "sector-real-estate",
    status: "new",
    created_at: "2026-12-21T07:10:00Z",
  },
];

export function getInitialSeedPayload(): CMSStorePayload {
  return {
    settings: SEED_SETTINGS,
    sectors: SEED_SECTORS,
    products: SEED_PRODUCTS,
    travelPackages: SEED_TRAVEL_PACKAGES,
    countries: SEED_COUNTRIES,
    testimonials: SEED_TESTIMONIALS,
    insights: SEED_INSIGHTS,
    enquiries: SEED_ENQUIRIES,
    source: "local-seed",
  };
}
