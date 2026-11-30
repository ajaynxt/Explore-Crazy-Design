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
function category(title){const s=title.toLowerCase();
 if(/cursor|interactive dragon|realistic spider|scorpion|tubes multicolor|colorful tubes|slink mouse|ghost cursor|shadow cursor/.test(s))return"cursor";
 if(/ game|game|subway surfers|roll a dice|stone paper|stack game|bow game|drive mad/.test(s))return"games";
 if(/login|register|authentication|loader|loading|toggle|button|navigation|menu|switch|clock|404|footer|social share|deadline/.test(s))return"ui";
 if(/3d|cube|mars landing|portal|product card|perspective/.test(s))return"3d";
 if(/particle|black hole|globe|spiral|simulation|smoke|avalanche|digital creatures|tentacles|butterfl|neural|hexagon|fireworks|snowflake/.test(s))return"particles";
 if(/carousel|gallery|showroom|portfolio|timed card|iphone animation|circular board|bicycle preloader|bike product/.test(s))return"gallery";
 if(/birthday|christmas|new year|love|valentine|ganesh|janmashtami|heart|pastry|sunflower|candle|gift|snow fox|horse|cat animation|star wars/.test(s))return"stories";
 return"experiments"}
const labels={all:"All", "3d":"3D / Depth",particles:"Particles / Worlds",ui:"UI / Interfaces",cursor:"Cursor / Interaction",gallery:"Gallery / Motion",games:"Games / Play",stories:"Stories / Seasonal",experiments:"Experiments"};
const projects=titles.map((title,i)=>({id:i+1,title,category:category(title)}));
const counts=projects.reduce((a,p)=>(a[p.category]=(a[p.category]||0)+1,a),{});
const grid=document.getElementById("experiment-grid"),meta=document.getElementById("library-meta"),search=document.getElementById("library-search"),empty=document.getElementById("library-empty");
let active="all";
if(grid){grid.innerHTML=projects.map(p=>`<article class="project-tile" data-cat="${p.category}" data-title="${p.title.toLowerCase()}"><span class="project-num">${String(p.id).padStart(3,"0")}</span><small>AJAYNXT / CRAZY LAB</small><h3>${p.title}</h3><span class="project-cat">${labels[p.category]}</span></article>`).join("")}
function render(){const q=(search?.value||"").trim().toLowerCase();let shown=0;document.querySelectorAll(".project-tile").forEach(el=>{const okCat=active==="all"||el.dataset.cat===active,okQ=!q||el.dataset.title.includes(q),show=okCat&&okQ;el.hidden=!show;if(show)shown++});if(meta)meta.textContent=shown+" / 121 visible";empty?.classList.toggle("is-on",shown===0)}
document.querySelectorAll("[data-library-filter]").forEach(btn=>btn.addEventListener("click",()=>{active=btn.dataset.libraryFilter;document.querySelectorAll("[data-library-filter]").forEach(x=>x.classList.toggle("is-active",x===btn));render()}));
search?.addEventListener("input",render);
document.querySelectorAll(".lab-branch[data-lab-filter]").forEach(btn=>btn.addEventListener("click",()=>{active=btn.dataset.labFilter;const target=document.querySelector('[data-library-filter="'+active+'"]');target?.click();document.getElementById("all-experiments")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})}));
document.querySelectorAll("[data-branch-count]").forEach(el=>{const k=el.dataset.branchCount;el.textContent=(counts[k]||0)+" projects"});
render();
})();