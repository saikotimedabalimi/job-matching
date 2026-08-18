(() => {
  const endpoint = 'https://remoteok.com/api';
  const cacheKey = 'jobmatch-remoteok-jobs-v1';
  const cacheLifetime = 15 * 60 * 1000;
  const resultLimit = 12;
  const results = document.querySelector('[data-demo-results]');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const naukriLink = document.querySelector('[data-naukri-link]');
  const linkedinLink = document.querySelector('[data-linkedin-link]');

  if (!results || !filters.length) return;

  const candidateSkills = ['python', 'sql', 'aws', 'machine learning', 'javascript'];
  const roleProfiles = {
    'Python Developer': {
      roleTerms: ['python', 'backend', 'software developer', 'software engineer', 'fastapi', 'django', 'flask'],
      skillTerms: ['python', 'fastapi', 'django', 'flask', 'api', 'sql', 'javascript'],
      fallbackSkills: ['Python', 'APIs', 'SQL']
    },
    'Data Analyst': {
      roleTerms: ['data analyst', 'data analytics', 'business intelligence', 'data scientist', 'analytics'],
      skillTerms: ['sql', 'python', 'tableau', 'power bi', 'excel', 'analytics', 'machine learning'],
      fallbackSkills: ['SQL', 'Python', 'Analytics']
    },
    'Cloud Engineer': {
      roleTerms: ['cloud engineer', 'devops', 'site reliability', 'infrastructure', 'platform engineer'],
      skillTerms: ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'cloud'],
      fallbackSkills: ['AWS', 'Cloud', 'Infrastructure']
    }
  };
  const levelTerms = {
    'Entry Level': ['entry', 'junior', 'graduate', 'intern', 'trainee', 'werkstudent'],
    'Mid Level': ['mid', 'senior', 'experienced', 'professional', 'lead', 'manager']
  };
  const countryTerms = {
    India: ['india', 'bengaluru', 'bangalore', 'hyderabad', 'mumbai', 'pune', 'chennai', 'delhi', 'gurgaon', 'noida', 'kolkata', 'dehradun'],
    'United States': ['united states', 'usa', 'new york', 'california', 'san francisco', 'boston', 'chicago', 'austin', 'seattle'],
    'United Kingdom': ['united kingdom', 'uk', 'london', 'england', 'scotland', 'wales'],
    Canada: ['canada', 'toronto', 'vancouver', 'montreal', 'ottawa'],
    Australia: ['australia', 'sydney', 'melbourne', 'perth', 'brisbane'],
    Germany: ['germany', 'berlin', 'munich', 'hamburg', 'frankfurt'],
    France: ['france', 'paris', 'lyon', 'marseille'],
    Netherlands: ['netherlands', 'amsterdam', 'rotterdam', 'utrecht'],
    Singapore: ['singapore'],
    Japan: ['japan', 'tokyo', 'osaka'],
    Brazil: ['brazil', 'sao paulo', 'rio de janeiro']
  };

  const escapeHtml = (value = '') => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  const asPlainText = (value = '') => String(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#\d+;/g, ' ')
    .toLowerCase();

  const safeListingUrl = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
    } catch {
      return '';
    }
  };

  const selectedFilters = () => Object.fromEntries(filters.map((input) => [input.dataset.filter, input.value]));
  const countTerms = (text, terms) => terms.reduce((count, term) => count + (text.includes(term) ? 1 : 0), 0);

  const updateExternalSearchLinks = () => {
    const role = selectedFilters().role;
    const query = encodeURIComponent(role);
    const slug = role.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    if (naukriLink) naukriLink.href = `https://www.naukri.com/${slug}-jobs`;
    if (linkedinLink) linkedinLink.href = `https://www.linkedin.com/jobs/search/?keywords=${query}`;
  };

  const candidateTags = (job, profile) => {
    const availableTags = Array.isArray(job.tags) ? job.tags.filter(Boolean) : [];
    const joined = asPlainText([job.title, job.description, availableTags.join(' ')].join(' '));
    const relevant = availableTags.filter((tag) => profile.skillTerms.some((term) => asPlainText(tag).includes(term)));
    if (relevant.length) return relevant.slice(0, 3);
    return [...new Set([...profile.fallbackSkills.filter((skill) => joined.includes(skill.toLowerCase())), ...profile.fallbackSkills])].slice(0, 3);
  };

  const rankJobs = (jobs, filtersValue) => {
    const profile = roleProfiles[filtersValue.role];
    const countryPool = filtersValue.location === 'All countries' ? jobs : jobs.filter((job) => {
      const terms = countryTerms[filtersValue.location] || [];
      return terms.some((term) => asPlainText(`${job.title} ${job.location} ${job.description}`).includes(term));
    });

    return countryPool
      .map((job) => {
        const text = asPlainText([job.title, job.description, ...(job.tags || [])].join(' '));
        const roleHits = countTerms(text, profile.roleTerms);
        const skillHits = countTerms(text, profile.skillTerms);
        const profileHits = countTerms(text, candidateSkills);
        const levelHits = countTerms(text, levelTerms[filtersValue.experience]);
        const locationBonus = job.remote === true || /remote/i.test(`${job.title} ${job.location}`) ? 2 : 0;
        const rankingValue = (roleHits * 42) + (skillHits * 9) + (profileHits * 3) + (levelHits * 2) + locationBonus;
        const relevance = Math.min(98, Math.max(48, Math.round(49 + (roleHits * 17) + (skillHits * 4) + (profileHits * 2) + (levelHits * 2) + locationBonus)));
        return { job, profile, rankingValue, relevance };
      })
      .sort((a, b) => b.rankingValue - a.rankingValue)
      .slice(0, resultLimit);
  };

  const jobLocation = (job) => {
    const values = [job.location, job.remote === true ? 'Remote' : ''].filter(Boolean);
    return [...new Set(values)].join(' · ') || 'Location not supplied';
  };

  const jobType = (job) => Array.isArray(job.job_types) && job.job_types.length ? job.job_types[0] : 'Type not supplied';

  const renderCards = (jobs) => {
    const filtersValue = selectedFilters();
    const rankedJobs = rankJobs(jobs, filtersValue);
    results.setAttribute('aria-busy', 'false');

    if (!rankedJobs.length) {
      results.innerHTML = '<div class="demo-state"><b>No current listings found.</b>Try another role or country selection and refresh the public feed.</div>';
      return;
    }

    results.innerHTML = rankedJobs.map(({ job, profile, relevance }, index) => {
      const listingUrl = safeListingUrl(job.url);
      const company = job.company_name || 'Company not supplied';
      const title = job.title || 'Untitled role';
      const skills = candidateTags(job, profile);
      const logoLetter = company.trim().charAt(0).toUpperCase() || 'J';
      const logoClass = ['logo-a', 'logo-b', 'python'][index % 3];
      const applyControl = listingUrl
        ? `<a class="demo-apply" href="${escapeHtml(listingUrl)}" target="_blank" rel="noopener">Apply <span aria-hidden="true">→</span><span class="sr-only"> on Remote OK</span></a>`
        : '<span class="demo-meta">Listing link unavailable</span>';

      return `<article class="demo-job">
        <div class="demo-job-top"><div class="demo-company"><span class="job-logo ${logoClass}">${escapeHtml(logoLetter)}</span>${escapeHtml(company)}</div><span class="demo-tag">Remote OK</span></div>
        <h3>${escapeHtml(title)}</h3><p class="demo-meta">${escapeHtml(jobLocation(job))} · ${escapeHtml(jobType(job))}</p>
        <div class="demo-job-bottom"><div class="demo-job-skills">${skills.map((skill) => `<span>${escapeHtml(skill)}</span>`).join('')}</div><div class="demo-job-action"><span class="demo-score">${relevance}%<small>relevance</small></span>${applyControl}</div></div>
      </article>`;
    }).join('');
  };

  const renderState = (title, message, retry = false) => {
    results.setAttribute('aria-busy', 'false');
    results.innerHTML = `<div class="demo-state"><b>${escapeHtml(title)}</b>${escapeHtml(message)}${retry ? '<br><button type="button" data-retry-feed>Try again</button>' : ''}</div>`;
    results.querySelector('[data-retry-feed]')?.addEventListener('click', () => loadJobs(true));
  };

  const getCachedJobs = () => {
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey));
      if (cached && Date.now() - cached.savedAt < cacheLifetime && Array.isArray(cached.jobs)) return cached.jobs;
    } catch {
      sessionStorage.removeItem(cacheKey);
    }
    return null;
  };

  const cacheJobs = (jobs) => {
    try { sessionStorage.setItem(cacheKey, JSON.stringify({ savedAt: Date.now(), jobs })); } catch { /* Caching is optional. */ }
  };

  const loadJobs = async (forceRefresh = false) => {
    const cachedJobs = forceRefresh ? null : getCachedJobs();
    if (cachedJobs) {
      renderCards(cachedJobs);
      return;
    }

    results.setAttribute('aria-busy', 'true');
    results.innerHTML = '<div class="demo-state"><b>Loading current listings…</b>Connecting to the Remote OK public feed.</div>';
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(endpoint, { signal: controller.signal, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(`Feed request failed (${response.status})`);
      const payload = await response.json();
      const jobs = Array.isArray(payload) ? payload
        .filter((job) => job?.position && (job?.apply_url || job?.url))
        .map((job) => ({
          title: job.position,
          company_name: job.company,
          location: job.location || 'Remote',
          tags: Array.isArray(job.tags) ? job.tags : [],
          description: job.description || '',
          remote: true,
          job_types: ['Remote'],
          url: job.apply_url || job.url
        })) : [];
      if (!jobs.length) throw new Error('The job feed returned no usable listings.');
      cacheJobs(jobs);
      renderCards(jobs);
    } catch {
      renderState('Live listings are temporarily unavailable.', 'Check your connection, then try the public feed again.', true);
    } finally {
      window.clearTimeout(timeout);
    }
  };

  filters.forEach((input) => input.addEventListener('change', () => {
    updateExternalSearchLinks();
    const cachedJobs = getCachedJobs();
    if (cachedJobs) renderCards(cachedJobs);
    else loadJobs();
  }));

  updateExternalSearchLinks();
  loadJobs();
})();
