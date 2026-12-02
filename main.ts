import fs from'node:fs'
let m
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',
[V,D,R,NA,NM,CI,NME]='#VALUE! #DIV/0! #REF! #N/A #NUM! #CIRC! #NAME?'.split(' ').map(e=>({e})),
E=v=>v&&v.e,
N=v=>typeof v=='number',T=v=>typeof v=='string',B=v=>typeof v=='boolean',M=Array.isArray,
fl=Math.floor,fin=x=>isFinite(x)?x:NM,
at=s=>[s.charCodeAt()-64,+s.slice(1)],
TOK=/ *(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
tok=src=>{const ts=[];let m;for(TOK.lastIndex=0;m=TOK.exec(src);){ts.push(m);if(m[3]){const s=m[3].replace(/\$/g,'').split(':'),[c1,r1]=at(s[0]),[c2,r2]=at(s[1]||s[0]);m[6]=[c1<c2?c1:c2,r1<r2?r1:r2,c1>c2?c1:c2,r1>r2?r1:r2];m[6].s=s[1]?0:1}}return ts},
S=(y,m,d)=>365*y-693960+fl((y-1)/4)-fl((y-1)/100)+fl((y-1)/400)+31*m-31-"003344555667"[m-1]+(m>2&(y%4==0&&y%100!=0||y%400==0))+d+1,
C=s=>{let y=1900;while(S(y+1,1,1)<=s)y++;let m=1;while(S(y,m+1,1)<=s)m++;return[y,m,s-S(y,m,1)+1]},
NRE=/^ *([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?) *(%?) *$/,
toN=v=>N(v)?v:v===null?0:E(v)?v:B(v)?+v:(m=NRE.exec(v))?m[2]?+m[1]/100:+m[1]:V,
toT=v=>T(v)?v:v===null?'':E(v)?v:B(v)?v?'TRUE':'FALSE':+v.toPrecision(15)+'',
toB=v=>{if(B(v))return v;if(E(v))return v;if(v===null)return!1;if(N(v))return v!=0;return/^(true|false)$/i.test(v)?/t/i.test(v[0]):V},
rk=v=>N(v)?0:T(v)?1:2,
ord=(a,b)=>{if(a===null)a=b===null?0:N(b)?0:T(b)?'':!1;else if(b===null)b=N(a)?0:T(a)?'':!1;const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)return a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0;return a<b?-1:a>b?1:0},
cv=s=>s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s,
AC={IF:19,VLOOKUP:28,INDEX:19,MATCH:19,LEFT:10,RIGHT:10,LEN:9,DATE:27,YEAR:9,MONTH:9,DAY:9},
wb=text=>{
const cells=new Map(),fm=[],
cyc=(f,t,s)=>{for(const g of f.d)if(g==t||!s.has(g)&&cyc(g,t,s.add(g)))return 1;return 0},
get=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.t||x.i)return x.i?CI:x.v;return x.v??=rv(ev(x.t))??0},
rv=v=>M(v)?v.s?get(v[0],v[1]):V:v,
va=v=>(v=rv(v),E(v)?v:v===null?NA:v),
ia=v=>{const x=toN(rv(v));return E(x)?x:Math.trunc(x)},
all=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(get(c,r));return o},
nums=a=>{const o=[];for(const v of a)for(const x of M(v)?all(v):[toN(v)]){if(E(x))return x;if(N(x))o.push(x)}return o},
look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||E(x)||E(v)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0&&o==0)return k;if(t&&(t==1?o<=0:o>=0))f=k;else if(t)break}return f},
side=(a,l)=>{const t=toT(rv(a[0])),n=E(t)?t:a.length==2?ia(a[1]):1;if(E(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)},
part=(a,k)=>{let n=toN(rv(a[0]));if(E(n))return n;n=fl(n);return n<61||n>2958465?NM:C(n)[k]},
ag=(a,k)=>{const x=nums(a);if(E(x))return x;if(k==1&&!x.length)return D;let s=k>1?x[0]??0:0;for(const v of x)s=k<2?s+v:k==2?v<s?v:s:v>s?v:s;return k==1?fin(s/x.length):k==0?fin(s):s},
F={
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>ag(a,2),
MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const v of a)for(const x of M(v)?all(v):v==null?[]:[toN(v)])if(N(x))n++;return n},
IF:a=>{const c=toB(rv(a[0]));return E(c)?c:c?a[1]:a.length==3?a[2]:!1},
VLOOKUP:a=>{const v=va(a[0]);if(E(v))return v;if(!M(a[1]))return V;const q=a[1],c=ia(a[2]),p=E(c)?c:a.length==4?toB(rv(a[3])):!0;if(E(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=look(v,all([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!M(a[0]))return V;const q=a[0];let r=ia(a[1]),c=1;if(E(r))return r;if(a.length==3){c=ia(a[2]);if(E(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=va(a[0]);if(E(v))return v;if(!M(a[1]))return V;const q=a[1];let t=1;if(a.length==3){t=ia(a[2]);if(E(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return NA;const k=look(v,all(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='',t;for(const v of a)for(const x of M(v)?all(v):[v])if(E(t=toT(x)))return t;else s+=t;return s},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>{const t=toT(rv(a[0]));return E(t)?t:t.length},
DATE:a=>{const p=a.map(ia),e=p.find(E);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return NM;const ms=y*12+m-1,yy=fl(ms/12),s=S(yy,ms-yy*12+1,1)+d-1;return s<61||s>2958465?NM:s},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2),
},
ap=(op,a,b)=>{
a=rv(a);b=rv(b)
if(op=='&'){const s=toT(a),t=E(s)?s:toT(b);return E(t)?t:s+t}
if(!'&+-*/^'.includes(op)){
if(E(a))return a
if(E(b))return b
const o=ord(a,b)
return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]
}
const x=toN(a),y=E(x)?x:toN(b)
if(E(y))return y
if(op=='^'){if(x==0)return y==0?NM:y<0?D:0;return fin(x**y)}
return op=='/'?y==0?D:fin(x/y):fin(op=='+'?x+y:op=='-'?x-y:x*y)
},
ev=ts=>{
let i=0
const op=v=>ts[i]?.[5]==v,
P=['<>=<=','&','+-','*/','^'],
ex=p=>{
if(p==5)return un()
let a=ex(p+1)
while(P[p].includes(ts[i]?.[5]))a=ap(ts[i++][5],a,ex(p+1))
return a
},
prim=()=>{
const t=ts[i++]
if(t[1])return+t[1]
if(t[2])return t[2].slice(1,-1).replace(/""/g,'"')
if(t[3])return t[6]
if(t[4]){
const w=t[4].toUpperCase()
if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(ex(0));i++;const g=AC[w];return rv(g&&(a.length<(g>>3)||a.length>(g&7))?V:F[w]?F[w](a):NME)}
return w=='TRUE'?!0:w=='FALSE'?!1:NME
}
const e=ex(0);i++;return e
},
un=()=>{
let a,x
if(op('-')||op('+')){
const o=ts[i++][5],v=rv(un()),x=toN(v)
a=o=='+'?v:E(x)?x:-x||0
}else a=prim()
for(;op('%');i++)a=E(x=toN(rv(a)))?x:x/100
return a
}
return ex(0)
},
fmt=v=>E(v)?v.e:B(v)?v?'TRUE':'FALSE':T(v)?JSON.stringify(v):v??0
for(const line of text.split('\n'))if(line){
const q=line.split('\t'),a=at(q[0]),x={c:a[0],r:a[1],ref:q[0]}
if(q[1][0]=='='){x.t=tok(q[1].slice(1));fm.push(x)}
else x.v=cv(q[1])
cells.set(a[1]*32+a[0],x)
}
for(const f of fm)f.d=fm.filter(g=>f.t.some(([, , , , , ,q])=>q&&g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3]))
for(const f of fm)if(cyc(f,f,new Set([f])))f.i=1
return fm.map(x=>x.ref+'\t'+fmt(get(x.c,x.r))+'\n').join('')
}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:!0});let o='';try{o=wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'))}catch{}fs.writeFileSync(O+'/'+id+'/values.txt',o)}
