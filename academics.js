/* Academics: a clearer front end for the five destinations in DNSC's published menu. */
(() => {
  const records = window.DNSC_CONTENT;
  const page = slug => records.pages.find(item => item.slug === slug);
  const esc = value => String(value || '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const links = [
    ['Overview', '#/academics', 'Start here'],
    ['Academic Calendar', '#/page/academic-calendar-2', 'Plan the year'],
    ['Board Examination Result', '#/page/achievements', 'See graduate results'],
    ['Enrolment Summary', '#/page/enrolment-data-summary', 'View registrar data'],
    ['Online Learning', '#/academics/online-learning', 'Access the LMS'],
    ['Program Offerings', '#/page/program-offerings', 'Find a degree']
  ];
  const info = {
    'academic-calendar-2': ['Academic Calendar', 'The academic year at a glance.', 'Find important dates for classes, examinations, enrollment, and breaks.'],
    achievements: ['Board Examination Result', 'A record of graduate excellence.', 'Explore DNSC passing rates and board exam topnotchers.'],
    'enrolment-data-summary': ['Enrolment Summary', 'See the college in numbers.', 'Explore the Registrar’s interactive enrolment charts and filters.'],
    'program-offerings': ['Program Offerings', 'Find your field of study.', 'Browse undergraduate and graduate programs by institute.'],
    'online-learning': ['Online Learning', 'Your learning space, one click away.', 'Go to DNSC’s official learning and academic systems.'],
    overview: ['Academics', 'Discover where learning begins.', 'Find programs, schedules, results, enrolment information, and online learning.']
  };
  const hrefFor = slug => slug === 'overview' ? '#/academics' : slug === 'online-learning' ? '#/academics/online-learning' : `#/page/${slug}`;
  const side = slug => `<aside class="academic-side" aria-label="Academics pages"><span class="academic-side-kicker">Explore DNSC</span><strong>Academics</strong><nav aria-label="Academics navigation">${links.map(([label,href,description],index) => `<a href="${href}" ${href === hrefFor(slug) ? 'aria-current="page"' : ''}><span class="academic-side-index">0${index+1}</span><span><b>${label}</b><small>${description}</small></span><span aria-hidden="true">↗</span></a>`).join('')}</nav><div class="academic-side-foot"><span class="academic-side-seal" aria-hidden="true">DNSC</span><p>Inspiring Change,<br>Creating Futures.</p></div></aside>`;
  const hero = slug => { const [title,headline,intro] = info[slug]; return `<section class="academic-hero"><div class="wide-wrap academic-hero-grid"><div class="academic-hero-copy"><nav class="academic-breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><a href="#/academics">Academics</a>${slug === 'overview' ? '' : `<span>/</span><span aria-current="page">${esc(title)}</span>`}</nav><span class="academic-hero-kicker">Davao del Norte State College <i></i> Academics</span><h1>${esc(headline)}</h1><p>${esc(intro)}</p><a href="#academic-content" class="academic-hero-cta" data-academic-jump="academic-content">Explore ${esc(title)} <span aria-hidden="true">↓</span></a></div><div class="academic-hero-visual"><img src="assets/dnsc-main-campus.png" alt="Davao del Norte State College main campus" fetchpriority="high"><span class="academic-image-caption">New Visayas <i></i> Panabo City</span><span class="academic-hero-watermark" aria-hidden="true">DNSC</span></div></div></section>`; };
  const shell = (slug,body) => `${hero(slug)}<section class="academic-main"><div class="wide-wrap academic-layout ${slug==='enrolment-data-summary'?'academic-layout-dashboard':''}">${side(slug)}<div id="academic-content" class="academic-body" tabindex="-1"><div class="academic-body-heading"><span>Explore Academics <i></i> ${esc(info[slug][0])}</span><h2>${esc(info[slug][0])}</h2></div>${body}</div></div></section>`;
  const sourceLink = (url,label='View the current official page') => `<a class="academic-source-link" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} <span aria-hidden="true">↗</span></a>`;
  const sourceFooter = slug => `<div class="academic-source-note"><span>From the source</span><h3>Need the current official version?</h3><p>DNSC may update its academic information. Check the college’s published page for the latest details.</p>${sourceLink(page(slug)?.url || 'https://dnsc.edu.ph/')}</div>`;
  const topnotchers = [
    {name:'Jessa O. Legaspino',year:'2026',result:'Rank 7 · Professional Teachers (LEPT)',photo:'assets/academics/jessa-legaspino-photo.jpg'},
    {name:'Rhealyn V. Geroche',year:'2026',result:'Rank 9 · Professional Teachers (LEPT)',photo:'assets/academics/rhealyn-geroche-photo.jpg'},
    {name:'Dianne Malacad',year:'2025',result:'Top 5 · Social Work Licensure Examination'},
    {name:'Micheleth Rivera',year:'2025',result:'Top 7 · Social Work Licensure Examination'},
    {name:'Rizalyn Febb Sarte',year:'2025',result:'Top 10 · Social Work Licensure Examination'},
    {name:'Leonyl Glenniz S. Paradero',year:'2025',result:'Top 8 · Professional Teachers (LEPT)',photo:'assets/academics/leonyl-paradero.jpg'},
    {name:'Jericho B. Maglinte',year:'2024',result:'Top 5 · Fisheries Professionals',photo:'assets/academics/jericho-maglinte.jpg'}
  ];
  const topnotcherGallery = () => `<div class="academic-topnotcher-intro"><p>Meet the DNSC graduates named as board exam topnotchers. Portraits below come from the college’s published announcements.</p></div><div class="academic-topnotcher-grid">${topnotchers.map(person => `<article class="academic-topnotcher-card"><div class="academic-topnotcher-image">${person.photo ? `<img src="${esc(person.photo)}" alt="Portrait of ${esc(person.name)}" loading="lazy">` : `<span class="academic-topnotcher-initials" aria-hidden="true">${esc(person.name.split(' ').map(word=>word[0]).slice(0,2).join(''))}</span><span class="academic-no-photo">Portrait not published</span>`}</div><div class="academic-topnotcher-copy"><span>${person.year} / DNSC Topnotcher</span><h4>${esc(person.name)}</h4><p>${esc(person.result)}</p></div></article>`).join('')}</div>`;
  function programOfferings(item) {
    const data = window.DNSC_CARD_DATA.programs;
    const institutes = data.institutes.map((institute,index) => {
      const programs = institute.programs.map(program => {
        return `<details class="academic-program-card"><summary><span>${esc(program.name)}</span><i aria-hidden="true">+</i></summary><div class="academic-program-detail">${program.html}</div></details>`;
      }).join('');
      return `<section class="academic-institute-card" id="academic-section-${index+1}"><div class="academic-institute-photo"><img src="${esc(institute.image)}" alt="${esc(institute.name)}" loading="lazy"><span>${String(index+1).padStart(2,'0')} / Undergraduate</span></div><div class="academic-institute-copy"><h3>${esc(institute.name)}</h3><p>${institute.programs.length} programs</p><div class="academic-program-list">${programs}</div></div></section>`;
    }).join('');
    const listCard = (group,title) => `<section class="academic-offering-list-card"><h3>${esc(title)}</h3><ul>${group.items.map(entry => `<li>${entry}</li>`).join('')}</ul></section>`;
    const graduate = listCard(data.graduate,'Graduate programs');
    const foreign = data.foreign.map(group => listCard(group,group.title || 'Programs')).join('');
    const source = sourceLink(item.url,'Official DNSC page');
    return shell('program-offerings', `<div class="academic-lead-card"><span class="academic-lead-mark">01 / Programs</span><p>${esc(info['program-offerings'][2])}</p>${source}</div><div class="academic-program-jump" aria-label="Program sections"><a href="#academic-section-undergraduate">Undergraduate</a><a href="#academic-section-graduate">Graduate</a><a href="#academic-section-foreign">For foreign students</a><a href="https://dnsc.edu.ph/program-offering-by-campus/" target="_blank" rel="noopener">By campus ↗</a></div><section class="academic-program-section" id="academic-section-undergraduate"><div class="academic-program-heading"><span>Study at DNSC</span><h2>Undergraduate programs</h2></div><div class="academic-institute-grid">${institutes}</div></section><section class="academic-program-section" id="academic-section-graduate"><div class="academic-program-heading"><span>Advance your studies</span><h2>Graduate programs</h2></div>${graduate}</section><section class="academic-program-section" id="academic-section-foreign"><div class="academic-program-heading"><span>International students</span><h2>Programs for foreign students</h2></div><div class="academic-foreign-grid">${foreign}</div></section>${sourceFooter('program-offerings')}`);
  }
  function sourceContent(slug) {
    const item = page(slug);
    if (slug === 'program-offerings') return programOfferings(item);
    const holder = document.createElement('div');
    holder.innerHTML = item.html;
    holder.querySelector('h2')?.remove();
    if (slug === 'achievements') {
      const galleryHeading = [...holder.querySelectorAll('h3')].find(heading => heading.textContent.trim() === 'Board Exam Topnotchers');
      if (galleryHeading) {
        let sibling = galleryHeading.nextSibling;
        while (sibling) { const next = sibling.nextSibling; sibling.remove(); sibling = next; }
        galleryHeading.insertAdjacentHTML('afterend', topnotcherGallery());
      }
    }
    const headings = [...holder.querySelectorAll(slug === 'achievements' ? 'h3' : 'h2')];
    headings.forEach((heading,index) => { heading.id = `academic-section-${index+1}`; });
    holder.querySelectorAll('table').forEach(table => { const wrapper = document.createElement('div'); wrapper.className = 'academic-table-scroll'; wrapper.setAttribute('role','region'); wrapper.setAttribute('aria-label','Scrollable academic data table'); wrapper.tabIndex = 0; table.replaceWith(wrapper); wrapper.append(table); });
    const jumpLinks = headings.map((heading,index) => `<button type="button" data-academic-jump="academic-section-${index+1}">${esc(heading.textContent.trim())}<span aria-hidden="true">↘</span></button>`).join('');
    return shell(slug, `<div class="academic-lead-card"><span class="academic-lead-mark">${slug === 'achievements' ? '01 / Results' : '01 / Programs'}</span><p>${esc(info[slug][2])}</p>${sourceLink(item.url, 'Official DNSC page')}</div><div class="academic-jump"><span>Jump to a section</span><div>${jumpLinks}</div></div><article class="academic-source-content source-content">${holder.innerHTML}</article>${sourceFooter(slug)}`);
  }
  const formatDate = value => /^\d{4}-\d{2}$/.test(value) ? new Date(`${value}-01T00:00:00Z`).toLocaleDateString('en-US', {month:'long',year:'numeric',timeZone:'UTC'}) : new Date(`${value}T00:00:00Z`).toLocaleDateString('en-US', {month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
  const eventDate = event => event.date ? formatDate(event.date) : event.start && event.end ? `${formatDate(event.start)} – ${formatDate(event.end)}` : (event.dates || []).map(formatDate).join(', ');
  const calendarTerms = [['firstSemester','First semester'],['secondSemester','Second semester'],['summer','Summer']];
  function calendarExplorer() {
    const all = window.DNSC_CALENDAR || {};
    const count = calendarTerms.reduce((total,[key]) => total + (all[key] || []).length,0);
    return `<section class="academic-calendar-explorer" aria-labelledby="all-events-title"><div class="academic-calendar-intro"><span>Full published schedule</span><h3 id="all-events-title">Browse every calendar event.</h3><p>${count} entries from the DNSC academic calendar, grouped by term. Search by event name or date.</p></div><div class="academic-calendar-tools"><div class="academic-calendar-tabs" aria-label="Choose a term">${calendarTerms.map(([key,label],index) => `<button type="button" data-calendar-term="${key}" aria-pressed="${index===0}">${label} <small>${(all[key]||[]).length}</small></button>`).join('')}</div><label for="academic-calendar-search">Search calendar</label><input id="academic-calendar-search" type="search" placeholder="Try enrollment, exams, graduation…" autocomplete="off"></div><p id="academic-calendar-count" class="academic-calendar-count" aria-live="polite">${(all.firstSemester||[]).length} events in this term</p><div class="academic-calendar-events">${calendarTerms.map(([key,label],index) => (all[key]||[]).map((event,eventIndex) => `<article class="academic-calendar-event" data-term="${key}" data-search="${esc(`${event.event} ${eventDate(event)}`.toLowerCase())}" ${index ? 'hidden' : ''}><span class="academic-calendar-event-number">${String(eventIndex+1).padStart(2,'0')}</span><div><small>${label}</small><h4>${esc(event.event)}</h4></div><time>${esc(eventDate(event))}</time></article>`).join('')).join('')}</div><p id="academic-calendar-empty" class="academic-calendar-empty" hidden>No matching events. Try another search term.</p></section>`;
  }
  function calendar() {
    requestAnimationFrame(() => window.DNSC_CALENDAR_VIEW?.init());
    return shell('academic-calendar-2', `<div class="academic-lead-card"><span class="academic-lead-mark">Academic year / 2026–2027</span><p>Move between months and select a date to see DNSC’s academic activities.</p>${sourceLink('https://dnsc.edu.ph/academic-calendar-2/','View official calendar')}</div>${window.DNSC_CALENDAR_VIEW.markup()}<details class="academic-calendar-list-disclosure"><summary>Browse all 168 events as a list <span aria-hidden="true">↓</span></summary>${calendarExplorer()}</details>${sourceFooter('academic-calendar-2')}`);
  }
  function enrolment() {
    const dashboard='https://dnsc.edu.ph/enrollment-chart/public/';
    return shell('enrolment-data-summary', `<div class="academic-lead-card"><span class="academic-lead-mark">Office of the Registrar</span><p>Explore the official DNSC enrolment graph. Filter by academic year, semester, campus, institute, year level, and gender.</p>${sourceLink(dashboard,'Open full dashboard')}</div><section class="academic-report-embed academic-dashboard-embed" aria-labelledby="academic-dashboard-title"><div><span>Live DNSC dashboard</span><h3 id="academic-dashboard-title">Enrolment Data Dashboard</h3><p>Use the filters inside the chart to view current totals and program enrolment.</p></div><iframe title="Official DNSC interactive enrolment dashboard with graphs and filters" src="${dashboard}" loading="eager"></iframe></section><div class="academic-report-grid academic-dashboard-links"><a href="${dashboard}" target="_blank" rel="noopener"><span>01 / Interactive view</span><strong>Open the full dashboard</strong><small>Use the chart and filters in a full browser tab</small><i aria-hidden="true">↗</i></a><a href="https://dnsc.edu.ph/category/enrollment/" target="_blank" rel="noopener"><span>02 / Past reports</span><strong>Enrolment archives</strong><small>Browse published summaries by semester and year</small><i aria-hidden="true">↗</i></a></div><div class="academic-source-note"><span>Official DNSC data</span><h3>Check the source</h3><p>The dashboard updates on DNSC’s reporting service.</p>${sourceLink('https://dnsc.edu.ph/enrolment-chart/','View the original DNSC page')}</div>`);
  }
  function learning() {
    return shell('online-learning', `<div class="academic-lead-card"><span class="academic-lead-mark">Official DNSC systems</span><p>Choose the service you need. Sign-in and account access are managed by DNSC.</p></div><div class="academic-report-grid academic-system-grid"><a href="https://lms.dnsc.edu.ph/" target="_blank" rel="noopener"><span>Learning platform</span><strong>DNSC Learning Management System</strong><small>Course materials and online learning</small><i aria-hidden="true">↗</i></a><a href="https://iaims.dnsc.edu.ph/" target="_blank" rel="noopener"><span>Academic records</span><strong>Integrated Academic Information Management System</strong><small>Enrollment and academic information</small><i aria-hidden="true">↗</i></a></div><div class="academic-source-note"><span>Need another service?</span><h3>Find more DNSC systems.</h3><p>The E-Services page lists additional official resources.</p><a class="academic-source-link" href="#/services">Browse E-Services <span aria-hidden="true">→</span></a></div>`);
  }
  function overview() {
    return shell('overview', `<div class="academic-lead-card"><span class="academic-lead-mark">Inspiring Change, Creating Futures</span><p>Everything in the college’s Academics menu, arranged around what students and visitors need to do.</p></div><div class="academic-overview-grid">${links.slice(1).map(([label,href,description],index) => `<a href="${href}"><span>0${index+1} / Academics</span><strong>${label}</strong><small>${description}</small><i aria-hidden="true">↗</i></a>`).join('')}</div><div class="academic-feature"><img src="${esc(page('program-offerings')?.image)}" alt="Institute of Computing at DNSC" loading="lazy"><div><span>Explore your options</span><h3>Choose a program that fits your future.</h3><p>Browse the college’s undergraduate and graduate offerings, grouped by institute.</p><a href="#/page/program-offerings">See program offerings <span aria-hidden="true">→</span></a></div></div>`);
  }
  window.DNSC_ACADEMICS = {has: slug => ['academic-calendar-2','achievements','enrolment-data-summary','program-offerings'].includes(slug), render: slug => slug === 'academic-calendar-2' ? calendar() : slug === 'enrolment-data-summary' ? enrolment() : sourceContent(slug), overview, learning};
  document.addEventListener('click', event => { const button = event.target.closest('[data-academic-jump]'); if (!button) return; event.preventDefault(); const target = document.getElementById(button.dataset.academicJump); if (!target) return; target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}); if (target.matches('h2,h3')) { target.tabIndex = -1; target.focus({preventScroll:true}); } });
  function filterCalendar() {
    const input = document.getElementById('academic-calendar-search');
    if (!input) return;
    const query = input.value.trim().toLowerCase();
    const active = document.querySelector('[data-calendar-term][aria-pressed="true"]')?.dataset.calendarTerm;
    let shown = 0;
    document.querySelectorAll('.academic-calendar-event').forEach(row => { const visible = (!query && row.dataset.term === active) || (query && row.dataset.search.includes(query)); row.hidden = !visible; if (visible) shown++; });
    document.getElementById('academic-calendar-count').textContent = `${shown} event${shown === 1 ? '' : 's'} ${query ? 'found across all terms' : 'in this term'}`;
    document.getElementById('academic-calendar-empty').hidden = shown > 0;
  }
  document.addEventListener('click', event => { const button = event.target.closest('[data-calendar-term]'); if (!button) return; document.querySelectorAll('[data-calendar-term]').forEach(item => item.setAttribute('aria-pressed', String(item === button))); filterCalendar(); });
  document.addEventListener('input', event => { if (event.target.id === 'academic-calendar-search') filterCalendar(); });
})();
