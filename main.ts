import{mkdirSync as ms,readdirSync as rd,readFileSync as fr,writeFileSync as fw}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const T=c=>{throw{e:c}};
const F='#VALUE!',N='#NUM!',D='#DIV/0!',R='#REF!',A='#N/A',M='#NAME?',C='#CIRC!';
const fin=x=>isFinite(x)?x:T(N);
const wh=v=>Math.trunc(v);
const tn=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?v?1:0:(m=>m?m[2]?Number(m[1])/100:Number(m[1]):T(F))(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v));
const nt=n=>''+Number(n.toPrecision(15));
const tt=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':nt(v);
const tb=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'||u=='FALSE'?u=='TRUE':T(F))(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,o)=>v===null?(typeof o=='number'?0:typeof o=='string'?'':false):v;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;a=x==1?a.toLowerCase():+a;b=x==1?b.toLowerCase():+b;return a<b?-1:a>b?1:0;};
const bad=()=>{throw new Error('!')};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const G=[v=>+v,v=>v.slice(1,-1).replace(/""/g,'"'),v=>v.replace(/\$/g,''),v=>v.toUpperCase(),v=>v];
const tok=s=>{s=s.trim();const o=[];let a=0;while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);if(!m)bad();a=TR.lastIndex;let k=0;while(m[++k]===undefined);o.push([k-1,G[k-1](m[k])]);}return o;};
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let NS;
const U=(o,g)=>()=>o=='%'?tn(g())/100:o=='+'?g():-tn(g());
const B=(o,l,r)=>()=>bn(o,l(),r());
const parse=s=>{
 const t=tok(s);let i=0;NS=[];
 const is=v=>t[i]?.[0]==4&&t[i][1]==v;
 const pr=()=>{
  const x=t[i++];
  if(x===undefined)bad();
  if(x[0]<2)return()=>x[1];
  if(x[0]==2){const p=x[1].split(':'),a=co(p[0]),b=p[1]?co(p[1]):a,n=[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],f=p[1]?()=>T(F):()=>cv(a[0],a[1]);f.q=n;NS.push(n);return f;}
  if(x[0]==3){
   if(is('(')){i++;const g=[];if(!is(')'))for(;;){g.push(pp(1));if(!is(','))break;i++;}is(')')||bad(),i++;return()=>(FN[x[1]]||(()=>T(M)))(g);}
   if(x[1]=='TRUE'||x[1]=='FALSE')return()=>x[1]=='TRUE';
   return()=>T(M);
  }
  if(x[1]=='('){const e=pp(1);is(')')||bad(),i++;return e;}
  bad();
 };
 const pc=()=>{let a;if(is('-')||is('+')){const o=t[i++][1];a=U(o,pc());}else a=pr();while(is('%')){i++;a=U('%',a);}return a;};
 const pp=m=>{let a=pc();while(t[i]?.[0]==4){const o=t[i][1],p=o.length>1?1:[1,1,1,2,3,3,4,4,5]['=<>&+-*/^'.indexOf(o)]||0;if(p<m)break;i++;a=B(o,a,pp(p+1));}return a;};
 const y=pp(1);
 if(t[i])bad();
 return y;
};
const DS=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;
const DD=n=>new Date((n-25569)*864e5);
let AT;
const cst=c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
const cv=(c,r,s)=>{
 const x=AT.get(r*32+c);
 if(!x)return null;
 if(!x[3])return x[5];
 if(x[8]){if(s)return null;T(C);}
 if(x[5]==null){try{x[5]=x[4]()??0;}catch(e){x[5]=e;}}
 const v=x[5];
 if(v&&v.e){if(s)return null;throw v;}
 return v;
};
const build=text=>{
 AT=new Map();const fs=[];
 for(const ln of text.split('\n').filter(Boolean)){
  const p=ln.indexOf('\t'),rf=ln.slice(0,p),ct=ln.slice(p+1);
  const x=[rf,rf.charCodeAt(0)-64,+rf.slice(1),ct[0]=='='];
  if(x[3]){x[4]=parse(ct.slice(1));x[6]=NS;fs.push(x);}else x[5]=cst(ct);
  AT.set(x[2]*32+x[1],x);
 }
 for(const f of fs){
  const o=new Set();
  for(const n of f[6])for(const g of fs)if(g[1]>=n[1]&&g[1]<=n[3]&&g[2]>=n[2]&&g[2]<=n[4])o.add(g);
  f[7]=o;
 }
 for(const f of fs){
  const s=[f],q=[f];
  while(q.length){const x=q.pop();for(const y of x[7])if(y===f)f[8]=1;else if(!s.includes(y)){s.push(y);q.push(y);}}
 }
 return fs;
};
const bn=(op,a,b)=>{
 if(op=='&')return tt(a)+tt(b);
 if('=<>'.includes(op[0])){const o=ord(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
 const x=tn(a),y=tn(b);
 if(op!=='^')return fin({'+':()=>x+y,'-':()=>x-y,'*':()=>x*y,'/':()=>y===0?T(D):x/y}[op]());
 if(x===0&&y===0)T(N);
 if(x===0&&y<0)T(D);
 const p=x**y;
 return isNaN(p)?T(N):fin(p);
};
const cc=(q,s)=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(s?cv(c,r,1):cv(c,r));return o;};
const nums=a=>{const o=[];for(const g of a){const q=g.q;if(q)o.push(...cc(q).filter(v=>typeof v=='number'));else o.push(tn(g()));}return o;};
const lk=(v,ls,t)=>{let f=-1,k=-1;for(const x of ls){k++;if(x===null||rk(x)!==rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const ck=(a,l,h)=>{if(a.length<l||a.length>h)T(F);};
const ag=(a,k)=>{const x=nums(a);if(k<2){const s=x.reduce((p,q)=>p+q,0);return k==0?fin(s):x.length?fin(s/x.length):T(D);}return x.length?Math[k==2?'min':'max'](...x):0;};
const vg=g=>{const v=g();return v===null?T(A):v;};
const FN={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const g of a){const q=g.q;if(q){n+=cc(q,1).filter(v=>typeof v=='number').length;continue;}let v;try{v=g()}catch(e){v=null}if(typeof v=='number')n++;else if(v!==null)try{tn(v);n++}catch(e){}}return n;},
IF:a=>{ck(a,2,3);if(tb(a[0]()))return a[1]();return a[2]?a[2]():false;},
VLOOKUP:a=>{ck(a,3,4);const v=vg(a[0]),q=a[1].q;if(!q)T(F);const c=wh(tn(a[2]())),p=a.length===4?tb(a[3]()):true;if(c<1)T(F);if(c>q[3]-q[1]+1)T(R);const k=lk(v,cc([2,q[1],q[2],q[1],q[4]],1),p?1:0);if(k<0)T(A);return cv(q[1]+c-1,q[2]+k);},
INDEX:a=>{ck(a,2,3);const q=a[0].q;if(!q)T(F);let r=wh(tn(a[1]())),c=1;if(a.length===3)c=wh(tn(a[2]()));else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)T(F);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)T(R);return cv(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{ck(a,2,3);const v=vg(a[0]),q=a[1].q;if(!q)T(F);let t=1;if(a.length===3)t=Math.sign(wh(tn(a[2]())));if(q[2]!==q[4]&&q[1]!==q[3])T(A);const k=lk(v,cc(q,1),t);return k<0?T(A):k+1;},
CONCAT:a=>{let s='';for(const g of a){const q=g.q;s+=q?cc(q).map(tt).join(''):tt(g());}return s;},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{ck(a,1,1);return tt(a[0]()).length;},
DATE:a=>{ck(a,3,3);const p=a.map(g=>wh(tn(g())));const y=p[0];if(y<1900||y>9999)T(N);const s=DS(y,p[1],p[2]);if(!(s>=61&&s<=2958465))T(N);return s;},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const side=(a,l)=>{ck(a,1,2);const t=tt(a[0]()),n=a.length===2?wh(tn(a[1]())):1;if(n<0)T(F);return l?t.slice(0,n):n===0?'':t.slice(-n);};
const part=(a,k)=>{ck(a,1,1);let n=Math.floor(tn(a[0]()));if(!(n>=61&&n<=2958465))T(N);const d=DD(n);return d[['getUTCFullYear','getUTCMonth','getUTCDate'][k]]()+(k==1);};
for(const id of rd(I)){
 const fs=build(fr(I+'/'+id+'/workbook.txt','utf8'));
 let o='';
 for(const f of fs){try{const v=cv(f[1],f[2]);o+=f[0]+'\t'+(typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v))+'\n';}catch(e){o+=f[0]+'\t'+e.e+'\n';}}
 ms(O+'/'+id,{recursive:true});
 fw(O+'/'+id+'/values.txt',o);
}
