const $=s=>document.querySelector(s),apps=['About me','Projects','Skills','Ask AI','Resume','Terminal','Contact'],active=new Map
let topZ=2
const launch=n=>'<button data-app="'+n+'">'+icon(n)+n+'</button>'
$('#desktop').innerHTML=apps.slice(1).map(launch).join('')
$('#menu').innerHTML='<strong>AdityaOS</strong>'+apps.map(launch).join('')
$('#start').innerHTML=icon('Start')+'Start'
function menu(open){$('#menu').hidden=!open;$('#start').setAttribute('aria-expanded',open)}
$('#start').onclick=()=>menu($('#menu').hidden)
$('#theme').onclick=()=>{let dark=document.body.classList.toggle('night');$('#theme').setAttribute('aria-label','Switch to '+(dark?'day':'night')+' wallpaper');paint()}
function clock(){const now=new Date();$('time').innerText=now.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',hour12:true,timeZone:'Asia/Kolkata'}).toUpperCase()+' IST'}
clock();setInterval(clock,10000)
document.addEventListener('click',e=>{
if(!e.target.closest('#start'))menu(false)
let a=e.target.closest('[data-app]');if(a)openApp(a.dataset.app,a.dataset.project)
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#menu').hidden)menu(false);else front()?.querySelector('.close').click()}})
function front(){return [...active.values()].filter(x=>!x.hidden).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0]}
function tasks(){for(let [n,w] of active)w.task.classList.toggle('current',front()===w)}
function focusWindow(w){w.hidden=false;w.style.zIndex=++topZ;tasks()}
function openApp(n,project){
let w=active.get(n)
if(!w){
w=document.createElement('section');w.className='win w'+apps.indexOf(n);w.setAttribute('aria-label',n);w.tabIndex=-1
w.innerHTML='<header>'+icon(n)+'<strong>'+n+'</strong><button class="min" aria-label="Minimize">−</button><button class="max" aria-label="Maximize">□</button><button class="close" aria-label="Close">×</button></header><div class="inside"></div>'
$('#windows').append(w);active.set(n,w)
let task=document.createElement('button');task.innerHTML=icon(n)+'<span>'+n+'</span>';task.setAttribute('aria-label',n);$('#tasks').append(task);w.task=task
function hide(close){w.hidden=true;if(close){task.remove();w.remove();active.delete(n)}tasks();(front()||$('#start')).focus()}
w.querySelector('.close').onclick=()=>hide(true);w.querySelector('.min').onclick=()=>hide(false)
task.onclick=()=>{if(front()===w)hide(false);else{focusWindow(w);w.focus()}}
let max=w.querySelector('.max')
max.onclick=()=>{max.setAttribute('aria-label',w.classList.toggle('full')?'Restore':'Maximize')}
w.onpointerdown=()=>focusWindow(w)
w.addEventListener('focusin',()=>{if(front()!==w)focusWindow(w)})
let bar=w.querySelector('header')
bar.ondblclick=e=>{if(!e.target.closest('button'))max.click()}
bar.onpointerdown=e=>{
if(e.target.closest('button')||w.classList.contains('full')||innerWidth<=760)return
let r=w.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top
bar.setPointerCapture(e.pointerId)
bar.onpointermove=e=>{w.style.left=Math.max(0,Math.min(innerWidth-w.offsetWidth,e.clientX-dx))+'px';w.style.top=Math.max(0,Math.min($('main').offsetHeight-w.offsetHeight,e.clientY-dy))+'px';w.style.transform='none'}
bar.onlostpointercapture=()=>bar.onpointermove=null}
render(n,w.querySelector('.inside'))
}
focusWindow(w)
if(project!=null)details(w.querySelector('.inside'),+project)
w.focus()
if(innerWidth>760)w.querySelector('input')?.focus()
}
window.addEventListener('resize',()=>{for(let w of active.values())w.style.left=w.style.top=w.style.transform=''})
function render(n,b){
if(n==='About me')b.innerHTML='<div class="intro"><div><div class="status"><i></i>Open to opportunities</div><h1>Aditya Raj<span>.</span></h1><h2>Software Developer</h2><p>I build full-stack web apps, AI-powered developer tools and JD Edwards integrations.</p><div class="actions"><button class="primary" data-app="Projects">'+icon('Projects')+'View projects</button>'+launch('Ask AI')+'</div></div><img src="computer.svg" alt="Smiling retro computer"></div>'
if(n==='Projects')b.innerHTML='<div class="pad"><h2>Projects</h2><p>Select a project to explore the work.</p>'+[1,0,2,3].map(i=>'<button class="file" data-app="Projects" data-project="'+i+'">'+icon(['Projects','Ask AI','Contact','Skills'][i])+'<div><strong>'+work[i][0]+'</strong><small>'+work[i][1]+'</small></div></button>').join('')+'</div>'
if(n==='Skills')b.innerHTML='<div class="pad"><h2>Skills & experience</h2><p>Technical Intern at RishiKirti Technologies Private Limited · Final-year B.Tech student at Vishveshwarya Group of Institutions, India</p><h3>AI integration</h3><p>I combined Python syntax checks with Groq API suggestions in DebugAI. I used a nearest-neighbour classifier for this portfolio’s Q&A.</p><button data-app="Projects" data-project="1">Explore DebugAI</button><h3>Web development</h3><p>React, TypeScript, JavaScript, HTML, CSS, Node.js, Flask, Python, SQLite and REST APIs</p><h3>JD Edwards EnterpriseOne 9.2</h3><p>OMW, FDA, Business Views, Event Rules, AIS and UBE. I’m learning Java Business Services in JDeveloper and testing SOAP requests.</p><h3>Tools</h3><p>Git, Postman and JDeveloper</p></div>'
if(n==='Resume')b.innerHTML='<div class="pad"><h2>Aditya Raj</h2><p>Technical Intern · Software Developer</p><a class="primary" href="Aditya-Raj-Resume.pdf" download>Download résumé (PDF)</a><h3>Experience</h3><p>RishiKirti Technologies Private Limited · EnterpriseOne development, AIS integration and report workflow testing</p><h3>Education</h3><p>B.Tech · Vishveshwarya Group of Institutions · 71% · Expected 2027</p><h3>Selected work</h3><p>DebugAI, JDE Report Manager, Employee Enquiry and AIS Observability</p></div>'
if(n==='Contact')b.innerHTML='<div class="pad"><h2>Get in touch</h2><p>I’m based in India and open to software development and JD Edwards roles.</p><p><a href="mailto:raj828844@gmail.com">raj828844@gmail.com</a></p><div class="actions"><a href="https://github.com/aditya101raj">GitHub</a><a href="https://www.linkedin.com/in/aditya-raj-10b827293/">LinkedIn</a></div></div>'
if(n==='Terminal'||n==='Ask AI')consoleApp(b,n==='Terminal')
}
function details(b,i){
const [title,stack,summary,problem,method,test]=work[i]
b.innerHTML='<div class="pad"><button class="back">All projects</button><h2>'+title+'</h2><small>'+stack+'</small><p>'+summary+'</p><h3>The problem</h3><p>'+problem+'</p><h3>How I built it</h3><p>'+method+'</p><h3>Testing and limits</h3><p>'+test+'</p></div>'
b.scrollTop=0;b.querySelector('.back').onclick=()=>render('Projects',b)
}
function consoleApp(b,term){
b.innerHTML='<div class="console"><div role="log"></div><form><input maxlength="240" autocomplete="off"><button class="primary">'+(term?'Run':'Send')+'</button></form></div>'
let log=b.querySelector('[role=log]'),input=b.querySelector('input')
input.placeholder=term?'Type help or a command':'Ask about Aditya…';input.setAttribute('aria-label',input.placeholder)
function write(s,c=''){let p=document.createElement('p');p.className=c;p.textContent=s;log.append(p);log.scrollTop=log.scrollHeight;return p}
let help='Commands: help, whoami, projects, skills, resume, contact, clear, ask <question>'
if(term){write('AdityaOS 1.0  /  Portfolio terminal');write(help)}
else{
write('Ask Aditya AI','headline');write('I match questions to verified portfolio answers in your browser. Try one of these or type your own.')
for(let q of ['What has Aditya built with AI?','Why hire Aditya?','What is he learning?']){let btn=document.createElement('button');btn.innerText=q;btn.onclick=()=>submit(q);log.append(btn)}
}
function submit(q){
if(!q)return
write((term?'aditya@portfolio ~ $ ':'')+q,'user')
if(term){
let cmd=q.toLowerCase()
if(cmd==='clear'){log.replaceChildren();return}
if(cmd==='help')return write(help)
if(cmd==='whoami')return write(topics[0][2])
let name=apps.find(n=>n.toLowerCase()===cmd)
if(name)return openApp(name)
if(!cmd.startsWith('ask '))return write('Unknown command. '+help)
q=q.slice(4)
}
let [app,,text]=answer(q);write(text)
if(!term&&app!=='Ask AI'){let btn=document.createElement('button');btn.dataset.app=app;btn.textContent='Open '+app;let i=work.findIndex(a=>text.includes(a[0]));if(app==='Projects'&&i>=0&&text!==topics[1][2])btn.dataset.project=i;log.append(btn);log.scrollTop=log.scrollHeight}
}
b.querySelector('form').onsubmit=e=>{e.preventDefault();let q=input.value.trim();input.value='';input.focus();submit(q)}
}
openApp('About me')
