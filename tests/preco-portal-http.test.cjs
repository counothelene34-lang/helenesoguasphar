"use strict";
// Test intégral jetable : lancé uniquement avec réseau externe désactivé et /app/data en mémoire.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawn}=require('node:child_process');
const root='/app',dir=path.join(root,'data');fs.mkdirSync(dir,{recursive:true});
const write=(name,data)=>fs.writeFileSync(path.join(dir,name),JSON.stringify(data));
const pharmacies=[{id:'pharmacy-A',name:'Pharmacie A',active:true},{id:'pharmacy-B',name:'Pharmacie B',active:true}];
write('pharmacies.json',pharmacies);write('users.json',[{id:'A',role:'pharmacy_admin',pharmacyId:'pharmacy-A',active:true},{id:'B',role:'pharmacy_collaborator',pharmacyId:'pharmacy-B',active:true},{id:'admin',role:'soguasphar_admin',active:true},{id:'disabled',role:'pharmacy_admin',pharmacyId:'pharmacy-A',active:false}]);
const sessions={};for(const id of ['A','B','admin','disabled'])sessions['fixture-'+id]={userId:id,role:id==='admin'?'soguasphar_admin':'pharmacy_admin',expiresAt:Date.now()+3600000};sessions['fixture-expired']={userId:'A',role:'pharmacy_admin',expiresAt:Date.now()-1};sessions['fixture-legacy']={role:'pharmacy_legacy',pharmacyId:'pharmacy-A',expiresAt:Date.now()+3600000};write('sessions.json',sessions);
const records=pharmacies.map((p,i)=>({id:'answer-'+i,pharmacyId:p.id,pharmacyName:p.name,at:'2026-12-09',submittedAt:'2026-12-09',campaignId:'public',pollId:'public',infoFormId:'public',answer:p.id,answers:{choice:p.id}}));
for(const name of ['responses.json','poll-responses.json','info-responses.json','validation-responses.json'])write(name,records);
const png='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9ZlWQAAAAASUVORK5CYII=';
const campaigns=[{id:'public',title:'Published',draft:false,template:[],imageData:png,imageData2:png},{id:'private',title:'Private',draft:true,template:[],imageData:png,imageData2:png}];for(const name of ['orders.json','polls.json','info-forms.json'])write(name,campaigns);
write('validation.json',{title:'BAT',documents:pharmacies.map(p=>({pharmacyId:p.id,pharmacyName:p.name,url:'/bat-2027/'+p.id+'.pdf',fileName:p.id+'.pdf'}))});
write('attestations.json',{documents:pharmacies.map(p=>({pharmacyId:p.id,pharmacyName:p.name}))});
for(const folder of ['bat-calendriers-2027','attestations-2027']){fs.mkdirSync(path.join(dir,folder),{recursive:true});for(const p of pharmacies)fs.writeFileSync(path.join(dir,folder,p.id+'.pdf'),'%PDF-1.4 synthetic fixture only');}
const child=spawn(process.execPath,['server.js'],{cwd:root,env:{...process.env,PORT:'41991',ENABLE_AUTO_REMINDERS:'false',MAILER_API_KEY:'',CONNECTORS_API_KEY:''},stdio:['ignore','pipe','pipe']});let log='';child.stdout.on('data',b=>{log+=b});child.stderr.on('data',b=>{log+=b});let checks=0;
async function req(endpoint,who,options={}){const headers={...(who?{cookie:'preco_session=fixture-'+who}:{}),...(options.headers||{})};const r=await fetch('http://127.0.0.1:41991'+endpoint,{...options,headers});const text=await r.text();let data;try{data=JSON.parse(text)}catch{}return{status:r.status,data,text};}
function eq(a,b){assert.equal(a,b);checks++;}
(async()=>{try{
 for(let i=0;i<80;i++){try{await req('/api/auth/me');break}catch{if(child.exitCode!==null)throw Error('Fixture server stopped: '+log.slice(-1500));await new Promise(r=>setTimeout(r,100));}}
 for(const endpoint of ['/api/pharmacy-responses','/api/pharmacy-poll-responses','/api/pharmacy-info-responses','/api/pharmacy-validation-responses']){
  eq((await req(endpoint+'?pharmacyId=pharmacy-A')).status,401);
  eq((await req(endpoint+'?pharmacyId=pharmacy-B','A')).status,403);
  eq((await req(endpoint+'?pharmacyId=pharmacy-A','disabled')).status,401);
  eq((await req(endpoint+'?pharmacyId=pharmacy-A','expired')).status,401);
  for(const who of ['A','legacy']){const r=await req(endpoint+'?pharmacyId=pharmacy-A',who);eq(r.status,200);assert(r.data.length>0);checks++;assert(!JSON.stringify(r.data).includes('pharmacy-B'));checks++;}
  const r=await req(endpoint+'?pharmacyId=pharmacy-B','admin');eq(r.status,200);assert(r.data.length>0);checks++;
 }
 for(const endpoint of ['/api/orders','/api/polls','/api/info-forms']){for(const who of [null,'A','legacy']){const r=await req(endpoint,who);eq(r.status,200);assert(!r.data.some(x=>x.id==='private'));checks++;}const r=await req(endpoint,'admin');eq(r.status,200);assert(r.data.some(x=>x.id==='private'));checks++;}
 for(const suffix of ['image','image2']){for(const who of [null,'A']){eq((await req('/api/orders/private/'+suffix,who)).status,404);eq((await req('/api/orders/public/'+suffix,who)).status,200);}eq((await req('/api/orders/private/'+suffix,'admin')).status,200);}
 for(const endpoint of ['/api/responses','/api/attestations','/api/export.xls']){eq((await req(endpoint,null,{headers:{'x-admin-code':'fixture-shared-admin'}})).status,401);eq((await req(endpoint,'A',{headers:{'x-admin-code':'fixture-shared-admin'}})).status,403);eq((await req(endpoint,'admin')).status,200);}
 for(const folder of ['bat-2027','attestations-2027']){eq((await req('/'+folder+'/pharmacy-A.pdf')).status,401);eq((await req('/'+folder+'/pharmacy-B.pdf','A')).status,403);eq((await req('/'+folder+'/pharmacy-A.pdf','A')).status,200);eq((await req('/'+folder+'/pharmacy-B.pdf','admin')).status,200);}
 eq((await req('/api/validation')).data.documents.length,0);eq((await req('/api/validation','A')).data.documents.length,1);eq((await req('/api/validation','admin')).data.documents.length,2);
 const opts={method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id:'answer-1',pharmacyId:'pharmacy-B'})};eq((await req('/api/pharmacy-responses/hide',null,opts)).status,401);eq((await req('/api/pharmacy-responses/hide','A',opts)).status,403);assert(!JSON.parse(fs.readFileSync(path.join(dir,'responses.json')))[1].hiddenFromArchive);checks++;
 eq((await req('/api/portal/task-responses?pharmacyName=Pharmacie+A')).status,401);
 eq((await req('/api/portal/task-responses?pharmacyName=Pharmacie+A',null,{headers:{'x-opco-key':'wrong'}})).status,401);
 const bridge=await req('/api/portal/task-responses?pharmacyName=Pharmacie+A',null,{headers:{'x-opco-key':'fixture-bridge'}});
 eq(bridge.status,200);eq(bridge.data.length,1);eq(Object.keys(bridge.data[0]).join(','),'campaignId');eq(bridge.data[0].campaignId,'public');
 eq((await req('/api/portal/task-responses?pharmacyName=Unknown',null,{headers:{'x-opco-key':'fixture-bridge'}})).data.length,0);
 console.log(JSON.stringify({passed:true,assertions:checks,scope:'actual HTTP server; synthetic sessions, records and PDFs; no external network; no email'}));
}finally{child.kill('SIGTERM');}})().catch(e=>{console.error(e.message);process.exitCode=1;});
