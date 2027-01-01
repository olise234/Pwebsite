var WORKS=[

{
  "src": "images/Artboard 1.jpg",
  "t": " Nora Catering Service SM flyer"
 },

 {
  "src": "images/Artboard 3.jpg",
  "t": "Taste of Happiness"
 },

 {
  "src": "images/social-01.jpg",
  "t": "Shots motivational post"
 },

 {
  "src": "images/social media post.jpg",
  "t": "Nora Catering Seafood Okro SM flyer"
 },

 {
  "src": "images/social-02.jpg",
  "t": "Progress over perfection post"
 },
 {
  "src": "images/social-03.jpg",
  "t": "It’s Monday Again post"
 },
 
 {
  "src": "images/social-07a.jpg",
  "t": "When the vision is clear"
 },
 {
  "src": "images/social-08.jpg",
  "t": "Sunday service flyer"
 },
 
 {
  "src": "images/social-10.jpg",
  "t": "Data decisions post"
 },
 {
  "src": "images/social-11.jpg",
  "t": "AI-powered Data Analysis course flyer"
 },
 {
  "src": "images/social-12.jpg",
  "t": "Children’s Day post"
 },
 {
  "src": "images/social-13.jpg",
  "t": "Data Analyst training flyer"
 },
 {
  "src": "images/social-14.jpg",
  "t": "Tech Summer Camp flyer (teens)"
 },
 {
  "src": "images/social-15.jpg",
  "t": "Tech Summer Camp flyer (kids)"
 },
 {
  "src": "images/social-16.jpg",
  "t": "Merry Christmas post"
 },
 {
  "src": "images/social-17.jpg",
  "t": "Birthday celebration post"
 },
 {
  "src": "images/social-media-18a.jpg",
  "t": "Keep Moving motivation post"
 },
 {
  "src": "images/social-19.jpg",
  "t": "Birthday post with photo collage"
 },
 {
  "src": "images/social-20.jpg",
  "t": "Eid Al Adha post"
 },
 {
  "src": "images/social-21a.jpg",
  "t": "Freshwox app promo (jobs near you)"
 },
 {
  "src": "images/social-22.jpg",
  "t": "Freshwox app promo (job search)"
 },
 {
  "src": "images/social-23.jpg",
  "t": "Freshwox free access promo"
 },
 {
  "src": "images/social-media-24.jpg",
  "t": "Free graphic and UI/UX training flyer"
 },
 {
  "src": "images/social-25.jpg",
  "t": "Mid-week service flyer"
 },
 {
  "src": "images/social-26.jpg",
  "t": "New month post (Freshwox)"
 },
 {
  "src": "images/social-27.jpg",
  "t": "Sunday service invitation"
 },
 {
  "src": "images/social-28.jpg",
  "t": "New week Monday motivation post"
 }
];

var WORKS2=[
 {
  "src": "images/data-01.jpg",
  "t": "Regional sales dashboard (Excel)"
 },
 {
  "src": "images/data-02.jpg",
  "t": "Healthcare visits dashboard (Tableau)"
 },
 {
  "src": "images/data-03.jpg",
  "t": "Sales and profit dashboard (Power BI)"
 },
 {
  "src": "images/data-04.jpg",
  "t": "Top 6 profit by sub-category (Power BI)"
 },
 {
  "src": "images/data-05.jpg",
  "t": "Sales overview dashboard (Power BI)"
 },
 {
  "src": "images/data-06.jpg",
  "t": "Personal finance tracker (Excel)"
 }
];

var WORKS3=[
 {
  "src": "images/print-02.jpg",
  "t": "Roll-up banner (matchmaking service)"
 },
 
 {
  "src": "images/noraba.jpg",
  "t": "Norita rollup banner"
 },

{
  "src": "images/print-03.jpg",
  "t": "Sunday service flyer"
 },

 {
  "src": "images/print-04.jpg",
  "t": "Roll-up banner (cleaning services)"
 },

  {
  "src": "images/print-01.jpg",
  "t": "Tech Summer Camp flyer (kids)"
 },

 {
  "src": "images/print-05.jpg",
  "t": "Sunday service billboard mockup"
 }
];

var WORKS4=[
 {
  "src": "images/ui-01.jpg",
  "t": "Amebo splash screen"
 },
 {
  "src": "images/ui-02.jpg",
  "t": "Amebo sign-in screen"
 },
 {
  "src": "images/ui-03.jpg",
  "t": "Amebo chat list"
 },
 {
  "src": "images/ui-04.jpg",
  "t": "Amebo chat screen"
 },
 {
  "src": "images/ui-05.jpg",
  "t": "NaijaMove home screen"
 },
 {
  "src": "images/ui-06.jpg",
  "t": "NaijaMove delivery booking"
 },
 {
  "src": "images/ui-07.jpg",
  "t": "NaijaMove shipment tracking"
 },
 {
  "src": "images/ui-08.jpg",
  "t": "NaijaMove wallet screen"
 },
 {
  "src": "images/ui-09.jpg",
  "t": "NaijaMove rider dashboard"
 }
];

document.getElementById("yr").textContent=new Date().getFullYear();
var root=document.documentElement,mq=matchMedia("(prefers-color-scheme: dark)"),tb=document.getElementById("theme");
try{var st=localStorage.getItem("theme");if(st)root.dataset.theme=st;}catch(e){}
function cur(){return root.dataset.theme||(mq.matches?"dark":"light");}
function lab(){tb.setAttribute("aria-label",cur()==="dark"?"Switch to light theme":"Switch to dark theme");}
tb.addEventListener("click",function(){var n=cur()==="dark"?"light":"dark";root.dataset.theme=n;try{localStorage.setItem("theme",n);}catch(e){}lab();});
mq.addEventListener("change",lab);lab();
var c2=document.getElementById("c2");if(c2)c2.src=WORKS4[1].src;
var c1=document.getElementById("c1");if(c1)c1.src=WORKS3[4].src;
var c4=document.getElementById("c4");if(c4)c4.src=WORKS2[4].src;
var pal=["#d62c3c","#3ac7e8","#9e1b2b","#ff8a80","#3a0c14","#e0394a"];
var cats={
"social-media-design":{kind:"social",title:"Social media design",text:"Posts, stories, carousels and template packs that keep a brand consistent across platforms.",items:["Product launch posts","Story templates","Event announcement","Quote graphics","Carousel set","Profile highlight covers"]},
"print-design":{kind:"print",title:"Print design",text:"Flyers, brochures, posters and stationery prepared at the right size and colour for the printer.",items:["Tri-fold brochure","Event flyer","Business cards","Poster series","Letterhead and stationery","Roll-up banner"]},
"ui-ux-design":{kind:"ui",title:"UI/UX design",text:"Apps and websites researched, wireframed and designed so people can use them without thinking.",items:["Onboarding screens","Booking flow","Website homepage","Checkout redesign","Settings screen","Landing page"]},
"data-analysis":{kind:"data",title:"Data analysis",text:"Clean data, clear dashboards and plain-language findings you can act on.",items:["Sales dashboard","Customer survey report","Monthly KPI tracker","Trend analysis","Retention report","Budget versus actual"]}
};
var order=["social-media-design","print-design","ui-ux-design","data-analysis"];
function art(k,i){
 var a=pal[i%6],b=pal[(i+2)%6],s='<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
 if(k==="social")s+='<rect x="80" y="20" width="160" height="160" rx="12" fill="#fff"/><circle cx="160" cy="84" r="34" fill="'+b+'"/><rect x="110" y="136" width="100" height="8" rx="4" fill="'+a+'"/><rect x="124" y="152" width="72" height="6" rx="3" fill="#f1c9cc"/>';
 else if(k==="print")s+='<rect x="100" y="16" width="120" height="168" rx="6" fill="#fff"/><rect x="112" y="30" width="64" height="9" rx="4.5" fill="'+a+'"/><rect x="112" y="48" width="96" height="5" rx="2.5" fill="#f1c9cc"/><rect x="112" y="60" width="80" height="5" rx="2.5" fill="#f1c9cc"/><rect x="112" y="84" width="96" height="62" rx="4" fill="'+b+'"/><rect x="112" y="156" width="70" height="5" rx="2.5" fill="#f1c9cc"/>';
 else if(k==="ui")s+='<rect x="112" y="12" width="96" height="176" rx="16" fill="#fff"/><rect x="122" y="24" width="76" height="40" rx="8" fill="'+a+'"/><rect x="122" y="74" width="36" height="36" rx="8" fill="'+b+'"/><rect x="162" y="74" width="36" height="36" rx="8" fill="#f6dcde"/><rect x="122" y="120" width="76" height="8" rx="4" fill="#f6dcde"/><rect x="122" y="150" width="76" height="26" rx="13" fill="'+a+'"/>';
 else{s+='<rect x="40" y="20" width="240" height="160" rx="12" fill="#fff"/>';for(var j=0;j<5;j++){var bh=30+((i+j)*37)%80;s+='<rect x="'+(62+j*40)+'" y="'+(160-bh)+'" width="26" height="'+bh+'" rx="4" fill="'+(j%2?b:a)+'"/>';}}
 return s+'</svg>';
}
var home=document.getElementById("home"),gal=document.getElementById("gallery");
function render(slug){
 var c=cats[slug],h='',g='grid g3',list=null;
 if(c.kind==="social"){var im=document.querySelector("#home .t3 img");list=[{src:im?im.src:"",t:"Hello Monday post"}].concat(WORKS);}
 else if(c.kind==="data")list=WORKS2;
 else if(c.kind==="print")list=WORKS3;
 else if(c.kind==="ui")list=WORKS4;
 if(list){
  g+=" start";
  list.forEach(function(w){h+='<article class="glass work shot"><img src="'+w.src+'" alt="'+w.t+'" loading="lazy"><div class="body"><h3>'+w.t+'</h3></div></article>';});
 }else c.items.forEach(function(t,i){h+='<article class="glass work"><div class="thumb" style="background:linear-gradient(135deg,'+pal[i%6]+','+pal[(i+2)%6]+')">'+art(c.kind,i)+'</div><div class="body"><h3>'+t+'</h3><p>Sample image. Your real project goes here.</p></div></article>';});
 gal.innerHTML='<section><a class="back" href="#work">Back to all work</a><h2>'+c.title+'</h2><p class="sub">'+c.text+'</p><div class="'+g+'">'+h+'</div></section>';
}
function route(){
 var h=location.hash.slice(1);
 if(cats[h]){render(h);home.hidden=true;gal.hidden=false;window.scrollTo(0,0);}
 else{gal.hidden=true;home.hidden=false;var e=h&&document.getElementById(h);if(e)e.scrollIntoView();else window.scrollTo(0,0);}
}
document.querySelectorAll("#work .work").forEach(function(c,i){
 c.tabIndex=0;c.setAttribute("role","link");
 c.querySelector(".body").insertAdjacentHTML("beforeend",'<span class="more">View more samples</span>');
 c.addEventListener("click",function(){location.hash=order[i];});
 c.addEventListener("keydown",function(e){if(e.key==="Enter")location.hash=order[i];});
});
var lb=document.createElement("div");lb.id="lb";lb.hidden=true;lb.innerHTML='<img alt="">';document.body.appendChild(lb);
lb.addEventListener("click",function(){lb.hidden=true;});
document.addEventListener("keydown",function(e){if(e.key==="Escape")lb.hidden=true;});
gal.addEventListener("click",function(e){var im=e.target.closest(".shot img");if(im){lb.firstChild.src=im.src;lb.firstChild.alt=im.alt;lb.hidden=false;}});
window.addEventListener("hashchange",route);
route();
