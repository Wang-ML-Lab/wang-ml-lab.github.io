'use strict';
const $ = s=>document.querySelector(s);
const repo='https://github.com/Wang-ML-Lab/sae-plus-plus';
const icons={
  tree:'<rect x="9" y="2.5" width="6" height="6" rx="1.3"/><rect x="2" y="15.5" width="6" height="6" rx="1.3"/><rect x="16" y="15.5" width="6" height="6" rx="1.3"/><path d="M12 9v3M5 15v-3h14v3"/>',
  sliders:'<path d="M4 7h7m4 0h5M4 17h3m4 0h9"/><circle cx="13" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>',
  layers:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  paper:'<path d="M14 2H6a2 2 0 0 0-2 2v16q0 2 2 2h12q2 0 2-2V8zM14 2v6h6M8 12h8m-8 4h6"/>',
  github:'<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.55v-2.17c-3.21.7-3.89-1.37-3.89-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.04 1.77 2.72 1.26 3.38.96.11-.74.41-1.26.74-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.3-.51-1.47.11-3.06 0 0 .97-.31 3.17 1.19a11 11 0 0 1 5.78 0c2.2-1.5 3.17-1.19 3.17-1.19.62 1.59.23 2.76.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.7.42.36.79 1.06.79 2.14v3.19c0 .31.21.66.8.55A11.5 11.5 0 0 0 12 .8Z"/>',
  expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  bulb:'<path d="M9 17c0-3-4-3.5-4-8a7 7 0 1 1 14 0c0 4.5-4 5-4 8zM10 21h4m-2-4v-5l-2-2m2 2 2-2"/>',
  quote:'<path d="M3 13V8q0-2 2-2h5v7q0 5-6 6l-1-2q4-1 4-4zM14 13V8q0-2 2-2h5v7q0 5-6 6l-1-2q4-1 4-4z"/>',
  x:'<path d="m6 6 12 12M6 18 18 6"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v13h2"/>',
  car:'<path d="M4 10 6 5q.4-1 2-1h8q1.5 0 2 1l2 5m-16 0h16q2 1 2 3v5H2v-5q0-2 2-3ZM4 18v2h2v-2m12 0v2h2v-2M5 14h2m10 0h2M2 8l2 2m18-2-2 2"/>',
  table:'<path d="M2 5h20v4H2zM4 9v11h2l1-11m10 0 1 11h2V9M7 12h10"/>',
  rotor:'<circle cx="12" cy="12" r="2"/>'+[0,90,180,270].map(a=>'<path transform="rotate('+a+' 12 12)" d="M10 12C4 10 6 2 13 2q4 0 2 3l-3 5"/>').join(''),
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.2"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
  zoom:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5M7.5 10.5h6m-3-3v6"/>'
};
function icon(name){return '<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'}
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));
// Draw the mesh once per resize. It is decorative and encodes no measurements.
function mesh(){
  const c=$('canvas'),w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio,2);
  if(!w)return;
  c.width=w*d;c.height=h*d;
  const ctx=c.getContext('2d');ctx.scale(d,d);
  for(let j=0;j<=33;j++)for(let i=0;i<110;i++){
    const t=i/109,v=j/33,s=(v-.5);
    const x=t*w+s*40+Math.sin(t*8+v*3)*15;
    const y=h*(.51+.19*Math.sin(t*8.9+v*3-.8)+.14*Math.cos(t*6.5-v*2.8)+s*(.32+.17*Math.sin(10*t+1)));
    const alpha=Math.min(1,Math.max(0,(t-.04)*3.6))*Math.min(1,(1-t)*5)*(.32+.53*v);
    ctx.fillStyle='hsla('+(204+29*t+4*v)+',94%,57%,'+alpha+')';
    ctx.beginPath();ctx.arc(x,y,.88+.46*v,0,2*Math.PI);ctx.fill();
  }
}
new ResizeObserver(mesh).observe($('canvas'));
const wheel=x=>'<circle cx="'+x+'" cy="37" r="6" fill="white"/><circle cx="'+x+'" cy="37" r="1.45" fill="currentColor"/>';
const spin=(count,shape)=>Array.from({length:count},(_,i)=>'<g transform="rotate('+i*360/count+' 36 24)">'+shape+'</g>').join('');
function art(type){
  const pieces={
    car:'<path fill="var(--wash)" d="M11 20 17 7q1-2 5-2h28q4 0 5 2l6 13 5 7v12H6V27z"/><path fill="white" d="m15 20 5-11h32l5 11Z"/><path d="M11 20h50M6 33h60M13 26h8m30 0h8m-30 2h14M8 39v5h9v-5m38 0v5h9v-5M11 20l-7-4h6m51 4 7-4h-6"/>',
    truck:'<path fill="var(--wash)" d="M4 7h40v29H4zM44 16h13l10 12v8H44z"/><path d="M4 31h39m7-14v10h16M4 37h64M10 13h20"/>'+wheel(17)+wheel(55),
    jeep:'<path fill="var(--wash)" d="M8 9h36l8 13 12 2 3 12H7V11z"/><path fill="white" d="M12 13h12v9H12zm17 0h13l6 9H29z"/><path d="M26 9v27m25-14v6M3 15v15h4M31 26h4m22 2h7M6 36h63"/>'+wheel(17)+wheel(55),
    rotor:spin(5,'<path fill="var(--wash)" d="M36 24Q20 7 35 3Q45 0 42 6Z"/>')+'<circle cx="36" cy="24" r="4" fill="white"/>',
    pin:spin(4,'<path fill="var(--wash)" d="M36 24q-14-6-15-15l18-4-7 11z"/><path d="M21 9l11 7"/>')+'<circle cx="36" cy="24" r="3" fill="white"/>',
    water:'<circle cx="36" cy="24" r="18" fill="var(--wash)"/>'+spin(10,'<path d="M36 24V3l5 1"/>')+'<circle cx="36" cy="24" r="4" fill="white"/><path d="M12 44h48"/>',
    table:'<path fill="var(--wash)" d="M4 17 23 6l45 6-19 13z"/><path d="M4 17v5l45 8 19-13v-5M49 25v5m-42-7v16h4V24m35 6v15h4V30m10-7v13h4V20M22 26v5h4v-4"/>',
    mixed:'<rect x="8" y="10" width="22" height="22" rx="3" fill="var(--wash)"/><circle cx="50" cy="18" r="12"/><path fill="white" d="M34 19 48 41H20Z"/>',
    fan:spin(3,'<path fill="var(--wash)" d="M36 24Q17 7 35 3Q45 0 42 10Z"/>')+'<circle cx="36" cy="24" r="21"/><circle cx="36" cy="24" r="3"/>',
    unit:'<rect x="16" y="5" width="40" height="38" rx="5"/><path d="M16 30l12-13 12 14 7-7 9 9"/><circle cx="44" cy="15" r="3"/>'
  };
  return '<svg class="art" aria-hidden="true" viewBox="0 0 72 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">'+pieces[type]+'</svg>';
}
// Hierarchies transcribed from the repository's concept and steering figures.
// A row stores the original label, unit ID, icon, and image descriptions in figure order.
const groups=[
  {label:'Vehicle',icon:'car',sae:['Vehicle',7371,'car',[
    ['Truck',12518,'truck',['Blue truck near palm trees','Truck on a canyon road','Box truck in a city','White truck by trees','Refuse truck']],
    ['Jeep',13022,'jeep',['Parked off-road vehicles','Off-road vehicle in mud','Yellow off-road vehicle','Vehicle on a wooded trail','Vintage open-top vehicle']]]],
    msae:['Incoherent',807,'mixed',[
    ['Truck',9252,'truck',['Green truck on grass','Orange vehicle at night','Green utility vehicle','Vehicle on a wooded trail','Ambulance']],
    ['Mixed concepts',18047,'mixed',['Two musicians','Snowplow','Web page','Coral','Leopard']]]],
    insight:'Trucks and jeeps activate different Level 1 units. SAE++ groups both under the same Level 2 concept, <b>Vehicle</b>.',
    comparison:'SAE++ groups trucks with jeeps. The matched MSAE group pairs trucks with a unit that also responds to musicians, coral and a leopard.'},
  {label:'Rotating structures',icon:'rotor',sae:['Rotating structures',7423,'rotor',[
    ['Pinwheels',1879,'pin',['Rainbow pinwheel','Blue pinwheel','Paper pinwheel','Small silver and blue pinwheels','Floral pinwheel']],
    ['Waterwheels',12436,'water',['Red waterwheel in snow','Red waterwheel','Black waterwheel','Blue waterwheel','Orange wheel hub']]]],
    msae:['Incoherent',4880,'mixed',[
    ['Fan',3451,'fan',['Brass fan','Silver fan','Desk fan','Black fan','Turquoise fan']],
    ['Mixed concepts',11347,'mixed',['Long-legged arachnid','Dog','Spider','Colorful chairs','Teddy bear']]]],
    insight:'Pinwheels and waterwheels differ in size and purpose. Their shared rotating structure connects them at Level 2.',
    comparison:'SAE++ links two kinds of wheels. The matched MSAE group combines a fan unit with a unit that responds to unrelated objects and animals.'},
  {label:'Table',icon:'table',sae:['Table',26,'table',[
    ['Table',6939,'table',['Tables and chairs','People around a dark table','Picnic benches','Teddy bears at a table']],
    ['Table',7963,'table',['Keyboard on a desk','Man using a laptop','Person with a meal','Food spread on a table']]]],
    msae:['Matched group',3044,'unit',[
    ['Unit',5836,'unit',['Tables and chairs','Table setting','Teddy bears at a table','Cutlery on a table']],
    ['Unit',7961,'unit',['Wooden room','Interior with chairs','Bathroom interior','Room with a bed']]]],
    insight:'Two distinct units respond to tables in different settings. In the steering experiment, SAE++ adjusts both units together.',
    comparison:'SAE++ groups two table units. The matched MSAE group includes a second unit that also responds to room interiors.'}
];
const state={group:0,compare:false,action:0,method:0};
const outlet=$('#content');
const modal=$('dialog');
function openDialog(title,body){
  $('#modalTitle').textContent=title;$('#modalBody').innerHTML=body;
  if(!modal.open)modal.showModal();
}
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal){
  const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close();
}};
const node=(n,cls)=>`<div class="node ${cls}">${art(n[2])}<strong>${n[0]}</strong><code>#${n[1]}</code></div>`;
const photos=(row,m)=>`<div class="photos" style="--count:${row[3].length}">${row[3].map((alt,i)=>`<button class="photo" data-view="${m}:${row[1]}:${i}" aria-label="Enlarge ${alt}, unit ${row[1]}"><img src="img/${row[1]}-${i}.png" alt="${alt}">${icon('zoom')}</button>`).join('')}</div>`;
function graph(m){
  const group=groups[state.group][m],base=m==='msae';
  return `<section class="graph ${m}" aria-label="${base?'Matryoshka SAE':'SAE++'} hierarchy">
    ${state.compare?`<div class="compareTitle"><h2>${base?'Matryoshka SAE':'SAE++'}</h2><span>Level 2</span><b>${group[0]}</b><code>#${group[1]}</code></div>`:''}
    <div class="board">
      <div class="heading parentHead"><span>Level 2</span> Parent concept</div>
      <div class="heading childHead"><span>Level 1</span> ${state.compare?'Units':'Fine-grained concepts'}</div>
      <div class="heading imageHead">Top activating images <button class="help" data-help="images" aria-label="About top activating images">${icon('info')}</button><small>${icon('expand')} Click to enlarge</small></div>
      ${node(group,'parent')}
      <div class="fork"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50 C55 50 40 0 100 0M0 50 C55 50 40 100 100 100"/></svg><i></i><i></i><i></i></div>
      ${group[3].map((r,i)=>`<div class="row r${i}">${node(r,'child')}<div class="stem"></div>${photos(r,m)}</div>`).join('')}
    </div>
  </section>`
}
function concepts(){
  const g=groups[state.group];
  outlet.innerHTML=`<div class="panel">
    <div class="toolbar"><div class="selector" role="group" aria-label="Parent concept">${groups.map((v,i)=>`<button data-group="${i}" aria-pressed="${i===state.group}">${icon(v.icon)}${v.label}</button>`).join('')}</div>
    <div class="comparison"><button role="switch" aria-checked="${state.compare}" data-toggle><span class="switch"></span>Compare with MSAE</button><button class="help" data-help="msae" aria-label="About MSAE">${icon('info')}</button></div></div>
    <div class="graphs ${state.compare?'compare':''}">${graph('sae')}${state.compare?graph('msae'):''}</div>
    <div class="note">${icon('bulb')}<p>${state.compare?g.comparison:g.insight} ${state.group===2?'<a href="#steering">Try steering</a>':''}</p></div>
  </div>`;
}
let viewer=null;
function inspect(which,unit,i){
  const g=groups[state.group][which],row=g[3].find(r=>r[1]===unit);
  viewer={which,unit,i,count:row[3].length};
  openDialog(row[0]+' #'+unit,`<p class="meta">${which==='sae'?'SAE++':'Matryoshka SAE'} · Level 2 #${g[1]} · ${g[0]}</p>
    <img class="large" src="img/${unit}-${i}.png" alt="${row[3][i]}">
    <div class="thumbs">${row[3].map((alt,j)=>`<button aria-pressed="${i===j}" aria-label="View ${alt}" data-index="${j}"><img src="img/${unit}-${j}.png" alt=""></button>`).join('')}</div>
    <div class="meta center">${row[3][i]} · ${i+1} of ${row[3].length}</div>`);
  $('#modalBody').querySelectorAll('button').forEach(b=>b.onclick=()=>{inspect(which,unit,+b.dataset.index);$('#modalBody [aria-pressed=true]').focus()});
}
modal.onclose=()=>{viewer=null};
modal.onkeydown=e=>{
  if(!viewer||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();
  const {which,unit,i,count}=viewer;
  inspect(which,unit,(i+(e.key==='ArrowLeft'?-1:1)+count)%count);$('#modalBody [aria-pressed=true]').focus();
};
const captions=[
  ['Two people are working in a commercial kitchen, preparing green peppers on a cutting board while another person stands nearby.',
   'Several people are gathered around a table in a restaurant, with one person wearing a black cap and another wearing a black shirt with “SUNNY”.',
   'Two people are working at a busy restaurant counter, preparing and arranging green peppers on a tray.',
   'A chef prepares food in a busy kitchen while another worker stands nearby, with a variety of green peppers and other ingredients on the counter.'],
  ['A cozy, well-lit dining room with a round wooden table, four chairs, a kitchenette, and colorful abstract paintings on the walls.',
   'The image shows a sparsely furnished, modern kitchen with white cabinets, a stainless steel refrigerator, and colorful abstract wall art.',
   'This image shows a cozy, well-lit dining room with a wooden dining table, four chairs (including a blue one), a kitchen area with cabinets.',
   'This image shows a cozy, well-lit dining room with a round wooden table, four chairs (including a blue one), and a kitchenette.']
];
const methods=['SAE++','Single Level 1','MSAE'];
const detail=['Level 2 #26 · Units #6939 and #7963','Unit #7963 only','Level 2 #3044 · Units #5836 and #7961'];
const scores=[[71.0,59.9,40.9],[40.1,34.1,23.6]];
function steer(){
  const a=state.action,m=state.method,text=captions[a],rates=scores[a];
  const mark=s=>s.replace(/\b(table|counter)\b/g,'<mark>$1</mark>');
  const verdict=m?(a?'Still mentions “table”':'Mentions “counter”'):(a?'Removed “table”':'Added “table”');
  outlet.innerHTML=`<div class="panel">
    <div class="toolbar"><div class="selector" role="group" aria-label="Steering task">${['Insert “table”','Suppress “table”'].map((t,i)=>`<button data-action="${i}" aria-pressed="${a===i}">${icon(i?'minus':'plus')}${t}</button>`).join('')}</div><div class="meta">Qwen3-VL · Recorded captions</div></div>
    <div class="experiment">
      <div class="scene"><img src="img/${a?'suppression':'insertion'}.png" alt="${a?'Dining room with a round wooden table':'Two people working in a commercial kitchen'}"><p>“Describe what is in this image in one short sentence.”</p></div>
      <div class="results">
        <h3>Unsteered caption</h3><p>${mark(text[0])}</p>
        <div class="methodSelect" role="group" aria-label="Steering method">${methods.map((t,i)=>`<button data-method="${i}" aria-pressed="${m===i}">${t}</button>`).join('')}</div>
        <div class="result ${m?'miss':''}" aria-live="polite"><div class="verdict"><b>${icon(m?'x':'check')}${verdict}</b><span>${detail[m]}</span></div><p>${mark(text[m+1])}</p></div>
      </div>
    </div>
    <div class="note">${icon('bulb')}<p>${a?'Suppressing the group removes “table” from the caption, but the model also changes details about the room.':'Steering changes the caption while the input image stays fixed. A successful insertion can introduce details that the image does not support.'}</p></div>
    </div>
    <section class="panel metrics"><h2>${a?'Suppression':'Insertion'} success rate</h2><p class="meta">Average across four LLM judges on 1,000 COCO evaluations. The single-unit baseline uses the best Level 1 concept.</p>
    ${rates.map((r,i)=>`<div class="metric ${i===m?'chosen':''}"><span>${methods[i]}</span><div><i style="width:${r}%"></i></div><b>${r.toFixed(1)}%</b></div>`).join('')}
    </section>`;
}
function method(){
  outlet.innerHTML=`<section class="panel learning">
    <video controls playsinline muted loop preload="auto" poster="img/poster.png" aria-label="Training animation showing the Level 1 decoder weights entering Level 2 and gradients flowing back"><source src="img/training.mp4" type="video/mp4"></video>
    <div class="explain"><h2>Two levels, trained together</h2>
    <h3>Level 1 learns visual features</h3><p>The first sparse autoencoder maps a model’s visual activations to a small set of active features. Each column of its decoder represents one feature direction, such as a truck.</p>
    <h3>Level 2 groups those features</h3><p>The second autoencoder learns from the <b>Level 1 decoder columns</b>. It can group trucks and jeeps under Vehicle. Gradients from Level 2 also update the Level 1 decoder during joint training.</p>
    <button class="outline" data-help="design">${icon('layers')} Compare architectures</button></div></section>
    <section class="panel methods"><h2>About the examples</h2><p>The gallery shows selected top activations from the <a href="${repo}/tree/main/fig" target="_blank" rel="noopener">repository figures</a>. The captions are recorded Qwen3-VL outputs. Steering clamps a group of Level 1 features together to encourage or suppress a concept.</p>
    <p>For a live run, the repository provides a <a href="${repo}#step-4-steering" target="_blank" rel="noopener">GPU demo</a> and a <a href="https://huggingface.co/YusongZhao666/csae-ckpt" target="_blank" rel="noopener">Qwen3-VL-4B checkpoint</a> trained on ImageNet. The reported steering rates come from a separate model trained on COCO.</p></section>`;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('video').play().catch(()=>{});
}
const help={
  images:['Top activating images','<p>Each row shows images that strongly activated one Level 1 unit. The images and unit numbers come from the <a href="'+repo+'/tree/main/fig" target="_blank" rel="noopener">published figures</a>. They show selected examples, not the complete set of units or numerical activation scores.</p>'],
  msae:['Matryoshka SAE','<p>Matryoshka sparse autoencoders (MSAE) build a hierarchy by reusing the first part of a feature dictionary at several sizes. SAE++ learns higher-level groups from the first autoencoder’s decoder weights.</p><p>Turn on comparison to see the matched MSAE units selected by the authors. Unit IDs are specific to each model.</p>'],
  design:['Hierarchy designs','<div class="scrollFig"><img src="img/architectures.png" alt="Matryoshka uses nested prefixes, stacked SAEs recompress sparse codes, and SAE++ learns from first-level weights."></div><p>Matryoshka SAEs share a nested set of features across levels. Stacked SAEs compress the sparse codes. SAE++ learns from the decoder weights, allowing the second level to group feature directions.</p>']
};
outlet.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.help){openDialog(...help[d.help]);return}
  if(d.view){const [which,id,i]=d.view.split(':');inspect(which,+id,+i);return}
  if('toggle' in d)state.compare=!state.compare;
  else for(const k of ['group','action','method'])if(k in d)state[k]=+d[k];
  const key=Object.keys(d)[0];
  render();
  outlet.querySelector('[data-'+key+'="'+d[key]+'"]')?.focus({preventScroll:true});
};
const views={
  concepts:['Visual concept explorer','See how SAE++ groups fine-grained visual concepts into broader categories.',concepts],
  steering:['Concept steering','See how steering the Table concept changes an image caption.',steer],
  method:['How SAE++ works','Two cascaded sparse autoencoders learn a hierarchy of visual concepts.',method]
};
function render(){
  const id=location.hash.slice(1),key=Object.hasOwn(views,id)?id:'concepts',v=views[key];
  document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  $('h1').textContent=v[0];$('.hero p').textContent=v[1];document.title='SAE++ · '+v[0];v[2]();
}
window.onhashchange=()=>{modal.close();render();window.scrollTo(0,0)};
render();
const bib="@inproceedings{zhao2026saepp,\n  title     = {{SAE++}: Cascaded Sparse Autoencoders Learn Multi-Level Visual Concepts in Multimodal {LLMs}},\n  author    = {Zhao, Yusong and Wang, Hengyi and Ganu, Tanuja and Nambi, Akshay and Wang, Hao},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2026},\n  url       = {https://arxiv.org/abs/2606.16193},\n}";
$('#cite').onclick=()=>{
  openDialog('Cite SAE++','<pre></pre><button class="outline" id="copy">'+icon('copy')+'Copy BibTeX</button>');
  $('pre').textContent=bib;
  $('#copy').onclick=async()=>{
    try{await navigator.clipboard.writeText(bib);$('#copy').innerHTML=icon('check')+'Copied'}
    catch{const r=document.createRange();r.selectNodeContents($('pre'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copy').textContent='Selected · Press Ctrl/Cmd+C'}
  }
};
