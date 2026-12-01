(()=>{"use strict";
const titles=`3D Animated Carousel
404 Page Not Found
Animated Lamp Login
Animated Login Form 1
Animated Login Register Form TCW
Animated TCW Heart
Apple iPhone Animation TCW
Apple Liquid Bar
Authentication Lock Design
Bat Pixel TCW
Bicycle Preloader
Bike Product Card
Birthday Cake TCW
Blooming Night Garden Animation
Book Portfolio Website TCW
Bow Game
Break The Glass
Butterflies
Butterfly Background
Car Showroom
Change Theme Button
Christmas Tree Animation
Christmas Tree TCW
Circle Gallery
Circular Board
Clock Modern Way
Color Avalanche
Creepy Button TCW
Crystal Heart Animation TCW
Custom Windows 10 Loader
Cute Lamp Login
Deadline Loading
Digital Creatures
Disney Logo Animation
Do You Love Me Code
Dragon Cursor Animation
Drive Mad Game
ExpandingMenu
Fire Footer
Fireworks Launcher TCW
Fireworks V2.0
For You My Love
Funny Candle Animation
Funny Toggles TCW
Futuristic 3D Doors Portal
Galactic Black Hole
Ganesh Animation
Ghost Cursor
Ghost Halloween
Globe Animation
Glowing Animated Login Form
Happy Janmashtami
Happy New Year 2026
Happy New Year Gift TCW
Heart Of Love TCW
Hexagon Forming Particles
Impossible LightBulb
Infinite Hearts
Infinity Loop Loading
Interactive Bulb Ghost
Interactive Dragon
Interactive Gaming Slider
Interactive Heart Animation TCW
Interactive Spiral Animation
Legend Login Form
Let It Draw
Let It Snow Flakes
Light
Loading Spin TCW
Login Lamp TCW Moderna
Love Letter 2 Code
Love Responsive Animation Code
Magic Navigation Menu Indicator V3
Mars Landing CSS
Message Crush
Mix and Match Halloween
Morphing Particle Sphere
Musical Birthday Wish
Neon Heart TCW
Neural Colored Simulation
Nike Product Card Parallax 3D
Order Button Animation
Particle Sphere TCW
Pastry For Pritha
Pepsi Logo TCW
Periodic Table Animation TCW
Pure CSS3 Star Wars Lightsaber Checkboxes
Realistic Spider TCW
Robot Toggle
Roll A Dice
Rotating Chrismas Tree
Rube Goldberg
Santa Helperchristmas
Scorpion Interactive Cursor
Shadow Cursor TCW
Shapes Particles TCW
Side By Side Perspective Loader TCW
Slink Mouse Cursor
Slowed Horse Animation TCW
Smoke Ring
Snow Fox Animation
Snowflakes Background
Social Share Menu
Spider Clock
Spider Cursor Animation
Stack Game
Stone Paper And Scissors
Street Lamp 3D
Subway Surfers Game
Sunflower Animation Code
Swing Christmas Tree TCW
Switch
TCW Colorful Tubes Cursor
Tentacles
The Cube TCW
Timed Card
Tube Clock TCW
Tubes Multicolor Cursor TCW
Tuggable Light Bulb GSAP Draggable MorphSVG
Upside-Down Cat Animation
Will You Be My Valentine`.split("\n");

function slugify(s){return s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g,"").replace(/_/g,"-").trim().replace(/\s+/g,"-").replace(/-+/g,"-")}
function category(title){const s=title.toLowerCase();
 if(/cursor|interactive dragon|realistic spider|scorpion|tubes multicolor|colorful tubes|slink mouse|ghost cursor|shadow cursor/.test(s))return"cursor";
 if(/ game|game|subway surfers|roll a dice|stone paper|stack game|bow game|drive mad/.test(s))return"games";
 if(/login|register|authentication|loader|loading|toggle|button|navigation|menu|switch|clock|404|footer|social share|deadline/.test(s))return"ui";
 if(/3d|cube|mars landing|portal|product card|perspective/.test(s))return"3d";
 if(/particle|black hole|globe|spiral|simulation|smoke|avalanche|digital creatures|tentacles|butterfl|neural|hexagon|fireworks|snowflake/.test(s))return"particles";
 if(/carousel|gallery|showroom|portfolio|timed card|iphone animation|circular board|bicycle preloader|bike product/.test(s))return"gallery";
 if(/birthday|christmas|new year|love|valentine|ganesh|janmashtami|heart|pastry|sunflower|candle|gift|snow fox|horse|cat animation|star wars/.test(s))return"stories";
 return"experiments"
}
const labels={all:"All 121","3d":"3D / Depth",particles:"Particles",ui:"UI / Interface",cursor:"Cursor",gallery:"Gallery",games:"Games",stories:"Stories",experiments:"Experiments"};
const assetRoot=new URL(".",document.currentScript.src);
const projects=titles.map((title,i)=>{const id=i+1,slug=String(id).padStart(3,"0")+"-"+slugify(title);return{id,title,slug,category:category(title),path:new URL("demos/"+slug+"/",assetRoot).href,poster:new URL("previews/"+slug+".jpg",assetRoot).href}});
const counts=projects.reduce((a,p)=>(a[p.category]=(a[p.category]||0)+1,a),{});
const grid=document.getElementById("experiment-grid"),meta=document.getElementById("library-meta"),search=document.getElementById("library-search"),empty=document.getElementById("library-empty");
let active="all",page=0;const pageSize=12;let allMatches=[];const pagination=document.getElementById("library-pagination");

if(grid){
 grid.innerHTML=projects.map(p=>`<article class="project-tile" data-id="${p.id}" data-cat="${p.category}" data-title="${p.title.toLowerCase()}">
   <div class="project-preview">
     <div class="project-live-mount" data-src="${p.path}" data-title="${p.title}" aria-hidden="true"><img class="project-poster" src="${p.poster}" alt="" loading="lazy" decoding="async" width="960" height="600"><div class="aj-demo-art" aria-hidden="true"><i></i><i></i><i></i></div><span class="project-preview-wait"><b>${p.title}</b><small>Animated source preview</small></span></div>
     <span class="project-live-tag"><i></i> LIVE / ${String(p.id).padStart(3,"0")}</span>
     <button class="project-open" type="button" data-open-demo="${p.id}">OPEN DEMO ↗</button>
   </div>
   <div class="project-info">
     <div><small>AJAYNXT / CRAZY LAB</small><h3>${p.title}</h3></div>
     <span class="project-cat">${labels[p.category]}</span>
   </div>
 </article>`).join("");
}

const filterButtons=[...document.querySelectorAll("[data-library-filter]")];
if(filterButtons.length){
 const wrap=document.createElement("div");wrap.className="library-tabs";wrap.setAttribute("role","tablist");wrap.setAttribute("aria-label","Animation categories");
 filterButtons[0].before(wrap);
 filterButtons.forEach(btn=>{btn.setAttribute("role","tab");btn.setAttribute("aria-selected",btn.classList.contains("is-active")?"true":"false");wrap.append(btn)});
}

/* Bound live preview workload; all 121 remain searchable and openable. */
let previewObserver,queued=0;
const nearby=new Set(),mounted=new Set();
const budget=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?0:matchMedia("(max-width:760px)").matches?2:4;
function sizeFrame(host){const f=host.querySelector("iframe");if(f){f.style.setProperty("--preview-scale",String(host.clientWidth/960));}}
function unloadFrame(host){if(!host)return;host.querySelector("iframe")?.remove();mounted.delete(host);host.closest(".project-preview")?.classList.remove("is-loaded")}
function loadFrame(host){if(!host||mounted.has(host)||host.closest(".project-tile")?.hidden)return;const frame=document.createElement("iframe");frame.title=host.dataset.title+" animated preview";frame.tabIndex=-1;frame.setAttribute("aria-hidden","true");frame.setAttribute("sandbox","allow-scripts");frame.setAttribute("referrerpolicy","no-referrer");frame.addEventListener("load",()=>{if(frame.isConnected)host.closest(".project-preview")?.classList.add("is-loaded")},{once:true});frame.src=host.dataset.src;host.append(frame);sizeFrame(host);mounted.add(host)}
function syncPreviews(){queued=0;const middle=innerHeight/2;const eligible=[...nearby].filter(el=>!el.closest(".project-tile")?.hidden&&!document.hidden&&!document.getElementById("demo-modal")?.open).map(el=>{const r=el.getBoundingClientRect();return{el,rank:Math.abs((r.top+r.bottom)/2-middle)}}).sort((a,b)=>a.rank-b.rank).slice(0,budget()).map(x=>x.el);const keep=new Set(eligible);for(const el of mounted)if(!keep.has(el))unloadFrame(el);for(const el of eligible)loadFrame(el)}
function queuePreviews(){if(!queued)queued=requestAnimationFrame(syncPreviews)}
if("IntersectionObserver"in window){previewObserver=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)nearby.add(e.target);else nearby.delete(e.target)}queuePreviews()},{rootMargin:"0px",threshold:0});}
else{function scan(){nearby.clear();document.querySelectorAll(".project-live-mount").forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom>=0&&r.top<=innerHeight&&!el.closest(".project-tile")?.hidden)nearby.add(el)});queuePreviews()}addEventListener("scroll",scan,{passive:true});scan()}
addEventListener("resize",()=>{for(const host of mounted)sizeFrame(host);queuePreviews()},{passive:true});document.addEventListener("visibilitychange",queuePreviews);
function animateVisible(){const els=[...document.querySelectorAll(".project-tile:not([hidden])")];for(const el of els)el.classList.remove("filter-enter");requestAnimationFrame(()=>{els.slice(0,8).forEach((el,i)=>{el.style.animationDelay=i*25+"ms";el.classList.add("filter-enter")})})}
const tiles=[...document.querySelectorAll(".project-tile")];
grid?.querySelectorAll(".project-poster").forEach(img=>{img.addEventListener("error",()=>img.hidden=true,{once:true});img.addEventListener("load",()=>img.closest(".project-live-mount").classList.add("has-poster"),{once:true});if(img.complete){if(img.naturalWidth)img.closest(".project-live-mount").classList.add("has-poster");else img.hidden=true}});
function render(reset=false){
 if(reset)page=0;
 const q=(search?.value||"").trim().toLowerCase();
 allMatches=tiles.filter(el=>(active==="all"||el.dataset.cat===active)&&(!q||el.dataset.title.includes(q)));
 const pages=Math.max(1,Math.ceil(allMatches.length/pageSize));page=Math.max(0,Math.min(page,pages-1));
 const shown=new Set(allMatches.slice(page*pageSize,(page+1)*pageSize));
 for(const el of tiles){const show=shown.has(el),host=el.querySelector(".project-live-mount");el.hidden=!show;if(show){previewObserver?.observe(host);if(!previewObserver)nearby.add(host)}else{previewObserver?.unobserve(host);nearby.delete(host);unloadFrame(host)}}
 if(meta)meta.textContent=allMatches.length?String(page*pageSize+1)+"–"+Math.min((page+1)*pageSize,allMatches.length)+" of "+allMatches.length+" / 121 projects":"0 / 121 projects";
 empty?.classList.toggle("is-on",allMatches.length===0);
 if(pagination){pagination.hidden=allMatches.length<=pageSize;pagination.innerHTML='<button type="button" data-page-step="-1" '+(page===0?'disabled':'')+'>← Previous</button><span>Page '+(page+1)+' / '+pages+'</span><button type="button" data-page-step="1" '+(page>=pages-1?'disabled':'')+'>Next →</button>'}
 queuePreviews();animateVisible();
}
pagination?.addEventListener("click",e=>{const b=e.target.closest("[data-page-step]");if(!b||b.disabled)return;page+=Number(b.dataset.pageStep);render();document.getElementById("all-experiments")?.scrollIntoView({block:"start",behavior:"auto"})});
filterButtons.forEach(btn=>btn.addEventListener("click",()=>{
 active=btn.dataset.libraryFilter;
 filterButtons.forEach(x=>{const on=x===btn;x.classList.toggle("is-active",on);x.setAttribute("aria-selected",on?"true":"false")});
 render(true);
}));
search?.addEventListener("input",()=>render(true));

document.querySelectorAll(".lab-branch[data-lab-filter]").forEach(btn=>btn.addEventListener("click",()=>{
 active=btn.dataset.labFilter;
 const target=document.querySelector('[data-library-filter="'+active+'"]');target?.click();
 document.getElementById("all-experiments")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
}));
document.querySelectorAll("[data-branch-count]").forEach(el=>{const k=el.dataset.branchCount;el.textContent=(counts[k]||0)+" live demos"});

/* full demo modal */
const modal=document.createElement("dialog");modal.className="demo-modal";modal.id="demo-modal";
modal.innerHTML=`<div class="demo-modal-shell"><div class="demo-modal-top"><div><small>AJAYNXT / CRAZY LAB</small><b id="demo-modal-title">LIVE DEMO</b></div><div class="demo-modal-actions"><a id="demo-new-tab" target="_blank" rel="noopener">OPEN NEW TAB ↗</a><button id="demo-modal-close" type="button" aria-label="Close demo">×</button></div></div><div class="demo-modal-stage"><iframe id="demo-modal-frame" sandbox="allow-scripts" title="AJAYNXT animation demo"></iframe></div></div>`;
document.body.append(modal);
const modalFrame=modal.querySelector("#demo-modal-frame"),modalTitle=modal.querySelector("#demo-modal-title"),newTab=modal.querySelector("#demo-new-tab");
function openDemo(id){
 const p=projects.find(x=>x.id===Number(id));if(!p)return;
 modalTitle.textContent=String(p.id).padStart(3,"0")+" / "+p.title;const link=new URL(location.href);link.searchParams.set("demo",String(p.id));link.hash="all-experiments";newTab.href=p.path;modalFrame.src=p.path;
 if(typeof modal.showModal==="function")modal.showModal();else modal.setAttribute("open","");queuePreviews();
}
function closeDemo(){if(modal.open&&modal.close)modal.close();else modal.removeAttribute("open");modalFrame.src="about:blank"}
grid?.addEventListener("click",e=>{const b=e.target.closest("[data-open-demo]");if(b)openDemo(b.dataset.openDemo)});
modal.querySelector("#demo-modal-close")?.addEventListener("click",closeDemo);
modal.addEventListener("click",e=>{if(e.target===modal)closeDemo()});
modal.addEventListener("close",()=>{modalFrame.src="about:blank";queuePreviews()});
render();
const requested=Number(new URLSearchParams(location.search).get("demo"));if(requested>=1&&requested<=projects.length)openDemo(requested);
fetch(new URL("demo-audit.json",assetRoot)).then(r=>r.ok?r.json():null).then(data=>{if(!data)return;for(const item of data.projects||[]){if(!item.missing||!item.missing.length)continue;const tile=grid?.querySelector('[data-id="'+item.id+'"]');if(!tile)continue;const note=document.createElement("small");note.className="project-source-note";note.textContent="Some original assets unavailable";tile.querySelector(".project-info")?.append(note)}}).catch(()=>{});
})();