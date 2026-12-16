const test=require('node:test');const assert=require('node:assert/strict');
const http=require('node:http');const {gunzipSync}=require('node:zlib');
const {sendPublicAsset,acceptsGzip}=require('../public-response.cjs');
test('gzip negotiation respects explicit refusal and quality',()=>{
 for(const value of ['gzip','br, gzip;q=0.5','*;q=1'])assert.equal(acceptsGzip(value),true,value);
 for(const value of ['', 'br','gzip;q=0, *;q=1','gzip;q=invalid','gzip;q=0.0','gzip;q=2'])assert.equal(acceptsGzip(value),false,value);
});
test('real HTTP: compressed content, revalidation, updates, HEAD and binary assets',async t=>{
 let body=Buffer.from('const pharmacy = "isolated public code";\n'.repeat(10000));let type='application/javascript';
 const server=http.createServer((req,res)=>sendPublicAsset(req,res,{'Content-Type':type,'Cache-Control':'no-store','Pragma':'no-cache','Expires':'0'},body));
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const request=(headers={},method='GET')=>new Promise((resolve,reject)=>{
  const req=http.request({host:'127.0.0.1',port:server.address().port,path:'/',method,headers},res=>{const chunks=[];res.on('data',x=>chunks.push(x));res.on('end',()=>resolve({status:res.statusCode,headers:res.headers,body:Buffer.concat(chunks)}));});req.on('error',reject);req.end();
 });
 try{
  const compressed=await request({'accept-encoding':'gzip'});
  assert.equal(compressed.status,200);assert.equal(compressed.headers['content-encoding'],'gzip');
  assert.deepEqual(gunzipSync(compressed.body),body);assert.ok(compressed.body.length<body.length/5);
  assert.equal(compressed.headers['cache-control'],'public, no-cache');assert.equal(compressed.headers.vary,'Accept-Encoding');
  const unchanged=await request({'if-none-match':compressed.headers.etag,'accept-encoding':'gzip'});
  assert.equal(unchanged.status,304);assert.equal(unchanged.body.length,0);
  body=Buffer.concat([body,Buffer.from('// new deployment')]);
  const changed=await request({'if-none-match':compressed.headers.etag});
  assert.equal(changed.status,200);assert.notEqual(changed.headers.etag,compressed.headers.etag);assert.deepEqual(changed.body,body);
  const denied=await request({'accept-encoding':'gzip;q=0,*;q=1'});assert.equal(denied.headers['content-encoding'],undefined);assert.deepEqual(denied.body,body);
  const head=await request({'accept-encoding':'gzip'},'HEAD');assert.equal(head.body.length,0);assert.equal(head.status,200);assert.ok(Number(head.headers['content-length'])<body.length);
  body=Buffer.alloc(5000,42);type='image/png';const image=await request({'accept-encoding':'gzip'});assert.equal(image.headers['content-encoding'],undefined);assert.deepEqual(image.body,body);
  body=Buffer.from('small');type='text/css';const small=await request({'accept-encoding':'gzip'});assert.equal(small.headers['content-encoding'],undefined);assert.deepEqual(small.body,body);
 }finally{await new Promise(resolve=>server.close(resolve));}
});
