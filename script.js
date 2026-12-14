const body=document.body;
const themeToggle=document.getElementById("themeToggle");
const themeIcon=document.getElementById("themeIcon");
const languageToggle=document.getElementById("languageToggle");
const menuToggle=document.getElementById("menuToggle");
let language="en";

themeToggle.addEventListener("click",()=>{
  const next=body.dataset.theme==="dark"?"light":"dark";
  body.dataset.theme=next;
  themeIcon.textContent=next==="dark"?"☼":"☾";
  document.querySelector('meta[name="theme-color"]').content=next==="dark"?"#0b0d0c":"#f7f5ef";
});

function setLanguage(next){
  language=next;
  document.documentElement.lang=next==="ta"?"ta":"en";
  document.querySelectorAll("[data-en][data-ta]").forEach(el=>{
    el.innerHTML=el.dataset[next];
  });
  languageToggle.textContent=next==="en"?"தமிழ்":"English";
  languageToggle.setAttribute("aria-label",next==="en"?"Switch to Tamil":"Switch to English");
}
languageToggle.addEventListener("click",()=>setLanguage(language==="en"?"ta":"en"));

const mobileNav=document.createElement("nav");
mobileNav.className="mobile-nav";
mobileNav.setAttribute("aria-label","Mobile navigation");
mobileNav.innerHTML=[["#home","Home","முகப்பு"],["#about","About","எங்களைப் பற்றி"],["#services","Services","சேவைகள்"],["#work","Our work","எங்கள் படைப்புகள்"],["#contact","Contact","தொடர்பு"]].map(([href,en,ta])=>`<a href="${href}" data-en="${en}" data-ta="${ta}">${en}</a>`).join("");
document.querySelector(".site-header").appendChild(mobileNav);
menuToggle.addEventListener("click",()=>{
  const open=mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
  menuToggle.textContent=open?"×":"☰";
});
mobileNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  mobileNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰";
}));
const originalSetLanguage=setLanguage;
setLanguage=function(next){originalSetLanguage(next);mobileNav.querySelectorAll("[data-en][data-ta]").forEach(el=>el.textContent=el.dataset[next]);};

document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("visitorName").value.trim();
  const phone=document.getElementById("visitorPhone").value.trim();
  const service=document.getElementById("visitorService").value;
  const message=document.getElementById("visitorMessage").value.trim();
  if(!name||!phone||!service){return;}
  const intro=language==="ta"?"வணக்கம்! Manickam Media Digital Studio-ஐ தொடர்பு கொள்கிறேன்.":"Hello! I would like to enquire with Manickam Media Digital Studio.";
  const text=`${intro}\n\nName: ${name}\nPhone: ${phone}\nService: ${service}\nDetails: ${message||"Not provided"}`;
  window.open(`https://wa.me/919942890411?text=${encodeURIComponent(text)}`,"_blank","noopener");
});
