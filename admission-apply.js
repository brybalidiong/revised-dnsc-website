/* Dedicated presentation for DNSC's published online application announcement. */
(() => {
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[char]));
  const clean = value => String(value ?? '').replace(/\s+/g,' ').trim();
  const formUrl = 'https://forms.gle/9bUQPfm2JVc55GPS9';
  const guideUrl = 'https://dnsc.edu.ph/online-registration/';

  function render(item) {
    const doc = new DOMParser().parseFromString(item.html,'text/html');
    const tables = [...doc.querySelectorAll('table')];
    const values = row => [...row.querySelectorAll('td')].map(cell => clean(cell.textContent));
    const second = values(tables[0].querySelector('tbody tr'));
    const campuses = [...tables[1].querySelectorAll('tbody tr')].map((row,index) => {
      const [campus,application,test,venue] = values(row);
      return `<article class="admission-campus-card"><div class="admission-campus-top"><span>${String(index+1).padStart(2,'0')} / Campus schedule</span><h3>${esc(campus)}</h3></div><dl><div><dt>Online application</dt><dd>${esc(application)}</dd></div><div><dt>Admission test</dt><dd>${esc(test)}</dd></div><div><dt>Test venue</dt><dd>${esc(venue)}</dd></div></dl></article>`;
    }).join('');
    const reminders = [...doc.querySelectorAll('ol li')].map((li,index) => `<li><span aria-hidden="true">${String(index+1).padStart(2,'0')}</span><p>${li.innerHTML}</p></li>`).join('');
    const reminder = doc.querySelector('h2 + p')?.innerHTML || 'College Admission Test schedules are allotted on a first-come, first-served basis.';
    return `<div class="admission-page">
      <section class="admission-hero" aria-labelledby="admission-hero-title"><div class="admission-hero-inner"><nav class="admission-breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><a href="#/admissions">Admission</a><span>/</span><span>Apply Online</span></nav><div class="admission-hero-copy"><span class="admission-kicker"><i aria-hidden="true"></i> DNSC Admissions / AY 2027–2028</span><h1 id="admission-hero-title">Your future<br>starts <em>here.</em></h1><p>Find your campus schedule, follow the application steps, and prepare for the College Admission Test.</p><div class="admission-hero-actions"><a class="admission-primary-action" href="${formUrl}" target="_blank" rel="noopener">Open student application form <span aria-hidden="true">↗</span></a><a class="admission-secondary-action" href="#admission-schedules">See campus schedules <span aria-hidden="true">↓</span></a></div><div class="admission-hero-foot"><span>Online applications</span><span>Campus test schedules</span><span>Official DNSC guidance</span></div></div><div class="admission-hero-art" aria-hidden="true"><img src="assets/dnsc-main-campus.png" alt=""><div class="admission-art-note"><span>Davao del Norte State College</span><strong>Inspiring Change,<br>Creating Futures.</strong></div></div></div></section>
      <div class="admission-page-body"><div class="admission-wrap"><nav class="admission-section-nav" aria-label="On this page"><a href="#admission-steps">How to apply</a><a href="#admission-schedules">Campus schedules</a><a href="#admission-reminders">Important reminders</a><a href="${esc(item.url)}" target="_blank" rel="noopener">Official announcement ↗</a></nav>
      <section class="admission-steps" id="admission-steps" aria-labelledby="admission-steps-title"><div class="admission-section-heading"><span>01 / Get started</span><h2 id="admission-steps-title">Apply in three steps.</h2><p>Complete your information online, use IAIMS, then attend your chosen admission test schedule.</p></div><div class="admission-step-grid"><article><span>01</span><h3>Student information</h3><p>Complete the HEIs Student Application Information form for AY 2027–2028.</p><a href="${formUrl}" target="_blank" rel="noopener">Access student form <span aria-hidden="true">↗</span></a></article><article><span>02</span><h3>IAIMS application</h3><p>Enter the required information, upload your photo, and choose an available test schedule.</p><a href="${guideUrl}" target="_blank" rel="noopener">View IAIMS instructions <span aria-hidden="true">↗</span></a></article><article><span>03</span><h3>Admission test</h3><p>Attend the College Admission Test on the date and at the venue you selected.</p><a href="#admission-schedules">Check schedules <span aria-hidden="true">↓</span></a></article></div></section>
      <aside class="admission-callout"><span class="admission-callout-mark" aria-hidden="true">!</span><div><strong>Important reminder</strong><p>${reminder}</p></div></aside>
      <section class="admission-schedules" id="admission-schedules" aria-labelledby="admission-schedules-title"><div class="admission-section-heading"><span>02 / Plan your visit</span><h2 id="admission-schedules-title">Application & test schedules.</h2><p>Choose your campus and check the published application window, test dates, and venue.</p></div><div class="admission-term-card"><div><span>Second semester / AY 2026–2027</span><h3>January intake</h3><p>Limited slots depend on program availability.</p></div><dl><div><dt>IAIMS application</dt><dd>${esc(second[0])}</dd></div><div><dt>Admission test</dt><dd>${esc(second[1])}</dd></div><div><dt>Venue</dt><dd>${esc(second[2])}</dd></div></dl></div><div class="admission-schedule-heading"><span>First semester / AY 2027–2028</span><h3>Campus schedules</h3></div><div class="admission-campus-grid">${campuses}</div><p class="admission-date-note">These dates are from DNSC’s published announcement. <a href="${esc(item.url)}" target="_blank" rel="noopener">Check the official page</a> for changes before applying.</p></section>
      <section class="admission-reminders" id="admission-reminders" aria-labelledby="admission-reminders-title"><div class="admission-section-heading"><span>03 / Before you apply</span><h2 id="admission-reminders-title">Important reminders.</h2><p>Read these published instructions before submitting an application or selecting a test date.</p></div><ol>${reminders}</ol></section>
      <div class="admission-end"><div><span>Ready when you are</span><h2>Take the next step with DNSC.</h2><p>Use the official student form and follow DNSC’s application instructions.</p></div><a href="${formUrl}" target="_blank" rel="noopener">Open application form <span aria-hidden="true">↗</span></a></div></div></div>
    </div>`;
  }
  window.DNSC_ADMISSION_APPLY = {render};
  document.addEventListener('click', event => {
    const link = event.target.closest('.admission-page a[href^="#admission-"]');
    if (!link) return;
    const target = document.getElementById(link.getAttribute('href').slice(1));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
    const heading = target.querySelector('h2') || target;
    heading.setAttribute('tabindex','-1');
    heading.focus({preventScroll:true});
  });
})();
