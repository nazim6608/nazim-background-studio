export const STYLES = ['Abstract','Luxury','Product stage','Technology','Corporate','Texture','Nature'];
export const PALETTES = {
 ocean:['#061b34','#156679','#5bc5d0','#d1f2ed'],
 rose:['#321932','#a34c6b','#eca799','#fff2df'],
 earth:['#352820','#895d41','#d0a86f','#f7e4c5'],
 mint:['#092e30','#32796e','#9ad5b6','#f2f9d9'],
 violet:['#181432','#574f9f','#b995df','#efd9ff']
};
const defaults=['violet','earth','rose','ocean','ocean','earth','mint'];
export function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
export function dimensions(ratio,longEdge){const [a,b]=ratio.split(':').map(Number);if(![1,4,9,16].includes(a)||![1,3,9,16].includes(b)||!['16:9','1:1','9:16','4:3'].includes(ratio)||!Number.isInteger(longEdge)||longEdge<1||longEdge>3840)throw Error('Unsupported dimensions');const s=longEdge/Math.max(a,b);return [Math.round(a*s),Math.round(b*s)];}
export function variations(seed,count){if(!Number.isInteger(count)||count<1||count>200)throw Error('Choose 1–200 variations');const r=rng(seed), out=[], seen=new Set();while(out.length<count){const s=Math.floor(r()*4294967296);if(!seen.has(s)){seen.add(s);out.push(s);}}return out;}
export function render(canvas,style,seed,palette='auto'){
 const i=STYLES.indexOf(style);if(i<0)throw Error('Unknown style');const p=PALETTES[palette==='auto'?defaults[i]:palette];if(!p)throw Error('Unknown palette');
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,d=Math.max(w,h),r=rng(seed);
 const random=(a,b)=>a+(b-a)*r(), pick=()=>p[Math.floor(r()*p.length)];
 c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);c.globalAlpha=1;
 function gradient(a,b,x0=0,y0=0,x1=w,y1=h){let g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g;}
 function bg(a,b){c.fillStyle=gradient(a,b);c.fillRect(0,0,w,h);}
 function glow(x,y,rad,color,alpha=1){c.save();c.globalAlpha=alpha;const g=c.createRadialGradient(x,y,0,x,y,Math.max(1,rad));g.addColorStop(0,color);g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(0,0,w,h);c.restore();}
 function ellipse(x,y,rx,ry,color,alpha=1){c.save();c.globalAlpha=alpha;c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();c.restore();}
 function line(x,y,x2,y2,color,width,alpha=1){c.save();c.strokeStyle=color;c.globalAlpha=alpha;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();c.restore();}
 if(style==='Abstract'){
  bg(p[0],p[1]);for(let k=0;k<8;k++)glow(random(-.1,1.1)*w,random(-.1,1.1)*h,random(.28,.8)*d,pick(),random(.3,.9));
  for(let k=0;k<5;k++){c.save();c.globalAlpha=.17;c.fillStyle=gradient(p[3],p[1]);c.beginPath();const y=random(.15,1)*h;c.moveTo(-.2*w,y);c.bezierCurveTo(.32*w,y-.7*h,.72*w,y+.4*h,1.2*w,y-.15*h);c.lineTo(1.2*w,y+.25*h);c.bezierCurveTo(.7*w,y+.75*h,.2*w,y-.25*h,-.2*w,y+.45*h);c.fill();c.restore();}
 }else if(style==='Luxury'){
  bg(p[0],p[1]);glow(w*.6,h*.25,d*.8,p[2],.5);
  for(let j=0;j<24;j++){c.save();c.strokeStyle=gradient(p[0],p[3]);c.globalAlpha=random(.09,.52);c.lineWidth=random(.001,.008)*d;const y=random(-.8,1.5)*h;c.beginPath();c.moveTo(-.1*w,y);c.bezierCurveTo(.15*w,y-.15*h,.48*w,y+.8*h,1.1*w,y-.2*h);c.stroke();c.restore();}
  for(let j=0;j<4;j++)glow(random(0,1)*w,random(0,1)*h,d*.18,p[3],.12);
 }else if(style==='Product stage'){
  bg(p[1],p[3]);glow(w*.55,h*.15,d*.8,p[3],.85);const floor=h*.66;c.fillStyle=gradient(p[2],p[1],0,floor,0,h);c.fillRect(0,floor,w,h-floor);
  const cx=w*random(.40,.61),cy=h*.76,rx=Math.min(w*.28,h*.46),ry=h*.075,th=h*random(.10,.20);
  ellipse(cx+rx*.12,cy+th*.92,rx*1.2,ry*.62,p[0],.22);c.fillStyle=gradient(p[1],p[2],cx-rx,0,cx+rx,0);c.fillRect(cx-rx,cy,rx*2,th);ellipse(cx,cy+th,rx,ry,p[1]);ellipse(cx,cy,rx,ry,gradient(p[3],p[2]));
 }else if(style==='Technology'){
  bg(p[0],p[1]);glow(w*.78,h*.25,d*.66,p[1],.8);const pts=Array.from({length:55},()=>[r()*w,r()*h]);
  for(let j=0;j<pts.length;j++)for(let k=j+1;k<pts.length;k++){let a=pts[j],b=pts[k];if(Math.hypot(a[0]-b[0],a[1]-b[1])<d*.16)line(...a,...b,p[2],Math.max(1,d*.0008),.17);}
  for(const [x,y] of pts){ellipse(x,y,d*.002,d*.002,p[3],.8);if(r()<.25)glow(x,y,d*.07,p[2],.36);}
 }else if(style==='Corporate'){
  bg(p[0],p[1]);glow(w*.1,h*.1,d*.7,p[1],.5);for(let k=0;k<9;k++){const x=w*(.5+k*.09+random(-.04,.04)),b=w*random(.05,.17);c.save();c.fillStyle=gradient(p[2],p[0]);c.globalAlpha=random(.1,.35);c.beginPath();c.moveTo(x,-h*.1);c.lineTo(x+b,-h*.1);c.lineTo(x-b*.8,h*1.1);c.lineTo(x-b*1.8,h*1.1);c.closePath();c.fill();c.restore();}
 }else if(style==='Texture'){
  bg(p[1],p[2]);for(let k=0;k<20;k++)glow(r()*w,r()*h,random(.1,.45)*d,pick(),.12);
  const n=Math.min(45000,Math.floor(w*h/90));for(let k=0;k<n;k++){c.globalAlpha=random(.025,.14);c.fillStyle=r()<.5?p[0]:p[3];const s=random(.4,2.2)*d/1000;c.fillRect(r()*w,r()*h,s*2,s);}c.globalAlpha=1;
  for(let k=0;k<34;k++){const y=r()*h;line(0,y,w,y+random(-.025,.025)*h,p[0],Math.max(.5,d*.0005),.08);}
 }else{
  bg(p[0],p[1]);glow(w*.25,h*.12,d*.95,p[3],.65);for(let k=0;k<45;k++){const x=r()*w,y=r()*h,rad=random(.008,.09)*d;glow(x,y,rad,p[3],random(.05,.28));}
  for(let k=0;k<15;k++){const x=random(.65,1.3)*w,y=random(-.15,1.1)*h;c.save();c.translate(x,y);c.rotate(random(-1.5,1.5));ellipse(0,0,d*random(.04,.09),d*random(.008,.03),p[0],.14);c.restore();}
 }
 c.restore();
}
