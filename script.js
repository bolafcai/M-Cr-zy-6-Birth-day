/* ============================================================
   CONFIG  —  edit everything about the site from right here
   ============================================================ */
const CONFIG = {
  herName: "Name",
  introMessages: ["For Someone Truly Special…", "This gift was made with love ❤️"],
  heroTagline: "You make the world brighter just by being in it.",

  birthDate: "26 · 07 · 2005",
  todayDate: "26 · 07 · 2026",
  age: 21,

  // put your song file inside an "music" folder next to this HTML file
  music: {
    songName: "Our Song",
    src: "music/song.mp3"
  },

  // put your photos inside an "images" folder next to this HTML file
  heroImage: "images/Hero.png",

  gallery: [
    { file: "4.jpeg", caption: "The day we met" },
    { file: "2.jpeg", caption: "That crazy road trip" },
    { file: "6.jpeg", caption: "Your smile, always" },
    { file: "5.jpeg", caption: "Late night talks" },
    { file: "1.jpeg", caption: "Celebrating together" },
    { file: "3.jpeg", caption: "Just us, being us" },
  ],

  // put your video files inside the same "images" folder
  videos: [
    { file: "video2.mp4", caption: "A little clip worth replaying" },
    { file: "video.mp4", caption: "Us, caught on camera" },
  ],

  reasons: [
    "Your Smile", "Your Kindness", "Your Beautiful Soul", "Your Laugh",
    "Your Personality", "Your Positive Energy", "Your Caring Heart", "Everything About You"
  ],
  reasonDetails: [
    "It lights up every room the second you walk in.",
    "You make people feel safe just by being near you.",
    "There's a gentleness in you the world needs more of.",
    "It's contagious, and honestly one of my favorite sounds.",
    "Uniquely, wonderfully, irreplaceably you.",
    "You turn ordinary days into good ones.",
    "You show up for the people you love, every time.",
    "Simply put — the world is better with you in it."
  ],

  // the little "treasure hunt" clues between some pages — edit the answers!
  riddles: [
    {
      id: "riddle1",
      question: "Before we go on… what's the nickname only I call you?",
      answer: "3064",
      hint: "Think of what I whisper when you laugh."
    },
    {
      id: "riddle2",
      question: "One more secret before the letter… where was our first date?",
      answer: "2675",
      hint: "Coffee, nerves, and a lot of smiling."
    }
  ],

  letterGreeting: "My dearest,",
  letterLines: [
    "On this day, I just want you to know how much you mean to me.",
    "",
    "Every year with you is a gift, and this one is no different —",
    "here's to more laughter, more memories, and more moments",
    "that make life feel this good.",
    "",
    "Happy birthday, M Cräzy 6 👼. I hope today feels exactly as special as you are.",
    "",
    "With all my love."
  ],

  // put your 3 gift photos inside the "images" folder
  gifts: [
    { file: "gift1.jpeg", label: "The Mystery Box" },
    { file: "gift2.jpeg", label: "The Golden Ribbon" },
    { file: "gift3.jpeg", label: "The Heart Box" },
  ],
  giftRevealMessage: "🎉 Good choice! Tomorrow, this will finally be yours.",

  finalLines: [
    { text: "✨ Happy Birthday, M Cräzy 6 👼 ✨", cls: "big" },
    { text: "May every dream in your heart come true.", cls: "" },
    { text: "Wishing you happiness, success, beautiful memories, and endless smiles.", cls: "" },
    { text: "Made with ❤️", cls: "" },
    { text: "Especially For You", cls: "" }
  ]
};
// apply the name into any {{HER_NAME}}-style slots
CONFIG.finalLines[1].text = CONFIG.herName;
document.title = "Happy Birthday, " + CONFIG.herName;

/* ============================================================
   UTILITIES
   ============================================================ */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $  = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

/* ============================================================
   STARFIELD CANVAS
   ============================================================ */
(function starfield(){
  const canvas = $('#bg-canvas');
  const ctx = canvas.getContext('2d');
  let w,h,stars=[],particles=[];

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight * (document.body.scrollHeight > window.innerHeight ? 1 : 1);
    h = canvas.height = window.innerHeight;
  }
  function initStars(){
    stars = Array.from({length: Math.min(160, Math.floor(w*h/9000))}, () => ({
      x: Math.random()*w, y: Math.random()*h, r: Math.random()*1.4+.2,
      tw: Math.random()*Math.PI*2, speed: Math.random()*.4+.15
    }));
    particles = Array.from({length: 40}, () => ({
      x: Math.random()*w, y: Math.random()*h, r: Math.random()*2+.5,
      vy: -(Math.random()*.25+.05), vx: (Math.random()-.5)*.15, o: Math.random()*.5+.1
    }));
  }
  window.addEventListener('resize', () => { resize(); initStars(); });
  resize(); initStars();

  function frame(t){
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    stars.forEach(s => {
      const a = .4 + Math.sin(t*.001*s.speed + s.tw)*.4 + .2;
      ctx.globalAlpha = Math.max(0, a);
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fill();
    });
    ctx.fillStyle = 'rgba(243,198,107,0.55)';
    particles.forEach(p => {
      p.y += p.vy; p.x += p.vx;
      if(p.y < -10){ p.y = h+10; p.x = Math.random()*w; }
      ctx.globalAlpha = p.o;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    if(!reduceMotion) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* floating hearts field */
(function heartsField(){
  const field = $('#heartsField');
  const count = reduceMotion ? 0 : 10;
  for(let i=0;i<count;i++){
    const el = document.createElement('i');
    el.innerHTML = '&#10084;';
    el.style.left = Math.random()*100 + 'vw';
    el.style.animationDuration = (14 + Math.random()*12) + 's';
    el.style.animationDelay = (Math.random()*14) + 's';
    el.style.fontSize = (10 + Math.random()*10) + 'px';
    field.appendChild(el);
  }
})();

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
if(!reduceMotion && matchMedia('(hover:hover)').matches){
  const glow = $('#cursor-glow');
  let mx=innerWidth/2,my=innerHeight/2,gx=mx,gy=my;
  window.addEventListener('mousemove', e => {
    mx=e.clientX; my=e.clientY;
    if(Math.random() < .12){
      const s = document.createElement('div');
      s.className='sparkle-trail';
      s.style.left = mx+'px'; s.style.top = my+'px';
      document.body.appendChild(s);
      setTimeout(()=>s.remove(), 900);
    }
  });
  (function loop(){
    gx += (mx-gx)*.28; gy += (my-gy)*.28;
    glow.style.left = gx+'px'; glow.style.top = gy+'px';
    requestAnimationFrame(loop);
  })();
  window.addEventListener('click', e => {
    for(let i=0;i<5;i++){
      const h = document.createElement('div');
      h.className = 'click-heart';
      h.innerHTML = '&#10084;';
      const ang = Math.random()*Math.PI*2, dist = 30+Math.random()*40;
      h.style.setProperty('--dx', Math.cos(ang)*dist+'px');
      h.style.setProperty('--dy', Math.sin(ang)*dist+'px');
      h.style.left = e.clientX+'px'; h.style.top = e.clientY+'px';
      document.body.appendChild(h);
      setTimeout(()=>h.remove(), 850);
    }
  });
}

/* button ripple */
document.addEventListener('click', e => {
  const btn = e.target.closest('.glow-btn');
  if(!btn) return;
  const r = document.createElement('span');
  r.className='ripple';
  const rect = btn.getBoundingClientRect();
  r.style.left = (e.clientX-rect.left)+'px'; r.style.top = (e.clientY-rect.top)+'px';
  r.style.width = r.style.height = '10px';
  btn.appendChild(r);
  setTimeout(()=>r.remove(), 650);
});

/* ============================================================
   LOADING SCREEN — runs automatically, first thing the visitor sees
   ============================================================ */
function startLoading(){
  const ring = $('#loaderRing'), pct = $('#loaderPct'), circumference = 427;
  const continueBtn = $('#loading-continue');
  ring.style.strokeDashoffset = circumference;
  pct.textContent = '0%';
  continueBtn.classList.remove('show');
  let progress = 0;
  const timer = setInterval(() => {
    progress += Math.random()*9 + 3;
    if(progress >= 100){ progress = 100; clearInterval(timer); continueBtn.classList.add('show'); }
    ring.style.strokeDashoffset = circumference - (circumference*progress/100);
    pct.textContent = Math.floor(progress) + '%';
  }, 220);
}
startLoading();

$('#loading-continue').addEventListener('click', () => {
  $('#screen-loading').classList.remove('active');
  setTimeout(() => {
    $('#screen-intro').classList.add('active');
    runIntroAnimation();
  }, 150);
});

/* ============================================================
   INTRO SCREEN SEQUENCE
   ============================================================ */
function runIntroAnimation(){
  const line1 = $('#intro-line1'), line2 = $('#intro-line2'), btnWrap = $('#intro-btn-wrap');

  // reset to the very first frame
  line1.style.transition = 'none';
  line1.style.display = 'block'; line1.style.opacity = '1'; line1.style.transform = 'none';
  line2.style.display = 'none'; line2.style.opacity = '0';
  btnWrap.style.display = 'none';

  setTimeout(() => {
    line1.style.transition = 'opacity .8s ease, transform .8s ease';
    line1.style.opacity = '0'; line1.style.transform = 'translateY(-14px)';
    setTimeout(() => {
      line1.style.display = 'none';
      line2.style.display = 'block';
      line2.style.animation = 'none'; void line2.offsetWidth;
      line2.style.animation = 'lineIn 1s var(--ease-silk) forwards';
    }, 800);
  }, 2000);

  setTimeout(() => { btnWrap.style.display = 'block'; }, 4000);
}

$('#btn-open-surprise').addEventListener('click', () => {
  const audio = $('#bg-audio');
  audio.currentTime = 0;
  audio.play().catch(() => {}); // starts here, on the user's own click, and keeps looping through the whole journey

  $('#screen-intro').classList.remove('active');
  const curtain = $('#fade-curtain');
  curtain.classList.add('show');
  setTimeout(() => {
    revealHero();
    setTimeout(() => curtain.classList.remove('show'), 60);
  }, 500);
});

/* ============================================================
   HERO REVEAL
   ============================================================ */
let heroRevealed = false;
function revealHero(){
  $('#hero').classList.add('active');
  $('#progress-dots').classList.add('show');
  updateDots('hero');
  const portrait = $('#heroPortrait');
  portrait.classList.add('in');

  // small chime via WebAudio (soft, generated — no external file needed)
  playChime();

  setTimeout(() => {
    $('#heroLine1').classList.add('in');
    setTimeout(() => {
      $('#heroLine2').classList.add('in');
      setTimeout(() => {
        $('#heroLine3').classList.add('in');
        setTimeout(() => {
          $('#heroBtnWrap').classList.add('in');
          $('#music-player').classList.add('show');
        }, 500);
      }, 500);
    }, 500);
  }, 1600);

  heroRevealed = true;
}

function playChime(){
  if(reduceMotion) return;
  try{
    const ctxA = new (window.AudioContext||window.webkitAudioContext)();
    const notes = [880, 1108, 1318];
    notes.forEach((f,i) => {
      const o = ctxA.createOscillator(), g = ctxA.createGain();
      o.type='sine'; o.frequency.value=f;
      o.connect(g); g.connect(ctxA.destination);
      const start = ctxA.currentTime + i*.18;
      g.gain.setValueAtTime(0, start);
      g.gain.linearRampToValueAtTime(.05, start+.05);
      g.gain.exponentialRampToValueAtTime(.0001, start+1.1);
      o.start(start); o.stop(start+1.2);
    });
  }catch(e){ /* audio not available */ }
}

/* ============================================================
   POPULATE GALLERY / REASONS / LETTER / FINAL FROM CONFIG
   ============================================================ */
$('#heroImg').src = CONFIG.heroImage;

const gallery = $('#gallery');
CONFIG.gallery.forEach((item, i) => {
  const card = document.createElement('button');
  card.className = 'polaroid';
  card.style.setProperty('--rot', ((i%2?1:-1) * (2+Math.random()*3)) + 'deg');
  card.style.setProperty('--delay', (i*0.3) + 's');
  card.setAttribute('aria-label', 'Open photo: ' + item.caption);
  card.dataset.index = i;
  card.innerHTML = `
    <div class="frame">
      <img src="images/${item.file}" alt="${item.caption}" loading="lazy"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="frame-fallback"><span>${item.file}<br><small style="opacity:.7">place in /images</small></span></div>
    </div>
    <p class="caption">${item.caption}</p>`;
  card.addEventListener('click', () => openLightbox(i));
  gallery.appendChild(card);
});

// two video memories, shown alongside the photos
CONFIG.videos.forEach((item, i) => {
  const card = document.createElement('div');
  card.className = 'polaroid video-card';
  card.style.setProperty('--rot', ((i%2?-1:1) * (2+Math.random()*3)) + 'deg');
  card.style.setProperty('--delay', ((CONFIG.gallery.length+i)*0.3) + 's');
  card.innerHTML = `
    <div class="frame">
      <video src="images/${item.file}" controls preload="metadata"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"></video>
      <div class="frame-fallback"><span>${item.file}<br><small style="opacity:.7">place in /images</small></span></div>
    </div>
    <p class="caption">${item.caption}</p>`;
  gallery.appendChild(card);
});

const reasonsGrid = $('#reasonsGrid');
CONFIG.reasons.forEach((r, i) => {
  const card = document.createElement('button');
  card.className = 'heart-card';
  card.style.setProperty('--delay', (i*0.25)+'s');
  card.setAttribute('aria-label', 'Reveal reason: ' + r);
  card.innerHTML = `
    <div class="card-inner">
      <div class="card-face card-front"><span class="icon">&#10084;&#65039;</span></div>
      <div class="card-face card-back"><span class="reason-title">${r}</span><span class="reason-detail">${CONFIG.reasonDetails[i]||''}</span></div>
    </div>`;
  card.addEventListener('click', (e) => {
    card.classList.toggle('flipped');
    if(card.classList.contains('flipped')) burstHearts(e.currentTarget);
  });
  reasonsGrid.appendChild(card);
});

function burstHearts(el){
  const rect = el.getBoundingClientRect();
  for(let i=0;i<8;i++){
    const h = document.createElement('span');
    h.className = 'heart-pop'; h.innerHTML = '&#10084;';
    const ang = Math.random()*Math.PI*2, dist = 30+Math.random()*50;
    h.style.setProperty('--dx', Math.cos(ang)*dist+'px');
    h.style.setProperty('--dy', Math.sin(ang)*dist+'px');
    h.style.left = (rect.width/2)+'px'; h.style.top=(rect.height/2)+'px';
    el.appendChild(h);
    setTimeout(()=>h.remove(), 1000);
  }
}

$('#letterGreeting').textContent = CONFIG.letterGreeting;
$('#birthDateVal').textContent = CONFIG.birthDate;
$('#todayDateVal').textContent = CONFIG.todayDate;

/* ---------------- GIFT CHOICE ---------------- */
const giftGrid = $('#giftGrid');
CONFIG.gifts.forEach((gift, i) => {
  const card = document.createElement('button');
  card.className = 'gift-card';
  card.type = 'button';
  card.style.setProperty('--delay', (i*0.3)+'s');
  card.setAttribute('aria-label', 'Choose gift: ' + gift.label);
  card.innerHTML = `
    <img src="images/${gift.file}" alt="${gift.label}"
         onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
    <div class="gift-fallback" style="display:none;">${gift.file}<br><small style="opacity:.7">place in /images</small></div>
    <span class="ribbon-v" aria-hidden="true"></span>
    <span class="ribbon-h" aria-hidden="true"></span>
    <span class="label">${gift.label}</span>`;
  card.addEventListener('click', () => chooseGift(card));
  giftGrid.appendChild(card);
});

function chooseGift(card){
  $$('.gift-card', giftGrid).forEach(c => {
    c.classList.remove('chosen');
    if(c !== card) c.classList.add('disabled');
  });
  card.classList.add('chosen');
  const msg = $('#giftMessage');
  msg.textContent = CONFIG.giftRevealMessage;
  msg.classList.add('show');
  if(typeof confetti === 'function' && !reduceMotion){
    const rect = card.getBoundingClientRect();
    confetti({
      particleCount: 60, spread: 70, startVelocity: 28, gravity: 1, scalar: .8,
      origin: { x: (rect.left+rect.width/2)/innerWidth, y: (rect.top+rect.height/2)/innerHeight },
      colors: ['#f3c66b','#ff8fb3','#9b7bff']
    });
  }
}

/* ---------------- 3D TILT INTERACTION for cards ---------------- */
function addTilt(el, maxTilt, lift, scale){
  let raf = null;
  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left)/rect.width - .5;
    const py = (e.clientY - rect.top)/rect.height - .5;
    if(raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const rx = (-py * maxTilt).toFixed(2);
      const ry = (px * maxTilt).toFixed(2);
      el.style.transform = `translateY(${lift}px) scale(${scale}) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
  });
  el.addEventListener('mouseleave', () => {
    if(raf) cancelAnimationFrame(raf);
    el.style.transform = '';
  });
}
if(!reduceMotion && matchMedia('(hover:hover)').matches){
  $$('.polaroid').forEach(el => addTilt(el, 10, -8, 1.06));
  $$('.heart-card').forEach(el => addTilt(el, 8, -6, 1.04));
  $$('.gift-card').forEach(el => addTilt(el, 9, -8, 1.05));
}

const finalLines = $('#finalLines');
CONFIG.finalLines.forEach(l => {
  const p = document.createElement('p');
  p.className = 'final-line' + (l.cls ? ' '+l.cls : '');
  p.textContent = l.text;
  finalLines.appendChild(p);
});

/* ============================================================
   LIGHTBOX
   ============================================================ */
let lbIndex = 0;
const lightbox = $('#lightbox');
function openLightbox(i){
  lbIndex = i; updateLightbox(); lightbox.classList.add('open');
}
function updateLightbox() {
    const item = CONFIG.gallery[lbIndex];

    const img = document.getElementById("lbImage");
    img.src = "images/" + item.file;
    img.alt = item.caption;

    document.getElementById("lbImgLabel").textContent = item.file;
    document.getElementById("lbCaption").textContent = item.caption;
}
$('#lbClose').addEventListener('click', () => lightbox.classList.remove('open'));
$('#lbPrev').addEventListener('click', () => { lbIndex = (lbIndex-1+CONFIG.gallery.length)%CONFIG.gallery.length; updateLightbox(); });
$('#lbNext').addEventListener('click', () => { lbIndex = (lbIndex+1)%CONFIG.gallery.length; updateLightbox(); });
lightbox.addEventListener('click', e => { if(e.target === lightbox) lightbox.classList.remove('open'); });
document.addEventListener('keydown', e => {
  if(!lightbox.classList.contains('open')) return;
  if(e.key==='Escape') lightbox.classList.remove('open');
  if(e.key==='ArrowLeft') $('#lbPrev').click();
  if(e.key==='ArrowRight') $('#lbNext').click();
});
// basic swipe support
let touchX=null;
lightbox.addEventListener('touchstart', e => touchX = e.touches[0].clientX);
lightbox.addEventListener('touchend', e => {
  if(touchX===null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if(dx > 50) $('#lbPrev').click();
  if(dx < -50) $('#lbNext').click();
  touchX = null;
});

/* ============================================================
   PANEL NAVIGATION  —  each section stays put until "Continue"/"Back"
   is clicked, a dot is chosen, an arrow key is pressed, or the user swipes
   ============================================================ */
const PANEL_IDS = ['hero','agepage','riddle1','memories','reasons','riddle2','letter','giftpage','final'];
const RIDDLE_IDS = CONFIG.riddles.map(r => r.id);
let solvedRiddles = new Set();

// build the progress dots once
const dotsNav = $('#progress-dots');
PANEL_IDS.forEach((id, i) => {
  const panelEl = document.getElementById(id);
  const dot = document.createElement('button');
  dot.className = 'dot-nav-item';
  dot.type = 'button';
  dot.setAttribute('aria-label', 'Go to ' + (panelEl.dataset.pageName || 'Hero'));
  dot.addEventListener('click', () => goToIndex(i));
  dotsNav.appendChild(dot);
});

function updateDots(activeId){
  const idx = PANEL_IDS.indexOf(activeId);
  $$('.dot-nav-item', dotsNav).forEach((d,i) => d.classList.toggle('active', i===idx));
}

function showPanel(panel, direction){
  const current = $('.panel.active');

  if(!direction){
    if(current && current !== panel){
      const curIdx = PANEL_IDS.indexOf(current.id);
      const targetIdx = PANEL_IDS.indexOf(panel.id);
      direction = targetIdx > curIdx ? 'next' : 'prev';
    } else {
      direction = 'next';
    }
  }

  // position the incoming panel just off-screen (instant, no transition) before revealing it
  panel.classList.remove('exit-left','exit-right','enter-left','enter-right');
  panel.classList.add(direction === 'prev' ? 'enter-left' : 'enter-right');
  void panel.offsetWidth; // force a reflow so the offset position is committed without animating

  if(current && current !== panel){
    current.classList.remove('enter-left','enter-right');
    current.classList.add(direction === 'prev' ? 'exit-right' : 'exit-left');
    current.classList.remove('active');
  }

  requestAnimationFrame(() => {
    panel.classList.add('active');
    panel.classList.remove('enter-left','enter-right');
  });

  panel.scrollTop = 0;
  $$('.reveal', panel).forEach((el,i) => {
    el.classList.remove('in');
    setTimeout(()=>el.classList.add('in'), 260 + i*70);
  });
  if(panel.id === 'letter') setTimeout(typeLetter, 300);
  if(panel.id === 'final') setTimeout(runFinale, 300);
  if(panel.id === 'agepage') setTimeout(animateAge, 300);
  if(RIDDLE_IDS.includes(panel.id)) setTimeout(() => $('#'+panel.id+'-input').focus(), 700);

  const label = $('#page-label'), name = panel.dataset.pageName;
  if(name){
    $('#pageLabelText').textContent = name;
    label.classList.add('show');
  } else {
    label.classList.remove('show');
  }
  updateDots(panel.id);
}

function activePanelIndex(){
  return PANEL_IDS.findIndex(id => document.getElementById(id).classList.contains('active'));
}

// can't jump past an unsolved riddle — everything before the target must be clear
function canReach(fromIdx, toIdx){
  if(toIdx <= fromIdx) return true;
  for(let k = fromIdx; k < toIdx; k++){
    const id = PANEL_IDS[k];
    if(RIDDLE_IDS.includes(id) && !solvedRiddles.has(id)) return false;
  }
  return true;
}

function goToIndex(i){
  if(i < 0 || i >= PANEL_IDS.length) return;
  const cur = activePanelIndex();
  if(cur > -1 && !canReach(cur, i)) return;
  showPanel(document.getElementById(PANEL_IDS[i]));
}
function nextPanel(){ const i = activePanelIndex(); if(i > -1) goToIndex(i+1); }
function prevPanel(){ const i = activePanelIndex(); if(i > -1) goToIndex(i-1); }

$$('[data-scroll-next]').forEach(btn => btn.addEventListener('click', nextPanel));
$$('[data-scroll-prev]').forEach(btn => btn.addEventListener('click', prevPanel));

/* ---------------- RIDDLE GATES ---------------- */
CONFIG.riddles.forEach(riddle => {
  $('#'+riddle.id+'-question').textContent = riddle.question;
  const form = $('#'+riddle.id+'-form');
  const input = $('#'+riddle.id+'-input');
  const feedback = $('#'+riddle.id+'-feedback');
  const panelEl = $('#'+riddle.id);
  let attempts = 0;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const val = input.value.trim().toLowerCase();
    if(val && val === riddle.answer.trim().toLowerCase()){
      solvedRiddles.add(riddle.id);
      feedback.textContent = "That's it… ✨";
      feedback.className = 'riddle-feedback correct';
      setTimeout(() => nextPanel(), 700);
    } else {
      attempts++;
      panelEl.classList.remove('shake'); void panelEl.offsetWidth;
      panelEl.classList.add('shake');
      feedback.className = 'riddle-feedback wrong';
      feedback.textContent = attempts >= 2 ? 'Hint: ' + riddle.hint : 'Not quite… try again.';
      input.value = '';
      input.focus();
    }
  });
});

// keyboard arrows
document.addEventListener('keydown', e => {
  if(lightbox.classList.contains('open')) return; // lightbox has its own arrow handling
  if(document.activeElement && document.activeElement.tagName === 'INPUT') return; // don't hijack typing
  if(e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  if(activePanelIndex() === -1) return; // still on intro/loading screens
  if(e.key === 'ArrowRight') nextPanel();
  if(e.key === 'ArrowLeft') prevPanel();
});

// swipe gestures between sections
(function swipeNav(){
  let sx = null, sy = null;
  document.addEventListener('touchstart', e => {
    if(lightbox.classList.contains('open') || activePanelIndex() === -1) { sx = null; return; }
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, { passive:true });
  document.addEventListener('touchend', e => {
    if(sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if(Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4){
      if(dx < 0) nextPanel(); else prevPanel();
    }
    sx = null; sy = null;
  }, { passive:true });
})();

/* ============================================================
   AGE COUNT-UP
   ============================================================ */
let ageAnimating = false;
function animateAge(){
  if(ageAnimating) return; ageAnimating = true;
  const el = $('#ageNumber');
  const target = CONFIG.age;
  if(reduceMotion){ el.textContent = target; ageAnimating = false; return; }
  const duration = 1400;
  const start = performance.now();
  function step(now){
    const p = Math.min(1, (now-start)/duration);
    const eased = 1 - Math.pow(1-p, 3);
    el.textContent = Math.round(eased * target);
    if(p < 1){ requestAnimationFrame(step); }
    else { el.textContent = target; ageAnimating = false; }
  }
  requestAnimationFrame(step);
}
let letterTyped = false;
function typeLetter(){
  if(letterTyped) return; letterTyped = true;
  const target = $('#letter-text');
  const full = CONFIG.letterLines.join('\n');
  let i = 0;
  target.textContent = '';
  const cursor = document.createElement('span');
  cursor.className = 'type-cursor';
  target.after(cursor);
  const speed = reduceMotion ? 0 : 24;
  function step(){
    if(i <= full.length){
      target.textContent = full.slice(0,i);
      i++;
      setTimeout(step, speed + (Math.random()*20));
    } else {
      cursor.remove();
    }
  }
  step();
}

/* ============================================================
   FINAL CELEBRATION
   ============================================================ */
let finaleRun = false;
function runFinale(){
  if(finaleRun) return; finaleRun = true;
  const lines = $$('.final-line');
  lines.forEach((l,i) => setTimeout(()=>l.classList.add('in'), i*750));

  if(!reduceMotion){
    launchBalloons();
    fireworksLoop();
    confettiFall();
  }
}

function launchBalloons(){
  const colors = ['#ff8fb3','#f3c66b','#9b7bff','#6be0d8'];
  const wrap = $('#final');
  let n = 0;
  const timer = setInterval(() => {
    if(n++ > 14){ clearInterval(timer); return; }
    const b = document.createElement('div');
    b.className = 'balloon';
    const size = 34 + Math.random()*26;
    b.style.width = size+'px'; b.style.height = (size*1.25)+'px';
    b.style.left = (Math.random()*90)+'%';
    b.style.background = `radial-gradient(circle at 32% 28%, rgba(255,255,255,.55), ${colors[n%colors.length]} 55%, ${colors[n%colors.length]})`;
    b.style.setProperty('--drift', (Math.random()*80-40)+'px');
    b.style.animation = `riseBalloon ${9+Math.random()*6}s ease-in forwards`;
    wrap.appendChild(b);
    setTimeout(()=>b.remove(), 16000);
  }, 500);
}

let fireworksTimer = null;
function fireworksLoop(){
  if(typeof confetti !== 'function' || fireworksTimer) return;
  const colors = [['#f3c66b','#ffe6ad'],['#ff8fb3','#ffd1e0'],['#9b7bff','#c9b6ff'],['#ffffff','#f3c66b']];
  let count = 0;
  fireworksTimer = setInterval(() => {
    if(count++ > 9){ clearInterval(fireworksTimer); return; }
    const pair = colors[count % colors.length];
    confetti({
      particleCount: 70,
      startVelocity: 32,
      spread: 360,
      ticks: 90,
      gravity: .9,
      decay: .92,
      origin: { x: .15 + Math.random()*.7, y: .25 + Math.random()*.35 },
      colors: pair,
      scalar: .9
    });
  }, 900);
}

function confettiFall(){
  if(typeof confetti !== 'function') return;
  const duration = 6000, end = Date.now() + duration;
  (function frame(){
    confetti({ particleCount: 3, angle: 60, spread: 60, origin:{x:0}, colors:['#f3c66b','#ff8fb3','#9b7bff'] });
    confetti({ particleCount: 3, angle: 120, spread: 60, origin:{x:1}, colors:['#f3c66b','#ff8fb3','#9b7bff'] });
    if(Date.now() < end) requestAnimationFrame(frame);
  })();
}

/* ============================================================
   MUSIC PLAYER LOGIC
   ============================================================ */
(function musicPlayer(){
  const audio = $('#bg-audio'), toggle = $('#play-toggle'), vinyl = $('#vinyl');
  const playIcon = $('#playIcon'), pauseIcon = $('#pauseIcon');
  const progress = $('#music-progress'), volume = $('#music-volume');
  $('#songName').textContent = CONFIG.music.songName;
  if(CONFIG.music.src) audio.src = CONFIG.music.src;
  volume.addEventListener('input', () => { audio.volume = volume.value/100; });
  audio.volume = .7;

  function tryPlay(){
    return audio.play().catch(() => {
      // file missing or autoplay blocked — still flip the UI so the button feels responsive
      vinyl.classList.toggle('playing');
      playIcon.style.display = playIcon.style.display==='none' ? 'block':'none';
      pauseIcon.style.display = pauseIcon.style.display==='none' ? 'block':'none';
    });
  }

  toggle.addEventListener('click', () => {
    if(audio.paused){ tryPlay(); } else { audio.pause(); }
  });
  audio.addEventListener('play', () => {
    vinyl.classList.add('playing');
    playIcon.style.display='none'; pauseIcon.style.display='block';
  });
  audio.addEventListener('pause', () => {
    vinyl.classList.remove('playing');
    playIcon.style.display='block'; pauseIcon.style.display='none';
  });
  audio.addEventListener('timeupdate', () => {
    if(audio.duration) progress.value = (audio.currentTime/audio.duration)*100;
  });
  progress.addEventListener('input', () => {
    if(audio.duration) audio.currentTime = (progress.value/100)*audio.duration;
  });
})();

/* ============================================================
   REPLAY
   ============================================================ */
$('#btn-replay').addEventListener('click', () => {
  $$('.panel').forEach(p => p.classList.remove('active'));
  $$('.reveal').forEach(el => el.classList.remove('in'));
  $('#page-label').classList.remove('show');
  $('#progress-dots').classList.remove('show');
  $('#heroPortrait').classList.remove('in');
  $$('.final-line').forEach(el => el.classList.remove('in'));
  $$('.heart-card').forEach(el => el.classList.remove('flipped'));
  letterTyped = false; finaleRun = false; heroRevealed = false; ageAnimating = false;
  $('#letter-text').textContent = '';
  $('#ageNumber').textContent = '0';
  $('#music-player').classList.remove('show');
  const audio = $('#bg-audio'); audio.pause(); audio.currentTime = 0;
  $$('.balloon').forEach(b=>b.remove());
  if(fireworksTimer){ clearInterval(fireworksTimer); fireworksTimer=null; }

  // reset the riddles so they must be solved again
  solvedRiddles = new Set();
  CONFIG.riddles.forEach(r => {
    $('#'+r.id+'-input').value = '';
    $('#'+r.id+'-feedback').textContent = '\u00a0';
    $('#'+r.id+'-feedback').className = 'riddle-feedback';
    $('#'+r.id).classList.remove('shake');
  });

  // reset the gift choice
  $$('.gift-card', giftGrid).forEach(c => c.classList.remove('chosen','disabled'));
  $('#giftMessage').classList.remove('show');
  $('#giftMessage').textContent = '\u00a0';

  // back to the very beginning: the loading screen, exactly like a fresh page load
  $('#screen-intro').classList.remove('active');
  $('#screen-loading').classList.add('active');
  startLoading();
});
