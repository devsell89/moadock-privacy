const syncLanguage=()=>{
 const lang=/^#en(?:$|-)/.test(location.hash)?'en':'ko'
 document.documentElement.lang=lang
 document.querySelectorAll('.mainnav').forEach(n=>n.classList.remove('open'))
 document.querySelectorAll('.burger').forEach(b=>b.setAttribute('aria-expanded','false'))
 if (!location.hash || /^#(ko|en)$/.test(location.hash)) window.scrollTo({top:0,behavior:'instant'})
};
addEventListener('hashchange',syncLanguage);
syncLanguage();
for(const page of document.querySelectorAll('.language')){
 const menu=page.querySelector('.mainnav'), toggle=page.querySelector('.burger');
 function closeMenu(){menu.classList.remove('open');toggle.setAttribute('aria-expanded','false')}
 toggle.addEventListener('click',()=>toggle.setAttribute('aria-expanded',String(menu.classList.toggle('open'))));
 page.addEventListener('click',e=>{if(!toggle.contains(e.target))closeMenu()});
 page.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){closeMenu();toggle.focus()}});
 let copy=page.querySelector('[data-copy]'),note=page.querySelector('.note'),timer;
 copy.addEventListener('click',async()=>{
  const address=page.querySelector('.email a').textContent;
  try{await navigator.clipboard.writeText(address);copy.classList.add('copied');note.textContent=page.lang==='ko'?'이메일 주소를 복사했습니다.':'Email address copied.'}
  catch{note.textContent=page.lang==='ko'?'주소를 길게 눌러 복사해 주세요.':'Select the address to copy it.'}
  clearTimeout(timer);timer=setTimeout(()=>{note.textContent='';copy.classList.remove('copied')},3200)
 });
 const tabs=[...page.querySelectorAll('[data-scene]')], panels=[...page.querySelectorAll('.exhibit')];
 if(!tabs.length)continue;
 const frame=page.querySelector('.exhibits');let index=0;
 function change(next){
  index=(next+tabs.length)%tabs.length;
  tabs.forEach((tab,j)=>{tab.setAttribute('aria-pressed',String(j===index));panels[j].hidden=j!==index});
  frame.querySelector('.turn b').textContent=String(index+1).padStart(2,'0')
 }
 tabs.forEach((tab,j)=>tab.addEventListener('click',()=>change(j)));
 page.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>change(index+Number(b.dataset.step))));
 page.querySelector('.gallery').addEventListener('keydown',e=>{
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();change(index+(e.key==='ArrowRight'?1:-1));if(tabs.includes(e.target)) tabs[index].focus()}
 });
 let start;
 frame.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 frame.addEventListener('touchend',e=>{if(!start||!e.changedTouches.length)return;let t=e.changedTouches[0],dx=t.clientX-start.clientX,dy=t.clientY-start.clientY;start=null;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5)change(index+(dx<0?1:-1))},{passive:true});
}
