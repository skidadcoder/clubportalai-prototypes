const concepts={daily:{name:'Daily Brief',description:'A calm family briefing, with a little help finding the next step.',focus:'Does the assistant feel easy to discover while keeping family priorities prominent?'},week:{name:'Weekbook',description:'A schedule-led home, with an assistant that helps make sense of your week.',focus:'Does asking about the week make two-athlete logistics easier to understand without hiding the calendar?'},season:{name:'Courtside',description:'An athlete-led season view, with an assistant grounded in the selected athlete.',focus:'Is it clear which athlete the assistant is discussing, and which information belongs to your own account?'}};
const query=new URLSearchParams(location.search);
let concept=Object.hasOwn(concepts,query.get('concept'))?query.get('concept'):'daily';
let view=['home','ready','answer','unavailable'].includes(query.get('view'))?query.get('view'):'home';
const desktop=document.querySelector('#desktop');
const mobile=document.querySelector('#mobile');
function fitPreviews(){
  const desktopStage=document.querySelector('.desktop-stage');
  const scale=desktopStage.clientWidth/1280;
  desktop.style.transform=`scale(${scale})`;
  desktopStage.style.height=`${900*scale}px`;
  const phoneStage=document.querySelector('.phone-stage');
  const phoneScale=Math.min(1,phoneStage.clientWidth/410);
  document.querySelector('.phone-frame').style.transform=`scale(${phoneScale})`;
  phoneStage.style.height=`${864*phoneScale}px`;
}
function updatePreviews(){
  const selected=concepts[concept];
  document.title=`${selected.name} + WPVC AI · Web & Mobile`;
  document.querySelector('#concept-title').textContent=`${selected.name} + WPVC AI`;
  document.querySelector('#concept-description').textContent=selected.description;
  document.querySelector('#review-focus').textContent=selected.focus;
  document.querySelector('#view').value=view;
  for(const link of document.querySelectorAll('[data-concept]')){
    if(link.dataset.concept===concept)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
    link.href=`?concept=${link.dataset.concept}&view=${view}`;
  }
  const params=new URLSearchParams({concept,embed:'1'});
  if(view!=='home')params.set('ai',view);
  desktop.title=`${selected.name} desktop prototype`;
  mobile.title=`${selected.name} mobile prototype`;
  desktop.src=`app.html?${params}`;
  mobile.src=`app.html?${params}`;
  const standalone=new URLSearchParams({concept});
  if(view!=='home')standalone.set('ai',view);
  document.querySelector('#standalone').href=`app.html?${standalone}`;
  const url=new URL(location);url.searchParams.set('concept',concept);url.searchParams.set('view',view);history.replaceState(null,'',url);
  fitPreviews();
}
document.querySelector('#view').addEventListener('change',event=>{view=event.target.value;updatePreviews();});
document.querySelector('#reset').addEventListener('click',()=>updatePreviews());
document.querySelector('.concept-tabs').addEventListener('click',event=>{const link=event.target.closest('[data-concept]');if(!link||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();concept=link.dataset.concept;updatePreviews();});
new ResizeObserver(fitPreviews).observe(document.querySelector('#previews'));
updatePreviews();
