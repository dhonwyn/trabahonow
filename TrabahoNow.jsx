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
  ChevronDown,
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
  Pencil,
  PlusCircle,
  RefreshCw,
  Database,
  Navigation,
  LocateFixed,
  ExternalLink,
  Menu
} from 'lucide-react';

// ============================================================================
// DATA & CONSTANTS: BUKIDNON MUNICIPALITIES, CATEGORIES & INITIAL PROS
// ============================================================================

const ADMIN_PIN = '2026';
const ADMIN_SECRET_SLUG = 'stfyou2026';
const OWNER_GCASH_NUMBER = '0995-779-1723';
const APP_URL = 'https://trabaho-now.online';
const APK_DOWNLOAD_URL = '/TrabahoNow.apk';
const QR_IMAGE_URL =
  'https://api.qrserver.com/v1/create-qr-code/?size=450x450&color=022c22&bgcolor=ffffff&data=https%3A%2F%2Ftrabaho-now.online';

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
const PROS_SEED_V2_KEY = 'trabahonow_pros_seeded_v2';
const BOOKINGS_STORAGE_KEY = 'trabahonow_bookings_v1';
const JOBS_STORAGE_KEY = 'trabahonow_hiring_posts_v1';
const FONT_SCALE_STORAGE_KEY = 'trabahonow_font_scale_v1';
const LANGUAGE_STORAGE_KEY = 'trabahonow_language_v1';
const FONT_SCALE_STEPS = [0.85, 0.92, 1, 1.12, 1.25, 1.38];

const mapDbRowToAd = (row) => ({
  id: row.id,
  businessName: row.business_name || '',
  categoryLabel: row.category_label || 'Others',
  tagline: row.tagline || '',
  towns: row.towns || 'Bukidnon',
  promoCode: row.promo_code || 'BUKIDNON',
  contact: row.contact || '',
  planTier: row.plan_tier || '₱150 / 2 Weeks',
  paymentRef: row.payment_ref || '',
  approved: Boolean(row.approved),
  mapUrl: row.map_url || ''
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
  approved: Boolean(ad.approved),
  map_url: ad.mapUrl || ''
});

const mapDbRowToWorker = (row) => ({
  id: row.id,
  displayName: row.display_name || '',
  initials: row.initials || 'TN',
  photoUrl: row.photo_url || '',
  avatarBg: row.avatar_bg || 'bg-emerald-800',
  category: row.category || 'Aircon & Ref',
  baseMunicipality: row.base_municipality || 'Quezon',
  baseBarangay: row.base_barangay || 'Poblacion',
  coveredTowns: Array.isArray(row.covered_towns) ? row.covered_towns : [row.base_municipality || 'Quezon'],
  startingRate: row.starting_rate || 'Starts at ₱350',
  rateDetail: row.rate_detail || 'base service rate',
  travelFee: row.travel_fee || '+₱100 gawas sa Poblacion',
  verifiedId: Boolean(row.verified_id),
  tesdaBadge: row.tesda_badge || '',
  rating: Number(row.rating) || 5.0,
  jobsCompleted: Number(row.jobs_completed) || 1,
  availableToday: row.available_today !== false,
  phone: row.phone || '',
  bio: row.bio || '',
  reviews: Array.isArray(row.reviews) ? row.reviews : [],
  ownerEmail: row.owner_email || '',
  mapUrl: row.map_url || ''
});

const mapWorkerToDbRow = (worker) => ({
  id: worker.id,
  display_name: worker.displayName,
  initials: worker.initials || 'TN',
  photo_url: worker.photoUrl || '',
  avatar_bg: worker.avatarBg || 'bg-emerald-800',
  category: worker.category,
  base_municipality: worker.baseMunicipality,
  base_barangay: worker.baseBarangay || 'Poblacion',
  covered_towns: Array.isArray(worker.coveredTowns) ? worker.coveredTowns : [worker.baseMunicipality],
  starting_rate: worker.startingRate,
  rate_detail: worker.rateDetail || 'base service rate',
  travel_fee: worker.travelFee || '+₱100 gawas sa Poblacion',
  verified_id: Boolean(worker.verifiedId),
  tesda_badge: worker.tesdaBadge || '',
  rating: Number(worker.rating) || 5.0,
  jobs_completed: Number(worker.jobsCompleted) || 1,
  available_today: Boolean(worker.availableToday),
  phone: worker.phone,
  bio: worker.bio || '',
  reviews: Array.isArray(worker.reviews) ? worker.reviews : [],
  owner_email: worker.ownerEmail || '',
  map_url: worker.mapUrl || ''
});

const mapDbRowToJob = (row) => ({
  id: row.id,
  jobType: row.job_type || 'Full-Time',
  title: row.title || '',
  companyName: row.company_name || '',
  description: row.description || '',
  payRate: row.pay_rate || 'See job details',
  barangay: row.barangay || 'Poblacion',
  municipality: row.municipality || 'Quezon',
  contactPhone: row.contact_phone || '',
  applyUrl: row.apply_url || '',
  sourceName: row.source_name || (row.apply_url ? 'Online Portal' : 'Direct Employer'),
  expiresAt: row.expires_at || null,
  ownerEmail: row.owner_email || '',
  mapUrl: row.map_url || ''
});

const mapJobToDbRow = (job) => ({
  id: job.id,
  job_type: job.jobType || 'Full-Time',
  title: job.title,
  company_name: job.companyName,
  description: job.description || '',
  pay_rate: job.payRate || 'See job details',
  barangay: job.barangay || 'Poblacion',
  municipality: job.municipality,
  contact_phone: job.contactPhone || '',
  apply_url: job.applyUrl || '',
  source_name: job.sourceName || (job.applyUrl ? 'Online Portal' : 'Direct Employer'),
  expires_at: job.expiresAt || null,
  owner_email: job.ownerEmail || '',
  map_url: job.mapUrl || ''
});

const mapBookingToDbRow = (booking) => ({
  id: booking.id,
  tech_id: booking.techId,
  tech_name: booking.techName,
  tech_category: booking.techCategory || '',
  tech_phone: booking.techPhone || '',
  customer_name: booking.customerName,
  customer_phone: booking.customerPhone,
  municipality: booking.municipality || 'Quezon',
  barangay: booking.barangay || 'Poblacion',
  landmark: booking.landmark || '',
  issue: booking.issue || '',
  photo_attached: Boolean(booking.photoAttached),
  schedule_date: booking.date || '',
  time_slot: booking.timeSlot || '',
  payment_method: booking.paymentMethod || 'Cash Human sa Trabaho',
  status: booking.status || 'Confirmed',
  reviewed: Boolean(booking.reviewed)
});

const mergeCloudWithStarter = (cloudItems, starterItems) => {
  const cloudIds = new Set(cloudItems.map((item) => item.id));
  const remainingStarters = starterItems.filter((item) => !cloudIds.has(item.id));
  return [...cloudItems, ...remainingStarters];
};

// Converts a Google Maps link, GPS coordinates, or landmark address into a clickable Google Maps Directions URL
const buildDirectionsUrl = (mapUrl) => {
  const raw = String(mapUrl || '').trim();
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(raw)}`;
};

const TRANSLATIONS = {
  bisaya: {
    subtitle: 'TRABAHO UG SERBISYO',
    langLabel: 'Language',
    login: 'Login/Join',
    account: 'Account',
    allLgus: 'Tibuok Bukidnon (All LGUs)',
    verifiedId: 'Verified ID',
    allTrades: 'All Categories',
    searchPlaceholder: 'Pangita og ngalan, aircon, tubo, Butong...',
    postBusinessAd: '+ Post Business Ad',
    availableNow: 'Available Karon',
    busy: 'Busy Karon',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    navJobs: 'Micro-Jobs',
    navApplyJob: 'Apply a Job',
    navPostJob: 'Post a Job',
    navBookings: 'My Bookings',
    navJoinCreate: 'Build Your Profile',
    navJoinManage: 'Your Profile',
    showingProsPrefix: 'Nagpakita og',
    showingProsSuffix: 'ka Pros sa Bukidnon',
    resetFilters: 'I-reset ang filter',
    localPartnersTitle: 'Local Partners sa Bukidnon',
    emptyAdTitle: 'I-advertise Imong Negosyo sa Bukidnon Diri',
    emptyAdDesc:
      'I-promote imong hardware, carenderia, agri-vet, o tindahan sa tibuok Bukidnon sugod sa ₱150 / 2 ka semana.',
    skilledWorkerTag: 'Skilled Worker?',
    workerCtaTitle: 'I-lista imong serbisyo sa TrabahoNow sulod sa 2 minutos',
    workerCtaDesc:
      'Direkta makontak sa mga kustomer sa Quezon, Maramag, Valencia, Malaybalay & tibuok Bukidnon.',
    applyJobTitle: 'Apply a Job sa Bukidnon',
    applyJobSubtitle:
      'Pangita og trabaho sa Bukidnon — direkta sa mga tindahan ug online job portals.',
    hiringCtaBtn: 'Nangita og Tao? Post a Job →',
    jobSearchPlaceholder: 'Pangita og job title, tindahan, cashier, driver, helper...',
    callEmployer: 'Tawagi',
    smsApply: 'SMS Apply',
    applyOnline: 'Apply Now',
    postJobBadge: '100% Libre nga Job Posting',
    postJobTitle: 'Mag-post og Job Opening',
    postJobSubtitle:
      'Nangita og staff, rider, helper, o trabahante sa Bukidnon? I-post imong bakante aron direkta makontak sa mga aplikante.',
    viewJobBoard: 'Tan-awa ang Jobs →',
    publishJobBtn: 'I-publish ang Job Opening Karon',
    myBookingsTitle: 'Akong mga Booking',
    myBookingsSubtitle:
      'Tan-awa imong naka-schedule nga serbisyo ug paghatag og review human sa trabaho.',
    markCompleted: 'Markahan nga Human Na',
    rateReviewBtn: 'I-rate & Paghatag og Review',
    signInFirstBadge: 'Lakang 1 sa 2 • Kinahanglan og Account',
    signInFirstTitle: 'Pag-login Una Aron Maghimo og Profile',
    signInFirstDesc:
      'Paghimo og libre nga account o pag-login una aron ma-save imong profile—pwede nimo ilisan ang Available / Busy ug i-edit imong rate bisan kanus-a.',
    createFreeAccount: 'Paghimo og Libre nga Account',
    buildProfileTitle: 'Maghimo og Imong Profile (2 Minutos)',
    buildProfileSubtitle:
      'I-lista imong serbisyo apil imong photo, starting rate, availability, ug mga lungsod nga maserbisyohan sa Bukidnon.',
    publishProfileBtn: 'I-publish Imong Profile Karon',
    bookModalTitle: 'Book',
    bookNamePlaceholder: 'Imong Pangalan *',
    bookPhonePlaceholder: 'Mobile Number *',
    bookBarangayPlaceholder: 'Barangay / Sitio',
    bookLandmarkPlaceholder: 'Landmark (e.g., Duol sa Barangay Hall / Highway)',
    bookDateToday: 'Karon (Today)',
    bookDateTomorrow: 'Ugma (Tomorrow)',
    bookDateThisWeek: 'Karong Semana (This Week)',
    bookTimeMorning: 'Buntag (8:00 AM - 12:00 PM)',
    bookTimeAfternoon: 'Hapon (1:00 PM - 5:00 PM)',
    bookTimeAnytime: 'Emergency / Anytime',
    bookPayCash: 'Cash Human sa Trabaho',
    bookPayGcash: 'GCash Human sa Trabaho',
    bookIssuePlaceholder: 'Unsay ipa-ayo o ipa-check? (e.g., Aircon dili na bugnaw)',
    bookPhotoNote: 'Naa koy photo sa guba (i-send via Messenger / SMS)',
    bookConfirmBtn: 'Confirm Free Booking',
    noBookingsTitle: 'Wala pa kay booking karon',
    noBookingsDesc:
      'Pangita og duol nga Pro sa Micro-Jobs directory aron maka-book nga libre.',
    reviewAuthorPlaceholder: 'Imong ngalan ug barangay (e.g., Maria C. - Butong)',
    reviewCommentPlaceholder: 'Isulat imong review...',
    bookingFeedbackPlaceholder: 'Kumusta ang serbisyo? Isulat imong feedback...',
    noReviewsYet: 'Wala pay review karon.',
    gcashAdNote:
      'I-send ang ad fee sa GCash ug isulat ang Reference Number sa ubos para ma-verify.',
    apkDesc:
      'I-download direkta ang TrabahoNow.apk sa imong Android phone. Kung mangayo og permission, i-allow ang "Install unknown apps" sa Chrome.',
    installAndroidStep:
      'I-tap ang browser menu (⋮) ug pili-a ang "Install App" o "Add to Home screen".',
    installIosStep: 'I-tap ang Share button ug pili-a ang "Add to Home Screen".',
    smsGreeting: 'Maayong adlaw',
    smsBodyMid: 'nakita nako imong profile sa TrabahoNow. Magpa-check unta ko og',
    smsBodyEnd: 'diri sa',
    jobDescPlaceholder:
      'Job Description / Requirements (e.g., Oras sa trabaho, buhaton, edad, experience)...',
    directionsBtn: 'Directions',
    shopMapLabel: 'Physical Shop / Store Map Location (Optional)',
    shopMapPlaceholder: 'Paste Google Maps link, landmark, o i-tap ang Pin My GPS',
    useGpsBtn: 'Pin My GPS',
    jobDetailsTitle: 'Detalye sa Trabaho',
    readMore: 'Basaha ang tibuok detalye →'
  },
  ilonggo: {
    subtitle: 'UBRA KAG SERBISYO',
    langLabel: 'Language',
    login: 'Login/Join',
    account: 'Account',
    allLgus: 'Bilog nga Bukidnon (All LGUs)',
    verifiedId: 'Verified ID',
    allTrades: 'All Categories',
    searchPlaceholder: 'Pangita sang ngalan, aircon, tubo, Butong...',
    postBusinessAd: '+ Post Business Ad',
    availableNow: 'Available Subong',
    busy: 'Busy Subong',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    navJobs: 'Micro-Jobs',
    navApplyJob: 'Apply a Job',
    navPostJob: 'Post a Job',
    navBookings: 'My Bookings',
    navJoinCreate: 'Build Your Profile',
    navJoinManage: 'Your Profile',
    showingProsPrefix: 'Nagapakita sang',
    showingProsSuffix: 'ka Pros sa Bukidnon',
    resetFilters: 'I-reset ang filter',
    localPartnersTitle: 'Local Partners sa Bukidnon',
    emptyAdTitle: 'I-advertise ang Imo Negosyo sa Bukidnon Diri',
    emptyAdDesc:
      'I-promote ang imo hardware, kalan-an, agri-vet, ukon tindahan sa bilog nga Bukidnon sugod sa ₱150 / 2 ka semana.',
    skilledWorkerTag: 'Skilled Worker?',
    workerCtaTitle: 'I-lista ang imo serbisyo sa TrabahoNow sa sulod sang 2 minutos',
    workerCtaDesc:
      'Direkta makontak sang mga kustomer sa Quezon, Maramag, Valencia, Malaybalay & bilog nga Bukidnon.',
    applyJobTitle: 'Apply a Job sa Bukidnon',
    applyJobSubtitle:
      'Pangita sang ubra sa Bukidnon — direkta sa mga tindahan kag online job portals.',
    hiringCtaBtn: 'Nagapangita sang Tawo? Post a Job →',
    jobSearchPlaceholder: 'Pangita sang job title, tindahan, cashier, driver, helper...',
    callEmployer: 'Tawga',
    smsApply: 'SMS Apply',
    applyOnline: 'Apply Now',
    postJobBadge: '100% Libre nga Job Posting',
    postJobTitle: 'Mag-post sang Job Opening',
    postJobSubtitle:
      'Nagapangita sang staff, rider, helper, ukon trabahante sa Bukidnon? I-post ang imo bakante para direkta makontak sang mga aplikante.',
    viewJobBoard: 'Tan-awa ang Jobs →',
    publishJobBtn: 'I-publish ang Job Opening Subong',
    myBookingsTitle: 'Akon mga Booking',
    myBookingsSubtitle:
      'Tan-awa ang imo naka-schedule nga serbisyo kag maghatag sang review pagkatapos sang ubra.',
    markCompleted: 'Markahan nga Tapos Na',
    rateReviewBtn: 'I-rate & Maghatag sang Review',
    signInFirstBadge: 'Tikang 1 sa 2 • Kinahanglan sang Account',
    signInFirstTitle: 'Mag-login Anay Para Maghimo sang Profile',
    signInFirstDesc:
      'Maghimo sang libre nga account ukon mag-login anay para ma-save ang imo profile kag ma-edit ang imo rate bisan san-o.',
    createFreeAccount: 'Maghimo sang Libre nga Account',
    buildProfileTitle: 'Maghimo sang Imo Profile (2 Minutos)',
    buildProfileSubtitle:
      'I-lista ang imo serbisyo upod ang imo photo, starting rate, availability, kag mga banwa sa Bukidnon.',
    publishProfileBtn: 'I-publish ang Imo Profile Subong',
    bookModalTitle: 'Book',
    bookNamePlaceholder: 'Imo Ngalan *',
    bookPhonePlaceholder: 'Mobile Number *',
    bookBarangayPlaceholder: 'Barangay / Sitio',
    bookLandmarkPlaceholder: 'Landmark (e.g., Lapit sa Barangay Hall / Highway)',
    bookDateToday: 'Subong (Today)',
    bookDateTomorrow: 'Bwas (Tomorrow)',
    bookDateThisWeek: 'Subong nga Semana (This Week)',
    bookTimeMorning: 'Aga (8:00 AM - 12:00 PM)',
    bookTimeAfternoon: 'Hapon (1:00 PM - 5:00 PM)',
    bookTimeAnytime: 'Emergency / Anytime',
    bookPayCash: 'Cash Pagkatapos sang Ubra',
    bookPayGcash: 'GCash Pagkatapos sang Ubra',
    bookIssuePlaceholder: 'Ano ang ipa-ayo ukon ipa-check? (e.g., Aircon indi na bugnaw)',
    bookPhotoNote: 'May photo ako sang guba (i-send via Messenger / SMS)',
    bookConfirmBtn: 'Confirm Free Booking',
    noBookingsTitle: 'Wala ka pa sang booking subong',
    noBookingsDesc:
      'Pangita sang lapit nga Pro sa Micro-Jobs directory para maka-book nga libre.',
    reviewAuthorPlaceholder: 'Imo ngalan kag barangay (e.g., Maria C. - Butong)',
    reviewCommentPlaceholder: 'Isulat ang imo review...',
    bookingFeedbackPlaceholder: 'Kamusta ang serbisyo? Isulat ang imo feedback...',
    noReviewsYet: 'Wala pa review subong.',
    gcashAdNote:
      'I-send ang ad fee sa GCash kag isulat ang Reference Number sa idalom para ma-verify.',
    apkDesc:
      'I-download direkta ang TrabahoNow.apk sa imo Android phone. Kon mangayo sang permission, i-allow ang "Install unknown apps" sa Chrome.',
    installAndroidStep:
      'I-tap ang browser menu (⋮) kag pilia ang "Install App" ukon "Add to Home screen".',
    installIosStep: 'I-tap ang Share button kag pilia ang "Add to Home Screen".',
    smsGreeting: 'Maayong adlaw',
    smsBodyMid: 'nakita ko ang imo profile sa TrabahoNow. Mapa-check tani ako sang',
    smsBodyEnd: 'diri sa',
    jobDescPlaceholder:
      'Job Description / Requirements (e.g., Oras sang ubra, ubrahon, edad, experience)...',
    directionsBtn: 'Directions',
    shopMapLabel: 'Physical Shop / Store Map Location (Optional)',
    shopMapPlaceholder: 'Paste Google Maps link, landmark, ukon i-tap ang Pin My GPS',
    useGpsBtn: 'Pin My GPS',
    jobDetailsTitle: 'Detalye sang Ubra',
    readMore: 'Basaha ang bilog nga detalye →'
  },
  maranao: {
    subtitle: 'GALBEK AGO SERBISYO',
    langLabel: 'Language',
    login: 'Login/Join',
    account: 'Account',
    allLgus: 'Langon a Bukidnon (All LGUs)',
    verifiedId: 'Verified ID',
    allTrades: 'All Categories',
    searchPlaceholder: 'Panganakan so ngaran, aircon, tubo...',
    postBusinessAd: '+ Post Business Ad',
    availableNow: 'Available Imanto',
    busy: 'Busy Imanto',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    navJobs: 'Micro-Jobs',
    navApplyJob: 'Apply a Job',
    navPostJob: 'Post a Job',
    navBookings: 'My Bookings',
    navJoinCreate: 'Build Your Profile',
    navJoinManage: 'Your Profile',
    showingProsPrefix: 'Paka-ilay so',
    showingProsSuffix: 'a Pros sa Bukidnon',
    resetFilters: 'I-reset so filter',
    localPartnersTitle: 'Local Partners sa Bukidnon',
    emptyAdTitle: 'I-advertise So Negosyo Ka sa Bukidnon Sii',
    emptyAdDesc:
      'I-promote so hardware, carenderia, agri-vet, o tindahan ka sa langon a Bukidnon poon sa ₱150 / 2 ka semana.',
    skilledWorkerTag: 'Skilled Worker?',
    workerCtaTitle: 'I-lista so serbisyo ka ko TrabahoNow ko 2 minutos',
    workerCtaDesc:
      'Makontak o mga kustomer sa Quezon, Maramag, Valencia, Malaybalay & langon a Bukidnon.',
    applyJobTitle: 'Apply a Job sa Bukidnon',
    applyJobSubtitle:
      'Panganak sa galbek sa Bukidnon — direkta ko mga tindahan ago online job portals.',
    hiringCtaBtn: 'Panganak sa Tao? Post a Job →',
    jobSearchPlaceholder: 'Panganak sa job title, tindahan, cashier, driver, helper...',
    callEmployer: 'Tawagi',
    smsApply: 'SMS Apply',
    applyOnline: 'Apply Now',
    postJobBadge: '100% Libre a Job Posting',
    postJobTitle: 'Mag-post sa Job Opening',
    postJobSubtitle:
      'Panganak sa staff, rider, helper, o magagalbek sa Bukidnon? I-post so bakante ka para makontak o mga aplikante.',
    viewJobBoard: 'Ilay so Jobs →',
    publishJobBtn: 'I-publish so Job Opening Imanto',
    myBookingsTitle: 'Mga Booking Aken',
    myBookingsSubtitle:
      'Ilay so naka-schedule a serbisyo ka ago pag-review oriyan o galbek.',
    markCompleted: 'Markahan a Miyapasad',
    rateReviewBtn: 'I-rate & Isorat so Review',
    signInFirstBadge: 'Lakang 1 ko 2 • Kailangan so Account',
    signInFirstTitle: 'Pag-login Mona Para Makambaal sa Profile',
    signInFirstDesc:
      'Mbaal sa libre a account o pag-login mona para ma-save so profile ka ago ma-edit so arga ka apiya antonaa oras.',
    createFreeAccount: 'Mbaal sa Libre a Account',
    buildProfileTitle: 'Mbaal sa Profile Ka (2 Minutos)',
    buildProfileSubtitle:
      'I-lista so serbisyo ka ago photo, starting rate, availability, ago mga inged sa Bukidnon.',
    publishProfileBtn: 'I-publish so Profile Ka Imanto',
    bookModalTitle: 'Book',
    bookNamePlaceholder: 'Ngaran Ka *',
    bookPhonePlaceholder: 'Mobile Number *',
    bookBarangayPlaceholder: 'Barangay / Sitio',
    bookLandmarkPlaceholder: 'Landmark (e.g., Obay sa Barangay Hall / Highway)',
    bookDateToday: 'Imanto (Today)',
    bookDateTomorrow: 'Amag (Tomorrow)',
    bookDateThisWeek: 'Giya a Semana (This Week)',
    bookTimeMorning: 'Kapipita (8:00 AM - 12:00 PM)',
    bookTimeAfternoon: 'Kagabi (1:00 PM - 5:00 PM)',
    bookTimeAnytime: 'Emergency / Anytime',
    bookPayCash: 'Cash Oriyan o Galbek',
    bookPayGcash: 'GCash Oriyan o Galbek',
    bookIssuePlaceholder: 'Antonaa so ipa-ompiya o ipa-check? (e.g., Aircon di bugnaw)',
    bookPhotoNote: 'Aden a photo aken ko guba (i-send via Messenger / SMS)',
    bookConfirmBtn: 'Confirm Free Booking',
    noBookingsTitle: 'Da pen a booking ka imanto',
    noBookingsDesc:
      'Panganak sa marani a Pro ko Micro-Jobs directory para maka-book a libre.',
    reviewAuthorPlaceholder: 'Ngaran ka ago barangay (e.g., Maria C. - Butong)',
    reviewCommentPlaceholder: 'Isorat so review ka...',
    bookingFeedbackPlaceholder: 'Antonaa so serbisyo? Isorat so feedback ka...',
    noReviewsYet: 'Da pen a review imanto.',
    gcashAdNote:
      'I-send so ad fee sa GCash ago isorat so Reference Number sa baba para ma-verify.',
    apkDesc:
      'I-download direkta so TrabahoNow.apk sa Android phone ka. Amay ka mangni sa permission, i-allow so "Install unknown apps" sa Chrome.',
    installAndroidStep:
      'I-tap so browser menu (⋮) ago pilia so "Install App" o "Add to Home screen".',
    installIosStep: 'I-tap so Share button ago pilia so "Add to Home Screen".',
    smsGreeting: 'Assalamu Alaikum',
    smsBodyMid: 'miyailay aken so profile ka sa TrabahoNow. Mapa-check ako bo sa',
    smsBodyEnd: 'sii sa',
    jobDescPlaceholder:
      'Job Description / Requirements (e.g., Oras o galbek, mga kailangan, experience)...',
    directionsBtn: 'Directions',
    shopMapLabel: 'Physical Shop / Store Map Location (Optional)',
    shopMapPlaceholder: 'Paste Google Maps link, landmark, o i-tap so Pin My GPS',
    useGpsBtn: 'Pin My GPS',
    jobDetailsTitle: 'Detalye o Galbek',
    readMore: 'Batiyaa so langon a detalye →'
  },
  tagalog: {
    subtitle: 'TRABAHO AT SERBISYO',
    langLabel: 'Language',
    login: 'Login/Join',
    account: 'Account',
    allLgus: 'Buong Bukidnon (All LGUs)',
    verifiedId: 'Verified ID',
    allTrades: 'All Categories',
    searchPlaceholder: 'Maghanap ng pangalan, aircon, tubo, Butong...',
    postBusinessAd: '+ Post Business Ad',
    availableNow: 'Available Ngayon',
    busy: 'Abala Ngayon',
    bookService: 'Mag-book',
    smsCall: 'SMS / Tawag',
    navJobs: 'Micro-Jobs',
    navApplyJob: 'Apply a Job',
    navPostJob: 'Post a Job',
    navBookings: 'My Bookings',
    navJoinCreate: 'Build Your Profile',
    navJoinManage: 'Your Profile',
    showingProsPrefix: 'Ipinapakita ang',
    showingProsSuffix: 'na Pros sa Bukidnon',
    resetFilters: 'I-reset ang filter',
    localPartnersTitle: 'Local Partners sa Bukidnon',
    emptyAdTitle: 'I-advertise ang Iyong Negosyo sa Bukidnon Dito',
    emptyAdDesc:
      'I-promote ang iyong hardware, kainan, agri-vet, o tindahan sa buong Bukidnon simula ₱150 / 2 linggo.',
    skilledWorkerTag: 'Skilled Worker?',
    workerCtaTitle: 'I-lista ang iyong serbisyo sa TrabahoNow sa loob ng 2 minuto',
    workerCtaDesc:
      'Direktang makokontak ng mga customer sa Quezon, Maramag, Valencia, Malaybalay at buong Bukidnon.',
    applyJobTitle: 'Apply a Job sa Bukidnon',
    applyJobSubtitle:
      'Maghanap ng trabaho sa Bukidnon — direkta sa mga tindahan at online job portals.',
    hiringCtaBtn: 'Naghahanap ng Tao? Post a Job →',
    jobSearchPlaceholder: 'Maghanap ng job title, tindahan, cashier, driver, helper...',
    callEmployer: 'Tawagan',
    smsApply: 'SMS Apply',
    applyOnline: 'Apply Now',
    postJobBadge: '100% Libreng Job Posting',
    postJobTitle: 'Mag-post ng Job Opening',
    postJobSubtitle:
      'Naghahanap ng staff, rider, helper, o manggagawa sa Bukidnon? I-post ang bakante para direktang makontak ng mga aplikante.',
    viewJobBoard: 'Tingnan ang Jobs →',
    publishJobBtn: 'I-publish ang Job Opening Ngayon',
    myBookingsTitle: 'Aking mga Booking',
    myBookingsSubtitle:
      'Subaybayan ang iyong naka-schedule na serbisyo at mag-iwan ng review pagkatapos ng trabaho.',
    markCompleted: 'Markahang Tapos Na',
    rateReviewBtn: 'Mag-rate at Magsulat ng Review',
    signInFirstBadge: 'Hakbang 1 ng 2 • Kailangan ng Account',
    signInFirstTitle: 'Mag-sign In Muna Upang Gumawa ng Profile',
    signInFirstDesc:
      'Gumawa ng libreng account o mag-sign in muna upang ma-save ang iyong profile at ma-edit ang iyong rate anumang oras.',
    createFreeAccount: 'Gumawa ng Libreng Account',
    buildProfileTitle: 'Buuin ang Iyong Profile (2 Minuto)',
    buildProfileSubtitle:
      'I-lista ang iyong serbisyo kasama ang iyong larawan, starting rate, availability, at mga bayan sa Bukidnon.',
    publishProfileBtn: 'I-publish ang Iyong Profile Ngayon',
    bookModalTitle: 'Mag-book kay',
    bookNamePlaceholder: 'Iyong Pangalan *',
    bookPhonePlaceholder: 'Mobile Number *',
    bookBarangayPlaceholder: 'Barangay / Sitio',
    bookLandmarkPlaceholder: 'Landmark (hal., Malapit sa Barangay Hall / Highway)',
    bookDateToday: 'Ngayon (Today)',
    bookDateTomorrow: 'Bukas (Tomorrow)',
    bookDateThisWeek: 'Ngayong Linggo (This Week)',
    bookTimeMorning: 'Umaga (8:00 AM - 12:00 PM)',
    bookTimeAfternoon: 'Hapon (1:00 PM - 5:00 PM)',
    bookTimeAnytime: 'Emergency / Kahit Anong Oras',
    bookPayCash: 'Cash Pagkatapos ng Trabaho',
    bookPayGcash: 'GCash Pagkatapos ng Trabaho',
    bookIssuePlaceholder: 'Ano ang ipapaayos o ipapa-check? (hal., Aircon hindi lumalamig)',
    bookPhotoNote: 'May larawan ako ng sira (ise-send via Messenger / SMS)',
    bookConfirmBtn: 'Confirm Free Booking',
    noBookingsTitle: 'Wala ka pang booking ngayon',
    noBookingsDesc:
      'Maghanap ng malapit na Pro sa Micro-Jobs directory para makapag-book nang libre.',
    reviewAuthorPlaceholder: 'Iyong pangalan at barangay (hal., Maria C. - Butong)',
    reviewCommentPlaceholder: 'Isulat ang iyong review...',
    bookingFeedbackPlaceholder: 'Kamusta ang serbisyo? Isulat ang iyong feedback...',
    noReviewsYet: 'Wala pang review sa ngayon.',
    gcashAdNote:
      'I-send ang ad fee sa GCash at ilagay ang Reference Number sa ibaba para ma-verify.',
    apkDesc:
      'I-download nang direkta ang TrabahoNow.apk sa iyong Android phone. Kung humingi ng pahintulot, i-allow ang "Install unknown apps" sa Chrome.',
    installAndroidStep:
      'I-tap ang browser menu (⋮) at piliin ang "Install App" o "Add to Home screen".',
    installIosStep: 'I-tap ang Share button at piliin ang "Add to Home Screen".',
    smsGreeting: 'Magandang araw',
    smsBodyMid: 'nakita ko ang profile mo sa TrabahoNow. Magpapa-check sana ako ng',
    smsBodyEnd: 'dito sa',
    jobDescPlaceholder:
      'Job Description / Requirements (hal., Oras ng trabaho, gawain, qualifications)...',
    directionsBtn: 'Directions',
    shopMapLabel: 'Lokasyon ng Shop / Tindahan sa Map (Optional)',
    shopMapPlaceholder: 'I-paste ang Google Maps link, landmark, o i-tap ang Pin My GPS',
    useGpsBtn: 'Pin My GPS',
    jobDetailsTitle: 'Detalye ng Trabaho',
    readMore: 'Basahin ang buong detalye →'
  },
  english: {
    subtitle: 'JOBS & LOCAL SERVICES',
    langLabel: 'Language',
    login: 'Login/Join',
    account: 'Account',
    allLgus: 'All Bukidnon (All LGUs)',
    verifiedId: 'Verified ID',
    allTrades: 'All Categories',
    searchPlaceholder: 'Search name, aircon, plumbing, Butong...',
    postBusinessAd: '+ Post Business Ad',
    availableNow: 'Available Now',
    busy: 'Busy Now',
    bookService: 'Book Service',
    smsCall: 'SMS / Call',
    navJobs: 'Micro-Jobs',
    navApplyJob: 'Apply a Job',
    navPostJob: 'Post a Job',
    navBookings: 'My Bookings',
    navJoinCreate: 'Build Your Profile',
    navJoinManage: 'Your Profile',
    showingProsPrefix: 'Showing',
    showingProsSuffix: 'Pros in Bukidnon',
    resetFilters: 'Reset filters',
    localPartnersTitle: 'Local Partners in Bukidnon',
    emptyAdTitle: 'Advertise Your Bukidnon Business Here',
    emptyAdDesc:
      'Promote your hardware, eatery, agri-vet, or shop promo across Bukidnon starting at ₱150 / 2 weeks.',
    skilledWorkerTag: 'Skilled Worker?',
    workerCtaTitle: 'List your service on TrabahoNow in 2 minutes',
    workerCtaDesc:
      'Get contacted directly by customers in Quezon, Maramag, Valencia, Malaybalay & across Bukidnon.',
    applyJobTitle: 'Apply a Job in Bukidnon',
    applyJobSubtitle:
      'Browse local Bukidnon openings and auto-synced jobs from online portals.',
    hiringCtaBtn: 'Hiring? Post a Job →',
    jobSearchPlaceholder: 'Search job title, company, cashier, driver, helper...',
    callEmployer: 'Call Employer',
    smsApply: 'SMS Apply',
    applyOnline: 'Apply Now',
    postJobBadge: '100% Free Employer Posting',
    postJobTitle: 'Post a Job Opening',
    postJobSubtitle:
      'Hiring staff, riders, helpers, or workers in Bukidnon? Post your job opening so applicants can call, text, or apply directly.',
    viewJobBoard: 'View Job Board →',
    publishJobBtn: 'Publish Job Opening Now',
    myBookingsTitle: 'My Bookings',
    myBookingsSubtitle:
      'Track your scheduled service requests and leave a review once completed.',
    markCompleted: 'Mark as Completed',
    rateReviewBtn: 'Rate & Write a Review',
    signInFirstBadge: 'Step 1 of 2 • Account Required',
    signInFirstTitle: 'Sign In First to Build Your Profile',
    signInFirstDesc:
      'Create a free account or sign in first so your service profile is saved to you—letting you switch between Available / Busy, edit your rates, and manage Your Profile anytime.',
    createFreeAccount: 'Create Free Account',
    buildProfileTitle: 'Build Your Profile (2 Minutes)',
    buildProfileSubtitle:
      'List your skill or service with your photo, starting rate, availability, and covered towns across Bukidnon.',
    publishProfileBtn: 'Publish Your Profile Now',
    bookModalTitle: 'Book',
    bookNamePlaceholder: 'Your Full Name *',
    bookPhonePlaceholder: 'Mobile Number *',
    bookBarangayPlaceholder: 'Barangay / Sitio',
    bookLandmarkPlaceholder: 'Landmark (e.g., Near Barangay Hall / Highway)',
    bookDateToday: 'Today',
    bookDateTomorrow: 'Tomorrow',
    bookDateThisWeek: 'This Week',
    bookTimeMorning: 'Morning (8:00 AM - 12:00 PM)',
    bookTimeAfternoon: 'Afternoon (1:00 PM - 5:00 PM)',
    bookTimeAnytime: 'Emergency / Anytime',
    bookPayCash: 'Cash After Service',
    bookPayGcash: 'GCash After Service',
    bookIssuePlaceholder: 'What needs to be fixed or checked? (e.g., Aircon not cooling)',
    bookPhotoNote: 'I have a photo of the issue (to send via Messenger / SMS)',
    bookConfirmBtn: 'Confirm Free Booking',
    noBookingsTitle: 'You have no bookings yet',
    noBookingsDesc:
      'Browse nearby Pros in the Micro-Jobs directory to book a service for free.',
    reviewAuthorPlaceholder: 'Your name and barangay (e.g., Maria C. - Butong)',
    reviewCommentPlaceholder: 'Write your review...',
    bookingFeedbackPlaceholder: 'How was the service? Share your feedback...',
    noReviewsYet: 'No reviews yet.',
    gcashAdNote:
      'Send the ad fee via GCash and enter your Reference Number below for verification.',
    apkDesc:
      'Download TrabahoNow.apk directly to your Android phone. If prompted for permission, allow "Install unknown apps" for Chrome.',
    installAndroidStep:
      'Tap the browser menu (⋮) and choose "Install App" or "Add to Home screen".',
    installIosStep: 'Tap the Share button and choose "Add to Home Screen".',
    smsGreeting: 'Hello',
    smsBodyMid: 'I saw your profile on TrabahoNow. I would like to inquire about',
    smsBodyEnd: 'here in',
    jobDescPlaceholder:
      'Job Description / Requirements (e.g., Work schedule, duties, qualifications)...',
    directionsBtn: 'Get Directions',
    shopMapLabel: 'Physical Shop / Store Map Location (Optional)',
    shopMapPlaceholder: 'Paste Google Maps link, address, or tap Pin My GPS',
    useGpsBtn: 'Pin My GPS',
    jobDetailsTitle: 'Job Details',
    readMore: 'Read full details →'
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
  },
  {
    author: 'Nene P. (Poblacion, Quezon)',
    rating: 5,
    text: 'Limpyo kaayo ang balay human niya panglimpyo, abtik ug buotan!',
    translations: {
      bisaya: 'Limpyo kaayo ang balay human niya panglimpyo, abtik ug buotan!',
      ilonggo: 'Tinlo gid ang balay pagkatapos niya paninlo, abtik kag buotan!',
      maranao: 'Malimpyo a totoo so walay oriyan o kapanglimpyo niyan!',
      tagalog: 'Napakalinis ng bahay pagkatapos niyang maglinis, masipag at mabait!',
      english: 'The house was spotless after cleaning—fast, thorough, and very kind!'
    }
  },
  {
    author: 'Kuya Boyet (Maramag)',
    rating: 5,
    text: 'Hapsay ug pantay kaayo ang pagkaputol sa sagbot sa among tugkaran.',
    translations: {
      bisaya: 'Hapsay ug pantay kaayo ang pagkaputol sa sagbot sa among tugkaran.',
      ilonggo: 'Hapsay kag pantay gid ang pagka-tabas sang hilamon sa amon ugsaran.',
      maranao: 'Mapiya ago pantay so kiyaputol ko sagbot sa lama ami.',
      tagalog: 'Maayos at pantay ang pagkakatabas ng damo sa bakuran namin.',
      english: 'Very neat and even grass cutting across our entire yard.'
    }
  },
  {
    author: 'Engr. Leo (Valencia City)',
    rating: 5,
    text: 'Sakto kaayo ang sukod sa sliding window glass, walay tulo kung mag-ulan.',
    translations: {
      bisaya: 'Sakto kaayo ang sukod sa sliding window glass, walay tulo kung mag-ulan.',
      ilonggo: 'Sakto gid ang sukod sang sliding window glass, wala tulo kon mag-ulan.',
      maranao: 'Sakto so sukod o sliding window glass, da a tulo amay ka mag-oran.',
      tagalog: 'Eksakto ang sukat ng sliding window glass, walang tulo kapag umuulan.',
      english: 'Exact measurements on the sliding window glass, zero leaks even in heavy rain.'
    }
  },
  {
    author: 'Tita Evelyn (Don Carlos)',
    rating: 5,
    text: 'Lig-on kaayo ang pagka-ayo sa among atop ug pultahan, maayo nga panday!',
    translations: {
      bisaya: 'Lig-on kaayo ang pagka-ayo sa among atop ug pultahan, maayo nga panday!',
      ilonggo: 'Lig-on gid ang pagka-ayo sang amon atop kag pwertahan, maayo nga panday!',
      maranao: 'Mabager so kiyaompiya ko atop ago pinto ami, mapiya a panday!',
      tagalog: 'Matibay ang pagkakaayos ng bubong at pinto namin, magaling na karpintero!',
      english: 'Very sturdy repair on our roof and door—skilled and trustworthy carpenter!'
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

const buildInitialReviews = (seedIndex, featuredReview, minCount = 5, maxCount = 10) => {
  const span = Math.max(1, maxCount - minCount + 1);
  const count = minCount + ((seedIndex * 3 + 2) % span);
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
    const alreadyAdded = items.some((existing) => existing.text === tpl.text);
    if (!alreadyAdded) {
      items.push({
        id: `rev-init-${seedIndex}-${items.length}`,
        author: tpl.author,
        rating: tpl.rating,
        text: tpl.text,
        translations: tpl.translations
      });
    }
    poolCursor += 1;
    if (poolCursor > seedIndex * 2 + SAMPLE_REVIEW_POOL.length * 2) break;
  }
  return items;
};

const buildInitialJobsCompleted = (seedIndex) => {
  return 10 + ((seedIndex * 11 + 7) % 41);
};

const buildSmallRandomJobs = (seedIndex, minReviews = 2) => {
  const raw = 2 + ((seedIndex * 5 + 3) % 9);
  return Math.min(10, Math.max(raw, minReviews));
};

const normalizeDummyProStats = (pro, index) => {
  const idStr = String(pro?.id || '');
  const isInitialTech = /^tech-\d+$/.test(idStr);
  const seedNum = Number(idStr.replace(/\D/g, '')) || index + 1;

  // Keep the 10 new dummy profiles (tech-7 to tech-16) strictly in the 2-10 range
  if (isInitialTech && seedNum >= 7 && seedNum <= 16) {
    const existingReviews = Array.isArray(pro?.reviews) ? pro.reviews : [];
    const normalizedReviews =
      existingReviews.length >= 2 && existingReviews.length <= 10
        ? existingReviews
        : buildInitialReviews(seedNum, existingReviews[0] || null, 2, 10);
    const currentJobs = Number(pro?.jobsCompleted);
    const normalizedJobs =
      Number.isFinite(currentJobs) && currentJobs >= 2 && currentJobs <= 10
        ? Math.max(currentJobs, normalizedReviews.length)
        : buildSmallRandomJobs(seedNum, normalizedReviews.length);

    return {
      ...pro,
      jobsCompleted: Math.min(10, normalizedJobs),
      reviews: normalizedReviews
    };
  }

  // Keep user-created profiles untouched
  if (!isInitialTech) {
    return pro;
  }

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
      existingReviews[0] || null,
      5,
      10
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

const SERVICE_CATEGORIES = [
  { id: 'All Trades', label: 'All Categories', icon: Wrench },
  { id: 'Aircon & Ref', label: 'Aircon & Ref', icon: Snowflake },
  { id: 'Electrical & Solar', label: 'Electrical & Solar', icon: Zap },
  { id: 'Plumbing & Water', label: 'Plumbing & Water', icon: Droplets },
  { id: 'Auto & Motor', label: 'Auto & Motor', icon: Car },
  { id: 'Welding & Carpentry', label: 'Welding & Carpentry', icon: Hammer },
  { id: 'Glass & Aluminum', label: 'Glass & Aluminum', icon: Wrench },
  { id: 'Home Cleaning', label: 'Home Cleaning', icon: Home },
  { id: 'Lawn & Yard Care', label: 'Lawn & Yard Care', icon: Wrench },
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
  },
  {
    id: 'tech-7',
    displayName: 'Ramil Daguplo',
    initials: 'RD',
    photoUrl: '',
    avatarBg: 'bg-cyan-700',
    category: 'Plumbing & Water',
    baseMunicipality: 'Quezon',
    baseBarangay: 'Poblacion',
    coveredTowns: ['Quezon', 'Maramag', 'Don Carlos'],
    startingRate: 'Starts at ₱300',
    rateDetail: 'leak fix, faucet & clogged sink',
    travelFee: 'Free within Poblacion & Butong',
    verifiedId: true,
    tesdaBadge: '',
    rating: 4.8,
    jobsCompleted: 7,
    availableToday: true,
    phone: '0918-412-6620',
    bio: 'Plumber for kitchen sink unclogging, CR toilet bowl repair, shower & faucet installation, and water line pipe leaks.',
    reviews: buildInitialReviews(7, {
      author: 'Gina L. (Musuan)',
      rating: 5,
      text: 'Naayo dayon among water pump nga walay tubig sukad gahapon.'
    }, 2, 10).slice(0, 5)
  },
  {
    id: 'tech-8',
    displayName: 'Ernesto "Panday" Lumacad',
    initials: 'EL',
    photoUrl: '',
    avatarBg: 'bg-amber-700',
    category: 'Welding & Carpentry',
    baseMunicipality: 'Maramag',
    baseBarangay: 'South Poblacion',
    coveredTowns: ['Maramag', 'Quezon', 'Valencia City'],
    startingRate: 'Starts at ₱550',
    rateDetail: 'daily panday rate / pakyaw',
    travelFee: '+₱80 outside Maramag proper',
    verifiedId: true,
    tesdaBadge: '',
    rating: 4.9,
    jobsCompleted: 9,
    availableToday: true,
    phone: '0927-718-3349',
    bio: 'Experienced panday for door & jamb installation, kitchen cabinets, ceiling repair, partition walls, and wooden roof trusses.',
    reviews: buildInitialReviews(8, {
      author: 'Tita Evelyn (Don Carlos)',
      rating: 5,
      text: 'Lig-on kaayo ang pagka-ayo sa among atop ug pultahan, maayo nga panday!'
    }, 2, 10).slice(0, 6)
  },
  {
    id: 'tech-9',
    displayName: 'Jovenal Baculio',
    initials: 'JB',
    photoUrl: '',
    avatarBg: 'bg-sky-700',
    category: 'Glass & Aluminum',
    baseMunicipality: 'Valencia City',
    baseBarangay: 'Brgy. Bagontaas',
    coveredTowns: ['Valencia City', 'Maramag', 'Quezon', 'Malaybalay City'],
    startingRate: 'Starts at ₱600',
    rateDetail: 'window glass check & installation',
    travelFee: 'Free ocular measurement in Valencia',
    verifiedId: true,
    tesdaBadge: '',
    rating: 4.9,
    jobsCompleted: 8,
    availableToday: true,
    phone: '0936-504-2198',
    bio: 'Window glass installer: sliding windows, jalousie blades, aluminum screen doors, shower enclosures, and broken glass replacement.',
    reviews: buildInitialReviews(9, {
      author: 'Engr. Leo (Valencia City)',
      rating: 5,
      text: 'Sakto kaayo ang sukod sa sliding window glass, walay tulo kung mag-ulan.'
    }, 2, 10).slice(0, 4)
  },
  {
    id: 'tech-10',
    displayName: 'Maricel Patalinghug',
    initials: 'MP',
    photoUrl: '',
    avatarBg: 'bg-rose-700',
    category: 'Home Cleaning',
    baseMunicipality: 'Quezon',
    baseBarangay: 'Brgy. Butong',
    coveredTowns: ['Quezon', 'Maramag'],
    startingRate: 'Starts at ₱400',
    rateDetail: 'half-day general house cleaning',
    travelFee: 'Free within Butong & Poblacion',
    verifiedId: true,
    tesdaBadge: '',
    rating: 5.0,
    jobsCompleted: 6,
    availableToday: true,
    phone: '0956-821-7734',
    bio: 'Reliable home cleaner for general house cleaning, post-renovation clean-up, kitchen & CR deep scrubbing, and laundry folding.',
    reviews: buildInitialReviews(10, {
      author: 'Nene P. (Poblacion, Quezon)',
      rating: 5,
      text: 'Limpyo kaayo ang balay human niya panglimpyo, abtik ug buotan!'
    }, 2, 10).slice(0, 5)
  },
  {
    id: 'tech-11',
    displayName: 'Dodong Magsayo',
    initials: 'DM',
    photoUrl: '',
    avatarBg: 'bg-lime-700',
    category: 'Lawn & Yard Care',
    baseMunicipality: 'Maramag',
    baseBarangay: 'Brgy. Musuan',
    coveredTowns: ['Maramag', 'Quezon', 'Valencia City', 'Don Carlos'],
    startingRate: 'Starts at ₱350',
    rateDetail: 'lawn mowing / grass cutting (own machine)',
    travelFee: '+₱100 fuel outside Maramag',
    verifiedId: true,
    tesdaBadge: '',
    rating: 4.8,
    jobsCompleted: 10,
    availableToday: true,
    phone: '0905-933-4812',
    bio: 'Brings own brush cutter & lawnmower for residential yards, vacant lot grass clearing, hedge trimming, and garden clean-up.',
    reviews: buildInitialReviews(11, {
      author: 'Kuya Boyet (Maramag)',
      rating: 5,
      text: 'Hapsay ug pantay kaayo ang pagkaputol sa sagbot sa among tugkaran.'
    }, 2, 10).slice(0, 7)
  },
  {
    id: 'tech-12',
    displayName: 'Toto Labadan',
    initials: 'TL',
    photoUrl: '',
    avatarBg: 'bg-stone-700',
    category: 'Welding & Carpentry',
    baseMunicipality: 'Don Carlos',
    baseBarangay: 'Poblacion Norte',
    coveredTowns: ['Don Carlos', 'Kibawe', 'Maramag', 'Quezon'],
    startingRate: 'Starts at ₱500',
    rateDetail: 'panday repairs & roof patching',
    travelFee: '+₱100 outside Don Carlos proper',
    verifiedId: true,
    tesdaBadge: '',
    rating: 4.7,
    jobsCompleted: 5,
    availableToday: true,
    phone: '0926-308-9941',
    bio: 'Panday for house repair, leaky roof replacement, wooden fences, sari-sari store counters, and door lock / hinge fixes.',
    reviews: buildInitialReviews(12, {
      author: 'Tita Evelyn (Don Carlos)',
      rating: 5,
      text: 'Lig-on kaayo ang pagka-ayo sa among atop ug pultahan, maayo nga panday!'
    }, 2, 10).slice(0, 3)
  },
  {
    id: 'tech-13',
    displayName: 'Jessa Mae Caga-anan',
    initials: 'JC',
    photoUrl: '',
    avatarBg: 'bg-pink-700',
    category: 'Home Cleaning',
    baseMunicipality: 'Valencia City',
    baseBarangay: 'Poblacion',
    coveredTowns: ['Valencia City', 'Lantapan', 'Maramag'],
    startingRate: 'Starts at ₱450',
    rateDetail: 'deep cleaning for homes & boarding houses',
    travelFee: '+₱80 outside Valencia Poblacion',
    verifiedId: true,
    tesdaBadge: '',
    rating: 4.9,
    jobsCompleted: 8,
    availableToday: true,
    phone: '0917-690-1452',
    bio: 'On-call home & apartment cleaner—bedroom sanitizing, window wiping, bathroom descaling, and move-in / move-out cleaning.',
    reviews: buildInitialReviews(13, {
      author: 'Nene P. (Poblacion, Quezon)',
      rating: 5,
      text: 'Limpyo kaayo ang balay human niya panglimpyo, abtik ug buotan!'
    }, 2, 10).slice(0, 6)
  },
  {
    id: 'tech-14',
    displayName: 'Arnel Quijano',
    initials: 'AQ',
    photoUrl: '',
    avatarBg: 'bg-blue-700',
    category: 'Plumbing & Water',
    baseMunicipality: 'Malaybalay City',
    baseBarangay: 'Brgy. Sumpong',
    coveredTowns: ['Malaybalay City', 'Lantapan', 'Valencia City'],
    startingRate: 'Starts at ₱350',
    rateDetail: 'pipe repair & drainage unclogging',
    travelFee: '+₱100 outside Malaybalay proper',
    verifiedId: true,
    tesdaBadge: '',
    rating: 4.8,
    jobsCompleted: 4,
    availableToday: false,
    phone: '0935-214-8873',
    bio: 'Local plumber specializing in PPR & PVC water lines, water tank float valves, clogged floor drains, and bathroom repairs.',
    reviews: buildInitialReviews(14, {
      author: 'Dindo R. (Don Carlos)',
      rating: 5,
      text: 'Kasaligan kaayo, dili mag-usik og oras sa trabaho.'
    }, 2, 10).slice(0, 2)
  },
  {
    id: 'tech-15',
    displayName: 'Manny Salcedo',
    initials: 'MS',
    photoUrl: '',
    avatarBg: 'bg-indigo-700',
    category: 'Glass & Aluminum',
    baseMunicipality: 'Quezon',
    baseBarangay: 'Brgy. Salawagan',
    coveredTowns: ['Quezon', 'Maramag', 'Don Carlos', 'Pangantucan'],
    startingRate: 'Starts at ₱550',
    rateDetail: 'glass cutting, screen & window install',
    travelFee: '+₱100 outside Quezon',
    verifiedId: true,
    tesdaBadge: '',
    rating: 4.8,
    jobsCompleted: 9,
    availableToday: true,
    phone: '0915-774-5209',
    bio: 'Installs aluminum awning & sliding windows, mosquito window screens, glass storefronts, and silicone weatherproofing.',
    reviews: buildInitialReviews(15, {
      author: 'Engr. Leo (Valencia City)',
      rating: 5,
      text: 'Sakto kaayo ang sukod sa sliding window glass, walay tulo kung mag-ulan.'
    }, 2, 10).slice(0, 8)
  },
  {
    id: 'tech-16',
    displayName: 'Benjie Cabanlit',
    initials: 'BC',
    photoUrl: '',
    avatarBg: 'bg-green-700',
    category: 'Lawn & Yard Care',
    baseMunicipality: 'Manolo Fortich',
    baseBarangay: 'Brgy. Tankulan',
    coveredTowns: ['Manolo Fortich', 'Malaybalay City', 'Lantapan'],
    startingRate: 'Starts at ₱400',
    rateDetail: 'grass cutting, lawnmower & yard clearing',
    travelFee: '+₱100 fuel outside Tankulan',
    verifiedId: true,
    tesdaBadge: '',
    rating: 4.9,
    jobsCompleted: 10,
    availableToday: true,
    phone: '0906-445-6182',
    bio: 'Lawnmower & grass-cutter service for home lawns, farm edges, overgrown backyards, branch pruning, and yard waste bagging.',
    reviews: buildInitialReviews(16, {
      author: 'Kuya Boyet (Maramag)',
      rating: 5,
      text: 'Hapsay ug pantay kaayo ang pagkaputol sa sagbot sa among tugkaran.'
    }, 2, 10).slice(0, 9)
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
    planTier: '₱300 / Month',
    paymentRef: 'VERIFIED-PARTNER',
    approved: true,
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Poblacion+Quezon+Bukidnon'
  }
];

const INITIAL_HIRING_POSTS = [
  {
    id: 'job-1',
    jobType: 'Full-Time',
    title: 'Sales Clerk / Cashier',
    companyName: 'Quezon Agri-Vet & Farm Supply',
    description:
      'Assist walk-in customers, handle daily cash sales, and help organize store inventory. Mon–Sat, 7:30 AM–5:00 PM.',
    payRate: '₱450 / adlaw',
    barangay: 'Poblacion',
    municipality: 'Quezon',
    contactPhone: '0917-624-8890',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Poblacion+Quezon+Bukidnon'
  },
  {
    id: 'job-2',
    jobType: 'Part-Time / On-Call',
    title: 'Delivery & Pabili Rider (With Own Motor)',
    companyName: 'Maramag Express Padala',
    description:
      'Pick up and deliver parcels, groceries, and food orders around Maramag & nearby towns. Must have own motorcycle and valid license.',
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
    description:
      'Load/unload construction supplies, arrange warehouse stocks, and assist delivery trucks. Honest and physically fit.',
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
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [language, setLanguage] = useState(() => {
    try {
      const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (savedLang && TRANSLATIONS[savedLang]) return savedLang;
    } catch {
      // Ignore storage errors
    }
    return 'bisaya';
  });
  const t = TRANSLATIONS[language] || TRANSLATIONS.bisaya;

  useEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  const [contentFontScale, setContentFontScale] = useState(() => {
    try {
      const saved = parseFloat(localStorage.getItem(FONT_SCALE_STORAGE_KEY) || '');
      if (FONT_SCALE_STEPS.includes(saved)) return saved;
    } catch {
      // Ignore storage errors
    }
    return 1;
  });

  const [technicians, setTechnicians] = useState(() => {
    try {
      const saved = localStorage.getItem(PROS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          let merged = parsed.map((pro, idx) => normalizeDummyProStats(pro, idx));
          const alreadySeededV2 = localStorage.getItem(PROS_SEED_V2_KEY) === '1';
          if (!alreadySeededV2) {
            const existingIds = new Set(merged.map((p) => p.id));
            const newSeededPros = INITIAL_TECHNICIANS.filter(
              (pro) => !existingIds.has(pro.id)
            ).map((pro, idx) => normalizeDummyProStats(pro, idx));
            merged = [...merged, ...newSeededPros];
            localStorage.setItem(PROS_SEED_V2_KEY, '1');
          }
          return merged;
        }
      }
      localStorage.setItem(PROS_SEED_V2_KEY, '1');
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
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter(
            (ad) =>
              ad &&
              hasMeaningfulWords(ad.businessName, 3) &&
              hasMeaningfulWords(ad.tagline, 4)
          );
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return isSupabaseConfigured ? [] : INITIAL_LOCAL_ADS;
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
  const [jobSourceFilter, setJobSourceFilter] = useState('all');
  const [jobSearchQuery, setJobSearchQuery] = useState('');
  const [jobMunicipalityFilter, setJobMunicipalityFilter] = useState('All Bukidnon');
  const [syncingWebJobs, setSyncingWebJobs] = useState(false);
  const [jobForm, setJobForm] = useState({
    jobType: 'Full-Time',
    title: '',
    companyName: '',
    description: '',
    payRate: '',
    barangay: '',
    municipality: 'Quezon',
    contactPhone: '',
    applyUrl: '',
    sourceName: 'Direct Employer',
    mapUrl: ''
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
  const [selectedJobDetail, setSelectedJobDetail] = useState(null);
  const [editingPro, setEditingPro] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [cloudStatus, setCloudStatus] = useState({
    checking: false,
    connected: isSupabaseConfigured,
    lastSyncedAt: '',
    lastError: '',
    counts: { ads: null, workers: null, jobs: null, bookings: null }
  });
  const [pushingLocalToCloud, setPushingLocalToCloud] = useState(false);
  const [capturingGps, setCapturingGps] = useState(false);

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
  const [showInstallBanner, setShowInstallBanner] = useState(true);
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
    date: 'tomorrow',
    timeSlot: 'morning',
    paymentMethod: 'cash'
  });

  const bookingDateLabels = {
    today: t.bookDateToday,
    tomorrow: t.bookDateTomorrow,
    this_week: t.bookDateThisWeek
  };

  const bookingTimeLabels = {
    morning: t.bookTimeMorning,
    afternoon: t.bookTimeAfternoon,
    anytime: t.bookTimeAnytime
  };

  const bookingPaymentLabels = {
    cash: t.bookPayCash,
    gcash: t.bookPayGcash
  };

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
    planTier: '₱150 / 2 Weeks',
    paymentRef: '',
    mapUrl: ''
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
    availableToday: true,
    mapUrl: ''
  });
  const [showAddAnotherProfile, setShowAddAnotherProfile] = useState(false);

  const currentUserProfiles = useMemo(() => {
    const userEmail = (currentUser?.email || '').trim().toLowerCase();
    if (!userEmail) return [];
    return technicians.filter(
      (tech) => (tech.ownerEmail || '').trim().toLowerCase() === userEmail
    );
  }, [technicians, currentUser]);

  const hasBuiltProfile = Boolean(currentUser && currentUserProfiles.length > 0);
  const joinTabLabel = hasBuiltProfile ? t.navJoinManage : t.navJoinCreate;

  useEffect(() => {
    if (currentUser) {
      setProForm((prev) => ({
        ...prev,
        displayName: prev.displayName || currentUser.name || '',
        phone: prev.phone || currentUser.phone || ''
      }));
    }
    setShowAddAnotherProfile(false);
  }, [currentUser, hasBuiltProfile]);

  const navItems = [
    { id: 'directory', label: t.navJobs, mobileLabel: t.navJobs, icon: Home },
    { id: 'jobs', label: t.navApplyJob, mobileLabel: t.navApplyJob, icon: Briefcase },
    { id: 'post-job', label: t.navPostJob, mobileLabel: t.navPostJob, icon: PlusCircle },
    {
      id: 'bookings',
      label: t.navBookings,
      mobileLabel: 'Bookings',
      icon: ClipboardList,
      badge: bookings.length
    },
    {
      id: 'join',
      label: joinTabLabel,
      mobileLabel: hasBuiltProfile ? 'Your Profile' : 'Build Profile',
      icon: hasBuiltProfile ? User : UserPlus
    }
  ];

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3600);
  };

  // Captures the user's current GPS coordinates and creates a direct Google Maps Directions URL
  const handleCaptureGpsLocation = (onPicked) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      triggerToast('GPS is not supported on this browser. Paste a Google Maps link instead.');
      return;
    }
    setCapturingGps(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        const mapsLink = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
        onPicked(mapsLink);
        setCapturingGps(false);
        triggerToast('GPS shop location pinned! Customers can now tap Get Directions.');
      },
      () => {
        setCapturingGps(false);
        triggerToast('Allow Location permission or paste a Google Maps link manually.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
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
      // Ignore storage errors
    }
  }, [hiringPosts]);

  useEffect(() => {
    try {
      localStorage.setItem(FONT_SCALE_STORAGE_KEY, String(contentFontScale));
    } catch {
      // Ignore storage errors
    }
  }, [contentFontScale]);

  const currentFontStepIndex = useMemo(() => {
    const idx = FONT_SCALE_STEPS.indexOf(contentFontScale);
    return idx === -1 ? FONT_SCALE_STEPS.indexOf(1) : idx;
  }, [contentFontScale]);

  const handleDecreaseFontSize = () => {
    if (currentFontStepIndex > 0) {
      setContentFontScale(FONT_SCALE_STEPS[currentFontStepIndex - 1]);
    }
  };

  const handleIncreaseFontSize = () => {
    if (currentFontStepIndex < FONT_SCALE_STEPS.length - 1) {
      setContentFontScale(FONT_SCALE_STEPS[currentFontStepIndex + 1]);
    }
  };

  const handleResetFontSize = () => {
    setContentFontScale(1);
  };

  // Permission helpers: only Admin (unlocked) or the signed-in creator can edit/toggle listings
  const canManagePro = (tech) => {
    if (adminUnlocked) return true;
    const userEmail = (currentUser?.email || '').trim().toLowerCase();
    const ownerEmail = (tech?.ownerEmail || '').trim().toLowerCase();
    return Boolean(userEmail && ownerEmail && userEmail === ownerEmail);
  };

  const canManageJob = (job) => {
    if (adminUnlocked) return true;
    const userEmail = (currentUser?.email || '').trim().toLowerCase();
    const ownerEmail = (job?.ownerEmail || '').trim().toLowerCase();
    return Boolean(userEmail && ownerEmail && userEmail === ownerEmail);
  };

  // Unified Supabase REST helper with live error diagnostics
  const supabaseRequest = async (path, options = {}) => {
    if (!isSupabaseConfigured) {
      const msg = 'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in deployment env.';
      setCloudStatus((prev) => ({ ...prev, connected: false, lastError: msg }));
      return { ok: false, error: msg, data: null };
    }

    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
        ...options,
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          ...(options.headers || {})
        }
      });

      const rawText = await res.text();
      let parsed = null;
      if (rawText) {
        try {
          parsed = JSON.parse(rawText);
        } catch {
          parsed = rawText;
        }
      }

      if (!res.ok) {
        const errMsg =
          (parsed && typeof parsed === 'object' && (parsed.message || parsed.error || parsed.hint)) ||
          `HTTP ${res.status} ${res.statusText}`;
        setCloudStatus((prev) => ({ ...prev, connected: false, lastError: errMsg }));
        return { ok: false, error: errMsg, data: null };
      }

      return { ok: true, error: '', data: parsed };
    } catch (err) {
      const errMsg = err?.message || 'Network error connecting to Supabase.';
      setCloudStatus((prev) => ({ ...prev, connected: false, lastError: errMsg }));
      return { ok: false, error: errMsg, data: null };
    }
  };

  // Supabase REST helpers (Upsert ensures even edits/reviews on starter records persist in cloud)
  const syncAdUpsert = (ad) =>
    supabaseRequest('local_ads?on_conflict=id', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify(mapAdToDbRow(ad))
    });

  const syncAdDelete = (adId) =>
    supabaseRequest(`local_ads?id=eq.${encodeURIComponent(adId)}`, {
      method: 'DELETE'
    });

  const syncWorkerUpsert = (worker) =>
    supabaseRequest('workers?on_conflict=id', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify(mapWorkerToDbRow(worker))
    });

  const syncWorkerDelete = (workerId) =>
    supabaseRequest(`workers?id=eq.${encodeURIComponent(workerId)}`, {
      method: 'DELETE'
    });

  const syncJobUpsert = (job) =>
    supabaseRequest('hiring_posts?on_conflict=id', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify(mapJobToDbRow(job))
    });

  const syncJobDelete = (jobId) =>
    supabaseRequest(`hiring_posts?id=eq.${encodeURIComponent(jobId)}`, {
      method: 'DELETE'
    });

  const syncBookingUpsert = (booking) =>
    supabaseRequest('bookings?on_conflict=id', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify(mapBookingToDbRow(booking))
    });

  const syncBookingPatch = (bookingId, patchPayload) =>
    supabaseRequest(`bookings?id=eq.${encodeURIComponent(bookingId)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(patchPayload)
    });

  const refreshFromCloud = async (showToast = false) => {
    if (!isSupabaseConfigured) {
      setCloudStatus((prev) => ({
        ...prev,
        checking: false,
        connected: false,
        lastError: 'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in deployment env.'
      }));
      if (showToast) {
        triggerToast('Supabase keys not detected in this build.');
      }
      return;
    }

    setCloudStatus((prev) => ({ ...prev, checking: true }));

    const [adsRes, workersRes, jobsRes, bookingsRes] = await Promise.all([
      supabaseRequest('local_ads?select=*&order=created_at.desc'),
      supabaseRequest('workers?select=*&order=created_at.desc'),
      supabaseRequest('hiring_posts?select=*&order=created_at.desc'),
      supabaseRequest('bookings?select=id')
    ]);

    if (adsRes.ok && Array.isArray(adsRes.data)) {
      const validCloudAds = adsRes.data
        .map(mapDbRowToAd)
        .filter(
          (ad) =>
            hasMeaningfulWords(ad.businessName, 3) &&
            hasMeaningfulWords(ad.tagline, 4)
        );
      setLocalAds(validCloudAds);
    }

    if (workersRes.ok && Array.isArray(workersRes.data) && workersRes.data.length > 0) {
      const cloudWorkers = workersRes.data.map(mapDbRowToWorker);
      const starterWorkers = INITIAL_TECHNICIANS.map((pro, idx) =>
        normalizeDummyProStats(pro, idx)
      );
      setTechnicians(mergeCloudWithStarter(cloudWorkers, starterWorkers));
    }

    if (jobsRes.ok && Array.isArray(jobsRes.data) && jobsRes.data.length > 0) {
      const nowMs = Date.now();
      const cloudJobs = jobsRes.data
        .map(mapDbRowToJob)
        .filter((job) => !job.expiresAt || new Date(job.expiresAt).getTime() > nowMs);
      // Keep Direct Bukidnon employer posts first, followed by auto-synced online portal jobs
      const mergedJobs = mergeCloudWithStarter(cloudJobs, INITIAL_HIRING_POSTS).sort((a, b) => {
        const aExternal = Boolean(a.applyUrl && !a.contactPhone);
        const bExternal = Boolean(b.applyUrl && !b.contactPhone);
        if (aExternal === bExternal) return 0;
        return aExternal ? 1 : -1;
      });
      setHiringPosts(mergedJobs);
    }

    const errors = [adsRes, workersRes, jobsRes, bookingsRes]
      .filter((r) => !r.ok)
      .map((r) => r.error);

    const nowLabel = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    setCloudStatus({
      checking: false,
      connected: errors.length === 0,
      lastSyncedAt: nowLabel,
      lastError: errors.join(' | '),
      counts: {
        ads: adsRes.ok && Array.isArray(adsRes.data) ? adsRes.data.length : null,
        workers: workersRes.ok && Array.isArray(workersRes.data) ? workersRes.data.length : null,
        jobs: jobsRes.ok && Array.isArray(jobsRes.data) ? jobsRes.data.length : null,
        bookings: bookingsRes.ok && Array.isArray(bookingsRes.data) ? bookingsRes.data.length : null
      }
    });

    if (showToast) {
      if (errors.length === 0) {
        triggerToast('Synced live data from Supabase Cloud!');
      } else {
        triggerToast(`Cloud sync error: ${errors[0]}`);
      }
    }
  };

  const handlePushLocalToCloud = async () => {
    if (!isSupabaseConfigured) {
      triggerToast('Supabase keys are missing in this deployment.');
      return;
    }

    setPushingLocalToCloud(true);
    const customJobs = hiringPosts.filter((j) => !/^job-[123]$/.test(String(j.id)));
    const customWorkers = technicians.filter((w) => !/^tech-([1-9]|1[0-6])$/.test(String(w.id)));
    const customAds = localAds.filter((a) => a.id !== 'ad-1');

    const results = await Promise.all([
      ...customJobs.map((j) => syncJobUpsert(j)),
      ...customWorkers.map((w) => syncWorkerUpsert(w)),
      ...customAds.map((a) => syncAdUpsert(a))
    ]);

    const failed = results.find((r) => !r.ok);
    setPushingLocalToCloud(false);

    if (failed) {
      triggerToast(`Push failed: ${failed.error}`);
    } else {
      const totalPushed = customJobs.length + customWorkers.length + customAds.length;
      triggerToast(
        totalPushed > 0
          ? `Pushed ${totalPushed} local listing(s) to Supabase Cloud!`
          : 'No unpushed local listings found — refreshing cloud data.'
      );
    }
    await refreshFromCloud(false);
  };

  // Triggers the Vercel /api/sync-jobs backend route to fetch fresh Bukidnon jobs from Google Jobs
  const handleSyncExternalJobs = async () => {
    setSyncingWebJobs(true);
    try {
      const res = await fetch('/api/sync-jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': ADMIN_PIN
        }
      });
      const rawText = await res.text();
      let data = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        data = {};
      }

      if (!res.ok) {
        const detailedError =
          data.error ||
          (res.status === 404
            ? 'HTTP 404: /api/sync-jobs not found — push api/sync-jobs.js to the root api/ folder and redeploy Vercel.'
            : `HTTP ${res.status}: ${rawText.replace(/<[^>]+>/g, ' ').trim().slice(0, 140) || 'Sync function failed.'}`);
        setCloudStatus((prev) => ({ ...prev, lastError: detailedError }));
        triggerToast(detailedError);
      } else {
        setCloudStatus((prev) => ({ ...prev, lastError: '' }));
        triggerToast(
          `Synced ${data.syncedCount ?? 0} fresh Bukidnon web job(s) via ${data.provider || 'API'}!`
        );
        await refreshFromCloud(false);
      }
    } catch (err) {
      const netErr = err?.message || 'Could not reach /api/sync-jobs. Deploy api/sync-jobs.js to Vercel first.';
      setCloudStatus((prev) => ({ ...prev, lastError: netErr }));
      triggerToast(netErr);
    } finally {
      setSyncingWebJobs(false);
    }
  };

  useEffect(() => {
    refreshFromCloud(false);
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
          setSelectedJobDetail(foundJob);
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

    const isStandalone =
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
    if (isStandalone) {
      setShowInstallBanner(false);
    }

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      if (!isStandalone) {
        setShowInstallBanner(true);
      }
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

  const handleInstallApp = () => {
    setShowInstallGuide(true);
  };

  const handleBrowserPromptInstall = async () => {
    if (!deferredPrompt) return;
    try {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice && choice.outcome === 'accepted') {
        setDeferredPrompt(null);
        setShowInstallBanner(false);
        setShowInstallGuide(false);
      }
    } catch {
      triggerToast('Gamita ang browser menu (⋮) → Install App.');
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

  const handleSubmitProfileReview = async (e) => {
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

    const updatedReviews = [newReview, ...(profileTech.reviews || [])];
    const newCount = (profileTech.jobsCompleted || 0) + 1;
    const avgRating = Number(
      (
        updatedReviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0) /
        updatedReviews.length
      ).toFixed(1)
    );

    const updatedTech = {
      ...profileTech,
      reviews: updatedReviews,
      jobsCompleted: newCount,
      rating: avgRating
    };

    setTechnicians((prev) =>
      prev.map((tech) => (tech.id === profileTech.id ? updatedTech : tech))
    );

    setReviewPage(1);
    setShowProfileReviewForm(false);
    setProfileReviewForm({ author: currentUser?.name || '', rating: 5, comment: '' });

    const syncRes = await syncWorkerUpsert(updatedTech);
    if (syncRes.ok) {
      triggerToast(`Salamat! Na-post na sa Cloud imong review para kang ${profileTech.displayName}.`);
    } else {
      triggerToast(`Review saved locally — Cloud sync error: ${syncRes.error}`);
    }
  };

  const handleSubmitBooking = async (e) => {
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
      date: bookingDateLabels[bookingForm.date] || bookingForm.date,
      timeSlot: bookingTimeLabels[bookingForm.timeSlot] || bookingForm.timeSlot,
      paymentMethod: bookingPaymentLabels[bookingForm.paymentMethod] || bookingForm.paymentMethod,
      status: 'Confirmed',
      reviewed: false
    };

    setBookings((prev) => [newBooking, ...prev]);
    const targetName = bookingTech.displayName;
    setBookingTech(null);
    setActiveTab('bookings');

    const syncRes = await syncBookingUpsert(newBooking);
    if (syncRes.ok) {
      triggerToast(`Na-book na si ${targetName} (Synced to Cloud)!`);
    } else {
      triggerToast(`Booked locally — Cloud sync error: ${syncRes.error}`);
    }
  };

  const handleCompleteBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'Completed' } : b))
    );
    syncBookingPatch(bookingId, { status: 'Completed' });
    triggerToast('Markahan nga Completed — pwede na ka mu-rate!');
  };

  const handleSubmitReview = async (e, booking) => {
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

    const targetTech = technicians.find((tItem) => tItem.id === booking.techId);
    let updatedTech = null;
    if (targetTech) {
      const updatedReviews = [revItem, ...(targetTech.reviews || [])];
      const nextJobs = (targetTech.jobsCompleted || 0) + 1;
      const avgRating = Number(
        (
          updatedReviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0) /
          updatedReviews.length
        ).toFixed(1)
      );

      updatedTech = {
        ...targetTech,
        reviews: updatedReviews,
        jobsCompleted: nextJobs,
        rating: avgRating
      };

      setTechnicians((prev) =>
        prev.map((tech) => (tech.id === booking.techId ? updatedTech : tech))
      );
    }

    setBookings((prev) =>
      prev.map((b) => (b.id === booking.id ? { ...b, reviewed: true } : b))
    );
    setReviewBookingId(null);
    setReviewForm({ rating: 5, comment: '' });

    syncBookingPatch(booking.id, { reviewed: true });
    if (updatedTech) {
      const syncRes = await syncWorkerUpsert(updatedTech);
      if (!syncRes.ok) {
        triggerToast(`Review saved locally — Cloud error: ${syncRes.error}`);
        return;
      }
    }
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
    if (
      !hasMeaningfulWords(adForm.businessName, 3) ||
      !hasMeaningfulWords(adForm.tagline, 4)
    ) {
      triggerToast('Palihug isulat ang tinuod nga pangalan sa negosyo ug promo details.');
      return;
    }
    if (!isValidPhPhone(adForm.contact)) {
      triggerToast('Palihug ilagay ang sakto nga 11-digit PH mobile number (e.g., 0917-xxx-xxxx).');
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
      approved: false,
      mapUrl: (adForm.mapUrl || '').trim()
    };

    setLocalAds((prev) => [newAd, ...prev]);

    setAdForm({
      businessName: '',
      categoryLabel: 'Retail & General Store',
      customCategory: '',
      tagline: '',
      towns: 'Quezon & Maramag',
      promoCode: '',
      contact: '',
      planTier: '₱150 / 2 Weeks',
      paymentRef: '',
      mapUrl: ''
    });
    setShowAdModal(false);

    const syncRes = await syncAdUpsert(newAd);
    if (syncRes.ok) {
      triggerToast('Na-save sa Cloud! I-verify sa TrabahoNow ang GCash Ref # para ma-publish.');
      refreshFromCloud(false);
    } else {
      triggerToast(`Ad saved locally only — Cloud sync error: ${syncRes.error}`);
    }
  };

  const handleToggleAdApproval = async (adId) => {
    const existing = localAds.find((ad) => ad.id === adId);
    if (!existing) return;
    const updatedAd = { ...existing, approved: !existing.approved };
    setLocalAds((prev) => prev.map((ad) => (ad.id === adId ? updatedAd : ad)));
    const syncRes = await syncAdUpsert(updatedAd);
    if (!syncRes.ok) {
      triggerToast(`Updated locally — Cloud error: ${syncRes.error}`);
    }
  };

  const handleDeleteAd = async (adId) => {
    setLocalAds((prev) => prev.filter((ad) => ad.id !== adId));
    const syncRes = await syncAdDelete(adId);
    if (syncRes.ok) {
      triggerToast('Na-delete na ang ad sa Cloud.');
    } else {
      triggerToast(`Deleted locally — Cloud error: ${syncRes.error}`);
    }
  };

  const handleSaveEditedAd = async (e) => {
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
      planTier: editingAdminAd.planTier.trim() || '₱150 / 2 Weeks',
      paymentRef: editingAdminAd.paymentRef.trim(),
      mapUrl: (editingAdminAd.mapUrl || '').trim()
    };

    setLocalAds((prev) => prev.map((ad) => (ad.id === updatedAd.id ? updatedAd : ad)));
    setEditingAdminAd(null);

    const syncRes = await syncAdUpsert(updatedAd);
    if (syncRes.ok) {
      triggerToast('Na-update na sa Cloud ang Business Ad!');
    } else {
      triggerToast(`Updated locally — Cloud error: ${syncRes.error}`);
    }
  };

  const handleDeleteJobPost = async (jobId) => {
    if (!adminUnlocked) {
      triggerToast('Admin access required to delete a job posting.');
      return;
    }
    setHiringPosts((prev) => prev.filter((job) => job.id !== jobId));
    const syncRes = await syncJobDelete(jobId);
    if (syncRes.ok) {
      triggerToast('Na-delete na sa Cloud ang job posting.');
    } else {
      triggerToast(`Deleted locally — Cloud error: ${syncRes.error}`);
    }
  };

  const handleSaveEditedJob = async (e) => {
    e.preventDefault();
    if (!editingJob) return;
    if (!canManageJob(editingJob)) {
      triggerToast('Only the job poster or Admin can edit this job posting.');
      setEditingJob(null);
      return;
    }
    const cleanPhone = (editingJob.contactPhone || '').trim();
    const cleanApplyUrl = (editingJob.applyUrl || '').trim();
    if (
      !editingJob.title.trim() ||
      !editingJob.companyName.trim() ||
      (!cleanPhone && !cleanApplyUrl)
    ) {
      triggerToast('Palihug pun-i ang job title, employer, ug contact # o Apply URL.');
      return;
    }
    if (
      !hasMeaningfulWords(editingJob.title, 3) ||
      !hasMeaningfulWords(editingJob.companyName, 3)
    ) {
      triggerToast('Palihug isulat ang tinuod nga job title ug employer name.');
      return;
    }
    if (containsBadWords(editingJob.title, editingJob.companyName, editingJob.description)) {
      triggerToast('Palihug gamita ang limpyo ug matinahuron nga pulong.');
      return;
    }
    if (cleanPhone && !isValidPhPhone(cleanPhone)) {
      triggerToast('Palihug ilagay ang sakto nga 11-digit PH mobile number.');
      return;
    }
    if (cleanApplyUrl && !/^https?:\/\//i.test(cleanApplyUrl)) {
      triggerToast('Apply URL must start with https:// or http://');
      return;
    }

    const updatedJob = {
      ...editingJob,
      title: editingJob.title.trim(),
      companyName: editingJob.companyName.trim(),
      description: (editingJob.description || '').trim(),
      payRate: (editingJob.payRate || '').trim() || 'See job details',
      barangay: editingJob.barangay.trim() || 'Poblacion',
      contactPhone: cleanPhone,
      applyUrl: cleanApplyUrl,
      sourceName: (editingJob.sourceName || '').trim() || (cleanApplyUrl && !cleanPhone ? 'Online Portal' : 'Direct Employer'),
      mapUrl: (editingJob.mapUrl || '').trim()
    };

    setHiringPosts((prev) => prev.map((job) => (job.id === updatedJob.id ? updatedJob : job)));
    setEditingJob(null);

    const syncRes = await syncJobUpsert(updatedJob);
    if (syncRes.ok) {
      triggerToast('Na-update na sa Cloud ang Job Posting!');
    } else {
      triggerToast(`Updated locally — Cloud error: ${syncRes.error}`);
    }
  };

  const handleDeleteTechnician = async (techId) => {
    if (!adminUnlocked) {
      triggerToast('Admin access required to delete a worker profile.');
      return;
    }
    setTechnicians((prev) => prev.filter((tech) => tech.id !== techId));
    if (profileTechId === techId) setProfileTechId(null);
    const syncRes = await syncWorkerDelete(techId);
    if (syncRes.ok) {
      triggerToast('Na-delete na sa Cloud ang worker profile / user.');
    } else {
      triggerToast(`Deleted locally — Cloud error: ${syncRes.error}`);
    }
  };

  const handleSaveEditedPro = async (e) => {
    e.preventDefault();
    if (!editingPro) return;
    if (!canManagePro(editingPro)) {
      triggerToast('Only the profile owner or Admin can edit this worker profile.');
      setEditingPro(null);
      return;
    }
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
      bio: editingPro.bio.trim(),
      mapUrl: (editingPro.mapUrl || '').trim()
    };

    setTechnicians((prev) => prev.map((tech) => (tech.id === updatedPro.id ? updatedPro : tech)));
    setEditingPro(null);

    const syncRes = await syncWorkerUpsert(updatedPro);
    if (syncRes.ok) {
      triggerToast(`Na-update na sa Cloud ang profile ni ${cleanName}!`);
    } else {
      triggerToast(`Updated locally — Cloud error: ${syncRes.error}`);
    }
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

  const handleRegisterPro = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      setAuthError('');
      setAuthStep('choose');
      setAuthMode('signup');
      setShowAuthModal(true);
      triggerToast('Please sign in or create an account first to build your profile.');
      return;
    }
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
      reviews: [],
      ownerEmail: (currentUser?.email || '').trim().toLowerCase(),
      mapUrl: (proForm.mapUrl || '').trim()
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
      availableToday: true,
      mapUrl: ''
    });
    setShowAddAnotherProfile(false);

    const syncRes = await syncWorkerUpsert(newPro);
    if (syncRes.ok) {
      triggerToast(`Na-publish na sa Live Cloud imong Worker Profile, ${cleanName}!`);
      refreshFromCloud(false);
    } else {
      triggerToast(`Saved locally only — Cloud sync error: ${syncRes.error}`);
    }
  };

  const handleToggleProAvailability = async (techId) => {
    const targetTech = technicians.find((tItem) => tItem.id === techId);
    if (!targetTech || !canManagePro(targetTech)) {
      triggerToast('Sign in as the profile owner or Admin to update availability.');
      return;
    }
    const updatedTech = { ...targetTech, availableToday: !targetTech.availableToday };
    setTechnicians((prev) => prev.map((tech) => (tech.id === techId ? updatedTech : tech)));
    const syncRes = await syncWorkerUpsert(updatedTech);
    if (syncRes.ok) {
      triggerToast('Na-update na sa Cloud ang availability status!');
    } else {
      triggerToast(`Updated locally — Cloud error: ${syncRes.error}`);
    }
  };

  const handlePublishJobPost = async (e) => {
    e.preventDefault();
    const cleanPhone = (jobForm.contactPhone || '').trim();
    const cleanApplyUrl = (jobForm.applyUrl || '').trim();
    if (
      !jobForm.title.trim() ||
      !jobForm.companyName.trim() ||
      (!cleanPhone && !cleanApplyUrl)
    ) {
      triggerToast('Palihug pun-i ang job title, employer, ug contact # o online Apply URL.');
      return;
    }
    if (
      containsBadWords(
        jobForm.title,
        jobForm.companyName,
        jobForm.description,
        jobForm.payRate,
        jobForm.barangay
      )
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
    if (jobForm.payRate.trim() && !/\d/.test(jobForm.payRate) && !cleanApplyUrl) {
      triggerToast('Palihug ilagay ang klaro nga rate o sweldo (pananglitan: ₱450 / adlaw).');
      return;
    }
    if (cleanPhone && !isValidPhPhone(cleanPhone)) {
      triggerToast('Palihug ilagay ang sakto nga 11-digit PH mobile number (e.g., 0917-xxx-xxxx).');
      return;
    }
    if (cleanApplyUrl && !/^https?:\/\//i.test(cleanApplyUrl)) {
      triggerToast('Online Apply URL must start with https:// or http://');
      return;
    }

    const newJob = {
      id: `job-${Date.now()}`,
      jobType: jobForm.jobType,
      title: jobForm.title.trim(),
      companyName: jobForm.companyName.trim(),
      description: jobForm.description.trim(),
      payRate: jobForm.payRate.trim() || 'See job details',
      barangay: jobForm.barangay.trim() || 'Poblacion',
      municipality: jobForm.municipality,
      contactPhone: cleanPhone,
      applyUrl: cleanApplyUrl,
      sourceName: cleanApplyUrl && !cleanPhone ? 'Online Portal' : 'Direct Employer',
      expiresAt: null,
      ownerEmail: (currentUser?.email || '').trim().toLowerCase(),
      mapUrl: (jobForm.mapUrl || '').trim()
    };

    setHiringPosts((prev) => [newJob, ...prev]);
    setJobForm({
      jobType: 'Full-Time',
      title: '',
      companyName: '',
      description: '',
      payRate: '',
      barangay: '',
      municipality: 'Quezon',
      contactPhone: '',
      applyUrl: '',
      sourceName: 'Direct Employer',
      mapUrl: ''
    });
    setShowPostJobModal(false);
    setActiveTab('jobs');

    const syncRes = await syncJobUpsert(newJob);
    if (syncRes.ok) {
      triggerToast('Na-post na sa Live Cloud & Apply a Job list!');
      refreshFromCloud(false);
    } else {
      triggerToast(`Saved locally only — Cloud sync error: ${syncRes.error}`);
    }
  };

  const handleDownloadShortBondFlyer = () => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 1550;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        triggerToast('Gamita ang Print Flyer button aron ma-save as PDF/PNG.');
        return;
      }

      // Background
      ctx.fillStyle = '#FFFDF7';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Outer Border
      ctx.strokeStyle = '#064e3b';
      ctx.lineWidth = 10;
      ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

      // Header Banner
      ctx.fillStyle = '#022c22';
      ctx.fillRect(48, 48, canvas.width - 96, 230);

      // Gold Accent Bar
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(48, 266, canvas.width - 96, 12);

      // Brand Title
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 72px sans-serif';
      ctx.fillText('Trabaho', 92, 155);
      ctx.fillStyle = '#fbbf24';
      ctx.fillText('Now', 392, 155);

      ctx.fillStyle = '#a7f3d0';
      ctx.font = '800 28px sans-serif';
      ctx.fillText('BUKIDNON MICRO-JOBS & LOCAL PROS DIRECTORY', 92, 205);
      ctx.font = '600 24px sans-serif';
      ctx.fillText('Paspas • Kasaligan • Duol sa Imong Barangay sa Bukidnon', 92, 242);

      // Main Headline
      ctx.fillStyle = '#064e3b';
      ctx.font = '900 44px sans-serif';
      ctx.fillText('NANGITA OG TRABAHO O TRABAHANTE?', 92, 355);

      ctx.fillStyle = '#334155';
      ctx.font = '600 26px sans-serif';
      ctx.fillText(
        'Aircon • Electrical & Solar • Plumbing • Auto/Motor • Welding • Appliances',
        92,
        402
      );

      // Customer & Worker Bullet Boxes
      ctx.fillStyle = '#ecfdf5';
      ctx.fillRect(92, 445, 580, 360);
      ctx.strokeStyle = '#6ee7b7';
      ctx.lineWidth = 3;
      ctx.strokeRect(92, 445, 580, 360);

      ctx.fillStyle = '#064e3b';
      ctx.font = '900 28px sans-serif';
      ctx.fillText('PARA SA MGA KUSTOMER:', 118, 495);
      ctx.fillStyle = '#1e293b';
      ctx.font = '600 24px sans-serif';
      ctx.fillText('✓ Pangita og duol nga Pro sa inyong lungsod', 118, 545);
      ctx.fillText('✓ Klaro nga starting rate & Verified ID', 118, 592);
      ctx.fillText('✓ Book online o direkta Call / SMS', 118, 639);
      ctx.fillText('✓ 100% LIBRE — walay booking fee', 118, 686);

      ctx.fillStyle = '#fffbeb';
      ctx.fillRect(92, 835, 580, 340);
      ctx.strokeStyle = '#fcd34d';
      ctx.strokeRect(92, 835, 580, 340);

      ctx.fillStyle = '#78350f';
      ctx.font = '900 28px sans-serif';
      ctx.fillText('PARA SA PROS & NEGOSYO:', 118, 885);
      ctx.fillStyle = '#1e293b';
      ctx.font = '600 24px sans-serif';
      ctx.fillText('✓ I-lista imong serbisyo sulod sa 2 minutos', 118, 935);
      ctx.fillText('✓ Makit-an sa Quezon, Maramag, Valencia', 118, 982);
      ctx.fillText('  & tibuok Bukidnon', 118, 1018);
      ctx.fillText('✓ I-promote imong tindahan o promo', 118, 1068);

      // Right QR Box
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(705, 445, 405, 730);
      ctx.strokeStyle = '#064e3b';
      ctx.lineWidth = 4;
      ctx.strokeRect(705, 445, 405, 730);

      ctx.fillStyle = '#064e3b';
      ctx.font = '900 28px sans-serif';
      ctx.fillText('I-SCAN DIRI', 822, 502);

      const qrImg = new Image();
      qrImg.crossOrigin = 'anonymous';
      qrImg.onload = () => {
        ctx.drawImage(qrImg, 742, 530, 330, 330);
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 24px sans-serif';
        ctx.fillText('Gamita ang Phone Camera', 758, 910);

        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(735, 945, 345, 64);
        ctx.fillStyle = '#022c22';
        ctx.font = '900 28px sans-serif';
        ctx.fillText('trabaho-now.online', 775, 987);

        ctx.fillStyle = '#475569';
        ctx.font = '600 20px sans-serif';
        ctx.fillText('Pwede ma-install sa Android & iPhone', 742, 1055);

        // Footer Bar
        ctx.fillStyle = '#022c22';
        ctx.fillRect(48, 1230, canvas.width - 96, 248);
        ctx.fillStyle = '#fbbf24';
        ctx.font = '900 30px sans-serif';
        ctx.fillText(
          'SHORT BOND PAPER (8.5" × 11") • IPAPILIT SA BARANGAY & TINDAHAN',
          105,
          1305
        );
        ctx.fillStyle = '#d1fae5';
        ctx.font = '600 24px sans-serif';
        ctx.fillText(
          'Available sa: Bisaya • Ilonggo • Maranaw • Tagalog • English',
          105,
          1360
        );
        ctx.fillText(
          `Business Ads & Inquiries: ${OWNER_GCASH_NUMBER} (GCash)`,
          105,
          1410
        );

        const dataUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = 'TrabahoNow-Bukidnon-ShortBond-Flyer.png';
        link.href = dataUrl;
        link.click();
        triggerToast('Na-download na ang Short Bond Flyer (PNG)!');
      };
      qrImg.onerror = () => {
        triggerToast('Gamita ang Print Flyer button aron ma-print o ma-save.');
      };
      qrImg.src = QR_IMAGE_URL;
    } catch {
      triggerToast('Gamita ang Print Flyer button aron ma-print o ma-save.');
    }
  };

  const buildSmsMessage = (tech) =>
    `${t.smsGreeting} ${tech.displayName}, ${t.smsBodyMid} ${tech.category} ${t.smsBodyEnd} ${tech.baseMunicipality}.`;

  const handleCopySms = (tech) => {
    const smsText = buildSmsMessage(tech);
    copyTextToClipboard(smsText);
    setCopiedSms(true);
    triggerToast(language === 'english' ? 'SMS template copied!' : 'Na-copy na ang SMS template!');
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
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-emerald-900">
            {ad.towns} • Contact: {ad.contact}
          </span>
          {buildDirectionsUrl(ad.mapUrl) && (
            <a
              href={buildDirectionsUrl(ad.mapUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-[11px]"
            >
              <Navigation className="w-3 h-3 text-amber-300" />
              <span>{t.directionsBtn}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-slate-900 flex flex-col">
      <style>{`
        .trabahonow-scalable-content {
          font-size: calc(1rem * var(--content-scale, 1));
        }
        .trabahonow-scalable-content .text-\\[10px\\] {
          font-size: calc(10px * var(--content-scale, 1)) !important;
          line-height: 1.35 !important;
        }
        .trabahonow-scalable-content .text-\\[11px\\] {
          font-size: calc(11px * var(--content-scale, 1)) !important;
          line-height: 1.4 !important;
        }
        .trabahonow-scalable-content .text-xs {
          font-size: calc(0.75rem * var(--content-scale, 1)) !important;
          line-height: 1.45 !important;
        }
        .trabahonow-scalable-content .text-sm {
          font-size: calc(0.875rem * var(--content-scale, 1)) !important;
          line-height: 1.45 !important;
        }
        .trabahonow-scalable-content .text-base {
          font-size: calc(1rem * var(--content-scale, 1)) !important;
          line-height: 1.5 !important;
        }
        .trabahonow-scalable-content .text-lg {
          font-size: calc(1.125rem * var(--content-scale, 1)) !important;
          line-height: 1.45 !important;
        }
        @page {
          size: letter portrait;
          margin: 0.35in;
        }
        @media print {
          body * { visibility: hidden; }
          #short-bond-flyer-print, #short-bond-flyer-print * { visibility: visible; }
          #short-bond-flyer-print {
            position: fixed;
            inset: 0;
            width: 7.8in;
            margin: 0 auto;
            background: #FFFDF7 !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>

      <div className="w-full min-h-screen bg-stone-50 flex flex-col relative pb-20 lg:pb-0">
        {/* Toast Banner */}
        {toastMessage && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-950 text-white px-4 py-2.5 rounded-full shadow-xl border border-emerald-700/70 flex items-center gap-2 text-xs font-semibold max-w-[92vw]">
            <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </div>
        )}

        {/* ====================================================================
            TOP HEADER (RESPONSIVE DESKTOP + MOBILE)
           ==================================================================== */}
        <header className="bg-emerald-950 text-white sticky top-0 z-30 shadow-md border-b border-emerald-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
            {/* Brand */}
            <button
              type="button"
              onClick={() => {
                setActiveTab('directory');
                setShowMobileMenu(false);
              }}
              className="flex items-center gap-2 text-left cursor-pointer min-w-0"
            >
              <TrabahoNowLogo className="w-9 h-9 sm:w-10 sm:h-10 shrink-0" />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-base sm:text-lg tracking-tight leading-none">
                    Trabaho<span className="text-amber-400">Now</span>
                  </span>
                  <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">
                    Bukidnon
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wide text-emerald-200 leading-tight truncate mt-0.5">
                  {t.subtitle}
                </p>
              </div>
            </button>

            {/* Desktop Navigation Pills */}
            <nav className="hidden lg:flex items-center bg-emerald-900/75 border border-emerald-800/80 rounded-full p-1 gap-1">
              {navItems.map((item) => {
                const IconComp = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`relative flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                      active
                        ? 'bg-amber-400 text-emerald-950 shadow-xs'
                        : 'text-emerald-100 hover:bg-emerald-800/70'
                    }`}
                  >
                    <IconComp className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                    {item.badge > 0 && (
                      <span
                        className={`text-[10px] font-black px-1.5 py-0.2 rounded-full ${
                          active
                            ? 'bg-emerald-950 text-amber-300'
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

            {/* Right Controls: Login/Join + Mobile Burger Menu (QR moved beside -A/+A on mobile) */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {currentUser ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Sign out"
                  className="inline-flex items-center gap-1.5 bg-emerald-900 hover:bg-emerald-800 border border-emerald-700/80 text-emerald-100 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer"
                >
                  <User className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="max-w-[78px] sm:max-w-[130px] truncate">
                    {currentUser.name}
                  </span>
                  <LogOut className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setAuthError('');
                    setAuthStep('choose');
                    setAuthMode('login');
                    setShowAuthModal(true);
                  }}
                  className="inline-flex items-center gap-1.5 bg-emerald-900 hover:bg-emerald-800 border border-emerald-700/80 text-emerald-100 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-extrabold cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{t.login}</span>
                </button>
              )}

              {/* Desktop QR Code Button */}
              <button
                type="button"
                onClick={() => setShowQrModal(true)}
                title="Share QR & Short Bond Flyer"
                className="hidden lg:inline-flex p-2 bg-emerald-900 hover:bg-emerald-800 border border-emerald-700/80 text-amber-400 rounded-full cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
              </button>

              {/* Mobile Burger Menu Button */}
              <button
                type="button"
                onClick={() => setShowMobileMenu((prev) => !prev)}
                aria-label={showMobileMenu ? 'Close menu' : 'Open menu'}
                aria-expanded={showMobileMenu}
                className="lg:hidden inline-flex items-center justify-center p-2 bg-emerald-900 hover:bg-emerald-800 border border-emerald-700/80 text-amber-300 rounded-full cursor-pointer"
              >
                {showMobileMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Slide-Down Burger Menu Drawer */}
          {showMobileMenu && (
            <div className="lg:hidden bg-emerald-950 border-t border-emerald-800 px-4 py-3 space-y-2.5 shadow-2xl">
              <div className="grid grid-cols-1 gap-1.5">
                {navItems.map((item) => {
                  const IconComp = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setShowMobileMenu(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-extrabold transition-colors cursor-pointer ${
                        active
                          ? 'bg-amber-400 text-emerald-950'
                          : 'bg-emerald-900/70 hover:bg-emerald-900 text-emerald-100'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <IconComp className="w-4 h-4" />
                        <span>{item.label}</span>
                      </span>
                      {item.badge > 0 && (
                        <span
                          className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                            active
                              ? 'bg-emerald-950 text-amber-300'
                              : 'bg-amber-400 text-emerald-950'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-emerald-800/80 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowMobileMenu(false);
                    setShowAdModal(true);
                  }}
                  className="py-2 px-3 bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 text-amber-300 font-extrabold text-[11px] rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>{t.postBusinessAd}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowMobileMenu(false);
                    handleInstallApp();
                  }}
                  className="py-2 px-3 bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 text-emerald-100 font-extrabold text-[11px] rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" />
                  <span>Install / APK</span>
                </button>
              </div>
            </div>
          )}

          {/* Language Bar + Content Font Size Controls (-A / +A) + Mobile QR Button */}
          <div className="bg-emerald-900/90 border-t border-emerald-800/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <label
                  htmlFor="language-select"
                  className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-200 shrink-0"
                >
                  <Globe className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t.langLabel}</span>
                </label>
                <div className="relative">
                  <select
                    id="language-select"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    aria-label="Select Language"
                    className="appearance-none bg-emerald-950/85 hover:bg-emerald-950 text-amber-300 border border-emerald-700/80 rounded-full pl-3 pr-7 py-1 text-[11px] font-extrabold focus:outline-none focus:ring-2 focus:ring-amber-400/50 cursor-pointer transition-colors"
                  >
                    <option value="bisaya" className="bg-emerald-950 text-white">
                      Bisaya
                    </option>
                    <option value="ilonggo" className="bg-emerald-950 text-white">
                      Ilonggo
                    </option>
                    <option value="maranao" className="bg-emerald-950 text-white">
                      Maranaw
                    </option>
                    <option value="tagalog" className="bg-emerald-950 text-white">
                      Tagalog
                    </option>
                    <option value="english" className="bg-emerald-950 text-white">
                      English
                    </option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-amber-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <div
                  className="flex items-center gap-1 bg-emerald-950/65 border border-emerald-800 rounded-full px-1.5 py-0.5 shrink-0"
                  aria-label="Adjust content font size"
                >
                  <button
                    type="button"
                    onClick={handleDecreaseFontSize}
                    disabled={currentFontStepIndex <= 0}
                    title="Decrease content font size"
                    className="px-2 py-0.5 rounded-full text-[11px] font-black text-emerald-100 hover:bg-emerald-800 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    -A
                  </button>
                  <button
                    type="button"
                    onClick={handleResetFontSize}
                    title="Reset content font size to 100%"
                    className="px-1.5 py-0.5 text-[10px] font-extrabold text-amber-300 hover:text-amber-200 cursor-pointer"
                  >
                    {Math.round(contentFontScale * 100)}%
                  </button>
                  <button
                    type="button"
                    onClick={handleIncreaseFontSize}
                    disabled={currentFontStepIndex >= FONT_SCALE_STEPS.length - 1}
                    title="Increase content font size"
                    className="px-2 py-0.5 rounded-full text-[11px] font-black text-emerald-100 hover:bg-emerald-800 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    +A
                  </button>
                </div>

                {/* Mobile QR Code Button Beside Font Size Controls */}
                <button
                  type="button"
                  onClick={() => setShowQrModal(true)}
                  title="Share QR & Short Bond Flyer"
                  aria-label="Share QR & Short Bond Flyer"
                  className="lg:hidden inline-flex items-center justify-center p-1.5 bg-emerald-950/85 hover:bg-emerald-950 border border-emerald-700/80 text-amber-400 rounded-full cursor-pointer"
                >
                  <QrCode className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* ====================================================================
            INSTALL APP / ANDROID APK BANNER
           ==================================================================== */}
        {showInstallBanner && (
          <div className="bg-amber-400 text-emerald-950 border-b border-amber-500/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-extrabold min-w-0">
                <Download className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  {language === 'english'
                    ? 'Install the TrabahoNow App (Android APK or Home Screen) for faster access!'
                    : 'I-install ang TrabahoNow App (Android APK o Home Screen) para mas paspas ablihan!'}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleInstallApp}
                  className="bg-emerald-950 hover:bg-emerald-900 text-white text-[11px] font-extrabold px-3 py-1 rounded-lg cursor-pointer"
                >
                  Install / APK
                </button>
                <button
                  type="button"
                  onClick={() => setShowInstallBanner(false)}
                  aria-label="Dismiss install banner"
                  className="text-emerald-950/70 hover:text-emerald-950 p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MAIN CONTENT CONTAINER
           ==================================================================== */}
        <main
          style={{ '--content-scale': contentFontScale }}
          className="trabahonow-scalable-content flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 space-y-5"
        >
          {/* ==================================================================
              TAB 1: MICRO-JOBS / LOCAL PROS DIRECTORY
             ================================================================== */}
          {activeTab === 'directory' && (
            <>
              {/* Search & Filter Panel */}
              <section className="bg-white rounded-3xl border border-stone-200/90 shadow-xs p-4 space-y-3">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <div className="relative flex-1">
                    <MapPin className="w-4 h-4 text-emerald-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      value={selectedMunicipality}
                      onChange={(e) => setSelectedMunicipality(e.target.value)}
                      className="w-full pl-9 pr-8 py-2.5 bg-stone-50 border border-stone-200 rounded-2xl text-xs font-extrabold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 cursor-pointer"
                    >
                      {BUKIDNON_MUNICIPALITIES.map((town) => (
                        <option key={town} value={town}>
                          {town === 'All Bukidnon' ? t.allLgus : town}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setVerifiedOnly((prev) => !prev)}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl border text-xs font-extrabold transition-all cursor-pointer shrink-0 ${
                      verifiedOnly
                        ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs'
                        : 'bg-white text-slate-700 border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    <ShieldCheck
                      className={`w-4 h-4 ${verifiedOnly ? 'text-amber-300' : 'text-amber-500'}`}
                    />
                    <span>{t.verifiedId}</span>
                  </button>
                </div>

                {/* Search Input */}
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full pl-10 pr-9 py-2.5 bg-stone-50 border border-stone-200 rounded-2xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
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

                {/* Mobile Category Dropdown */}
                <div className="relative sm:hidden">
                  <Wrench className="w-4 h-4 text-emerald-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    aria-label={t.allTrades}
                    className="w-full appearance-none pl-9 pr-9 py-2.5 bg-stone-50 border border-stone-200 rounded-2xl text-xs font-extrabold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 cursor-pointer"
                  >
                    {SERVICE_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.id === 'All Trades' ? t.allTrades : cat.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                {/* Desktop & Tablet Category Filter Pills */}
                <div className="hidden sm:flex items-center gap-2 overflow-x-auto pb-0.5">
                  {SERVICE_CATEGORIES.map((cat) => {
                    const IconComp = cat.icon;
                    const active = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                          active
                            ? 'bg-emerald-900 text-white shadow-xs'
                            : 'bg-stone-100 text-slate-700 hover:bg-stone-200/80'
                        }`}
                      >
                        <IconComp
                          className={`w-3.5 h-3.5 ${active ? 'text-amber-400' : 'text-slate-500'}`}
                        />
                        <span>{cat.id === 'All Trades' ? t.allTrades : cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Mobile-Only Local Partners Carousel */}
              <section
                className="lg:hidden bg-white rounded-3xl border border-stone-200 p-4 space-y-3"
                onTouchStart={(e) => {
                  adTouchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (adTouchStartX.current === null || carouselAds.length <= 1) return;
                  const diff = (e.changedTouches[0]?.clientX ?? 0) - adTouchStartX.current;
                  if (Math.abs(diff) > 40) {
                    setActiveAdIndex((prev) =>
                      diff < 0
                        ? (prev + 1) % carouselAds.length
                        : (prev - 1 + carouselAds.length) % carouselAds.length
                    );
                  }
                  adTouchStartX.current = null;
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-emerald-900">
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
                        className="w-7 h-7 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-slate-700 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveAdIndex((prev) => (prev + 1) % carouselAds.length)
                        }
                        className="w-7 h-7 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-slate-700 cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {activeCarouselAd ? (
                  renderAdCard(activeCarouselAd)
                ) : (
                  <div className="bg-amber-50/70 border border-dashed border-amber-300 rounded-2xl p-3.5 text-center space-y-1">
                    <p className="font-extrabold text-xs text-emerald-950">
                      {t.emptyAdTitle}
                    </p>
                    <p className="text-[11px] text-slate-600">
                      {t.emptyAdDesc}
                    </p>
                  </div>
                )}

                {carouselAds.length > 1 && (
                  <div className="flex items-center justify-center gap-1.5">
                    {carouselAds.map((ad, idx) => (
                      <button
                        key={ad.id}
                        type="button"
                        aria-label={`Show ad ${idx + 1}`}
                        onClick={() => setActiveAdIndex(idx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === activeAdIndex % carouselAds.length
                            ? 'w-6 bg-emerald-800'
                            : 'w-2 bg-stone-300'
                        }`}
                      />
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setShowAdModal(true)}
                  className="w-full py-2 bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 text-emerald-900 font-extrabold text-xs rounded-xl transition-colors cursor-pointer"
                >
                  {t.postBusinessAd}
                </button>
              </section>

              {/* Main 2-Column Layout: Pro Cards + Desktop Sidebar */}
              <div className="flex flex-col lg:flex-row items-start gap-6">
                {/* Left: Directory Grid */}
                <div className="flex-1 w-full space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-extrabold text-slate-800">
                      {t.showingProsPrefix}{' '}
                      <span className="text-emerald-800">{filteredTechnicians.length}</span>{' '}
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
                        className="text-xs font-extrabold text-emerald-800 hover:underline cursor-pointer"
                      >
                        {t.resetFilters}
                      </button>
                    )}
                  </div>

                  {filteredTechnicians.length === 0 ? (
                    <div className="bg-white rounded-3xl border border-stone-200 p-8 text-center space-y-2">
                      <p className="font-extrabold text-sm text-slate-800">
                        Walay nakit-an nga Pro sa imong filter.
                      </p>
                      <p className="text-xs text-slate-500">
                        Sulayi pag-usab sa laing lungsod o i-click ang Reset filters.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredTechnicians.map((tech) => {
                        const reviewCount = Array.isArray(tech.reviews) ? tech.reviews.length : 0;
                        const topReview = reviewCount > 0 ? tech.reviews[0] : null;
                        return (
                          <article
                            key={tech.id}
                            className="bg-white rounded-3xl border border-stone-200/90 p-4 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-3.5"
                          >
                            <div className="space-y-3">
                              {/* Top Row */}
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-start gap-3 min-w-0">
                                  <button
                                    type="button"
                                    onClick={() => openProfileModal(tech.id)}
                                    className="cursor-pointer shrink-0"
                                  >
                                    <TechAvatar tech={tech} sizeClass="w-12 h-12 text-sm" />
                                  </button>
                                  <div className="min-w-0">
                                    <button
                                      type="button"
                                      onClick={() => openProfileModal(tech.id)}
                                      className="font-extrabold text-sm text-slate-900 hover:text-emerald-800 text-left truncate block max-w-full cursor-pointer"
                                    >
                                      {tech.displayName}
                                    </button>
                                    <p className="text-xs font-bold text-emerald-800">
                                      {tech.category}
                                    </p>
                                    <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-[11px] text-slate-600 mt-0.5">
                                      <span className="inline-flex items-center gap-0.5 font-extrabold text-amber-600">
                                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                        {tech.rating}
                                      </span>
                                      <span>•</span>
                                      <span className="font-semibold">
                                        {tech.jobsCompleted} jobs
                                      </span>
                                      <span>•</span>
                                      <button
                                        type="button"
                                        onClick={() => openProfileModal(tech.id)}
                                        className="font-bold text-emerald-800 underline underline-offset-2 cursor-pointer"
                                      >
                                        {reviewCount} {reviewCount === 1 ? 'Review' : 'Reviews'}
                                      </button>
                                    </div>
                                  </div>
                                </div>

                                <span
                                  className={`shrink-0 text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${
                                    tech.availableToday
                                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                      : 'bg-stone-100 text-slate-600 border-stone-200'
                                  }`}
                                >
                                  {tech.availableToday ? `● ${t.availableNow}` : t.busy}
                                </span>
                              </div>

                              {/* Trust Badges */}
                              <div className="flex flex-wrap items-center gap-1.5">
                                {tech.verifiedId && (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-lg">
                                    <ShieldCheck className="w-3 h-3" />
                                    Verified ID
                                  </span>
                                )}
                                {tech.tesdaBadge && (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-amber-900 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-lg">
                                    <Award className="w-3 h-3 text-amber-600" />
                                    {tech.tesdaBadge}
                                  </span>
                                )}
                              </div>

                              {/* Bio */}
                              <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                                {tech.bio}
                              </p>

                              {/* Featured Review */}
                              {topReview && (
                                <div className="bg-stone-50 border border-stone-200/80 rounded-2xl p-2.5 text-[11px]">
                                  <p className="font-bold text-slate-800">
                                    &ldquo;{getTranslatedReviewText(topReview, language)}&rdquo;
                                  </p>
                                  <p className="text-slate-500 mt-0.5">— {topReview.author}</p>
                                </div>
                              )}
                            </div>

                            {/* Bottom Rate & Actions */}
                            <div className="space-y-2.5 pt-1">
                              <div className="bg-stone-50 border border-stone-200/80 rounded-2xl px-3 py-2 flex items-center justify-between gap-2">
                                <div>
                                  <p className="font-black text-xs text-emerald-950">
                                    {tech.startingRate}
                                  </p>
                                  <p className="text-[10px] text-slate-500">{tech.rateDetail}</p>
                                </div>
                                <div className="text-right">
                                  <p className="font-extrabold text-xs text-slate-800">
                                    {tech.baseBarangay}
                                  </p>
                                  <p className="text-[10px] text-slate-500">
                                    {tech.baseMunicipality}
                                  </p>
                                  {buildDirectionsUrl(tech.mapUrl) && (
                                    <a
                                      href={buildDirectionsUrl(tech.mapUrl)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 mt-1 text-[10px] font-extrabold text-emerald-800 hover:text-emerald-950 underline underline-offset-2"
                                    >
                                      <Navigation className="w-3 h-3" />
                                      <span>{t.directionsBtn}</span>
                                    </a>
                                  )}
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                <button
                                  type="button"
                                  onClick={() => openBookingModal(tech)}
                                  className="py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                                >
                                  <Calendar className="w-3.5 h-3.5 text-amber-300" />
                                  <span>{t.bookService}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setFallbackTech(tech)}
                                  className="py-2.5 bg-stone-100 hover:bg-stone-200 text-emerald-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                                >
                                  <Phone className="w-3.5 h-3.5 text-emerald-800" />
                                  <span>{t.smsCall}</span>
                                </button>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Desktop Right Sidebar */}
                <aside className="hidden lg:flex flex-col gap-4 w-80 xl:w-96 shrink-0 sticky top-28">
                  {/* Local Partners Carousel */}
                  <div className="bg-white rounded-3xl border border-stone-200 p-4 shadow-xs space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[11px] font-black uppercase tracking-wider text-emerald-900">
                        {t.localPartnersTitle}
                      </h3>
                      {carouselAds.length > 1 && (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              setActiveAdIndex(
                                (prev) => (prev - 1 + carouselAds.length) % carouselAds.length
                              )
                            }
                            className="w-7 h-7 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-slate-700 cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveAdIndex((prev) => (prev + 1) % carouselAds.length)
                            }
                            className="w-7 h-7 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-slate-700 cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    {activeCarouselAd ? (
                      renderAdCard(activeCarouselAd)
                    ) : (
                      <div className="bg-amber-50/70 border border-dashed border-amber-300 rounded-2xl p-4 text-center space-y-1.5">
                        <p className="font-extrabold text-xs text-emerald-950">
                          {t.emptyAdTitle}
                        </p>
                        <p className="text-[11px] text-slate-600 leading-relaxed">
                          {t.emptyAdDesc}
                        </p>
                      </div>
                    )}

                    {carouselAds.length > 1 && (
                      <div className="flex items-center justify-center gap-1.5">
                        {carouselAds.map((ad, idx) => (
                          <button
                            key={ad.id}
                            type="button"
                            aria-label={`Show ad ${idx + 1}`}
                            onClick={() => setActiveAdIndex(idx)}
                            className={`h-2 rounded-full transition-all cursor-pointer ${
                              idx === activeAdIndex % carouselAds.length
                                ? 'w-6 bg-emerald-800'
                                : 'w-2 bg-stone-300'
                            }`}
                          />
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setShowAdModal(true)}
                      className="w-full py-2 bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 text-emerald-900 font-extrabold text-xs rounded-xl transition-colors cursor-pointer"
                    >
                      {t.postBusinessAd}
                    </button>
                  </div>

                  {/* Skilled Worker CTA Card */}
                  <div className="bg-emerald-950 text-white rounded-3xl p-5 shadow-md space-y-3 border border-emerald-900">
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                      {t.skilledWorkerTag}
                    </span>
                    <h3 className="font-black text-base leading-snug">{t.workerCtaTitle}</h3>
                    <p className="text-xs text-emerald-200 leading-relaxed">{t.workerCtaDesc}</p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('join')}
                      className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl cursor-pointer transition-colors"
                    >
                      {joinTabLabel}
                    </button>
                  </div>
                </aside>
              </div>
            </>
          )}

          {/* ==================================================================
              TAB 2: APPLY A JOB (JOB SEEKERS)
             ================================================================== */}
          {activeTab === 'jobs' && (
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-black text-lg text-slate-900">
                    {t.applyJobTitle}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {t.applyJobSubtitle}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab('post-job')}
                    className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer shadow-xs"
                  >
                    {t.hiringCtaBtn}
                  </button>
                </div>
              </div>

              {/* Search & Town Filter for Job Seekers */}
              <div className="bg-white rounded-3xl border border-stone-200/90 p-3.5 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="relative sm:w-56 shrink-0">
                  <MapPin className="w-4 h-4 text-emerald-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={jobMunicipalityFilter}
                    onChange={(e) => setJobMunicipalityFilter(e.target.value)}
                    className="w-full pl-9 pr-8 py-2.5 bg-stone-50 border border-stone-200 rounded-2xl text-xs font-extrabold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 cursor-pointer"
                  >
                    {BUKIDNON_MUNICIPALITIES.map((town) => (
                      <option key={town} value={town}>
                        {town === 'All Bukidnon' ? t.allLgus : town}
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
                    placeholder={t.jobSearchPlaceholder}
                    className="w-full pl-10 pr-9 py-2.5 bg-stone-50 border border-stone-200 rounded-2xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
                  />
                  {jobSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setJobSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Filter Pills: All Jobs / Direct Bukidnon / Online Portals */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: 'all', label: `All Jobs (${hiringPosts.length})` },
                  {
                    id: 'direct',
                    label: `Direct Bukidnon (${hiringPosts.filter((j) => Boolean(j.contactPhone)).length})`
                  },
                  {
                    id: 'external',
                    label: `Online Portals (${hiringPosts.filter((j) => Boolean(j.applyUrl && !j.contactPhone)).length})`
                  }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setJobSourceFilter(tab.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                      jobSourceFilter === tab.id
                        ? 'bg-emerald-900 text-white shadow-xs'
                        : 'bg-white text-slate-700 border border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {hiringPosts
                  .filter((job) => {
                    if (jobSourceFilter === 'direct' && !job.contactPhone) return false;
                    if (jobSourceFilter === 'external' && !(job.applyUrl && !job.contactPhone)) {
                      return false;
                    }
                    if (
                      jobMunicipalityFilter !== 'All Bukidnon' &&
                      job.municipality !== jobMunicipalityFilter
                    ) {
                      return false;
                    }
                    const q = jobSearchQuery.trim().toLowerCase();
                    if (!q) return true;
                    return (
                      (job.title || '').toLowerCase().includes(q) ||
                      (job.companyName || '').toLowerCase().includes(q) ||
                      (job.description || '').toLowerCase().includes(q) ||
                      (job.municipality || '').toLowerCase().includes(q) ||
                      (job.barangay || '').toLowerCase().includes(q)
                    );
                  })
                  .map((job) => {
                  const jobUrl = getJobShareUrl(job.id);
                  const shareKey = `job-${job.id}`;
                  const isExternalOnly = Boolean(job.applyUrl && !job.contactPhone);
                  return (
                    <article
                      key={job.id}
                      className="bg-white rounded-3xl border border-stone-200 p-4 shadow-xs flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-block text-[10px] font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                              {job.jobType}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                handleShareItem({
                                  shareKey,
                                  title: `${job.title} — ${job.companyName}`,
                                  text: `Hiring: ${job.title} at ${job.companyName} (${job.payRate}) in ${job.municipality}, Bukidnon.`,
                                  url: jobUrl
                                })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-[11px] font-extrabold text-amber-900 cursor-pointer"
                            >
                              {copiedShareKey === shareKey ? (
                                <Check className="w-3 h-3 text-emerald-700" />
                              ) : (
                                <Share2 className="w-3 h-3" />
                              )}
                              <span>{copiedShareKey === shareKey ? 'Copied' : 'Share'}</span>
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

                        <div>
                          <h3 className="font-extrabold text-sm text-slate-900">{job.title}</h3>
                          <p className="text-xs font-bold text-emerald-800">{job.companyName}</p>
                        </div>

                        {job.description && (
                          <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line line-clamp-3">
                            {job.description}
                          </p>
                        )}
=======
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
                          className="group rounded-2xl -mx-1.5 px-1.5 py-1 hover:bg-stone-50 transition-colors cursor-pointer space-y-1.5 text-left"
                        >
                          <div>
                            <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-800 transition-colors">
                              {job.title}
                            </h3>
                            <p className="text-xs font-bold text-emerald-800">{job.companyName}</p>
                          </div>

                          {job.description && (
                            <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line line-clamp-3">
                              {job.description}
                            </p>
                          )}

                          <p className="text-[11px] font-extrabold text-emerald-700 group-hover:underline">
                            {t.readMore}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2.5 pt-1">
                        <div className="bg-stone-50 border border-stone-200/80 rounded-2xl px-3 py-2 space-y-1">
                          <p className="font-black text-xs text-emerald-950">{job.payRate}</p>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-[11px] text-slate-600 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-emerald-700 shrink-0" />
                              <span>
                                {job.barangay ? `${job.barangay}, ` : ''}
                                {job.municipality}
                              </span>
                            </p>
                            {buildDirectionsUrl(job.mapUrl) && (
                              <a
                                href={buildDirectionsUrl(job.mapUrl)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[10px] font-extrabold text-emerald-800"
                              >
                                <Navigation className="w-3 h-3" />
                                <span>{t.directionsBtn}</span>
                              </a>
                            )}
                          </div>
                        </div>

                        {job.contactPhone && (
                          <div className="grid grid-cols-2 gap-2">
                            <a
                              href={`tel:${job.contactPhone}`}
                              className="py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5"
                            >
                              <Phone className="w-3.5 h-3.5 text-amber-300" />
                              <span>{t.callEmployer}</span>
                            </a>
                            <a
                              href={`sms:${job.contactPhone}?body=${encodeURIComponent(
                                `Maayong adlaw! Nakita nako ang job posting para sa ${job.title} (${job.companyName}) sa TrabahoNow. Interesado unta ko mu-apply.`
                              )}`}
                              className="py-2.5 bg-stone-100 hover:bg-stone-200 text-emerald-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5"
                            >
                              <Smartphone className="w-3.5 h-3.5 text-emerald-800" />
                              <span>{t.smsApply}</span>
                            </a>
                          </div>
                        )}

                        {job.applyUrl && (
                          <a
                            href={job.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`w-full py-2.5 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 ${
                              isExternalOnly
                                ? 'bg-emerald-800 hover:bg-emerald-900 text-white'
                                : 'bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900'
                            }`}
                          >
                            <ExternalLink
                              className={`w-3.5 h-3.5 ${
                                isExternalOnly ? 'text-amber-300' : 'text-sky-700'
                              }`}
                            />
                            <span>{t.applyOnline}</span>
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* ==================================================================
              TAB 3: POST A JOB (EMPLOYERS & SHOPS)
             ================================================================== */}
          {activeTab === 'post-job' && (
            <section className="max-w-3xl mx-auto space-y-5">
              <div className="bg-white rounded-3xl border border-stone-200 p-5 sm:p-6 shadow-xs space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="inline-block text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      {t.postJobBadge}
                    </span>
                    <h2 className="font-black text-lg text-slate-900">{t.postJobTitle}</h2>
                    <p className="text-xs text-slate-600 leading-relaxed max-w-xl">
                      {t.postJobSubtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('jobs')}
                    className="px-3.5 py-2 bg-stone-100 hover:bg-stone-200 text-emerald-950 font-extrabold text-xs rounded-xl cursor-pointer shrink-0"
                  >
                    {t.viewJobBoard}
                  </button>
                </div>

                <form onSubmit={handlePublishJobPost} className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-extrabold text-slate-700 mb-1">
                        Employment Type *
                      </label>
                      <select
                        value={jobForm.jobType}
                        onChange={(e) => setJobForm((p) => ({ ...p, jobType: e.target.value }))}
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                      >
                        <option value="Full-Time">Full-Time</option>
                        <option value="Part-Time / On-Call">Part-Time / On-Call</option>
                        <option value="Pakyaw / Project">Pakyaw / Project</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-extrabold text-slate-700 mb-1">
                        Job Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={jobForm.title}
                        onChange={(e) => setJobForm((p) => ({ ...p, title: e.target.value }))}
                        placeholder="e.g., Sales Clerk / Delivery Rider"
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-extrabold text-slate-700 mb-1">
                        Shop / Employer Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={jobForm.companyName}
                        onChange={(e) =>
                          setJobForm((p) => ({ ...p, companyName: e.target.value }))
                        }
                        placeholder="e.g., Quezon Agri-Vet Supply"
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block font-extrabold text-slate-700 mb-1">
                        Pay Rate / Sweldo
                      </label>
                      <input
                        type="text"
                        value={jobForm.payRate}
                        onChange={(e) => setJobForm((p) => ({ ...p, payRate: e.target.value }))}
                        placeholder="e.g., ₱450 / adlaw"
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-extrabold text-slate-700 mb-1">
                      Job Description &amp; Requirements
                    </label>
                    <textarea
                      rows={3}
                      value={jobForm.description}
                      onChange={(e) =>
                        setJobForm((p) => ({ ...p, description: e.target.value }))
                      }
                      placeholder={t.jobDescPlaceholder}
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-extrabold text-slate-700 mb-1">
                        Municipality / City *
                      </label>
                      <select
                        value={jobForm.municipality}
                        onChange={(e) =>
                          setJobForm((p) => ({ ...p, municipality: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                      >
                        {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-extrabold text-slate-700 mb-1">
                        Barangay / Sitio
                      </label>
                      <input
                        type="text"
                        value={jobForm.barangay}
                        onChange={(e) => setJobForm((p) => ({ ...p, barangay: e.target.value }))}
                        placeholder="e.g., Poblacion / Brgy. Butong"
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-extrabold text-slate-700 mb-1">
                        Contact Mobile # (Call / SMS)
                      </label>
                      <input
                        type="tel"
                        value={jobForm.contactPhone}
                        onChange={(e) =>
                          setJobForm((p) => ({ ...p, contactPhone: e.target.value }))
                        }
                        placeholder="e.g., 0917-xxx-xxxx"
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block font-extrabold text-slate-700 mb-1">
                        Online Apply Link (Optional)
                      </label>
                      <input
                        type="url"
                        value={jobForm.applyUrl}
                        onChange={(e) => setJobForm((p) => ({ ...p, applyUrl: e.target.value }))}
                        placeholder="https://..."
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block font-extrabold text-slate-700">
                      {t.shopMapLabel}
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={jobForm.mapUrl}
                        onChange={(e) => setJobForm((p) => ({ ...p, mapUrl: e.target.value }))}
                        placeholder={t.shopMapPlaceholder}
                        className="flex-1 px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                      />
                      <button
                        type="button"
                        disabled={capturingGps}
                        onClick={() =>
                          handleCaptureGpsLocation((url) =>
                            setJobForm((p) => ({ ...p, mapUrl: url }))
                          )
                        }
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-extrabold rounded-xl shrink-0 cursor-pointer disabled:opacity-50"
                      >
                        <LocateFixed className="w-3.5 h-3.5 text-emerald-700" />
                        <span>{capturingGps ? 'Locating...' : t.useGpsBtn}</span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-xl cursor-pointer shadow-xs"
                  >
                    {t.publishJobBtn}
                  </button>
                </form>
              </div>
            </section>
          )}

          {/* ==================================================================
              TAB 4: MY BOOKINGS
             ================================================================== */}
          {activeTab === 'bookings' && (
            <section className="max-w-3xl mx-auto space-y-4">
              <div>
                <h2 className="font-black text-lg text-slate-900">{t.myBookingsTitle}</h2>
                <p className="text-xs text-slate-600">{t.myBookingsSubtitle}</p>
              </div>

              {bookings.length === 0 ? (
                <div className="bg-white rounded-3xl border border-stone-200 p-8 text-center space-y-3">
                  <ClipboardList className="w-10 h-10 text-emerald-700 mx-auto" />
                  <h3 className="font-extrabold text-sm text-slate-900">{t.noBookingsTitle}</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">{t.noBookingsDesc}</p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('directory')}
                    className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                  >
                    {t.navJobs}
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="bg-white rounded-3xl border border-stone-200 p-4 shadow-xs space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-extrabold text-sm text-slate-900">
                              {booking.techName}
                            </h3>
                            <span
                              className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                                booking.status === 'Completed'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-900'
                              }`}
                            >
                              {booking.status}
                            </span>
                          </div>
                          <p className="text-xs font-bold text-emerald-800">
                            {booking.techCategory}
                          </p>
                        </div>
                        <a
                          href={`tel:${booking.techPhone}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-slate-800 rounded-xl text-xs font-extrabold"
                        >
                          <Phone className="w-3.5 h-3.5 text-emerald-800" />
                          <span>{booking.techPhone}</span>
                        </a>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-stone-50 border border-stone-200 rounded-2xl p-3 text-xs text-slate-700">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                          <span>{booking.date}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                          <span>{booking.timeSlot}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                          <span>
                            {booking.barangay}, {booking.municipality} ({booking.landmark})
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Banknote className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                          <span>{booking.paymentMethod}</span>
                        </div>
                      </div>

                      <div className="text-xs text-slate-700">
                        <span className="font-bold">Issue:</span> {booking.issue}
                        {booking.photoAttached && (
                          <span className="ml-2 inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full">
                            <Camera className="w-3 h-3" /> Photo noted
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {booking.status !== 'Completed' && (
                          <button
                            type="button"
                            onClick={() => handleCompleteBooking(booking.id)}
                            className="px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                          >
                            {t.markCompleted}
                          </button>
                        )}
                        {booking.status === 'Completed' && !booking.reviewed && (
                          <button
                            type="button"
                            onClick={() =>
                              setReviewBookingId((prev) =>
                                prev === booking.id ? null : booking.id
                              )
                            }
                            className="px-3.5 py-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl cursor-pointer"
                          >
                            {t.rateReviewBtn}
                          </button>
                        )}
                        {booking.reviewed && (
                          <span className="text-xs font-extrabold text-emerald-700">
                            ✓ Review Submitted
                          </span>
                        )}
                      </div>

                      {reviewBookingId === booking.id && (
                        <form
                          onSubmit={(e) => handleSubmitReview(e, booking)}
                          className="bg-amber-50/70 border border-amber-200 rounded-2xl p-3 space-y-2.5"
                        >
                          <div className="flex items-center gap-2 text-xs font-bold">
                            <span>Rating:</span>
                            {[1, 2, 3, 4, 5].map((num) => (
                              <button
                                key={num}
                                type="button"
                                onClick={() => setReviewForm((p) => ({ ...p, rating: num }))}
                                className={`px-2 py-0.5 rounded-lg font-extrabold cursor-pointer ${
                                  reviewForm.rating >= num
                                    ? 'bg-amber-400 text-emerald-950'
                                    : 'bg-white text-slate-400 border border-stone-200'
                                }`}
                              >
                                {num} ★
                              </button>
                            ))}
                          </div>
                          <textarea
                            rows={2}
                            value={reviewForm.comment}
                            onChange={(e) =>
                              setReviewForm((p) => ({ ...p, comment: e.target.value }))
                            }
                            placeholder={t.bookingFeedbackPlaceholder}
                            className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2 bg-emerald-800 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                          >
                            Submit Review
                          </button>
                        </form>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* ==================================================================
              TAB 4: BUILD YOUR PROFILE / YOUR PROFILE
             ================================================================== */}
          {activeTab === 'join' && (
            <section className="max-w-3xl mx-auto space-y-6">
              {/* Require Sign In / Account Creation first before building a profile */}
              {!currentUser && (
                <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs text-center space-y-4 max-w-xl mx-auto">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-center mx-auto">
                    <UserPlus className="w-7 h-7" />
                  </div>
                  <div className="space-y-1.5">
                    <span className="inline-block text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-100 border border-amber-300 px-3 py-0.5 rounded-full">
                      {t.signInFirstBadge}
                    </span>
                    <h2 className="font-black text-xl text-slate-900">
                      {t.signInFirstTitle}
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed max-w-md mx-auto">
                      {t.signInFirstDesc}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 max-w-md mx-auto">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthError('');
                        setAuthStep('choose');
                        setAuthMode('signup');
                        setShowAuthModal(true);
                      }}
                      className="sm:col-span-2 py-3 px-4 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>{t.createFreeAccount}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* If logged-in user already built their profile, show "Your Profile" first */}
              {hasBuiltProfile && (
                <div className="bg-white rounded-3xl border border-stone-200 p-5 sm:p-6 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="inline-block text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full mb-1">
                        ● Active Worker Profile
                      </span>
                      <h2 className="font-black text-lg text-slate-900">Your Profile</h2>
                      <p className="text-xs text-slate-500">
                        Manage your availability status, edit your service details, or share your
                        direct profile link.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAddAnotherProfile((prev) => !prev)}
                      className="px-3.5 py-2 bg-stone-100 hover:bg-stone-200 text-emerald-950 font-extrabold text-xs rounded-xl cursor-pointer"
                    >
                      {showAddAnotherProfile ? 'Hide New Profile Form' : '+ Add Another Service'}
                    </button>
                  </div>

                  <div className="space-y-3">
                    {currentUserProfiles.map((tech) => {
                      const shareKey = `my-pro-${tech.id}`;
                      const shareUrl = getProfileShareUrl(tech);
                      return (
                        <div
                          key={tech.id}
                          className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <TechAvatar tech={tech} sizeClass="w-14 h-14 text-base" />
                              <div className="min-w-0">
                                <h3 className="font-black text-base text-slate-900 truncate">
                                  {tech.displayName}
                                </h3>
                                <p className="text-xs font-bold text-emerald-800">
                                  {tech.category} • {tech.startingRate}
                                </p>
                                <p className="text-[11px] text-slate-600">
                                  {tech.baseBarangay}, {tech.baseMunicipality} • ★ {tech.rating} (
                                  {tech.jobsCompleted} jobs)
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleToggleProAvailability(tech.id)}
                              className={`px-3 py-1.5 rounded-full text-xs font-extrabold cursor-pointer border ${
                                tech.availableToday
                                  ? 'bg-emerald-800 text-white border-emerald-800'
                                  : 'bg-stone-200 text-slate-700 border-stone-300'
                              }`}
                            >
                              {tech.availableToday ? '● Available Now' : 'Busy Now'}
                            </button>
                          </div>

                          {tech.bio && (
                            <p className="text-xs text-slate-600 leading-relaxed">{tech.bio}</p>
                          )}

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => setEditingPro({ ...tech })}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5 text-amber-300" />
                              <span>Edit Your Profile</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleShareItem({
                                  shareKey,
                                  title: `${tech.displayName} — ${tech.category} | TrabahoNow`,
                                  text: `Book ${tech.displayName} (${tech.category}, ${tech.startingRate}) on TrabahoNow Bukidnon!`,
                                  url: shareUrl
                                })
                              }
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl cursor-pointer"
                            >
                              {copiedShareKey === shareKey ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : (
                                <Share2 className="w-3.5 h-3.5" />
                              )}
                              <span>
                                {copiedShareKey === shareKey ? 'Link Copied!' : 'Share Profile'}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => openProfileModal(tech.id)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-stone-100 border border-stone-200 text-slate-800 font-extrabold text-xs rounded-xl cursor-pointer"
                            >
                              <span>Preview Public Card</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Build Your Profile Form (only shown once signed in) */}
              {currentUser && (!hasBuiltProfile || showAddAnotherProfile) && (
                <div className="bg-white rounded-3xl border border-stone-200 p-5 sm:p-6 shadow-xs space-y-5">
                  <div>
                    <h2 className="font-black text-lg text-slate-900">
                      {hasBuiltProfile
                        ? 'Add Another Service Profile'
                        : t.buildProfileTitle}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {t.buildProfileSubtitle}
                    </p>
                  </div>

                  {!hasBuiltProfile && (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-xs text-emerald-950 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>
                        Signed in as <strong>{currentUser.name}</strong> ({currentUser.email}) —
                        once saved, this tab automatically becomes <strong>Your Profile</strong>.
                      </span>
                    </div>
                  )}

                  <form onSubmit={handleRegisterPro} className="space-y-4">
                    {/* Profile Photo Upload */}
                    <div className="flex items-center gap-3.5 p-3 bg-stone-50 border border-stone-200 rounded-2xl">
                      {proForm.photoUrl ? (
                        <img
                          src={proForm.photoUrl}
                          alt="Profile preview"
                          className="w-14 h-14 rounded-2xl object-cover border border-stone-300 shrink-0"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-2xl bg-emerald-800 text-white font-black text-base flex items-center justify-center shrink-0">
                          {(proForm.displayName || 'TN').slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="flex-1 min-w-0 space-y-1">
                        <p className="text-xs font-extrabold text-slate-800">
                          Profile Photo (Optional)
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Clear face or shop photo helps build trust with Bukidnon customers.
                        </p>
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-stone-100 border border-stone-300 rounded-xl text-[11px] font-extrabold text-emerald-900 cursor-pointer">
                          <Camera className="w-3.5 h-3.5 text-emerald-700" />
                          <span>{proForm.photoUrl ? 'Change Photo' : 'Upload Photo'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoFileChange}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1">
                          Full Name / Shop Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={proForm.displayName}
                          onChange={(e) =>
                            setProForm((p) => ({ ...p, displayName: e.target.value }))
                          }
                          placeholder="e.g., Junry Magbanua"
                          className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1">
                          Mobile Number (Call / SMS) *
                        </label>
                        <input
                          type="tel"
                          required
                          value={proForm.phone}
                          onChange={(e) => setProForm((p) => ({ ...p, phone: e.target.value }))}
                          placeholder="e.g., 0917-842-3190"
                          className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1">
                          Service Category *
                        </label>
                        <select
                          value={proForm.category}
                          onChange={(e) =>
                            setProForm((p) => ({ ...p, category: e.target.value }))
                          }
                          className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold"
                        >
                          {SERVICE_CATEGORIES.filter((c) => c.id !== 'All Trades').map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1">
                          Base Municipality / City *
                        </label>
                        <select
                          value={proForm.baseMunicipality}
                          onChange={(e) =>
                            setProForm((p) => ({ ...p, baseMunicipality: e.target.value }))
                          }
                          className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold"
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
                        <label className="block text-xs font-extrabold text-slate-700 mb-1">
                          Base Barangay
                        </label>
                        <input
                          type="text"
                          value={proForm.baseBarangay}
                          onChange={(e) =>
                            setProForm((p) => ({ ...p, baseBarangay: e.target.value }))
                          }
                          placeholder="e.g., Brgy. Butong / Poblacion"
                          className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1">
                          Starting Rate *
                        </label>
                        <input
                          type="text"
                          required
                          value={proForm.startingRate}
                          onChange={(e) =>
                            setProForm((p) => ({ ...p, startingRate: e.target.value }))
                          }
                          placeholder="e.g., Starts at ₱400"
                          className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1">
                          Travel / Call-Out Fee Note
                        </label>
                        <input
                          type="text"
                          value={proForm.travelFee}
                          onChange={(e) =>
                            setProForm((p) => ({ ...p, travelFee: e.target.value }))
                          }
                          placeholder="e.g., +₱100 gawas sa Poblacion"
                          className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1">
                          Current Availability
                        </label>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setProForm((p) => ({ ...p, availableToday: true }))}
                            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                              proForm.availableToday
                                ? 'bg-emerald-800 text-white'
                                : 'bg-white text-slate-600 border border-stone-200'
                            }`}
                          >
                            ● Available Now
                          </button>
                          <button
                            type="button"
                            onClick={() => setProForm((p) => ({ ...p, availableToday: false }))}
                            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                              !proForm.availableToday
                                ? 'bg-slate-700 text-white'
                                : 'bg-white text-slate-600 border border-stone-200'
                            }`}
                          >
                            Busy Now
                          </button>
                        </div>
                      </div>
                    </div>

                  {/* Covered Towns */}
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                      Covered Towns
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((town) => {
                        const selected = proForm.coveredTowns.includes(town);
                        return (
                          <button
                            key={town}
                            type="button"
                            onClick={() => toggleCoveredTown(town)}
                            className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                              selected
                                ? 'bg-emerald-800 text-white'
                                : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
                            }`}
                          >
                            {town}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">
                      TESDA / Certificate (Optional)
                    </label>
                    <input
                      type="text"
                      value={proForm.tesdaBadge}
                      onChange={(e) => setProForm((p) => ({ ...p, tesdaBadge: e.target.value }))}
                      placeholder="e.g., TESDA EIM NC II"
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                    />
                  </div>

                  {/* Physical Shop / Store Map Location */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold text-slate-700">
                      {t.shopMapLabel}
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={proForm.mapUrl}
                        onChange={(e) => setProForm((p) => ({ ...p, mapUrl: e.target.value }))}
                        placeholder={t.shopMapPlaceholder}
                        className="flex-1 px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                      />
                      <button
                        type="button"
                        disabled={capturingGps}
                        onClick={() =>
                          handleCaptureGpsLocation((url) =>
                            setProForm((p) => ({ ...p, mapUrl: url }))
                          )
                        }
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-extrabold text-xs rounded-xl shrink-0 cursor-pointer disabled:opacity-50"
                      >
                        <LocateFixed className="w-3.5 h-3.5 text-emerald-700" />
                        <span>{capturingGps ? 'Locating...' : t.useGpsBtn}</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">
                      Services Offered / Bio
                    </label>
                    <textarea
                      rows={3}
                      value={proForm.bio}
                      onChange={(e) => setProForm((p) => ({ ...p, bio: e.target.value }))}
                      placeholder="Describe your experience and services..."
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                    />
                  </div>

                  <label className="flex items-center gap-2.5 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-bold text-emerald-950 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={proForm.idSubmitted}
                      onChange={(e) =>
                        setProForm((p) => ({ ...p, idSubmitted: e.target.checked }))
                      }
                      className="w-4 h-4 accent-emerald-800"
                    />
                    <span>Include Verified ID badge (Philippine ID / Barangay / TESDA)</span>
                  </label>

                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer shadow-xs"
                  >
                    {t.publishProfileBtn}
                  </button>
                </form>
              </div>
              )}

              {/* Admin-Only Management List (when Admin PIN is unlocked) */}
              {adminUnlocked && (
                <div className="bg-white rounded-3xl border border-stone-200 p-5 shadow-xs space-y-3">
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900">
                      Manage All Worker Profiles (Admin)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Admin view to update availability or edit any worker listing.
                    </p>
                  </div>
                  <div className="space-y-2">
                    {technicians.map((tech) => (
                      <div
                        key={tech.id}
                        className="flex flex-wrap items-center justify-between gap-2 p-3 bg-stone-50 border border-stone-200 rounded-2xl"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <TechAvatar tech={tech} sizeClass="w-10 h-10 text-xs" />
                          <div className="min-w-0">
                            <p className="font-extrabold text-xs text-slate-900 truncate">
                              {tech.displayName}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {tech.category} • {tech.baseMunicipality}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleToggleProAvailability(tech.id)}
                            className={`px-2.5 py-1 rounded-xl text-[11px] font-extrabold cursor-pointer border ${
                              tech.availableToday
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-stone-200 text-slate-700 border-stone-300'
                            }`}
                          >
                            {tech.availableToday ? '● Available Now' : 'Busy Now'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingPro({ ...tech })}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-[11px] font-extrabold text-slate-700 cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}
        </main>

        {/* ====================================================================
            SITE FOOTER
           ==================================================================== */}
        <footer className="bg-emerald-950 text-emerald-100 border-t border-emerald-900 mt-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-center">
            <p className="text-xs font-semibold text-emerald-200">
              © 2026 TrabahoNow® — A marketplace for job seekers and employers.
            </p>
          </div>
        </footer>

        {/* ====================================================================
            MODAL: JOB DETAILS POPUP (FULL DESCRIPTION + APPLY ACTIONS)
           ==================================================================== */}
        {selectedJobDetail && (
          <div
            onClick={() => setSelectedJobDetail(null)}
            className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{ '--content-scale': contentFontScale }}
              className="trabahonow-scalable-content bg-white w-full max-w-lg rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-block text-[10px] font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      {selectedJobDetail.jobType}
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      {t.jobDetailsTitle}
                    </span>
                  </div>
                  <h3 className="font-black text-base sm:text-lg text-slate-900 leading-snug">
                    {selectedJobDetail.title}
                  </h3>
                  <p className="text-xs font-extrabold text-emerald-800">
                    {selectedJobDetail.companyName}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      handleShareItem({
                        shareKey: `job-${selectedJobDetail.id}`,
                        title: `${selectedJobDetail.title} — ${selectedJobDetail.companyName}`,
                        text: `Hiring: ${selectedJobDetail.title} at ${selectedJobDetail.companyName} (${selectedJobDetail.payRate}) in ${selectedJobDetail.municipality}, Bukidnon.`,
                        url: getJobShareUrl(selectedJobDetail.id)
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-full cursor-pointer"
                  >
                    {copiedShareKey === `job-${selectedJobDetail.id}` ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Share2 className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedShareKey === `job-${selectedJobDetail.id}` ? 'Copied' : 'Share'}
                    </span>
                  </button>
                  {canManageJob(selectedJobDetail) && (
                    <button
                      type="button"
                      onClick={() => {
                        const target = selectedJobDetail;
                        setSelectedJobDetail(null);
                        setEditingJob({ ...target });
                      }}
                      title="Edit Job Posting"
                      className="p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-700 cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedJobDetail(null)}
                    aria-label="Close job details"
                    className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Salary & Location Summary */}
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-black text-sm text-emerald-950">
                    {selectedJobDetail.payRate}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-slate-600 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>
                      {selectedJobDetail.barangay ? `${selectedJobDetail.barangay}, ` : ''}
                      {selectedJobDetail.municipality}, Bukidnon
                    </span>
                  </p>
                  {buildDirectionsUrl(selectedJobDetail.mapUrl) && (
                    <a
                      href={buildDirectionsUrl(selectedJobDetail.mapUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[11px] font-extrabold text-emerald-800"
                    >
                      <Navigation className="w-3 h-3" />
                      <span>{t.directionsBtn}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Full Job Description */}
              <div className="space-y-1.5">
                <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  {t.jobDetailsTitle}
                </h4>
                <div className="bg-white border border-stone-200 rounded-2xl p-3.5 text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                  {selectedJobDetail.description ||
                    'Contact the employer or click Apply Now below for full job qualifications and schedule.'}
                </div>
              </div>

              {/* Direct Call / SMS / Apply Now Actions */}
              <div className="space-y-2 pt-1">
                {selectedJobDetail.contactPhone && (
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${selectedJobDetail.contactPhone}`}
                      className="py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5 text-amber-300" />
                      <span>{t.callEmployer}</span>
                    </a>
                    <a
                      href={`sms:${selectedJobDetail.contactPhone}?body=${encodeURIComponent(
                        `Maayong adlaw! Nakita nako ang job posting para sa ${selectedJobDetail.title} (${selectedJobDetail.companyName}) sa TrabahoNow. Interesado unta ko mu-apply.`
                      )}`}
                      className="py-2.5 bg-stone-100 hover:bg-stone-200 text-emerald-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5"
                    >
                      <Smartphone className="w-3.5 h-3.5 text-emerald-800" />
                      <span>{t.smsApply}</span>
                    </a>
                  </div>
                )}

                {selectedJobDetail.applyUrl && (
                  <a
                    href={selectedJobDetail.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-2.5 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 ${
                      selectedJobDetail.applyUrl && !selectedJobDetail.contactPhone
                        ? 'bg-emerald-800 hover:bg-emerald-900 text-white'
                        : 'bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900'
                    }`}
                  >
                    <ExternalLink
                      className={`w-3.5 h-3.5 ${
                        selectedJobDetail.applyUrl && !selectedJobDetail.contactPhone
                          ? 'text-amber-300'
                          : 'text-sky-700'
                      }`}
                    />
                    <span>{t.applyOnline}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: WORKER PROFILE DETAILS + UNIQUE SHARE LINK + PAGINATED REVIEWS
           ==================================================================== */}
        {profileTech && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <div
              style={{ '--content-scale': contentFontScale }}
              className="trabahonow-scalable-content bg-white w-full max-w-lg rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <TechAvatar tech={profileTech} sizeClass="w-12 h-12 text-sm" />
                  <div className="min-w-0">
                    <h3 className="font-black text-base text-slate-900 truncate">
                      {profileTech.displayName}
                    </h3>
                    <p className="text-xs font-bold text-emerald-800">{profileTech.category}</p>
                    <p className="text-[11px] font-bold text-amber-600">
                      ★ {profileTech.rating} • {profileTech.jobsCompleted} jobs completed
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      handleShareItem({
                        shareKey: `pro-${profileTech.id}`,
                        title: `${profileTech.displayName} — ${profileTech.category} | TrabahoNow`,
                        text: `Book ${profileTech.displayName} (${profileTech.category}, ${profileTech.startingRate}) on TrabahoNow Bukidnon!`,
                        url: getProfileShareUrl(profileTech)
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-full cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share</span>
                  </button>
                  {canManagePro(profileTech) && (
                    <button
                      type="button"
                      onClick={() => setEditingPro({ ...profileTech })}
                      title="Edit Worker Profile"
                      className="p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-700 cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setProfileTechId(null)}
                    className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Unique Profile Link Box */}
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-wider text-emerald-900">
                    Unique Profile Link
                  </p>
                  <p className="text-xs font-bold text-emerald-800 truncate">
                    {getProfileShareUrl(profileTech)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleShareItem({
                      shareKey: `pro-${profileTech.id}`,
                      title: `${profileTech.displayName} | TrabahoNow`,
                      text: `Check out ${profileTech.displayName} on TrabahoNow Bukidnon.`,
                      url: getProfileShareUrl(profileTech)
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-950 font-extrabold text-xs rounded-xl shrink-0 cursor-pointer"
                >
                  {copiedShareKey === `pro-${profileTech.id}` ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed">{profileTech.bio}</p>

              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 space-y-1 text-xs">
                <p className="font-black text-emerald-950">
                  {profileTech.startingRate}{' '}
                  <span className="font-normal text-slate-500">({profileTech.rateDetail})</span>
                </p>
                <p className="text-slate-700">
                  Base: <strong>{profileTech.baseBarangay}</strong>, {profileTech.baseMunicipality}
                </p>
                <p className="text-slate-700">
                  Covered Towns: <strong>{profileTech.coveredTowns.join(', ')}</strong>
                </p>
                <p className="text-[11px] text-slate-500">{profileTech.travelFee}</p>
                {buildDirectionsUrl(profileTech.mapUrl) && (
                  <a
                    href={buildDirectionsUrl(profileTech.mapUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center justify-center gap-1.5 w-full py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-extrabold text-xs rounded-xl"
                  >
                    <Navigation className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{t.directionsBtn} (Google Maps)</span>
                  </a>
                )}
              </div>

              {/* Reviews Section (5 per page + Translated) */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-extrabold text-xs text-slate-900">
                    Customer Reviews ({allProfileReviews.length})
                  </h4>
                  <button
                    type="button"
                    onClick={() => setShowProfileReviewForm((p) => !p)}
                    className="text-xs font-extrabold text-emerald-800 hover:underline cursor-pointer"
                  >
                    {showProfileReviewForm ? 'Cancel' : '+ Write a Review'}
                  </button>
                </div>

                {showProfileReviewForm && (
                  <form
                    onSubmit={handleSubmitProfileReview}
                    className="bg-amber-50/70 border border-amber-200 rounded-2xl p-3 space-y-2"
                  >
                    <input
                      type="text"
                      required
                      value={profileReviewForm.author}
                      onChange={(e) =>
                        setProfileReviewForm((p) => ({ ...p, author: e.target.value }))
                      }
                      placeholder={t.reviewAuthorPlaceholder}
                      className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs"
                    />
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="font-bold">Rating:</span>
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setProfileReviewForm((p) => ({ ...p, rating: num }))}
                          className={`px-2 py-0.5 rounded-lg font-extrabold cursor-pointer ${
                            profileReviewForm.rating >= num
                              ? 'bg-amber-400 text-emerald-950'
                              : 'bg-white text-slate-400 border border-stone-200'
                          }`}
                        >
                          {num} ★
                        </button>
                      ))}
                    </div>
                    <textarea
                      rows={2}
                      required
                      value={profileReviewForm.comment}
                      onChange={(e) =>
                        setProfileReviewForm((p) => ({ ...p, comment: e.target.value }))
                      }
                      placeholder={t.reviewCommentPlaceholder}
                      className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs"
                    />
                    <button
                      type="submit"
                      className="w-full py-2 bg-emerald-800 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                    >
                      Post Review
                    </button>
                  </form>
                )}

                {paginatedProfileReviews.length === 0 ? (
                  <p className="text-xs text-slate-500">{t.noReviewsYet}</p>
                ) : (
                  <div className="space-y-2">
                    {paginatedProfileReviews.map((rev, idx) => (
                      <div
                        key={rev.id || idx}
                        className="border border-stone-200 rounded-2xl p-3 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-extrabold text-slate-900">{rev.author}</span>
                          <span className="font-extrabold text-amber-500">{rev.rating} ★</span>
                        </div>
                        <p className="text-slate-700">
                          {getTranslatedReviewText(rev, language)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {totalReviewPages > 1 && (
                  <div className="flex items-center justify-between pt-1 text-xs">
                    <button
                      type="button"
                      disabled={reviewPage <= 1}
                      onClick={() => setReviewPage((p) => Math.max(1, p - 1))}
                      className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 disabled:opacity-40 font-extrabold text-slate-700 cursor-pointer"
                    >
                      ← Prev
                    </button>
                    <span className="font-bold text-slate-500">
                      Page {reviewPage} of {totalReviewPages}
                    </span>
                    <button
                      type="button"
                      disabled={reviewPage >= totalReviewPages}
                      onClick={() => setReviewPage((p) => Math.min(totalReviewPages, p + 1))}
                      className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 disabled:opacity-40 font-extrabold text-slate-700 cursor-pointer"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const target = profileTech;
                    setProfileTechId(null);
                    openBookingModal(target);
                  }}
                  className="py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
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
                  className="py-2.5 bg-stone-100 hover:bg-stone-200 text-slate-900 font-extrabold text-xs rounded-xl cursor-pointer"
                >
                  {t.smsCall}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: BOOK SERVICE
           ==================================================================== */}
        {bookingTech && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-black text-base text-slate-900">
                    {t.bookModalTitle} {bookingTech.displayName}
                  </h3>
                  <p className="text-xs text-emerald-800 font-bold">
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

              <form onSubmit={handleSubmitBooking} className="space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    value={bookingForm.customerName}
                    onChange={(e) =>
                      setBookingForm((p) => ({ ...p, customerName: e.target.value }))
                    }
                    placeholder={t.bookNamePlaceholder}
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                  <input
                    type="tel"
                    required
                    value={bookingForm.customerPhone}
                    onChange={(e) =>
                      setBookingForm((p) => ({ ...p, customerPhone: e.target.value }))
                    }
                    placeholder={t.bookPhonePlaceholder}
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <select
                    value={bookingForm.municipality}
                    onChange={(e) =>
                      setBookingForm((p) => ({ ...p, municipality: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                  >
                    {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={bookingForm.barangay}
                    onChange={(e) =>
                      setBookingForm((p) => ({ ...p, barangay: e.target.value }))
                    }
                    placeholder={t.bookBarangayPlaceholder}
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                </div>

                <input
                  type="text"
                  value={bookingForm.landmark}
                  onChange={(e) => setBookingForm((p) => ({ ...p, landmark: e.target.value }))}
                  placeholder={t.bookLandmarkPlaceholder}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <select
                    value={bookingForm.date}
                    onChange={(e) => setBookingForm((p) => ({ ...p, date: e.target.value }))}
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                  >
                    <option value="today">{t.bookDateToday}</option>
                    <option value="tomorrow">{t.bookDateTomorrow}</option>
                    <option value="this_week">{t.bookDateThisWeek}</option>
                  </select>
                  <select
                    value={bookingForm.timeSlot}
                    onChange={(e) =>
                      setBookingForm((p) => ({ ...p, timeSlot: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                  >
                    <option value="morning">{t.bookTimeMorning}</option>
                    <option value="afternoon">{t.bookTimeAfternoon}</option>
                    <option value="anytime">{t.bookTimeAnytime}</option>
                  </select>
                </div>

                <select
                  value={bookingForm.paymentMethod}
                  onChange={(e) =>
                    setBookingForm((p) => ({ ...p, paymentMethod: e.target.value }))
                  }
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                >
                  <option value="cash">{t.bookPayCash}</option>
                  <option value="gcash">{t.bookPayGcash}</option>
                </select>

                <textarea
                  rows={2}
                  value={bookingForm.issue}
                  onChange={(e) => setBookingForm((p) => ({ ...p, issue: e.target.value }))}
                  placeholder={t.bookIssuePlaceholder}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                />

                <label className="flex items-center gap-2 p-2.5 bg-stone-50 border border-stone-200 rounded-xl font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={bookingForm.photoAttached}
                    onChange={(e) =>
                      setBookingForm((p) => ({ ...p, photoAttached: e.target.checked }))
                    }
                    className="w-4 h-4 accent-emerald-800"
                  />
                  <span>{t.bookPhotoNote}</span>
                </label>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-xl cursor-pointer"
                >
                  {t.bookConfirmBtn}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: POST A JOB OPENING
           ==================================================================== */}
        {showPostJobModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-black text-base text-slate-900">Post a Job Opening</h3>
                  <p className="text-xs text-slate-500">
                    Free local job posting for employers and shops in Bukidnon.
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

              <form onSubmit={handlePublishJobPost} className="space-y-3 text-xs">
                <select
                  value={jobForm.jobType}
                  onChange={(e) => setJobForm((p) => ({ ...p, jobType: e.target.value }))}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                >
                  <option value="Full-Time">Full-Time</option>
                  <option value="Part-Time / On-Call">Part-Time / On-Call</option>
                  <option value="Pakyaw / Project">Pakyaw / Project</option>
                </select>
                <input
                  type="text"
                  required
                  value={jobForm.title}
                  onChange={(e) => setJobForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Job Title (e.g., Sales Clerk / Delivery Rider) *"
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <input
                  type="text"
                  required
                  value={jobForm.companyName}
                  onChange={(e) => setJobForm((p) => ({ ...p, companyName: e.target.value }))}
                  placeholder="Shop / Business / Employer Name *"
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <textarea
                  rows={3}
                  value={jobForm.description}
                  onChange={(e) => setJobForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder={t.jobDescPlaceholder}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <input
                  type="text"
                  value={jobForm.payRate}
                  onChange={(e) => setJobForm((p) => ({ ...p, payRate: e.target.value }))}
                  placeholder="Pay Rate (e.g., ₱450 / adlaw)"
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <select
                    value={jobForm.municipality}
                    onChange={(e) => setJobForm((p) => ({ ...p, municipality: e.target.value }))}
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                  >
                    {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={jobForm.barangay}
                    onChange={(e) => setJobForm((p) => ({ ...p, barangay: e.target.value }))}
                    placeholder="Barangay (e.g., Poblacion)"
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                </div>
                <input
                  type="tel"
                  value={jobForm.contactPhone}
                  onChange={(e) => setJobForm((p) => ({ ...p, contactPhone: e.target.value }))}
                  placeholder="Contact Mobile # (e.g., 0917-xxx-xxxx)"
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <input
                  type="url"
                  value={jobForm.applyUrl}
                  onChange={(e) => setJobForm((p) => ({ ...p, applyUrl: e.target.value }))}
                  placeholder="Online Application Link (Optional — https://...)"
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600">
                    {t.shopMapLabel}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={jobForm.mapUrl}
                      onChange={(e) => setJobForm((p) => ({ ...p, mapUrl: e.target.value }))}
                      placeholder={t.shopMapPlaceholder}
                      className="flex-1 px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                    />
                    <button
                      type="button"
                      disabled={capturingGps}
                      onClick={() =>
                        handleCaptureGpsLocation((url) =>
                          setJobForm((p) => ({ ...p, mapUrl: url }))
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-extrabold rounded-xl shrink-0 cursor-pointer disabled:opacity-50"
                    >
                      <LocateFixed className="w-3.5 h-3.5" />
                      <span>{t.useGpsBtn}</span>
                    </button>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-xl cursor-pointer"
                >
                  Publish Job Opening
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: POST BUSINESS AD (WITH CUSTOM "OTHERS" CATEGORY INPUT)
           ==================================================================== */}
        {showAdModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-black text-base text-slate-900">Post Local Business Ad</h3>
                  <p className="text-xs text-slate-500">
                    Promote your shop, eatery, hardware, or promo across Bukidnon.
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

              <form onSubmit={handleSubmitLocalAd} className="space-y-3 text-xs">
                <input
                  type="text"
                  required
                  value={adForm.businessName}
                  onChange={(e) => setAdForm((p) => ({ ...p, businessName: e.target.value }))}
                  placeholder="Business / Store Name *"
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                />

                <select
                  value={adForm.categoryLabel}
                  onChange={(e) => setAdForm((p) => ({ ...p, categoryLabel: e.target.value }))}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                >
                  {BUSINESS_AD_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>

                {adForm.categoryLabel === 'Others' && (
                  <input
                    type="text"
                    required
                    value={adForm.customCategory}
                    onChange={(e) =>
                      setAdForm((p) => ({ ...p, customCategory: e.target.value }))
                    }
                    placeholder="Specify your business category (e.g., Water Refilling, Bakery) *"
                    className="w-full px-3 py-2.5 bg-amber-50 border border-amber-300 rounded-xl font-semibold"
                  />
                )}

                <textarea
                  rows={2}
                  required
                  value={adForm.tagline}
                  onChange={(e) => setAdForm((p) => ({ ...p, tagline: e.target.value }))}
                  placeholder="Promo Headline / Offer details *"
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                />

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={adForm.towns}
                    onChange={(e) => setAdForm((p) => ({ ...p, towns: e.target.value }))}
                    placeholder="Towns (e.g., Quezon & Maramag)"
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                  <input
                    type="text"
                    value={adForm.promoCode}
                    onChange={(e) => setAdForm((p) => ({ ...p, promoCode: e.target.value }))}
                    placeholder="Promo Code (Optional)"
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="tel"
                    required
                    value={adForm.contact}
                    onChange={(e) => setAdForm((p) => ({ ...p, contact: e.target.value }))}
                    placeholder="Shop Contact # *"
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                  <select
                    value={adForm.planTier}
                    onChange={(e) => setAdForm((p) => ({ ...p, planTier: e.target.value }))}
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                  >
                    <option value="₱150 / 2 Weeks">₱150 / 2 Weeks</option>
                    <option value="₱300 / Month">₱300 / Month</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600">
                    {t.shopMapLabel}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={adForm.mapUrl}
                      onChange={(e) => setAdForm((p) => ({ ...p, mapUrl: e.target.value }))}
                      placeholder={t.shopMapPlaceholder}
                      className="flex-1 px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                    />
                    <button
                      type="button"
                      disabled={capturingGps}
                      onClick={() =>
                        handleCaptureGpsLocation((url) =>
                          setAdForm((p) => ({ ...p, mapUrl: url }))
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-extrabold rounded-xl shrink-0 cursor-pointer disabled:opacity-50"
                    >
                      <LocateFixed className="w-3.5 h-3.5" />
                      <span>{t.useGpsBtn}</span>
                    </button>
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 space-y-1">
                  <p className="font-extrabold text-emerald-950">
                    GCash Payment: {OWNER_GCASH_NUMBER}
                  </p>
                  <p className="text-[11px] text-emerald-800">{t.gcashAdNote}</p>
                </div>

                <input
                  type="text"
                  required
                  value={adForm.paymentRef}
                  onChange={(e) => setAdForm((p) => ({ ...p, paymentRef: e.target.value }))}
                  placeholder="GCash Reference Number *"
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                />

                <button
                  type="submit"
                  className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold rounded-xl cursor-pointer"
                >
                  Submit Business Ad for Verification
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: QR CODE & SHORT BOND FLYER (8.5" x 11")
           ==================================================================== */}
        {showQrModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-lg rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-black text-base text-slate-900">
                    Share & Print TrabahoNow
                  </h3>
                  <p className="text-xs text-slate-500">
                    Ready-to-print Short Bond Paper Flyer (8.5&quot; × 11&quot;)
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

              <div className="grid grid-cols-2 bg-stone-100 p-1 rounded-full">
                <button
                  type="button"
                  onClick={() => setQrTab('scan')}
                  className={`py-2 rounded-full text-xs font-extrabold cursor-pointer ${
                    qrTab === 'scan' ? 'bg-emerald-800 text-white' : 'text-slate-600'
                  }`}
                >
                  Scan QR
                </button>
                <button
                  type="button"
                  onClick={() => setQrTab('flyer')}
                  className={`py-2 rounded-full text-xs font-extrabold cursor-pointer ${
                    qrTab === 'flyer' ? 'bg-emerald-800 text-white' : 'text-slate-600'
                  }`}
                >
                  Short Bond Flyer (8.5&quot;×11&quot;)
                </button>
              </div>

              {qrTab === 'scan' ? (
                <div className="text-center space-y-3 py-3">
                  <div className="inline-block p-4 bg-white border-2 border-emerald-900 rounded-3xl shadow-xs">
                    <img
                      src={QR_IMAGE_URL}
                      alt="TrabahoNow QR Code"
                      className="w-52 h-52 mx-auto"
                    />
                  </div>
                  <p className="text-xs font-extrabold text-emerald-950">{APP_URL}</p>
                  <button
                    type="button"
                    onClick={handleCopyAppLink}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                  >
                    {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedLink ? 'Link Copied!' : 'Copy Website Link'}</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div
                    id="short-bond-flyer-print"
                    className="bg-[#FFFDF7] border-4 border-emerald-950 rounded-2xl p-4 space-y-3 shadow-xs"
                  >
                    {/* Header */}
                    <div className="bg-emerald-950 text-white rounded-xl p-3.5 border-b-4 border-amber-400 flex items-center gap-3">
                      <TrabahoNowLogo className="w-11 h-11 shrink-0" />
                      <div>
                        <p className="text-[9px] font-black tracking-wider uppercase text-amber-400">
                          Bukidnon Micro-Jobs &amp; Local Pros Directory
                        </p>
                        <h4 className="font-black text-xl leading-none mt-0.5">
                          Trabaho<span className="text-amber-400">Now</span>
                        </h4>
                        <p className="text-[10px] text-emerald-200 mt-0.5">
                          Paspas • Kasaligan • Duol sa Imong Barangay sa Bukidnon
                        </p>
                      </div>
                    </div>

                    {/* Headline */}
                    <div className="text-center">
                      <h5 className="font-black text-sm text-emerald-950">
                        NANGITA OG TRABAHO O TRABAHANTE?
                      </h5>
                      <p className="text-[10px] font-semibold text-slate-600">
                        Aircon • Electrical &amp; Solar • Plumbing • Auto/Motor • Welding •
                        Appliances
                      </p>
                    </div>

                    {/* Two Columns: Info + QR */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
                      <div className="sm:col-span-7 space-y-2">
                        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 text-[11px] space-y-1">
                          <p className="font-black text-emerald-950">PARA SA MGA KUSTOMER</p>
                          <p>✓ Pangita og duol nga Pro sa inyong lungsod</p>
                          <p>✓ Klaro nga starting rate &amp; Verified ID</p>
                          <p>✓ Book online o direkta Call / SMS</p>
                          <p>✓ 100% LIBRE — walay booking fee</p>
                        </div>
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-[11px] space-y-1">
                          <p className="font-black text-amber-950">PARA SA PROS &amp; NEGOSYO</p>
                          <p>✓ I-lista imong serbisyo sulod sa 2 minutos</p>
                          <p>✓ Makit-an sa Quezon, Maramag, Valencia &amp; tibuok Bukidnon</p>
                          <p>✓ I-promote imong tindahan o local promo</p>
                        </div>
                      </div>

                      <div className="sm:col-span-5 bg-white border-2 border-emerald-900 rounded-2xl p-3 flex flex-col items-center justify-center text-center space-y-1.5">
                        <p className="text-[10px] font-black text-emerald-950 uppercase">
                          I-SCAN DIRI
                        </p>
                        <img
                          src={QR_IMAGE_URL}
                          alt="Scan TrabahoNow QR"
                          className="w-32 h-32 mx-auto"
                        />
                        <p className="text-[10px] font-bold text-slate-700">
                          Gamita ang Phone Camera
                        </p>
                        <span className="bg-amber-400 text-emerald-950 font-black text-[11px] px-2.5 py-0.5 rounded-lg">
                          trabaho-now.online
                        </span>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="bg-emerald-950 text-center text-white rounded-xl p-2.5 space-y-0.5">
                      <p className="text-[10px] font-black text-amber-400 uppercase">
                        Short Bond Paper (8.5&quot; × 11&quot;) • Ipapilit sa Barangay &amp;
                        Tindahan
                      </p>
                      <p className="text-[10px] text-emerald-200">
                        Bisaya • Ilonggo • Maranaw • Tagalog • English | GCash Ads:{' '}
                        {OWNER_GCASH_NUMBER}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadShortBondFlyer}
                      className="py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-amber-300" />
                      <span>Download Short Bond PNG</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="py-2.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print Flyer (8.5&quot; × 11&quot;)</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: INSTALL APP GUIDE (DIRECT ANDROID APK + HOME SCREEN)
           ==================================================================== */}
        {showInstallGuide && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5 text-xs max-h-[88vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">
                    Install TrabahoNow App
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Direct Android APK or Home Screen App
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowInstallGuide(false)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-emerald-950 text-white rounded-2xl p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                    Option 1 • Direct Android Installer
                  </span>
                  <span className="bg-emerald-800 text-emerald-100 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    Android .APK
                  </span>
                </div>
                <p className="text-emerald-100 text-[11px] leading-relaxed">{t.apkDesc}</p>
                <a
                  href={APK_DOWNLOAD_URL}
                  download="TrabahoNow.apk"
                  onClick={() =>
                    triggerToast(
                      language === 'english'
                        ? 'Downloading TrabahoNow.apk — make sure TrabahoNow.apk is uploaded to your public/ folder.'
                        : 'Downloading TrabahoNow.apk — i-upload ang TrabahoNow.apk sa public/ folder kung bag-o pa.'
                    )
                  }
                  className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Android APK (TrabahoNow.apk)</span>
                </a>
              </div>

              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3 space-y-2">
                <p className="text-[10px] font-black uppercase tracking-wider text-emerald-900">
                  Option 2 • Instant Install (No APK Warning)
                </p>
                {deferredPrompt && (
                  <button
                    type="button"
                    onClick={handleBrowserPromptInstall}
                    className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                  >
                    Install Directly Now (Chrome / Edge)
                  </button>
                )}
                <p className="text-slate-600">
                  <strong>Android (Chrome / Edge):</strong> {t.installAndroidStep}
                </p>
                <p className="text-slate-600">
                  <strong>iPhone (Safari):</strong> {t.installIosStep}
                  {isIosDevice ? ' (Detected iPhone/iPad Safari)' : ''}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowInstallGuide(false)}
                className="w-full py-2 bg-stone-200 hover:bg-stone-300 text-slate-800 font-extrabold rounded-xl cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: ADMIN MAINTENANCE + LIVE CLOUD SYNC & DIAGNOSTICS
           ==================================================================== */}
        {showAdminModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-2xl rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-emerald-800" />
                  <h3 className="font-black text-base text-slate-900">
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
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (adminPinInput === ADMIN_PIN) {
                      setAdminUnlocked(true);
                      setAdminPinInput('');
                      refreshFromCloud(false);
                    } else {
                      triggerToast('Wrong Admin PIN.');
                    }
                  }}
                  className="space-y-3"
                >
                  <p className="text-xs text-slate-600">
                    Enter Admin PIN to manage Business Ads, Job Postings, Worker Profiles, and
                    Cloud Sync.
                  </p>
                  <input
                    type="password"
                    value={adminPinInput}
                    onChange={(e) => setAdminPinInput(e.target.value)}
                    placeholder="Enter Admin PIN"
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                  >
                    Unlock Admin Panel
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  {/* Live Cloud Sync & Diagnostics Panel */}
                  <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 space-y-2.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-emerald-800 shrink-0" />
                        <span className="font-extrabold text-slate-900">
                          Supabase Cloud Diagnostics
                        </span>
                        <span
                          className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                            cloudStatus.connected
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-700'
                          }`}
                        >
                          {cloudStatus.checking
                            ? 'Checking...'
                            : cloudStatus.connected
                            ? '● Connected'
                            : 'Sync Issue'}
                        </span>
                      </div>
                      {cloudStatus.lastSyncedAt && (
                        <span className="text-[10px] font-semibold text-slate-500">
                          Last checked: {cloudStatus.lastSyncedAt}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-4 gap-2 text-center">
                      <div className="bg-white border border-stone-200 rounded-xl py-1.5 px-2">
                        <p className="text-[10px] text-slate-500 font-bold">Cloud Ads</p>
                        <p className="font-black text-emerald-900">
                          {cloudStatus.counts.ads ?? '—'}
                        </p>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl py-1.5 px-2">
                        <p className="text-[10px] text-slate-500 font-bold">Cloud Jobs</p>
                        <p className="font-black text-emerald-900">
                          {cloudStatus.counts.jobs ?? '—'}
                        </p>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl py-1.5 px-2">
                        <p className="text-[10px] text-slate-500 font-bold">Cloud Workers</p>
                        <p className="font-black text-emerald-900">
                          {cloudStatus.counts.workers ?? '—'}
                        </p>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl py-1.5 px-2">
                        <p className="text-[10px] text-slate-500 font-bold">Bookings</p>
                        <p className="font-black text-emerald-900">
                          {cloudStatus.counts.bookings ?? '—'}
                        </p>
                      </div>
                    </div>

                    {cloudStatus.lastError && (
                      <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-xl p-2 text-[11px] flex items-start gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span className="break-all">{cloudStatus.lastError}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={cloudStatus.checking}
                        onClick={() => refreshFromCloud(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-stone-100 border border-stone-300 text-slate-800 font-extrabold text-[11px] rounded-xl cursor-pointer disabled:opacity-50"
                      >
                        <RefreshCw
                          className={`w-3.5 h-3.5 text-emerald-800 ${
                            cloudStatus.checking ? 'animate-spin' : ''
                          }`}
                        />
                        <span>Refresh Cloud</span>
                      </button>
                      <button
                        type="button"
                        disabled={pushingLocalToCloud}
                        onClick={handlePushLocalToCloud}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-[11px] rounded-xl cursor-pointer disabled:opacity-50"
                      >
                        <Upload className="w-3.5 h-3.5 text-amber-300" />
                        <span>
                          {pushingLocalToCloud ? 'Pushing...' : 'Push Local Posts to Cloud'}
                        </span>
                      </button>
                      <button
                        type="button"
                        disabled={syncingWebJobs}
                        onClick={handleSyncExternalJobs}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-[11px] rounded-xl cursor-pointer disabled:opacity-50"
                      >
                        <Globe
                          className={`w-3.5 h-3.5 ${syncingWebJobs ? 'animate-spin' : ''}`}
                        />
                        <span>
                          {syncingWebJobs ? 'Syncing Bukidnon Jobs...' : 'Sync Web Jobs Now'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Maintenance Tabs */}
                  <div className="grid grid-cols-3 bg-stone-100 p-1 rounded-2xl gap-1">
                    <button
                      type="button"
                      onClick={() => setAdminTab('ads')}
                      className={`py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                        adminTab === 'ads'
                          ? 'bg-emerald-800 text-white'
                          : 'text-slate-600 hover:bg-stone-200/70'
                      }`}
                    >
                      Ads ({localAds.length} • {pendingAdsCount} pending)
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdminTab('jobs')}
                      className={`py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                        adminTab === 'jobs'
                          ? 'bg-emerald-800 text-white'
                          : 'text-slate-600 hover:bg-stone-200/70'
                      }`}
                    >
                      Jobs ({hiringPosts.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdminTab('users')}
                      className={`py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                        adminTab === 'users'
                          ? 'bg-emerald-800 text-white'
                          : 'text-slate-600 hover:bg-stone-200/70'
                      }`}
                    >
                      Users ({technicians.length})
                    </button>
                  </div>

                  {/* Admin Tab: Business Ads */}
                  {adminTab === 'ads' && (
                    <div className="space-y-2.5">
                      {localAds.map((ad) => (
                        <div
                          key={ad.id}
                          className="border border-stone-200 rounded-2xl p-3.5 space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-extrabold text-sm text-slate-900">
                                {ad.businessName}
                              </h4>
                              <p className="text-[11px] text-slate-500">
                                {ad.categoryLabel} • {ad.planTier} • Ref: {ad.paymentRef || '—'}
                              </p>
                            </div>
                            <span
                              className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                                ad.approved
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {ad.approved ? 'Live' : 'Pending'}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleToggleAdApproval(ad.id)}
                              className="flex-1 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl cursor-pointer"
                            >
                              {ad.approved ? 'Unpublish' : 'Approve & Publish'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingAdminAd({ ...ad })}
                              className="px-3 py-2 bg-stone-100 hover:bg-stone-200 text-slate-800 font-extrabold text-xs rounded-xl cursor-pointer inline-flex items-center gap-1"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteAd(ad.id)}
                              className="p-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 rounded-xl cursor-pointer"
                              title="Delete Ad"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Admin Tab: Job Postings */}
                  {adminTab === 'jobs' && (
                    <div className="space-y-2.5">
                      {hiringPosts.map((job) => (
                        <div
                          key={job.id}
                          className="border border-stone-200 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-2"
                        >
                          <div>
                            <h4 className="font-extrabold text-sm text-slate-900">{job.title}</h4>
                            <p className="text-[11px] text-slate-500">
                              {job.companyName} • {job.payRate} • {job.municipality}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingJob({ ...job })}
                              className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-slate-800 font-extrabold text-xs rounded-xl cursor-pointer inline-flex items-center gap-1"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteJobPost(job.id)}
                              className="p-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 rounded-xl cursor-pointer"
                              title="Delete Job Posting"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Admin Tab: Users / Worker Profiles */}
                  {adminTab === 'users' && (
                    <div className="space-y-2.5">
                      {technicians.map((tech) => (
                        <div
                          key={tech.id}
                          className="border border-stone-200 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <TechAvatar tech={tech} sizeClass="w-10 h-10 text-xs" />
                            <div className="min-w-0">
                              <h4 className="font-extrabold text-sm text-slate-900 truncate">
                                {tech.displayName}
                              </h4>
                              <p className="text-[11px] text-slate-500">
                                {tech.category} • {tech.baseMunicipality} • {tech.phone}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleToggleProAvailability(tech.id)}
                              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold cursor-pointer border ${
                                tech.availableToday
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                  : 'bg-stone-200 text-slate-700 border-stone-300'
                              }`}
                            >
                              {tech.availableToday ? '● Available' : 'Busy'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingPro({ ...tech })}
                              className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-slate-800 font-extrabold text-xs rounded-xl cursor-pointer inline-flex items-center gap-1"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteTechnician(tech.id)}
                              className="p-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 rounded-xl cursor-pointer"
                              title="Delete User / Worker Profile"
                            >
                              <Trash2 className="w-4 h-4" />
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

        {/* ====================================================================
            MODAL: EDIT BUSINESS AD (ADMIN)
           ==================================================================== */}
        {editingAdminAd && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-base text-slate-900">Edit Business Ad</h3>
                <button
                  type="button"
                  onClick={() => setEditingAdminAd(null)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSaveEditedAd} className="space-y-2.5 text-xs">
                <input
                  type="text"
                  required
                  value={editingAdminAd.businessName}
                  onChange={(e) =>
                    setEditingAdminAd((p) => ({ ...p, businessName: e.target.value }))
                  }
                  placeholder="Business Name"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <input
                  type="text"
                  value={editingAdminAd.categoryLabel}
                  onChange={(e) =>
                    setEditingAdminAd((p) => ({ ...p, categoryLabel: e.target.value }))
                  }
                  placeholder="Category"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <textarea
                  rows={2}
                  required
                  value={editingAdminAd.tagline}
                  onChange={(e) => setEditingAdminAd((p) => ({ ...p, tagline: e.target.value }))}
                  placeholder="Promo Details"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={editingAdminAd.towns}
                    onChange={(e) => setEditingAdminAd((p) => ({ ...p, towns: e.target.value }))}
                    placeholder="Towns"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                  <input
                    type="text"
                    value={editingAdminAd.promoCode}
                    onChange={(e) =>
                      setEditingAdminAd((p) => ({ ...p, promoCode: e.target.value }))
                    }
                    placeholder="Promo Code"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={editingAdminAd.contact}
                    onChange={(e) =>
                      setEditingAdminAd((p) => ({ ...p, contact: e.target.value }))
                    }
                    placeholder="Contact #"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                  <input
                    type="text"
                    value={editingAdminAd.paymentRef}
                    onChange={(e) =>
                      setEditingAdminAd((p) => ({ ...p, paymentRef: e.target.value }))
                    }
                    placeholder="GCash Ref #"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editingAdminAd.mapUrl || ''}
                    onChange={(e) =>
                      setEditingAdminAd((p) => ({ ...p, mapUrl: e.target.value }))
                    }
                    placeholder={t.shopMapPlaceholder}
                    className="flex-1 px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                  <button
                    type="button"
                    disabled={capturingGps}
                    onClick={() =>
                      handleCaptureGpsLocation((url) =>
                        setEditingAdminAd((p) => ({ ...p, mapUrl: url }))
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-extrabold rounded-xl shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    <LocateFixed className="w-3.5 h-3.5" />
                    <span>{t.useGpsBtn}</span>
                  </button>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-xl cursor-pointer"
                >
                  Save Ad Changes
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: EDIT JOB POSTING
           ==================================================================== */}
        {editingJob && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-base text-slate-900">Edit Job Posting</h3>
                <button
                  type="button"
                  onClick={() => setEditingJob(null)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSaveEditedJob} className="space-y-2.5 text-xs">
                <select
                  value={editingJob.jobType}
                  onChange={(e) => setEditingJob((p) => ({ ...p, jobType: e.target.value }))}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                >
                  <option value="Full-Time">Full-Time</option>
                  <option value="Part-Time / On-Call">Part-Time / On-Call</option>
                  <option value="Pakyaw / Project">Pakyaw / Project</option>
                </select>
                <input
                  type="text"
                  required
                  value={editingJob.title}
                  onChange={(e) => setEditingJob((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Job Title"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <input
                  type="text"
                  required
                  value={editingJob.companyName}
                  onChange={(e) => setEditingJob((p) => ({ ...p, companyName: e.target.value }))}
                  placeholder="Employer / Business Name"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <textarea
                  rows={3}
                  value={editingJob.description || ''}
                  onChange={(e) => setEditingJob((p) => ({ ...p, description: e.target.value }))}
                  placeholder={t.jobDescPlaceholder}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <input
                  type="text"
                  required
                  value={editingJob.payRate}
                  onChange={(e) => setEditingJob((p) => ({ ...p, payRate: e.target.value }))}
                  placeholder="Pay Rate"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={editingJob.municipality}
                    onChange={(e) =>
                      setEditingJob((p) => ({ ...p, municipality: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                  >
                    {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={editingJob.barangay}
                    onChange={(e) => setEditingJob((p) => ({ ...p, barangay: e.target.value }))}
                    placeholder="Barangay"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                </div>
                <input
                  type="tel"
                  value={editingJob.contactPhone || ''}
                  onChange={(e) =>
                    setEditingJob((p) => ({ ...p, contactPhone: e.target.value }))
                  }
                  placeholder="Contact Mobile #"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <input
                  type="url"
                  value={editingJob.applyUrl || ''}
                  onChange={(e) =>
                    setEditingJob((p) => ({ ...p, applyUrl: e.target.value }))
                  }
                  placeholder="Online Apply Link (https://...)"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editingJob.mapUrl || ''}
                    onChange={(e) =>
                      setEditingJob((p) => ({ ...p, mapUrl: e.target.value }))
                    }
                    placeholder={t.shopMapPlaceholder}
                    className="flex-1 px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                  <button
                    type="button"
                    disabled={capturingGps}
                    onClick={() =>
                      handleCaptureGpsLocation((url) =>
                        setEditingJob((p) => ({ ...p, mapUrl: url }))
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-extrabold rounded-xl shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    <LocateFixed className="w-3.5 h-3.5" />
                    <span>{t.useGpsBtn}</span>
                  </button>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-xl cursor-pointer"
                >
                  Save Job Changes
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: EDIT WORKER PROFILE
           ==================================================================== */}
        {editingPro && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-base text-slate-900">Edit Worker Profile</h3>
                <button
                  type="button"
                  onClick={() => setEditingPro(null)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSaveEditedPro} className="space-y-2.5 text-xs">
                <input
                  type="text"
                  required
                  value={editingPro.displayName}
                  onChange={(e) =>
                    setEditingPro((p) => ({ ...p, displayName: e.target.value }))
                  }
                  placeholder="Full Name"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={editingPro.category}
                    onChange={(e) => setEditingPro((p) => ({ ...p, category: e.target.value }))}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                  >
                    {SERVICE_CATEGORIES.filter((c) => c.id !== 'All Trades').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <select
                    value={editingPro.baseMunicipality}
                    onChange={(e) =>
                      setEditingPro((p) => ({ ...p, baseMunicipality: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                  >
                    {BUKIDNON_MUNICIPALITIES.filter((m) => m !== 'All Bukidnon').map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={editingPro.baseBarangay}
                    onChange={(e) =>
                      setEditingPro((p) => ({ ...p, baseBarangay: e.target.value }))
                    }
                    placeholder="Barangay"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                  <input
                    type="text"
                    value={editingPro.startingRate}
                    onChange={(e) =>
                      setEditingPro((p) => ({ ...p, startingRate: e.target.value }))
                    }
                    placeholder="Starting Rate"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                </div>
                <input
                  type="tel"
                  required
                  value={editingPro.phone}
                  onChange={(e) => setEditingPro((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="Mobile Number"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <input
                  type="text"
                  value={editingPro.tesdaBadge}
                  onChange={(e) => setEditingPro((p) => ({ ...p, tesdaBadge: e.target.value }))}
                  placeholder="TESDA / Certificate"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editingPro.mapUrl || ''}
                    onChange={(e) =>
                      setEditingPro((p) => ({ ...p, mapUrl: e.target.value }))
                    }
                    placeholder={t.shopMapPlaceholder}
                    className="flex-1 px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                  />
                  <button
                    type="button"
                    disabled={capturingGps}
                    onClick={() =>
                      handleCaptureGpsLocation((url) =>
                        setEditingPro((p) => ({ ...p, mapUrl: url }))
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-extrabold rounded-xl shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    <LocateFixed className="w-3.5 h-3.5" />
                    <span>{t.useGpsBtn}</span>
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={editingPro.bio}
                  onChange={(e) => setEditingPro((p) => ({ ...p, bio: e.target.value }))}
                  placeholder="Bio / Services"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"
                />
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center gap-2 p-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(editingPro.availableToday)}
                      onChange={(e) =>
                        setEditingPro((p) => ({ ...p, availableToday: e.target.checked }))
                      }
                      className="w-4 h-4 accent-emerald-800"
                    />
                    <span>Available Now</span>
                  </label>
                  <label className="flex items-center gap-2 p-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(editingPro.verifiedId)}
                      onChange={(e) =>
                        setEditingPro((p) => ({ ...p, verifiedId: e.target.checked }))
                      }
                      className="w-4 h-4 accent-emerald-800"
                    />
                    <span>Verified ID</span>
                  </label>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-xl cursor-pointer"
                >
                  Save Profile Changes
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: DIRECT CALL / SMS FALLBACK
           ==================================================================== */}
        {fallbackTech && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5 text-xs">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <TechAvatar tech={fallbackTech} sizeClass="w-11 h-11 text-sm" />
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">
                      {fallbackTech.displayName}
                    </h3>
                    <p className="text-xs font-bold text-emerald-800">{fallbackTech.category}</p>
                    <p className="text-[11px] text-slate-500">
                      {fallbackTech.baseBarangay}, {fallbackTech.baseMunicipality}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFallbackTech(null)}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3 space-y-1">
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                  Direct Mobile / SMS Number
                </p>
                <p className="text-base font-black text-emerald-950">{fallbackTech.phone}</p>
                <p className="text-[11px] text-slate-600">{fallbackTech.startingRate}</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${fallbackTech.phone}`}
                  className="py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold rounded-xl flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-300" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`sms:${fallbackTech.phone}?body=${encodeURIComponent(
                    buildSmsMessage(fallbackTech)
                  )}`}
                  className="py-2.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold rounded-xl flex items-center justify-center gap-1.5"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Send SMS</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => handleCopySms(fallbackTech)}
                className="w-full py-2 bg-stone-100 hover:bg-stone-200 text-slate-800 font-extrabold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedSms ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span>SMS Template Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Ready-Made SMS Message</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: SIGN IN / REGISTER (GOOGLE, FACEBOOK & EMAIL)
           ==================================================================== */}
        {showAuthModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">
                    {authMode === 'signup' ? 'Create TrabahoNow Account' : 'Sign In to TrabahoNow'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {authMode === 'signup'
                      ? 'Create a free account in 1 tap with Google, Facebook, or Email.'
                      : 'Sign in with Google, Facebook, or Email to manage your profile.'}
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

              {/* Mode Switcher: Sign In vs Create Account */}
              <div className="grid grid-cols-2 bg-stone-100 p-1 rounded-2xl gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setAuthError('');
                  }}
                  className={`py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
                    authMode === 'login'
                      ? 'bg-emerald-800 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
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
                  className={`py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
                    authMode === 'signup'
                      ? 'bg-emerald-800 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Create Account
                </button>
              </div>

              {authError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-xl p-2.5 text-xs flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              {/* Google & Facebook 1-Tap Sign Up / Sign In (Always Visible) */}
              <div className="space-y-2.5">
                {GOOGLE_CLIENT_ID ? (
                  <div ref={googleBtnRef} className="flex justify-center" />
                ) : (
                  <button
                    type="button"
                    onClick={() => handleOAuthLogin('google')}
                    className="w-full py-2.5 bg-white hover:bg-stone-50 text-slate-800 border border-stone-300 font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
                  >
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                      />
                    </svg>
                    <span>
                      {authMode === 'signup' ? 'Sign up with Google' : 'Continue with Google'}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleOAuthLogin('facebook')}
                  className="w-full py-2.5 bg-[#1877F2] hover:bg-[#166FE5] text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
                >
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <span>
                    {authMode === 'signup' ? 'Sign up with Facebook' : 'Continue with Facebook'}
                  </span>
                </button>
              </div>

              <div className="relative flex items-center py-0.5">
                <div className="grow border-t border-stone-200" />
                <span className="shrink mx-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  or with email
                </span>
                <div className="grow border-t border-stone-200" />
              </div>

              {authStep === 'choose' ? (
                <button
                  type="button"
                  onClick={() => setAuthStep('email')}
                  className="w-full py-2.5 bg-stone-100 hover:bg-stone-200 text-slate-800 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-emerald-800" />
                  <span>
                    {authMode === 'signup' ? 'Sign up with Email & Password' : 'Sign in with Email'}
                  </span>
                </button>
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
                      ? 'Create Account with Email'
                      : 'Sign In with Email'}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* ====================================================================
            MOBILE-ONLY BOTTOM NAVIGATION BAR (HIDDEN ON DESKTOP lg+)
           ==================================================================== */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-stone-200 px-1 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] z-30 flex items-center justify-around">
          {navItems.map((item) => {
            const IconComp = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center justify-center py-1.5 px-1.5 rounded-xl transition-all cursor-pointer min-w-0 ${
                  active ? 'text-emerald-800 font-extrabold' : 'text-slate-500 font-semibold'
                }`}
              >
                <div className="relative">
                  <IconComp className={`w-4 h-4 sm:w-5 sm:h-5 ${active ? 'text-emerald-700' : ''}`} />
                  {item.badge > 0 && (
                    <span className="absolute -top-1.5 -right-2 bg-amber-400 text-emerald-950 font-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-[9.5px] sm:text-[10px] mt-0.5 truncate max-w-[68px]">
                  {item.mobileLabel || item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
