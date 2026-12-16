const {createHash}=require('node:crypto');
const {gzip}=require('node:zlib');

function acceptsGzip(value='') {
  const encodings=String(value).split(',').map(part=>{
    const [name,...params]=part.trim().toLowerCase().split(';');
    const quality=params.find(p=>p.trim().startsWith('q='));
    const q=quality?Number(quality.trim().slice(2)):1;
    return {name,q:Number.isFinite(q)&&q>=0&&q<=1?q:0};
  });
  const explicit=encodings.find(e=>e.name==='gzip');
  return (explicit||encodings.find(e=>e.name==='*'))?.q>0;
}

// Only called after the existing public-asset allowlist has accepted the path.
function sendPublicAsset(request,response,headers,data) {
  const body=Buffer.isBuffer(data)?data:Buffer.from(data);
  const etag='W/"'+createHash('sha256').update(body).digest('hex')+'"';
  const output={...headers,'Cache-Control':'public, no-cache','ETag':etag,
    'Vary':headers.Vary?headers.Vary+', Accept-Encoding':'Accept-Encoding'};
  delete output.Pragma;delete output.Expires;
  const candidates=String(request.headers['if-none-match']||'').split(',').map(s=>s.trim());
  if(candidates.some(value=>value==='*'||value.replace(/^W\//,'')===etag.replace(/^W\//,''))){
    response.writeHead(304,output);response.end();return;
  }
  const finish=(payload,compressed=false)=>{
    if(response.destroyed||response.writableEnded)return;
    if(compressed)output['Content-Encoding']='gzip';
    output['Content-Length']=String(payload.length);
    response.writeHead(200,output);
    response.end(request.method==='HEAD'?undefined:payload);
  };
  const type=String(headers['Content-Type']||'');
  const compressible=/^(text\/|application\/(?:javascript|json|xml))|^image\/svg\+xml/i.test(type);
  if(body.length<1024||!compressible||!acceptsGzip(request.headers['accept-encoding'])){finish(body);return;}
  gzip(body,{level:4},(error,compressed)=>{
    if(error||compressed.length>=body.length)finish(body);
    else finish(compressed,true);
  });
}
module.exports={sendPublicAsset,acceptsGzip};
