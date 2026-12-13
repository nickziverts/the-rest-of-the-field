let rep=4, print=record(rep)
fs.writeFileSync('negative.png',print.toBuffer('image/png'))
let a=createCanvas(W*rep,(H-topEdge)*rep);c=a.getContext('2d'); c.scale(rep,rep); c.translate(0,-topEdge)
register(9,print);fs.writeFileSync('exposed.png',a.toBuffer('image/png'))
