// ===== NAVBAR =====
// aria-expanded on the hamburger button and aria-hidden on the menu keep
// screen readers in sync with the open/closed state (WCAG 4.1.2).
function toggleMenu(){
  const menu = document.getElementById('navMenu');
  const ham = document.getElementById('ham');
  const nowOpen = menu.classList.toggle('open');
  ham.classList.toggle('open', nowOpen);
  ham.setAttribute('aria-expanded', String(nowOpen));
  menu.setAttribute('aria-hidden', String(!nowOpen));
}
function closeMenu(){
  const menu = document.getElementById('navMenu');
  const ham = document.getElementById('ham');
  menu.classList.remove('open');
  ham.classList.remove('open');
  ham.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-hidden', 'true');
}
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const targetId = a.getAttribute('href');
    if(targetId.length>1){
      const t=document.querySelector(targetId);
      if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});closeMenu();}
    }
  });
});

// ===== BOOKING FORM -> WHATSAPP =====
function sendForm(){
  const n=document.getElementById('fn').value.trim();
  const p=document.getElementById('fp').value.trim();
  const ev=document.getElementById('fe').value;
  const d=document.getElementById('fd')?document.getElementById('fd').value:'';
  const m=document.getElementById('fm').value.trim();
  if(!n||!p||!ev){alert('कृपया नाव, मोबाईल आणि कार्यक्रम भरा.');return;}
  if(!/^[6-9]\d{9}$/.test(p)){alert('कृपया वैध 10 अंकी मोबाईल नंबर टाका.');return;}
  // Defensive length caps (belt-and-suspenders alongside the HTML maxlength
  // attributes) so a pasted wall of text can't produce a broken/oversized
  // wa.me URL. This never touches innerHTML, so there is no injection risk —
  // the text is only ever placed in a WhatsApp message via encodeURIComponent.
  const safeName = n.slice(0,80);
  const safeMsg = m.slice(0,500);
  let msg=`नमस्कार दीपक भाऊ!\n\nनाव: ${safeName}\nमोबाईल: ${p}\nकार्यक्रम: ${ev}`;
  if(d){msg+=`\nतारीख: ${d}`;}
  if(safeMsg){msg+=`\nसंदेश: ${safeMsg}`;}
  msg+=`\n\nकृपया बुकिंग करून द्या.`;
  window.open('https://wa.me/919860979884?text='+encodeURIComponent(msg),'_blank','noopener');
}

// ===== LIGHTBOX (gallery page) =====
let lbImages = [];
let lbIndex = 0;
let lbLastTrigger = null;
function openLightbox(src, index, imagesArr){
  lbImages = imagesArr || lbImages;
  lbIndex = index;
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  img.src = src;
  lb.classList.add('open');
  document.body.style.overflow='hidden';
  // ACCESSIBILITY: remember what had focus so it can be restored on close,
  // then move focus into the dialog so keyboard/screen-reader users land
  // somewhere sensible instead of "inside" a hidden page behind it.
  lbLastTrigger = document.activeElement;
  const closeBtn = lb.querySelector('.lightbox-close');
  if(closeBtn) closeBtn.focus();
}
function closeLightbox(){
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow='';
  if(lbLastTrigger && typeof lbLastTrigger.focus === 'function'){
    lbLastTrigger.focus();
  }
}
function lbNav(dir){
  if(!lbImages.length) return;
  lbIndex = (lbIndex + dir + lbImages.length) % lbImages.length;
  document.getElementById('lightbox-img').src = lbImages[lbIndex];
}
document.addEventListener('keydown', e=>{
  const lb = document.getElementById('lightbox');
  if(lb && lb.classList.contains('open')){
    if(e.key==='Escape') closeLightbox();
    if(e.key==='ArrowRight') lbNav(1);
    if(e.key==='ArrowLeft') lbNav(-1);
  }
});

// ===== GALLERY THUMBNAIL KEYBOARD ACCESS =====
// The masonry thumbnails use onclick on a <div> (kept as-is to avoid touching
// 37 near-identical blocks in gallery.html), which by default is invisible to
// keyboard/screen-reader users. Adding role="button" + tabindex="0" here puts
// them in the tab order and announces them correctly, and the keydown
// listener lets Enter/Space activate them exactly like a click (WCAG 2.1.1).
document.querySelectorAll('.masonry-item[onclick]').forEach(el=>{
  el.setAttribute('role','button');
  el.setAttribute('tabindex','0');
  if(!el.hasAttribute('aria-label')){
    const tag = el.querySelector('.gal-tag');
    if(tag) el.setAttribute('aria-label', tag.textContent.trim() + ' - मोठे करून पहा');
  }
  el.addEventListener('keydown', e=>{
    if(e.key==='Enter' || e.key===' '){
      e.preventDefault();
      el.click();
    }
  });
});
// ===== GALLERY FILTER =====
function filterGallery(cat, btn){
  document.querySelectorAll('.gal-filter-btn').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  document.querySelectorAll('.masonry-item').forEach(item=>{
    if(cat==='all' || item.getAttribute('data-cat')===cat){
      item.classList.remove('hide');
    } else {
      item.classList.add('hide');
    }
  });
}


// ===== REVIEW AUTO SLIDER =====

const reviewTrack=document.querySelector(".review-track");

if(reviewTrack){

reviewTrack.innerHTML+=reviewTrack.innerHTML;

let position=0;

function moveReviews(){

position++;

if(position>=reviewTrack.scrollWidth/2){

position=0;

}

reviewTrack.style.transform=`translateX(-${position}px)`;

requestAnimationFrame(moveReviews);

}

moveReviews();

reviewTrack.addEventListener("mouseenter",()=>{

reviewTrack.style.animationPlayState="paused";

});

}

// ===========================
// Animated Counter
// ===========================

const counters=document.querySelectorAll(".counter");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter=entry.target;

const target=+counter.dataset.target;

let count=0;

const speed=Math.ceil(target/80);

const update=()=>{

count+=speed;

if(count<target){

counter.innerText=count+"+";

requestAnimationFrame(update);

}else{

counter.innerText=target+"+";

}

}

update();

observer.unobserve(counter);

}

});

},{threshold:.5});

counters.forEach(counter=>{

observer.observe(counter);

});


// =======================
// FAQ
// =======================

document.querySelectorAll(".faq-question").forEach(btn=>{

btn.addEventListener("click",()=>{

const item=btn.parentElement;

const nowOpen=item.classList.toggle("active");

// Keep aria-expanded on the button and aria-hidden on the answer panel in
// sync with the visible state so screen-reader users get the same info
// sighted users get from the rotating chevron (WCAG 4.1.2).
btn.setAttribute("aria-expanded", String(nowOpen));

const answer=item.querySelector(".faq-answer");

if(answer) answer.setAttribute("aria-hidden", String(!nowOpen));

});

});