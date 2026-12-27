import {STYLES,dimensions,variations,render} from './engine.js';
const $=id=>document.getElementById(id);let style=STYLES[0],current=null,busy=false;
for(const [i,name] of STYLES.entries()){
 const b=document.createElement('button'),c=document.createElement('canvas'),s=document.createElement('span');
 b.className='style';b.type='button';b.setAttribute('aria-pressed',String(i===0));b.setAttribute('aria-label',name);c.width=240;c.height=160;render(c,name,1119+i*91);s.textContent=name;b.append(c,s);
 b.onclick=()=>{style=name;for(const el of $('styles').children)el.setAttribute('aria-pressed',String(el===b));};$('styles').append(b);
}
function save(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);}
function png(canvas){return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('PNG export failed')),'image/png'));}
async function generate(){
 if(busy)return;busy=true;$('generate').disabled=true;$('manifest').disabled=true;$('gallery').replaceChildren();
 try{
  const count=Number($('count').value),seedInput=$('seed');if(seedInput.value!==''&&!seedInput.checkValidity())throw Error('Use a whole seed between 0 and 4294967295.');
  const seed=seedInput.value===''?crypto.getRandomValues(new Uint32Array(1))[0]:Number(seedInput.value);
  const config={style,palette:$('palette').value,ratio:$('ratio').value,resolution:Number($('resolution').value),seed,seeds:variations(seed,count)};
  current=config;const [pw,ph]=dimensions(config.ratio,360),[ew,eh]=dimensions(config.ratio,config.resolution);
  $('summary').textContent=count+' variations · '+ew+' × '+eh+' px export';
  for(const [index,s] of config.seeds.entries()){
   const card=document.createElement('article'),c=document.createElement('canvas'),meta=document.createElement('div'),info=document.createElement('div'),name=document.createElement('b'),detail=document.createElement('small'),btn=document.createElement('button');
   card.className='result';meta.className='meta';c.width=pw;c.height=ph;render(c,config.style,s,config.palette);c.setAttribute('aria-label',config.style+' variation '+(index+1));name.textContent=config.style+' '+String(index+1).padStart(2,'0');detail.textContent='Seed '+s;btn.textContent='PNG';btn.setAttribute('aria-label','Download variation '+(index+1)+' PNG');
   btn.onclick=async()=>{btn.disabled=true;btn.textContent='Rendering…';try{const full=document.createElement('canvas');full.width=ew;full.height=eh;render(full,config.style,s,config.palette);save(await png(full),'nazim-'+config.style.toLowerCase().replaceAll(' ','-')+'-'+s+'.png');}catch(e){$('status').textContent=e.message;}finally{btn.disabled=false;btn.textContent='PNG';}};
   info.append(name,detail);meta.append(info,btn);card.append(c,meta);$('gallery').append(card);
   if(index%8===0){$('status').textContent='Generating '+(index+1)+' / '+count;await new Promise(requestAnimationFrame);}
  }
  $('status').textContent='Ready · batch seed '+seed;$('manifest').disabled=false;
 }catch(e){$('status').textContent=e.message;current=null;}finally{busy=false;$('generate').disabled=false;}
}
$('generate').onclick=generate;
$('manifest').onclick=()=>{if(current)save(new Blob([JSON.stringify(current,null,2)],{type:'application/json'}),'nazim-background-seeds.json');};
generate();
