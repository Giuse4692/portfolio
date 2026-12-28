(() => {
'use strict';
const data=window.PORTFOLIO, $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const icons={
 cube:'<path d="M12 2 22 7.5v9L12 22 2 16.5v-9L12 2Z"/><path d="m2 7.5 10 5.8 10-5.8M12 13.3V22"/>',
 game:'<path d="M7 6h10c3 0 4 2.5 4.7 5l1 5c.6 3.2-2.1 4.5-4 2.4l-3.1-3.1H8.4L5.3 18.4c-1.9 2.1-4.6.8-4-2.4l1-5C3 8.5 4 6 7 6Z"/><path d="M7 9v6M4 12h6M16.5 10.5h.01M19 13h.01"/>',
 pen:'<path d="m16 3 5 5L8 21l-6 1 1-6L16 3Z"/><path d="m13.5 5.5 5 5"/>',
 play:'<path d="M5 3.5 21 12 5 20.5Z"/>',
 user:'<circle cx="12" cy="7" r="4"/><path d="M3 22v-2a7 7 0 0 1 7-7h4a7 7 0 0 1 7 7v2"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="1"/><path d="m2 5 10 8L22 5"/>',
 left:'<path d="m15 4-8 8 8 8"/>',right:'<path d="m9 4 8 8-8 8"/>',
 home:'<path d="m2 11 10-9 10 9M5 9v12h14V9M9 21v-8h6v8"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',link:'<path d="M13 5h6v6m0-6-9 9M19 13v6H5V5h6"/>'
};
icons.copy='<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>';
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const icon=name=>'<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24">'+(icons[name]||'')+'</svg></span>';
const cat=id=>data.categories.find(c=>c.id===id);
const categoryURL=id=>'#/work/'+encodeURIComponent(id);
const projectURL=id=>'#/project/'+encodeURIComponent(id);
const projectImage=p=>p.image||cat(p.category)?.image||'assets/hero.webp';
const routeView=$('#main');
let featureIndex=0, activeRoute='', activeProject=null, imageList=[], imageIndex=0, lightboxFocus;
function navItem(label,url,ic,key){return '<a class="nav-link" data-nav="'+esc(key)+'" href="'+url+'">'+icon(ic)+esc(label)+'</a>'}
$('#nav').innerHTML=data.categories.map(c=>navItem(c.label,categoryURL(c.id),c.icon,c.id)).join('')+navItem('About & Contact','#/about','user','about');
$('.mark').textContent=data.mark||'N';
$('.brand').insertAdjacentHTML('beforeend',
 '<span class="brand-identity"><span class="brand-name">'+esc(data.name)+'</span><span class="brand-role">'+esc(data.role||'Digital Artist')+'</span></span>');
$('.brand').setAttribute('aria-label', data.name+' — Portfolio home');
$('#footer-name').textContent=data.name+(data.demo?' · Portfolio preview':' · Portfolio');
const footerContact=$('footer a');
if(footerContact){
 if(data.email){
  footerContact.textContent=data.email;
  footerContact.href='mailto:'+data.email;
 }else{
  footerContact.textContent='About & Contact';
  footerContact.href='#/about';
 }
}
$('.skip').addEventListener('click',e=>{e.preventDefault();routeView.focus()});
function navActive(key){$$('[data-nav]').forEach(a=>{const on=a.dataset.nav===key;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
function crumbs(items){return '<div class="crumbs"><a href="#/">Home</a>'+items.map((item,i)=>icon('right')+(item.url?'<a href="'+esc(item.url)+'">'+esc(item.label)+'</a>':'<span>'+esc(item.label)+'</span>')).join('')+'</div>'}
function draw(html){routeView.innerHTML='<div class="route">'+html+'</div>'}
function art(p){return '<span class="art" style="background-image:url(\''+esc(projectImage(p))+'\');background-size:cover;background-position:center"></span>'}
function softwareBadge(name){
 const styles={
  'maya':['M','maya'],
  'unreal engine':['UE','unreal'],
  'premiere pro':['Pr','premiere'],
  'blender':['B','blender']
 };
 const key=String(name).trim().toLowerCase();
 const [short,skin]=styles[key]||[String(name).slice(0,2),'generic'];
 return '<span class="hero-tool"><span class="tool-symbol tool-'+skin+'" aria-hidden="true">'+esc(short)+'</span>'+esc(name)+'</span>';
}
function home(){
 navActive('');
 document.title=data.name+' — Portfolio';
 const featured=data.projects.filter(p=>p.featured);
 featureIndex=featured.length?featureIndex%featured.length:0;
 const controls=featured.length>1;
 const role=data.role||'Digital Artist';
 const tools=(data.skills||[]).map(softwareBadge).join('');
 const cv=data.cv?'<a class="button primary hero-cv" href="'+esc(data.cv)+'" download>'+icon('download')+'Download CV</a>':'';
 draw(
  '<section class="hero hero-profile" aria-label="Artist introduction and featured work">'+
   '<div id="hero-image" class="hero-image"></div><div class="hero-shade"></div>'+
   (controls?'<button class="arrow prev" aria-label="Previous featured project">'+icon('left')+'</button>':'')+
   '<div class="hero-copy">'+
    '<p class="eyebrow hero-role">'+esc(role)+'</p>'+
    '<h1 id="hero-title">'+esc(data.name)+'</h1>'+
    '<p class="hero-intro">'+esc(data.intro||data.about||'')+'</p>'+
    (tools?'<div class="hero-tools" aria-label="Software">'+tools+'</div>':'')+
    (cv?'<div class="hero-actions">'+cv+'</div>':'')+
   '</div>'+
   (controls?'<button class="arrow next" aria-label="Next featured project">'+icon('right')+'</button><div class="dots" id="dots" aria-label="Choose featured project"></div>':'')+
   (featured.length?'<a class="hero-feature" id="hero-open"><span class="hero-feature-meta"><span id="hero-category"></span><strong id="hero-project-title"></strong></span>'+icon('right')+'</a>':'')+
   (data.demo?'<div class="hero-credit">PORTFOLIO PREVIEW · DEMO ART</div>':'')+
  '</section>'+
  '<section class="categories" aria-label="Portfolio categories"><div class="category-grid">'+data.categories.map(c=>'<a class="category-card" href="'+categoryURL(c.id)+'">'+art(c)+'<span class="card-shade"></span>'+(c.id==='video'?'<span class="video-play">'+icon('play')+'</span>':'')+'<span class="card-label">'+icon(c.icon)+esc(c.label)+'<span class="category-count">'+data.projects.filter(p=>p.category===c.id).length+'</span></span></a>').join('')+'</div></section>'
 );
 const background=$('#hero-image');
 if(!featured.length){
  background.style.backgroundImage='url("assets/hero.webp")';
  return;
 }
 function render(){
  const p=featured[featureIndex];
  background.style.backgroundImage='url("'+projectImage(p)+'")';
  background.style.backgroundPosition=p.heroPosition||'center';
  $('#hero-category').textContent=cat(p.category)?.label||'Featured work';
  $('#hero-project-title').textContent=p.title;
  $('#hero-open').href=projectURL(p.id);
  if(!controls)return;
  $('#dots').innerHTML=featured.map((f,i)=>'<button class="dot '+(i===featureIndex?'active':'')+'" aria-label="Show '+esc(f.title)+'" aria-current="'+(i===featureIndex?'true':'false')+'" data-index="'+i+'"></button>').join('');
  $$('#dots button').forEach(b=>b.onclick=()=>{featureIndex=Number(b.dataset.index);render()});
 }
 function move(n){
  featureIndex=(featureIndex+n+featured.length)%featured.length;
  render();
 }
 if(controls){
  $('.prev').onclick=()=>move(-1);
  $('.next').onclick=()=>move(1);
  $('.hero').addEventListener('keydown',e=>{
   if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}
   if(e.key==='ArrowRight'){e.preventDefault();move(1)}
  });
 }
 render();
}
function card(p){return '<a class="gallery-card" href="'+projectURL(p.id)+'"><span class="gallery-visual"><img src="'+esc(projectImage(p))+'" alt="'+esc(p.title)+'" loading="lazy" decoding="async">'+(p.model||p.video?'<span class="type-icon">'+icon(p.model?'cube':'play')+'</span>':'')+'</span><div class="gallery-meta"><div><h2>'+esc(p.title)+'</h2><p>'+esc(p.tools||cat(p.category)?.label||'')+'</p></div>'+icon('right')+'</div></a>'}
function gallery(id){
 const all=id==='all', c=all?null:cat(id);if(!all&&!c)return notFound();
 navActive(id);const title=all?'All work':c.label;document.title=title+' — '+data.name;
 const list=data.projects.filter(p=>all||p.category===id);
 draw('<section class="page-wrap">'+crumbs([{label:title}])+'<div class="gallery-head"><div><h1>'+esc(title)+'</h1><p>'+esc(all?'Selected projects across all disciplines.':c.description)+'</p></div><div class="gallery-controls"><label class="search">'+icon('search')+'<input type="search" id="search-projects" aria-label="Search projects" placeholder="Search projects"></label><select id="sort-projects" aria-label="Sort projects"><option value="curated">Featured first</option><option value="az">Title A–Z</option><option value="new">Newest first</option></select></div></div><div class="gallery-tabs" aria-label="Work categories">'+[{id:'all',label:'All work'},...data.categories].map(t=>'<a href="'+categoryURL(t.id)+'" class="'+(id===t.id?'active':'')+'" '+(id===t.id?'aria-current="page"':'')+'>'+esc(t.label)+'</a>').join('')+'</div><div class="gallery-grid" id="gallery-grid"></div><p class="count-line" id="result-count" aria-live="polite"></p></section>');
 function update(){const q=$('#search-projects').value.trim().toLowerCase(),sort=$('#sort-projects').value;let shown=list.filter(p=>[p.title,p.tools,p.description,...(p.tags||[])].join(' ').toLowerCase().includes(q));if(sort==='az')shown.sort((a,b)=>a.title.localeCompare(b.title));else if(sort==='new')shown.sort((a,b)=>(b.date||'').localeCompare(a.date||'')||list.indexOf(b)-list.indexOf(a));else shown.sort((a,b)=>Number(!!b.featured)-Number(!!a.featured));$('#gallery-grid').innerHTML=shown.length?shown.map(card).join(''):'<p class="empty-state">No projects match your search.</p>';$('#result-count').textContent=shown.length+' '+(shown.length===1?'project':'projects')+(shown.length!==list.length?' / '+list.length:'');}
 $('#search-projects').oninput=update;$('#sort-projects').onchange=update;update();
}
let viewerPromise;
function loadViewer(){if(customElements.get('model-viewer'))return Promise.resolve();if(!viewerPromise)viewerPromise=new Promise((resolve,reject)=>{let script=document.createElement('script');script.type='module';script.src='https://unpkg.com/@google/model-viewer@4.1.0/dist/model-viewer.min.js';let timer=setTimeout(()=>{viewerPromise=null;reject(new Error('Viewer timeout'))},12000);script.onerror=()=>{clearTimeout(timer);viewerPromise=null;reject(new Error('Viewer unavailable'))};script.onload=()=>customElements.whenDefined('model-viewer').then(()=>{clearTimeout(timer);resolve()});document.head.append(script)});return viewerPromise}
function project(id){
 const p=data.projects.find(x=>x.id===id);if(!p)return notFound();activeProject=p;const c=cat(p.category);navActive(p.category);document.title=p.title+' — '+data.name;
 const galleryImages=(p.gallery||[]).map(g=>typeof g==='string'?{src:g,caption:''}:g).filter(g=>g.src);
 const images=[{src:projectImage(p),caption:p.title},...galleryImages];
 const siblings=data.projects.filter(x=>x.category===p.category&&x.id!==p.id);
 const related=siblings.slice(0,3);
 draw('<article class="page-wrap">'+crumbs([{label:c.label,url:categoryURL(c.id)},{label:p.title}])+'<header class="project-head"><div><p class="eyebrow">'+esc(c.label)+'</p><h1>'+esc(p.title)+'</h1><p class="project-description">'+esc(p.description)+'</p></div><div class="project-facts">'+(p.tools?'<div><span class="fact-label">Discipline / tools</span><span class="fact-value">'+esc(p.tools)+'</span></div>':'')+(p.role?'<div><span class="fact-label">My contribution</span><span class="fact-value">'+esc(p.role)+'</span></div>':'')+(p.date?'<div><span class="fact-label">Year</span><span class="fact-value">'+esc(p.date.slice(0,4))+'</span></div>':'')+(p.demo?'<p class="notice">Demo artwork · replace with actual work.</p>':'')+'</div></header>'+
 (p.video?'<video class="project-video" controls playsinline preload="metadata" poster="'+esc(projectImage(p))+'" src="'+esc(p.video)+'">Your browser does not support video.</video>':'<div class="media-frame"><img class="feature-media" src="'+esc(projectImage(p))+'" alt="'+esc(p.title)+'" data-image-index="0"><button class="image-expand" data-image-index="0">'+icon('expand')+'Full size</button></div>')+
 (p.model?'<div class="media-heading"><h2>Interactive 3D model</h2><span>GLB</span></div><div class="model-shell" id="model-shell"><div class="model-start"><button class="button primary" id="load-model">'+icon('cube')+'Load 3D model</button><p>Rotate, zoom and inspect the asset in your browser.</p></div></div>':'')+
 (galleryImages.length?'<div class="media-heading"><h2>Project breakdown</h2><span>'+galleryImages.length+' images</span></div><div class="project-gallery">'+galleryImages.map((g,i)=>'<button class="gallery-image" data-image-index="'+(i+1)+'"><img loading="lazy" src="'+esc(g.src)+'" alt="'+esc(g.caption||p.title)+'">'+(g.caption?'<span>'+esc(g.caption)+'</span>':'')+'</button>').join('')+'</div>':'')+
 (related.length?'<section class="related"><div class="media-heading"><h2>More '+esc(c.label)+'</h2><a class="text-btn" href="'+categoryURL(c.id)+'">View all</a></div><div class="gallery-grid">'+related.map(card).join('')+'</div></section>':'')+
 '<div class="project-end"><a href="'+categoryURL(c.id)+'">'+icon('left')+' Back to '+esc(c.label)+'</a><a href="#/work/all">All projects '+icon('right')+'</a></div></article>');
 $$('[data-image-index]').forEach(b=>b.onclick=()=>openLightbox(images,Number(b.dataset.imageIndex)));
 if(p.model)$('#load-model').onclick=async()=>{const shell=$('#model-shell');shell.innerHTML='<p class="notice">Loading interactive model…</p>';try{await loadViewer();if(!shell.isConnected)return;shell.innerHTML='<model-viewer src="'+esc(p.model)+'" alt="'+esc(p.title)+'" camera-controls auto-rotate shadow-intensity="1" exposure="1" touch-action="pan-y"></model-viewer>';shell.querySelector('model-viewer').addEventListener('error',()=>{shell.innerHTML='<p class="notice">Model could not load. <a href="'+esc(p.model)+'" download>Download the GLB model.</a></p>'})}catch(e){if(shell.isConnected)shell.innerHTML='<p class="notice">Viewer could not load. <a href="'+esc(p.model)+'" download>Download the GLB model.</a></p>'}};
}
function profileEntries(items){
 return (items||[]).filter(item=>item&&item.title).map(item=>
  '<li class="profile-entry"><div><strong>'+esc(item.title)+'</strong>'+
  (item.detail?'<span>'+esc(item.detail)+'</span>':'')+'</div>'+
  (item.period?'<span class="profile-period">'+esc(item.period)+'</span>':'')+'</li>'
 ).join('');
}
function profileContactRow(label,url,description,ic){
 if(!url&&!data.demo)return '';
 const content=icon(ic)+'<span class="profile-contact-text"><strong>'+esc(label)+'</strong><span>'+esc(url?description:'Not added yet')+'</span></span>';
 return url
  ?'<a class="profile-contact-row" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+content+icon('link')+'</a>'
  :'<div class="profile-contact-row unavailable">'+content+'</div>';
}
async function copyEmail(){
 if(navigator.clipboard&&navigator.clipboard.writeText){
  try{await navigator.clipboard.writeText(data.email);return true}catch(e){}
 }
 const field=document.createElement('textarea');
 field.value=data.email;
 field.setAttribute('readonly','');
 field.style.position='fixed';
 field.style.opacity='0';
 document.body.appendChild(field);
 field.select();
 let copied=false;
 try{copied=document.execCommand('copy')}catch(e){}
 field.remove();
 return copied;
}
function about(){
 navActive('about');
 document.title='About & Contact — '+data.name;
 const education=profileEntries(data.education);
 const experience=profileEntries(data.experience);
 const skills=(data.skills||[]).map(softwareBadge).join('');
 const email=data.email
  ?'<div class="profile-contact-row profile-email">'+
   '<a href="mailto:'+esc(data.email)+'">'+icon('mail')+
    '<span class="profile-contact-text"><strong>Email</strong><span class="profile-email-address">'+esc(data.email)+'</span></span></a>'+
   '<button class="copy-email" id="copy-email" aria-label="Copy email address" title="Copy email address">'+icon('copy')+'</button></div>'
  :'<div class="profile-contact-row unavailable">'+icon('mail')+'<span class="profile-contact-text"><strong>Email</strong><span>Not added yet</span></span></div>';
 const cv=data.cv
  ?'<a class="button primary profile-cv" href="'+esc(data.cv)+'" download>'+icon('download')+'Download CV</a>'
  :(data.demo?'<span class="button profile-cv unavailable" aria-disabled="true">'+icon('download')+'CV not added yet</span>':'');
 draw(
  '<section class="page-wrap profile-page">'+crumbs([{label:'About & Contact'}])+
   '<h1>About &amp; Contact</h1>'+
   '<div class="profile-layout">'+
    '<div class="profile-identity">'+
     (data.photo?'<img class="profile-portrait" src="'+esc(data.photo)+'" alt="'+esc(data.name)+'">':'')+
     '<div><h2>'+esc(data.name)+'</h2><p>'+esc(data.role||'Digital Artist')+'</p></div>'+
    '</div>'+
    '<div class="profile-details">'+
     (data.about?'<section class="profile-section"><h3>About me</h3><p class="profile-bio">'+esc(data.about)+'</p></section>':'')+
     ((education||experience)?'<section class="profile-section"><h3>Education &amp; Experience</h3>'+
       (education?'<ul class="profile-entries">'+education+'</ul>':'')+
       (experience?'<ul class="profile-entries">'+experience+'</ul>':'')+'</section>':'')+
     (skills?'<section class="profile-section"><h3>Software &amp; Skills</h3><div class="profile-tools">'+skills+'</div></section>':'')+
    '</div>'+
    '<aside class="profile-contact-panel" id="contact-panel" aria-labelledby="contact-heading">'+
     '<h2 id="contact-heading">Get in touch</h2>'+
     '<p class="profile-contact-intro">For job opportunities and collaborations.</p>'+
     '<div class="profile-contact-list">'+email+
      profileContactRow('LinkedIn',data.linkedin,'View profile','user')+
      profileContactRow('ArtStation',data.artstation,'View portfolio','pen')+
     '</div>'+
     (data.email?'<p class="copy-status" id="copy-status" role="status" aria-live="polite"></p>':'')+
     cv+
    '</aside>'+
   '</div>'+
  '</section>'
 );
 if(data.email){
  $('#copy-email').onclick=async()=>{
   const status=$('#copy-status');
   let copied=false;
   try{copied=await copyEmail()}catch(e){}
   status.textContent=copied?'Email copied.':'Could not copy. Select the email address to copy it.';
  };
 }
}
function notFound(){navActive('');draw('<section class="page-wrap"><h1>Project not found</h1><a class="button primary" href="#/">Return home</a></section>')}
const lightbox=$('#lightbox');
function displayLightbox(){const item=imageList[imageIndex];$('#lightbox-image').src=item.src;$('#lightbox-image').alt=item.caption||'Artwork';$('#lightbox-caption').textContent=item.caption||'';$('.lightbox-prev').hidden=imageList.length<2;$('.lightbox-next').hidden=imageList.length<2}
function openLightbox(images,index){imageList=images;imageIndex=index;lightboxFocus=document.activeElement;displayLightbox();lightbox.showModal();document.body.classList.add('modal-open');$('.lightbox-close').focus()}
function stepImage(n){imageIndex=(imageIndex+n+imageList.length)%imageList.length;displayLightbox()}
$('.lightbox-prev').onclick=()=>stepImage(-1);$('.lightbox-next').onclick=()=>stepImage(1);$('.lightbox-close').onclick=()=>lightbox.close();lightbox.onclick=e=>{if(e.target===lightbox)lightbox.close()};lightbox.onclose=()=>{document.body.classList.remove('modal-open');lightboxFocus?.focus()};
lightbox.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')stepImage(-1);if(e.key==='ArrowRight')stepImage(1)});
function route(){if(lightbox.open)lightbox.close();activeProject=null;const raw=location.hash.replace(/^#\/?/,'');let parts;try{parts=raw.split('/').filter(Boolean).map(decodeURIComponent)}catch(e){parts=['invalid']}const name=parts[0]||'home';if(name==='home')home();else if(name==='work')gallery(parts[1]||'all');else if(name==='project')project(parts[1]);else if(name==='about'||name==='contact')about();else notFound();if(activeRoute!==location.hash){window.scrollTo(0,0);routeView.focus({preventScroll:true});activeRoute=location.hash}}
window.addEventListener('hashchange',route);route();
})();
