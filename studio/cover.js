// One-sheet for the screening room, in the same coordinates as the film.
const factor=1.5
const cover=createCanvas(W*factor,H*factor)
c=cover.getContext('2d')
c.scale(factor,factor)
const stock='#fff1ce',poppy='#e73b1e'
box(0,0,W,H,stock)
function set(str,x,y,w,sz,col,sp,display=true){
 start(x,y)
 c.font=display?'italic bold '+sz+'px "Nimbus Roman"':'bold '+sz+'px "DejaVu Sans"'
 c.textAlign='left'
 const chars=Array.from(str),lens=chars.map(v=>c.measureText(v).width)
 c.scale(w/(lens.reduce((a,b)=>a+b)+sp*(chars.length-1)),1)
 f(col); let a=0
 for(const [i,ch] of chars.entries()){c.fillText(ch,a,0); a+=lens[i]+sp}
 end()
}
start(0,0,-.119)
const pitch='#94bda6'
box(-190,584,1680,513,pitch)
box(-190,563,1680,8,ink)
box(-190,1110,1680,8,ink)
for(let y of [628,1053]){
 box(-190,y,1690,4,stock)
 for(let x=-160;x<W;x+=93)box(x,y-11,3,11,stock)
}
state=1313
for(let j=0;j<1850;j++){
 let x=r(-170,W),y=r(585,1095)
 box(x,y,r(1,58),r(.4,2.6),pick(['#25604523','#fff1ce37','#2c573c1c','#fff1ce39','#2a695428']))
}
set('The Rest',60,309,890,277,ink,-13)
set('of the',147,510,427,179,ink,-6)
set('Field',612,522,575,276,poppy,-12)
check(1024,222,29,29,8,3,stock,ink)
start(585,1038,0,3.28)
c.translate(0,-600)
whippet(2,1.8,0,.59,0)
end()
start(1220,734,-.22,1.95)
snout={x:-1,y:6}
bow(4.2)
end()
end()
set('ASTRA',1052,1052,165,35,ink,4,false)
ball(1242,1039,5,red)
set('2026',1269,1052,111,35,ink,3,false)
let pix=cover.data()
for(let i=0;i<pix.length;) i+=fs.writeSync(1,pix,i,pix.length-i)
