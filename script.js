// Edit these settings when the details are confirmed.
const config={"date": "2027-02-11T11:00:00+05:30", "venue": "Bride’s House · Perooli House, Thiruvangoor", "time": "Muhurtham: 11:00 AM – 12:00 PM", "maps": "https://www.google.com/maps/search/?api=1&query=Perooli%20House%2C%20Thiruvangoor%2C%20Kerala%2C%20India", "story": ["We first met at a PSC coaching centre in Koyilandy. Over time, we became friends.", "Our friendship gradually grew into love, and we decided to build a life together.", "On 11 February 2027, we look forward to beginning our married life with the blessings of our families and friends."], "music": true};
const $=id=>document.getElementById(id);
$('open').onclick=(event)=>{$('envelope').classList.add('opening');document.body.classList.add('cinema-start');$('open').disabled=true;document.body.classList.remove('sealed');$('invitation').inert=false;setTimeout(()=>{$('envelope').hidden=true;if(event.detail===0)$('scratch').focus({preventScroll:true})},motion.matches?0:1250);if(config.music){$('audio').src='assets/music.mp3?v=final3';$('music').hidden=false;$('audio').volume=0;$('audio').play().then(()=>{let a=$('audio');let fade=setInterval(()=>{if(a.paused||a.volume>=.55){clearInterval(fade);return}a.volume=Math.min(.55,a.volume+.025)},80)}).catch(()=>{$('music').textContent='♫'})}};
const countdown=$('countdown');const units=['Days','Hours','Minutes','Seconds'];countdown.innerHTML=units.map(l=>`<div><strong>00</strong>${l}</div>`).join('');function tick(){let s=Math.max(0,Math.floor((new Date(config.date)-Date.now())/1000));[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach((n,i)=>{const el=countdown.children[i].firstElementChild;const value=String(n).padStart(2,'0');if(el.textContent!==value){el.textContent=value;if(el.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{opacity:.45,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:280})}})}tick();setInterval(tick,1000);
if(config.venue||config.time)$('venue').textContent=config.venue;if(config.maps){$('map').href=config.maps;$('map').hidden=false}const chapters=[['Where It All Began','We met at a PSC coaching centre in Koyilandy, both pursuing our own dreams. We had no idea that this simple meeting would bring us together for life.'],['A Beautiful Friendship','As time passed, our friendship grew into a bond we cherished. Getting to know each other became one of the loveliest parts of our journey.'],['When Friendship Became Love','Without even realising when it happened, friendship turned into love. We found in each other someone with whom we could imagine a future.'],['The Beginning of Forever','On 11 February 2027, we begin our married life together, grateful for the journey that brought us here and the blessings of our loved ones.']];
$('story').replaceChildren(...chapters.map(([title,copy],i)=>{const card=document.createElement('article');card.className='story-card';const img=document.createElement('img');img.src=`assets/story${i+1}.webp`;img.loading='lazy';img.decoding='async';img.alt=['Illustrated couple meeting with books','Illustrated couple sharing a conversation','Illustrated couple holding hands','Illustrated couple in traditional wedding attire'][i];const body=document.createElement('div');const label=document.createElement('small');label.textContent=`CHAPTER ${["I","II","III","IV"][i]}`;const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=copy;body.append(label,h,p);const frame=document.createElement('figure');frame.className='story-illustration';frame.append(img);const marker=document.createElement('span');marker.className='story-marker';marker.setAttribute('aria-hidden','true');marker.textContent=['I','II','III','IV'][i];card.append(frame,body,marker);return card}));
document.querySelectorAll('[data-photo]').forEach(el=>{let img=new Image();img.onload=()=>{el.style.backgroundSize="cover";el.style.backgroundImage=`url("${img.src}")`;el.textContent='';el.setAttribute('role',el.closest('.gallery')?'button':'img');el.setAttribute('aria-label',el.closest('.gallery')?'Open gallery photograph '+el.dataset.photo.match(/\d+/)[0]:el.dataset.photo.replace('.jpg','')+' photograph')};img.src='assets/'+el.dataset.photo+'?v=final2'});
$('music').onclick=()=>{let a=$('audio');if(a.paused){a.volume=.55;a.play().catch(()=>{})}else a.pause()};
$('calendar').onclick=()=>{let ics='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Dipin Athira//Wedding//EN\r\nBEGIN:VEVENT\r\nUID:dipin-athira-20270211@wedding\r\nDTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')+'\r\nDTSTART:20270211T053000Z\r\nDTEND:20270211T063000Z\r\nSUMMARY:Dipin Das and Athira Wedding\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n';let url=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));let a=document.createElement('a');a.href=url;a.download='wedding.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};

// Reveal sections only when motion is permitted.
if(!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:0.08});document.querySelectorAll("main section").forEach(el=>{el.classList.add("reveal");observer.observe(el)})}

// Decorative effects are disabled for reduced motion.
document.body.classList.add('sealed');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
function decorate(){const layer=$('petals');layer.replaceChildren();if(motion.matches)return;for(let i=0;i<8;i++){const p=document.createElement('span');p.className=i%11===0?'butterfly':i%3===0?'spark':'petal';p.style.setProperty('--x',Math.random()*100+'%');p.style.setProperty('--duration',13+Math.random()*15+'s');p.style.setProperty('--delay',-Math.random()*20+'s');p.style.setProperty('--drift',Math.random()*140-70+'px');layer.append(p)}}
decorate();motion.addEventListener?.('change',decorate);

const audio=$('audio');function musicState(){ $('music').textContent='♫';$('music').classList.toggle('playing',!audio.paused);$('music').setAttribute('aria-label',audio.paused?'Play background music':'Pause background music'); }audio.addEventListener('play',musicState);audio.addEventListener('pause',musicState);audio.addEventListener('error',()=>{$('music').textContent='♫';$('music').setAttribute('aria-label','Music unavailable')});
const photos=[...document.querySelectorAll('.gallery [data-photo]')], dialog=$('photoDialog');let current=0, touchX=0, lastSwipe=0;
function showPhoto(i){current=(i+photos.length)%photos.length;photos.forEach((p,j)=>{const depth=(j-current+photos.length)%photos.length;const frame=p.closest('figure');frame.dataset.depth=depth;frame.style.zIndex=photos.length-depth;frame.inert=depth!==0;p.tabIndex=depth===0?0:-1;p.classList.toggle('featured',depth===0)});$('photoStatus').textContent=`Moment ${current+1} of ${photos.length} · Swipe to explore`;if(dialog.open){const box=$('largePhoto');box.style.backgroundImage=`url('assets/${photos[current].dataset.photo}?v=38')`;box.textContent='';box.setAttribute('aria-label',`Gallery moment ${current+1}`)}}
photos.forEach((p,i)=>{const open=()=>{if(Date.now()-lastSwipe<400)return;dialog.showModal();showPhoto(i)};p.addEventListener('click',open);p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});
$('prevPhoto').onclick=$('dialogPrev').onclick=()=>showPhoto(current-1);$('nextPhoto').onclick=$('dialogNext').onclick=()=>showPhoto(current+1);$('resetPhoto').onclick=()=>showPhoto(0);$('closePhoto').onclick=()=>dialog.close();for(const el of [dialog,document.querySelector('.gallery')]){el.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showPhoto(current+(e.key==='ArrowRight'?1:-1))}});el.addEventListener('touchstart',e=>touchX=e.changedTouches[0].clientX,{passive:true});el.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>50){lastSwipe=Date.now();showPhoto(current+(dx<0?1:-1))}},{passive:true})}showPhoto(0);

// V24: gentle, one-time artwork reveal, with a visible fallback.
if (!motion.matches && 'IntersectionObserver' in window) {
 const artObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if(entry.isIntersecting){entry.target.classList.add('art-visible');artObserver.unobserve(entry.target);}
 }), {threshold:0.12});
 document.querySelectorAll('.event-art, .story-illustration').forEach(el=>{el.classList.add('art-reveal');artObserver.observe(el);});
}

// V41: reveal each chapter once, with reduced-motion support.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
 const storyObserver = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add('chapter-visible');storyObserver.unobserve(entry.target);} }), {threshold:0.15});
 document.querySelectorAll('#story .story-card').forEach(card => storyObserver.observe(card));
}

// Hands-free scrolling begins only after the scratch reveal.
let autoActive=false,autoFrame=0,autoLast=0,autoTarget=0,autoSpeed=0,autoDelay=0;
function stopAuto(){autoActive=false;cancelAnimationFrame(autoFrame);clearTimeout(autoDelay);}
function autoStep(t){if(!autoActive)return;if(document.hidden||document.querySelector('dialog[open]')){stopAuto();return;}if(!autoLast)autoLast=t;const dt=Math.min(t-autoLast,50);autoSpeed=Math.min(.065,autoSpeed+dt*.00009);autoTarget+=dt*autoSpeed;autoLast=t;window.scrollTo({top:autoTarget,behavior:'instant'});if(autoTarget>=document.documentElement.scrollHeight-innerHeight-1){stopAuto();return;}autoFrame=requestAnimationFrame(autoStep);}
function startAuto(){if(motion.matches||document.hidden)return;stopAuto();autoDelay=setTimeout(()=>{autoActive=true;autoLast=0;autoSpeed=.035;autoTarget=scrollY;autoFrame=requestAnimationFrame(autoStep);},2200);}
for(const event of ['wheel','touchstart','pointerdown'])window.addEventListener(event,stopAuto,{passive:true});
window.addEventListener('keydown',e=>{if(e.target!==$('scratch')&&['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' ','Tab','Escape'].includes(e.key))stopAuto();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAuto();});
motion.addEventListener?.('change',()=>{if(motion.matches)stopAuto();});

const sc=$('scratch'), sx=sc.getContext('2d',{willReadFrequently:true});let scratching=false,last=null;
const heart=new Path2D('M150 273 C115 245 12 177 12 91 C12 12 106 -4 150 72 C194 -4 288 12 288 91 C288 177 185 245 150 273Z');
sx.save();sx.scale(2,2);
// Physically inspired gold surface: distance-field bevel, reflected studio lights.
sx.fillStyle='#fff';sx.fill(heart);sx.restore();
const surface=sx.getImageData(0,0,600,600), data=surface.data, W=600;
const dist=new Float32Array(W*W);for(let i=0;i<dist.length;i++)dist[i]=data[i*4+3]>127?10000:0;
for(let y=1;y<W-1;y++)for(let x=1;x<W-1;x++){let i=y*W+x;dist[i]=Math.min(dist[i],dist[i-1]+1,dist[i-W]+1,dist[i-W-1]+1.414,dist[i-W+1]+1.414)}
for(let y=W-2;y>0;y--)for(let x=W-2;x>0;x--){let i=y*W+x;dist[i]=Math.min(dist[i],dist[i+1]+1,dist[i+W]+1,dist[i+W+1]+1.414,dist[i+W-1]+1.414)}
const height=d=>Math.sqrt(Math.max(0,1-Math.pow(1-Math.min(d/125,1),2)))*85;
for(let y=1;y<W-1;y++)for(let x=1;x<W-1;x++){let i=y*W+x,k=i*4;if(!data[k+3])continue;let nx=(height(dist[i-1])-height(dist[i+1]))*.5,ny=(height(dist[i-W])-height(dist[i+W]))*.5,nz=1,l=Math.hypot(nx,ny,nz);nx/=l;ny/=l;nz/=l;let rx=2*nz*nx,ry=2*nz*ny;let light=.36+.27*Math.max(0,-nx*.45-ny*.55+nz*.7)+.36*Math.exp(-Math.pow((rx+.42)*3,2)-Math.pow((ry+.35)*1.8,2))+.29*Math.exp(-Math.pow((rx-.55)*4,2)-Math.pow((ry-.38)*3,2));light+=.15*Math.sin((rx+ry)*5+1.4)+.12*Math.exp(-Math.pow((y-120+x*.22)/43,2));light=Math.max(.12,Math.min(1.25,light));data[k]=Math.min(255,65+190*light);data[k+1]=Math.min(255,30+190*light);data[k+2]=Math.min(255,5+135*light);}
sx.putImageData(surface,0,0);sx.save();sx.scale(2,2);sx.font='italic bold 22px Georgia';sx.textAlign='center';sx.fillStyle='#fff0b8';sx.fillText('Scratch Here',150,142);sx.fillStyle='#68420e';sx.fillText('Scratch Here',150,140);sx.restore();
// Measure only pixels originally inside the foil, not the transparent canvas corners.
const coverage=document.createElement('canvas');coverage.width=coverage.height=120;const cx=coverage.getContext('2d',{willReadFrequently:true});cx.drawImage(sc,0,0,120,120);const original=cx.getImageData(0,0,120,120).data;const sample=[];for(let i=3;i<original.length;i+=4)if(original[i]>200)sample.push(i);
let revealed=false,frame=0;
function checkCoverage(){frame=0;if(revealed)return;const pixels=cx.getImageData(0,0,120,120).data;let cleared=0;for(const i of sample)if(pixels[i]<40)cleared++;if(cleared/sample.length>=.5)reveal()}
function scratch(e){if(revealed)return;const r=sc.getBoundingClientRect(),p=[(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*600/r.height];sx.globalCompositeOperation='destination-out';sx.lineWidth=72;sx.lineCap='round';sx.beginPath();sx.moveTo(...(last||p));sx.lineTo(p[0]+.01,p[1]);sx.stroke();cx.globalCompositeOperation='destination-out';cx.lineWidth=14.4;cx.lineCap='round';cx.beginPath();cx.moveTo((last||p)[0]/5,(last||p)[1]/5);cx.lineTo(p[0]/5+.002,p[1]/5);cx.stroke();last=p;if(!frame)frame=requestAnimationFrame(checkCoverage)}
sc.addEventListener('pointerdown',e=>{if(revealed)return;sc.parentElement.classList.add('scratch-started');scratching=true;last=null;sc.setPointerCapture(e.pointerId);scratch(e)});sc.addEventListener('pointermove',e=>{if(scratching)scratch(e)});['pointerup','pointercancel','lostpointercapture'].forEach(n=>sc.addEventListener(n,()=>{scratching=false;last=null}));sc.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();reveal()}});

function celebrateHeart(){
 if(motion.matches)return;
 sc.parentElement.classList.add('heart-celebrate');
 const c=document.createElement('canvas');c.className='cinema-fireworks';c.setAttribute('aria-hidden','true');document.body.append(c);const g=c.getContext('2d'),d=Math.min(devicePixelRatio||1,1),w=innerWidth,h=innerHeight;c.width=w*d;c.height=h*d;g.scale(d,d);let particles=[],start=performance.now(),prev=start,burst=0;
 const palette=['#fff6cf','#ffd778','#e7a83d','#fffef0'];
 function explode(x,y){for(let i=0;i<42;i++){let a=Math.random()*Math.PI*2,v=45+Math.random()*240;particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.65+Math.random()*.65,age:0,color:palette[i%4]})}}
 function draw(t){let elapsed=(t-start)/1000,dt=Math.min(.04,(t-prev)/1000);prev=t;g.clearRect(0,0,w,h);while(burst<3&&elapsed>=burst*.18){explode(w*[.2,.8,.5,.32,.68][burst],h*[.32,.25,.18,.48,.42][burst]);burst++}g.globalCompositeOperation='lighter';for(const p of particles){p.age+=dt;if(p.age>=p.life)continue;let x=p.x,y=p.y;p.vx*=Math.pow(.55,dt);p.vy=p.vy*Math.pow(.55,dt)+100*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=Math.pow(1-p.age/p.life,.7);g.strokeStyle=p.color;g.shadowColor=p.color;g.shadowBlur=0;g.lineWidth=1.6;g.beginPath();g.moveTo(x-p.vx*.035,y-p.vy*.035);g.lineTo(p.x,p.y);g.stroke()}g.globalAlpha=1;if(elapsed<1.8)requestAnimationFrame(draw);else c.remove()}
 requestAnimationFrame(draw);
}

function reveal(){if(revealed)return;revealed=true;sc.parentElement.classList.add('scratch-started');scratching=false;document.body.classList.remove('locked');sc.classList.add('revealed');celebrateHeart();sc.tabIndex=-1;$('scratchStatus').textContent='Our forever begins on 11 February 2027';setTimeout(()=>{sc.hidden=true},180);startAuto();}

if(!motion.matches&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('film-visible');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.story-illustration,.event-art,.album-subtitle,main section h2').forEach(el=>{if(!el.closest('#home')){el.classList.add('film-item');io.observe(el)}})}
