import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[D,V,R,Q,A,U,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
let cells,circ,m,L;
const isE=v=>v&&v.e,fin=x=>isFinite(x)?x:U,tr=v=>isE(v)?v:Math.trunc(v);
const cr=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:V;
const toT=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const toB=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const zt=t=>t=='number'?0:t=='string'?'':false;
const ord=(a,b)=>{if(a===null)a=b===null?0:zt(typeof b);if(b===null)b=zt(typeof a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(s){L=[];const t=[];let m,i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);const op=v=>t[i]&&t[i][5]===v;const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5])){const p=t[i++][5],b=n(),f=a;a=[()=>bn(p,f[0](),b[0]()),0]}return a};const prim=()=>{const x=t[i++];if(x[1])return[()=>+x[1],0];if(x[2])return[()=>x[2].slice(1,-1).replaceAll('""','"'),0];if(x[3]){const[a,b=a]=x[3].replaceAll('$','').split(':').map(cr);const q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];L.push(q);return a===b?[()=>cv(a[0],a[1]),q]:[()=>V,q]}if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const A=[];while(!op(')')){A.push(cmp());if(op(','))i++}i++;const f=FN[w];return[()=>f?f(A):Q,0]}return[()=>w==='TRUE'?true:w==='FALSE'?false:Q,0]}const e=cmp();i++;return e};const un=()=>{if(op('-')||op('+')){const p=t[i++][5],a=un();return[()=>{const v=a[0]();if(p==='+')return v;const x=toN(v);return isE(x)?x:x===0?0:-x},0]}return prim()};const pc=()=>{let a=un();while(op('%')){i++;const f=a;a=[()=>{const x=toN(f[0]());return isE(x)?x:x/100},0]}return a};const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<> < > <= >=');return cmp()}
const cv=(c,r)=>{const x=cells.get(r<<5|c);if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return C;if(x.v===undefined&&(x.v=x.a[0]())===null)x.v=0;return x.v};
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
const ns=A=>{const o=[];for(const a of A){const q=a[1];if(q){for(const v of cs(q)){if(isE(v))return v;if(typeof v=='number')o.push(v)}}else{const v=toN(a[0]());if(isE(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const bn=(o,a,b)=>{if(o==='&'){const s=toT(a),t=toT(b);return isE(s)?s:isE(t)?t:s+t}if('=<>'.includes(o[0])){if(isE(a))return a;if(isE(b))return b;const c=ord(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;return o==='/'?y===0?D:fin(x/y):o==='+'?fin(x+y):o==='-'?fin(x-y):o==='*'?fin(x*y):x===0?y===0?U:y<0?D:0:Number.isNaN(Math.pow(x,y))?U:fin(Math.pow(x,y))};
const bad=(a,l,h)=>a.length<l||a.length>h;
const Z=a=>tr(toN(a[0]()));
const sd=(a,l)=>{if(bad(a,1,2))return V;const t=toT(a[0][0]());if(isE(t))return t;const n=a.length===2?Z(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(a.length!==1)return V;let n=toN(a[0][0]());if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const ag=(a,f)=>{const x=ns(a);return isE(x)?x:f(x)};
const sm=x=>x.reduce((s,y)=>s+y,0);
const FN={__proto__:null,
SUM:a=>ag(a,x=>fin(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):D),
MIN:a=>ag(a,x=>x.reduce((m,y)=>y<m?y:m,x.length?x[0]:0)),
MAX:a=>ag(a,x=>x.reduce((m,y)=>y>m?y:m,x.length?x[0]:0)),
COUNT:a=>{let n=0;for(const x of a){const q=x[1];if(q){for(const v of cs(q))if(typeof v=='number')n++}else{const v=x[0]();if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!isE(toN(v)))n++}}return n},
IF:a=>{if(bad(a,2,3))return V;const c=toB(a[0][0]());if(isE(c))return c;return c?a[1][0]():a.length===3?a[2][0]():false},
VLOOKUP:a=>{if(bad(a,3,4))return V;const v=a[0][0]();if(isE(v))return v;if(v===null)return A;const q=a[1][1];if(!q)return V;const c=Z(a[2]);if(isE(c))return c;const p=a.length<4||toB(a[3][0]());if(isE(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(bad(a,2,3))return V;const q=a[0][1];if(!q)return V;let r=Z(a[1]);if(isE(r))return r;let c=a.length===3?Z(a[2]):1;if(isE(c))return c;if(a.length<3&&q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return cv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(bad(a,2,3))return V;const v=a[0][0]();if(isE(v))return v;if(v===null)return A;const q=a[1][1];if(!q)return V;let t=a.length===3?Z(a[2]):1;if(isE(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=lk(v,cs(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=x[1];for(const v of q?cs(q):[x[0]()]){const t=toT(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!==1)return V;const t=toT(a[0][0]());return isE(t)?t:t.length},
DATE:a=>{if(a.length!==3)return V;const p=a.map(Z),e=p.find(isE);if(e)return e;const y=p[0],M=p[1],d=p[2];if(y<1900||y>9999)return U;const mo=y*12+M-1,yy=Math.floor(mo/12),s=(yy>=0&&yy<100?NaN:Math.floor(Date.UTC(yy,mo-yy*12,1)/864e5)+25569)+d-1;return s>=61&&s<=2958465?s:U},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
const fm=v=>isE(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v+'';
function wb(t){cells=new Map();const ord=[];
for(const line of t.split('\n')){if(!line)continue;const p=line.split('\t'),ref=p[0],s=p[1];const[c,r]=cr(ref),x={c,r,ref};if(s[0]==='='){x.a=parse(s.slice(1));x.d=L;ord.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells.set(r<<5|c,x)}
const fs=[...cells.values()].filter(x=>x.a);
const cyc=(f,r=f,s=new Set([f]))=>{for(const q of f.d)for(const g of fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3]&&(g===r||!s.has(g)&&(s.add(g),cyc(g,r,s))))return 1;return 0};
circ=new Set();
for(const f of fs)if(cyc(f))circ.add(f);
return ord.map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I).sort()){const o=O+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
