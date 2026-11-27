/* Curated routes make the full DNSC page collection easier to navigate. */
(() => {
  const records=window.DNSC_CONTENT;
  const safe=value=>String(value||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const page=slug=>records.pages.find(item=>item.slug===slug);
  const tile=(slug,label)=>{const item=page(slug);if(!item)return '';return '<a class="hub-tile" href="#/page/'+slug+'">'+(item.image?'<img src="'+safe(item.image)+'" alt="" loading="lazy">':'<span class="hub-tile-mark" aria-hidden="true">DNSC</span>')+'<span><small>Explore DNSC</small><strong>'+safe(label||item.title)+'</strong><span>Open page ↗</span></span></a>'};
  const hubHeader=(label,title,intro,image)=>'<section class="hub-hero"><div class="wide-wrap hub-hero-inner"><div><p class="hub-eyebrow">'+safe(label)+'</p><h1>'+safe(title)+'</h1><p>'+safe(intro)+'</p></div><img src="'+safe(image)+'" alt="" loading="eager"></div></section>';
  window.DNSC_HUBS={
    '/campuses':()=>[
      hubHeader('Our campuses','Rooted here. Reaching farther.','Explore the DNSC main campus and its wider communities across Davao del Norte and the Island Garden City of Samal.','https://dnsc.edu.ph/wp-content/uploads/2025/05/PIO00278.jpg'),
      '<section class="hub-section"><div class="wide-wrap"><div class="hub-heading"><span>Visit & connect</span><h2>Find a campus</h2></div><div class="hub-grid">'+
      '<a class="hub-tile" href="#/page/dnsc-map"><img src="https://dnsc.edu.ph/wp-content/uploads/2025/05/PIO00278.jpg" alt="" loading="lazy"><span><small>Panabo City</small><strong>DNSC Main Campus</strong><span>View campus map ↗</span></span></a>'+
      '<a class="hub-tile" href="https://www.facebook.com/dnsc.agroforestry" target="_blank" rel="noopener"><img src="https://dnsc.edu.ph/wp-content/uploads/2025/05/Instagram-Facebook-Ads-last-chance-1080x1080px-2.jpg" alt="" loading="lazy"><span><small>Talaingod</small><strong>DJAL Campus</strong><span>Official campus page ↗</span></span></a>'+
      '<a class="hub-tile" href="https://www.facebook.com/dnsc.igacos" target="_blank" rel="noopener"><img src="https://dnsc.edu.ph/wp-content/uploads/2025/05/Instagram-Facebook-Ads-last-chance-1080x1080px-1.jpg" alt="" loading="lazy"><span><small>Island Garden City of Samal</small><strong>IGaCoS Campus</strong><span>Official campus page ↗</span></span></a>'+
      '<a class="hub-tile" href="https://www.facebook.com/profile.php?id=61571457346371" target="_blank" rel="noopener"><img src="https://dnsc.edu.ph/wp-content/uploads/2025/05/November-20-2023DNSC-Carmens-inauguration.jpg" alt="" loading="lazy"><span><small>Carmen</small><strong>DNSC Carmen Campus</strong><span>Official campus page ↗</span></span></a>'+
      tile('dnli','Davao del Norte Learning Institute')+tile('program-offering-by-campus','Programs by campus')+
      '</div></div></section>'
    ].join(''),
    '/research':()=>[
      hubHeader('Research · Development · Extension','Knowledge in action.','Explore DNSC research, publications, partnerships, sustainability work, and community projects.','https://dnsc.edu.ph/wp-content/uploads/2025/07/awarding-photo.jpg'),
      '<section class="hub-section"><div class="wide-wrap"><div class="hub-heading"><span>01 / Research</span><h2>Explore the work</h2></div><div class="hub-grid">'+
      tile('research-publications','Research publications')+tile('research-ethics','Research ethics')+tile('book-of-abstract','Book of abstracts')+tile('mindanaoreview','Mindanao Review')+tile('mindanaoaffairs','Mindanao Affairs')+tile('natural-science-laboratory','Natural Science Laboratory')+
      '</div></div></section>',
      '<section class="hub-section hub-section-tint"><div class="wide-wrap"><div class="hub-heading"><span>02 / Beyond campus</span><h2>Partnerships & community</h2></div><div class="hub-grid">'+
      tile('taklobo-tours','Taklobo Tours')+tile('rep-center-activities-projects','REP Center projects')+tile('linkages','Linkages')+tile('international-linkages','International linkages')+tile('sustainability','Sustainability')+tile('gad','Gender and Development')+
      '</div></div></section>'
    ].join(''),
    '/governance':()=>[
      hubHeader('Public service','Transparency & governance.','Find official reports, service standards, procurement information, policies, and the people who lead DNSC.','https://dnsc.edu.ph/wp-content/uploads/2025/05/PIO00278.jpg'),
      '<section class="hub-section"><div class="wide-wrap"><div class="hub-heading"><span>01 / Accountability</span><h2>Information for the public</h2></div><div class="hub-grid">'+
      tile('transparency-seal-2','Transparency Seal')+tile('citizens-charter-3','Citizen’s Charter')+tile('annual-reports','Annual reports')+tile('quality-policy','Quality policy')+tile('privacy-statement','Privacy statement')+tile('enrolment-data-summary','Enrolment data')+
      '</div></div></section>',
      '<section class="hub-section hub-section-tint"><div class="wide-wrap"><div class="hub-heading"><span>02 / The institution</span><h2>Leadership & operations</h2></div><div class="hub-grid">'+
      tile('college-management-team','College management team')+tile('organizational-chart','Organizational chart')+tile('college-directory','College directory')+tile('procurement-monitoring-reports','Procurement reports')+tile('bid-opportunities','Bid opportunities')+tile('bot-implementation-order','BOT implementation orders')+
      '</div><p class="hub-foi"><a href="https://www.foi.gov.ph/agencies/ddnsc/" target="_blank" rel="noopener">Freedom of Information requests ↗</a></p></div></section>'
    ].join('')
  };
})();
