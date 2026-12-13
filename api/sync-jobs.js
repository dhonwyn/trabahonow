// ============================================================================
// TrabahoNow Bukidnon — Automatic Bukidnon Jobs Sync (Vercel Serverless API)
// Path in your GitHub repo: api/sync-jobs.js
// Runs automatically every day at 7:00 AM PH time (via vercel.json Cron)
// OR on-demand from Admin Maintenance -> "Sync Web Jobs Now"
//
// Supports BOTH free-tier Google Jobs APIs (just configure ONE in Vercel Env):
//   Option A: RAPIDAPI_KEY  (JSearch API on RapidAPI — 200 free reqs/month)
//   Option B: SERPAPI_KEY   (SerpApi Google Jobs — 100 free reqs/month)
// ============================================================================

const BUKIDNON_LGUS = [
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

// Detects which Bukidnon LGU a job belongs to based on its location/title/description
function detectBukidnonMunicipality(locationText = '', fallbackText = '') {
  const haystack = `${locationText} ${fallbackText}`.toLowerCase();
  for (const town of BUKIDNON_LGUS) {
    const baseName = town.replace(' City', '').toLowerCase();
    if (haystack.includes(baseName)) {
      return town;
    }
  }
  return 'Bukidnon';
}

// Makes sure we only import jobs genuinely located in Bukidnon
function isBukidnonJob(locationText = '', title = '', description = '') {
  const haystack = `${locationText} ${title} ${description}`.toLowerCase();
  if (haystack.includes('bukidnon')) return true;
  return BUKIDNON_LGUS.some((town) =>
    haystack.includes(town.replace(' City', '').toLowerCase())
  );
}

// Deterministic safe ID so daily syncs update existing jobs instead of creating duplicates
function buildExternalJobId(provider, rawId, title, company) {
  const seed = rawId || `${title}-${company}`;
  const clean = String(seed)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `ext-${provider}-${clean || Date.now()}`;
}

// Cleanly truncates long job descriptions to a crisp 240-char summary (links out for full post)
function summarizeDescription(text = '') {
  const compact = String(text).replace(/\s+/g, ' ').trim();
  if (!compact) return 'View full qualifications and apply directly via the official job portal.';
  return compact.length > 240 ? `${compact.slice(0, 237)}...` : compact;
}

// Fetch from JSearch (RapidAPI) — pulls live Google Jobs results
async function fetchFromJSearch(rapidApiKey) {
  const url =
    'https://jsearch.p.rapidapi.com/search?query=Bukidnon%20Philippines&page=1&num_pages=2&date_posted=month&country=ph';
  const res = await fetch(url, {
    headers: {
      'x-rapidapi-key': rapidApiKey,
      'x-rapidapi-host': 'jsearch.p.rapidapi.com'
    }
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`JSearch API error (${res.status}): ${errText.slice(0, 160)}`);
  }
  const json = await res.json();
  const rows = Array.isArray(json.data) ? json.data : [];

  const expiresDate = new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString();

  return rows
    .filter((item) => {
      const loc = `${item.job_city || ''} ${item.job_state || ''} ${item.job_location || ''}`;
      return isBukidnonJob(loc, item.job_title, item.job_description);
    })
    .map((item) => {
      const loc = `${item.job_city || ''} ${item.job_state || ''} ${item.job_location || ''}`;
      const municipality = detectBukidnonMunicipality(loc, item.job_description);
      const salary =
        item.job_min_salary && item.job_max_salary
          ? `₱${Number(item.job_min_salary).toLocaleString()}–₱${Number(item.job_max_salary).toLocaleString()}`
          : item.job_min_salary
          ? `Starts at ₱${Number(item.job_min_salary).toLocaleString()}`
          : 'Competitive / See details';

      return {
        id: buildExternalJobId('js', item.job_id, item.job_title, item.employer_name),
        job_type:
          item.job_employment_type === 'PARTTIME'
            ? 'Part-Time / On-Call'
            : item.job_employment_type === 'CONTRACTOR'
            ? 'Pakyaw / Project'
            : 'Full-Time',
        title: String(item.job_title || 'Job Opening').trim(),
        company_name: String(item.employer_name || 'Bukidnon Employer').trim(),
        description: summarizeDescription(item.job_description),
        pay_rate: salary,
        barangay: item.job_city && item.job_city !== municipality ? item.job_city : '',
        municipality,
        contact_phone: '',
        apply_url: item.job_apply_link || item.job_google_link || '',
        source_name: item.job_publisher || 'Google Jobs',
        expires_at: expiresDate,
        owner_email: 'auto-sync@trabaho-now.online',
        map_url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${item.employer_name || ''} ${municipality} Bukidnon`
        )}`
      };
    })
    .filter((job) => Boolean(job.apply_url));
}

// Fetch from SerpApi (Google Jobs engine)
async function fetchFromSerpApi(serpApiKey) {
  // Use "Philippines" for SerpApi's canonical location list and target Bukidnon in the query
  const url = `https://serpapi.com/search.json?engine=google_jobs&q=Bukidnon+hiring&location=Philippines&hl=en&gl=ph&api_key=${encodeURIComponent(
    serpApiKey
  )}`;
  const res = await fetch(url);
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`SerpApi error (${res.status}): ${errText.slice(0, 180)}`);
  }
  const json = await res.json();
  if (json.error) {
    throw new Error(`SerpApi returned error: ${json.error}`);
  }
  const rows = Array.isArray(json.jobs_results) ? json.jobs_results : [];

  const expiresDate = new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString();

  return rows
    .filter((item) => isBukidnonJob(item.location, item.title, item.description))
    .map((item) => {
      const municipality = detectBukidnonMunicipality(item.location, item.description);
      const applyOption =
        Array.isArray(item.apply_options) && item.apply_options.length > 0
          ? item.apply_options[0]
          : null;
      const salary = item.detected_extensions?.salary || 'Competitive / See details';
      const scheduleType = item.detected_extensions?.schedule_type || 'Full-Time';

      return {
        id: buildExternalJobId('sp', item.job_id, item.title, item.company_name),
        job_type: /part/i.test(scheduleType) ? 'Part-Time / On-Call' : 'Full-Time',
        title: String(item.title || 'Job Opening').trim(),
        company_name: String(item.company_name || 'Bukidnon Employer').trim(),
        description: summarizeDescription(item.description),
        pay_rate: salary,
        barangay: '',
        municipality,
        contact_phone: '',
        apply_url: applyOption?.link || item.share_link || '',
        source_name: (item.via || applyOption?.title || 'Google Jobs').replace(/^via\s+/i, ''),
        expires_at: expiresDate,
        owner_email: 'auto-sync@trabaho-now.online',
        map_url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${item.company_name || ''} ${municipality} Bukidnon`
        )}`
      };
    })
    .filter((job) => Boolean(job.apply_url));
}

export default async function handler(req, res) {
  try {
    // Allow Vercel Cron (GET with CRON_SECRET or Vercel Cron User-Agent) OR Admin Panel (POST with x-admin-pin)
    const adminPin = process.env.ADMIN_PIN || '2026';
    const cronSecret = process.env.CRON_SECRET || '';
    const authHeader = req.headers.authorization || '';
    const requestPin = req.headers['x-admin-pin'] || '';
    const isVercelCron =
      (cronSecret && authHeader === `Bearer ${cronSecret}`) ||
      String(req.headers['user-agent'] || '').includes('vercel-cron');
    const isAuthorizedAdmin = requestPin === adminPin;

    if (!isVercelCron && !isAuthorizedAdmin) {
      return res.status(401).json({ error: 'Unauthorized sync request.' });
    }

    const supabaseUrl = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').replace(
      /\/$/,
      ''
    );
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';

    if (!supabaseUrl || !supabaseKey) {
      return res.status(500).json({
        error: 'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in Vercel Environment Variables.'
      });
    }

    const rapidApiKey = process.env.RAPIDAPI_KEY || '';
    const serpApiKey = process.env.SERPAPI_KEY || '';

    if (!rapidApiKey && !serpApiKey) {
      return res.status(400).json({
        error:
          'Add either RAPIDAPI_KEY (JSearch free tier) or SERPAPI_KEY (SerpApi free tier) in Vercel Environment Variables.'
      });
    }

    // 1. Fetch fresh Bukidnon jobs from configured provider
    let jobs = [];
    let provider = '';
    if (rapidApiKey) {
      provider = 'JSearch (Google Jobs)';
      jobs = await fetchFromJSearch(rapidApiKey);
    } else {
      provider = 'SerpApi (Google Jobs)';
      jobs = await fetchFromSerpApi(serpApiKey);
    }

    // Deduplicate by ID before upserting
    const uniqueJobsMap = new Map();
    for (const job of jobs) {
      uniqueJobsMap.set(job.id, job);
    }
    const uniqueJobs = Array.from(uniqueJobsMap.values()).slice(0, 25);

    // 2. Clean up expired auto-synced jobs from Supabase
    const nowIso = new Date().toISOString();
    await fetch(
      `${supabaseUrl}/rest/v1/hiring_posts?owner_email=eq.auto-sync@trabaho-now.online&expires_at=lt.${encodeURIComponent(
        nowIso
      )}`,
      {
        method: 'DELETE',
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`
        }
      }
    );

    // 3. Upsert fresh jobs into Supabase hiring_posts
    if (uniqueJobs.length > 0) {
      const upsertRes = await fetch(`${supabaseUrl}/rest/v1/hiring_posts?on_conflict=id`, {
        method: 'POST',
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates,return=minimal'
        },
        body: JSON.stringify(uniqueJobs)
      });

      if (!upsertRes.ok) {
        const dbErr = await upsertRes.text();
        return res.status(500).json({
          error: `Supabase upsert failed (${upsertRes.status}): ${dbErr}`
        });
      }
    }

    return res.status(200).json({
      ok: true,
      provider,
      syncedCount: uniqueJobs.length,
      syncedAt: nowIso
    });
  } catch (err) {
    return res.status(500).json({
      error: err?.message || 'Unexpected error while syncing Bukidnon jobs.'
    });
  }
}
