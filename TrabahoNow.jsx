import React, { useState, useMemo, useEffect } from 'react';
import {
  MapPin,
  Search,
  ShieldCheck,
  Star,
  Phone,
  Calendar,
  Clock,
  CheckCircle2,
  Wrench,
  Snowflake,
  Zap,
  Droplets,
  Car,
  Hammer,
  Tv,
  UserPlus,
  ClipboardList,
  Home,
  X,
  Camera,
  Navigation,
  Award,
  ChevronRight,
  Banknote,
  Smartphone,
  SlidersHorizontal,
  Copy,
  Check,
  QrCode,
  Share2,
  Briefcase,
  Store,
  Tag,
  Lock,
  Trash2,
  Globe,
  Download
} from 'lucide-react';

// ============================================================================
// DATA & CONSTANTS: BUKIDNON MUNICIPALITIES, CATEGORIES & INITIAL PROS
// ============================================================================

const ADMIN_PIN = '2026'; // Change this 4-digit PIN before going live!
const ADMIN_SECRET_SLUG = 'stfyou2026'; // Secret URL: https://www.trabaho-now.online/stfyou2026
const OWNER_GCASH_NUMBER = '0995-779-1723';

// Supported Languages: Bisaya (Cebuano), Ilonggo (Hiligaynon), Maranaw (Maranao), Tagalog, and English
const TRANSLATIONS = {
  bisaya: {
    subtitle: 'Micro-Jobs sa Bukidnon',
    langLabel: 'PINULONGAN / LANGUAGE:',
    allLgus: 'Tibuok Bukidnon (All LGUs)',
    searchPlaceholder: 'Pangita og ngalan, aircon, tubo, Butong...',
    verifiedId: 'Verified ID',
    postBusinessAd: '+ Post Business Ad',
    availableNow: 'Available Karon',
    busy: 'Busy',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    navJobs: 'Micro-Jobs',
    navHiring: 'Hiring Posts',
    navBookings: 'Bookings',
    navJoin: 'Apil (Pro)'
  },
  ilonggo: {
    subtitle: 'Micro-Jobs sa Bukidnon',
    langLabel: 'HAMBAL / LANGUAGE:',
    allLgus: 'Bilog nga Bukidnon (All LGUs)',
    searchPlaceholder: 'Mangita sang ngalan, aircon, tubo, Butong...',
    verifiedId: 'Verified ID',
    postBusinessAd: '+ Post Business Ad',
    availableNow: 'Available Subong',
    busy: 'Masako / Busy',
    bookService: 'Mag-book',
    smsCall: 'SMS / Tawag',
    navJobs: 'Micro-Jobs',
    navHiring: 'Hiring Posts',
    navBookings: 'Bookings',
    navJoin: 'Upod (Pro)'
  },
  maranao: {
    subtitle: 'Micro-Jobs sa Bukidnon',
    langLabel: 'BASA / LANGUAGE:',
    allLgus: 'Tibuok Bukidnon (All LGUs)',
    searchPlaceholder: 'Pangilay sa ngaran, aircon, tubo, Butong...',
    verifiedId: 'Verified ID',
    postBusinessAd: '+ Post Business Ad',
    availableNow: 'Available Imanto',
    busy: 'Masibok / Busy',
    bookService: 'Mag-book',
    smsCall: 'SMS / Tawag',
    navJobs: 'Micro-Jobs',
    navHiring: 'Hiring Posts',
    navBookings: 'Bookings',
    navJoin: 'Sama (Pro)'
  },
  tagalog: {
    subtitle: 'Micro-Jobs sa Bukidnon',
    langLabel: 'WIKA / LANGUAGE:',
    allLgus: 'Buong Bukidnon (All LGUs)',
    searchPlaceholder: 'Maghanap ng pangalan, aircon, tubero, Butong...',
    verifiedId: 'Verified ID',
    postBusinessAd: '+ Mag-post ng Ad',
    availableNow: 'Available Ngayon',
    busy: 'Abala / Busy',
    bookService: 'Mag-book',
    smsCall: 'SMS / Tawag',
    navJobs: 'Micro-Jobs',
    navHiring: 'Mga Trabaho',
    navBookings: 'Bookings',
    navJoin: 'Sumali (Pro)'
  },
  english: {
    subtitle: 'Micro-Jobs in Bukidnon',
    langLabel: 'LANGUAGE:',
    allLgus: 'All Bukidnon (All LGUs)',
    searchPlaceholder: 'Search name, aircon, plumber, Butong...',
    verifiedId: 'Verified ID',
    postBusinessAd: '+ Post Business Ad',
    availableNow: 'Available Today',
    busy: 'Busy',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    navJobs: 'Micro-Jobs',
    navHiring: 'Hiring Posts',
    navBookings: 'Bookings',
    navJoin: 'Join (Pro)'
  }
};

// Profanity & Bad-Word Filter (English, Bisaya/Cebuano & Tagalog)
const BANNED_WORDS = [
  'fuck', 'fucking', 'fucker', 'shit', 'bitch', 'asshole', 'bastard', 'dick', 'pussy', 'cunt', 'whore', 'slut', 'motherfucker',
  'putangina', 'putang ina', 'puta', 'gago', 'gaga', 'tarantado', 'ulol', 'bobo', 'tanga', 'inutil', 'kupal', 'pakyu', 'lintik', 'hinayupak', 'hayop ka', 'leche', 'punyeta', 'kantot', 'iyot', 'tamod', 'tite', 'pepe', 'puki',
  'yawa', 'piste', 'pisti', 'atay', 'giatay', 'buang', 'boang', 'bilat', 'oten', 'otin', 'kayata', 'kayat', 'libog', 'animal ka', 'bugok', 'bogo', 'kolera', 'yawaon', 'pisteng'
];

const containsBadWords = (...fields) => {
  const combined = fields
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ');
  const tokens = combined.split(/\s+/);
  return BANNED_WORDS.some((bad) => {
    if (bad.includes(' ')) {
      return combined.includes(bad);
    }
    return tokens.includes(bad) || tokens.some((word) => word.length > 4 && word.includes(bad));
  });
};

const BUKIDNON_MUNICIPALITIES = [
  'All Bukidnon',
  'Quezon',
  'Maramag',
  'Valencia City',
  'Don Carlos',
  'Malaybalay City',
  'Manolo Fortich',
  'Pangantucan',
  'Lantapan',
  'Kibawe'
];

const SERVICE_CATEGORIES = [
  { id: 'All Trades', label: 'All Trades', icon: Wrench },
  { id: 'Aircon & Ref', label: 'Aircon & Ref', icon: Snowflake },
  { id: 'Electrical & Solar', label: 'Electrical & Solar', icon: Zap },
  { id: 'Plumbing & Water', label: 'Plumbing & Water', icon: Droplets },
  { id: 'Auto & Motor', label: 'Auto & Motor', icon: Car },
  { id: 'Welding & Carpentry', label: 'Welding & Carpentry', icon: Hammer },
  { id: 'Appliance Repair', label: 'Appliance Repair', icon: Tv }
];

const BUSINESS_AD_CATEGORIES = [
  'Retail & General Store',
  'Food & Restaurant',
  'Hardware & Construction',
  'Agri-Vet & Farm Supply',
  'Auto & Motor Parts',
  'Clinic, Pharmacy & Salon',
  'Other Local Business'
];

const INITIAL_TECHNICIANS = [
  {
    id: 'tech-1',
    displayName: 'Junry Magbanua',
    initials: 'JM',
    avatarBg: 'bg-emerald-700',
    category: 'Aircon & Ref',
    baseMunicipality: 'Quezon',
    baseBarangay: 'Brgy. Butong',
    coveredTowns: ['Quezon', 'Maramag', 'Don Carlos'],
    startingRate: 'Starts at ₱500',
    rateDetail: 'per window-type unit cleaning',
    travelFee: '+₱100 gawas sa Poblacion / Butong',
    verifiedId: true,
    tesdaBadge: 'TESDA RAC Servicing NC II',
    rating: 4.9,
    jobsCompleted: 142,
    availableToday: true,
    phone: '0917-842-3190',
    bio: 'Window & split-type aircon cleaning, freon charging, and sari-sari store chest freezer repair. Fast response along Sayre Highway.',
    reviews: [
      { id: 'r1', author: 'Marites D. (Butong)', rating: 5, text: 'Limpyo kaayo mutrabaho, bugnaw na balik among aircon!' }
    ]
  },
  {
    id: 'tech-2',
    displayName: 'Roldan Caballes',
    initials: 'RC',
    avatarBg: 'bg-amber-600',
    category: 'Electrical & Solar',
    baseMunicipality: 'Valencia City',
    baseBarangay: 'Poblacion',
    coveredTowns: ['Valencia City', 'Maramag', 'Quezon', 'Lantapan'],
    startingRate: 'Starts at ₱450',
    rateDetail: 'diagnostic & minor breaker fix',
    travelFee: '+₱150 outside Valencia proper',
    verifiedId: true,
    tesdaBadge: 'TESDA EIM NC II',
    rating: 4.9,
    jobsCompleted: 198,
    availableToday: true,
    phone: '0935-610-8821',
    bio: 'House rewiring, breaker box troubleshooting, and hybrid off-grid solar inverter installation for homes and farms.',
    reviews: [
      { id: 'r2', author: 'Allan P. (Valencia)', rating: 5, text: 'Very neat wiring and explains the load calculation clearly.' }
    ]
  },
  {
    id: 'tech-3',
    displayName: 'Dante "Tubero" Sumalpong',
    initials: 'DS',
    avatarBg: 'bg-teal-700',
    category: 'Plumbing & Water',
    baseMunicipality: 'Maramag',
    baseBarangay: 'Brgy. Dologon',
    coveredTowns: ['Maramag', 'Quezon', 'Valencia City', 'Don Carlos'],
    startingRate: 'Starts at ₱350',
    rateDetail: 'call-out & pump check',
    travelFee: 'Free within Dologon & South Poblacion',
    verifiedId: true,
    tesdaBadge: 'TESDA Plumbing NC II',
    rating: 4.8,
    jobsCompleted: 115,
    availableToday: true,
    phone: '0926-491-7704',
    bio: 'Specialist in jetmatic & bladder pressure tank pumps, deep well priming, pipe leaks, and CR fixtures around CMU & Maramag.',
    reviews: [
      { id: 'r3', author: 'Gina L. (Musuan)', rating: 5, text: 'Naayo dayon among water pump nga walay tubig sukad gahapon.' }
    ]
  },
  {
    id: 'tech-4',
    displayName: 'Bongbong Alcantara',
    initials: 'BA',
    avatarBg: 'bg-slate-700',
    category: 'Auto & Motor',
    baseMunicipality: 'Quezon',
    baseBarangay: 'Poblacion',
    coveredTowns: ['Quezon', 'Maramag', 'Don Carlos', 'Kibawe'],
    startingRate: 'Starts at ₱300',
    rateDetail: 'home tune-up & roadside rescue',
    travelFee: '+₱100 per 10km outside Poblacion',
    verifiedId: true,
    tesdaBadge: 'TESDA Automotive NC II',
    rating: 4.7,
    jobsCompleted: 89,
    availableToday: false,
    phone: '0906-733-5129',
    bio: 'Home-service motorcycle & multicab tune-up, carburetor overhaul, wiring, and roadside battery/tire rescue.',
    reviews: []
  },
  {
    id: 'tech-5',
    displayName: 'Noli Tampus & Team',
    initials: 'NT',
    avatarBg: 'bg-orange-700',
    category: 'Welding & Carpentry',
    baseMunicipality: 'Don Carlos',
    baseBarangay: 'Poblacion Sur',
    coveredTowns: ['Don Carlos', 'Maramag', 'Quezon', 'Pangantucan', 'Kibawe'],
    startingRate: 'Starts at ₱600',
    rateDetail: 'daily rate or pakyaw quote',
    travelFee: 'Free ocular estimate within Don Carlos',
    verifiedId: true,
    tesdaBadge: 'TESDA SMAW Welding NC II',
    rating: 4.8,
    jobsCompleted: 74,
    availableToday: true,
    phone: '0955-209-4418',
    bio: 'Steel gates, window grills, roof leak sealant & gutter replacement for rainy season protection, and general carpentry.',
    reviews: []
  },
  {
    id: 'tech-6',
    displayName: 'Reynaldo Ocon',
    initials: 'RO',
    avatarBg: 'bg-emerald-800',
    category: 'Appliance Repair',
    baseMunicipality: 'Malaybalay City',
    baseBarangay: 'Brgy. Casisang',
    coveredTowns: ['Malaybalay City', 'Lantapan', 'Valencia City'],
    startingRate: 'Starts at ₱350',
    rateDetail: 'home diagnostic check-up',
    travelFee: '+₱120 to Lantapan or Valencia',
    verifiedId: true,
    tesdaBadge: 'TESDA Electronics NC II',
    rating: 4.9,
    jobsCompleted: 131,
    availableToday: true,
    phone: '0916-558-9023',
    bio: 'Automatic washing machine, LED TV, inverter refrigerator, and microwave home repair across Malaybalay and nearby towns.',
    reviews: [
      { id: 'r6', author: 'Liza M. (Casisang)', rating: 5, text: 'Paspas nakit-an ang guba sa among washing machine, barato ra pud!' }
    ]
  }
];

const INITIAL_LOCAL_ADS = [
  {
    id: 'ad-1',
    businessName: 'Bukidnon Builders & Hardware',
    categoryLabel: 'Hardware & Construction',
    tagline: '10% OFF sa plumbing pipes, electrical wires, ug paint supplies para sa mga TrabahoNow users!',
    towns: 'Quezon & Maramag',
    promoCode: 'TRABAHO10',
    contact: '0917-550-2411',
    planTier: '₱399 / Month',
    paymentRef: 'VERIFIED-PARTNER',
    approved: true
  }
];

const INITIAL_HIRING_POSTS = [
  {
    id: 'job-1',
    jobType: 'Full-Time',
    title: 'Sales Clerk / Cashier',
    companyName: 'Quezon Agri-Vet & Farm Supply',
    payRate: '₱450 / adlaw',
    barangay: 'Poblacion',
    municipality: 'Quezon',
    contactPhone: '0917-624-8890'
  },
  {
    id: 'job-2',
    jobType: 'Part-Time / On-Call',
    title: 'Delivery & Pabili Rider (With Own Motor)',
    companyName: 'Maramag Express Padala',
    payRate: '₱500–₱800 / adlaw',
    barangay: 'South Poblacion',
    municipality: 'Maramag',
    contactPhone: '0936-811-4022'
  },
  {
    id: 'job-3',
    jobType: 'Full-Time',
    title: 'Hardware Helper / Stockman',
    companyName: 'Valencia Central Lumber & Hardware',
    payRate: '₱460 / adlaw',
    barangay: 'Poblacion',
    municipality: 'Valencia City',
    contactPhone: '0927-409-3315'
  }
];

// Custom TrabahoNow Brand Logo (Handshake + Bukidnon Mountains + Sunrise + Wrench & Gear Emblem)
function TrabahoNowLogo({ className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="TrabahoNow Logo"
    >
      {/* Clean Warm-White Circular Sticker Backdrop for High Contrast */}
      <circle cx="50" cy="50" r="48" fill="#FFFDF7" stroke="#0B3D24" strokeWidth="2.5" />

      {/* Golden Sun Rays (Top Center) */}
      <g fill="#E5A224">
        <path d="M47 8H53L52 17H48L47 8Z" />
        <path d="M36 10.5L41.5 9L44 17.5L40 19L36 10.5Z" />
        <path d="M64 10.5L58.5 9L56 17.5L60 19L64 10.5Z" />
        <path d="M27 16.5L32 13L37 20.5L33.5 23L27 16.5Z" />
        <path d="M73 16.5L68 13L63 20.5L66.5 23L73 16.5Z" />
      </g>

      {/* Golden Rising Sun Dome */}
      <path d="M35 35C35 26.7 41.7 20 50 20C58.3 20 65 26.7 65 35H35Z" fill="#F6C33B" />
      <path d="M40 35C40 29.5 44.5 25 50 25C55.5 25 60 29.5 60 35H40Z" fill="#FDE047" />

      {/* Bottom-Right Golden Gear Accent */}
      <g transform="translate(69, 71)" fill="#D99B2B">
        <circle cx="0" cy="0" r="10" />
        <rect x="-2.5" y="-14" width="5" height="5" rx="1" />
        <rect x="-2.5" y="9" width="5" height="5" rx="1" />
        <rect x="-14" y="-2.5" width="5" height="5" rx="1" />
        <rect x="9" y="-2.5" width="5" height="5" rx="1" />
        <rect x="-2.5" y="-14" width="5" height="5" rx="1" transform="rotate(45)" />
        <rect x="-2.5" y="9" width="5" height="5" rx="1" transform="rotate(45)" />
        <rect x="-14" y="-2.5" width="5" height="5" rx="1" transform="rotate(45)" />
        <rect x="9" y="-2.5" width="5" height="5" rx="1" transform="rotate(45)" />
        <circle cx="0" cy="0" r="4.5" fill="#FFFDF7" />
      </g>

      {/* Right-Side Dark Emerald Wrench */}
      <g>
        <path
          d="M55 47L70 30L76 35L61 52L55 47Z"
          fill="#0B3D24"
        />
        <path
          d="M68 23C71.5 19.5 77.2 19.3 81 22.3L75.8 27.5C74.8 28.5 74.8 30.1 75.8 31.1C76.8 32.1 78.4 32.1 79.4 31.1L84.6 25.9C87.6 29.7 87.4 35.4 83.9 38.9C80.2 42.6 74.3 42.8 70.3 39.4L67.5 36.6C64.1 32.6 64.3 26.7 68 23Z"
          fill="#0B3D24"
        />
      </g>

      {/* Upper-Left Bukidnon Mountain Peaks */}
      <path
        d="M14 48L24 31L29 35L39 20L59 44L14 52V48Z"
        fill="#FFFFFF"
        stroke="#0B3D24"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M17 48L28 38L35 42L43 34L54 46L17 50V48Z"
        fill="#C99635"
      />

      {/* Handshake: Left Hand (Warm Peach) */}
      <path
        d="M13 43C18 46 25 49 33 48L46 43C50 42 54 44 57 47L75 63C78 66 77 71 73 72C71 73 69 72 67 71L70 74C72 77 70 81 66 81C64 81 62 80 60 78L62 80C64 83 61 87 57 86C55 86 53 84 51 82L49 84C46 86 42 86 39 83L16 65C12 60 11 50 13 43Z"
        fill="#F4C49B"
        stroke="#0B3D24"
        strokeWidth="3.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Left Hand Finger Separation Lines */}
      <path
        d="M67 71L57 62M60 78L51 69M51 82L44 75"
        stroke="#0B3D24"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Handshake: Right Hand & Patterned Bukidnon Cuff (Golden Amber) */}
      <path
        d="M87 43C89 51 88 61 83 67L75 70L57 54C53 51 49 51 45 53L39 56C35 58 32 54 34 50L40 43C44 39 50 38 56 41L67 45C74 47 81 45 87 43Z"
        fill="#F2A418"
        stroke="#0B3D24"
        strokeWidth="3.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Subtle Golden Sleeve Stripes on Right Cuff */}
      <path
        d="M77 48L84 55M74 53L83 62"
        stroke="#FDE047"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Four Curled Golden Fingers Under Left Palm (Bottom-Left) */}
      <g fill="#E59A17" stroke="#0B3D24" strokeWidth="3.2" strokeLinejoin="round">
        <rect x="25" y="65" width="7" height="12" rx="3.5" transform="rotate(35 28.5 71)" />
        <rect x="31" y="70" width="7" height="12" rx="3.5" transform="rotate(35 34.5 76)" />
        <rect x="37" y="74" width="7" height="12" rx="3.5" transform="rotate(35 40.5 80)" />
        <rect x="44" y="77" width="6.5" height="11" rx="3.2" transform="rotate(35 47.2 82.5)" />
      </g>
    </svg>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT: TRABAHONOW BUKIDNON
// ============================================================================

export default function App() {
  // Navigation & Language State
  const [activeTab, setActiveTab] = useState('directory'); // 'directory' | 'jobs' | 'bookings' | 'join'
  const [language, setLanguage] = useState('bisaya'); // 'bisaya' | 'tagalog' | 'english'
  const t = TRANSLATIONS[language] || TRANSLATIONS.bisaya;

  // Core Marketplace State
  const [technicians, setTechnicians] = useState(INITIAL_TECHNICIANS);
  const [bookings, setBookings] = useState([]);
  const [localAds, setLocalAds] = useState(INITIAL_LOCAL_ADS);
  const [activeAdIndex, setActiveAdIndex] = useState(0);
  const [hiringPosts] = useState(INITIAL_HIRING_POSTS);

  // Filter States
  const [selectedMunicipality, setSelectedMunicipality] = useState('All Bukidnon');
  const [selectedCategory, setSelectedCategory] = useState('All Trades');
  const [searchQuery, setSearchQuery] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  // Modals & Interactive Feedback States
  const [bookingTech, setBookingTech] = useState(null);
  const [fallbackTech, setFallbackTech] = useState(null);
  const [copiedSms, setCopiedSms] = useState(false);
  const [reviewBookingId, setReviewBookingId] = useState(null);
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrTab, setQrTab] = useState('scan'); // 'scan' | 'poster'
  const [copiedLink, setCopiedLink] = useState(false);
  const [showAdModal, setShowAdModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState('');
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // PWA Install Prompt State (Android Chrome & iOS Helper)
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const [isIosDevice, setIsIosDevice] = useState(false);

  // Landmark-Based Booking Form State
  const [bookingForm, setBookingForm] = useState({
    customerName: '',
    customerPhone: '',
    municipality: 'Quezon',
    barangay: '',
    landmark: '',
    issue: '',
    photoAttached: false,
    date: 'Ugma (Tomorrow)',
    timeSlot: 'Buntag (8:00 AM - 12:00 PM)',
    paymentMethod: 'Cash Human sa Trabaho'
  });

  // Post-Job Review Form State
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: ''
  });

  // General Local Business Ad Form State
  const [adForm, setAdForm] = useState({
    businessName: '',
    categoryLabel: 'Retail & General Store',
    tagline: '',
    towns: 'Quezon & Maramag',
    promoCode: '',
    contact: '',
    planTier: '₱150 / Week',
    paymentRef: ''
  });

  // 2-Minute Technician Onboarding Form State
  const [proForm, setProForm] = useState({
    displayName: '',
    category: 'Aircon & Ref',
    baseMunicipality: 'Quezon',
    baseBarangay: '',
    coveredTowns: ['Quezon', 'Maramag'],
    startingRate: '',
    travelFee: '+₱100 gawas sa Poblacion',
    phone: '',
    tesdaBadge: '',
    bio: '',
    idSubmitted: true
  });

  // Helper: Show temporary notification toast
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3600);
  };

  // Detect secret Owner Admin URL (/stfyou2026 or /#stfyou2026)
  useEffect(() => {
    const checkAdminRoute = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      const search = window.location.search.toLowerCase();
      if (
        path.includes(`/${ADMIN_SECRET_SLUG}`) ||
        hash.includes(ADMIN_SECRET_SLUG) ||
        search.includes(ADMIN_SECRET_SLUG)
      ) {
        setShowAdminModal(true);
      }
    };

    checkAdminRoute();
    window.addEventListener('hashchange', checkAdminRoute);
    return () => window.removeEventListener('hashchange', checkAdminRoute);
  }, []);

  // Listen for Android Chrome PWA Install Prompt & Detect iOS / Standalone Mode
  useEffect(() => {
    const isStandalone =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    if (isStandalone) {
      setShowInstallBanner(false);
      return;
    }

    const ua = window.navigator.userAgent || '';
    const ios = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
    setIsIosDevice(ios);
    setShowInstallBanner(true);

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBanner(true);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setShowInstallBanner(false);
      triggerToast('Na-install na ang TrabahoNow sa imong phone!');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  // Trigger Native Install Dialog on Android Chrome or Open iOS/Fallback Guide
  const handleInstallApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowInstallBanner(false);
      }
      setDeferredPrompt(null);
    } else {
      setShowInstallGuide(true);
    }
  };

  // Filtered Technicians List
  const filteredTechnicians = useMemo(() => {
    return technicians.filter((tech) => {
      const matchesTown =
        selectedMunicipality === 'All Bukidnon' ||
        tech.baseMunicipality === selectedMunicipality ||
        tech.coveredTowns.includes(selectedMunicipality);

      const matchesCategory =
        selectedCategory === 'All Trades' || tech.category === selectedCategory;

      const matchesVerified = !verifiedOnly || tech.verifiedId;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        tech.displayName.toLowerCase().includes(q) ||
        tech.category.toLowerCase().includes(q) ||
        tech.baseBarangay.toLowerCase().includes(q) ||
        tech.baseMunicipality.toLowerCase().includes(q) ||
        (tech.tesdaBadge && tech.tesdaBadge.toLowerCase().includes(q)) ||
        tech.coveredTowns.some((town) => town.toLowerCase().includes(q)) ||
        tech.bio.toLowerCase().includes(q);

      return matchesTown && matchesCategory && matchesVerified && matchesSearch;
    });
  }, [technicians, selectedMunicipality, selectedCategory, verifiedOnly, searchQuery]);

  // Only show owner-approved ads on the public home banner
  const approvedAds = useMemo(
    () => localAds.filter((ad) => ad.approved === true),
    [localAds]
  );

  const currentApprovedAd =
    approvedAds.length > 0 ? approvedAds[activeAdIndex % approvedAds.length] : null;

  const pendingAdsCount = useMemo(
    () => localAds.filter((ad) => !ad.approved).length,
    [localAds]
  );

  // Open Booking Drawer
  const handleOpenBooking = (tech) => {
    setBookingTech(tech);
    setBookingForm((prev) => ({
      ...prev,
      municipality:
        selectedMunicipality !== 'All Bukidnon'
          ? selectedMunicipality
          : tech.baseMunicipality,
      barangay: '',
      landmark: '',
      issue: '',
      photoAttached: false
    }));
  };

  // Submit Landmark Booking Request
  const handleSubmitBooking = (e) => {
    e.preventDefault();
    if (!bookingForm.customerName.trim() || !bookingForm.customerPhone.trim() || !bookingForm.barangay.trim()) {
      triggerToast('Palihug isulat imong ngalan, cellphone, ug barangay.');
      return;
    }
    if (
      containsBadWords(
        bookingForm.customerName,
        bookingForm.barangay,
        bookingForm.landmark,
        bookingForm.issue
      )
    ) {
      triggerToast('Palihug likayi ang mga bastos o dili maayong pulong.');
      return;
    }

    const newBooking = {
      id: `TN-2026-${Math.floor(100 + Math.random() * 900)}`,
      techId: bookingTech.id,
      techName: bookingTech.displayName,
      techCategory: bookingTech.category,
      techPhone: bookingTech.phone,
      startingRate: bookingTech.startingRate,
      customerName: bookingForm.customerName.trim(),
      customerPhone: bookingForm.customerPhone.trim(),
      municipality: bookingForm.municipality,
      barangay: bookingForm.barangay.trim(),
      landmark: bookingForm.landmark.trim() || 'Duol sa Brgy. Hall / Main Road',
      issue: bookingForm.issue.trim() || 'General inspection ug service estimate',
      photoAttached: bookingForm.photoAttached,
      date: bookingForm.date,
      timeSlot: bookingForm.timeSlot,
      paymentMethod: bookingForm.paymentMethod,
      status: 'Nagpaabot og Kumpirmasyon',
      reviewed: false,
      createdAt: 'Karon lang'
    };

    setBookings((prev) => [newBooking, ...prev]);
    setBookingTech(null);
    setActiveTab('bookings');
    triggerToast(`Na-send na ang booking request kang ${bookingTech.displayName}!`);
  };

  // Advance Booking Status
  const handleAdvanceBookingStatus = (bookingId, nextStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: nextStatus } : b))
    );
    triggerToast(`Booking ${bookingId} updated: ${nextStatus}`);
  };

  // Submit 1-5 Star Verified Review
  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (containsBadWords(reviewForm.comment)) {
      triggerToast('Palihug likayi ang mga bastos o dili maayong pulong sa review.');
      return;
    }
    const targetBooking = bookings.find((b) => b.id === reviewBookingId);
    if (!targetBooking) return;

    setTechnicians((prev) =>
      prev.map((tech) => {
        if (tech.id !== targetBooking.techId) return tech;
        const newCount = tech.jobsCompleted + 1;
        const newRating = Number(
          ((tech.rating * tech.jobsCompleted + reviewForm.rating) / newCount).toFixed(1)
        );
        const updatedReviews = reviewForm.comment.trim()
          ? [
              {
                id: `rev-${Date.now()}`,
                author: `${targetBooking.customerName.split(' ')[0]} (${targetBooking.municipality})`,
                rating: reviewForm.rating,
                text: reviewForm.comment.trim()
              },
              ...tech.reviews
            ]
          : tech.reviews;

        return {
          ...tech,
          jobsCompleted: newCount,
          rating: newRating,
          reviews: updatedReviews
        };
      })
    );

    setBookings((prev) =>
      prev.map((b) => (b.id === reviewBookingId ? { ...b, reviewed: true } : b))
    );

    setReviewBookingId(null);
    setReviewForm({ rating: 5, comment: '' });
    triggerToast('Salamat! Na-post na imong verified review.');
  };

  // Toggle Covered Town in Onboarding Form
  const handleToggleCoveredTown = (town) => {
    if (town === 'All Bukidnon') return;
    setProForm((prev) => {
      const exists = prev.coveredTowns.includes(town);
      if (exists && prev.coveredTowns.length === 1) return prev;
      return {
        ...prev,
        coveredTowns: exists
          ? prev.coveredTowns.filter((t) => t !== town)
          : [...prev.coveredTowns, town]
      };
    });
  };

  // Submit 2-Minute Technician Registration
  const handleRegisterPro = (e) => {
    e.preventDefault();
    if (!proForm.displayName.trim() || !proForm.baseBarangay.trim() || !proForm.startingRate.trim() || !proForm.phone.trim()) {
      triggerToast('Palihug kompletoha ang tanan required fields.');
      return;
    }
    if (
      containsBadWords(
        proForm.displayName,
        proForm.baseBarangay,
        proForm.tesdaBadge,
        proForm.bio
      )
    ) {
      triggerToast('Palihug gamit og tarong nga ngalan ug description (walay bastos nga pulong).');
      return;
    }

    const parts = proForm.displayName.trim().split(' ');
    const initials =
      parts.length > 1
        ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
        : proForm.displayName.slice(0, 2).toUpperCase();

    const formattedRate = proForm.startingRate.trim().toLowerCase().startsWith('starts')
      ? proForm.startingRate.trim()
      : `Starts at ${proForm.startingRate.trim()}`;

    const newTech = {
      id: `tech-${Date.now()}`,
      displayName: proForm.displayName.trim(),
      initials,
      avatarBg: 'bg-emerald-700',
      category: proForm.category,
      baseMunicipality: proForm.baseMunicipality,
      baseBarangay: proForm.baseBarangay.trim(),
      coveredTowns: proForm.coveredTowns,
      startingRate: formattedRate,
      rateDetail: 'base service / adlawan rate',
      travelFee: proForm.travelFee.trim() || '+₱100 gawas sa Poblacion',
      verifiedId: proForm.idSubmitted,
      tesdaBadge: proForm.tesdaBadge.trim() || null,
      rating: 5.0,
      jobsCompleted: 1,
      availableToday: true,
      phone: proForm.phone.trim(),
      bio:
        proForm.bio.trim() ||
        `Trusted ${proForm.category} technician based in ${proForm.baseBarangay.trim()}, ${proForm.baseMunicipality}.`,
      reviews: []
    };

    setTechnicians((prev) => [newTech, ...prev]);
    setSelectedMunicipality('All Bukidnon');
    setSelectedCategory('All Trades');
    setActiveTab('directory');
    triggerToast(`Welcome sa TrabahoNow, ${newTech.displayName}! Live na imong profile.`);
  };

  // Submit Local Business Ad (Pending Owner Approval until GCash is verified)
  const handleSubmitLocalAd = (e) => {
    e.preventDefault();
    if (
      !adForm.businessName.trim() ||
      !adForm.tagline.trim() ||
      !adForm.contact.trim() ||
      !adForm.paymentRef.trim()
    ) {
      triggerToast('Palihug isulat ang ngalan sa negosyo, promo, contact #, ug GCash Reference #.');
      return;
    }
    if (
      containsBadWords(
        adForm.businessName,
        adForm.tagline,
        adForm.towns,
        adForm.promoCode
      )
    ) {
      triggerToast('Palihug likayi ang mga bastos o dili maayong pulong sa imong ad.');
      return;
    }

    const createdAd = {
      id: `ad-${Date.now()}`,
      businessName: adForm.businessName.trim(),
      categoryLabel: adForm.categoryLabel,
      tagline: adForm.tagline.trim(),
      towns: adForm.towns.trim() || 'Bukidnon',
      promoCode: adForm.promoCode.trim().toUpperCase() || 'BUKIDNON',
      contact: adForm.contact.trim(),
      planTier: adForm.planTier,
      paymentRef: adForm.paymentRef.trim(),
      approved: false
    };

    setLocalAds((prev) => [createdAd, ...prev]);
    setShowAdModal(false);
    setAdForm({
      businessName: '',
      categoryLabel: 'Retail & General Store',
      tagline: '',
      towns: 'Quezon & Maramag',
      promoCode: '',
      contact: '',
      planTier: '₱150 / Week',
      paymentRef: ''
    });
    triggerToast(
      `Nadawat na ang ad sa ${createdAd.businessName}! I-verify sa owner ang GCash Ref # (${createdAd.paymentRef}) usa mo-live.`
    );
  };

  // Owner Admin: Toggle Ad Approval or Delete Ad
  const handleToggleAdApproval = (adId) => {
    setLocalAds((prev) =>
      prev.map((ad) => (ad.id === adId ? { ...ad, approved: !ad.approved } : ad))
    );
    triggerToast('Updated ad approval status!');
  };

  const handleDeleteAd = (adId) => {
    setLocalAds((prev) => prev.filter((ad) => ad.id !== adId));
    triggerToast('Gitangtang ang ad.');
  };

  // Copy SMS template helper
  const handleCopySms = (tech) => {
    const smsText = `Maayong adlaw ${tech.displayName}, nakita nako imong profile sa TrabahoNow. Magpa-check unta ko og ${tech.category} diri sa ${tech.baseMunicipality}.`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(smsText).catch(() => {});
    }
    setCopiedSms(true);
    triggerToast(`Copied SMS template ug ${tech.phone}!`);
    setTimeout(() => setCopiedSms(false), 2500);
  };

  return (
    <div className="min-h-screen bg-stone-200/80 text-slate-900 flex justify-center font-sans selection:bg-emerald-200">
      {/* Mobile-First App Shell */}
      <div className="w-full max-w-md bg-stone-50 min-h-screen shadow-2xl border-x border-stone-200 flex flex-col relative pb-24">

        {/* ====================================================================
            1. COMPACT HEADER WITH 3-LANGUAGE SELECTOR (BISAYA, TAGALOG, ENGLISH)
           ==================================================================== */}
        <header className="bg-emerald-950 text-white px-4 py-3.5 sticky top-0 z-30 shadow-md space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            {/* Brand Logo */}
            <div className="flex items-center gap-2.5">
              <TrabahoNowLogo className="w-10 h-10 shrink-0 shadow-xs" />
              <div>
                <h1 className="font-extrabold text-base tracking-tight leading-none">
                  Trabaho<span className="text-amber-400">Now</span>
                </h1>
                <p className="text-[11px] text-emerald-200 mt-0.5">
                  {t.subtitle}
                </p>
              </div>
            </div>

            {/* Right Controls: QR Code Share Only (Admin hidden via secret URL) */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setQrTab('scan');
                  setCopiedLink(false);
                  setShowQrModal(true);
                }}
                aria-label="TrabahoNow QR Code & Flyer"
                className="bg-emerald-900/90 hover:bg-emerald-800 text-amber-300 border border-emerald-700/80 p-2.5 rounded-xl flex items-center justify-center transition-all"
                title="TrabahoNow QR Code & Flyer"
              >
                <QrCode className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Language Selector Bar (Bisaya, Ilonggo, Maranaw, Tagalog, English) */}
          <div className="bg-emerald-900/70 border border-emerald-800/90 rounded-full px-3 py-1.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-wider text-emerald-100 uppercase">
              <Globe className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              {t.langLabel}
            </span>
            <select
              aria-label="Select Language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-amber-400 text-emerald-950 text-[11px] font-extrabold px-2.5 py-1 rounded-full focus:outline-none cursor-pointer"
            >
              <option value="bisaya">Bisaya (Cebuano)</option>
              <option value="ilonggo">Ilonggo (Hiligaynon)</option>
              <option value="maranao">Maranaw (Maranao)</option>
              <option value="tagalog">Tagalog</option>
              <option value="english">English</option>
            </select>
          </div>
        </header>

        {/* Floating Toast Notification */}
        {toastMessage && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-sm bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 flex items-center gap-2.5 text-xs font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="flex-1">{toastMessage}</span>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* PWA Install App Banner (Android Chrome 1-Tap & iOS Guide) */}
        {showInstallBanner && (
          <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <TrabahoNowLogo className="w-8 h-8 shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] font-extrabold text-emerald-950 truncate">
                  Install TrabahoNow App
                </p>
                <p className="text-[10px] text-slate-600 truncate">
                  {isIosDevice
                    ? 'iPhone/iPad: Add to Home Screen'
                    : 'Paspas ablihan sa imong phone (libre)'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleInstallApp}
                className="bg-emerald-800 hover:bg-emerald-900 text-white text-[11px] font-extrabold px-2.5 py-1.5 rounded-lg flex items-center gap-1 shadow-xs"
              >
                <Download className="w-3 h-3" />
                <span>Install</span>
              </button>
              <button
                type="button"
                onClick={() => setShowInstallBanner(false)}
                aria-label="Close install banner"
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* ====================================================================
            MAIN VIEW ROUTER
           ==================================================================== */}
        <main className="flex-1">
          {/* ------------------------------------------------------------------
              TAB 1: MICRO-JOBS DIRECTORY
             ------------------------------------------------------------------ */}
          {activeTab === 'directory' && (
            <div>
              {/* Location Dropdown, Search, Verified ID Toggle & Trade Pills */}
              <section className="bg-white px-4 pt-3.5 pb-3 border-b border-stone-200 space-y-3 shadow-xs">
                {/* Row 1: Bukidnon LGU Selector + Verified ID Only Toggle */}
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <MapPin className="w-4 h-4 text-emerald-700 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      aria-label="Filter by Bukidnon Municipality"
                      value={selectedMunicipality}
                      onChange={(e) => setSelectedMunicipality(e.target.value)}
                      className="w-full pl-9 pr-8 py-2.5 bg-emerald-50/80 border border-emerald-200 rounded-xl text-xs font-extrabold text-emerald-950 focus:outline-none focus:ring-2 focus:ring-emerald-600 appearance-none cursor-pointer"
                    >
                      {BUKIDNON_MUNICIPALITIES.map((town) => (
                        <option key={town} value={town}>
                          {town === 'All Bukidnon' ? t.allLgus : `${town}, Bukidnon`}
                        </option>
                      ))}
                    </select>
                    <ChevronRight className="w-4 h-4 text-emerald-700 rotate-90 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>

                  <button
                    type="button"
                    onClick={() => setVerifiedOnly((v) => !v)}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 transition-all shrink-0 ${
                      verifiedOnly
                        ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                        : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{t.verifiedId}</span>
                  </button>
                </div>

                {/* Row 2: Search Input */}
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full pl-9 pr-8 py-2 bg-stone-100 border border-stone-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-600"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Row 3: Trade Category Filter Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {SERVICE_CATEGORIES.map((cat) => {
                    const IconComponent = cat.icon;
                    const isActive = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all shrink-0 ${
                          isActive
                            ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs'
                            : 'bg-white text-slate-700 border-stone-200 hover:border-emerald-300'
                        }`}
                      >
                        <IconComponent className="w-3.5 h-3.5" />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Local Business Ad Banner (Open to Any Business — Approved Ads Only) */}
              <section className="px-4 pt-3">
                {currentApprovedAd ? (
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-3.5 shadow-xs space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-amber-400/90 text-emerald-950 px-2 py-0.5 rounded">
                        <Store className="w-3 h-3" /> {currentApprovedAd.categoryLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowAdModal(true)}
                        className="text-[11px] font-extrabold text-emerald-800 hover:underline"
                      >
                        {t.postBusinessAd}
                      </button>
                    </div>
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-extrabold text-sm text-slate-900">
                          {currentApprovedAd.businessName}
                        </h3>
                        {approvedAds.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setActiveAdIndex((prev) => (prev + 1) % approvedAds.length)
                            }
                            className="text-[10px] font-extrabold text-amber-900 bg-amber-200/70 px-2 py-0.5 rounded-full hover:bg-amber-200"
                          >
                            Next Ad →
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-slate-700 mt-0.5 leading-snug">
                        {currentApprovedAd.tagline}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-1 text-xs">
                      <span className="inline-flex items-center gap-1 font-extrabold text-emerald-900 bg-white px-2.5 py-1 rounded-lg border border-amber-200">
                        <Tag className="w-3 h-3 text-amber-600" /> Code: {currentApprovedAd.promoCode}
                      </span>
                      <span className="font-bold text-slate-700">
                        Contact: <strong className="text-emerald-900">{currentApprovedAd.contact}</strong>
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="bg-amber-50/70 border border-dashed border-amber-300 rounded-2xl p-3 flex items-center justify-between gap-2">
                    <div className="text-xs text-slate-700">
                      <strong className="text-slate-900 block">Naay negosyo sa Bukidnon?</strong>
                      I-advertise imong tindahan o serbisyo diri!
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAdModal(true)}
                      className="bg-emerald-800 text-white text-[11px] font-extrabold px-3 py-2 rounded-xl shrink-0"
                    >
                      {t.postBusinessAd}
                    </button>
                  </div>
                )}
              </section>

              {/* Results Counter Bar */}
              <div className="px-4 pt-3 pb-2 flex items-center justify-between text-xs text-slate-600">
                <span>
                  Showing <strong className="text-slate-900">{filteredTechnicians.length}</strong>{' '}
                  {filteredTechnicians.length === 1 ? 'Pro' : 'Pros'}
                  {selectedMunicipality !== 'All Bukidnon' && (
                    <>
                      {' '}
                      sa <strong className="text-emerald-800">{selectedMunicipality}</strong>
                    </>
                  )}
                </span>
                {(selectedMunicipality !== 'All Bukidnon' ||
                  selectedCategory !== 'All Trades' ||
                  verifiedOnly ||
                  searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMunicipality('All Bukidnon');
                      setSelectedCategory('All Trades');
                      setVerifiedOnly(false);
                      setSearchQuery('');
                    }}
                    className="text-emerald-700 font-extrabold hover:underline"
                  >
                    Reset Filters
                  </button>
                )}
              </div>

              {/* Technician Cards List */}
              <section className="px-4 space-y-3.5 pb-6">
                {filteredTechnicians.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center space-y-2.5">
                    <div className="w-12 h-12 rounded-full bg-stone-100 text-slate-400 flex items-center justify-center mx-auto">
                      <SlidersHorizontal className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-slate-800 text-sm">
                      Walay nakita nga katugma nga Pro
                    </h3>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Sulayi og pili ang "Tibuok Bukidnon" o i-reset ang filters aron makita ang uban pang trabahante.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedMunicipality('All Bukidnon');
                        setSelectedCategory('All Trades');
                        setVerifiedOnly(false);
                        setSearchQuery('');
                      }}
                      className="mt-2 inline-flex items-center gap-1.5 bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-emerald-800"
                    >
                      Ipakita Tanan Pros
                    </button>
                  </div>
                ) : (
                  filteredTechnicians.map((tech) => (
                    <article
                      key={tech.id}
                      className="bg-white rounded-2xl border border-stone-200/90 shadow-xs overflow-hidden hover:border-emerald-300 transition-all"
                    >
                      <div className="p-4">
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="flex items-start gap-3">
                            <div
                              className={`w-12 h-12 rounded-2xl ${tech.avatarBg} text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-xs`}
                            >
                              {tech.initials}
                            </div>
                            <div>
                              <h3 className="font-extrabold text-sm text-slate-900 leading-snug">
                                {tech.displayName}
                              </h3>
                              <p className="text-xs font-bold text-emerald-800">
                                {tech.category}
                              </p>

                              <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-600">
                                <span className="inline-flex items-center gap-0.5 font-extrabold text-amber-600">
                                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                                  {tech.rating}
                                </span>
                                <span>•</span>
                                <span className="font-medium">{tech.jobsCompleted} jobs</span>
                              </div>
                            </div>
                          </div>

                          <span
                            className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full shrink-0 flex items-center gap-1 ${
                              tech.availableToday
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-rose-50 text-rose-700 border border-rose-200'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                tech.availableToday ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'
                              }`}
                            />
                            {tech.availableToday ? t.availableNow : t.busy}
                          </span>
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          {tech.verifiedId && (
                            <span className="inline-flex items-center gap-1 bg-emerald-100/90 text-emerald-900 text-[10px] font-extrabold px-2 py-0.5 rounded-md border border-emerald-200">
                              <ShieldCheck className="w-3 h-3 text-emerald-700" />
                              Verified ID
                            </span>
                          )}

                          {tech.tesdaBadge && (
                            <span className="inline-flex items-center gap-1 bg-amber-100/80 text-amber-950 text-[10px] font-extrabold px-2 py-0.5 rounded-md border border-amber-200">
                              <Award className="w-3 h-3 text-amber-700" />
                              {tech.tesdaBadge}
                            </span>
                          )}
                        </div>

                        <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                          {tech.bio}
                        </p>

                        <div className="mt-3 flex items-start gap-1.5 text-xs text-slate-700">
                          <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold">Base:</span> {tech.baseBarangay},{' '}
                            {tech.baseMunicipality}
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              <span className="font-semibold text-slate-700">Covers:</span>{' '}
                              {tech.coveredTowns.join(', ')}
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 bg-amber-50/80 border border-amber-200/80 rounded-xl p-2.5 flex items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900/70 block">
                              Starting Rate
                            </span>
                            <span className="text-xs font-extrabold text-slate-900">
                              {tech.startingRate}
                            </span>
                            <span className="text-[10px] text-slate-500 block">
                              {tech.rateDetail}
                            </span>
                          </div>
                          <div className="text-right max-w-[48%]">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                              Travel Note
                            </span>
                            <span className="text-[11px] font-semibold text-slate-700 leading-tight block">
                              {tech.travelFee}
                            </span>
                          </div>
                        </div>

                        {tech.reviews && tech.reviews.length > 0 && (
                          <div className="mt-2.5 text-[11px] bg-emerald-50/60 border border-emerald-100 rounded-lg px-2.5 py-1.5 text-slate-700 italic">
                            "{tech.reviews[0].text}" —{' '}
                            <span className="not-italic font-bold text-emerald-900">
                              {tech.reviews[0].author}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="px-4 py-3 bg-stone-50 border-t border-stone-100 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setCopiedSms(false);
                            setFallbackTech(tech);
                          }}
                          className="flex-1 py-2.5 px-3 rounded-xl border border-stone-300 bg-white text-slate-800 font-extrabold text-xs flex items-center justify-center gap-1.5 hover:bg-stone-100 active:scale-[0.99] transition-all"
                        >
                          <Phone className="w-3.5 h-3.5 text-emerald-700" />
                          <span>{t.smsCall}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenBooking(tech)}
                          className="flex-[1.4] py-2.5 px-3 rounded-xl bg-emerald-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-xs hover:bg-emerald-800 active:scale-[0.99] transition-all"
                        >
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{t.bookService}</span>
                        </button>
                      </div>
                    </article>
                  ))
                )}
              </section>
            </div>
          )}

          {/* ------------------------------------------------------------------
              TAB 2: HIRING POSTS
             ------------------------------------------------------------------ */}
          {activeTab === 'jobs' && (
            <section className="p-4 space-y-4">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">Local Hiring Posts</h2>
                <p className="text-xs text-slate-500">
                  Mga bakanteng trabaho sa tindahan, farm supply, ug negosyo sa Bukidnon.
                </p>
              </div>

              <div className="space-y-3">
                {hiringPosts.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded">
                          {job.jobType}
                        </span>
                        <h3 className="font-extrabold text-sm text-slate-900 mt-1">
                          {job.title}
                        </h3>
                        <p className="text-xs font-bold text-emerald-800">{job.companyName}</p>
                      </div>
                      <span className="text-xs font-extrabold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-xl">
                        {job.payRate}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-xs">
                      <span className="text-slate-600 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                        {job.barangay}, {job.municipality}
                      </span>
                      <button
                        type="button"
                        onClick={() => triggerToast(`Kontaka ang HR/Owner: ${job.contactPhone}`)}
                        className="bg-emerald-700 text-white font-extrabold px-3 py-1.5 rounded-xl text-xs hover:bg-emerald-800"
                      >
                        Apply / Tawag
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ------------------------------------------------------------------
              TAB 3: AKONG MGA BOOKING
             ------------------------------------------------------------------ */}
          {activeTab === 'bookings' && (
            <section className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">Akong mga Booking</h2>
                  <p className="text-xs text-slate-500">
                    I-track imong micro-job request ug pagbilin og review human sa trabaho.
                  </p>
                </div>
                <span className="text-xs font-extrabold bg-emerald-100 text-emerald-900 px-2.5 py-1 rounded-full">
                  {bookings.length} {bookings.length === 1 ? 'Job' : 'Jobs'}
                </span>
              </div>

              {bookings.length === 0 ? (
                <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center space-y-3">
                  <ClipboardList className="w-10 h-10 text-slate-300 mx-auto" />
                  <h3 className="font-bold text-sm text-slate-800">Wala pay booking</h3>
                  <p className="text-xs text-slate-500">
                    Pili og verified Bukidnon Pro sa Micro-Jobs tab aron magpa-book og serbisyo.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('directory')}
                    className="bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl"
                  >
                    Pangita og Pro
                  </button>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden"
                    >
                      <div className="px-4 py-3 bg-stone-50 border-b border-stone-100 flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                            {booking.id} • {booking.createdAt}
                          </span>
                          <h3 className="font-extrabold text-sm text-slate-900">
                            {booking.techName}
                          </h3>
                          <p className="text-xs text-emerald-800 font-bold">
                            {booking.techCategory} ({booking.startingRate})
                          </p>
                        </div>

                        <span
                          className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full shrink-0 ${
                            booking.status === 'Completed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : booking.status === 'Confirmed'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </div>

                      <div className="p-4 space-y-2.5 text-xs">
                        <div className="flex items-start gap-2 text-slate-700">
                          <Navigation className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold">
                              {booking.barangay}, {booking.municipality}
                            </span>
                            <p className="text-slate-500 text-[11px]">
                              Landmark: {booking.landmark}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-slate-700">
                          <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>
                            {booking.date} • {booking.timeSlot}
                          </span>
                        </div>

                        <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 text-slate-700">
                          <span className="font-bold text-slate-900">Trabaho: </span>
                          {booking.issue}
                          {booking.photoAttached && (
                            <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                              <Camera className="w-3 h-3" /> Naay Picture sa Problema
                            </span>
                          )}
                        </div>

                        <div className="pt-2.5 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] text-slate-500">
                            Cellphone: <strong>{booking.techPhone}</strong>
                          </span>

                          <div className="flex items-center gap-2">
                            {booking.status === 'Nagpaabot og Kumpirmasyon' && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleAdvanceBookingStatus(booking.id, 'Confirmed')
                                }
                                className="text-[11px] font-extrabold bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 shadow-xs"
                              >
                                Mark Confirmed
                              </button>
                            )}

                            {booking.status === 'Confirmed' && (
                              <button
                                type="button"
                                onClick={() => handleAdvanceBookingStatus(booking.id, 'Completed')}
                                className="text-[11px] font-extrabold bg-emerald-700 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-800 shadow-xs"
                              >
                                Mark Job Completed
                              </button>
                            )}

                            {booking.status === 'Completed' && !booking.reviewed && (
                              <button
                                type="button"
                                onClick={() => setReviewBookingId(booking.id)}
                                className="text-[11px] font-extrabold bg-amber-400 text-emerald-950 px-3 py-1.5 rounded-lg hover:bg-amber-300 flex items-center gap-1 shadow-xs"
                              >
                                <Star className="w-3.5 h-3.5 fill-emerald-950" />
                                Leave 1–5★ Review
                              </button>
                            )}

                            {booking.reviewed && (
                              <span className="text-[11px] font-extrabold text-emerald-700 flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Verified Review Posted
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* ------------------------------------------------------------------
              TAB 4: APIL (PRO) — 2-MINUTE TECHNICIAN SIGNUP
             ------------------------------------------------------------------ */}
          {activeTab === 'join' && (
            <section className="p-4">
              <div className="bg-emerald-950 text-white rounded-2xl p-4 mb-4 shadow-sm">
                <span className="inline-block bg-amber-400 text-emerald-950 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded mb-1.5">
                  2-Minute Pro Signup
                </span>
                <h2 className="text-base font-extrabold">
                  Apil sa TrabahoNow Bukidnon
                </h2>
                <p className="text-xs text-emerald-100 mt-1 leading-relaxed">
                  Himoa imong profile sulod sa 2 minutos. Direktang mobayad ang customer nimo sa Cash o GCash human sa trabaho.
                </p>
              </div>

              <form
                onSubmit={handleRegisterPro}
                className="bg-white rounded-2xl border border-stone-200 p-4 space-y-3.5 shadow-xs"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name / Shop Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={proForm.displayName}
                    onChange={(e) => setProForm({ ...proForm, displayName: e.target.value })}
                    placeholder="e.g., Kuya Dodong Reyes"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Primary Trade *
                    </label>
                    <select
                      value={proForm.category}
                      onChange={(e) => setProForm({ ...proForm, category: e.target.value })}
                      className="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    >
                      {SERVICE_CATEGORIES.filter((c) => c.id !== 'All Trades').map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.id}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={proForm.phone}
                      onChange={(e) => setProForm({ ...proForm, phone: e.target.value })}
                      placeholder="09XX-XXX-XXXX"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Base Municipality *
                    </label>
                    <select
                      value={proForm.baseMunicipality}
                      onChange={(e) =>
                        setProForm({
                          ...proForm,
                          baseMunicipality: e.target.value,
                          coveredTowns: Array.from(
                            new Set([e.target.value, ...proForm.coveredTowns])
                          )
                        })
                      }
                      className="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    >
                      {BUKIDNON_MUNICIPALITIES.filter((t) => t !== 'All Bukidnon').map((town) => (
                        <option key={town} value={town}>
                          {town}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Home Barangay *
                    </label>
                    <input
                      type="text"
                      required
                      value={proForm.baseBarangay}
                      onChange={(e) => setProForm({ ...proForm, baseBarangay: e.target.value })}
                      placeholder="e.g., Brgy. Butong"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Covered Municipalities (Tap to select):
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {BUKIDNON_MUNICIPALITIES.filter((t) => t !== 'All Bukidnon').map((town) => {
                      const active = proForm.coveredTowns.includes(town);
                      return (
                        <button
                          key={town}
                          type="button"
                          onClick={() => handleToggleCoveredTown(town)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all ${
                            active
                              ? 'bg-emerald-700 text-white border-emerald-700'
                              : 'bg-stone-50 text-slate-600 border-stone-200'
                          }`}
                        >
                          {active ? '✓ ' : '+ '}
                          {town}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Starting Rate *
                    </label>
                    <input
                      type="text"
                      required
                      value={proForm.startingRate}
                      onChange={(e) => setProForm({ ...proForm, startingRate: e.target.value })}
                      placeholder="e.g., ₱450"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      TESDA Badge (Optional)
                    </label>
                    <input
                      type="text"
                      value={proForm.tesdaBadge}
                      onChange={(e) => setProForm({ ...proForm, tesdaBadge: e.target.value })}
                      placeholder="e.g., TESDA EIM NC II"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Short Bio & Services Offered
                  </label>
                  <textarea
                    rows={2}
                    value={proForm.bio}
                    onChange={(e) => setProForm({ ...proForm, bio: e.target.value })}
                    placeholder="Isulat imong kasinatian ug mga trabaho nga ginadawat..."
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50/80 border border-emerald-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={proForm.idSubmitted}
                    onChange={(e) => setProForm({ ...proForm, idSubmitted: e.target.checked })}
                    className="w-4 h-4 accent-emerald-700 rounded"
                  />
                  <div className="text-xs">
                    <span className="font-extrabold text-emerald-950 block">
                      Include Government ID / Brgy. Clearance
                    </span>
                    <span className="text-[11px] text-emerald-800">
                      Ipakita ang green "Verified ID" badge sa imong profile.
                    </span>
                  </div>
                </label>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>I-publish Akong Pro Profile</span>
                </button>
              </form>
            </section>
          )}
        </main>

        {/* ====================================================================
            MODAL: POST ANY LOCAL BUSINESS AD (WITH GCASH PAYMENT & APPROVAL)
           ==================================================================== */}
        {showAdModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto p-5 shadow-2xl border border-stone-200 space-y-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 block">
                    Local Business Partner
                  </span>
                  <h3 className="font-extrabold text-base text-slate-900">
                    Post a Local Business Ad
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAdModal(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitLocalAd} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Business / Store Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={adForm.businessName}
                      onChange={(e) => setAdForm({ ...adForm, businessName: e.target.value })}
                      placeholder="e.g., Bukidnon Supply / Store"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Business Category
                    </label>
                    <select
                      value={adForm.categoryLabel}
                      onChange={(e) => setAdForm({ ...adForm, categoryLabel: e.target.value })}
                      className="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold"
                    >
                      {BUSINESS_AD_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Promo / Business Details *
                  </label>
                  <input
                    type="text"
                    required
                    value={adForm.tagline}
                    onChange={(e) => setAdForm({ ...adForm, tagline: e.target.value })}
                    placeholder="e.g., 10% OFF or Grand Opening Promo sa Quezon!"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Promo Code (Optional)
                    </label>
                    <input
                      type="text"
                      value={adForm.promoCode}
                      onChange={(e) => setAdForm({ ...adForm, promoCode: e.target.value })}
                      placeholder="BUKIDNON10"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={adForm.contact}
                      onChange={(e) => setAdForm({ ...adForm, contact: e.target.value })}
                      placeholder="09XX-XXX-XXXX"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                    />
                  </div>
                </div>

                {/* Ad Plan & GCash Payment Instructions */}
                <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-3 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold text-blue-950 flex items-center gap-1.5">
                      <Smartphone className="w-4 h-4 text-blue-600" />
                      GCash Ad Payment
                    </span>
                    <span className="font-black text-blue-900 bg-white px-2 py-0.5 rounded border border-blue-200">
                      {OWNER_GCASH_NUMBER}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {['₱150 / Week', '₱399 / Month'].map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setAdForm({ ...adForm, planTier: tier })}
                        className={`py-2 px-2.5 rounded-xl border text-xs font-extrabold transition-all ${
                          adForm.planTier === tier
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-slate-700 border-blue-200'
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="block text-[11px] font-extrabold text-blue-950 mb-1">
                      GCash Reference Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={adForm.paymentRef}
                      onChange={(e) => setAdForm({ ...adForm, paymentRef: e.target.value })}
                      placeholder="e.g., 8029 4412 9102"
                      className="w-full px-3 py-2 bg-white border border-blue-200 rounded-xl text-xs font-bold"
                    />
                  </div>

                  <p className="text-[11px] text-blue-900 leading-snug">
                    I-send ang bayad sa GCash <strong>{OWNER_GCASH_NUMBER}</strong>. Mo-live dayon imong ad human ma-verify sa owner.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-sm"
                >
                  Submit Ad for Owner Approval
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: OWNER ADMIN PANEL (APPROVE ADS AFTER GCASH PAYMENT)
           ==================================================================== */}
        {showAdminModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto p-5 shadow-2xl border border-stone-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-600 block">
                    TrabahoNow Control
                  </span>
                  <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-emerald-800" />
                    <span>Owner Admin — Ad Approvals</span>
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAdminModal(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {!isAdminUnlocked ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (adminPinInput.trim() === ADMIN_PIN) {
                      setIsAdminUnlocked(true);
                      setAdminPinInput('');
                    } else {
                      triggerToast('Sayop nga Owner PIN.');
                    }
                  }}
                  className="space-y-3"
                >
                  <p className="text-xs text-slate-600">
                    Enter your 4-digit Owner PIN to review GCash payments and approve business ads.
                  </p>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={8}
                    required
                    value={adminPinInput}
                    onChange={(e) => setAdminPinInput(e.target.value)}
                    placeholder="Enter Owner PIN"
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm font-extrabold tracking-widest text-center"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl"
                  >
                    Unlock Owner Panel
                  </button>
                </form>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                    <span className="font-extrabold text-emerald-950">
                      Submitted Ads ({localAds.length}) • Pending ({pendingAdsCount})
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsAdminUnlocked(false)}
                      className="text-emerald-800 font-bold hover:underline"
                    >
                      Lock
                    </button>
                  </div>

                  {localAds.map((ad) => (
                    <div
                      key={ad.id}
                      className={`rounded-2xl border p-3.5 space-y-2 ${
                        ad.approved
                          ? 'bg-white border-emerald-200'
                          : 'bg-amber-50/70 border-amber-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span
                            className={`inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${
                              ad.approved
                                ? 'bg-emerald-100 text-emerald-900'
                                : 'bg-amber-400 text-emerald-950'
                            }`}
                          >
                            {ad.approved ? '✓ Live on Home' : '⏳ Pending Payment Check'}
                          </span>
                          <h4 className="font-extrabold text-sm text-slate-900 mt-1">
                            {ad.businessName}
                          </h4>
                          <p className="text-[11px] font-semibold text-emerald-800">
                            {ad.categoryLabel}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">{ad.tagline}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteAd(ad.id)}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                          title="Delete Ad"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-[11px] bg-stone-50 border border-stone-200 rounded-xl p-2 space-y-0.5 text-slate-700">
                        <div>
                          <strong>Plan:</strong> {ad.planTier || '₱150 / Week'} •{' '}
                          <strong>Contact:</strong> {ad.contact}
                        </div>
                        <div>
                          <strong>GCash Ref #:</strong>{' '}
                          <span className="font-mono font-extrabold text-blue-700">
                            {ad.paymentRef || 'None'}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleToggleAdApproval(ad.id)}
                        className={`w-full py-2 rounded-xl font-extrabold text-xs transition-all ${
                          ad.approved
                            ? 'bg-stone-200 hover:bg-stone-300 text-slate-800'
                            : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs'
                        }`}
                      >
                        {ad.approved ? 'Hide / Unapprove Ad' : '✓ Verify GCash & Approve Live'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: VERIFIED 1-5 STAR REVIEW
           ==================================================================== */}
        {reviewBookingId && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900">
                  Leave a Verified Review
                </h3>
                <button
                  type="button"
                  onClick={() => setReviewBookingId(null)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitReview} className="space-y-3">
                <div className="flex items-center justify-center gap-2 py-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                      className="p-1"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= reviewForm.rating
                            ? 'fill-amber-400 text-amber-500'
                            : 'text-stone-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Comment (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                    placeholder="Kumusta ang serbisyo? Limpyo ba ug paspas?"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl"
                >
                  Post Verified Review
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: TRABAHONOW QR CODE & FLYER
           ==================================================================== */}
        {showQrModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200">
              <div className="bg-emerald-950 text-white px-5 py-4 rounded-t-3xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 block">
                    I-SHARE SA BUKIDNON
                  </span>
                  <h3 className="font-extrabold text-base">
                    TrabahoNow QR Code & Flyer
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowQrModal(false)}
                  className="w-8 h-8 rounded-full bg-emerald-900 text-emerald-100 flex items-center justify-center hover:bg-emerald-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 bg-stone-100 p-1 rounded-2xl border border-stone-200">
                  <button
                    type="button"
                    onClick={() => setQrTab('scan')}
                    className={`py-2 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all ${
                      qrTab === 'scan'
                        ? 'bg-emerald-800 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>Quick Scan QR</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setQrTab('poster')}
                    className={`py-2 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all ${
                      qrTab === 'poster'
                        ? 'bg-emerald-800 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <ClipboardList className="w-3.5 h-3.5" />
                    <span>Printable Poster</span>
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    App Web Link:
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value="https://trabaho-now.online"
                      className="flex-1 px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold text-slate-800"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                          navigator.clipboard.writeText('https://trabaho-now.online').catch(() => {});
                        }
                        setCopiedLink(true);
                        triggerToast('Copied https://trabaho-now.online!');
                        setTimeout(() => setCopiedLink(false), 2500);
                      }}
                      className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 shrink-0"
                    >
                      {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedLink ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                {qrTab === 'scan' ? (
                  <div className="border border-stone-200 rounded-2xl p-4 text-center space-y-3 bg-white">
                    <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full text-[11px] font-extrabold">
                      <Share2 className="w-3 h-3" /> Ipa-scan sa Customer o Technician
                    </span>

                    <div className="w-52 h-52 mx-auto p-3 rounded-2xl border-2 border-emerald-900 bg-white flex items-center justify-center shadow-xs">
                      <img
                        src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=6&color=022c22&bgcolor=ffffff&data=https%3A%2F%2Ftrabaho-now.online"
                        alt="TrabahoNow Bukidnon QR Code"
                        className="w-full h-full object-contain rounded-lg"
                      />
                    </div>

                    <div>
                      <h4 className="font-extrabold text-sm text-slate-900">
                        TrabahoNow — Micro-Jobs sa Bukidnon
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                        1. I-open ang camera sa cellphone ug i-scan ang QR code.<br />
                        2. Kung dili mo-scan ang camera, i-tap <strong>Copy</strong> ug i-paste sa browser ang <strong>https://trabaho-now.online</strong>.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="border-2 border-emerald-950 rounded-2xl overflow-hidden bg-white">
                      <div className="bg-emerald-950 text-white p-4 text-center">
                        <TrabahoNowLogo className="w-12 h-12 mx-auto mb-2 shadow-sm" />
                        <span className="inline-block bg-amber-400 text-emerald-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1.5">
                          PARA SA TAGA-BUKIDNON!
                        </span>
                        <h4 className="font-black text-lg tracking-tight">
                          Trabaho<span className="text-amber-400">Now</span>
                        </h4>
                        <p className="text-[11px] text-emerald-200">
                          Micro-Jobs & Verified Local Pros sa Bukidnon
                        </p>
                      </div>

                      <div className="p-4 text-center space-y-3">
                        <p className="text-xs font-extrabold text-slate-800">
                          Nangita og kasaligan nga trabahante o gusto ka modawat og sideline?
                        </p>

                        <div className="flex flex-wrap justify-center gap-1.5 text-[10px] font-bold text-emerald-900">
                          {[
                            '✓ Tubero / Plumber',
                            '✓ Aircon & Ref',
                            '✓ Electrician & Solar',
                            '✓ Panday & Welder',
                            '✓ Motor & Auto',
                            '✓ Pabili / Delivery'
                          ].map((tag) => (
                            <span
                              key={tag}
                              className="bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="bg-amber-50/80 border-2 border-dashed border-amber-400 rounded-2xl p-3.5 space-y-2">
                          <div className="w-44 h-44 mx-auto p-2.5 rounded-2xl bg-white border border-stone-200 shadow-xs flex items-center justify-center">
                            <img
                              src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=6&color=022c22&bgcolor=ffffff&data=https%3A%2F%2Ftrabaho-now.online"
                              alt="TrabahoNow Printable Poster QR Code"
                              className="w-full h-full object-contain rounded-lg"
                            />
                          </div>
                          <p className="text-[11px] font-black text-emerald-950 uppercase">
                            SCAN ARON MAG-BOOK O MO-APIL LIBRE!
                          </p>
                          <p className="text-[10px] font-bold text-slate-600">
                            https://trabaho-now.online
                          </p>
                        </div>

                        <p className="text-[10px] font-semibold text-slate-500">
                          Quezon • Maramag • Valencia • Don Carlos • Malaybalay • Manolo Fortich
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2"
                    >
                      <span>Print / Save Flyer Poster</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: LANDMARK-BASED BOOKING DRAWER
           ==================================================================== */}
        {bookingTech && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto p-5 shadow-2xl border border-stone-200 space-y-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                    Direct Service Request
                  </span>
                  <h3 className="font-extrabold text-base text-slate-900">
                    Book {bookingTech.displayName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {bookingTech.category} • {bookingTech.startingRate}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingTech(null)}
                  className="p-1.5 rounded-full bg-stone-100 text-slate-500 hover:text-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmitBooking} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Imong Ngalan *
                    </label>
                    <input
                      type="text"
                      required
                      value={bookingForm.customerName}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, customerName: e.target.value })
                      }
                      placeholder="e.g., Ate Lorna"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Cellphone # *
                    </label>
                    <input
                      type="tel"
                      required
                      value={bookingForm.customerPhone}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, customerPhone: e.target.value })
                      }
                      placeholder="09XX-XXX-XXXX"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Municipality *
                    </label>
                    <select
                      value={bookingForm.municipality}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, municipality: e.target.value })
                      }
                      className="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold"
                    >
                      {BUKIDNON_MUNICIPALITIES.filter((t) => t !== 'All Bukidnon').map((town) => (
                        <option key={town} value={town}>
                          {town}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Barangay / Sitio *
                    </label>
                    <input
                      type="text"
                      required
                      value={bookingForm.barangay}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, barangay: e.target.value })
                      }
                      placeholder="e.g., Brgy. Butong"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Landmark / Tultolanan (Walay house number OK!)
                  </label>
                  <input
                    type="text"
                    value={bookingForm.landmark}
                    onChange={(e) =>
                      setBookingForm({ ...bookingForm, landmark: e.target.value })
                    }
                    placeholder="e.g., Atbang sa Butong Elementary School, green gate"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Unsay ipatrabaho / problema?
                  </label>
                  <textarea
                    rows={2}
                    value={bookingForm.issue}
                    onChange={(e) => setBookingForm({ ...bookingForm, issue: e.target.value })}
                    placeholder="e.g., Dili na mobugnaw ang window-type aircon..."
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 flex items-center gap-2 text-[11px] text-emerald-900">
                  <Banknote className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>
                    <strong>Walay bayad sa pag-book!</strong> Direktang bayad (Cash o GCash) kang{' '}
                    {bookingTech.displayName} human mahuman ang trabaho.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-sm"
                >
                  I-send ang Booking Request
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: SMS / CALL LOW-DATA FALLBACK
           ==================================================================== */}
        {fallbackTech && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900">
                  Direct Call / SMS
                </h3>
                <button
                  type="button"
                  onClick={() => setFallbackTech(null)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-slate-600">
                Hinay ang data? Pwede nimo tawagan o i-text direkta si{' '}
                <strong>{fallbackTech.displayName}</strong>:
              </p>

              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-center">
                <span className="text-lg font-black text-emerald-950 tracking-wide">
                  {fallbackTech.phone}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${fallbackTech.phone}`}
                  className="py-2.5 bg-emerald-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopySms(fallbackTech)}
                  className="py-2.5 bg-stone-100 hover:bg-stone-200 text-slate-800 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5"
                >
                  {copiedSms ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSms ? 'Copied!' : 'Copy SMS'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: INSTALL APP GUIDE (iOS SAFARI & ANDROID CHROME FALLBACK)
           ==================================================================== */}
        {showInstallGuide && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-sm rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrabahoNowLogo className="w-9 h-9 shrink-0" />
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900">
                      Install TrabahoNow App
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      {isIosDevice ? 'Para sa iPhone / iPad' : 'Para sa Android Chrome'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowInstallGuide(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {isIosDevice ? (
                <ol className="text-xs text-slate-700 space-y-2 bg-stone-50 border border-stone-200 rounded-2xl p-3.5 list-decimal list-inside">
                  <li>
                    Ablihi ang <strong>trabaho-now.online</strong> sa <strong>Safari</strong> (o Chrome).
                  </li>
                  <li>
                    I-tap ang <strong>Share</strong> icon (square nga naay arrow pataas) sa ubos/ibabaw.
                  </li>
                  <li>
                    I-scroll ug tap ang <strong>"Add to Home Screen"</strong> → tap <strong>Add</strong>.
                  </li>
                </ol>
              ) : (
                <ol className="text-xs text-slate-700 space-y-2 bg-stone-50 border border-stone-200 rounded-2xl p-3.5 list-decimal list-inside">
                  <li>
                    Sa <strong>Google Chrome</strong>, i-tap ang <strong>three dots (⋮)</strong> sa ibabaw-tuo.
                  </li>
                  <li>
                    I-tap ang <strong>"Install app"</strong> o <strong>"Add to Home screen"</strong>.
                  </li>
                  <li>
                    I-tap ang <strong>Install</strong> — mogawas dayon ang TrabahoNow icon sa imong Home Screen!
                  </li>
                </ol>
              )}

              <button
                type="button"
                onClick={() => setShowInstallGuide(false)}
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl"
              >
                Okay, Nasabtan!
              </button>
            </div>
          </div>
        )}

        {/* ====================================================================
            BOTTOM NAVIGATION BAR
           ==================================================================== */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 backdrop-blur-md border-t border-stone-200 px-2 py-1.5 z-30 flex items-center justify-around">
          {[
            { id: 'directory', label: t.navJobs, icon: Home },
            { id: 'jobs', label: t.navHiring, icon: Briefcase },
            { id: 'bookings', label: t.navBookings, icon: ClipboardList, badge: bookings.length },
            { id: 'join', label: t.navJoin, icon: UserPlus }
          ].map((item) => {
            const IconComp = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all ${
                  active ? 'text-emerald-800 font-extrabold' : 'text-slate-500 font-semibold'
                }`}
              >
                <div className="relative">
                  <IconComp className={`w-5 h-5 ${active ? 'text-emerald-700' : ''}`} />
                  {item.badge > 0 && (
                    <span className="absolute -top-1.5 -right-2 bg-amber-400 text-emerald-950 font-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-[10px] mt-0.5">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
