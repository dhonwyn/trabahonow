import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  MapPin,
  Phone,
  MessageSquare,
  ShieldCheck,
  Award,
  Star,
  Calendar,
  Clock,
  CheckCircle2,
  X,
  Plus,
  Briefcase,
  UserPlus,
  UserCheck,
  Store,
  Share2,
  QrCode,
  Download,
  ExternalLink,
  Navigation,
  Globe,
  Menu,
  LogIn,
  LogOut,
  Pencil,
  Trash2,
  RefreshCw,
  Lock,
  Sparkles,
  Wrench,
  ChevronRight,
  SlidersHorizontal,
  Smartphone,
  Camera
} from 'lucide-react';

// ============================================================================
// SAFE ENVIRONMENT & SUPABASE REST / AUTH HELPERS
// ============================================================================
const getEnvVar = (key) => {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
      return String(import.meta.env[key]).trim();
    }
  } catch (_) {}
  try {
    if (typeof process !== 'undefined' && process.env && process.env[key]) {
      return String(process.env[key]).trim();
    }
  } catch (_) {}
  return '';
};

const SUPABASE_URL = getEnvVar('VITE_SUPABASE_URL').replace(/\/$/, '');
const SUPABASE_ANON_KEY = getEnvVar('VITE_SUPABASE_ANON_KEY');
const IS_SUPABASE_CONFIGURED = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

async function sbRequest(path, options = {}) {
  if (!IS_SUPABASE_CONFIGURED) {
    return { data: null, error: new Error('Supabase not configured in preview') };
  }
  try {
    const headers = {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${options.token || SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    };
    const res = await fetch(`${SUPABASE_URL}${path}`, {
      method: options.method || 'GET',
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined
    });
    const text = await res.text();
    let parsed = null;
    try {
      parsed = text ? JSON.parse(text) : null;
    } catch (_) {
      parsed = text;
    }
    if (!res.ok) {
      return {
        data: null,
        error: new Error(
          (parsed && (parsed.message || parsed.error_description || parsed.msg || parsed.error)) ||
            `HTTP ${res.status}`
        )
      };
    }
    return { data: parsed, error: null };
  } catch (err) {
    return { data: null, error: err };
  }
}

// ============================================================================
// BUKIDNON CONSTANTS, CATEGORIES & TRANSLATIONS (5 LANGUAGES)
// ============================================================================
const BUKIDNON_MUNICIPALITIES = [
  'Quezon',
  'Maramag',
  'Valencia City',
  'Don Carlos',
  'Malaybalay City',
  'Manolo Fortich',
  'Baungon',
  'Cabanglasan',
  'Damulog',
  'Dangcagan',
  'Impasugong',
  'Kadingilan',
  'Kalilangan',
  'Kibawe',
  'Kitaotao',
  'Lantapan',
  'Libona',
  'Malitbog',
  'Pangantucan',
  'San Fernando',
  'Sumilao',
  'Talakag'
];

const TRADE_CATEGORIES = [
  { id: 'Aircon & Ref', icon: '❄️' },
  { id: 'Electrical & Solar', icon: '⚡' },
  { id: 'Plumbing & Water', icon: '💧' },
  { id: 'Auto & Motor', icon: '🛵' },
  { id: 'Welding & Carpentry', icon: '🔨' },
  { id: 'Glass & Aluminum', icon: '🪟' },
  { id: 'Home Cleaning', icon: '🧹' },
  { id: 'Grass Cutting & Farm', icon: '🌿' },
  { id: 'Appliance Repair', icon: '🔌' },
  { id: 'General Helper', icon: '🧰' }
];

const LANGUAGES = [
  { code: 'bisaya', label: 'Bisaya' },
  { code: 'ilonggo', label: 'Ilonggo' },
  { code: 'maranaw', label: 'Maranaw' },
  { code: 'tagalog', label: 'Tagalog' },
  { code: 'english', label: 'English' }
];

const TRANSLATIONS = {
  bisaya: {
    subtitle: 'TRABAHO UG SERBISYO',
    languageLabel: 'Language',
    navMicroJobs: 'Micro-Jobs',
    navApplyJob: 'Apply a Job',
    navPostJob: 'Post a Job',
    navBookings: 'My Bookings',
    navBuildProfile: 'Build Your Profile',
    navYourProfile: 'Your Profile',
    loginJoin: 'Login/Join',
    installBanner: 'I-install ang TrabahoNow App (Android APK o Home Screen) para mas paspas ablihan!',
    installBtn: 'Install / APK',
    allLgus: 'Tibuok Bukidnon (All LGUs)',
    verifiedOnly: 'Verified ID',
    searchProsPlaceholder: 'Pangita og ngalan, aircon, tubo, Butong...',
    allCategories: 'All Categories',
    showingPros: 'Nagpakita og',
    prosInBukidnon: 'ka Pros sa Bukidnon',
    availableNow: 'Available Karon',
    busyNow: 'Busy Karon',
    reviews: 'Reviews',
    startsAt: 'Starts at',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    share: 'Share',
    localPartnersTitle: 'LOCAL PARTNERS SA BUKIDNON',
    emptyPartnerTitle: 'I-advertise Imong Negosyo sa Bukidnon Diria',
    emptyPartnerDesc:
      'I-promote imong hardware, carenderia, agri-vet, o tindahan sa tibuok Bukidnon sugod sa ₱150 / 2 ka semana.',
    postBusinessAd: '+ Post Business Ad',
    skilledWorkerTag: 'SKILLED WORKER?',
    workerPromoTitle: 'I-lista imong serbisyo sa TrabahoNow sulod sa 2 minutos',
    workerPromoDesc:
      'Direkta makontak sa mga kustomer sa Quezon, Maramag, Valencia, Malaybalay & tibuok Bukidnon.',
    applyJobHeading: 'Apply a Job sa Bukidnon',
    applyJobSubheading:
      'Mga bag-ong job openings gikan sa mga tindahan sa Bukidnon ug online job portals.',
    searchJobsPlaceholder: 'Pangita og job title, tindahan, cashier, driver, helper...',
    allJobsTab: 'All Jobs',
    directBukidnonTab: 'Direct Bukidnon',
    onlinePortalsTab: 'Online Portals',
    applyNow: 'Apply Now',
    readFullDetails: 'Tan-awa ang detalye →',
    jobDetailsTitle: 'JOB DETAILS',
    directions: 'Directions',
    postJobHeading: 'Post a Job Opening (100% Libre)',
    postJobSubheading:
      'Para sa mga tindahan, farm, hardware, ug negosyo sa Bukidnon nga nangita og trabahante.',
    bookingsHeading: 'Akong mga Service Bookings',
    bookingsSubheading: 'Monitor imong gi-book nga trabahante ug pagbilin og review human sa trabaho.',
    buildProfileHeading: 'Himoa Imong Worker Profile',
    yourProfileHeading: 'Imong TrabahoNow Profile',
    footerText: '© 2026 TrabahoNow® — A marketplace for job seekers and employers.'
  },
  ilonggo: {
    subtitle: 'TRABAHO UG SERBISYO',
    languageLabel: 'Language',
    navMicroJobs: 'Micro-Jobs',
    navApplyJob: 'Apply a Job',
    navPostJob: 'Post a Job',
    navBookings: 'My Bookings',
    navBuildProfile: 'Build Your Profile',
    navYourProfile: 'Your Profile',
    loginJoin: 'Login/Join',
    installBanner: 'I-install ang TrabahoNow App (Android APK o Home Screen) para mas madasig buksan!',
    installBtn: 'Install / APK',
    allLgus: 'Bilog nga Bukidnon (All LGUs)',
    verifiedOnly: 'Verified ID',
    searchProsPlaceholder: 'Mangita sang ngalan, aircon, tubo, Butong...',
    allCategories: 'All Categories',
    showingPros: 'Nagapakita sang',
    prosInBukidnon: 'ka Pros sa Bukidnon',
    availableNow: 'Available Subong',
    busyNow: 'Busy Subong',
    reviews: 'Reviews',
    startsAt: 'Sugod sa',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    share: 'Share',
    localPartnersTitle: 'LOCAL PARTNERS SA BUKIDNON',
    emptyPartnerTitle: 'I-advertise ang Imo Negosyo sa Bukidnon Diri',
    emptyPartnerDesc:
      'I-promote ang imo hardware, carenderia, agri-vet, o tindahan sa Bukidnon sugod sa ₱150 / 2 ka semana.',
    postBusinessAd: '+ Post Business Ad',
    skilledWorkerTag: 'SKILLED WORKER?',
    workerPromoTitle: 'I-lista ang imo serbisyo sa TrabahoNow sa sulod sang 2 minutos',
    workerPromoDesc:
      'Direkta makontak sang mga kustomer sa Quezon, Maramag, Valencia, Malaybalay & bilog nga Bukidnon.',
    applyJobHeading: 'Apply a Job sa Bukidnon',
    applyJobSubheading: 'Mga bag-o nga trabaho halin sa mga tindahan sa Bukidnon kag online job portals.',
    searchJobsPlaceholder: 'Mangita sang job title, tindahan, cashier, driver, helper...',
    allJobsTab: 'All Jobs',
    directBukidnonTab: 'Direct Bukidnon',
    onlinePortalsTab: 'Online Portals',
    applyNow: 'Apply Now',
    readFullDetails: 'Tan-awa ang detalye →',
    jobDetailsTitle: 'JOB DETAILS',
    directions: 'Directions',
    postJobHeading: 'Post a Job Opening (100% Libre)',
    postJobSubheading: 'Para sa mga tindahan, farm, hardware, kag negosyo sa Bukidnon nga nagapangita sang trabahante.',
    bookingsHeading: 'Akon mga Service Bookings',
    bookingsSubheading: 'Tan-awa ang imo gin-book nga trabahante kag magbilin sang review.',
    buildProfileHeading: 'Himua ang Imo Worker Profile',
    yourProfileHeading: 'Ang Imo TrabahoNow Profile',
    footerText: '© 2026 TrabahoNow® — A marketplace for job seekers and employers.'
  },
  maranaw: {
    subtitle: 'TRABAHO UG SERBISYO',
    languageLabel: 'Language',
    navMicroJobs: 'Micro-Jobs',
    navApplyJob: 'Apply a Job',
    navPostJob: 'Post a Job',
    navBookings: 'My Bookings',
    navBuildProfile: 'Build Your Profile',
    navYourProfile: 'Your Profile',
    loginJoin: 'Login/Join',
    installBanner: 'I-install so TrabahoNow App (Android APK o Home Screen) para magaan a kabuka on!',
    installBtn: 'Install / APK',
    allLgus: 'Langon a Bukidnon (All LGUs)',
    verifiedOnly: 'Verified ID',
    searchProsPlaceholder: 'Mbanog sa ngaran, aircon, tubo, Butong...',
    allCategories: 'All Categories',
    showingPros: 'Pphakaylaya so',
    prosInBukidnon: 'a Pros sa Bukidnon',
    availableNow: 'Available Imanto',
    busyNow: 'Busy Imanto',
    reviews: 'Reviews',
    startsAt: 'Phagpoon sa',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    share: 'Share',
    localPartnersTitle: 'LOCAL PARTNERS SA BUKIDNON',
    emptyPartnerTitle: 'I-advertise so Negosyo ngka sa Bukidnon Sii',
    emptyPartnerDesc:
      'I-promote so hardware, carenderia, agri-vet, o tindahan ngka sa Bukidnon phoon sa ₱150 / 2 ka pito gawii.',
    postBusinessAd: '+ Post Business Ad',
    skilledWorkerTag: 'SKILLED WORKER?',
    workerPromoTitle: 'I-lista so serbisyo ngka sa TrabahoNow sa 2 minutos',
    workerPromoDesc:
      'Direkta ka a matawagan o ma-text o mga kustomer sa Quezon, Maramag, Valencia & Bukidnon.',
    applyJobHeading: 'Apply a Job sa Bukidnon',
    applyJobSubheading: 'Mga bago a galebek sa mga tindahan sa Bukidnon ago online job portals.',
    searchJobsPlaceholder: 'Mbanog sa job title, tindahan, cashier, driver, helper...',
    allJobsTab: 'All Jobs',
    directBukidnonTab: 'Direct Bukidnon',
    onlinePortalsTab: 'Online Portals',
    applyNow: 'Apply Now',
    readFullDetails: 'Ilaya so detalye →',
    jobDetailsTitle: 'JOB DETAILS',
    directions: 'Directions',
    postJobHeading: 'Post a Job Opening (100% Libre)',
    postJobSubheading: 'Para sa mga tindahan, farm, hardware, ago negosyo sa Bukidnon.',
    bookingsHeading: 'Mga Service Bookings Aken',
    bookingsSubheading: 'Ilaya so inibook ka a maggalebek ago mbagay ka sa review.',
    buildProfileHeading: 'Mbaal ka sa Worker Profile Ngka',
    yourProfileHeading: 'So TrabahoNow Profile Ngka',
    footerText: '© 2026 TrabahoNow® — A marketplace for job seekers and employers.'
  },
  tagalog: {
    subtitle: 'TRABAHO UG SERBISYO',
    languageLabel: 'Language',
    navMicroJobs: 'Micro-Jobs',
    navApplyJob: 'Apply a Job',
    navPostJob: 'Post a Job',
    navBookings: 'My Bookings',
    navBuildProfile: 'Build Your Profile',
    navYourProfile: 'Your Profile',
    loginJoin: 'Login/Join',
    installBanner: 'I-install ang TrabahoNow App (Android APK o Home Screen) para mas mabilis buksan!',
    installBtn: 'Install / APK',
    allLgus: 'Buong Bukidnon (All LGUs)',
    verifiedOnly: 'Verified ID',
    searchProsPlaceholder: 'Maghanap ng pangalan, aircon, tubo, Butong...',
    allCategories: 'All Categories',
    showingPros: 'Nagpapakita ng',
    prosInBukidnon: 'na Pros sa Bukidnon',
    availableNow: 'Available Ngayon',
    busyNow: 'Busy Ngayon',
    reviews: 'Reviews',
    startsAt: 'Simula sa',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    share: 'Share',
    localPartnersTitle: 'LOCAL PARTNERS SA BUKIDNON',
    emptyPartnerTitle: 'I-advertise ang Iyong Negosyo sa Bukidnon Dito',
    emptyPartnerDesc:
      'I-promote ang iyong hardware, carenderia, agri-vet, o tindahan sa buong Bukidnon simula ₱150 / 2 linggo.',
    postBusinessAd: '+ Post Business Ad',
    skilledWorkerTag: 'SKILLED WORKER?',
    workerPromoTitle: 'Ilista ang iyong serbisyo sa TrabahoNow sa loob ng 2 minuto',
    workerPromoDesc:
      'Direktang makokontak ng mga customer sa Quezon, Maramag, Valencia, Malaybalay & buong Bukidnon.',
    applyJobHeading: 'Apply a Job sa Bukidnon',
    applyJobSubheading: 'Mga bagong trabaho mula sa mga tindahan sa Bukidnon at online job portals.',
    searchJobsPlaceholder: 'Maghanap ng job title, tindahan, cashier, driver, helper...',
    allJobsTab: 'All Jobs',
    directBukidnonTab: 'Direct Bukidnon',
    onlinePortalsTab: 'Online Portals',
    applyNow: 'Apply Now',
    readFullDetails: 'Tingnan ang detalye →',
    jobDetailsTitle: 'JOB DETAILS',
    directions: 'Directions',
    postJobHeading: 'Post a Job Opening (100% Libre)',
    postJobSubheading: 'Para sa mga tindahan, farm, hardware, at negosyo sa Bukidnon na naghahanap ng tauhan.',
    bookingsHeading: 'Aking mga Service Bookings',
    bookingsSubheading: 'Subaybayan ang iyong na-book na manggagawa at mag-iwan ng review.',
    buildProfileHeading: 'Gumawa ng Worker Profile',
    yourProfileHeading: 'Ang Iyong TrabahoNow Profile',
    footerText: '© 2026 TrabahoNow® — A marketplace for job seekers and employers.'
  },
  english: {
    subtitle: 'TRABAHO UG SERBISYO',
    languageLabel: 'Language',
    navMicroJobs: 'Micro-Jobs',
    navApplyJob: 'Apply a Job',
    navPostJob: 'Post a Job',
    navBookings: 'My Bookings',
    navBuildProfile: 'Build Your Profile',
    navYourProfile: 'Your Profile',
    loginJoin: 'Login/Join',
    installBanner: 'Install the TrabahoNow App (Android APK or Home Screen) for instant access!',
    installBtn: 'Install / APK',
    allLgus: 'All Bukidnon (All LGUs)',
    verifiedOnly: 'Verified ID',
    searchProsPlaceholder: 'Search name, aircon, plumbing, Butong...',
    allCategories: 'All Categories',
    showingPros: 'Showing',
    prosInBukidnon: 'Pros in Bukidnon',
    availableNow: 'Available Now',
    busyNow: 'Busy Now',
    reviews: 'Reviews',
    startsAt: 'Starts at',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    share: 'Share',
    localPartnersTitle: 'LOCAL PARTNERS IN BUKIDNON',
    emptyPartnerTitle: 'Advertise Your Bukidnon Business Here',
    emptyPartnerDesc:
      'Promote your hardware, eatery, agri-vet, or shop promo across Bukidnon starting at ₱150 / 2 weeks.',
    postBusinessAd: '+ Post Business Ad',
    skilledWorkerTag: 'SKILLED WORKER?',
    workerPromoTitle: 'List your service on TrabahoNow in 2 minutes',
    workerPromoDesc:
      'Get contacted directly by customers in Quezon, Maramag, Valencia, Malaybalay & across Bukidnon.',
    applyJobHeading: 'Apply a Job in Bukidnon',
    applyJobSubheading: 'Direct openings from Bukidnon shops plus synced listings from online job portals.',
    searchJobsPlaceholder: 'Search job title, store, cashier, driver, helper...',
    allJobsTab: 'All Jobs',
    directBukidnonTab: 'Direct Bukidnon',
    onlinePortalsTab: 'Online Portals',
    applyNow: 'Apply Now',
    readFullDetails: 'Read full details →',
    jobDetailsTitle: 'JOB DETAILS',
    directions: 'Directions',
    postJobHeading: 'Post a Job Opening (100% Free)',
    postJobSubheading: 'For Bukidnon shops, farms, hardware stores, and local employers hiring workers.',
    bookingsHeading: 'My Service Bookings',
    bookingsSubheading: 'Track your scheduled pros and leave a verified review after completion.',
    buildProfileHeading: 'Build Your Worker Profile',
    yourProfileHeading: 'Your TrabahoNow Profile',
    footerText: '© 2026 TrabahoNow® — A marketplace for job seekers and employers.'
  }
};

// ============================================================================
// VALIDATION & HELPER UTILITIES
// ============================================================================
function hasMeaningfulWords(text = '', minChars = 3) {
  const clean = String(text || '').trim();
  if (clean.length < minChars) return false;
  // Must contain vowels and letters (blocks random keyboard mashing like "sdfsdfisldfj")
  const hasLetters = /[a-zA-Z]{2,}/.test(clean);
  const hasVowels = /[aeiouAEIOU]/.test(clean);
  const repeatedConsonants = /[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]{6,}/.test(clean);
  return hasLetters && hasVowels && !repeatedConsonants;
}

function isValidPhPhone(phone = '') {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('09')) return true;
  if (digits.length === 12 && digits.startsWith('639')) return true;
  return false;
}

function formatPhPhoneForTel(phone = '') {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.startsWith('63') && digits.length === 12) return `+${digits}`;
  if (digits.startsWith('09') && digits.length === 11) return `+63${digits.slice(1)}`;
  return digits;
}

function buildProSlug(name = '') {
  return String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getInitials(name = '') {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'TN';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function buildGoogleMapsSearchUrl(query = '') {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

// ============================================================================
// STARTER DATA (BUKIDNON PROS & LOCAL HIRING POSTS)
// ============================================================================
const STARTER_WORKERS = [
  {
    id: 'pro-junry-magbanua',
    displayName: 'Junry Magbanua',
    initials: 'JM',
    photoUrl: '',
    avatarBg: 'bg-emerald-800',
    category: 'Aircon & Ref',
    baseMunicipality: 'Quezon',
    baseBarangay: 'Butong',
    coveredTowns: ['Quezon', 'Maramag', 'Don Carlos'],
    startingRate: '₱450',
    rateDetail: 'window-type cleaning',
    travelFee: '+₱100 gawas sa Butong / Poblacion',
    verifiedId: true,
    tesdaBadge: 'TESDA RAC Servicing NC II',
    rating: 4.9,
    jobsCompleted: 28,
    availableToday: true,
    phone: '0917-412-8831',
    bio: 'Window & split-type aircon cleaning, freon charging, and sari-sari store chest freezer repair. Fast response along Sayre Highway.',
    reviews: [
      {
        id: 'rev-101',
        author: 'Maricel D. (Butong, Quezon)',
        rating: 5,
        comment: 'Limpyo kaayo mutrabaho, bugnaw na balik among aircon sa tindahan!',
        date: '2 days ago'
      }
    ],
    ownerEmail: 'starter@trabaho-now.online',
    mapUrl: buildGoogleMapsSearchUrl('Butong Quezon Bukidnon')
  },
  {
    id: 'pro-roldan-caballes',
    displayName: 'Roldan Caballes',
    initials: 'RC',
    photoUrl: '',
    avatarBg: 'bg-amber-700',
    category: 'Electrical & Solar',
    baseMunicipality: 'Valencia City',
    baseBarangay: 'Poblacion',
    coveredTowns: ['Valencia City', 'Maramag', 'Malaybalay City'],
    startingRate: '₱450',
    rateDetail: 'diagnostic & minor breaker fix',
    travelFee: 'Free sa Poblacion Valencia',
    verifiedId: true,
    tesdaBadge: 'TESDA EIM NC II',
    rating: 4.9,
    jobsCompleted: 39,
    availableToday: true,
    phone: '0926-519-4022',
    bio: 'House rewiring, breaker box troubleshooting, and hybrid off-grid solar inverter installation for homes and farms.',
    reviews: [
      {
        id: 'rev-102',
        author: 'Allan P. (Valencia)',
        rating: 5,
        comment: 'Hinlo kaayo ang wiring ug klaro mu-explain sa load calculation.',
        date: '4 days ago'
      }
    ],
    ownerEmail: 'starter@trabaho-now.online',
    mapUrl: buildGoogleMapsSearchUrl('Poblacion Valencia City Bukidnon')
  },
  {
    id: 'pro-dante-sumagaysay',
    displayName: 'Dante Sumagaysay',
    initials: 'DS',
    photoUrl: '',
    avatarBg: 'bg-teal-800',
    category: 'Plumbing & Water',
    baseMunicipality: 'Maramag',
    baseBarangay: 'North Poblacion',
    coveredTowns: ['Maramag', 'Quezon', 'Don Carlos', 'Valencia City'],
    startingRate: '₱350',
    rateDetail: 'leak repair & faucet install',
    travelFee: '+₱80 gawas sa Maramag proper',
    verifiedId: true,
    tesdaBadge: 'TESDA Plumbing NC II',
    rating: 4.8,
    jobsCompleted: 44,
    availableToday: true,
    phone: '0935-882-1940',
    bio: 'Jetmatic & electric water pump repair, overhead water tank piping, CR drain declogging, and PVC/PPR waterline installation.',
    reviews: [
      {
        id: 'rev-103',
        author: 'Kagawad Bong (Dologon)',
        rating: 5,
        comment: 'Abtik kaayo niabot bisan ulan, naayo dayon among water pump.',
        date: '1 week ago'
      }
    ],
    ownerEmail: 'starter@trabaho-now.online',
    mapUrl: buildGoogleMapsSearchUrl('North Poblacion Maramag Bukidnon')
  },
  {
    id: 'pro-noel-batucan',
    displayName: 'Noel Batucan',
    initials: 'NB',
    photoUrl: '',
    avatarBg: 'bg-slate-800',
    category: 'Auto & Motor',
    baseMunicipality: 'Quezon',
    baseBarangay: 'Poblacion',
    coveredTowns: ['Quezon', 'Maramag', 'Kitaotao'],
    startingRate: '₱300',
    rateDetail: 'home-service tune-up & oil change',
    travelFee: '+₱100 rescue outside Poblacion',
    verifiedId: true,
    tesdaBadge: 'TESDA Automotive NC II',
    rating: 4.9,
    jobsCompleted: 52,
    availableToday: true,
    phone: '0906-731-5529',
    bio: 'On-call motorcycle & multicab mechanic. Carburetor/FI cleaning, wiring repair, brake overhaul, and roadside rescue in Quezon.',
    reviews: [
      {
        id: 'rev-104',
        author: 'Jomar T. (Salawagan)',
        rating: 5,
        comment: 'Gi-rescue gyud ko sa highway pagkaguba sa akong motor. Salamat bai!',
        date: '5 days ago'
      }
    ],
    ownerEmail: 'starter@trabaho-now.online',
    mapUrl: buildGoogleMapsSearchUrl('Poblacion Quezon Bukidnon')
  },
  {
    id: 'pro-erwin-macalolot',
    displayName: 'Erwin Macalolot',
    initials: 'EM',
    photoUrl: '',
    avatarBg: 'bg-emerald-900',
    category: 'Welding & Carpentry',
    baseMunicipality: 'Don Carlos',
    baseBarangay: 'Poblacion Sur',
    coveredTowns: ['Don Carlos', 'Maramag', 'Quezon', 'Kadingilan'],
    startingRate: '₱600',
    rateDetail: 'daily rate / per-project quote',
    travelFee: 'Free estimate within Don Carlos',
    verifiedId: true,
    tesdaBadge: 'TESDA SMAW Welding NC II',
    rating: 4.8,
    jobsCompleted: 31,
    availableToday: true,
    phone: '0955-204-7718',
    bio: 'Steel gate fabrication, window grills, roofing trusses, kitchen cabinets, and door lock/hinge repairs.',
    reviews: [
      {
        id: 'rev-105',
        author: 'Rhea M. (Don Carlos)',
        rating: 5,
        comment: 'Lig-on kaayo pagkabuhat among steel gate ug barato ra ang labor.',
        date: '1 week ago'
      }
    ],
    ownerEmail: 'starter@trabaho-now.online',
    mapUrl: buildGoogleMapsSearchUrl('Don Carlos Bukidnon')
  },
  {
    id: 'pro-alvin-daligdig',
    displayName: 'Alvin Daligdig',
    initials: 'AD',
    photoUrl: '',
    avatarBg: 'bg-cyan-800',
    category: 'Glass & Aluminum',
    baseMunicipality: 'Malaybalay City',
    baseBarangay: 'Casisang',
    coveredTowns: ['Malaybalay City', 'Valencia City', 'Impasugong', 'Lantapan'],
    startingRate: '₱500',
    rateDetail: 'sliding window roller & screen fix',
    travelFee: '+₱150 outside Malaybalay proper',
    verifiedId: true,
    tesdaBadge: '',
    rating: 4.9,
    jobsCompleted: 24,
    availableToday: true,
    phone: '0915-648-3310',
    bio: 'Custom aluminum sliding windows, storefront glass doors, mosquito screen framing, and jalousie blade replacement.',
    reviews: [
      {
        id: 'rev-106',
        author: 'Doc Liza (Casisang)',
        rating: 5,
        comment: 'Exacto kaayo ang sukod sa sliding window ug limpyo ang sealant.',
        date: '2 weeks ago'
      }
    ],
    ownerEmail: 'starter@trabaho-now.online',
    mapUrl: buildGoogleMapsSearchUrl('Casisang Malaybalay City Bukidnon')
  },
  {
    id: 'pro-jennifer-palomar',
    displayName: 'Jennifer Palomar',
    initials: 'JP',
    photoUrl: '',
    avatarBg: 'bg-rose-800',
    category: 'Home Cleaning',
    baseMunicipality: 'Valencia City',
    baseBarangay: 'Bagontaas',
    coveredTowns: ['Valencia City', 'Maramag', 'Quezon'],
    startingRate: '₱400',
    rateDetail: 'half-day general house cleaning',
    travelFee: '+₱80 outside Valencia proper',
    verifiedId: true,
    tesdaBadge: 'TESDA Housekeeping NC II',
    rating: 5.0,
    jobsCompleted: 36,
    availableToday: true,
    phone: '0967-319-8804',
    bio: 'Deep house cleaning, post-renovation cleanup, boarding house turnover cleaning, and laundry/ironing assistance.',
    reviews: [
      {
        id: 'rev-107',
        author: 'Maam Grace (Bagontaas)',
        rating: 5,
        comment: 'Kasaligan ug sinaw kaayo ang balay pagkahuman. Recommended!',
        date: '3 days ago'
      }
    ],
    ownerEmail: 'starter@trabaho-now.online',
    mapUrl: buildGoogleMapsSearchUrl('Bagontaas Valencia City Bukidnon')
  },
  {
    id: 'pro-bernardo-umpad',
    displayName: 'Bernardo Umpad',
    initials: 'BU',
    photoUrl: '',
    avatarBg: 'bg-green-800',
    category: 'Grass Cutting & Farm',
    baseMunicipality: 'Quezon',
    baseBarangay: 'Butong',
    coveredTowns: ['Quezon', 'Maramag', 'Don Carlos'],
    startingRate: '₱450',
    rateDetail: 'with own grasscutter & fuel',
    travelFee: 'Free within Butong & nearby barangays',
    verifiedId: true,
    tesdaBadge: '',
    rating: 4.8,
    jobsCompleted: 41,
    availableToday: true,
    phone: '0948-902-1165',
    bio: 'Residential lot grass cutting, tree pruning, backyard clearing, and coconut/banana farm maintenance with heavy-duty brushcutter.',
    reviews: [
      {
        id: 'rev-108',
        author: 'Nong Cardo (Butong)',
        rating: 5,
        comment: 'Paspas kaayo mutabas ug kompleto na sa gamit.',
        date: '6 days ago'
      }
    ],
    ownerEmail: 'starter@trabaho-now.online',
    mapUrl: buildGoogleMapsSearchUrl('Butong Quezon Bukidnon')
  }
];

const STARTER_JOBS = [
  {
    id: 'job-quezon-agrivet-cashier',
    jobType: 'Full-Time',
    title: 'Sales Clerk / Cashier',
    companyName: 'Quezon Agri-Vet & Farm Supply',
    description:
      'Assist walk-in customers, handle daily cash sales, and help organize store inventory.\n• Schedule: Mon–Sat, 7:30 AM – 5:00 PM\n• Honest, polite, and willing to learn POS system\n• Preferably residing near Butong or Poblacion, Quezon',
    payRate: '₱450 / adlaw',
    barangay: 'Butong',
    municipality: 'Quezon',
    contactPhone: '0917-842-3109',
    applyUrl: '',
    sourceName: 'Direct Employer',
    ownerEmail: 'starter@trabaho-now.online',
    mapUrl: buildGoogleMapsSearchUrl('Butong Quezon Bukidnon')
  },
  {
    id: 'job-maramag-rider',
    jobType: 'Part-Time / On-Call',
    title: 'Delivery & Pabili Rider (With Own Motor)',
    companyName: 'Maramag Express Padala',
    description:
      'Pick up and deliver parcels, groceries, and food orders around Maramag & nearby towns.\n• Must have own motorcycle and valid driver’s license\n• Daily cash payout + fuel allowance\n• Smartphone with mobile data required',
    payRate: '₱500–₱800 / adlaw',
    barangay: 'North Poblacion',
    municipality: 'Maramag',
    contactPhone: '0936-501-9942',
    applyUrl: '',
    sourceName: 'Direct Employer',
    ownerEmail: 'starter@trabaho-now.online',
    mapUrl: buildGoogleMapsSearchUrl('Maramag Bukidnon')
  },
  {
    id: 'job-valencia-hardware-helper',
    jobType: 'Full-Time',
    title: 'Hardware Helper / Stockman',
    companyName: 'Valencia Central Lumber & Hardware',
    description:
      'Load/unload construction supplies, arrange warehouse stocks, and assist delivery trucks.\n• Honest and physically fit\n• Free lunch + SSS/PhilHealth benefits after probationary period',
    payRate: '₱460 / adlaw',
    barangay: 'Poblacion',
    municipality: 'Valencia City',
    contactPhone: '0927-614-2088',
    applyUrl: '',
    sourceName: 'Direct Employer',
    ownerEmail: 'starter@trabaho-now.online',
    mapUrl: buildGoogleMapsSearchUrl('Valencia City Bukidnon')
  }
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Navigation & UI Preferences
  const [activeTab, setActiveTab] = useState('services'); // 'services' | 'hiring' | 'post-job' | 'bookings' | 'register'
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('tn_lang') || 'bisaya';
    } catch (_) {
      return 'bisaya';
    }
  });
  const [fontScale, setFontScale] = useState(() => {
    try {
      return Number(localStorage.getItem('tn_font_scale')) || 100;
    } catch (_) {
      return 100;
    }
  });
  const [showInstallBanner, setShowInstallBanner] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filters
  const [selectedMunicipality, setSelectedMunicipality] = useState('ALL');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const [jobMunicipality, setJobMunicipality] = useState('ALL');
  const [jobSearchQuery, setJobSearchQuery] = useState('');
  const [jobSourceFilter, setJobSourceFilter] = useState('ALL'); // 'ALL' | 'DIRECT' | 'EXTERNAL'

  // Core Data States
  const [workers, setWorkers] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('tn_workers') || 'null');
      return Array.isArray(saved) && saved.length > 0 ? saved : STARTER_WORKERS;
    } catch (_) {
      return STARTER_WORKERS;
    }
  });

  const [jobs, setJobs] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('tn_jobs') || 'null');
      return Array.isArray(saved) && saved.length > 0 ? saved : STARTER_JOBS;
    } catch (_) {
      return STARTER_JOBS;
    }
  });

  const [localAds, setLocalAds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('tn_ads') || '[]');
      if (!Array.isArray(saved)) return [];
      return saved.filter(
        (ad) => hasMeaningfulWords(ad.businessName) && hasMeaningfulWords(ad.tagline)
      );
    } catch (_) {
      return [];
    }
  });

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('tn_bookings') || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch (_) {
      return [];
    }
  });

  // Auth State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('tn_user') || 'null');
    } catch (_) {
      return null;
    }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'signup'
  const [authForm, setAuthForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: ''
  });
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // Modals & Interactive States
  const [toastMsg, setToastMsg] = useState('');
  const [bookingTech, setBookingTech] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    customerName: '',
    customerPhone: '',
    municipality: 'Quezon',
    barangay: 'Butong',
    landmark: '',
    issue: '',
    scheduleDate: new Date().toISOString().split('T')[0],
    timeSlot: 'Morning (8:00 AM – 12:00 PM)',
    paymentMethod: 'Cash Human sa Trabaho'
  });
  const [lastConfirmedBooking, setLastConfirmedBooking] = useState(null);

  const [reviewsModalWorker, setReviewsModalWorker] = useState(null);
  const [reviewFormBooking, setReviewFormBooking] = useState(null);
  const [reviewDraft, setReviewDraft] = useState({ rating: 5, comment: '' });

  const [selectedJobDetail, setSelectedJobDetail] = useState(null);
  const [editingJob, setEditingJob] = useState(null);
  const [editingWorker, setEditingWorker] = useState(null);

  const [adModalOpen, setAdModalOpen] = useState(false);
  const [adForm, setAdForm] = useState({
    businessName: '',
    categoryLabel: 'Hardware & Construction',
    tagline: '',
    towns: 'Quezon & Maramag',
    promoCode: 'BUKIDNON',
    contact: '',
    planTier: '₱150 / 2 Weeks',
    paymentRef: '',
    mapUrl: ''
  });

  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState(null);

  // Admin Maintenance (#stfyou2026 or 5x logo tap)
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState('');
  const [adminTab, setAdminTab] = useState('ads'); // 'ads' | 'jobs' | 'workers'
  const [cloudStats, setCloudStats] = useState({
    connected: IS_SUPABASE_CONFIGURED,
    ads: 0,
    jobs: 0,
    workers: 0,
    bookings: 0,
    lastChecked: ''
  });
  const [syncingWebJobs, setSyncingWebJobs] = useState(false);
  const logoTapCount = useRef(0);
  const logoTapTimer = useRef(null);

  // Build Your Profile Form State
  const [proForm, setProForm] = useState({
    displayName: '',
    phone: '',
    category: 'Aircon & Ref',
    baseMunicipality: 'Quezon',
    baseBarangay: 'Butong',
    coveredTowns: ['Quezon', 'Maramag'],
    startingRate: '₱450',
    rateDetail: 'base service rate',
    travelFee: '+₱100 gawas sa Poblacion',
    tesdaBadge: '',
    bio: '',
    mapUrl: '',
    photoUrl: '',
    availableToday: true
  });

  // Post a Job Form State
  const [newJobForm, setNewJobForm] = useState({
    title: '',
    companyName: '',
    jobType: 'Full-Time',
    municipality: 'Quezon',
    barangay: 'Butong',
    payRate: '₱450 / adlaw',
    contactPhone: '',
    applyUrl: '',
    mapUrl: '',
    description: ''
  });

  const t = TRANSLATIONS[lang] || TRANSLATIONS.bisaya;

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? '' : prev));
    }, 3600);
  };

  // Persist Preferences
  useEffect(() => {
    try {
      localStorage.setItem('tn_lang', lang);
    } catch (_) {}
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('tn_font_scale', String(fontScale));
    } catch (_) {}
  }, [fontScale]);

  useEffect(() => {
    try {
      localStorage.setItem('tn_workers', JSON.stringify(workers));
    } catch (_) {}
  }, [workers]);

  useEffect(() => {
    try {
      localStorage.setItem('tn_jobs', JSON.stringify(jobs));
    } catch (_) {}
  }, [jobs]);

  useEffect(() => {
    try {
      localStorage.setItem('tn_ads', JSON.stringify(localAds));
    } catch (_) {}
  }, [localAds]);

  useEffect(() => {
    try {
      localStorage.setItem('tn_bookings', JSON.stringify(bookings));
    } catch (_) {}
  }, [bookings]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('tn_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('tn_user');
      }
    } catch (_) {}
  }, [currentUser]);

  // Check URL hash (#stfyou2026), OAuth callback (#access_token=...), and query params (?pro= or ?job=)
  useEffect(() => {
    const handleUrlState = async () => {
      const rawHash = window.location.hash || '';
      if (rawHash === '#stfyou2026') {
        setAdminOpen(true);
      }

      // Handle Supabase OAuth redirect (#access_token=... or #error_description=...)
      if (rawHash.includes('access_token=') || rawHash.includes('error=')) {
        const hashParams = new URLSearchParams(rawHash.replace(/^#/, ''));
        const oauthErr = hashParams.get('error_description') || hashParams.get('error');
        const accessToken = hashParams.get('access_token');

        if (oauthErr) {
          setAuthError(decodeURIComponent(oauthErr.replace(/\+/g, ' ')));
          setAuthModalOpen(true);
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
          return;
        }

        if (accessToken && IS_SUPABASE_CONFIGURED) {
          const userRes = await sbRequest('/auth/v1/user', { token: accessToken });
          if (!userRes.error && userRes.data?.email) {
            const meta = userRes.data.user_metadata || {};
            const fullName =
              meta.full_name ||
              meta.name ||
              userRes.data.email.split('@')[0];
            setCurrentUser({
              id: userRes.data.id || `oauth-${Date.now()}`,
              fullName,
              email: userRes.data.email,
              phone: meta.phone || '',
              accessToken
            });
            showToast(`Welcome, ${fullName}!`);
          }
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      }

      // Handle direct share links (?job=... or ?pro=...)
      const searchParams = new URLSearchParams(window.location.search || '');
      const jobIdParam = searchParams.get('job');
      const proSlugParam = searchParams.get('pro');
      if (jobIdParam) {
        setActiveTab('hiring');
      } else if (proSlugParam) {
        setActiveTab('services');
        setSearchQuery(proSlugParam.replace(/-/g, ' '));
      }
    };

    handleUrlState();
    window.addEventListener('hashchange', handleUrlState);
    return () => window.removeEventListener('hashchange', handleUrlState);
  }, []);

  // ============================================================================
  // SUPABASE CLOUD SYNC
  // ============================================================================
  const refreshFromCloud = async () => {
    if (!IS_SUPABASE_CONFIGURED) return;
    try {
      const [adsRes, workersRes, jobsRes, bookingsRes] = await Promise.all([
        sbRequest('/rest/v1/local_ads?select=*&order=created_at.desc'),
        sbRequest('/rest/v1/workers?select=*&order=created_at.desc'),
        sbRequest('/rest/v1/hiring_posts?select=*&order=created_at.desc'),
        sbRequest('/rest/v1/bookings?select=*&order=created_at.desc')
      ]);

      const nowTime = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });

      const hasErrors = adsRes.error || workersRes.error || jobsRes.error || bookingsRes.error;

      // 1. Sync Ads (If cloud has 0 ads, clear stale/deleted ads from localStorage immediately!)
      if (!adsRes.error && Array.isArray(adsRes.data)) {
        const mappedAds = adsRes.data
          .map((row) => ({
            id: row.id,
            businessName: row.business_name,
            categoryLabel: row.category_label,
            tagline: row.tagline,
            towns: row.towns || 'Bukidnon',
            promoCode: row.promo_code || 'BUKIDNON',
            contact: row.contact,
            planTier: row.plan_tier || '₱150 / 2 Weeks',
            paymentRef: row.payment_ref || '',
            approved: Boolean(row.approved),
            mapUrl: row.map_url || ''
          }))
          .filter((ad) => hasMeaningfulWords(ad.businessName) && hasMeaningfulWords(ad.tagline));
        setLocalAds(mappedAds);
      }

      // 2. Sync Workers
      if (!workersRes.error && Array.isArray(workersRes.data)) {
        const mappedWorkers = workersRes.data.map((row) => ({
          id: row.id,
          displayName: row.display_name,
          initials: row.initials || getInitials(row.display_name),
          photoUrl: row.photo_url || '',
          avatarBg: row.avatar_bg || 'bg-emerald-800',
          category: row.category,
          baseMunicipality: row.base_municipality,
          baseBarangay: row.base_barangay || 'Poblacion',
          coveredTowns: Array.isArray(row.covered_towns) ? row.covered_towns : [row.base_municipality],
          startingRate: row.starting_rate,
          rateDetail: row.rate_detail || 'base service rate',
          travelFee: row.travel_fee || '+₱100 gawas sa Poblacion',
          verifiedId: Boolean(row.verified_id),
          tesdaBadge: row.tesda_badge || '',
          rating: Number(row.rating) || 5.0,
          jobsCompleted: Number(row.jobs_completed) || 1,
          availableToday: row.available_today !== false,
          phone: row.phone,
          bio: row.bio || '',
          reviews: Array.isArray(row.reviews) ? row.reviews : [],
          ownerEmail: row.owner_email || '',
          mapUrl: row.map_url || ''
        }));

        if (mappedWorkers.length > 0) {
          const cloudIds = new Set(mappedWorkers.map((w) => w.id));
          const merged = [
            ...mappedWorkers,
            ...STARTER_WORKERS.filter((sw) => !cloudIds.has(sw.id))
          ];
          setWorkers(merged);
        }
      }

      // 3. Sync Jobs
      if (!jobsRes.error && Array.isArray(jobsRes.data)) {
        const mappedJobs = jobsRes.data.map((row) => ({
          id: row.id,
          jobType: row.job_type || 'Full-Time',
          title: row.title,
          companyName: row.company_name,
          description: row.description || '',
          payRate: row.pay_rate || 'Competitive / See details',
          barangay: row.barangay || '',
          municipality: row.municipality || 'Bukidnon',
          contactPhone: row.contact_phone || '',
          applyUrl: row.apply_url || '',
          sourceName: row.source_name || 'Direct Employer',
          expiresAt: row.expires_at || '',
          ownerEmail: row.owner_email || '',
          mapUrl: row.map_url || ''
        }));

        if (mappedJobs.length > 0) {
          const cloudJobIds = new Set(mappedJobs.map((j) => j.id));
          const mergedJobs = [
            ...mappedJobs,
            ...STARTER_JOBS.filter((sj) => !cloudJobIds.has(sj.id))
          ];
          setJobs(mergedJobs);
        }
      }

      // 4. Sync Bookings
      if (!bookingsRes.error && Array.isArray(bookingsRes.data) && bookingsRes.data.length > 0) {
        const mappedBookings = bookingsRes.data.map((row) => ({
          id: row.id,
          techId: row.tech_id,
          techName: row.tech_name,
          techCategory: row.tech_category || '',
          techPhone: row.tech_phone || '',
          customerName: row.customer_name,
          customerPhone: row.customer_phone,
          municipality: row.municipality || 'Quezon',
          barangay: row.barangay || 'Poblacion',
          landmark: row.landmark || '',
          issue: row.issue || '',
          scheduleDate: row.schedule_date || '',
          timeSlot: row.time_slot || '',
          paymentMethod: row.payment_method || 'Cash Human sa Trabaho',
          status: row.status || 'Confirmed',
          reviewed: Boolean(row.reviewed)
        }));
        setBookings(mappedBookings);
      }

      setCloudStats({
        connected: !hasErrors,
        ads: Array.isArray(adsRes.data) ? adsRes.data.length : 0,
        jobs: Array.isArray(jobsRes.data) ? jobsRes.data.length : 0,
        workers: Array.isArray(workersRes.data) ? workersRes.data.length : 0,
        bookings: Array.isArray(bookingsRes.data) ? bookingsRes.data.length : 0,
        lastChecked: nowTime
      });
    } catch (_) {}
  };

  useEffect(() => {
    refreshFromCloud();
  }, []);

  // ============================================================================
  // DERIVED DATA & FILTERED LISTS
  // ============================================================================
  const userWorkerProfile = useMemo(() => {
    if (!currentUser?.email) return null;
    const emailLower = currentUser.email.toLowerCase();
    return workers.find((w) => (w.ownerEmail || '').toLowerCase() === emailLower) || null;
  }, [workers, currentUser]);

  const approvedAds = useMemo(() => {
    return localAds.filter((ad) => ad.approved);
  }, [localAds]);

  const filteredWorkers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return workers.filter((w) => {
      if (verifiedOnly && !w.verifiedId) return false;
      if (selectedCategory !== 'ALL' && w.category !== selectedCategory) return false;
      if (selectedMunicipality !== 'ALL') {
        const coversTown =
          w.baseMunicipality === selectedMunicipality ||
          (Array.isArray(w.coveredTowns) && w.coveredTowns.includes(selectedMunicipality));
        if (!coversTown) return false;
      }
      if (q) {
        const hay = `${w.displayName} ${w.category} ${w.baseMunicipality} ${w.baseBarangay} ${w.bio} ${w.tesdaBadge}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [workers, verifiedOnly, selectedCategory, selectedMunicipality, searchQuery]);

  const filteredJobs = useMemo(() => {
    const q = jobSearchQuery.trim().toLowerCase();
    const list = jobs.filter((job) => {
      const isExternal = Boolean(job.applyUrl) || job.ownerEmail === 'auto-sync@trabaho-now.online';
      if (jobSourceFilter === 'DIRECT' && isExternal) return false;
      if (jobSourceFilter === 'EXTERNAL' && !isExternal) return false;

      if (jobMunicipality !== 'ALL') {
        const hayLoc = `${job.municipality} ${job.barangay} ${job.title}`.toLowerCase();
        if (!hayLoc.includes(jobMunicipality.replace(' City', '').toLowerCase())) return false;
      }
      if (q) {
        const hay = `${job.title} ${job.companyName} ${job.municipality} ${job.barangay} ${job.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    // Direct Bukidnon local employers always appear first
    return [...list].sort((a, b) => {
      const aExt = Boolean(a.applyUrl) || a.ownerEmail === 'auto-sync@trabaho-now.online' ? 1 : 0;
      const bExt = Boolean(b.applyUrl) || b.ownerEmail === 'auto-sync@trabaho-now.online' ? 1 : 0;
      return aExt - bExt;
    });
  }, [jobs, jobMunicipality, jobSearchQuery, jobSourceFilter]);

  const directJobsCount = useMemo(
    () =>
      jobs.filter((j) => !j.applyUrl && j.ownerEmail !== 'auto-sync@trabaho-now.online').length,
    [jobs]
  );
  const externalJobsCount = useMemo(
    () =>
      jobs.filter((j) => Boolean(j.applyUrl) || j.ownerEmail === 'auto-sync@trabaho-now.online')
        .length,
    [jobs]
  );

  const canManageWorker = (worker) => {
    if (adminUnlocked) return true;
    if (!currentUser?.email || !worker?.ownerEmail) return false;
    return currentUser.email.toLowerCase() === worker.ownerEmail.toLowerCase();
  };

  const canManageJob = (job) => {
    if (adminUnlocked) return true;
    if (!currentUser?.email || !job?.ownerEmail) return false;
    return currentUser.email.toLowerCase() === job.ownerEmail.toLowerCase();
  };

  // ============================================================================
  // AUTH HANDLERS (GOOGLE, FACEBOOK & EMAIL)
  // ============================================================================
  const handleOAuthLogin = async (provider) => {
    setAuthError('');
    if (IS_SUPABASE_CONFIGURED) {
      setAuthLoading(true);
      try {
        // Verify whether Google/Facebook is enabled in Supabase before redirecting away
        const settingsRes = await sbRequest('/auth/v1/settings');
        const externalProviders = settingsRes.data?.external || null;
        if (externalProviders && externalProviders[provider] === false) {
          const label = provider === 'google' ? 'Google' : 'Facebook';
          setAuthError(
            `${label} login is not activated yet on the server. Please create/sign in with your Email & Password below (takes 10 seconds)!`
          );
          setAuthModalOpen(true);
          setAuthLoading(false);
          return;
        }
      } catch (_) {}
      setAuthLoading(false);

      const redirectTo = encodeURIComponent(window.location.origin);
      window.location.href = `${SUPABASE_URL}/auth/v1/authorize?provider=${provider}&redirect_to=${redirectTo}`;
      return;
    }

    const demoUser = {
      id: `user-${provider}-${Date.now()}`,
      fullName: provider === 'google' ? 'Bukidnon Member (Google)' : 'Bukidnon Member (Facebook)',
      email: `${provider}.member@trabaho-now.online`,
      phone: ''
    };
    setCurrentUser(demoUser);
    setAuthModalOpen(false);
    showToast(`Signed in with ${provider === 'google' ? 'Google' : 'Facebook'}!`);
  };

  const handleEmailAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    const email = authForm.email.trim().toLowerCase();
    const password = authForm.password;
    if (!email || !password || password.length < 6) {
      setAuthError('Please enter a valid email address and a password with at least 6 characters.');
      return;
    }
    if (authMode === 'signup' && !authForm.fullName.trim()) {
      setAuthError('Please enter your Full Name.');
      return;
    }

    setAuthLoading(true);
    try {
      if (IS_SUPABASE_CONFIGURED) {
        if (authMode === 'signup') {
          const res = await sbRequest('/auth/v1/signup', {
            method: 'POST',
            body: {
              email,
              password,
              data: {
                full_name: authForm.fullName.trim(),
                phone: authForm.phone.trim()
              }
            }
          });
          if (res.error) {
            setAuthError(res.error.message);
            setAuthLoading(false);
            return;
          }

          const returnedUser = res.data?.user || res.data;
          // Supabase returns empty identities array when email is already registered
          if (Array.isArray(returnedUser?.identities) && returnedUser.identities.length === 0) {
            setAuthError('This email is already registered. Please switch to "Sign In" above.');
            setAuthLoading(false);
            return;
          }

          let accessToken = res.data?.access_token || res.data?.session?.access_token || '';

          // If signup didn't return a session token directly, try signing in immediately
          if (!accessToken) {
            const loginTry = await sbRequest('/auth/v1/token?grant_type=password', {
              method: 'POST',
              body: { email, password }
            });
            if (!loginTry.error && loginTry.data?.access_token) {
              accessToken = loginTry.data.access_token;
            } else if (
              loginTry.error &&
              /confirm/i.test(loginTry.error.message || '')
            ) {
              setAuthError(
                'Account created! Please check your email inbox and click the confirmation link before signing in.'
              );
              setAuthMode('signin');
              setAuthLoading(false);
              return;
            }
          }

          const userObj = {
            id: returnedUser?.id || `u-${Date.now()}`,
            fullName: authForm.fullName.trim(),
            email,
            phone: authForm.phone.trim(),
            accessToken
          };
          setCurrentUser(userObj);
          setAuthModalOpen(false);
          showToast('Account created! Welcome to TrabahoNow Bukidnon.');
        } else {
          const res = await sbRequest('/auth/v1/token?grant_type=password', {
            method: 'POST',
            body: { email, password }
          });
          if (res.error) {
            setAuthError(res.error.message);
            setAuthLoading(false);
            return;
          }
          const meta = res.data?.user?.user_metadata || {};
          const userObj = {
            id: res.data?.user?.id || `u-${Date.now()}`,
            fullName: meta.full_name || email.split('@')[0],
            email,
            phone: meta.phone || '',
            accessToken: res.data?.access_token || ''
          };
          setCurrentUser(userObj);
          setAuthModalOpen(false);
          showToast(`Maayong pagbalik, ${userObj.fullName}!`);
        }
      } else {
        const displayName =
          authMode === 'signup' ? authForm.fullName.trim() : email.split('@')[0];
        setCurrentUser({
          id: `local-${Date.now()}`,
          fullName: displayName,
          email,
          phone: authForm.phone.trim()
        });
        setAuthModalOpen(false);
        showToast(
          authMode === 'signup'
            ? 'Account created! You can now build your profile.'
            : `Signed in as ${displayName}`
        );
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setMobileMenuOpen(false);
    showToast('Signed out.');
  };

  // ============================================================================
  // PROFILE CREATION, EDITING & AVAILABILITY TOGGLE
  // ============================================================================
  const handleProPhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxSide = 320;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL('image/jpeg', 0.8);
        setProForm((prev) => ({ ...prev, photoUrl: compressed }));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleRegisterPro = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      setAuthMode('signup');
      setAuthModalOpen(true);
      return;
    }
    if (!hasMeaningfulWords(proForm.displayName, 2)) {
      showToast('Palihog isulat ang imong tinuod nga ngalan.');
      return;
    }
    if (!isValidPhPhone(proForm.phone)) {
      showToast('Palihog isulat ang sakto nga 11-digit PH mobile number (09XX...).');
      return;
    }

    const newPro = {
      id: `pro-${buildProSlug(proForm.displayName)}-${Date.now().toString().slice(-4)}`,
      displayName: proForm.displayName.trim(),
      initials: getInitials(proForm.displayName),
      photoUrl: proForm.photoUrl || '',
      avatarBg: 'bg-emerald-800',
      category: proForm.category,
      baseMunicipality: proForm.baseMunicipality,
      baseBarangay: proForm.baseBarangay.trim() || 'Poblacion',
      coveredTowns:
        proForm.coveredTowns.length > 0 ? proForm.coveredTowns : [proForm.baseMunicipality],
      startingRate: proForm.startingRate.trim() || '₱400',
      rateDetail: proForm.rateDetail.trim() || 'base service rate',
      travelFee: proForm.travelFee.trim() || '+₱100 gawas sa Poblacion',
      verifiedId: false,
      tesdaBadge: proForm.tesdaBadge.trim(),
      rating: 5.0,
      jobsCompleted: 1,
      availableToday: proForm.availableToday,
      phone: proForm.phone.trim(),
      bio:
        proForm.bio.trim() ||
        `Reliable ${proForm.category} specialist serving ${proForm.baseMunicipality} & nearby Bukidnon towns.`,
      reviews: [],
      ownerEmail: currentUser.email,
      mapUrl:
        proForm.mapUrl.trim() ||
        buildGoogleMapsSearchUrl(`${proForm.baseBarangay} ${proForm.baseMunicipality} Bukidnon`)
    };

    setWorkers((prev) => [newPro, ...prev]);

    if (IS_SUPABASE_CONFIGURED) {
      await sbRequest('/rest/v1/workers', {
        method: 'POST',
        headers: { Prefer: 'return=minimal' },
        body: {
          id: newPro.id,
          display_name: newPro.displayName,
          initials: newPro.initials,
          photo_url: newPro.photoUrl,
          avatar_bg: newPro.avatarBg,
          category: newPro.category,
          base_municipality: newPro.baseMunicipality,
          base_barangay: newPro.baseBarangay,
          covered_towns: newPro.coveredTowns,
          starting_rate: newPro.startingRate,
          rate_detail: newPro.rateDetail,
          travel_fee: newPro.travelFee,
          verified_id: newPro.verifiedId,
          tesda_badge: newPro.tesdaBadge,
          rating: newPro.rating,
          jobs_completed: newPro.jobsCompleted,
          available_today: newPro.availableToday,
          phone: newPro.phone,
          bio: newPro.bio,
          reviews: newPro.reviews,
          owner_email: newPro.ownerEmail,
          map_url: newPro.mapUrl
        }
      });
    }

    showToast('Live na imong TrabahoNow Profile! Pwede na ka ma-kontak sa mga kustomer.');
  };

  const handleToggleWorkerAvailability = async (worker) => {
    const nextAvail = !worker.availableToday;
    setWorkers((prev) =>
      prev.map((w) => (w.id === worker.id ? { ...w, availableToday: nextAvail } : w))
    );
    if (IS_SUPABASE_CONFIGURED) {
      await sbRequest(`/rest/v1/workers?id=eq.${encodeURIComponent(worker.id)}`, {
        method: 'PATCH',
        headers: { Prefer: 'return=minimal' },
        body: { available_today: nextAvail }
      });
    }
    showToast(nextAvail ? 'Status: Available Karon!' : 'Status: Busy Karon');
  };

  const handleSaveEditedWorker = async (e) => {
    e.preventDefault();
    if (!editingWorker) return;
    setWorkers((prev) => prev.map((w) => (w.id === editingWorker.id ? editingWorker : w)));
    if (IS_SUPABASE_CONFIGURED) {
      await sbRequest(`/rest/v1/workers?id=eq.${encodeURIComponent(editingWorker.id)}`, {
        method: 'PATCH',
        headers: { Prefer: 'return=minimal' },
        body: {
          display_name: editingWorker.displayName,
          category: editingWorker.category,
          base_municipality: editingWorker.baseMunicipality,
          base_barangay: editingWorker.baseBarangay,
          starting_rate: editingWorker.startingRate,
          travel_fee: editingWorker.travelFee,
          phone: editingWorker.phone,
          bio: editingWorker.bio,
          verified_id: editingWorker.verifiedId,
          available_today: editingWorker.availableToday,
          map_url: editingWorker.mapUrl
        }
      });
    }
    setEditingWorker(null);
    showToast('Worker profile updated!');
  };

  // ============================================================================
  // BOOKINGS & CUSTOMER REVIEWS
  // ============================================================================
  const openBookingModal = (worker) => {
    setBookingTech(worker);
    setLastConfirmedBooking(null);
    setBookingForm((prev) => ({
      ...prev,
      customerName: prev.customerName || currentUser?.fullName || '',
      customerPhone: prev.customerPhone || currentUser?.phone || '',
      municipality: worker.baseMunicipality || 'Quezon',
      barangay: worker.baseBarangay || 'Butong'
    }));
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!bookingTech) return;
    if (!hasMeaningfulWords(bookingForm.customerName, 2)) {
      showToast('Palihog isulat ang imong ngalan.');
      return;
    }
    if (!isValidPhPhone(bookingForm.customerPhone)) {
      showToast('Palihog isulat ang sakto nga 11-digit mobile number (09XX...).');
      return;
    }

    const newBooking = {
      id: `bk-${Date.now()}`,
      techId: bookingTech.id,
      techName: bookingTech.displayName,
      techCategory: bookingTech.category,
      techPhone: bookingTech.phone,
      customerName: bookingForm.customerName.trim(),
      customerPhone: bookingForm.customerPhone.trim(),
      municipality: bookingForm.municipality,
      barangay: bookingForm.barangay.trim() || 'Poblacion',
      landmark: bookingForm.landmark.trim(),
      issue: bookingForm.issue.trim() || `${bookingTech.category} service request`,
      scheduleDate: bookingForm.scheduleDate,
      timeSlot: bookingForm.timeSlot,
      paymentMethod: bookingForm.paymentMethod,
      status: 'Confirmed',
      reviewed: false
    };

    setBookings((prev) => [newBooking, ...prev]);
    setLastConfirmedBooking(newBooking);

    if (IS_SUPABASE_CONFIGURED) {
      await sbRequest('/rest/v1/bookings', {
        method: 'POST',
        headers: { Prefer: 'return=minimal' },
        body: {
          id: newBooking.id,
          tech_id: newBooking.techId,
          tech_name: newBooking.techName,
          tech_category: newBooking.techCategory,
          tech_phone: newBooking.techPhone,
          customer_name: newBooking.customerName,
          customer_phone: newBooking.customerPhone,
          municipality: newBooking.municipality,
          barangay: newBooking.barangay,
          landmark: newBooking.landmark,
          issue: newBooking.issue,
          schedule_date: newBooking.scheduleDate,
          time_slot: newBooking.timeSlot,
          payment_method: newBooking.paymentMethod,
          status: newBooking.status,
          reviewed: false
        }
      });
    }

    showToast(`Confirmed na imong booking kang ${bookingTech.displayName}!`);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewFormBooking) return;
    const targetWorker = workers.find((w) => w.id === reviewFormBooking.techId);
    if (!targetWorker) return;

    const newRev = {
      id: `rev-${Date.now()}`,
      author: `${reviewFormBooking.customerName} (${reviewFormBooking.municipality})`,
      rating: Number(reviewDraft.rating) || 5,
      comment: reviewDraft.comment.trim() || 'Maayo ug kasaligan mutrabaho!',
      date: 'Just now'
    };

    const updatedReviews = [newRev, ...(targetWorker.reviews || [])];
    const avgRating =
      Math.round(
        (updatedReviews.reduce((acc, r) => acc + Number(r.rating || 5), 0) / updatedReviews.length) *
          10
      ) / 10;

    setWorkers((prev) =>
      prev.map((w) =>
        w.id === targetWorker.id
          ? {
              ...w,
              reviews: updatedReviews,
              rating: avgRating,
              jobsCompleted: (Number(w.jobsCompleted) || 1) + 1
            }
          : w
      )
    );
    setBookings((prev) =>
      prev.map((b) =>
        b.id === reviewFormBooking.id ? { ...b, status: 'Completed', reviewed: true } : b
      )
    );

    if (IS_SUPABASE_CONFIGURED) {
      await sbRequest(`/rest/v1/workers?id=eq.${encodeURIComponent(targetWorker.id)}`, {
        method: 'PATCH',
        headers: { Prefer: 'return=minimal' },
        body: {
          reviews: updatedReviews,
          rating: avgRating,
          jobs_completed: (Number(targetWorker.jobsCompleted) || 1) + 1
        }
      });
      await sbRequest(`/rest/v1/bookings?id=eq.${encodeURIComponent(reviewFormBooking.id)}`, {
        method: 'PATCH',
        headers: { Prefer: 'return=minimal' },
        body: { status: 'Completed', reviewed: true }
      });
    }

    setReviewFormBooking(null);
    setReviewDraft({ rating: 5, comment: '' });
    showToast('Salamat sa imong review!');
  };

  // ============================================================================
  // JOB POSTING, EDITING & SHARING
  // ============================================================================
  const handleCreateJob = async (e) => {
    e.preventDefault();
    if (!hasMeaningfulWords(newJobForm.title, 3) || !hasMeaningfulWords(newJobForm.companyName, 2)) {
      showToast('Palihog isulat ang sakto nga Job Title ug Store/Company Name.');
      return;
    }
    if (!newJobForm.contactPhone.trim() && !newJobForm.applyUrl.trim()) {
      showToast('Palihog pagbutang og Contact Phone o Online Apply Link.');
      return;
    }

    const created = {
      id: `job-${Date.now()}`,
      jobType: newJobForm.jobType,
      title: newJobForm.title.trim(),
      companyName: newJobForm.companyName.trim(),
      description:
        newJobForm.description.trim() ||
        'Walk-in or call/text employer directly for interview schedule and requirements.',
      payRate: newJobForm.payRate.trim() || 'Competitive / See details',
      barangay: newJobForm.barangay.trim() || 'Poblacion',
      municipality: newJobForm.municipality,
      contactPhone: newJobForm.contactPhone.trim(),
      applyUrl: newJobForm.applyUrl.trim(),
      sourceName: 'Direct Employer',
      ownerEmail: currentUser?.email || 'employer@trabaho-now.online',
      mapUrl:
        newJobForm.mapUrl.trim() ||
        buildGoogleMapsSearchUrl(
          `${newJobForm.companyName} ${newJobForm.barangay} ${newJobForm.municipality} Bukidnon`
        )
    };

    setJobs((prev) => [created, ...prev]);

    if (IS_SUPABASE_CONFIGURED) {
      await sbRequest('/rest/v1/hiring_posts', {
        method: 'POST',
        headers: { Prefer: 'return=minimal' },
        body: {
          id: created.id,
          job_type: created.jobType,
          title: created.title,
          company_name: created.companyName,
          description: created.description,
          pay_rate: created.payRate,
          barangay: created.barangay,
          municipality: created.municipality,
          contact_phone: created.contactPhone,
          apply_url: created.applyUrl,
          source_name: created.sourceName,
          owner_email: created.ownerEmail,
          map_url: created.mapUrl
        }
      });
    }

    setNewJobForm({
      title: '',
      companyName: '',
      jobType: 'Full-Time',
      municipality: 'Quezon',
      barangay: 'Butong',
      payRate: '₱450 / adlaw',
      contactPhone: '',
      applyUrl: '',
      mapUrl: '',
      description: ''
    });
    setActiveTab('hiring');
    showToast('Published na imong Job Opening sa Apply a Job!');
  };

  const handleSaveEditedJob = async (e) => {
    e.preventDefault();
    if (!editingJob) return;
    setJobs((prev) => prev.map((j) => (j.id === editingJob.id ? editingJob : j)));
    if (IS_SUPABASE_CONFIGURED) {
      await sbRequest(`/rest/v1/hiring_posts?id=eq.${encodeURIComponent(editingJob.id)}`, {
        method: 'PATCH',
        headers: { Prefer: 'return=minimal' },
        body: {
          title: editingJob.title,
          company_name: editingJob.companyName,
          job_type: editingJob.jobType,
          municipality: editingJob.municipality,
          barangay: editingJob.barangay,
          pay_rate: editingJob.payRate,
          contact_phone: editingJob.contactPhone,
          apply_url: editingJob.applyUrl,
          description: editingJob.description
        }
      });
    }
    setEditingJob(null);
    showToast('Job posting updated!');
  };

  const handleSharePro = async (worker) => {
    const shareUrl = `${window.location.origin}/?pro=${buildProSlug(worker.displayName)}`;
    const shareText = `${worker.displayName} (${worker.category}) sa ${worker.baseMunicipality}, Bukidnon — Starts at ${worker.startingRate}. Book or Call via TrabahoNow: ${shareUrl}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${worker.displayName} — TrabahoNow Bukidnon`, text: shareText, url: shareUrl });
        return;
      } catch (_) {}
    }
    try {
      await navigator.clipboard.writeText(shareText);
      showToast('Copied worker profile link!');
    } catch (_) {
      showToast(shareUrl);
    }
  };

  const handleShareJob = async (job) => {
    const shareUrl = `${window.location.origin}/?job=${encodeURIComponent(job.id)}`;
    const shareText = `HIRING SA BUKIDNON: ${job.title} at ${job.companyName} (${job.municipality}) — Apply via TrabahoNow: ${shareUrl}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${job.title} — TrabahoNow Bukidnon`, text: shareText, url: shareUrl });
        return;
      } catch (_) {}
    }
    try {
      await navigator.clipboard.writeText(shareText);
      showToast('Copied job link for Facebook / Messenger!');
    } catch (_) {
      showToast(shareUrl);
    }
  };

  // ============================================================================
  // LOCAL BUSINESS ADS (₱150 / 2 WEEKS, ₱300 / MONTH)
  // ============================================================================
  const handleCreateBusinessAd = async (e) => {
    e.preventDefault();
    if (!hasMeaningfulWords(adForm.businessName, 3) || !hasMeaningfulWords(adForm.tagline, 5)) {
      showToast('Palihog isulat ang sakto nga ngalan sa negosyo ug klaro nga promo description.');
      return;
    }
    if (!isValidPhPhone(adForm.contact)) {
      showToast('Palihog isulat ang sakto nga 11-digit PH mobile number (09XX...).');
      return;
    }

    const newAd = {
      id: `ad-${Date.now()}`,
      businessName: adForm.businessName.trim(),
      categoryLabel: adForm.categoryLabel,
      tagline: adForm.tagline.trim(),
      towns: adForm.towns.trim() || 'Bukidnon',
      promoCode: adForm.promoCode.trim().toUpperCase() || 'BUKIDNON',
      contact: adForm.contact.trim(),
      planTier: adForm.planTier,
      paymentRef: adForm.paymentRef.trim(),
      approved: false,
      mapUrl: adForm.mapUrl.trim()
    };

    setLocalAds((prev) => [newAd, ...prev]);

    if (IS_SUPABASE_CONFIGURED) {
      await sbRequest('/rest/v1/local_ads', {
        method: 'POST',
        headers: { Prefer: 'return=minimal' },
        body: {
          id: newAd.id,
          business_name: newAd.businessName,
          category_label: newAd.categoryLabel,
          tagline: newAd.tagline,
          towns: newAd.towns,
          promo_code: newAd.promoCode,
          contact: newAd.contact,
          plan_tier: newAd.planTier,
          payment_ref: newAd.paymentRef,
          approved: false,
          map_url: newAd.mapUrl
        }
      });
    }

    setAdModalOpen(false);
    setAdForm({
      businessName: '',
      categoryLabel: 'Hardware & Construction',
      tagline: '',
      towns: 'Quezon & Maramag',
      promoCode: 'BUKIDNON',
      contact: '',
      planTier: '₱150 / 2 Weeks',
      paymentRef: '',
      mapUrl: ''
    });
    showToast('Business Ad submitted! Ma-publish dayon human ma-verify ang GCash.');
  };

  // ============================================================================
  // ADMIN MAINTENANCE ACTIONS
  // ============================================================================
  const handleLogoTap = () => {
    logoTapCount.current += 1;
    clearTimeout(logoTapTimer.current);
    if (logoTapCount.current >= 5) {
      logoTapCount.current = 0;
      setAdminOpen(true);
      return;
    }
    logoTapTimer.current = setTimeout(() => {
      logoTapCount.current = 0;
    }, 1500);
  };

  const handleToggleAdApproval = async (ad) => {
    const nextApproved = !ad.approved;
    setLocalAds((prev) =>
      prev.map((item) => (item.id === ad.id ? { ...item, approved: nextApproved } : item))
    );
    if (IS_SUPABASE_CONFIGURED) {
      await sbRequest(`/rest/v1/local_ads?id=eq.${encodeURIComponent(ad.id)}`, {
        method: 'PATCH',
        headers: { Prefer: 'return=minimal' },
        body: { approved: nextApproved }
      });
    }
    showToast(nextApproved ? 'Business Ad Approved & Live!' : 'Business Ad Hidden');
  };

  const handleDeleteAd = async (adId) => {
    setLocalAds((prev) => prev.filter((item) => item.id !== adId));
    if (IS_SUPABASE_CONFIGURED) {
      await sbRequest(`/rest/v1/local_ads?id=eq.${encodeURIComponent(adId)}`, {
        method: 'DELETE'
      });
    }
    showToast('Business Ad deleted.');
  };

  const handleDeleteJob = async (jobId) => {
    setJobs((prev) => prev.filter((item) => item.id !== jobId));
    if (IS_SUPABASE_CONFIGURED) {
      await sbRequest(`/rest/v1/hiring_posts?id=eq.${encodeURIComponent(jobId)}`, {
        method: 'DELETE'
      });
    }
    showToast('Job posting deleted.');
  };

  const handleDeleteWorker = async (workerId) => {
    setWorkers((prev) => prev.filter((item) => item.id !== workerId));
    if (IS_SUPABASE_CONFIGURED) {
      await sbRequest(`/rest/v1/workers?id=eq.${encodeURIComponent(workerId)}`, {
        method: 'DELETE'
      });
    }
    showToast('Worker profile removed.');
  };

  const handleTriggerWebJobsSync = async () => {
    setSyncingWebJobs(true);
    try {
      const res = await fetch('/api/sync-jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': adminPinInput || '2026'
        }
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data?.error || 'Sync failed. Check Vercel API keys.');
      } else {
        showToast(`Synced ${data.syncedCount || 0} Bukidnon jobs from ${data.provider || 'Web'}!`);
        await refreshFromCloud();
      }
    } catch (err) {
      showToast('Could not reach /api/sync-jobs in local preview.');
    } finally {
      setSyncingWebJobs(false);
    }
  };

  const handleInstallAppClick = async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      setDeferredInstallPrompt(null);
      return;
    }
    setInstallModalOpen(true);
  };

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&color=063722&bgcolor=ffffff&data=${encodeURIComponent(
    'https://trabaho-now.online'
  )}`;

  // ============================================================================
  // RENDER UI
  // ============================================================================
  return (
    <div
      style={{ fontSize: `${fontScale}%` }}
      className="min-h-screen flex flex-col bg-stone-100 text-slate-900 font-sans selection:bg-amber-300 selection:text-emerald-950"
    >
      {/* =====================================================================
          TOAST NOTIFICATION
          ===================================================================== */}
      {toastMsg && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-emerald-950 text-white border border-amber-400/50 px-4 py-2.5 rounded-2xl shadow-xl text-xs font-extrabold flex items-center gap-2 max-w-[92vw]">
          <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* =====================================================================
          TOP HEADER BAR
          ===================================================================== */}
      <header className="sticky top-0 z-40 shadow-sm">
        {/* Primary Green Header */}
        <div className="bg-emerald-950 text-white border-b border-emerald-900 px-3 sm:px-6 py-2.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            {/* Brand Logo + Subtitle ("TRABAHO UG SERBISYO") */}
            <button
              type="button"
              onClick={handleLogoTap}
              className="flex items-center gap-2.5 text-left cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-full bg-amber-50 border-2 border-amber-400 flex items-center justify-center shrink-0 shadow-xs">
                <svg viewBox="0 0 64 64" className="w-8 h-8">
                  <circle cx="32" cy="24" r="10" fill="#f59e0b" />
                  <path d="M8 38 L24 22 L38 35 L48 25 L58 38 Z" fill="#065f46" />
                  <path
                    d="M16 42 C24 36, 40 36, 48 42 L44 52 C36 56, 28 56, 20 52 Z"
                    fill="#d97706"
                  />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-lg sm:text-xl tracking-tight leading-none">
                    Trabaho<span className="text-amber-400">Now</span>
                  </span>
                  <span className="bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[9px] sm:text-[10px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                    BUKIDNON
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] font-extrabold text-emerald-200 tracking-wide mt-0.5 uppercase">
                  {t.subtitle}
                </p>
              </div>
            </button>

            {/* Desktop Navigation Pill Bar */}
            <nav className="hidden lg:flex items-center bg-emerald-900/90 border border-emerald-800 rounded-full p-1 gap-1">
              <button
                type="button"
                onClick={() => setActiveTab('services')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'services'
                    ? 'bg-amber-400 text-emerald-950 shadow-xs'
                    : 'text-emerald-100 hover:text-white'
                }`}
              >
                <Wrench className="w-3.5 h-3.5" />
                {t.navMicroJobs}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('hiring')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'hiring'
                    ? 'bg-amber-400 text-emerald-950 shadow-xs'
                    : 'text-emerald-100 hover:text-white'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                {t.navApplyJob}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('post-job')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'post-job'
                    ? 'bg-amber-400 text-emerald-950 shadow-xs'
                    : 'text-emerald-100 hover:text-white'
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                {t.navPostJob}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('bookings')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'bookings'
                    ? 'bg-amber-400 text-emerald-950 shadow-xs'
                    : 'text-emerald-100 hover:text-white'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                {t.navBookings}
                {bookings.length > 0 && (
                  <span className="bg-emerald-950 text-amber-300 text-[10px] px-1.5 py-0.2 rounded-full">
                    {bookings.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('register')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'register'
                    ? 'bg-amber-400 text-emerald-950 shadow-xs'
                    : 'text-emerald-100 hover:text-white'
                }`}
              >
                {userWorkerProfile ? (
                  <>
                    <UserCheck className="w-3.5 h-3.5" />
                    {t.navYourProfile}
                  </>
                ) : (
                  <>
                    <UserPlus className="w-3.5 h-3.5" />
                    {t.navBuildProfile}
                  </>
                )}
              </button>
            </nav>

            {/* Right Controls: Login/Join + Desktop QR + Mobile Burger Menu */}
            <div className="flex items-center gap-2">
              {currentUser ? (
                <button
                  type="button"
                  onClick={handleSignOut}
                  title="Sign out"
                  className="inline-flex items-center gap-1.5 bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 text-emerald-100 px-3 py-1.5 rounded-full text-xs font-extrabold cursor-pointer"
                >
                  <span className="max-w-[96px] sm:max-w-[130px] truncate">
                    {currentUser.fullName}
                  </span>
                  <LogOut className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signin');
                    setAuthError('');
                    setAuthModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 text-white px-3 py-1.5 rounded-full text-xs font-extrabold cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5 text-amber-300" />
                  <span>{t.loginJoin}</span>
                </button>
              )}

              {/* Desktop QR Code Button (hidden on mobile because it sits next to -A/+A on mobile) */}
              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                title="Short Bond QR Flyer & Share"
                className="hidden md:inline-flex items-center justify-center w-9 h-9 rounded-full bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 text-amber-300 cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
              </button>

              {/* Mobile Burger Menu Button beside Login/Join */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Open menu"
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 text-white cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Burger Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-emerald-950 border-b border-emerald-800 px-4 py-3 space-y-1.5 text-white shadow-lg">
            {[
              { id: 'services', label: t.navMicroJobs, icon: Wrench },
              { id: 'hiring', label: t.navApplyJob, icon: Briefcase },
              { id: 'post-job', label: t.navPostJob, icon: Plus },
              { id: 'bookings', label: `${t.navBookings} (${bookings.length})`, icon: Calendar },
              {
                id: 'register',
                label: userWorkerProfile ? t.navYourProfile : t.navBuildProfile,
                icon: userWorkerProfile ? UserCheck : UserPlus
              }
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                    activeTab === item.id
                      ? 'bg-amber-400 text-emerald-950'
                      : 'bg-emerald-900/70 text-emerald-100 hover:bg-emerald-900'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <IconComp className="w-4 h-4" />
                    {item.label}
                  </span>
                  <ChevronRight className="w-4 h-4 opacity-70" />
                </button>
              );
            })}

            <div className="pt-2 border-t border-emerald-800/80 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAdModalOpen(true);
                }}
                className="flex-1 py-2 px-3 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-extrabold text-center cursor-pointer"
              >
                {t.postBusinessAd}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setQrModalOpen(true);
                }}
                className="py-2 px-3 rounded-xl bg-emerald-900 border border-emerald-700 text-emerald-100 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5 text-amber-300" />
                QR Flyer
              </button>
            </div>
          </div>
        )}

        {/* Secondary Bar: Single-word "Language" Switcher + Font Size + Mobile QR Button */}
        <div className="bg-emerald-900 text-white border-b border-emerald-800 px-3 sm:px-6 py-1.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-100">
                {t.languageLabel}
              </span>
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                aria-label="Language"
                className="bg-emerald-950 border border-emerald-700 text-amber-300 text-xs font-extrabold rounded-full px-3 py-1 cursor-pointer focus:outline-none focus:border-amber-400"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Font Size Controls + Mobile QR Code Button right beside it */}
            <div className="flex items-center gap-1.5">
              <div className="inline-flex items-center bg-emerald-950 border border-emerald-800 rounded-full px-2 py-0.5 text-[11px] font-extrabold">
                <button
                  type="button"
                  onClick={() => setFontScale((s) => Math.max(85, s - 6))}
                  className="px-1.5 py-0.5 text-emerald-200 hover:text-amber-300 cursor-pointer"
                  title="Decrease text size"
                >
                  -A
                </button>
                <span className="px-1.5 text-amber-300">{fontScale}%</span>
                <button
                  type="button"
                  onClick={() => setFontScale((s) => Math.min(124, s + 6))}
                  className="px-1.5 py-0.5 text-emerald-200 hover:text-amber-300 cursor-pointer"
                  title="Increase text size"
                >
                  +A
                </button>
              </div>

              {/* Mobile QR Code Button moved right beside font size option */}
              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                title="QR Code & Short Bond Flyer"
                className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-950 hover:bg-emerald-800 border border-emerald-700 text-amber-300 cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Yellow App Install / APK Banner */}
        {showInstallBanner && (
          <div className="bg-amber-400 text-emerald-950 px-3 sm:px-6 py-2 border-b border-amber-500/40">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Download className="w-4 h-4 shrink-0" />
                <p className="text-xs font-extrabold truncate">{t.installBanner}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleInstallAppClick}
                  className="bg-emerald-950 hover:bg-emerald-900 text-amber-300 text-[11px] font-extrabold px-3 py-1 rounded-full cursor-pointer"
                >
                  {t.installBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setShowInstallBanner(false)}
                  aria-label="Close install banner"
                  className="p-1 text-emerald-950/70 hover:text-emerald-950 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          MAIN CONTENT CONTAINER
          ===================================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 pb-24 lg:pb-10">
        {/* ===================================================================
            TAB 1: MICRO-JOBS (SKILLED PROS & LOCAL SERVICES DIRECTORY)
            =================================================================== */}
        {activeTab === 'services' && (
          <div className="space-y-5">
            {/* Search & Filter Panel */}
            <section className="bg-white rounded-3xl border border-stone-200 p-4 sm:p-5 shadow-xs space-y-3">
              <div className="flex flex-col sm:flex-row gap-2.5">
                {/* Bukidnon LGU Dropdown */}
                <div className="relative flex-1">
                  <MapPin className="w-4 h-4 text-emerald-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={selectedMunicipality}
                    onChange={(e) => setSelectedMunicipality(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-2xl pl-9 pr-4 py-2.5 text-xs font-extrabold text-slate-900 cursor-pointer focus:outline-none focus:border-emerald-700"
                  >
                    <option value="ALL">{t.allLgus}</option>
                    {BUKIDNON_MUNICIPALITIES.map((town) => (
                      <option key={town} value={town}>
                        {town}, Bukidnon
                      </option>
                    ))}
                  </select>
                </div>

                {/* Verified ID Toggle */}
                <button
                  type="button"
                  onClick={() => setVerifiedOnly((v) => !v)}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl border text-xs font-extrabold transition-colors cursor-pointer ${
                    verifiedOnly
                      ? 'bg-emerald-800 text-white border-emerald-800'
                      : 'bg-stone-50 text-slate-800 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  {t.verifiedOnly}
                </button>
              </div>

              {/* Keyword Search */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchProsPlaceholder}
                  className="w-full bg-stone-50 border border-stone-200 rounded-2xl pl-10 pr-9 py-2.5 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Mobile Category Dropdown (replaces horizontal scroll on mobile) */}
              <div className="sm:hidden relative">
                <SlidersHorizontal className="w-4 h-4 text-emerald-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  aria-label={t.allCategories}
                  className="w-full bg-stone-50 border border-stone-200 rounded-2xl pl-9 pr-4 py-2.5 text-xs font-extrabold text-slate-900 cursor-pointer focus:outline-none focus:border-emerald-700"
                >
                  <option value="ALL">🛠️ {t.allCategories}</option>
                  {TRADE_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.icon} {cat.id}
                    </option>
                  ))}
                </select>
              </div>

              {/* Desktop / Tablet Category Pills ("All Categories") */}
              <div className="hidden sm:flex items-center gap-2 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('ALL')}
                  className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-extrabold border transition-colors cursor-pointer ${
                    selectedCategory === 'ALL'
                      ? 'bg-emerald-900 text-white border-emerald-900'
                      : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  🛠️ {t.allCategories}
                </button>
                {TRADE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-extrabold border transition-colors cursor-pointer ${
                      selectedCategory === cat.id
                        ? 'bg-emerald-900 text-white border-emerald-900'
                        : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {cat.icon} {cat.id}
                  </button>
                ))}
              </div>
            </section>

            {/* Directory Grid + Right Partner Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left 8 Columns: Pros Directory */}
              <div className="lg:col-span-8 space-y-3">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-sm font-black text-slate-900">
                    {t.showingPros} <span className="text-emerald-800">{filteredWorkers.length}</span>{' '}
                    {t.prosInBukidnon}
                  </h2>
                </div>

                {filteredWorkers.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-stone-200 p-8 text-center space-y-3">
                    <p className="font-black text-sm text-slate-900">
                      Walay nakit-an nga Pro sa imong filter.
                    </p>
                    <p className="text-xs text-slate-500">
                      Sulayi og pilì sa &ldquo;{t.allLgus}&rdquo; o &ldquo;{t.allCategories}&rdquo;.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedMunicipality('ALL');
                        setSelectedCategory('ALL');
                        setVerifiedOnly(false);
                        setSearchQuery('');
                      }}
                      className="px-4 py-2 rounded-xl bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredWorkers.map((worker) => (
                      <article
                        key={worker.id}
                        className="bg-white rounded-3xl border border-stone-200 p-4 shadow-xs flex flex-col justify-between gap-3.5 hover:border-emerald-300 transition-colors"
                      >
                        <div className="space-y-3">
                          {/* Top Row: Avatar + Name + Availability */}
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-3 min-w-0">
                              {worker.photoUrl ? (
                                <img
                                  src={worker.photoUrl}
                                  alt={worker.displayName}
                                  className="w-12 h-12 rounded-2xl object-cover border border-stone-200 shrink-0"
                                />
                              ) : (
                                <div
                                  className={`w-12 h-12 rounded-2xl ${
                                    worker.avatarBg || 'bg-emerald-800'
                                  } text-white font-black text-sm flex items-center justify-center shrink-0`}
                                >
                                  {worker.initials}
                                </div>
                              )}
                              <div className="min-w-0">
                                <h3 className="font-extrabold text-sm text-slate-900 truncate">
                                  {worker.displayName}
                                </h3>
                                <p className="text-xs font-bold text-emerald-800 truncate">
                                  {worker.category}
                                </p>
                                <div className="flex items-center gap-1.5 text-[11px] text-slate-600 mt-0.5">
                                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                  <span className="font-extrabold text-slate-900">
                                    {Number(worker.rating || 5).toFixed(1)}
                                  </span>
                                  <span>• {worker.jobsCompleted || 1} jobs</span>
                                  <span>•</span>
                                  <button
                                    type="button"
                                    onClick={() => setReviewsModalWorker(worker)}
                                    className="font-bold text-emerald-800 underline cursor-pointer"
                                  >
                                    {(worker.reviews || []).length} {t.reviews}
                                  </button>
                                </div>
                              </div>
                            </div>

                            <span
                              className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold border ${
                                worker.availableToday
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                  : 'bg-stone-100 text-slate-600 border-stone-200'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  worker.availableToday ? 'bg-emerald-600' : 'bg-slate-400'
                                }`}
                              />
                              {worker.availableToday ? t.availableNow : t.busyNow}
                            </span>
                          </div>

                          {/* Badges */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            {worker.verifiedId && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200">
                                <ShieldCheck className="w-3 h-3" />
                                Verified ID
                              </span>
                            )}
                            {worker.tesdaBadge && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-50 text-amber-900 border border-amber-200">
                                <Award className="w-3 h-3" />
                                {worker.tesdaBadge}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => handleSharePro(worker)}
                              className="ml-auto inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-stone-100 hover:bg-amber-100 text-slate-700 cursor-pointer"
                            >
                              <Share2 className="w-3 h-3" />
                              {t.share}
                            </button>
                            {canManageWorker(worker) && (
                              <button
                                type="button"
                                onClick={() => setEditingWorker({ ...worker })}
                                title="Edit Profile"
                                className="p-1 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-700 cursor-pointer"
                              >
                                <Pencil className="w-3 h-3" />
                              </button>
                            )}
                          </div>

                          {/* Bio */}
                          <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                            {worker.bio}
                          </p>

                          {/* Latest Review Quote */}
                          {Array.isArray(worker.reviews) && worker.reviews.length > 0 && (
                            <div className="bg-stone-50 border border-stone-200/80 rounded-2xl p-2.5 text-[11px]">
                              <p className="font-bold text-slate-800 italic">
                                &ldquo;{worker.reviews[0].comment}&rdquo;
                              </p>
                              <p className="text-slate-500 mt-0.5">— {worker.reviews[0].author}</p>
                            </div>
                          )}
                        </div>

                        {/* Bottom Pricing + Location + CTAs */}
                        <div className="space-y-2.5 pt-1">
                          <div className="bg-stone-50 border border-stone-200/80 rounded-2xl px-3 py-2 flex items-center justify-between gap-2">
                            <div>
                              <p className="text-xs font-black text-slate-900">
                                {t.startsAt} {worker.startingRate}
                              </p>
                              <p className="text-[10px] text-slate-500">{worker.rateDetail}</p>
                            </div>
                            <a
                              href={
                                worker.mapUrl ||
                                buildGoogleMapsSearchUrl(
                                  `${worker.baseBarangay} ${worker.baseMunicipality} Bukidnon`
                                )
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-right group"
                            >
                              <p className="text-xs font-extrabold text-slate-900 group-hover:text-emerald-800 flex items-center justify-end gap-1">
                                <MapPin className="w-3 h-3 text-emerald-700" />
                                {worker.baseBarangay}
                              </p>
                              <p className="text-[10px] text-slate-500">{worker.baseMunicipality}</p>
                            </a>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => openBookingModal(worker)}
                              className="py-2.5 px-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <Calendar className="w-3.5 h-3.5" />
                              {t.bookService}
                            </button>
                            <a
                              href={`tel:${formatPhPhoneForTel(worker.phone)}`}
                              className="py-2.5 px-3 rounded-xl bg-white hover:bg-stone-50 text-emerald-900 border border-stone-300 text-xs font-extrabold flex items-center justify-center gap-1.5"
                            >
                              <Phone className="w-3.5 h-3.5 text-emerald-700" />
                              {t.smsCall}
                            </a>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>

              {/* Right 4 Columns: Local Partners sa Bukidnon + Worker Promo */}
              <aside className="lg:col-span-4 space-y-4">
                <div className="bg-white rounded-3xl border border-stone-200 p-4 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[11px] font-black uppercase tracking-wider text-emerald-900">
                      {t.localPartnersTitle}
                    </h3>
                    <Store className="w-4 h-4 text-amber-500" />
                  </div>

                  {approvedAds.length === 0 ? (
                    <div className="bg-amber-50/70 border border-dashed border-amber-300 rounded-2xl p-4 text-center space-y-1.5">
                      <p className="font-black text-xs text-slate-900">{t.emptyPartnerTitle}</p>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {t.emptyPartnerDesc}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {approvedAds.map((ad) => (
                        <div
                          key={ad.id}
                          className="bg-amber-50/80 border border-amber-300 rounded-2xl p-3.5 space-y-2"
                        >
                          <span className="inline-flex items-center gap-1 bg-amber-400 text-emerald-950 text-[10px] font-black px-2 py-0.5 rounded-md uppercase">
                            <Store className="w-3 h-3" />
                            {ad.categoryLabel}
                          </span>
                          <h4 className="font-black text-sm text-slate-900">{ad.businessName}</h4>
                          <p className="text-xs text-slate-700 leading-relaxed">{ad.tagline}</p>
                          {ad.promoCode && (
                            <span className="inline-block bg-white border border-amber-300 text-amber-900 text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg">
                              🏷️ Code: {ad.promoCode}
                            </span>
                          )}
                          <div className="flex items-center justify-between pt-1 text-[11px] font-extrabold text-emerald-900">
                            <span>
                              {ad.towns} • {ad.contact}
                            </span>
                            {ad.mapUrl && (
                              <a
                                href={ad.mapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-emerald-800 underline"
                              >
                                <Navigation className="w-3 h-3" />
                                Map
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setAdModalOpen(true)}
                    className="w-full py-2.5 px-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 text-emerald-950 text-xs font-extrabold cursor-pointer transition-colors"
                  >
                    {t.postBusinessAd}
                  </button>
                </div>

                {/* Skilled Worker CTA Card */}
                <div className="bg-emerald-950 text-white rounded-3xl p-5 shadow-xs space-y-3">
                  <span className="inline-block text-[10px] font-black uppercase tracking-wider text-amber-400">
                    {t.skilledWorkerTag}
                  </span>
                  <h3 className="font-black text-base leading-snug">{t.workerPromoTitle}</h3>
                  <p className="text-xs text-emerald-200 leading-relaxed">{t.workerPromoDesc}</p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('register')}
                    className="w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold cursor-pointer"
                  >
                    {userWorkerProfile ? t.navYourProfile : t.navBuildProfile} →
                  </button>
                </div>
              </aside>
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 2: APPLY A JOB (JOB SEEKERS BOARD)
            =================================================================== */}
        {activeTab === 'hiring' && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-lg sm:text-xl font-black text-slate-900">
                  {t.applyJobHeading}
                </h1>
                <p className="text-xs text-slate-600 mt-0.5">{t.applyJobSubheading}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('post-job')}
                  className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold cursor-pointer"
                >
                  + {t.navPostJob}
                </button>
                <button
                  type="button"
                  onClick={() => setAdModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold cursor-pointer"
                >
                  {t.postBusinessAd}
                </button>
              </div>
            </div>

            {/* Job Search & Municipality Filter */}
            <div className="bg-white rounded-3xl border border-stone-200 p-4 shadow-xs flex flex-col sm:flex-row gap-2.5">
              <div className="relative sm:w-64">
                <MapPin className="w-4 h-4 text-emerald-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={jobMunicipality}
                  onChange={(e) => setJobMunicipality(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-2xl pl-9 pr-4 py-2.5 text-xs font-extrabold text-slate-900 cursor-pointer focus:outline-none focus:border-emerald-700"
                >
                  <option value="ALL">{t.allLgus}</option>
                  {BUKIDNON_MUNICIPALITIES.map((town) => (
                    <option key={town} value={town}>
                      {town}, Bukidnon
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={jobSearchQuery}
                  onChange={(e) => setJobSearchQuery(e.target.value)}
                  placeholder={t.searchJobsPlaceholder}
                  className="w-full bg-stone-50 border border-stone-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700"
                />
              </div>
            </div>

            {/* Source Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setJobSourceFilter('ALL')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border cursor-pointer ${
                  jobSourceFilter === 'ALL'
                    ? 'bg-emerald-900 text-white border-emerald-900'
                    : 'bg-white text-slate-700 border-stone-200 hover:bg-stone-50'
                }`}
              >
                {t.allJobsTab} ({jobs.length})
              </button>
              <button
                type="button"
                onClick={() => setJobSourceFilter('DIRECT')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border cursor-pointer ${
                  jobSourceFilter === 'DIRECT'
                    ? 'bg-emerald-900 text-white border-emerald-900'
                    : 'bg-white text-slate-700 border-stone-200 hover:bg-stone-50'
                }`}
              >
                {t.directBukidnonTab} ({directJobsCount})
              </button>
              <button
                type="button"
                onClick={() => setJobSourceFilter('EXTERNAL')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border cursor-pointer ${
                  jobSourceFilter === 'EXTERNAL'
                    ? 'bg-emerald-900 text-white border-emerald-900'
                    : 'bg-white text-slate-700 border-stone-200 hover:bg-stone-50'
                }`}
              >
                {t.onlinePortalsTab} ({externalJobsCount})
              </button>
            </div>

            {/* Job Cards Grid */}
            {filteredJobs.length === 0 ? (
              <div className="bg-white rounded-3xl border border-stone-200 p-8 text-center space-y-2">
                <p className="font-black text-sm text-slate-900">
                  Walay nakit-an nga job opening sa imong filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setJobMunicipality('ALL');
                    setJobSearchQuery('');
                    setJobSourceFilter('ALL');
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
                >
                  Show All Jobs
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredJobs.map((job) => (
                  <article
                    key={job.id}
                    className="bg-white rounded-3xl border border-stone-200 p-4 shadow-xs flex flex-col justify-between gap-3.5 hover:border-emerald-300 transition-colors"
                  >
                    <div className="space-y-2.5">
                      {/* Top Row: Employment Type + Share + Edit (NO "Via ..." source badge) */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {job.jobType}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleShareJob(job)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-[11px] font-extrabold cursor-pointer"
                          >
                            <Share2 className="w-3 h-3" />
                            {t.share}
                          </button>
                          {canManageJob(job) && (
                            <button
                              type="button"
                              onClick={() => setEditingJob({ ...job })}
                              title="Edit Job Posting"
                              className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-slate-700 cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Clickable Title + Employer + Description Area -> Opens Scrollable Job Details Modal */}
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedJobDetail(job)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedJobDetail(job);
                          }
                        }}
                        className="text-left space-y-1.5 rounded-2xl p-2 -mx-2 hover:bg-emerald-50/70 transition-colors cursor-pointer group"
                      >
                        <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-900">
                          {job.title}
                        </h3>
                        <p className="text-xs font-bold text-emerald-800">{job.companyName}</p>
                        {job.description && (
                          <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line line-clamp-3">
                            {job.description}
                          </p>
                        )}
                        <p className="text-[11px] font-extrabold text-emerald-800 pt-0.5">
                          {t.readFullDetails}
                        </p>
                      </div>
                    </div>

                    {/* Footer: Pay + Location + Apply Now */}
                    <div className="space-y-2.5 pt-1">
                      <div className="bg-stone-50 border border-stone-200/80 rounded-2xl px-3 py-2 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-black text-slate-900 truncate">{job.payRate}</p>
                          <p className="text-[11px] text-slate-500 flex items-center gap-1 truncate">
                            <MapPin className="w-3 h-3 text-emerald-700 shrink-0" />
                            {job.barangay ? `${job.barangay}, ` : ''}
                            {job.municipality}
                          </p>
                        </div>
                        <a
                          href={
                            job.mapUrl ||
                            buildGoogleMapsSearchUrl(
                              `${job.companyName} ${job.municipality} Bukidnon`
                            )
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-stone-200 hover:border-emerald-400 text-[11px] font-extrabold text-emerald-800"
                        >
                          <Navigation className="w-3 h-3" />
                          {t.directions}
                        </a>
                      </div>

                      {job.applyUrl ? (
                        <a
                          href={job.applyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          {t.applyNow}
                        </a>
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          <a
                            href={`tel:${formatPhPhoneForTel(job.contactPhone)}`}
                            className="py-2.5 px-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            {t.applyNow}
                          </a>
                          <a
                            href={`sms:${formatPhPhoneForTel(
                              job.contactPhone
                            )}?body=${encodeURIComponent(
                              `Maayong adlaw! Mag-apply unta ko sa ${job.title} sa ${job.companyName} nga nakita nako sa TrabahoNow Bukidnon.`
                            )}`}
                            className="py-2.5 px-3 rounded-xl bg-white hover:bg-stone-50 text-emerald-900 border border-stone-300 text-xs font-extrabold flex items-center justify-center gap-1.5"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
                            SMS Apply
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===================================================================
            TAB 3: POST A JOB (EMPLOYERS & SHOPS)
            =================================================================== */}
        {activeTab === 'post-job' && (
          <div className="max-w-2xl mx-auto space-y-5">
            <div className="bg-white rounded-3xl border border-stone-200 p-5 sm:p-6 shadow-xs space-y-4">
              <div>
                <span className="inline-block text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  For Bukidnon Employers &amp; Shops
                </span>
                <h1 className="text-lg sm:text-xl font-black text-slate-900 mt-1">
                  {t.postJobHeading}
                </h1>
                <p className="text-xs text-slate-600 mt-0.5">{t.postJobSubheading}</p>
              </div>

              <form onSubmit={handleCreateJob} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-800 mb-1">
                      Job Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={newJobForm.title}
                      onChange={(e) => setNewJobForm({ ...newJobForm, title: e.target.value })}
                      placeholder="e.g. Sales Clerk, Delivery Rider, Helper"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:border-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-800 mb-1">
                      Store / Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newJobForm.companyName}
                      onChange={(e) =>
                        setNewJobForm({ ...newJobForm, companyName: e.target.value })
                      }
                      placeholder="e.g. Quezon Agri-Vet Supply"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:border-emerald-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-800 mb-1">
                      Employment Type
                    </label>
                    <select
                      value={newJobForm.jobType}
                      onChange={(e) => setNewJobForm({ ...newJobForm, jobType: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2.5 text-xs font-bold cursor-pointer"
                    >
                      <option value="Full-Time">Full-Time</option>
                      <option value="Part-Time / On-Call">Part-Time / On-Call</option>
                      <option value="Pakyaw / Project">Pakyaw / Project</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-800 mb-1">
                      Municipality *
                    </label>
                    <select
                      value={newJobForm.municipality}
                      onChange={(e) =>
                        setNewJobForm({ ...newJobForm, municipality: e.target.value })
                      }
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2.5 text-xs font-bold cursor-pointer"
                    >
                      {BUKIDNON_MUNICIPALITIES.map((town) => (
                        <option key={town} value={town}>
                          {town}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-800 mb-1">
                      Barangay
                    </label>
                    <input
                      type="text"
                      value={newJobForm.barangay}
                      onChange={(e) => setNewJobForm({ ...newJobForm, barangay: e.target.value })}
                      placeholder="e.g. Butong / Poblacion"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-800 mb-1">
                      Salary / Daily Rate
                    </label>
                    <input
                      type="text"
                      value={newJobForm.payRate}
                      onChange={(e) => setNewJobForm({ ...newJobForm, payRate: e.target.value })}
                      placeholder="e.g. ₱450 / adlaw or ₱12,000 / month"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-800 mb-1">
                      Hiring Mobile Number (For Call/SMS) *
                    </label>
                    <input
                      type="tel"
                      value={newJobForm.contactPhone}
                      onChange={(e) =>
                        setNewJobForm({ ...newJobForm, contactPhone: e.target.value })
                      }
                      placeholder="0917-XXX-XXXX"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-800 mb-1">
                    Job Qualifications, Schedule &amp; Instructions
                  </label>
                  <textarea
                    rows={4}
                    value={newJobForm.description}
                    onChange={(e) =>
                      setNewJobForm({ ...newJobForm, description: e.target.value })
                    }
                    placeholder="Isulat ang duties, working hours, requirements, ug asa mu-apply..."
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:border-emerald-700"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold shadow-xs cursor-pointer"
                >
                  Publish Job Opening (100% Libre)
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 4: MY BOOKINGS
            =================================================================== */}
        {activeTab === 'bookings' && (
          <div className="max-w-3xl mx-auto space-y-4">
            <div>
              <h1 className="text-lg sm:text-xl font-black text-slate-900">{t.bookingsHeading}</h1>
              <p className="text-xs text-slate-600 mt-0.5">{t.bookingsSubheading}</p>
            </div>

            {bookings.length === 0 ? (
              <div className="bg-white rounded-3xl border border-stone-200 p-8 text-center space-y-3">
                <Calendar className="w-10 h-10 text-emerald-700 mx-auto" />
                <p className="font-black text-sm text-slate-900">Wala pa kay service booking.</p>
                <p className="text-xs text-slate-500">
                  Pilia ang imong gikinahanglan nga Pro sa Micro-Jobs ug i-tap ang &ldquo;Book
                  Service&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('services')}
                  className="px-4 py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
                >
                  Browse Micro-Jobs
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {bookings.map((bk) => (
                  <div
                    key={bk.id}
                    className="bg-white rounded-3xl border border-stone-200 p-4 shadow-xs space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {bk.status}
                        </span>
                        <h3 className="font-black text-sm text-slate-900 mt-1">
                          {bk.techName}{' '}
                          <span className="font-bold text-emerald-800">({bk.techCategory})</span>
                        </h3>
                        <p className="text-xs text-slate-500">
                          {bk.scheduleDate} • {bk.timeSlot}
                        </p>
                      </div>
                      <a
                        href={`sms:${formatPhPhoneForTel(bk.techPhone)}?body=${encodeURIComponent(
                          `Maayong adlaw ${bk.techName}! Nag-book ko sa TrabahoNow: ${bk.issue} sa ${bk.barangay}, ${bk.municipality} (${bk.scheduleDate}, ${bk.timeSlot}). - ${bk.customerName}`
                        )}`}
                        className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-[11px] font-extrabold"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        Send via SMS
                      </a>
                    </div>

                    <div className="bg-stone-50 border border-stone-200/80 rounded-2xl p-3 text-xs space-y-1">
                      <p>
                        <strong>Location:</strong> {bk.barangay}, {bk.municipality}{' '}
                        {bk.landmark ? `(${bk.landmark})` : ''}
                      </p>
                      <p>
                        <strong>Trabaho:</strong> {bk.issue}
                      </p>
                      <p>
                        <strong>Payment:</strong> {bk.paymentMethod}
                      </p>
                    </div>

                    {!bk.reviewed && (
                      <button
                        type="button"
                        onClick={() => {
                          setReviewFormBooking(bk);
                          setReviewDraft({ rating: 5, comment: '' });
                        }}
                        className="w-full py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold cursor-pointer"
                      >
                        ★ Human na ang Trabaho — Leave a Review
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===================================================================
            TAB 5: BUILD YOUR PROFILE / YOUR PROFILE
            =================================================================== */}
        {activeTab === 'register' && (
          <div className="max-w-2xl mx-auto">
            {!currentUser ? (
              /* Login-First Prompt */
              <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 text-center shadow-xs space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-center mx-auto">
                  <UserPlus className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h1 className="text-lg font-black text-slate-900">
                    Sign In or Create Free Account First
                  </h1>
                  <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                    Para naka-link sa imong account ang imong profile ug pwede nimo ma-toggle ang{' '}
                    <strong>Available / Busy</strong> o ma-edit ang imong rates bisan unsang orasa.
                  </p>
                </div>

                <div className="max-w-xs mx-auto space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleOAuthLogin('google')}
                    className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-slate-900 text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="font-black text-red-600">G</span>
                    Continue with Google
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOAuthLogin('facebook')}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="font-black">f</span>
                    Continue with Facebook
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signup');
                      setAuthModalOpen(true);
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold cursor-pointer"
                  >
                    Create Account with Email
                  </button>
                </div>
              </div>
            ) : userWorkerProfile ? (
              /* Existing Worker Profile Dashboard ("Your Profile") */
              <div className="bg-white rounded-3xl border border-stone-200 p-5 sm:p-6 shadow-xs space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="inline-block text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      Live Worker Profile
                    </span>
                    <h1 className="text-lg font-black text-slate-900 mt-1">
                      {t.yourProfileHeading}
                    </h1>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleWorkerAvailability(userWorkerProfile)}
                    className={`px-4 py-2 rounded-full text-xs font-extrabold border cursor-pointer ${
                      userWorkerProfile.availableToday
                        ? 'bg-emerald-800 text-white border-emerald-800'
                        : 'bg-stone-100 text-slate-700 border-stone-300'
                    }`}
                  >
                    {userWorkerProfile.availableToday
                      ? '● Available Karon (Tap to set Busy)'
                      : '○ Busy Karon (Tap to set Available)'}
                  </button>
                </div>

                <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-2.5">
                  <div className="flex items-center gap-3">
                    {userWorkerProfile.photoUrl ? (
                      <img
                        src={userWorkerProfile.photoUrl}
                        alt={userWorkerProfile.displayName}
                        className="w-14 h-14 rounded-2xl object-cover border border-stone-200"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-2xl bg-emerald-800 text-white font-black text-base flex items-center justify-center">
                        {userWorkerProfile.initials}
                      </div>
                    )}
                    <div>
                      <h2 className="font-black text-base text-slate-900">
                        {userWorkerProfile.displayName}
                      </h2>
                      <p className="text-xs font-bold text-emerald-800">
                        {userWorkerProfile.category} • {userWorkerProfile.baseBarangay},{' '}
                        {userWorkerProfile.baseMunicipality}
                      </p>
                      <p className="text-xs text-slate-600">
                        {userWorkerProfile.phone} • Starts at {userWorkerProfile.startingRate}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{userWorkerProfile.bio}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setEditingWorker({ ...userWorkerProfile })}
                    className="py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit Profile &amp; Rates
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSharePro(userWorkerProfile)}
                    className="py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Share My Profile Link
                  </button>
                </div>
              </div>
            ) : (
              /* Build Your Profile Form */
              <div className="bg-white rounded-3xl border border-stone-200 p-5 sm:p-6 shadow-xs space-y-4">
                <div>
                  <span className="inline-block text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    100% Libre • Walay Komisyon
                  </span>
                  <h1 className="text-lg sm:text-xl font-black text-slate-900 mt-1">
                    {t.buildProfileHeading}
                  </h1>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Signed in as <strong>{currentUser.email}</strong>
                  </p>
                </div>

                <form onSubmit={handleRegisterPro} className="space-y-3.5">
                  {/* Profile Photo Upload */}
                  <div className="flex items-center gap-3 bg-stone-50 border border-stone-200 rounded-2xl p-3">
                    {proForm.photoUrl ? (
                      <img
                        src={proForm.photoUrl}
                        alt="Preview"
                        className="w-14 h-14 rounded-2xl object-cover border border-stone-300"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                        <Camera className="w-6 h-6" />
                      </div>
                    )}
                    <div className="flex-1">
                      <label className="inline-block px-3 py-1.5 rounded-xl bg-emerald-800 text-white text-xs font-extrabold cursor-pointer">
                        Upload Photo (Optional)
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleProPhotoUpload}
                          className="hidden"
                        />
                      </label>
                      <p className="text-[11px] text-slate-500 mt-1">
                        Mas dali makasalig ang kustomer kung naay klaro nga hulagway.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-800 mb-1">
                        Full Name / Nickname *
                      </label>
                      <input
                        type="text"
                        required
                        value={proForm.displayName}
                        onChange={(e) =>
                          setProForm({ ...proForm, displayName: e.target.value })
                        }
                        placeholder="e.g. Junry Magbanua"
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold text-slate-800 mb-1">
                        Mobile Number (Call / SMS) *
                      </label>
                      <input
                        type="tel"
                        required
                        value={proForm.phone}
                        onChange={(e) => setProForm({ ...proForm, phone: e.target.value })}
                        placeholder="0917-XXX-XXXX"
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-800 mb-1">
                        Main Service Category *
                      </label>
                      <select
                        value={proForm.category}
                        onChange={(e) => setProForm({ ...proForm, category: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2.5 text-xs font-bold cursor-pointer"
                      >
                        {TRADE_CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.id}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold text-slate-800 mb-1">
                        Municipality *
                      </label>
                      <select
                        value={proForm.baseMunicipality}
                        onChange={(e) =>
                          setProForm({ ...proForm, baseMunicipality: e.target.value })
                        }
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2.5 text-xs font-bold cursor-pointer"
                      >
                        {BUKIDNON_MUNICIPALITIES.map((town) => (
                          <option key={town} value={town}>
                            {town}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold text-slate-800 mb-1">
                        Barangay *
                      </label>
                      <input
                        type="text"
                        required
                        value={proForm.baseBarangay}
                        onChange={(e) =>
                          setProForm({ ...proForm, baseBarangay: e.target.value })
                        }
                        placeholder="e.g. Butong / Poblacion"
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-800 mb-1">
                        Starting Rate *
                      </label>
                      <input
                        type="text"
                        required
                        value={proForm.startingRate}
                        onChange={(e) =>
                          setProForm({ ...proForm, startingRate: e.target.value })
                        }
                        placeholder="₱450"
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold text-slate-800 mb-1">
                        Rate Description
                      </label>
                      <input
                        type="text"
                        value={proForm.rateDetail}
                        onChange={(e) =>
                          setProForm({ ...proForm, rateDetail: e.target.value })
                        }
                        placeholder="e.g. per cleaning / daily rate"
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold text-slate-800 mb-1">
                        TESDA / Certificate (Optional)
                      </label>
                      <input
                        type="text"
                        value={proForm.tesdaBadge}
                        onChange={(e) =>
                          setProForm({ ...proForm, tesdaBadge: e.target.value })
                        }
                        placeholder="e.g. TESDA NC II"
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-800 mb-1">
                      Skills &amp; Experience Description
                    </label>
                    <textarea
                      rows={3}
                      value={proForm.bio}
                      onChange={(e) => setProForm({ ...proForm, bio: e.target.value })}
                      placeholder="Unsa imong mga serbisyo ug unsang mga barangay/lungsod imong maabot..."
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium"
                    />
                  </div>

                  <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-2.5">
                    <span className="text-xs font-extrabold text-emerald-950">
                      Available ka ba para sa trabaho karon?
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setProForm({ ...proForm, availableToday: !proForm.availableToday })
                      }
                      className={`px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer ${
                        proForm.availableToday
                          ? 'bg-emerald-800 text-white'
                          : 'bg-stone-200 text-slate-700'
                      }`}
                    >
                      {proForm.availableToday ? 'Oo, Available' : 'Busy Karon'}
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold shadow-xs cursor-pointer"
                  >
                    Publish My Worker Profile (100% Libre)
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </main>

      {/* =====================================================================
          SITE FOOTER (DESKTOP & MOBILE)
          ===================================================================== */}
      <footer className="bg-emerald-950 text-emerald-200 border-t border-emerald-900 px-4 py-5 mb-14 lg:mb-0">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-xs font-bold text-white">{t.footerText}</p>
          <p className="text-xs font-semibold text-emerald-300">
            All Municipalities of Bukidnon
          </p>
        </div>
      </footer>

      {/* =====================================================================
          MOBILE BOTTOM NAVIGATION BAR
          ===================================================================== */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-stone-200 px-1 py-1.5 shadow-lg">
        <div className="grid grid-cols-5 gap-1">
          {[
            { id: 'services', label: t.navMicroJobs, icon: Wrench },
            { id: 'hiring', label: t.navApplyJob, icon: Briefcase },
            { id: 'post-job', label: t.navPostJob, icon: Plus },
            { id: 'bookings', label: t.navBookings, icon: Calendar },
            {
              id: 'register',
              label: userWorkerProfile ? t.navYourProfile : 'Profile',
              icon: userWorkerProfile ? UserCheck : UserPlus
            }
          ].map((item) => {
            const IconComp = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-extrabold cursor-pointer ${
                  isActive ? 'text-emerald-900 bg-amber-100/80' : 'text-slate-500'
                }`}
              >
                <IconComp className="w-4 h-4 mb-0.5" />
                <span className="truncate max-w-full px-0.5">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* =====================================================================
          MODAL: JOB DETAILS POPUP (SCROLLABLE DESCRIPTION + APPLY NOW)
          ===================================================================== */}
      {selectedJobDetail && (
        <div
          onClick={() => setSelectedJobDetail(null)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-stone-200 w-full max-w-lg p-5 shadow-2xl space-y-4"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {selectedJobDetail.jobType}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    {t.jobDetailsTitle}
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                  {selectedJobDetail.title}
                </h2>
                <p className="text-xs font-extrabold text-emerald-800">
                  {selectedJobDetail.companyName}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleShareJob(selectedJobDetail)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  {t.share}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedJobDetail(null)}
                  aria-label="Close"
                  className="p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Pay Rate & Location Card */}
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3 flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-black text-slate-900">{selectedJobDetail.payRate}</p>
                <p className="text-xs text-slate-600 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                  {selectedJobDetail.barangay ? `${selectedJobDetail.barangay}, ` : ''}
                  {selectedJobDetail.municipality}, Bukidnon
                </p>
              </div>
              <a
                href={
                  selectedJobDetail.mapUrl ||
                  buildGoogleMapsSearchUrl(
                    `${selectedJobDetail.companyName} ${selectedJobDetail.municipality} Bukidnon`
                  )
                }
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-stone-200 hover:border-emerald-400 text-xs font-extrabold text-emerald-800"
              >
                <Navigation className="w-3.5 h-3.5" />
                Get Directions
              </a>
            </div>

            {/* Scrollable Full Job Description */}
            <div className="space-y-1.5">
              <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                {t.jobDetailsTitle}
              </h4>
              <div className="bg-stone-50/80 border border-stone-200 rounded-2xl p-3.5 max-h-60 sm:max-h-72 overflow-y-auto text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                {(selectedJobDetail.description || '').replace(/\s+•\s+/g, '\n• ') ||
                  'Contact the employer or click Apply Now below for full job qualifications and schedule.'}
              </div>
            </div>

            {/* Direct Call / SMS / Apply Now Actions */}
            {selectedJobDetail.applyUrl ? (
              <a
                href={selectedJobDetail.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-4 h-4" />
                {t.applyNow}
              </a>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${formatPhPhoneForTel(selectedJobDetail.contactPhone)}`}
                  className="py-3 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-4 h-4" />
                  {t.applyNow}
                </a>
                <a
                  href={`sms:${formatPhPhoneForTel(
                    selectedJobDetail.contactPhone
                  )}?body=${encodeURIComponent(
                    `Maayong adlaw! Mag-apply unta ko sa ${selectedJobDetail.title} sa ${selectedJobDetail.companyName} nga nakita nako sa TrabahoNow Bukidnon.`
                  )}`}
                  className="py-3 px-4 rounded-xl bg-white hover:bg-stone-50 text-emerald-900 border border-stone-300 text-xs font-extrabold flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-700" />
                  SMS Apply
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: AUTH (LOGIN / CREATE ACCOUNT WITH GOOGLE, FB & EMAIL)
          ===================================================================== */}
      {authModalOpen && (
        <div
          onClick={() => setAuthModalOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-stone-200 w-full max-w-md p-5 sm:p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-black text-slate-900">
                  {authMode === 'signup' ? 'Create TrabahoNow Account' : 'Sign In to TrabahoNow'}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Save bookings, worker profiles, and business ads.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                className="p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Sign In / Create Account Switcher */}
            <div className="grid grid-cols-2 bg-stone-100 p-1 rounded-xl text-xs font-extrabold">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signin');
                  setAuthError('');
                }}
                className={`py-2 rounded-lg cursor-pointer ${
                  authMode === 'signin' ? 'bg-white text-emerald-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setAuthError('');
                }}
                className={`py-2 rounded-lg cursor-pointer ${
                  authMode === 'signup' ? 'bg-white text-emerald-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Google & Facebook Buttons Always Visible */}
            <div className="space-y-2">
              <button
                type="button"
                disabled={authLoading}
                onClick={() => handleOAuthLogin('google')}
                className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-slate-900 text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <span className="font-black text-red-600">G</span>
                {authMode === 'signup' ? 'Sign up with Google' : 'Continue with Google'}
              </button>
              <button
                type="button"
                disabled={authLoading}
                onClick={() => handleOAuthLogin('facebook')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <span className="font-black">f</span>
                {authMode === 'signup' ? 'Sign up with Facebook' : 'Continue with Facebook'}
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-stone-200 w-full" />
              <span className="bg-white px-2.5 text-[10px] font-black uppercase text-slate-400">
                or email
              </span>
              <div className="border-t border-stone-200 w-full" />
            </div>

            <form onSubmit={handleEmailAuthSubmit} className="space-y-2.5">
              {authMode === 'signup' && (
                <>
                  <input
                    type="text"
                    required
                    value={authForm.fullName}
                    onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })}
                    placeholder="Full Name"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium"
                  />
                  <input
                    type="tel"
                    value={authForm.phone}
                    onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                    placeholder="Mobile Number (Optional)"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium"
                  />
                </>
              )}
              <input
                type="email"
                required
                value={authForm.email}
                onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                placeholder="Email address"
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium"
              />
              <input
                type="password"
                required
                minLength={6}
                value={authForm.password}
                onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                placeholder="Password (min. 6 characters)"
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-medium"
              />

              {authError && (
                <p className="text-[11px] font-bold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold cursor-pointer disabled:opacity-60"
              >
                {authLoading
                  ? 'Please wait...'
                  : authMode === 'signup'
                  ? 'Create Account'
                  : 'Sign In'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: BOOK SERVICE
          ===================================================================== */}
      {bookingTech && (
        <div
          onClick={() => setBookingTech(null)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-stone-200 w-full max-w-md p-5 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-black uppercase text-emerald-800">
                  100% Free Booking • Pay Directly to Pro
                </span>
                <h2 className="text-base font-black text-slate-900">
                  Book {bookingTech.displayName}
                </h2>
                <p className="text-xs text-slate-500">
                  {bookingTech.category} • Starts at {bookingTech.startingRate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBookingTech(null)}
                className="p-1.5 rounded-full bg-stone-100 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {lastConfirmedBooking ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-3 text-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
                <h3 className="font-black text-sm text-emerald-950">Booking Confirmed!</h3>
                <p className="text-xs text-slate-700">
                  I-tap ang button sa ubos aron ma-send dayon ang detalye sa cellphone ni{' '}
                  <strong>{lastConfirmedBooking.techName}</strong>.
                </p>
                <a
                  href={`sms:${formatPhPhoneForTel(
                    lastConfirmedBooking.techPhone
                  )}?body=${encodeURIComponent(
                    `Maayong adlaw ${lastConfirmedBooking.techName}! Nag-book ko sa TrabahoNow: ${lastConfirmedBooking.issue} sa ${lastConfirmedBooking.barangay}, ${lastConfirmedBooking.municipality} (${lastConfirmedBooking.scheduleDate}, ${lastConfirmedBooking.timeSlot}). - ${lastConfirmedBooking.customerName} (${lastConfirmedBooking.customerPhone})`
                  )}`}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-800 text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  Send Booking Details via SMS
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setBookingTech(null);
                    setActiveTab('bookings');
                  }}
                  className="w-full py-2 rounded-xl bg-white border border-stone-200 text-xs font-extrabold text-slate-800 cursor-pointer"
                >
                  Go to My Bookings
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-extrabold mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={bookingForm.customerName}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, customerName: e.target.value })
                      }
                      placeholder="Full Name"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      value={bookingForm.customerPhone}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, customerPhone: e.target.value })
                      }
                      placeholder="09XX-XXX-XXXX"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-extrabold mb-1">Municipality</label>
                    <select
                      value={bookingForm.municipality}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, municipality: e.target.value })
                      }
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-bold"
                    >
                      {BUKIDNON_MUNICIPALITIES.map((town) => (
                        <option key={town} value={town}>
                          {town}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold mb-1">Barangay *</label>
                    <input
                      type="text"
                      required
                      value={bookingForm.barangay}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, barangay: e.target.value })
                      }
                      placeholder="Barangay"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold mb-1">
                    Landmark / Purok (Optional)
                  </label>
                  <input
                    type="text"
                    value={bookingForm.landmark}
                    onChange={(e) => setBookingForm({ ...bookingForm, landmark: e.target.value })}
                    placeholder="e.g. Duol sa Butong Elementary School"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold mb-1">Unsa ang ipatrabaho?</label>
                  <textarea
                    rows={2}
                    value={bookingForm.issue}
                    onChange={(e) => setBookingForm({ ...bookingForm, issue: e.target.value })}
                    placeholder="I-describe ang problema o serbisyo nga gikinahanglan..."
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-extrabold mb-1">Preferred Date</label>
                    <input
                      type="date"
                      value={bookingForm.scheduleDate}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, scheduleDate: e.target.value })
                      }
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold mb-1">Time Slot</label>
                    <select
                      value={bookingForm.timeSlot}
                      onChange={(e) => setBookingForm({ ...bookingForm, timeSlot: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-bold"
                    >
                      <option>Morning (8:00 AM – 12:00 PM)</option>
                      <option>Afternoon (1:00 PM – 5:00 PM)</option>
                      <option>Anytime Today (ASAP)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold cursor-pointer"
                >
                  Confirm Booking
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: WORKER REVIEWS
          ===================================================================== */}
      {reviewsModalWorker && (
        <div
          onClick={() => setReviewsModalWorker(null)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-stone-200 w-full max-w-md p-5 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-black text-base text-slate-900">
                  Reviews for {reviewsModalWorker.displayName}
                </h3>
                <p className="text-xs text-slate-500">
                  ★ {Number(reviewsModalWorker.rating || 5).toFixed(1)} overall rating
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReviewsModalWorker(null)}
                className="p-1.5 rounded-full bg-stone-100 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-64 overflow-y-auto space-y-2.5">
              {(reviewsModalWorker.reviews || []).length === 0 ? (
                <p className="text-xs text-slate-500 py-4 text-center">Wala pay review.</p>
              ) : (
                reviewsModalWorker.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="bg-stone-50 border border-stone-200 rounded-2xl p-3 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between font-extrabold">
                      <span>{rev.author}</span>
                      <span className="text-amber-500">{'★'.repeat(rev.rating || 5)}</span>
                    </div>
                    <p className="text-slate-700">{rev.comment}</p>
                    <p className="text-[10px] text-slate-400">{rev.date}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: LEAVE A REVIEW
          ===================================================================== */}
      {reviewFormBooking && (
        <div
          onClick={() => setReviewFormBooking(null)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-stone-200 w-full max-w-md p-5 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-black text-base text-slate-900">
                Rate {reviewFormBooking.techName}
              </h3>
              <button
                type="button"
                onClick={() => setReviewFormBooking(null)}
                className="p-1.5 rounded-full bg-stone-100 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSubmitReview} className="space-y-3">
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setReviewDraft({ ...reviewDraft, rating: num })}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black border cursor-pointer ${
                      reviewDraft.rating >= num
                        ? 'bg-amber-400 text-emerald-950 border-amber-500'
                        : 'bg-stone-50 text-slate-400 border-stone-200'
                    }`}
                  >
                    ★ {num}
                  </button>
                ))}
              </div>
              <textarea
                rows={3}
                required
                value={reviewDraft.comment}
                onChange={(e) => setReviewDraft({ ...reviewDraft, comment: e.target.value })}
                placeholder="Kumusta ang serbisyo? Isulat imong feedback diri..."
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: POST LOCAL BUSINESS AD (₱150 / 2 WEEKS, ₱300 / MONTH)
          ===================================================================== */}
      {adModalOpen && (
        <div
          onClick={() => setAdModalOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-stone-200 w-full max-w-md p-5 shadow-2xl max-h-[90vh] overflow-y-auto space-y-3.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-black text-slate-900">
                  Post Local Bukidnon Business Ad
                </h2>
                <p className="text-xs text-slate-500">
                  Featured across Quezon, Maramag, Valencia &amp; Malaybalay.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAdModalOpen(false)}
                className="p-1.5 rounded-full bg-stone-100 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateBusinessAd} className="space-y-3">
              <div>
                <label className="block text-xs font-extrabold mb-1">Business / Shop Name *</label>
                <input
                  type="text"
                  required
                  value={adForm.businessName}
                  onChange={(e) => setAdForm({ ...adForm, businessName: e.target.value })}
                  placeholder="e.g. Butong Hardware & Construction Supply"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-extrabold mb-1">Business Category</label>
                  <select
                    value={adForm.categoryLabel}
                    onChange={(e) => setAdForm({ ...adForm, categoryLabel: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-bold"
                  >
                    <option>Hardware &amp; Construction</option>
                    <option>Auto &amp; Motor Parts</option>
                    <option>Agri-Vet &amp; Farm Supply</option>
                    <option>Carenderia &amp; Food</option>
                    <option>Water Refilling &amp; LPG</option>
                    <option>Electronics &amp; Solar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-extrabold mb-1">Ad Plan</label>
                  <select
                    value={adForm.planTier}
                    onChange={(e) => setAdForm({ ...adForm, planTier: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-bold"
                  >
                    <option value="₱150 / 2 Weeks">₱150 / 2 Weeks</option>
                    <option value="₱300 / Month">₱300 / Month</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold mb-1">Promo / Offer Tagline *</label>
                <textarea
                  rows={2}
                  required
                  value={adForm.tagline}
                  onChange={(e) => setAdForm({ ...adForm, tagline: e.target.value })}
                  placeholder="e.g. Free delivery sa semento ug hollow blocks sulod sa Quezon!"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-extrabold mb-1">Contact Mobile *</label>
                  <input
                    type="tel"
                    required
                    value={adForm.contact}
                    onChange={(e) => setAdForm({ ...adForm, contact: e.target.value })}
                    placeholder="09XX-XXX-XXXX"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold mb-1">Promo Code</label>
                  <input
                    type="text"
                    value={adForm.promoCode}
                    onChange={(e) => setAdForm({ ...adForm, promoCode: e.target.value })}
                    placeholder="BUKIDNON"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs uppercase"
                  />
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-300 rounded-2xl p-3 text-xs space-y-1.5">
                <p className="font-black text-emerald-950">GCash Payment: 0995-779-1723</p>
                <p className="text-[11px] text-slate-700">
                  I-send ang <strong>{adForm.planTier}</strong> sa GCash ug ibutang ang Reference
                  No. sa ubos:
                </p>
                <input
                  type="text"
                  value={adForm.paymentRef}
                  onChange={(e) => setAdForm({ ...adForm, paymentRef: e.target.value })}
                  placeholder="GCash Reference No. (Optional if paying later)"
                  className="w-full bg-white border border-amber-300 rounded-xl px-3 py-1.5 text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold cursor-pointer"
              >
                Submit Business Ad
              </button>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: EDIT JOB POSTING
          ===================================================================== */}
      {editingJob && (
        <div
          onClick={() => setEditingJob(null)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-stone-200 w-full max-w-md p-5 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-black text-base">Edit Job Posting</h3>
              <button
                type="button"
                onClick={() => setEditingJob(null)}
                className="p-1.5 rounded-full bg-stone-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveEditedJob} className="space-y-2.5">
              <input
                type="text"
                required
                value={editingJob.title}
                onChange={(e) => setEditingJob({ ...editingJob, title: e.target.value })}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-bold"
              />
              <input
                type="text"
                required
                value={editingJob.companyName}
                onChange={(e) => setEditingJob({ ...editingJob, companyName: e.target.value })}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={editingJob.payRate}
                onChange={(e) => setEditingJob({ ...editingJob, payRate: e.target.value })}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
              />
              <textarea
                rows={4}
                value={editingJob.description}
                onChange={(e) => setEditingJob({ ...editingJob, description: e.target.value })}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleDeleteJob(editingJob.id);
                    setEditingJob(null);
                  }}
                  className="px-3.5 py-2.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-extrabold cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: EDIT WORKER PROFILE
          ===================================================================== */}
      {editingWorker && (
        <div
          onClick={() => setEditingWorker(null)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-stone-200 w-full max-w-md p-5 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-black text-base">Edit Worker Profile</h3>
              <button
                type="button"
                onClick={() => setEditingWorker(null)}
                className="p-1.5 rounded-full bg-stone-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveEditedWorker} className="space-y-2.5">
              <input
                type="text"
                required
                value={editingWorker.displayName}
                onChange={(e) =>
                  setEditingWorker({ ...editingWorker, displayName: e.target.value })
                }
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-bold"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={editingWorker.startingRate}
                  onChange={(e) =>
                    setEditingWorker({ ...editingWorker, startingRate: e.target.value })
                  }
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
                />
                <input
                  type="tel"
                  value={editingWorker.phone}
                  onChange={(e) => setEditingWorker({ ...editingWorker, phone: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
                />
              </div>
              <textarea
                rows={3}
                value={editingWorker.bio}
                onChange={(e) => setEditingWorker({ ...editingWorker, bio: e.target.value })}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
              >
                Save Profile
              </button>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: QR CODE & SHORT BOND FLYER
          ===================================================================== */}
      {qrModalOpen && (
        <div
          onClick={() => setQrModalOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-stone-200 w-full max-w-md p-5 shadow-2xl space-y-4 text-center"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-black text-base text-slate-900">TrabahoNow Bukidnon QR</h3>
              <button
                type="button"
                onClick={() => setQrModalOpen(false)}
                className="p-1.5 rounded-full bg-stone-100 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-emerald-950 text-white rounded-2xl p-4 space-y-1">
              <p className="text-[10px] font-black uppercase text-amber-400">
                BUKIDNON MICRO-JOBS &amp; LOCAL PROS
              </p>
              <p className="text-lg font-black">
                Trabaho<span className="text-amber-400">Now</span>
              </p>
              <p className="text-[11px] text-emerald-200">TRABAHO UG SERBISYO</p>
            </div>

            <div className="bg-stone-50 border-2 border-emerald-900 rounded-2xl p-4 inline-block mx-auto">
              <img src={qrImageUrl} alt="TrabahoNow QR Code" className="w-44 h-44 mx-auto" />
              <p className="mt-2 px-3 py-1 rounded-full bg-amber-400 text-emerald-950 font-black text-xs">
                trabaho-now.online
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="py-2.5 px-3 rounded-xl bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
              >
                Print Flyer
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText('https://trabaho-now.online');
                    showToast('Copied https://trabaho-now.online!');
                  } catch (_) {}
                }}
                className="py-2.5 px-3 rounded-xl bg-amber-400 text-emerald-950 text-xs font-extrabold cursor-pointer"
              >
                Copy Link
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: INSTALL APP / ANDROID APK
          ===================================================================== */}
      {installModalOpen && (
        <div
          onClick={() => setInstallModalOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-stone-200 w-full max-w-md p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-emerald-800" />
                <h3 className="font-black text-base text-slate-900">Install TrabahoNow App</h3>
              </div>
              <button
                type="button"
                onClick={() => setInstallModalOpen(false)}
                className="p-1.5 rounded-full bg-stone-100 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <a
              href="/TrabahoNow.apk"
              download="TrabahoNow.apk"
              className="w-full py-3 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 text-amber-300" />
              Download Android APK (TrabahoNow.apk)
            </a>

            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 text-xs space-y-1.5 text-slate-700">
              <p className="font-black text-slate-900">Or Add to Home Screen (No Download):</p>
              <p>1. Tap the browser menu (⋮ or Share icon) at the top/bottom of your phone.</p>
              <p>
                2. Tap <strong>&ldquo;Add to Home screen&rdquo;</strong> or{' '}
                <strong>&ldquo;Install app&rdquo;</strong>.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: ADMIN MAINTENANCE (#stfyou2026)
          ===================================================================== */}
      {adminOpen && (
        <div
          onClick={() => setAdminOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-stone-200 w-full max-w-2xl p-5 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-800" />
                <h2 className="font-black text-base text-slate-900">
                  TrabahoNow Admin Maintenance
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAdminOpen(false)}
                className="p-1.5 rounded-full bg-stone-100 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!adminUnlocked ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (adminPinInput.trim() === '2026') {
                    setAdminUnlocked(true);
                    refreshFromCloud();
                  } else {
                    showToast('Incorrect Admin PIN');
                  }
                }}
                className="space-y-3"
              >
                <input
                  type="password"
                  value={adminPinInput}
                  onChange={(e) => setAdminPinInput(e.target.value)}
                  placeholder="Enter Admin PIN"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-bold"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
                >
                  Unlock Admin Panel
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                {/* Supabase Cloud Diagnostics */}
                <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-xs">Supabase Cloud Diagnostics</span>
                      <span
                        className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                          cloudStats.connected
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        ● {cloudStats.connected ? 'Connected' : 'Local Mode'}
                      </span>
                    </div>
                    {cloudStats.lastChecked && (
                      <span className="text-[10px] text-slate-500">
                        Last checked: {cloudStats.lastChecked}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="bg-white border border-stone-200 rounded-xl p-2">
                      <p className="text-[10px] text-slate-500">Cloud Ads</p>
                      <p className="font-black text-sm text-emerald-800">{cloudStats.ads}</p>
                    </div>
                    <div className="bg-white border border-stone-200 rounded-xl p-2">
                      <p className="text-[10px] text-slate-500">Cloud Jobs</p>
                      <p className="font-black text-sm text-emerald-800">{cloudStats.jobs}</p>
                    </div>
                    <div className="bg-white border border-stone-200 rounded-xl p-2">
                      <p className="text-[10px] text-slate-500">Cloud Workers</p>
                      <p className="font-black text-sm text-emerald-800">{cloudStats.workers}</p>
                    </div>
                    <div className="bg-white border border-stone-200 rounded-xl p-2">
                      <p className="text-[10px] text-slate-500">Bookings</p>
                      <p className="font-black text-sm text-emerald-800">{cloudStats.bookings}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={refreshFromCloud}
                      className="px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Refresh Cloud
                    </button>
                    <button
                      type="button"
                      disabled={syncingWebJobs}
                      onClick={handleTriggerWebJobsSync}
                      className="px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {syncingWebJobs ? 'Syncing...' : 'Sync Web Jobs Now'}
                    </button>
                  </div>
                </div>

                {/* Admin Tabs */}
                <div className="grid grid-cols-3 bg-stone-100 p-1 rounded-xl text-xs font-extrabold">
                  <button
                    type="button"
                    onClick={() => setAdminTab('ads')}
                    className={`py-2 rounded-lg cursor-pointer ${
                      adminTab === 'ads' ? 'bg-emerald-900 text-white' : 'text-slate-700'
                    }`}
                  >
                    Ads ({localAds.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdminTab('jobs')}
                    className={`py-2 rounded-lg cursor-pointer ${
                      adminTab === 'jobs' ? 'bg-emerald-900 text-white' : 'text-slate-700'
                    }`}
                  >
                    Jobs ({jobs.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdminTab('workers')}
                    className={`py-2 rounded-lg cursor-pointer ${
                      adminTab === 'workers' ? 'bg-emerald-900 text-white' : 'text-slate-700'
                    }`}
                  >
                    Pros ({workers.length})
                  </button>
                </div>

                {/* Admin List */}
                {adminTab === 'ads' && (
                  <div className="space-y-2">
                    {localAds.length === 0 ? (
                      <p className="text-xs text-slate-500 text-center py-4">No business ads.</p>
                    ) : (
                      localAds.map((ad) => (
                        <div
                          key={ad.id}
                          className="border border-stone-200 rounded-2xl p-3 flex items-center justify-between gap-2 text-xs"
                        >
                          <div>
                            <p className="font-black">
                              {ad.businessName} ({ad.planTier})
                            </p>
                            <p className="text-slate-600">{ad.tagline}</p>
                            <p className="text-[11px] text-slate-500">
                              Contact: {ad.contact} • Ref: {ad.paymentRef || 'None'}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleToggleAdApproval(ad)}
                              className={`px-2.5 py-1.5 rounded-lg font-extrabold cursor-pointer ${
                                ad.approved
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-emerald-800 text-white'
                              }`}
                            >
                              {ad.approved ? 'Hide' : 'Approve'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteAd(ad.id)}
                              className="p-1.5 rounded-lg bg-red-50 text-red-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {adminTab === 'jobs' && (
                  <div className="space-y-2 max-h-72 overflow-y-auto">
                    {jobs.map((job) => (
                      <div
                        key={job.id}
                        className="border border-stone-200 rounded-2xl p-3 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-black truncate">{job.title}</p>
                          <p className="text-slate-500 truncate">
                            {job.companyName} • {job.municipality}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteJob(job.id)}
                          className="p-1.5 rounded-lg bg-red-50 text-red-700 shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {adminTab === 'workers' && (
                  <div className="space-y-2 max-h-72 overflow-y-auto">
                    {workers.map((w) => (
                      <div
                        key={w.id}
                        className="border border-stone-200 rounded-2xl p-3 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-black truncate">
                            {w.displayName} ({w.category})
                          </p>
                          <p className="text-slate-500 truncate">
                            {w.baseMunicipality} • {w.phone}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setEditingWorker({ ...w })}
                            className="px-2.5 py-1 rounded-lg bg-stone-100 font-extrabold cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteWorker(w.id)}
                            className="p-1.5 rounded-lg bg-red-50 text-red-700 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
