import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',f=Math.floor,D0=Date.UTC(1899,11,30);
const E=e=>({e}),K=v=>v?.e!==undefined,H=x=>Number.isFinite(x)?x:E('#NUM!');
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:K(v)?v:typeof v=='boolean'?(v?1:0):(m=>m?m[2]=='%'?+m[1]/100:+m[1]:E('#VALUE!'))(R.exec(v));
const S=v=>typeof v=='string'?v:v===null?'':K(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:K(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:E('#VALUE!'))(v.toUpperCase());
const Q=(a,b)=>{const x=typeof a=='number'?0:typeof a=='string'?1:2,y=typeof b=='number'?0:typeof b=='string'?1:2;if(x!==y)return x<y?-1:1;if(x===1){const s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0}return a<b?-1:a>b?1:0};
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(src){const t=[];let m;T.lastIndex=0;while(T.lastIndex<src.length&&(m=T.exec(src)))t.push(m);let i=0;const o=v=>t[i]?.[5]===v,b=(n,s)=>()=>{let a=n();while(t[i]&&s.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a},p=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const[a,q]=x[3].replaceAll('$','').split(':'),c=A(a);if(!q)return['g',[c[0],c[1],c[0],c[1]],1];const d=A(q);return['g',[Math.min(c[0],d[0]),Math.min(c[1],d[1]),Math.max(c[0],d[0]),Math.max(c[1],d[1])],0]}if(x[4]){const w=x[4].toUpperCase(),a=[];if(!o('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['e','#NAME?'];for(i++;!o(')');o(',')&&i++)a.push(c());i++;return['f',w,a]}const e=c();i++;return e},u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:p()),y=()=>{let a=u();for(;o('%');i++)a=['p',a];return a},c=b(b(b(b(b(y,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return c()}
function W(text){
const C=new Map(),O2=[];
for(const l of text.split('\n')){if(!l)continue;const[rf,ct]=l.split('\t'),[c,d]=A(rf),x={};if(ct[0]=='='){x.a=P(ct.slice(1));x.f=1;O2.push(rf)}else x.v=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;C.set(d*32+c,x)}
const g=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.y)return E('#CIRC!');if(x.b){x.y=1;return E('#CIRC!')}if(x.v!==undefined)return x.v;x.b=1;const v=V(x.a);x.b=0;return x.v=v===null?0:v};
const G=n=>n[0]=='g'?n[1]:null;
const L=q=>{const o=[];for(let a=q[1];a<=q[3];a++)for(let b=q[0];b<=q[2];b++)o.push(g(b,a));return o};
const M=a=>{const o=[];for(const n of a){const q=G(n);if(q){for(const v of L(q)){if(K(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(V(n));if(K(v))return v;o.push(v)}}return o};
const U=(v,l,t)=>{let z=-1;for(let k=0;k<l.length;k++){const x=l[k];if(typeof x!==typeof v)continue;const o=Q(x,v);if(t===0){if(o===0)return k}else if(t>0?o<=0:o>=0)z=k;else break}return z};
const Z=a=>{const v=N(V(a));return K(v)?v:Math.trunc(v)};
const k=(a,l,h)=>a.length<l||a.length>h?E('#VALUE!'):0;
const s=(a,left)=>{const z=k(a,1,2);if(z)return z;const t=S(V(a[0]));if(K(t))return t;const n=a.length===2?Z(a[1]):1;if(K(n))return n;if(n<0)return E('#VALUE!');return left?t.slice(0,n):n===0?'':t.slice(-n)};
const t=(a,i)=>{const z=k(a,1,1);if(z)return z;let n=N(V(a[0]));if(K(n))return n;n=f(n);if(n<61||n>2958465)return E('#NUM!');const d=new Date(D0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][i]};
const J={
SUM:a=>{const x=M(a);return K(x)?x:H(x.reduce((s,y)=>s+y,0))},
AVERAGE:a=>{const x=M(a);return K(x)?x:x.length?H(x.reduce((s,y)=>s+y,0)/x.length):E('#DIV/0!')},
MIN:a=>{const x=M(a);return K(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=M(a);return K(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=G(x);if(q){for(const v of L(q))if(typeof v=='number')n++}else{const v=V(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&R.test(v))n++}}return n},
IF:a=>{const z=k(a,2,3);if(z)return z;const c=B(V(a[0]));if(K(c))return c;return c?V(a[1]):a.length===3?V(a[2]):false},
VLOOKUP:a=>{const z=k(a,3,4);if(z)return z;const v=V(a[0]);if(K(v))return v;if(v===null)return E('#N/A');const q=G(a[1]);if(!q)return E('#VALUE!');const c=Z(a[2]);if(K(c))return c;const p=a.length===4?B(V(a[3])):true;if(K(p))return p;if(c<1)return E('#VALUE!');if(c>q[2]-q[0]+1)return E('#REF!');const j=U(v,L([q[0],q[1],q[0],q[3]]),p?1:0);if(j<0)return E('#N/A');return g(q[0]+c-1,q[1]+j)},
INDEX:a=>{const z=k(a,2,3);if(z)return z;const q=G(a[0]);if(!q)return E('#VALUE!');let w=Z(a[1]);if(K(w))return w;let c=1;if(a.length===3){c=Z(a[2]);if(K(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=w;w=1}if(w<1||c<1)return E('#VALUE!');if(w>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return g(q[0]+c-1,q[1]+w-1)},
MATCH:a=>{const z=k(a,2,3);if(z)return z;const v=V(a[0]);if(K(v))return v;if(v===null)return E('#N/A');const q=G(a[1]);if(!q)return E('#VALUE!');let t2=1;if(a.length===3){t2=Z(a[2]);if(K(t2))return t2;t2=Math.sign(t2)}if(q[1]!==q[3]&&q[0]!==q[2])return E('#N/A');const j=U(v,L(q),t2);return j<0?E('#N/A'):j+1},
CONCAT:a=>{let s2='';for(const x of a){const q=G(x);for(const v of q?L(q):[V(x)]){const t2=S(v);if(K(t2))return t2;s2+=t2}}return s2},
LEFT:a=>s(a,1),RIGHT:a=>s(a,0),
LEN:a=>{const z=k(a,1,1);if(z)return z;const t2=S(V(a[0]));return K(t2)?t2:t2.length},
DATE:a=>{const z=k(a,3,3);if(z)return z;const p=[];for(const x of a){const v=Z(x);if(K(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const mo=y*12+m-1,yy=f(mo/12),s2=(Date.UTC(yy,mo-yy*12,d)-D0)/864e5;if(s2<61||s2>2958465)return E('#NUM!');return s2},
YEAR:a=>t(a,0),MONTH:a=>t(a,1),DAY:a=>t(a,2)};
const V=n=>{switch(n[0]){case'l':return n[1];case'e':return E(n[1]);case'g':return n[2]?g(n[1][0],n[1][1]):E('#VALUE!');case'n':{const v=V(n[2]);if(n[1]==='+')return v;const x=N(v);return K(x)?x:-x}case'p':{const x=N(V(n[1]));return K(x)?x:x/100}case'f':{const j=J[n[1]];return j?j(n[2]):E('#NAME?')}case'b':return h(n[1],n[2],n[3])}};
const h=(o,A,B)=>{let a=V(A);if(K(a))return a;let b=V(B);if(K(b))return b;if(o==='&')return S(a)+S(b);if('=<>'.includes(o[0])){if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const q=Q(a,b);return o==='='?q===0:o==='<>'?q!==0:o==='<'?q<0:o==='>'?q>0:o==='<='?q<=0:q>=0}const x=N(a);if(K(x))return x;const y=N(b);if(K(y))return y;if(o==='+')return H(x+y);if(o==='-')return H(x-y);if(o==='*')return H(x*y);if(o==='/')return y===0?E('#DIV/0!'):H(x/y);if(x===0&&y===0)return E('#NUM!');if(x===0&&y<0)return E('#DIV/0!');const p=x**y;return Number.isNaN(p)?E('#NUM!'):H(p)};
const m=v=>typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):K(v)?v.e:''+(v||0);
return O2.map(rf=>{const[c,d]=A(rf);return rf+'\t'+m(g(c,d))+'\n'}).join('');
}
for(const i of readdirSync(I).sort()){mkdirSync(O+'/'+i,{recursive:true});writeFileSync(O+'/'+i+'/values.txt',W(readFileSync(I+'/'+i+'/workbook.txt','utf8')))}
