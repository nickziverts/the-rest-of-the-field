function check(x,y,w,h,nx,ny,a,b){
  box(x,y,w*nx,h*ny,a)
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)if((i+j)%2==0)box(x+w*i,y+h*j,w,h,b)
}
// grandstand
const faces=[]
function member(x,y,s,ix,arm,back){
  const cloth=pick([red,'#ef4a24','#d9a431',navy,blue,'#39806f','#104754',ink,'#f2cba6',paper,'#173145',paper,sun])
  const skin=pick(['#ff9c66','#f2ad73','#ffd195','#ea864c','#73382f','#ffbb73','#ba6238'])
  const hair=pick([ink,ink,'#432023','#962518','#d37a11'])
  let hat=R(),hatcolor=pick([paper,paper,ink,sun,red,'#658c91']),tilt=r(-.28,.2)
  let look=ix?1:-1, glasses=R()<.37
  start(x,y,0,s*look,s)
  let j=r(-8,6)
  if(hat<.4){oval(-3,-8,13,16,hair)}
  shape('M-19 25 L-16 6 Q-14 -1 -4 -2 L4 -2 Q17 -1 18 7 L24 25Z',cloth)
  if(R()<.38) {line('M-4 -2 L0 11 L6 -2',skin,4);line('M-7 0 L-1 12 L8 0',hatcolor,3)}
  else if(R()<.36){for(let i=0;i<3;i++) box(-14,6*i+4,29,2.3,hatcolor)}
  start(0,-12,tilt)
  oval(0,1,9.3,12,skin)
  box(-3,4,7,10,skin)
  shape('M7 0 L13 5 L8 5', skin)
  if(hat<.2)oval(0,-6,10,6,hair,-.34)
  else{oval(-5,-1,5.8,9,hair,.2);oval(-1,-9,10,6,hair)}
  ball(-6,3,2.7,skin)
  if(hat>.54){shape('M-10 -5 Q-10 -17 0 -17 C12 -17 6 -9 12 -7 L-9 -3',hatcolor);oval(2,-6,hat>.77?16:13,2.2,hatcolor,-.06);if(hat>.77)line('M-10 -8 L9 -9',ink,2.5)}
  if(glasses){line('M-5 -1 L10 -2',ink,1.4);ball(2,0,3.5,ink);ball(9,-.4,3,ink)}
  else{oval(4.5,0,1,1.8,ink);line('M2 -4 L6 -5',hair,1.5)}
  if(R()<.48)oval(6,7,2.1,2.6,ink)
  else line('M4 6 Q7 8 8 6',red,1.1)
  end()
  if(arm){faces.push({x,y,s:s*look,skin,cloth,pick:R(),col:pick([red,sun,cream,paper,blue]),offset:r(0,6)})}
  end()
}
function signs(t){
  c.lineCap='round'
  for(let o of faces){
    let {x,y,s,skin,cloth,col,offset}=o
    start(x,y,.13*sin(offset+t*7),s,abs(s))
    if(o.pick<.68){
      start(-11,5,.4*cos(offset+5*t))
      line('M0 0 L-7 -24',skin,6);line('M0 0 L-2 -8',cloth,10)
      ball(-7,-25,4,skin)
      if(o.pick<.43){
        line('M-7 -19 L-10 -55',ink,1.8)
        shape('M-10 -55 l'+(-24+4*sin(t*7))+' '+(9+5*sin(t*10))+' L-9 -38 Z',col)
      } else if(o.pick<.54){
        start(-7,-25,.26*sin(10*t+o.offset))
        box(-5,-19,16,21,paper)
        for(let j=0;j<4;j++)box(-2,-15+j*3,9,1,ink)
        end()
      }
      end()
    } else{
     start(1,-10+14*(.5+.5*sin(t*2+o.offset)))
     oval(0,3,12,7,skin)
     box(-3,0,13,8,ink)
     for(let j of [0,9]){ball(j,0,5.8,ink);ball(j+1,-1,2.4,'#568487');ball(j+2,-2,1,paper)}
     end()
    }
    end()
  }
}
function bg(){
 state=78178562
 box(0,0,W,H,'#226269')
 c.lineJoin='round';c.lineCap='round'
 for(let j=0;j<3;j++){
   let x=-18
   while (x<W+43){
    member(x,5+j*42+r(-8,6),.95+.17*j+r(-.12,.09),x<720,R()<.20&&j>0,j==0)
    x+=r(22,36)*(1+j*.16)
   }
 }
}
const track='#a0c4aa'
function rail(){
 box(0,103,W,46,'#06303d')
 box(0,109,W,11,'#173b4a')
 box(0,101,W,6,paper)
 box(0,121,W,4,'#739482')
 box(0,126,W,18,'#ebe2b7')
 box(0,137,W,8,'#527667')
 box(0,145,W,475,track)
 for(let x=-10;x<W+10;x+=109){
    box(x,104,9,38,'#fcf0ca');ball(x+4,110,1.8,ink)
    shape('M'+x+' 145 h9 l23 12 h-9Z','#618d7d')
 }
 box(0,145,W,5,'#608c75')
 box(0,150,W,9,'#7ba792')
 state=3666
 for(let j=0;j<3500;j++){
  let x=r(-2,W),y=r(152,620)
  let color=pick(['#25604521','#e6f1a93c','#2c573c1c','#e3d6a646','#2a695428'])
  if(j%4===0)box(x,y,r(2,32),r(.5,1.75),color)
  else oval(x,y,r(.38,2.52),r(.4,1.28),color,r(-.3,.3))
 }
 for(let y of [157,292,442,615]){
   box(0,y,W,2.5,'#f5f2cd')
   for(let x=35;x<W;x+=86)box(x,y-4,1.85,4,'#f5f2cd')
 }
 box(LINE-9,125,18,495,paper)
 box(LINE-1,128,2,492,'#e93924')
 for(let y of [155,290,440,613]){shape('M709 '+y+' l-9 -4 v8Z',red);shape('M731 '+y+' l9 -4 v8Z',red)}
 box(LINE-11,10,22,144,ink);check(LINE-9,6,9,9,2,16,paper,ink)
 box(LINE-22,145,44,11,ink)
 box(LINE-15,135,30,13,red)
 box(LINE-88,44,176,61,ink)
 box(LINE-85,47,170,54,paper)
 text('FINISH',LINE,89,43,ink,'DejaVu Sans',.83)
 box(LINE-14,28,28,16,ink)
 ball(LINE,25,13.4,ink)
 ball(LINE,25,10,red)
 ball(LINE-3,22,3.2,paper)
}
