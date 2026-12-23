'use strict';
/* Milr Phase 2-5: Bangladesh hub, learning, experience, admin/privacy.
   Additive module: no existing feature removed. Keys stay server-side. */
(function(){
const $id=id=>document.getElementById(id);
const bn=()=> (typeof uiLang==='function'&&uiLang()==='bn');
const esc2=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const srcLine=(name,when)=>'<div class="src-line">🌐 '+(bn()?'সূত্র':'Source')+': '+esc2(name)+' | '+(bn()?'হালনাগাদ':'Updated')+': '+esc2(when||new Date().toLocaleString())+'</div>';
const DISTRICTS=['Dhaka','Chattogram','Khulna','Rajshahi','Barishal','Sylhet','Rangpur','Mymensingh','Tangail','Gazipur','Narayanganj','Cumilla','Noakhali','Jashore','Bogura','Dinajpur','Pabna','Sirajganj','Kushtia','Faridpur','Jamalpur','Kishoreganj','Netrokona','Sherpur','Manikganj','Munshiganj','Narsingdi','Rajbari','Shariatpur','Madaripur','Gopalganj','Cox\'s Bazar','Feni','Lakshmipur','Chandpur','Brahmanbaria','Habiganj','Moulvibazar','Sunamganj','Bagerhat','Chuadanga','Jhenaidah','Magura','Meherpur','Narail','Satkhira','Joypurhat','Naogaon','Natore','Chapainawabganj','Panchagarh','Thakurgaon','Kurigram','Lalmonirhat','Nilphamari','Gaibandha','Barguna','Bhola','Jhalokati','Patuakhali','Pirojpur','Bandarban','Khagrachhari','Rangamati'];
const EMERGENCY=[['999','National emergency (police/fire/ambulance)','জাতীয় জরুরি সেবা'],['333','Government information & services','সরকারি তথ্য ও সেবা'],['16263','Health call centre (Shasthya Batayan)','স্বাস্থ্য বাতায়ন'],['109','Women & children helpline','নারী ও শিশু হেল্পলাইন'],['1098','Child helpline','শিশু হেল্পলাইন'],['105','NID helpline (Election Commission)','NID হেল্পলাইন'],['16122','Fire Service hotline','ফায়ার সার্ভিস'],['16430','Anti-corruption hotline (ACC)','দুর্নীতি দমন হটলাইন']];
const GUIDES=[
 {t:'Passport (e-passport)',u:'https://www.epassport.gov.bd/',steps:['Apply online at epassport.gov.bd and fill the form carefully.','Pay the fee through the listed bank/mobile banking channel; keep the slip.','Book/enrol at your passport office with NID/birth certificate, fee slip and printed form.','Give photo, fingerprint and iris scan at enrolment.','Collect with the delivery slip on the given date; check spelling before leaving.']},
 {t:'NID correction / reissue',u:'https://services.nidw.gov.bd/',steps:['Register/login at services.nidw.gov.bd with your NID number and mobile.','Choose correction or reissue and upload clear supporting documents.','Pay the fee shown in the portal (check the amount there — it can change).','Track status in the portal; download the online copy when approved.','Helpline: 105. Never pay a dalal or share OTP.']},
 {t:'Birth registration',u:'https://bdris.gov.bd/',steps:['Apply at bdris.gov.bd or your union parishad / municipality / city corporation office.','Bring hospital birth certificate or immunisation card and parents’ NID copies.','Verify name spelling in Bangla and English before submission.','Collect the printed certificate and check every field.']},
 {t:'Driving licence (BRTA)',u:'https://brta.gov.bd/',steps:['Apply for a learner licence on the BRTA service portal (bsp.brta.gov.bd).','Pass the written/oral test, then practise with the learner licence.','Take the practical driving test on the given date.','Pay fees through the official channel only; collect the smart card when notified.']},
 {t:'Land: namjari / mutation',u:'https://mutation.land.gov.bd/',steps:['Apply online at mutation.land.gov.bd with deed, khatian, porcha and tax receipts.','Pay the fee shown in the portal and keep the application number.','Attend the hearing/field inquiry if called by the land office.','After approval, collect the new khatian and pay land tax (khajna) regularly.']},
 {t:'Land: khatian / porcha',u:'https://land.gov.bd/',steps:['Search records through land.gov.bd services for your district/upazila/mouza.','Match dag number, owner name and area with your deed.','Apply for a certified copy if you need it for mutation or a loan.','For any mismatch, contact the upazila land office — do not pay middlemen.']}];
const EXAM_LINKS=[['SSC/HSC results (education boards)','https://www.educationboardresults.gov.bd/'],['Dhaka Education Board','https://dhakaeducationboard.gov.bd/'],['GST university admission','https://gstadmission.ac.bd/'],['BPSC (BCS notices/results)','https://bpsc.gov.bd/'],['NTRCA (teacher registration)','https://ntrca.gov.bd/'],['Primary education (DPE)','https://dpe.gov.bd/'],['Bangladesh Bank careers','https://www.bb.org.bd/en/index.php/career']];
const MCQ=[
 {c:'BCS',q:'বাংলাদেশের সংবিধান কার্যকর হয় কবে?',o:['16 Dec 1972','26 Mar 1972','10 Jan 1973','4 Nov 1972'],a:0,e:'সংবিধান গৃহীত 4 Nov 1972, কার্যকর 16 Dec 1972.'},
 {c:'BCS',q:'Which river is called the lifeline of Bangladesh?',o:['Jamuna','Padma','Meghna','Brahmaputra'],a:1,e:'Padma is commonly called the lifeline.'},
 {c:'SSC',q:'2x + 6 = 14 হলে x = ?',o:['3','4','5','6'],a:1,e:'2x=8, x=4.'},
 {c:'SSC',q:'পানির রাসায়নিক সংকেত কোনটি?',o:['CO2','H2O','O2','NaCl'],a:1,e:'H2O.'},
 {c:'HSC',q:'Derivative of x^3 is:',o:['x^2','3x^2','3x','x^4/4'],a:1,e:'d/dx x^n = n x^(n-1).'},
 {c:'HSC',q:'মানবদেহে ইনসুলিন কোথা থেকে নিঃসৃত হয়?',o:['যকৃৎ','অগ্ন্যাশয়','কিডনি','প্লীহা'],a:1,e:'অগ্ন্যাশয়ের বিটা কোষ থেকে।'},
 {c:'Districts',q:'বাংলাদেশে জেলা কয়টি?',o:['60','64','68','72'],a:1,e:'64 জেলা।'},
 {c:'Districts',q:'টাঙ্গাইল কোন বিভাগে?',o:['ঢাকা','ময়মনসিংহ','রাজশাহী','খুলনা'],a:0,e:'ঢাকা বিভাগ।'},
 {c:'Liberation War',q:'মুক্তিযুদ্ধে বাংলাদেশ কয়টি সেক্টরে বিভক্ত ছিল?',o:['9','10','11','12'],a:2,e:'11 সেক্টর।'},
 {c:'Liberation War',q:'বিজয় দিবস কোন তারিখে?',o:['26 March','16 December','21 February','14 December'],a:1,e:'16 December.'},
 {c:'Constitution',q:'সংবিধানের কোন অনুচ্ছেদে রাষ্ট্রভাষা বাংলা?',o:['Article 3','Article 5','Article 7','Article 27'],a:0,e:'Article 3.'},
 {c:'GK',q:'বাংলাদেশের জাতীয় ফল কোনটি?',o:['আম','কাঁঠাল','লিচু','কলা'],a:1,e:'কাঁঠাল।'},
 {c:'Science',q:'Speed of light in vacuum is about:',o:['3×10^5 km/s','3×10^8 km/s','1.5×10^5 km/s','3×10^6 km/s'],a:1,e:'≈3×10^8 m/s = 3×10^5 km/s — careful: option A in km/s.'},
 {c:'English',q:'Choose the correct sentence:',o:['He go to school.','He goes to school.','He going school.','He gone to school.'],a:1,e:'Third person singular: goes.'},
 {c:'English',q:'Synonym of “rapid” is:',o:['slow','fast','weak','late'],a:1,e:'Rapid = fast.'},
 {c:'BCS',q:'বাংলাদেশ ব্যাংকের সদর দপ্তর কোথায়?',o:['মতিঝিল, ঢাকা','গুলশান, ঢাকা','চট্টগ্রাম','খুলনা'],a:0,e:'মতিঝিল, ঢাকা।'},
 {c:'SSC',q:'ত্রিভুজের তিন কোণের সমষ্টি কত?',o:['90°','180°','270°','360°'],a:1,e:'180°.'},
 {c:'HSC',q:'GDP-এর পূর্ণরূপ কোনটি?',o:['Gross Domestic Product','General Domestic Price','Gross Development Plan','Global Domestic Product'],a:0,e:'Gross Domestic Product.'},
 {c:'Districts',q:'সবচেয়ে বড় জেলা (আয়তনে) কোনটি?',o:['ঢাকা','রাঙামাটি','খুলনা','সিলেট'],a:1,e:'রাঙামাটি।'},
 {c:'GK',q:'জাতীয় সংসদ ভবনের স্থপতি কে?',o:['লুই কান','মাজহারুল ইসলাম','ফজলুর রহমান খান','শামসুল ওয়ারেস'],a:0,e:'Louis I. Kahn.'}];
MCQ[12].a=0; // fix science key to km/s value
let hubTab='home', quizState=null, flashIdx=0, flashFlip=false;
function load(k,f){try{const v=JSON.parse(localStorage.getItem(k)||'null');return v===null?f:v;}catch(e){return f;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function districtOptions(sel){return DISTRICTS.map(d=>'<option'+(d===sel?' selected':'')+'>'+esc2(d)+'</option>').join('');}

function hubHTML(){
 const tabs=[['home','🇧🇩 Bangladesh'],['guides','🏛️ Guides'],['calc','🧮 Calculators'],['learn','📚 Learn'],['saved','🔖 Saved'],['more','⚙️ More']];
 return '<div class="hub-tabs" role="tablist">'+tabs.map(t=>'<button role="tab" data-hub="'+t[0]+'" class="'+(hubTab===t[0]?'on':'')+'">'+t[1]+'</button>').join('')+'</div><div id="hubBody"></div>';
}
function renderHub(){
 const body=$id('hubBody'); if(!body) return;
 document.querySelectorAll('[data-hub]').forEach(b=>b.onclick=()=>{hubTab=b.dataset.hub;renderHub();});
 document.querySelectorAll('[data-hub]').forEach(b=>b.classList.toggle('on',b.dataset.hub===hubTab));
 if(hubTab==='home') return hubHome(body);
 if(hubTab==='guides') return hubGuides(body);
 if(hubTab==='calc') return hubCalc(body);
 if(hubTab==='learn') return hubLearn(body);
 if(hubTab==='saved') return hubSaved(body);
 return hubMore(body);
}
function hubHome(body){
 body.innerHTML=
 '<div class="hub-card"><h3>🚨 '+(bn()?'জরুরি নম্বর':'Emergency numbers')+'</h3><div class="hub-grid">'+
 EMERGENCY.map(e=>'<a href="tel:'+e[0]+'"><b>'+e[0]+'</b><br>'+esc2(bn()?e[2]:e[1])+'</a>').join('')+'</div>'+
 srcLine('bangladesh.gov.bd / official helplines','2026-12-20')+'</div>'+
 '<div class="hub-card"><h3>🕌 '+(bn()?'নামাজের সময়':'Prayer times')+'</h3><label>District <select id="prayerDistrict">'+districtOptions('Tangail')+'</select></label> <button class="btn" id="prayerGo">Show</button><div id="prayerOut"></div></div>'+
 '<div class="hub-card"><h3>🌦️ '+(bn()?'আবহাওয়া':'Weather')+'</h3><label>District <select id="wxDistrict">'+districtOptions('Tangail')+'</select></label> <button class="btn" id="wxGo">Show</button><div id="wxOut"></div></div>'+
 '<div class="hub-card"><h3>💱 '+(bn()?'টাকার রেট':'Exchange rates (to BDT)')+'</h3><button class="btn" id="fxGo">Show USD, SAR, AED, MYR, GBP, EUR</button><div id="fxOut"></div></div>'+
 '<div class="hub-card"><h3>🎓 '+(bn()?'পরীক্ষার ফল ও নোটিশ (অফিসিয়াল)':'Exam results & notices (official)')+'</h3><div class="hub-grid">'+
 EXAM_LINKS.map(l=>'<a target="_blank" rel="noopener" href="'+l[1]+'">'+esc2(l[0])+' ↗</a>').join('')+'</div>'+srcLine('official sites only','2026-12-20')+'</div>';
 $id('prayerGo').onclick=async()=>{
  const d=$id('prayerDistrict').value,out=$id('prayerOut');out.textContent='…';
  try{const r=await fetch('https://api.aladhan.com/v1/timingsByCity?city='+encodeURIComponent(d)+'&country=Bangladesh&method=1');
   const j=await r.json();const t=j.data.timings;
   out.innerHTML=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'].map(k=>'<div>'+k+': <b>'+esc2(t[k])+'</b></div>').join('')+srcLine('api.aladhan.com (Karachi method)',j.data.date.readable);
  }catch(e){out.textContent=bn()?'ইন্টারনেটে সমস্যা, আবার চেষ্টা করুন।':'Could not load — check internet.';}
 };
 $id('wxGo').onclick=async()=>{
  const d=$id('wxDistrict').value,out=$id('wxOut');out.textContent='…';
  try{const g=await(await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&format=json&name='+encodeURIComponent(d+', Bangladesh'))).json();
   const p=g.results[0];const f=await(await fetch('https://api.open-meteo.com/v1/forecast?latitude='+p.latitude+'&longitude='+p.longitude+'&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=3&timezone=Asia%2FDhaka')).json();
   out.innerHTML='<div><b>'+esc2(p.name)+'</b>: '+f.current.temperature_2m+'°C, humidity '+f.current.relative_humidity_2m+'%, wind '+f.current.wind_speed_10m+' km/h</div>'+
   f.daily.time.map((day,i)=>'<div>'+day+': '+f.daily.temperature_2m_min[i]+'°–'+f.daily.temperature_2m_max[i]+'°C, rain '+(f.daily.precipitation_probability_max[i]??'—')+'%</div>').join('')+srcLine('Open-Meteo',new Date().toLocaleString());
  }catch(e){out.textContent=bn()?'ইন্টারনেটে সমস্যা, আবার চেষ্টা করুন।':'Could not load — check internet.';}
 };
 $id('fxGo').onclick=async()=>{
  const out=$id('fxOut');out.textContent='…';
  try{const j=await(await fetch('https://open.er-api.com/v6/latest/BDT')).json();
   const codes=['USD','SAR','AED','MYR','GBP','EUR'];
   out.innerHTML=codes.map(c=>'<div>1 '+c+' ≈ <b>'+(1/j.rates[c]).toFixed(2)+' BDT</b></div>').join('')+
   '<div class="src-line">⚠️ '+(bn()?'ব্যাংক/মানি এক্সচেঞ্জ রেট আলাদা হতে পারে।':'Bank/exchange rates differ.')+'</div>'+srcLine('open.er-api.com',j.time_last_update_utc||'');
  }catch(e){out.textContent=bn()?'ইন্টারনেটে সমস্যা, আবার চেষ্টা করুন।':'Could not load — check internet.';}
 };
}
function hubGuides(body){
 body.innerHTML=GUIDES.map((g,i)=>'<div class="hub-card"><h3>'+esc2(g.t)+'</h3><ol>'+g.steps.map(s=>'<li>'+esc2(s)+'</li>').join('')+'</ol><a target="_blank" rel="noopener" href="'+g.u+'">Official site ↗ '+esc2(g.u)+'</a>'+srcLine(g.u,'check official site for latest fee/rules')+'</div>').join('');
}
function num(id){return Number(($id(id)||{}).value);}
function hubCalc(body){
 body.innerHTML=
 '<div class="hub-card"><h3>🕌 Zakat</h3><label>Zakatable wealth (BDT) <input type="number" id="zkW"></label><label>Nisab threshold (BDT) <input type="number" id="zkN" placeholder="check current nisab"></label><button class="btn" id="zkGo">Calculate 2.5%</button><div id="zkOut"></div><div class="src-line">⚠️ Estimate only — confirm nisab with a scholar.</div></div>'+
 '<div class="hub-card"><h3>⚖️ Mirath (basic shares)</h3><label>Estate (BDT) <input type="number" id="mrE"></label><label>Spouse <select id="mrS"><option value="none">None</option><option value="wife">Wife</option><option value="husband">Husband</option></select></label><label>Sons <input type="number" id="mrSon" value="0"></label><label>Daughters <input type="number" id="mrDau" value="0"></label><label>Father alive <input type="checkbox" id="mrF"></label><label>Mother alive <input type="checkbox" id="mrM"></label><button class="btn" id="mrGo">Calculate</button><div id="mrOut"></div><div class="src-line">⚠️ Simplified common case only — get a scholar/lawyer for real distribution.</div></div>'+
 '<div class="hub-card"><h3>🏦 Loan EMI</h3><label>Loan (BDT) <input type="number" id="emiP"></label><label>Yearly interest % <input type="number" id="emiR"></label><label>Months <input type="number" id="emiN"></label><button class="btn" id="emiGo">Calculate</button><div id="emiOut"></div></div>'+
 '<div class="hub-card"><h3>💡 Electricity bill (estimate)</h3><label>Units (kWh) <input type="number" id="elU"></label><label>Your rate per unit (BDT, from your bill) <input type="number" id="elR"></label><label>Fixed/other charge (BDT) <input type="number" id="elF" value="0"></label><button class="btn" id="elGo">Calculate</button><div id="elOut"></div><div class="src-line">⚠️ Slab rates change — use the rate printed on your bill.</div></div>'+
 '<div class="hub-card"><h3>📐 Land converter</h3><label>Value <input type="number" id="ldV"></label><label>From <select id="ldFrom"><option>decimal</option><option>katha</option><option>bigha</option><option>acre</option><option>sqft</option></select></label><button class="btn" id="ldGo">Convert</button><div id="ldOut"></div></div>'+
 '<div class="hub-card"><h3>🎓 GPA / CGPA</h3><label>Points, comma separated (e.g. 5,4.5,4) <input type="text" id="gpaIn"></label><button class="btn" id="gpaGo">Average</button><div id="gpaOut"></div></div>';
 const fmt=n=>Math.round(n).toLocaleString('en-IN')+' BDT';
 $id('zkGo').onclick=()=>{const w=num('zkW'),n=num('zkN');$id('zkOut').textContent=(!w||!n)?'Enter wealth and nisab.':(w<n?'Below nisab — no zakat due on this amount.':'Zakat ≈ '+fmt(w*0.025));};
 $id('emiGo').onclick=()=>{const P=num('emiP'),r=num('emiR')/1200,n=num('emiN');if(!P||!n){$id('emiOut').textContent='Enter loan and months.';return;}const emi=r?P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):P/n;$id('emiOut').textContent='Monthly EMI ≈ '+fmt(emi)+' | Total ≈ '+fmt(emi*n);};
 $id('elGo').onclick=()=>{const u=num('elU'),r=num('elR'),f=num('elF')||0;$id('elOut').textContent=(!u||!r)?'Enter units and your bill rate.':'Estimated bill ≈ '+fmt(u*r+f);};
 $id('ldGo').onclick=()=>{const v=num('ldV'),from=$id('ldFrom').value;const sq={decimal:435.6,katha:720,bigha:14374.8,acre:43560,sqft:1};if(!v){$id('ldOut').textContent='Enter a value.';return;}const s=v*sq[from];$id('ldOut').innerHTML=Object.keys(sq).map(k=>k+': <b>'+(s/sq[k]).toFixed(4)+'</b>').join('<br>');};
 $id('gpaGo').onclick=()=>{const a=$id('gpaIn').value.split(/[,\s]+/).map(Number).filter(x=>isFinite(x));$id('gpaOut').textContent=a.length?'Average = '+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2):'Enter points.';};
 $id('mrGo').onclick=()=>{
  let E=num('mrE');if(!E){$id('mrOut').textContent='Enter estate.';return;}
  const sons=num('mrSon')||0,daus=num('mrDau')||0,kids=sons+daus>0,sp=$id('mrS').value;
  let out=[],rest=E;
  const give=(name,frac)=>{const amt=E*frac;rest-=amt;out.push(name+': '+fmt(amt)+' ('+(frac*100).toFixed(2)+'%)');};
  if(sp==='wife')give('Wife',kids?1/8:1/4); if(sp==='husband')give('Husband',kids?1/4:1/2);
  if($id('mrM').checked)give('Mother',kids?1/6:1/3);
  if($id('mrF').checked&&kids)give('Father (fixed)',1/6);
  if(sons+daus>0){const parts=sons*2+daus;if(sons)out.push('Each son: '+fmt(rest*2/parts));if(daus)out.push('Each daughter: '+fmt(rest/parts));rest=0;}
  else if($id('mrF').checked){out.push('Father (residue): '+fmt(rest));rest=0;}
  if(rest>1)out.push('Remaining (other heirs / check with scholar): '+fmt(rest));
  $id('mrOut').innerHTML=out.map(esc2).join('<br>');
 };
}

function weakTopics(){return load('milr_weak',{});}
function hubLearn(body){
 const cats=['All','BCS','SSC','HSC','Districts','Liberation War','Constitution','GK','Science','English'];
 const weak=weakTopics();const weakList=Object.keys(weak).filter(k=>weak[k]>0).sort((a,b)=>weak[b]-weak[a]);
 body.innerHTML=
 '<div class="hub-card"><h3>📝 MCQ practice / Model test</h3><label>Category <select id="mcqCat">'+cats.map(c=>'<option>'+c+'</option>').join('')+'</select></label> <button class="btn" id="mcqStart">Practice</button> <button class="btn" id="modelStart">Model test (10 Q, 10 min)</button><div id="mcqOut"></div></div>'+
 '<div class="hub-card"><h3>🃏 Flashcards</h3><div class="flash hub-card" id="flashCard" tabindex="0" role="button" aria-label="Flashcard, tap to flip"></div><button class="btn" id="flashNext">Next card</button></div>'+
 '<div class="hub-card"><h3>🗓️ Study plan</h3><label>Goal <select id="planGoal"><option>30-day BCS plan</option><option>SSC 3-month plan</option><option>HSC 3-month plan</option></select></label> <button class="btn" id="planGo">Make plan</button><div id="planOut"></div></div>'+
 '<div class="hub-card"><h3>📷 Photo problem solving</h3><p>Take/choose a photo of a math or science problem. Milr will explain step by step.</p><button class="btn" id="photoSolve">📷 Solve from photo</button></div>'+
 '<div class="hub-card"><h3>🎯 Weak topics</h3><div>'+(weakList.length?weakList.map(k=>esc2(k)+' ('+weak[k]+' wrong)').join('<br>'):'No weak topic yet — practise MCQ first.')+'</div></div>';
 const renderFlash=()=>{const q=MCQ[flashIdx%MCQ.length];$id('flashCard').innerHTML=flashFlip?('<b>'+esc2(q.o[q.a])+'</b><br><small>'+esc2(q.e)+'</small>'):esc2(q.q)+'<br><small>Tap to see answer</small>';};
 renderFlash();
 $id('flashCard').onclick=()=>{flashFlip=!flashFlip;renderFlash();};
 $id('flashNext').onclick=()=>{flashIdx++;flashFlip=false;renderFlash();};
 $id('photoSolve').onclick=()=>{closeModal('hubModal');const inp=$id('photoInput');if(inp){inp.click();const t=$id('input');if(t&&!t.value)t.value=bn()?'এই ছবির অঙ্ক/বিজ্ঞান সমস্যাটা ধাপে ধাপে বুঝিয়ে সমাধান করো।':'Solve the problem in this photo step by step and explain each step.';}};
 $id('planGo').onclick=()=>{
  const g=$id('planGoal').value;const days=g.indexOf('30')===0?30:90;
  const topics=g.indexOf('BCS')>-1?['Bangla','English','Math','GK Bangladesh','GK International','Science','Constitution','Revision + model test']:g.indexOf('SSC')>-1?['Bangla','English','Math','Science','ICT','Social Science','Revision','Model test']:['Bangla','English','ICT','Main subject 1','Main subject 2','Math/Logic','Revision','Model test'];
  let html='<ol>';for(let d=1;d<=days;d++){html+='<li>Day '+d+': '+topics[(d-1)%topics.length]+' — learn 45 min, MCQ 20, revise yesterday 15 min.</li>';}
  $id('planOut').innerHTML=html+'</ol><div class="src-line">Adjust to your board/syllabus; take one rest half-day weekly.</div>';
 };
 const startQuiz=model=>{
  const cat=$id('mcqCat').value;
  let pool=MCQ.filter(q=>cat==='All'||q.c===cat).slice();
  pool.sort(()=>Math.random()-0.5); if(model)pool=pool.slice(0,10);
  quizState={pool,i:0,score:0,model,deadline:Date.now()+10*60*1000,timer:null};
  showQ();
 };
 const showQ=()=>{
  const out=$id('mcqOut'),s=quizState;
  if(!s||s.i>=s.pool.length){if(s&&s.timer)clearInterval(s.timer);
   out.innerHTML='<b>Done! Score: '+(s?s.score:0)+'/'+(s?s.pool.length:0)+'</b>'+(s&&s.score>=s.pool.length*0.7?' 🎉':'');
   if(typeof addXp==='function')addXp(10,'quiz');return;}
  const q=s.pool[s.i];
  out.innerHTML='<div>'+(s.model?'<span id="mcqTimer"></span> • ':'')+'Q'+(s.i+1)+'/'+s.pool.length+' • '+esc2(q.c)+' • Score '+s.score+'</div><p><b>'+esc2(q.q)+'</b></p>'+
   q.o.map((o,i)=>'<button class="mcq-opt" data-opt="'+i+'">'+esc2(o)+'</button>').join('')+'<div id="mcqWhy"></div>';
  if(s.model){const tick=()=>{const el=$id('mcqTimer');if(!el)return;const left=Math.max(0,s.deadline-Date.now());el.textContent='⏱ '+Math.floor(left/60000)+':'+String(Math.floor(left/1000)%60).padStart(2,'0');if(left<=0){s.i=s.pool.length;showQ();}};tick();if(s.timer)clearInterval(s.timer);s.timer=setInterval(tick,1000);}
  out.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{
   const pick=Number(b.dataset.opt),right=pick===q.a;
   out.querySelectorAll('[data-opt]').forEach((x,i)=>{x.disabled=true;if(i===q.a)x.classList.add('right');else if(i===pick)x.classList.add('wrong');});
   if(right)s.score++;else{const w=weakTopics();w[q.c]=(w[q.c]||0)+1;save('milr_weak',w);}
   $id('mcqWhy').innerHTML=(right?'✅ ':'❌ ')+esc2(q.e)+' <button class="btn" id="mcqNext">Next</button>';
   $id('mcqNext').onclick=()=>{s.i++;showQ();};
  });
 };
 $id('mcqStart').onclick=()=>startQuiz(false);
 $id('modelStart').onclick=()=>startQuiz(true);
}
function hubSaved(body){
 const saved=load('milr_saved',[]);
 body.innerHTML='<div class="hub-card"><h3>🔖 Saved answers</h3>'+(saved.length?saved.map((s,i)=>'<div class="hub-card saved-item">'+esc2(s.text)+'<div class="src-line">'+esc2(s.when||'')+'</div><button class="btn ghost" data-del-save="'+i+'">Delete</button> <button class="btn ghost" data-share-save="'+i+'">Share</button></div>').join(''):'<p>No saved answer yet. Use 🔖 Save under any Milr reply.</p>')+'</div>';
 body.querySelectorAll('[data-del-save]').forEach(b=>b.onclick=()=>{saved.splice(Number(b.dataset.delSave),1);save('milr_saved',saved);renderHub();});
 body.querySelectorAll('[data-share-save]').forEach(b=>b.onclick=()=>{const t=saved[Number(b.dataset.shareSave)].text;if(navigator.share)navigator.share({title:'Milr',text:t});else if(typeof copyText==='function')copyText(t,b);});
}
function hubMore(body){
 body.innerHTML=
 '<div class="hub-card"><h3>♿ Accessibility & Lite</h3><label><input type="checkbox" id="liteToggle"> Lite mode (slow internet, less animation)</label><br><label><input type="checkbox" id="hcToggle"> High contrast</label><div class="src-line">Dark/light + font size: Settings ⚙️. Voice input/replies: 🎤 in composer.</div></div>'+
 '<div class="hub-card"><h3>🔒 Privacy & your data</h3><button class="btn" id="dlData">⬇️ Download my data (JSON)</button> <button class="btn ghost" id="expPdf">🖨️ Export chat PDF/text</button> <a class="btn ghost" href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a><div class="src-line">Delete all data: Settings → Your data.</div></div>'+
 '<div class="hub-card"><h3>ℹ️ About / Changelog / Rifav</h3><div class="hub-grid"><a href="about.html" target="_blank" rel="noopener">About Milr</a><a href="changelog.html" target="_blank" rel="noopener">What\'s new</a><a href="https://rifav-app.vercel.app/milr" target="_blank" rel="noopener">Milr inside Rifav ↗</a><button id="shareRifav">Share last answer to Rifav</button></div></div>'+
 '<div class="hub-card"><h3>🛡️ Admin (owner only)</h3><label>Admin token <input type="password" id="adminToken" autocomplete="off" placeholder="server token"></label> <button class="btn" id="adminGo">Open dashboard</button><div id="adminOut"></div><div class="src-line">Protected by server token (MILR_ADMIN_TOKEN). Never share it.</div></div>'+
 '<div class="hub-card"><h3>📣 Channels</h3><p>Messenger / WhatsApp / Telegram: plan only (CHANNEL_PLAN.md) — build after Rifat confirms.</p></div>';
 const lite=$id('liteToggle'),hc=$id('hcToggle');
 lite.checked=!!load('milr_lite',false);hc.checked=!!load('milr_hc',false);
 lite.onchange=()=>{save('milr_lite',lite.checked);document.body.classList.toggle('lite',lite.checked);};
 hc.onchange=()=>{save('milr_hc',hc.checked);document.body.classList.toggle('hicontrast',hc.checked);};
 $id('dlData').onclick=()=>{
  /* SECURITY: never export session/token/secret values (milr_session
     holds Supabase access+refresh tokens). Export user data only. */
  const data={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('milr')===0&&!/(session|token|secret|password|passwd|api[_-]?key|_key$|auth|credential)/i.test(k))data[k]=localStorage.getItem(k);}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='milr-my-data.json';a.click();
 };
 $id('expPdf').onclick=()=>{closeModal('hubModal');const b=$id('printBtn');if(b)b.click();};
 $id('shareRifav').onclick=async()=>{
  let text='';try{const c=currentChat();const m=c&&c.messages.filter(x=>x.role==='model').pop();text=m?m.text:'';}catch(e){}
  if(text&&typeof copyText==='function')copyText(text+'\n\n— Milr AI',null);
  window.open('https://rifav-app.vercel.app','_blank','noopener');
  if(typeof toast==='function')toast(bn()?'উত্তর copy হয়েছে — Rifav-এ paste করে post করুন':'Answer copied — paste it in Rifav');
 };
 $id('adminGo').onclick=async()=>{
  const out=$id('adminOut'),tok=$id('adminToken').value.trim();
  if(!tok){out.textContent='Enter admin token.';return;}
  out.textContent='…';
  try{const r=await fetch(location.origin+'/api/admin',{headers:{'x-admin-token':tok}});
   const j=await r.json();if(!r.ok)throw new Error(j.error||r.status);
   const localChats=load('milr_chats',[]);const msgs=localChats.reduce((n,c)=>n+(c.messages?c.messages.length:0),0);
   out.innerHTML='<div>Knowledge chunks: <b>'+j.knowledge.total+'</b> | Needs re-verification (&gt;6 months): <b>'+j.knowledge.stale+'</b> | No date found: <b>'+(j.knowledge.undated||0)+'</b></div>'+
   '<div>This browser: chats '+localChats.length+', messages '+msgs+'</div>'+
   '<div>Source check: '+j.sources.map(s=>esc2(s.host)+' '+(s.ok?'✅':'⚠️ '+esc2(s.status))).join(' • ')+'</div>'+
   '<div>Verification log (latest chunks):<br>'+j.knowledge.latest.map(c=>esc2(c.id)+' — '+esc2(c.verified||'no date')).join('<br>')+'</div>'+
   '<label>Knowledge editor (draft JSON, export only)<textarea id="kbDraft" rows="4" placeholder=\'{"id":"new-chunk","keys":[],"text":"","source":""}\'></textarea></label><button class="btn" id="kbExport">Export draft</button>'+
   '<div class="src-line">'+esc2(j.note)+'</div>';
   $id('kbExport').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([$id('kbDraft').value],{type:'application/json'}));a.download='milr-knowledge-draft.json';a.click();};
  }catch(e){out.textContent='Admin failed: '+e.message;}
 };
}

/* Save + share-image buttons under bot replies (additive) */
function addSaveButtons(){
 document.querySelectorAll('#chat .actions').forEach(actions=>{
  if(actions.dataset.phase25)return;actions.dataset.phase25='1';
  const row=actions.closest('.row');if(!row||!row.classList.contains('bot'))return;
  const bubble=row.querySelector('.bubble');const text=bubble?bubble.innerText.trim():'';
  if(!text)return;
  const mk=(label,fn)=>{const b=document.createElement('button');b.className='act-btn';b.textContent=label;b.setAttribute('aria-label',label);b.onclick=()=>fn(b);actions.appendChild(b);};
  mk('🔖 '+(bn()?'সেভ':'Save'),b=>{const s=load('milr_saved',[]);s.unshift({text:text.slice(0,4000),when:new Date().toLocaleString()});save('milr_saved',s.slice(0,100));b.textContent='✓ Saved';});
  mk('🖼️ '+(bn()?'ছবি শেয়ার':'Share image'),async()=>{
   const c=document.createElement('canvas');c.width=1080;c.height=1080;const x=c.getContext('2d');
   x.fillStyle='#141419';x.fillRect(0,0,1080,1080);x.fillStyle='#ff6402';x.font='700 64px system-ui';x.fillText('m  Milr',70,120);
   x.fillStyle='#fff';x.font='40px system-ui';
   const words=text.split(/\s+/);let line='',y=230;
   for(const w of words){if((line+' '+w).length>42){x.fillText(line,70,y);y+=56;line=w;if(y>920)break;}else line=line?line+' '+w:w;}
   if(y<=920)x.fillText(line,70,y);
   x.fillStyle='#ffb37a';x.font='32px system-ui';x.fillText('milr-gamma.vercel.app',70,1010);
   c.toBlob(async blob=>{const f=new File([blob],'milr-answer.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'Milr'});
    else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='milr-answer.png';a.click();}},'image/png');
  });
 });
}
function initPhase25(){
 document.body.classList.toggle('lite',!!load('milr_lite',false));
 document.body.classList.toggle('hicontrast',!!load('milr_hc',false));
 const modal=document.createElement('div');
 modal.className='modal-bg';modal.id='hubModal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','Bangladesh hub and learning');
 modal.innerHTML='<div class="modal"><h2>🇧🇩 Milr Hub<span class="spacer"></span><button class="mini-btn" id="hubClose" aria-label="Close hub">✕</button></h2>'+hubHTML()+'</div>';
 document.body.appendChild(modal);
 $id('hubClose').onclick=()=>closeModal('hubModal');
 modal.addEventListener('click',e=>{if(e.target===modal)closeModal('hubModal');});
 const openHub=tab=>{if(tab)hubTab=tab;renderHub();openModal('hubModal');};
 /* entry points in plus sheet */
 const sheet=$id('toolbar');
 if(sheet){
  const mk=(label,tab)=>{const b=document.createElement('button');b.className='tool-btn';b.textContent=label;b.onclick=()=>{const s=$id('plusSheet');if(s)s.hidden=true;openHub(tab);};sheet.appendChild(b);};
  mk('🇧🇩 Bangladesh Hub','home');mk('📚 MCQ / Learn','learn');mk('🔖 Saved','saved');
 }
 /* sidebar entry */
 const side=$id('sideSettings');
 if(side&&side.parentElement){const b=document.createElement('button');b.type='button';b.textContent='🇧🇩 Hub';b.onclick=()=>{closeDrawer();openHub('home');};side.parentElement.insertBefore(b,side);}
 const chat=$id('chat');
 if(chat&&window.MutationObserver){new MutationObserver(()=>addSaveButtons()).observe(chat,{childList:true,subtree:true});}
 addSaveButtons();
 window.MilrHub={open:openHub,render:renderHub};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initPhase25);else initPhase25();
})();
