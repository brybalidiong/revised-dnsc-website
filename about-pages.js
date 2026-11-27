/* A dedicated visual system for the published About DNSC pages. */
(() => {
  const photo = 'assets/dnsc-main-campus.png';
  const facilityPhoto = window.DNSC_ABOUT_DATA.facilities[0].images[0];
  const meta = {
    'college-directory': ['The College', 'Find DNSC people and offices in the college directory.', photo],
    'college-profile': ['The College', 'Discover the college’s roots, main campus, and communities across Davao del Norte.', photo],
    'facilities': ['The College', 'Explore the places where DNSC students learn, create, compete, and connect.', facilityPhoto],
    'dnsc-hymn': ['The College', 'The songs that bring the DNSC community together.', photo],
    'dnsc-milestone': ['The College', 'Follow the important moments that shaped the college.', 'https://dnsc.edu.ph/wp-content/uploads/2025/03/dnscmilestones.jpg'],
    'dnsc-map': ['The College', 'Explore the main campus in New Visayas, Panabo City.', photo],
    'quality-policy': ['The College', 'The college’s commitment to responsive service and continual improvement.', photo],
    'vision-mission-core-values': ['The College', 'The direction, purpose, and shared values behind the work of DNSC.', photo],
    'office-of-the-president-2': ['Administration', 'Meet the office guiding the college’s direction and service.', 'https://dnsc.edu.ph/wp-content/uploads/2024/11/JOY-M.-SORROSA-PhD.jpg'],
    'college-management-team': ['Administration', 'Meet the leaders and offices helping DNSC move forward.', 'https://dnsc.edu.ph/wp-content/uploads/2024/11/JOY-M.-SORROSA-PhD.jpg'],
    'organizational-chart': ['Administration', 'See how the college’s offices and leadership work together.', photo],
    'annual-reports': ['Good Governance', 'Explore the college’s published annual reports.', 'https://dnsc.edu.ph/wp-content/uploads/2025/07/annual-2024.jpg'],
    'bid-opportunities': ['Good Governance', 'Find current and archived procurement opportunities.', photo],
    'bot-implementation-order': ['Good Governance', 'Browse published Board of Trustees implementation orders.', photo],
    'careers': ['Good Governance', 'Check opportunities to work with Davao del Norte State College.', photo],
    'citizens-charter': ['Good Governance', 'Find service commitments, requirements, fees, and processing times.', photo],
    'procurement-monitoring-reports': ['Good Governance', 'Browse procurement reports and supporting documents.', photo],
    'transparency-seal-2': ['Good Governance', 'Access public records, financial documents, and institutional reports.', photo],
    'linkages-2': ['About DNSC', 'Explore DNSC partnerships in education, research, and community work.', photo],
    'sustainability': ['About DNSC', 'Explore the college’s environmental commitments and sustainability work.', photo],
    'board-of-trustees': ['Administration', 'Meet the governing board of Davao del Norte State College.', photo]
  };
  const titles = {'dnsc-hymn':'Hymn and March','dnsc-map':'Main Campus Map','vision-mission-core-values':'Vision, Mission & Core Values','linkages-2':'Linkages'};
  const heroAlts = {'facilities':'DNSC Sports Complex','dnsc-milestone':'DNSC milestones poster','office-of-the-president-2':'Portrait of DNSC President Joy M. Sorrosa','college-management-team':'Portrait of DNSC President Joy M. Sorrosa','annual-reports':'DNSC annual report cover'};
  const esc = text => String(text ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));
  const safeSlug = value => String(value).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const normalize = value => String(value).toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,' ').trim();
  const routeFor = item => item[0] === 'Board of Trustees' ? '#/supplement/board-of-trustees' : item[1];
  const groups = window.DNSC_NAVIGATION[0].children;
  const aboutOrder = groups.flatMap(group => Array.isArray(group) ? [group[1]] : group.children.map(routeFor));

  function sideNavigation(current) {
    return `<aside class="about-side" aria-label="About DNSC pages"><div class="about-side-head"><span>Explore DNSC</span><strong>About the college</strong></div>${groups.map(group => Array.isArray(group)
      ? `<a class="about-side-direct${group[1] === current ? ' is-current' : ''}" href="${group[1]}"${group[1] === current ? ' aria-current="page"' : ''}>${esc(group[0])}<span aria-hidden="true">↗</span></a>`
      : `<details class="about-side-group"${group.children.some(link => routeFor(link) === current) ? ' open' : ''}><summary>${esc(group.label)}</summary><div>${group.children.map(link => `<a href="${esc(routeFor(link))}"${routeFor(link) === current ? ' class="is-current" aria-current="page"' : ''}>${esc(link[0])}</a>`).join('')}</div></details>`).join('')}</aside>`;
  }

  function prepareContent(html, title) {
    const parsed = new DOMParser().parseFromString(`<div id="about-copy-root">${html}</div>`, 'text/html');
    const root = parsed.getElementById('about-copy-root');
    const heading = root.querySelector('h1,h2');
    if (heading && normalize(heading.textContent) === normalize(title)) heading.remove();
    const toc = [];
    root.querySelectorAll('h2,h3').forEach((element, index) => {
      if (toc.length >= 12) return;
      const label = element.textContent.trim();
      if (!label) return;
      element.id = `about-section-${index}-${safeSlug(label).slice(0,32)}`;
      toc.push({id:element.id,label});
    });
    root.querySelectorAll('table').forEach(table => {
      const wrap = parsed.createElement('div');
      wrap.className = 'about-table-scroll';
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });
    return {html:root.innerHTML,toc};
  }

  function visionContent() {
    return `<div class="about-statement-grid"><section class="about-statement about-statement-feature"><span>01 / Vision</span><h2>Where we are going</h2><p>An Institution Leading in Agri-Fisheries and Socio-Cultural Development in the ASEAN Region</p></section><section class="about-statement"><span>02 / Mission</span><h2>What we do</h2><p>DNSC shall produce future-ready workforce, create innovative solutions and technologies, empower communities, and uphold good governance towards sustainable development.</p></section><section class="about-statement"><span>03 / Core values</span><h2>How we work</h2><p>The College commits to pursue its vision, mission, and goals through these values:</p><ul><li><b>S</b><strong>Stewardship</strong></li><li><b>A</b><strong>Adaptability and Excellence</strong></li><li><b>I</b><strong>Integrity and Innovativeness</strong></li><li><b>L</b><strong>Love of God and Country</strong></li></ul></section></div>`;
  }

  function profileContent(item) {
    const profile = window.DNSC_CARD_DATA.profile;
    const established = profile.established.map(entry => `<li>${entry}</li>`).join('');
    const presidents = profile.presidents.map(entry => `<li>${entry}</li>`).join('');
    const campuses = profile.campuses.map((campus,index) => {
      return `<article class="about-campus-card"><div class="about-campus-image"><img src="${esc(campus.image)}" alt="${esc(campus.name)}" loading="lazy"><span>${String(index+1).padStart(2,'0')} / Extension campus</span></div><div class="about-campus-copy"><h3>${esc(campus.name)}</h3><p>${esc(campus.address)}</p></div></article>`;
    }).join('');
    return `<div class="about-profile"><div class="about-profile-intro"><div><span class="about-mini-label">The college at a glance</span><h2>Rooted in Panabo. Growing across communities.</h2><p>${esc(profile.intro)}</p></div><div class="about-profile-location"><span>Main campus</span><strong>New Visayas,<br>Panabo City</strong><a href="#/page/dnsc-map">Explore the campus map <span aria-hidden="true">↗</span></a></div></div><div class="about-profile-facts"><section><span class="about-mini-label">Our beginnings</span><h3>Established</h3><ul>${established}</ul></section><section><span class="about-mini-label">College leadership</span><h3>College presidents</h3><ol>${presidents}</ol></section></div>${profile.video ? `<div class="about-profile-video"><div><span class="about-mini-label">Get to know DNSC</span><h2>The college in motion</h2><p>Watch the published college profile video.</p><a href="${esc(profile.video.replace('/embed/','/watch?v='))}" target="_blank" rel="noopener">Open video on YouTube <span aria-hidden="true">↗</span></a></div><iframe src="${esc(profile.video)}" title="Davao del Norte State College profile video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>` : ''}<div class="about-campus-heading"><span class="about-mini-label">Beyond the main campus</span><h2>Other campuses</h2><p>DNSC’s extension campuses and class bring learning closer to communities in Davao del Norte and Samal.</p></div><div class="about-campus-grid">${campuses}<article class="about-campus-card about-campus-class"><div><span>04 / Extension class</span><h3>Asuncion Campus</h3><p>Asuncion, Davao del Norte</p></div></article></div></div>`;
  }

  function directoryContent() {
    return `<div class="about-feature-callout"><div><span class="about-mini-label">Find a person or office</span><h2>College directory</h2><p>Search the official faculty, staff, and office directory. The live directory is maintained by DNSC.</p><a class="about-action" href="https://dnsc.edu.ph/facultystaffofficedirectory/user/faculty-staff-list.php" target="_blank" rel="noopener">Open the live directory <span aria-hidden="true">↗</span></a></div><div class="about-callout-mark" aria-hidden="true">DNSC</div></div><iframe class="about-directory-frame" title="Official DNSC faculty, staff, and office directory" src="https://dnsc.edu.ph/facultystaffofficedirectory/user/faculty-staff-list.php" loading="lazy"></iframe>`;
  }

  function facilityCards(key='all') {
    const selected = key === 'all' ? window.DNSC_ABOUT_DATA.facilities : window.DNSC_ABOUT_DATA.facilities.filter(item => item.id === key);
    return selected.flatMap(item => (key === 'all' ? item.images.slice(0,1) : item.images).map((src,index) => `<button class="about-facility-card" type="button" data-facility-photo="${esc(src)}" data-facility-alt="${esc(item.name + ' photo ' + (index+1))}"><img src="${esc(src)}" alt="" loading="lazy"><span><strong>${esc(item.name)}</strong><small>${key === 'all' ? `${item.images.length} official photo${item.images.length === 1 ? '' : 's'}` : `Photo ${index+1} of ${item.images.length}`}</small></span><i aria-hidden="true">↗</i></button>`)).join('');
  }
  function facilitiesContent() {
    const data = window.DNSC_ABOUT_DATA.facilities;
    return `<div class="about-facilities-intro"><span class="about-mini-label">The campus, up close</span><h2>Explore 14 DNSC facilities</h2><p>Browse ${data.reduce((sum,item) => sum+item.images.length,0)} photos from the college’s official Facilities gallery. Choose a facility to see every published photo.</p></div><div class="about-facility-filters" role="group" aria-label="Filter facilities"><button type="button" data-facility-filter="all" aria-pressed="true">All facilities</button>${data.map(item => `<button type="button" data-facility-filter="${esc(item.id)}" aria-pressed="false">${esc(item.name)}</button>`).join('')}</div><div class="about-facility-grid" id="about-facility-grid" aria-live="polite">${facilityCards()}</div><dialog class="about-lightbox" id="about-lightbox" aria-label="Facility photo"><button type="button" class="about-lightbox-close" data-close-lightbox aria-label="Close photo">×</button><img alt=""><p></p></dialog>`;
  }

  function teamContent(item) {
    const parsed = new DOMParser().parseFromString(item.html,'text/html');
    const cards = [...parsed.querySelectorAll('img')].map(image => {
      const name = image.nextElementSibling;
      const role = name?.nextElementSibling;
      if (name?.tagName !== 'H3' || role?.tagName !== 'P') return '';
      return `<article class="about-person"><div class="about-person-image"><img src="${esc(image.getAttribute('src'))}" alt="Portrait of ${esc(name.textContent.trim())}" loading="lazy"></div><div><span class="about-mini-label">College leadership</span><h2>${esc(name.textContent.trim())}</h2><p>${role.innerHTML}</p></div></article>`;
    }).filter(Boolean);
    if (!cards.length) return null;
    return `<p class="about-section-intro">The leadership team that drives the strategic direction, operations, and excellence of Davao del Norte State College.</p><div class="about-people-grid">${cards.join('')}</div>`;
  }

  function reportsContent(item) {
    const parsed = new DOMParser().parseFromString(item.html,'text/html');
    const figures = [...parsed.querySelectorAll('figure')];
    return `<div class="about-reports-grid">${figures.map(figure => `<div class="about-report-card">${figure.outerHTML}<a href="${esc(item.url)}" target="_blank" rel="noopener">View report details <span aria-hidden="true">↗</span></a></div>`).join('')}</div>`;
  }

  function presidentContent(item) {
    const parsed = new DOMParser().parseFromString(item.html,'text/html');
    const portrait = parsed.querySelector('img');
    const name = portrait?.nextElementSibling;
    const role = name?.nextElementSibling;
    if (!portrait || name?.tagName !== 'H2') return null;
    const photoSource = portrait.getAttribute('src');
    portrait.remove();name.remove();role?.remove();
    parsed.querySelector('h2')?.remove();
    return `<div class="about-president"><aside class="about-president-profile"><img src="${esc(photoSource)}" alt="Portrait of ${esc(name.textContent.trim())}" loading="lazy"><span class="about-mini-label">College president</span><h2>${esc(name.textContent.trim())}</h2><p>${role?.textContent.trim() || ''}</p></aside><div class="about-president-message">${parsed.body.innerHTML}</div></div>`;
  }

  function chartContent(item) {
    const parsed = new DOMParser().parseFromString(item.html,'text/html');
    const image = parsed.querySelector('img');
    if (!image) return null;
    const source = image.getAttribute('src');
    return `<p class="about-section-intro">Explore the published DNSC organizational structure. Open the image in a new tab to zoom in on every office and reporting line.</p><a class="about-chart-link" href="${esc(source)}" target="_blank" rel="noopener"><img src="${esc(source)}" alt="DNSC organizational chart" loading="lazy"><span>Open full-size chart <span aria-hidden="true">↗</span></span></a>`;
  }

  function bidContent(item) {
    const parsed = new DOMParser().parseFromString(item.html,'text/html');
    const links = [...parsed.querySelectorAll('a[href]')];
    if (!links.length) return null;
    return `<p class="about-section-intro">Choose a procurement category to read current and archived opportunities on the official DNSC website.</p><div class="about-document-grid">${links.map((link,index) => `<a href="${esc(link.href)}" target="_blank" rel="noopener"><span>${String(index+1).padStart(2,'0')} / Procurement</span><strong>${esc(link.textContent.trim())}</strong><small>Browse published opportunities <span aria-hidden="true">↗</span></small></a>`).join('')}</div>`;
  }

  function careersContent(item) {
    return `<div class="about-feature-callout"><div><span class="about-mini-label">Careers at DNSC</span><h2>Build your future with us.</h2><p>The official Careers page did not list individual openings in the saved page snapshot. Check DNSC’s live page for the latest opportunities and application instructions.</p><a class="about-action" href="${esc(item.url)}" target="_blank" rel="noopener">View current openings <span aria-hidden="true">↗</span></a></div><div class="about-callout-mark" aria-hidden="true">DNSC</div></div>`;
  }

  function hymnContent(item) {
    const parsed = new DOMParser().parseFromString(item.html,'text/html');
    const sections = [...parsed.querySelectorAll('h2')].filter(heading => /DNSC (Hymn|March)$/i.test(heading.textContent.trim()));
    const videos = ['https://www.youtube.com/embed/P7aXXRb-Sk0','https://www.youtube.com/embed/bkOrve_giBQ'];
    const cards = sections.map((heading,index) => {
      let lyrics = '';
      let next = heading.nextSibling;
      while (next && !(next.nodeType === 1 && next.tagName === 'H2')) {lyrics += next.textContent || '';next=next.nextSibling;}
      return `<section class="about-anthem"><div class="about-anthem-media"><span class="about-mini-label">${index === 0 ? 'The college hymn' : 'The college march'}</span><h2>${esc(heading.textContent.trim())}</h2><iframe src="${videos[index]}" title="${esc(heading.textContent.trim())} official video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div><div class="about-anthem-copy"><span class="about-mini-label">Published lyrics</span><p>${esc(lyrics.replace(/\s+/g,' ').trim())}</p></div></section>`;
    });
    return cards.length === 2 ? cards.join('') : null;
  }

  function linkagesContent(item) {
    const earlier = window.DNSC_CONTENT.pages.find(page => page.slug === 'linkages');
    const parsed = new DOMParser().parseFromString(item.html,'text/html');
    const table = earlier ? new DOMParser().parseFromString(earlier.html,'text/html').querySelector('table') : null;
    const stories = [...parsed.querySelectorAll('h3 a[href]')].slice(0,6);
    return `<p class="about-section-intro">DNSC works with local and international partners in education, research, extension, and community programs.</p>${table ? `<h2>Published international linkages</h2><div class="about-table-scroll">${table.outerHTML}</div>` : ''}<h2>Latest partnership updates</h2><div class="about-update-grid">${stories.map(link => `<a href="${esc(link.href)}" target="_blank" rel="noopener"><span class="about-mini-label">DNSC partnership</span><strong>${esc(link.textContent.trim())}</strong><small>Read the official story ↗</small></a>`).join('')}</div><a class="about-inline-link" href="#/page/international-linkages">Explore international linkages <span aria-hidden="true">↗</span></a>`;
  }

  function boardContent(item) {
    const parsed = new DOMParser().parseFromString(item.html,'text/html');
    const people = [...parsed.querySelectorAll('li')].map(person => {
      const name = person.querySelector('strong')?.textContent.trim();
      const role = person.textContent.split('—').slice(1).join('—').trim();
      return name ? `<article class="about-trustee"><span class="about-trustee-monogram" aria-hidden="true">${esc(name.split(' ').slice(0,2).map(part => part[0]).join(''))}</span><h2>${esc(name)}</h2><p>${esc(role)}</p></article>` : '';
    }).filter(Boolean);
    return `<p class="about-section-intro">${esc(parsed.querySelector('p')?.textContent || '')}</p><div class="about-trustee-grid">${people.join('')}</div><p class="about-current-note">Board membership may change. Check the official page for current portraits and appointment details.</p>`;
  }

  function specialContent(slug,item) {
    if (slug === 'college-profile') return profileContent(item);
    if (slug === 'vision-mission-core-values') return visionContent();
    if (slug === 'college-directory') return directoryContent();
    if (slug === 'facilities') return facilitiesContent();
    if (slug === 'college-management-team') return teamContent(item);
    if (slug === 'annual-reports') return reportsContent(item);
    if (slug === 'office-of-the-president-2') return presidentContent(item);
    if (slug === 'organizational-chart') return chartContent(item);
    if (slug === 'bid-opportunities') return bidContent(item);
    if (slug === 'careers') return careersContent(item);
    if (slug === 'dnsc-hymn') return hymnContent(item);
    if (slug === 'linkages-2') return linkagesContent(item);
    if (slug === 'board-of-trustees') return boardContent(item);
    return null;
  }

  function render(slug,item) {
    const [group,lead,heroImage] = meta[slug];
    const title = titles[slug] || item.title;
    const route = slug === 'board-of-trustees' ? '#/supplement/board-of-trustees' : `#/page/${slug}`;
    const body = specialContent(slug,item);
    const prepared = body ? null : prepareContent(item.html,title);
    const content = body || prepared.html;
    const toc = prepared?.toc || [];
    const source = item.source || item.url;
    const index = aboutOrder.indexOf(route)+1;
    return `<div class="about-page"><section class="about-hero"><div class="about-hero-copy"><nav class="about-breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><a href="#/about">About DNSC</a><span>/</span><span>${esc(group)}</span></nav><div class="about-hero-kicker"><span class="about-hero-rule"></span>${esc(group)} <span class="about-hero-count">${String(index).padStart(2,'0')} / 21</span></div><h1>${esc(title)}</h1><p>${esc(lead)}</p><div class="about-hero-actions"><button type="button" data-about-scroll="about-content" class="about-action">Explore this page <span aria-hidden="true">↓</span></button><a href="${esc(source)}" target="_blank" rel="noopener" class="about-source-link">Official DNSC page ↗</a></div></div><div class="about-hero-photo"><img src="${esc(heroImage)}" alt="${esc(heroAlts[slug] || 'Davao del Norte State College campus')}" loading="eager"><div><span>DAVAO DEL NORTE STATE COLLEGE</span><strong>Inspiring Change,<br>Creating Futures.</strong></div></div></section><div class="about-page-body"><div class="about-page-wrap">${sideNavigation(route)}<div class="about-main"><div class="about-content-heading" id="about-content"><span class="about-mini-label">Discover ${esc(group)}</span><div><h2>${esc(title)}</h2><span class="about-content-line" aria-hidden="true"></span></div><p>Information from Davao del Norte State College. Documents and interactive services open from their official source.</p></div>${toc.length > 1 ? `<nav class="about-on-this-page" aria-label="On this page"><strong>On this page</strong><div>${toc.map(part => `<button type="button" data-about-scroll="${part.id}">${esc(part.label)}</button>`).join('')}</div></nav>` : ''}<article class="about-article" data-page="${esc(slug)}">${content}</article><div class="about-source-card"><div><span class="about-mini-label">From the source</span><h2>Need the current official version?</h2><p>Use the college’s published page for the latest files, forms, and updates.</p></div><a href="${esc(source)}" target="_blank" rel="noopener">Visit official page <span aria-hidden="true">↗</span></a></div></div></div></div></div>`;
  }

  document.addEventListener('click', event => {
    const scrollButton = event.target.closest('[data-about-scroll]');
    if (scrollButton) {
      document.getElementById(scrollButton.dataset.aboutScroll)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
      return;
    }
    const filter = event.target.closest('[data-facility-filter]');
    if (filter) {
      const wrap = filter.closest('.about-page');
      wrap.querySelectorAll('[data-facility-filter]').forEach(button => button.setAttribute('aria-pressed',String(button === filter)));
      wrap.querySelector('#about-facility-grid').innerHTML = facilityCards(filter.dataset.facilityFilter);
      return;
    }
    const photoButton = event.target.closest('[data-facility-photo]');
    if (photoButton) {
      const dialog = photoButton.closest('.about-page').querySelector('#about-lightbox');
      dialog.querySelector('img').src = photoButton.dataset.facilityPhoto;
      dialog.querySelector('img').alt = photoButton.dataset.facilityAlt;
      dialog.querySelector('p').textContent = photoButton.dataset.facilityAlt;
      dialog.showModal();
      return;
    }
    const close = event.target.closest('[data-close-lightbox]');
    if (close) close.closest('dialog').close();
  });

  window.DNSC_ABOUT = {has: slug => Object.hasOwn(meta,slug),render};
})();
