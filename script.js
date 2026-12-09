document.addEventListener('DOMContentLoaded',function(){
 var q=document.getElementById('cq'),fs=document.getElementById('fs'),fst=document.getElementById('fst'),ft=document.getElementById('ft'),fc=document.getElementById('fc'),cnt=document.getElementById('ccount'),emp=document.getElementById('cempty');
 function nz(s){return (s||'').toLowerCase().replace(/[^a-z0-9]/g,'');}
 function filt(){if(!q)return;var v=q.value.trim().toLowerCase(),s=fs?fs.value:'',st=fst?fst.value:'',t=ft?ft.value:'',cv=fc?fc.value:'',keys=cv?cv.split('|'):[],n=0,cards=document.querySelectorAll('.college-card');
 cards.forEach(function(c){var hay=(c.dataset.name+' '+c.dataset.courses).toLowerCase();var ok=(!v||hay.includes(v))&&(!s||c.dataset.stream.includes(s))&&(!st||c.dataset.state===st)&&(!t||c.dataset.type===t)&&(!keys.length||keys.some(function(k){return c.dataset.courses.toLowerCase().includes(k.toLowerCase());}));c.style.display=ok?'':'none';if(ok)n++;});
 var sg=document.getElementById('csugg');
 if(n===0&&v){var ck=nz(v),courseKeys=null,courseLabel='';
  if(fc){for(var i=1;i<fc.options.length;i++){var o=fc.options[i],ks=o.value.split('|');var hit=ks.some(function(k){var nk=nz(k);return nk.length>=3&&(ck.indexOf(nk)>-1||nk.indexOf(ck)>-1);})||(nz(o.text).length>=3&&(ck.indexOf(nz(o.text))>-1||nz(o.text).indexOf(ck)>-1));if(hit){courseKeys=ks;courseLabel=o.text;break;}}}
  var shown=0;
  cards.forEach(function(c){var sug=false;
   if(courseKeys){sug=courseKeys.some(function(k){return c.dataset.courses.toLowerCase().includes(k.toLowerCase());});}
   else{sug=['iit-bombay','iit-delhi','iit-madras','bits-pilani','vit-vellore','gitam-visakhapatnam'].indexOf(c.dataset.slug)>-1;}
   c.style.display=sug?'':'none';if(sug)shown++;});
  if(sg&&shown>0){sg.hidden=false;sg.textContent=courseKeys?('No exact match for your search — colleges offering '+courseLabel+' (suggestions):'):('No exact match for your search — suggested colleges for you:');}
  else if(sg){sg.hidden=true;}
  if(emp)emp.hidden=shown>0;
 } else { if(sg)sg.hidden=true; if(emp)emp.hidden=n>0; }
 if(cnt){if(cv&&n>0){cnt.textContent=n+' colleges offer '+fc.options[fc.selectedIndex].text;}else{cnt.textContent=n+' colleges found';}}}
 [q,fs,fst,ft,fc].forEach(function(e){if(e){e.addEventListener('input',filt);e.addEventListener('change',filt);}});
 if(q){var P=new URLSearchParams(location.search);if(P.get('q'))q.value=P.get('q');if(fs&&P.get('stream'))fs.value=P.get('stream');if(fc&&P.get('course'))fc.value=P.get('course');if(fst&&P.get('state'))fst.value=P.get('state');if(ft&&P.get('type'))ft.value=P.get('type');if(P.get('q')||P.get('stream')||P.get('course')||P.get('state')||P.get('type'))filt();}
 var sb=document.getElementById('csearch');
 if(sb)sb.addEventListener('click',function(){filt();var tb=document.querySelector('.searchbar');if(tb)tb.scrollIntoView({behavior:'smooth',block:'start'});});
 var YN=new Date(),YS=YN.getFullYear()+(YN.getMonth()>=10?1:0),YL=YS+'-'+String(YS+1).slice(2);
 document.querySelectorAll('.yr').forEach(function(e){e.textContent=YL;});
 var form=document.getElementById('applyForm');
 if(form){form.addEventListener('submit',function(ev){ev.preventDefault();var mob=form.querySelector('[name=mobile]').value.trim();
 if(!/^[6-9][0-9]{9}$/.test(mob)){alert('Please enter a valid 10-digit Indian mobile number.');return;}
 var msg='Hello College Connectify, I want admission guidance.%0AName: '+encodeURIComponent(form.querySelector('[name=name]').value)+'%0AMobile: '+mob+'%0ACourse: '+encodeURIComponent(form.querySelector('[name=course]').value)+'%0AState: '+encodeURIComponent(form.querySelector('[name=state]').value);
 window.open('https://wa.me/919703222544?text='+msg,'_blank');});}
 var cform=document.getElementById('contactForm');
 if(cform){cform.addEventListener('submit',function(ev){ev.preventDefault();var mob=cform.querySelector('[name=mobile]').value.trim();
 if(!/^[6-9][0-9]{9}$/.test(mob)){alert('Please enter a valid 10-digit Indian mobile number.');return;}
 var msg='Hello College Connectify, I have an enquiry.%0AName: '+encodeURIComponent(cform.querySelector('[name=name]').value)+'%0AMobile: '+mob+'%0AEmail: '+encodeURIComponent(cform.querySelector('[name=email]').value)+'%0ATopic: '+encodeURIComponent(cform.querySelector('[name=topic]').value)+'%0AMessage: '+encodeURIComponent(cform.querySelector('[name=message]').value);
 window.open('https://wa.me/919703222544?text='+msg,'_blank');});}
 var track=document.querySelector('.hero-track');
 if(track){
  var slides=Array.prototype.slice.call(track.children),realCount=slides.length-1,current=0,timer=null,animating=false;
  var caption=document.querySelector('.hero-caption-name'),dotsWrap=document.querySelector('.hero-dots');
  var prev=document.querySelector('.hero-prev'),next=document.querySelector('.hero-next'),hero=document.querySelector('.hero-home');
  if(dotsWrap){slides.slice(0,realCount).forEach(function(slide,i){var b=document.createElement('button');b.type='button';b.className='hero-dot';b.setAttribute('aria-label','Show '+(slide.dataset.name||'campus')+' campus');b.addEventListener('click',function(){current=i;render();restart();});dotsWrap.appendChild(b);});}
  function render(){track.style.transform='translateX(-'+(current*100)+'%)';var active=current%realCount;if(caption)caption.textContent=slides[active].dataset.name||'';if(dotsWrap){Array.prototype.forEach.call(dotsWrap.children,function(dot,i){dot.setAttribute('aria-current',i===active?'true':'false');});}}
  function go(step){if(animating)return;var target=current+step;
   if(target<0){track.style.transition='none';current=realCount;render();requestAnimationFrame(function(){requestAnimationFrame(function(){track.style.transition='';current=realCount-1;render();});});return;}
   current=target;render();
   if(target===realCount){animating=true;setTimeout(function(){track.style.transition='none';current=0;render();track.offsetHeight;track.style.transition='';animating=false;},1020);}
  }
  function start(){stop();timer=setInterval(function(){go(1);},5000);}
  function stop(){if(timer)clearInterval(timer);}
  function restart(){start();}
  if(prev)prev.addEventListener('click',function(){go(-1);restart();});
  if(next)next.addEventListener('click',function(){go(1);restart();});
  render();start();
 }
 var pdata=null;try{pdata=JSON.parse(document.getElementById('cc-popup-data').textContent);}catch(e){}
 if(pdata){
  setTimeout(function(){
   if(document.querySelector('.cc-popup-overlay'))return;
   var isC=!!pdata.college;
   function mono(n){return n.split(' ').filter(function(w){return w&&w[0]===w[0].toUpperCase()&&['of','the','and','for'].indexOf(w.toLowerCase())<0;}).slice(0,3).map(function(w){return w[0];}).join('').toUpperCase();}
   var logoHtml=isC?(pdata.logo?'<span class="cc-pop-logo"><img src="'+pdata.logo+'" alt="'+pdata.college+' logo"></span>':'<span class="cc-pop-logo cc-pop-mono">'+mono(pdata.college)+'</span>'):'<span class="cc-pop-brand"><span class="brand-mark" aria-hidden="true"></span></span>';
   var headHtml=isC?('<div class="cc-pop-photo"><img src="'+(pdata.photo||'')+'" alt="'+pdata.college+' campus"></div>'+logoHtml+'<h3 class="cc-pop-title">'+pdata.college+'</h3><p class="cc-pop-sub">Admissions Open '+YL+' • '+pdata.city+', '+pdata.state+'<br>Interested in this college? Get free counselling.</p>'):(logoHtml+'<p class="cc-pop-brandword">College <span>Connectify</span></p><h3 class="cc-pop-title">Get Free Admission Counselling</h3><p class="cc-pop-sub">Admissions Open '+YL+' • Pan-India<br>Tell us your course — we will guide you for free.</p>');
   var opts=pdata.courses.map(function(c){return '<option value="'+c+'">'+c+'</option>';}).join('');
   var ov=document.createElement('div');ov.className='cc-popup-overlay';
   ov.innerHTML='<div class="cc-popup" role="dialog" aria-modal="true" aria-label="Admission enquiry form"><button class="cc-pop-close" type="button" aria-label="Close">×</button>'+headHtml+'<form class="cc-pop-form" novalidate><label>Full Name<input name="pname" type="text" autocomplete="name" placeholder="Your full name" required></label><label>Mobile Number<input name="pmobile" type="tel" inputmode="numeric" autocomplete="tel" placeholder="10-digit mobile number" required></label><label>Email<input name="pemail" type="email" autocomplete="email" placeholder="you@example.com" required></label><label>Interested Course<select name="pcourse" required><option value="">Select a course</option>'+opts+'</select></label><p class="cc-pop-error" hidden></p><button class="btn blue cc-pop-submit" type="submit">Request Free Counselling</button><p class="cc-pop-note">Free counselling • No spam • Reply on WhatsApp</p></form></div>';
   document.body.appendChild(ov);document.body.classList.add('cc-locked');
   var form=ov.querySelector('.cc-pop-form'),err=ov.querySelector('.cc-pop-error');
   function close(){ov.remove();document.body.classList.remove('cc-locked');document.removeEventListener('keydown',onKey);}
   function onKey(e){if(e.key==='Escape')close();}
   document.addEventListener('keydown',onKey);
   ov.querySelector('.cc-pop-close').addEventListener('click',close);
   ov.addEventListener('click',function(e){if(e.target===ov)close();});
   var first=ov.querySelector('[name=pname]');if(first)first.focus();
   form.addEventListener('submit',function(ev){ev.preventDefault();
    var name=form.pname.value.trim(),mob=form.pmobile.value.trim(),email=form.pemail.value.trim(),course=form.pcourse.value;
    function fail(m){err.textContent=m;err.hidden=false;}
    if(!name)return fail('Please enter your full name.');
    if(!/^[6-9][0-9]{9}$/.test(mob))return fail('Please enter a valid 10-digit Indian mobile number.');
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return fail('Please enter a valid email address.');
    if(!course)return fail('Please select your interested course.');
    err.hidden=true;
    var lines=['Hello College Connectify, I want admission guidance.','Name: '+name,'Mobile: '+mob,'Email: '+email,'Interested Course: '+course];
    if(isC)lines.push('College: '+pdata.college);
    ov.querySelector('.cc-popup').innerHTML='<div class="cc-pop-success"><span class="cc-pop-check">✓</span><h3 class="cc-pop-title">Thank you, '+name.split(' ')[0]+'!</h3><p class="cc-pop-sub">Opening WhatsApp — our counsellor will guide you for free.</p></div>';
    window.open('https://wa.me/919703222544?text='+encodeURIComponent(lines.join('\n')),'_blank');
    setTimeout(function(){ov.remove();document.body.classList.remove('cc-locked');document.removeEventListener('keydown',onKey);},2600);
   });
  },10000);
 }
});
