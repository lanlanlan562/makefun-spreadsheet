import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},M={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},Q={e:'#CIRC!'};
const e=v=>v!==null&&typeof v==='object'&&typeof v.e==='string';
const K=(c,r)=>r*32+c,cf=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)}),fl=Math.floor;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(src){src=src.trim();const ts=[];let at=0;
while(at<src.length){TR.lastIndex=at;const m=TR.exec(src);at=TR.lastIndex;
ts.push(m[1]!==undefined?[0,+m[1]]:m[2]!==undefined?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]!==undefined?[2,m[3].replaceAll('$','')]:m[4]!==undefined?[3,m[4].toUpperCase()]:[4,m[5]]);}
let i=0;const io=v=>ts[i]?.[0]===4&&ts[i][1]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]?.[0]===4&&ops.includes(ts[i][1]))a=['b',ts[i++][1],a,nx()];return a};
const prim=()=>{const t=ts[i++];let a;
if(t[0]<2)a=['l',t[1]];
else if(t[0]===2){const[p,q]=t[1].split(':'),u=cf(p);
if(q===undefined)a=['r',u.c,u.r];
else{const b=cf(q);a=['g',Math.min(u.c,b.c),Math.min(u.r,b.r),Math.max(u.c,b.c),Math.max(u.r,b.r)];}}
else if(t[0]===3){if(io('(')){i++;const args=[];if(!io(')')){args.push(cmp());while(io(',')){i++;args.push(cmp())}}i++;a=['f',t[1],args];}
else a=t[1]==='TRUE'?['l',true]:t[1]==='FALSE'?['l',false]:['n',t[1]];}
else{const x=cmp();i++;a=x;}
while(io('%')){i++;a=['p',a]}
return a;};
const un=()=>io('-')||io('+')?['u',ts[i++][1],un()]:prim();
const cmp=bin(bin(bin(bin(bin(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp();}
const NM=(t,s,q)=>{const k=t[0];
if(k==='r')s.push(t);else if(k==='g')q.push(t);
else if(k==='b'){NM(t[2],s,q);NM(t[3],s,q)}
else if(k==='u')NM(t[2],s,q);else if(k==='p')NM(t[1],s,q);
else if(k==='f')for(const a of t[2])NM(a,s,q);};
function W(text){const at=new Map();
for(const line of text.split('\n')){if(!line)continue;
const tb=line.indexOf('\t'),ref=line.slice(0,tb),s=line.slice(tb+1),{c,r}=cf(ref);
const x={ref,c,r,f:s[0]==='=',ast:null,v:undefined};
if(x.f)x.ast=P(s.slice(1));
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
at.set(K(c,r),x);}
const fs=[...at.values()].filter(x=>x.f),dp=new Map(),cc=new Set();
for(const f of fs){const s=[],q=[],out=new Set();NM(f.ast,s,q);
for(const g of s){const y=at.get(K(g[1],g[2]));if(y&&y.f)out.add(y)}
for(const b of q)for(const g of fs)if(g.c>=b[1]&&g.c<=b[3]&&g.r>=b[2]&&g.r<=b[4])out.add(g);
dp.set(f,[...out]);}
for(const f of fs){const seen=new Set(),go=w=>w===f||!seen.has(w)&&(seen.add(w),dp.get(w).some(go));if(dp.get(f).some(go))cc.add(f);}
const G=(c,r)=>{const x=at.get(K(c,r));
if(!x)return null;if(!x.f)return x.v;if(cc.has(x))return Q;
if(x.v===undefined){const v=ev(x.ast);x.v=v===null?0:v}
return x.v;};
const fn=x=>Number.isFinite(x)?x:U;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v==='boolean')return v?1:0;
const m=NR.exec(v);return m===null?V:m[2]==='%'?+m[1]/100:+m[1];};
const tt=v=>typeof v==='string'?v:v===null?'':e(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const bl=v=>{if(typeof v==='boolean')return v;if(e(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;
const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V;};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const or=(a,b)=>{if(a===null)a=b===null?0:typeof b==='number'?0:typeof b==='string'?'':false;
if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;
const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;
if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}
a=Number(a);b=Number(b);return a<b?-1:a>b?1:0;};
const rc=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o};
const lk=(v,list,t)=>{let f=-1;
for(let k=0;k<list.length;k++){const x=list[k];if(x===null||e(x)||rk(x)!==rk(v))continue;
const o=or(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break;}
return f;};
const cn=(a,lo,hi)=>a.length>=lo&&a.length<=hi,wi=n=>{const v=tn(ev(n));return e(v)?v:Math.trunc(v)};
const vq=(a,i)=>{const v=ev(a[0]);if(e(v))return v;if(v===null)return A;const q=rc(a[i]);return q?[v,q]:V};
function sd(a,left){if(!cn(a,1,2))return V;const t=tt(ev(a[0]));if(e(t))return t;
const n=a.length===2?wi(a[1]):1;if(e(n))return n;if(n<0)return V;
return left?t.slice(0,n):n===0?'':t.slice(-n);}
function pt(a,k){if(!cn(a,1,1))return V;let n=tn(ev(a[0]));if(e(n))return n;n=fl(n);
if(n<61||n>2958465)return U;const d=new Date((n-25569)*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const agg=(a,m)=>{const xs=[];
for(const g of a){const q=rc(g);
if(q)for(const v of cs(q)){if(e(v))return v;if(typeof v==='number')xs.push(v)}
else{const v=tn(ev(g));if(e(v))return v;xs.push(v)}}
let s=0;for(const y of xs)s+=y;
if(m===0)return fn(s);if(m===1)return xs.length?fn(s/xs.length):D;
let z=xs.length?xs[0]:0;for(const y of xs)if(m===2?y<z:y>z)z=y;return z;};
const F={
SUM:a=>agg(a,0),AVERAGE:a=>agg(a,1),MIN:a=>agg(a,2),MAX:a=>agg(a,3),
COUNT:a=>{let n=0;for(const g of a){const q=rc(g);
if(q){for(const v of cs(q))if(typeof v==='number')n++}
else{const v=ev(g);if(typeof v==='number'||typeof v==='boolean'||(typeof v==='string'&&!e(tn(v))))n++}}
return n;},
IF:a=>{if(!cn(a,2,3))return V;const c=bl(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(!cn(a,3,4))return V;const z=vq(a,1);if(e(z))return z;const[v,q]=z;
const col=wi(a[2]);if(e(col))return col;
const ap=a.length===4?bl(ev(a[3])):true;if(e(ap))return ap;
if(col<1)return V;if(col>q[2]-q[0]+1)return R;
const k=lk(v,cs([q[0],q[1],q[0],q[3]]),ap?1:0);
return k<0?A:G(q[0]+col-1,q[1]+k);},
INDEX:a=>{if(!cn(a,2,3))return V;const q=rc(a[0]);if(!q)return V;
let row=wi(a[1]);if(e(row))return row;let col=1;
if(a.length===3){col=wi(a[2]);if(e(col))return col}
else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}
if(row<1||col<1)return V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return R;
return G(q[0]+col-1,q[1]+row-1);},
MATCH:a=>{if(!cn(a,2,3))return V;const z=vq(a,1);if(e(z))return z;const[v,q]=z;
let t=1;if(a.length===3){t=wi(a[2]);if(e(t))return t;t=Math.sign(t)}
if(q[1]!==q[3]&&q[0]!==q[2])return A;
const k=lk(v,cs(q),t);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const g of a){const q=rc(g);
for(const v of q?cs(q):[ev(g)]){const t=tt(v);if(e(t))return t;s+=t}}
return s;},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(!cn(a,1,1))return V;const t=tt(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(!cn(a,3,3))return V;const p=[];
for(const g of a){const x=wi(g);if(e(x))return x;p.push(x)}
const[y,m,d]=p;if(y<1900||y>9999)return U;
const mo=y*12+(m-1);let yy=fl(mo/12);const mm=mo-yy*12+1;
yy-=mm<=2?1:0;const a2=fl(yy/400),yo=yy-a2*400;
const s=a2*146097+yo*365+fl(yo/4)-fl(yo/100)+fl((153*(mm+(mm>2?-3:9))+2)/5)+d-693900;
return s<61||s>2958465?U:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){
case'l':return n[1];case'r':return G(n[1],n[2]);case'g':return V;case'n':return M;
case'u':{if(n[1]==='+')return ev(n[2]);const x=tn(ev(n[2]));return e(x)?x:x===0?0:-x;}
case'p':{const x=tn(ev(n[1]));return e(x)?x:x/100}
case'f':return Object.hasOwn(F,n[1])?F[n[1]](n[2]):M;
case'b':{const a=ev(n[2]),b=ev(n[3]),op=n[1];
if(op==='&'){const s=tt(a);if(e(s))return s;const t=tt(b);return e(t)?t:s+t}
if(op==='+'||op==='-'||op==='*'||op==='/'||op==='^'){const x=tn(a);if(e(x))return x;const y=tn(b);if(e(y))return y;
if(op==='/')return y===0?D:fn(x/y);
if(op==='^'){if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=Math.pow(x,y);return Number.isNaN(p)?U:fn(p);}
return fn(op==='+'?x+y:op==='-'?x-y:x*y);}
if(e(a))return a;if(e(b))return b;const o=or(a,b);
return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}}}
const fm=v=>e(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':String(v);
return fs.map(x=>x.ref+'\t'+fm(G(x.c,x.r))+'\n').join('');}
for(const id of readdirSync(I)){mkdirSync(join(O,id),{recursive:true});
writeFileSync(join(O,id,'values.txt'),W(readFileSync(join(I,id,'workbook.txt'),'utf8')));}
