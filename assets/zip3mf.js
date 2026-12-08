/* Zip3MF: lê e regrava arquivos .3mf (zip) no navegador, sem bibliotecas.
   Suporta deflate e store, e entradas zip64 (comuns em projetos do Bambu Studio). */
(function(){
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(b){let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
async function pipe(bytes,stream){return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer())}
const inflate=b=>pipe(b,new DecompressionStream('deflate-raw'));
const deflate=b=>pipe(b,new CompressionStream('deflate-raw'));
const big=(d,o)=>Number(d.getBigUint64(o,true));

function ler(buf){
 const d=new DataView(buf),n=buf.byteLength;let e=-1;
 for(let i=n-22;i>=Math.max(0,n-66000);i--){if(d.getUint32(i,true)===0x06054b50){e=i;break}}
 if(e<0)throw new Error('naozip');
 let total=d.getUint16(e+10,true),cdOff=d.getUint32(e+16,true);
 if(total===0xFFFF||cdOff===0xFFFFFFFF){const loc=e-20;if(loc>=0&&d.getUint32(loc,true)===0x07064b50){const z=big(d,loc+8);if(d.getUint32(z,true)===0x06064b50){total=big(d,z+32);cdOff=big(d,z+48)}}}
 const td=new TextDecoder(),ents=[];let p=cdOff;
 for(let k=0;k<total;k++){
  if(d.getUint32(p,true)!==0x02014b50)throw new Error('cd');
  const flags=d.getUint16(p+8,true),method=d.getUint16(p+10,true),crc=d.getUint32(p+16,true);
  let cs=d.getUint32(p+20,true),us=d.getUint32(p+24,true);
  const nl=d.getUint16(p+28,true),xl=d.getUint16(p+30,true),cl=d.getUint16(p+32,true);let lo=d.getUint32(p+42,true);
  const nameBytes=new Uint8Array(buf,p+46,nl),name=td.decode(nameBytes);
  let x=p+46+nl;const xe=x+xl;
  while(x+4<=xe){const id=d.getUint16(x,true),sz=d.getUint16(x+2,true);if(id===1){let q=x+4;if(us===0xFFFFFFFF){us=big(d,q);q+=8}if(cs===0xFFFFFFFF){cs=big(d,q);q+=8}if(lo===0xFFFFFFFF){lo=big(d,q);q+=8}}x+=4+sz}
  p=xe+cl;
  const ini=lo+30+d.getUint16(lo+26,true)+d.getUint16(lo+28,true);
  ents.push({name,flags,method,crc,cs,us,raw:new Uint8Array(buf,ini,cs)});
 }
 return ents;
}
async function texto(ent){const b=ent.method===8?await inflate(ent.raw):ent.method===0?ent.raw:null;if(!b)throw new Error('metodo');return new TextDecoder().decode(b)}
async function entrada(name,str){const u=new TextEncoder().encode(str),c=await deflate(u);return {name,flags:0x0800,method:8,crc:crc32(u),cs:c.length,us:u.length,raw:c}}
function gravar(ents){
 const te=new TextEncoder(),parts=[],cd=[];let off=0;
 for(const e of ents){
  if(e.cs>0xFFFFFFF0||e.us>0xFFFFFFF0||off>0xFFFFFFF0)throw new Error('grande');
  const nb=te.encode(e.name),h=new DataView(new ArrayBuffer(30)),fl=(e.flags|0x0800)&~0x0008;
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,fl,true);h.setUint16(8,e.method,true);h.setUint16(10,0,true);h.setUint16(12,0x21,true);
  h.setUint32(14,e.crc,true);h.setUint32(18,e.cs,true);h.setUint32(22,e.us,true);h.setUint16(26,nb.length,true);h.setUint16(28,0,true);
  parts.push(new Uint8Array(h.buffer),nb,e.raw);
  const c=new DataView(new ArrayBuffer(46));
  c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,fl,true);c.setUint16(10,e.method,true);c.setUint16(12,0,true);c.setUint16(14,0x21,true);
  c.setUint32(16,e.crc,true);c.setUint32(20,e.cs,true);c.setUint32(24,e.us,true);c.setUint16(28,nb.length,true);c.setUint32(42,off,true);
  cd.push(new Uint8Array(c.buffer),nb);
  off+=30+nb.length+e.cs;
 }
 const cdLen=cd.reduce((s,b)=>s+b.length,0),f=new DataView(new ArrayBuffer(22));
 f.setUint32(0,0x06054b50,true);f.setUint16(8,ents.length,true);f.setUint16(10,ents.length,true);f.setUint32(12,cdLen,true);f.setUint32(16,off,true);
 return new Blob([...parts,...cd,new Uint8Array(f.buffer)],{type:'model/3mf'});
}
window.Zip3MF={ler,texto,entrada,gravar,crc32,suportado:typeof DecompressionStream!=='undefined'&&typeof CompressionStream!=='undefined'};
})();
