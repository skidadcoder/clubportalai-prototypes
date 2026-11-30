'use strict';
const offers = {
  tryout: {name:'Girls 14U club tryouts', season:'2026–27 season', summary:'Try out for a spot on a Winter Park volleyball team.', category:'Tryout', month:'JAN', day:'09', date:'Saturday, January 9', year:'2027', time:'9:00–11:00 AM', venue:'WPVC Fieldhouse', fee:35, dates:['Saturday, January 9'], eligibility:'Girls born on or after July 1, 2012.', gear:'Court shoes, knee pads, and a water bottle.'},
  clinic: {name:'Winter skills clinic', season:'Winter 2027', summary:'Choose the Saturday sessions your athlete can attend.', category:'Clinic', month:'JAN', day:'16', date:'January 16 & 23', year:'2027', time:'10:00–11:30 AM', venue:'WPVC Fieldhouse', fee:20, dates:['Saturday, January 16','Saturday, January 23'], eligibility:'Open to all youth athletes.', gear:'Court shoes and a water bottle.'}
};
const demoParent={first:'Alex',last:'Carter',phone:'407-555-0142',street:'24 Example Lane',unit:'',city:'Winter Park',state:'FL',zip:'32789'};
const samplePlayers=[
  {first:'Jordan',last:'Carter',birth:'2013-04-12',gender:'Girl',grade:'8',relation:'Parent',school:'Example Middle School',hand:'Right',experience:'School',position:'Setter',program:'Regional',photo:'jordan'},
  {first:'Riley',last:'Carter',birth:'2012-09-08',gender:'Girl',grade:'8',relation:'Parent',school:'Example Middle School',hand:'Right',experience:'School',position:'Libero',program:'Regional',photo:'riley'},
  {first:'Benji',last:'Carter',birth:'2010-05-18',gender:'Boy',grade:'10',relation:'Parent',school:'Example High School',hand:'Left',experience:'Club',previousClub:'Example Juniors',previousTeam:'Blue',position:'Outside hitter',program:'National',photo:'benji'}
];
const documents=[
  {title:'Participation agreement',version:'1.0',body:'This example covers participation in the listed activity. Follow the coaches’ instructions and tell club staff about any concern before taking part. This is a sample agreement for the prototype.'},
  {title:'Family code of conduct',version:'1.0',body:'Treat athletes, coaches, and officials with respect. Follow venue instructions and help keep the court safe for all participants. This is a sample document for the prototype.'}
];
const isClinic = mode => ['clinic','free'].includes(mode);
const modelKey='wpvc-weekbook-registration-v1';
function fresh(mode){
  const returning=mode==='returning';
  return {mode,page:'welcome',verified:returning,email:'alex@example.test',parent:returning?{...demoParent}:{},players:returning?samplePlayers.map(p=>({...p,selected:false})):[],editing:-1,working:{},dates:[],read:[],signed:false,signature:'',terms:false,method:'',status:'',tried:false};
}
function eligibility(p,clinic){
  if(clinic)return '';
  if(p.gender!=='Girl')return 'This tryout is for girls.';
  if(p.birth<'2012-07-01')return 'This tryout is for athletes born on or after July 1, 2012.';
  if(p.birth>'2014-06-30')return 'This younger athlete needs club approval to play up at this tryout.';
  return '';
}
function money(n){return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n)}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

