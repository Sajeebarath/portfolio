const toggle = document.getElementById('theme');
function setTheme(light) {
  document.body.classList.toggle('light', light);
  toggle.textContent = light ? '☾' : '☀';
  toggle.title = light ? 'Switch to dark mode' : 'Switch to light mode';
  toggle.setAttribute('aria-label', toggle.title);
}
let light = false;
try { light = localStorage.getItem('sajee-theme') === 'light'; } catch {}
setTheme(light);
toggle.addEventListener('click', () => {
  const next = !document.body.classList.contains('light');
  setTheme(next);
  try { localStorage.setItem('sajee-theme', next ? 'light' : 'dark'); } catch {}
});

const messageForm = document.querySelector('#message-form');
messageForm.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(messageForm);
  const sender = data.get('sender').trim();
  const email = data.get('reply').trim();
  const subject = data.get('topic').trim();
  const body = data.get('message').trim() + '\n\n' + sender + '\n' + email;
  if (event.submitter?.value === 'email') {
    location.href = 'mailto:sajeebarathsuntharalingam@gmail.com?subject='
      + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  } else {
    window.open('https://wa.me/94750475386?text=' + encodeURIComponent(subject + '\n\n' + body), '_blank', 'noopener');
  }
});

// Build the download from the bundled PDF in the click gesture, including offline.
const pdfData = document.querySelector('#cv-data').textContent.trim();
let cvUrl;
for (const link of document.querySelectorAll('a[download]')) {
  link.addEventListener('click', event => {
    event.preventDefault();
    if (!cvUrl) {
      const bytes = Uint8Array.from(atob(pdfData), char => char.charCodeAt(0));
      cvUrl = URL.createObjectURL(new Blob([bytes], { type: 'application/octet-stream' }));
    }
    const save = document.createElement('a');
    save.href = cvUrl;
    save.download = link.download;
    document.body.append(save);
    save.click();
    save.remove();
  });
}

const popup = document.querySelector('#popover');
const photo = popup.querySelector('.popphoto');
const action = popup.querySelector('.poplink');

for (const trigger of document.querySelectorAll('[data-title], [data-profile], [data-project], .wa')) { 
  
  trigger.addEventListener('click', event => {
    if (trigger.classList.contains('wa')) {
  event.preventDefault();

  popup.querySelector('.case-content').replaceChildren();
  popup.classList.remove('case-popup', 'certificate-popup', 'tool-popup');

  popup.querySelector('h2').textContent = 'Connect on WhatsApp';
  popup.querySelector('.popnote').textContent =
    'Feel free to contact me directly through WhatsApp.';

  photo.hidden = true;
  popup.querySelector('.certpreview').hidden = true;
  popup.querySelector('.toolpreview').hidden = true;

  action.hidden = false;
  action.href = trigger.href;
  action.textContent = 'Continue to WhatsApp';
  action.target = '_blank';
  action.rel = 'noopener';

  popup.showModal();
  return;
}
    const profile = trigger.hasAttribute('data-profile');
    const project = trigger.closest('.card');
    const caseContent = popup.querySelector('.case-content');
    caseContent.replaceChildren();
    const slug = trigger.dataset.project;
    const caseTitle = slug ? project.querySelector('h3').textContent : '';
    if (slug) caseContent.append(document.getElementById('case-' + slug).content.cloneNode(true));
    popup.classList.toggle('case-popup', Boolean(slug));
    popup.classList.toggle('certificate-popup', Boolean(trigger.dataset.preview));
    popup.querySelector('h2').textContent = profile ? 'Sajeebarath Suntharalingam' : caseTitle || trigger.dataset.title;
    popup.querySelector('.popnote').textContent = profile
      ? 'Cyber Security undergraduate at SLIIT with a strong interest in application security, network defence, vulnerability assessment and digital forensics. I enjoy building practical security projects and exploring ways to identify, investigate and prevent cyber threats.'
      : slug ? project.querySelector('p').textContent : trigger.dataset.note;
    const preview = popup.querySelector('.certpreview');
    preview.hidden = !trigger.dataset.preview;
    if (!preview.hidden) preview.src = trigger.dataset.preview;
    photo.hidden = !profile;
    const toolPreview = popup.querySelector('.toolpreview');
    const toolLogo = trigger.matches('.skill') ? trigger.querySelector('img') : null;
    toolPreview.hidden = !toolLogo;
    if (toolLogo) { toolPreview.src = toolLogo.src; toolPreview.alt = trigger.dataset.title + ' logo'; }
    popup.classList.toggle('tool-popup', Boolean(toolLogo));
    const destination = slug ? project.querySelector('.repo')?.href : trigger.href;
    action.hidden = !destination && !profile;
    if (!action.hidden) {
      action.href = profile ? '#contact' : destination;
      action.textContent = profile ? 'Get in touch' : slug ? 'View repository' : trigger.dataset.section ? 'Go to section' : trigger.dataset.title === 'Email' ? 'Compose email' : trigger.dataset.preview ? 'View certificate PDF' : 'Open ' + trigger.dataset.title;
      action.target = profile || trigger.dataset.section || trigger.protocol === 'mailto:' ? '_self' : '_blank';
      action.rel = 'noopener';
    }
    popup.showModal();
  });
}
popup.querySelector('.closepop').addEventListener('click', () => popup.close());
action.addEventListener('click', () => popup.close());
popup.addEventListener('click', event => {
  const bounds = popup.getBoundingClientRect();
  if (event.target === popup && (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom)) popup.close();
});

const composer = document.getElementById('composer');
document.getElementById('compose').addEventListener('click', () => composer.showModal());
composer.querySelector('.closepop').addEventListener('click', () => composer.close());
function shine(element) {
  if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  element.classList.remove('glint');
  void element.offsetWidth;
  element.classList.add('glint');
}
document.addEventListener('pointerdown', event => {
  shine(event.target.closest('.skill, .cert, .portrait, .hero-name, .identity, .message-invite, .footlinks a, .message button'));
});
document.addEventListener('animationend', event => {
  if (event.animationName === 'touchglow') event.target.classList.remove('glint');
});

// Cyber Fusion: no external dependencies or secrets.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const roles = ['Application Security','Security Operations','Digital Forensics','Network Defence'];
let roleIndex=0;
if (!reduceMotion.matches) setInterval(()=>{if (!document.hidden && !reduceMotion.matches) document.getElementById('role').textContent=roles[++roleIndex%roles.length];},3000);
const progress=document.getElementById('progress');
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?100*scrollY/max:0)+'%';}addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
if ('IntersectionObserver' in window && !reduceMotion.matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:0.05});document.querySelectorAll('main section:not(.hero) > h2,.card,.cert,.terminal').forEach(el=>{el.classList.add('reveal-ready');observer.observe(el);});}
if(matchMedia('(hover:hover) and (pointer:fine)').matches){document.addEventListener('pointermove',e=>{document.body.style.setProperty('--px',e.clientX+'px');document.body.style.setProperty('--py',e.clientY+'px');},{passive:true});document.querySelectorAll('.card').forEach(card=>{card.addEventListener('pointermove',e=>{if(reduceMotion.matches)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty('--rx',((.5-y)*6)+'deg');card.style.setProperty('--ry',((x-.5)*6)+'deg');card.style.setProperty('--cx',x*100+'%');card.style.setProperty('--cy',y*100+'%');});card.addEventListener('pointerleave',()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg');});});}
const canvas=document.getElementById('neural'),ctx=canvas.getContext('2d');
if(ctx){let w,h,points=[],pointer={x:-1000,y:-1000};function resize(){w=innerWidth;h=innerHeight;const dpr=Math.min(devicePixelRatio||1,w<850?1.25:2);canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);points=Array.from({length:w<850?16:48},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}));}resize();addEventListener('resize',resize);addEventListener('pointermove',e=>{pointer={x:e.clientX,y:e.clientY};},{passive:true});let lastFrame=0;function draw(now=0){if(!document.hidden && (now-lastFrame >= (w<850?48:24) || !lastFrame)){lastFrame=now;ctx.clearRect(0,0,w,h);const light=document.body.classList.contains('light');for(let i=0;i<points.length;i++){const p=points[i];if(!reduceMotion.matches){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;}ctx.fillStyle=light?'#6453a65a':'#a78bfa80';ctx.beginPath();ctx.arc(p.x,p.y,1.5,0,Math.PI*2);ctx.fill();for(let j=i+1;j<points.length;j++){const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<125){ctx.strokeStyle=`rgba(${light?'80,75,150':'103,232,249'},${.14*(1-d/125)})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}if(!reduceMotion.matches&&Math.hypot(p.x-pointer.x,p.y-pointer.y)<145){ctx.strokeStyle='#8b5cf633';ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(pointer.x,pointer.y);ctx.stroke();}}}requestAnimationFrame(draw);}draw();}
const answers={help:'Commands: about, projects, skills, education, internship, contact, vaultline, soc, clear',about:'Cyber Security undergraduate at SLIIT, Sri Lanka.',projects:[...document.querySelectorAll('.card h3')].map(e=>e.textContent.trim()).join('\n'),skills:'Application security, network defence, digital forensics. Tools include Wireshark, Nmap, Python, Java, React and Docker.',education:'Cyber Security undergraduate at SLIIT.',internship:'Seeking a cybersecurity internship in Sri Lanka.',contact:'Use the Contact section for email, WhatsApp and LinkedIn.',vaultline:'Secure file sharing with time-limited access, revocation and automated authorization tests.',soc:'Mini SOC Login Monitor: suspicious login alerts, event timelines and investigation notes.'};
function answer(q){q=q.toLowerCase().trim();const key=Object.keys(answers).find(k=>q===k)||Object.keys(answers).find(k=>q.includes(k));return key?answers[key]:'Try asking about projects, skills, education, internship, Vaultline or SOC.';}
document.getElementById('terminal-form').addEventListener('submit',e=>{e.preventDefault();const input=document.getElementById('terminal-input'),q=input.value.trim();document.getElementById('terminal-output').textContent=q.toLowerCase()==='clear'?'':'$ '+q+'\n'+answer(q);input.value='';});
const assistantPanel=document.getElementById('assistant-panel'),assistantToggle=document.getElementById('assistant-toggle');function showAssistant(open){assistantPanel.hidden=!open;assistantToggle.setAttribute('aria-expanded',String(open));if(open)document.getElementById('assistant-input').focus();else assistantToggle.focus();}assistantToggle.addEventListener('click',()=>showAssistant(assistantPanel.hidden));document.getElementById('assistant-close').addEventListener('click',()=>showAssistant(false));assistantPanel.addEventListener('keydown',e=>{if(e.key==='Escape')showAssistant(false);});function assistantAnswer(q){document.getElementById('assistant-answer').textContent=answer(q);}document.querySelectorAll('[data-question]').forEach(b=>b.addEventListener('click',()=>assistantAnswer(b.dataset.question)));document.getElementById('assistant-form').addEventListener('submit',e=>{e.preventDefault();const input=document.getElementById('assistant-input');assistantAnswer(input.value);input.value='';});
// V4: pointer-driven dimensional brand tiles (no external libraries).
if(matchMedia('(hover: hover) and (pointer: fine)').matches){document.querySelectorAll('#skills .skill').forEach(tile=>{tile.addEventListener('pointermove',e=>{if(reduceMotion.matches)return;const r=tile.getBoundingClientRect();const x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));tile.style.setProperty('--sx',`${(0.5-y)*20}deg`);tile.style.setProperty('--sy',`${(x-0.5)*20}deg`);tile.style.setProperty('--px',`${x*100}%`);tile.style.setProperty('--py',`${y*100}%`);});tile.addEventListener('pointerleave',()=>{['--sx','--sy','--px','--py'].forEach(k=>tile.style.removeProperty(k));});});}

// V6: full-card tap targets without intercepting existing links or controls.
for(const card of document.querySelectorAll('.card,.cert')){
 const trigger=card.querySelector('.cover-button[data-project],a[data-preview]');
 if(!trigger)continue;
 card.addEventListener('click',e=>{if(!e.target.closest('a,button,input,textarea,select')&&!window.getSelection()?.toString())trigger.click();});
}
const menuToggle=document.getElementById('menu-toggle'),mainNav=document.getElementById('main-nav');
function setMenu(open){mainNav.classList.toggle('is-open',open);menuToggle.setAttribute('aria-expanded',String(open));menuToggle.textContent=open?'× Close':'☰ Menu';}
menuToggle.addEventListener('click',()=>setMenu(!mainNav.classList.contains('is-open')));
mainNav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mainNav.classList.contains('is-open')){setMenu(false);menuToggle.focus();}});



/* ===== SMART NAVIGATION SCROLL BEHAVIOUR ===== */

(() => {
  const header = document.querySelector('header');
  const nav = document.getElementById('main-nav');

  if (!header || !nav) return;

  let previousY = window.scrollY;
  let ticking = false;

  function updateNavigation() {
    const currentY = window.scrollY;
    const menuOpen = nav.classList.contains('is-open');
    const difference = currentY - previousY;

    
if (currentY < 90) {
  header.classList.remove('nav-hidden');
  header.classList.add('nav-visible');
} else if (difference > 7 && currentY > 150) {
  if (menuOpen) setMenu(false);

  header.classList.add('nav-hidden');
  header.classList.remove('nav-visible');
} else if (difference < -7) {
  header.classList.remove('nav-hidden');
  header.classList.add('nav-visible');
}


    previousY = currentY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateNavigation);
      ticking = true;
    }
  }, { passive: true });
})();



/* ===== CYBER LETTER INTERACTION ===== */

(() => {
  const name = document.querySelector('.hero-name');
  if (!name) return;

  const words = name.querySelectorAll('.cyber-name-line > span');

  words.forEach(word => {
    const letters = [...word.textContent];
    word.textContent = '';

    letters.forEach(letter => {
      const span = document.createElement('span');
      span.textContent = letter;
      span.className = 'cyber-letter';
      span.style.display = 'inline-block';
      word.appendChild(span);
    });
  });

  name.addEventListener('pointerover', event => {
    const letter = event.target.closest('.cyber-letter');
    if (!letter || !name.contains(letter)) return;

    letter.classList.remove('cyber-active');
    void letter.offsetWidth;
    letter.classList.add('cyber-active');
  });

  name.addEventListener('pointerdown', event => {
    const letter = event.target.closest('.cyber-letter');
    if (!letter || !name.contains(letter)) return;

    letter.classList.remove('cyber-active');
    void letter.offsetWidth;
    letter.classList.add('cyber-active');
  });

  name.addEventListener('animationend', event => {
    if (event.target.classList.contains('cyber-letter')) {
      event.target.classList.remove('cyber-active');
    }
  });
})();

/* =================================
   CYBER FUSION - INTRO CONTROLLER
================================= */

(() => {
  const intro = document.getElementById("cyber-intro");

  if (!intro) return;

  document.documentElement.style.overflow = "hidden";

  const INTRO_DURATION = 1800;

  window.setTimeout(() => {
    intro.classList.add("intro-exit");

    window.setTimeout(() => {
      intro.remove();
      document.documentElement.style.overflow = "";
    }, 600);

  }, INTRO_DURATION);
})();