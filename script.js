// Edit these settings when the details are confirmed.
const config={"date": "2027-02-11T11:00:00+05:30", "venue": "Bride’s residence · Perooli House, Thiruvangoor", "time": "Muhurtham: 11:00 AM – 12:00 PM", "maps": "", "reception": "Thursday, 11 February 2027 · 5 PM onwards · Puthiyottil (Vigneswara), Kollam, Koyilandy", "family": "", "story": ["We first met at a PSC coaching centre in Koyilandy. Over time, we became friends.", "Our friendship gradually grew into love, and we decided to build a life together.", "On 11 February 2027, we look forward to beginning our married life with the blessings of our families and friends."], "music": true};
const $=id=>document.getElementById(id);
$('open').onclick=(event)=>{$('envelope').classList.add('opening');document.body.classList.add('cinema-start');$('open').disabled=true;document.body.classList.remove('sealed');$('invitation').inert=false;setTimeout(()=>{$('envelope').hidden=true;if(event.detail===0)$('scratch').focus({preventScroll:true})},motion.matches?0:2050);if(config.music){$('audio').src='assets/music.mp3';$('music').hidden=false;$('audio').volume=0;$('audio').play().then(()=>{let a=$('audio');let fade=setInterval(()=>{if(a.paused||a.volume>=.55){clearInterval(fade);return}a.volume=Math.min(.55,a.volume+.025)},80)}).catch(()=>{$('music').textContent='♫'})}};
const countdown=$('countdown');const units=['Days','Hours','Minutes','Seconds'];countdown.innerHTML=units.map(l=>`<div><strong>00</strong>${l}</div>`).join('');function tick(){let s=Math.max(0,Math.floor((new Date(config.date)-Date.now())/1000));[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach((n,i)=>{const el=countdown.children[i].firstElementChild;const value=String(n).padStart(2,'0');if(el.textContent!==value){el.textContent=value;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{opacity:.45,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:280})}})}tick();setInterval(tick,1000);
if(config.venue||config.time)$('venue').textContent=config.venue;if(config.maps){$('map').href=config.maps;$('map').hidden=false}if(config.reception)$('reception').textContent=config.reception.split(' · ').slice(2).join(' · ');if(config.family)$('family').textContent=config.family;const chapters=[['Where It All Began','We met at a PSC coaching centre in Koyilandy, both pursuing our own dreams. We had no idea that this simple meeting would bring us together for life.'],['A Beautiful Friendship','As time passed, our friendship grew into a bond we cherished. Getting to know each other became one of the loveliest parts of our journey.'],['When Friendship Became Love','Without even realising when it happened, friendship turned into love. We found in each other someone with whom we could imagine a future.'],['The Beginning of Forever','On 11 February 2027, we begin our married life together, grateful for the journey that brought us here and the blessings of our loved ones.']];
$('story').replaceChildren(...chapters.map(([title,copy],i)=>{const card=document.createElement('article');card.className='story-card';const img=document.createElement('img');img.src=`assets/story${i+1}.webp`;img.loading='lazy';img.decoding='async';img.alt=['Illustrated couple meeting with books','Illustrated couple sharing a conversation','Illustrated couple holding hands','Illustrated couple in traditional wedding attire'][i];const body=document.createElement('div');const label=document.createElement('small');label.textContent=`CHAPTER ${["I","II","III","IV"][i]}`;const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=copy;body.append(label,h,p);const frame=document.createElement('figure');frame.className='story-illustration';frame.append(img);const marker=document.createElement('span');marker.className='story-marker';marker.setAttribute('aria-hidden','true');marker.textContent=['I','II','III','IV'][i];card.append(frame,body,marker);return card}));
document.querySelectorAll('[data-photo]').forEach(el=>{let img=new Image();img.onload=()=>{el.style.backgroundSize="cover";el.style.backgroundImage=`url("${img.src}")`;el.textContent='';el.setAttribute('role',el.closest('.gallery')?'button':'img');el.setAttribute('aria-label',el.closest('.gallery')?'Open gallery photograph '+el.dataset.photo.match(/\d+/)[0]:el.dataset.photo.replace('.jpg','')+' photograph')};img.src='assets/'+el.dataset.photo+'?v=38'});
$('music').onclick=()=>{let a=$('audio');if(a.paused){a.volume=.55;a.play().catch(()=>{})}else a.pause()};
$('calendar').onclick=()=>{let ics='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Dipin Athira//Wedding//EN\r\nBEGIN:VEVENT\r\nUID:dipin-athira-20270211@wedding\r\nDTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')+'\r\nDTSTART:20270211T053000Z\r\nDTEND:20270211T063000Z\r\nSUMMARY:Dipin Das and Athira Wedding\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n';let url=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));let a=document.createElement('a');a.href=url;a.download='wedding.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};

// Reveal sections only when motion is permitted.
if(!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:0.08});document.querySelectorAll("main section").forEach(el=>{el.classList.add("reveal");observer.observe(el)})}

// Decorative effects are disabled for reduced motion.
document.body.classList.add('sealed');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
function decorate(){const layer=$('petals');layer.replaceChildren();if(motion.matches)return;for(let i=0;i<15;i++){const p=document.createElement('span');p.className=i%11===0?'butterfly':i%3===0?'spark':'petal';p.style.setProperty('--x',Math.random()*100+'%');p.style.setProperty('--duration',13+Math.random()*15+'s');p.style.setProperty('--delay',-Math.random()*20+'s');p.style.setProperty('--drift',Math.random()*140-70+'px');layer.append(p)}}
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

// Optional hands-free scrolling; manual interaction pauses it.
(()=>{const b=document.getElementById('autoScroll'), envelope=document.getElementById('envelope');let active=false,frame=0,last=0,target=0;
function stop(){active=false;cancelAnimationFrame(frame);b.textContent='↓ Auto scroll';b.setAttribute('aria-pressed','false');}
function step(t){if(!active)return;if(document.hidden||document.querySelector('dialog[open]')){stop();return;}if(!last)last=t;target+=Math.min(t-last,50)*.085;last=t;window.scrollTo({top:target,behavior:'instant'});if(target>=document.documentElement.scrollHeight-innerHeight-1){stop();return;}frame=requestAnimationFrame(step);}
b.onclick=()=>{if(b.hidden)return;if(active){stop();return;}active=true;last=0;target=scrollY;b.textContent='Ⅱ Pause scroll';b.setAttribute('aria-pressed','true');frame=requestAnimationFrame(step);};
for(const event of ['wheel','touchstart','pointerdown'])window.addEventListener(event,e=>{if(active&&!b.contains(e.target))stop();},{passive:true});window.addEventListener('keydown',e=>{if(active&&['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key)&&e.target!==b)stop();});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});})();

const sc=$('scratch'), sx=sc.getContext('2d');let scratching=false,last=null;
const heart=new Path2D('M150 273 C115 245 12 177 12 91 C12 12 106 -4 150 72 C194 -4 288 12 288 91 C288 177 185 245 150 273Z');
sx.save();sx.scale(2,2);
// Sculpted gold: concentric bevels and curved studio reflections.
const foil=sx.createLinearGradient(30,5,260,280);
[[0,'#fff0b1'],[.18,'#dca844'],[.35,'#fff4c2'],[.53,'#bd8426'],[.72,'#f6d27c'],[.88,'#9b641b'],[1,'#eac06a']].forEach(([p,c])=>foil.addColorStop(p,c));
sx.fillStyle=foil;sx.fill(heart);sx.save();sx.clip(heart);
const dome=sx.createRadialGradient(105,85,5,150,130,170);[[0,'#fff9dc'],[.25,'#ffe6a0'],[.55,'#e4b34e'],[.78,'#ad7420'],[1,'#69400e']].forEach(([p,c])=>dome.addColorStop(p,c));sx.fillStyle=dome;sx.fillRect(0,0,300,300);
const reflection=sx.createLinearGradient(25,10,210,200);reflection.addColorStop(0,'#ffffff00');reflection.addColorStop(.35,'#fff9dcbb');reflection.addColorStop(.48,'#fff9dc33');reflection.addColorStop(.65,'#ffffff00');sx.fillStyle=reflection;sx.beginPath();sx.ellipse(103,72,110,45,-.42,0,Math.PI*2);sx.fill();
const lower=sx.createRadialGradient(205,220,4,205,220,100);lower.addColorStop(0,'#ffdf89aa');lower.addColorStop(1,'#ffdf8900');sx.fillStyle=lower;sx.fillRect(0,0,300,300);
for(const [w,c] of [[17,'#69400e'],[13,'#b78029'],[9,'#ffe6a0'],[5,'#fff5cd'],[2,'#b57b22']]){sx.lineWidth=w;sx.strokeStyle=c;sx.stroke(heart)}
sx.restore();sx.font='italic bold 22px Georgia';sx.textAlign='center';sx.fillStyle='#fff0b8';sx.fillText('Scratch Here',150,142);sx.fillStyle='#68420e';sx.fillText('Scratch Here',150,140);sx.restore();
// Measure only pixels originally inside the foil, not the transparent canvas corners.
const original=sx.getImageData(0,0,600,600).data;const sample=[];
for(let y=0;y<600;y+=5)for(let x=0;x<600;x+=5){const i=(y*600+x)*4+3;if(original[i]>200)sample.push(i)}
let revealed=false,frame=0;
function checkCoverage(){frame=0;if(revealed)return;const pixels=sx.getImageData(0,0,600,600).data;let cleared=0;for(const i of sample)if(pixels[i]<40)cleared++;if(cleared/sample.length>=.5)reveal()}
function scratch(e){if(revealed)return;const r=sc.getBoundingClientRect(),p=[(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*600/r.height];sx.globalCompositeOperation='destination-out';sx.lineWidth=72;sx.lineCap='round';sx.beginPath();sx.moveTo(...(last||p));sx.lineTo(p[0]+.01,p[1]);sx.stroke();last=p;if(!frame)frame=requestAnimationFrame(checkCoverage)}
sc.addEventListener('pointerdown',e=>{if(revealed)return;sc.parentElement.classList.add('scratch-started');scratching=true;last=null;sc.setPointerCapture(e.pointerId);scratch(e)});sc.addEventListener('pointermove',e=>{if(scratching)scratch(e)});['pointerup','pointercancel','lostpointercapture'].forEach(n=>sc.addEventListener(n,()=>{scratching=false;last=null}));sc.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();reveal()}});

function celebrateHeart(){
 if(motion.matches)return;
 const heartBox=sc.parentElement,r=heartBox.getBoundingClientRect();
 heartBox.classList.add('heart-celebrate');
 const layer=document.createElement('div');layer.className='reveal-burst';layer.setAttribute('aria-hidden','true');document.body.append(layer);
 for(let i=0;i<44;i++){const p=document.createElement('i'),a=i*2.39996,d=100+Math.random()*Math.min(innerWidth,420);p.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d-90}px;--spin:${Math.random()*720-360}deg;--delay:${Math.random()*.12}s;--life:${.8+Math.random()*.7}s`;layer.append(p)}
 // Three golden firework bursts, with glowing trails and falling sparks.
 for(let j=0;j<3;j++){
  const x=innerWidth*[.22,.78,.5][j], y=innerHeight*[.32,.28,.20][j];
  for(let k=0;k<56;k++){
   const spark=document.createElement('b'), a=k*Math.PI*2/56, distance=65+Math.random()*Math.min(155,innerWidth*.25);
   spark.className='firework64';spark.style.cssText=`left:${x}px;top:${y}px;--dx:${Math.cos(a)*distance}px;--dy:${Math.sin(a)*distance}px;--delay:${j*.16}s;--life:${1+Math.random()*.45}s;--spark:${['#fff5c2','#ffc44d','#ff922d','#e4b95d'][k%4]}`;layer.append(spark);
  }
 }
 setTimeout(()=>layer.remove(),2200);
}

function reveal(){if(revealed)return;revealed=true;sc.parentElement.classList.add('scratch-started');scratching=false;document.body.classList.remove('locked');sc.classList.add('revealed');celebrateHeart();sc.tabIndex=-1;$('scratchStatus').textContent='Our forever begins on 11 February 2027';setTimeout(()=>{sc.hidden=true},320);const b=$('autoScroll');b.hidden=false;if(!motion.matches)b.click();}
