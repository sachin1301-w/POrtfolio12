const projects=[
['AI Defense Lab',3,'I built a lab where teams can simulate attacks and test how their defenses respond. A shared interface connects the simulations to machine learning models.','Python Flask XGBoost','AI-DEFENSE-LAB','https://ai-defense-lab.vercel.app/','#42e7ff','<path d="M190 28q27 17 53 19 1 70-53 94-54-24-53-94 26-2 53-19Z" fill="#092238"/><path d="M190 36q25 15 45 17 0 59-45 80-45-21-45-80 20-2 45-17Z"/><rect x="172" y="75" width="36" height="28" rx="5"/><path d="M179 75V65a11 11 0 0 1 22 0v10m-11 11v7"/>'],
['FinLens AI',3,'I built a financial assistant that finds hidden charges in documents, answers questions in Hindi and English, and shows how a new loan could change monthly payments.','React FastAPI Gemini Cognee','PaytmAI','https://www.arvronline.in/dashboard','#b999ff','<g fill="#20193f"><circle cx="185" cy="80" r="48"/><circle cx="185" cy="80" r="41"/></g><path d="m219 114 30 30" stroke-width="9"/><path d="m151 95 23-24 17 15 24-28" stroke-width="4"/><path d="M165 91v10m16-16v16m16-11v11m16-27v27"/>'],
['Taste Prediction System',1,'I trained a model to predict whether a molecule tastes sweet, sour, salty, bitter, or umami. It converts chemical structures into numerical features before classification.','PyTorch RDKit Python','Molecule-Taste-Predictor','https://molecule-taste-predictor-6.onrender.com/','#ffac69','<path d="m125 70 32-19 33 19v38l-33 19-32-19zm65 0 33-19 33 19v38l-33 19-33-19m-33-57V25m99 45 27-16m-158 54-25 15m123 4 17 21" stroke-width="4"/>'+[[125,70],[157,51],[190,70],[190,108],[157,127],[125,108],[223,51],[256,70],[256,108],[223,127],[157,25],[283,54],[100,123],[240,148]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="8" fill="url(#orb)"/>').join('')],
['REC Guard',3,'I combined anomaly detection with network analysis to flag unusual generation and trading of renewable energy certificates. A dashboard displays risk scores in real time.','FastAPI NetworkX React Solidity','?tab=repositories&q=DAIICTA','','#74efad','<path d="M190 141V85m0 25Q120 118 124 47q66 4 66 63Zm0-25q2-54 67-57-3 61-67 57ZM147 72l43 38m0-25 43-36" stroke-width="4"/>'],
['Vastram',2,'I built an online store where shoppers can sign in, browse products, and manage a cart. The store also tracks inventory and orders.','Supabase E-commerce','vastramstore','https://vastram.ing/','#ff96c3','<path d="M141 55h98l9 83H132Zm27 13V49a22 22 0 0 1 44 0v19m-43 15 21 33 21-33" stroke-width="4"/>'],
['AI Credit Score Engine',1,'I built a Flask application that processes financial inputs and uses an XGBoost model to estimate creditworthiness and the probability of default.','Flask XGBoost NumPy','','https://barclays-3v9e.onrender.com/','#78aaff','<path d="M120 117a70 70 0 0 1 140 0M133 117a57 57 0 0 1 114 0m-57 0 34-43" stroke-width="5"/><circle cx="190" cy="117" r="9"/>']
]
const cards=document.querySelector('#cards')
projects.forEach(([name,type,desc,stack,repo,demo,color,icon],i)=>{
let lines=''
for(let j=0;j<29;j++)lines+='<path d="M-5 '+(55+j*3)+' C95 '+(j*6-50)+' 109 '+(222-j*5)+' 190 89S305 '+(j*7-50)+' 390 '+(35+j*4)+'"/>'
cards.insertAdjacentHTML('beforeend',`<div class="card" data-type="${type}"><svg class="art" aria-hidden="true" style="color:${color};--glow:${color}35" viewBox="0 0 380 170"><defs><radialGradient id="ball${i}" cx=".33" cy=".25" r=".78"><stop stop-color="white"/><stop offset=".45" stop-color="${color}"/><stop offset="1" stop-color="#522021"/></radialGradient></defs><g opacity=".35" stroke-width=".6">${lines}</g><g style="filter:drop-shadow(0 0 7px ${color}88)">${icon.replaceAll('orb','ball'+i)}</g></svg><div class="details"><h3>${name}</h3><p>${desc}</p><div class="tags">${stack.split(' ').map(t=>'<small>'+t+'</small>').join('')}</div><div class="links">${demo?'<a href="'+demo+'">Live demo</a>':''}${repo?'<a href="https://github.com/sachin1301-w'+(repo.startsWith('?')?'':'/')+repo+'"><svg><use href="#github"/></svg>'+(repo.startsWith('?')?'Find on GitHub':'GitHub')+'</a>':''}</div></div></div>`)
})
const filters=document.querySelectorAll('#filters button')
filters.forEach((b,i)=>b.onclick=()=>{
filters.forEach(el=>el.setAttribute('aria-pressed',el===b))
for(const c of cards.children)c.hidden=i!==0&&!(Number(c.dataset.type)&i)
})
const menu=document.querySelector('#menu'),nav=document.querySelector('nav')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function active(){
let a=[...nav.children].filter(link=>document.querySelector(link.hash).getBoundingClientRect().top<135).pop()
for(let link of nav.children)link.classList.toggle('active',link===a)
}
active();addEventListener('scroll',active)
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
function sky(){
const w=canvas.width=canvas.clientWidth,h=canvas.height=canvas.clientHeight
let seed=16
const random=()=>((seed=seed*16807%2147483647)/2147483647)
for(let i=0;i<w*.17;i++){
let x=random(),y=random()*.72
if(w<701?Math.abs(x-.5)<.29:Math.abs(x-.75)<.16&&y>.12||x<.51&&y>.12)continue
ctx.fillStyle='rgba(182,227,255,'+random()*.65+')'
ctx.beginPath();ctx.arc(x*w,y*h,random()*1.25,0,7);ctx.fill()
}
}
sky();addEventListener('resize',sky)
