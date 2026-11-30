(()=>{"use strict";
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const byId=id=>document.getElementById(id);

/* liquid active pill */
const liquid=byId("vault-liquid-nav"),pill=byId("vault-liquid-pill");
function setLiquid(btn,smooth=true){if(!liquid||!pill||!btn)return;const r=liquid.getBoundingClientRect(),b=btn.getBoundingClientRect();pill.style.transition=smooth?"transform .55s cubic-bezier(.34,1.2,.64,1),width .55s cubic-bezier(.34,1.2,.64,1)":"none";pill.style.width=b.width+"px";pill.style.transform="translateX("+(b.left-r.left-8)+"px)"}
document.querySelectorAll("[data-vault-liquid]").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll("[data-vault-liquid]").forEach(x=>x.classList.toggle("active",x===btn));setLiquid(btn)}));
requestAnimationFrame(()=>setLiquid(document.querySelector("[data-vault-liquid].active"),false));addEventListener("resize",()=>setLiquid(document.querySelector("[data-vault-liquid].active"),false),{passive:true});

/* portal */
const portal=byId("vault-portal-core"),portalBtn=byId("vault-portal-button");portalBtn?.addEventListener("click",()=>{portal?.classList.toggle("open");portalBtn.textContent=portal?.classList.contains("open")?"CLOSE PORTAL":"OPEN PORTAL"});

/* particles — lightweight canvas morph inspired by sphere project */
const pc=byId("vault-particle-canvas");if(pc){const ctx=pc.getContext("2d"),host=pc.parentElement;let pts=[],mode="sphere",t=0,raf=0,visible=true;const dpr=()=>Math.min(2,devicePixelRatio||1);
function resize(){const r=host.getBoundingClientRect(),d=dpr();pc.width=Math.max(1,r.width*d);pc.height=Math.max(1,r.height*d);pc.style.width=r.width+"px";pc.style.height=r.height+"px";ctx.setTransform(d,0,0,d,0,0);if(!pts.length)pts=Array.from({length:150},(_,i)=>({x:r.width/2,y:r.height/2,vx:0,vy:0,i}))}
function target(p,w,h){const a=p.i/pts.length*Math.PI*2;if(mode==="sphere"){const r=Math.min(w,h)*(.22+.06*Math.sin(p.i*.71+t));return [w*.5+Math.cos(a+t*.25)*r,h*.47+Math.sin(a*1.7+t*.18)*r*.72]}if(mode==="wave"){return [w*.12+(p.i/(pts.length-1))*w*.76,h*.48+Math.sin(p.i*.28+t*2)*h*.22]}const arms=5,rad=(p.i/pts.length)*Math.min(w,h)*.4,ang=a*arms+t*.55;return [w*.5+Math.cos(ang)*rad,h*.48+Math.sin(ang)*rad]}
function draw(){if(!visible||document.hidden||host.matches(".vault-duo-panel:not(.is-active)"))return;const r=host.getBoundingClientRect();ctx.clearRect(0,0,r.width,r.height);t+=.012;for(const p of pts){const [tx,ty]=target(p,r.width,r.height);p.vx+=(tx-p.x)*.018;p.vy+=(ty-p.y)*.018;p.vx*=.9;p.vy*=.9;p.x+=p.vx;p.y+=p.vy;const hue=(p.i*4+t*80)%360;ctx.fillStyle="hsla("+hue+",82%,60%,.82)";ctx.beginPath();ctx.arc(p.x,p.y,1.8+(p.i%4)*.35,0,Math.PI*2);ctx.fill()}if(!reduce)raf=requestAnimationFrame(draw)}
new ResizeObserver(resize).observe(host);resize();function restart(){cancelAnimationFrame(raf);draw()}new IntersectionObserver(([e])=>{visible=e.isIntersecting;restart()},{threshold:.05}).observe(host);document.addEventListener("visibilitychange",restart);document.querySelectorAll("[data-vault-duo]").forEach(b=>b.addEventListener("click",()=>requestAnimationFrame(restart)));document.querySelectorAll("[data-particle-mode]").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.particleMode;if(reduce)restart()}))}


/* 03 + 04 single-frame tabs */
document.querySelectorAll("[data-vault-duo]").forEach(btn=>btn.addEventListener("click",()=>{
 const key=btn.dataset.vaultDuo;
 document.querySelectorAll("[data-vault-duo]").forEach(x=>{const on=x===btn;x.classList.toggle("is-active",on);x.setAttribute("aria-selected",on?"true":"false")});
 document.querySelectorAll("[data-vault-duo-panel]").forEach(p=>{const on=p.dataset.vaultDuoPanel===key;p.classList.toggle("is-active",on);p.setAttribute("aria-hidden",on?"false":"true")});
 if(key==="particles") requestAnimationFrame(()=>window.dispatchEvent(new Event("resize")));
}));

/* circular slider */
const orbit=byId("vault-slider-orbit"),sItems=[...document.querySelectorAll(".slider-orbit .s-item")],sTitle=byId("vault-slider-title"),sMeta=byId("vault-slider-meta");let sIndex=0;const titles=["CAMERA WORLD","LIQUID UI","PORTAL SYSTEM","PARTICLE LAB","PRODUCT DEPTH","COLOR TRAIL"];
function sliderMove(dir){sIndex=(sIndex+dir+sItems.length)%sItems.length;orbit?.style.setProperty("transform","translateY(-50%) rotate("+(-sIndex*60)+"deg)");sItems.forEach((x,i)=>{x.classList.toggle("active",i===sIndex);x.style.transform="rotate("+(i*60+sIndex*60)+"deg) translateX(175px) rotate("+(-i*60)+"deg)"});if(sTitle)sTitle.textContent=titles[sIndex];if(sMeta)sMeta.textContent="0"+(sIndex+1)+" / 06 · COLOR SYSTEM"}
byId("vault-slider-next")?.addEventListener("click",()=>sliderMove(1));byId("vault-slider-prev")?.addEventListener("click",()=>sliderMove(-1));sliderMove(0);

/* product tilt */
if(!reduce)document.querySelectorAll(".product-tilt,.photo-product-card").forEach(card=>{card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect(),rx=((e.clientY-r.top)/r.height-.5)*-12,ry=((e.clientX-r.left)/r.width-.5)*14;card.style.transform="perspective(900px) rotateX("+rx+"deg) rotateY("+ry+"deg) translateY(-4px)";card.style.boxShadow="0 28px 55px rgba(62,43,87,.2)"});card.addEventListener("pointerleave",()=>{card.style.transform="";card.style.boxShadow=""})});

/* colorful spring cursor — canvas fallback to avoid heavy WebGL dependency */
const cc=byId("vault-cursor-canvas");if(cc){const ctx=cc.getContext("2d"),host=cc.parentElement;let trail=Array.from({length:34},()=>({x:0,y:0})),target={x:0,y:0},visible=false,raf=0,hue=0;
function resize(){const r=host.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cc.width=r.width*d;cc.height=r.height*d;cc.style.width=r.width+"px";cc.style.height=r.height+"px";ctx.setTransform(d,0,0,d,0,0);target={x:r.width/2,y:r.height/2};trail.forEach(p=>{p.x=target.x;p.y=target.y})}
function draw(){if(!visible)return;const r=host.getBoundingClientRect();ctx.clearRect(0,0,r.width,r.height);hue=(hue+1.4)%360;for(let i=0;i<trail.length;i++){const prev=i?trail[i-1]:target,p=trail[i],k=.3*(1-i/trail.length)+.045;p.x+=(prev.x-p.x)*k;p.y+=(prev.y-p.y)*k;const rad=8*(1-i/trail.length)+1;ctx.strokeStyle="hsla("+((hue+i*7)%360)+",88%,60%,"+(1-i/trail.length)+")";ctx.lineWidth=rad;ctx.lineCap="round";if(i){ctx.beginPath();ctx.moveTo(prev.x,prev.y);ctx.lineTo(p.x,p.y);ctx.stroke()}}if(!reduce)raf=requestAnimationFrame(draw)}
host.addEventListener("pointermove",e=>{const r=host.getBoundingClientRect();target.x=e.clientX-r.left;target.y=e.clientY-r.top});host.addEventListener("click",()=>hue=Math.random()*360);new ResizeObserver(resize).observe(host);resize();new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!reduce){cancelAnimationFrame(raf);draw()}else cancelAnimationFrame(raf)},{threshold:.05}).observe(host)}
})();