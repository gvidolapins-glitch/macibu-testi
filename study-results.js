
(() => {
'use strict';
const config={apiKey:"AIzaSyBQo-KnBUjODEfHpDOSmDUKEetmYqCYwqE",authDomain:"macibu-rezultati-77b25.firebaseapp.com",projectId:"macibu-rezultati-77b25",storageBucket:"macibu-rezultati-77b25.firebasestorage.app",messagingSenderId:"521200146730",appId:"1:521200146730:web:972d6287f48c2559496653"};
const hashes={student:"7ad92744527b19a913a069c549a1fd7142057859cada17cc36628c8f024f8b76",parent:"8e065ad48440edeb3973d5cc62757d8ef285090680a2c4a75bbf557a99efb1f8"};
const E=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
const B=(text,fn)=>{const b=E('button',text);b.type='button';b.onclick=fn;return b};
const L=(text,href)=>{const a=E('a',text);a.href=href;a.className='study-link';return a};
const style=E('style');style.textContent='.study-panel{background:white;border:1px solid #dce4f1;border-radius:14px;padding:16px;margin:12px auto;color:#1b2944;overflow-wrap:anywhere;font:16px/1.5 Arial,sans-serif}.study-panel form{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.study-panel input,.study-panel select{font:16px Arial;max-width:100%;padding:10px;border:1px solid #aebbd2;border-radius:8px;min-width:0}.study-panel input{flex:1 1 190px}.study-panel button,.study-link{display:inline-block;background:#315de5;color:white;border:0;border-radius:9px;padding:10px 13px;font:700 15px Arial;cursor:pointer;text-decoration:none;margin:5px 5px 5px 0;min-height:40px}.study-panel button:disabled{opacity:.55}.study-panel .study-muted{color:#53627b;font-size:14px}.study-panel details{border:1px solid #dce4f1;padding:12px;border-radius:10px;margin:10px 0}.study-panel summary{cursor:pointer;font-weight:bold}.study-panel .study-bar{height:8px;background:#e4e9f4;border-radius:5px;overflow:hidden}.study-panel .study-bar span{display:block;height:100%;background:#315de5}.study-panel .study-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.study-panel .study-metric{background:#f3f6fc;padding:12px;border-radius:10px}.study-panel .study-good{color:#127947}.study-panel .study-bad{color:#b92b38}.study-panel .study-small{font-size:13px}.study-panel label{display:block}.study-panel p{margin:8px 0}';document.head.append(style);
const panel=E('aside',null,'study-panel');panel.id='study-account';document.querySelector('main').prepend(panel);
const message=E('p','Savienojas ar rezultātu sistēmu…');message.setAttribute('role','status');
const heading=E('strong','Mācību rezultātu uzskaite');panel.append(heading,message);
let auth,db,A,F,role=null,user=null,ready=false,attempt=null,records=[],pending=new Map(),unsub=null;
const digest=async v=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)))).map(x=>x.toString(16).padStart(2,'0')).join('');
const roleOf=async uid=>{const h=await digest(uid);return h===hashes.student?'student':h===hashes.parent?'parent':null};
const label=r=>r==='parent'?'Vecāks · izmēģinājums':'Skolēns';
const dashboard=document.getElementById('study-dashboard');
const errText=e=>e?.code==='permission-denied'?'Piekļuve liegta. Pārbaudi Firebase drošības noteikumus.':e?.code?.startsWith('auth/')?'Pieslēgšanās neizdevās. Pārbaudi e-pastu, paroli un savienojumu.':'Savienojuma kļūda. Mēģini vēlreiz.';
function renderAccount(){
 panel.replaceChildren(heading,message);
 if(!ready){message.textContent='Savienojums vēl nav gatavs.';return}
 if(user&&role){message.textContent='Pieslēdzies: '+label(role)+'.';panel.append(L('Mani rezultāti / pārskats','rezultati.html'),B('Izrakstīties',async()=>{if(pending.size){alert('Vispirms pabeidz rezultātu saglabāšanu.');return}if(attempt&&!confirm('Izrakstīties? Nepabeigtais darbs netiks saglabāts.'))return;await A.signOut(auth);location.reload()}));return}
 if(user&&!role){message.textContent='Šim kontam nav piekļuves. Izraksties un izmanto apstiprināto kontu.';panel.append(B('Izrakstīties',()=>A.signOut(auth)));return}
 message.textContent='Pieslēdzies vienu reizi, lai rezultāti tiktu saglabāti.';
 const form=E('form'),email=E('input'),pass=E('input'),submit=E('button','Pieslēgties');email.type='email';email.placeholder='E-pasts';email.autocomplete='username';email.required=true;email.setAttribute('aria-label','E-pasts');pass.type='password';pass.placeholder='Parole';pass.autocomplete='current-password';pass.required=true;pass.setAttribute('aria-label','Parole');submit.type='submit';form.append(email,pass,submit);form.onsubmit=async e=>{e.preventDefault();submit.disabled=true;message.textContent='Pieslēdzas…';try{await A.setPersistence(auth,A.browserLocalPersistence);await A.signInWithEmailAndPassword(auth,email.value.trim(),pass.value);pass.value=''}catch(e){message.textContent=errText(e);submit.disabled=false}};panel.append(form);
}
window.studyBegin=()=>{if(!ready||!user||!role){panel.scrollIntoView({behavior:'smooth'});message.textContent=ready?'Vispirms pieslēdzies, lai varētu saglabāt rezultātus.':'Savienojums nav gatavs. Atsvaidzini lapu vai pārbaudi internetu.';return false}if(pending.size&&!confirm('Vēl ir nesaglabāts rezultāts. Turpināt?'))return false;attempt={uid:user.uid,role,started:Date.now()};return true};
window.studySave=(data,target,opts={})=>{
 const box=E('div',null,'study-panel');const msg=E('p','Sagatavo saglabāšanu…');msg.setAttribute('role','status');box.append(msg);target.prepend(box);
 if(!attempt||!user||attempt.uid!==user.uid||!role){msg.textContent='Rezultāts nav saglabāts: konts mainījies vai nav pieslēgts.';return false}
 const at={...attempt};if(!opts.keepAttempt)attempt=null;
 const id=crypto.randomUUID(),ref=F.doc(db,'results',id);
 const detail=(data.details||[]).map(x=>({question:String(x.question??'').slice(0,2000),given:String(x.given??'').slice(0,2000),expected:String(x.expected??'').slice(0,2000),correct:!!x.correct,explanation:String(x.explanation??'').slice(0,2000),topic:String(x.topic??'').slice(0,150)}));
 const payload={schema:1,subject:String(data.subject),topic:String(data.topic),mode:String(data.mode||'test'),score:Number(data.score),total:Number(data.total),details:detail,durationSeconds:Math.max(0,Math.round((Date.now()-at.started)/1000)),createdBy:at.uid,createdAt:F.serverTimestamp(),selfAssessed:!!data.selfAssessed};
 if(!Number.isFinite(payload.score)||!Number.isFinite(payload.total)||payload.total<=0||payload.score<0||payload.score>payload.total){msg.textContent='Rezultāta dati nav derīgi.';return false}
 let running=false;const retry=B('Mēģināt vēlreiz',send);retry.hidden=true;box.append(retry);pending.set(id,{box,uid:at.uid});
 async function send(){if(running)return;if(auth.currentUser?.uid!==at.uid){msg.textContent='Pieslēdzies ar to pašu kontu.';return}running=true;retry.hidden=true;msg.textContent='Saglabā Firebase… Neaizver lapu, kamēr nav apstiprinājuma.';try{await F.setDoc(ref,payload);pending.delete(id);msg.textContent='✓ Rezultāts saglabāts';msg.className='study-good';box.append(L('Apskatīt rezultātus','rezultati.html'))}catch(e){try{const d=await F.getDocFromServer(ref);if(d.exists()&&d.data().createdBy===at.uid){pending.delete(id);msg.textContent='✓ Rezultāts saglabāts';msg.className='study-good';box.append(L('Apskatīt rezultātus','rezultati.html'));return}}catch(_){}msg.textContent='Nav saglabāts. '+errText(e);msg.className='study-bad';retry.hidden=false;panel.append(box)}finally{running=false}}
 send();return true;
};
window.addEventListener('beforeunload',e=>{if(pending.size){e.preventDefault();e.returnValue=''}});
const fmtDate=d=>d?.toDate?d.toDate().toLocaleString('lv-LV'):'Nav datuma';
const percent=r=>r.total>0?Math.round(100*r.score/r.total):0;
const dur=s=>Math.floor((s||0)/60)+' min '+((s||0)%60)+' s';
function csv(rows){const safe=x=>{let s=String(x??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};const lines=[['Datums','Priekšmets','Tēma','Režīms','Punkti','Kopā','Procenti','Ilgums (s)','Pašvērtējums'],...rows.map(r=>[fmtDate(r.createdAt),r.subject,r.topic,r.mode,r.score,r.total,percent(r),r.durationSeconds,r.selfAssessed?'Jā':'Nē'])];const u=URL.createObjectURL(new Blob(['\ufeff'+lines.map(l=>l.map(safe).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=E('a');a.href=u;a.download='macibu-rezultati.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
let filterSubject='',filterRole='student',filterMode='';
function renderResults(){
 if(!dashboard)return;dashboard.replaceChildren();
 if(!user||!role){dashboard.append(E('p','Pieslēdzies, lai apskatītu rezultātus.'));return}
 const main=E('div',null,'study-panel');dashboard.append(main);main.append(E('h1','Rezultātu pārskats'));
 const filters=E('div',null,'study-grid');
 function select(labelText,items,value,change){const l=E('label',labelText),s=E('select');items.forEach(([v,t])=>{const o=E('option',t);o.value=v;s.append(o)});s.value=value;s.onchange=()=>change(s.value);l.append(s);filters.append(l)}
 select('Priekšmets',[['','Visi'],...['Matemātika','Mūzika','Sociālās zinības un vēsture','Dabaszinības','Vācu valoda','Latviešu valoda'].map(x=>[x,x])],filterSubject,v=>{filterSubject=v;renderResults()});
 if(role==='parent')select('Konts',[['student','Skolēns'],['parent','Vecāka izmēģinājumi'],['all','Abi']],filterRole,v=>{filterRole=v;renderResults()});
 select('Darba veids',[['','Visi'],['auto','Automātiskie testi'],['self','Pašvērtējums']],filterMode,v=>{filterMode=v;renderResults()});main.append(filters);
 const rows=records.filter(r=>(role==='student'?r.role==='student':filterRole==='all'||r.role===filterRole)&&(!filterSubject||r.subject===filterSubject)&&(!filterMode||(filterMode==='self')===!!r.selfAssessed));
 const total=rows.reduce((n,r)=>n+Number(r.total||0),0),score=rows.reduce((n,r)=>n+Number(r.score||0),0);const grid=E('div',null,'study-grid');
 for(const [k,v] of [['Darbi',rows.length],['Punktu īpatsvars',total?Math.round(100*score/total)+'%':'—'],['Ilgums',dur(rows.reduce((n,r)=>n+(r.durationSeconds||0),0))]]){const m=E('div',null,'study-metric');m.append(E('small',k),E('h2',String(v)));grid.append(m)}main.append(grid);
 main.append(E('p','Pašvērtējuma darbi ir atzīmēti atsevišķi. Atkārtoti mēģinājumi tiek uzskaitīti kā jauni darbi.','study-muted'));
 for(const subject of [...new Set(rows.map(r=>r.subject))]){const rr=rows.filter(r=>r.subject===subject),t=rr.reduce((n,r)=>n+r.total,0),p=t?Math.round(100*rr.reduce((n,r)=>n+r.score,0)/t):0;main.append(E('p',subject+' · '+p+'%'));const bar=E('div',null,'study-bar'),span=E('span');span.style.width=Math.max(0,Math.min(100,p))+'%';bar.append(span);main.append(bar)}
 const byTopic=new Map();rows.forEach(r=>(r.details||[]).forEach(d=>{const key=r.subject+' · '+(d.topic||r.topic);const v=byTopic.get(key)||[0,0];v[0]+=d.correct?1:0;v[1]++;byTopic.set(key,v)}));if(byTopic.size){main.append(E('h2','Tēmu progress'));for(const [k,v] of [...byTopic].sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]))main.append(E('p',k+' — '+v[0]+'/'+v[1]+' ('+Math.round(100*v[0]/v[1])+'%)'))}
 main.append(B('Eksportēt Excel (CSV)',()=>csv(rows)),E('h2','Darbu vēsture'));
 if(!rows.length)main.append(E('p','Vēl nav saglabātu darbu.'));
 for(const r of rows){const d=E('details'),s=E('summary',r.subject+' · '+r.topic+' — '+r.score+'/'+r.total+' ('+percent(r)+'%)');d.append(s,E('p',fmtDate(r.createdAt)+' · '+dur(r.durationSeconds)+' · '+label(r.role)+(r.selfAssessed?' · pašvērtējums':''),'study-muted'));for(const a of r.details||[]){const p=E('div',null,'study-metric');p.append(E('strong',(a.correct?'✓ ':'✗ ')+a.question,a.correct?'study-good':'study-bad'),E('p','Atbilde: '+a.given),E('p','Pareizā atbilde / paraugs: '+a.expected),E('p',a.explanation,'study-muted'));d.append(p)}if(role==='parent')d.append(B('Dzēst šo rezultātu',async()=>{if(!confirm('Neatgriezeniski dzēst šo rezultātu?'))return;try{await F.deleteDoc(F.doc(db,'results',r.id))}catch(e){alert(errText(e))}}));main.append(d)}
}
(async()=>{try{const base='https://www.gstatic.com/firebasejs/13.4.0/';const [app,a,f]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);A=a;F=f;const appObj=app.initializeApp(config);auth=A.getAuth(appObj);db=F.getFirestore(appObj);A.onAuthStateChanged(auth,async u=>{if(unsub){unsub();unsub=null}records=[];user=u;role=null;ready=false;try{role=u?await roleOf(u.uid):null}catch(e){}if(auth.currentUser?.uid!==u?.uid)return;ready=true;renderAccount();renderResults();if(dashboard&&u&&role){unsub=F.onSnapshot(F.query(F.collection(db,'results'),F.orderBy('createdAt','desc')),async snap=>{const uid=u.uid;const rr=await Promise.all(snap.docs.map(async d=>({...d.data(),id:d.id,role:await roleOf(d.data().createdBy)})));if(auth.currentUser?.uid!==uid)return;records=rr.filter(r=>r.role);renderResults()},e=>{dashboard.replaceChildren(E('p',errText(e)))})}})}catch(e){message.textContent='Firebase neizdevās ielādēt. Pārbaudi interneta savienojumu un atsvaidzini lapu.'}})();
})();
