/* Navigation transcribed from the published DNSC homepage, 26 November 2026. */
(() => {
  const page = slug => `#/page/${slug}`;
  const menu = [
    { label: 'About DNSC', children: [
      { label: 'The College', children: [
        ['Directory', page('college-directory')],
        ['Profile', page('college-profile')],
        ['Facilities', page('facilities')],
        ['Hymn and March', page('dnsc-hymn')],
        ['Milestones', page('dnsc-milestone')],
        ['Main Campus Map', page('dnsc-map')],
        ['Quality Policy', page('quality-policy')],
        ['Vision, Mission & Core Values', page('vision-mission-core-values')]
      ]},
      { label: 'Administration', children: [
        ['Board of Trustees', '#/supplement/board-of-trustees'],
        ['Office of the President', page('office-of-the-president-2')],
        ['College Management Team', page('college-management-team')],
        ['Organizational Chart', page('organizational-chart')]
      ]},
      { label: 'Good Governance', children: [
        ['Annual Reports', page('annual-reports')],
        ['Bid Opportunities', page('bid-opportunities')],
        ['BOT Implementation Order', page('bot-implementation-order')],
        ['Careers', page('careers')],
        ['Citizen’s Charter', page('citizens-charter')],
        ['Procurement Monitoring Reports', page('procurement-monitoring-reports')],
        ['Transparency Seal', page('transparency-seal-2')]
      ]},
      ['Linkages', page('linkages-2')],
      ['Sustainability', page('sustainability')]
    ]},
    { label: 'Admission', children: [
      ['Admission Requirements', page('admission-requirements')],
      ['Apply Online', '#/article/student-application-for-ay-2027-2028']
    ]},
    { label: 'Academics', children: [
      ['Academics Overview', '#/academics'],
      ['Academic Calendar', page('academic-calendar-2')],
      ['Board Examination Result', page('achievements')],
      ['Enrolment Summary', page('enrolment-data-summary')],
      ['Online Learning', '#/academics/online-learning'],
      ['Program Offerings', page('program-offerings')]
    ]},
    { label: 'RDE', children: [
      ['Research, Development, and Extension', '#/research'],
      ['Conferences', '#/rde/conferences'],
      { label: 'College Journals', children: [
        ['Mindanao Affairs', page('mindanaoaffairs')],
        ['Mindanao Review', page('mindanaoreview')]
      ]},
      ['Natural Science Central Laboratory', page('natural-science-laboratory')],
      { label: 'REP Centers', children: [
        ['Activities / Projects', page('rep-center-activities-projects')],
        ['Directors', page('rep-center-directors')]
      ]},
      ['Research Ethics', page('research-ethics')],
      ['Research Publications', page('research-publications')],
      ['Taklobo Tours', page('taklobo-tours')]
    ]},
    { label: 'Quick Links', children: [
      ['Quick Links Overview', '#/quick-links'],
      ['Alumni', page('alumni')],
      ['Campus Life', page('campus-life')],
      ['Client Feedback', page('clientfeedback')],
      ['DNLI', page('dnli')],
      ['Downloads', page('downloads')],
      ['E-Services', page('e-services')],
      ['Gender and Development', page('gad')],
      ['Hostel', page('hostel')],
      ['Newsletter', page('newsletter')],
      ['Room Finder', '#/quick-links/room-finder'],
      ['Student Handbook', '#/quick-links/student-handbook'],
      ['The Sapnay Program', '#/supplement/sapnay'],
      ['Video Gallery', page('video-gallery')]
    ]}
  ];
  window.DNSC_NAVIGATION = menu;
  const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));
  const link = ([label, href]) => `<a href="${esc(href)}"${href.startsWith('https://') ? ' target="_blank" rel="noopener"' : ''}>${esc(label)}${href.startsWith('https://') ? '<span class="nav-external" aria-hidden="true"> ↗</span>' : ''}</a>`;
  const branch = item => `<details class="nav-branch"><summary aria-label="${esc(item.label)} submenu">${esc(item.label)}</summary><div class="nav-subpanel">${item.children.map(link).join('')}</div></details>`;
  const nav = document.getElementById('primary-nav');
  nav.innerHTML = menu.map(item => `<details class="nav-dropdown"><summary aria-label="${esc(item.label)} menu">${esc(item.label)}</summary><div class="nav-panel">${item.children.map(child => Array.isArray(child) ? link(child) : branch(child)).join('')}</div></details>`).join('') + '<a class="nav-explore" href="#/explore">Explore all</a><a class="nav-search" href="#/search" aria-label="Search the DNSC website"><span class="nav-search-icon" aria-hidden="true"></span></a>';
  document.addEventListener('toggle', event => {
    if (!event.target.open || !event.target.matches('.nav-dropdown, .nav-branch')) return;
    const parent = event.target.parentElement;
    parent.querySelectorAll(':scope > details').forEach(other => { if (other !== event.target) other.open = false; });
  }, true);
  document.addEventListener('click', event => {
    if (!event.target.closest('.primary-nav a')) return;
    document.querySelectorAll('.nav-dropdown, .nav-branch').forEach(item => { item.open = false; });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const opened = [...document.querySelectorAll('.nav-dropdown[open], .nav-branch[open]')];
    opened.forEach(item => { item.open = false; });
    if (opened.length) opened[0].querySelector('summary')?.focus();
  });
})();
