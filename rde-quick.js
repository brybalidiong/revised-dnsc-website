/* Compact, source-faithful layouts for the RDE and Quick Links menus. */
(() => {
  const pages = window.DNSC_CONTENT.pages;
  const esc = value => String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const find = slug => pages.find(item => item.slug === slug);
  const groups = {
    rde: [
      ['Research & extension', [
        ['Research, Development, and Extension', '#/research', 'Explore research and community work'],
        ['Conferences', '#/rde/conferences', 'Meet, share, and collaborate'],
        ['Research Ethics', '#/page/research-ethics', 'Research review and applications'],
        ['Research Publications', '#/page/research-publications', 'Read DNSC research']
      ]],
      ['Journals & laboratories', [
        ['Mindanao Affairs', '#/page/mindanaoaffairs', 'Social science and humanities'],
        ['Mindanao Review', '#/page/mindanaoreview', 'College research journal'],
        ['Natural Science Central Laboratory', '#/page/natural-science-laboratory', 'Laboratory services and fees']
      ]],
      ['Centers & community', [
        ['REP Center Activities / Projects', '#/page/rep-center-activities-projects', 'Research and extension projects'],
        ['REP Center Directors', '#/page/rep-center-directors', 'Meet the center directors'],
        ['Taklobo Tours', '#/page/taklobo-tours', 'Conservation and ecotourism']
      ]]
    ],
    quick: [
      ['Student & campus', [
        ['Alumni', '#/page/alumni', 'Stay connected after graduation'],
        ['Campus Life', '#/page/campus-life', 'Student support and activities'],
        ['DNLI', '#/page/dnli', 'Learning institute'],
        ['Gender and Development', '#/page/gad', 'GAD programs and updates'],
        ['The Sapnay Program', '#/supplement/sapnay', 'Student care and support']
      ]],
      ['Services & resources', [
        ['Client Feedback', '#/page/clientfeedback', 'Share your experience'],
        ['Downloads', '#/page/downloads', 'Forms and documents'],
        ['E-Services', '#/page/e-services', 'Online systems and requests'],
        ['Room Finder', '#/quick-links/room-finder', 'Find a room on campus'],
        ['Student Handbook', '#/quick-links/student-handbook', 'Read student guidance']
      ]],
      ['Discover more', [
        ['Hostel', '#/page/hostel', 'Rooms and facilities'],
        ['Newsletter', '#/page/newsletter', 'College publications'],
        ['Video Gallery', '#/page/video-gallery', 'Watch DNSC stories']
      ]]
    ]
  };
  const all = kind => groups[kind].flatMap(([,items]) => items);
  const kindOf = slug => all('rde').some(([,href]) => href === `#/page/${slug}`) ? 'rde' : all('quick').some(([,href]) => href === `#/page/${slug}`) ? 'quick' : null;
  const names = {rde:'Research, Development & Extension',quick:'Quick Links'};
  const urlFor = href => href.startsWith('#') ? href : href;
  const tile = ([title,href,description],index) => {
    const slug = href.startsWith('#/page/') ? href.slice(8) : '';
    const image = find(slug)?.image;
    return `<a class="rq-tile" href="${esc(urlFor(href))}"><span class="rq-tile-media">${image ? `<img src="${esc(image)}" alt="" loading="lazy">` : `<span aria-hidden="true">${String(index+1).padStart(2,'0')}</span>`}</span><span class="rq-tile-content"><small>${esc(description)}</small><strong>${esc(title)}</strong><span>Explore page <b aria-hidden="true">↗</b></span></span></a>`;
  };
  const nav = (kind,current) => `<aside class="rq-side" aria-label="${esc(names[kind])} pages"><div class="rq-side-head"><span>Explore DNSC</span><strong>${esc(names[kind])}</strong></div><a class="rq-side-overview" href="${kind === 'rde' ? '#/research' : '#/quick-links'}" ${current==='overview'?'aria-current="page"':''}>Overview <span aria-hidden="true">↗</span></a><nav>${groups[kind].map(([label,items]) => `<details ${items.some(([,href])=>href===current) ? 'open' : ''}><summary>${esc(label)}</summary><div>${items.map(([name,href]) => `<a href="${esc(href)}" ${href===current?'aria-current="page"':''}>${esc(name)}</a>`).join('')}</div></details>`).join('')}</nav></aside>`;
  const hero = (kind,title,subtitle,image,overview=false) => `<section class="rq-hero"><div class="wide-wrap rq-hero-grid"><div class="rq-hero-copy"><nav aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span>${overview ? `<span aria-current="page">${esc(names[kind])}</span>` : `<a href="${kind==='rde'?'#/research':'#/quick-links'}">${esc(names[kind])}</a><span>/</span><span aria-current="page">${esc(title)}</span>`}</nav><span class="rq-eyebrow">Davao del Norte State College <i></i> ${kind==='rde'?'RDE':'Quick Links'}</span><h1>${esc(title)}</h1><p>${esc(subtitle)}</p><a href="#rq-content" data-rq-jump="rq-content">Explore content <span aria-hidden="true">↓</span></a></div><div class="rq-hero-image"><img src="${esc(image || 'assets/dnsc-main-campus.png')}" alt="" loading="eager"><span>Inspiring Change, Creating Futures.</span></div></div></section>`;
  const pageNav = (kind,current) => `<nav class="rq-page-nav" aria-label="${esc(names[kind])} pages"><span>Explore ${kind==='rde'?'RDE':'Quick Links'}</span><div><a href="${kind==='rde'?'#/research':'#/quick-links'}">Overview</a>${all(kind).filter(([,href])=>href!==(kind==='rde'?'#/research':'#/quick-links')).map(([label,href])=>`<a href="${esc(href)}" ${current===href?'aria-current="page"':''}>${esc(label)}</a>`).join('')}</div></nav>`;
  const layout = (kind,current,heading,body,heroImage,subtitle) => `${hero(kind,heading,subtitle,heroImage,current==='overview')}<section class="rq-main"><div class="wide-wrap rq-layout rq-layout-wide"><div id="rq-content" class="rq-body" tabindex="-1">${current==='overview'?'':pageNav(kind,current)}${body}</div></div></section>`;
  const sourceLink = (url,label='Open official DNSC page') => `<a class="rq-official" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} <span aria-hidden="true">↗</span></a>`;
  const overview = kind => {
    const isRde = kind==='rde';
    const title = isRde ? 'Ideas that serve communities.' : 'Everything you need, close at hand.';
    const intro = isRde ? 'Explore DNSC research, journals, laboratories, centers, and extension work.' : 'Find student resources, campus services, publications, and ways to connect.';
    const featured = isRde ? find('taklobo-tours')?.image : find('campus-life')?.image;
    const body = `<div class="rq-heading"><span>${isRde?'Explore RDE':'Explore Quick Links'}</span><h2>${isRde?'Research, development & extension':'Find a DNSC resource'}</h2><p>${esc(intro)}</p></div><div class="rq-overview-categories">${groups[kind].map(([label,items],i) => `<section class="rq-category-panel" aria-labelledby="rq-group-${kind}-${i}"><div class="rq-panel-heading"><span>0${i+1} / ${esc(label)}</span><h3 id="rq-group-${kind}-${i}">${esc(label)}</h3></div><div class="rq-tile-grid">${items.map(tile).join('')}</div></section>`).join('')}</div><div class="rq-overview-foot"><span>Official DNSC information</span><p>${isRde?'For current conference announcements and research updates, visit the DNSC RDE portal.':'Online systems and documents open on DNSC or its published service providers.'}</p>${sourceLink(isRde?'https://dnsc.edu.ph/rep/':'https://dnsc.edu.ph/','Visit the official website')}</div>`;
    return layout(kind,'overview',title,body,featured,intro);
  };
  const specials = {
    conferences:{kind:'rde',title:'Conferences',intro:'Find current research conferences, calls for papers, and event updates.',url:'https://dnsc.edu.ph/rep/conferences/',image:find('taklobo-tours')?.image},
    'room-finder':{kind:'quick',title:'Room Finder',intro:'Locate rooms and facilities using the official DNSC campus map.',url:'https://dnsc.edu.ph/map/'},
    'student-handbook':{kind:'quick',title:'Student Handbook',intro:'Read the published guide to student policies, services, and campus life.',url:'https://heyzine.com/flip-book/3e4ba4ddb0.html'}
  };
  const special = key => {
    const item=specials[key];
    return layout(item.kind,`#/${item.kind==='rde'?'rde':'quick-links'}/${key}`,item.title,`<div class="rq-heading"><span>${esc(names[item.kind])}</span><h2>${esc(item.title)}</h2><p>${esc(item.intro)}</p></div><div class="rq-service-card"><span>Official DNSC service</span><h3>${esc(item.title)}</h3><p>${esc(item.intro)} The latest information is hosted on the published service.</p>${sourceLink(item.url,`Open ${item.title}`)}</div>`,item.image,item.intro);
  };
  const extract = item => {
    const holder=document.createElement('div'); holder.innerHTML=item.html;
    const titleHeading=holder.querySelector('h2');
    if(titleHeading && titleHeading.textContent.trim().toLowerCase()===item.title.trim().toLowerCase()) titleHeading.remove();
    holder.querySelectorAll('details').forEach(detail=>{detail.open=true;});
    const headings=[...holder.querySelectorAll('h2,h3')].filter(h=>h.textContent.trim() && !/^_+$/.test(h.textContent.trim())).slice(0,8);
    headings.forEach((h,i)=>h.id=`rq-section-${i+1}`);
    if(item.slug==='rep-center-activities-projects')holder.querySelectorAll('tbody tr').forEach(row=>{
      const cells=[...row.querySelectorAll(':scope > td')];
      if(cells.length<=5)return;
      const rows=[];
      for(let i=0;i<cells.length;i+=5){const next=document.createElement('tr');cells.slice(i,i+5).forEach(cell=>next.append(cell));rows.push(next);}
      row.replaceWith(...rows);
    });
    holder.querySelectorAll('table').forEach(table=>{const wrap=document.createElement('div');wrap.className='rq-table-wrap';wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','Scrollable data table');table.replaceWith(wrap);wrap.append(table);});
    const paragraphs=[...holder.querySelectorAll('p')].map(p=>p.textContent.trim()).filter(t=>t.length>45 && !/^(days|hours|minutes|seconds)$/i.test(t));
    const intro=(paragraphs[0]||item.summary||`Explore the published ${item.title} information.`).slice(0,260);
    const links=[...holder.querySelectorAll('a[href]')].map(a=>({label:a.textContent.trim().replace(/\s+/g,' '),url:a.href})).filter(x=>x.label.length>3 && x.label.length<75 && /^https?:/.test(x.url)).filter((x,i,arr)=>arr.findIndex(y=>y.url===x.url)===i).slice(0,5);
    const direct=[...holder.childNodes];
    const h2Count=direct.filter(node=>node.nodeType===1 && node.tagName==='H2').length;
    const h3Count=direct.filter(node=>node.nodeType===1 && node.tagName==='H3').length;
    const splitTag=h2Count>1?'H2':h3Count>2?'H3':null;
    const groups=[]; let current=[];
    direct.forEach(node=>{
      if(splitTag && node.nodeType===1 && node.tagName===splitTag && current.some(part=>part.trim())){groups.push(current.join(''));current=[];}
      current.push(node.nodeType===1?node.outerHTML:esc(node.textContent));
    });
    if(current.some(part=>part.trim()))groups.push(current.join(''));
    const html=groups.length>1?`<div class="rq-section-grid">${groups.map(group=>`<section class="rq-source-section">${group}</section>`).join('')}</div>`:holder.innerHTML;
    return {html,headings,intro,links,hasTables:!!holder.querySelector('table')};
  };
  const renderDirectors = item => {
    const source=document.createElement('div'); source.innerHTML=item.html;
    const portraits=[...source.querySelectorAll('img')];
    const directors=portraits.map((portrait,index)=>{
      const name=portrait.nextElementSibling;
      const center=name?.nextElementSibling;
      if(name?.tagName!=='H3'||center?.tagName!=='P')return '';
      return `<article class="rq-director-card"><div class="rq-director-photo"><img src="${esc(portrait.getAttribute('src'))}" alt="Portrait of ${esc(name.textContent.trim())}" loading="${index<3?'eager':'lazy'}"></div><div class="rq-director-info"><span>Research center director <b>${String(index+1).padStart(2,'0')}</b></span><h3>${esc(name.textContent.trim())}</h3><p>${esc(center.textContent.trim())}</p></div></article>`;
    }).filter(Boolean);
    const body=`<div class="rq-heading rq-detail-heading"><span>REP Centers <i></i> DNSC</span><h2>Research Center Directors</h2><p>Meet the leaders of our research centers who drive innovation and research excellence.</p>${sourceLink(item.url,'View official page')}</div><div class="rq-directors-intro"><div><span>People behind the research</span><strong>Leadership across seven centers</strong></div><p>Explore the directors and the research centers they lead.</p></div><div class="rq-director-grid">${directors.join('')}</div><div class="rq-director-next"><div><span>Explore their work</span><h3>Research in action</h3><p>See the activities and projects of DNSC’s REP Centers.</p></div><a href="#/page/rep-center-activities-projects">View Activities &amp; Projects <span aria-hidden="true">↗</span></a></div><div class="rq-source-note">Director information from the DNSC website. For updates, ${sourceLink(item.url,'check the official page')}.</div>`;
    return layout('rde',`#/page/${item.slug}`,'REP Center Directors',body,'assets/dnsc-main-campus.png','Meet the leaders of DNSC’s research and extension centers.');
  };
  const renderTaklobo = item => {
    const source=document.createElement('div'); source.innerHTML=item.html;
    const nodes=[...source.children];
    const section=title=>{
      const heading=nodes.find(node=>node.tagName==='H2'&&node.textContent.trim()===title);
      if(!heading)return {paragraphs:[],images:[],link:null};
      const parts=[];
      for(let node=heading.nextElementSibling;node&&node.tagName!=='H2';node=node.nextElementSibling)parts.push(node);
      return {paragraphs:parts.filter(n=>n.tagName==='P').map(n=>n.textContent.trim()).filter(Boolean),images:parts.filter(n=>n.tagName==='IMG').map(n=>n.getAttribute('src')),link:parts.find(n=>n.tagName==='A'&&n.getAttribute('href'))?.getAttribute('href')};
    };
    const about={paragraphs:[...source.querySelectorAll('p')].slice(0,1).map(n=>n.textContent.trim()),link:'https://dnsc.edu.ph/about-taklobo-tours/'};
    const sections=[
      ['Awards and Recognitions','Recognitions','taklobo-awards', 'Read about the awards'],
      ['Partnership and Linkages','Partners','taklobo-partners','Explore partnerships'],
      ['Media Features and Testimonies','Stories','taklobo-stories','Read testimonies'],
      ['Publications on Taklobo Tours and Giant Clam Sanctuary','Research','taklobo-publications','Explore publications']
    ];
    const cards=sections.map(([title,label,id,action],i)=>{const data=section(title);const image=data.images[0]||[...source.querySelectorAll('img')][i]?.getAttribute('src');return `<article class="rq-taklobo-card" id="${id}"><div class="rq-taklobo-card-image">${image?`<img src="${esc(image)}" alt="${esc(title)} at Taklobo Tours" loading="lazy">`:''}<span>${String(i+1).padStart(2,'0')} / ${esc(label)}</span></div><div class="rq-taklobo-card-copy"><h3>${esc(title)}</h3><p>${esc(data.paragraphs.join(' '))}</p>${data.link?`<a href="${esc(data.link)}" target="_blank" rel="noopener">${esc(action)} <span aria-hidden="true">↗</span></a>`:''}</div></article>`}).join('');
    const sanctuary=section('Discover Our Sanctuary');
    const gallery=sanctuary.images.map((url,i)=>`<img src="${esc(url)}" alt="Taklobo Tours sanctuary photo ${i+1}" loading="lazy">`).join('');
    const body=`<div class="rq-taklobo-lead"><div class="rq-taklobo-lead-copy"><span>Conservation • Community • Ecotourism</span><h2>A Destination with a Mission</h2><p class="rq-taklobo-manifesto">Tour to conserve.<br>Tour to change lives.<br>Tour to a better world.</p><p>${esc(about.paragraphs[0]||'')}</p><a href="${esc(about.link)}" target="_blank" rel="noopener">About Taklobo Tours <span aria-hidden="true">↗</span></a></div><div class="rq-taklobo-lead-image"><img src="${esc(source.querySelectorAll('img')[1]?.getAttribute('src')||item.image)}" alt="Giant Clam Sanctuary at Taklobo Tours" loading="eager"><span>Giant Clam Sanctuary</span></div></div><div class="rq-taklobo-section-head"><div><span>Explore the program</span><h2>Conservation in action</h2></div><p>Discover its recognition, partnerships, stories, and research.</p></div><div class="rq-taklobo-grid">${cards}</div><section class="rq-taklobo-sanctuary" id="taklobo-sanctuary"><div class="rq-taklobo-sanctuary-head"><span>Visit the sanctuary</span><h2>Discover Our Sanctuary</h2><p>Brgy. Adecor, Kaputian District, Island Garden City of Samal, Davao del Norte</p></div><div class="rq-taklobo-sanctuary-body"><div class="rq-taklobo-story">${sanctuary.paragraphs.map(text=>`<p>${esc(text)}</p>`).join('')}</div><div class="rq-taklobo-gallery">${gallery}</div></div></section><div class="rq-source-note">Content and photos from the DNSC website. For updates, ${sourceLink(item.url,'check the official page')}.</div>`;
    return layout('rde',`#/page/${item.slug}`,'Taklobo Tours',body,source.querySelectorAll('img')[1]?.getAttribute('src')||item.image,'Explore giant clam conservation, community ecotourism, and the sanctuary on Samal Island.');
  };
  const pictureRecords = source => [...source.querySelectorAll('img')].map(img=>{
    const wrapper=img.closest('a')||img;
    const heading=(img.parentElement===source?null:img.parentElement.querySelector('h3,figcaption')) || (wrapper.nextElementSibling?.matches('h3,figcaption')?wrapper.nextElementSibling:null);
    const next=heading?.nextElementSibling;
    return {image:img.getAttribute('src'),alt:img.getAttribute('alt')||'',title:heading?.textContent.trim()||'',url:wrapper.getAttribute('href')||heading?.querySelector('a[href]')?.getAttribute('href')||'',description:next?.tagName==='P'?next.textContent.trim():''};
  });
  const pictureHeading=(label,title,intro,url)=>`<div class="rq-heading rq-detail-heading"><span>${esc(label)} <i></i> DNSC</span><h2>${esc(title)}</h2><p>${esc(intro)}</p>${sourceLink(url,'View official page')}</div>`;
  const pictureNote=item=>`<div class="rq-source-note">Content and photos from the DNSC website. For updates, ${sourceLink(item.url,'check the official page')}.</div>`;
  const pictureCard=(record,index,kind='story')=>`<article class="rq-picture-card rq-picture-${kind}"><div class="rq-picture-media"><img src="${esc(record.image)}" alt="${esc(record.alt||record.title||'DNSC photo')}" loading="lazy"><span>${String(index+1).padStart(2,'0')}</span></div><div class="rq-picture-copy"><h3>${esc(record.title)}</h3>${record.description?`<p>${esc(record.description)}</p>`:''}${record.url?`<a href="${esc(record.url)}" target="_blank" rel="noopener">${kind==='unit'?'Explore unit':kind==='room'?'View details':'Read more'} <span aria-hidden="true">↗</span></a>`:''}</div></article>`;
  const renderPicturePage=item=>{
    const source=document.createElement('div');source.innerHTML=item.html;
    const records=pictureRecords(source);
    const first=source.querySelector('p')?.textContent.trim()||item.summary||'';
    let title=item.title, intro=first, body='';
    if(item.slug==='campus-life'){
      title='Campus Life';intro='Explore the student services and campus units that support learning, wellness, and community life.';
      body=`${pictureHeading('Student & campus',title,first,item.url)}<div class="rq-picture-section-head"><span>Student support</span><h2>Find your campus unit</h2><p>Ten published units, each with its own photo and direct page link where available.</p></div><div class="rq-picture-grid rq-picture-units">${records.map((record,i)=>pictureCard(record,i,'unit')).join('')}</div>${pictureNote(item)}`;
    }else if(item.slug==='newsletter'){
      title='Newsletter';intro='Browse DNSC newsletter issues and special editions.';
      body=`${pictureHeading('Publications',title,intro,item.url)}<div class="rq-picture-section-head"><span>DNSC publications</span><h2>Explore the issues</h2><p>Published covers and issue labels from the college newsletter page.</p></div><div class="rq-picture-grid rq-picture-covers">${records.map((record,i)=>pictureCard(record,i,'cover')).join('')}</div>${pictureNote(item)}`;
    }else if(item.slug==='dnli'){
      title='Davao del Norte Learning Institute';intro='Read featured success stories and updates from DNLI.';
      body=`${pictureHeading('Learning institute',title,intro,item.url)}<div class="rq-picture-section-head"><span>Featured stories</span><h2>Paths to success</h2></div><div class="rq-picture-grid rq-picture-stories">${records.slice(0,3).map((record,i)=>pictureCard(record,i)).join('')}</div><div class="rq-picture-section-head"><span>Latest updates</span><h2>DNLI news</h2></div><div class="rq-picture-grid rq-picture-stories">${records.slice(3).map((record,i)=>pictureCard(record,i)).join('')}</div>${pictureNote(item)}`;
    }else if(item.slug==='gad'){
      title='Gender and Development';intro='Explore the GAD Office’s vision, resources, and news.';
      const newsHeading=[...source.querySelectorAll('h3')].find(h=>h.textContent.trim()==='GAD News and Updates');
      const info=[];for(let node=source.firstElementChild;node&&node!==newsHeading;node=node.nextElementSibling)if(node.tagName!=='H2')info.push(node.outerHTML);
      body=`${pictureHeading('Gender and Development',title,intro,item.url)}<section class="rq-picture-info source-content"><div class="rq-picture-section-head"><span>GAD Office</span><h2>Vision, mission & resources</h2></div>${info.join('')}</section><div class="rq-picture-section-head"><span>GAD news</span><h2>News and updates</h2></div><div class="rq-picture-grid rq-picture-stories">${records.map((record,i)=>pictureCard(record,i)).join('')}</div>${pictureNote(item)}`;
    }else if(item.slug==='alumni'){
      title='Alumni';intro='Stay connected with the DNSC Alumni Association and its latest updates.';
      const banner=records[0];const services=records.slice(1,3);const updates=records.slice(3);
      const reunion=[...source.querySelectorAll('h2')].find(h=>h.textContent.includes('Alumni Homecoming'));
      body=`${pictureHeading('DNSC Alumni Association',title,intro,item.url)}<div class="rq-alumni-feature"><img src="${esc(banner.image)}" alt="DNSC Alumni Association banner" loading="eager"><div><span>Alumni community</span><h2>${esc(reunion?.textContent.trim().replace(/\s+/g,' ')||'Alumni Homecoming')}</h2><p>Reconnect with fellow DNSC graduates and explore association updates.</p>${sourceLink('https://dnsc.edu.ph/alumni-homecoming-2026/','Explore homecoming')}</div></div><div class="rq-picture-grid rq-alumni-services">${services.map((record,i)=>`<a href="${esc(record.url)}" target="_blank" rel="noopener"><img src="${esc(record.image)}" alt="${i===0?'Alumni ID information':'Alumni form information'}" loading="lazy"><span>${i===0?'Alumni ID':'Alumni form'} <b aria-hidden="true">↗</b></span></a>`).join('')}</div><div class="rq-picture-section-head"><span>Association updates</span><h2>Latest alumni stories</h2></div><div class="rq-picture-grid rq-picture-stories">${updates.map((record,i)=>pictureCard(record,i)).join('')}</div><div class="rq-alumni-follow">Follow the DNSC Alumni Association <a href="https://www.facebook.com/dnscalumniassociation" target="_blank" rel="noopener">on Facebook <span aria-hidden="true">↗</span></a></div>${pictureNote(item)}`;
    }else if(item.slug==='hostel'){
      title='DNSC Hostel';intro='Explore rooms, rates, features, and photos before your visit.';
      const section=(heading,until)=>{const h=[...source.querySelectorAll('h2')].find(x=>x.textContent.trim()===heading);if(!h)return '';const out=[];for(let n=h.nextElementSibling;n&&n.tagName!==until;n=n.nextElementSibling)out.push(n.outerHTML);return out.join('')};
      const roomRecords=records.slice(0,5).map(record=>{
        const heading=[...source.querySelectorAll('h3')].find(h=>h.textContent.trim()===record.title);
        const details=[];for(let node=heading?.nextElementSibling;node?.tagName==='P';node=node.nextElementSibling)details.push(node.textContent.trim());
        return {...record,description:details.join(' · ')};
      });const gallery=records.slice(5);
      const contact=section('Contact Us','H2');
      body=`${pictureHeading('Campus accommodation',title,intro,item.url)}<div class="rq-hostel-welcome"><div><span>Stay. Relax. Experience.</span><h2>Mabuhay ug Madayaw!</h2><p>${esc([...source.querySelectorAll('h2')].find(h=>h.textContent.trim()==='Mabuhay ug Madayaw!')?.nextElementSibling?.textContent.trim()||'Welcome to DNSC Hostel in Panabo City.')}</p><a class="rq-hostel-reserve" href="https://www.facebook.com/profile.php?id=61551033715921" target="_blank" rel="noopener">Reserve a Room <span aria-hidden="true">↗</span></a></div><img src="${esc(roomRecords[0]?.image||item.image)}" alt="DNSC Hostel room" loading="eager"></div><section class="rq-picture-info source-content"><div class="rq-picture-section-head"><span>What to expect</span><h2>Hostel features</h2></div>${section('Hostel Features','H2')}</section><div class="rq-picture-section-head"><span>Accommodation</span><h2>Rooms and rates</h2></div><div class="rq-picture-grid rq-picture-rooms">${roomRecords.map((record,i)=>pictureCard(record,i,'room')).join('')}</div><div class="rq-hostel-charges source-content"><h3>Other charges</h3>${(()=>{const h=[...source.querySelectorAll('h3')].find(x=>x.textContent.trim()==='Other Charges');const out=[];for(let n=h?.nextElementSibling;n&&n.tagName!=='H2';n=n.nextElementSibling)out.push(n.outerHTML);return out.join('')})()}</div><div class="rq-picture-section-head"><span>Inside the hostel</span><h2>Photo gallery</h2><p>Explore all ${gallery.length} published hostel photos.</p></div><div class="rq-hostel-gallery">${gallery.map((record,i)=>`<img src="${esc(record.image)}" alt="DNSC Hostel gallery photo ${i+1}" loading="lazy">`).join('')}</div><section class="rq-hostel-contact source-content"><span>Plan your stay</span><h2>Contact Us</h2>${contact}</section>${pictureNote(item)}`;
    }
    return layout('quick',`#/page/${item.slug}`,title,body,item.slug==='hostel'?records[0]?.image:item.image,intro);
  };
  const render = slug => {
    const item=find(slug); const kind=kindOf(slug); if(!item||!kind)return '';
    if(slug==='rep-center-directors')return renderDirectors(item);
    if(slug==='taklobo-tours')return renderTaklobo(item);
    if(['alumni','campus-life','dnli','gad','hostel','newsletter'].includes(slug))return renderPicturePage(item);
    const data=extract(item); const title=item.title==='TAKLOBO TOURS'?'Taklobo Tours':item.title;
    if(slug==='clientfeedback')data.intro='Tell DNSC about your experience using the official client satisfaction survey.';
    const directAction=slug==='clientfeedback'?`<div class="rq-service-card rq-feedback-card"><span>Share your feedback</span><h3>Help DNSC improve its services.</h3><p>Open the official client satisfaction survey in a new tab.</p>${sourceLink('https://docs.google.com/forms/d/e/1FAIpQLSct44Weo1ea8Zj0m7gxb-ByQ6YWoah8FCS9t7Rk6Ey4nodhXg/viewform','Open feedback form')}</div>`:'';
    const actionLinks=data.links.length?`<div class="rq-link-list"><div><span>Useful links</span><h3>Go straight to what you need.</h3></div>${data.links.map((link,i)=>`<a href="${esc(link.url)}" target="_blank" rel="noopener"><span>${String(i+1).padStart(2,'0')}</span><strong>${esc(link.label)}</strong><span aria-hidden="true">↗</span></a>`).join('')}</div>`:'';
    const shortcuts=data.headings.length>1?`<div class="rq-sections"><span>On this page</span><div>${data.headings.map((h,i)=>`<button type="button" data-rq-section="rq-section-${i+1}">${esc(h.textContent.trim())} <span aria-hidden="true">↘</span></button>`).join('')}</div></div>`:'';
    const body=`<div class="rq-heading rq-detail-heading"><span>${esc(names[kind])} <i></i> DNSC page</span><h2>${esc(title)}</h2><p>${esc(data.intro)}</p>${sourceLink(item.url,'View official page')}</div>${directAction}${shortcuts}${actionLinks}<article class="rq-content-flow source-content rq-slug-${esc(slug)} ${data.hasTables?'rq-has-tables':''}" aria-label="${esc(title)} content">${data.html}</article><div class="rq-source-note">Content snapshot from the DNSC website. For updates, ${sourceLink(item.url,'check the official page')}.</div>`;
    return layout(kind,`#/page/${slug}`,title,body,item.image,data.intro);
  };
  const renderSapnay = () => {
    const item=window.DNSC_SUPPLEMENTS.sapnay;
    return layout('quick','#/supplement/sapnay',item.title,`<div class="rq-heading rq-detail-heading"><span>Student & campus</span><h2>${esc(item.title)}</h2><p>${esc(item.intro)}</p>${sourceLink(item.source,'View official program')}</div><article class="rq-content-flow source-content rq-sapnay">${item.html}</article>`,null,item.intro);
  };
  document.addEventListener('click',event=>{
    const jump=event.target.closest('[data-rq-jump]');
    if(jump){event.preventDefault();document.getElementById(jump.dataset.rqJump)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});return;}
    const section=event.target.closest('[data-rq-section]');
    if(section){document.getElementById(section.dataset.rqSection)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}
  });
  window.DNSC_RDE_QUICK={kindOf,render,overview,special,renderSapnay};
})();
