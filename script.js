const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const config = window.MN_CONFIG || {};

// Theme preference
const savedTheme = localStorage.getItem('mn-theme');
if(savedTheme === 'dark') document.body.classList.add('dark');
function updateThemeButton(){ const icon=$('#themeIcon'); if(icon) icon.textContent=document.body.classList.contains('dark')?'☀':'☾'; }
updateThemeButton();
$('#themeToggle')?.addEventListener('click',()=>{document.body.classList.toggle('dark');localStorage.setItem('mn-theme',document.body.classList.contains('dark')?'dark':'light');updateThemeButton();});

// Mobile navigation
const menu=$('#mainNav'),menuBtn=$('#menuToggle');
menuBtn?.addEventListener('click',()=>{const opened=menu.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(opened));menuBtn.textContent=opened?'✕':'☰';});
$$('#mainNav a').forEach(a=>a.addEventListener('click',()=>{menu?.classList.remove('open');menuBtn?.setAttribute('aria-expanded','false');if(menuBtn)menuBtn.textContent='☰';}));

// Scroll progress + reveal
const progress=$('#scrollProgress');window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-window.innerHeight;if(progress)progress.style.width=(max>0?window.scrollY/max*100:0)+'%';},{passive:true});
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});$$('.reveal').forEach(el=>observer.observe(el));}else $$('.reveal').forEach(el=>el.classList.add('visible'));

// Project filters
$$('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{$$('.filter-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;$$('.project-card').forEach(card=>card.classList.toggle('is-hidden',f!=='all'&&card.dataset.category!==f));}));

// Personal links configured from config.js
$$('[data-link="email"]').forEach(a=>{if(config.email){a.href='mailto:'+config.email;}else{a.href='#contact';a.addEventListener('click',e=>{e.preventDefault();$('#formNote')?.scrollIntoView({behavior:'smooth',block:'center'});});}});
$$('[data-link="linkedin"]').forEach(a=>{if(config.linkedin){a.href=config.linkedin;a.removeAttribute('data-link');}else{a.href='#';a.addEventListener('click',e=>{e.preventDefault();alert('Add your LinkedIn profile URL in config.js before publishing.');});}});

// Live public repositories (GitHub API)
const githubUsername=config.githubUsername||'mahdinouri';async function loadRepos(){const box=$('#githubRepos'),status=$('#githubStatus');if(!box)return;try{const response=await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=8`);if(!response.ok)throw new Error('API unavailable');const repos=(await response.json()).filter(r=>!r.fork).slice(0,3);if(!repos.length){box.innerHTML='<div class="repo-placeholder">No public repositories found.</div>';if(status)status.textContent='No repositories';return;}box.innerHTML=repos.map(r=>`<a class="repo-card" href="${r.html_url}" target="_blank" rel="noopener"><h4>${escapeHTML(r.name)} ↗</h4><p>${escapeHTML(r.description||'Public repository · Explore the source code.')}</p><div class="repo-meta"><span>★ ${r.stargazers_count}</span><span>${escapeHTML(r.language||'Code')}</span><span>Updated ${new Date(r.updated_at).toLocaleDateString('en-US',{month:'short',year:'numeric'})}</span></div></a>`).join('');if(status)status.textContent='Live · GitHub API';}catch{box.innerHTML='<div class="repo-placeholder">Repository preview could not load. Visit GitHub to see the latest projects.</div>';if(status)status.textContent='Unavailable';}}
function escapeHTML(v){return String(v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
loadRepos();

// Contact form: Formspree endpoint configured in config.js
const form=$('#contactForm'),note=$('#formNote');if(form){if(config.formspreeEndpoint){form.action=config.formspreeEndpoint;if(note)note.textContent='Your message will be sent securely through the configured form provider.';}form.addEventListener('submit',async e=>{e.preventDefault();if(!config.formspreeEndpoint){if(note)note.textContent='Contact form is not connected yet. Add your Formspree endpoint in config.js, or use the email link.';return;}const button=$('.form-submit',form);button.disabled=true;button.textContent='Sending…';try{const res=await fetch(config.formspreeEndpoint,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!res.ok)throw new Error();form.reset();if(note)note.textContent='Thanks — your message has been sent.';}catch{if(note)note.textContent='Message could not be sent. Please try the email link.';}finally{button.disabled=false;button.innerHTML='Send message <span>↗</span>';}});}

// Optional analytics: disabled unless configured
if(config.plausibleDomain){const s=document.createElement('script');s.defer=true;s.dataset.domain=config.plausibleDomain;s.src='https://plausible.io/js/script.js';document.head.appendChild(s);}
// PWA offline support on hosted/localhost origins
if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
if($('#year'))$('#year').textContent=new Date().getFullYear();
