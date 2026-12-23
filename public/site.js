const catalog={"models": {"tv-pto": ["TV-PTO100S", "TV-PTO150S", "TV-PTO150R", "TV-PTO200R", "TV-PTO250R"], "tv-ws": ["TV-WS420", "TV-WS600", "TV-WS800", "TV-WS1000"], "tv-dc": ["TV-DC215", "TV-DC216", "TV-DC218", "TV-DC2110", "TV-DC2113", "TV-DC2116"], "tv-mc": ["TV-MC50", "TV-MC100", "TV-MC100T", "TV-MC130", "TV-MCE"], "tv-ps": ["TV-PS1200", "TV-PS1400", "TV-PS1600", "TV-PST", "TV-HG"], "tv-sr": ["TV-DS800", "TV-DS1200", "TV-SR3000"], "tv-wc": ["TV-WC420", "TV-WC500", "TV-WC600", "TV-WC800", "TV-WC1000", "TV-WC1200"], "tv-bc": ["TV-BC150", "TV-BC200", "TV-BC250", "TV-BC300", "TV-BCT", "TV-BC450"], "tv-pc": ["TV-PC600 (Electric)", "TV-PC600 (Diesel)", "TV-PC1210 (Electric)", "TV-PC1210 (Diesel)"]}, "materials": {"tv-pto": ["Farm & Orchard Limbs", "Woodland Thinning", "Hedgerow Brush", "Estate Forestry Timber"], "tv-ws": ["Debarked Pine & Softwood Logs", "Timber Cants & Squares", "Sawmill Edgings & Offcuts", "Furniture Wood Scraps"], "tv-dc": ["Roundwood Logs", "Sawmill Slabs", "Forestry Residues", "Bamboo & Thinnings"], "tv-mc": ["Orchard Pruning Branches", "Vineyard & Tea Garden Brush", "Estate & Nursery Debris", "Greenhouse & Community Waste"], "tv-ps": ["Nailed Pallets", "Demolition Formwork", "Waste Timber", "Land Clearing Debris"], "tv-sr": ["1.2–2.4 m Tree Stumps", "Root Balls & Soil-Contaminated Wood", "Whole Pallets & Furniture", "Bulky Demolition Timber"], "tv-wc": ["Wood Chips (15–35 mm)", "Mill Offcuts & Slabs", "Branches & Trimmings", "Dry Timber Scraps"], "tv-bc": ["Arborist Brush & Limbs", "Municipal Canopy Prunings", "Oil Palm Fronds & Rubberwood", "Highway Slope Clearing"], "tv-pc": ["Debarked Roundwood", "Large Logs (up to 450 mm)", "Bamboo", "Mill Slabs"]}, "apps": {"tv-pto": ["/solutions/municipal-land-clearing/", "/solutions/bedding-dealer-distribution/"], "tv-ws": ["/solutions/bedding-dealer-distribution/"], "tv-dc": ["/solutions/biomass-power-pellet-plants/"], "tv-mc": ["/solutions/bedding-dealer-distribution/"], "tv-ps": ["/solutions/pallet-sawmill-recycling/"], "tv-sr": ["/solutions/pallet-sawmill-recycling/", "/solutions/municipal-land-clearing/"], "tv-wc": ["/solutions/biomass-power-pellet-plants/", "/solutions/pallet-sawmill-recycling/"], "tv-bc": ["/solutions/municipal-land-clearing/"], "tv-pc": ["/solutions/biomass-power-pellet-plants/"]}, "scenarios": {"tv-ps-case-01": ["Nailed wooden pallets & mixed shipping crates", "TV-PS1400"], "tv-ps-case-02": ["Demolition timber, mixed logs & clearing debris", null], "tv-ps-case-03": ["Construction formwork & bulky demolition wood", null], "tv-dc-case-01": ["Logs, sawmill slabs & forestry thinnings", "TV-DC218"], "tv-dc-case-02": ["Green branches, small trunks & plantation offcuts", "TV-DC216"], "tv-dc-case-03": ["Whole felled trees & heavy timber limbs", null], "tv-pc-case-01": ["Sawmill slabs, edgings & round timber", null], "tv-pc-case-02": ["Debarked roundwood logs up to 450 mm", null], "tv-pc-case-03": ["Debarked round timber & plantation logs", null], "tv-sr-case-01": ["1.2–2.4 m uprooted tree stumps & root balls", "TV-SR3000"], "tv-sr-case-02": ["Whole tree stumps, roots & entangled timber", null], "tv-sr-case-03": ["Nailed shipping crates, pallets & bulky furniture waste", "TV-DS1200"], "tv-bc-case-01": ["Tree limbs & roadside arborist brush up to 200 mm", "TV-BC200"], "tv-bc-case-02": ["Pruned canopy limbs & urban street-tree brush", "TV-BC200"], "tv-bc-case-03": ["Woodland brush, storm debris & slope timber", "TV-BCT"], "tv-wc-case-01": ["Mill offcuts, wooden battens & small branches", null], "tv-wc-case-02": ["Pre-chipped wood & dry lumber trim", null], "tv-wc-case-03": ["Wood chips & secondary hammer-mill feedstock", "TV-WC1200"], "tv-ws-case-01": ["Pine & softwood logs and mill cants", null], "tv-ws-case-02": ["Debarked timber cants & mill slabs up to 250 mm", "TV-WS1000"], "tv-ws-case-03": ["Dimensional timber offcuts & cants", null], "tv-pto-case-01": ["Farm hedgerow branches & thinned timber", null], "tv-pto-case-02": ["Felled orchard & woodland limbs up to 150 mm", "TV-PTO150R"], "tv-pto-case-03": ["Green leafy branches & hardwood limbs up to 200 mm", "TV-PTO200R"], "tv-mc-case-01": ["Orchard prunings & garden branches up to 120 mm", "TV-MC100T"], "tv-mc-case-02": ["Woodland edge branches & sapling trimmings", "TV-MC100"], "tv-mc-case-03": ["Fallen timber limbs & dry brush up to 120 mm", "TV-MC100"]}, "solutions": {"pallet-sawmill-recycling": "Nail-Embedded Pallet, Formwork & Sawmill Recycling", "biomass-power-pellet-plants": "Biomass Power & Wood Pellet Pre-Processing", "bedding-dealer-distribution": "Equine/Poultry Bedding & Dealer Container Wholesale", "municipal-land-clearing": "Municipal Tree Care, Forestry & Tropical Land Clearing"}, "drive": {"tv-pto": ["18–40 HP", "30–55 HP", "30–60 HP", "45–80 HP", "60–110 HP"], "tv-ws": ["7.5 kW Elec. / Small Diesel", "15–22 kW Elec. / Diesel opt.", "30–37 kW Elec. (Diesel opt.)", "55–75 kW Electric"], "tv-dc": ["30–37 kW Elec. (60–80 HP diesel opt.)", "55 kW Elec. (100–120 HP diesel opt.)", "90–110 kW Elec. (180–200 HP opt.)", "160–220 kW Stationary Electric", "220–315 kW Stationary Electric", "315–400 kW HV/LV Stationary Elec."], "tv-mc": ["196–212cc 7 HP Gas (Recoil)", "420cc 15 HP Gas (Electric + Recoil)", "420cc 15 HP Gas (Electric + Recoil)", "20–22 HP Twin Gas / Air-Cooled Diesel", "4–7.5 kW Electric (220V 1-Ph / 380V 3-Ph)"], "tv-ps": ["90–110 kW Elec. / 160–200 HP Diesel", "132–200 kW Elec. / 240–300 HP Diesel", "220–315 kW Elec. / 350–450 HP Diesel", "250–450 HP Diesel + Tracked Drive", "300–600+ HP Diesel / Heavy Elec."], "tv-sr": ["37–90 kW Dual Electric", "110–250 kW Dual Electric", "200–315 kW Elec. / 300–450 HP Diesel"], "tv-wc": ["7.5–11 kW Elec. / 15–20 HP Gas-Diesel", "11–15 kW Elec. / 22–28 HP Diesel", "18.5–30 kW Elec. / 32–40 HP Diesel", "37–45 kW Elec. / 60–75 HP Diesel", "55–75 kW Elec. / 100 HP Diesel", "90–160 kW Electric (Belt Infeed)"], "tv-bc": ["32–40 HP Diesel", "50–75 HP Diesel", "100–130 HP 4-Cyl. Diesel", "160–220 HP Diesel", "50–220 HP Diesel", "260–450 HP Diesel"], "tv-pc": ["30–75 kW Electric", "60–120 HP Diesel", "110–250 kW Electric", "High-HP Industrial Diesel"]}, "standards": {"tv-pto": ["540 RPM Tractor PTO Drive (No Electrical Supply Needed)", "Zero onboard combustion engine—completely bypasses EU Stage V and US EPA Tier 4 non-road diesel import hurdles and customs emission filings."], "tv-ws": ["380V / 50Hz (3-Phase) | 480V / 60Hz (3-Phase) | 220V / 60Hz", "Standard electric drives configured to 380V/50Hz, 480V/60Hz, or 220V/60Hz; diesel mobile configurations available for off-grid timber yards."], "tv-dc": ["380V / 50Hz (3-Phase) | 480V / 60Hz (3-Phase) | 220V / 60Hz", "Stationary electric drive standard across TV-DC215–2116 (400V/380V/480V); mobile diesel chassis available on TV-DC215, TV-DC216, and TV-DC218."], "tv-mc": ["220V Single-Phase & 380V 3-Phase (TV-MCE) | 12V Key-Start (TV-MC100/100T/130)", "EPA and Euro V compliant gasoline engines available for North American, European, and Australian hardware & farm-equipment importers."], "tv-ps": ["380V / 50Hz (3-Phase) | 480V / 60Hz (3-Phase) | 220V / 60Hz", "Available in stationary electric (zero local exhaust emissions) or heavy diesel (standard industrial or EPA Tier 4 / EU Stage V upon specification)."], "tv-sr": ["380V / 50Hz (3-Phase) | 480V / 60Hz (3-Phase) | 220V / 60Hz", "TV-DS800 and TV-DS1200 run on dual electric motors (zero local engine emissions); TV-SR3000 is available in 200–315 kW electric or 300–450 HP diesel mobile spec."], "tv-wc": ["380V / 50Hz (3-Phase) | 480V / 60Hz (3-Phase) | 220V / 60Hz", "Electric motors built to 380V/50Hz, 480V/60Hz, or 220V/60Hz; diesel mobile skids available on TV-WC420 through TV-WC1000 for off-grid yards."], "tv-bc": ["12V / 24V DC Engine Electrical System", "Available with cost-effective domestic diesel engines (for Southeast Asia, Latin America, Africa, Middle East) or optional EPA Tier 4 / EU Stage V compliant engines for North America and EU markets."], "tv-pc": ["380V / 50Hz (3-Phase) | 480V / 60Hz (3-Phase) | 220V / 60Hz", "Electric builds require zero engine emission certification; diesel yard builds available in standard export spec or EPA / EU Stage V upon request."]}};
'use strict';
const one=(q,node=document)=>node.querySelector(q), all=(q,node=document)=>Array.from(node.querySelectorAll(q));
const menu=one('#burger'), more=one('#more'), links=one('#links'), categories=one('#categories');
let menuOffset=0;
function show(button,v){if(button===menu&&v)menuOffset=scrollY;button.setAttribute('aria-expanded',String(v));if(button===menu){links.classList.toggle('open',v);button.ariaLabel=v?'Close navigation menu':'Open navigation menu';if(!v)show(more,false)}else categories.hidden=!v}
for(const button of [menu,more])button.onclick=()=>{show(button,button.getAttribute('aria-expanded')!=='true');if(button===menu&&links.classList.contains('open'))one('a',links).focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){let trigger=!categories.hidden?more:links.classList.contains('open')?menu:null;if(trigger){show(trigger,false);trigger.focus()}}});
for(const evt of ['click','focusin'])document.addEventListener(evt,e=>{if(!e.target.closest('.mast'))show(menu,false);else if(!e.target.closest('#categories,#more'))show(more,false)});
// Scrolling the content should reveal it. The menu itself can scroll independently.
addEventListener('scroll',()=>{
 if(!links.classList.contains('open')||Math.abs(scrollY-menuOffset)<48)return;
 const restore=links.contains(document.activeElement);show(menu,false);if(restore)menu.focus({preventScroll:true})
},{passive:true});
links.addEventListener('click',e=>{if(e.target.closest('a'))show(menu,false)});
for(const group of all('.switch')){
 const choices=all(':scope > .choices > button',group);
 const views=all('[data-slide]',group).filter(el=>el.closest('.switch')===group);
 function choose(i){choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));views.forEach((v,j)=>v.hidden=j!==i)}
 choices.forEach((btn,i)=>{btn.onclick=()=>choose(i);btn.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();const j=(i+(e.key==='ArrowRight'?1:-1)+choices.length)%choices.length;choose(j);choices[j].focus()}}});
}
for(const btn of all('[data-copy-text]'))btn.onclick=async()=>{try{await navigator.clipboard.writeText(btn.dataset.copyText);btn.textContent='Copied';setTimeout(()=>btn.textContent='Copy',2000)}catch{const range=document.createRange();range.selectNodeContents(one('a',btn.parentNode));const selection=getSelection();selection.removeAllRanges();selection.addRange(range)}};

// Only controlled catalog keys can travel between pages. Form values stay in the current document.
const page=document.body.dataset.page, params=new URLSearchParams(location.search), hash=location.hash.slice(1);
const known=k=>Object.hasOwn(catalog.models,k);
let key=page.split('/')[2];
if(!known(key))key=params.get('series')?.toLowerCase();
if(!known(key))key=null;
const valid=(items,index,fallback=0)=>/^\d+$/.test(index)&&index<items.length?Number(index):fallback;
let feed=key?valid(catalog.materials[key],params.get('feed')):0;
let model=key?valid(catalog.models[key],params.get('model'),-1):-1;
function rewrite(a,args){
 const url=new URL(a.href);
 for(const [k,v] of Object.entries(args)){if(v==null)url.searchParams.delete(k);else url.searchParams.set(k,v)}
 a.href=url.href;
}
function save(args){
 let u=new URL(location.href);
 for(const [k,v] of Object.entries(args)){if(v===null)u.searchParams.delete(k);else u.searchParams.set(k,v)}
 try{history.replaceState(null,'',u)}catch{}
}
function carry(){
 if(!key)return;
 for(const a of all('a[data-route]')){
  const path=a.dataset.route,q=new URL(a.href).searchParams;
  if(q.has('type')||q.has('role')&&q.get('role')==='dealer'&&key!=='tv-mc'&&!page.startsWith('/dealers'))continue;
  const peer=q.get('series');
  if(peer&&peer!==key)continue;
  if(path==='/contact/'||path==='/products/'+key+'/'||path==='/cases/'||catalog.apps[key].includes(path)){
   if(a.closest('.case-cell')&&a.closest('.case-cell').dataset.series!==key)continue;
   rewrite(a,{series:key,feed,model:model<0?null:model,...(path==='/cases/'?{filter:key}:{})});
  }
 }
}
if(one('#materialFilter')){
 const btns=all('[data-tier]'),select=one('#materialFilter');
 function filter(tier,value=''){
  const [machine,idx]=value.split(':');
  select.value=value;
  const previews=one('#rangePreview'),first=machine?[machine]:{all:['tv-dc','tv-ps'],'heavy-industrial':['tv-dc','tv-ps'],'commercial-municipal':['tv-bc','tv-pto'],'compact-farm':['tv-mc'],auxiliaries:[]}[tier];
  previews.hidden=!first.length;
  for(const anchor of all('.preview',previews)){
   anchor.hidden=!first.some(item=>anchor.classList.contains(item));
   rewrite(anchor,{feed:machine?idx:null});
  }
  btns.forEach(btn=>{let active=btn.dataset.tier===tier;btn.setAttribute('aria-pressed',String(active));if(btn.dataset.tier!=='all')document.getElementById(btn.dataset.tier).hidden=!active&&tier!=='all'});
  for(const el of all('[data-machine]')){
   el.hidden=Boolean(machine&&machine!==el.dataset.machine);
   for(const a of all('a[data-route]',el))rewrite(a,{feed:idx??null});
  }
 }
 btns.forEach(btn=>btn.onclick=()=>{if(location.hash)history.replaceState(null,'',location.href.split('#')[0]);filter(btn.dataset.tier);save({tier:btn.dataset.tier,material:null})});
 select.onchange=()=>{const [k]=select.value.split(':');let t=k?one('[data-machine="'+k+'"]').closest('section').id:'all';filter(t,select.value);save({tier:t,material:select.value})};
 const val=params.get('material');
 if(val&&Array.from(select.options).some(o=>o.value===val)){select.value=val;select.onchange()}
 else if(btns.some(b=>b.dataset.tier===params.get('tier')))filter(params.get('tier'));
 else filter('all');
 window.addEventListener('hashchange',()=>{if(document.getElementById(location.hash.slice(1))){filter('all');document.getElementById(location.hash.slice(1)).scrollIntoView()}});
}
if(one('#model0')){
 const matrix=one('#specifications table'),rows=all('tbody tr',matrix),labels=all('thead th',matrix),picks=[one('#model0'),one('#model1')],raw=one('#feed');
 raw.value=feed;picks[0].value=Math.max(0,model);
 picks[1].value=valid(rows,params.get('other'),model===1?0:1);
 function compare(changed=0,initial=false){
  if(picks[0].value===picks[1].value)picks[1-changed].value=(Number(picks[changed].value)+1)%rows.length;
  const indices=picks.map(x=>Number(x.value));
  if(!initial)model=indices[0];
  feed=Number(raw.value);
  if(!initial)save({model,other:indices[1],feed});
  for(const [i,row] of rows.entries())one('button',row).setAttribute('aria-pressed',String(model===i));
  const grid=one('#comparison');grid.replaceChildren();
  labels.forEach((h,i)=>{
   let row=document.createElement('div');row.append(h.cloneNode(true).textContent.trim());
   indices.forEach(idx=>{const span=document.createElement('span');span.textContent=rows[idx].cells[i].textContent.trim();row.append(span)});
   grid.append(row);
  });
  const actions=document.createElement('div');actions.append(document.createElement('span'));
  carry();
  indices.forEach(id=>{let a=one('.routeLinks a').cloneNode(true);rewrite(a,{model:id});a.textContent=catalog.models[key][id];a.setAttribute('aria-label',one('.routeLinks a').textContent+' · '+a.textContent);actions.append(a)});
  grid.append(actions);
 }
 picks.forEach((sel,i)=>sel.onchange=()=>compare(i));raw.onchange=()=>compare();
 rows.forEach((r,i)=>one('button',r).onclick=()=>{picks[0].value=i;compare();one('.picker').scrollIntoView({block:'start'});picks[0].focus({preventScroll:true})});
 compare(0,true);
}else if(!page.endsWith('/contact/'))carry();
if(one('#casesLibraryGrid')){
 const buttons=all('[data-filter-series]'),items=all('.case-cell');
 function filter(k){
  if(!buttons.some(b=>b.dataset.filterSeries===k))k='all';
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filterSeries===k)));
  items.forEach(c=>c.hidden=k!=='all'&&c.dataset.series!==k);
  for(const group of all('.division'))group.hidden=!one('.case-cell:not([hidden])',group);
  one('#casesFilterCount').textContent=items.filter(c=>!c.hidden).length+' / '+items.length;
 }
 buttons.forEach(btn=>btn.onclick=()=>{filter(btn.dataset.filterSeries);save({filter:btn.dataset.filterSeries});if(location.hash)history.replaceState(null,'',location.href.split('#')[0])});
 function deepCase(){
  const el=document.getElementById(location.hash.slice(1));
  if(el?.matches('.case-cell')){filter(el.dataset.series);one('details',el).open=true;el.scrollIntoView()}
 }
 filter(params.get('filter'));deepCase();addEventListener('hashchange',deepCase);
}
if(one('[data-guide-filters]')){
 const buttons=all('[data-category]'),guides=all('[data-guide-category]');
 function category(button){
  const name=button.dataset.category;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(button===b)));
  guides.forEach(g=>g.hidden=!!name&&g.dataset.guideCategory!==name);
  one('[data-guide-count]').textContent=guides.filter(g=>!g.hidden).length;
  save({category:buttons.indexOf(button)});
 }
 buttons.forEach(b=>b.onclick=()=>category(b));category(buttons[valid(buttons,params.get('category'))]);
}
if(one('form')){
 const form=one('form'),field=name=>form.elements.namedItem(name),review=one('.rfq-fallback-bar'),choice=field('series');
 const selectedCase=params.get('case'),pack=params.get('pack'),solution=params.get('solution');
 function setModels(){
  const k=choice.value.toLowerCase(),target=field('model');
  target.replaceChildren(new Option('Not Sure — Recommend Model',''));
  if(known(k))catalog.models[k].forEach(m=>target.add(new Option(m,m)));
  target.disabled=!known(k)
 }
 if(params.get('type')==='parts')choice.value='Spare Parts & Wear Parts';
 else if(params.get('series')==='auxiliaries')choice.value='Auxiliaries / Full Line';
 else if(key)choice.value=key.toUpperCase();
 if(params.get('role')==='dealer'||key==='tv-mc')field('role').value='Equipment Dealer / Importer';
 setModels();
 if(key&&model!==-1)field('model').value=catalog.models[key][model];
 if(key&&params.has('feed'))field('material').value=catalog.materials[key][feed];
 if(selectedCase?.startsWith(key+'-')&&Object.hasOwn(catalog.scenarios,selectedCase)){
  const [material,match]=catalog.scenarios[selectedCase];
  if(match&&model<0)field('model').value=match;
  if(!field('material').value)field('material').value=material;

 }
 if(['20GP','40HQ'].includes(pack))field('notes').value=pack;
 if(solution&&Object.hasOwn(catalog.solutions,solution))field('notes').value=catalog.solutions[solution];
 if(/^AUX-0[1-7]$/.test(params.get('aux')))field('notes').value=params.get('aux');
 if(known(params.get('unit')))field('notes').value=params.get('unit').toUpperCase();
 const reset=()=>{review.hidden=true;one('#sheet').replaceChildren();one('[data-rfq-mailto]').removeAttribute('href');one('[data-rfq-whatsapp]').removeAttribute('href')};
 const preset=field('material').value;
 const art=one('.contactArt img'),generic=art.src,root=new URL('images/',document.currentScript.src),apiEndpoint=new URL('api/inquiry.php',document.currentScript.src).href;
 const genericLabel=art.alt;
 function powerConfig(){
  const k=choice.value.toLowerCase(),power=field('power'),info=one('#powerConfig');
  const index=known(k)?catalog.models[k].indexOf(field('model').value):-1;
  art.src=known(k)?new URL('products/'+k+'/'+k+'-cutout.webp',root).href:generic;
  art.alt=known(k)?k.toUpperCase():genericLabel;
  art.classList.toggle('machine',known(k));
  const spec=known(k)?catalog.drive[k]:[],rating=index<0?spec.join(' '):spec[index];
  info.replaceChildren();info.hidden=!known(k);
  if(known(k)){
   const [standard,emissions]=catalog.standards[k];
   const notes=[index<0?standard:rating];
   if(k!=='tv-pto'&&(index<0||k==='tv-bc'||k==='tv-ps'||k==='tv-dc'||k==='tv-mc'&&/Gas/.test(rating)))notes.push(emissions);
   for(const value of notes){const p=document.createElement('p');p.textContent=value;info.append(p)}
   info.append(one('#powerGuide a').cloneNode(true))
  }
  for(const option of power.options){
   const v=option.value;
   let allowed=!rating||!v;
   if(v==='Tractor PTO')allowed||=k==='tv-pto';
   if(v==='Gasoline')allowed||=/Gas/.test(rating);
   if(v.startsWith('Diesel'))allowed||=/diesel/i.test(rating)||k==='tv-dc'&&index===2;
   if(v.endsWith('Electric'))allowed||=/kW|Elec\./.test(rating)&&!(k==='tv-mc'&&v.startsWith('480'));
   option.disabled=option.hidden=!allowed;
  }
  if(power.selectedOptions[0]?.disabled)power.value='';
 }
 choice.onchange=()=>{setModels();if(field('material').value===preset)field('material').value='';if(solution&&field('notes').value===catalog.solutions[solution])field('notes').value='';powerConfig()};
 field('model').onchange=powerConfig;
 powerConfig();
 form.addEventListener('input',reset);
 form.addEventListener('change',reset);
 one('#edit').onclick=()=>{reset();choice.focus()};
 form.onsubmit=async e=>{
  e.preventDefault();reset();
  const docLang=(document.documentElement.lang||'en').toLowerCase().slice(0,2);
  const ui={
   en:{sending:'Submitting your specification to our export desk...',offline:'Offline preview mode: click Send via WhatsApp or Send via Email below to transmit your specification sheet.',sent:'Inquiry submitted to TIMBERVIK Export Desk. Reference ID: ',fallback:'Direct server dispatch is temporarily unavailable. Your specification sheet is ready below — click Send via WhatsApp or Send via Email to dispatch immediately.',btn:'Engineering Specification Sheet',btnBusy:'Submitting...'},
   de:{sending:'Ihre Spezifikation wird an das Export-Ingenieurteam übermittelt...',offline:'Offline-Vorschaumodus: Klicken Sie unten auf „Per WhatsApp senden“ oder „Per E-Mail senden“.',sent:'Anfrage im TIMBERVIK-Werk registriert. Referenznummer: ',fallback:'Direktübermittlung derzeit nicht erreichbar. Ihr Spezifikationsblatt steht unten für den Versand per WhatsApp oder E-Mail bereit.',btn:'Spezifikationsblatt erstellen',btnBusy:'Wird gesendet...'},
   ru:{sending:'Отправляем спецификацию в экспортный отдел завода...',offline:'Режим офлайн-просмотра: нажмите «Отправить в WhatsApp» или «Отправить по E-Mail» ниже.',sent:'Запрос зарегистрирован на заводе TIMBERVIK. Номер обращения: ',fallback:'Прямая отправка на сервер временно недоступна. Лист спецификации готов ниже для отправки через WhatsApp или E-Mail.',btn:'Сформировать лист спецификации',btnBusy:'Отправка...'}
  }[docLang]||{sending:'Submitting...',offline:'Offline mode.',sent:'Inquiry submitted. Reference ID: ',fallback:'Direct server dispatch unavailable. Use WhatsApp or Email below.',btn:'Submit',btnBusy:'Submitting...'};
  const statusEl=one('[data-rfq-status]',form), submitBtn=one('button[type=submit]',form), modeNote=one('#tyModeNote',form);
  let lines=[];
  const payload={lang:docLang,page:page||location.pathname};
  for(const control of all('input,select,textarea',form)){
   if(control.disabled)continue;
   const val=control.value.trim();
   if(control.name)payload[control.name]=val;
   if(!val||control.name==='website')continue;
   const label=(control.labels&&control.labels[0]?control.labels[0].textContent:control.name).replace(' *','').trim();
   const term=document.createElement('dt'),value=document.createElement('dd');
   term.textContent=label;value.textContent=val;one('#sheet').append(term,value);
   lines.push(label+': '+val);
  }
  const body=encodeURIComponent(lines.join('\n'));
  one('[data-rfq-mailto]').href='mailto:'+form.dataset.email+'?subject=TIMBERVIK%20Engineering%20RFQ&body='+body;
  one('[data-rfq-whatsapp]').href='https://wa.me/'+form.dataset.whatsappDigits+'?text='+body;
  const finish=(msg,isOk,receiptId)=>{
   if(statusEl){statusEl.textContent=msg;statusEl.classList.toggle('is-success',Boolean(isOk));statusEl.classList.toggle('is-fallback',!isOk)}
   if(modeNote&&receiptId){modeNote.textContent=msg}
   review.hidden=false;review.focus();review.scrollIntoView({block:'start'});
  };
  if(location.protocol!=='http:'&&location.protocol!=='https:'){
   finish(ui.offline,false,null);
   return;
  }
  if(submitBtn){submitBtn.disabled=true;submitBtn.textContent=ui.btnBusy}
  if(statusEl){statusEl.textContent=ui.sending;statusEl.classList.remove('is-success','is-fallback')}
  try{
   const res=await fetch(apiEndpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)});
   let data=null;
   try{data=await res.json()}catch{}
   if(res.ok&&data&&data.ok){
    const msg=ui.sent+(data.id||'OK')+(data.message?' — '+data.message:'');
    if(typeof window.tvTrack==='function'){
     window.tvTrack('form_submit',{form_id:'contactRfqForm',page_lang:docLang,series:payload.series||'unspecified',delivery:'api'});
     window.tvTrack('generate_lead',{form_id:'contactRfqForm',page_lang:docLang,series:payload.series||'unspecified',method:'inquiry_php'});
    }
    finish(msg,true,data.id);
   }else if((res.status===422||res.status===429)&&data&&data.message){
    if(statusEl){statusEl.textContent=data.message;statusEl.classList.add('is-fallback')}
   }else{
    finish((data&&data.message?data.message+' ':'')+ui.fallback,false,null);
   }
  }catch{
   finish(ui.fallback,false,null);
  }finally{
   if(submitBtn){submitBtn.disabled=false;submitBtn.textContent=ui.btn}
  }
 };
 one('button[type=submit]',form).disabled=false;
 addEventListener('pagehide',()=>{form.reset();reset()});
}
// Zero-PII conversion event delegation (gated inside window.tvTrack on production host)
document.addEventListener('click',e=>{
 const link=e.target&&e.target.closest?e.target.closest('a[href]'):null;
 if(!link||typeof window.tvTrack!=='function')return;
 const href=link.getAttribute('href')||'';
 const docLang=(document.documentElement.lang||'en').toLowerCase().slice(0,2);
 const area=link.closest('footer')?'footer':link.closest('header')?'header':link.closest('.rfq-fallback-bar')?'rfq_fallback':'body';
 if(/wa\.me\//i.test(href)){
  window.tvTrack('whatsapp_click',{page_path:page||location.pathname,page_lang:docLang,link_area:area});
 }else if(/^mailto:/i.test(href)){
  window.tvTrack('email_inquiry_click',{page_path:page||location.pathname,page_lang:docLang,link_area:area});
 }else if(/^tel:/i.test(href)){
  window.tvTrack('phone_click',{page_path:page||location.pathname,page_lang:docLang,link_area:area});
 }else if(/\.pdf(?:$|[?#])/i.test(href)||link.hasAttribute('download')){
  const file=href.split('/').pop().split('?')[0]||'catalog.pdf';
  window.tvTrack('catalogue_download',{page_path:page||location.pathname,page_lang:docLang,file_name:file,link_area:area});
 }
});
// Two separate camera rigs, both rendering the complete closed TV-DC line.
// Relative media URL follows the script, including offline file navigation.
if(one('.opening')){
 const base=new URL('process/',document.currentScript.src);
 const reduced=matchMedia('(prefers-reduced-motion:reduce)'), portrait=matchMedia('(max-width:700px)');
 const dialog=one('#zoom'),mill=one('.opening'),pack=one('.viewer');
 const icons={
  Play:'<path d="M6 4v16l14-8Z"/>',
  Pause:'<path d="M5 4h5v16H5zm9 0h5v16h-5z"/>',
  Replay:'<path fill="none" stroke="currentColor" stroke-width="2" d="M3 10a9 9 0 1 1 1.6 7M3 4v6h6"/>'
 };
 function player(root){
  const v=one('video',root),play=one('.play',root),replay=one('.restart',root);
  let ready=false,requested=false,visible=true,blocked=false;
  function draw(b,action){b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[action]+'</svg>';b.setAttribute('aria-label',action)}
  function update(){
   if(!visible||document.hidden||!requested||blocked)v.pause();
   else v.play().catch(()=>{if(v.paused)draw(play,'Play')})
  }
  function load(view,start){
   v.classList.remove('ready');requested=start;
   ready=true;v.muted=true;
   play.hidden=replay.hidden=false;
   draw(play,'Play');draw(replay,'Replay');
   v.src=new URL(view+'.mp4',base).href;
   if(root!==mill){one('img',root).src=new URL(view+'.jpg',base).href}
   update()
  }
  v.onplaying=()=>{v.classList.add('ready');draw(play,'Pause')};
  v.onpause=()=>draw(play,'Play');
  v.onerror=()=>{v.classList.remove('ready');play.hidden=replay.hidden=true;ready=false};
  play.onclick=()=>{requested=v.paused;update()};
  replay.onclick=()=>{if(ready)v.currentTime=0;requested=true;update()};
  document.addEventListener('visibilitychange',update);
  reduced.addEventListener('change',()=>{if(reduced.matches){requested=false;update()}});
  if(root===mill)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;update()}).observe(mill);
  return {load,block(value){blocked=value;update()},stop(){requested=false;update()},get active(){return requested}};
 }
 const line=player(mill),zoom=player(pack);
 line.load(portrait.matches?'N':'M',!reduced.matches&&!navigator.connection?.saveData);
 portrait.addEventListener('change',()=>line.load(portrait.matches?'N':'M',line.active));
 let opener;
 for(const point of all('.focusPoint')){
  point.hidden=false;
  point.onclick=()=>{
   opener=point;line.block(true);let label=point.textContent.slice(1);
   one('strong',pack).textContent=label;one('img',pack).alt=label;one('video',pack).ariaLabel=label;
   dialog.setAttribute('aria-label',label);
   dialog.showModal();zoom.load(point.dataset.shot,!reduced.matches);
  }
 }
 function closeZoom(){
  if(!dialog.open||dialog.classList.contains('closingLens'))return;
  if(reduced.matches||!dialog.getAnimations){dialog.close();return}
  dialog.classList.add('closingLens');
  const leave=dialog.getAnimations().find(a=>a.animationName==='leaveLens');
  const finish=()=>{dialog.close();dialog.classList.remove('closingLens')};
  if(leave)leave.finished.then(finish,finish);else finish()
 }
 one('.closer').onclick=closeZoom;
 dialog.addEventListener('cancel',e=>{e.preventDefault();closeZoom()});
 dialog.addEventListener('click',e=>{if(e.target===dialog)closeZoom()});
 dialog.addEventListener('close',()=>{zoom.stop();line.block(false);opener?.focus({preventScroll:true})});
}
for(const photo of all('.case-photo')){
 const row=photo.closest('.case-cell'),detail=one('details',row),trigger=one('summary',row);
 photo.onclick=()=>{detail.open=!detail.open;trigger.focus({preventScroll:true});if(detail.open)trigger.scrollIntoView({block:'nearest'})};
}
