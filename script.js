document.addEventListener('DOMContentLoaded',function(){
 var q=document.getElementById('cq'),fs=document.getElementById('fs'),fst=document.getElementById('fst'),ft=document.getElementById('ft'),cnt=document.getElementById('ccount');
 function filt(){if(!q)return;var v=q.value.toLowerCase(),s=fs?fs.value:'',st=fst?fst.value:'',t=ft?ft.value:'',n=0;
 document.querySelectorAll('.college-card').forEach(function(c){var ok=c.dataset.name.toLowerCase().includes(v)&&(!s||c.dataset.stream.includes(s))&&(!st||c.dataset.state===st)&&(!t||c.dataset.type===t);c.style.display=ok?'':'none';if(ok)n++;});
 if(cnt)cnt.textContent=n+' colleges found';}
 [q,fs,fst,ft].forEach(function(e){if(e){e.addEventListener('input',filt);e.addEventListener('change',filt);}});
 var form=document.getElementById('applyForm');
 if(form){form.addEventListener('submit',function(ev){ev.preventDefault();var mob=form.querySelector('[name=mobile]').value.trim();
 if(!/^[6-9][0-9]{9}$/.test(mob)){alert('Please enter a valid 10-digit Indian mobile number.');return;}
 var msg='Hello College Connectify, I want admission guidance.%0AName: '+encodeURIComponent(form.querySelector('[name=name]').value)+'%0AMobile: '+mob+'%0ACourse: '+encodeURIComponent(form.querySelector('[name=course]').value)+'%0AState: '+encodeURIComponent(form.querySelector('[name=state]').value);
 window.open('https://wa.me/917093320572?text='+msg,'_blank');});}
});
