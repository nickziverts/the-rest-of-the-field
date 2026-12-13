const topEdge=618,photoY=645
function bow(t){
 c.lineCap='round';c.lineJoin='round'
 // flutter approaching vanishing point, perch
 if(t<.4||t>9.65)return
 let nt=snout, y0=nt.y-6, x0=nt.x+1
 let rest=env(2.98,3.75,5.90,6.42,t)
 let tw=t*7,twist=sin(t*20)
 let x= t<4? 948+29*cos(t*5)+14*sin(t*2)+92*(3.54-t)**2 :910+25*cos(t*6)+306*max(0,t-6.22)
 let y= t<4? 493+24*cos(t*8)+30*sin(t*3.2): 492+18*sin(t*6)+20*sin(t*10)-51*max(0,t-7.6)
 x=mix(x,x0,rest)
 y=mix(y,y0,rest)
 let ang=mix(sin(tw)*.43+(t<4?-.33:.33),-.08,rest)
 let flap=osc(t*6)
 let open=mix(.25+.75*flap,.57+.43*osc(t*1.31),rest)
 if(x>W+100)return
 start(x,y,ang,1.35,1.35)
 function wing(d,h,col){
  start(0,-1,.08*d,d*h,1)
  shape('M0 0 C4 -14 11 -24 20 -25 C27 -26 23 -14 19 -8 C31 1 13 8 0 0',ink)
  shape('M2 -1 C7 -14 16 -22 20 -21 Q20 -8 2 -1',col)
  shape('M4 0 Q20 -10 19 -2 Q19 3 4 0',col)
  ball(13,-11,2.2,paper)
  ball(21,-23,1.1,paper)
  end()
 }
 wing(-1,open*.75,'#f97806')
 wing(1,open,'#ffb800')
 oval(0,-4,2,6,ink)
 ball(-1,-7,2.48,ink)
 line('M0 -5 q-4 -8 -8 -8 M0 -5 q1 -7 3 -9',ink,1.1)
 end()
}
let snout
function register(t,print){
 box(0,topEdge,W,H-topEdge,'#fbecc7')
 box(0,topEdge,W,4,ink)
 box(0,topEdge+4,W,1.7,'#deb587')
 for(let y of [topEdge+8,H-8]){
  let up=y>700?-1:1
  box(0,y, W,1.4*up,'#25232c')
  for(let j=0;j<=144;j++)box(j*10-.6,y,1.2,up*(j%10==0?10:(j%5==0?7:4)),ink)
 }
 for(let y of [photoY+137,photoY+293])box(0,y,W,1,'#a99276')
 marks()
 let cx=clamp(at(t),0,W)
 start()
 c.beginPath();c.rect(cx,topEdge,W-cx,H-topEdge);c.clip()
 c.drawImage(print,0,photoY,W,PH)
 end()
 if(t>=slip(W)&&t<=slip(0)){
  box(cx-1.5,topEdge,3,H-topEdge,red)
  shape('M'+(cx-10)+' 623 h20 l-10 14Z',red)
  shape('M'+(cx-10)+' 1118 h20 l-10 -14Z',red)
 }
}
function plates(s){
 let R=[]
 for(let fn of [bg,rail]){
  let a=createCanvas(W*s,topEdge*s)
  c=a.getContext('2d'); c.scale(s,s);fn();R.push(a)
 }return R
}
function frame(pg, t, print, s){
 c.drawImage(pg[0],0,0,W,topEdge);signs(t);c.drawImage(pg[1],0,0,W,topEdge)
 snout=nose(t);if(snout)bow(t)
 register(t,print)
}
