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
icons.refresh='<path d="M20 11a8 8 0 1 0-2.1 6M20 4v7h-7"/>';
icons.close='<path d="M6 6l12 12M18 6 6 18"/>';
icons.image='<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 6-6 4 4 3-3 5 5"/>';
icons.camera='<rect x="2" y="6" width="20" height="15" rx="2"/><path d="m7 6 2-3h6l2 3"/><circle cx="12" cy="13" r="4"/>';
icons.layers='<path d="m12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>';
icons.folder='<path d="M3 5h7l2 3h9v12H3Z"/>';
icons.film='<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4"/>';
icons.copy='<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>';
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const icon=name=>'<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24">'+(icons[name]||icons.folder)+'</svg></span>';
const cat=id=>data.categories.find(c=>c.id===id);
const viewerType=c=>['images','video','model'].includes(c?.viewer)?c.viewer:c?.id==='3d'?'model':c?.id==='video'?'video':'images';
const projectType=p=>viewerType(cat(p.category));
const categoryURL=id=>'#/work/'+encodeURIComponent(id);
const projectURL=id=>'#/project/'+encodeURIComponent(id);
const projectImage=p=>p.image||cat(p.category)?.image||'assets/hero.webp';
const routeView=$('#main');
let featureIndex=0, activeRoute='', activeProject=null, imageList=[], imageIndex=0, lightboxFocus;
function navItem(label,url,ic,key){return '<a class="nav-link" data-nav="'+esc(key)+'" href="'+url+'">'+icon(ic)+esc(label)+'</a>'}
$('#nav').setAttribute('translate','no');
$('#nav').classList.toggle('many-categories',data.categories.length>4);
$('#nav').innerHTML=data.categories.map(c=>navItem(c.label,categoryURL(c.id),c.icon,c.id)).join('')+navItem('About & Contact','#/about','user','about');
$('.mark').textContent=data.mark||'N';
const accent=/^#[0-9a-f]{6}$/i.test(data.accent||'')?data.accent:null;
if(accent&&document.documentElement)document.documentElement.style.setProperty('--accent',accent);
if(data.logo){
 $('.mark').innerHTML='<img class="brand-logo-image" src="'+esc(data.logo)+'" alt="">';
 $('.mark').classList.add('has-logo');
}
function setFavicon(){
 if(!document.head)return;
 let link=document.querySelector('link[rel="icon"]');
 if(!link){link=document.createElement('link');link.rel='icon';document.head.appendChild(link);}
 if(data.logo){link.href=data.logo;link.removeAttribute('type');return;}
 const mark=esc(String(data.mark||'N').slice(0,3));
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="13" fill="#14151d"/><rect x="1" y="1" width="62" height="62" rx="12" fill="none" stroke="'+(accent||'#b4a1f7')+'" stroke-opacity=".7"/><text x="32" y="45" text-anchor="middle" fill="'+(accent||'#d8c8ff')+'" font-family="Arial,sans-serif" font-size="38" font-weight="800" font-style="italic">'+mark+'</text></svg>';
 link.type='image/svg+xml';
 link.href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
setFavicon();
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
let currentNav='';
const navElement=$('#nav');
navElement.insertAdjacentHTML('beforeend','<span class="nav-indicator" aria-hidden="true" hidden></span>');
function syncNavIndicator(){
 const bar=$('.nav-indicator'),link=$$('[data-nav]').find(a=>a.dataset.nav===currentNav);
 if(!bar)return;
 if(!link){bar.hidden=true;return;}
 bar.style.transform='translateX('+link.offsetLeft+'px)';
 bar.style.width=link.offsetWidth+'px';
 bar.hidden=false;
}
function navActive(key){
 currentNav=key;
 $$('[data-nav]').forEach(a=>{const on=a.dataset.nav===key;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 syncNavIndicator();
}
window.addEventListener('resize',syncNavIndicator);
function crumbs(items){return '<div class="crumbs"><a href="#/">Home</a>'+items.map((item,i)=>icon('right')+(item.url?'<a href="'+esc(item.url)+'">'+esc(item.label)+'</a>':'<span>'+esc(item.label)+'</span>')).join('')+'</div>'}
let stop3D=null;
function close3D(){if(stop3D){stop3D();stop3D=null}}
function draw(html){close3D();routeView.innerHTML='<div class="route">'+html+'</div>'}
function art(p){return '<span class="art" style="background-image:url(\''+esc(projectImage(p))+'\');background-size:cover;background-position:center"></span>'}
const softwareCatalog=[["Maya","maya","M"],["Blender","blender","B"],["Unreal Engine","unrealengine","UE"],["Premiere Pro","premierepro","Pr"],["Photoshop","photoshop","Ps"],["After Effects","aftereffects","Ae"],["Unity","unity","U"],["Godot","godot","G"],["Figma","figma","F"],["ZBrush","","Z"],["Substance 3D Painter","","Sp"],["Substance 3D Designer","","Sd"],["DaVinci Resolve","","DR"],["Illustrator","","Ai"],["3ds Max","","3ds"],["Houdini","","H"]];
function softwareBadge(name){
 const value=String(name).trim(),key=value.toLowerCase().replace(/^adobe |^autodesk /,'');
 const entry=softwareCatalog.find(([label])=>label.toLowerCase()===key);
 const file=entry?.[1],short=entry?.[2]||value.slice(0,2);
 return '<span class="hero-tool">'+(file?'<img class="tool-logo logo-'+file+'" src="'+(file==='unrealengine'?'unrealengine.svg':'assets/software/'+file+'.svg')+'" alt="" width="27" height="27" decoding="async">':'<span class="tool-symbol tool-generic" aria-hidden="true">'+esc(short)+'</span>')+esc(value)+'</span>';
}
function projectSoftware(p){
 return Array.isArray(p.software)&&p.software.length?'<div class="project-software">'+p.software.map(softwareBadge).join('')+'</div>':'';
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
  '<section class="categories" aria-label="Portfolio categories"><div class="category-grid" style="--category-cols:'+Math.min(4,Math.max(1,data.categories.length))+'">'+data.categories.map(c=>'<a class="category-card" href="'+categoryURL(c.id)+'">'+art(c)+'<span class="card-shade"></span>'+(viewerType(c)==='video'?'<span class="video-play">'+icon('play')+'</span>':'')+'<span class="card-label">'+icon(c.icon)+esc(c.label)+'<span class="category-count">'+data.projects.filter(p=>p.category===c.id).length+'</span></span></a>').join('')+'</div></section>'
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
const selectedURL=(category,id)=>categoryURL(category)+'/'+encodeURIComponent(id);

function projectCard(p,category){
 return '<a class="work-item" href="'+selectedURL(category,p.id)+'" data-project-id="'+esc(p.id)+'">'+
  '<span class="work-item-image"><img src="'+esc(p.thumbnail||projectImage(p))+'" alt="" loading="lazy" decoding="async">'+
   ((projectType(p)==='video'&&p.video)||(projectType(p)==='model'&&p.model)?'<span class="work-item-type">'+icon(projectType(p)==='video'?'play':'cube')+'</span>':'')+
  '</span><span class="work-item-title">'+esc(p.title)+'</span></a>';
}

function gallery(id,requested){
 const all=id==='all', c=all?null:cat(id);
 if(!all&&!c)return notFound();
 navActive(id);
 const title=all?'All work':c.label;
 const list=data.projects.filter(p=>all||p.category===id);
 const first=list.find(p=>p.id===requested)||list.find(p=>p.featured)||list[0];
 document.title=title+' — '+data.name;
 draw('<section class="page-wrap work-page">'+
   '<header class="work-heading"><h1>'+esc(title)+'</h1><p>'+esc(all?'Selected projects across all disciplines.':c.description)+'</p></header>'+
   (list.length?'<div class="work-layout">'+
      '<article class="work-preview" id="work-preview" aria-label="Selected project"></article>'+
      '<aside class="work-sidebar" aria-label="Projects"><div class="work-list-heading"><h2>Projects</h2><span>'+list.length+'</span></div>'+
      '<div class="work-list" id="work-list">'+list.map(p=>projectCard(p,id)).join('')+'</div></aside></div>'
    :'<p class="empty-state">No projects in this category yet.</p>')+
  '</section>');
 if(!first)return;
 const cards=$$('#work-list [data-project-id]');
 let selected;
 function select(p,updateURL){
  if(selected===p.id)return;
  selected=p.id;
  activeProject=p;
  cards.forEach(a=>{
   const current=a.dataset.projectId===p.id;
   a.classList.toggle('active',current);
   if(current)a.setAttribute('aria-current','true');
   else a.removeAttribute('aria-current');
  });
  document.title=p.title+' — '+data.name;
  if(updateURL){
   // Replace the current category URL, rather than adding one history entry per click.
   // Shared links and refresh still open the selected project.
   history.replaceState(history.state,'',selectedURL(id,p.id));
   activeRoute=location.hash;
  }
  renderPreview(p);
 }
 cards.forEach(a=>a.addEventListener('click',e=>{
  if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
  const p=list.find(item=>item.id===a.dataset.projectId);
  if(!p)return;
  e.preventDefault();
  select(p,true);
 }));
 select(first,false);
}

function watchImage(frame,img){
 if(!frame||!img)return;
 const status=frame.querySelector('.media-status');
 if(!status)return;
 function ready(){status.hidden=true;}
 function failed(){status.textContent='Image unavailable';status.hidden=false;}
 function start(){status.textContent='Loading image…';status.hidden=false;if(img.complete){if(img.naturalWidth)ready();else if(img.getAttribute('src'))failed();}}
 img.onload=ready;img.onerror=failed;
 start();
 return start;
}
function watchVideo(frame,video){
 if(!frame||!video)return;
 const status=frame.querySelector('.media-status');
 if(!status)return;
 const hide=()=>{status.hidden=true;};
 const show=()=>{status.textContent='Loading video…';status.hidden=false;};
 video.addEventListener('play',()=>{if(video.readyState<3)show()});
 video.addEventListener('waiting',()=>{if(!video.paused)show()});
 video.addEventListener('playing',hide);
 video.addEventListener('canplay',hide);
 video.addEventListener('pause',hide);
 video.addEventListener('error',()=>{status.textContent='Video unavailable';status.hidden=false});
}
function renderPreview(p){
 close3D();
 const preview=$('#work-preview');
 const previousVideo=preview.querySelector('video');
 if(previousVideo)previousVideo.pause();
 if(projectType(p)==='model'&&p.model){render3DPreview(p,preview);return;}
 const images=[{src:projectImage(p),caption:p.title},...(p.gallery||[]).map(g=>typeof g==='string'?{src:g,caption:''}:g).filter(g=>g&&g.src)];
 let index=0;
 const videoMode=projectType(p)==='video'&&!!p.video;
 preview.innerHTML=
  '<div id="work-media"></div>'+
  '<div class="work-project-info"><h2>'+esc(p.title)+'</h2>'+
   (p.tools?'<p class="work-tools">'+esc(p.tools)+'</p>':'')+projectSoftware(p)+
   (p.description?'<p class="work-description">'+esc(p.description)+'</p>':'')+
   (p.role||p.date?'<dl class="work-facts">'+(p.role?'<div><dt>My contribution</dt><dd>'+esc(p.role)+'</dd></div>':'')+(p.date?'<div><dt>Year</dt><dd>'+esc(String(p.date).slice(0,4))+'</dd></div>':'')+'</dl>':'')+
   (projectType(p)==='model'&&!p.model?'<p class="work-no-model">3D model not available yet.</p>':'')+
   (projectType(p)==='video'&&!p.video?'<p class="work-no-model">Video not available yet.</p>':'')+
   (p.demo?'<p class="notice">Demo artwork · replace with actual work.</p>':'')+
  '</div>';
 const media=$('#work-media');
 function showImage(){
  const item=images[index];
  media.innerHTML='<div class="work-media-frame"><img id="work-image" src="'+esc(item.src)+'" alt="'+esc(item.caption||p.title)+'" decoding="async"><p class="media-status" role="status" hidden></p>'+
   '<button class="work-expand" id="work-expand" aria-label="View full size" title="View full size">'+icon('expand')+'</button>'+
   (images.length>1?'<button class="work-image-arrow work-image-prev" id="work-prev" aria-label="Previous image">'+icon('left')+'</button><button class="work-image-arrow work-image-next" id="work-next" aria-label="Next image">'+icon('right')+'</button>':'')+
   '</div>'+
   (images.length>1?'<div class="work-image-caption"><span>'+esc(item.caption||p.title)+'</span><span>'+ (index+1)+' / '+images.length+'</span></div>':'');
  const refreshLoading=watchImage(media.querySelector('.work-media-frame'),media.querySelector('#work-image'));
  $('#work-expand').onclick=()=>openLightbox(images,index);
  if(images.length>1){
   // Update the image in place; keep the controls and keyboard focus.
   function step(delta){
    index=(index+delta+images.length)%images.length;
    const next=images[index],img=$('#work-image');
    img.src=next.src;
    img.alt=next.caption||p.title;
    refreshLoading?.();
    $('.work-image-caption span:first-child').textContent=next.caption||p.title;
    $('.work-image-caption span:last-child').textContent=(index+1)+' / '+images.length;
   }
   $('#work-prev').onclick=()=>step(-1);
   $('#work-next').onclick=()=>step(1);
  }
 }
 if(videoMode){
  media.innerHTML='<div class="work-media-frame"><video controls playsinline preload="none" poster="'+esc(projectImage(p))+'" src="'+esc(p.video)+'">Your browser does not support video.</video><p class="media-status" role="status" hidden></p></div>';
  watchVideo(media.querySelector('.work-media-frame'),media.querySelector('video'));
 }else{
  showImage();
 }
}

// Dedicated 3D viewer, no Images/3D Model switch in 3D Art.
function render3DPreview(p,preview){
 preview.innerHTML=
  '<section class="asset-viewer" aria-label="Interactive 3D viewer">'+
   '<div class="asset-toolbar"><div class="asset-modes" aria-label="Display mode">'+
    '<button type="button" class="asset-mode active" data-render-mode="material" aria-pressed="true" disabled>Material</button>'+
    '<button type="button" class="asset-mode" data-render-mode="clay" aria-pressed="false" disabled>Clay</button>'+
    '<button type="button" class="asset-mode" data-render-mode="wireframe" aria-pressed="false" disabled>Wireframe</button>'+
   '</div><button type="button" class="asset-expand" id="asset-expand" aria-label="Enter fullscreen" title="Fullscreen">'+icon('expand')+'</button></div>'+
   '<div class="asset-stage" id="asset-stage"><p class="asset-status" role="status">Loading 3D model…</p></div>'+
   '<div class="asset-footer"><label class="asset-light"><span>Lighting</span><input id="asset-light" type="range" min="0.5" max="1.7" step="0.05" value="1" disabled aria-label="Lighting intensity"></label>'+
    '<button type="button" class="asset-reset" id="asset-reset" disabled>'+icon('refresh')+'Reset view</button></div>'+
  '</section>'+
  '<div class="work-project-info"><h2>'+esc(p.title)+'</h2>'+
   '<div class="asset-meta">'+(p.tools?'<p class="work-tools">'+esc(p.tools)+'</p>':'')+'<span id="asset-stats" class="asset-stats"></span></div>'+projectSoftware(p)+
   (p.description?'<p class="work-description">'+esc(p.description)+'</p>':'')+
   (p.role?'<p class="work-tools asset-role">'+esc(p.role)+'</p>':'')+
   (p.demo?'<p class="notice">Demo artwork · replace with actual work.</p>':'')+
  '</div>';
 const panel=preview.querySelector('.asset-viewer');
 const stage=preview.querySelector('#asset-stage');
 const status=stage.querySelector('.asset-status');
 const modes=Array.from(panel.querySelectorAll('[data-render-mode]'));
 const lighting=panel.querySelector('#asset-light');
 const reset=panel.querySelector('#asset-reset');
 const expand=panel.querySelector('#asset-expand');
 let api=null,disposed=false,fallbackFullscreen=false;
 const abort=new AbortController();
 function updateFullscreen(){
  const expanded=document.fullscreenElement===panel||fallbackFullscreen;
  expand.setAttribute('aria-label',expanded?'Exit fullscreen':'Enter fullscreen');
  expand.title=expanded?'Exit fullscreen':'Fullscreen';
  expand.innerHTML=icon(expanded?'close':'expand');
 }
 function exitFallback(){
  if(!fallbackFullscreen)return;
  fallbackFullscreen=false;
  panel.classList.remove('asset-fullscreen');
  document.body.classList.remove('asset-fullscreen-open');
  updateFullscreen();
 }
 function keydown(e){if(e.key==='Escape'&&fallbackFullscreen){e.preventDefault();exitFallback()}}
 document.addEventListener('fullscreenchange',updateFullscreen);
 document.addEventListener('keydown',keydown);
 expand.onclick=async()=>{
  if(fallbackFullscreen){exitFallback();return;}
  if(document.fullscreenElement===panel){await document.exitFullscreen?.();return;}
  try{
   if(panel.requestFullscreen){await panel.requestFullscreen();if(disposed&&document.fullscreenElement===panel)await document.exitFullscreen?.();return;}
  }catch(e){}
  if(disposed)return;
  fallbackFullscreen=true;
  panel.classList.add('asset-fullscreen');
  document.body.classList.add('asset-fullscreen-open');
  updateFullscreen();
 };
 stop3D=()=>{
  disposed=true;
  abort.abort();
  api?.dispose();
  exitFallback();
  if(document.fullscreenElement===panel)document.exitFullscreen?.().catch(()=>{});
  document.removeEventListener('fullscreenchange',updateFullscreen);
  document.removeEventListener('keydown',keydown);
 };
 modes.forEach(b=>b.onclick=()=>{
  if(!api)return;
  api.setMode(b.dataset.renderMode);
  modes.forEach(m=>{const on=m===b;m.classList.toggle('active',on);m.setAttribute('aria-pressed',String(on))});
 });
 lighting.oninput=()=>api?.setLight(lighting.value);
 reset.onclick=()=>api?.reset();
 (async()=>{
  let timer;
  try{
   const module=await Promise.race([
    import('./viewer3d.js'),
    new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Viewer load timeout')),15000)})
   ]);
   if(disposed)return;
   api=await module.mountViewer({stage,url:p.model,signal:abort.signal,onReady:({triangles})=>{
    if(!disposed)preview.querySelector('#asset-stats').textContent=triangles.toLocaleString('en-US')+' triangles';
   }});
   if(disposed||!api)return;
   status.remove();
   modes.forEach(b=>b.disabled=false);
   lighting.disabled=false;
   reset.disabled=false;
  }catch(error){
   if(disposed)return;
   status.innerHTML='3D preview unavailable. <a class="text-btn" href="'+esc(p.model)+'" download>Download the model</a>.';
   stage.style.backgroundImage='url("'+projectImage(p)+'")';
   stage.classList.add('asset-error');
  }finally{clearTimeout(timer)}
 })();
}

// Legacy featured links remain shareable; they open the new category view.
function project(id){
 const p=data.projects.find(item=>item.id===id);
 if(!p)return notFound();
 gallery(p.category,p.id);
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
 const logo=label==='LinkedIn'?'linkedin':label==='ArtStation'?'artstation':'';
 const content=(logo?'<img class="contact-brand-logo" src="assets/software/'+logo+'.svg" alt="" width="24" height="24">':icon(ic))+'<span class="profile-contact-text"><strong>'+esc(label)+'</strong><span>'+esc(url?description:'Not added yet')+'</span></span>';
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
function route(){if(lightbox.open)lightbox.close();activeProject=null;const raw=location.hash.replace(/^#\/?/,'');let parts;try{parts=raw.split('/').filter(Boolean).map(decodeURIComponent)}catch(e){parts=['invalid']}const name=parts[0]||'home';if(name==='home')home();else if(name==='work')gallery(parts[1]||'all',parts[2]);else if(name==='project')project(parts[1]);else if(name==='about'||name==='contact')about();else notFound();if(activeRoute!==location.hash){window.scrollTo(0,0);routeView.focus({preventScroll:true});activeRoute=location.hash}}
window.addEventListener('hashchange',route);route();
})();
