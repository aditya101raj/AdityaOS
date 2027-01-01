// Low-resolution landscape rendered at an integer pixel scale.
function paint(){
const el=document.querySelector('canvas'),g=el.getContext('2d'),w=el.width=Math.round(innerWidth/3),h=el.height=Math.round(innerHeight/3),night=document.body.classList.contains('night')
let seed=12345
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function box(x,y,a,b,c){g.fillStyle=c;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(a),Math.ceil(b))}
let grad=g.createLinearGradient(0,0,0,h*.75)
grad.addColorStop(0,night?'#1b184e':'#699ffa');grad.addColorStop(1,night?'#c68dc4':'#c6f1ff')
box(0,0,w,h,grad)
if(night){for(let i=0;i<150;i++)box(rand()*w,rand()*h*.6,1,1,'#fff');g.fillStyle='#fff6bf';g.beginPath();g.arc(w*.83,h*.12,10,0,Math.PI*2);g.fill()}
function cloud(x,y,s){
let bubbles=[[-39,7,9],[-27,4,13],[-11,0,19],[5,4,13],[18,7,9],[28,10,6]]
for(let j=-20;j<=15;j+=2)for(let [a,b,r] of bubbles){
let d=Math.sqrt(r*r-(b-j)**2)
if(d>0)box(x+(a-Math.round(d))*s,y+j*s,2*d*s,2*s,night?(j>7?'#615997':'#837bbb'):(j>10?'#c3defd':j>6?'#e8f3ff':'#fffef9'))}
for(let i=0;i<6;i++)box(x+(rand()*100-50)*s,y+(16+rand()*4)*s,rand()*24*s,1,night?'#857aae':'#e2efff')
}
cloud(w*.06,h*.17,1.25);cloud(w*.35,h*.06,.59);cloud(w*.98,h*.29,1.8);cloud(w*.7,h*.12,.75);cloud(w*.17,h*.46,1);cloud(w*.88,h*.51,.68)
for(let layer=0;layer<5;layer++){
let jitter=0
for(let x=0;x<w;x++){
let t=x/w;jitter=jitter*.95+(rand()-.5)*(layer<2?2:.55)
let y=h*([.63,.69,.745,.81,.883][layer]+Math.sin(t*8+layer*2)*.042+Math.sin(t*14+layer)*.022)+jitter
if(layer<2)y-=h*.13*Math.abs(Math.sin(t*16+layer))**3
let shade=(night?['#625998','#4e4987','#324975','#233763','#142346']:['#8cb6e6','#6699cf','#549f90','#73be67','#9dda62'])[layer]
box(x,y,1,h,shade)
if(layer===2&&rand()<.31){
let height=3+rand()*10
for(let k=0;k<height;k++)box(x-Math.floor(k*.22),y-height+k,1+2*Math.floor(k*.22),2,shade)
}
if(layer>2){
box(x,y,1,1+rand()*2,night?'#57709a':layer===4?'#c1ef74':'#a1d863')
for(let j=0;j<6;j++){let f=y+rand()*h*.21;box(x,f,1+rand()*4,1,night?'#304673':rand()<.6?'#75bc54':'#b8e867')}
if(layer===4&&rand()<.28){let f=y+rand()*h*.09;box(x,f,1,4,'#398352');let c=['#fffcec','#ffe65e','#ff91aa'][Math.floor(rand()*3)];box(x-1,f-1,3,1,c);box(x,f-2,1,3,c);box(x,f-1,1,1,'#f48631')}
}
}}
}
paint();window.addEventListener('resize',paint)
