import React, { useState, useMemo } from 'react';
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
  AlertCircle,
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
  Tag
} from 'lucide-react';

// ============================================================================
// DATA & CONSTANTS: BUKIDNON MUNICIPALITIES, CATEGORIES & INITIAL PROS
// ============================================================================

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
    jobsCompleted: 163,
    availableToday: true,
    phone: '0918-552-9012',
    bio: 'Automatic & twin-tub washing machine repair, inverter refrigerators, microwave ovens, and LED TV power board fixes.',
    reviews: []
  }
];

const INITIAL_LOCAL_ADS = [
  {
    id: 'ad-1',
    businessName: 'Bukidnon Brick-Oven & Barkada Pizza',
    categoryLabel: 'Local Food Partner',
    tagline: 'Buy 1 Take 1 Barkada Pizza! Fast delivery sa Quezon & Maramag.',
    towns: 'Quezon & Maramag',
    promoCode: 'PIZZA50',
    contact: '0917-555-0192'
  },
  {
    id: 'ad-2',
    businessName: 'Bukidnon Builders & Hardware Supply',
    categoryLabel: 'Hardware & Solar Partner',
    tagline: '10% OFF sa PVC pipes, breakers, ug solar floodlights para sa TrabahoNow.',
    towns: 'Valencia & Quezon',
    promoCode: 'TRABAHO10',
    contact: '0918-220-4410'
  }
];

const INITIAL_HIRING_POSTS = [
  {
    id: 'job-1',
    companyName: 'Bukidnon Agri-Vet & Farm Supply',
    title: 'Delivery Driver (Multicab / Elf)',
    municipality: 'Quezon',
    barangay: 'Poblacion',
    payRate: '₱550 / adlaw + Meal Allowance',
    jobType: 'Full-Time',
    contactPhone: '0917-300-8812'
  },
  {
    id: 'job-2',
    companyName: 'Valencia Cold Storage & Ice Plant',
    title: 'Assistant Aircon / Ref Technician',
    municipality: 'Valencia City',
    barangay: 'Brgy. Lumbo',
    payRate: '₱600 / adlaw',
    jobType: 'Contract / On-Call',
    contactPhone: '0935-412-9901'
  }
];

// ============================================================================
// MAIN APPLICATION COMPONENT: TRABAHONOW (CLEAN LIVE HEADER)
// ============================================================================

export default function App() {
  // Navigation & Language States
  const [activeTab, setActiveTab] = useState('directory'); // 'directory' | 'jobs' | 'bookings' | 'join'
  const [language, setLanguage] = useState('bisaya');

  // Core Marketplace State
  const [technicians, setTechnicians] = useState(INITIAL_TECHNICIANS);
  const [bookings, setBookings] = useState([]);
  const [localAds, setLocalAds] = useState(INITIAL_LOCAL_ADS);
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

  // Post-Job Review Form State
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: ''
  });

  // Local Shop / Pizza Ad Form State
  const [adForm, setAdForm] = useState({
    businessName: '',
    categoryLabel: 'Pizza / Food Shop',
    tagline: '',
    towns: 'Quezon & Maramag',
    promoCode: '',
    contact: '',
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

  // Translations for Dialect Selector
  const t = useMemo(() => {
    const dict = {
      bisaya: {
        subtitle: 'Micro-Jobs sa Bukidnon',
        langLabel: 'PINULONGAN / LANGUAGE:',
        allTowns: 'Tibuok Bukidnon (All LGUs)',
        verifiedOnly: 'Verified ID',
        searchPlaceholder: 'Pangita og ngalan, aircon, tubo, Butong...',
        tabHome: 'Micro-Jobs',
        tabJobs: 'Hiring Posts',
        tabBookings: 'Bookings',
        tabJoin: 'Apil (Pro)'
      },
      english: {
        subtitle: 'Micro-Jobs across Bukidnon',
        langLabel: 'LANGUAGE:',
        allTowns: 'All Bukidnon (All LGUs)',
        verifiedOnly: 'Verified ID',
        searchPlaceholder: 'Search name, aircon, plumbing, Butong...',
        tabHome: 'Micro-Jobs',
        tabJobs: 'Hiring Posts',
        tabBookings: 'Bookings',
        tabJoin: 'Join (Pro)'
      },
      tagalog: {
        subtitle: 'Micro-Jobs sa Bukidnon',
        langLabel: 'WIKA / LANGUAGE:',
        allTowns: 'Buong Bukidnon (All LGUs)',
        verifiedOnly: 'Verified ID',
        searchPlaceholder: 'Maghanap ng pangalan, aircon, tubo...',
        tabHome: 'Micro-Jobs',
        tabJobs: 'Hiring Posts',
        tabBookings: 'Bookings',
        tabJoin: 'Sali (Pro)'
      }
    };
    return dict[language] || dict.bisaya;
  }, [language]);

  // Helper: Show temporary notification toast
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3600);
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
    const targetBooking = bookings.find((b) => b.id === reviewBookingId);
    if (!targetBooking) return;

    setTechnicians((prev) =>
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
      coveredTowns: Array.from(new Set([proForm.baseMunicipality, ...proForm.coveredTowns])),
      startingRate: formattedRate,
      rateDetail: 'base service call / inspection',
      travelFee: proForm.travelFee.trim() || '+₱100 gawas sa Poblacion',
      verifiedId: proForm.idSubmitted,
      tesdaBadge: proForm.tesdaBadge.trim() || null,
      rating: 5.0,
      jobsCompleted: 1,
      availableToday: true,
      phone: proForm.phone.trim(),
      bio:
        proForm.bio.trim() ||
        `Reliable ${proForm.category.toLowerCase()} technician serving ${proForm.baseMunicipality} and nearby Bukidnon towns.`,
      reviews: []
    };

    setTechnicians((prev) => [newTech, ...prev]);
    setSelectedMunicipality('All Bukidnon');
    setSelectedCategory('All Trades');
    setActiveTab('directory');
    triggerToast(`Welcome sa TrabahoNow, ${newTech.displayName}! Live na imong profile.`);
  };

  // Submit Local Shop / Pizza Ad
  const handleSubmitLocalAd = (e) => {
    e.preventDefault();
    if (!adForm.businessName.trim() || !adForm.tagline.trim() || !adForm.contact.trim()) {
      triggerToast('Palihug isulat ang ngalan sa tindahan, promo, ug contact number.');
      return;
    }

    const createdAd = {
      id: `ad-${Date.now()}`,
      businessName: adForm.businessName.trim(),
      categoryLabel: adForm.categoryLabel,
      tagline: adForm.tagline.trim(),
      towns: adForm.towns.trim() || 'Bukidnon',
      promoCode: adForm.promoCode.trim().toUpperCase() || 'BUKIDNON',
      contact: adForm.contact.trim()
    };

    setLocalAds((prev) => [createdAd, ...prev]);
    setShowAdModal(false);
    setAdForm({
      businessName: '',
      categoryLabel: 'Pizza / Food Shop',
      tagline: '',
      towns: 'Quezon & Maramag',
      promoCode: '',
      contact: '',
      paymentRef: ''
    });
    triggerToast(`Live na ang ad sa ${createdAd.businessName}!`);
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
            1. CLEAN LIVE HEADER (NO BUKIDNON PILL, NO PRO DEMO TOGGLE)
           ==================================================================== */}
        <header className="sticky top-0 z-30 bg-emerald-950 text-white px-4 pt-3.5 pb-3 shadow-md">
          <div className="flex items-center justify-between gap-2">
            {/* Brand Logo & Subtitle */}
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-black text-base shadow-inner tracking-tighter shrink-0">
                TN
              </div>
              <div>
                <h1 className="font-extrabold text-base tracking-tight leading-none">
                  Trabaho<span className="text-amber-400">Now</span>
                </h1>
                <p className="text-[11px] text-emerald-100/90 mt-0.5 leading-tight">
                  {t.subtitle}
                </p>
              </div>
            </div>

            {/* Right Controls: Compact QR Share Button */}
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

          {/* Language / Dialect Selector Bar */}
          <div className="mt-2.5 bg-emerald-900/80 border border-emerald-800/90 rounded-full px-3 py-1.5 flex items-center justify-between gap-2">
            <span className="text-[10px] font-extrabold tracking-wider text-emerald-200 uppercase">
              {t.langLabel}
            </span>
            <select
              aria-label="Select Language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-amber-400 text-emerald-950 font-extrabold text-xs px-3 py-1 rounded-full focus:outline-none cursor-pointer"
            >
              <option value="bisaya">Bisaya (Cebuano)</option>
              <option value="english">English</option>
              <option value="tagalog">Tagalog</option>
            </select>
          </div>
        </header>

        {/* Floating Toast Notification */}
        {toastMessage && (
          <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-sm bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 flex items-center gap-2.5 text-xs font-medium">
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
                          {town === 'All Bukidnon' ? t.allTowns : `${town}, Bukidnon`}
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
                    <span>{t.verifiedOnly}</span>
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

              {/* Local Shop & Pizza Promo Partner Card */}
              {localAds.length > 0 && (
                <section className="px-4 pt-3">
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-3.5 shadow-xs space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-amber-400/90 text-emerald-950 px-2 py-0.5 rounded">
                        <Store className="w-3 h-3" /> {localAds[0].categoryLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowAdModal(true)}
                        className="text-[11px] font-extrabold text-emerald-800 hover:underline"
                      >
                        + Post Shop / Pizza Ad
                      </button>
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900">
                        {localAds[0].businessName}
                      </h3>
                      <p className="text-xs text-slate-700 mt-0.5 leading-snug">
                        {localAds[0].tagline}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-1 text-xs">
                      <span className="inline-flex items-center gap-1 font-extrabold text-emerald-900 bg-white px-2.5 py-1 rounded-lg border border-amber-200">
                        <Tag className="w-3 h-3 text-amber-600" /> Code: {localAds[0].promoCode}
                      </span>
                      <span className="font-bold text-slate-700">
                        Order: <strong className="text-emerald-900">{localAds[0].contact}</strong>
                      </span>
                    </div>
                  </div>
                </section>
              )}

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
                            {tech.availableToday ? 'Available Karon' : 'Busy'}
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
                          <span>SMS / Call</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenBooking(tech)}
                          className="flex-[1.4] py-2.5 px-3 rounded-xl bg-emerald-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-xs hover:bg-emerald-800 active:scale-[0.99] transition-all"
                        >
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Book Service</span>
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
            BOTTOM NAVIGATION BAR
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
            <span className="text-[11px]">{t.tabHome}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('jobs')}
            className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl transition-all ${
              activeTab === 'jobs'
                ? 'text-emerald-800 font-extrabold bg-emerald-50'
                : 'text-slate-500 font-semibold hover:text-slate-800'
            }`}
          >
            <Briefcase className="w-5 h-5" />
            <span className="text-[11px]">{t.tabJobs}</span>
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
            <span className="text-[11px]">{t.tabBookings}</span>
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
            <span className="text-[11px]">{t.tabJoin}</span>
          </button>
        </nav>

        {/* ====================================================================
            MODAL: LANDMARK-BASED BOOKING DRAWER
           ==================================================================== */}
        {bookingTech && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200">
              <div className="sticky top-0 bg-emerald-950 text-white px-5 py-4 flex items-center justify-between z-10">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-amber-400 font-extrabold">
                    Book Home Service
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
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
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
                      Municipality / City *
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
                      Barangay & Purok *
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
                    Nearest Landmark / Purok Sketch *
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

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Describe the Problem *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={bookingForm.issue}
                    onChange={(e) => setBookingForm({ ...bookingForm, issue: e.target.value })}
                    placeholder="e.g., Aircon dili na mobugnaw, or water pump dili mosuyop..."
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
                        ? '✓ Problem Photo Attached (Tap to remove)'
                        : 'Attach Photo of Issue (Optional)'}
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Preferred Day
                    </label>
                    <select
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                      className="w-full px-2.5 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold"
                    >
                      <option value="Karon (Urgent)">Karon (Urgent)</option>
                      <option value="Ugma (Tomorrow)">Ugma (Tomorrow)</option>
                      <option value="This Weekend">This Weekend</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Time Window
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
                      <option value="Anytime Available">Anytime Available</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {['Cash Human sa Trabaho', 'Direct GCash to Pro'].map((method) => {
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
                    <strong>Transparent Pricing:</strong> {bookingTech.startingRate} ({bookingTech.travelFee}). Bayad direkta human sa trabaho.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-md transition-all"
                >
                  Send Service Request
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: TRABAHONOW QR CODE & PRINTABLE FLYER
           ==================================================================== */}
        {showQrModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200">
              {/* Modal Header */}
              <div className="sticky top-0 bg-emerald-950 text-white px-5 py-4 flex items-center justify-between z-10">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-amber-400 font-extrabold block">
                    I-SHARE SA BUKIDNON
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
                {/* Mode Toggle: Quick Scan QR vs Printable Poster */}
                <div className="grid grid-cols-2 gap-1.5 bg-stone-100 p-1 rounded-2xl border border-stone-200">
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

                {/* App Web Link Copy Bar */}
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                    App Web Link:
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value="https://trabaho-now.online"
                      className="flex-1 px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none"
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
                      className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 shrink-0 transition-all"
                    >
                      {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span>{copiedLink ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                {/* TAB A: QUICK SCAN QR */}
                {qrTab === 'scan' && (
                  <div className="bg-white rounded-3xl border border-stone-200 p-5 text-center space-y-3 shadow-xs">
                    <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-900 text-xs font-extrabold px-3 py-1 rounded-full">
                      <Share2 className="w-3.5 h-3.5 text-emerald-700" />
                      Ipa-scan sa Customer o Technician
                    </span>

                    <div className="w-44 h-44 mx-auto rounded-2xl border-2 border-emerald-900 p-2.5 bg-white flex items-center justify-center">
                      <img
                        src="https://api.qrserver.com/v1/create-qr-code/?size=240x240&color=022c22&data=https%3A%2F%2Ftrabaho-now.online"
                        alt="TrabahoNow QR Code"
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div>
                      <h4 className="font-extrabold text-sm text-slate-900">
                        TrabahoNow — Micro-Jobs sa Bukidnon
                      </h4>
                      <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed">
                        1. I-open ang camera sa cellphone ug i-scan ang QR code.
                        <br />
                        2. Kung dili mo-scan ang camera, i-tap <strong>Copy</strong> ug i-paste sa browser ang <strong>https://trabaho-now.online</strong>.
                      </p>
                    </div>
                  </div>
                )}

                {/* TAB B: PRINTABLE FLYER POSTER */}
                {qrTab === 'poster' && (
                  <div className="space-y-3">
                    <div className="rounded-3xl border-2 border-emerald-950 overflow-hidden bg-white shadow-sm">
                      {/* Poster Top Banner */}
                      <div className="bg-emerald-950 text-white px-4 py-4 text-center space-y-1">
                        <span className="inline-block bg-amber-400 text-emerald-950 text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full">
                          PARA SA TAGA-BUKIDNON!
                        </span>
                        <h4 className="font-black text-xl tracking-tight">
                          Trabaho<span className="text-amber-400">Now</span>
                        </h4>
                        <p className="text-xs text-emerald-100 font-semibold">
                          Micro-Jobs & Verified Local Pros sa Bukidnon
                        </p>
                      </div>

                      {/* Poster Body */}
                      <div className="p-4 text-center space-y-3">
                        <p className="font-extrabold text-xs text-slate-800 leading-snug">
                          Nangita og kasaligan nga trabahante o gusto ka modawat og sideline?
                        </p>

                        {/* Trade Checkmarks */}
                        <div className="flex flex-wrap justify-center gap-1.5 text-[10px] font-extrabold text-emerald-950">
                          <span className="bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-lg">
                            ✓ Tubero / Plumber
                          </span>
                          <span className="bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-lg">
                            ✓ Aircon & Ref
                          </span>
                          <span className="bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-lg">
                            ✓ Electrician & Solar
                          </span>
                          <span className="bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-lg">
                            ✓ Panday & Welder
                          </span>
                          <span className="bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-lg">
                            ✓ Motor & Auto
                          </span>
                          <span className="bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-lg">
                            ✓ Taga-Gapas / Farm
                          </span>
                          <span className="bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-lg">
                            ✓ Yaya & Bantay Tindahan
                          </span>
                          <span className="bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-lg">
                            ✓ Pabili / Delivery
                          </span>
                        </div>

                        {/* Dashed QR Box */}
                        <div className="border-2 border-dashed border-amber-400 bg-amber-50/60 rounded-2xl p-3.5 space-y-2">
                          <div className="w-32 h-32 mx-auto bg-white p-2 rounded-xl border border-stone-200">
                            <img
                              src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&color=022c22&data=https%3A%2F%2Ftrabaho-now.online"
                              alt="Scan TrabahoNow QR"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <p className="font-black text-[11px] text-slate-900 uppercase tracking-wide">
                            SCAN ARON MAG-BOOK O MO-APIL LIBRE!
                          </p>
                          <p className="text-[11px] font-bold text-slate-600">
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
                      className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl shadow-sm flex items-center justify-center gap-2 transition-all"
                    >
                      <ClipboardList className="w-4 h-4" />
                      <span>Print / Save Flyer Poster</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: SHARE APP & QR CODE
           ==================================================================== */}
        {showQrModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-4 text-center">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900">Share TrabahoNow</h3>
                <button
                  type="button"
                  onClick={() => setShowQrModal(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-slate-600">
                I-share sa mga silingan sa Bukidnon o i-add sa Home Screen sa cellphone:
              </p>

              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-2">
                <div className="w-14 h-14 rounded-2xl bg-emerald-950 text-amber-400 font-black text-xl flex items-center justify-center mx-auto">
                  TN
                </div>
                <p className="font-extrabold text-sm text-emerald-950">
                  https://www.trabaho-now.online/
                </p>
                <p className="text-[11px] text-emerald-800">
                  Android Chrome: Tap <strong>⋮ → Install app / Add to Home screen</strong>
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText('https://www.trabaho-now.online/').catch(() => {});
                  }
                  setCopiedLink(true);
                  triggerToast('Copied https://www.trabaho-now.online/!');
                }}
                className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5"
              >
                {copiedLink ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                <span>{copiedLink ? 'Link Copied!' : 'Copy Website Link'}</span>
              </button>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: POST LOCAL SHOP / PIZZA AD
           ==================================================================== */}
        {showAdModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900">
                  Advertise Your Shop / Pizza Promo
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAdModal(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitLocalAd} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Business / Store Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={adForm.businessName}
                    onChange={(e) => setAdForm({ ...adForm, businessName: e.target.value })}
                    placeholder="e.g., Kuya Ben's Woodfired Pizza"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Promo Offer / Tagline *
                  </label>
                  <input
                    type="text"
                    required
                    value={adForm.tagline}
                    onChange={(e) => setAdForm({ ...adForm, tagline: e.target.value })}
                    placeholder="e.g., Buy 1 Take 1 Barkada Pizza — Free Delivery!"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Promo Code
                    </label>
                    <input
                      type="text"
                      value={adForm.promoCode}
                      onChange={(e) => setAdForm({ ...adForm, promoCode: e.target.value })}
                      placeholder="PIZZA50"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Order / Contact # *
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

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl"
                >
                  Publish Local Promo Ad
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODAL: POST-JOB 1–5 STAR VERIFIED REVIEW
           ==================================================================== */}
        {reviewBookingId && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-stone-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-extrabold text-base text-slate-900">
                  Rate Completed Service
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
                    Select Rating (1–5 Stars):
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
                    Feedback for Bukidnon Neighbors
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
                  Post Verified Review
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
