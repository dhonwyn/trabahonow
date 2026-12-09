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
  Award,
  ChevronLeft,
  ChevronRight,
  Banknote,
  Smartphone,
  Copy,
  Check,
  QrCode,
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
  Upload,
  Share2,
  Printer,
  Pencil
} from 'lucide-react';

// ============================================================================
// DATA & CONSTANTS: BUKIDNON MUNICIPALITIES, CATEGORIES & INITIAL PROS
// ============================================================================

const ADMIN_PIN = '2026';
const ADMIN_SECRET_SLUG = 'stfyou2026';
const OWNER_GCASH_NUMBER = '0995-779-1723';
const APP_URL = 'https://trabaho-now.online';
const QR_IMAGE_URL =
  'https://api.qrserver.com/v1/create-qr-code/?size=300x300&color=022c22&bgcolor=ffffff&data=https%3A%2F%2Ftrabaho-now.online';

const REVIEWS_PER_PAGE = 5;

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

const SUPABASE_URL = (getEnvVar('VITE_SUPABASE_URL') || '').replace(/\/$/, '');
const SUPABASE_ANON_KEY = getEnvVar('VITE_SUPABASE_ANON_KEY') || '';
const GOOGLE_CLIENT_ID = getEnvVar('VITE_GOOGLE_CLIENT_ID') || '';
const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

const AUTH_STORAGE_KEY = 'trabahonow_auth_session_v1';
const ADS_STORAGE_KEY = 'trabahonow_local_ads_v1';
const PROS_STORAGE_KEY = 'trabahonow_pros_v1';
const BOOKINGS_STORAGE_KEY = 'trabahonow_bookings_v1';
const JOBS_STORAGE_KEY = 'trabahonow_hiring_posts_v1';

const mapDbRowToAd = (row) => ({
  id: row.id,
  businessName: row.business_name || '',
  categoryLabel: row.category_label || 'Others',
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
    navBookings: 'My Bookings',
    navJoin: 'Worker Profile',
    showingProsPrefix: 'Showing',
    showingProsSuffix: 'Pros sa Bukidnon',
    localPartnersTitle: 'Local Partners sa Bukidnon',
    skilledWorkerTag: 'Skilled Worker?',
    workerCtaTitle: 'I-lista imong serbisyo sa TrabahoNow sulod sa 2 minutos',
    workerCtaDesc:
      'Direkta makontak sa mga kustomer sa Quezon, Maramag, Valencia, Malaybalay & tibuok Bukidnon.'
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
    navBookings: 'My Bookings',
    navJoin: 'Worker Profile',
    showingProsPrefix: 'Showing',
    showingProsSuffix: 'Pros sa Bukidnon',
    localPartnersTitle: 'Local Partners sa Bukidnon',
    skilledWorkerTag: 'Skilled Worker?',
    workerCtaTitle: 'I-lista ang imo serbisyo sa TrabahoNow sa sulod sang 2 minutos',
    workerCtaDesc:
      'Direkta makontak sang mga kustomer sa Quezon, Maramag, Valencia, Malaybalay & bilog nga Bukidnon.'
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
    navBookings: 'My Bookings',
    navJoin: 'Worker Profile',
    showingProsPrefix: 'Showing',
    showingProsSuffix: 'Pros sa Bukidnon',
    localPartnersTitle: 'Local Partners sa Bukidnon',
    skilledWorkerTag: 'Skilled Worker?',
    workerCtaTitle: 'I-lista so serbisyo ka ko TrabahoNow ko 2 minutos',
    workerCtaDesc:
      'Makontak o mga kustomer sa Quezon, Maramag, Valencia, Malaybalay & langon a Bukidnon.'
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
    navBookings: 'My Bookings',
    navJoin: 'Worker Profile',
    showingProsPrefix: 'Showing',
    showingProsSuffix: 'Pros sa Bukidnon',
    localPartnersTitle: 'Local Partners sa Bukidnon',
    skilledWorkerTag: 'Skilled Worker?',
    workerCtaTitle: 'I-lista ang iyong serbisyo sa TrabahoNow sa loob ng 2 minuto',
    workerCtaDesc:
      'Direktang makokontak ng mga customer sa Quezon, Maramag, Valencia, Malaybalay at buong Bukidnon.'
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
    navBookings: 'My Bookings',
    navJoin: 'Worker Profile',
    showingProsPrefix: 'Showing',
    showingProsSuffix: 'Pros in Bukidnon',
    localPartnersTitle: 'Local Partners in Bukidnon',
    skilledWorkerTag: 'Skilled Worker?',
    workerCtaTitle: 'List your service on TrabahoNow in 2 minutes',
    workerCtaDesc:
      'Get contacted directly by customers in Quezon, Maramag, Valencia, Malaybalay & across Bukidnon.'
  }
};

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
  const combined = fields.filter(Boolean).join(' ').toLowerCase();
  return BAD_WORDS.some((word) => new RegExp(`\\b${word}\\b`, 'i').test(combined));
};

const hasMeaningfulWords = (value, minLetters = 3) => {
  const cleaned = String(value || '').trim();
  const lettersOnly = cleaned.replace(/[^a-zA-Z]/g, '');
  if (lettersOnly.length < minLetters) return false;
  if (/^\d+$/.test(cleaned.replace(/[\s-]/g, ''))) return false;
  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const looksLikeMash = tokens.some((tok) => {
    const alpha = tok.replace(/[^a-zA-Z]/g, '');
    if (alpha.length < 4) return false;
    const vowels = (alpha.match(/[aeiouAEIOU]/g) || []).length;
    const hasMixedDigitsAndLetters = /\d/.test(tok) && /[a-zA-Z]/.test(tok);
    const noVowelsLong = alpha.length >= 5 && vowels === 0;
    const repeatedCharSpam = /(.)\1{3,}/i.test(tok);
    return hasMixedDigitsAndLetters || noVowelsLong || repeatedCharSpam;
  });
  return !looksLikeMash;
};

const isValidPhPhone = (phone) => {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.startsWith('63') && digits.length === 12 && digits[2] === '9') return true;
  if (digits.startsWith('09') && digits.length === 11) return true;
  if (digits.startsWith('9') && digits.length === 10) return true;
  return false;
};

const buildProfileSlug = (displayName, fallbackId = 'pro') => {
  const tokens = String(displayName || '')
    .replace(/[^a-zA-Z0-9\s-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (tokens.length === 0) {
    return String(fallbackId || 'pro')
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '-');
  }

  const firstName = tokens[0].toLowerCase();
  const familyName = (tokens.length > 1 ? tokens[tokens.length - 1] : tokens[0]).toLowerCase();
  const combined = tokens.length > 1 ? `${firstName}-${familyName}` : firstName;
  return combined.replace(/[^a-z0-9-]/g, '').replace(/-+/g, '-') || 'pro';
};

const SAMPLE_REVIEW_POOL = [
  {
    author: 'Marites D. (Butong)',
    rating: 5,
    text: 'Limpyo kaayo mutrabaho, bugnaw na balik among aircon!',
    translations: {
      bisaya: 'Limpyo kaayo mutrabaho, bugnaw na balik among aircon!',
      ilonggo: 'Tinlo gid mag-ubra, bugnaw na liwat ang amon aircon!',
      maranao: 'Mapiya i galbek, miyabugnaw bo so aircon ami!',
      tagalog: 'Napakalinis magtrabaho, malamig na ulit ang aircon namin!',
      english: 'Very clean work, our aircon is ice-cold again!'
    }
  },
  {
    author: 'Allan P. (Valencia)',
    rating: 5,
    text: 'Very neat wiring and explains the load calculation clearly.',
    translations: {
      bisaya: 'Hinlo kaayo ang wiring ug klaro mu-explain sa load calculation.',
      ilonggo: 'Tinlo gid ang wiring kag klaro mag-explain sang load calculation.',
      maranao: 'Mapiya so wiring ago mapayag so kapaka-explain iyan.',
      tagalog: 'Napakaayos ng wiring at malinaw magpaliwanag ng load calculation.',
      english: 'Very neat wiring and explains the load calculation clearly.'
    }
  },
  {
    author: 'Gina L. (Musuan)',
    rating: 5,
    text: 'Naayo dayon among water pump nga walay tubig sukad gahapon.',
    translations: {
      bisaya: 'Naayo dayon among water pump nga walay tubig sukad gahapon.',
      ilonggo: 'Naayo dayon ang amon water pump nga wala tubig halin kahapon.',
      maranao: 'Miyaompiya baden so water pump ami a da a ig iyan.',
      tagalog: 'Naayos agad ang water pump namin na walang tubig mula kahapon.',
      english: 'Fixed our water pump right away after having no water since yesterday.'
    }
  },
  {
    author: 'Liza M. (Casisang)',
    rating: 5,
    text: 'Paspas nakit-an ang guba sa among washing machine, barato ra pud!',
    translations: {
      bisaya: 'Paspas nakit-an ang guba sa among washing machine, barato ra pud!',
      ilonggo: 'Dasig nakita ang guba sang amon washing machine, barato pa!',
      maranao: 'Magaan a miyatoon so guba o washing machine ami, barato pen!',
      tagalog: 'Mabilis nahanap ang sira ng washing machine namin, mura pa!',
      english: 'Quickly found the issue with our washing machine, and very affordable too!'
    }
  },
  {
    author: 'Jomar B. (Poblacion, Quezon)',
    rating: 5,
    text: 'On time niabot ug klaro kaayo mu-explain sa presyo.',
    translations: {
      bisaya: 'On time niabot ug klaro kaayo mu-explain sa presyo.',
      ilonggo: 'On time nag-abot kag klaro gid mag-explain sang presyo.',
      maranao: 'On time a miyakaoma ago mapayag so arga.',
      tagalog: 'Dumating sa tamang oras at malinaw magpaliwanag ng presyo.',
      english: 'Arrived right on time and explained the pricing very clearly.'
    }
  },
  {
    author: 'Rowena S. (Maramag)',
    rating: 4,
    text: 'Maayo ang agi ug matinahuron kaayo makig-istorya.',
    translations: {
      bisaya: 'Maayo ang agi ug matinahuron kaayo makig-istorya.',
      ilonggo: 'Maayo ang ubra kag matinahuron gid mag-istorya.',
      maranao: 'Mapiya so galbek iyan ago magadat makipag-istorya.',
      tagalog: 'Maganda ang gawa at napakagalang kausap.',
      english: 'Great workmanship and very polite to talk to.'
    }
  },
  {
    author: 'Dindo R. (Don Carlos)',
    rating: 5,
    text: 'Kasaligan kaayo, dili mag-usik og oras sa trabaho.',
    translations: {
      bisaya: 'Kasaligan kaayo, dili mag-usik og oras sa trabaho.',
      ilonggo: 'Masaligan gid, wala nagausik sang oras sa ubra.',
      maranao: 'Kasarigan a totoo, di mag-usik sa oras ko galbek.',
      tagalog: 'Napakamapagkakatiwalaan, hindi nagsasayang ng oras sa trabaho.',
      english: 'Very reliable and does not waste any time on the job.'
    }
  },
  {
    author: 'Sheila V. (Manolo Fortich)',
    rating: 5,
    text: 'Sulit kaayo ang bayad, limpyo human sa serbisyo.',
    translations: {
      bisaya: 'Sulit kaayo ang bayad, limpyo human sa serbisyo.',
      ilonggo: 'Sulit gid ang bayad, tinlo pagkatapos sang serbisyo.',
      maranao: 'Sulit so bayad, malimpyo oriyan o serbisyo.',
      tagalog: 'Sulit na sulit ang bayad, malinis pagkatapos ng serbisyo.',
      english: 'Great value for money, and left everything clean after the service.'
    }
  },
  {
    author: 'Ramon C. (Kibawe)',
    rating: 4,
    text: 'Paspas mu-responde bisan busy ang adlaw.',
    translations: {
      bisaya: 'Paspas mu-responde bisan busy ang adlaw.',
      ilonggo: 'Dasig mag-responde bisan busy ang adlaw.',
      maranao: 'Magaan somambag apiya busy so gawii.',
      tagalog: 'Mabilis mag-reply kahit abala ang araw.',
      english: 'Responds quickly even on a busy day.'
    }
  },
  {
    author: 'Cherie T. (Lantapan)',
    rating: 5,
    text: 'Pulido ang pagkahimo ug klaro ang starting rate.',
    translations: {
      bisaya: 'Pulido ang pagkahimo ug klaro ang starting rate.',
      ilonggo: 'Pulido ang pagka-ubra kag klaro ang starting rate.',
      maranao: 'Mapiya so kiyagalbek iyan ago mapayag so starting rate.',
      tagalog: 'Pulido ang pagkakagawa at malinaw ang starting rate.',
      english: 'Neat craftsmanship and transparent starting rate.'
    }
  }
];

const getTranslatedReviewText = (review, lang = 'bisaya') => {
  if (!review) return '';
  if (review.translations && review.translations[lang]) {
    return review.translations[lang];
  }
  const matched = SAMPLE_REVIEW_POOL.find(
    (item) =>
      item.text === review.text ||
      (item.translations && Object.values(item.translations).includes(review.text))
  );
  if (matched && matched.translations && matched.translations[lang]) {
    return matched.translations[lang];
  }
  return review.text || '';
};

const buildInitialReviews = (seedIndex, featuredReview) => {
  const count = 5 + ((seedIndex * 3 + 2) % 6);
  const items = [];
  if (featuredReview) {
    const matchedTpl = SAMPLE_REVIEW_POOL.find((tItem) => tItem.text === featuredReview.text);
    items.push({
      id: `rev-init-${seedIndex}-0`,
      author: featuredReview.author,
      rating: featuredReview.rating || 5,
      text: featuredReview.text,
      translations: matchedTpl ? matchedTpl.translations : undefined
    });
  }
  let poolCursor = seedIndex * 2;
  while (items.length < count) {
    const tpl = SAMPLE_REVIEW_POOL[poolCursor % SAMPLE_REVIEW_POOL.length];
    items.push({
      id: `rev-init-${seedIndex}-${items.length}`,
      author: tpl.author,
      rating: tpl.rating,
      text: tpl.text,
      translations: tpl.translations
    });
    poolCursor += 1;
  }
  return items;
};

const buildInitialJobsCompleted = (seedIndex) => {
  return 10 + ((seedIndex * 11 + 7) % 41);
};

const normalizeDummyProStats = (pro, index) => {
  const seedNum = Number(String(pro?.id || '').replace(/\D/g, '')) || index + 1;
  const fallbackJobs = buildInitialJobsCompleted(seedNum);
  const currentJobs = Number(pro?.jobsCompleted);
  const normalizedJobs =
    Number.isFinite(currentJobs) && currentJobs >= 10 && currentJobs <= 50
      ? currentJobs
      : fallbackJobs;

  const existingReviews = Array.isArray(pro?.reviews) ? pro.reviews : [];
  const targetMinReviews = 5 + ((seedNum * 3 + 2) % 6);
  let normalizedReviews = existingReviews;

  if (existingReviews.length < 5) {
    normalizedReviews = buildInitialReviews(
      seedNum,
      existingReviews[0] || null
    ).slice(0, targetMinReviews);
  }

  return {
    ...pro,
    jobsCompleted: normalizedJobs,
    reviews: normalizedReviews
  };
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
    photoUrl: '',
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
    jobsCompleted: buildInitialJobsCompleted(1),
    availableToday: true,
    phone: '0917-842-3190',
    bio: 'Window & split-type aircon cleaning, freon charging, and sari-sari store chest freezer repair. Fast response along Sayre Highway.',
    reviews: buildInitialReviews(1, {
      author: 'Marites D. (Butong)',
      rating: 5,
      text: 'Limpyo kaayo mutrabaho, bugnaw na balik among aircon!'
    })
  },
  {
    id: 'tech-2',
    displayName: 'Roldan Caballes',
    initials: 'RC',
    photoUrl: '',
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
    jobsCompleted: buildInitialJobsCompleted(2),
    availableToday: true,
    phone: '0935-610-8821',
    bio: 'House rewiring, breaker box troubleshooting, and hybrid off-grid solar inverter installation for homes and farms.',
    reviews: buildInitialReviews(2, {
      author: 'Allan P. (Valencia)',
      rating: 5,
      text: 'Very neat wiring and explains the load calculation clearly.'
    })
  },
  {
    id: 'tech-3',
    displayName: 'Dante "Tubero" Sumalpong',
    initials: 'DS',
    photoUrl: '',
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
    jobsCompleted: buildInitialJobsCompleted(3),
    availableToday: true,
    phone: '0926-491-7704',
    bio: 'Specialist in jetmatic & bladder pressure tank pumps, deep well priming, pipe leaks, and CR fixtures around CMU & Maramag.',
    reviews: buildInitialReviews(3, {
      author: 'Gina L. (Musuan)',
      rating: 5,
      text: 'Naayo dayon among water pump nga walay tubig sukad gahapon.'
    })
  },
  {
    id: 'tech-4',
    displayName: 'Bongbong Alcantara',
    initials: 'BA',
    photoUrl: '',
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
    jobsCompleted: buildInitialJobsCompleted(4),
    availableToday: false,
    phone: '0906-733-5129',
    bio: 'Home-service motorcycle & multicab tune-up, carburetor overhaul, wiring, and roadside battery/tire rescue.',
    reviews: buildInitialReviews(4, null)
  },
  {
    id: 'tech-5',
    displayName: 'Noli Tampus & Team',
    initials: 'NT',
    photoUrl: '',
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
    jobsCompleted: buildInitialJobsCompleted(5),
    availableToday: true,
    phone: '0955-209-4418',
    bio: 'Steel gates, window grills, roof leak sealant & gutter replacement for rainy season protection, and general carpentry.',
    reviews: buildInitialReviews(5, null)
  },
  {
    id: 'tech-6',
    displayName: 'Reynaldo Ocon',
    initials: 'RO',
    photoUrl: '',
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
    jobsCompleted: buildInitialJobsCompleted(6),
    availableToday: true,
    phone: '0916-558-9023',
    bio: 'Automatic washing machine, LED TV, inverter refrigerator, and microwave home repair across Malaybalay and nearby towns.',
    reviews: buildInitialReviews(6, {
      author: 'Liza M. (Casisang)',
      rating: 5,
      text: 'Paspas nakit-an ang guba sa among washing machine, barato ra pud!'
    })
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

function TechAvatar({ tech, sizeClass = 'w-11 h-11 text-sm' }) {
  if (tech.photoUrl) {
    return (
      <img
        src={tech.photoUrl}
        alt={tech.displayName}
        className={`${sizeClass} rounded-xl object-cover shrink-0 shadow-xs border border-stone-200`}
      />
    );
  }
  return (
    <div
      className={`${sizeClass} rounded-xl ${tech.avatarBg || 'bg-emerald-700'} text-white font-black flex items-center justify-center shrink-0 shadow-xs`}
    >
      {tech.initials}
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT: TRABAHONOW BUKIDNON (MOBILE + DESKTOP RESPONSIVE)
// ============================================================================

export default function App() {
  const [activeTab, setActiveTab] = useState('directory');
  const [language, setLanguage] = useState('bisaya');
  const t = TRANSLATIONS[language] || TRANSLATIONS.bisaya;

  const [technicians, setTechnicians] = useState(() => {
    try {
      const saved = localStorage.getItem(PROS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((pro, idx) => normalizeDummyProStats(pro, idx));
        }
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_TECHNICIANS.map((pro, idx) => normalizeDummyProStats(pro, idx));
  });

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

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
  const [hiringPosts, setHiringPosts] = useState(() => {
    try {
      const saved = localStorage.getItem(JOBS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_HIRING_POSTS;
  });
  const [showPostJobModal, setShowPostJobModal] = useState(false);
  const [jobForm, setJobForm] = useState({
    jobType: 'Full-Time',
    title: '',
    companyName: '',
    payRate: '',
    barangay: '',
    municipality: 'Quezon',
    contactPhone: ''
  });

  const [selectedMunicipality, setSelectedMunicipality] = useState('All Bukidnon');
  const [selectedCategory, setSelectedCategory] = useState('All Trades');
  const [searchQuery, setSearchQuery] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const [profileTechId, setProfileTechId] = useState(null);
  const [reviewPage, setReviewPage] = useState(1);
  const [showProfileReviewForm, setShowProfileReviewForm] = useState(false);
  const [profileReviewForm, setProfileReviewForm] = useState({
    author: '',
    rating: 5,
    comment: ''
  });
  const [bookingTech, setBookingTech] = useState(null);
  const [fallbackTech, setFallbackTech] = useState(null);
  const [copiedSms, setCopiedSms] = useState(false);
  const [copiedShareKey, setCopiedShareKey] = useState('');
  const [reviewBookingId, setReviewBookingId] = useState(null);
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrTab, setQrTab] = useState('scan');
  const [copiedLink, setCopiedLink] = useState(false);
  const [showAdModal, setShowAdModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState('');
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminTab, setAdminTab] = useState('ads');
  const [editingAdminAd, setEditingAdminAd] = useState(null);
  const [editingJob, setEditingJob] = useState(null);
  const [editingPro, setEditingPro] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authStep, setAuthStep] = useState('choose');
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

  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const [isIosDevice, setIsIosDevice] = useState(false);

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

  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: ''
  });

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

  const [proForm, setProForm] = useState({
    displayName: '',
    photoUrl: '',
    category: 'Aircon & Ref',
    baseMunicipality: 'Quezon',
    baseBarangay: '',
    coveredTowns: ['Quezon', 'Maramag'],
    startingRate: '',
    travelFee: '+₱100 gawas sa Poblacion',
    phone: '',
    tesdaBadge: '',
    bio: '',
    idSubmitted: true,
    availableToday: true
  });

  const navItems = [
    { id: 'directory', label: t.navJobs, icon: Home },
    { id: 'jobs', label: t.navHiring, icon: Briefcase },
    { id: 'bookings', label: t.navBookings, icon: ClipboardList, badge: bookings.length },
    { id: 'join', label: t.navJoin, icon: UserPlus }
  ];

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3600);
  };

  useEffect(() => {
    try {
      localStorage.setItem(ADS_STORAGE_KEY, JSON.stringify(localAds));
    } catch {
      // Ignore storage quota errors
    }
  }, [localAds]);

  useEffect(() => {
    try {
      localStorage.setItem(PROS_STORAGE_KEY, JSON.stringify(technicians));
    } catch {
      // Ignore storage quota errors
    }
  }, [technicians]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(JOBS_STORAGE_KEY, JSON.stringify(hiringPosts));
    } catch {
      // Ignore storage quota errors
    }
  }, [hiringPosts]);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;
    fetch(
      `${SUPABASE_URL}/rest/v1/local_ads?select=id,business_name,category_label,tagline,towns,promo_code,contact,plan_tier,payment_ref,approved&order=created_at.desc`,
      {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`
        }
      }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((rows) => {
        if (active && Array.isArray(rows) && rows.length > 0) {
          setLocalAds(rows.map(mapDbRowToAd));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const checkSecretRoute = () => {
      const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
      if (hash === ADMIN_SECRET_SLUG || path === ADMIN_SECRET_SLUG) {
        setShowAdminModal(true);
      }
    };
    checkSecretRoute();
    window.addEventListener('hashchange', checkSecretRoute);
    return () => window.removeEventListener('hashchange', checkSecretRoute);
  }, []);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const sharedProParam = (params.get('pro') || '').trim().toLowerCase();
      const sharedJobId = params.get('job');
      if (sharedProParam) {
        const foundTech = technicians.find(
          (item) =>
            item.id.toLowerCase() === sharedProParam ||
            buildProfileSlug(item.displayName, item.id) === sharedProParam
        );
        if (foundTech) {
          setActiveTab('directory');
          setProfileTechId(foundTech.id);
          setReviewPage(1);
        }
      } else if (sharedJobId) {
        const foundJob = hiringPosts.find((item) => item.id === sharedJobId);
        if (foundJob) {
          setActiveTab('jobs');
        }
      }
    } catch {
      // Ignore URL parsing issues
    }
  }, [technicians, hiringPosts]);

  useEffect(() => {
    try {
      const savedSession = localStorage.getItem(AUTH_STORAGE_KEY);
      if (savedSession) {
        const parsed = JSON.parse(savedSession);
        if (parsed && parsed.email) setCurrentUser(parsed);
      }
    } catch {
      // Ignore storage errors
    }

    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const accessToken = hashParams.get('access_token');
    if (accessToken && isSupabaseConfigured) {
      fetch(`${SUPABASE_URL}/auth/v1/user`, {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${accessToken}`
        }
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((userData) => {
          if (userData && userData.email) {
            const meta = userData.user_metadata || {};
            const sessionUser = {
              name: meta.full_name || meta.name || userData.email.split('@')[0],
              email: userData.email,
              phone: meta.phone || '',
              provider: userData.app_metadata?.provider || 'oauth'
            };
            setCurrentUser(sessionUser);
            try {
              localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sessionUser));
            } catch {
              // Ignore storage errors
            }
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
            triggerToast(`Welcome back, ${sessionUser.name}!`);
          }
        })
        .catch(() => {});
    }
  }, []);

  useEffect(() => {
    const ua = window.navigator.userAgent || '';
    const ios = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
    setIsIosDevice(ios);
    if (ios) {
      setShowInstallBanner(true);
    }

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;
    if (window.google && window.google.accounts && window.google.accounts.id) {
      setGoogleGsiReady(true);
      return;
    }
    const existing = document.getElementById('google-gsi-script');
    if (existing) {
      existing.addEventListener('load', () => setGoogleGsiReady(true));
      return;
    }
    const script = document.createElement('script');
    script.id = 'google-gsi-script';
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => setGoogleGsiReady(true);
    document.head.appendChild(script);
  }, []);

  const generateGoogleNonce = () => {
    const raw =
      typeof crypto !== 'undefined' && crypto.getRandomValues
        ? Array.from(crypto.getRandomValues(new Uint8Array(16)))
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('')
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    googleNonceRef.current = raw;
    return raw;
  };

  const handleGoogleIdToken = async (idToken) => {
    if (!idToken) return;
    setAuthLoading(true);
    setAuthError('');
    try {
      if (isSupabaseConfigured) {
        const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=id_token`, {
          method: 'POST',
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            provider: 'google',
            id_token: idToken,
            nonce: googleNonceRef.current || undefined
          })
        });
        const data = await res.json();
        if (res.ok && data.user && data.user.email) {
          const meta = data.user.user_metadata || {};
          const sessionUser = {
            name: meta.full_name || meta.name || data.user.email.split('@')[0],
            email: data.user.email,
            phone: meta.phone || '',
            provider: 'google'
          };
          setCurrentUser(sessionUser);
          try {
            localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sessionUser));
          } catch {
            // Ignore storage errors
          }
          setShowAuthModal(false);
          triggerToast(`Signed in as ${sessionUser.name}`);
          setAuthLoading(false);
          return;
        }
      }

      const payloadPart = idToken.split('.')[1];
      const decoded = JSON.parse(atob(payloadPart.replace(/-/g, '+').replace(/_/g, '/')));
      const sessionUser = {
        name: decoded.name || decoded.given_name || 'TrabahoNow User',
        email: decoded.email || '',
        phone: '',
        provider: 'google'
      };
      setCurrentUser(sessionUser);
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sessionUser));
      } catch {
        // Ignore storage errors
      }
      setShowAuthModal(false);
      triggerToast(`Signed in as ${sessionUser.name}`);
    } catch {
      setAuthError('Unable to complete Google Sign-In. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    if (!showAuthModal || authStep !== 'choose' || !googleGsiReady || !GOOGLE_CLIENT_ID) return;
    if (!googleBtnRef.current || !window.google?.accounts?.id) return;

    const nonce = generateGoogleNonce();
    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (response) => {
        if (response?.credential) {
          handleGoogleIdToken(response.credential);
        }
      },
      nonce
    });
    googleBtnRef.current.innerHTML = '';
    window.google.accounts.id.renderButton(googleBtnRef.current, {
      theme: 'outline',
      size: 'large',
      width: 320,
      text: 'continue_with'
    });
  }, [showAuthModal, authStep, googleGsiReady]);

  const handleOAuthLogin = (provider) => {
    setAuthError('');
    if (!isSupabaseConfigured) {
      const demoUser = {
        name: provider === 'facebook' ? 'Bukidnon Partner' : 'TrabahoNow Member',
        email: `${provider}@trabaho-now.online`,
        phone: '',
        provider
      };
      setCurrentUser(demoUser);
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(demoUser));
      } catch {
        // Ignore storage errors
      }
      setShowAuthModal(false);
      triggerToast(`Signed in with ${provider === 'facebook' ? 'Facebook' : 'Google'}`);
      return;
    }

    const redirectTo = encodeURIComponent(window.location.origin);
    window.location.href = `${SUPABASE_URL}/auth/v1/authorize?provider=${provider}&redirect_to=${redirectTo}`;
  };

  const handleEmailAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (!authEmail.trim() || !authPassword.trim()) {
      setAuthError('Please enter your email and password.');
      return;
    }
    setAuthLoading(true);
    try {
      if (isSupabaseConfigured) {
        const endpoint =
          authMode === 'signup'
            ? `${SUPABASE_URL}/auth/v1/signup`
            : `${SUPABASE_URL}/auth/v1/token?grant_type=password`;
        const body =
          authMode === 'signup'
            ? {
                email: authEmail.trim(),
                password: authPassword,
                data: {
                  full_name: authName.trim() || authEmail.split('@')[0],
                  phone: authPhone.trim()
                }
              }
            : {
                email: authEmail.trim(),
                password: authPassword
              };

        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(body)
        });
        const data = await res.json();
        if (!res.ok) {
          setAuthError(data.msg || data.error_description || 'Authentication failed.');
          setAuthLoading(false);
          return;
        }
        const userObj = data.user || data;
        const meta = userObj.user_metadata || {};
        const sessionUser = {
          name: authName.trim() || meta.full_name || authEmail.split('@')[0],
          email: userObj.email || authEmail.trim(),
          phone: authPhone.trim() || meta.phone || '',
          provider: 'email'
        };
        setCurrentUser(sessionUser);
        try {
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sessionUser));
        } catch {
          // Ignore storage errors
        }
        setShowAuthModal(false);
        triggerToast(`Welcome, ${sessionUser.name}!`);
      } else {
        const sessionUser = {
          name: authName.trim() || authEmail.split('@')[0],
          email: authEmail.trim(),
          phone: authPhone.trim(),
          provider: 'email'
        };
        setCurrentUser(sessionUser);
        try {
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sessionUser));
        } catch {
          // Ignore storage errors
        }
        setShowAuthModal(false);
        triggerToast(`Welcome, ${sessionUser.name}!`);
      }
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    triggerToast('Signed out of TrabahoNow.');
  };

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

  const handleCopyAppLink = () => {
    copyTextToClipboard(APP_URL);
    setCopiedLink(true);
    triggerToast('Na-copy na ang link sa TrabahoNow!');
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const getProfileShareUrl = (techOrId) => {
    const techObj =
      typeof techOrId === 'object' && techOrId !== null
        ? techOrId
        : technicians.find((item) => item.id === techOrId);
    const slug = techObj
      ? buildProfileSlug(techObj.displayName, techObj.id)
      : buildProfileSlug('', techOrId);

    try {
      const url = new URL(window.location.origin + window.location.pathname);
      url.searchParams.set('pro', slug);
      return url.toString();
    } catch {
      return `${APP_URL}/?pro=${encodeURIComponent(slug)}`;
    }
  };

  const getJobShareUrl = (jobId) => {
    try {
      const url = new URL(window.location.origin + window.location.pathname);
      url.searchParams.set('job', jobId);
      return url.toString();
    } catch {
      return `${APP_URL}/?job=${encodeURIComponent(jobId)}`;
    }
  };

  const copyTextToClipboard = (text) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
      return;
    }
    try {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'absolute';
      helper.style.left = '-9999px';
      document.body.appendChild(helper);
      helper.select();
      document.execCommand('copy');
      document.body.removeChild(helper);
    } catch {
      // Ignore fallback copy errors
    }
  };

  const handleShareItem = async ({ shareKey, title, text, url }) => {
    copyTextToClipboard(url);
    setCopiedShareKey(shareKey);
    setTimeout(() => {
      setCopiedShareKey((prev) => (prev === shareKey ? '' : prev));
    }, 2500);

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url });
        triggerToast('Na-share na ang link! (Na-copy pud sa clipboard)');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    triggerToast('Na-copy na ang unique link — pwede na i-paste sa Facebook, Messenger o SMS!');
  };

  const handlePhotoFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      triggerToast('Palihug pag-pili og image file (JPG, PNG, WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 360;
        let { width, height } = img;
        if (width > height && width > maxSide) {
          height = Math.round((height * maxSide) / width);
          width = maxSide;
        } else if (height >= width && height > maxSide) {
          width = Math.round((width * maxSide) / height);
          height = maxSide;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
          setProForm((prev) => ({ ...prev, photoUrl: dataUrl }));
          triggerToast('Na-upload na imong profile photo!');
        }
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  };

  const openBookingModal = (tech) => {
    setBookingForm((prev) => ({
      ...prev,
      customerName: prev.customerName || currentUser?.name || '',
      customerPhone: prev.customerPhone || currentUser?.phone || '',
      municipality: tech.baseMunicipality || 'Quezon'
    }));
    setBookingTech(tech);
  };

  const carouselAds = useMemo(() => {
    const approved = localAds.filter((ad) => ad.approved);
    if (selectedMunicipality === 'All Bukidnon') {
      return approved.slice(0, 5);
    }
    const townLower = selectedMunicipality.toLowerCase();
    const matchingFirst = approved.filter((ad) =>
      (ad.towns || '').toLowerCase().includes(townLower)
    );
    const others = approved.filter(
      (ad) => !(ad.towns || '').toLowerCase().includes(townLower)
    );
    return [...matchingFirst, ...others].slice(0, 5);
  }, [localAds, selectedMunicipality]);

  useEffect(() => {
    setActiveAdIndex(0);
  }, [selectedMunicipality, carouselAds.length]);

  useEffect(() => {
    if (carouselAds.length <= 1) return;
    const timer = setInterval(() => {
      setActiveAdIndex((prev) => (prev + 1) % carouselAds.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [carouselAds.length]);

  const activeCarouselAd =
    carouselAds.length > 0 ? carouselAds[activeAdIndex % carouselAds.length] : null;
  const pendingAdsCount = localAds.filter((ad) => !ad.approved).length;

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

  const allProfileReviews = useMemo(
    () => (profileTech && Array.isArray(profileTech.reviews) ? profileTech.reviews : []),
    [profileTech]
  );

  const totalReviewPages = Math.max(1, Math.ceil(allProfileReviews.length / REVIEWS_PER_PAGE));

  useEffect(() => {
    if (reviewPage > totalReviewPages) {
      setReviewPage(totalReviewPages);
    }
  }, [reviewPage, totalReviewPages]);

  const paginatedProfileReviews = useMemo(() => {
    const startIdx = (reviewPage - 1) * REVIEWS_PER_PAGE;
    return allProfileReviews.slice(startIdx, startIdx + REVIEWS_PER_PAGE);
  }, [allProfileReviews, reviewPage]);

  const openProfileModal = (techId) => {
    setProfileTechId(techId);
    setReviewPage(1);
    setShowProfileReviewForm(false);
    setProfileReviewForm({
      author: currentUser?.name || '',
      rating: 5,
      comment: ''
    });
  };

  const handleSubmitProfileReview = (e) => {
    e.preventDefault();
    if (!profileTech) return;
    if (!profileReviewForm.author.trim() || !profileReviewForm.comment.trim()) {
      triggerToast('Palihug isulat imong ngalan ug review.');
      return;
    }
    if (containsBadWords(profileReviewForm.author, profileReviewForm.comment)) {
      triggerToast('Palihug likayi ang dili maayong pulong sa imong review.');
      return;
    }

    const newReview = {
      id: `rev-${Date.now()}`,
      author: profileReviewForm.author.trim(),
      rating: Number(profileReviewForm.rating) || 5,
      text: profileReviewForm.comment.trim()
    };

    setTechnicians((prev) =>
      prev.map((tech) => {
        if (tech.id !== profileTech.id) return tech;
        const updatedReviews = [newReview, ...(tech.reviews || [])];
        const newCount = (tech.jobsCompleted || 0) + 1;
        const avgRating = Number(
          (
            updatedReviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0) /
            updatedReviews.length
          ).toFixed(1)
        );
        return {
          ...tech,
          reviews: updatedReviews,
          jobsCompleted: newCount,
          rating: avgRating
        };
      })
    );

    setReviewPage(1);
    setShowProfileReviewForm(false);
    setProfileReviewForm({ author: currentUser?.name || '', rating: 5, comment: '' });
    triggerToast(`Salamat! Na-post na imong review para kang ${profileTech.displayName}.`);
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    if (!bookingTech) return;
    if (!bookingForm.customerName.trim() || !bookingForm.customerPhone.trim()) {
      triggerToast('Palihug ilagay imong pangalan ug mobile number.');
      return;
    }
    if (containsBadWords(bookingForm.customerName, bookingForm.landmark, bookingForm.issue)) {
      triggerToast('Palihug gamita ang limpyo ug matinahuron nga pulong.');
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
      landmark: bookingForm.landmark.trim() || 'Near Highway',
      issue: bookingForm.issue.trim() || 'Service check-up & repair',
      photoAttached: bookingForm.photoAttached,
      date: bookingForm.date,
      timeSlot: bookingForm.timeSlot,
      paymentMethod: bookingForm.paymentMethod,
      status: 'Confirmed',
      reviewed: false
    };

    setBookings((prev) => [newBooking, ...prev]);
    setBookingTech(null);
    setActiveTab('bookings');
    triggerToast(`Na-book na si ${bookingTech.displayName}!`);
  };

  const handleCompleteBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'Completed' } : b))
    );
    triggerToast('Markahan nga Completed — pwede na ka mu-rate!');
  };

  const handleSubmitReview = (e, booking) => {
    e.preventDefault();
    if (!reviewForm.comment.trim()) {
      triggerToast('Palihug isulat imong mubo nga review.');
      return;
    }
    if (containsBadWords(reviewForm.comment)) {
      triggerToast('Palihug likayi ang dili maayong pulong.');
      return;
    }

    const revItem = {
      id: `r-${Date.now()}`,
      author: `${booking.customerName} (${booking.barangay})`,
      rating: Number(reviewForm.rating) || 5,
      text: reviewForm.comment.trim()
    };

    setTechnicians((prev) =>
      prev.map((tech) => {
        if (tech.id !== booking.techId) return tech;
        const updatedReviews = [revItem, ...(tech.reviews || [])];
        const avgRating = Number(
          (
            updatedReviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0) /
            updatedReviews.length
          ).toFixed(1)
        );
        return {
          ...tech,
          reviews: updatedReviews,
          jobsCompleted: (tech.jobsCompleted || 0) + 1,
          rating: avgRating
        };
      })
    );

    setBookings((prev) =>
      prev.map((b) => (b.id === booking.id ? { ...b, reviewed: true } : b))
    );
    setReviewBookingId(null);
    setReviewForm({ rating: 5, comment: '' });
    triggerToast('Salamat sa imong rating ug review!');
  };

  const handleSubmitLocalAd = async (e) => {
    e.preventDefault();
    const resolvedCategory =
      adForm.categoryLabel === 'Others'
        ? adForm.customCategory.trim()
        : adForm.categoryLabel;

    if (
      !adForm.businessName.trim() ||
      !resolvedCategory ||
      !adForm.tagline.trim() ||
      !adForm.contact.trim() ||
      !adForm.paymentRef.trim()
    ) {
      triggerToast('Palihug pun-i ang tanang required fields apil ang GCash Ref #.');
      return;
    }
    if (
      containsBadWords(
        adForm.businessName,
        resolvedCategory,
        adForm.tagline,
        adForm.towns
      )
    ) {
      triggerToast('Palihug gamita ang limpyo nga pulong sa imong ad.');
      return;
    }

    const newAd = {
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

    setLocalAds((prev) => [newAd, ...prev]);

    if (isSupabaseConfigured) {
      fetch(`${SUPABASE_URL}/rest/v1/local_ads`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify(mapAdToDbRow(newAd))
      }).catch(() => {});
    }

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
    setShowAdModal(false);
    triggerToast('I-verify sa TrabahoNow ang GCash Ref # para ma-publish imong ad.');
  };

  const handleToggleAdApproval = (adId) => {
    setLocalAds((prev) => {
      const next = prev.map((ad) =>
        ad.id === adId ? { ...ad, approved: !ad.approved } : ad
      );
      const target = next.find((a) => a.id === adId);
      if (target && isSupabaseConfigured) {
        fetch(`${SUPABASE_URL}/rest/v1/local_ads?id=eq.${encodeURIComponent(adId)}`, {
          method: 'PATCH',
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
            Prefer: 'return=minimal'
          },
          body: JSON.stringify({ approved: target.approved })
        }).catch(() => {});
      }
      return next;
    });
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
    triggerToast('Na-delete na ang ad.');
  };

  const handleSaveEditedAd = (e) => {
    e.preventDefault();
    if (!editingAdminAd) return;
    if (!editingAdminAd.businessName.trim() || !editingAdminAd.tagline.trim()) {
      triggerToast('Business name ug promo details kay required.');
      return;
    }

    const updatedAd = {
      ...editingAdminAd,
      businessName: editingAdminAd.businessName.trim(),
      categoryLabel: editingAdminAd.categoryLabel.trim() || 'Others',
      tagline: editingAdminAd.tagline.trim(),
      towns: editingAdminAd.towns.trim() || 'Bukidnon',
      promoCode: editingAdminAd.promoCode.trim().toUpperCase() || 'BUKIDNON',
      contact: editingAdminAd.contact.trim(),
      planTier: editingAdminAd.planTier.trim() || '₱150 / Week',
      paymentRef: editingAdminAd.paymentRef.trim()
    };

    setLocalAds((prev) => prev.map((ad) => (ad.id === updatedAd.id ? updatedAd : ad)));

    if (isSupabaseConfigured) {
      fetch(`${SUPABASE_URL}/rest/v1/local_ads?id=eq.${encodeURIComponent(updatedAd.id)}`, {
        method: 'PATCH',
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify(mapAdToDbRow(updatedAd))
      }).catch(() => {});
    }

    setEditingAdminAd(null);
    triggerToast('Na-update na ang Business Ad!');
  };

  const handleDeleteJobPost = (jobId) => {
    setHiringPosts((prev) => prev.filter((job) => job.id !== jobId));
    triggerToast('Na-delete na ang job posting.');
  };

  const handleSaveEditedJob = (e) => {
    e.preventDefault();
    if (!editingJob) return;
    if (
      !editingJob.title.trim() ||
      !editingJob.companyName.trim() ||
      !editingJob.payRate.trim() ||
      !editingJob.contactPhone.trim()
    ) {
      triggerToast('Palihug pun-i ang tanang required fields sa job posting.');
      return;
    }
    if (
      !hasMeaningfulWords(editingJob.title, 3) ||
      !hasMeaningfulWords(editingJob.companyName, 3)
    ) {
      triggerToast('Palihug isulat ang tinuod nga job title ug employer name.');
      return;
    }
    if (!isValidPhPhone(editingJob.contactPhone)) {
      triggerToast('Palihug ilagay ang sakto nga 11-digit PH mobile number.');
      return;
    }

    const updatedJob = {
      ...editingJob,
      title: editingJob.title.trim(),
      companyName: editingJob.companyName.trim(),
      payRate: editingJob.payRate.trim(),
      barangay: editingJob.barangay.trim() || 'Poblacion',
      contactPhone: editingJob.contactPhone.trim()
    };

    setHiringPosts((prev) => prev.map((job) => (job.id === updatedJob.id ? updatedJob : job)));
    setEditingJob(null);
    triggerToast('Na-update na ang Job Posting!');
  };

  const handleDeleteTechnician = (techId) => {
    setTechnicians((prev) => prev.filter((tech) => tech.id !== techId));
    if (profileTechId === techId) setProfileTechId(null);
    triggerToast('Na-delete na ang worker profile / user.');
  };

  const handleSaveEditedPro = (e) => {
    e.preventDefault();
    if (!editingPro) return;
    if (!editingPro.displayName.trim() || !editingPro.phone.trim()) {
      triggerToast('Name ug mobile number kay required.');
      return;
    }

    const cleanName = editingPro.displayName.trim();
    const parts = cleanName.split(/\s+/);
    const initials =
      parts.length >= 2
        ? `${parts[0][0] || ''}${parts[parts.length - 1][0] || ''}`.toUpperCase()
        : cleanName.slice(0, 2).toUpperCase();

    const updatedPro = {
      ...editingPro,
      displayName: cleanName,
      initials: initials || 'TN',
      baseBarangay: editingPro.baseBarangay.trim() || 'Poblacion',
      startingRate: editingPro.startingRate.trim().toLowerCase().startsWith('starts')
        ? editingPro.startingRate.trim()
        : `Starts at ${editingPro.startingRate.trim()}`,
      phone: editingPro.phone.trim(),
      tesdaBadge: editingPro.tesdaBadge.trim(),
      bio: editingPro.bio.trim()
    };

    setTechnicians((prev) => prev.map((tech) => (tech.id === updatedPro.id ? updatedPro : tech)));
    setEditingPro(null);
    triggerToast(`Na-update na ang profile ni ${cleanName}!`);
  };

  const toggleCoveredTown = (town) => {
    setProForm((prev) => {
      const exists = prev.coveredTowns.includes(town);
      if (exists) {
        if (prev.coveredTowns.length === 1) return prev;
        return { ...prev, coveredTowns: prev.coveredTowns.filter((tItem) => tItem !== town) };
      }
      return { ...prev, coveredTowns: [...prev.coveredTowns, town] };
    });
  };

  const handleRegisterPro = (e) => {
    e.preventDefault();
    if (
      !proForm.displayName.trim() ||
      !proForm.phone.trim() ||
      !proForm.startingRate.trim()
    ) {
      triggerToast('Palihug ilagay imong pangalan, starting rate, ug mobile number.');
      return;
    }
    if (containsBadWords(proForm.displayName, proForm.baseBarangay, proForm.bio)) {
      triggerToast('Palihug gamita ang limpyo ug matinahuron nga pulong.');
      return;
    }

    const cleanName = proForm.displayName.trim();
    const parts = cleanName.split(/\s+/);
    const initials =
      parts.length >= 2
        ? `${parts[0][0] || ''}${parts[parts.length - 1][0] || ''}`.toUpperCase()
        : cleanName.slice(0, 2).toUpperCase();

    const newPro = {
      id: `tech-${Date.now()}`,
      displayName: cleanName,
      initials: initials || 'TN',
      photoUrl: proForm.photoUrl || '',
      avatarBg: 'bg-emerald-800',
      category: proForm.category,
      baseMunicipality: proForm.baseMunicipality,
      baseBarangay: proForm.baseBarangay.trim() || 'Poblacion',
      coveredTowns:
        proForm.coveredTowns.length > 0
          ? proForm.coveredTowns
          : [proForm.baseMunicipality],
      startingRate: proForm.startingRate.trim().toLowerCase().startsWith('starts')
        ? proForm.startingRate.trim()
        : `Starts at ${proForm.startingRate.trim()}`,
      rateDetail: 'base service rate',
      travelFee: proForm.travelFee.trim() || '+₱100 gawas sa Poblacion',
      verifiedId: Boolean(proForm.idSubmitted),
      tesdaBadge: proForm.tesdaBadge.trim() || '',
      rating: 5.0,
      jobsCompleted: 1,
      availableToday: Boolean(proForm.availableToday),
      phone: proForm.phone.trim(),
      bio:
        proForm.bio.trim() ||
        `Kasaligan nga ${proForm.category} service provider sa ${proForm.baseMunicipality}, Bukidnon.`,
      reviews: []
    };

    setTechnicians((prev) => [newPro, ...prev]);
    setProForm({
      displayName: '',
      photoUrl: '',
      category: 'Aircon & Ref',
      baseMunicipality: 'Quezon',
      baseBarangay: '',
      coveredTowns: ['Quezon', 'Maramag'],
      startingRate: '',
      travelFee: '+₱100 gawas sa Poblacion',
      phone: '',
      tesdaBadge: '',
      bio: '',
      idSubmitted: true,
      availableToday: true
    });
    setActiveTab('directory');
    triggerToast(`Na-publish na imong Worker Profile, ${cleanName}!`);
  };

  const handleToggleProAvailability = (techId) => {
    setTechnicians((prev) =>
      prev.map((tech) =>
        tech.id === techId ? { ...tech, availableToday: !tech.availableToday } : tech
      )
    );
    triggerToast('Na-update na ang availability status!');
  };

  const handlePublishJobPost = (e) => {
    e.preventDefault();
    if (
      !jobForm.title.trim() ||
      !jobForm.companyName.trim() ||
      !jobForm.payRate.trim() ||
      !jobForm.contactPhone.trim()
    ) {
      triggerToast('Palihug pun-i ang job title, business/employer, pay rate, ug contact #.');
      return;
    }
    if (
      containsBadWords(jobForm.title, jobForm.companyName, jobForm.payRate, jobForm.barangay)
    ) {
      triggerToast('Palihug gamita ang limpyo ug matinahuron nga pulong.');
      return;
    }
    if (
      !hasMeaningfulWords(jobForm.title, 3) ||
      !hasMeaningfulWords(jobForm.companyName, 3)
    ) {
      triggerToast(
        'Palihug isulat ang tinuod nga job title ug shop/employer name (dili numero o random text).'
      );
      return;
    }
    if (jobForm.barangay.trim() && !hasMeaningfulWords(jobForm.barangay, 3)) {
      triggerToast('Palihug ilagay ang sakto nga barangay o sitio.');
      return;
    }
    if (!/\d/.test(jobForm.payRate)) {
      triggerToast('Palihug ilagay ang klaro nga rate o sweldo (pananglitan: ₱450 / adlaw).');
      return;
    }
    if (!isValidPhPhone(jobForm.contactPhone)) {
      triggerToast('Palihug ilagay ang sakto nga 11-digit PH mobile number (e.g., 0917-xxx-xxxx).');
      return;
    }

    const newJob = {
      id: `job-${Date.now()}`,
      jobType: jobForm.jobType,
      title: jobForm.title.trim(),
      companyName: jobForm.companyName.trim(),
      payRate: jobForm.payRate.trim(),
      barangay: jobForm.barangay.trim() || 'Poblacion',
      municipality: jobForm.municipality,
      contactPhone: jobForm.contactPhone.trim()
    };

    setHiringPosts((prev) => [newJob, ...prev]);
    setJobForm({
      jobType: 'Full-Time',
      title: '',
      companyName: '',
      payRate: '',
      barangay: '',
      municipality: 'Quezon',
      contactPhone: ''
    });
    setShowPostJobModal(false);
    triggerToast('Na-post na imong job opening sa Hiring tab!');
  };

  const handleDownloadShortBondFlyer = async () => {
    try {
      const drawWrappedText = (ctx, text, x, y, maxWidth, lineHeight) => {
        const words = String(text || '').split(/\s+/).filter(Boolean);
        let line = '';
        let currentY = y;
        for (let i = 0; i < words.length; i += 1) {
          const testLine = line ? `${line} ${words[i]}` : words[i];
          if (ctx.measureText(testLine).width > maxWidth && line) {
            ctx.fillText(line, x, currentY);
            line = words[i];
            currentY += lineHeight;
          } else {
            line = testLine;
          }
        }
        if (line) {
          ctx.fillText(line, x, currentY);
          currentY += lineHeight;
        }
        return currentY;
      };

      const canvas = document.createElement('canvas');
      canvas.width = 850;
      canvas.height = 1100;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        triggerToast('Gamita ang Print Flyer button aron ma-save as PDF/PNG.');
        return;
      }

      ctx.fillStyle = '#FFFDF7';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = '#064e3b';
      ctx.lineWidth = 10;
      ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

      ctx.fillStyle = '#022c22';
      ctx.fillRect(42, 42, canvas.width - 84, 210);

      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(42, 244, canvas.width - 84, 8);

      ctx.save();
      ctx.beginPath();
      ctx.arc(124, 146, 46, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFDF7';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#fbbf24';
      ctx.stroke();
      ctx.fillStyle = '#022c22';
      ctx.font = '900 30px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TN', 124, 147);
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 18px sans-serif';
      ctx.fillText('BUKIDNON MICRO-JOBS & LOCAL PROS DIRECTORY', canvas.width / 2 + 34, 88);

      ctx.font = '900 62px sans-serif';
      const brandPrefix = 'Trabaho';
      const brandSuffix = 'Now';
      const prefixW = ctx.measureText(brandPrefix).width;
      const suffixW = ctx.measureText(brandSuffix).width;
      const startX = canvas.width / 2 + 34 - (prefixW + suffixW) / 2;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(brandPrefix, startX, 162);
      ctx.fillStyle = '#fbbf24';
      ctx.fillText(brandSuffix, startX + prefixW, 162);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#d1fae5';
      ctx.font = '700 20px sans-serif';
      ctx.fillText(
        'Paspas • Kasaligan • Duol sa Imong Barangay sa Bukidnon',
        canvas.width / 2 + 34,
        208
      );

      ctx.fillStyle = '#064e3b';
      ctx.font = '900 32px sans-serif';
      ctx.fillText('NANGITA OG TRABAHO O TRABAHANTE?', canvas.width / 2, 306);

      ctx.fillStyle = '#475569';
      ctx.font = '600 19px sans-serif';
      ctx.fillText(
        'Aircon • Electrical & Solar • Plumbing • Auto/Motor • Welding • Appliances',
        canvas.width / 2,
        342
      );

      ctx.fillStyle = '#ecfdf5';
      ctx.strokeStyle = '#a7f3d0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(66, 374, 404, 226, 20);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#064e3b';
      ctx.font = '900 20px sans-serif';
      ctx.fillText('PARA SA MGA KUSTOMER', 88, 410);

      ctx.fillStyle = '#1e293b';
      ctx.font = '600 16.5px sans-serif';
      let kY = 442;
      kY = drawWrappedText(ctx, '✓ Pangita og duol nga Pro sa inyong lungsod', 88, kY, 362, 23);
      kY = drawWrappedText(ctx, '✓ Klaro nga starting rate & Verified ID', 88, kY, 362, 23);
      kY = drawWrappedText(ctx, '✓ Book online o direkta Call / SMS', 88, kY, 362, 23);
      drawWrappedText(ctx, '✓ 100% LIBRE — walay booking fee', 88, kY, 362, 23);

      ctx.fillStyle = '#fffbeb';
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(66, 618, 404, 236, 20);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#78350f';
      ctx.font = '900 20px sans-serif';
      ctx.fillText('PARA SA PROS & NEGOSYO', 88, 654);

      ctx.fillStyle = '#1e293b';
      ctx.font = '600 16.5px sans-serif';
      let pY = 686;
      pY = drawWrappedText(ctx, '✓ I-lista imong serbisyo sulod sa 2 minutos', 88, pY, 362, 23);
      pY = drawWrappedText(
        ctx,
        '✓ Makit-an sa Quezon, Maramag, Valencia, Malaybalay, Don Carlos & tibuok Bukidnon',
        88,
        pY,
        362,
        23
      );
      drawWrappedText(ctx, '✓ I-promote imong tindahan o local promo', 88, pY, 362, 23);

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#064e3b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(492, 374, 292, 480, 24);
      ctx.fill();
      ctx.stroke();

      const qrCenterX = 638;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#064e3b';
      ctx.font = '900 20px sans-serif';
      ctx.fillText('I-SCAN DIRI', qrCenterX, 412);

      const qrImg = new Image();
      qrImg.crossOrigin = 'anonymous';
      await new Promise((resolve) => {
        qrImg.onload = () => resolve();
        qrImg.onerror = () => resolve();
        qrImg.src = QR_IMAGE_URL;
      });

      if (qrImg.complete && qrImg.naturalWidth > 0) {
        ctx.drawImage(qrImg, qrCenterX - 108, 430, 216, 216);
      } else {
        ctx.fillStyle = '#f1f5f9';
        ctx.fillRect(qrCenterX - 108, 430, 216, 216);
        ctx.fillStyle = '#064e3b';
        ctx.font = '800 17px sans-serif';
        ctx.fillText('QR: trabaho-now.online', qrCenterX, 540);
      }

      ctx.fillStyle = '#0f172a';
      ctx.font = '800 16px sans-serif';
      ctx.fillText('Gamita ang Phone Camera', qrCenterX, 682);
      ctx.fillStyle = '#475569';
      ctx.font = '600 14px sans-serif';
      ctx.fillText('pwede ma-Install sa Home Screen', qrCenterX, 708);

      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.roundRect(qrCenterX - 122, 742, 244, 52, 14);
      ctx.fill();

      ctx.fillStyle = '#022c22';
      ctx.font = '900 17px sans-serif';
      ctx.fillText('trabaho-now.online', qrCenterX, 774);

      ctx.fillStyle = '#022c22';
      ctx.fillRect(42, 882, canvas.width - 84, 174);

      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 19px sans-serif';
      ctx.fillText(
        'I-PRINT SA SHORT BOND PAPER (8.5" x 11") • IPAPILIT SA BARANGAY & TINDAHAN',
        canvas.width / 2,
        930
      );

      ctx.fillStyle = '#ecfdf5';
      ctx.font = '600 18px sans-serif';
      ctx.fillText(
        'Bisaya • Ilonggo • Maranaw • Tagalog • English',
        canvas.width / 2,
        972
      );

      ctx.fillStyle = '#a7f3d0';
      ctx.font = '700 15.5px sans-serif';
      ctx.fillText(
        'Website: https://trabaho-now.online  |  Ad & Partner Inquiries: GCash 0995-779-1723',
        canvas.width / 2,
        1018
      );

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'TrabahoNow-Bukidnon-ShortBond-Flyer.png';
      link.href = dataUrl;
      link.click();
      triggerToast('Na-download na ang Short Bond Flyer (PNG)!');
    } catch {
      triggerToast('Gamita ang Print Flyer button aron ma-print o ma-save.');
    }
  };

  const handleCopySms = (tech) => {
    const smsText = `Maayong adlaw ${tech.displayName}, nakita nako imong profile sa TrabahoNow. Magpa-check unta ko og ${tech.category} diri sa ${tech.baseMunicipality}.`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(smsText).catch(() => {});
    }
    setCopiedSms(true);
    triggerToast('Na-copy na ang SMS template!');
    setTimeout(() => setCopiedSms(false), 2500);
  };

  const renderAdCard = (ad) => (
    <div className="bg-amber-50/95 border border-amber-300/80 rounded-2xl p-3.5 shadow-xs space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 bg-amber-400 text-emerald-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
          <Store className="w-3 h-3" />
          {ad.categoryLabel}
        </span>
        {carouselAds.length > 1 && (
          <span className="text-[10px] font-bold text-slate-500 shrink-0">
            {(activeAdIndex % carouselAds.length) + 1}/{carouselAds.length}
          </span>
        )}
      </div>

      <div>
        <h3 className="font-extrabold text-sm text-slate-900">{ad.businessName}</h3>
        <p className="text-xs text-slate-700 leading-snug mt-0.5">{ad.tagline}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
        <span className="inline-flex items-center gap-1 font-extrabold text-amber-900 bg-white px-2.5 py-1 rounded-lg border border-amber-300">
          <Tag className="w-3 h-3 text-amber-600" />
          Code: {ad.promoCode}
        </span>
        <span className="font-bold text-emerald-900">
          {ad.towns} • Contact: {ad.contact}
        </span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-slate-900 flex flex-col">
      <div className="w-full min-h-screen bg-stone-50 flex flex-col relative pb-20 lg:pb-0">
        {/* Toast Banner */}
        {toastMessage && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-950 text-white px-4 py-2.5 rounded-full shadow-xl border border-emerald-700/70 flex items-center gap-2 text-xs font-semibold max-w-[92vw]">
            <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </div>
        )}

        {/* ====================================================================
            TOP BRAND HEADER (MOBILE COMPACT + DESKTOP WIDE NAVIGATION)
           ==================================================================== */}
        <header className="bg-emerald-950 text-white sticky top-0 z-30 shadow-md">
          <div className="max-w-6xl mx-auto px-4 lg:px-6 pt-3 pb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setActiveTab('directory')}
                className="flex items-center gap-2.5 text-left cursor-pointer min-w-0"
              >
                <TrabahoNowLogo className="w-10 h-10 shrink-0" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-black text-lg lg:text-xl tracking-tight leading-none">
                      Trabaho<span className="text-amber-400">Now</span>
                    </span>
                    <span className="bg-amber-400/20 text-amber-300 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                      Bukidnon
                    </span>
                  </div>
                  <p className="text-[11px] text-emerald-200/90 truncate mt-0.5">{t.subtitle}</p>
                </div>
              </button>
            </div>

            <nav className="hidden lg:flex items-center gap-1.5 bg-emerald-900/70 p-1 rounded-xl border border-emerald-800/80">
              {navItems.map((item) => {
                const IconComp = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
                      active
                        ? 'bg-amber-400 text-emerald-950 shadow-xs'
                        : 'text-emerald-100 hover:bg-emerald-800/80'
                    }`}
                  >
                    <IconComp className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                    {item.badge > 0 && (
                      <span className="bg-emerald-950 text-amber-300 text-[10px] font-black px-1.5 py-0.2 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-1.5 shrink-0">
              {currentUser ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Sign out"
                  className="bg-emerald-900 hover:bg-emerald-800 border border-emerald-700/80 text-emerald-100 px-2.5 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  <User className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="max-w-[76px] truncate">
                    {currentUser.name || t.account}
                  </span>
                  <LogOut className="w-3 h-3 text-emerald-300" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setAuthError('');
                    setAuthStep('choose');
                    setShowAuthModal(true);
                  }}
                  className="bg-amber-400 hover:bg-amber-300 text-emerald-950 px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold flex items-center gap-1 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{t.login}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setQrTab('scan');
                  setShowQrModal(true);
                }}
                title="QR Code & Short Bond Flyer"
                className="bg-emerald-900 hover:bg-emerald-800 border border-emerald-700/80 text-amber-300 p-2 rounded-xl transition-colors cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Language Selector Bar */}
          <div className="bg-emerald-900/90 border-t border-emerald-800/80">
            <div className="max-w-6xl mx-auto px-4 lg:px-6 py-1.5 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
              <span className="text-[10px] font-extrabold tracking-wider text-emerald-200 uppercase flex items-center gap-1 shrink-0">
                <Globe className="w-3 h-3 text-amber-400" />
                {t.langLabel}
              </span>
              <div className="flex items-center gap-1 shrink-0">
                {[
                  { id: 'bisaya', label: 'Bisaya' },
                  { id: 'ilonggo', label: 'Ilonggo' },
                  { id: 'maranao', label: 'Maranaw' },
                  { id: 'tagalog', label: 'Tagalog' },
                  { id: 'english', label: 'English' }
                ].map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => setLanguage(lang.id)}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold transition-colors cursor-pointer ${
                      language === lang.id
                        ? 'bg-amber-400 text-emerald-950'
                        : 'text-emerald-100 hover:bg-emerald-800'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Optional PWA Install Banner */}
        {showInstallBanner && (
          <div className="bg-amber-400 text-emerald-950 border-b border-amber-500/40">
            <div className="max-w-6xl mx-auto px-4 lg:px-6 py-2 flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <Download className="w-4 h-4 shrink-0" />
                <span className="font-extrabold truncate">
                  {isIosDevice
                    ? 'I-add ang TrabahoNow sa Home Screen (Share → Add to Home Screen)'
                    : 'I-install ang TrabahoNow App para mas paspas ablihan!'}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {!isIosDevice && (
                  <button
                    type="button"
                    onClick={handleInstallApp}
                    className="bg-emerald-950 text-amber-300 font-extrabold text-[11px] px-2.5 py-1 rounded-lg cursor-pointer"
                  >
                    Install
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowInstallBanner(false)}
                  className="p-1 text-emerald-950/70 hover:text-emerald-950 cursor-pointer"
                  aria-label="Dismiss install banner"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MAIN CONTENT AREA
           ==================================================================== */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 lg:px-6 py-4 lg:py-6 space-y-5">
          {/* TAB 1: MICRO-JOBS DIRECTORY */}
          {activeTab === 'directory' && (
            <>
              <div className="bg-white rounded-2xl p-3 lg:p-4 border border-stone-200/90 shadow-xs space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <div className="flex items-center gap-2 flex-1 bg-stone-50 border border-stone-200 rounded-xl px-3 py-2">
                    <MapPin className="w-4 h-4 text-emerald-700 shrink-0" />
                    <select
                      value={selectedMunicipality}
                      onChange={(e) => setSelectedMunicipality(e.target.value)}
                      aria-label="Select Municipality in Bukidnon"
                      className="w-full bg-transparent text-xs sm:text-sm font-bold text-slate-800 focus:outline-none cursor-pointer"
                    >
                      {BUKIDNON_MUNICIPALITIES.map((town) => (
                        <option key={town} value={town}>
                          {town === 'All Bukidnon' ? t.allLgus : `${town}, Bukidnon`}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setVerifiedOnly((prev) => !prev)}
                    className={`px-3 py-2 rounded-xl text-xs font-extrabold border flex items-center justify-center gap-1.5 transition-all shrink-0 cursor-pointer ${
                      verifiedOnly
                        ? 'bg-emerald-800 text-white border-emerald-800'
                        : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>{t.verifiedId}</span>
                  </button>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {SERVICE_CATEGORIES.map((cat) => {
                    const IconComp = cat.icon;
                    const isSelected = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-800 text-white shadow-xs'
                            : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
                        }`}
                      >
                        <IconComp className="w-3.5 h-3.5" />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-8 space-y-4">
                  <div className="lg:hidden">
                    {activeCarouselAd ? (
                      <div
                        onTouchStart={(e) => {
                          adTouchStartX.current = e.touches[0]?.clientX ?? null;
                        }}
                        onTouchEnd={(e) => {
                          if (adTouchStartX.current === null) return;
                          const endX = e.changedTouches[0]?.clientX ?? adTouchStartX.current;
                          const delta = adTouchStartX.current - endX;
                          if (Math.abs(delta) > 40 && carouselAds.length > 1) {
                            setActiveAdIndex((prev) =>
                              delta > 0
                                ? (prev + 1) % carouselAds.length
                                : (prev - 1 + carouselAds.length) % carouselAds.length
                            );
                          }
                          adTouchStartX.current = null;
                        }}
                        className="space-y-2"
                      >
                        {renderAdCard(activeCarouselAd)}
                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          <div className="w-20 hidden sm:block" />
                          {carouselAds.length > 1 ? (
                            <div className="flex items-center justify-center gap-2 mx-auto">
                              <button
                                type="button"
                                onClick={() =>
                                  setActiveAdIndex(
                                    (prev) => (prev - 1 + carouselAds.length) % carouselAds.length
                                  )
                                }
                                className="p-1 rounded-full bg-white border border-stone-200 text-slate-600 cursor-pointer"
                                aria-label="Previous ad"
                              >
                                <ChevronLeft className="w-3.5 h-3.5" />
                              </button>
                              <div className="flex items-center gap-1.5">
                                {carouselAds.map((adItem, idx) => (
                                  <button
                                    key={adItem.id}
                                    type="button"
                                    onClick={() => setActiveAdIndex(idx)}
                                    aria-label={`Ad ${idx + 1}`}
                                    className={`h-2 rounded-full transition-all cursor-pointer ${
                                      idx === activeAdIndex % carouselAds.length
                                        ? 'w-5 bg-emerald-800'
                                        : 'w-2 bg-stone-300'
                                    }`}
                                  />
                                ))}
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  setActiveAdIndex((prev) => (prev + 1) % carouselAds.length)
                                }
                                className="p-1 rounded-full bg-white border border-stone-200 text-slate-600 cursor-pointer"
                                aria-label="Next ad"
                              >
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div />
                          )}
                          <button
                            type="button"
                            onClick={() => setShowAdModal(true)}
                            className="text-[11px] font-extrabold text-emerald-800 hover:text-emerald-950 hover:underline cursor-pointer shrink-0 ml-auto"
                          >
                            {t.postBusinessAd}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-3 flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700">
                          Promote your local shop in Bukidnon
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowAdModal(true)}
                          className="font-extrabold text-emerald-800 hover:underline cursor-pointer"
                        >
                          {t.postBusinessAd}
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <h2 className="text-xs sm:text-sm font-extrabold text-slate-700">
                      {t.showingProsPrefix}{' '}
                      <span className="text-emerald-900">{filteredTechnicians.length}</span>{' '}
                      {t.showingProsSuffix}
                    </h2>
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
                        className="text-xs font-bold text-emerald-800 hover:underline cursor-pointer"
                      >
                        Reset filters
                      </button>
                    )}
                  </div>

                  {filteredTechnicians.length === 0 ? (
                    <div className="bg-white rounded-2xl p-8 border border-stone-200 text-center space-y-2">
                      <p className="font-extrabold text-sm text-slate-800">
                        Walay nakit-an nga Pro sa imong filter.
                      </p>
                      <p className="text-xs text-slate-500">
                        Sulayi pag-pili og &quot;All Bukidnon&quot; o &quot;All Trades&quot;.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {filteredTechnicians.map((tech) => {
                        const latestReview =
                          tech.reviews && tech.reviews.length > 0 ? tech.reviews[0] : null;
                        const reviewCount = (tech.reviews || []).length;
                        return (
                          <div
                            key={tech.id}
                            className="bg-white rounded-2xl p-4 border border-stone-200/90 shadow-xs hover:border-emerald-300 transition-all flex flex-col justify-between space-y-3"
                          >
                            <div className="space-y-2.5">
                              <div className="flex items-start justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => openProfileModal(tech.id)}
                                  className="flex items-start gap-2.5 text-left group cursor-pointer min-w-0"
                                >
                                  <TechAvatar tech={tech} sizeClass="w-11 h-11 text-sm" />
                                  <div className="min-w-0">
                                    <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-800 transition-colors truncate">
                                      {tech.displayName}
                                    </h3>
                                    <p className="text-xs font-bold text-emerald-800 truncate">
                                      {tech.category}
                                    </p>
                                    <div className="flex items-center gap-1.5 mt-0.5 text-[11px] font-bold text-slate-600">
                                      <span className="inline-flex items-center gap-0.5 text-amber-600">
                                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                        {tech.rating}
                                      </span>
                                      <span>•</span>
                                      <span>{tech.jobsCompleted} jobs</span>
                                      <span>•</span>
                                      <span className="text-emerald-700 underline decoration-emerald-700/40">
                                        {reviewCount} {reviewCount === 1 ? 'Review' : 'Reviews'}
                                      </span>
                                    </div>
                                  </div>
                                </button>

                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold whitespace-nowrap shrink-0 ${
                                    tech.availableToday
                                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                      : 'bg-stone-100 text-slate-500 border border-stone-200'
                                  }`}
                                >
                                  {tech.availableToday ? `● ${t.availableNow}` : t.busy}
                                </span>
                              </div>

                              <div className="flex flex-wrap items-center gap-1.5">
                                {tech.verifiedId && (
                                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200/80 px-2 py-0.5 rounded-md text-[10px] font-extrabold">
                                    <ShieldCheck className="w-3 h-3" />
                                    Verified ID
                                  </span>
                                )}
                                {tech.tesdaBadge && (
                                  <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-900 border border-amber-200/80 px-2 py-0.5 rounded-md text-[10px] font-extrabold">
                                    <Award className="w-3 h-3 text-amber-600" />
                                    {tech.tesdaBadge}
                                  </span>
                                )}
                              </div>

                              <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                                {tech.bio}
                              </p>

                              {latestReview && (
                                <button
                                  type="button"
                                  onClick={() => openProfileModal(tech.id)}
                                  className="w-full text-left bg-stone-50 hover:bg-emerald-50/50 border border-stone-200/70 rounded-xl px-2.5 py-1.5 text-[11px] text-slate-600 transition-colors cursor-pointer"
                                >
                                  <span className="font-bold text-slate-800">
                                    &ldquo;{getTranslatedReviewText(latestReview, language)}&rdquo;
                                  </span>{' '}
                                  <span className="text-slate-400">— {latestReview.author}</span>
                                </button>
                              )}

                              <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-2.5 flex items-center justify-between gap-2">
                                <div>
                                  <p className="font-extrabold text-xs sm:text-sm text-emerald-900">
                                    {tech.startingRate}
                                  </p>
                                  <p className="text-[10px] text-slate-500">{tech.rateDetail}</p>
                                </div>
                                <div className="text-right">
                                  <p className="font-extrabold text-xs text-slate-800">
                                    {tech.baseBarangay}
                                  </p>
                                  <p className="text-[11px] font-semibold text-slate-500">
                                    {tech.baseMunicipality}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => openBookingModal(tech)}
                                className="py-2 px-3 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <Calendar className="w-3.5 h-3.5 text-amber-300" />
                                <span>{t.bookService}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setFallbackTech(tech)}
                                className="py-2 px-3 bg-stone-100 hover:bg-stone-200 text-slate-800 border border-stone-200 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <Phone className="w-3.5 h-3.5 text-emerald-800" />
                                <span>{t.smsCall}</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <aside className="hidden lg:block lg:col-span-4 space-y-4 sticky top-24">
                  <div className="bg-white rounded-2xl p-3.5 border border-stone-200/90 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black uppercase tracking-wider text-emerald-900">
                        {t.localPartnersTitle}
                      </span>
                      {carouselAds.length > 1 && (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              setActiveAdIndex(
                                (prev) => (prev - 1 + carouselAds.length) % carouselAds.length
                              )
                            }
                            className="p-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-slate-700 cursor-pointer"
                            aria-label="Previous ad"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveAdIndex((prev) => (prev + 1) % carouselAds.length)
                            }
                            className="p-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-slate-700 cursor-pointer"
                            aria-label="Next ad"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {activeCarouselAd ? (
                      <>
                        {renderAdCard(activeCarouselAd)}
                        <div className="flex flex-col items-center gap-2 pt-0.5">
                          {carouselAds.length > 1 && (
                            <div className="flex items-center justify-center gap-1.5">
                              {carouselAds.map((adItem, idx) => (
                                <button
                                  key={adItem.id}
                                  type="button"
                                  onClick={() => setActiveAdIndex(idx)}
                                  aria-label={`Ad ${idx + 1}`}
                                  className={`h-2 rounded-full transition-all cursor-pointer ${
                                    idx === activeAdIndex % carouselAds.length
                                      ? 'w-5 bg-emerald-800'
                                      : 'w-2 bg-stone-300'
                                  }`}
                                />
                              ))}
                            </div>
                          )}
                          <button
                            type="button"
                            onClick={() => setShowAdModal(true)}
                            className="w-full py-1.5 px-3 bg-stone-50 hover:bg-amber-50 text-emerald-800 border border-stone-200 hover:border-amber-300 rounded-xl text-[11px] font-extrabold transition-colors cursor-pointer"
                          >
                            {t.postBusinessAd}
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs space-y-2">
                        <p className="text-slate-700 font-semibold">
                          Want to feature your shop or promo across Bukidnon?
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowAdModal(true)}
                          className="w-full py-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold rounded-xl cursor-pointer"
                        >
                          {t.postBusinessAd}
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="bg-emerald-950 text-white rounded-2xl p-4 space-y-2.5 shadow-xs">
                    <p className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                      {t.skilledWorkerTag}
                    </p>
                    <h3 className="font-extrabold text-sm leading-snug">{t.workerCtaTitle}</h3>
                    <p className="text-xs text-emerald-200">{t.workerCtaDesc}</p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('join')}
                      className="w-full py-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl cursor-pointer"
                    >
                      {t.navJoin}
                    </button>
                  </div>
                </aside>
              </div>
            </>
          )}

          {/* TAB 2: LOCAL HIRING POSTS */}
          {activeTab === 'jobs' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-extrabold text-base text-slate-900">
                    Local Hiring &amp; Micro-Jobs sa Bukidnon
                  </h2>
                  <p className="text-xs text-slate-500">
                    Looking for workers? Post a job opening directly for applicants in Bukidnon.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setShowPostJobModal(true)}
                    className="px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                  >
                    + Post a Job
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAdModal(true)}
                    className="px-3.5 py-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl cursor-pointer"
                  >
                    {t.postBusinessAd}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {hiringPosts.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white rounded-2xl p-4 border border-stone-200 shadow-xs space-y-2.5 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                          {job.jobType}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingJob({ ...job })}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-amber-50 text-slate-700 hover:text-amber-900 border border-stone-200 text-[11px] font-extrabold transition-colors cursor-pointer"
                            title="Edit job posting"
                          >
                            <Pencil className="w-3 h-3 text-amber-600" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleShareItem({
                                shareKey: `job-${job.id}`,
                                title: `${job.title} — ${job.companyName} | TrabahoNow`,
                                text: `${job.title} at ${job.companyName} (${job.payRate}) in ${job.barangay}, ${job.municipality}. Apply on TrabahoNow:`,
                                url: getJobShareUrl(job.id)
                              })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-900 border border-stone-200 text-[11px] font-extrabold transition-colors cursor-pointer"
                            title="Copy or share job link"
                          >
                            {copiedShareKey === `job-${job.id}` ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-700" />
                                <span>Link Copied</span>
                              </>
                            ) : (
                              <>
                                <Share2 className="w-3 h-3 text-emerald-800" />
                                <span>Share Job</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                      <h3 className="font-extrabold text-sm text-slate-900">{job.title}</h3>
                      <p className="text-xs font-semibold text-slate-600">{job.companyName}</p>
                      <p className="text-xs font-extrabold text-emerald-800">{job.payRate}</p>
                      <p className="text-[11px] text-slate-500">
                        {job.barangay}, {job.municipality}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">
                        {getJobShareUrl(job.id)}
                      </p>
                    </div>
                    <a
                      href={`tel:${job.contactPhone}`}
                      className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5 text-amber-300" />
                      <span>Call {job.contactPhone}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: BOOKINGS & POST-JOB REVIEWS */}
          {activeTab === 'bookings' && (
            <div className="space-y-4">
              <div>
                <h2 className="font-extrabold text-base text-slate-900">{t.navBookings}</h2>
                <p className="text-xs text-slate-500">
                  Track scheduled visits and leave a review once completed.
                </p>
              </div>

              {bookings.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 border border-stone-200 text-center space-y-3">
                  <p className="font-extrabold text-sm text-slate-800">Wala pay active booking.</p>
                  <p className="text-xs text-slate-500">
                    Pili og Pro sa Micro-Jobs directory aron mag-book og serbisyo.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('directory')}
                    className="px-4 py-2 bg-emerald-800 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                  >
                    Browse Pros
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {bookings.map((bk) => (
                    <div
                      key={bk.id}
                      className="bg-white rounded-2xl p-4 border border-stone-200 shadow-xs space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-extrabold text-sm text-slate-900">{bk.techName}</h3>
                          <p className="text-xs font-bold text-emerald-800">{bk.techCategory}</p>
                        </div>
                        <span
                          className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                            bk.status === 'Completed'
                              ? 'bg-emerald-100 text-emerald-900'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {bk.status}
                        </span>
                      </div>

                      <p className="text-xs text-slate-700">{bk.issue}</p>
                      <p className="text-[11px] text-slate-500">
                        {bk.barangay}, {bk.municipality} ({bk.landmark}) • {bk.date} •{' '}
                        {bk.timeSlot}
                      </p>
                      <p className="text-[11px] font-semibold text-slate-600">
                        Payment: {bk.paymentMethod}
                        {bk.photoAttached ? ' • Photo attached' : ''}
                      </p>

                      {bk.status !== 'Completed' ? (
                        <button
                          type="button"
                          onClick={() => handleCompleteBooking(bk.id)}
                          className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                        >
                          Mark as Completed
                        </button>
                      ) : bk.reviewed ? (
                        <p className="text-xs font-bold text-emerald-800">
                          ✓ Review submitted — thank you!
                        </p>
                      ) : reviewBookingId === bk.id ? (
                        <form
                          onSubmit={(e) => handleSubmitReview(e, bk)}
                          className="bg-stone-50 border border-stone-200 rounded-xl p-3 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-slate-800">Rating</span>
                            <select
                              value={reviewForm.rating}
                              onChange={(e) =>
                                setReviewForm((prev) => ({
                                  ...prev,
                                  rating: Number(e.target.value)
                                }))
                              }
                              className="bg-white border border-stone-200 rounded-lg px-2 py-1 text-xs font-bold"
                            >
                              <option value={5}>5 ★ — Maayo kaayo</option>
                              <option value={4}>4 ★ — Maayo</option>
                              <option value={3}>3 ★ — Sakto ra</option>
                              <option value={2}>2 ★ — Kulang</option>
                              <option value={1}>1 ★ — Dili maayo</option>
                            </select>
                          </div>
                          <textarea
                            rows={2}
                            value={reviewForm.comment}
                            onChange={(e) =>
                              setReviewForm((prev) => ({ ...prev, comment: e.target.value }))
                            }
                            placeholder="Kumusta ang serbisyo?"
                            className="w-full bg-white border border-stone-200 rounded-lg p-2 text-xs"
                          />
                          <div className="flex gap-2">
                            <button
                              type="submit"
                              className="flex-1 py-1.5 bg-emerald-800 text-white font-extrabold text-xs rounded-lg cursor-pointer"
                            >
                              Submit Review
                            </button>
                            <button
                              type="button"
                              onClick={() => setReviewBookingId(null)}
                              className="px-3 py-1.5 bg-stone-200 text-slate-700 font-bold text-xs rounded-lg cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setReviewBookingId(bk.id);
                            setReviewForm({ rating: 5, comment: '' });
                          }}
                          className="w-full py-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl cursor-pointer"
                        >
                          Write a Review
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: 2-MINUTE WORKER PROFILE */}
          {activeTab === 'join' && (
            <form
              onSubmit={handleRegisterPro}
              className="bg-white rounded-2xl p-4 lg:p-6 border border-stone-200 shadow-xs max-w-2xl mx-auto space-y-3.5"
            >
              <div>
                <h2 className="font-extrabold text-base text-slate-900">
                  {t.navJoin} (2 Minutes)
                </h2>
                <p className="text-xs text-slate-500">
                  Build your service profile with your photo, starting rate, and covered towns across
                  Bukidnon.
                </p>
              </div>

              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3 flex items-center gap-3.5">
                {proForm.photoUrl ? (
                  <img
                    src={proForm.photoUrl}
                    alt="Profile preview"
                    className="w-16 h-16 rounded-2xl object-cover border border-stone-300 shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-emerald-900 text-amber-300 flex items-center justify-center shrink-0">
                    <Camera className="w-6 h-6" />
                  </div>
                )}

                <div className="flex-1 min-w-0 space-y-1.5">
                  <p className="text-xs font-extrabold text-slate-800">Profile Photo</p>
                  <p className="text-[11px] text-slate-500">
                    Upload a clear photo of yourself or your shop/equipment.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-[11px] rounded-xl cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-amber-300" />
                      <span>{proForm.photoUrl ? 'Change Photo' : 'Upload Photo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoFileChange}
                        className="hidden"
                      />
                    </label>
                    {proForm.photoUrl && (
                      <button
                        type="button"
                        onClick={() => setProForm((prev) => ({ ...prev, photoUrl: '' }))}
                        className="px-2.5 py-1.5 bg-stone-200 hover:bg-stone-300 text-slate-700 font-bold text-[11px] rounded-xl cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name / Nickname *
                  </label>
                  <input
                    type="text"
                    required
                    value={proForm.displayName}
                    onChange={(e) =>
                      setProForm((prev) => ({ ...prev, displayName: e.target.value }))
                    }
                    placeholder="e.g., Dodong Reyes"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Primary Trade / Skill *
                  </label>
                  <select
                    value={proForm.category}
                    onChange={(e) => setProForm((prev) => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold"
                  >
                    {SERVICE_CATEGORIES.filter((c) => c.id !== 'All Trades').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Base Municipality *
                  </label>
                  <select
                    value={proForm.baseMunicipality}
                    onChange={(e) =>
                      setProForm((prev) => ({ ...prev, baseMunicipality: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold"
                  >
                    {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((town) => (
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
                    value={proForm.baseBarangay}
                    onChange={(e) =>
                      setProForm((prev) => ({ ...prev, baseBarangay: e.target.value }))
                    }
                    placeholder="e.g., Brgy. Butong / Poblacion"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Starting Rate *
                  </label>
                  <input
                    type="text"
                    required
                    value={proForm.startingRate}
                    onChange={(e) =>
                      setProForm((prev) => ({ ...prev, startingRate: e.target.value }))
                    }
                    placeholder="e.g., ₱400 or Starts at ₱400"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Mobile / SMS Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={proForm.phone}
                    onChange={(e) => setProForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="0917-xxx-xxxx"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Covered Towns
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((town) => {
                    const active = proForm.coveredTowns.includes(town);
                    return (
                      <button
                        key={town}
                        type="button"
                        onClick={() => toggleCoveredTown(town)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                          active
                            ? 'bg-emerald-800 text-white'
                            : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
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
                  TESDA / Certificate (Optional)
                </label>
                <input
                  type="text"
                  value={proForm.tesdaBadge}
                  onChange={(e) => setProForm((prev) => ({ ...prev, tesdaBadge: e.target.value }))}
                  placeholder="e.g., TESDA EIM NC II"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Services Offered / Bio
                </label>
                <textarea
                  rows={2}
                  value={proForm.bio}
                  onChange={(e) => setProForm((prev) => ({ ...prev, bio: e.target.value }))}
                  placeholder="Describe your experience and services..."
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label className="flex items-center gap-2 bg-emerald-50/80 border border-emerald-200 rounded-xl p-2.5 text-xs font-bold text-emerald-950 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={proForm.idSubmitted}
                    onChange={(e) =>
                      setProForm((prev) => ({ ...prev, idSubmitted: e.target.checked }))
                    }
                    className="rounded accent-emerald-800"
                  />
                  <span>Include Verified ID badge</span>
                </label>

                <button
                  type="button"
                  onClick={() =>
                    setProForm((prev) => ({ ...prev, availableToday: !prev.availableToday }))
                  }
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-extrabold transition-colors cursor-pointer ${
                    proForm.availableToday
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-stone-100 border-stone-300 text-slate-700'
                  }`}
                >
                  <span>Status:</span>
                  <span>
                    {proForm.availableToday ? `● ${t.availableNow}` : t.busy}
                  </span>
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
              >
                Save {t.navJoin} Now
              </button>

              {technicians.length > 0 && (
                <div className="pt-3 border-t border-stone-200 space-y-2">
                  <p className="text-xs font-extrabold text-slate-800">
                    Existing Worker Profiles ({technicians.length}) — Toggle Status or Edit
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {technicians.map((tech) => (
                      <div
                        key={tech.id}
                        className="bg-stone-50 border border-stone-200 rounded-xl p-2.5 flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <TechAvatar tech={tech} sizeClass="w-8 h-8 text-[11px]" />
                          <div className="min-w-0">
                            <p className="text-xs font-extrabold text-slate-900 truncate">
                              {tech.displayName}
                            </p>
                            <p className="text-[10px] text-slate-500 truncate">
                              {tech.category} • {tech.baseMunicipality}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleProAvailability(tech.id)}
                            title="Switch Available Now / Busy"
                            className={`px-2 py-1 rounded-lg text-[10px] font-extrabold border cursor-pointer ${
                              tech.availableToday
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-stone-200 text-slate-600 border-stone-300'
                            }`}
                          >
                            {tech.availableToday ? '● Available' : 'Busy'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingPro({ ...tech })}
                            className="px-2 py-1 bg-white hover:bg-amber-50 text-slate-800 border border-stone-300 rounded-lg text-[10px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Pencil className="w-3 h-3 text-amber-600" />
                            <span>Edit</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </form>
          )}
        </main>

        {/* Desktop Footer */}
        <footer className="hidden lg:block bg-emerald-950 text-emerald-100 border-t border-emerald-900 mt-auto">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between text-xs">
            <span className="font-bold">
              TrabahoNow Bukidnon • Micro-Jobs &amp; Local Services Directory
            </span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setShowAdModal(true)}
                className="text-amber-300 font-extrabold hover:underline cursor-pointer"
              >
                {t.postBusinessAd}
              </button>
              <button
                type="button"
                onClick={() => {
                  setQrTab('poster');
                  setShowQrModal(true);
                }}
                className="text-emerald-200 font-bold hover:underline cursor-pointer"
              >
                Short Bond Flyer (8.5&quot;×11&quot;)
              </button>
            </div>
          </div>
        </footer>

        {/* ====================================================================
            MODAL: PRO PROFILE & PAGINATED REVIEWS (5 PER PAGE)
           ==================================================================== */}
        {profileTech && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5 max-h-[88vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <TechAvatar tech={profileTech} sizeClass="w-12 h-12 text-sm" />
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">
                      {profileTech.displayName}
                    </h3>
                    <p className="text-xs font-bold text-emerald-800">{profileTech.category}</p>
                    <p className="text-[11px] font-bold text-amber-700">
                      ★ {profileTech.rating} • {allProfileReviews.length}{' '}
                      {allProfileReviews.length === 1 ? 'review' : 'reviews'} •{' '}
                      {profileTech.jobsCompleted} jobs completed
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const target = { ...profileTech };
                      setProfileTechId(null);
                      setEditingPro(target);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-800 border border-stone-200 text-[11px] font-extrabold transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5 text-emerald-800" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleShareItem({
                        shareKey: `pro-${profileTech.id}`,
                        title: `${profileTech.displayName} (${profileTech.category}) — TrabahoNow`,
                        text: `Check out ${profileTech.displayName} (${profileTech.category}, ${profileTech.startingRate}) in ${profileTech.baseMunicipality}, Bukidnon on TrabahoNow:`,
                        url: getProfileShareUrl(profileTech)
                      })
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-[11px] font-extrabold transition-colors cursor-pointer"
                  >
                    {copiedShareKey === `pro-${profileTech.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfileTechId(null)}
                    className="text-slate-400 hover:text-slate-700 cursor-pointer p-1"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-xl px-3 py-2 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-900">
                    Unique Profile Link
                  </p>
                  <p className="text-[11px] text-emerald-800 truncate">
                    {getProfileShareUrl(profileTech)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleShareItem({
                      shareKey: `pro-link-${profileTech.id}`,
                      title: `${profileTech.displayName} — TrabahoNow`,
                      text: `Book ${profileTech.displayName} on TrabahoNow:`,
                      url: getProfileShareUrl(profileTech)
                    })
                  }
                  className="shrink-0 px-2.5 py-1 bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-lg text-[11px] font-extrabold flex items-center gap-1 cursor-pointer"
                >
                  {copiedShareKey === `pro-link-${profileTech.id}` ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed">{profileTech.bio}</p>

              <div className="bg-stone-50 border border-stone-200 rounded-xl p-3 space-y-1 text-xs">
                <p className="font-extrabold text-emerald-900">
                  {profileTech.startingRate}{' '}
                  <span className="font-normal text-slate-500">({profileTech.rateDetail})</span>
                </p>
                <p className="text-slate-600">
                  Base: <strong>{profileTech.baseBarangay}</strong>, {profileTech.baseMunicipality}
                </p>
                <p className="text-slate-600">
                  Covered Towns: <strong>{(profileTech.coveredTowns || []).join(', ')}</strong>
                </p>
                <p className="text-slate-500 text-[11px]">{profileTech.travelFee}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold text-slate-800">
                    Customer Reviews ({allProfileReviews.length})
                  </h4>
                  <button
                    type="button"
                    onClick={() => setShowProfileReviewForm((prev) => !prev)}
                    className="text-xs font-extrabold text-emerald-800 hover:underline cursor-pointer"
                  >
                    {showProfileReviewForm ? 'Close Form' : '+ Write a Review'}
                  </button>
                </div>

                {showProfileReviewForm && (
                  <form
                    onSubmit={handleSubmitProfileReview}
                    className="bg-stone-50 border border-stone-200 rounded-xl p-3 space-y-2"
                  >
                    <input
                      type="text"
                      required
                      value={profileReviewForm.author}
                      onChange={(e) =>
                        setProfileReviewForm((prev) => ({ ...prev, author: e.target.value }))
                      }
                      placeholder="Your name & barangay"
                      className="w-full px-2.5 py-1.5 bg-white border border-stone-200 rounded-lg text-xs"
                    />
                    <select
                      value={profileReviewForm.rating}
                      onChange={(e) =>
                        setProfileReviewForm((prev) => ({
                          ...prev,
                          rating: Number(e.target.value)
                        }))
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-stone-200 rounded-lg text-xs font-bold"
                    >
                      <option value={5}>5 ★ — Maayo kaayo</option>
                      <option value={4}>4 ★ — Maayo</option>
                      <option value={3}>3 ★ — Sakto ra</option>
                      <option value={2}>2 ★ — Kulang</option>
                      <option value={1}>1 ★ — Dili maayo</option>
                    </select>
                    <textarea
                      rows={2}
                      required
                      value={profileReviewForm.comment}
                      onChange={(e) =>
                        setProfileReviewForm((prev) => ({ ...prev, comment: e.target.value }))
                      }
                      placeholder="Share your experience with this Pro..."
                      className="w-full px-2.5 py-1.5 bg-white border border-stone-200 rounded-lg text-xs"
                    />
                    <button
                      type="submit"
                      className="w-full py-1.5 bg-emerald-800 text-white font-extrabold text-xs rounded-lg cursor-pointer"
                    >
                      Post Review
                    </button>
                  </form>
                )}

                {allProfileReviews.length === 0 ? (
                  <p className="text-xs text-slate-400">No reviews yet.</p>
                ) : (
                  <>
                    <div className="space-y-2">
                      {paginatedProfileReviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="bg-stone-50 border border-stone-200/80 rounded-xl p-2.5 text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-800">{rev.author}</span>
                            <span className="font-extrabold text-amber-600">{rev.rating} ★</span>
                          </div>
                          <p className="text-slate-600">
                            {getTranslatedReviewText(rev, language)}
                          </p>
                        </div>
                      ))}
                    </div>

                    {totalReviewPages > 1 && (
                      <div className="flex items-center justify-between pt-1 text-[11px] font-bold text-slate-600">
                        <span>
                          Page {reviewPage} of {totalReviewPages} (5 per page)
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={reviewPage <= 1}
                            onClick={() => setReviewPage((prev) => Math.max(1, prev - 1))}
                            className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 disabled:opacity-40 text-slate-800 font-extrabold cursor-pointer disabled:cursor-not-allowed"
                          >
                            Prev
                          </button>
                          <button
                            type="button"
                            disabled={reviewPage >= totalReviewPages}
                            onClick={() =>
                              setReviewPage((prev) => Math.min(totalReviewPages, prev + 1))
                            }
                            className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 disabled:opacity-40 text-slate-800 font-extrabold cursor-pointer disabled:cursor-not-allowed"
                          >
                            Next
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const target = profileTech;
                    setProfileTechId(null);
                    openBookingModal(target);
                  }}
                  className="py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                >
                  {t.bookService}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = profileTech;
                    setProfileTechId(null);
                    setFallbackTech(target);
                  }}
                  className="py-2 bg-stone-100 hover:bg-stone-200 text-slate-800 font-extrabold text-xs rounded-xl cursor-pointer"
                >
                  {t.smsCall}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: ADMIN PANEL (MAINTENANCE: ADS, JOB POSTINGS & USERS/WORKERS)
           ==================================================================== */}
        {showAdminModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm sm:max-w-lg rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-4 max-h-[88vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-800" />
                  <h3 className="font-extrabold text-base text-slate-900">
                    TrabahoNow Admin Maintenance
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
                    Enter your 4-digit Admin PIN to manage Business Ads ({pendingAdsCount} pending),
                    Job Postings, and Users / Worker Profiles.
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
                <div className="space-y-3">
                  <div className="grid grid-cols-3 bg-stone-100 p-1 rounded-2xl border border-stone-200 text-xs font-extrabold">
                    <button
                      type="button"
                      onClick={() => setAdminTab('ads')}
                      className={`py-1.5 rounded-xl cursor-pointer ${
                        adminTab === 'ads' ? 'bg-emerald-800 text-white' : 'text-slate-600'
                      }`}
                    >
                      Ads ({localAds.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdminTab('jobs')}
                      className={`py-1.5 rounded-xl cursor-pointer ${
                        adminTab === 'jobs' ? 'bg-emerald-800 text-white' : 'text-slate-600'
                      }`}
                    >
                      Jobs ({hiringPosts.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdminTab('users')}
                      className={`py-1.5 rounded-xl cursor-pointer ${
                        adminTab === 'users' ? 'bg-emerald-800 text-white' : 'text-slate-600'
                      }`}
                    >
                      Users ({technicians.length})
                    </button>
                  </div>

                  {adminTab === 'ads' && (
                    <div className="space-y-2.5">
                      <p className="text-xs font-bold text-slate-600">
                        Business Ads ({localAds.length} total • {pendingAdsCount} pending)
                      </p>
                      {localAds.length === 0 ? (
                        <p className="text-xs text-slate-400">No business ads found.</p>
                      ) : (
                        localAds.map((ad) => (
                          <div
                            key={ad.id}
                            className="bg-stone-50 border border-stone-200 rounded-2xl p-3 space-y-2 text-xs"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="font-extrabold text-slate-900">{ad.businessName}</p>
                                <p className="text-[11px] text-slate-600">
                                  {ad.categoryLabel} • {ad.towns}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  {ad.planTier} • Ref: {ad.paymentRef || 'N/A'}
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
                                onClick={() => setEditingAdminAd({ ...ad })}
                                className="px-2.5 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-950 font-extrabold text-[11px] rounded-lg inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                                <span>Edit</span>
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
                        ))
                      )}
                    </div>
                  )}

                  {adminTab === 'jobs' && (
                    <div className="space-y-2.5">
                      <p className="text-xs font-bold text-slate-600">
                        Job Postings ({hiringPosts.length} active)
                      </p>
                      {hiringPosts.length === 0 ? (
                        <p className="text-xs text-slate-400">No job postings found.</p>
                      ) : (
                        hiringPosts.map((job) => (
                          <div
                            key={job.id}
                            className="bg-stone-50 border border-stone-200 rounded-2xl p-3 space-y-2 text-xs"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="font-extrabold text-slate-900">{job.title}</p>
                                <p className="text-[11px] text-slate-600">
                                  {job.companyName} • {job.payRate}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  {job.barangay}, {job.municipality} • {job.contactPhone}
                                </p>
                              </div>
                              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                                {job.jobType}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingJob({ ...job })}
                                className="flex-1 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-950 font-extrabold text-[11px] rounded-lg inline-flex items-center justify-center gap-1 cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                                <span>Edit Job</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteJobPost(job.id)}
                                className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-extrabold text-[11px] rounded-lg inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {adminTab === 'users' && (
                    <div className="space-y-2.5">
                      <p className="text-xs font-bold text-slate-600">
                        Users &amp; Worker Profiles ({technicians.length} listed)
                      </p>
                      {technicians.length === 0 ? (
                        <p className="text-xs text-slate-400">No worker profiles found.</p>
                      ) : (
                        technicians.map((tech) => (
                          <div
                            key={tech.id}
                            className="bg-stone-50 border border-stone-200 rounded-2xl p-3 space-y-2 text-xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <TechAvatar tech={tech} sizeClass="w-9 h-9 text-xs" />
                                <div className="min-w-0">
                                  <p className="font-extrabold text-slate-900 truncate">
                                    {tech.displayName}
                                  </p>
                                  <p className="text-[11px] text-slate-600 truncate">
                                    {tech.category} • {tech.baseMunicipality} • {tech.phone}
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingPro({ ...tech })}
                                className="flex-1 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-950 font-extrabold text-[11px] rounded-lg inline-flex items-center justify-center gap-1 cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                                <span>Edit User</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteTechnician(tech.id)}
                                className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-extrabold text-[11px] rounded-lg inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Delete User</span>
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: EDIT BUSINESS AD (ADMIN)
           ==================================================================== */}
        {editingAdminAd && (
          <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
            <form
              onSubmit={handleSaveEditedAd}
              className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3 max-h-[88vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900">Edit Business Ad</h3>
                <button
                  type="button"
                  onClick={() => setEditingAdminAd(null)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Business Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingAdminAd.businessName}
                  onChange={(e) =>
                    setEditingAdminAd((prev) => ({ ...prev, businessName: e.target.value }))
                  }
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <input
                    type="text"
                    value={editingAdminAd.categoryLabel}
                    onChange={(e) =>
                      setEditingAdminAd((prev) => ({ ...prev, categoryLabel: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Promo Code</label>
                  <input
                    type="text"
                    value={editingAdminAd.promoCode}
                    onChange={(e) =>
                      setEditingAdminAd((prev) => ({ ...prev, promoCode: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Town / Address
                </label>
                <input
                  type="text"
                  value={editingAdminAd.towns}
                  onChange={(e) =>
                    setEditingAdminAd((prev) => ({ ...prev, towns: e.target.value }))
                  }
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
                  value={editingAdminAd.tagline}
                  onChange={(e) =>
                    setEditingAdminAd((prev) => ({ ...prev, tagline: e.target.value }))
                  }
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Contact #</label>
                  <input
                    type="text"
                    value={editingAdminAd.contact}
                    onChange={(e) =>
                      setEditingAdminAd((prev) => ({ ...prev, contact: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    GCash Ref #
                  </label>
                  <input
                    type="text"
                    value={editingAdminAd.paymentRef}
                    onChange={(e) =>
                      setEditingAdminAd((prev) => ({ ...prev, paymentRef: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
              >
                Save Ad Changes
              </button>
            </form>
          </div>
        )}

        {/* ====================================================================
            MODAL: EDIT JOB POSTING (EMPLOYER OR ADMIN)
           ==================================================================== */}
        {editingJob && (
          <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
            <form
              onSubmit={handleSaveEditedJob}
              className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3 max-h-[88vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900">Edit Job Posting</h3>
                <button
                  type="button"
                  onClick={() => setEditingJob(null)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Job Type</label>
                  <select
                    value={editingJob.jobType}
                    onChange={(e) =>
                      setEditingJob((prev) => ({ ...prev, jobType: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold"
                  >
                    <option value="Full-Time">Full-Time</option>
                    <option value="Part-Time / On-Call">Part-Time / On-Call</option>
                    <option value="Pakyaw / Daily">Pakyaw / Daily</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Municipality
                  </label>
                  <select
                    value={editingJob.municipality}
                    onChange={(e) =>
                      setEditingJob((prev) => ({ ...prev, municipality: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold"
                  >
                    {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((town) => (
                      <option key={town} value={town}>
                        {town}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Job Title *</label>
                <input
                  type="text"
                  required
                  value={editingJob.title}
                  onChange={(e) => setEditingJob((prev) => ({ ...prev, title: e.target.value }))}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Business / Employer Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingJob.companyName}
                  onChange={(e) =>
                    setEditingJob((prev) => ({ ...prev, companyName: e.target.value }))
                  }
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pay Rate *</label>
                  <input
                    type="text"
                    required
                    value={editingJob.payRate}
                    onChange={(e) =>
                      setEditingJob((prev) => ({ ...prev, payRate: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Barangay</label>
                  <input
                    type="text"
                    value={editingJob.barangay}
                    onChange={(e) =>
                      setEditingJob((prev) => ({ ...prev, barangay: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Contact Number *
                </label>
                <input
                  type="tel"
                  required
                  value={editingJob.contactPhone}
                  onChange={(e) =>
                    setEditingJob((prev) => ({ ...prev, contactPhone: e.target.value }))
                  }
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
              >
                Save Job Changes
              </button>
            </form>
          </div>
        )}

        {/* ====================================================================
            MODAL: EDIT WORKER PROFILE / USER (WORKER OR ADMIN)
           ==================================================================== */}
        {editingPro && (
          <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
            <form
              onSubmit={handleSaveEditedPro}
              className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3 max-h-[88vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900">Edit Worker Profile</h3>
                <button
                  type="button"
                  onClick={() => setEditingPro(null)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={editingPro.displayName}
                    onChange={(e) =>
                      setEditingPro((prev) => ({ ...prev, displayName: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Trade</label>
                  <select
                    value={editingPro.category}
                    onChange={(e) =>
                      setEditingPro((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold"
                  >
                    {SERVICE_CATEGORIES.filter((c) => c.id !== 'All Trades').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Municipality
                  </label>
                  <select
                    value={editingPro.baseMunicipality}
                    onChange={(e) =>
                      setEditingPro((prev) => ({ ...prev, baseMunicipality: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold"
                  >
                    {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((town) => (
                      <option key={town} value={town}>
                        {town}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Barangay</label>
                  <input
                    type="text"
                    value={editingPro.baseBarangay}
                    onChange={(e) =>
                      setEditingPro((prev) => ({ ...prev, baseBarangay: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Starting Rate
                  </label>
                  <input
                    type="text"
                    value={editingPro.startingRate}
                    onChange={(e) =>
                      setEditingPro((prev) => ({ ...prev, startingRate: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Mobile # *</label>
                  <input
                    type="tel"
                    required
                    value={editingPro.phone}
                    onChange={(e) => setEditingPro((prev) => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  TESDA / Certificate
                </label>
                <input
                  type="text"
                  value={editingPro.tesdaBadge || ''}
                  onChange={(e) =>
                    setEditingPro((prev) => ({ ...prev, tesdaBadge: e.target.value }))
                  }
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Bio</label>
                <textarea
                  rows={2}
                  value={editingPro.bio}
                  onChange={(e) => setEditingPro((prev) => ({ ...prev, bio: e.target.value }))}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-xs">
                <label className="flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingPro.verifiedId)}
                    onChange={(e) =>
                      setEditingPro((prev) => ({ ...prev, verifiedId: e.target.checked }))
                    }
                    className="accent-emerald-800"
                  />
                  <span>Verified ID</span>
                </label>
                <label className="flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingPro.availableToday)}
                    onChange={(e) =>
                      setEditingPro((prev) => ({ ...prev, availableToday: e.target.checked }))
                    }
                    className="accent-emerald-800"
                  />
                  <span>Available Now</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
              >
                Save Profile Changes
              </button>
            </form>
          </div>
        )}

        {/* ====================================================================
            MODAL: BOOK SERVICE
           ==================================================================== */}
        {bookingTech && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <form
              onSubmit={handleSubmitBooking}
              className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3 max-h-[88vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">
                    Book {bookingTech.displayName}
                  </h3>
                  <p className="text-xs font-bold text-emerald-800">
                    {bookingTech.category} • {bookingTech.startingRate}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingTech(null)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={bookingForm.customerName}
                    onChange={(e) =>
                      setBookingForm((prev) => ({ ...prev, customerName: e.target.value }))
                    }
                    placeholder="Pangalan nimo"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={bookingForm.customerPhone}
                    onChange={(e) =>
                      setBookingForm((prev) => ({ ...prev, customerPhone: e.target.value }))
                    }
                    placeholder="0917-xxx-xxxx"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Municipality
                  </label>
                  <select
                    value={bookingForm.municipality}
                    onChange={(e) =>
                      setBookingForm((prev) => ({ ...prev, municipality: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold"
                  >
                    {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((town) => (
                      <option key={town} value={town}>
                        {town}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Barangay / Sitio
                  </label>
                  <input
                    type="text"
                    value={bookingForm.barangay}
                    onChange={(e) =>
                      setBookingForm((prev) => ({ ...prev, barangay: e.target.value }))
                    }
                    placeholder="e.g., Brgy. Butong"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Landmark / Street
                </label>
                <input
                  type="text"
                  value={bookingForm.landmark}
                  onChange={(e) =>
                    setBookingForm((prev) => ({ ...prev, landmark: e.target.value }))
                  }
                  placeholder="e.g., Duol sa Barangay Hall / Highway"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Unsay ipa-ayo o serbisyo?
                </label>
                <textarea
                  rows={2}
                  value={bookingForm.issue}
                  onChange={(e) => setBookingForm((prev) => ({ ...prev, issue: e.target.value }))}
                  placeholder="Describe the problem or requested service..."
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Preferred Day
                  </label>
                  <select
                    value={bookingForm.date}
                    onChange={(e) => setBookingForm((prev) => ({ ...prev, date: e.target.value }))}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold"
                  >
                    <option value="Karon Dayon (Today)">Karon Dayon (Today)</option>
                    <option value="Ugma (Tomorrow)">Ugma (Tomorrow)</option>
                    <option value="Karong Semana (This Week)">Karong Semana (This Week)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Time Slot</label>
                  <select
                    value={bookingForm.timeSlot}
                    onChange={(e) =>
                      setBookingForm((prev) => ({ ...prev, timeSlot: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold"
                  >
                    <option value="Buntag (8:00 AM - 12:00 PM)">
                      Buntag (8:00 AM - 12:00 PM)
                    </option>
                    <option value="Hapon (1:00 PM - 5:00 PM)">Hapon (1:00 PM - 5:00 PM)</option>
                    <option value="Flexible / Sabot lang">Flexible / Sabot lang</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Payment</label>
                  <select
                    value={bookingForm.paymentMethod}
                    onChange={(e) =>
                      setBookingForm((prev) => ({ ...prev, paymentMethod: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold"
                  >
                    <option value="Cash Human sa Trabaho">Cash Human sa Trabaho</option>
                    <option value="GCash Direct sa Pro">GCash Direct sa Pro</option>
                  </select>
                </div>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 pt-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={bookingForm.photoAttached}
                    onChange={(e) =>
                      setBookingForm((prev) => ({ ...prev, photoAttached: e.target.checked }))
                    }
                    className="accent-emerald-800"
                  />
                  <span>I-send nako ang picture sa SMS/Chat</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
              >
                Confirm Booking (100% Free)
              </button>
            </form>
          </div>
        )}

        {/* ====================================================================
            MODAL: DIRECT SMS / CALL FALLBACK
           ==================================================================== */}
        {fallbackTech && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">
                    Contact {fallbackTech.displayName}
                  </h3>
                  <p className="text-xs font-bold text-emerald-800">
                    {fallbackTech.category} • {fallbackTech.phone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFallbackTech(null)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3 text-xs text-slate-700 space-y-1.5">
                <p className="font-bold text-slate-800">Ready-to-Send SMS Template:</p>
                <p className="italic text-slate-600">
                  &ldquo;Maayong adlaw {fallbackTech.displayName}, nakita nako imong profile sa
                  TrabahoNow. Magpa-check unta ko og {fallbackTech.category} diri sa{' '}
                  {fallbackTech.baseMunicipality}.&rdquo;
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${fallbackTech.phone}`}
                  className="py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-300" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`sms:${fallbackTech.phone}?body=${encodeURIComponent(
                    `Maayong adlaw ${fallbackTech.displayName}, nakita nako imong profile sa TrabahoNow. Magpa-check unta ko og ${fallbackTech.category} diri sa ${fallbackTech.baseMunicipality}.`
                  )}`}
                  className="py-2.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Send SMS</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => handleCopySms(fallbackTech)}
                className="w-full py-2 bg-stone-100 hover:bg-stone-200 text-slate-800 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedSms ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Copied SMS Text!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy SMS Message</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: POST A JOB (EMPLOYER)
           ==================================================================== */}
        {showPostJobModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <form
              onSubmit={handlePublishJobPost}
              className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3 max-h-[88vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">Post a Job Opening</h3>
                  <p className="text-xs text-slate-500">
                    Hire clerks, riders, helpers, or skilled workers in Bukidnon.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPostJobModal(false)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Job Type</label>
                  <select
                    value={jobForm.jobType}
                    onChange={(e) => setJobForm((prev) => ({ ...prev, jobType: e.target.value }))}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold"
                  >
                    <option value="Full-Time">Full-Time</option>
                    <option value="Part-Time / On-Call">Part-Time / On-Call</option>
                    <option value="Pakyaw / Daily">Pakyaw / Daily</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Municipality
                  </label>
                  <select
                    value={jobForm.municipality}
                    onChange={(e) =>
                      setJobForm((prev) => ({ ...prev, municipality: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold"
                  >
                    {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((town) => (
                      <option key={town} value={town}>
                        {town}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Job Title *</label>
                <input
                  type="text"
                  required
                  value={jobForm.title}
                  onChange={(e) => setJobForm((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g., Store Cashier / Delivery Rider"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Business / Employer Name *
                </label>
                <input
                  type="text"
                  required
                  value={jobForm.companyName}
                  onChange={(e) =>
                    setJobForm((prev) => ({ ...prev, companyName: e.target.value }))
                  }
                  placeholder="e.g., Quezon Agri-Vet Supply"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pay Rate *</label>
                  <input
                    type="text"
                    required
                    value={jobForm.payRate}
                    onChange={(e) => setJobForm((prev) => ({ ...prev, payRate: e.target.value }))}
                    placeholder="e.g., ₱450 / adlaw"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Barangay</label>
                  <input
                    type="text"
                    value={jobForm.barangay}
                    onChange={(e) => setJobForm((prev) => ({ ...prev, barangay: e.target.value }))}
                    placeholder="e.g., Poblacion"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Contact Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={jobForm.contactPhone}
                  onChange={(e) =>
                    setJobForm((prev) => ({ ...prev, contactPhone: e.target.value }))
                  }
                  placeholder="0917-xxx-xxxx"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
              >
                Publish Job Opening
              </button>
            </form>
          </div>
        )}

        {/* ====================================================================
            MODAL: POST LOCAL BUSINESS AD (GCASH SELF-SERVE)
           ==================================================================== */}
        {showAdModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <form
              onSubmit={handleSubmitLocalAd}
              className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3 max-h-[88vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">
                    Promote Your Business in Bukidnon
                  </h3>
                  <p className="text-xs text-slate-500">
                    Featured in Local Partners carousel with town-first priority.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAdModal(false)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-amber-50 border border-amber-300 rounded-2xl p-3 text-xs space-y-1">
                <p className="font-extrabold text-emerald-950 flex items-center gap-1.5">
                  <Banknote className="w-4 h-4 text-emerald-700" />
                  <span>GCash Payment: {OWNER_GCASH_NUMBER}</span>
                </p>
                <p className="text-[11px] text-slate-700">
                  Send <strong>₱150 (1 Week)</strong> or <strong>₱399 (1 Month)</strong> via GCash,
                  then enter your GCash Reference # below.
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
                  onChange={(e) =>
                    setAdForm((prev) => ({ ...prev, businessName: e.target.value }))
                  }
                  placeholder="e.g., Bukidnon Builders & Hardware"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Business Category
                  </label>
                  <select
                    value={adForm.categoryLabel}
                    onChange={(e) =>
                      setAdForm((prev) => ({ ...prev, categoryLabel: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold"
                  >
                    {BUSINESS_AD_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Ad Plan</label>
                  <select
                    value={adForm.planTier}
                    onChange={(e) => setAdForm((prev) => ({ ...prev, planTier: e.target.value }))}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold"
                  >
                    <option value="₱150 / Week">₱150 / Week</option>
                    <option value="₱399 / Month">₱399 / Month</option>
                  </select>
                </div>
              </div>

              {adForm.categoryLabel === 'Others' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Specify Business Type *
                  </label>
                  <input
                    type="text"
                    required
                    value={adForm.customCategory}
                    onChange={(e) =>
                      setAdForm((prev) => ({ ...prev, customCategory: e.target.value }))
                    }
                    placeholder="e.g., Laundry Shop, Water Refilling, Bakery..."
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
                  onChange={(e) => setAdForm((prev) => ({ ...prev, towns: e.target.value }))}
                  placeholder="e.g., Poblacion, Quezon & Maramag"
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
                  onChange={(e) => setAdForm((prev) => ({ ...prev, tagline: e.target.value }))}
                  placeholder="e.g., 10% OFF sa tanang hardware supplies karong semana!"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Promo Code</label>
                  <input
                    type="text"
                    value={adForm.promoCode}
                    onChange={(e) => setAdForm((prev) => ({ ...prev, promoCode: e.target.value }))}
                    placeholder="e.g., TRABAHO10"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Shop Contact # *
                  </label>
                  <input
                    type="tel"
                    required
                    value={adForm.contact}
                    onChange={(e) => setAdForm((prev) => ({ ...prev, contact: e.target.value }))}
                    placeholder="0917-xxx-xxxx"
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
                  onChange={(e) => setAdForm((prev) => ({ ...prev, paymentRef: e.target.value }))}
                  placeholder="Enter 13-digit GCash Ref #"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
              >
                Submit Ad for Verification
              </button>
            </form>
          </div>
        )}

        {/* ====================================================================
            MODAL: QR CODE & SHORT BOND PAPER (8.5" x 11") FLYER
           ==================================================================== */}
        {showQrModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-lg rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">
                    Share &amp; Print TrabahoNow
                  </h3>
                  <p className="text-xs text-slate-500">
                    Formatted for Short Bond Paper (8.5&quot; × 11&quot;)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowQrModal(false)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 bg-stone-100 p-1 rounded-2xl border border-stone-200 text-xs font-extrabold">
                <button
                  type="button"
                  onClick={() => setQrTab('scan')}
                  className={`py-1.5 rounded-xl cursor-pointer ${
                    qrTab === 'scan' ? 'bg-emerald-800 text-white' : 'text-slate-600'
                  }`}
                >
                  Scan QR
                </button>
                <button
                  type="button"
                  onClick={() => setQrTab('poster')}
                  className={`py-1.5 rounded-xl cursor-pointer ${
                    qrTab === 'poster' ? 'bg-emerald-800 text-white' : 'text-slate-600'
                  }`}
                >
                  Short Bond Flyer (8.5&quot;×11&quot;)
                </button>
              </div>

              {qrTab === 'scan' ? (
                <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 text-center space-y-3">
                  <img
                    src={QR_IMAGE_URL}
                    alt="TrabahoNow QR Code"
                    className="w-44 h-44 mx-auto rounded-2xl border border-stone-200 bg-white p-2"
                  />
                  <p className="text-xs font-extrabold text-slate-800">{APP_URL}</p>
                  <button
                    type="button"
                    onClick={handleCopyAppLink}
                    className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-4 h-4 text-amber-300" />
                        <span>Link Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-amber-300" />
                        <span>Copy App Link</span>
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div
                    id="short-bond-flyer"
                    className="bg-[#FFFDF7] border-4 border-emerald-900 rounded-2xl overflow-hidden shadow-sm text-slate-900"
                  >
                    <div className="bg-emerald-950 text-white px-4 py-3.5 border-b-4 border-amber-400 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <TrabahoNowLogo className="w-10 h-10 shrink-0" />
                        <div>
                          <p className="text-[9px] font-black tracking-wider text-amber-400 uppercase">
                            Bukidnon Micro-Jobs &amp; Local Pros
                          </p>
                          <h4 className="font-black text-lg leading-tight">
                            Trabaho<span className="text-amber-400">Now</span>
                          </h4>
                          <p className="text-[10px] text-emerald-200">
                            Paspas • Kasaligan • Duol sa Imong Barangay
                          </p>
                        </div>
                      </div>
                      <span className="bg-amber-400 text-emerald-950 text-[9px] font-black px-2 py-1 rounded-full uppercase">
                        Short Bond (8.5&quot;×11&quot;)
                      </span>
                    </div>

                    <div className="p-4 space-y-3">
                      <div className="text-center">
                        <h5 className="font-black text-sm text-emerald-950">
                          NANGITA OG TRABAHO O KASALIGAN NGA TRABAHANTE?
                        </h5>
                        <p className="text-[10px] font-semibold text-slate-600 mt-0.5">
                          Aircon &amp; Ref • Electrical &amp; Solar • Plumbing • Auto &amp; Motor •
                          Welding • Appliances
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
                        <div className="sm:col-span-7 space-y-2">
                          <div className="bg-emerald-50/90 border border-emerald-200 rounded-xl p-2.5 text-[11px] space-y-1">
                            <p className="font-black text-emerald-950 text-[10px] uppercase">
                              Para sa mga Kustomer
                            </p>
                            <p>✓ Pangita og duol nga Pro sa imong lungsod</p>
                            <p>✓ Klaro nga starting rates &amp; Verified ID badges</p>
                            <p>✓ Book online o direkta Call / SMS — 100% Libre</p>
                          </div>

                          <div className="bg-amber-50/90 border border-amber-200 rounded-xl p-2.5 text-[11px] space-y-1">
                            <p className="font-black text-amber-950 text-[10px] uppercase">
                              Para sa Skilled Pros &amp; Local Shops
                            </p>
                            <p>✓ I-lista imong serbisyo sulod sa 2 minutos</p>
                            <p>
                              ✓ Makit-an sa Quezon, Maramag, Valencia, Malaybalay, Don Carlos &amp;
                              tibuok Bukidnon
                            </p>
                            <p>✓ I-promote imong tindahan o local promo</p>
                          </div>
                        </div>

                        <div className="sm:col-span-5 bg-white border-2 border-emerald-900 rounded-xl p-2.5 flex flex-col items-center justify-center text-center space-y-1.5">
                          <p className="text-[10px] font-black text-emerald-950 uppercase">
                            I-Scan Diri
                          </p>
                          <img
                            src={QR_IMAGE_URL}
                            alt="Scan TrabahoNow"
                            className="w-28 h-28 object-contain"
                          />
                          <p className="text-[9px] font-bold text-slate-600">
                            Phone Camera o Install App
                          </p>
                          <span className="bg-amber-400 text-emerald-950 font-black text-[10px] px-2.5 py-1 rounded-lg">
                            trabaho-now.online
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-emerald-950 text-white px-3 py-2 text-[9px] font-bold flex flex-wrap items-center justify-between gap-1">
                      <span className="text-amber-300">
                        I-print ug ipapilit sa tindahan, barangay hall, o terminal!
                      </span>
                      <span className="text-emerald-200">
                        Bisaya • Ilonggo • Maranaw • Tagalog • English
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadShortBondFlyer}
                      className="py-2.5 px-3 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PNG</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="py-2.5 px-3 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5 text-amber-300" />
                      <span>Print Short Bond</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyAppLink}
                      className="py-2.5 px-3 bg-stone-100 hover:bg-stone-200 text-slate-800 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: INSTALL APP GUIDE
           ==================================================================== */}
        {showInstallGuide && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3 text-xs">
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
              <p className="text-slate-600">
                1. Sa <strong>Android / Chrome / Edge</strong>: I-tap ang browser menu (⋮) ug pili-a
                ang <strong>&ldquo;Install App&rdquo;</strong> o{' '}
                <strong>&ldquo;Add to Home screen&rdquo;</strong>.
              </p>
              <p className="text-slate-600">
                2. Sa <strong>iPhone / Safari</strong>: I-tap ang <strong>Share</strong> button ug
                pili-a ang <strong>&ldquo;Add to Home Screen&rdquo;</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowInstallGuide(false)}
                className="w-full py-2 bg-emerald-800 text-white font-extrabold rounded-xl cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: SIGN IN / REGISTER
           ==================================================================== */}
        {showAuthModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">
                    {authMode === 'signup' ? 'Create TrabahoNow Account' : 'Sign In to TrabahoNow'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Save bookings, worker profiles, and business ads.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAuthModal(false)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {authError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-xl p-2.5 text-xs flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              {authStep === 'choose' ? (
                <div className="space-y-2.5">
                  {GOOGLE_CLIENT_ID ? (
                    <div ref={googleBtnRef} className="flex justify-center" />
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOAuthLogin('google')}
                      className="w-full py-2.5 bg-white hover:bg-stone-50 text-slate-800 border border-stone-300 font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Continue with Google</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleOAuthLogin('facebook')}
                    className="w-full py-2.5 bg-[#1877F2] hover:bg-[#166FE5] text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Continue with Facebook</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAuthStep('email')}
                    className="w-full py-2.5 bg-stone-100 hover:bg-stone-200 text-slate-800 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-emerald-800" />
                    <span>Continue with Email</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEmailAuthSubmit} className="space-y-2.5">
                  {authMode === 'signup' && (
                    <>
                      <input
                        type="text"
                        required
                        value={authName}
                        onChange={(e) => setAuthName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                      />
                      <input
                        type="tel"
                        value={authPhone}
                        onChange={(e) => setAuthPhone(e.target.value)}
                        placeholder="Mobile Number (Optional)"
                        className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                      />
                    </>
                  )}
                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                  <input
                    type="password"
                    required
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer disabled:opacity-50"
                  >
                    {authLoading
                      ? 'Please wait...'
                      : authMode === 'signup'
                      ? 'Create Account'
                      : 'Sign In'}
                  </button>
                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <button
                      type="button"
                      onClick={() => setAuthStep('choose')}
                      className="text-slate-500 hover:underline cursor-pointer"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setAuthMode((prev) => (prev === 'login' ? 'signup' : 'login'))
                      }
                      className="font-bold text-emerald-800 hover:underline cursor-pointer"
                    >
                      {authMode === 'login' ? 'Need an account? Sign up' : 'Already have an account?'}
                    </button>
                  </div>
                </form>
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
                className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all cursor-pointer ${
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
