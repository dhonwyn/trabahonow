import React, { useState, useMemo, useEffect, useRef } from 'react';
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
  ChevronLeft,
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
  Download,
  LogIn,
  LogOut,
  User,
  Mail,
  AlertCircle,
  Printer
} from 'lucide-react';

// ============================================================================
// DATA & CONSTANTS: BUKIDNON MUNICIPALITIES, CATEGORIES & INITIAL PROS
// ============================================================================

const ADMIN_PIN = '2026'; // Change this 4-digit PIN before going live!
const ADMIN_SECRET_SLUG = 'stfyou2026'; // Secret URL: https://www.trabaho-now.online/#stfyou2026
const OWNER_GCASH_NUMBER = '0995-779-1723';
const APP_URL = 'https://trabaho-now.online';
const QR_IMAGE_URL =
  'https://api.qrserver.com/v1/create-qr-code/?size=300x300&color=022c22&bgcolor=ffffff&data=https%3A%2F%2Ftrabaho-now.online';

const getEnvVar = (key) => {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
      return import.meta.env[key];
    }
  } catch {
    return '';
  }
  return '';
};

// Connect Supabase Auth & Direct Google Sign-In via Vercel Environment Variables:
// VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, and VITE_GOOGLE_CLIENT_ID
const SUPABASE_URL = (getEnvVar('VITE_SUPABASE_URL') || '').replace(/\/$/, '');
const SUPABASE_ANON_KEY = getEnvVar('VITE_SUPABASE_ANON_KEY') || '';
const GOOGLE_CLIENT_ID = getEnvVar('VITE_GOOGLE_CLIENT_ID') || '';
const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
const AUTH_STORAGE_KEY = 'trabahonow_auth_session_v1';
const ADS_STORAGE_KEY = 'trabahonow_local_ads_v1';

const mapDbRowToAd = (row) => ({
  id: row.id,
  businessName: row.business_name || '',
  categoryLabel: row.category_label || 'Other Local Business',
  tagline: row.tagline || '',
  towns: row.towns || 'Bukidnon',
  promoCode: row.promo_code || 'BUKIDNON',
  contact: row.contact || '',
  planTier: row.plan_tier || '₱150 / Week',
  paymentRef: row.payment_ref || '',
  approved: Boolean(row.approved)
});

const mapAdToDbRow = (ad) => ({
  id: ad.id,
  business_name: ad.businessName,
  category_label: ad.categoryLabel,
  tagline: ad.tagline,
  towns: ad.towns,
  promo_code: ad.promoCode,
  contact: ad.contact,
  plan_tier: ad.planTier,
  payment_ref: ad.paymentRef,
  approved: Boolean(ad.approved)
});

// Multi-language UI dictionary (Bisaya, Ilonggo, Maranaw, Tagalog, English)
const TRANSLATIONS = {
  bisaya: {
    subtitle: 'Micro-Jobs sa Bukidnon',
    langLabel: 'PINULONGAN / LANGUAGE:',
    login: 'Login',
    account: 'Account',
    allLgus: 'Tibuok Bukidnon (All LGUs)',
    verifiedId: 'Verified ID',
    searchPlaceholder: 'Pangita og ngalan, aircon, tubo, Butong...',
    postBusinessAd: '+ Post Business Ad',
    availableNow: 'Available Karon',
    busy: 'Busy Karon',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    navJobs: 'Micro-Jobs',
    navHiring: 'Hiring',
    navBookings: 'Bookings',
    navJoin: 'Join Pro'
  },
  ilonggo: {
    subtitle: 'Micro-Jobs sa Bukidnon',
    langLabel: 'HAMBAL / LANGUAGE:',
    login: 'Login',
    account: 'Account',
    allLgus: 'Bilog nga Bukidnon (All LGUs)',
    verifiedId: 'Verified ID',
    searchPlaceholder: 'Pangita sang ngalan, aircon, tubo, Butong...',
    postBusinessAd: '+ Post Business Ad',
    availableNow: 'Available Subong',
    busy: 'Busy Subong',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    navJobs: 'Micro-Jobs',
    navHiring: 'Hiring',
    navBookings: 'Bookings',
    navJoin: 'Join Pro'
  },
  maranao: {
    subtitle: 'Micro-Jobs sa Bukidnon',
    langLabel: 'BASA / LANGUAGE:',
    login: 'Login',
    account: 'Account',
    allLgus: 'Langon a Bukidnon (All LGUs)',
    verifiedId: 'Verified ID',
    searchPlaceholder: 'Panganakan so ngaran, aircon, tubo...',
    postBusinessAd: '+ Post Business Ad',
    availableNow: 'Available Imanto',
    busy: 'Busy Imanto',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    navJobs: 'Micro-Jobs',
    navHiring: 'Hiring',
    navBookings: 'Bookings',
    navJoin: 'Join Pro'
  },
  tagalog: {
    subtitle: 'Micro-Jobs sa Bukidnon',
    langLabel: 'WIKA / LANGUAGE:',
    login: 'Login',
    account: 'Account',
    allLgus: 'Buong Bukidnon (All LGUs)',
    verifiedId: 'Verified ID',
    searchPlaceholder: 'Maghanap ng pangalan, aircon, tubo, Butong...',
    postBusinessAd: '+ Post Business Ad',
    availableNow: 'Available Ngayon',
    busy: 'Abala Ngayon',
    bookService: 'Mag-book',
    smsCall: 'SMS / Tawag',
    navJobs: 'Micro-Jobs',
    navHiring: 'Hiring',
    navBookings: 'Bookings',
    navJoin: 'Join Pro'
  },
  english: {
    subtitle: 'Micro-Jobs in Bukidnon',
    langLabel: 'LANGUAGE:',
    login: 'Login',
    account: 'Account',
    allLgus: 'All Bukidnon (All LGUs)',
    verifiedId: 'Verified ID',
    searchPlaceholder: 'Search name, aircon, plumbing, Butong...',
    postBusinessAd: '+ Post Business Ad',
    availableNow: 'Available Now',
    busy: 'Busy Now',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    navJobs: 'Micro-Jobs',
    navHiring: 'Hiring',
    navBookings: 'Bookings',
    navJoin: 'Join Pro'
  }
};

// Basic profanity filter for public forms (Bisaya, Tagalog, English)
const BAD_WORDS = [
  'yawa',
  'piste',
  'pisti',
  'atay',
  'buang',
  'putangina',
  'gago',
  'tanga',
  'bobo',
  'ulol',
  'fuck',
  'shit',
  'bitch',
  'asshole'
];

const containsBadWords = (...fields) => {
  const combined = fields
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return BAD_WORDS.some((word) => new RegExp(`\\b${word}\\b`, 'i').test(combined));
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
  'Others'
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
      <circle cx="50" cy="50" r="48" fill="#FFFDF7" stroke="#0B3D24" strokeWidth="2.5" />
      <g fill="#E5A224">
        <path d="M47 8H53L52 17H48L47 8Z" />
        <path d="M36 10.5L41.5 9L44 17.5L40 19L36 10.5Z" />
        <path d="M64 10.5L58.5 9L56 17.5L60 19L64 10.5Z" />
        <path d="M27 16.5L32 13L37 20.5L33.5 23L27 16.5Z" />
        <path d="M73 16.5L68 13L63 20.5L66.5 23L73 16.5Z" />
      </g>
      <path d="M35 35C35 26.7 41.7 20 50 20C58.3 20 65 26.7 65 35H35Z" fill="#F6C33B" />
      <path d="M40 35C40 29.5 44.5 25 50 25C55.5 25 60 29.5 60 35H40Z" fill="#FDE047" />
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
      <g>
        <path d="M55 47L70 30L76 35L61 52L55 47Z" fill="#0B3D24" />
        <path
          d="M68 23C71.5 19.5 77.2 19.3 81 22.3L75.8 27.5C74.8 28.5 74.8 30.1 75.8 31.1C76.8 32.1 78.4 32.1 79.4 31.1L84.6 25.9C87.6 29.7 87.4 35.4 83.9 38.9C80.2 42.6 74.3 42.8 70.3 39.4L67.5 36.6C64.1 32.6 64.3 26.7 68 23Z"
          fill="#0B3D24"
        />
      </g>
      <path
        d="M14 48L24 31L29 35L39 20L59 44L14 52V48Z"
        fill="#FFFFFF"
        stroke="#0B3D24"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M17 48L28 38L35 42L43 34L54 46L17 50V48Z" fill="#C99635" />
      <path
        d="M13 43C18 46 25 49 33 48L46 43C50 42 54 44 57 47L75 63C78 66 77 71 73 72C71 73 69 72 67 71L70 74C72 77 70 81 66 81C64 81 62 80 60 78L62 80C64 83 61 87 57 86C55 86 53 84 51 82L49 84C46 86 42 86 39 83L16 65C12 60 11 50 13 43Z"
        fill="#F4C49B"
        stroke="#0B3D24"
        strokeWidth="3.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M67 71L57 62M60 78L51 69M51 82L44 75"
        stroke="#0B3D24"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M87 43C89 51 88 61 83 67L75 70L57 54C53 51 49 51 45 53L39 56C35 58 32 54 34 50L40 43C44 39 50 38 56 41L67 45C74 47 81 45 87 43Z"
        fill="#F2A418"
        stroke="#0B3D24"
        strokeWidth="3.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M77 48L84 55M74 53L83 62"
        stroke="#FDE047"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.85"
      />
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
// MAIN APPLICATION COMPONENT: TRABAHONOW BUKIDNON (MOBILE + DESKTOP RESPONSIVE)
// ============================================================================

export default function App() {
  // Navigation & Language State
  const [activeTab, setActiveTab] = useState('directory'); // 'directory' | 'jobs' | 'bookings' | 'join'
  const [language, setLanguage] = useState('bisaya'); // 'bisaya' | 'ilonggo' | 'maranao' | 'tagalog' | 'english'
  const t = TRANSLATIONS[language] || TRANSLATIONS.bisaya;

  // Core Marketplace State
  const [technicians, setTechnicians] = useState(INITIAL_TECHNICIANS);
  const [bookings, setBookings] = useState([]);
  const [localAds, setLocalAds] = useState(() => {
    try {
      const saved = localStorage.getItem(ADS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage read errors
    }
    return INITIAL_LOCAL_ADS;
  });
  const [activeAdIndex, setActiveAdIndex] = useState(0);
  const [hiringPosts] = useState(INITIAL_HIRING_POSTS);

  // Filter States
  const [selectedMunicipality, setSelectedMunicipality] = useState('All Bukidnon');
  const [selectedCategory, setSelectedCategory] = useState('All Trades');
  const [searchQuery, setSearchQuery] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  // Modals & Interactive Feedback States
  const [profileTechId, setProfileTechId] = useState(null);
  const [showProfileReviewForm, setShowProfileReviewForm] = useState(false);
  const [profileReviewForm, setProfileReviewForm] = useState({
    author: '',
    rating: 5,
    comment: ''
  });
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
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // User Login / Auth State (Direct Google Sign-In, Facebook & Email via Supabase Auth)
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [authStep, setAuthStep] = useState('choose'); // 'choose' | 'email'
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authPhone, setAuthPhone] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [googleGsiReady, setGoogleGsiReady] = useState(false);
  const googleBtnRef = useRef(null);
  const googleNonceRef = useRef('');
  const adTouchStartX = useRef(null);

  // PWA Install Prompt State (Android Chrome, Desktop Chrome/Edge & iOS Helper)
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
    customCategory: '',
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

  const navItems = [
    { id: 'directory', label: t.navJobs, icon: Home },
    { id: 'jobs', label: t.navHiring, icon: Briefcase },
    { id: 'bookings', label: t.navBookings, icon: ClipboardList, badge: bookings.length },
    { id: 'join', label: t.navJoin, icon: UserPlus }
  ];

  // Helper: Show temporary notification toast
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3600);
  };

  // Trigger native PWA install prompt (Android/Desktop Chrome) or show manual guide
  const handleInstallApp = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          setDeferredPrompt(null);
          setShowInstallBanner(false);
        }
      } catch {
        setShowInstallGuide(true);
      }
    } else {
      setShowInstallGuide(true);
    }
  };

  // Copy TrabahoNow Web Link
  const handleCopyAppLink = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(APP_URL).catch(() => {});
    }
    setCopiedLink(true);
    triggerToast('Na-copy na ang TrabahoNow link!');
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // Open Booking Modal (Auto-fills logged-in user's name & phone)
  const openBookingModal = (tech) => {
    setBookingForm((prev) => ({
      ...prev,
      customerName: prev.customerName || currentUser?.name || '',
      customerPhone: prev.customerPhone || currentUser?.phone || '',
      municipality: tech.baseMunicipality || 'Quezon'
    }));
    setBookingTech(tech);
  };

  // Derived Data: Filtered Technicians & Approved Local Business Ads
  const filteredTechnicians = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return technicians.filter((tech) => {
      const matchesTown =
        selectedMunicipality === 'All Bukidnon' ||
        tech.baseMunicipality === selectedMunicipality ||
        tech.coveredTowns.includes(selectedMunicipality);
      const matchesCat =
        selectedCategory === 'All Trades' || tech.category === selectedCategory;
      const matchesVerified = !verifiedOnly || tech.verifiedId;
      const matchesQuery =
        !q ||
        tech.displayName.toLowerCase().includes(q) ||
        tech.category.toLowerCase().includes(q) ||
        tech.baseBarangay.toLowerCase().includes(q) ||
        tech.baseMunicipality.toLowerCase().includes(q) ||
        tech.bio.toLowerCase().includes(q);
      return matchesTown && matchesCat && matchesVerified && matchesQuery;
    });
  }, [technicians, selectedMunicipality, selectedCategory, verifiedOnly, searchQuery]);

  const profileTech = useMemo(
    () => technicians.find((tech) => tech.id === profileTechId) || null,
    [technicians, profileTechId]
  );

  const openProfileModal = (techId) => {
    setProfileTechId(techId);
    setShowProfileReviewForm(false);
    setProfileReviewForm({
      author: currentUser?.name || '',
      rating: 5,
      comment: ''
    });
  };

  const approvedLocalAds = useMemo(
    () => localAds.filter((ad) => ad.approved),
    [localAds]
  );

  // Prioritize ads matching the selected municipality (e.g., Quezon first), capped at 5 carousel slides
  const carouselAds = useMemo(() => {
    const targetTown =
      selectedMunicipality === 'All Bukidnon'
        ? ''
        : selectedMunicipality.toLowerCase();

    const sorted = [...approvedLocalAds].sort((a, b) => {
      if (!targetTown) return 0;
      const aMatches = (a.towns || '').toLowerCase().includes(targetTown);
      const bMatches = (b.towns || '').toLowerCase().includes(targetTown);
      if (aMatches && !bMatches) return -1;
      if (!aMatches && bMatches) return 1;
      return 0;
    });

    return sorted.slice(0, 5);
  }, [approvedLocalAds, selectedMunicipality]);

  const safeAdIndex = carouselAds.length > 0 ? activeAdIndex % carouselAds.length : 0;
  const activeLocalAd = carouselAds.length > 0 ? carouselAds[safeAdIndex] : null;

  // Reset carousel to the first (local town) ad whenever the municipality filter changes
  useEffect(() => {
    setActiveAdIndex(0);
  }, [selectedMunicipality]);

  // Auto-rotate carousel every 5.5 seconds when multiple ads are active
  useEffect(() => {
    if (carouselAds.length <= 1) return;
    const timer = setInterval(() => {
      setActiveAdIndex((prev) => (prev + 1) % carouselAds.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [carouselAds.length]);

  const handlePrevAd = () => {
    if (carouselAds.length <= 1) return;
    setActiveAdIndex((prev) => (prev - 1 + carouselAds.length) % carouselAds.length);
  };

  const handleNextAd = () => {
    if (carouselAds.length <= 1) return;
    setActiveAdIndex((prev) => (prev + 1) % carouselAds.length);
  };

  const handleAdTouchStart = (e) => {
    if (e.touches && e.touches[0]) {
      adTouchStartX.current = e.touches[0].clientX;
    }
  };

  const handleAdTouchEnd = (e) => {
    if (adTouchStartX.current === null || !e.changedTouches || !e.changedTouches[0]) return;
    const deltaX = e.changedTouches[0].clientX - adTouchStartX.current;
    adTouchStartX.current = null;
    if (Math.abs(deltaX) < 35) return;
    if (deltaX < 0) {
      handleNextAd();
    } else {
      handlePrevAd();
    }
  };

  const pendingAdsCount = useMemo(
    () => localAds.filter((ad) => !ad.approved).length,
    [localAds]
  );

  // Helper: Map Supabase user payload to local profile object
  const mapSupabaseUser = (user, accessToken = '') => {
    if (!user) return null;
    const meta = user.user_metadata || {};
    const rawName =
      meta.full_name ||
      meta.name ||
      (user.email ? user.email.split('@')[0] : 'TrabahoNow User');
    const parts = rawName.trim().split(/\s+/);
    const initials =
      parts.length > 1
        ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
        : rawName.slice(0, 2).toUpperCase();
    const rawProvider =
      (user.app_metadata && user.app_metadata.provider) || 'email';
    return {
      id: user.id,
      name: rawName,
      email: user.email || '',
      phone: meta.phone || user.phone || '',
      avatarUrl: meta.avatar_url || meta.picture || '',
      initials,
      provider: rawProvider.charAt(0).toUpperCase() + rawProvider.slice(1),
      accessToken
    };
  };

  // Detect Secret Admin URL (#stfyou2026), PWA Install Prompt & Supabase Auth Session
  useEffect(() => {
    // 1. Secret Admin route check
    const checkAdminRoute = () => {
      const path = (window.location.pathname || '').toLowerCase();
      const hash = (window.location.hash || '').toLowerCase();
      if (path.includes(ADMIN_SECRET_SLUG) || hash.includes(ADMIN_SECRET_SLUG)) {
        setShowAdminModal(true);
      }
    };
    checkAdminRoute();
    window.addEventListener('hashchange', checkAdminRoute);

    // 2. PWA install banner & iOS detection
    const isStandalone =
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
    const ios = /iphone|ipad|ipod/i.test(window.navigator.userAgent || '');
    setIsIosDevice(ios);
    if (!isStandalone) {
      setShowInstallBanner(true);
    }

    const onBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBanner(true);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);

    // 3. Load Google Identity Services script for 100% Free Direct Google Sign-In
    if (GOOGLE_CLIENT_ID) {
      if (window.google && window.google.accounts && window.google.accounts.id) {
        setGoogleGsiReady(true);
      } else {
        const existingScript = document.getElementById('google-gsi-client');
        if (!existingScript) {
          const script = document.createElement('script');
          script.id = 'google-gsi-client';
          script.src = 'https://accounts.google.com/gsi/client';
          script.async = true;
          script.defer = true;
          script.onload = () => setGoogleGsiReady(true);
          document.head.appendChild(script);
        } else {
          existingScript.addEventListener('load', () => setGoogleGsiReady(true));
        }
      }
    }

    // 4. Restore Supabase session or complete OAuth redirect
    const initAuth = async () => {
      try {
        const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
        const accessToken = hashParams.get('access_token');
        if (accessToken && isSupabaseConfigured) {
          const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
            headers: {
              apikey: SUPABASE_ANON_KEY,
              Authorization: `Bearer ${accessToken}`
            }
          });
          if (res.ok) {
            const userData = await res.json();
            const mapped = mapSupabaseUser(userData, accessToken);
            if (mapped) {
              setCurrentUser(mapped);
              localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(mapped));
              triggerToast(`Welcome sa TrabahoNow, ${mapped.name}!`);
            }
          }
          window.history.replaceState({}, document.title, window.location.pathname);
          return;
        }

        const saved = localStorage.getItem(AUTH_STORAGE_KEY);
        if (saved) {
          setCurrentUser(JSON.parse(saved));
        }
      } catch {
        // Ignore storage or parse errors
      }
    };
    initAuth();

    // 5. Load persisted Local Business Ads from Supabase (if local_ads table exists)
    const fetchLocalAds = async () => {
      if (!isSupabaseConfigured) return;
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/local_ads?select=*&order=created_at.desc`,
          {
            headers: {
              apikey: SUPABASE_ANON_KEY,
              Authorization: `Bearer ${SUPABASE_ANON_KEY}`
            }
          }
        );
        if (res.ok) {
          const rows = await res.json();
          if (Array.isArray(rows)) {
            const mapped = rows.map(mapDbRowToAd);
            setLocalAds(mapped);
            try {
              localStorage.setItem(ADS_STORAGE_KEY, JSON.stringify(mapped));
            } catch {
              // Ignore storage write errors
            }
          }
        }
      } catch {
        // Fallback silently to localStorage if offline or table not yet created
      }
    };
    fetchLocalAds();

    return () => {
      window.removeEventListener('hashchange', checkAdminRoute);
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    };
  }, []);

  // Persist Local Business Ads to localStorage whenever updated
  useEffect(() => {
    try {
      localStorage.setItem(ADS_STORAGE_KEY, JSON.stringify(localAds));
    } catch {
      // Ignore storage write errors
    }
  }, [localAds]);

  // Helper: Generate secure nonce for Direct Google Sign-In -> Supabase ID Token exchange
  const generateGoogleNonce = async () => {
    const rawNonce = `${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
    try {
      if (window.crypto && window.crypto.subtle) {
        const encoder = new TextEncoder();
        const hashBuffer = await window.crypto.subtle.digest('SHA-256', encoder.encode(rawNonce));
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashedNonce = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
        return { rawNonce, hashedNonce };
      }
    } catch {
      // Fallback if Web Crypto is unavailable
    }
    return { rawNonce, hashedNonce: '' };
  };

  // Direct Google Sign-In callback: exchanges Google ID Token with Supabase Auth (no .supabase.co redirect)
  const handleGoogleIdToken = async (response) => {
    if (!response || !response.credential) {
      setAuthError('Napakyas ang Google Sign-In. Palihug sulayi pag-usab.');
      return;
    }
    if (!isSupabaseConfigured) {
      setAuthError('I-connect una ang Supabase keys sa Vercel.');
      return;
    }

    setAuthLoading(true);
    setAuthError('');
    try {
      const payload = {
        provider: 'google',
        id_token: response.credential
      };
      if (googleNonceRef.current) {
        payload.nonce = googleNonceRef.current;
      }

      const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=id_token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_ANON_KEY
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(
          data.error_description || data.msg || 'Napakyas ang Google login. Sulayi pag-usab.'
        );
        return;
      }

      const mapped = mapSupabaseUser(data.user, data.access_token);
      if (mapped) {
        setCurrentUser(mapped);
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(mapped));
        setShowAuthModal(false);
        setAuthStep('choose');
        triggerToast(`Welcome sa TrabahoNow, ${mapped.name}!`);
      }
    } catch {
      setAuthError('Hinay o naputol ang internet connection. Palihug sulayi pag-usab.');
    } finally {
      setAuthLoading(false);
    }
  };

  // Render Official Direct Google Sign-In Button whenever the Auth Modal opens
  useEffect(() => {
    if (
      !showAuthModal ||
      currentUser ||
      authStep !== 'choose' ||
      !GOOGLE_CLIENT_ID ||
      !googleGsiReady ||
      !googleBtnRef.current ||
      !window.google ||
      !window.google.accounts ||
      !window.google.accounts.id
    ) {
      return;
    }

    let cancelled = false;
    (async () => {
      const { rawNonce, hashedNonce } = await generateGoogleNonce();
      if (cancelled || !googleBtnRef.current) return;

      googleNonceRef.current = rawNonce;
      const initConfig = {
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleIdToken,
        ux_mode: 'popup'
      };
      if (hashedNonce) {
        initConfig.nonce = hashedNonce;
      }

      window.google.accounts.id.initialize(initConfig);
      googleBtnRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        type: 'standard',
        theme: 'outline',
        size: 'large',
        shape: 'rectangular',
        text: authMode === 'signup' ? 'signup_with' : 'continue_with',
        width: Math.min(360, Math.max(260, googleBtnRef.current.offsetWidth || 320))
      });
    })();

    return () => {
      cancelled = true;
    };
  }, [showAuthModal, currentUser, authStep, authMode, googleGsiReady]);

  // OAuth Login via Supabase (Used for Facebook, or Google fallback if VITE_GOOGLE_CLIENT_ID not yet set)
  const handleOAuthLogin = (provider) => {
    setAuthError('');
    if (!isSupabaseConfigured) {
      setAuthError(
        'I-connect una ang VITE_SUPABASE_URL ug VITE_SUPABASE_ANON_KEY sa Vercel aron mogana ang Google/Facebook login.'
      );
      return;
    }

    setAuthLoading(true);
    const redirectTo = `${window.location.origin}${window.location.pathname}`;
    const authUrl = `${SUPABASE_URL}/auth/v1/authorize?provider=${encodeURIComponent(
      provider
    )}&redirect_to=${encodeURIComponent(redirectTo)}`;
    window.location.href = authUrl;
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setAuthError('');

    const cleanEmail = authEmail.trim().toLowerCase();
    const cleanName = authName.trim();
    const cleanPhone = authPhone.trim();

    if (!cleanEmail || !authPassword || authPassword.length < 6) {
      setAuthError('Palihug isulat ang sakto nga email ug password (minimum 6 characters).');
      return;
    }
    if (authMode === 'signup' && !cleanName) {
      setAuthError('Palihug isulat ang imong full name.');
      return;
    }
    if (containsBadWords(cleanName)) {
      setAuthError('Palihug gamit og tarong nga ngalan.');
      return;
    }

    if (!isSupabaseConfigured) {
      setAuthError(
        'I-connect una ang VITE_SUPABASE_URL ug VITE_SUPABASE_ANON_KEY sa Vercel aron ma-save ang imong account.'
      );
      return;
    }

    setAuthLoading(true);
    try {
      if (authMode === 'signup') {
        const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: SUPABASE_ANON_KEY
          },
          body: JSON.stringify({
            email: cleanEmail,
            password: authPassword,
            data: {
              full_name: cleanName,
              phone: cleanPhone
            }
          })
        });
        const data = await res.json();
        if (!res.ok) {
          setAuthError(data.msg || data.error_description || data.message || 'Napakyas ang pag-sign up.');
          setAuthLoading(false);
          return;
        }

        if (data.access_token && data.user) {
          const mapped = mapSupabaseUser(data.user, data.access_token);
          setCurrentUser(mapped);
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(mapped));
          setShowAuthModal(false);
          setAuthStep('choose');
          setAuthPassword('');
          triggerToast(`Welcome sa TrabahoNow, ${mapped.name}!`);
        } else {
          setShowAuthModal(false);
          setAuthStep('choose');
          setAuthPassword('');
          triggerToast('Check your email! I-click ang confirmation link aron ma-activate imong account.');
        }
      } else {
        const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: SUPABASE_ANON_KEY
          },
          body: JSON.stringify({
            email: cleanEmail,
            password: authPassword
          })
        });
        const data = await res.json();
        if (!res.ok) {
          setAuthError(data.error_description || data.msg || 'Sayop ang email o password.');
          setAuthLoading(false);
          return;
        }

        const mapped = mapSupabaseUser(data.user, data.access_token);
        setCurrentUser(mapped);
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(mapped));
        setShowAuthModal(false);
        setAuthStep('choose');
        setAuthPassword('');
        triggerToast(`Welcome back, ${mapped.name}!`);
      }
    } catch {
      setAuthError('Hinay o naputol ang internet connection. Palihug sulayi pag-usab.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      if (isSupabaseConfigured && currentUser?.accessToken) {
        await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
          method: 'POST',
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${currentUser.accessToken}`
          }
        });
      }
    } catch {
      // Ignore network error during logout
    }
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setCurrentUser(null);
    setShowAuthModal(false);
    setAuthStep('choose');
    setAuthError('');
    triggerToast('Naka-logout na ka sa imong account.');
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

  // Submit Review Directly from Pro Profile & Reviews Modal
  const handleSubmitProfileReview = (e) => {
    e.preventDefault();
    if (!profileTech) return;
    const authorName = (profileReviewForm.author || currentUser?.name || '').trim();
    const commentText = profileReviewForm.comment.trim();
    if (!authorName || !commentText) {
      triggerToast('Palihug isulat imong ngalan ug feedback.');
      return;
    }
    if (containsBadWords(authorName, commentText)) {
      triggerToast('Palihug likayi ang mga bastos o dili maayong pulong sa review.');
      return;
    }

    setTechnicians((prev) =>
      prev.map((tech) => {
        if (tech.id !== profileTech.id) return tech;
        const newCount = tech.jobsCompleted + 1;
        const newRating = Number(
          ((tech.rating * tech.jobsCompleted + profileReviewForm.rating) / newCount).toFixed(1)
        );
        return {
          ...tech,
          jobsCompleted: newCount,
          rating: newRating,
          reviews: [
            {
              id: `rev-${Date.now()}`,
              author: authorName,
              rating: profileReviewForm.rating,
              text: commentText
            },
            ...(tech.reviews || [])
          ]
        };
      })
    );

    setShowProfileReviewForm(false);
    setProfileReviewForm({
      author: currentUser?.name || '',
      rating: 5,
      comment: ''
    });
    triggerToast('Salamat! Na-post na imong review.');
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

  // Submit Local Business Ad (Pending Verification until GCash is confirmed)
  const handleSubmitLocalAd = (e) => {
    e.preventDefault();
    const resolvedCategory =
      adForm.categoryLabel === 'Others'
        ? adForm.customCategory.trim() || 'Others'
        : adForm.categoryLabel;

    if (
      !adForm.businessName.trim() ||
      !adForm.tagline.trim() ||
      !adForm.contact.trim() ||
      !adForm.paymentRef.trim() ||
      (adForm.categoryLabel === 'Others' && !adForm.customCategory.trim())
    ) {
      triggerToast(
        adForm.categoryLabel === 'Others' && !adForm.customCategory.trim()
          ? 'Palihug isulat ang imong business category sa Others.'
          : 'Palihug isulat ang ngalan sa negosyo, promo, contact #, ug GCash Reference #.'
      );
      return;
    }
    if (
      containsBadWords(
        adForm.businessName,
        resolvedCategory,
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
      categoryLabel: resolvedCategory,
      tagline: adForm.tagline.trim(),
      towns: adForm.towns.trim() || 'Bukidnon',
      promoCode: adForm.promoCode.trim().toUpperCase() || 'BUKIDNON',
      contact: adForm.contact.trim(),
      planTier: adForm.planTier,
      paymentRef: adForm.paymentRef.trim(),
      approved: false
    };

    setLocalAds((prev) => [createdAd, ...prev]);
    if (isSupabaseConfigured) {
      fetch(`${SUPABASE_URL}/rest/v1/local_ads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify(mapAdToDbRow(createdAd))
      }).catch(() => {});
    }
    setShowAdModal(false);
    setAdForm({
      businessName: '',
      categoryLabel: 'Retail & General Store',
      customCategory: '',
      tagline: '',
      towns: 'Quezon & Maramag',
      promoCode: '',
      contact: '',
      planTier: '₱150 / Week',
      paymentRef: ''
    });
    triggerToast(
      `Na-submit na ang ad! I-verify sa TrabahoNow ang GCash Ref #${createdAd.paymentRef}.`
    );
  };

  // Admin: Toggle Ad Approval or Delete Ad (persists to localStorage & Supabase)
  const handleToggleAdApproval = (adId) => {
    const target = localAds.find((ad) => ad.id === adId);
    const nextApproved = target ? !target.approved : false;

    setLocalAds((prev) =>
      prev.map((ad) => (ad.id === adId ? { ...ad, approved: nextApproved } : ad))
    );

    if (isSupabaseConfigured) {
      fetch(`${SUPABASE_URL}/rest/v1/local_ads?id=eq.${encodeURIComponent(adId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({ approved: nextApproved })
      }).catch(() => {});
    }

    triggerToast('Updated ad approval status!');
  };

  const handleDeleteAd = (adId) => {
    setLocalAds((prev) => prev.filter((ad) => ad.id !== adId));

    if (isSupabaseConfigured) {
      fetch(`${SUPABASE_URL}/rest/v1/local_ads?id=eq.${encodeURIComponent(adId)}`, {
        method: 'DELETE',
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`
        }
      }).catch(() => {});
    }

    triggerToast('Gitangtang ang ad.');
  };

  // Copy SMS template helper
  const handleCopySms = (tech) => {
    const smsText = `Maayong adlaw ${tech.displayName}, nakita nako imong profile sa TrabahoNow. Magpa-check unta ko og ${tech.category} diri sa ${tech.baseMunicipality}.`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(smsText).catch(() => {});
    }
    setCopiedSms(true);
    triggerToast('Na-copy na ang SMS template!');
    setTimeout(() => setCopiedSms(false), 2500);
  };

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-slate-900 flex flex-col">
      <div className="w-full min-h-screen bg-stone-50 flex flex-col relative pb-20 lg:pb-0">
        {/* ====================================================================
            TOP HEADER: RESPONSIVE MOBILE HEADER + FULL DESKTOP NAVBAR
           ==================================================================== */}
        <header className="sticky top-0 z-30 bg-emerald-950 text-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 lg:px-6 pt-3 pb-3 space-y-2.5 lg:space-y-0">
            <div className="flex items-center justify-between gap-3">
              {/* Brand Logo & Title */}
              <div
                onClick={() => setActiveTab('directory')}
                className="flex items-center gap-2.5 cursor-pointer min-w-0 shrink-0"
              >
                <TrabahoNowLogo className="w-10 h-10 shrink-0 drop-shadow-xs" />
                <div className="min-w-0">
                  <h1 className="font-black text-lg lg:text-xl tracking-tight leading-none">
                    Trabaho<span className="text-amber-400">Now</span>
                  </h1>
                  <p className="text-[11px] text-emerald-200/90 font-medium truncate mt-0.5">
                    {t.subtitle}
                  </p>
                </div>
              </div>

              {/* Desktop Top Navigation Tabs (Hidden on Mobile, Visible on lg+) */}
              <nav className="hidden lg:flex items-center gap-1 bg-emerald-900/60 border border-emerald-800/80 p-1 rounded-2xl">
                {navItems.map((item) => {
                  const IconComp = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`relative px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
                        active
                          ? 'bg-amber-400 text-emerald-950 shadow-xs'
                          : 'text-emerald-100 hover:bg-emerald-800/70 hover:text-white'
                      }`}
                    >
                      <IconComp className="w-4 h-4" />
                      <span>{item.label}</span>
                      {item.badge > 0 && (
                        <span
                          className={`text-[10px] font-black px-1.5 py-0.5 rounded-full leading-none ${
                            active
                              ? 'bg-emerald-950 text-amber-400'
                              : 'bg-amber-400 text-emerald-950'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Right Controls: Desktop Language Selector + Account/Login + QR Code Share */}
              <div className="flex items-center gap-2 shrink-0">
                {/* Compact Language Dropdown for Desktop */}
                <div className="hidden lg:flex items-center gap-1.5 bg-emerald-900/80 border border-emerald-800 rounded-xl px-2.5 py-1.5">
                  <Globe className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <select
                    aria-label="Select Language Desktop"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="bg-transparent text-emerald-50 text-xs font-bold focus:outline-none cursor-pointer"
                  >
                    <option value="bisaya" className="text-slate-900">Bisaya</option>
                    <option value="ilonggo" className="text-slate-900">Ilonggo</option>
                    <option value="maranao" className="text-slate-900">Maranaw</option>
                    <option value="tagalog" className="text-slate-900">Tagalog</option>
                    <option value="english" className="text-slate-900">English</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAuthError('');
                    setAuthStep('choose');
                    setShowAuthModal(true);
                  }}
                  aria-label={currentUser ? t.account : t.login}
                  className="px-2.5 lg:px-3.5 py-2 rounded-xl flex items-center gap-1.5 text-xs font-extrabold border bg-amber-400 hover:bg-amber-300 text-emerald-950 border-amber-300 shadow-xs transition-all cursor-pointer"
                >
                  {currentUser ? (
                    <>
                      {currentUser.avatarUrl ? (
                        <img
                          src={currentUser.avatarUrl}
                          alt={currentUser.name}
                          className="w-5 h-5 rounded-full object-cover border border-emerald-950/30"
                        />
                      ) : (
                        <span className="w-5 h-5 rounded-full bg-emerald-950 text-amber-400 text-[10px] font-black flex items-center justify-center">
                          {currentUser.initials}
                        </span>
                      )}
                      <span className="max-w-[78px] lg:max-w-[110px] truncate">
                        {currentUser.name.split(' ')[0]}
                      </span>
                    </>
                  ) : (
                    <>
                      <LogIn className="w-3.5 h-3.5 text-emerald-950" />
                      <span>{t.login}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setQrTab('scan');
                    setCopiedLink(false);
                    setShowQrModal(true);
                  }}
                  aria-label="TrabahoNow QR Code & Flyer"
                  className="bg-emerald-900/90 hover:bg-emerald-800 text-amber-300 border border-emerald-700/80 p-2.5 rounded-xl flex items-center gap-1.5 justify-center transition-all cursor-pointer"
                  title="TrabahoNow QR Code & Flyer"
                >
                  <QrCode className="w-4 h-4" />
                  <span className="hidden xl:inline text-xs font-extrabold text-emerald-100">
                    QR & Share
                  </span>
                </button>
              </div>
            </div>

            {/* Mobile-Only Language Selector Bar (Hidden on lg+) */}
            <div className="lg:hidden bg-emerald-900/70 border border-emerald-800/90 rounded-full px-3 py-1.5 flex items-center justify-between gap-2">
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
          </div>
        </header>

        {/* Floating Toast Notification */}
        {toastMessage && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 flex items-center gap-2.5 text-xs font-medium">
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

        {/* PWA Install App Banner (Android Chrome, Desktop Chrome/Edge & iOS Guide) */}
        {showInstallBanner && (
          <div className="bg-amber-50 border-b border-amber-200">
            <div className="max-w-6xl mx-auto px-4 lg:px-6 py-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <TrabahoNowLogo className="w-8 h-8 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] lg:text-xs font-extrabold text-emerald-950 truncate">
                    Install TrabahoNow App
                  </p>
                  <p className="text-[10px] lg:text-[11px] text-slate-600 truncate">
                    {isIosDevice
                      ? 'iPhone/iPad: Add to Home Screen'
                      : 'Paspas ablihan sa imong phone o PC (libre)'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleInstallApp}
                  className="bg-emerald-800 hover:bg-emerald-900 text-white text-[11px] font-extrabold px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-xs cursor-pointer"
                >
                  <Download className="w-3 h-3" />
                  <span>Install</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowInstallBanner(false)}
                  aria-label="Close install banner"
                  className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MAIN CONTENT: RESPONSIVE MAX-W-6XL CONTAINER
           ==================================================================== */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 lg:px-6 py-4 lg:py-6 space-y-4 lg:space-y-5">
          {/* TAB 1: MICRO-JOBS & VERIFIED PROS DIRECTORY */}
          {activeTab === 'directory' && (
            <>
              {/* Responsive Search & Filter Controls Bar */}
              <div className="bg-transparent lg:bg-white lg:border lg:border-stone-200 lg:rounded-3xl lg:p-4 lg:shadow-xs space-y-3">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-center">
                  {/* Municipality Selector + Mobile Verified Toggle */}
                  <div className="flex items-center gap-2 lg:col-span-4">
                    <div className="relative flex-1">
                      <MapPin className="w-4 h-4 text-emerald-700 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        aria-label="Select Bukidnon Municipality"
                        value={selectedMunicipality}
                        onChange={(e) => setSelectedMunicipality(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-xs font-extrabold text-emerald-950 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer"
                      >
                        {BUKIDNON_MUNICIPALITIES.map((town) => (
                          <option key={town} value={town}>
                            {town === 'All Bukidnon' ? t.allLgus : `${town}, Bukidnon`}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Mobile Verified ID Button */}
                    <button
                      type="button"
                      onClick={() => setVerifiedOnly((v) => !v)}
                      className={`lg:hidden px-3 py-2.5 rounded-2xl text-xs font-extrabold border flex items-center gap-1.5 shrink-0 transition-all ${
                        verifiedOnly
                          ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs'
                          : 'bg-white text-slate-700 border-stone-200 hover:bg-stone-50'
                      }`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{t.verifiedId}</span>
                    </button>
                  </div>

                  {/* Search Input */}
                  <div className="relative lg:col-span-6">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.searchPlaceholder}
                      className="w-full pl-10 pr-4 py-2.5 bg-white lg:bg-stone-50 border border-stone-200 rounded-2xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  {/* Desktop Verified ID Toggle */}
                  <div className="hidden lg:flex lg:col-span-2 justify-end">
                    <button
                      type="button"
                      onClick={() => setVerifiedOnly((v) => !v)}
                      className={`w-full px-3 py-2.5 rounded-2xl text-xs font-extrabold border flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        verifiedOnly
                          ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs'
                          : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{t.verifiedId}</span>
                    </button>
                  </div>
                </div>

                {/* Horizontal Trade Category Pills (Scrollable on mobile, Wrapped on desktop) */}
                <div className="flex items-center gap-2 overflow-x-auto lg:flex-wrap pb-1.5 lg:pb-0">
                  {SERVICE_CATEGORIES.map((cat) => {
                    const IconComp = cat.icon;
                    const active = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-3 py-2 rounded-full text-xs font-extrabold border flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
                          active
                            ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs'
                            : 'bg-white text-slate-700 border-stone-200 hover:bg-stone-50'
                        }`}
                      >
                        <IconComp className="w-3.5 h-3.5" />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Main 2-Area Grid: Mobile (Ad on top, Pros below) -> Desktop (Pros Left 8 cols, Sticky Ad Sidebar Right 4 cols) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
                {/* SIDEBAR COLUMN (Order 1 on Mobile, Sticky Right Sidebar on Desktop) */}
                <aside className="lg:col-span-4 lg:order-2 lg:sticky lg:top-24 space-y-4">
                  {/* Approved Local Business Partner Ad Carousel (Max 5, Local Town First) */}
                  <div
                    onTouchStart={handleAdTouchStart}
                    onTouchEnd={handleAdTouchEnd}
                    className="bg-amber-50/90 border border-amber-300/80 rounded-2xl p-3.5 lg:p-4 space-y-2 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="inline-flex items-center gap-1 bg-amber-400 text-emerald-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                          <Store className="w-3 h-3" />
                          {activeLocalAd ? activeLocalAd.categoryLabel : 'Local Business Partner'}
                        </span>
                        {activeLocalAd &&
                          selectedMunicipality !== 'All Bukidnon' &&
                          (activeLocalAd.towns || '')
                            .toLowerCase()
                            .includes(selectedMunicipality.toLowerCase()) && (
                            <span className="inline-flex items-center gap-0.5 bg-emerald-800 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full">
                              <MapPin className="w-2.5 h-2.5" />
                              {selectedMunicipality}
                            </span>
                          )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowAdModal(true)}
                        className="text-[11px] font-extrabold text-emerald-800 hover:text-emerald-950 shrink-0 cursor-pointer"
                      >
                        {t.postBusinessAd}
                      </button>
                    </div>

                    {activeLocalAd ? (
                      <>
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-extrabold text-sm text-slate-900">
                              {activeLocalAd.businessName}
                            </h3>
                            {activeLocalAd.towns && (
                              <span className="text-[10px] font-bold text-slate-500 inline-flex items-center gap-0.5 shrink-0">
                                <MapPin className="w-3 h-3 text-emerald-700" />
                                {activeLocalAd.towns}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-700 mt-0.5 leading-snug">
                            {activeLocalAd.tagline}
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
                          <span className="inline-flex items-center gap-1 bg-white border border-amber-300 text-emerald-900 text-[11px] font-extrabold px-2.5 py-1 rounded-xl">
                            <Tag className="w-3 h-3 text-amber-600" />
                            Code: {activeLocalAd.promoCode}
                          </span>
                          <span className="text-[11px] font-extrabold text-emerald-900">
                            Contact: {activeLocalAd.contact}
                          </span>
                        </div>

                        {/* Carousel Controls & Dots (Shown when 2 to 5 ads are live) */}
                        {carouselAds.length > 1 && (
                          <div className="flex items-center justify-between pt-2 mt-1 border-t border-amber-200/80">
                            <button
                              type="button"
                              onClick={handlePrevAd}
                              aria-label="Previous Ad"
                              className="p-1 rounded-lg bg-white/80 hover:bg-white border border-amber-200 text-emerald-900 transition-colors cursor-pointer"
                            >
                              <ChevronLeft className="w-3.5 h-3.5" />
                            </button>

                            <div className="flex items-center gap-1.5">
                              {carouselAds.map((ad, idx) => (
                                <button
                                  key={ad.id}
                                  type="button"
                                  onClick={() => setActiveAdIndex(idx)}
                                  aria-label={`View ad ${idx + 1}`}
                                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                                    idx === safeAdIndex
                                      ? 'w-5 bg-emerald-800'
                                      : 'w-1.5 bg-amber-300 hover:bg-amber-400'
                                  }`}
                                />
                              ))}
                              <span className="text-[10px] font-extrabold text-slate-500 ml-1">
                                {safeAdIndex + 1}/{carouselAds.length}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={handleNextAd}
                              aria-label="Next Ad"
                              className="p-1 rounded-lg bg-white/80 hover:bg-white border border-amber-200 text-emerald-900 transition-colors cursor-pointer"
                            >
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </>
                    ) : (
                      <p className="text-xs text-slate-600">
                        I-promote imong tindahan, hardware, eatery, o negosyo diri sa Bukidnon!
                      </p>
                    )}
                  </div>

                  {/* Desktop-Only Quick Pro Onboarding & Trust Card */}
                  <div className="hidden lg:block bg-emerald-950 text-white rounded-2xl p-4 space-y-3 shadow-xs border border-emerald-900">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center shrink-0">
                        <UserPlus className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm leading-tight">
                          Skilled Technician sa Bukidnon?
                        </h4>
                        <p className="text-[11px] text-emerald-200">
                          Libre ang pag-lista sa imong serbisyo!
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-emerald-100/90 leading-relaxed">
                      Dali ka makit-an sa mga customer sa Quezon, Maramag, Valencia, Malaybalay, ug silingang lungsod.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('join')}
                      className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl transition-all cursor-pointer"
                    >
                      Register as a Pro (2 Mins)
                    </button>
                  </div>
                </aside>

                {/* MAIN PRO DIRECTORY COLUMN (Order 2 on Mobile, Left 8 Cols on Desktop) */}
                <section className="lg:col-span-8 lg:order-1 space-y-3">
                  {/* Results Header */}
                  <div className="flex items-center justify-between text-xs">
                    <p className="font-bold text-slate-600">
                      Showing{' '}
                      <span className="text-slate-900 font-extrabold">
                        {filteredTechnicians.length}
                      </span>{' '}
                      Pros{' '}
                      {selectedMunicipality === 'All Bukidnon'
                        ? 'sa Bukidnon'
                        : `sa ${selectedMunicipality}`}
                    </p>
                    {(selectedMunicipality !== 'All Bukidnon' ||
                      selectedCategory !== 'All Trades' ||
                      searchQuery ||
                      verifiedOnly) && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedMunicipality('All Bukidnon');
                          setSelectedCategory('All Trades');
                          setSearchQuery('');
                          setVerifiedOnly(false);
                        }}
                        className="font-extrabold text-emerald-800 hover:underline cursor-pointer"
                      >
                        Reset Filters
                      </button>
                    )}
                  </div>

                  {/* Technician Cards Grid (1 col on Mobile, 2 cols on Tablet/Desktop) */}
                  {filteredTechnicians.length === 0 ? (
                    <div className="bg-white border border-stone-200 rounded-2xl p-8 text-center space-y-2">
                      <SlidersHorizontal className="w-7 h-7 text-slate-400 mx-auto" />
                      <p className="font-extrabold text-sm text-slate-800">
                        Walay nakit-ang technician sa imong filter
                      </p>
                      <p className="text-xs text-slate-500">
                        Sulayi og pili ang "Tibuok Bukidnon" o lain nga trade category.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {filteredTechnicians.map((tech) => (
                        <div
                          key={tech.id}
                          className="bg-white border border-stone-200 hover:border-emerald-300 rounded-2xl p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-3"
                        >
                          <div className="space-y-3">
                            {/* Top Row: Clickable Profile Header */}
                            <div className="flex items-start justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => openProfileModal(tech.id)}
                                className="flex items-center gap-3 min-w-0 text-left group flex-1 cursor-pointer"
                              >
                                <div
                                  className={`w-11 h-11 rounded-2xl ${tech.avatarBg} text-white font-black text-sm flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                                >
                                  {tech.initials}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <h3 className="font-extrabold text-sm text-slate-900 truncate group-hover:text-emerald-800 transition-colors">
                                    {tech.displayName}
                                  </h3>
                                  <p className="text-xs font-bold text-emerald-800">
                                    {tech.category}
                                  </p>
                                  <div className="flex items-center gap-1.5 text-[11px] text-slate-600 mt-0.5 flex-wrap">
                                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                                    <span className="font-extrabold text-slate-800">
                                      {tech.rating}
                                    </span>
                                    <span>•</span>
                                    <span>{tech.jobsCompleted} jobs</span>
                                    <span className="inline-flex items-center text-[10px] font-extrabold text-emerald-700 group-hover:underline ml-0.5">
                                      Profile & Reviews
                                      <ChevronRight className="w-3 h-3" />
                                    </span>
                                  </div>
                                </div>
                              </button>

                              <span
                                className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full shrink-0 border ${
                                  tech.availableToday
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                    : 'bg-stone-100 text-slate-500 border-stone-200'
                                }`}
                              >
                                {tech.availableToday ? `● ${t.availableNow}` : t.busy}
                              </span>
                            </div>

                            {/* Trust Badges */}
                            <div className="flex flex-wrap items-center gap-1.5">
                              {tech.verifiedId && (
                                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold px-2 py-0.5 rounded-lg">
                                  <ShieldCheck className="w-3 h-3" />
                                  Verified ID
                                </span>
                              )}
                              {tech.tesdaBadge && (
                                <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-900 border border-amber-200 text-[10px] font-extrabold px-2 py-0.5 rounded-lg">
                                  <Award className="w-3 h-3 text-amber-600" />
                                  {tech.tesdaBadge}
                                </span>
                              )}
                            </div>

                            {/* Bio */}
                            <p className="text-xs text-slate-600 leading-relaxed">{tech.bio}</p>
                          </div>

                          <div className="space-y-2.5">
                            {/* Rate & Location Box */}
                            <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-2.5 flex items-center justify-between gap-2 text-xs">
                              <div>
                                <p className="font-black text-emerald-900">{tech.startingRate}</p>
                                <p className="text-[10px] text-slate-500">{tech.rateDetail}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-extrabold text-slate-800 inline-flex items-center gap-1">
                                  <MapPin className="w-3 h-3 text-emerald-700" />
                                  {tech.baseBarangay}
                                </p>
                                <p className="text-[10px] text-slate-500">
                                  {tech.baseMunicipality}
                                </p>
                              </div>
                            </div>

                            {/* Latest Verified Review (Clickable to View All Reviews) */}
                            {tech.reviews && tech.reviews.length > 0 && (
                              <button
                                type="button"
                                onClick={() => openProfileModal(tech.id)}
                                className="w-full text-left bg-emerald-50/50 hover:bg-emerald-50 border border-emerald-100 rounded-xl px-3 py-2 text-[11px] text-slate-700 transition-colors cursor-pointer"
                              >
                                <span className="italic">"{tech.reviews[0].text}"</span>{' '}
                                <span className="font-extrabold text-emerald-950">
                                  — {tech.reviews[0].author}
                                </span>
                              </button>
                            )}

                            {/* Action Buttons */}
                            <div className="grid grid-cols-2 gap-2 pt-0.5">
                              <button
                                type="button"
                                onClick={() => openBookingModal(tech)}
                                className="py-2.5 px-3 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
                              >
                                <Calendar className="w-3.5 h-3.5" />
                                <span>{t.bookService}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setCopiedSms(false);
                                  setFallbackTech(tech);
                                }}
                                className="py-2.5 px-3 bg-stone-100 hover:bg-stone-200 text-slate-800 border border-stone-200 text-xs font-extrabold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                              >
                                <Phone className="w-3.5 h-3.5 text-emerald-800" />
                                <span>{t.smsCall}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </>
          )}

          {/* TAB 2: LOCAL HIRING POSTS (2-Column Grid on Desktop) */}
          {activeTab === 'jobs' && (
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-emerald-900 text-white rounded-2xl lg:rounded-3xl p-4 lg:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                    Bukidnon Local Hiring
                  </span>
                  <h2 className="font-extrabold text-base lg:text-xl leading-tight">
                    Bakante nga Trabaho sa mga Tindahan ug Negosyo
                  </h2>
                  <p className="text-xs lg:text-sm text-emerald-100/90">
                    Direkta nga kontaka ang employer via Call o SMS. Libre ang pag-apply!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAdModal(true)}
                  className="self-start lg:self-auto px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl shrink-0 cursor-pointer"
                >
                  + Promote Local Business
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {hiringPosts.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white border border-stone-200 hover:border-emerald-300 rounded-2xl p-4 shadow-xs space-y-2.5 transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block text-[10px] font-extrabold uppercase bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
                          {job.jobType}
                        </span>
                        <h3 className="font-extrabold text-sm text-slate-900 mt-1">{job.title}</h3>
                        <p className="text-xs font-bold text-emerald-800">{job.companyName}</p>
                      </div>
                      <span className="text-xs font-black text-emerald-900 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-xl shrink-0">
                        {job.payRate}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-stone-100">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                        {job.barangay}, {job.municipality}
                      </span>
                      <a
                        href={`tel:${job.contactPhone.replace(/[^0-9+]/g, '')}`}
                        className="inline-flex items-center gap-1 font-extrabold text-emerald-800 hover:underline"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        {job.contactPhone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: MY BOOKINGS (Centered 2-Column Grid on Desktop) */}
          {activeTab === 'bookings' && (
            <div className="max-w-4xl mx-auto space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-extrabold text-base lg:text-xl text-slate-900">
                  Imong mga Bookings
                </h2>
                <span className="text-xs font-bold text-slate-500">{bookings.length} total</span>
              </div>

              {bookings.length === 0 ? (
                <div className="bg-white border border-stone-200 rounded-2xl p-8 text-center space-y-3">
                  <ClipboardList className="w-8 h-8 text-emerald-700 mx-auto" />
                  <div>
                    <p className="font-extrabold text-sm text-slate-900">
                      Wala pa kay booking karon
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Pili og verified technician sa Micro-Jobs tab aron mag-book.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('directory')}
                    className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold rounded-xl cursor-pointer"
                  >
                    Pangita og Technician
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="bg-white border border-stone-200 rounded-2xl p-4 shadow-xs space-y-2.5 flex flex-col justify-between"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-black text-slate-400">{b.id}</span>
                            <h3 className="font-extrabold text-sm text-slate-900">{b.techName}</h3>
                            <p className="text-xs font-bold text-emerald-800">{b.techCategory}</p>
                          </div>
                          <span className="text-[10px] font-extrabold bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full">
                            {b.status}
                          </span>
                        </div>

                        <div className="bg-stone-50 rounded-xl p-2.5 text-xs text-slate-700 space-y-1">
                          <p>
                            <span className="font-bold">Address:</span> {b.barangay}, {b.municipality} ({b.landmark})
                          </p>
                          <p>
                            <span className="font-bold">Schedule:</span> {b.date} • {b.timeSlot}
                          </p>
                          <p>
                            <span className="font-bold">Issue:</span> {b.issue}
                          </p>
                          <p>
                            <span className="font-bold">Payment:</span> {b.paymentMethod}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        {b.status !== 'Nahuman na (Completed)' ? (
                          <button
                            type="button"
                            onClick={() =>
                              handleAdvanceBookingStatus(b.id, 'Nahuman na (Completed)')
                            }
                            className="flex-1 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold rounded-xl cursor-pointer"
                          >
                            Mark as Completed
                          </button>
                        ) : !b.reviewed ? (
                          <button
                            type="button"
                            onClick={() => setReviewBookingId(b.id)}
                            className="flex-1 py-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold rounded-xl flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Star className="w-3.5 h-3.5" />
                            <span>Rate & Review</span>
                          </button>
                        ) : (
                          <span className="text-xs font-extrabold text-emerald-700 inline-flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" />
                            Reviewed
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: JOIN AS A PRO (2-MINUTE REGISTRATION, CENTERED ON DESKTOP) */}
          {activeTab === 'join' && (
            <form
              onSubmit={handleRegisterPro}
              className="max-w-2xl mx-auto bg-white border border-stone-200 rounded-2xl lg:rounded-3xl p-4 lg:p-6 shadow-xs space-y-4"
            >
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700">
                  Libre nga Registration
                </span>
                <h2 className="font-extrabold text-base lg:text-xl text-slate-900">
                  Apil isip TrabahoNow Pro sa Bukidnon
                </h2>
                <p className="text-xs lg:text-sm text-slate-500 mt-0.5">
                  Ilista imong serbisyo aron dali ka makit-an sa mga silingan nga nangita og trabahante.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Name / Shop Name *
                </label>
                <input
                  type="text"
                  required
                  value={proForm.displayName}
                  onChange={(e) => setProForm({ ...proForm, displayName: e.target.value })}
                  placeholder="e.g., Junry Magbanua"
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Trade / Skill *</label>
                  <select
                    value={proForm.category}
                    onChange={(e) => setProForm({ ...proForm, category: e.target.value })}
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {SERVICE_CATEGORIES.filter((c) => c.id !== 'All Trades').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Base Town *</label>
                  <select
                    value={proForm.baseMunicipality}
                    onChange={(e) => setProForm({ ...proForm, baseMunicipality: e.target.value })}
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Barangay *</label>
                  <input
                    type="text"
                    required
                    value={proForm.baseBarangay}
                    onChange={(e) => setProForm({ ...proForm, baseBarangay: e.target.value })}
                    placeholder="e.g., Brgy. Butong"
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Starting Rate *</label>
                  <input
                    type="text"
                    required
                    value={proForm.startingRate}
                    onChange={(e) => setProForm({ ...proForm, startingRate: e.target.value })}
                    placeholder="e.g., ₱400"
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={proForm.phone}
                    onChange={(e) => setProForm({ ...proForm, phone: e.target.value })}
                    placeholder="0917-xxx-xxxx"
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    TESDA / License (Optional)
                  </label>
                  <input
                    type="text"
                    value={proForm.tesdaBadge}
                    onChange={(e) => setProForm({ ...proForm, tesdaBadge: e.target.value })}
                    placeholder="e.g., TESDA EIM NC II"
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Covered Towns sa Bukidnon
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((town) => {
                    const selected = proForm.coveredTowns.includes(town);
                    return (
                      <button
                        key={town}
                        type="button"
                        onClick={() => handleToggleCoveredTown(town)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                          selected
                            ? 'bg-emerald-800 text-white border-emerald-800'
                            : 'bg-stone-50 text-slate-600 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        {town}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Short Description of Your Services
                </label>
                <textarea
                  rows={3}
                  value={proForm.bio}
                  onChange={(e) => setProForm({ ...proForm, bio: e.target.value })}
                  placeholder="Unsa imong mga serbisyo ug experience..."
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs lg:text-sm rounded-xl shadow-xs cursor-pointer transition-all"
              >
                I-publish Akong Pro Profile (Libre)
              </button>
            </form>
          )}
        </main>

        {/* ====================================================================
            DESKTOP FOOTER (HIDDEN ON MOBILE)
           ==================================================================== */}
        <footer className="hidden lg:block bg-white border-t border-stone-200 mt-10">
          <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-2.5">
              <TrabahoNowLogo className="w-7 h-7" />
              <span className="font-extrabold text-slate-800">
                Trabaho<span className="text-amber-600">Now</span> Bukidnon
              </span>
              <span>•</span>
              <span>Trusted Local Pros & Micro-Jobs across Bukidnon</span>
            </div>
            <div className="flex items-center gap-4 font-bold">
              <button
                type="button"
                onClick={() => setShowAdModal(true)}
                className="text-emerald-800 hover:underline cursor-pointer"
              >
                Post Business Ad
              </button>
              <button
                type="button"
                onClick={() => {
                  setQrTab('scan');
                  setCopiedLink(false);
                  setShowQrModal(true);
                }}
                className="text-emerald-800 hover:underline cursor-pointer"
              >
                QR Code & Flyer
              </button>
            </div>
          </div>
        </footer>

        {/* ====================================================================
            MODAL: PRO PROFILE & CUSTOMER REVIEWS
           ==================================================================== */}
        {profileTech && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-sm sm:max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl border border-stone-200 max-h-[90vh] flex flex-col">
              {/* Modal Header */}
              <div className="bg-emerald-950 text-white px-5 py-4 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-2xl ${profileTech.avatarBg} text-white font-black text-base flex items-center justify-center shrink-0 border-2 border-amber-400/80`}
                  >
                    {profileTech.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-extrabold text-base leading-tight truncate">
                      {profileTech.displayName}
                    </h3>
                    <p className="text-xs font-bold text-amber-300 mt-0.5">
                      {profileTech.category}
                    </p>
                    <p className="text-[11px] text-emerald-200 inline-flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      {profileTech.baseBarangay}, {profileTech.baseMunicipality}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setProfileTechId(null)}
                  className="bg-emerald-900 hover:bg-emerald-800 p-1.5 rounded-full text-emerald-100 shrink-0 cursor-pointer"
                  aria-label="Close profile"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Profile Body */}
              <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
                {/* Key Stats */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-2.5">
                    <p className="font-black text-sm text-slate-900 inline-flex items-center justify-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                      {profileTech.rating}
                    </p>
                    <p className="text-[10px] font-bold text-slate-500">Rating</p>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-2.5">
                    <p className="font-black text-sm text-emerald-950">
                      {profileTech.jobsCompleted}
                    </p>
                    <p className="text-[10px] font-bold text-slate-500">Jobs Done</p>
                  </div>
                  <div className="bg-stone-50 border border-stone-200 rounded-2xl p-2.5">
                    <p className="font-black text-sm text-slate-900">
                      {profileTech.reviews ? profileTech.reviews.length : 0}
                    </p>
                    <p className="text-[10px] font-bold text-slate-500">Reviews</p>
                  </div>
                </div>

                {/* Badges & Availability */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${
                      profileTech.availableToday
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-stone-100 text-slate-500 border-stone-200'
                    }`}
                  >
                    {profileTech.availableToday ? `● ${t.availableNow}` : t.busy}
                  </span>
                  {profileTech.verifiedId && (
                    <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                      <ShieldCheck className="w-3 h-3" />
                      Verified ID
                    </span>
                  )}
                  {profileTech.tesdaBadge && (
                    <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-900 border border-amber-200 text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                      <Award className="w-3 h-3 text-amber-600" />
                      {profileTech.tesdaBadge}
                    </span>
                  )}
                </div>

                {/* About & Pricing Details */}
                <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 space-y-2 text-xs">
                  <p className="text-slate-700 leading-relaxed">{profileTech.bio}</p>
                  <div className="border-t border-stone-200 pt-2 space-y-1">
                    <p className="text-slate-700">
                      <span className="font-extrabold text-emerald-900">Rate:</span>{' '}
                      {profileTech.startingRate} ({profileTech.rateDetail})
                    </p>
                    <p className="text-slate-700">
                      <span className="font-extrabold text-emerald-900">Travel Fee:</span>{' '}
                      {profileTech.travelFee}
                    </p>
                    <div className="pt-1">
                      <p className="font-extrabold text-emerald-900 mb-1">Covered Towns:</p>
                      <div className="flex flex-wrap gap-1">
                        {profileTech.coveredTowns.map((town) => (
                          <span
                            key={town}
                            className="bg-white border border-stone-200 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-full"
                          >
                            {town}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const techToBook = profileTech;
                      setProfileTechId(null);
                      openBookingModal(techToBook);
                    }}
                    className="py-2.5 px-3 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold rounded-xl flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{t.bookService}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const techToCall = profileTech;
                      setProfileTechId(null);
                      setCopiedSms(false);
                      setFallbackTech(techToCall);
                    }}
                    className="py-2.5 px-3 bg-stone-100 hover:bg-stone-200 text-slate-800 border border-stone-200 text-xs font-extrabold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-800" />
                    <span>{t.smsCall}</span>
                  </button>
                </div>

                {/* Customer Reviews Section */}
                <div className="space-y-2.5 pt-1 border-t border-stone-200">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-xs text-slate-900 uppercase tracking-wider">
                      Customer Reviews ({profileTech.reviews ? profileTech.reviews.length : 0})
                    </h4>
                    <button
                      type="button"
                      onClick={() => setShowProfileReviewForm((v) => !v)}
                      className="text-[11px] font-extrabold text-emerald-800 hover:underline cursor-pointer"
                    >
                      {showProfileReviewForm ? 'Cancel' : '+ Write a Review'}
                    </button>
                  </div>

                  {/* Inline Write a Review Form */}
                  {showProfileReviewForm && (
                    <form
                      onSubmit={handleSubmitProfileReview}
                      className="bg-amber-50/70 border border-amber-200 rounded-2xl p-3 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-slate-700">Your Rating:</span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() =>
                                setProfileReviewForm((prev) => ({ ...prev, rating: star }))
                              }
                              className="p-0.5 cursor-pointer"
                            >
                              <Star
                                className={`w-5 h-5 ${
                                  star <= profileReviewForm.rating
                                    ? 'text-amber-500 fill-amber-400'
                                    : 'text-stone-300'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <input
                        type="text"
                        required
                        value={profileReviewForm.author}
                        onChange={(e) =>
                          setProfileReviewForm((prev) => ({ ...prev, author: e.target.value }))
                        }
                        placeholder="Imong ngalan ug barangay (e.g., Maria, Butong)"
                        className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs"
                      />

                      <textarea
                        rows={2}
                        required
                        value={profileReviewForm.comment}
                        onChange={(e) =>
                          setProfileReviewForm((prev) => ({ ...prev, comment: e.target.value }))
                        }
                        placeholder="Kumusta ang iyang serbisyo?"
                        className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs"
                      />

                      <button
                        type="submit"
                        className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                      >
                        Post Review
                      </button>
                    </form>
                  )}

                  {/* Reviews List */}
                  {!profileTech.reviews || profileTech.reviews.length === 0 ? (
                    <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 text-center text-xs text-slate-500">
                      Wala pay written review si {profileTech.displayName}. Ikaw una nga mo-rate!
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {profileTech.reviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="bg-emerald-50/40 border border-emerald-100 rounded-2xl p-3 space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-extrabold text-xs text-emerald-950">
                              {rev.author}
                            </span>
                            <span className="inline-flex items-center gap-0.5 text-[11px] font-black text-amber-600">
                              <Star className="w-3 h-3 text-amber-500 fill-amber-400" />
                              {rev.rating}.0
                            </span>
                          </div>
                          <p className="text-xs text-slate-700 leading-relaxed">"{rev.text}"</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: LANDMARK-BASED BOOKING FORM
           ==================================================================== */}
        {bookingTech && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <form
              onSubmit={handleSubmitBooking}
              className="bg-white w-full max-w-sm sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase text-emerald-700">
                    Book Service
                  </p>
                  <h3 className="font-extrabold text-base text-slate-900">
                    {bookingTech.displayName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingTech(null)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={bookingForm.customerName}
                    onChange={(e) =>
                      setBookingForm({ ...bookingForm, customerName: e.target.value })
                    }
                    placeholder="Juan Dela Cruz"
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
                    placeholder="0917-xxx-xxxx"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Town *</label>
                  <select
                    value={bookingForm.municipality}
                    onChange={(e) =>
                      setBookingForm({ ...bookingForm, municipality: e.target.value })
                    }
                    className="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  >
                    {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Barangay *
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
                  Landmark / Purok
                </label>
                <input
                  type="text"
                  value={bookingForm.landmark}
                  onChange={(e) =>
                    setBookingForm({ ...bookingForm, landmark: e.target.value })
                  }
                  placeholder="e.g., Atbang sa Brgy. Hall, green gate"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Unsay ipaayo / serbisyo?
                </label>
                <textarea
                  rows={2}
                  value={bookingForm.issue}
                  onChange={(e) => setBookingForm({ ...bookingForm, issue: e.target.value })}
                  placeholder="e.g., Pa-cleaning sa 1 window-type aircon"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
              >
                Send Booking Request
              </button>
            </form>
          </div>
        )}

        {/* ====================================================================
            MODAL: SMS / CALL DIRECT CONTACT DRAWER
           ==================================================================== */}
        {fallbackTech && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-sm rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">
                    {fallbackTech.displayName}
                  </h3>
                  <p className="text-xs font-bold text-emerald-800">{fallbackTech.phone}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setFallbackTech(null)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${fallbackTech.phone.replace(/[^0-9+]/g, '')}`}
                  className="py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopySms(fallbackTech)}
                  className="py-2.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedSms ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedSms ? 'Copied!' : 'Copy SMS'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: VERIFIED REVIEW FORM
           ==================================================================== */}
        {reviewBookingId && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <form
              onSubmit={handleSubmitReview}
              className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900">Rate Your Pro</h3>
                <button
                  type="button"
                  onClick={() => setReviewBookingId(null)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 py-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                    className="p-1 cursor-pointer"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= reviewForm.rating
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-stone-300'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <textarea
                rows={3}
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                placeholder="Isulat imong feedback sa serbisyo..."
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
              />

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
              >
                Post Verified Review
              </button>
            </form>
          </div>
        )}

        {/* ====================================================================
            MODAL: LOGIN & SIGN UP (DIRECT GOOGLE SIGN-IN, FACEBOOK & EMAIL)
           ==================================================================== */}
        {showAuthModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-sm sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <TrabahoNowLogo className="w-9 h-9 shrink-0" />
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900 leading-tight">
                      {currentUser
                        ? 'Imong Account'
                        : authMode === 'signup'
                        ? 'Sign Up sa TrabahoNow'
                        : 'Log In sa TrabahoNow'}
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      {currentUser
                        ? 'Auto-fill imong bookings ug saved profile'
                        : 'Gamita imong Google, Facebook, o Email'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowAuthModal(false);
                    setAuthStep('choose');
                    setAuthError('');
                  }}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {currentUser ? (
                <div className="space-y-3.5">
                  <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-3.5 flex items-center gap-3">
                    {currentUser.avatarUrl ? (
                      <img
                        src={currentUser.avatarUrl}
                        alt={currentUser.name}
                        className="w-11 h-11 rounded-full object-cover border-2 border-emerald-700 shrink-0"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-emerald-800 text-amber-300 font-black text-sm flex items-center justify-center shrink-0">
                        {currentUser.initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-extrabold text-sm text-slate-900 truncate">
                        {currentUser.name}
                      </p>
                      <p className="text-xs text-slate-600 truncate">
                        {currentUser.email || currentUser.phone}
                      </p>
                      <span className="inline-block mt-1 text-[10px] font-extrabold uppercase tracking-wider bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded">
                        Signed in via {currentUser.provider}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out / Logout</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Log In / Sign Up Mode Switcher */}
                  <div className="grid grid-cols-2 bg-stone-100 p-1 rounded-2xl border border-stone-200">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('login');
                        setAuthError('');
                      }}
                      className={`py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                        authMode === 'login'
                          ? 'bg-emerald-800 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Log In
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('signup');
                        setAuthError('');
                      }}
                      className={`py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                        authMode === 'signup'
                          ? 'bg-emerald-800 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Sign Up
                    </button>
                  </div>

                  {/* Error Message Alert */}
                  {authError && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl p-2.5 text-[11px] font-semibold flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>{authError}</span>
                    </div>
                  )}

                  {authStep === 'choose' ? (
                    <div className="space-y-2.5">
                      {/* Direct Google Sign-In Button (Shows "Sign in to TrabahoNow" — zero .supabase.co!) */}
                      {GOOGLE_CLIENT_ID && googleGsiReady ? (
                        <div className="w-full flex justify-center">
                          <div ref={googleBtnRef} className="w-full flex justify-center min-h-[40px]" />
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={authLoading}
                          onClick={() => handleOAuthLogin('google')}
                          className="w-full py-2.5 px-4 bg-white hover:bg-stone-50 disabled:opacity-60 text-slate-800 border border-stone-300 font-extrabold text-xs rounded-xl flex items-center justify-center gap-2.5 shadow-xs transition-all cursor-pointer"
                        >
                          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fill="#4285F4"
                              d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                            />
                            <path
                              fill="#34A853"
                              d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
                            />
                            <path
                              fill="#EA4335"
                              d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                            />
                          </svg>
                          <span>
                            {authMode === 'signup' ? 'Sign up with Google' : 'Continue with Google'}
                          </span>
                        </button>
                      )}

                      {/* Continue with Facebook (Real Supabase OAuth) */}
                      <button
                        type="button"
                        disabled={authLoading}
                        onClick={() => handleOAuthLogin('facebook')}
                        className="w-full py-2.5 px-4 bg-[#1877F2] hover:bg-[#166FE5] disabled:opacity-60 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2.5 shadow-xs transition-all cursor-pointer"
                      >
                        <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                        <span>
                          {authMode === 'signup'
                            ? 'Sign up with Facebook'
                            : 'Continue with Facebook'}
                        </span>
                      </button>

                      <div className="flex items-center gap-2 py-1">
                        <div className="h-px bg-stone-200 flex-1" />
                        <span className="text-[10px] font-bold uppercase text-slate-400">or</span>
                        <div className="h-px bg-stone-200 flex-1" />
                      </div>

                      {/* Email & Password Option */}
                      <button
                        type="button"
                        onClick={() => {
                          setAuthError('');
                          setAuthStep('email');
                        }}
                        className="w-full py-2.5 px-4 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                      >
                        <Mail className="w-4 h-4 text-amber-300" />
                        <span>
                          {authMode === 'signup'
                            ? 'Sign up with Email & Password'
                            : 'Log in with Email & Password'}
                        </span>
                      </button>

                      <p className="text-[10px] text-center text-slate-400 pt-1">
                        Libre ang pag-browse bisan walay login. Para lang ni sa paspas nga booking ug saved account.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleEmailAuth} className="space-y-3">
                      {authMode === 'signup' && (
                        <>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              required
                              value={authName}
                              onChange={(e) => setAuthName(e.target.value)}
                              placeholder="e.g., Juan Dela Cruz"
                              className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                              Mobile Number (Optional)
                            </label>
                            <input
                              type="tel"
                              value={authPhone}
                              onChange={(e) => setAuthPhone(e.target.value)}
                              placeholder="0917-123-4567"
                              className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                            />
                          </div>
                        </>
                      )}

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={authEmail}
                          onChange={(e) => setAuthEmail(e.target.value)}
                          placeholder="name@gmail.com"
                          className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Password *
                        </label>
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={authPassword}
                          onChange={(e) => setAuthPassword(e.target.value)}
                          placeholder="Minimum 6 characters"
                          className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setAuthStep('choose');
                            setAuthError('');
                          }}
                          className="px-3.5 py-2.5 bg-stone-100 hover:bg-stone-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={authLoading}
                          className="flex-1 py-2.5 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                        >
                          {authLoading
                            ? 'Please wait...'
                            : authMode === 'signup'
                            ? 'Create Account'
                            : 'Log In'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: POST LOCAL BUSINESS AD (NO MENTION OF OWNER)
           ==================================================================== */}
        {showAdModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <form
              onSubmit={handleSubmitLocalAd}
              className="bg-white w-full max-w-sm sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase text-amber-600">
                    Local Business Partner
                  </p>
                  <h3 className="font-extrabold text-base text-slate-900">
                    Post Your Business Ad
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAdModal(false)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-[11px] text-slate-700 space-y-1">
                <p className="font-extrabold text-emerald-950">
                  GCash Payment: {OWNER_GCASH_NUMBER}
                </p>
                <p>
                  Send your selected plan via GCash, then enter the GCash Reference # below for verification.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Business / Shop Name *
                </label>
                <input
                  type="text"
                  required
                  value={adForm.businessName}
                  onChange={(e) => setAdForm({ ...adForm, businessName: e.target.value })}
                  placeholder="e.g., Bukidnon Builders & Hardware"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Business Category
                  </label>
                  <select
                    value={adForm.categoryLabel}
                    onChange={(e) =>
                      setAdForm({
                        ...adForm,
                        categoryLabel: e.target.value,
                        customCategory: e.target.value === 'Others' ? adForm.customCategory : ''
                      })
                    }
                    className="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  >
                    {BUSINESS_AD_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Ad Plan
                  </label>
                  <select
                    value={adForm.planTier}
                    onChange={(e) => setAdForm({ ...adForm, planTier: e.target.value })}
                    className="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  >
                    <option value="₱150 / Week">₱150 / Week</option>
                    <option value="₱399 / Month">₱399 / Month</option>
                  </select>
                </div>
              </div>

              {adForm.categoryLabel === 'Others' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Specify Business Category *
                  </label>
                  <input
                    type="text"
                    required
                    value={adForm.customCategory}
                    onChange={(e) => setAdForm({ ...adForm, customCategory: e.target.value })}
                    placeholder="e.g., Bakery, Laundry Shop, Water Refilling"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Town / Address *
                </label>
                <input
                  type="text"
                  required
                  value={adForm.towns}
                  onChange={(e) => setAdForm({ ...adForm, towns: e.target.value })}
                  placeholder="e.g., Quezon, Maramag, Valencia City"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Promo / Offer Details *
                </label>
                <textarea
                  rows={2}
                  required
                  value={adForm.tagline}
                  onChange={(e) => setAdForm({ ...adForm, tagline: e.target.value })}
                  placeholder="e.g., 10% OFF sa tanang hardware supplies karong semana!"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Contact # *
                  </label>
                  <input
                    type="tel"
                    required
                    value={adForm.contact}
                    onChange={(e) => setAdForm({ ...adForm, contact: e.target.value })}
                    placeholder="0917-xxx-xxxx"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Promo Code
                  </label>
                  <input
                    type="text"
                    value={adForm.promoCode}
                    onChange={(e) => setAdForm({ ...adForm, promoCode: e.target.value })}
                    placeholder="BUKIDNON10"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  GCash Reference # *
                </label>
                <input
                  type="text"
                  required
                  value={adForm.paymentRef}
                  onChange={(e) => setAdForm({ ...adForm, paymentRef: e.target.value })}
                  placeholder="e.g., 901234567890"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
              >
                Submit Ad for Approval
              </button>
            </form>
          </div>
        )}

        {/* ====================================================================
            MODAL: QR CODE SHARE & PRINTABLE FLYER
           ==================================================================== */}
        {showQrModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-emerald-800" />
                  <h3 className="font-extrabold text-base text-slate-900">Share TrabahoNow</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowQrModal(false)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 bg-stone-100 p-1 rounded-2xl border border-stone-200">
                <button
                  type="button"
                  onClick={() => setQrTab('scan')}
                  className={`py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                    qrTab === 'scan' ? 'bg-emerald-800 text-white' : 'text-slate-600'
                  }`}
                >
                  Scan QR
                </button>
                <button
                  type="button"
                  onClick={() => setQrTab('poster')}
                  className={`py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                    qrTab === 'poster' ? 'bg-emerald-800 text-white' : 'text-slate-600'
                  }`}
                >
                  Print Flyer
                </button>
              </div>

              <div className="bg-emerald-950 text-white rounded-2xl p-4 text-center space-y-3">
                <p className="text-xs font-black tracking-wide text-amber-400 uppercase">
                  TrabahoNow Bukidnon
                </p>
                <div className="bg-white p-3 rounded-2xl inline-block shadow-md">
                  <img
                    src={QR_IMAGE_URL}
                    alt="TrabahoNow QR Code"
                    className="w-40 h-40 object-contain"
                  />
                </div>
                <p className="text-[11px] text-emerald-100">
                  {qrTab === 'poster'
                    ? 'I-print ug ipapilit sa tindahan, barangay hall, o terminal!'
                    : 'I-scan gamit ang phone camera aron maablihan ang TrabahoNow.'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleCopyAppLink}
                  className="py-2.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print QR</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: INSTALL APP GUIDE (IOS, ANDROID & DESKTOP)
           ==================================================================== */}
        {showInstallGuide && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900">
                  Install TrabahoNow App
                </h3>
                <button
                  type="button"
                  onClick={() => setShowInstallGuide(false)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {isIosDevice ? (
                <ol className="text-xs text-slate-700 space-y-2 list-decimal pl-4">
                  <li>Tap the <strong>Share</strong> button at the bottom of Safari.</li>
                  <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
                  <li>Tap <strong>Add</strong> — TrabahoNow will appear on your home screen!</li>
                </ol>
              ) : (
                <ol className="text-xs text-slate-700 space-y-2 list-decimal pl-4">
                  <li>On Phone: Tap the <strong>three dots (⋮)</strong> in Chrome → <strong>Install app</strong>.</li>
                  <li>On PC/Laptop: Click the <strong>Install icon</strong> in the right side of the Chrome/Edge address bar.</li>
                  <li>Click <strong>Install</strong> — paspas na ablihan bisan kanus-a!</li>
                </ol>
              )}

              <button
                type="button"
                onClick={() => setShowInstallGuide(false)}
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: ADMIN PANEL (SECRET ROUTE #stfyou2026)
           ==================================================================== */}
        {showAdminModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm sm:max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-4 max-h-[85vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-800" />
                  <h3 className="font-extrabold text-base text-slate-900">
                    TrabahoNow Admin Panel
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAdminModal(false)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {!adminUnlocked ? (
                <div className="space-y-3">
                  <p className="text-xs text-slate-600">
                    Enter your 4-digit Admin PIN to manage Business Ads ({pendingAdsCount} pending).
                  </p>
                  <input
                    type="password"
                    value={adminPinInput}
                    onChange={(e) => setAdminPinInput(e.target.value)}
                    placeholder="Enter PIN"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (adminPinInput === ADMIN_PIN) {
                        setAdminUnlocked(true);
                        setAdminPinInput('');
                      } else {
                        triggerToast('Incorrect Admin PIN.');
                      }
                    }}
                    className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                  >
                    Unlock Admin Panel
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-slate-600">
                    Business Ads ({localAds.length} total • {pendingAdsCount} pending)
                  </p>
                  {localAds.map((ad) => (
                    <div
                      key={ad.id}
                      className="bg-stone-50 border border-stone-200 rounded-2xl p-3 space-y-2 text-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-extrabold text-slate-900">{ad.businessName}</p>
                          <p className="text-[11px] text-slate-600">
                            {ad.planTier} • Ref: {ad.paymentRef}
                          </p>
                        </div>
                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                            ad.approved
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {ad.approved ? 'Live' : 'Pending'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleAdApproval(ad.id)}
                          className="flex-1 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-[11px] rounded-lg cursor-pointer"
                        >
                          {ad.approved ? 'Unpublish' : 'Approve & Go Live'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteAd(ad.id)}
                          className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-lg cursor-pointer"
                          aria-label="Delete ad"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ====================================================================
            MOBILE-ONLY BOTTOM NAVIGATION BAR (HIDDEN ON DESKTOP lg+)
           ==================================================================== */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-stone-200 px-2 py-1.5 z-30 flex items-center justify-around">
          {navItems.map((item) => {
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
