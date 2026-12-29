import type {
  CMSStorePayload,
  CountryMarket,
  EcommerceProduct,
  Enquiry,
  InsightArticle,
  MadinahCatalogItem,
  RealEstateProperty,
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
  hero_eyebrow: "A GLOBAL BUSINESS GROUP",
  hero_title: "Building Connections Beyond Borders.",
  hero_subtitle:
    "A diversified group operating across travel, hospitality, commerce, property and business services from Malaysia to the world.",
  hero_image:
    "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1800&q=85",
  hero_slides: [
    {
      src: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1800&q=85",
      label: "Madinah · Saudi Arabia",
      alt: "Madinah Al-Munawwarah architectural skyline",
    },
    {
      src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1800&q=85",
      label: "Dubai · United Arab Emirates",
      alt: "Dubai global business hub skyline",
    },
    {
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
      label: "Luxury Real Estate · GCC",
      alt: "Modern luxury villa and real estate architecture",
    },
    {
      src: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1800&q=85",
      label: "Kuala Lumpur · Malaysia",
      alt: "Kuala Lumpur skyline — NN Group Head Office",
    },
  ],
  hero_primary_cta: "Explore Our Businesses",
  hero_secondary_cta: "Watch Our Story",
  hero_badge_value: "10+",
  hero_badge_label: "Years of Experience",
  tea_eyebrow: "GLOBAL INITIATIVE",
  tea_title: "Tea for Madinah.",
  tea_subtitle:
    "Contribute towards serving tea in Madinah and be part of a continuous act of kindness.",
  tea_image:
    "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&w=1400&q=85",
  tea_cta: "Donate Tea Now",
  about_eyebrow: "ABOUT NN GROUP",
  about_title: "We help individuals and businesses set up, expand and succeed globally.",
  about_highlight_word: "succeed",
  about_description:
    "NN Group (Noor Ala Noor Global Trading & Tourism) is a multi-sector business group providing integrated solutions across business setup, global travel & tourism, e-commerce, luxury real estate, Madinah Al-Munawwarah tea service (NN Food Booking), and turnkey construction & interior design.",
  stat_clients: "10K+",
  stat_clients_label: "Customers Served",
  stat_countries: "6+",
  stat_countries_label: "Countries",
  stat_experience: "6+",
  stat_experience_label: "Business Divisions",
  network_eyebrow: "OUR PRESENCE",
  network_title: "A Growing International Network.",
  network_description:
    "Operating across Malaysia, India, Saudi Arabia, UAE, Qatar and Bahrain.",
  cta_title: "Let's Build Your Global Success Story.",
  cta_subtitle:
    "Get expert guidance for business setup, travel, visa, e-commerce, real estate, Madinah tea service, or construction & interior design. Our team is ready to help you.",
  phone: "+91 99461 83542",
  whatsapp: "+919946183542",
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
  {
    id: "sec-madinah-tea",
    slug: "madinah-tea-service",
    title: "Madinah Al-Munawwarah Tea Service",
    short_title: "Madinah Tea Service",
    eyebrow: "NN FOOD BOOKING · MADINAH AL-MUNAWWARAH",
    tagline: "Serving Hot Tea, Refreshments & Charity Meals Around Masjid an-Nabawi",
    description:
      "Sponsor traditional hot milk tea, black tea, fresh lime juice, Arabic coffee, and hot biryani meals served free in Madinah Al-Munawwarah — with real-time WhatsApp proof.",
    hero_description:
      "Through NN Food Booking, NN Group brings dedicated charity tea and meal service to Madinah Al-Munawwarah. Sponsor hot milk tea, black tea, chilled lime juice, and freshly prepared meals in the name of your loved ones — distributed free around Masjid an-Nabawi with verified WhatsApp photo and video updates.",
    image:
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=85",
    hero_image:
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1800&q=85",
    icon: "coffee",
    stats: [
      { value: "Why We Serve", label: "Warm tea & meals to comfort visitors and workers near Masjid an-Nabawi" },
      { value: "Loved Ones' Name", label: "Dedicated as Sadaqah for parents, family, or departed loved ones" },
      { value: "Free & Verified", label: "100% free distribution with real-time WhatsApp photo & video proof" },
      { value: "Serving Address", label: "Around Masjid an-Nabawi, Madinah Al-Munawwarah, Saudi Arabia" },
    ],
    highlights: [
      "Daily Hot Milk Tea, Black Tea & Spiced Chai Served Near Masjid an-Nabawi",
      "Chilled Fresh Lime Juice, Arabic Coffee & Bottled Water in Madinah",
      "Freshly Cooked Chicken, Beef & Mutton Biryani Charity Distributions",
      "Personal Intention (Niyyah) Honored in the Name of Parents & Loved Ones",
      "Real-Time Photo & Video Distribution Proof Sent Directly via WhatsApp",
      "Active On-Ground Kitchen & Serving Team in Madinah Al-Munawwarah",
    ],
    offerings: [
      {
        id: "md-1",
        title: "Madinah Tea & Refreshment Drive",
        subtitle: "Warm traditional milk tea, black tea & chilled lime juice served around Masjid an-Nabawi",
        price: "Custom Sponsorship",
        badge: "Most Sponsored",
        features: [
          "Steaming Traditional Milk Tea & Aromatic Black Tea Cups",
          "Chilled Fresh Lime Juice Served Fresh in Madinah Al-Munawwarah",
          "Distributed Hygienically Around Masjid an-Nabawi",
          "Dedicated in Your Family or Loved One's Name (Niyyah)",
          "Real-Time Photo & Video Proof Delivered on WhatsApp",
        ],
      },
      {
        id: "md-2",
        title: "Blessed Biryani & Meal Sponsorship",
        subtitle: "Freshly cooked hot meals with drinking water delivered to those in need in Madinah",
        price: "Madinah Al-Munawwarah",
        badge: "100% Charity",
        features: [
          "Choice of Chicken, Beef, or Mutton Biryani with Sealed Water",
          "Prepared Daily by Certified Partner Kitchens in Madinah",
          "100% Free Distribution to Visitors, Pilgrims & Workers",
          "Digital Dedication Acknowledgement & Prayer Inclusion",
          "Same-Day or Scheduled Distribution with Video Confirmation",
        ],
      },
      {
        id: "md-3",
        title: "Full-Day Sadaqah & Family Tribute",
        subtitle: "Complete tea, Ajwa dates, Arabic coffee & meal drives in Madinah Al-Munawwarah",
        price: "Tailored Drive",
        badge: "Family Tribute",
        features: [
          "Combined Tea, Arabic Coffee, Fresh Madinah Ajwa Dates & Meals",
          "Optional Charity Livestock Feeding & Distribution Support",
          "Ideal for Friday Sadaqah, Ramadan, Umrah & Memorial Tributes",
          "Coordinated Directly by Our Madinah Al-Munawwarah Ground Team",
          "Dedicated WhatsApp Coordinator & Full Media Documentation",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Select Tea or Meal Pack",
        description:
          "Choose traditional milk tea, black tea, fresh lime juice, Arabic coffee, Ajwa dates, or hot biryani meals for distribution in Madinah Al-Munawwarah.",
      },
      {
        step: "02",
        title: "Add Your Dedication (Niyyah)",
        description:
          "Share the name of your parents, deceased loved ones, or personal prayer intention to be honored by our serving team.",
      },
      {
        step: "03",
        title: "Fresh Prep & Free Serving",
        description:
          "Our certified Madinah partner kitchens prepare every cup and meal hygienically and serve free around Masjid an-Nabawi.",
      },
      {
        step: "04",
        title: "WhatsApp Photo & Video Proof",
        description:
          "Receive authentic, real-time photos and video verification of your tea and meal distribution directly on your WhatsApp.",
      },
    ],
    faqs: [
      {
        question: "How do I receive confirmation that my sponsored tea or meals were served in Madinah?",
        answer:
          "Every sponsorship includes real-time photo and video proof captured during preparation and serving around Masjid an-Nabawi in Madinah Al-Munawwarah, sent directly to your WhatsApp.",
      },
      {
        question: "Can I sponsor tea or meals in the name of my parents or deceased loved ones?",
        answer:
          "Yes. You can dedicate your tea, refreshment, or meal sponsorship in the name of living or deceased loved ones, for health, gratitude, or general Sadaqah.",
      },
      {
        question: "What items are available through NN Group's Madinah tea service?",
        answer:
          "Through NN Food Booking (nnfoodbooking.com), you can sponsor traditional milk tea, black tea, chilled fresh lime juice, Arabic coffee with cardamom, fresh Madinah Ajwa dates, drinking water, and hot chicken, beef, or mutton biryani meals.",
      },
    ],
    display_order: 5,
    active: true,
  },
  {
    id: "sec-construction-interior",
    slug: "construction-interior",
    title: "Construction & Interior Design",
    short_title: "Construction & Interior",
    eyebrow: "TURNKEY CIVIL BUILD & BESPOKE INTERIORS",
    tagline: "Architectural Construction, Luxury Interiors & Turnkey Fit-Outs",
    description:
      "Turnkey residential villas, commercial buildings, civil contracting, bespoke architectural interiors, and modern office fit-outs across UAE, GCC & India.",
    hero_description:
      "From ground-up villa construction and structural engineering to luxury interior architecture, custom joinery, and Grade-A commercial fit-outs — NN Group delivers enduring craftsmanship with transparent timelines and single-point accountability.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
    hero_image:
      "https://plus.unsplash.com/premium_photo-1681691912442-68c4179c530c?auto=format&fit=crop&w=1800&q=85",
    icon: "hardhat",
    stats: [
      { value: "140+", label: "Projects Delivered" },
      { value: "100%", label: "Turnkey Execution" },
      { value: "GCC + IN", label: "Design & Build Reach" },
      { value: "On-Time", label: "Milestone Handover" },
    ],
    highlights: [
      "Turnkey Luxury Villa & Residential Building Construction",
      "Bespoke Interior Architecture, 3D Visualization & Ambient Lighting",
      "Commercial Offices, Retail Showrooms & Hospitality Fit-Outs",
      "MEP Engineering, Structural Audits & Municipality Approvals",
      "Custom Modular Kitchens, Architectural Joinery & Stonework",
      "Dedicated Project Engineers, Clear BOQs & Post-Handover Support",
    ],
    offerings: [
      {
        id: "ci-1",
        title: "Turnkey Villa & Civil Construction",
        subtitle: "Complete structural build, MEP engineering & finishing from plot to keys",
        price: "Design + Build",
        badge: "Civil & Structural",
        features: [
          "Architectural Plans, Structural Drawings & Municipality Permits",
          "Grade-A Concrete, Steel & Waterproofing Quality Benchmarks",
          "Full MEP (Electrical, Plumbing, HVAC & Smart Home) Works",
          "Weekly Engineer Site Reports & Milestone Billing Transparency",
        ],
      },
      {
        id: "ci-2",
        title: "Luxury Interior Design & Fit-Out",
        subtitle: "Bespoke residential interiors crafted with natural stone, timber & warm lighting",
        price: "Turnkey Interiors",
        badge: "Signature Craft",
        features: [
          "Spatial Planning, Mood Boards & Photorealistic 3D Renders",
          "Custom Modular Kitchens, Wardrobes & Architectural Joinery",
          "Italian-Style Flooring, Gypsum Ceilings & Accent Lighting",
          "Complete Furnishing, Soft Decor & Final Deep Snagging",
        ],
      },
      {
        id: "ci-3",
        title: "Commercial Offices & Retail Build-Outs",
        subtitle: "High-impact corporate workspaces, showrooms & cafes ready for operation",
        price: "Corporate Fit-Out",
        badge: "Fast-Track B2B",
        features: [
          "Executive Boardrooms, Glass Partitions & Reception Lounges",
          "Brand-Aligned Retail, Hospitality & Clinic Interior Execution",
          "Fire Safety, Civil Defense & Landlord Fit-Out Approvals",
          "Fast-Track Night/Weekend Scheduling for Minimal Downtime",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Site Survey & Concept Design",
        description:
          "We inspect your plot or shell space, align on architectural taste and functionality, and produce floor plans with 3D visualizations.",
      },
      {
        step: "02",
        title: "Engineering, BOQ & Permits",
        description:
          "Approve physical material samples, itemized bill of quantities, structural & MEP drawings, and municipality or landlord NOCs.",
      },
      {
        step: "03",
        title: "Precision Build & Interior Fit-Out",
        description:
          "Our site engineers and master craftsmen execute civil works, MEP, joinery, stonework, and lighting with weekly photo updates.",
      },
      {
        step: "04",
        title: "Quality Snagging & Handover",
        description:
          "Thorough multi-point inspection, final detailing, and seamless key handover backed by our workmanship warranty.",
      },
    ],
    faqs: [
      {
        question: "Do you handle both civil construction and interior design under one team?",
        answer:
          "Yes. NN Group operates as a unified design-and-build partner covering architectural concept, structural construction, MEP engineering, and luxury interior fit-outs under one contract.",
      },
      {
        question: "Where do you undertake construction and interior design projects?",
        answer:
          "We execute residential villas, apartments, commercial offices, and retail interiors across the UAE (Dubai & Abu Dhabi), GCC hubs, and Kerala, India.",
      },
      {
        question: "Will I receive 3D interior designs and a fixed material schedule before work starts?",
        answer:
          "Yes. Before site mobilization, you review photorealistic 3D visuals, curated physical material boards, and a clear milestone schedule with zero hidden costs.",
      },
    ],
    display_order: 6,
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
    hub_city: "Riyadh, Jeddah & Madinah",
    description:
      "Supporting Vision 2030 market entry with MISA foreign investment licenses, corporate travel, Umrah mobility, and daily Madinah Al-Munawwarah tea & meal service through NN Food Booking.",
    services: [
      "MISA Company Formation",
      "Madinah Al-Munawwarah Tea Service",
      "Saudi Business & Umrah Visas",
      "Commercial Fit-Out & Advisory",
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
      "Turnkey Construction & Interiors",
      "Outbound GCC & Global Visas",
      "D2C E-Commerce Engineering",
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
  {
    id: "test-5",
    name: "Haji Muhammed N.",
    role: "Family Sponsor",
    location: "Kerala & Madinah",
    sector: "Madinah Tea Service",
    quote:
      "Sponsoring hot tea and biryani meals around Masjid an-Nabawi in Madinah Al-Munawwarah in my late father's name was deeply moving. We received clear WhatsApp video proof the same day.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
  {
    id: "test-6",
    name: "Nabeel & Amina K.",
    role: "Villa Homeowners",
    location: "Dubai & Calicut",
    sector: "Construction & Interior",
    quote:
      "From civil execution to bespoke walnut joinery and warm architectural lighting, NN Group delivered our home interior ahead of schedule with extraordinary finish.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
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
  {
    id: "ins-5",
    slug: "madinah-al-munawwarah-tea-service-sadaqah",
    title: "Serving Hot Tea & Blessed Meals Around Masjid an-Nabawi Through NN Food Booking",
    category: "Madinah Tea Service",
    excerpt:
      "How families worldwide sponsor daily traditional milk tea, fresh lime juice, and hot biryani meals in Madinah Al-Munawwarah with verified WhatsApp proof.",
    content:
      "In the blessed city of Madinah Al-Munawwarah, a warm cup of spiced tea after Fajr or a chilled lime drink beneath the midday sun brings profound comfort to visitors and workers around Masjid an-Nabawi.\n\nThrough NN Food Booking, NN Group coordinates certified Madinah kitchens and dedicated on-ground teams to prepare and serve fresh traditional milk tea, black tea, chilled lime juice, and freshly cooked biryani meals — 100% free to recipients.\n\nEvery sponsorship can be dedicated in the name of parents, deceased loved ones, or personal prayers, with real-time photo and video confirmation delivered directly to the sponsor's WhatsApp.",
    image:
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1000&q=85",
    author: "NN Madinah Tea Desk",
    read_time: "4 min read",
    published_at: "2026-12-12",
    featured: true,
  },
  {
    id: "ins-6",
    slug: "turnkey-construction-interior-design-gcc-kerala",
    title: "Turnkey Construction & Luxury Interiors: Building Timeless Spaces Across GCC & India",
    category: "Construction & Interior",
    excerpt:
      "Why unified design-and-build delivery saves time, eliminates cost overruns, and elevates architectural finish for luxury villas and corporate offices.",
    content:
      "When civil contractors and interior studios work in silos, homeowners and corporate tenants face costly delays, mismatched MEP layouts, and inconsistent material finishes.\n\nNN Group's Construction & Interior Design division bridges civil engineering, architectural joinery, lighting design, and authority approvals under one accountable project desk — delivering move-in-ready villas, bespoke kitchens, and executive workspaces across UAE and Kerala.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85",
    author: "NN Design & Build Studio",
    read_time: "5 min read",
    published_at: "2026-12-08",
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

export const SEED_PROPERTIES: RealEstateProperty[] = [
  {
    id: "prop-1",
    title: "Emerald Bay Waterfront Residence",
    location: "Dubai Marina, UAE",
    category: "Apartments",
    badge: "Golden Visa Eligible",
    yield_label: "Waterfront Living",
    beds: "2 Bed",
    baths: "3 Bath",
    area: "1,480 sq.ft",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85",
    featured: true,
    active: true,
  },
  {
    id: "prop-2",
    title: "Dubai Hills Signature Garden Villa",
    location: "Dubai Hills Estate, UAE",
    category: "Luxury Villas",
    badge: "Ready to Move",
    yield_label: "Prime Family Estate",
    beds: "5 Bed",
    baths: "6 Bath",
    area: "4,920 sq.ft",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
    featured: true,
    active: true,
  },
  {
    id: "prop-3",
    title: "Business Bay Executive Sky Suites",
    location: "Business Bay, Dubai",
    category: "Off-Plan",
    badge: "New Launch",
    yield_label: "Flexible Plan",
    beds: "1 Bed",
    baths: "2 Bath",
    area: "840 sq.ft",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=85",
    featured: true,
    active: true,
  },
  {
    id: "prop-4",
    title: "Grade-A Corporate Floor & Showrooms",
    location: "DIFC Corridor, Dubai",
    category: "Commercial",
    badge: "Prime Commercial",
    yield_label: "Corporate Hub",
    beds: "Fitted",
    baths: "4 Washrooms",
    area: "2,650 sq.ft",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85",
    featured: true,
    active: true,
  },
];

export const SEED_MADINAH_ITEMS: MadinahCatalogItem[] = [
  {
    id: "tea-milk",
    name: "Traditional Milk Tea",
    subtitle: "Freshly brewed warm chai served to pilgrims & visitors",
    category: "Beverages & Tea",
    price_inr: 25,
    image:
      "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=85",
    badge: "Most Sponsored",
    presets: [1, 10, 20, 50, 100],
    active: true,
    display_order: 1,
  },
  {
    id: "tea-black",
    name: "Madinah Black Tea",
    subtitle: "Aromatic traditional amber black tea with mint & cardamom",
    category: "Beverages & Tea",
    price_inr: 25,
    image:
      "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&w=900&q=85",
    badge: "Classic",
    presets: [1, 10, 20, 50, 100],
    active: true,
    display_order: 2,
  },
  {
    id: "fresh-lime",
    name: "Fresh Lime Juice",
    subtitle: "Chilled refreshing citrus drink distributed in warm weather",
    category: "Beverages & Tea",
    price_inr: 25,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85",
    presets: [1, 10, 20, 50, 100],
    active: true,
    display_order: 3,
  },
  {
    id: "chicken-biryani",
    name: "Chicken Biryani + Water",
    subtitle: "Freshly cooked aromatic biryani meal box with bottled water",
    category: "Biryani Meals",
    price_inr: 299,
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=85",
    badge: "Popular Meal",
    presets: [1, 10, 20, 50, 100],
    active: true,
    display_order: 4,
  },
  {
    id: "beef-biryani",
    name: "Beef Biryani + Water",
    subtitle: "Hearty slow-cooked spiced beef biryani served hot with water",
    category: "Biryani Meals",
    price_inr: 374,
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=85",
    presets: [1, 10, 20, 50, 100],
    active: true,
    display_order: 5,
  },
  {
    id: "mutton-biryani",
    name: "Mutton Biryani + Water",
    subtitle: "Premium tender mutton biryani meal box with bottled water",
    category: "Biryani Meals",
    price_inr: 424,
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=85",
    badge: "Premium",
    presets: [1, 10, 20, 50, 100],
    active: true,
    display_order: 6,
  },
  {
    id: "fresh-ajwa",
    name: "Fresh Madinah Ajwa Dates",
    subtitle: "Blessed Madinah Ajwa dates distributed to fasting & visiting pilgrims",
    category: "Dates & Full-Day",
    price_inr: 1670,
    image:
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=85",
    badge: "Madinah Origin",
    presets: [1, 5, 10, 20, 50],
    active: true,
    display_order: 7,
  },
  {
    id: "one-day-food",
    name: "One Day Complete Food",
    subtitle: "Full-day nourishment: Breakfast, Lunch & Dinner with fresh water",
    category: "Dates & Full-Day",
    price_inr: 997,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85",
    badge: "Full Day Pack",
    presets: [1, 5, 10, 20, 50],
    active: true,
    display_order: 8,
  },
];

export function getInitialSeedPayload(): CMSStorePayload {
  return {
    settings: SEED_SETTINGS,
    sectors: SEED_SECTORS,
    products: SEED_PRODUCTS,
    travelPackages: SEED_TRAVEL_PACKAGES,
    properties: SEED_PROPERTIES,
    madinahItems: SEED_MADINAH_ITEMS,
    countries: SEED_COUNTRIES,
    testimonials: SEED_TESTIMONIALS,
    insights: SEED_INSIGHTS,
    enquiries: SEED_ENQUIRIES,
    source: "local-seed",
  };
}
