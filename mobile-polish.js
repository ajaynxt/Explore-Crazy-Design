(()=>{"use strict";
const isMobile=matchMedia("(max-width:760px)");
const assets=[
 "https://ajaynxt.com/assets/social-media/DgSed80h3cT.webp",
 "https://ajaynxt.com/assets/social-media/DgPdSVJExsK.webp",
 "https://ajaynxt.com/assets/social-media/DfRI-RZyx7I.webp",
 "https://ajaynxt.com/assets/social-media/DgRWzqIzcn0.webp",
 "https://ajaynxt.com/assets/social-media/De_CPNDyiNb.webp",
 "https://ajaynxt.com/assets/social-media/DgSRj3Fy4hz.webp",
 "https://ajaynxt.com/assets/social-media/DgSqe1KTq3o.webp",
 "https://ajaynxt.com/assets/social-media/DgSvQP8zSVF.webp"
];
function poster(host,src,link,label){
 if(!host||host.querySelector(":scope > .mobile-live-poster, :scope .browser-shell > .mobile-live-poster"))return;
 const target=host.classList.contains("browser-scene")?host.querySelector(".browser-shell"):host;
 if(!target)return;
 const img=document.createElement("img");img.className="mobile-live-poster";img.src=src;img.alt="AJAYNXT visual preview";img.loading="lazy";target.appendChild(img);
 if(link){const a=document.createElement("a");a.className="mobile-open-live";a.href=link;a.target="_blank";a.rel="noopener";a.textContent=label||"OPEN LIVE ↗";target.appendChild(a)}
}
document.querySelectorAll(".h-card").forEach((card,i)=>{const iframe=card.querySelector("iframe");poster(card,assets[i%assets.length],iframe?.src,"OPEN LIVE ↗")});
document.querySelectorAll(".browser-scene").forEach((scene,i)=>{const iframe=scene.querySelector("iframe");poster(scene,assets[(i+5)%assets.length],iframe?.src,"VIEW AJAYNXT ↗")});
function addTouchReveal(){
 if(!isMobile.matches)return;
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08,rootMargin:"0px 0px -4% 0px"});
 document.querySelectorAll(".h-card,.vault-card,.world,.card3,.photo-product-card").forEach((el,i)=>{el.style.animationDelay=(i%4)*60+"ms";io.observe(el)});
}
addTouchReveal();
})();