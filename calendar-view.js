/* Month view for DNSC's published academic calendar. */
(() => {
  const records = window.DNSC_CALENDAR || {};
  const terms = {firstSemester:'First semester',secondSemester:'Second semester',summer:'Summer'};
  const entries = Object.entries(records).flatMap(([term,events]) => events.map(event => ({...event,term})));
  const esc = value => String(value || '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
  const monthKey = date => `${date.getUTCFullYear()}-${String(date.getUTCMonth()+1).padStart(2,'0')}`;
  const dayKey = date => `${monthKey(date)}-${String(date.getUTCDate()).padStart(2,'0')}`;
  const startKey = value => value.length === 7 ? `${value}-01` : value;
  const endKey = value => value.length === 7 ? dayKey(new Date(Date.UTC(Number(value.slice(0,4)),Number(value.slice(5,7)),0))) : value;
  const allKeys = entries.flatMap(event => [event.date,event.start,event.end,...(event.dates||[])].filter(Boolean));
  const firstMonth = allKeys.map(value=>value.slice(0,7)).sort()[0] || monthKey(new Date(Date.UTC(today.getFullYear(),today.getMonth(),1)));
  const lastMonth = allKeys.map(value=>value.slice(0,7)).sort().at(-1) || firstMonth;
  let shown = new Date(Date.UTC(today.getFullYear(),today.getMonth(),1));
  if (monthKey(shown) < firstMonth) shown = new Date(`${firstMonth}-01T00:00:00Z`);
  if (monthKey(shown) > lastMonth) shown = new Date(`${lastMonth}-01T00:00:00Z`);
  let selected = monthKey(shown) === todayKey.slice(0,7) ? todayKey : '';
  const formatDate = value => value.length === 7 ? new Date(`${value}-01T00:00:00Z`).toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'}) : new Date(`${value}T00:00:00Z`).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
  const dateLabel = event => event.date ? formatDate(event.date) : event.start && event.end ? `${formatDate(event.start)} – ${formatDate(event.end)}` : (event.dates||[]).map(formatDate).join(', ');
  const isMonthWide = event => event.date?.length === 7;
  const onDay = (event,key) => !isMonthWide(event) && (event.date === key || (event.dates||[]).includes(key) || (event.start && event.end && startKey(event.start) <= key && endKey(event.end) >= key));
  const dayEvents = key => entries.filter(event => onDay(event,key));
  const monthName = date => date.toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'});
  function markup() {
    return `<section class="academic-month-view" aria-labelledby="academic-month-heading"><div class="academic-month-heading"><div><span>Academic calendar / 2026–2027</span><h3 id="academic-month-heading">Explore the calendar.</h3><p>Select a date to see its published activities.</p></div><div class="academic-month-controls"><button type="button" data-month-step="-1" aria-label="Previous month">←</button><strong id="academic-month-title"></strong><button type="button" data-month-step="1" aria-label="Next month">→</button><button type="button" data-calendar-today>Today</button></div></div><div id="academic-month-wide" class="academic-month-wide" hidden></div><div class="academic-weekdays" aria-hidden="true"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div><div id="academic-month-grid" class="academic-month-grid" aria-label="Academic calendar days"></div><div id="academic-day-detail" class="academic-day-detail" aria-live="polite"></div></section>`;
  }
  function renderDetail() {
    const target = document.getElementById('academic-day-detail');
    if (!target) return;
    const events = dayEvents(selected);
    const label = formatDate(selected);
    target.innerHTML = `<div class="academic-day-detail-heading"><span>Selected date</span><h4>${esc(label)}</h4><p>${events.length} event${events.length===1?'':'s'} on this date</p></div><div class="academic-day-detail-events">${events.length ? events.map(event=>`<article><span>${esc(terms[event.term])}</span><h5>${esc(event.event)}</h5><p>${esc(dateLabel(event))}</p></article>`).join('') : '<p class="academic-no-events">No events listed for this date. Choose another day or browse all events below.</p>'}</div>`;
  }
  function renderMonth() {
    const grid = document.getElementById('academic-month-grid');
    if (!grid) return;
    const month = monthKey(shown);
    document.getElementById('academic-month-title').textContent = monthName(shown);
    const days = new Date(Date.UTC(shown.getUTCFullYear(),shown.getUTCMonth()+1,0)).getUTCDate();
    const validSelected = selected.startsWith(month) && Number(selected.slice(8)) <= days;
    if (!validSelected) {
      const firstWithEvents = Array.from({length:days},(_,index)=>dayKey(new Date(Date.UTC(shown.getUTCFullYear(),shown.getUTCMonth(),index+1)))).find(key=>dayEvents(key).length);
      selected = firstWithEvents || `${month}-01`;
    }
    const offset = shown.getUTCDay();
    let cells = Array.from({length:offset},()=>'<span class="academic-day-empty" aria-hidden="true"></span>');
    for (let day=1;day<=days;day++) {
      const key = `${month}-${String(day).padStart(2,'0')}`;
      const events = dayEvents(key);
      cells.push(`<button type="button" class="academic-day${key===todayKey?' is-today':''}" data-calendar-day="${key}" aria-label="${esc(formatDate(key))}, ${events.length} event${events.length===1?'':'s'}" aria-pressed="${key===selected}"><span class="academic-day-number">${day}</span>${events.length?`<span class="academic-day-event">${esc(events[0].event)}</span>${events.length>1?`<span class="academic-day-extra">+${events.length-1} more</span>`:''}<span class="academic-day-dots" aria-hidden="true">${'•'.repeat(Math.min(events.length,3))}</span>`:''}</button>`);
    }
    while (cells.length%7) cells.push('<span class="academic-day-empty" aria-hidden="true"></span>');
    grid.innerHTML = cells.join('');
    const wide = entries.filter(event => isMonthWide(event) && event.date===month);
    const wideBox = document.getElementById('academic-month-wide');
    wideBox.hidden = !wide.length;
    wideBox.innerHTML = wide.length ? `<strong>Throughout ${esc(monthName(shown))}</strong>${wide.map(event=>`<span>${esc(event.event)}</span>`).join('')}` : '';
    document.querySelector('[data-month-step="-1"]').disabled = month<=firstMonth;
    document.querySelector('[data-month-step="1"]').disabled = month>=lastMonth;
    renderDetail();
  }
  function init() { if (document.getElementById('academic-month-grid')) renderMonth(); }
  document.addEventListener('click', event => {
    const step = event.target.closest('[data-month-step]');
    if (step) { shown = new Date(Date.UTC(shown.getUTCFullYear(),shown.getUTCMonth()+Number(step.dataset.monthStep),1)); selected=''; renderMonth(); return; }
    if (event.target.closest('[data-calendar-today]')) { shown = new Date(Date.UTC(today.getFullYear(),today.getMonth(),1)); selected=todayKey; renderMonth(); return; }
    const day = event.target.closest('[data-calendar-day]');
    if (day) { selected=day.dataset.calendarDay; document.querySelectorAll('[data-calendar-day]').forEach(button=>button.setAttribute('aria-pressed',String(button===day))); renderDetail(); }
  });
  window.DNSC_CALENDAR_VIEW = {markup,init};
})();
