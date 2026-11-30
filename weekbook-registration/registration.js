'use strict';
const main=document.querySelector('#main'), dialog=document.querySelector('#doc'), picker=document.querySelector('#example');
const requested=new URLSearchParams(location.search).get('demo');
const modes=Array.from(picker.options,o=>o.value);
let state=fresh(modes.includes(requested)?requested:'tryout');
try{
  const stored=JSON.parse(sessionStorage.getItem(modelKey));
  if(stored && modes.includes(stored.mode) && (!requested || requested===stored.mode)){
    state=stored;
    if(state.page==='review' && !state.status)state.page='documents';
  }
}catch{/* In-memory use remains available. */}
const e=escapeHtml;
const clinic=()=>isClinic(state.mode), offer=()=>clinic()?offers.clinic:offers.tryout;
const chosen=()=>state.players.filter(p=>p.selected);
const fee=()=>state.mode==='free'?0:offer().fee+(state.mode==='changed' && state.repriced?5:0);
const amount=()=>chosen().length*fee()*(clinic()?state.dates.length:1);
const priorCredit=()=>state.mode==='recorded' && chosen().some(p=>p.first===samplePlayers[0].first && p.last===samplePlayers[0].last && p.birth===samplePlayers[0].birth)?35:0;
const dueNow=()=>amount()-priorCredit();
const fullName=p=>[p.first,p.last].filter(Boolean).join(' ');
const names=()=>chosen().map(fullName).join(', ');
const hasEnd=()=>['confirmed','pending'].includes(state.status);
const selectedDates=()=>clinic()?state.dates:offer().dates;
const btn=(label,act,cls='link')=>`<button type="button" class="${cls}" data-act="${act}">${e(label)}</button>`;
const submit=label=>`<button class="primary" type="submit">${e(label)} ${icon('arrow')}</button>`;
const fact=(label,value)=>`<div class="fact"><dt>${e(label)}</dt><dd>${e(value)}</dd></div>`;
const title=(text,sub='')=>`<h1 tabindex="-1">${e(text)}</h1>${sub?`<p class="intro">${e(sub)}</p>`:''}`;
const feedback='<div role="alert" id="notice" class="notice" tabindex="-1"></div>';
const form=(body,label)=>`<form id="work">${body}${feedback}<div class="actions">${submit(label)}</div></form>`;
const input=(obj,key,label,{type='text',optional=false,full=false,attrs=''}={})=>`<label class="field ${full?'full':''}">${e(label)}<input name="${key}" type="${type}" value="${e(obj[key]||'')}" ${optional?'':'required'} ${attrs}></label>`;
const select=(obj,key,label,items,optional=false)=>`<label class="field">${e(label)}<select name="${key}" ${optional?'':'required'}><option value="">${optional?'None':'Choose…'}</option>${items.map(v=>`<option ${obj[key]===v?'selected':''}>${e(v)}</option>`).join('')}</select></label>`;
const sampleButton=label=>btn(label,'fill','link demo-fill');
const stage=()=>({email:0,code:0,parent:0,players:1,basics:1,profile:1,dates:1,documents:2,review:3,done:4,pass:4,schedule:4,pending:3})[state.page]??0;
const steps=['Your contact details','Your athlete','Agreements','Review & confirm'];
function save(){
  try{sessionStorage.setItem(modelKey,JSON.stringify({...state,signature:'',signed:false,terms:false,read:[],method:state.status?state.method:''}));}catch{}
}
function clearConsent(){state.signed=false;state.signature='';state.read=[];state.terms=false;}
function go(page){state.page=page;save();render();window.scrollTo(0,0);document.querySelector('h1')?.focus({preventScroll:true});}
function notice(message){const box=document.querySelector('#notice');if(box){box.textContent=message;box.focus();}}
function how(active=-1){
  return `<section class="section how"><h2>${active===-1?'What happens next':'Registration steps'}</h2><ol class="steps">${steps.map((s,i)=>`<li ${i===active?'aria-current="step"':''}><span>${i<active?icon('check'):i+1}</span>${e(s)}</li>`).join('')}</ol></section>`;
}
function datesCard(){
  const o=offer();return `<section class="hero" aria-label="Session details"><div class="hero-top"><span>${o.season} · ${o.category}</span>${icon('calendar')}</div><div class="session"><div class="calendar-day"><small>${o.month}</small><b class="bigday">${o.day}</b></div><div><h2>${o.date}</h2><p>${o.time} Eastern · ${o.year}</p></div></div><div class="venue">${icon('location')}${o.venue}</div></section>`;
}
function summary(){
  const o=offer();return `<section class="panel"><h2>${e(o.name)}</h2><p class="sub">${o.season}</p><dl class="facts">${fact('When',o.date)}${fact('Time',o.time+' Eastern')}${fact('Where',o.venue)}${fact('Fee',fee()?money(fee())+(clinic()?' per session':' per athlete'):'Free')}</dl></section>`;
}
function landing(){
  const o=offer();
  return `<div class="layout landing"><div class="lead"><div class="opening">${title(o.name,o.summary)}<p class="qualifies"><strong>Who can join</strong> ${e(o.eligibility)}</p></div>${datesCard()}<section class="section about"><h2>Before you register</h2><dl class="facts">${fact('What to bring',o.gear)}${fact('At the door','Show your athlete’s pass at check-in.')}</dl></section></div><aside class="aside"><section class="panel signup"><h2>Register your athlete</h2><p class="sub">${state.verified?'Continue with your verified family account.':'New to the club? Your email is all you need to start.'}</p><div class="total"><span>${clinic()?'Each session':'Tryout fee per athlete'}</span><strong class="price">${fee()?money(fee()):'Free'}</strong></div>${state.verified?btn('Continue registration','start','primary wide'):form(input(state,'email','Parent or guardian email',{type:'email',attrs:'autocomplete="off" aria-describedby="demo-email"'})+'<p id="demo-email" class="caption footnote">Sample email provided. No email will be sent.</p>','Get a sign-in code')}</section>${how()}</aside></div>`;
}
function contact(){
  if(state.page==='email')return title('What’s your email?','Use the email where you want to receive registration updates.')+form(input(state,'email','Parent or guardian email',{type:'email',full:true,attrs:'autocomplete="off"'})+'<p class="caption footnote">Use alex@example.test for this demo. No email is sent.</p>','Get a sign-in code');
  if(state.page==='code')return title('Enter your sign-in code','Use the six-digit code for '+state.email+'.')+form('<label class="field">Sign-in code<input name="code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="off" required></label><p class="notice">Demo code <strong>426810</strong></p>'+btn('Get a new code','resend'),'Verify email');
  const p=state.parent;
  return title('Who should we contact?','The club will use these details for this registration.')+sampleButton('Fill sample contact details')+form(`<div class="grid">${input(p,'first','First name')}${input(p,'last','Last name')}${input(p,'phone','Phone',{type:'tel',attrs:'minlength="10" maxlength="20"',full:true})}${input(p,'street','Street address',{full:true})}${input(p,'unit','Apartment or suite (optional)',{full:true,optional:true})}${input(p,'city','City')}${input(p,'state','State',{attrs:'maxlength="2" pattern="[A-Za-z]{2}"'})}${input(p,'zip','ZIP code',{attrs:'inputmode="numeric" pattern="[0-9]{5}(-[0-9]{4})?"'})}</div><p class="caption footnote">Verified email · ${e(state.email)}</p>`,'Continue to athlete');
}
function roster(){
  return title('Who’s registering?',clinic()?'Choose one athlete for this clinic.':'Choose each athlete attending this tryout.')+form(`<div>${state.players.map((p,i)=>{
    const reason=eligibility(p,clinic());return `<div class="roster-row"><label class="choice"><input name="attendee" type="${clinic()?'radio':'checkbox'}" value="${i}" ${p.selected?'checked':''} ${reason?'disabled':''}>${p.photo?`<img src="assets/${e(p.photo)}.jpg" alt="">`:''}<span><strong>${e(fullName(p))}</strong><small>${e(p.requested?'Awaiting club review':reason||'Eligible for this '+offer().category.toLowerCase())}</small></span></label>${btn('Edit '+p.first,'edit-'+i)}</div>`;}).join('')}</div>${btn('Add another athlete','add','secondary')}`,clinic()?'Choose dates':'Continue to agreements');
}
function basics(){
  const p=state.working;return title(clinic()?'Who’s attending?':'Who’s trying out?',clinic()?'Add the athlete attending this clinic.':'We’ll check the age group before you fill in the rest.')+sampleButton('Fill sample athlete')+form(`<div class="grid">${input(p,'first','Athlete’s first name')}${input(p,'last','Athlete’s last name')}${select(p,'relation','Your relationship',['Parent','Legal guardian','Other'])}${input(p,'birth','Date of birth',{type:'date',attrs:'max="2026-11-30"'})}${select(p,'gender','Athlete’s gender',['Girl','Boy'])}${select(p,'grade','Current grade',['4','5','6','7','8','9','10','11','12'])}</div><div id="eligibility-action"></div>`,clinic()?'Add athlete':'Check eligibility');
}
function profile(){
  const p=state.working,positions=['Setter','Libero','Outside hitter','Middle blocker','Opposite'],programs=['Regional','National'];
  return title('Tell us about '+p.first,'Choose the positions and programs your athlete wants to try out for.')+sampleButton('Fill sample volleyball details')+form(`<div class="grid">${input(p,'school','Current school',{full:true})}${select(p,'hand','Primary hand',['Right','Left','Either'])}${select(p,'experience','Volleyball experience',['None','YMCA/Rec','School','Club'])}</div><div id="previous" class="grid group" ${p.experience==='Club'?'':'hidden'}>${input(p,'previousClub','Previous club',{optional:true})}${input(p,'previousTeam','Previous team',{optional:true})}</div><h2 class="group">Tryout preferences</h2><div class="grid">${select(p,'position','First position',positions)}${select(p,'position2','Second position (optional)',positions,true)}${select(p,'program','First program',programs)}${select(p,'program2','Second program (optional)',programs,true)}</div><div id="expectations"></div>`,'Continue to agreements');
}
function clinicDates(){
  return title('Which dates work?','Pick the clinic sessions for '+names()+'.')+btn('Change athlete','roster')+form(offer().dates.map(date=>`<label class="choice"><input type="checkbox" name="date" value="${date}" ${state.dates.includes(date)?'checked':''}><span><strong>${date}</strong><small>${offer().time} · ${offer().venue}</small></span><b>${money(fee())}</b></label>`).join(''),'Continue to agreements');
}
function agreements(){
  return title('Review the agreements','These apply to '+names()+'. Open each document before signing.')+btn('Change athletes','roster')+form(documents.map((d,i)=>`<div class="row doc-row"><div><strong>${d.title}</strong><p class="sub">Version ${d.version} · ${state.read.includes(i)?'Reviewed':'Review required'}</p></div>${btn('Read document','read-'+i)}</div>`).join('')+input(state,'signature','Type your full name',{attrs:state.read.length===documents.length?'':'disabled'})+`<label class="check"><input type="checkbox" name="agree" required ${state.read.length===documents.length?'':'disabled'} ${state.signed?'checked':''}>I accept both agreements for the listed athlete${chosen().length===1?'':'s'}.</label>`,'Review registration');
}
function review(){
  const due=dueNow();
  return title('Review your registration','Check the details before you confirm.')+`<dl class="facts">${fact('Athlete',names())}${fact('Dates',selectedDates().join(' and '))}${fact('Contact',fullName(state.parent)+' · '+state.email)}${fact('Agreements','Both signed by '+state.signature)}</dl>${btn('Edit athletes','roster')}${clinic()?btn('Edit dates','dates'):''}${form(`<h2 class="group">Payment</h2>${chosen().map(p=>`<div class="row doc-row"><span>${e(fullName(p))}${clinic()?' · '+state.dates.length+(state.dates.length===1?' session':' sessions'):''}</span><strong>${money(fee()*(clinic()?state.dates.length:1))}</strong></div>`).join('')}${priorCredit()?'<div class="row doc-row"><span>Already paid to the club · Jordan Carter</span><strong>−$35</strong></div>':''}<div class="total"><strong>Due today</strong><strong class="price">${money(due)}</strong></div>${due?'<label class="field">Payment method<select name="method" required><option value="">Choose a demo card</option><option value="4242">Demo Visa ending in 4242</option></select></label>':'<p>No payment is required.</p>'}<label class="check"><input type="checkbox" name="terms" required>${due?'I authorize this one-time demo payment of '+money(due)+'.':'I confirm the registration details above.'}</label>`,due?'Pay '+money(due)+' & register':priorCredit()?'Confirm registration':'Confirm free registration')}`;
}
function completion(){
  if(state.page==='pending')return title('We’re checking your payment','Your payment result is still pending. Keep this reference for a status check.')+'<div class="notice">Demo reference WP–1048. You do not need to pay again.</div>'+btn('Check payment status','status','secondary')+feedback;
  const o=offer();
  if(state.page==='pass')return title('Your check-in pass',o.name)+chosen().map(p=>`<section class="panel receipt"><h2>${e(fullName(p))}</h2><dl class="facts">${fact('Date',selectedDates().join(' and '))}${fact('Time',o.time)}${fact('Venue',o.venue)}</dl><p class="caption footnote">Sample pass · no admission value</p></section>`).join('')+btn('Back to confirmation','done');
  if(state.page==='schedule')return title('Your schedule',names())+selectedDates().map(d=>`<section class="panel receipt"><p class="caption">${d}</p><h2>${o.name}</h2><p>${o.time} · ${o.venue}</p><p class="sub">Registration confirmed</p></section>`).join('')+btn('View registration','done');
  return `<div class="status-icon">${icon('check')}</div>`+title('You’re registered.',names()+' · '+o.name)+`<section class="section"><h2>On the day</h2><dl class="facts">${fact('When',selectedDates().join(' and ')+' · '+o.time)}${fact('Where',o.venue)}${fact('Bring',o.gear)}</dl></section><div class="actions">${btn('View check-in pass','pass','primary')}${btn('View in schedule','schedule','secondary')}</div><details class="receipt"><summary>Registration & payment receipt · ${money(amount())}</summary><dl class="facts">${fact('Reference','WP–1048 · demo')}${fact('Registrant',fullName(state.parent))}${fact('Athletes',names())}${fact('Payment',priorCredit()?(money(priorCredit())+' recorded by the club'+(dueNow()?' + '+money(dueNow())+' by demo Visa':'')):amount()?money(amount())+' · Demo Visa •••• 4242':'Free registration')}${fact('Documents','Participation agreement and family code of conduct, version 1.0')}</dl></details>`;
}
function content(){
  switch(state.page){
    case 'email':case 'code':case 'parent':return contact();
    case 'players':return roster();case 'basics':return basics();case 'profile':return profile();case 'dates':return clinicDates();
    case 'documents':return agreements();case 'review':return review();default:return completion();
  }
}
function updateProfile(){
  const form=document.querySelector('#work');if(!form || state.page!=='profile')return;
  const club=form.elements.experience.value==='Club';document.querySelector('#previous').hidden=!club;
  for(const name of ['previousClub','previousTeam']){form.elements[name].required=club;form.elements[name].disabled=!club;}
  const programs=[form.elements.program.value,form.elements.program2.value].filter(Boolean);
  document.querySelector('#expectations').innerHTML=programs.length?`<h3 class="group">Program expectations</h3>${programs.map(p=>`<p class="sub"><b>${e(p)}.</b> ${p==='National'?'Includes travel to out-of-state tournaments.':'Includes regional practices and weekend tournaments.'}</p>`).join('')}<label class="check"><input type="checkbox" name="expect" required ${state.working.expect?'checked':''}>I understand the expectations for my program choices.</label>`:'';
}
function render(){
  const home=state.page==='welcome',ended=hasEnd();picker.value=state.mode;
  document.querySelector('#identity').textContent=state.verified?(fullName(state.parent)||'Verified family'):'Family registration';
  const crumb=home?'Registration':ended?'Registration details':offer().name;
  main.innerHTML=`<nav class="trail" aria-label="Registration location">${home?'Winter Park Volleyball Club':ended?'Family registration':btn('Back','back')} ${icon('arrow')} <b>${e(crumb)}</b></nav>`+(home?landing():`<div class="layout flow"><section class="form-box">${ended?'':`<div class="progress">Step ${stage()+1} of 4 · ${steps[stage()]}</div>`}${content()}</section><aside class="aside">${summary()}${ended?'':how(stage())}</aside></div>`);
  updateProfile();
}
function syncForm(){
  const form=document.querySelector('#work');if(!form)return;
  const data=Object.fromEntries(new FormData(form));
  if(state.page==='parent')Object.assign(state.parent,data);
  if(['basics','profile'].includes(state.page))Object.assign(state.working,data);
  if(state.page==='documents'){state.signature=form.elements.signature.value;state.signed=form.elements.agree.checked;}
}
function startPlayer(i=-1){state.editing=i;state.working=i<0?{}:{...state.players[i]};go('basics');}
function storePlayer(){
  const p={...state.working,selected:true};
  if(clinic())state.players.forEach(player=>player.selected=false);
  if(state.editing<0)state.players.push(p);else state.players[state.editing]=p;
  clearConsent();go(clinic()?'dates':'documents');
}
function back(){
  syncForm();
  switch(state.page){
    case 'email':return go('welcome');case 'code':return go('welcome');case 'parent':return go('welcome');
    case 'players':return go('parent');case 'basics':return go(state.players.length?'players':'parent');case 'profile':return go('basics');
    case 'dates':return go('players');case 'documents':return go(clinic()?'dates':'players');case 'review':return go('documents');
  }
}
function reset(mode){state=fresh(mode);const url=new URL(location.href);url.searchParams.set('demo',mode);history.replaceState(null,'',url);go('welcome');}
document.querySelector('#reset').onclick=()=>reset(state.mode);picker.onchange=()=>reset(picker.value);
let opened=-1;
function openDocument(i){
  syncForm();opened=i;const d=documents[i];document.querySelector('#doc-body').innerHTML=`<h2 id="doc-title">${d.title}</h2><p class="sub">Version ${d.version} · sample document</p><p>${d.body}</p>${btn('Mark as reviewed','mark','primary')} ${btn('Close','close')}`;dialog.setAttribute('aria-labelledby','doc-title');dialog.showModal();
}
document.addEventListener('input',ev=>{if(ev.target.closest('#work')){syncForm();save();}});
document.addEventListener('change',ev=>{
  const el=ev.target,form=el.form;if(!form)return;
  if(state.page==='profile'){
    if(['program','program2'].includes(el.name))state.working.expect=false;
    if(el.name==='expect')state.working.expect=el.checked;
    if(['program','program2','experience'].includes(el.name))updateProfile();
  }
  if(state.page==='players' && el.name==='attendee'){
    const indices=new FormData(form).getAll('attendee');state.players.forEach((p,i)=>p.selected=indices.includes(String(i)));clearConsent();
  }
  if(state.page==='dates' && el.name==='date'){state.dates=new FormData(form).getAll('date');clearConsent();}
  save();
});
document.addEventListener('click',ev=>{
  const button=ev.target.closest('[data-act]');if(!button)return;const a=button.dataset.act;
  if(a==='start')return go(state.verified?'parent':'email');
  if(a==='back')return back();if(a==='add')return startPlayer();if(a.startsWith('edit-'))return startPlayer(Number(a.slice(5)));
  if(a==='dates')return go('dates');if(a==='roster')return go('players');if(['done','pass','schedule'].includes(a) && state.status==='confirmed')return go(a);
  if(a==='resend')return notice('Your new demo code is 426810.');
  if(a==='status')return notice('Still awaiting confirmation. Your payment reference is unchanged.');
  if(a==='fill'){
    if(state.page==='parent')Object.assign(state.parent,demoParent);
    else{const sample=samplePlayers[Math.max(0,state.editing<0?state.players.length:state.editing)%2];
      if(state.page==='basics'){for(const k of ['first','last','birth','gender','grade','relation','photo'])state.working[k]=sample[k];}
      else{for(const k of ['school','hand','experience','position','program'])state.working[k]=sample[k];}
    }
    save();render();document.querySelector('#work input,#work select')?.focus();return;
  }
  if(a==='playup'){
    syncForm();if(!eligibility(state.working,clinic()).includes('approval'))return notice('Check eligibility again after changing the athlete’s details.');
    state.working.requested=true;state.working.selected=false;
    if(state.editing<0)state.players.push({...state.working});else state.players[state.editing]={...state.working};
    clearConsent();return go('players');
  }
  if(a.startsWith('read-'))return openDocument(Number(a.slice(5)));
  if(a==='close')return dialog.close();
  if(a==='mark'){if(!state.read.includes(opened))state.read.push(opened);dialog.close();render();const next=documents.findIndex((_,i)=>!state.read.includes(i));document.querySelector(next<0?'[name="signature"]':'[data-act="read-'+next+'"]')?.focus();return;}
});
document.addEventListener('submit',ev=>{
  if(ev.target.id!=='work')return;ev.preventDefault();const frm=ev.target,data=new FormData(frm);syncForm();
  switch(state.page){
    case 'welcome':case 'email':{
      const email=String(data.get('email')).trim().toLowerCase();if(!email.endsWith('@example.test'))return notice('Use a fictional address ending in @example.test for this prototype.');state.email=email;return go('code');
    }
    case 'code':if(data.get('code')!=='426810')return notice('That code doesn’t match. Enter the demo code 426810.');state.verified=true;return go('parent');
    case 'parent':if(!/^\d{10,15}$/.test(state.parent.phone.replace(/[\s()+.\-]/g,'')))return notice('Enter a phone number with 10 to 15 digits.');return state.players.length?go('players'):startPlayer();
    case 'basics':{
      const p=state.working,reason=eligibility(p,clinic());const match=state.players.some((other,i)=>i!==state.editing && other.birth===p.birth && fullName(other).trim().toLowerCase()===fullName(p).trim().toLowerCase());
      if(state.mode==='matched' && p.first.trim().toLowerCase()==='jordan' && p.last.trim().toLowerCase()==='carter' && p.birth===samplePlayers[0].birth)return notice('We can’t start a second registration for these details. Check the spelling and birthday. If another adult registered your athlete, ask them for a family invite or contact the club for help.');
      if(match)return notice('This athlete is already on your registration. Go back and select them.');
      document.querySelector('#eligibility-action').innerHTML='';
      if(reason){if(reason.includes('approval'))document.querySelector('#eligibility-action').innerHTML=btn('Request club review','playup');return notice(reason);}
      p.requested=false;return clinic()?storePlayer():go('profile');
    }
    case 'profile':if(state.working.position===state.working.position2 || state.working.program===state.working.program2)return notice('Choose a different second preference, or leave it blank.');state.working.expect=frm.elements.expect?.checked;if(!state.working.expect)return notice('Review your program expectations.');if(state.working.experience!=='Club'){delete state.working.previousClub;delete state.working.previousTeam;}return storePlayer();
    case 'players':if(!chosen().length)return notice('Select an eligible athlete or add another athlete.');return go(clinic()?'dates':'documents');
    case 'dates':if(!state.dates.length)return notice('Choose at least one clinic date.');return go('documents');
    case 'documents':if(state.read.length!==documents.length)return notice('Open and review each document first.');if(!state.signature.trim()||!state.signed)return notice('Type your full name and accept the agreements.');return go('review');
    case 'review':{
      if(hasEnd())return;if(!state.signed || state.read.length!==documents.length)return go('documents');
      if(!data.has('terms')||(dueNow()&&!data.get('method')))return notice('Check the payment details and confirm the total.');
      if(state.mode==='changed' && !state.repriced){state.repriced=true;go('review');return notice('The fee changed from $35 to $40 per athlete. No payment was made. Review the new total before authorizing it.');}
      if(state.mode==='full')return notice('The last spot was taken. No payment was made. Your details are still here.');
      if(state.mode==='decline'&&!state.tried){state.tried=true;frm.elements.terms.checked=false;save();return notice('Demo payment declined. No charge was made. Review the details and try again.');}
      state.method=String(data.get('method')||'');state.status=state.mode==='pending'?'pending':'confirmed';return go(state.status==='pending'?'pending':'done');
    }
  }
});
render();
