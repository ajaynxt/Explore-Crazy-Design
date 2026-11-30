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
const projects=titles.map((title,i)=>{const id=i+1,slug=String(id).padStart(3,"0")+"-"+slugify(title);return{id,title,slug,category:category(title),path:"/demos/"+slug+"/"}});
const counts=projects.reduce((a,p)=>(a[p.category]=(a[p.category]||0)+1,a),{});
const grid=document.getElementById("experiment-grid"),meta=document.getElementById("library-meta"),search=document.getElementById("library-search"),empty=document.getElementById("library-empty");
let active="all";

if(grid){
 grid.innerHTML=projects.map(p=>`<article class="project-tile filter-enter" data-id="${p.id}" data-cat="${p.category}" data-title="${p.title.toLowerCase()}">
   <div class="project-preview">
     <iframe title="${p.title} animated preview" data-src="${p.path}" loading="lazy" tabindex="-1" aria-hidden="true"></iframe>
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

let previewObserver;
function unloadFrame(frame){if(!frame||!frame.dataset.loaded)return;frame.src="about:blank";delete frame.dataset.loaded;frame.closest(".project-preview")?.classList.remove("is-loaded")}
function loadFrame(frame){if(!frame||frame.dataset.loaded||frame.closest(".project-tile")?.hidden)return;frame.dataset.loaded="1";frame.src=frame.dataset.src;frame.addEventListener("load",()=>frame.closest(".project-preview")?.classList.add("is-loaded"),{once:true})}
if("IntersectionObserver"in window){
 previewObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
   const frame=e.target;
   if(e.isIntersecting){clearTimeout(frame._unloadTimer);loadFrame(frame)}
   else{clearTimeout(frame._unloadTimer);frame._unloadTimer=setTimeout(()=>unloadFrame(frame),2200)}
 }),{rootMargin:"650px 0px",threshold:.01});
 document.querySelectorAll(".project-preview iframe").forEach(f=>previewObserver.observe(f));
}else document.querySelectorAll(".project-preview iframe").forEach(loadFrame);

function animateVisible(){
 document.querySelectorAll(".project-tile:not([hidden])").forEach((el,i)=>{el.classList.remove("filter-enter");void el.offsetWidth;el.style.animationDelay=Math.min(i,8)*35+"ms";el.classList.add("filter-enter")})
}
function render(){
 const q=(search?.value||"").trim().toLowerCase();let shown=0;
 document.querySelectorAll(".project-tile").forEach(el=>{
   const show=(active==="all"||el.dataset.cat===active)&&(!q||el.dataset.title.includes(q));
   el.hidden=!show;
   const frame=el.querySelector("iframe");
   if(show){shown++;previewObserver?.observe(frame)}else{previewObserver?.unobserve(frame);unloadFrame(frame)}
 });
 if(meta)meta.textContent=shown+" / 121 LIVE DEMOS";
 empty?.classList.toggle("is-on",shown===0);
 animateVisible();
}
filterButtons.forEach(btn=>btn.addEventListener("click",()=>{
 active=btn.dataset.libraryFilter;
 filterButtons.forEach(x=>{const on=x===btn;x.classList.toggle("is-active",on);x.setAttribute("aria-selected",on?"true":"false")});
 render();
 document.getElementById("experiment-grid")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
}));
search?.addEventListener("input",render);

document.querySelectorAll(".lab-branch[data-lab-filter]").forEach(btn=>btn.addEventListener("click",()=>{
 active=btn.dataset.labFilter;
 const target=document.querySelector('[data-library-filter="'+active+'"]');target?.click();
 document.getElementById("all-experiments")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
}));
document.querySelectorAll("[data-branch-count]").forEach(el=>{const k=el.dataset.branchCount;el.textContent=(counts[k]||0)+" live demos"});

/* full demo modal */
const modal=document.createElement("dialog");modal.className="demo-modal";modal.id="demo-modal";
modal.innerHTML=`<div class="demo-modal-shell"><div class="demo-modal-top"><div><small>AJAYNXT / CRAZY LAB</small><b id="demo-modal-title">LIVE DEMO</b></div><div class="demo-modal-actions"><a id="demo-new-tab" target="_blank" rel="noopener">OPEN NEW TAB ↗</a><button id="demo-modal-close" type="button" aria-label="Close demo">×</button></div></div><div class="demo-modal-stage"><iframe id="demo-modal-frame" title="AJAYNXT animation demo"></iframe></div></div>`;
document.body.append(modal);
const modalFrame=modal.querySelector("#demo-modal-frame"),modalTitle=modal.querySelector("#demo-modal-title"),newTab=modal.querySelector("#demo-new-tab");
function openDemo(id){
 const p=projects.find(x=>x.id===Number(id));if(!p)return;
 modalTitle.textContent=String(p.id).padStart(3,"0")+" / "+p.title;newTab.href=p.path;modalFrame.src=p.path;
 if(typeof modal.showModal==="function")modal.showModal();else modal.setAttribute("open","");
}
function closeDemo(){if(modal.open&&modal.close)modal.close();else modal.removeAttribute("open");modalFrame.src="about:blank"}
grid?.addEventListener("click",e=>{const b=e.target.closest("[data-open-demo]");if(b)openDemo(b.dataset.openDemo)});
modal.querySelector("#demo-modal-close")?.addEventListener("click",closeDemo);
modal.addEventListener("click",e=>{if(e.target===modal)closeDemo()});
modal.addEventListener("close",()=>{modalFrame.src="about:blank"});
render();
})();