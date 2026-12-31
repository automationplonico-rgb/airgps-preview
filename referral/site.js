document.documentElement.classList.replace('no-js','js');
const bg=document.querySelector('.burger'),mn=document.getElementById('menu');
if(bg&&mn){const set=o=>{mn.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu')};
bg.addEventListener('click',()=>set(!mn.classList.contains('open')));
mn.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&mn.classList.contains('open')){set(false);bg.focus()}});}
let seen;try{seen=localStorage.getItem('airgps-notice')}catch(_){}
if(!seen){const n=document.createElement('div');n.className='notice';n.setAttribute('role','region');n.setAttribute('aria-label','Privacy notice');n.innerHTML='<p>We do not use tracking or advertising cookies. <a href="/airgps-preview/referral/cookie-policy/">Cookie Policy</a></p><button type="button" class="btn">OK</button>';document.body.appendChild(n);n.querySelector('button').addEventListener('click',()=>{try{localStorage.setItem('airgps-notice','1')}catch(_){}n.remove()})}
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.rise').forEach((el,i)=>{el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
const fin=document.getElementById('finder');
if(fin){const out=document.getElementById('finder-out');const data=JSON.parse(fin.dataset.needs);
fin.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{fin.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');
out.innerHTML=data[b.dataset.i][1].map(s=>'<a href="/airgps-preview/referral/services/'+s[0]+'/">'+s[1]+'</a>').join('')}));}
const qf=document.getElementById('quote');
if(qf)qf.addEventListener('submit',async e=>{e.preventDefault();const st=document.getElementById('qstatus');const hook=qf.dataset.hook;
const data=Object.fromEntries(new FormData(qf));data.page=location.href;data.source=data.consent?'airgps-site (consent yes)':'airgps-site';delete data.consent;
if(!hook){st.textContent='The form is not connected yet. Please call (857) 888-8768.';return}
st.textContent='Sending...';
try{const r=await fetch(hook,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!r.ok)throw 0;qf.reset();st.textContent='Thanks, we got your request and will contact you soon.'}catch(_){st.textContent='Something went wrong. Please call (857) 888-8768.'}});
