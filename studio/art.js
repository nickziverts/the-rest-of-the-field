const {createCanvas,Path2D,GlobalFonts,ImageData} = require('@napi-rs/canvas')
const fs = require('fs')
const PI=Math.PI, tau=PI*2, {cos,sin,pow,exp,sqrt,abs,min,max,atan2,hypot}=Math
let c
const PI2=PI/2
function clamp(x,l=0,h=1){return Math.max(l,Math.min(h,x))}
function sm(a,b,t){let z=clamp((t-a)/(b-a));return z*z*(3-2*z)}
function ramp(a,b,t){return clamp((t-a)/(b-a))}
function mix(a,b,k){return a+(b-a)*k}
function env(a,b,d,e,t){return sm(a,b,t)*(1-sm(d,e,t))}
function osc(x){return .5-.5*cos(x*tau)}
function pulse(t,a,w){return exp(-(((t-a)/w)**2))}
let state = 71829
function R(){state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296}
function r(a,b){return mix(a,b,R())}
function pick(aa){return aa[Math.floor(R()*aa.length)]}
function f(k){c.fillStyle=k}
function box(x,y,w,h,k){f(k);c.fillRect(x,y,w,h)}
function oval(x,y,w,h,k,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,tau);f(k);c.fill()}
function ball(x,y,w,k){oval(x,y,w,w,k)}
function shape(d,k,stroke,width=1){let p=new Path2D(d);if(k){f(k);c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}}
function line(d,k,width){shape(d,null,k,width)}
function start(x=0,y=0,t=0,s=1,v=s){c.save();c.translate(x,y);if(t)c.rotate(t);if(s!=1||v!=1)c.scale(s,v)}
function end(){c.restore()}
function text(t,x,y,size,k,font="DejaVu Sans",stretch=1){start(x,y,0,stretch,1);f(k);c.textAlign='center';c.font='bold '+size+'px "'+font+'"';c.fillText(t,0,0);end()}
const ink='#151929',paper='#fff2ce',cream='#ffeab1',red='#e9341c',blue='#164dae',navy='#092747',sun='#ffb60a',mint='#a0c1ac'
const W=1440,H=1120, LINE=720, G= [280,428,600], S=[.94, .96,1]
const runners=[
 {p:'#ac4928', q:'#d6794a',light:'#f69a42', bib:blue,edge:navy, letters:paper,num:2, fur:1},
 {p:'#205673', q:'#678086',light:'#46898f', bib:sun,edge:'#df6c13', letters:ink,num:4, fur:2},
 {p:ink, q:'#393756',light:'#475069', bib:red,edge:'#af161c', letters:'#fff0d4',num:8,fur:0}
]
// Sample one stride. Each trace has a stance, a folded recovery, then extension.
function spline(points,f){
  const n=points.length,u=f*n,i=Math.floor(u),q=u-i
  let P=j=>points[((j%n)+n)%n]
  return P(i).map((b,k)=>{let a=P(i-1)[k],d=P(i+2)[k],g=P(i+1)[k]
    return b+.5*q*(g-a+q*(2*a-5*b+4*g-d+q*(3*(b-g)+d-a)))})
}
const backSteps=[[14,0],[-10,0],[-34,0],[-58,0],[-82,0],[-106,0],[-129,7],[-151,30],[-157,54],[-126,52],[-77,42],[-22,22],[17,11],[32,4]]
const foreSteps=[[144,34],[121,15],[97,0],[73,0],[49,0],[25,0],[1,0],[-22,10],[-37,32],[-23,48],[13,42],[54,31],[96,32],[135,48]]
function limbs(front,far,D,t,phase,stand,jump,crouch,sy,stopyaw,draw){
 let sp= phase+(far?0.11:0)
 let [px,ph]=spline(front?foreSteps:backSteps,sp+(front?0.42:0))
 let is8=D.num==8
 let wave=is8?env(3.55,4.11,6.03,6.41,t):0
 let w8=front&&!far?wave:0
 let adjust=front?(far?76:49):(far?-70:-103)
 let y=ph
 px=mix(px,adjust+stopyaw+(front?crouch*(far?11:0):0),stand)
 const ay=sy-mix(ph,0,stand)-w8*(38+2*sin(t*8))
 px+=w8*36
 const k=far?D.q:D.p
 let hip=front?52:-51
 let hy=front?-1+crouch*2:-9+jump
 const P=(x,y)=>x+' '+y
 let l=front?46:48
 let xdiff=px-hip,ydiff=ay-hy,dist=hypot(xdiff,ydiff),dir=atan2(ydiff,xdiff)
 // elbow / stifle
 const bend= (front?1:-1)*Math.acos(clamp(dist/((front?102:116)),.32,1))
 const a=dir+bend, reach=min(dist*.60+5,l)
 let jx=hip+reach*cos(a), jy=hy+reach*sin(a)
 if(front){
    jx=mix(jx,far?52:40,stand);jy=mix(jy,30,stand)
 } else {
    jx=mix(jx,far?-42:-54,stand);jy=mix(jy,21,stand)
 }
 const mx=front?mix(jx,px,.79)+3:mix(jx,px,.7)-9
 const my=mix(jy,ay,.72)
 const a1=atan2(jy-hy,jx-hip), a2=atan2(my-jy,mx-jx), a3=atan2(ay-my,px-mx)
 function seg(x,y,m,n,width,w2,k,curv=0){
    const len=hypot(m-x,n-y)
    start(x,y,atan2(n-y,m-x))
    shape('M0 '+(-width)+' C'+P(len*.45,-width+curv)+' '+P(len*.7,-w2+curv)+' '+P(len,-w2)+' Q'+P(len+w2*1.8,0)+' '+P(len,w2)+' Q'+P(len*.55,w2+curv)+' '+P(0,width)+' Q'+P(-width*1.85,0)+' '+P(0,-width)+'Z',k)
    end()
 }
 seg(hip,hy,jx,jy,front?13:18,front?5:7,k,front?-2:-1)
 seg(jx,jy,mx,my,front?5.6:8,front?3.2:4,k,front?0:1)
 const sock=(!far&&((front&&D.fur==1)||(!front&&D.fur==1)))?paper:k
 seg(mx,my,px,ay-3,3.85,3.25,k)
 if(sock!=k)seg(mix(mx,px,.33),mix(my,ay,.33),px,ay-3,3.85,3.25,sock)
 let pa=clamp((ph-1)*.045)*(1-stand)*(px-hip<0?2:.24)+w8*.65
 start(px,ay-3,pa)
 shape('M-3 -3 Q-2 -5 6 -5 Q13 -4 13 2 L0 3 Q-5 3 -3 -3',sock)
 if(!far)line('M8 2.4 L8 0 M11 2 L10 0',sock==paper?'#bd987c':D.q,1.1)
 end()
}
function silks(D){
 shape('M-40 -28 Q-4 -36 40 -36 L42 28 Q16 24 -33 16 Z',D.edge)
 shape('M-40 -32 Q-2 -39 43 -39 L40 26 Q18 22 -35 17 Z',D.bib)
 shape('M-37 -29 Q1 -36 40 -36 L39 -34 Q1 -34 -37 -27',D.letters)
 if(D.num===8){
   start(0,-6,-.01,1.12,1)
   // an eight with two solid counters
   shape('M-10 -2 C-22 -10 -15 -25 0 -25 C16 -25 21 -10 10 -2 C24 5 18 23 0 23 C-19 23 -23 5 -10 -2Z',D.letters)
   oval(0,-12,5.3,5.05,D.bib);oval(0,9.7,6.5,5.75,D.bib)
   end()
 }
 if(D.num==4)shape('M2 -30 H16 V-3 H22 V6 H16 V15 H5 V6 H-18 V-3 Z M5 -18 L-6 -3 H5 Z',D.letters)
 if(D.num==2)shape('M-17 -15 C-16 -35 19 -37 17 -15 Q17 -6 0 5 H18 V15 H-18 V7 C-12 -3 6 -9 5 -16 C5 -23 -5 -23 -6 -14Z',D.letters)
}
function whippet(id,t,x,phase,stand){
 let D=runners[id], hero=id==2
 let wag=sin(phase*tau),run=1-stand
 let breath=(sin(8*t-1)*1.8+sin(t*4)*1.6+1.85*pulse(t,3.42,.06)+1.6*pulse(t,3.69,.06)+1.9*pulse(t,5.47,.06)+1.4*pulse(t,5.72,.06))*env(T1,T1+.41,T2-.35,T2,t)
 let jump=6*cos(tau*phase)*run
 let crouch=hero?(sm(2.42,2.74,t)*.35+env(3.16,3.66,5.75,6.45,t)*.51)*sm(6.95,6.66,t):0
 let sy=83+run*(-4-7*sin(phase*tau*2-1.8))-crouch*5+breath
 let yaw=0
 start(x,G[id],0,S[id])
 c.lineJoin='round';c.lineCap='round'
 oval(0,2,115-8*wag,4.8,'#182c383b')
 c.translate(0,-sy)
 limbs(false,true,D,t,phase,stand,jump,crouch,sy,yaw)
 limbs(true,true,D,t,phase,stand,jump,crouch,sy,yaw)
 let h=-12+jump
 let dy=run*(10+13*wag)+stand*(34*sin(14*t)+4)
 let tipx=-157-14*run+stand*8*cos(t*14)
 let tipy=h+dy
 shape('M-57 '+(h-11)+' C-90 '+(h-18)+' -125 '+(tipy+32*run-28*stand)+' '+tipx+' '+tipy+' Q'+(tipx-5)+' '+(tipy+3)+' '+(tipx+3)+' '+(tipy+4)+' C-126 '+(tipy+37*run-24*stand)+' -91 '+(h+6)+' -55 '+(h+1),D.p)
 line('M'+(tipx+17)+' '+(tipy+2+9*run-8*stand)+' Q'+(tipx+7)+' '+(tipy+2+7*run-4*stand)+' '+tipx+' '+(tipy+2),paper,4)
 limbs(false,false,D,t,phase,stand,jump,crouch,sy,yaw)
 limbs(true,false,D,t,phase,stand,jump,crouch,sy,yaw)
 // back, tucked waist, ribcage
 shape('M-75 '+h+' C-74 '+(h-26)+' -44 -31 0 -30 C22 -30 52 -40 68 -21 C87 7 70 29 45 27 C7 26 -16 -8 -46 3 C-63 10 -78 2 -75 '+h,D.p)
 if(id==1){oval(-53,h-9,16,10,'#c6d3b4',-.1);ball(-67,h+2,5,'#c6d3b4')}
 else line('M-65 '+(h-9)+' Q-59 '+(h-18)+' -45 '+(h-17),D.light,2)
 // neck and throat
 let sniff=hero?stand*(pulse(t,3.41,.10)+pulse(t,3.69,.10)+pulse(t,5.47,.105)+pulse(t,5.72,.12)):0
 let gaze=hero?env(3.71,4.13,5.73,6.37,t):0
 let raise=hero?(10*sm(2.16,3.18,t)+4*gaze)*sm(7.12,6.57,t):0
 let hx=104-19*stand+3*wag*run,hy=-26+4*run*wag-raise+2*sniff
 let tilt=mix(.12+.07*wag,.17-.34*gaze-.06*sniff,stand)
 if(hero){hy+=pulse(t,2.93,.13)*9;tilt+=.14*pulse(t,2.93,.16)+.125*env(3.74,4.0,5.86,6.27,t)}
 shape('M33 -29 Q60 -30 '+(hx-12)+' '+(hy-8)+' L'+(hx+2)+' '+(hy+11)+' Q78 1 66 18 L44 19 Z',D.p)
 if(id==2)shape('M58 22 Q71 1 '+(hx+2)+' '+(hy+9)+' L'+(hx+8)+' '+(hy+11)+' Q79 15 58 22',paper)
 start(hx,hy,tilt)
 const ear= (hero?env(2.48,2.83,6.14,6.74,t):0)
 // distant ear
 start(-10,-9,ear*1.86)
 shape('M4 -2 Q-7 -14 -29 -10 Q-17 -5 -12 4 L0 5',D.q)
 end()
 shape('M-21 2 Q-21 -17 -3 -17 Q11 -17 17 -9 L44 -7 Q49 -5 46 0 Q44 8 17 9 Q-6 23 -21 6Z',D.p)
 if(id==1)shape('M-20 -7 Q-10 -23 8 -15 Q7 8 -8 12 Q-16 12 -20 -7',ink)
 shape('M-1 5 Q10 9 22 -3 L46 -5 Q51 6 29 9 Q10 17 -1 5',paper)
 // mouth and tongue
 let mouth=mix(7+2*wag,0,stand), tongue=mouth*1.65
 if(mouth>0.05){
    shape('M6 6 L38 4 Q26 '+(36*.1+mouth)+' 21 '+(8+mouth)+'Q8 '+(9+mouth)+' 6 6',id==1?D.q:D.p)
    if(tongue>.61)shape('M9 7 Q19 '+(9+tongue*.5)+' 2 '+(9+tongue)+' Q-5 '+(8+tongue*1.03)+' 2 '+(5+tongue*.58)+' L6 7', '#f76768')
 }
 line('M6 5 Q13 '+(12+mouth*.3)+' 39 3',ink,1.65)
 oval(47,-5,5.5,4.8,ink,-.44);oval(46,-7,2,.7,'#9ca2ac',-.28)
 for(let p of [[30,.2],[33,2],[36,-.5]]) ball(...p,.67,'#9a594c')
 start(-10,-10,ear*1.04+.13*wag*run+.16*sniff)
 shape('M0 -4 Q-12 -15 -32 -5 Q-21 -4 -14 6 Q-9 11 -2 4Z',id==1?ink:D.p)
 shape('M-31 -5 Q-13 -14 -6 -6 Q-12 -8 -33 -5',id==1?D.q:D.light)
 end()
 let blink=hero?(1- .99*(pulse(t,4.89,.058)+pulse(t,5.61,.065))):1
 start(7,-6,-.08,1,blink)
 ball(0,0,5.9,paper);ball(2.4,-.3-1.7*gaze,3.25,ink);ball(3,-1.6-1.8*gaze,.8,'#fff')
 end()
 line('M1 -13 Q6 -16 11 -13',id==2?D.light:ink,1.35)
 end()
 start(hx-21,hy+11,atan2(hy+14,hx-49)+.04)
 box(-4,-13,7,26,D.bib)
 box(-1,-13,1.5,26,D.letters)
 ball(-.2,13.2,3,sun)
 end()
 silks(D)
 let nose={x:x+S[id]*(hx+47*cos(tilt)+5*sin(tilt)),y:G[id]+S[id]*(-sy+hy+47*sin(tilt)-5*cos(tilt))}
 end()
 return nose
}
const T1=2.74,T2=6.66,V=265,timing=[5.66,3.74],speeds=[265,269]
function positions(id,t){
 if(id==2){
  const rampIn=t=>t<-.024?t+.012:t>=0?0:-t*t/.048
  const cv=rampIn(t-T1)-rampIn(T2-t)
  return [LINE+cv*V,(.46*cv+.54*Math.sign(cv)*Math.max(0,abs(cv)-.575))/1.28+(t<4?.747:.655),env(T1-.273,T1,T2,T2+.28,t)]
 }
 let v=speeds[id], x=(t-timing[id])*v
 return [LINE+x,x/(S[id]*338)+(id==1?.735:.657),0]
}
let scanning=false
function nose(t){let n;for(let j=0;j<3;j++){
   let vals=positions(j,t)
   if(vals[0]<-185||vals[0]>W+195||(scanning&&abs(vals[0]-LINE)>185&&j!=2))continue
   n=whippet(j,t,...vals)
 }return n}
const sc=840/(T2-T1), slip=x=>T2-(x-300)/sc, at=t=>300+sc*(T2-t)
const PH=461, startY=151
function record(res,lo=0,hi=W){
 let im=createCanvas((hi-lo)*res,PH*res),q=im.getContext('2d'), scratch=createCanvas(9,PH*res),old=c
 scanning=true; c=scratch.getContext('2d');c.scale(res,res); c.translate(-LINE+3.5/res,-startY)
 for(let x=lo*res;x<hi*res;x++){
    let t=slip((x+.5)/res)
    c.clearRect(LINE-3/res,-10,6/res,700)
    snout=nose(t);if(snout)bow(t)
    q.drawImage(scratch,3,0,1,PH*res,x-lo*res,0,1,PH*res)
 }
 c=old;scanning=false;return im
}
