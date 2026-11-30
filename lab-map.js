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
if(!grid)return;
const reduce=matchMedia("(prefers-reduced-motion: reduce)"),mobile=matchMedia("(max-width:760px)");
let active="all",rows=[],visible=false,raf=0,last=0,modalOpen=false,refresh=0,page=0;const pageSize=12;
const mounted=new Map(),missing=new Set();
const icons={"3d":"◇",particles:"✳",ui:"▤",cursor:"↗",gallery:"▧",games:"✚",stories:"♡",experiments:"✦"};
const make=(tag,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;return e};
function card(p){
 const el=make("article","project-tile");el.dataset.id=p.id;el.dataset.cat=p.category;
 const view=make("div","project-preview"),host=make("div","project-live-mount");host.dataset.src=p.path;host.dataset.title=p.title;
 const art=make("div","aj-loop-art");art.setAttribute("aria-hidden","true");art.innerHTML='<i></i><i></i><i></i><b>'+icons[p.category]+'</b>';host.append(art);
 const tag=make("span","project-live-tag");tag.innerHTML="<i></i> "+String(p.id).padStart(3,"0");view.append(host,tag);
 const button=make("button","project-open");button.type="button";button.dataset.openDemo=p.id;button.textContent="OPEN DEMO ↗";button.setAttribute("aria-label","Open "+p.title);view.append(button);
 const info=make("div","project-info"),label=make("div");const small=make("small");small.textContent="AJAYNXT / CRAZY LAB";const title=make("h3");title.textContent=p.title;label.append(small,title);const cat=make("span","project-cat");cat.textContent=labels[p.category];info.append(label,cat);
 if(missing.has(p.id)){const n=make("small","project-source-note");n.textContent="Some original assets unavailable";info.append(n)}
 el.append(view,info);return el;
}
function detach(host){const frame=mounted.get(host);if(frame){frame.remove();mounted.delete(host)}host.closest(".project-preview")?.classList.remove("is-loaded")}
function attach(host){if(mounted.has(host))return;const frame=make("iframe");frame.title=host.dataset.title+" preview";frame.tabIndex=-1;frame.setAttribute("aria-hidden","true");frame.setAttribute("sandbox","allow-scripts");frame.setAttribute("referrerpolicy","no-referrer");frame.addEventListener("load",()=>{if(frame.isConnected)host.closest(".project-preview")?.classList.add("is-loaded")},{once:true});frame.src=host.dataset.src;mounted.set(host,frame);host.append(frame)}
function clearFrames(){for(const host of mounted.keys())detach(host)}
function updateFrames(){
 if(!visible||document.hidden||modalOpen){clearFrames();return}
 const wanted=[];
 for(const row of rows){const clip=row.clip.getBoundingClientRect();if(clip.bottom<0||clip.top>innerHeight)continue;const mid=(clip.left+clip.right)/2;
  const candidates=[...row.track.children].map(el=>({el,r:el.getBoundingClientRect()})).filter(({r})=>Math.min(r.right,clip.right)-Math.max(r.left,clip.left)>r.width*.65).sort((a,b)=>Math.abs((a.r.left+a.r.right)/2-mid)-Math.abs((b.r.left+b.r.right)/2-mid));
  wanted.push(...candidates.slice(0,1).map(({el})=>el.querySelector(".project-live-mount")));
 }
 wanted.splice(1);const keep=new Set(wanted);for(const host of mounted.keys())if(!keep.has(host))detach(host);for(const host of wanted)attach(host);
}
function rowFor(list,idx){
 const clip=make("div","aj-loop-row"),track=make("div","aj-loop-track");clip.setAttribute("aria-label",idx===0?"Slow moving experiments":"Faster moving experiments");
 list.forEach(p=>track.append(card(p)));clip.append(track);grid.append(clip);
 const row={clip,track,x:0,speed:idx===0?19:36,hover:false,drag:false,startX:0,startOffset:0};
 clip.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")row.hover=true});
 clip.addEventListener("pointerleave",()=>row.hover=false);
 clip.addEventListener("focusin",()=>row.hover=true);clip.addEventListener("focusout",e=>{if(!clip.contains(e.relatedTarget))row.hover=false});
 clip.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"||e.target.closest("button"))return;row.drag=true;row.startX=e.clientX;row.startOffset=row.x});
 clip.addEventListener("pointermove",e=>{if(!row.drag)return;row.x=Math.max(0,row.startOffset+row.startX-e.clientX);advance(row,0)});
 const release=()=>row.drag=false;clip.addEventListener("pointerup",release);clip.addEventListener("pointercancel",release);
 return row;
}
function advance(row,dt){
 if(reduce.matches||row.track.scrollWidth<=row.clip.clientWidth+1)return;
 row.x+=dt*row.speed;let first=row.track.firstElementChild;
 while(first&&row.x>=first.offsetWidth+12){const step=first.offsetWidth+12;detach(first.querySelector(".project-live-mount"));row.track.append(first);row.x-=step;first=row.track.firstElementChild}
 row.track.style.transform="translate3d("+(-row.x)+"px,0,0)";
}
function tick(now){raf=0;if(!visible||document.hidden||modalOpen)return;const dt=last?Math.min(.05,(now-last)/1000):0;last=now;
 if(!reduce.matches)for(const row of rows)if(!row.hover&&!row.drag)advance(row,dt);
 if(now-refresh>850){refresh=now;updateFrames()}
 raf=requestAnimationFrame(tick);
}
function run(){cancelAnimationFrame(raf);raf=0;last=0;if(!visible||document.hidden||modalOpen){clearFrames();return}updateFrames();raf=requestAnimationFrame(tick)}
const pagination=make("div","library-pagination"),prev=make("button"),next=make("button"),pageLabel=make("span");prev.type=next.type="button";prev.textContent="← Previous";next.textContent="Next →";pageLabel.setAttribute("aria-live","polite");pagination.append(prev,pageLabel,next);grid.after(pagination);prev.addEventListener("click",()=>{page--;render()});next.addEventListener("click",()=>{page++;render()});
function render(){
 clearFrames();grid.replaceChildren();rows=[];
 const q=(search?.value||"").trim().toLowerCase();const list=projects.filter(p=>(active==="all"||p.category===active)&&(!q||p.title.toLowerCase().includes(q)));
 const pages=Math.max(1,Math.ceil(list.length/pageSize));page=Math.max(0,Math.min(page,pages-1));const shown=list.slice(page*pageSize,(page+1)*pageSize);if(meta)meta.textContent=list.length+" / 121 projects";pageLabel.textContent=list.length?`${page*pageSize+1}–${Math.min((page+1)*pageSize,list.length)} of ${list.length} · Page ${page+1}/${pages}`:"No results";prev.disabled=page===0;next.disabled=page>=pages-1;pagination.hidden=!list.length;
 empty?.classList.toggle("is-on",!list.length);
 if(shown.length){const groups=shown.length<=4?[shown]:[shown.filter((_,i)=>i%2===0),shown.filter((_,i)=>i%2===1)];rows=groups.filter(x=>x.length).map(rowFor)}
 run();
}
const filters=[...document.querySelectorAll("[data-library-filter]")];if(filters.length){const tabs=make("div","library-tabs");tabs.setAttribute("role","group");tabs.setAttribute("aria-label","Animation categories");filters[0].before(tabs);for(const b of filters){tabs.append(b);b.setAttribute("aria-pressed",String(b.dataset.libraryFilter===active));b.addEventListener("click",()=>{active=b.dataset.libraryFilter;page=0;for(const x of filters){const on=x===b;x.classList.toggle("is-active",on);x.setAttribute("aria-pressed",String(on))}render()})}}
search?.addEventListener("input",()=>{page=0;render()});
document.querySelectorAll("[data-lab-filter]").forEach(b=>b.addEventListener("click",()=>{filters.find(x=>x.dataset.libraryFilter===b.dataset.labFilter)?.click();document.getElementById("all-experiments")?.scrollIntoView({block:"start",behavior:reduce.matches?"auto":"smooth"})}));
document.querySelectorAll("[data-branch-count]").forEach(el=>el.textContent=(counts[el.dataset.branchCount]||0)+" projects");
const modal=make("dialog","demo-modal");modal.id="demo-modal";modal.innerHTML='<div class="demo-modal-shell"><div class="demo-modal-top"><div><small>AJAYNXT / CRAZY LAB</small><b id="demo-modal-title"></b></div><div class="demo-modal-actions"><a id="demo-new-tab" target="_blank" rel="noopener">OPEN NEW TAB ↗</a><button type="button" id="demo-modal-close" aria-label="Close demo">×</button></div></div><div class="demo-modal-stage"><iframe id="demo-modal-frame" sandbox="allow-scripts" title="Interactive demo"></iframe></div></div>';document.body.append(modal);
const mf=modal.querySelector("iframe");
function openDemo(id){const p=projects.find(x=>x.id===Number(id));if(!p)return;modalOpen=true;run();modal.querySelector("#demo-modal-title").textContent=String(p.id).padStart(3,"0")+" / "+p.title;const url=new URL(location.href);url.searchParams.set("demo",p.id);url.hash="all-experiments";modal.querySelector("#demo-new-tab").href=url.href;mf.src=p.path;if(modal.showModal)modal.showModal();else modal.setAttribute("open","")}
function finish(){mf.removeAttribute("src");modalOpen=false;run()}
modal.querySelector("#demo-modal-close").addEventListener("click",()=>{if(modal.close)modal.close();else{modal.removeAttribute("open");finish()}});
modal.addEventListener("close",finish);modal.addEventListener("click",e=>{if(e.target===modal&&modal.close)modal.close()});
grid.addEventListener("click",e=>{const b=e.target.closest("[data-open-demo]");if(b)openDemo(b.dataset.openDemo)});
if("IntersectionObserver"in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;run()},{rootMargin:"60px 0px"}).observe(grid);else visible=true;
document.addEventListener("visibilitychange",run);reduce.addEventListener?.("change",()=>{render()});addEventListener("resize",()=>{updateFrames()},{passive:true});
render();
fetch(new URL("demo-audit.json",assetRoot)).then(r=>r.ok?r.json():null).then(data=>{if(!data)return;for(const p of data.projects||[])if(p.missing?.length)missing.add(p.id);for(const el of grid.querySelectorAll(".project-tile"))if(missing.has(Number(el.dataset.id))){const n=make("small","project-source-note");n.textContent="Some original assets unavailable";el.querySelector(".project-info")?.append(n)}}).catch(()=>{});
const requested=Number(new URLSearchParams(location.search).get("demo"));if(requested>0&&requested<=projects.length)openDemo(requested);
})();