"use strict";
const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');
const root=process.env.PRECO_SECURITY_SOURCE||path.join(__dirname,'..');
const source=fs.readFileSync(path.join(root,'server.js'),'utf8');
const create=require(path.join(root,'access-scope.js'));
const A={role:'pharmacy_admin',pharmacyId:'pharmacy-A',pharmacyName:'Pharmacie A'};
const B={role:'pharmacy_collaborator',pharmacyId:'pharmacy-B',pharmacyName:'Pharmacie B'};
const admin={role:'soguasphar_admin'};
const records=[{id:'a',pharmacyId:A.pharmacyId,pharmacyName:A.pharmacyName,pollId:'poll',answer:'a'},{id:'b',pharmacyId:B.pharmacyId,pharmacyName:B.pharmacyName,pollId:'poll',answer:'b'},{id:'b-spoof-name',pharmacyId:B.pharmacyId,pharmacyName:A.pharmacyName},{id:'a-old',pharmacyName:A.pharmacyName},{id:'hidden',pharmacyId:A.pharmacyId,hiddenFromArchive:true}];
function declaration(name,text=source){const start=text.indexOf('function '+name+'(');assert(start>=0,name);const end=text.indexOf('\n}',start)+2;return text.slice(start,end);}
function route(endpoint,method='GET'){const start=source.indexOf('    if (url.pathname === "'+endpoint+'" && request.method === "'+method+'") {');assert(start>=0,endpoint);const end=source.indexOf('\n    }',start)+6;return source.slice(start,end);}
async function invoke(endpoint,{user=null,query='',body={},method='GET',items=records}={}){
 const state={result:null,reads:0,writes:0};const req={method,headers:{'x-admin-code':'fixture-old-public-code'},user};
 const ctx={request:req,response:{},url:new URL('https://fixture.invalid'+endpoint+query),normalizeLookup:x=>String(x||'').trim().toLowerCase(),readBody:async()=>JSON.stringify(body),getAuthenticatedPrincipal:r=>r.user,sendJson:(r,status,data)=>{state.result={status,data}},latestResponses:x=>x,latestPollResponses:x=>x,latestInfoResponses:x=>x,latestValidationResponses:x=>x,publicValidationResponses:x=>x};
 for(const name of ['readResponses','readPollResponses','readInfoResponses','readValidationResponses'])ctx[name]=()=>{state.reads++;return items.map(x=>({...x}));};
 ctx.readOrders=()=>[{id:'public',draft:false},{id:'private',draft:true}];ctx.readPolls=ctx.readOrders;ctx.readInfoForms=ctx.readOrders;
 ctx.readValidation=()=>({title:'BAT',documents:records.map(x=>({...x}))});ctx.writeResponses=()=>state.writes++;
 ctx.readAccess=create({getPrincipal:r=>r.user,sendJson:ctx.sendJson});
 await vm.runInNewContext('(async function(){'+route(endpoint,method)+'})()',ctx,{timeout:1000});return state;
}
for(const endpoint of ['/api/pharmacy-responses','/api/pharmacy-poll-responses','/api/pharmacy-info-responses','/api/pharmacy-validation-responses']){
 test(endpoint+' refuses anonymous and foreign pharmacy before any data read',async()=>{
  for(const user of [null,{role:'laboratory'},{role:'pharmacy_admin'}]){const r=await invoke(endpoint,{user,query:'?pharmacyId=pharmacy-B'});assert([401,403].includes(r.result.status));assert.equal(r.reads,0);}
  const foreign=await invoke(endpoint,{user:A,query:'?pharmacyId=pharmacy-B'});assert.equal(foreign.result.status,403);assert.equal(foreign.reads,0);
 });
 test(endpoint+' scopes identity to session; preserves legacy and admin reads',async()=>{
  for(const user of [A,{...A,role:'pharmacy_legacy'}]){
   const own=await invoke(endpoint,{user,query:'?pharmacyName=Pharmacie%20B'});assert.equal(own.result.status,200);assert(own.result.data.length>=2);assert(!own.result.data.some(x=>x.id==='b'||x.id==='b-spoof-name'||x.answer==='b'));
  }
  const allowed=await invoke(endpoint,{user:admin,query:'?pharmacyId=pharmacy-B'});assert.equal(allowed.result.status,200);assert(allowed.result.data.length>=1);
 });
}
for(const endpoint of ['/api/orders','/api/polls','/api/info-forms'])test(endpoint+' conceals drafts except authenticated admin',async()=>{
 for(const user of [null,A,B,{role:'pharmacy_legacy',pharmacyId:'pharmacy-A'}]){const r=await invoke(endpoint,{user});assert.equal(r.result.status,200);assert.equal(r.result.data.length,1);assert.equal(r.result.data[0].id,'public');}
 const r=await invoke(endpoint,{user:admin});assert.equal(r.result.data.length,2);
});
test('validation documents scoped on server',async()=>{
 assert.equal((await invoke('/api/validation')).result.data.documents.length,0);
 assert((await invoke('/api/validation',{user:A})).result.data.documents.every(x=>x.pharmacyId===A.pharmacyId));
 assert.equal((await invoke('/api/validation',{user:admin})).result.data.documents.length,records.length);
});
test('archive hiding cannot be forged and preserves unrelated responses',async()=>{
 for(const user of [null,A]){const r=await invoke('/api/pharmacy-responses/hide',{user,method:'POST',body:{id:'b',pharmacyId:B.pharmacyId}});assert([401,403].includes(r.result.status));assert.equal(r.writes,0);}
 const foreign=await invoke('/api/pharmacy-responses/hide',{user:A,method:'POST',body:{id:'b',pharmacyId:A.pharmacyId}});assert.equal(foreign.result.status,403);assert.equal(foreign.writes,0);
 const own=await invoke('/api/pharmacy-responses/hide',{user:A,method:'POST',body:{id:'a',pharmacyId:A.pharmacyId}});assert.equal(own.result.status,200);assert.equal(own.writes,1);
});
test('old public admin code is never proof of authorization',()=>{
 let result;const readAccess=create({getPrincipal:r=>r.user,sendJson:(r,status)=>{result=status}});const ctx={readAccess};
 vm.runInNewContext(declaration('isAdminCodeValid')+'\n'+declaration('requireAdminCode'),ctx);
 for(const user of [null,A,B]){const req={user,headers:{'x-admin-code':'fixture-old-public-code'}};assert.equal(ctx.isAdminCodeValid(req,'fixture-old-public-code'),false);assert.equal(ctx.requireAdminCode(req,{}),false);assert([401,403].includes(result));}
 assert.equal(ctx.requireAdminCode({user:admin,headers:{}},{}),true);
});
test('PDF authorization: own document only; admin permitted; anonymous denied',()=>{
 let status;const access=create({getPrincipal:r=>r.user,sendJson:(r,s)=>{status=s}});
 assert.equal(access.requirePdf({user:null},{},'pharmacy-A.pdf',[]),false);assert.equal(status,401);
 assert.equal(access.requirePdf({user:A},{},'pharmacy-B.pdf',[]),false);assert.equal(status,403);
 assert.equal(access.requirePdf({user:A},{},'pharmacy-A.pdf',[]),true);
 assert.equal(access.requirePdf({user:admin},{},'pharmacy-B.pdf',[]),true);
 assert.equal(access.requirePdf({user:A},{},'pharmacy-special.pdf',[{pharmacyId:A.pharmacyId,url:'/bat-2027/pharmacy-special.pdf'}]),true);
 for(const namespace of ['bat-2027','attestations-2027'])assert(source.includes('if (!readAccess.requirePdf(request, response, requestedName,'));
});
test('actual principal resolver refuses expired, disabled and removed sessions',()=>{
 const now=new Date().toISOString();const ctx={parseCookies:r=>({fixture:r.token}),SESSION_COOKIE_NAME:'fixture',getSession:t=>t==='valid'?{userId:'a'}:t==='legacy'?{role:'pharmacy_legacy',pharmacyId:A.pharmacyId}:null,readUsers:()=>[{id:'a',...A,active:false}],readPharmacies:()=>[{id:A.pharmacyId,name:A.pharmacyName,active:false}],publicUser:x=>x};
 vm.runInNewContext(declaration('getAuthenticatedPrincipal'),ctx);
 assert.equal(ctx.getAuthenticatedPrincipal({token:'expired'}),null);assert.equal(ctx.getAuthenticatedPrincipal({token:'valid'}),null);assert.equal(ctx.getAuthenticatedPrincipal({token:'legacy'}),null);
 ctx.readUsers=()=>[{id:'a',...A,active:true}];assert.equal(ctx.getAuthenticatedPrincipal({token:'valid'}).pharmacyId,A.pharmacyId);
});
test('admin browser refreshes authorized lists after restoring personal login',async()=>{
 const text=fs.readFileSync(path.join(root,'app.js'),'utf8');assert(text.includes('const ADMIN_CODE = "";'));
 const code=declaration('unlockAdminPanel',text);const calls=[];const ctx={currentUser:admin,adminUnlocked:false,adminPanel:{},adminContent:{classList:{remove(){}}},document:{querySelector:()=>({classList:{add(){}}})},getCampaigns:async()=>{calls.push('orders');return ['draft']},getPolls:async()=>{calls.push('polls');return ['poll-draft']},getInfoForms:async()=>['info-draft'],getPharmacies:async()=>[],getInfoResponses:async()=>[],getValidationResponses:async()=>[],renderPharmacyAccounts(){},renderAdminResetAlert(){},showAdminCampaignPicker:async()=>{}};
 vm.runInNewContext('async '+code,ctx);await ctx.unlockAdminPanel();assert.equal(ctx.campaigns[0],'draft');assert.equal(ctx.polls[0],'poll-draft');assert(calls.includes('orders'));ctx.currentUser=A;ctx.adminUnlocked=false;calls.length=0;await ctx.unlockAdminPanel();assert.equal(ctx.adminUnlocked,false);assert.equal(calls.length,0);
});
