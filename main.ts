import fs from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',J=P.MAKEFUN_OUTPUT_DIR??'/output';
const e=v=>({e:v}),v0='#VALUE!',n0='#NUM!',$=Math.floor;
function N(v){if(typeof v!='string'){if(typeof v=='number')return v;return v?1:0}let t=v.trim(),p=t.endsWith('%'),s=p?t.slice(0,-1):t,x=Number(s);if(/^[+-]?[\d.eE+-]+$/.test(s)&&x==x)return x/(p?100:1);throw e(v0)}
function T(v){return v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='number'?+v.toPrecision(15)+'':v}
function V(a,b){if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
function p(v){return'nsb'.indexOf((typeof v)[0])}
function G(o,l,r){if(l===null)l=r===null?0:[0,'',false][p(r)];if(r===null)r=[0,'',false][p(l)];let c=p(l)-p(r)||V(l,r);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
let D=[],C=0;
function q(s){let m=/^\$?([A-Za-z])\$?(\d+)$/.exec(s);return m?((m[1].charCodeAt(0)&31)-1)*1000+ +m[2]:-1}
function U(){if('+-'.includes(D[C])){let o=D[C++];return['u',o,U()]}let x=A();while(D[C]=='%'){C++;x=['p',x]}return x}
function X(m){let l=U();for(;;){let o=D[C];let i='=<>&+-*/^'.indexOf(o);if(i<0){if('<><=>='.includes(o))i=0;else break}let n=+'000122334'[i];if(n<m)break;C++;l=['o',o,l,X(n+1)]}return l}
function A(){let t=D[C++];if(t=='('){let x=X(0);C++;return x}if(t[0]=='"')return['s',t.slice(1,-1).replace(/""/g,'"')];if(!isNaN(+t))return['n',+t];let l=t.toUpperCase();if(D[C]=='('){C++;let a=[];while(D[C]!=')')a.push(X(0)),D[C]==','&&C++;C++;return['c',l,a]}let k=q(t);if(k>=0){if(D[C]==':'){C++;let k2=q(D[C++]);if(k2>=0)return['R',k,k2]}return['r',k]}return{TRUE:['b',true],FALSE:['b',false]}[l]||['N']}
let y=[],F=[],Q=[];
function g(n){let a=n[1],b=n[0]=='r'?a:n[2],x=Math.min(a,b),z=Math.max(a,b);return[x/1000|0,Math.min(a%1000,b%1000),z/1000|0,Math.max(a%1000,b%1000)]}
function j(b){let k=[];for(let s=b[1];s<=b[3];s++)for(let x=b[0];x<=b[2];x++)k.push(x*1000+s);return k}
function O(k){let s=new Set(),st=[],w=n=>{if(Array.isArray(n)){if(n[0]=='r')st.push(n[1]);else if(n[0]=='R'){for(let x of j(g(n)))st.push(x)}else for(let x of n)w(x)}};w(F[k]);while(st.length){let x=st.pop();if(x==k)return 1;if(s.has(x))continue;s.add(x);w(F[x])}return 0}
function v(k){let x=F[k];if(x===undefined)return y[k]??null;if(Q[k])throw e('#CIRC!');if(Array.isArray(x)){F[k]=d(x);return F[k]}return x}
function L(w,b,t){let r=-1,i=-1;for(let k of j(b)){i++;let c;try{c=v(k)}catch(z){c=z}if(typeof c=='object'||typeof c!=typeof w)continue;let n=V(c,w);if(t){if(t>0?n<=0:n>=0)r=i;else break}else if(!n)return i}return r}
function u(x){return Math.trunc(N(d(x)))}
function H3(x){if(x[0]!='r'&&x[0]!='R')throw e(v0)}
function R(x){let y=d(x);if(typeof y!='string')return!!y;y=y.toLowerCase();return{true:true,false:false}[y]??(()=>{throw e(v0)})()}
function Y(a,sk,fn){let h=f2=>{try{f2()}catch(z){if(!sk)throw z}};for(let x of a){if('rR'.includes(x[0]))for(let k of j(g(x)))h(()=>fn(v(k),1));else h(()=>fn(d(x),0))}}
function d(n){let t=n[0];
if('nsb'.includes(t))return n[1];
if(t=='N')throw e('#NAME?');
if(t=='r')return v(n[1]);
if(t=='R')throw e(v0);
if(t=='p')return N(d(n[1]))/100;
if(t=='u')return n[1]=='-'?-N(d(n[2]))||0:d(n[2]);
if(t=='c')return f(n[1],n[2]);
let o=n[1],l=d(n[2]),r=d(n[3]);
if(o=='&')return T(l)+T(r);
if('=<>'.includes(o[0]))return G(o,l,r);
let a=N(l),b=N(r);
if(o=='/'&&b===0)throw e('#DIV/0!');
let s=({'+':a+b,'-':a-b,'*':a*b,'/':a/b,'^':a**b})[o];
if(o=='^'&&a===0&&b<=0)throw e(b===0?n0:'#DIV/0!');
if(s!=s||!isFinite(s))throw e(n0);
return s}
function f(s,a){
let C={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11},r=C[s];
if(r&&(a.length<(r/10|0)||a.length>r%10))throw e(v0);
if(s=='COUNT'){let c=0;Y(a,1,(y,rf)=>{if(rf?typeof y=='number':y!==null){try{if(!rf)N(y);c++}catch{}}});return c}
if(s=='CONCAT'){let c='';Y(a,0,y=>c+=T(y));return c}
if(s=='SUM'||s=='AVERAGE'||s=='MIN'||s=='MAX'){let n=[],t=0;Y(a,0,(y,rf)=>{let q=rf?y:N(y);if(typeof q=='number'){n.push(q);t+=q}});if(!isFinite(t))throw e(n0);if(s=='SUM')return t;if(s=='AVERAGE'){if(!n.length)throw e('#DIV/0!');return t/n.length}return n.length?Math[s=='MIN'?'min':'max'](...n):0}
if(s=='IF'){let b=R(a[0]);return b?d(a[1]):a.length>2?d(a[2]):false}
if(s=='VLOOKUP'){let y=d(a[0]);if(y===null)throw e('#N/A');H3(a[1]);let[c1,r1,c2,r2]=g(a[1]),col=u(a[2]),ap=true;if(a.length>3)ap=R(a[3]);if(col<1||col>c2-c1+1)throw e(col<1?v0:'#REF!');let i=L(y,[c1,r1,c1,r2],ap?1:0);if(i<0)throw e('#N/A');return v((c1+col-1)*1000+r1+i)}
if(s=='INDEX'){H3(a[0]);let[c1,r1,c2,r2]=g(a[0]),w=c2-c1+1,hh=r2-r1+1,row=u(a[1]),col=1;
if(a.length==2&&hh==1&&w>1){col=row;row=1}else if(a.length==3){if(row<1)throw e(v0);if(row>hh)throw e('#REF!');col=u(a[2])}
if(row<1||col<1||row>hh||col>w)throw e(row<1||col<1?v0:'#REF!');
return v((c1+col-1)*1000+r1+row-1)}
if(s=='MATCH'){let y=d(a[0]);if(y===null)throw e('#N/A');H3(a[1]);let ty=a.length>2?Math.sign(u(a[2])):1;let B=g(a[1]);if(B[3]>B[1]&&B[2]>B[0])throw e('#N/A');let i=L(y,B,ty);if(i<0)throw e('#N/A');return i+1}
if(s=='LEFT'||s=='RIGHT'){let y=d(a[0]),z=T(y),n2=1;if(a.length>1)n2=u(a[1]);if(n2<0)throw e(v0);return s=='LEFT'?z.slice(0,n2):z.slice(-n2||z.length)}
if(s=='LEN'){let y=d(a[0]);return T(y).length}
if(s=='DATE'){let n=a.map(u);if(n[0]<1900||n[0]>9999)throw e(n0);let tm=n[0]*12+n[1]-1,y2=$(tm/12),m2=tm%12+1,z=(Date.UTC(y2,m2-1,n[2])+22091616e5)/864e5;if(!isFinite(z)||z<61||z>2958465)throw e(n0);return z}
if(s=='YEAR'||s=='MONTH'||s=='DAY'){let q=u(a[0]);if(q<61||q>2958465)throw e(n0);let t=new Date((q-25569)*864e5);return s=='YEAR'?t.getUTCFullYear():s=='MONTH'?t.getUTCMonth()+1:t.getUTCDate()}
throw e('#NAME?')}
for(let id of fs.readdirSync(I)){y=[];F=[];Q=[];let o=[];
for(let line of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n').filter(x=>x)){let[ref,s]=line.split('\t');let k=q(ref);
if(s[0]=='='){D=s.slice(1).match(/"((?:""|[^"])*)"|[\w$.]+|<>|<=|>=|[=<>+\-*\/\^&%(),:]/g)||[];C=0;F[k]=X(0);o.push([ref,k])}
else y[k]=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s)}
for(let q of o)if(O(q[1]))Q[q[1]]=1;
let out='';for(let[ref,k]of o){let w;try{w=v(k)}catch(z2){w=z2}out+=ref+'\t'+(w===null?'0':typeof w=='number'?w+'':typeof w=='string'?JSON.stringify(w):typeof w=='boolean'?w?'TRUE':'FALSE':w.e)+'\n'}
fs.mkdirSync(J+'/'+id,{recursive:true});fs.writeFileSync(J+'/'+id+'/values.txt',out)}
