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
  Sparkles,
  AlertCircle,
  ChevronRight,
  Banknote,
  Smartphone,
  SlidersHorizontal,
  Copy,
  Check,
  Store,
  Tag,
  HeartHandshake,
  Briefcase,
  Building2,
  Send,
  Scissors,
  Paintbrush,
  Sprout,
  Truck,
  Bug,
  Layers,
  Globe,
  ChevronDown,
  QrCode,
  Printer,
  Share2,
  Pizza,
  Megaphone
} from 'lucide-react';

// ============================================================================
// SUPABASE LIVE CONNECTION CONFIG (GCASH ONLY + LIVE PROJECT URL)
// ============================================================================

const SUPABASE_CONFIG = {
  projectUrl: 'https://xnkszzmtlusmdqdrgxju.supabase.co',
  publishableKey: 'sb_publishable_Vnr7iH6N9JRFKInAJMOtrw_em97U8ck'
};

const GCASH_INFO = {
  numberDisplay: '0995-779-1723',
  numberRaw: '09957791723',
  accountName: 'TrabahoNow Bukidnon'
};

// ============================================================================
// TRANSLATIONS: BISAYA, TAGALOG, ENGLISH, ILONGGO & MARANAW DICTIONARY
// ============================================================================

const TRANSLATIONS = {
  bisaya: {
    subtitle: 'Micro-Jobs sa Bukidnon',
    shareQrBtn: 'QR Code',
    modeFind: 'Mangita',
    modePro: 'Pro Demo',
    proBannerTitle: 'Pro Demo:',
    proBannerDesc: 'Tan-awa ang mga micro-job requests sa Bukidnon.',
    proBannerBtn: '+ Apil',
    leadsHeader: 'Mga Bag-ong Micro-Job Requests',
    acceptJobBtn: 'Dawata ang Trabaho',
    acceptedBadge: 'Gidawat na',
    allBukidnonOption: 'Tibuok Bukidnon (All LGUs)',
    verifiedBtn: 'Verified',
    searchPlaceholder: 'Pangita pangalan, tubero, gripo, gapas, aircon, yaya...',
    sectorsBtn: '12 Sectors',
    pickMicroJobLabel: 'Pili og Specific Micro-Job',
    clearTask: 'Clear task',
    showingLabel: 'Naay',
    workerSingular: 'trabahante',
    workerPlural: 'ka trabahante',
    inLocation: 'sa',
    resetBtn: 'I-reset',
    emptyTitle: 'Walay nakit-an nga tugma',
    emptyDesc: 'Sulayi og pili ang "Tibuok Bukidnon" o tangtanga ang specific task filter aron makita ang uban pang trabahante.',
    showAllBtn: 'Ipakita Tanan sa Bukidnon',
    jobsDoneLabel: 'ka trabaho nahuman',
    availableBadge: 'Bakante Karon',
    busyBadge: 'Busy Karon',
    baseLabel: 'Base:',
    coversLabel: 'Mo-serbisyo sa:',
    rateLabel: 'Presyo / Starting Rate',
    travelLabel: 'Plete / Gasolina',
    smsCallBtn: 'SMS / Tawag',
    bookNowBtn: 'I-book Karon',
    navMicroJobs: 'Micro-Jobs',
    navHiring: 'Hiring Posts',
    navBookings: 'Bookings',
    navJoin: 'Apil (Pro)',
    hiringHeaderBadge: 'Bukidnon Hiring Board',
    hiringTitle: 'Trabaho sa Tindahan, Farm & Kompanya',
    hiringDesc: 'Mga negosyo, farm, ug contractor sa Bukidnon nga nangita og trabahante.',
    postHiringBtn: '+ Post Hiring',
    requirementsLabel: 'Kinahanglan:',
    slotsSingular: 'bakante',
    slotsPlural: 'ka bakante',
    appliedCountLabel: 'ni-apply',
    appliedStatus: 'Na-send na ang Application',
    applyNowBtn: 'Apply Karon',
    myBookingsTitle: 'Akong mga Booking',
    myBookingsDesc: 'I-track imong micro-job request ug pagbilin og review human sa trabaho.',
    noBookingsTitle: 'Wala pay booking',
    noBookingsDesc: 'Pangita og verified trabahante sa Bukidnon ug pag-book dayon.',
    findWorkerBtn: 'Pangita og Trabahante',
    taskLabel: 'Trabaho:',
    photoAttachedTag: 'Naay Picture sa Problema',
    markCompletedBtn: 'Markaho nga Nahuman',
    leaveReviewBtn: 'Hatag 1–5★ Review',
    reviewedTag: 'Na-review na',
    joinBadge: 'Libre nga Lista sa Bukidnon',
    joinTitle: 'Apil sa TrabahoNow Bukidnon',
    joinDesc: 'Panday, tubero, aircon tech, taga-gapas, yaya, o rider? I-lista imong serbisyo sulod sa 2 minutos. Direktang Cash o GCash ang bayad sa kliyente nimo.',
    publishProBtn: 'I-publish Akong Profile Karon',
    bookModalEyebrow: 'I-book ang Serbisyo',
    yourNameLabel: 'Imong Pangalan *',
    phoneLabel: 'Cellphone Number *',
    townLabel: 'Lungsod / City *',
    barangayLabel: 'Barangay & Purok *',
    landmarkLabel: 'Pinakaduol nga Landmark / Tultol *',
    quickTapLabel: 'Pili og Micro-Job (Quick Tap):',
    issueLabel: 'Unsa ang Ipa-ayo o Ipabuhat? *',
    attachPhotoBtn: 'Butangi og Picture sa Problema (Optional)',
    photoAddedBtn: '✓ Naay Picture sa Problema (I-tap para tangtangon)',
    dayLabel: 'Adlaw',
    timeLabel: 'Oras',
    sendRequestBtn: 'I-send ang Service Request',
    smsFallbackBadge: 'Hinay ang Signal? Text / Tawag Diretso',
    smsTemplateTitle: 'Andam nga Bisaya SMS Template:',
    copySmsBtn: 'Copy SMS',
    copiedSmsBtn: 'Na-copy na!',
    callDirectBtn: 'Tawag Diretso',
    smsBody: (name, cat, town) =>
      `Maayong adlaw ${name}, nakita nako imong profile sa TrabahoNow. Magpa-check unta ko og ${cat} diri sa ${town}.`
  },
  tagalog: {
    subtitle: 'Micro-Jobs sa Bukidnon',
    shareQrBtn: 'QR Code',
    modeFind: 'Maghanap',
    modePro: 'Pro Demo',
    proBannerTitle: 'Pro Demo:',
    proBannerDesc: 'Tingnan ang mga micro-job requests sa Bukidnon.',
    proBannerBtn: '+ Sumali',
    leadsHeader: 'Mga Bagong Micro-Job Requests',
    acceptJobBtn: 'Tanggapin ang Trabaho',
    acceptedBadge: 'Tinanggap na',
    allBukidnonOption: 'Buong Bukidnon (All LGUs)',
    verifiedBtn: 'Verified',
    searchPlaceholder: 'Maghanap ng pangalan, tubero, gripo, tabas, aircon, yaya...',
    sectorsBtn: '12 Sectors',
    pickMicroJobLabel: 'Pumili ng Specific Micro-Job',
    clearTask: 'I-clear',
    showingLabel: 'May',
    workerSingular: 'manggagawa',
    workerPlural: 'na manggagawa',
    inLocation: 'sa',
    resetBtn: 'I-reset',
    emptyTitle: 'Walang nahanap na tugma',
    emptyDesc: 'Subukang piliin ang "Buong Bukidnon" o alisin ang task filter para makita ang iba pang manggagawa.',
    showAllBtn: 'Ipakita Lahat sa Bukidnon',
    jobsDoneLabel: 'na trabaho natapos',
    availableBadge: 'Available Ngayon',
    busyBadge: 'Busy Ngayon',
    baseLabel: 'Base:',
    coversLabel: 'Sakop na lugar:',
    rateLabel: 'Presyo / Starting Rate',
    travelLabel: 'Pamasahe / Gasolina',
    smsCallBtn: 'SMS / Tawag',
    bookNowBtn: 'I-book Ngayon',
    navMicroJobs: 'Micro-Jobs',
    navHiring: 'Hiring Posts',
    navBookings: 'Bookings',
    navJoin: 'Sumali (Pro)',
    hiringHeaderBadge: 'Bukidnon Hiring Board',
    hiringTitle: 'Trabaho sa Tindahan, Farm at Kompanya',
    hiringDesc: 'Mga negosyo, farm, at contractor sa Bukidnon na naghahanap ng tauhan.',
    postHiringBtn: '+ Mag-post',
    requirementsLabel: 'Kailangan:',
    slotsSingular: 'bakante',
    slotsPlural: 'na bakante',
    appliedCountLabel: 'nag-apply',
    appliedStatus: 'Naipadala na ang Application',
    applyNowBtn: 'Mag-apply Ngayon',
    myBookingsTitle: 'Aking mga Booking',
    myBookingsDesc: 'I-track ang iyong micro-job request at mag-iwan ng review pagkatapos.',
    noBookingsTitle: 'Wala pang booking',
    noBookingsDesc: 'Maghanap ng verified manggagawa sa Bukidnon at mag-book agad.',
    findWorkerBtn: 'Maghanap ng Trabahador',
    taskLabel: 'Trabaho:',
    photoAttachedTag: 'May Picture ng Problema',
    markCompletedBtn: 'Markahang Tapos Na',
    leaveReviewBtn: 'Magbigay ng 1–5★ Review',
    reviewedTag: 'Na-review na',
    joinBadge: 'Libreng Listahan sa Bukidnon',
    joinTitle: 'Sumali sa TrabahoNow Bukidnon',
    joinDesc: 'Karpintero, tubero, aircon tech, taga-tabas, yaya, o rider? Ilista ang serbisyo sa loob ng 2 minuto. Direktang Cash o GCash ang bayad sa iyo.',
    publishProBtn: 'I-publish ang Aking Profile',
    bookModalEyebrow: 'I-book ang Serbisyo',
    yourNameLabel: 'Iyong Pangalan *',
    phoneLabel: 'Cellphone Number *',
    townLabel: 'Bayan / Lungsod *',
    barangayLabel: 'Barangay at Purok *',
    landmarkLabel: 'Pinakamalapit na Landmark *',
    quickTapLabel: 'Pumili ng Micro-Job (Quick Tap):',
    issueLabel: 'Ano ang Ipapaayos o Ipaggagawa? *',
    attachPhotoBtn: 'Maglagay ng Picture ng Problema (Optional)',
    photoAddedBtn: '✓ May Picture ng Problema (I-tap para alisin)',
    dayLabel: 'Araw',
    timeLabel: 'Oras',
    sendRequestBtn: 'Ipadala ang Service Request',
    smsFallbackBadge: 'Mahina ang Signal? Text / Tawag Direkta',
    smsTemplateTitle: 'Handang Tagalog SMS Template:',
    copySmsBtn: 'Kopyahin SMS',
    copiedSmsBtn: 'Nakopya na!',
    callDirectBtn: 'Tumawag Direkta',
    smsBody: (name, cat, town) =>
      `Magandang araw ${name}, nakita ko ang profile mo sa TrabahoNow. Magpapa-check sana ako ng ${cat} dito sa ${town}.`
  },
  english: {
    subtitle: 'Micro-Jobs sa Bukidnon',
    shareQrBtn: 'QR Code',
    modeFind: 'Find Pros',
    modePro: 'Pro Demo',
    proBannerTitle: 'Pro Demo:',
    proBannerDesc: 'View and accept live micro-job requests across Bukidnon.',
    proBannerBtn: '+ Join',
    leadsHeader: 'New Bukidnon Micro-Job Requests',
    acceptJobBtn: 'Accept Job',
    acceptedBadge: 'Accepted',
    allBukidnonOption: 'All Bukidnon (All LGUs)',
    verifiedBtn: 'Verified',
    searchPlaceholder: 'Search name, plumber, faucet, grass cutter, aircon, yaya...',
    sectorsBtn: '12 Sectors',
    pickMicroJobLabel: 'Pick a Specific Micro-Job',
    clearTask: 'Clear task',
    showingLabel: 'Showing',
    workerSingular: 'worker',
    workerPlural: 'workers',
    inLocation: 'in',
    resetBtn: 'Reset',
    emptyTitle: 'No matching workers found',
    emptyDesc: 'Try selecting "All Bukidnon" or clearing your task filter to view nearby workers.',
    showAllBtn: 'Show All in Bukidnon',
    jobsDoneLabel: 'jobs completed',
    availableBadge: 'Available Now',
    busyBadge: 'Busy Now',
    baseLabel: 'Base:',
    coversLabel: 'Service areas:',
    rateLabel: 'Starting Rate',
    travelLabel: 'Travel / Gas Fee',
    smsCallBtn: 'SMS / Call',
    bookNowBtn: 'Book Now',
    navMicroJobs: 'Micro-Jobs',
    navHiring: 'Hiring Posts',
    navBookings: 'Bookings',
    navJoin: 'Join (Pro)',
    hiringHeaderBadge: 'Bukidnon Hiring Board',
    hiringTitle: 'Store, Farm & Company Job Openings',
    hiringDesc: 'Local businesses, farms, and contractors in Bukidnon hiring workers.',
    postHiringBtn: '+ Post Job',
    requirementsLabel: 'Requirements:',
    slotsSingular: 'slot open',
    slotsPlural: 'slots open',
    appliedCountLabel: 'applied',
    appliedStatus: 'Application Sent',
    applyNowBtn: 'Apply Now',
    myBookingsTitle: 'My Bookings',
    myBookingsDesc: 'Track your micro-job requests and leave a verified review afterward.',
    noBookingsTitle: 'No bookings yet',
    noBookingsDesc: 'Find verified workers in Bukidnon and book a service in seconds.',
    findWorkerBtn: 'Find Workers',
    taskLabel: 'Task:',
    photoAttachedTag: 'Problem Photo Attached',
    markCompletedBtn: 'Mark Completed',
    leaveReviewBtn: 'Leave 1–5★ Review',
    reviewedTag: 'Reviewed',
    joinBadge: 'Free Listing in Bukidnon',
    joinTitle: 'Join TrabahoNow Bukidnon',
    joinDesc: 'Carpenter, plumber, aircon tech, grass cutter, yaya, or rider? List your service in 2 minutes. Clients pay you directly in Cash or GCash.',
    publishProBtn: 'Publish My Profile Now',
    bookModalEyebrow: 'Book Micro-Service',
    yourNameLabel: 'Your Full Name *',
    phoneLabel: 'Mobile Number *',
    townLabel: 'Municipality / City *',
    barangayLabel: 'Barangay & Purok *',
    landmarkLabel: 'Nearest Landmark / Directions *',
    quickTapLabel: 'Select Micro-Job (Quick Tap):',
    issueLabel: 'What Needs Fixing or Doing? *',
    attachPhotoBtn: 'Attach Photo of Problem (Optional)',
    photoAddedBtn: '✓ Problem Photo Attached (Tap to remove)',
    dayLabel: 'Preferred Day',
    timeLabel: 'Time Window',
    sendRequestBtn: 'Send Service Request',
    smsFallbackBadge: 'Weak Signal? Text / Call Directly',
    smsTemplateTitle: 'Ready-to-Send English SMS Template:',
    copySmsBtn: 'Copy SMS',
    copiedSmsBtn: 'Copied!',
    callDirectBtn: 'Call Directly',
    smsBody: (name, cat, town) =>
      `Good day ${name}, I saw your profile on TrabahoNow. I would like to inquire about ${cat} service here in ${town}.`
  },
  ilonggo: {
    subtitle: 'Micro-Jobs sa Bukidnon',
    shareQrBtn: 'QR Code',
    modeFind: 'Mangita',
    modePro: 'Pro Demo',
    proBannerTitle: 'Pro Demo:',
    proBannerDesc: 'Tan-awa ang mga micro-job requests sa Bukidnon.',
    proBannerBtn: '+ Upod',
    leadsHeader: 'Mga Bag-o nga Micro-Job Requests',
    acceptJobBtn: 'Batuna ang Ubra',
    acceptedBadge: 'Nabatunan na',
    allBukidnonOption: 'Bug-os Bukidnon (All LGUs)',
    verifiedBtn: 'Verified',
    searchPlaceholder: 'Pangita ngalan, tubero, gripo, gapas, aircon, yaya...',
    sectorsBtn: '12 Sectors',
    pickMicroJobLabel: 'Pili sang Specific Micro-Job',
    clearTask: 'I-clear',
    showingLabel: 'May',
    workerSingular: 'manug-ubra',
    workerPlural: 'ka manug-ubra',
    inLocation: 'sa',
    resetBtn: 'I-reset',
    emptyTitle: 'Wala sang nakita nga tugma',
    emptyDesc: 'Tilawi pilion ang "Bug-os Bukidnon" ukon kuhaa ang task filter agud makita ang iban pa nga manug-ubra.',
    showAllBtn: 'Ipakita Tanan sa Bukidnon',
    jobsDoneLabel: 'ka ubra natapos',
    availableBadge: 'Bakante Subong',
    busyBadge: 'Busy Subong',
    baseLabel: 'Base:',
    coversLabel: 'Naga-serbisyo sa:',
    rateLabel: 'Presyo / Starting Rate',
    travelLabel: 'Plete / Gasolina',
    smsCallBtn: 'SMS / Tawag',
    bookNowBtn: 'I-book Subong',
    navMicroJobs: 'Micro-Jobs',
    navHiring: 'Hiring Posts',
    navBookings: 'Bookings',
    navJoin: 'Upod (Pro)',
    hiringHeaderBadge: 'Bukidnon Hiring Board',
    hiringTitle: 'Ubra sa Tindahan, Farm & Kompanya',
    hiringDesc: 'Mga negosyo, farm, kag contractor sa Bukidnon nga nagapangita sang trabahante.',
    postHiringBtn: '+ Post Hiring',
    requirementsLabel: 'Kinahanglan:',
    slotsSingular: 'bakante',
    slotsPlural: 'ka bakante',
    appliedCountLabel: 'nag-apply',
    appliedStatus: 'Napadala na ang Application',
    applyNowBtn: 'Apply Subong',
    myBookingsTitle: 'Akong mga Booking',
    myBookingsDesc: 'I-track ang imo micro-job request kag magbilin sang review pagkatapos sang ubra.',
    noBookingsTitle: 'Wala pa sang booking',
    noBookingsDesc: 'Pangita sang verified manug-ubra sa Bukidnon kag mag-book dayon.',
    findWorkerBtn: 'Mangita sang Manug-ubra',
    taskLabel: 'Ubra:',
    photoAttachedTag: 'May Picture sang Problema',
    markCompletedBtn: 'Markahi nga Tapos Na',
    leaveReviewBtn: 'Maghatag 1–5★ Review',
    reviewedTag: 'Na-review na',
    joinBadge: 'Libre nga Lista sa Bukidnon',
    joinTitle: 'Upod sa TrabahoNow Bukidnon',
    joinDesc: 'Panday, tubero, aircon tech, manug-gapas, yaya, ukon rider? Ilista ang imo serbisyo sa sulod sang 2 minutos. Direkta nga Cash ukon GCash ang bayad sa imo.',
    publishProBtn: 'I-publish ang Akon Profile Subong',
    bookModalEyebrow: 'I-book ang Serbisyo',
    yourNameLabel: 'Imo Pangalan *',
    phoneLabel: 'Cellphone Number *',
    townLabel: 'Banwa / Syudad *',
    barangayLabel: 'Barangay & Purok *',
    landmarkLabel: 'Pinakamalapit nga Landmark / Tultol *',
    quickTapLabel: 'Pili sang Micro-Job (Quick Tap):',
    issueLabel: 'Ano ang Ipa-ayo ukon Ipahimo? *',
    attachPhotoBtn: 'Butangi sang Picture sang Problema (Optional)',
    photoAddedBtn: '✓ May Picture sang Problema (I-tap agud kuhaon)',
    dayLabel: 'Adlaw',
    timeLabel: 'Oras',
    sendRequestBtn: 'Ipadala ang Service Request',
    smsFallbackBadge: 'Mahina ang Signal? Text / Tawag Direkta',
    smsTemplateTitle: 'Handa nga Ilonggo SMS Template:',
    copySmsBtn: 'Kopya SMS',
    copiedSmsBtn: 'Nakopya na!',
    callDirectBtn: 'Tawag Direkta',
    smsBody: (name, cat, town) =>
      `Maayong adlaw ${name}, nakita ko ang imo profile sa TrabahoNow. Mapa-check kuntani ako sang ${cat} diri sa ${town}.`
  },
  maranaw: {
    subtitle: 'Micro-Jobs sa Bukidnon',
    shareQrBtn: 'QR Code',
    modeFind: 'Pagilay',
    modePro: 'Pro Demo',
    proBannerTitle: 'Pro Demo:',
    proBannerDesc: 'Payaga so mga micro-job requests sa Bukidnon.',
    proBannerBtn: '+ Somoled',
    leadsHeader: 'Mga Bag-o a Micro-Job Requests',
    acceptJobBtn: 'Tarima-a so Galbk',
    acceptedBadge: 'Piyakayon',
    allBukidnonOption: 'Boon a Bukidnon (All LGUs)',
    verifiedBtn: 'Verified',
    searchPlaceholder: 'Pagilay ngaran, tubero, gripo, gapas, aircon, yaya...',
    sectorsBtn: '12 Sectors',
    pickMicroJobLabel: 'Pilii so Specific Micro-Job',
    clearTask: 'Clear task',
    showingLabel: 'Aaden so',
    workerSingular: 'panggagalbk',
    workerPlural: 'a panggagalbk',
    inLocation: 'sa',
    resetBtn: 'I-reset',
    emptyTitle: 'Da matoon a maparowa',
    emptyDesc: 'Cubai pilii so "Boon a Bukidnon" odi na kowa-a so task filter ka an makaylay so salakhen a panggagalbk.',
    showAllBtn: 'Payaga Langon sa Bukidnon',
    jobsDoneLabel: 'a galbk miyapasad',
    availableBadge: 'Aaden Imanto',
    busyBadge: 'Busy Imanto',
    baseLabel: 'Base:',
    coversLabel: 'Pagsirbiyan:',
    rateLabel: 'Presyo / Starting Rate',
    travelLabel: 'Plete / Gasolina',
    smsCallBtn: 'SMS / Tawag',
    bookNowBtn: 'I-book Imanto',
    navMicroJobs: 'Micro-Jobs',
    navHiring: 'Hiring Posts',
    navBookings: 'Bookings',
    navJoin: 'Somoled (Pro)',
    hiringHeaderBadge: 'Bukidnon Hiring Board',
    hiringTitle: 'Galbk sa Tindahan, Farm & Kompanya',
    hiringDesc: 'Mga negosyo, farm, ago contractor sa Bukidnon a phangilay sa panggagalbk.',
    postHiringBtn: '+ Post Hiring',
    requirementsLabel: 'Kailangan:',
    slotsSingular: 'bakante',
    slotsPlural: 'a bakante',
    appliedCountLabel: 'miyag-apply',
    appliedStatus: 'Miyakayon so Application',
    applyNowBtn: 'Apply Imanto',
    myBookingsTitle: 'Akong mga Booking',
    myBookingsDesc: 'I-track so booking niyo ago magbilin sa review oriyan o galbk.',
    noBookingsTitle: 'Da pay a booking',
    noBookingsDesc: 'Pagilay sa verified panggagalbk sa Bukidnon ago mag-book dayon.',
    findWorkerBtn: 'Pagilay sa Panggagalbk',
    taskLabel: 'Galbk:',
    photoAttachedTag: 'Aaden a Picture o Problema',
    markCompletedBtn: 'Tanda-an a Miyapasad',
    leaveReviewBtn: 'Bgay sa 1–5★ Review',
    reviewedTag: 'Miyareview ron',
    joinBadge: 'Libre a Lista sa Bukidnon',
    joinTitle: 'Somoled sa TrabahoNow Bukidnon',
    joinDesc: 'Panday, tubero, aircon tech, taga-gapas, yaya, odi na rider? Ilista so serbisyo niyo sa sold o 2 minutos. Direct Cash odi na GCash so bayad.',
    publishProBtn: 'I-publish so Profile Ko Imanto',
    bookModalEyebrow: 'I-book so Serbisyo',
    yourNameLabel: 'Ingaran Niyo *',
    phoneLabel: 'Cellphone Number *',
    townLabel: 'Lungsod / City *',
    barangayLabel: 'Barangay & Purok *',
    landmarkLabel: 'Pinakamarani a Landmark *',
    quickTapLabel: 'Pilii so Micro-Job (Quick Tap):',
    issueLabel: 'Antonaya so Pakapamili odi na Galbkoon? *',
    attachPhotoBtn: 'Btan sa Picture o Problema (Optional)',
    photoAddedBtn: '✓ Aaden a Picture o Problema (I-tap ka an makowa)',
    dayLabel: 'Along',
    timeLabel: 'Oras',
    sendRequestBtn: 'Ipadala so Service Request',
    smsFallbackBadge: 'Maloya so Signal? Text / Tawag Direct',
    smsTemplateTitle: 'Ready a Maranaw SMS Template:',
    copySmsBtn: 'Copy SMS',
    copiedSmsBtn: 'Miyakopya ron!',
    callDirectBtn: 'Tawag Direct',
    smsBody: (name, cat, town) =>
      `Assalamu alaikum ${name}, miyaylay aken so profile niyo sa TrabahoNow. Phag-check aken so ${cat} sia sa ${town}.`
  }
};

// ============================================================================
// DATA: BUKIDNON LGUs, TOP 15 MICRO-JOB CATEGORIES & ALL 12 SECTORS
// ============================================================================

const INITIAL_LOCAL_ADS = [
  {
    id: 'ad-pizza-1',
    businessName: 'Bukidnon Brick-Oven & Barkada Pizza',
    categoryLabel: 'Food & Pizza Promo',
    tagline: 'Buy 1 Take 1 Overload Pizza + Free Delivery via TrabahoNow Pabili Riders!',
    towns: 'Poblacion, Quezon & Valencia City',
    promoCode: 'PIZZA50',
    promoNote: '₱50 OFF + Free Delivery sa tanan TrabahoNow users',
    contact: '0917-884-2109',
    featured: true
  },
  {
    id: 'sponsor-1',
    businessName: 'Bukidnon Builders & Hardware Supply',
    categoryLabel: 'Hardware & Materials',
    tagline: 'Tubo, Water Pump, Breaker, Pintura, Kahoy & Solar Parts',
    towns: 'Branches sa Quezon (Poblacion) ug Valencia City',
    promoCode: 'TRABAHONOW5',
    promoNote: '5% OFF sa plumbing, electrical & carpentry materials sa TrabahoNow bookings',
    contact: '0917-550-2190',
    featured: true
  }
];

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

const PRIORITY_CATEGORIES = [
  {
    id: 'All',
    label: 'Tanan (All)',
    icon: Wrench,
    microJobs: []
  },
  {
    id: 'Aircon & Ref',
    label: '01 Aircon & Ref',
    icon: Snowflake,
    microJobs: [
      'Window aircon general cleaning',
      'Split-type chemical wash',
      'Freon recharge / leak check',
      'Aircon installation',
      'Chest freezer / ref repair'
    ]
  },
  {
    id: 'Plumbing / Tubero',
    label: '02 Plumbing / Tubero',
    icon: Droplets,
    microJobs: [
      'Ayohon ang nagtulo nga gripo',
      'Barado nga lababo / CR',
      'Install / repair water pump',
      'Ilis og tubo / shower',
      'Septic tank check-up'
    ]
  },
  {
    id: 'Electrical & Solar',
    label: '03 Electrical & Solar',
    icon: Zap,
    microJobs: [
      'Breaker / short circuit check',
      'Install outlet, switch & suga',
      'House rewiring / sub-meter',
      'Solar panel & inverter setup',
      'CCTV & Wi-Fi installation'
    ]
  },
  {
    id: 'Motor & Auto Repair',
    label: '04 Motor & Auto',
    icon: Car,
    microJobs: [
      'Change engine oil & tune-up',
      'Flat tire rescue / vulcanize',
      'Change brake pads / battery',
      'Motor & multicab wiring',
      'Home-service car wash'
    ]
  },
  {
    id: 'Carpentry / Panday',
    label: '05 Panday / Carpentry',
    icon: Hammer,
    microJobs: [
      'Tapak sa tulo sa atop / gutter',
      'Ayo sa pultahan, lock & cabinet',
      'PVC / gypsum ceiling repair',
      'Glass & aluminum window',
      'Furniture assembly / repair'
    ]
  },
  {
    id: 'Welding & Metal',
    label: '06 Welding',
    icon: Sparkles,
    microJobs: [
      'Steel gate & window grills',
      'Koral / metal fence repair',
      'Roof truss & welding repair',
      'Farm trailer / motor bracket'
    ]
  },
  {
    id: 'House Cleaning',
    label: '07 House Cleaning',
    icon: Home,
    microJobs: [
      'General house cleaning',
      'Deep clean CR & kusina',
      'Sofa, kutson & carpet wash',
      'Water tank & roof cleaning',
      'Move-in / post-construction clean'
    ]
  },
  {
    id: 'Grass Cutting & Farm',
    label: '08 Taga-Gapas / Farm',
    icon: Sprout,
    microJobs: [
      'Grass cutting / taga-gapas',
      'Tree pruning / chainsaw cut',
      'Land clearing / farm laborer',
      'Brush cutter / tractor repair',
      'Irrigation & garden setup'
    ]
  },
  {
    id: 'Painting & Mason',
    label: '09 Pintor & Mason',
    icon: Paintbrush,
    microJobs: [
      'Interior & exterior repainting',
      'CHB laying / semento repair',
      'Floor & bathroom tile setting',
      'Plastering / concrete finish'
    ]
  },
  {
    id: 'Appliance & Tech',
    label: '10 Appliance & Tech',
    icon: Tv,
    microJobs: [
      'Washing machine repair',
      'TV, electric fan & rice cooker',
      'Laptop / cellphone repair',
      'Logo, tarpaulin & printing'
    ]
  },
  {
    id: 'Delivery & Pabili',
    label: '11 Delivery & Pabili',
    icon: Truck,
    microJobs: [
      'Motor pabili / grocery errand',
      'Water & LPG tank delivery',
      'Lipat-bahay / multicab rent',
      'Garbage / junk hauling'
    ]
  },
  {
    id: 'Yaya & Store Help',
    label: '12 Yaya & Bantay Tindahan',
    icon: HeartHandshake,
    microJobs: [
      'Bantay tindahan / cashier',
      'Yaya / babysitter (stay-out/in)',
      'Labandera / plantsadora',
      'Part-time cook / elderly care'
    ]
  },
  {
    id: 'Beauty & Personal',
    label: '13 Home Beauty & Tailor',
    icon: Scissors,
    microJobs: [
      'Home-service gupit / barber',
      'Manicure, pedicure & facial',
      'Home-service masahe',
      'Tahian / clothing alteration'
    ]
  },
  {
    id: 'Pest & Events',
    label: '14 Pest Control & Events',
    icon: Bug,
    microJobs: [
      'Anay / termite treatment',
      'Tent, lamesa & lingkuranan setup',
      'Lights & sound system',
      'Event catering / waiter helper'
    ]
  }
];

const ALL_TWELVE_SECTORS = [
  {
    sector: '1. Home Repair & Maintenance',
    roles: 'Aircon Tech, Plumber, Electrician, Carpenter, Welder, Mason, Painter, Roofer, Glass & Aluminum Installer, Ceiling & Tile Setter, Locksmith, Water Pump Tech'
  },
  {
    sector: '2. Motorcycle & Automotive',
    roles: 'Motorcycle Mechanic, Motor Electrician, Vulcanizer, Mobile Rescue, Car Mechanic, Car Aircon, Car Wash, Auto Detailing, Tractor & Chainsaw Mechanic'
  },
  {
    sector: '3. Electrical, Electronics & Appliance',
    roles: 'Ref & Washing Machine Repair, TV, Electric Fan, Rice Cooker, Generator, Solar Panel & Inverter Installer, CCTV, Wi-Fi, Laptop & Cellphone Tech'
  },
  {
    sector: '4. Household Cleaning Services',
    roles: 'House Cleaner, Deep Cleaning, CR & Kitchen Clean, Sofa & Mattress Wash, Water Tank & Septic Cleaning, Pressure Washing, Post-Construction Clean'
  },
  {
    sector: '5. Gardening, Landscaping & Farm (Bukidnon)',
    roles: 'Taga-Gapas / Grass Cutter, Chainsaw Operator, Farm Laborer, Land Clearing, Tractor/Harvester Operator, Irrigation, Sprayer, Animal/Poultry Caretaker'
  },
  {
    sector: '6. Construction & Skilled Labor',
    roles: 'Construction Laborer, Mason, Carpenter, Steelman/Rebar, Welder, Scaffolding, Roofer, Tile & Concrete Finisher, Backhoe & Mini Dump Truck Operator'
  },
  {
    sector: '7. Delivery, Transport & Hauling',
    roles: 'Motorcycle Rider, Pabili Service, Grocery/Food/Water/LPG Delivery, Lipat-Bahay, Junk Hauling, Multicab & Small Truck Rental, Roadside Rescue'
  },
  {
    sector: '8. Personal & Household Assistance',
    roles: 'Yaya / Babysitter, Kasambahay, Bantay Tindahan, Labandera, Plantsadora, Part-Time Cook, Elderly Companion, Pet Sitter, Errand Runner'
  },
  {
    sector: '9. Beauty & Personal Services',
    roles: 'Home-Service Barber & Hairstylist, Makeup Artist, Nail Tech / Manicurist, Massage Therapist, Facial Cleaning, Dressmaker / Tailor, Shoe/Bag Repair'
  },
  {
    sector: '10. Computer, Digital & Creative',
    roles: 'Graphic & Logo Designer, Tarpaulin Layout, Video Editor, Photographer, Social Media Manager, Data Encoder, Resume/Typing, Printing, Web Dev'
  },
  {
    sector: '11. Events & On-Demand Services',
    roles: 'Event Setup Worker, Tent/Table/Chair Setup, Sound System & Lights, DJ, Event Photographer, Catering Assistant, Waiter, Balloon & Cake Decorator'
  },
  {
    sector: '12. Other Useful Bukidnon Micro-Jobs',
    roles: 'Pest & Termite Control, Water Refilling Tech, Water Filter Installer, Fishpond & Pool Cleaner, Signage/Tarpaulin Installer, Blinds & Solar Light Setup'
  }
];

const INITIAL_WORKERS = [
  {
    id: 'tech-1',
    displayName: 'Junry Magbanua',
    initials: 'JM',
    avatarBg: 'bg-emerald-700',
    category: 'Aircon & Ref',
    baseMunicipality: 'Quezon',
    baseBarangay: 'Brgy. Butong',
    coveredTowns: ['Quezon', 'Maramag', 'Don Carlos'],
    startingRate: 'Sugod ₱500',
    rateDetail: 'per window aircon cleaning',
    travelFee: '+₱100 gawas sa Poblacion / Butong',
    verifiedId: true,
    featuredPro: true,
    credentialBadge: 'TESDA RAC Servicing NC II',
    rating: 4.9,
    jobsCompleted: 142,
    availableToday: true,
    phone: '0917-842-3190',
    microServices: ['Window aircon general cleaning', 'Split-type chemical wash', 'Freon recharge / leak check', 'Chest freezer / ref repair'],
    bio: 'Limpyo og window ug split-type aircon, freon recharge, ug ayo sa chest freezer sa tindahan. Paspas moresponde along Sayre Highway.',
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
    startingRate: 'Sugod ₱450',
    rateDetail: 'check-up & minor breaker fix',
    travelFee: '+₱150 gawas sa Valencia proper',
    verifiedId: true,
    featuredPro: true,
    credentialBadge: 'TESDA EIM NC II & Solar',
    rating: 4.9,
    jobsCompleted: 198,
    availableToday: true,
    phone: '0935-610-8821',
    microServices: ['Breaker / short circuit check', 'Install outlet, switch & suga', 'Solar panel & inverter setup', 'CCTV & Wi-Fi installation'],
    bio: 'House rewiring, breaker troubleshooting, CCTV, ug off-grid/hybrid solar setup para sa balay, tindahan, ug farm.',
    reviews: [
      { id: 'r2', author: 'Allan P. (Valencia)', rating: 5, text: 'Limpyo ang wiring ug klaro mo-explain sa solar load.' }
    ]
  },
  {
    id: 'tech-3',
    displayName: 'Dante "Tubero" Sumalpong',
    initials: 'DS',
    avatarBg: 'bg-teal-700',
    category: 'Plumbing / Tubero',
    baseMunicipality: 'Maramag',
    baseBarangay: 'Brgy. Dologon',
    coveredTowns: ['Maramag', 'Quezon', 'Valencia City', 'Don Carlos'],
    startingRate: 'Sugod ₱350',
    rateDetail: 'check-up & water pump priming',
    travelFee: 'Free sulod sa Dologon & South Poblacion',
    verifiedId: true,
    featuredPro: false,
    credentialBadge: 'TESDA Plumbing NC II',
    rating: 4.8,
    jobsCompleted: 115,
    availableToday: true,
    phone: '0926-491-7704',
    microServices: ['Ayohon ang nagtulo nga gripo', 'Barado nga lababo / CR', 'Install / repair water pump', 'Ilis og tubo / shower'],
    bio: 'Ayo sa jetmatic, pressure tank water pump, buslot nga tubo, ug barado nga lababo o CR palibot sa CMU ug Maramag.',
    reviews: [
      { id: 'r3', author: 'Gina L. (Musuan)', rating: 5, text: 'Naayo dayon among water pump nga walay tubig sukad gahapon.' }
    ]
  },
  {
    id: 'tech-4',
    displayName: 'Bongbong Alcantara',
    initials: 'BA',
    avatarBg: 'bg-slate-700',
    category: 'Motor & Auto Repair',
    baseMunicipality: 'Quezon',
    baseBarangay: 'Poblacion',
    coveredTowns: ['Quezon', 'Maramag', 'Don Carlos', 'Kibawe'],
    startingRate: 'Sugod ₱300',
    rateDetail: 'home tune-up & roadside rescue',
    travelFee: '+₱100 matag 10km gawas sa Poblacion',
    verifiedId: true,
    featuredPro: false,
    credentialBadge: 'TESDA Automotive NC II',
    rating: 4.7,
    jobsCompleted: 89,
    availableToday: true,
    phone: '0906-733-5129',
    microServices: ['Change engine oil & tune-up', 'Flat tire rescue / vulcanize', 'Change brake pads / battery', 'Motor & multicab wiring'],
    bio: 'Home-service motor ug multicab tune-up, change oil, wiring, ug emergency rescue kung ma-flatan o ma-lowbat sa dalan.',
    reviews: []
  },
  {
    id: 'tech-5',
    displayName: 'Noli Tampus (Panday & Welder)',
    initials: 'NT',
    avatarBg: 'bg-orange-700',
    category: 'Carpentry / Panday',
    baseMunicipality: 'Don Carlos',
    baseBarangay: 'Poblacion Sur',
    coveredTowns: ['Don Carlos', 'Maramag', 'Quezon', 'Pangantucan', 'Kibawe'],
    startingRate: 'Sugod ₱600 / adlaw',
    rateDetail: 'adlawan o pakyaw estimate',
    travelFee: 'Free ocular sukod sa Don Carlos & Maramag',
    verifiedId: true,
    featuredPro: false,
    credentialBadge: 'TESDA Carpentry & SMAW NC II',
    rating: 4.8,
    jobsCompleted: 74,
    availableToday: true,
    phone: '0955-209-4418',
    microServices: ['Tapak sa tulo sa atop / gutter', 'Ayo sa pultahan, lock & cabinet', 'PVC / gypsum ceiling repair', 'Steel gate & window grills'],
    bio: 'Panday ug welder: tapak sa tulo sa atop, kisame, cabinet, steel gate, ug extension sa balay o tindahan.',
    reviews: []
  },
  {
    id: 'tech-farm-1',
    displayName: 'Kuya Dodong Lapinig',
    initials: 'DL',
    avatarBg: 'bg-lime-700',
    category: 'Grass Cutting & Farm',
    baseMunicipality: 'Quezon',
    baseBarangay: 'Brgy. Salawagan',
    coveredTowns: ['Quezon', 'Maramag', 'Don Carlos', 'Valencia City'],
    startingRate: 'Sugod ₱450 / adlaw',
    rateDetail: 'naay kaugalingong brush cutter / chainsaw',
    travelFee: '+₱100 gasolina kung layo sa highway',
    verifiedId: true,
    featuredPro: false,
    credentialBadge: 'Brgy. Clearance & Valid ID Verified',
    rating: 4.9,
    jobsCompleted: 93,
    availableToday: true,
    phone: '0946-812-3044',
    microServices: ['Grass cutting / taga-gapas', 'Tree pruning / chainsaw cut', 'Land clearing / farm laborer', 'Irrigation & garden setup'],
    bio: 'Taga-gapas sa nataran, lote, o farm gamit ang grass cutter. Modawat sab og putol sa kahoy (chainsaw), limpyo sa kanal, ug farm labor.',
    reviews: [
      { id: 'r-f1', author: 'Engr. Lito (Quezon)', rating: 5, text: 'Paspas ug limpyo kaayo mo-gapas sa among 1-hectare nga lote.' }
    ]
  },
  {
    id: 'help-1',
    displayName: 'Ate Jocelyn B. Manlapaz',
    initials: 'JM',
    avatarBg: 'bg-rose-700',
    category: 'Yaya & Store Help',
    baseMunicipality: 'Quezon',
    baseBarangay: 'Brgy. Poblacion',
    coveredTowns: ['Quezon', 'Maramag'],
    startingRate: '₱400 / adlaw',
    rateDetail: 'stay-out yaya / bantay tindahan / laba',
    travelFee: 'Free plete sulod sa Poblacion & Butong',
    verifiedId: true,
    featuredPro: false,
    credentialBadge: 'Brgy. & Police Clearance Verified',
    rating: 5.0,
    jobsCompleted: 38,
    availableToday: true,
    phone: '0927-614-9082',
    microServices: ['Yaya / babysitter (stay-out/in)', 'Bantay tindahan / cashier', 'Labandera / plantsadora', 'Part-time cook / elderly care'],
    bio: '5 ka tuig nga experience sa pag-alaga og bata, bantay tindahan, luto, ug laba. Naa nay Brgy. ug Police Clearance.',
    reviews: [
      { id: 'r-h1', author: 'Ma’am Kristine (Quezon)', rating: 5, text: 'Buotan kaayo sa mga bata ug kasaligan gyud sa balay.' }
    ]
  },
  {
    id: 'rider-1',
    displayName: 'Mark Anthony "Pabili" Gomez',
    initials: 'MG',
    avatarBg: 'bg-sky-700',
    category: 'Delivery & Pabili',
    baseMunicipality: 'Valencia City',
    baseBarangay: 'Poblacion',
    coveredTowns: ['Valencia City', 'Maramag', 'Quezon', 'Lantapan'],
    startingRate: 'Sugod ₱60 / trip',
    rateDetail: 'pabili sa merkado, grocery, water & LPG',
    travelFee: '+₱15/km gawas sa Poblacion',
    verifiedId: true,
    featuredPro: false,
    credentialBadge: 'Pro Driver License & Brgy. Clearance',
    rating: 4.9,
    jobsCompleted: 214,
    availableToday: true,
    phone: '0938-902-7712',
    microServices: ['Motor pabili / grocery errand', 'Water & LPG tank delivery', 'Lipat-bahay / multicab rent'],
    bio: 'Sugo sa merkado, palit og tambal o hardware parts, hatod og tubig/LPG, ug naa sab multicab para lipat-bahay.',
    reviews: []
  }
];

const INITIAL_COMPANY_JOBS = [
  {
    id: 'JOB-101',
    companyName: 'Bukidnon Agri-Vet & Farm Supply',
    verifiedBusiness: true,
    title: '2 Store Helpers / Bantay Tindahan & Kargador',
    jobType: 'Full-Time',
    municipality: 'Quezon',
    barangay: 'Poblacion (Duol sa Merkado)',
    payRate: '₱450 / adlaw + Libreng Paniudto',
    slots: 2,
    requirements: 'Valid ID, Brgy. Clearance, kabalo mo-ihap og sako/feeds ug moatiman sa customer.',
    postedAt: '2 ka oras ang milabay',
    contactPhone: '0917-332-8910',
    applicantsCount: 4
  },
  {
    id: 'JOB-102',
    companyName: 'Highland Concrete & Builders Corp.',
    verifiedBusiness: true,
    title: '5 Panday ug 3 Welder (Pakyaw / Adlawan)',
    jobType: 'Contract / Pakyaw',
    municipality: 'Valencia City',
    barangay: 'Brgy. Bagontaas',
    payRate: '₱650 – ₱750 / adlaw (Weekly Sweldo)',
    slots: 8,
    requirements: 'Naay kaugalingong basic hand tools, kasaligan sa oras, ug naay experience sa roofing/trusses.',
    postedAt: 'Kagahapon',
    contactPhone: '0936-910-4421',
    applicantsCount: 7
  },
  {
    id: 'JOB-103',
    companyName: 'Dologon Pineapple & Corn Growers Coop',
    verifiedBusiness: true,
    title: 'Multicab / Elf Delivery Driver (Bukidnon Route)',
    jobType: 'Full-Time',
    municipality: 'Maramag',
    barangay: 'Brgy. Dologon',
    payRate: '₱550 / adlaw + Trip Allowance',
    slots: 1,
    requirements: 'Pro Driver’s License (Restriction 1,2,3), Police Clearance, suheto sa Maramag–Valencia–CDO route.',
    postedAt: '2 ka adlaw ang milabay',
    contactPhone: '0928-704-1199',
    applicantsCount: 5
  }
];

const INITIAL_BOOKINGS = [];

// ============================================================================
// MAIN APPLICATION COMPONENT: TRABAHONOW (BUKIDNON MICRO-JOBS MARKETPLACE)
// ============================================================================

export default function App() {
  // Language & Navigation States
  const [lang, setLang] = useState('bisaya'); // 'bisaya' | 'tagalog' | 'english' | 'ilonggo' | 'maranaw'
  const t = TRANSLATIONS[lang] || TRANSLATIONS.bisaya;

  const [activeTab, setActiveTab] = useState('directory'); // 'directory' | 'jobs' | 'bookings' | 'join'
  const [viewMode, setViewMode] = useState('homeowner'); // 'homeowner' | 'pro'

  // Supabase Live Connection State (Silent Background Sync)
  const [supabaseUrl] = useState(SUPABASE_CONFIG.projectUrl);
  const [dbConnected, setDbConnected] = useState(false);

  // Directory Filter States
  const [selectedMunicipality, setSelectedMunicipality] = useState('All Bukidnon');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMicroTask, setSelectedMicroTask] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  // Modal & Action States
  const [bookingTech, setBookingTech] = useState(null);
  const [fallbackTech, setFallbackTech] = useState(null);
  const [copiedSms, setCopiedSms] = useState(false);

  // Core Data States
  const [workers, setWorkers] = useState(() => {
    try {
      const saved = localStorage.getItem('trabahonow_workers_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (err) {
      // Ignore storage read errors
    }
    return INITIAL_WORKERS;
  });
  const [companyJobs, setCompanyJobs] = useState(INITIAL_COMPANY_JOBS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [localAds, setLocalAds] = useState(() => {
    try {
      const saved = localStorage.getItem('trabahonow_local_ads_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (err) {
      // Ignore storage read errors
    }
    return INITIAL_LOCAL_ADS;
  });
  const [activeAdIndex, setActiveAdIndex] = useState(0);
  const [showPostAdModal, setShowPostAdModal] = useState(false);
  const [newAdForm, setNewAdForm] = useState({
    businessName: '',
    categoryLabel: 'Pizza & Food Promo',
    towns: 'Quezon, Bukidnon',
    tagline: '',
    promoCode: '',
    promoNote: '',
    contact: '',
    planTier: 'weekly', // 'weekly' (₱150) | 'monthly' (₱399)
    paymentRef: ''
  });
  const [appliedJobIds, setAppliedJobIds] = useState([]);
  const [newlyPublishedWorker, setNewlyPublishedWorker] = useState(null);
  const [reviewBookingId, setReviewBookingId] = useState(null);
  const [applyJob, setApplyJob] = useState(null);
  const [showPostJobModal, setShowPostJobModal] = useState(false);
  const [showAllSectorsModal, setShowAllSectorsModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrTab, setQrTab] = useState('scan'); // 'scan' | 'poster'
  const [appUrlInput, setAppUrlInput] = useState('https://trabaho-now.online');
  const [qrLoadError, setQrLoadError] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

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

  // Job Application Quick Form State
  const [jobApplyForm, setJobApplyForm] = useState({
    applicantName: '',
    applicantPhone: '',
    barangay: '',
    experienceNote: ''
  });

  // Company Job Posting Form State (GCash Only)
  const [newJobForm, setNewJobForm] = useState({
    companyName: '',
    title: '',
    jobType: 'Full-Time',
    municipality: 'Quezon',
    barangay: '',
    payRate: '',
    slots: 1,
    requirements: '',
    contactPhone: '',
    paymentRef: ''
  });

  // Post-Job Review Form State
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: ''
  });

  // 2-Minute Worker Onboarding Form State (GCash Only for Featured Pro)
  const [proForm, setProForm] = useState({
    displayName: '',
    category: 'Aircon & Ref',
    customCategory: '',
    baseMunicipality: 'Quezon',
    baseBarangay: '',
    coveredTowns: ['Quezon', 'Maramag'],
    startingRate: '',
    travelFee: '+₱100 gawas sa Poblacion',
    phone: '',
    credentialBadge: '',
    bio: '',
    idSubmitted: true,
    listingTier: 'free', // 'free' | 'featured'
    paymentRef: ''
  });

  // Helper: Toast Notification
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3600);
  };

  // Helper: Return to Home Directory & Reset Active Filters
  const handleGoHome = () => {
    setActiveTab('directory');
    setViewMode('homeowner');
    setSelectedMunicipality('All Bukidnon');
    setSelectedCategory('All');
    setSelectedMicroTask('');
    setSearchQuery('');
    setVerifiedOnly(false);
    setBookingTech(null);
    setFallbackTech(null);
    setReviewBookingId(null);
    setApplyJob(null);
    setShowPostJobModal(false);
    setShowAllSectorsModal(false);
    setShowQrModal(false);
    setShowPostAdModal(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Save Local Ads to browser storage
  useEffect(() => {
    try {
      localStorage.setItem('trabahonow_local_ads_v1', JSON.stringify(localAds));
    } catch (err) {
      // Ignore storage write errors
    }
  }, [localAds]);

  // ==========================================================================
  // SUPABASE REST API HELPER (AUTOMATIC BACKGROUND SYNC)
  // ==========================================================================
  const supabaseFetch = async (table, options = {}) => {
    const cleanUrl = supabaseUrl.trim().replace(/\/$/, '');
    if (!cleanUrl || !cleanUrl.startsWith('http')) return null;

    const method = options.method || 'GET';
    const query = options.query ? `?${options.query}` : '';
    const res = await fetch(`${cleanUrl}/rest/v1/${table}${query}`, {
      method,
      headers: {
        apikey: SUPABASE_CONFIG.publishableKey,
        Authorization: `Bearer ${SUPABASE_CONFIG.publishableKey}`,
        'Content-Type': 'application/json',
        Prefer: method === 'POST' || method === 'PATCH' ? 'return=representation' : ''
      },
      body: options.body ? JSON.stringify(options.body) : undefined
    });

    if (!res.ok) {
      throw new Error(`Supabase ${table} error: ${res.status}`);
    }
    return res.json();
  };

  const syncFromSupabase = async (urlToUse = supabaseUrl) => {
    const cleanUrl = urlToUse.trim().replace(/\/$/, '');
    if (!cleanUrl || !cleanUrl.startsWith('http')) return;

    try {
      const [dbWorkers, dbBookings, dbJobs, dbAds] = await Promise.all([
        supabaseFetch('workers', { query: 'select=*&order=created_at.desc' }),
        supabaseFetch('bookings', { query: 'select=*&order=created_at.desc' }),
        supabaseFetch('company_jobs', { query: 'select=*&order=created_at.desc' }),
        supabaseFetch('local_ads', { query: 'select=*&order=created_at.desc' }).catch(() => null)
      ]);

      if (Array.isArray(dbAds) && dbAds.length > 0) {
        const mappedAds = dbAds.map((a) => ({
          id: a.id,
          businessName: a.business_name,
          categoryLabel: a.category_label || 'Local Shop Promo',
          tagline: a.tagline,
          towns: a.towns,
          promoCode: a.promo_code,
          promoNote: a.promo_note,
          contact: a.contact,
          featured: true
        }));
        setLocalAds(mappedAds);
      }

      if (Array.isArray(dbWorkers) && dbWorkers.length > 0) {
        const mappedWorkers = dbWorkers.map((w) => ({
          id: w.id,
          displayName: w.display_name,
          initials: w.initials,
          avatarBg: w.avatar_bg || 'bg-emerald-700',
          category: w.category,
          baseMunicipality: w.base_municipality,
          baseBarangay: w.base_barangay,
          coveredTowns: w.covered_towns || [w.base_municipality],
          startingRate: w.starting_rate,
          rateDetail: w.rate_detail || 'base service / adlawan rate',
          travelFee: w.travel_fee || '+₱100 gawas sa Poblacion',
          verifiedId: Boolean(w.verified_id),
          featuredPro: Boolean(w.featured_pro),
          credentialBadge: w.credential_badge,
          rating: Number(w.rating) || 5.0,
          jobsCompleted: Number(w.jobs_completed) || 0,
          availableToday: Boolean(w.available_today),
          phone: w.phone,
          microServices: w.micro_services || [],
          bio: w.bio || '',
          reviews: []
        }));
        setWorkers(mappedWorkers);
      }

      if (Array.isArray(dbBookings) && dbBookings.length > 0) {
        const mappedBookings = dbBookings.map((b) => ({
          id: b.id,
          techId: b.tech_id,
          techName: b.tech_name,
          techCategory: b.tech_category,
          techPhone: b.tech_phone,
          startingRate: b.starting_rate,
          customerName: b.customer_name,
          customerPhone: b.customer_phone,
          municipality: b.municipality,
          barangay: b.barangay,
          landmark: b.landmark,
          issue: b.issue,
          photoAttached: Boolean(b.photo_attached),
          date: b.preferred_date,
          timeSlot: b.time_slot,
          paymentMethod: b.payment_method,
          status: b.status,
          reviewed: Boolean(b.reviewed),
          createdAt: 'Live DB'
        }));
        setBookings(mappedBookings);
      }

      if (Array.isArray(dbJobs) && dbJobs.length > 0) {
        const mappedJobs = dbJobs.map((j) => ({
          id: j.id,
          companyName: j.company_name,
          verifiedBusiness: Boolean(j.verified_business),
          title: j.title,
          jobType: j.job_type,
          municipality: j.municipality,
          barangay: j.barangay,
          payRate: j.pay_rate,
          slots: j.slots,
          requirements: j.requirements,
          postedAt: 'Live DB',
          contactPhone: j.contact_phone,
          applicantsCount: j.applicants_count || 0
        }));
        setCompanyJobs(mappedJobs);
      }

      setDbConnected(true);
    } catch (err) {
      setDbConnected(false);
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem('trabahonow_workers_v1', JSON.stringify(workers));
    } catch (err) {
      // Ignore storage write errors
    }
  }, [workers]);

  useEffect(() => {
    if (supabaseUrl) {
      syncFromSupabase(supabaseUrl);
    }
  }, []);

  // Current Category Object (for sub-micro-job chips)
  const activeCategoryObj = useMemo(() => {
    return PRIORITY_CATEGORIES.find((c) => c.id === selectedCategory) || PRIORITY_CATEGORIES[0];
  }, [selectedCategory]);

  // Filtered & Featured-Pinned Workers List
  const filteredWorkers = useMemo(() => {
    const matches = workers.filter((w) => {
      const matchesTown =
        selectedMunicipality === 'All Bukidnon' ||
        w.baseMunicipality === selectedMunicipality ||
        w.coveredTowns.includes(selectedMunicipality);

      const matchesCategory =
        selectedCategory === 'All' || w.category === selectedCategory;

      const matchesMicroTask =
        !selectedMicroTask ||
        (w.microServices &&
          w.microServices.some((m) =>
            m.toLowerCase().includes(selectedMicroTask.toLowerCase())
          )) ||
        w.bio.toLowerCase().includes(selectedMicroTask.toLowerCase());

      const matchesVerified = !verifiedOnly || w.verifiedId;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        w.displayName.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q) ||
        w.baseBarangay.toLowerCase().includes(q) ||
        w.baseMunicipality.toLowerCase().includes(q) ||
        (w.credentialBadge && w.credentialBadge.toLowerCase().includes(q)) ||
        (Array.isArray(w.coveredTowns) &&
          w.coveredTowns.some((town) => town.toLowerCase().includes(q))) ||
        w.bio.toLowerCase().includes(q) ||
        (w.microServices && w.microServices.some((m) => m.toLowerCase().includes(q)));

      return (
        matchesTown &&
        matchesCategory &&
        matchesMicroTask &&
        matchesVerified &&
        matchesSearch
      );
    });

    return [...matches].sort((a, b) => {
      if (a.featuredPro && !b.featuredPro) return -1;
      if (!a.featuredPro && b.featuredPro) return 1;
      return b.rating - a.rating;
    });
  }, [
    workers,
    selectedMunicipality,
    selectedCategory,
    selectedMicroTask,
    verifiedOnly,
    searchQuery
  ]);

  // Filtered Company Jobs
  const filteredCompanyJobs = useMemo(() => {
    return companyJobs.filter((job) => {
      const matchesTown =
        selectedMunicipality === 'All Bukidnon' ||
        job.municipality === selectedMunicipality;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.companyName.toLowerCase().includes(q) ||
        job.barangay.toLowerCase().includes(q) ||
        job.requirements.toLowerCase().includes(q);
      return matchesTown && matchesSearch;
    });
  }, [companyJobs, selectedMunicipality, searchQuery]);

  // Open Booking Drawer
  const handleOpenBooking = (tech, presetTask = '') => {
    setBookingTech(tech);
    setBookingForm((prev) => ({
      ...prev,
      municipality:
        selectedMunicipality !== 'All Bukidnon'
          ? selectedMunicipality
          : tech.baseMunicipality,
      barangay: '',
      landmark: '',
      issue: presetTask || selectedMicroTask || '',
      photoAttached: false
    }));
  };

  // Submit Booking Request (Saves to Supabase)
  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    if (
      !bookingForm.customerName.trim() ||
      !bookingForm.customerPhone.trim() ||
      !bookingForm.barangay.trim()
    ) {
      triggerToast('Palihug isulat imong pangalan, mobile number, ug barangay.');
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
      landmark: bookingForm.landmark.trim() || 'Duol sa Barangay Hall / Main Road',
      issue: bookingForm.issue.trim() || 'General check-up ug repair estimate',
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

    if (dbConnected) {
      try {
        await supabaseFetch('bookings', {
          method: 'POST',
          body: {
            id: newBooking.id,
            tech_id: String(newBooking.techId),
            tech_name: newBooking.techName,
            tech_category: newBooking.techCategory,
            tech_phone: newBooking.techPhone,
            starting_rate: newBooking.startingRate,
            customer_name: newBooking.customerName,
            customer_phone: newBooking.customerPhone,
            municipality: newBooking.municipality,
            barangay: newBooking.barangay,
            landmark: newBooking.landmark,
            issue: newBooking.issue,
            photo_attached: newBooking.photoAttached,
            preferred_date: newBooking.date,
            time_slot: newBooking.timeSlot,
            payment_method: newBooking.paymentMethod,
            status: newBooking.status,
            reviewed: false
          }
        });
      } catch (err) {
        // Optimistic UI state preserved
      }
    }

    triggerToast(`Na-send na imong request kang ${bookingTech.displayName}!`);
  };

  // Advance Booking Status
  const handleAdvanceBookingStatus = async (bookingId, nextStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: nextStatus } : b))
    );

    if (dbConnected) {
      try {
        await supabaseFetch('bookings', {
          method: 'PATCH',
          query: `id=eq.${encodeURIComponent(bookingId)}`,
          body: { status: nextStatus }
        });
      } catch (err) {
        // Ignore
      }
    }

    triggerToast(`Booking ${bookingId}: ${nextStatus}`);
  };

  // Submit Post-Job Verified Review
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    const targetBooking = bookings.find((b) => b.id === reviewBookingId);
    if (!targetBooking) return;

    setWorkers((prev) =>
      prev.map((t) => {
        if (t.id !== targetBooking.techId) return t;
        const newCount = t.jobsCompleted + 1;
        const newRating = Number(
          ((t.rating * t.jobsCompleted + reviewForm.rating) / newCount).toFixed(1)
        );
        const updatedReviews = reviewForm.comment.trim()
          ? [
              {
                id: `rev-${Date.now()}`,
                author: `${targetBooking.customerName.split(' ')[0]} (${targetBooking.municipality})`,
                rating: reviewForm.rating,
                text: reviewForm.comment.trim()
              },
              ...t.reviews
            ]
          : t.reviews;

        return {
          ...t,
          jobsCompleted: newCount,
          rating: newRating,
          reviews: updatedReviews
        };
      })
    );

    setBookings((prev) =>
      prev.map((b) => (b.id === reviewBookingId ? { ...b, reviewed: true } : b))
    );

    if (dbConnected) {
      try {
        await supabaseFetch('bookings', {
          method: 'PATCH',
          query: `id=eq.${encodeURIComponent(reviewBookingId)}`,
          body: { reviewed: true }
        });
      } catch (err) {
        // Ignore
      }
    }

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

  // Submit 2-Minute Worker Registration (GCash Only + Supabase Sync)
  const handleRegisterPro = async (e) => {
    e.preventDefault();
    const isCustomCategory = proForm.category === 'Other';
    const finalCategory = isCustomCategory
      ? proForm.customCategory.trim()
      : proForm.category;

    if (
      !proForm.displayName.trim() ||
      !finalCategory ||
      !proForm.baseBarangay.trim() ||
      !proForm.startingRate.trim() ||
      !proForm.phone.trim()
    ) {
      triggerToast('Palihug kumpletoha tanan required fields (apil ang specific trabaho).');
      return;
    }

    if (proForm.listingTier === 'featured' && !proForm.paymentRef.trim()) {
      triggerToast('Palihug isulat ang GCash Reference Number para sa Featured Pro.');
      return;
    }

    const parts = proForm.displayName.trim().split(' ');
    const initials =
      parts.length > 1
        ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
        : proForm.displayName.slice(0, 2).toUpperCase();

    const formattedRate = proForm.startingRate.trim().toLowerCase().startsWith('sugod')
      ? proForm.startingRate.trim()
      : `Sugod ${proForm.startingRate.trim()}`;

    const catObj = PRIORITY_CATEGORIES.find((c) => c.id === proForm.category);

    const newWorker = {
      id: `tech-${Date.now()}`,
      displayName: proForm.displayName.trim(),
      initials,
      avatarBg: 'bg-emerald-700',
      category: finalCategory,
      baseMunicipality: proForm.baseMunicipality,
      baseBarangay: proForm.baseBarangay.trim(),
      coveredTowns: Array.from(new Set([proForm.baseMunicipality, ...proForm.coveredTowns])),
      startingRate: formattedRate,
      rateDetail: 'base service / adlawan rate',
      travelFee: proForm.travelFee.trim() || '+₱100 gawas sa Poblacion',
      verifiedId: proForm.idSubmitted,
      featuredPro: proForm.listingTier === 'featured',
      credentialBadge: proForm.credentialBadge.trim() || 'Valid ID & Brgy. Clearance',
      rating: 5.0,
      jobsCompleted: 1,
      availableToday: true,
      phone: proForm.phone.trim(),
      microServices: catObj ? catObj.microJobs.slice(0, 3) : [finalCategory],
      bio:
        proForm.bio.trim() ||
        `Kasaligan nga ${finalCategory} sa ${proForm.baseMunicipality} ug kasikbit nga mga lungsod sa Bukidnon.`,
      reviews: []
    };

    setWorkers((prev) => [newWorker, ...prev]);
    setNewlyPublishedWorker(newWorker);
    setSelectedMunicipality('All Bukidnon');
    setSelectedCategory('All');
    setSelectedMicroTask('');
    setVerifiedOnly(false);
    setSearchQuery('');
    setActiveTab('directory');
    setViewMode('homeowner');

    let syncedToDb = false;
    try {
      const inserted = await supabaseFetch('workers', {
        method: 'POST',
        body: {
          display_name: newWorker.displayName,
          initials: newWorker.initials,
          avatar_bg: newWorker.avatarBg,
          category: newWorker.category,
          base_municipality: newWorker.baseMunicipality,
          base_barangay: newWorker.baseBarangay,
          covered_towns: newWorker.coveredTowns,
          starting_rate: newWorker.startingRate,
          rate_detail: newWorker.rateDetail,
          travel_fee: newWorker.travelFee,
          verified_id: newWorker.verifiedId,
          featured_pro: newWorker.featuredPro,
          credential_badge: newWorker.credentialBadge,
          rating: 5.0,
          jobs_completed: 1,
          available_today: true,
          phone: newWorker.phone,
          micro_services: newWorker.microServices,
          bio: newWorker.bio,
          payment_channel: proForm.listingTier === 'featured' ? 'GCash' : 'Free',
          payment_ref: proForm.paymentRef.trim() || null
        }
      });
      if (Array.isArray(inserted) && inserted[0]?.id) {
        syncedToDb = true;
        setWorkers((prev) =>
          prev.map((item) =>
            item.id === newWorker.id ? { ...item, id: inserted[0].id } : item
          )
        );
      }
    } catch (err) {
      syncedToDb = false;
    }

    setProForm({
      displayName: '',
      category: 'Aircon & Ref',
      customCategory: '',
      baseMunicipality: 'Quezon',
      baseBarangay: '',
      coveredTowns: ['Quezon', 'Maramag'],
      startingRate: '',
      travelFee: '+₱100 gawas sa Poblacion',
      phone: '',
      credentialBadge: '',
      bio: '',
      idSubmitted: true,
      listingTier: 'free',
      paymentRef: ''
    });

    triggerToast(
      syncedToDb
        ? `Live na imong profile sa database, ${newWorker.displayName}!`
        : `Na-save na imong profile sa browser, ${newWorker.displayName}! (Check Supabase anon key for cloud sync)`
    );
  };

  // Submit Job Application (Company Jobs Tab)
  const handleApplyToCompanyJob = async (e) => {
    e.preventDefault();
    if (!applyJob || !jobApplyForm.applicantName.trim() || !jobApplyForm.applicantPhone.trim()) {
      triggerToast('Isulat imong pangalan ug mobile number.');
      return;
    }

    setAppliedJobIds((prev) => [...prev, applyJob.id]);
    setCompanyJobs((prev) =>
      prev.map((j) =>
        j.id === applyJob.id ? { ...j, applicantsCount: j.applicantsCount + 1 } : j
      )
    );

    if (dbConnected) {
      try {
        await supabaseFetch('job_applications', {
          method: 'POST',
          body: {
            job_id: applyJob.id,
            applicant_name: jobApplyForm.applicantName.trim(),
            applicant_phone: jobApplyForm.applicantPhone.trim(),
            barangay: jobApplyForm.barangay.trim(),
            experience_note: jobApplyForm.experienceNote.trim()
          }
        });
      } catch (err) {
        // Ignore
      }
    }

    triggerToast(`Na-send na imong application sa ${applyJob.companyName}!`);
    setApplyJob(null);
    setJobApplyForm({ applicantName: '', applicantPhone: '', barangay: '', experienceNote: '' });
  };

  // Post New Company Job Opening (GCash Only)
  const handleCreateCompanyJob = async (e) => {
    e.preventDefault();
    if (
      !newJobForm.companyName.trim() ||
      !newJobForm.title.trim() ||
      !newJobForm.payRate.trim() ||
      !newJobForm.contactPhone.trim()
    ) {
      triggerToast('Kumpletoha ang detalye sa trabaho ug contact number.');
      return;
    }

    if (!newJobForm.paymentRef.trim()) {
      triggerToast('Isulat ang GCash Reference Number (₱199/post).');
      return;
    }

    const createdJob = {
      id: `JOB-${Math.floor(200 + Math.random() * 800)}`,
      companyName: newJobForm.companyName.trim(),
      verifiedBusiness: true,
      title: newJobForm.title.trim(),
      jobType: newJobForm.jobType,
      municipality: newJobForm.municipality,
      barangay: newJobForm.barangay.trim() || 'Poblacion',
      payRate: newJobForm.payRate.trim(),
      slots: Number(newJobForm.slots) || 1,
      requirements:
        newJobForm.requirements.trim() ||
        'Valid ID, Brgy. Clearance, ug andam motrabaho dayon.',
      postedAt: 'Karon lang',
      contactPhone: newJobForm.contactPhone.trim(),
      applicantsCount: 0
    };

    setCompanyJobs((prev) => [createdJob, ...prev]);
    setShowPostJobModal(false);

    if (dbConnected) {
      try {
        await supabaseFetch('company_jobs', {
          method: 'POST',
          body: {
            id: createdJob.id,
            company_name: createdJob.companyName,
            verified_business: true,
            title: createdJob.title,
            job_type: createdJob.jobType,
            municipality: createdJob.municipality,
            barangay: createdJob.barangay,
            pay_rate: createdJob.payRate,
            slots: createdJob.slots,
            requirements: createdJob.requirements,
            contact_phone: createdJob.contactPhone,
            applicants_count: 0,
            payment_channel: 'GCash',
            payment_ref: newJobForm.paymentRef.trim()
          }
        });
      } catch (err) {
        // Ignore
      }
    }

    setNewJobForm({
      companyName: '',
      title: '',
      jobType: 'Full-Time',
      municipality: 'Quezon',
      barangay: '',
      payRate: '',
      slots: 1,
      requirements: '',
      contactPhone: '',
      paymentRef: ''
    });
    triggerToast(
      `Na-post na ang hiring! (GCash Ref: ${newJobForm.paymentRef.trim()})`
    );
  };

  // Post New Local Shop / Pizza Promo Ad (GCash Only)
  const handleCreateLocalAd = async (e) => {
    e.preventDefault();
    if (
      !newAdForm.businessName.trim() ||
      !newAdForm.tagline.trim() ||
      !newAdForm.contact.trim()
    ) {
      triggerToast('Isulat ang pangalan sa tindahan, promo offer, ug contact number.');
      return;
    }

    if (!newAdForm.paymentRef.trim()) {
      triggerToast('Isulat ang GCash Reference Number para ma-publish ang ad.');
      return;
    }

    const promoCodeClean =
      newAdForm.promoCode.trim().toUpperCase() ||
      newAdForm.businessName
        .trim()
        .replace(/[^A-Za-z0-9]/g, '')
        .slice(0, 8)
        .toUpperCase() ||
      'BUKIDNON10';

    const createdAd = {
      id: `AD-${Date.now()}`,
      businessName: newAdForm.businessName.trim(),
      categoryLabel: newAdForm.categoryLabel.trim() || 'Local Shop Promo',
      tagline: newAdForm.tagline.trim(),
      towns: newAdForm.towns.trim() || 'Bukidnon',
      promoCode: promoCodeClean,
      promoNote:
        newAdForm.promoNote.trim() ||
        `Ipakita ang code "${promoCodeClean}" sa pag-order o Pabili rider!`,
      contact: newAdForm.contact.trim(),
      featured: true
    };

    setLocalAds((prev) => [createdAd, ...prev]);
    setActiveAdIndex(0);
    setShowPostAdModal(false);

    if (dbConnected) {
      try {
        await supabaseFetch('local_ads', {
          method: 'POST',
          body: {
            id: createdAd.id,
            business_name: createdAd.businessName,
            category_label: createdAd.categoryLabel,
            tagline: createdAd.tagline,
            towns: createdAd.towns,
            promo_code: createdAd.promoCode,
            promo_note: createdAd.promoNote,
            contact: createdAd.contact,
            plan_tier: newAdForm.planTier,
            payment_channel: 'GCash',
            payment_ref: newAdForm.paymentRef.trim()
          }
        });
      } catch (err) {
        // Optimistic UI state preserved
      }
    }

    setNewAdForm({
      businessName: '',
      categoryLabel: 'Pizza & Food Promo',
      towns: 'Quezon, Bukidnon',
      tagline: '',
      promoCode: '',
      promoNote: '',
      contact: '',
      planTier: 'weekly',
      paymentRef: ''
    });

    triggerToast(`Live na ang ad sa ${createdAd.businessName}!`);
  };

  // Copy SMS Template Helper
  const handleCopySms = (tech) => {
    const smsText = t.smsBody(tech.displayName, tech.category, tech.baseMunicipality);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(smsText).catch(() => {});
    }
    setCopiedSms(true);
    triggerToast(`${t.copiedSmsBtn} (${tech.phone})`);
    setTimeout(() => setCopiedSms(false), 2500);
  };

  return (
    <div className="min-h-screen bg-stone-200/80 text-slate-900 flex justify-center font-sans selection:bg-emerald-200">
      {/* Mobile-First App Container */}
      <div className="w-full max-w-md bg-stone-50 min-h-screen shadow-2xl border-x border-stone-200 flex flex-col relative pb-24">
        
        {/* ====================================================================
            HEADER: TRABAHONOW BUKIDNON, QR ICON & MODE TOGGLE
           ==================================================================== */}
        <header className="sticky top-0 z-30 bg-emerald-950 text-white px-4 pt-3 pb-3 shadow-md space-y-2">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleGoHome}
              className="flex items-center gap-2.5 text-left group rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400"
              title="Back to Home"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-black text-base shadow-inner tracking-tighter group-hover:bg-amber-300 transition-colors">
                TN
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h1 className="font-extrabold text-base tracking-tight leading-none group-hover:text-amber-200 transition-colors">
                    Trabaho<span className="text-amber-400">Now</span>
                  </h1>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-800/90 text-emerald-200 px-1.5 py-0.5 rounded border border-emerald-700">
                    Bukidnon
                  </span>
                </div>
                <p className="text-[11px] text-emerald-100/90 mt-0.5 leading-tight">
                  {t.subtitle}
                </p>
              </div>
            </button>

            {/* Right Controls: Compact QR Icon + Homeowner/Pro Switcher */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setQrTab('scan');
                  setQrLoadError(false);
                  setCopiedLink(false);
                  setShowQrModal(true);
                }}
                aria-label="Share App & QR Code"
                className="bg-emerald-900/90 hover:bg-emerald-800 text-amber-300 border border-emerald-700/80 p-2 rounded-lg flex items-center justify-center transition-all"
                title="Share App & Printable QR Poster"
              >
                <QrCode className="w-4 h-4" />
              </button>

              <div className="bg-emerald-900/90 p-0.5 rounded-lg border border-emerald-700/80 flex text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('homeowner');
                    if (activeTab === 'join') setActiveTab('directory');
                  }}
                  className={`px-2 py-1 rounded-md transition-all ${
                    viewMode === 'homeowner'
                      ? 'bg-amber-400 text-emerald-950 shadow-xs'
                      : 'text-emerald-200 hover:text-white'
                  }`}
                >
                  {t.modeFind}
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('pro')}
                  className={`px-2 py-1 rounded-md transition-all ${
                    viewMode === 'pro'
                      ? 'bg-amber-400 text-emerald-950 shadow-xs'
                      : 'text-emerald-200 hover:text-white'
                  }`}
                >
                  {t.modePro}
                </button>
              </div>
            </div>
          </div>

          {/* Language Selector Dropdown (Bisaya | Tagalog | English | Ilonggo | Maranaw) */}
          <div className="flex items-center justify-between gap-2 bg-emerald-900/60 border border-emerald-800/80 rounded-xl px-2.5 py-1.5">
            <label
              htmlFor="dialect-dropdown"
              className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-200 uppercase tracking-wider shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>Pinulongan / Language:</span>
            </label>

            <div className="relative">
              <select
                id="dialect-dropdown"
                aria-label="Select Language or Dialect"
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="appearance-none bg-amber-400 text-emerald-950 font-extrabold text-[11px] pl-2.5 pr-7 py-1 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-white cursor-pointer"
              >
                <option value="bisaya">Bisaya (Cebuano)</option>
                <option value="tagalog">Tagalog</option>
                <option value="english">English</option>
                <option value="ilonggo">Ilonggo (Hiligaynon)</option>
                <option value="maranaw">Maranaw</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-emerald-950 pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Pro Demo Banner */}
          {viewMode === 'pro' && (
            <div className="bg-amber-400/15 border border-amber-300/40 rounded-xl px-3 py-2 text-xs text-amber-100 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                <span>
                  <strong>{t.proBannerTitle}</strong> {t.proBannerDesc}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('join')}
                className="bg-amber-400 text-emerald-950 font-extrabold px-2.5 py-1 rounded-lg text-[11px] shrink-0 hover:bg-amber-300"
              >
                {t.proBannerBtn}
              </button>
            </div>
          )}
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

        {/* ====================================================================
            MAIN VIEW ROUTER
           ==================================================================== */}
        <main className="flex-1">
          {/* ------------------------------------------------------------------
              TAB 1: MICRO-JOBS & WORKERS DIRECTORY
             ------------------------------------------------------------------ */}
          {activeTab === 'directory' && (
            <div>
              {newlyPublishedWorker && (
                <div className="mx-4 mt-3 bg-emerald-50 border border-emerald-300 rounded-2xl p-3 flex items-center justify-between gap-2 text-xs shadow-xs">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 block">
                      ✓ Newly Published Listing
                    </span>
                    <p className="font-bold text-emerald-950">
                      {newlyPublishedWorker.displayName} — {newlyPublishedWorker.category} ({newlyPublishedWorker.baseMunicipality})
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNewlyPublishedWorker(null)}
                    className="text-emerald-700 hover:text-emerald-950 p-1"
                    aria-label="Dismiss published notice"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              {/* Pro Demo Incoming Leads Board */}
              {viewMode === 'pro' && (
                <section className="p-4 bg-amber-50 border-b border-amber-200/90 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-amber-950 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                      {t.leadsHeader}
                    </h2>
                    <span className="text-[10px] font-bold bg-amber-200 text-amber-950 px-2 py-0.5 rounded-full">
                      {bookings.length} Active
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {bookings.map((lead) => (
                      <div
                        key={lead.id}
                        className="bg-white p-3.5 rounded-2xl border border-amber-200 shadow-xs text-xs space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-extrabold text-emerald-900">
                            {lead.techCategory} • {lead.municipality}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              lead.status === 'Nagpaabot og Kumpirmasyon'
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {lead.status}
                          </span>
                        </div>

                        <div className="bg-stone-50 p-2 rounded-xl border border-stone-100 space-y-1">
                          <div className="flex items-start gap-1.5 text-slate-800 font-semibold">
                            <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                            <span>
                              {lead.barangay} —{' '}
                              <span className="text-slate-600 font-normal">
                                Landmark: {lead.landmark}
                              </span>
                            </span>
                          </div>
                          <p className="text-slate-600 pl-5">"{lead.issue}"</p>
                        </div>

                        <div className="pt-1 flex items-center justify-between text-[11px]">
                          <span className="text-slate-500">
                            Client: <strong className="text-slate-800">{lead.customerName}</strong> ({lead.date})
                          </span>

                          {lead.status === 'Nagpaabot og Kumpirmasyon' ? (
                            <button
                              type="button"
                              onClick={() => handleAdvanceBookingStatus(lead.id, 'Gidawat sa Pro')}
                              className="bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold px-3 py-1.5 rounded-xl shadow-xs transition-all"
                            >
                              {t.acceptJobBtn}
                            </button>
                          ) : (
                            <span className="text-emerald-700 font-extrabold flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> {t.acceptedBadge}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Search, Location, All 12 Sectors Trigger & Top 15 Category Filter */}
              <section className="bg-white px-4 pt-3.5 pb-3 border-b border-stone-200 space-y-3 shadow-xs">
                {/* Row 1: Bukidnon LGU Dropdown + Verified ID Toggle */}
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
                          {town === 'All Bukidnon'
                            ? t.allBukidnonOption
                            : `${town}, Bukidnon`}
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
                    <span>{t.verifiedBtn}</span>
                  </button>
                </div>

                {/* Row 2: Search Input + All 12 Sectors Quick Button */}
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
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

                  <button
                    type="button"
                    onClick={() => setShowAllSectorsModal(true)}
                    className="px-2.5 py-2 rounded-xl bg-amber-100/90 text-amber-950 border border-amber-300 text-[11px] font-extrabold flex items-center gap-1 shrink-0 hover:bg-amber-200/80"
                    title="View all 12 micro-job sectors in Bukidnon"
                  >
                    <Layers className="w-3.5 h-3.5 text-amber-700" />
                    <span>{t.sectorsBtn}</span>
                  </button>
                </div>

                {/* Row 3: Top Priority Bukidnon Micro-Job Category Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {PRIORITY_CATEGORIES.map((cat) => {
                    const IconComponent = cat.icon;
                    const isActive = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          setSelectedMicroTask('');
                        }}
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

                {/* Row 4: Specific Micro-Job Sub-Tasks */}
                {activeCategoryObj.microJobs.length > 0 && (
                  <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-xl p-2.5 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-extrabold text-emerald-950">
                        {t.pickMicroJobLabel} ({activeCategoryObj.id}):
                      </span>
                      {selectedMicroTask && (
                        <button
                          type="button"
                          onClick={() => setSelectedMicroTask('')}
                          className="text-emerald-700 font-bold hover:underline"
                        >
                          {t.clearTask}
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeCategoryObj.microJobs.map((task) => {
                        const active = selectedMicroTask === task;
                        return (
                          <button
                            key={task}
                            type="button"
                            onClick={() =>
                              setSelectedMicroTask((prev) => (prev === task ? '' : task))
                            }
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all ${
                              active
                                ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                                : 'bg-white text-slate-700 border-emerald-200 hover:border-emerald-400'
                            }`}
                          >
                            {active ? '✓ ' : '+ '}
                            {task}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>

              {/* Results Counter Bar */}
              <div className="px-4 pt-3 pb-2 flex items-center justify-between text-xs text-slate-600">
                <span>
                  {t.showingLabel} <strong className="text-slate-900">{filteredWorkers.length}</strong>{' '}
                  {filteredWorkers.length === 1 ? t.workerSingular : t.workerPlural}
                  {selectedMunicipality !== 'All Bukidnon' && (
                    <>
                      {' '}
                      {t.inLocation}{' '}
                      <strong className="text-emerald-800">
                        {String(selectedMunicipality)}
                      </strong>
                    </>
                  )}
                </span>
                {(selectedMunicipality !== 'All Bukidnon' ||
                  selectedCategory !== 'All' ||
                  selectedMicroTask ||
                  verifiedOnly ||
                  searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMunicipality('All Bukidnon');
                      setSelectedCategory('All');
                      setSelectedMicroTask('');
                      setVerifiedOnly(false);
                      setSearchQuery('');
                    }}
                    className="text-emerald-700 font-extrabold hover:underline"
                  >
                    {t.resetBtn}
                  </button>
                )}
              </div>

              {/* Worker Cards + Local Hardware Sponsor Banner */}
              <section className="px-4 space-y-3.5 pb-6">
                {filteredWorkers.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center space-y-2.5">
                    <div className="w-12 h-12 rounded-full bg-stone-100 text-slate-400 flex items-center justify-center mx-auto">
                      <SlidersHorizontal className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-slate-800 text-sm">
                      {t.emptyTitle}
                    </h3>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      {t.emptyDesc}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedMunicipality('All Bukidnon');
                        setSelectedCategory('All');
                        setSelectedMicroTask('');
                        setVerifiedOnly(false);
                        setSearchQuery('');
                      }}
                      className="mt-2 inline-flex items-center gap-1.5 bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-emerald-800"
                    >
                      {t.showAllBtn}
                    </button>
                  </div>
                ) : (
                  filteredWorkers.map((tech, index) => (
                    <React.Fragment key={tech.id}>
                      <article
                        className={`bg-white rounded-2xl shadow-xs overflow-hidden transition-all ${
                          tech.featuredPro
                            ? 'border-2 border-amber-400 ring-2 ring-amber-400/20'
                            : 'border border-stone-200/90 hover:border-emerald-300'
                        }`}
                      >
                        {/* Featured Bukidnon Pro Top Ribbon */}
                        {tech.featuredPro && (
                          <div className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 text-emerald-950 px-4 py-1 flex items-center justify-between text-[10px] font-black uppercase tracking-wider">
                            <span className="flex items-center gap-1">
                              <Sparkles className="w-3 h-3 fill-emerald-950" />
                              Featured Bukidnon Pro
                            </span>
                            <span className="text-[9px] font-bold opacity-80">Top Verified</span>
                          </div>
                        )}

                        <div className="p-4">
                          {/* Top Row: Avatar, Name, Category & Availability */}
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
                                  <span className="font-medium">
                                    {tech.jobsCompleted} {t.jobsDoneLabel}
                                  </span>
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
                                  tech.availableToday
                                    ? 'bg-emerald-500 animate-pulse'
                                    : 'bg-rose-500'
                                }`}
                              />
                              {tech.availableToday ? t.availableBadge : t.busyBadge}
                            </span>
                          </div>

                          {/* Trust Badges Row */}
                          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                            {tech.verifiedId && (
                              <span className="inline-flex items-center gap-1 bg-emerald-100/90 text-emerald-900 text-[10px] font-extrabold px-2 py-0.5 rounded-md border border-emerald-200">
                                <ShieldCheck className="w-3 h-3 text-emerald-700" />
                                Verified ID
                              </span>
                            )}

                            {tech.credentialBadge && (
                              <span className="inline-flex items-center gap-1 bg-amber-100/80 text-amber-950 text-[10px] font-extrabold px-2 py-0.5 rounded-md border border-amber-200">
                                <Award className="w-3 h-3 text-amber-700" />
                                {tech.credentialBadge}
                              </span>
                            )}
                          </div>

                          {/* Bio */}
                          <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                            {tech.bio}
                          </p>

                          {/* Clickable Specific Micro-Jobs Offered by this Pro */}
                          {tech.microServices && tech.microServices.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap gap-1">
                              {tech.microServices.map((svc) => (
                                <button
                                  key={svc}
                                  type="button"
                                  onClick={() => handleOpenBooking(tech, svc)}
                                  className="text-[10px] font-semibold bg-stone-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-900 px-2 py-0.5 rounded-md border border-stone-200 transition-colors"
                                  title="Tap to book this specific micro-job"
                                >
                                  • {svc}
                                </button>
                              ))}
                            </div>
                          )}

                          {/* Location & Covered Bukidnon Towns */}
                          <div className="mt-3 flex items-start gap-1.5 text-xs text-slate-700">
                            <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold">{t.baseLabel}</span> {tech.baseBarangay},{' '}
                              {tech.baseMunicipality}
                              <div className="text-[11px] text-slate-500 mt-0.5">
                                <span className="font-semibold text-slate-700">{t.coversLabel}</span>{' '}
                                {tech.coveredTowns.join(', ')}
                              </div>
                            </div>
                          </div>

                          {/* Transparent Starting Rate & Travel Fee */}
                          <div className="mt-3 bg-amber-50/80 border border-amber-200/80 rounded-xl p-2.5 flex items-center justify-between gap-2">
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900/70 block">
                                {t.rateLabel}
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
                                {t.travelLabel}
                              </span>
                              <span className="text-[11px] font-semibold text-slate-700 leading-tight block">
                                {tech.travelFee}
                              </span>
                            </div>
                          </div>

                          {/* Verified Review Snippet */}
                          {tech.reviews && tech.reviews.length > 0 && (
                            <div className="mt-2.5 text-[11px] bg-emerald-50/60 border border-emerald-100 rounded-lg px-2.5 py-1.5 text-slate-700 italic">
                              "{tech.reviews[0].text}" —{' '}
                              <span className="not-italic font-bold text-emerald-900">
                                {tech.reviews[0].author}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Card Footer Actions */}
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
                            <span>{t.smsCallBtn}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenBooking(tech)}
                            className="flex-[1.4] py-2.5 px-3 rounded-xl bg-emerald-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-xs hover:bg-emerald-800 active:scale-[0.99] transition-all"
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{t.bookNowBtn}</span>
                          </button>
                        </div>
                      </article>

                      {/* Local Shop / Pizza Store Promo Banner Slot (After 2nd Card) */}
                      {index === 1 && localAds.length > 0 && (() => {
                        const currentAd = localAds[activeAdIndex % localAds.length];
                        return (
                          <aside className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white rounded-2xl p-4 border border-amber-400/40 shadow-sm space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-md border border-amber-400/30">
                                <Store className="w-3 h-3" />
                                {currentAd.categoryLabel}
                              </span>
                              <div className="flex items-center gap-2">
                                {localAds.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setActiveAdIndex((prev) => (prev + 1) % localAds.length)
                                    }
                                    className="text-[10px] font-bold text-emerald-200 hover:text-amber-300 underline"
                                  >
                                    Next Promo ({(activeAdIndex % localAds.length) + 1}/{localAds.length})
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => setShowPostAdModal(true)}
                                  className="text-[10px] font-extrabold bg-white/10 hover:bg-white/20 text-amber-300 px-2 py-0.5 rounded-md border border-white/15"
                                >
                                  + Post Ad
                                </button>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-extrabold text-sm text-white leading-snug">
                                {currentAd.businessName}
                              </h4>
                              <p className="text-xs text-emerald-100/90 mt-0.5">
                                {currentAd.tagline} •{' '}
                                <span className="text-amber-300 font-semibold">
                                  {currentAd.towns}
                                </span>
                              </p>
                            </div>

                            <div className="bg-white/10 rounded-xl p-2.5 flex items-center justify-between gap-2 border border-white/10">
                              <div className="text-[11px] text-emerald-50 leading-tight">
                                <span className="font-bold text-amber-300 block">
                                  {currentAd.promoNote}
                                </span>
                                <span className="text-[10px] text-emerald-200/80">
                                  Order / Tawag: {currentAd.contact}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  if (navigator.clipboard && navigator.clipboard.writeText) {
                                    navigator.clipboard
                                      .writeText(currentAd.promoCode)
                                      .catch(() => {});
                                  }
                                  triggerToast(
                                    `Na-copy ang promo code "${currentAd.promoCode}" (${currentAd.businessName})!`
                                  );
                                }}
                                className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black text-[11px] px-3 py-2 rounded-xl shrink-0 flex items-center gap-1 shadow-xs transition-all"
                              >
                                <Tag className="w-3 h-3" />
                                <span>{currentAd.promoCode}</span>
                              </button>
                            </div>

                            <div className="flex items-center justify-between pt-0.5 text-[10px] text-emerald-200/90">
                              <span>Gusto magpa-deliver?</span>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedCategory('Delivery & Pabili');
                                  setSelectedMicroTask('Motor pabili / grocery errand');
                                  triggerToast(`Pili og Pabili Rider para sa ${currentAd.businessName}!`);
                                }}
                                className="font-extrabold text-amber-300 hover:underline flex items-center gap-1"
                              >
                                <span>Book Pabili Rider →</span>
                              </button>
                            </div>
                          </aside>
                        );
                      })()}
                    </React.Fragment>
                  ))
                )}
              </section>
            </div>
          )}

          {/* ------------------------------------------------------------------
              TAB 2: COMPANY & BUSINESS JOBS BOARD (BUKIDNON HIRING POSTS)
             ------------------------------------------------------------------ */}
          {activeTab === 'jobs' && (
            <section className="p-4 space-y-4">
              <div className="bg-emerald-950 text-white rounded-2xl p-4 shadow-sm flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block bg-amber-400 text-emerald-950 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded mb-1">
                    {t.hiringHeaderBadge}
                  </span>
                  <h2 className="text-base font-extrabold leading-tight">
                    {t.hiringTitle}
                  </h2>
                  <p className="text-xs text-emerald-100 mt-1 leading-relaxed">
                    {t.hiringDesc}
                  </p>
                </div>
                <div className="flex flex-col gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowPostJobModal(true)}
                    className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-[11px] px-3 py-2 rounded-xl shadow-xs"
                  >
                    {t.postHiringBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPostAdModal(true)}
                    className="bg-emerald-800 hover:bg-emerald-700 text-amber-200 border border-emerald-700 font-extrabold text-[10px] px-2.5 py-1.5 rounded-xl flex items-center justify-center gap-1"
                  >
                    <Megaphone className="w-3 h-3" />
                    <span>+ Shop / Pizza Ad</span>
                  </button>
                </div>
              </div>

              {/* Municipality Filter */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <MapPin className="w-4 h-4 text-emerald-700 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    aria-label="Filter jobs by Bukidnon town"
                    value={selectedMunicipality}
                    onChange={(e) => setSelectedMunicipality(e.target.value)}
                    className="w-full pl-9 pr-8 py-2 bg-white border border-stone-200 rounded-xl text-xs font-extrabold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 appearance-none"
                  >
                    {BUKIDNON_MUNICIPALITIES.map((town) => (
                      <option key={town} value={town}>
                        {town === 'All Bukidnon'
                          ? 'Tibuok Bukidnon (All Jobs)'
                          : `${town}, Bukidnon`}
                      </option>
                    ))}
                  </select>
                  <ChevronRight className="w-4 h-4 text-slate-500 rotate-90 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Company Job Listings */}
              <div className="space-y-3.5">
                {filteredCompanyJobs.map((job) => {
                  const hasApplied = appliedJobIds.includes(job.id);
                  return (
                    <article
                      key={job.id}
                      className="bg-white rounded-2xl border border-stone-200 shadow-xs p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-800">
                            <Building2 className="w-3.5 h-3.5" />
                            <span>{job.companyName}</span>
                            {job.verifiedBusiness && (
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                            )}
                          </div>
                          <h3 className="font-extrabold text-sm text-slate-900 mt-0.5">
                            {job.title}
                          </h3>
                        </div>
                        <span className="text-[10px] font-extrabold bg-amber-100 text-amber-950 px-2 py-0.5 rounded-full shrink-0">
                          {job.jobType}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                          <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                          {job.barangay}, {job.municipality}
                        </span>
                        <span>•</span>
                        <span className="font-bold text-emerald-800">{job.payRate}</span>
                      </div>

                      <p className="text-xs text-slate-600 bg-stone-50 p-2.5 rounded-xl border border-stone-100 leading-relaxed">
                        <strong className="text-slate-800">{t.requirementsLabel}</strong> {job.requirements}
                      </p>

                      <div className="pt-1 flex items-center justify-between text-[11px] text-slate-500">
                        <span>
                          {job.slots} {job.slots === 1 ? t.slotsSingular : t.slotsPlural} •{' '}
                          {job.applicantsCount} {t.appliedCountLabel}
                        </span>

                        {hasApplied ? (
                          <span className="text-emerald-700 font-extrabold flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                            <CheckCircle2 className="w-3.5 h-3.5" /> {t.appliedStatus}
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setApplyJob(job)}
                            className="bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-xs"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>{t.applyNowBtn}</span>
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* ------------------------------------------------------------------
              TAB 3: AKONG BOOKINGS
             ------------------------------------------------------------------ */}
          {activeTab === 'bookings' && (
            <section className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">{t.myBookingsTitle}</h2>
                  <p className="text-xs text-slate-500">
                    {t.myBookingsDesc}
                  </p>
                </div>
                <span className="text-xs font-extrabold bg-emerald-100 text-emerald-900 px-2.5 py-1 rounded-full">
                  {bookings.length} {bookings.length === 1 ? 'Job' : 'Jobs'}
                </span>
              </div>

              {bookings.length === 0 ? (
                <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center space-y-3">
                  <ClipboardList className="w-10 h-10 text-slate-300 mx-auto" />
                  <h3 className="font-bold text-sm text-slate-800">{t.noBookingsTitle}</h3>
                  <p className="text-xs text-slate-500">
                    {t.noBookingsDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('directory')}
                    className="bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl"
                  >
                    {t.findWorkerBtn}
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
                            booking.status === 'Nahuman Na'
                              ? 'bg-emerald-100 text-emerald-800'
                              : booking.status === 'Gidawat sa Pro'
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
                          <span className="font-bold text-slate-900">{t.taskLabel} </span>
                          {booking.issue}
                          {booking.photoAttached && (
                            <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                              <Camera className="w-3 h-3" /> {t.photoAttachedTag}
                            </span>
                          )}
                        </div>

                        {/* Interactive Demo Status Simulation */}
                        <div className="pt-2.5 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] text-slate-500">
                            Cellphone: <strong>{booking.techPhone}</strong>
                          </span>

                          <div className="flex items-center gap-2">
                            {booking.status === 'Nagpaabot og Kumpirmasyon' && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleAdvanceBookingStatus(booking.id, 'Gidawat sa Pro')
                                }
                                className="text-[11px] font-extrabold bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 shadow-xs"
                              >
                                Simulate: Pro Accepts
                              </button>
                            )}

                            {booking.status === 'Gidawat sa Pro' && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleAdvanceBookingStatus(booking.id, 'Nahuman Na')
                                }
                                className="text-[11px] font-extrabold bg-emerald-700 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-800 shadow-xs"
                              >
                                {t.markCompletedBtn}
                              </button>
                            )}

                            {booking.status === 'Nahuman Na' && !booking.reviewed && (
                              <button
                                type="button"
                                onClick={() => setReviewBookingId(booking.id)}
                                className="text-[11px] font-extrabold bg-amber-400 text-emerald-950 px-3 py-1.5 rounded-lg hover:bg-amber-300 flex items-center gap-1 shadow-xs"
                              >
                                <Star className="w-3.5 h-3.5 fill-emerald-950" />
                                {t.leaveReviewBtn}
                              </button>
                            )}

                            {booking.reviewed && (
                              <span className="text-[11px] font-extrabold text-emerald-700 flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" /> {t.reviewedTag}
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
              TAB 4: APIL / JOIN AS PRO (GCASH ONLY FOR FEATURED BOOST)
             ------------------------------------------------------------------ */}
          {activeTab === 'join' && (
            <section className="p-4">
              <div className="bg-emerald-950 text-white rounded-2xl p-4 mb-4 shadow-sm">
                <span className="inline-block bg-amber-400 text-emerald-950 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded mb-1.5">
                  {t.joinBadge}
                </span>
                <h2 className="text-base font-extrabold">
                  {t.joinTitle}
                </h2>
                <p className="text-xs text-emerald-100 mt-1 leading-relaxed">
                  {t.joinDesc}
                </p>
              </div>

              <form
                onSubmit={handleRegisterPro}
                className="bg-white rounded-2xl border border-stone-200 p-4 space-y-3.5 shadow-xs"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Imong Pangalan / Shop Name *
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
                      Kategorya sa Trabaho *
                    </label>
                    <select
                      value={proForm.category}
                      onChange={(e) => setProForm({ ...proForm, category: e.target.value })}
                      className="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    >
                      {PRIORITY_CATEGORIES.filter((c) => c.id !== 'All').map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.id}
                        </option>
                      ))}
                      <option value="Other">+ Uban pa (Isulat ang Specific)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Cellphone Number *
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

                {/* Custom Specific Trade Input */}
                {proForm.category === 'Other' && (
                  <div className="bg-amber-50/90 border border-amber-300 rounded-xl p-3">
                    <label className="block text-xs font-extrabold text-amber-950 mb-1">
                      Unsa imong Specific nga Trabaho / Skill? *
                    </label>
                    <input
                      type="text"
                      required
                      value={proForm.customCategory}
                      onChange={(e) =>
                        setProForm({ ...proForm, customCategory: e.target.value })
                      }
                      placeholder="e.g., Chainsaw Operator, Driver, Kusinero, CCTV Tech..."
                      className="w-full px-3 py-2 bg-white border border-amber-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Lungsod / City *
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
                      Barangay *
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

                {/* Covered Bukidnon Towns */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Mga Lungsod nga Imong Maadtoan (I-tap):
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
                      Starting Rate / Adlawan *
                    </label>
                    <input
                      type="text"
                      required
                      value={proForm.startingRate}
                      onChange={(e) => setProForm({ ...proForm, startingRate: e.target.value })}
                      placeholder="e.g., ₱450 / adlaw"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      TESDA / Clearance Badge
                    </label>
                    <input
                      type="text"
                      value={proForm.credentialBadge}
                      onChange={(e) =>
                        setProForm({ ...proForm, credentialBadge: e.target.value })
                      }
                      placeholder="e.g., TESDA NC II / Brgy. Clearance"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Unsa imong mga serbisyo ug gamit?
                  </label>
                  <textarea
                    rows={2}
                    value={proForm.bio}
                    onChange={(e) => setProForm({ ...proForm, bio: e.target.value })}
                    placeholder="Isulat imong experience, kagamitan, ug unsa nga mga trabaho imong dawaton..."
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
                      Naay Valid ID ug Barangay Clearance
                    </span>
                    <span className="text-[11px] text-emerald-800">
                      Mogawas ang green "Verified ID" badge sa imong profile.
                    </span>
                  </div>
                </label>

                {/* Stage 1 Listing Tier: Libre Standard vs Featured Pro Boost (GCash Only) */}
                <div className="space-y-2 pt-1">
                  <label className="block text-xs font-extrabold text-slate-800">
                    Pili og Listing Option:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setProForm({ ...proForm, listingTier: 'free' })}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        proForm.listingTier === 'free'
                          ? 'bg-emerald-50 border-emerald-600 ring-1 ring-emerald-600'
                          : 'bg-white border-stone-200 hover:bg-stone-50'
                      }`}
                    >
                      <span className="text-xs font-black text-emerald-950 block">
                        Libre (Standard)
                      </span>
                      <span className="text-[11px] font-bold text-emerald-700 block mt-0.5">
                        ₱0 / Free Launch
                      </span>
                      <span className="text-[10px] text-slate-500 block mt-1 leading-tight">
                        Regular directory listing sa imong lungsod.
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setProForm({ ...proForm, listingTier: 'featured' })}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        proForm.listingTier === 'featured'
                          ? 'bg-amber-50 border-amber-500 ring-1 ring-amber-500'
                          : 'bg-white border-stone-200 hover:bg-stone-50'
                      }`}
                    >
                      <span className="text-xs font-black text-amber-950 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-600 fill-amber-400" />
                        Featured Pro
                      </span>
                      <span className="text-[11px] font-extrabold text-amber-800 block mt-0.5">
                        ₱150 / buwan
                      </span>
                      <span className="text-[10px] text-slate-600 block mt-1 leading-tight">
                        Pinned sa pinaka-taas + Gold Top Verified badge.
                      </span>
                    </button>
                  </div>

                  {/* GCash Payment Box when Featured Pro is selected */}
                  {proForm.listingTier === 'featured' && (
                    <div className="bg-slate-900 text-white rounded-2xl p-3.5 space-y-3 border border-slate-700">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-extrabold text-amber-300 uppercase tracking-wider">
                          Pay ₱150 via GCash
                        </span>
                        <span className="bg-blue-600 text-white px-2.5 py-0.5 rounded-md text-[10px] font-extrabold">
                          GCash Express Send
                        </span>
                      </div>

                      <div className="bg-white/10 rounded-xl p-2.5 flex items-center gap-3">
                        <div className="w-16 h-16 bg-white p-1 rounded-lg shrink-0">
                          <img
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&color=0f172a&data=${encodeURIComponent(
                              `GCash: ${GCASH_INFO.numberDisplay} | ${GCASH_INFO.accountName} | PHP 150`
                            )}`}
                            alt="GCash QR"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="text-[11px] space-y-0.5 flex-1 min-w-0">
                          <span className="font-bold text-blue-300 block">
                            Official GCash Number
                          </span>
                          <span className="font-black text-sm text-white block tracking-wide">
                            {GCASH_INFO.numberDisplay}
                          </span>
                          <span className="text-[10px] text-slate-300 block truncate">
                            {GCASH_INFO.accountName}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (navigator.clipboard && navigator.clipboard.writeText) {
                              navigator.clipboard.writeText(GCASH_INFO.numberRaw).catch(() => {});
                            }
                            triggerToast('Na-copy ang GCash number!');
                          }}
                          className="bg-amber-400 text-slate-950 font-extrabold text-[10px] px-2.5 py-1.5 rounded-lg shrink-0"
                        >
                          Copy
                        </button>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-200 mb-1">
                          GCash Reference Number *
                        </label>
                        <input
                          type="text"
                          required={proForm.listingTier === 'featured'}
                          value={proForm.paymentRef}
                          onChange={(e) =>
                            setProForm({ ...proForm, paymentRef: e.target.value })
                          }
                          placeholder="e.g., 9014827361529"
                          className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-xl text-xs text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{t.publishProBtn}</span>
                </button>
              </form>
            </section>
          )}
        </main>

        {/* ====================================================================
            BOTTOM NAVIGATION BAR (4 TABS)
           ==================================================================== */}
        <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-stone-200 px-2 py-2 flex items-center justify-around z-30 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
          <button
            type="button"
            onClick={() => setActiveTab('directory')}
            className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl transition-all ${
              activeTab === 'directory'
                ? 'text-emerald-800 font-extrabold bg-emerald-50'
                : 'text-slate-500 font-semibold hover:text-slate-800'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px]">{t.navMicroJobs}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('jobs')}
            className={`relative flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl transition-all ${
              activeTab === 'jobs'
                ? 'text-emerald-800 font-extrabold bg-emerald-50'
                : 'text-slate-500 font-semibold hover:text-slate-800'
            }`}
          >
            <Briefcase className="w-5 h-5" />
            <span className="text-[10px]">{t.navHiring}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('bookings')}
            className={`relative flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl transition-all ${
              activeTab === 'bookings'
                ? 'text-emerald-800 font-extrabold bg-emerald-50'
                : 'text-slate-500 font-semibold hover:text-slate-800'
            }`}
          >
            <div className="relative">
              <ClipboardList className="w-5 h-5" />
              {bookings.length > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-amber-400 text-emerald-950 font-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {bookings.length}
                </span>
              )}
            </div>
            <span className="text-[10px]">{t.navBookings}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('join')}
            className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl transition-all ${
              activeTab === 'join'
                ? 'text-emerald-800 font-extrabold bg-emerald-50'
                : 'text-slate-500 font-semibold hover:text-slate-800'
            }`}
          >
            <UserPlus className="w-5 h-5" />
            <span className="text-[10px]">{t.navJoin}</span>
          </button>
        </nav>

        {/* ====================================================================
            MODAL 1: LANDMARK-BASED BOOKING DRAWER (WITH 1-TAP MICRO-JOB CHIPS)
           ==================================================================== */}
        {bookingTech && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200">
              <div className="sticky top-0 bg-emerald-950 text-white px-5 py-4 flex items-center justify-between z-10">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-amber-400 font-extrabold">
                    {t.bookModalEyebrow}
                  </span>
                  <h3 className="font-extrabold text-base leading-tight">
                    {bookingTech.displayName}
                  </h3>
                  <p className="text-xs text-emerald-100">
                    {bookingTech.category} • {bookingTech.startingRate}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingTech(null)}
                  className="w-8 h-8 rounded-full bg-emerald-800 text-white flex items-center justify-center hover:bg-emerald-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmitBooking} className="p-5 space-y-3.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.yourNameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={bookingForm.customerName}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, customerName: e.target.value })
                      }
                      placeholder="Juan Dela Cruz"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      required
                      value={bookingForm.customerPhone}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, customerPhone: e.target.value })
                      }
                      placeholder="09XX-XXX-XXXX"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.townLabel}
                    </label>
                    <select
                      value={bookingForm.municipality}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, municipality: e.target.value })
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
                      {t.barangayLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={bookingForm.barangay}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, barangay: e.target.value })
                      }
                      placeholder="e.g., Brgy. Butong, P-3"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.landmarkLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={bookingForm.landmark}
                    onChange={(e) =>
                      setBookingForm({ ...bookingForm, landmark: e.target.value })
                    }
                    placeholder="e.g., Atbang sa Brgy. Hall / duol sa elementary school"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>

                {/* Quick 1-Tap Specific Micro-Jobs Chips inside Booking Drawer */}
                {bookingTech.microServices && bookingTech.microServices.length > 0 && (
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      {t.quickTapLabel}
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {bookingTech.microServices.map((svc) => (
                        <button
                          key={svc}
                          type="button"
                          onClick={() =>
                            setBookingForm((prev) => ({
                              ...prev,
                              issue: prev.issue ? `${svc} — ${prev.issue}` : svc
                            }))
                          }
                          className="text-[11px] font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-900 px-2.5 py-1 rounded-lg border border-emerald-200"
                        >
                          + {svc}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.issueLabel}
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={bookingForm.issue}
                    onChange={(e) => setBookingForm({ ...bookingForm, issue: e.target.value })}
                    placeholder="e.g., Nagtulo ang gripo sa kusina, or magpa-gapas sa nataran..."
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setBookingForm((prev) => ({
                        ...prev,
                        photoAttached: !prev.photoAttached
                      }))
                    }
                    className={`mt-2 w-full py-2 px-3 rounded-xl border border-dashed text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      bookingForm.photoAttached
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                        : 'bg-stone-50 border-stone-300 text-slate-600 hover:bg-stone-100'
                    }`}
                  >
                    <Camera className="w-4 h-4" />
                    <span>
                      {bookingForm.photoAttached
                        ? t.photoAddedBtn
                        : t.attachPhotoBtn}
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.dayLabel}
                    </label>
                    <select
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                      className="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold"
                    >
                      <option value="Karon Dayon (Urgent)">Karon Dayon (Urgent)</option>
                      <option value="Ugma (Tomorrow)">Ugma (Tomorrow)</option>
                      <option value="Karong Sabado/Dominggo">Karong Sabado/Dominggo</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.timeLabel}
                    </label>
                    <select
                      value={bookingForm.timeSlot}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, timeSlot: e.target.value })
                      }
                      className="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold"
                    >
                      <option value="Buntag (8:00 AM - 12:00 PM)">Buntag (8AM–12PM)</option>
                      <option value="Hapon (1:00 PM - 5:00 PM)">Hapon (1PM–5PM)</option>
                      <option value="Bisan Unsang Orasa">Bisan Unsang Orasa</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {['Cash Human sa Trabaho', 'Direct GCash sa Pro'].map((method) => {
                    const selected = bookingForm.paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() =>
                          setBookingForm({ ...bookingForm, paymentMethod: method })
                        }
                        className={`p-2.5 rounded-xl border text-left text-xs font-bold flex items-center gap-2 transition-all ${
                          selected
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                            : 'bg-white border-stone-200 text-slate-600'
                        }`}
                      >
                        {method.includes('GCash') ? (
                          <Smartphone className="w-4 h-4 text-blue-600 shrink-0" />
                        ) : (
                          <Banknote className="w-4 h-4 text-emerald-700 shrink-0" />
                        )}
                        <span className="leading-tight">{method}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-[11px] text-amber-900 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Klarong Presyo:</strong> {bookingTech.startingRate} ({bookingTech.travelFee}). Direktang bayad human mahuman ang trabaho.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-md transition-all"
                >
                  {t.sendRequestBtn}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL 2: LOW-SIGNAL SMS / CALL FALLBACK
           ==================================================================== */}
        {fallbackTech && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                    {t.smsFallbackBadge}
                  </span>
                  <h3 className="font-extrabold text-base text-slate-900 mt-1">
                    {fallbackTech.displayName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {fallbackTech.category} • {fallbackTech.baseMunicipality}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFallbackTech(null)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-stone-100 rounded-2xl p-4 text-center border border-stone-200">
                <span className="text-[11px] font-semibold text-slate-500 block">
                  Direct Mobile Number
                </span>
                <span className="text-xl font-black tracking-wide text-emerald-950 block mt-0.5">
                  {fallbackTech.phone}
                </span>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-[11px] text-slate-700 space-y-1">
                <span className="font-extrabold text-amber-950 block">
                  {t.smsTemplateTitle}
                </span>
                <p className="italic text-slate-700 leading-relaxed">
                  "{t.smsBody(fallbackTech.displayName, fallbackTech.category, fallbackTech.baseMunicipality)}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopySms(fallbackTech)}
                  className="py-2.5 px-3 rounded-xl bg-emerald-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 hover:bg-emerald-800"
                >
                  {copiedSms ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedSms ? t.copiedSmsBtn : t.copySmsBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    triggerToast(`Calling ${fallbackTech.phone}...`);
                    setFallbackTech(null);
                  }}
                  className="py-2.5 px-3 rounded-xl border border-stone-300 bg-white text-slate-800 font-extrabold text-xs flex items-center justify-center gap-1.5 hover:bg-stone-50"
                >
                  <Phone className="w-4 h-4 text-emerald-700" />
                  <span>{t.callDirectBtn}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL 3: POST-JOB 1–5 STAR VERIFIED REVIEW
           ==================================================================== */}
        {reviewBookingId && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-extrabold text-base text-slate-900">
                  I-rate ang Nahuman nga Trabaho
                </h3>
                <button
                  type="button"
                  onClick={() => setReviewBookingId(null)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitReview} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Pila ka bituon (1–5 Stars):
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                        className="p-1.5 rounded-lg bg-stone-50 border border-stone-200 hover:border-amber-400"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= reviewForm.rating
                              ? 'fill-amber-400 text-amber-500'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Imong Komento para sa mga Silingan sa Bukidnon
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                    placeholder="e.g., On-time niabot, limpyo mutrabaho, ug sakto ra ang presyo..."
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl"
                >
                  I-post ang Verified Review
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL 4: ALL 12 BUKIDNON MICRO-JOB SECTORS OVERVIEW
           ==================================================================== */}
        {showAllSectorsModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[88vh] overflow-y-auto shadow-2xl border border-stone-200">
              <div className="sticky top-0 bg-emerald-950 text-white px-5 py-4 flex items-center justify-between z-10">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-amber-400 font-extrabold">
                    Complete Bukidnon Catalog
                  </span>
                  <h3 className="font-extrabold text-base leading-tight">
                    Tanan 12 ka Micro-Job Sectors
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllSectorsModal(false)}
                  className="w-8 h-8 rounded-full bg-emerald-800 text-white flex items-center justify-center hover:bg-emerald-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 space-y-2.5">
                {ALL_TWELVE_SECTORS.map((item) => (
                  <div
                    key={item.sector}
                    className="bg-stone-50 rounded-xl p-3 border border-stone-200/80 space-y-1"
                  >
                    <h4 className="font-extrabold text-xs text-emerald-950">
                      {item.sector}
                    </h4>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      {item.roles}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL 5: APPLY TO COMPANY JOB MODAL
           ==================================================================== */}
        {applyJob && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                    Quick Job Application
                  </span>
                  <h3 className="font-extrabold text-sm text-slate-900 mt-1">
                    {applyJob.title}
                  </h3>
                  <p className="text-xs text-slate-500">{applyJob.companyName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setApplyJob(null)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleApplyToCompanyJob} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Imong Pangalan *
                  </label>
                  <input
                    type="text"
                    required
                    value={jobApplyForm.applicantName}
                    onChange={(e) =>
                      setJobApplyForm({ ...jobApplyForm, applicantName: e.target.value })
                    }
                    placeholder="e.g., Ramil M. Bautista"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Cellphone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={jobApplyForm.applicantPhone}
                    onChange={(e) =>
                      setJobApplyForm({ ...jobApplyForm, applicantPhone: e.target.value })
                    }
                    placeholder="09XX-XXX-XXXX"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Barangay & Lungsod
                  </label>
                  <input
                    type="text"
                    value={jobApplyForm.barangay}
                    onChange={(e) =>
                      setJobApplyForm({ ...jobApplyForm, barangay: e.target.value })
                    }
                    placeholder="e.g., Brgy. Poblacion, Quezon"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Mubo nga Experience / Clearance
                  </label>
                  <textarea
                    rows={2}
                    value={jobApplyForm.experienceNote}
                    onChange={(e) =>
                      setJobApplyForm({ ...jobApplyForm, experienceNote: e.target.value })
                    }
                    placeholder="e.g., Naa na koy Valid ID ug Brgy. Clearance, andam mosugod..."
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl"
                >
                  I-send ang Application
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL 6: POST A COMPANY JOB OPENING (GCASH ONLY)
           ==================================================================== */}
        {showPostJobModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200">
              <div className="sticky top-0 bg-emerald-950 text-white px-5 py-4 flex items-center justify-between z-10">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-amber-400 font-extrabold">
                    Bukidnon Business / Store Hiring
                  </span>
                  <h3 className="font-extrabold text-base leading-tight">
                    Post og Job Opening
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPostJobModal(false)}
                  className="w-8 h-8 rounded-full bg-emerald-800 text-white flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateCompanyJob} className="p-5 space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Pangalan sa Kompanya / Tindahan / Farm *
                  </label>
                  <input
                    type="text"
                    required
                    value={newJobForm.companyName}
                    onChange={(e) =>
                      setNewJobForm({ ...newJobForm, companyName: e.target.value })
                    }
                    placeholder="e.g., Valencia Hardware & Trading"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Posisyon nga Gipangita *
                  </label>
                  <input
                    type="text"
                    required
                    value={newJobForm.title}
                    onChange={(e) => setNewJobForm({ ...newJobForm, title: e.target.value })}
                    placeholder="e.g., 2 Bantay Tindahan / Cashier"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Lungsod / City *
                    </label>
                    <select
                      value={newJobForm.municipality}
                      onChange={(e) =>
                        setNewJobForm({ ...newJobForm, municipality: e.target.value })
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
                      Sweldo / Rate *
                    </label>
                    <input
                      type="text"
                      required
                      value={newJobForm.payRate}
                      onChange={(e) => setNewJobForm({ ...newJobForm, payRate: e.target.value })}
                      placeholder="e.g., ₱450 / adlaw"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Klase sa Trabaho
                    </label>
                    <select
                      value={newJobForm.jobType}
                      onChange={(e) => setNewJobForm({ ...newJobForm, jobType: e.target.value })}
                      className="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold"
                    >
                      <option value="Full-Time">Full-Time</option>
                      <option value="Part-Time">Part-Time</option>
                      <option value="Contract / Pakyaw">Contract / Pakyaw</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={newJobForm.contactPhone}
                      onChange={(e) =>
                        setNewJobForm({ ...newJobForm, contactPhone: e.target.value })
                      }
                      placeholder="09XX-XXX-XXXX"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Requirements
                  </label>
                  <textarea
                    rows={2}
                    value={newJobForm.requirements}
                    onChange={(e) =>
                      setNewJobForm({ ...newJobForm, requirements: e.target.value })
                    }
                    placeholder="e.g., Valid ID, Brgy. Clearance, buotan ug kasaligan..."
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                {/* Company Hiring Post Fee (₱199 via GCash Only) */}
                <div className="bg-slate-900 text-white rounded-2xl p-3.5 space-y-2.5 border border-slate-700">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-amber-300 uppercase tracking-wider">
                      Job Post Fee: ₱199 (30 Days)
                    </span>
                    <span className="bg-blue-600 text-white px-2.5 py-0.5 rounded-md text-[10px] font-extrabold">
                      GCash Only
                    </span>
                  </div>

                  <div className="text-[11px] text-slate-200 flex items-center justify-between bg-white/10 px-3 py-2 rounded-xl">
                    <span>
                      Send ₱199 to{' '}
                      <strong className="text-white">{GCASH_INFO.numberDisplay} (GCash)</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                          navigator.clipboard.writeText(GCASH_INFO.numberRaw).catch(() => {});
                        }
                        triggerToast('Na-copy ang GCash number!');
                      }}
                      className="text-amber-300 font-extrabold underline"
                    >
                      Copy
                    </button>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-200 mb-1">
                      GCash Reference Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={newJobForm.paymentRef}
                      onChange={(e) =>
                        setNewJobForm({ ...newJobForm, paymentRef: e.target.value })
                      }
                      placeholder="Isulat ang GCash Reference Number human mag-send"
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-xl text-xs text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-md"
                >
                  I-post ang Hiring
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL 7: SHARE APP & PRINTABLE QR POSTER PREVIEW
           ==================================================================== */}
        {showQrModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200">
              <div className="sticky top-0 bg-emerald-950 text-white px-5 py-4 flex items-center justify-between z-10">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-amber-400 font-extrabold">
                    I-share sa Bukidnon
                  </span>
                  <h3 className="font-extrabold text-base leading-tight">
                    TrabahoNow QR Code & Flyer
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowQrModal(false)}
                  className="w-8 h-8 rounded-full bg-emerald-800 text-white flex items-center justify-center hover:bg-emerald-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-1.5 bg-stone-100 p-1 rounded-xl border border-stone-200 text-xs font-extrabold">
                  <button
                    type="button"
                    onClick={() => setQrTab('scan')}
                    className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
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
                    className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                      qrTab === 'poster'
                        ? 'bg-emerald-800 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Printable Poster</span>
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    App Web Link:
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={appUrlInput}
                      onChange={(e) => {
                        setQrLoadError(false);
                        setAppUrlInput(e.target.value);
                      }}
                      className="flex-1 px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                          navigator.clipboard.writeText(appUrlInput).catch(() => {});
                        }
                        setCopiedLink(true);
                        triggerToast(`Na-copy na ang link: ${appUrlInput}`);
                        setTimeout(() => setCopiedLink(false), 2500);
                      }}
                      className="px-3 py-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl flex items-center gap-1 shrink-0"
                    >
                      {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedLink ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                {qrTab === 'scan' ? (
                  <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 text-center space-y-3">
                    <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-900 text-[11px] font-extrabold px-3 py-1 rounded-full">
                      <Share2 className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Ipa-scan sa Customer o Technician</span>
                    </div>

                    <div className="w-48 h-48 mx-auto bg-white p-3 rounded-2xl border-2 border-emerald-900 shadow-sm flex items-center justify-center">
                      {!qrLoadError ? (
                        <img
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&color=022c22&data=${encodeURIComponent(
                            appUrlInput.trim() || 'https://trabaho-now.online'
                          )}`}
                          alt="TrabahoNow Bukidnon QR Code"
                          onError={() => setQrLoadError(true)}
                          className="w-full h-full object-contain rounded-lg"
                        />
                      ) : (
                        <img
                          src={`https://quickchart.io/qr?size=220x220&dark=022c22&text=${encodeURIComponent(
                            appUrlInput.trim() || 'https://trabaho-now.online'
                          )}`}
                          alt="TrabahoNow Bukidnon Backup QR Code"
                          className="w-full h-full object-contain rounded-lg"
                        />
                      )}
                    </div>

                    {qrLoadError && (
                      <p className="text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5">
                        Primary QR server had a hiccup—switched to backup QR. If a camera still fails to scan, tap <strong>Copy</strong> and paste the link directly.
                      </p>
                    )}

                    <div className="space-y-1">
                      <p className="font-extrabold text-sm text-slate-900">
                        TrabahoNow — Micro-Jobs sa Bukidnon
                      </p>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        1. I-open ang camera sa cellphone ug i-scan ang QR code.<br />
                        2. Kung dili mo-scan ang camera, i-tap ang <strong>Copy</strong> ug i-paste sa browser ang <strong>https://trabaho-now.online</strong>.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="border-2 border-emerald-950 rounded-2xl overflow-hidden bg-white shadow-md">
                      <div className="bg-emerald-950 text-white p-4 text-center space-y-1">
                        <span className="inline-block bg-amber-400 text-emerald-950 text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full">
                          Para sa Taga-Bukidnon!
                        </span>
                        <h4 className="text-xl font-black tracking-tight">
                          Trabaho<span className="text-amber-400">Now</span>
                        </h4>
                        <p className="text-xs font-bold text-emerald-100">
                          Micro-Jobs & Verified Local Pros sa Bukidnon
                        </p>
                      </div>

                      <div className="p-4 text-center space-y-3">
                        <p className="text-xs font-extrabold text-slate-800 leading-snug">
                          Nangita og kasaligan nga trabahante o gusto ka modawat og sideline?
                        </p>

                        <div className="flex flex-wrap justify-center gap-1 text-[10px] font-bold text-emerald-950">
                          {[
                            'Tubero / Plumber',
                            'Aircon & Ref',
                            'Electrician & Solar',
                            'Panday & Welder',
                            'Motor & Auto',
                            'Taga-Gapas / Farm',
                            'Yaya & Bantay Tindahan',
                            'Pabili / Delivery'
                          ].map((tag) => (
                            <span
                              key={tag}
                              className="bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md"
                            >
                              ✓ {tag}
                            </span>
                          ))}
                        </div>

                        <div className="bg-amber-50/80 border-2 border-dashed border-amber-400 rounded-2xl p-3.5 space-y-2">
                          <div className="w-36 h-36 mx-auto bg-white p-2 rounded-xl border border-stone-200 shadow-xs">
                            <img
                              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&color=022c22&data=${encodeURIComponent(
                                appUrlInput || 'https://trabaho-now.online'
                              )}`}
                              alt="Printable Poster QR Code"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <p className="text-[11px] font-black uppercase tracking-wide text-emerald-950">
                            SCAN ARON MAG-BOOK O MO-APIL LIBRE!
                          </p>
                          <p className="text-[10px] font-semibold text-slate-600 break-all">
                            {appUrlInput}
                          </p>
                        </div>

                        <div className="text-[10px] text-slate-500 font-semibold">
                          Quezon • Maramag • Valencia • Don Carlos • Malaybalay • Manolo Fortich
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        triggerToast('Tip: I-screenshot o i-print (Ctrl+P) kini nga flyer ug ipapilit sa hardware o sari-sari store!');
                        if (typeof window !== 'undefined' && window.print) {
                          window.print();
                        }
                      }}
                      className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print / Save Flyer Poster</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL 8: POST LOCAL SHOP / PIZZA PROMO AD (GCASH ONLY)
           ==================================================================== */}
        {showPostAdModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200">
              <div className="sticky top-0 bg-emerald-950 text-white px-5 py-4 flex items-center justify-between z-10">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-amber-400 font-extrabold flex items-center gap-1">
                    <Pizza className="w-3 h-3" /> Advertise Your Shop in Bukidnon
                  </span>
                  <h3 className="font-extrabold text-base leading-tight">
                    Post Local Shop / Pizza Promo
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPostAdModal(false)}
                  className="w-8 h-8 rounded-full bg-emerald-800 text-white flex items-center justify-center hover:bg-emerald-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateLocalAd} className="p-5 space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Pangalan sa Tindahan / Pizza Store *
                  </label>
                  <input
                    type="text"
                    required
                    value={newAdForm.businessName}
                    onChange={(e) =>
                      setNewAdForm({ ...newAdForm, businessName: e.target.value })
                    }
                    placeholder="e.g., Kuya Jay's Brick-Oven Pizza Quezon"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Klase sa Negosyo
                    </label>
                    <select
                      value={newAdForm.categoryLabel}
                      onChange={(e) =>
                        setNewAdForm({ ...newAdForm, categoryLabel: e.target.value })
                      }
                      className="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold"
                    >
                      <option value="Pizza & Food Promo">Pizza & Food Promo</option>
                      <option value="Milk Tea & Cafe">Milk Tea & Cafe</option>
                      <option value="Hardware & Construction">Hardware & Construction</option>
                      <option value="Auto & Motor Parts">Auto & Motor Parts</option>
                      <option value="Agri-Vet & Farm Supply">Agri-Vet & Farm Supply</option>
                      <option value="Local Shop Promo">Other Local Shop</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Order / Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={newAdForm.contact}
                      onChange={(e) =>
                        setNewAdForm({ ...newAdForm, contact: e.target.value })
                      }
                      placeholder="09XX-XXX-XXXX"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Location / Barangay & Lungsod *
                  </label>
                  <input
                    type="text"
                    required
                    value={newAdForm.towns}
                    onChange={(e) => setNewAdForm({ ...newAdForm, towns: e.target.value })}
                    placeholder="e.g., Poblacion, Quezon, Bukidnon"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Promo Offer / Menu Headline *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={newAdForm.tagline}
                    onChange={(e) => setNewAdForm({ ...newAdForm, tagline: e.target.value })}
                    placeholder="e.g., Buy 1 Take 1 Barkada Hawaiian & Pepperoni Pizza — ₱299 lang!"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Promo Code (Optional)
                    </label>
                    <input
                      type="text"
                      value={newAdForm.promoCode}
                      onChange={(e) =>
                        setNewAdForm({ ...newAdForm, promoCode: e.target.value })
                      }
                      placeholder="e.g., PIZZA50"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs uppercase font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Discount / Freebie Note
                    </label>
                    <input
                      type="text"
                      value={newAdForm.promoNote}
                      onChange={(e) =>
                        setNewAdForm({ ...newAdForm, promoNote: e.target.value })
                      }
                      placeholder="e.g., Free iced tea or ₱50 OFF"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                    />
                  </div>
                </div>

                {/* Ad Duration Selector */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setNewAdForm({ ...newAdForm, planTier: 'weekly' })}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      newAdForm.planTier === 'weekly'
                        ? 'bg-emerald-50 border-emerald-600 ring-1 ring-emerald-600'
                        : 'bg-white border-stone-200'
                    }`}
                  >
                    <span className="text-xs font-black text-emerald-950 block">
                      7-Day Promo Blast
                    </span>
                    <span className="text-[11px] font-extrabold text-emerald-700">
                      ₱150 / semana
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setNewAdForm({ ...newAdForm, planTier: 'monthly' })}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      newAdForm.planTier === 'monthly'
                        ? 'bg-amber-50 border-amber-500 ring-1 ring-amber-500'
                        : 'bg-white border-stone-200'
                    }`}
                  >
                    <span className="text-xs font-black text-amber-950 block">
                      30-Day Local Partner
                    </span>
                    <span className="text-[11px] font-extrabold text-amber-800">
                      ₱399 / buwan
                    </span>
                  </button>
                </div>

                {/* GCash Payment Box */}
                <div className="bg-slate-900 text-white rounded-2xl p-3.5 space-y-2.5 border border-slate-700">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-amber-300 uppercase tracking-wider">
                      Pay {newAdForm.planTier === 'monthly' ? '₱399' : '₱150'} via GCash
                    </span>
                    <span className="bg-blue-600 text-white px-2.5 py-0.5 rounded-md text-[10px] font-extrabold">
                      GCash Only
                    </span>
                  </div>

                  <div className="text-[11px] text-slate-200 flex items-center justify-between bg-white/10 px-3 py-2 rounded-xl">
                    <span>
                      Send to <strong className="text-white">{GCASH_INFO.numberDisplay}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                          navigator.clipboard.writeText(GCASH_INFO.numberRaw).catch(() => {});
                        }
                        triggerToast('Na-copy ang GCash number!');
                      }}
                      className="text-amber-300 font-extrabold underline"
                    >
                      Copy
                    </button>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-200 mb-1">
                      GCash Reference Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={newAdForm.paymentRef}
                      onChange={(e) =>
                        setNewAdForm({ ...newAdForm, paymentRef: e.target.value })
                      }
                      placeholder="Isulat ang GCash Reference Number"
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-xl text-xs text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-md"
                >
                  I-publish ang Store / Pizza Promo
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
