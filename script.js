// Mobile nav
const navToggle=document.getElementById('navToggle'),mainNav=document.getElementById('mainNav');
if(navToggle)navToggle.addEventListener('click',()=>mainNav.classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>mainNav.classList.remove('open')));
// College filtering
const cards=[...document.querySelectorAll('.college-card')];
const searchInput=document.getElementById('collegeSearch'),filterStream=document.getElementById('filterStream'),filterState=document.getElementById('filterState'),filterType=document.getElementById('filterType'),resultCount=document.getElementById('resultCount');
let chipFilter='';
function applyFilters(){
  const q=(searchInput?.value||'').toLowerCase(),s=filterStream?.value||'',st=filterState?.value||'',t=filterType?.value||'';
  let visible=0;
  cards.forEach(c=>{
    const hay=(c.dataset.search+' '+c.textContent).toLowerCase();
    const okQ=!q||hay.includes(q);
    const okS=!s||c.dataset.stream===s||hay.includes(s.toLowerCase());
    const okSt=!st||c.dataset.state===st;
    const okT=!t||c.dataset.type===t;
    const okChip=!chipFilter||hay.includes(chipFilter.toLowerCase());
    const show=okQ&&okS&&okSt&&okT&&okChip;
    c.style.display=show?'':'none'; if(show)visible++;
  });
  if(resultCount)resultCount.textContent=visible+' colleges found';
}
[searchInput,filterStream,filterState,filterType].forEach(el=>{if(el){el.addEventListener('input',applyFilters);el.addEventListener('change',applyFilters)}});
document.querySelectorAll('.chip-btn').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.chip-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');chipFilter=b.dataset.chip;applyFilters();}));
applyFilters();
// Hero search -> filters colleges and scrolls
document.getElementById('heroSearch')?.addEventListener('submit',e=>{
  e.preventDefault();
  if(searchInput)searchInput.value=document.getElementById('searchText').value||'';
  const hs=document.getElementById('searchStream').value, hst=document.getElementById('searchState').value;
  if(filterStream&&[...filterStream.options].some(o=>o.value===hs))filterStream.value=hs;
  if(filterState&&[...filterState.options].some(o=>o.value===hst))filterState.value=hst;
  chipFilter=document.getElementById('searchCourse').value||'';
  applyFilters();
  document.getElementById('colleges').scrollIntoView({behavior:'smooth'});
});
// Collection cards filter
document.querySelectorAll('[data-filter]').forEach(a=>a.addEventListener('click',()=>{chipFilter=a.dataset.filter;applyFilters();}));
// FAQ accordion
document.querySelectorAll('.faq').forEach(f=>{f.querySelector('.faq-q').addEventListener('click',()=>{const open=f.classList.contains('open');document.querySelectorAll('.faq').forEach(x=>x.classList.remove('open'));if(!open)f.classList.add('open');});});
// Counters
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const el=en.target,target=+el.dataset.target;let cur=0;const step=Math.max(1,Math.ceil(target/40));const timer=setInterval(()=>{cur+=step;if(cur>=target){cur=target;clearInterval(timer)}el.textContent=cur;},30);io.unobserve(el);}),{threshold:.4});
document.querySelectorAll('.counter').forEach(el=>io.observe(el));
// Enquiry form
document.getElementById('enquiryForm')?.addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.getElementById('fName').value.trim(),mobile=document.getElementById('fMobile').value.trim(),course=document.getElementById('fCourse').value,state=document.getElementById('fState').value,stream=document.getElementById('fStream').value,msg=document.getElementById('fMsg').value.trim();
  const err=document.getElementById('formError'),succ=document.getElementById('formSuccess');
  if(name.length<2){err.textContent='Please enter your full name.';return}
  if(!/^[6-9]\d{9}$/.test(mobile)){err.textContent='Please enter a valid 10-digit Indian mobile number.';return}
  if(!course){err.textContent='Please select an interested course.';return}
  err.textContent='';succ.hidden=false;
  const text=encodeURIComponent(`Hi College Connectify, I am ${name}. I am interested in ${course} (${stream||'General'}) in ${state||'India'}. My mobile: ${mobile}. ${msg}`);
  document.getElementById('waLink').href=`https://wa.me/917093320572?text=${text}`;
  succ.scrollIntoView({behavior:'smooth'});
});
