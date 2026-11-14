/* Visual states only: fixed illustrative copy, no model, storage or network. */
const assistantConcepts = {
  daily: { entry: 'Ask WPVC AI', description: 'A little clarity for your day.', context: 'Family overview · 2026–27', prompts: ['What needs my attention?', 'What changed recently?'], question: 'What needs my attention?', answer: '<p>You have two next steps for your family.</p><ol><li><strong>Benji: review uniform sizes.</strong> WPVC entered adult medium for jersey and shorts. Open the uniform review to confirm.</li><li><strong>Jordan: review your bank payment.</strong> Your share of $525.00 is still due. The returned bank payment cannot be retried.</li></ol><p>Your next activity is Benji’s practice today, 6:30–8:30 PM at WPVC Fieldhouse.</p>', sources: ['Uniform review · Benji', 'Your billing · Jordan', 'Schedule · October 6'] },
  week: { entry: 'Ask about your week', description: 'Make sense of the moving pieces.', context: 'All athletes · October 5–11, 2026', prompts: ['Summarize this weekend.', 'Any schedule overlaps?'], question: 'Summarize this weekend.', answer: '<p><strong>Saturday has two early check-ins at different venues.</strong></p><ul><li><strong>Benji · 7:30 AM</strong><br>Sunshine Classic, Orange County Convention Center.</li><li><strong>Jordan · 8:00 AM</strong><br>Florida Challenge, Game Point Event Center.</li></ul><p>Check your family’s arrangements for the two locations. Match schedules haven’t been published in this example.</p><p><strong>Sunday:</strong> Riley’s Fall Skills Clinic runs 9:00 AM–12:00 PM at WPVC Fieldhouse.</p>', sources: ['Schedule · October 10–11', 'Sunshine Classic · arrival update'] },
  season: { entry: 'Ask about Benji', description: 'Keep the conversation with your athlete.', context: 'Benji Carter · 2026–27 season', prompts: ['What’s next for Benji?', 'Explain my next installment.'], question: 'What’s next for Benji?', answer: '<p><strong>Benji’s next activity is practice today.</strong></p><dl class="ai-facts"><div><dt>When</dt><dd>Tuesday, October 6 · 6:30–8:30 PM</dd></div><div><dt>Where</dt><dd>WPVC Fieldhouse</dd></div><div><dt>Team</dt><dd>Boys 16 Armour Black</dd></div></dl><p>His next tournament is Sunshine Classic on Saturday, October 10. The current check-in time is 7:30 AM.</p><p>His uniform sizes also need your review.</p>', sources: ['Schedule · Benji', 'Team · Boys 16 Armour Black', 'Uniform review · Benji'] }
};
let assistantTrigger = null;
function assistantConfig() {
  const base = assistantConcepts[state.concept];
  if (state.concept !== 'season' || state.athlete === 'benji') return base;
  const athlete = findAthlete(state.athlete);
  const next = events.find(event => event.athlete === athlete.id);
  return { ...base, entry: `Ask about ${athlete.first}`, context: `${athlete.name} · 2026–27 season`, prompts: [`What’s next for ${athlete.first}?`, 'What team information is available?'], question: `What’s next for ${athlete.first}?`, answer: `<p><strong>${athlete.first}’s next activity is ${next.name.toLowerCase()}.</strong></p><p>October ${next.day}, 2026 · ${next.time}<br>${next.venue}</p><p>Team: ${athlete.team}.</p>${athlete.payer?'':'<p>You have athlete access. This account does not have payer access for Riley.</p>'}`, sources: [`Schedule · ${athlete.first}`, `Team · ${athlete.team}`] };
}
function assistantEntry() {
  const config = assistantConfig();
  return `<section class="ai-entry" aria-label="AI assistant concept"><button class="ai-launch" data-ai-open="ready"><span class="ai-emblem">${icon('messages')}</span><span class="grow"><strong>${config.entry}</strong><span>${config.description}</span></span><span class="ai-label">AI assistant</span>${arrow()}</button><div class="ai-suggestions">${config.prompts.map((prompt,index)=>`<button data-ai-open="${index===0?'answer':'alternate'}">${prompt}${arrow()}</button>`).join('')}</div></section>`;
}
function assistantAnswer(mode) {
  const config = assistantConfig();
  if (mode === 'unavailable') return `<div class="ai-question">What time is Benji’s first match?</div><article class="ai-response"><h3>The match time isn’t available yet.</h3><p>I can show the current tournament check-in time: <strong>7:30 AM on October 10</strong>. Check-in is different from the first match time.</p><p>A published match schedule isn’t available in this example. Check the tournament details when the club shares it.</p><div class="ai-sources"><span>Illustrative source</span><span class="ai-source">Sunshine Classic · tournament details</span></div></article>`;
  if (mode === 'alternate') {
    if(state.concept==='daily') return `<div class="ai-question">What changed recently?</div><article class="ai-response"><h3>Two updates for Benji’s team.</h3><p>Friday’s practice moves to <strong>Court 2</strong>; its time stays the same. Sunshine Classic check-in is now <strong>7:30 AM</strong>.</p><p>These are the current updates shown in this synthetic scenario.</p><div class="ai-sources"><span>Illustrative sources</span><span class="ai-source">Messages · gym change</span><span class="ai-source">Messages · arrival update</span></div></article>`;
    if(state.concept==='week') return `<div class="ai-question">Any schedule overlaps?</div><article class="ai-response"><h3>Two venues to coordinate on Saturday.</h3><p>Benji checks in at <strong>7:30 AM</strong> at Orange County Convention Center. Jordan checks in at <strong>8:00 AM</strong> at Game Point Event Center.</p><p>The check-ins are 30 minutes apart. Match times and travel duration aren’t available here, so I can’t confirm whether one adult can cover both.</p><div class="ai-sources"><span>Illustrative source</span><span class="ai-source">Family schedule · October 10</span></div></article>`;
    if(state.athlete==='benji') return `<div class="ai-question">Explain my next installment.</div><article class="ai-response"><h3>Your next installment for Benji is $525.00.</h3><p>It is scheduled for <strong>October 15, 2026</strong>, for the 2026–27 season. This describes your own payer share.</p><p>Review Benji’s billing for payment setup and history. A saved payment method alone does not authorize automatic payments.</p><div class="ai-sources"><span>Illustrative source</span><span class="ai-source">Your billing · Benji</span></div></article>`;
  }
  return `<div class="ai-question">${mode==='alternate'?config.prompts[1]:config.question}</div><article class="ai-response"><h3>${mode==='alternate'?'Your athlete, in context.':'Here’s the useful part.'}</h3>${config.answer}<div class="ai-sources"><span>Illustrative sources</span>${config.sources.map(source=>`<span class="ai-source">${source}</span>`).join('')}</div></article>`;
}
function showAssistant(mode = 'ready', trigger = null) {
  const dialog = document.querySelector('#ai-dialog');
  const config = assistantConfig();
  if (trigger) assistantTrigger = trigger;
  const unavailable = mode==='unavailable';
  dialog.innerHTML = `<header class="ai-panel-header"><div class="ai-brand"><span class="ai-emblem">${icon('messages')}</span><div><h2 id="ai-title">WPVC AI</h2><p>AI assistant · visual concept</p></div></div><button class="ai-close" data-ai-close aria-label="Close AI assistant"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></header><div class="ai-context">${icon('athletes')}<span>${unavailable?'Benji Carter · Sunshine Classic':config.context}</span></div><div class="ai-demo-switch"><label for="ai-view">Mockup view</label><select id="ai-view"><option value="ready" ${mode==='ready'?'selected':''}>Ready to ask</option><option value="answer" ${mode==='answer'||mode==='alternate'?'selected':''}>Example answer</option><option value="unavailable" ${unavailable?'selected':''}>Information unavailable</option></select></div><div class="ai-conversation" tabindex="0" aria-label="Illustrative conversation">${mode==='ready'?`<div class="ai-welcome"><h3>A clearer picture.<br>A simpler next step.</h3><p>Ask about the season information available to your account.</p><div class="ai-starters">${config.prompts.map((prompt,index)=>`<button data-ai-view="${index===0?'answer':'alternate'}">${prompt}${arrow()}</button>`).join('')}</div><p class="ai-example-note">Choose a prompt to view a prewritten example.</p></div>`:assistantAnswer(mode)}</div><footer class="ai-composer"><label for="ai-input">Ask WPVC AI</label><div class="ai-input-wrap"><input id="ai-input" readonly placeholder="Message field · visual preview only" aria-describedby="ai-disclosure"><button disabled aria-label="Send unavailable in visual prototype">${arrow()}</button></div><p id="ai-disclosure">Static, illustrative content. No AI request is made. No message, payment or account change is submitted.</p></footer>`;
  if(!dialog.open)dialog.showModal();
  dialog.querySelector('.ai-close').focus();
}
function mountAssistant() {
  document.querySelector('#ai-dialog')?.remove();
  if(state.page==='home'){
    const entry = document.createElement('div');
    entry.innerHTML=assistantEntry();
    const target=state.concept==='season'?document.querySelector('.spotlight'):state.concept==='week'?document.querySelector('.week-layout>div .section-head'):document.querySelector('.greeting');
    target?.insertAdjacentElement('afterend',entry.firstElementChild);
  }
  const header=document.querySelector('.topright');
  header.insertAdjacentHTML('afterbegin','<button class="ai-global" data-ai-open="ready">Ask AI</button>');
  const dialog=document.createElement('dialog');dialog.id='ai-dialog';dialog.className='ai-panel';dialog.setAttribute('aria-labelledby','ai-title');
  dialog.addEventListener('close',()=>{if(assistantTrigger?.isConnected)assistantTrigger.focus();});
  document.body.append(dialog);
}
const renderWithoutAssistant=render;
render=function(focus=false){renderWithoutAssistant(focus);mountAssistant();};
document.addEventListener('click',event=>{
  const open=event.target.closest('[data-ai-open]');
  if(open){showAssistant(open.dataset.aiOpen,open);return;}
  const view=event.target.closest('[data-ai-view]');
  if(view){showAssistant(view.dataset.aiView);return;}
  if(event.target.closest('[data-ai-close]'))document.querySelector('#ai-dialog').close();
});
document.addEventListener('change',event=>{if(event.target.id==='ai-view')showAssistant(event.target.value);});
mountAssistant();
const initialAssistantView=new URLSearchParams(location.search).get('ai');
if(['ready','answer','unavailable'].includes(initialAssistantView))showAssistant(initialAssistantView,document.querySelector('[data-ai-open]'));
