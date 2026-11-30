(()=>{"use strict";
const LOGO="https://ajaynxt.com/assets/brand/logo.png";
function corner(el,kind="dark",text="AJAYNXT / CRAZY LAB"){
  if(!el||el.querySelector(":scope > .aj-brand-corner"))return;
  const b=document.createElement("span");b.className="aj-brand-corner"+(kind==="light"?" light":"");
  b.innerHTML='<img src="'+LOGO+'" alt=""><span>'+text+'</span><em>curated / rebuilt</em>';
  el.appendChild(b);
}
function strip(el,text="AJAYNXT LIVE PREVIEW"){
  if(!el||el.querySelector(":scope > .aj-preview-strip"))return;
  const s=document.createElement("span");s.className="aj-preview-strip";s.textContent=text;el.appendChild(s);
}
const hero=document.querySelector(".hero .hero-grid > div:first-child");
if(hero&&!hero.querySelector(".aj-hero-brand")){
  const st=document.createElement("div");st.className="aj-brand-stamp aj-hero-brand";
  st.innerHTML='<img src="'+LOGO+'" alt="AJAYNXT logo"><span>AJAYNXT / CRAZY LAB</span><small>motion · ui · experiments</small>';
  hero.prepend(st);
}
document.querySelectorAll(".vault-card").forEach(el=>corner(el));
document.querySelectorAll(".h-card").forEach(el=>{corner(el);strip(el,"AJAYNXT / LIVE UI")});
document.querySelectorAll(".browser-scene").forEach(el=>{corner(el);strip(el,"AJAYNXT / LIVE WEB")});
document.querySelectorAll(".cinema-card").forEach(el=>corner(el));
document.querySelectorAll(".project-tile").forEach(el=>corner(el));
const heroCard=document.querySelector(".hero-card");
corner(heroCard);
if(heroCard&&!heroCard.querySelector(".aj-hero-lockup")){
  const lock=document.createElement("div");lock.className="aj-hero-lockup";
  lock.innerHTML='<div class="aj-hero-word">AJAY<span>NXT</span></div><div class="aj-hero-tagline"><i></i><span id="aj-hero-line">WE BUILD DIGITAL EXPERIENCES</span></div><div class="aj-hero-mark"><img src="'+LOGO+'" alt=""><b>AJAYNXT</b><em>DESIGN · MOTION · DIGITAL</em></div>';
  heroCard.prepend(lock);
  const lines=["WE BUILD DIGITAL EXPERIENCES","WEBSITES THAT FEEL ALIVE","DESIGN · MOTION · GROWTH","UI / UX WITH A POINT OF VIEW","FROM BRAND TO INTERACTION"];
  const line=lock.querySelector("#aj-hero-line");let n=0;
  if(line&&!matchMedia("(prefers-reduced-motion: reduce)").matches)setInterval(()=>{n=(n+1)%lines.length;line.animate([{opacity:0,transform:"translateY(5px)"},{opacity:1,transform:"none"}],{duration:420,easing:"cubic-bezier(.22,1,.36,1)"});line.textContent=lines[n]},3600);
}
const vault=document.querySelector("#code-vault .wrap");
if(vault&&!vault.querySelector(".aj-section-signature")){
  const d=document.createElement("div");d.className="aj-section-signature";
  d.innerHTML='<b>AJAYNXT / CRAZY LAB</b><span>Selected interaction ideas are presented as AJAYNXT-curated and rebuilt experiments.</span>';
  vault.appendChild(d);
}
const lib=document.querySelector("#all-experiments .library-shell");
if(lib&&!lib.querySelector(".aj-section-signature")){
  const d=document.createElement("div");d.className="aj-section-signature";d.style.padding="14px 18px 18px";
  d.innerHTML='<b>AJAYNXT / 121-PROJECT INDEX</b><span>Original source names retained · presentation reorganised for the AJAYNXT Crazy Lab.</span>';
  lib.appendChild(d);
}
})();