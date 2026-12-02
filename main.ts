import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',J=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},A={e:'#N/A'},U={e:'#NUM!'},R={e:'#REF!'},M={e:'#NAME?'},C={e:'#CIRC!'},X=v=>v&&typeof v=='object'&&typeof v.e=='string',Q=x=>Number.isFinite(x)?x:U,Z=Date.UTC(1899,11,30);
const T=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:X(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:V)(T.exec(v));
const S=v=>typeof v=='string'?v:v==null?'':X(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':String(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:X(v)?v:v==null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:V;
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O=(a,b)=>{a=a??(typeof b=='number'?0:typeof b=='string'?'':false);b=b??(typeof a=='number'?0:typeof a=='string'?'':false);const r=K(a),s=K(b);if(r!=s)return r<s?-1:1;if(r==1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}const x=Number(a),y=Number(b);return x<y?-1:x>y?1:0};
const W=v=>X(v)?v:Math.trunc(v);
const G=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const p=s=>{const t=[...s.matchAll(G)];let i=0;const o=v=>t[i]?.[5]==v,bin=(n,a)=>()=>{let x=n();while(a.includes(t[i]?.[5]))x={k:'b',o:t[i++][5],a:x,b:n()};return x},q=()=>{const u=t[i++];if(u[1])return{k:'l',v:+u[1]};if(u[2])return{k:'l',v:u[2].slice(1,-1).replaceAll('""','"')};if(u[3]){const e=u[3].replaceAll('$','').split(':'),a=e[0],b=e[1]||a,A=a.charCodeAt(0)-64,B=b.charCodeAt(0)-64,r=+a.slice(1),c=+b.slice(1);return{k:'g',c1:Math.min(A,B),r1:Math.min(r,c),c2:Math.max(A,B),r2:Math.max(r,c)}}if(u[4]){const w=u[4].toUpperCase();if(o('(')){i++;const a=[];for(;;){if(o(')'))break;a.push(z());if(!o(','))break;i++}i++;return{k:'f',n:w,a}}if(w=='TRUE'||w=='FALSE')return{k:'l',v:w=='TRUE'};return{k:'m',v:w}}const e=z();i++;return e},n=()=>o('-')||o('+')?{k:'u',o:t[i++][5],a:n()}:q(),e=()=>{let a=n();while(o('%')){i++;a={k:'p',a}}return a},L=['^','*/','+-','&','<>=<><=>='];let z=e;for(const a of L)z=bin(z,a);return z()};
function w(x){
const a=new Map(),o=[];
for(const L of x.split('\n')){
if(!L)continue;
const[y,s]=L.split('\t'),c={ref:y,c:y.charCodeAt(0)-64,r:+y.slice(1)};
if(s[0]=='='){c.ast=p(s.slice(1));o.push(c)}
else c.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
a.set(c.r*32+c.c,c);
}
const s=[...a.values()].filter(c=>c.ast),P=(n,u)=>{
if(n.k=='g'){for(const f of s)if(f.c>=n.c1&&f.c<=n.c2&&f.r>=n.r1&&f.r<=n.r2)u.add(f)}
else if(n.k=='f')for(const t of n.a)P(t,u);
else if(n.a){P(n.a,u);n.b&&P(n.b,u)}
},g=new Map();
for(const c of s){const u=new Set();P(c.ast,u);g.set(c,u)}
const h=new Set();
let nn=0;const st=[];
const L=v=>{
v.l=v.i=nn++;st.push(v);v.o=1;
for(const k of g.get(v)){
if(k.i==null){L(k);v.l=Math.min(v.l,k.l)}
else if(k.o)v.l=Math.min(v.l,k.i);
}
if(v.l==v.i){
const q=[];let k;
do{k=st.pop();k.o=0;q.push(k)}while(k!=v);
if(q.length>1||g.get(v).has(v))for(const t of q)h.add(t);
}
};
for(const c of s)if(c.i==null)L(c);
const v=(c,r)=>{
const x=a.get(r*32+c);
if(!x)return null;
if(!x.ast)return x.v;
if(h.has(x))return C;
if(x.v==null)x.v=j(x.ast)??0;
return x.v;
},r=n=>n.k=='g'?n:null;
const l=q=>{const o=[];for(let r=q.r1,c;r<=q.r2;r++)for(c=q.c1;c<=q.c2;c++)o.push(v(c,r));return o};
const m=a=>{const o=[];for(const n of a){const q=r(n);for(const t of q?l(q):[j(n)]){const e=q?t:N(t);if(X(e))return e;typeof e=='number'&&o.push(e)}}return o};
const k=(t,a,e)=>{let n=-1;for(let i=0;i<a.length;i++){const o=a[i];if(o==null||X(o)||K(o)!=K(t))continue;const s=O(o,t);if(e==0){if(!s)return i}else if(e==1?s<=0:s>=0)n=i;else break}return n};
const z=(a,l,h)=>a.length<l||a.length>h;
const e=(a,n)=>{
if(z(a,1,2))return V;
const t=S(j(a[0]));
if(X(t))return t;
const o=a[1]?W(N(j(a[1]))):1;
if(X(o))return o;
if(o<0)return V;
return n?t.slice(0,o):o==0?'':t.slice(-o);
},u=(a,k)=>{
if(z(a,1,1))return V;
let n=N(j(a[0]));
if(X(n))return n;
if((n=Math.floor(n))<61||n>2958465)return U;
const t=new Date(Z+n*864e5);
return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];
};
const Y=(a,h)=>{const t=m(a);if(X(t))return t;let n=t.length?t[0]:0;for(const e of t)if(h?e>n:e<n)n=e;return n};
const F={
SUM:a=>{const t=m(a);if(X(t))return t;return Q(t.reduce((a,b)=>a+b,0))},
AVERAGE:a=>{const t=m(a);if(X(t))return t;if(!t.length)return D;return Q(t.reduce((a,b)=>a+b,0)/t.length)},
MIN:a=>Y(a,0),
MAX:a=>Y(a,1),
COUNT:a=>{let n=0;for(const t of a){const o=r(t),e=o?l(o):[j(t)];for(const s of e)typeof s=='number'?n++:!o&&(typeof s=='boolean'||typeof s=='string'&&!X(N(s)))&&n++}return n},
IF:a=>{
if(z(a,2,3))return V;
const t=B(j(a[0]));
if(X(t))return t;
return t?j(a[1]):a[2]?j(a[2]):false},
VLOOKUP:a=>{
if(z(a,3,4))return V;
const t=j(a[0]);
if(X(t))return t;
if(t==null)return A;
const o=r(a[1]);
if(!o)return V;
const n=W(N(j(a[2])));
if(X(n))return n;
const s=a[3]?B(j(a[3])):true;
if(X(s))return s;
if(n<1)return V;
if(n>o.c2-o.c1+1)return R;
const i=k(t,l({...o,c2:o.c1}),s?1:0);
if(i<0)return A;
return v(o.c1+n-1,o.r1+i)},
INDEX:a=>{
if(z(a,2,3))return V;
const o=r(a[0]);
if(!o)return V;
let n=W(N(j(a[1])));
if(X(n))return n;
let s=1;
if(a[2]){s=W(N(j(a[2])));if(X(s))return s}
else if(o.r1==o.r2&&o.c2>o.c1){s=n;n=1}
if(n<1||s<1)return V;
if(n>o.r2-o.r1+1||s>o.c2-o.c1+1)return R;
return v(o.c1+s-1,o.r1+n-1)},
MATCH:a=>{
if(z(a,2,3))return V;
const t=j(a[0]);
if(X(t))return t;
if(t==null)return A;
const o=r(a[1]);
if(!o)return V;
let n=1;
if(a[2]){n=W(N(j(a[2])));if(X(n))return n;n=Math.sign(n)}
if(o.r1!=o.r2&&o.c1!=o.c2)return A;
const i=k(t,l(o),n);
return i<0?A:i+1},
CONCAT:a=>{let s='';for(const t of a){const o=r(t);for(const e of o?l(o):[j(t)]){const n=S(e);if(X(n))return n;s+=n}}return s},
LEFT:a=>e(a,true),
RIGHT:a=>e(a,false),
LEN:a=>{
if(z(a,1,1))return V;
const t=S(j(a[0]));
return X(t)?t:t.length},
DATE:a=>{
if(z(a,3,3))return V;
const n=[];
for(const t of a){const e=W(N(j(t)));if(X(e))return e;n.push(e)}
const[y,m,d]=n;
if(y<1900||y>9999)return U;
const s=(Date.UTC(y,m-1,d)-Z)/864e5;
if(!(s>=61&&s<=2958465))return U;
return s},
YEAR:a=>u(a,0),
MONTH:a=>u(a,1),
DAY:a=>u(a,2),
};
function j(n){
switch(n.k){
case 'l':return n.v;
case 'g':return n.c1-n.c2||n.r1-n.r2?V:v(n.c1,n.r1);
case 'm':return M;
case 'u':{const t=j(n.a);if(n.o=='+')return t;const e=N(t);return X(e)?e:-e}
case 'p':{const t=N(j(n.a));return X(t)?t:t/100}
case 'f':{const t=F[n.n];return t?t(n.a):M}
case 'b':return b(n.o,j(n.a),j(n.b));
}
}
function b(o,a,c){
if(o=='&'){
const t=S(a);if(X(t))return t;
const e=S(c);return X(e)?e:t+e;
}
if('<>=<><=>='.includes(o)){
if(X(a))return a;
if(X(c))return c;
const t=O(a,c);
return{'=':t==0,'<>':t!=0,'<':t<0,'>':t>0,'<=':t<=0,'>=':t>=0}[o];
}
const t=N(a);if(X(t))return t;
const e=N(c);if(X(e))return e;
if(o!='^')return o=='/'?e==0?D:Q(t/e):Q(o=='+'?t+e:o=='-'?t-e:t*e);
if(t==0&&e<=0)return e==0?U:D;
const n=Math.pow(t,e);
return n!=n?U:Q(n);
}
const y=t=>X(t)?t.e:typeof t=='boolean'?t?'TRUE':'FALSE':typeof t=='string'?JSON.stringify(t):String(t||0);
return o.map(t=>t.ref+'\t'+y(v(t.c,t.r))+'\n').join('');
}
for(const t of fs.readdirSync(I).sort())fs.mkdirSync(J+'/'+t,{recursive:true}),fs.writeFileSync(J+'/'+t+'/values.txt',w(fs.readFileSync(I+'/'+t+'/workbook.txt','utf8')));
