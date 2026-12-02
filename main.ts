import{readFileSync as R,writeFileSync as W,mkdirSync as D,readdirSync as Q}from"node:fs"
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env
const V1="#VALUE!",NA="#N/A",RF="#REF!",NM="#NUM!",DV="#DIV/0!",CI="#CIRC!",NP="#NAME?"
const Yn=v=>typeof v=="number",T=c=>{throw c},M=Math
const N=v=>{if(v===null)return 0;if(Yn(v))return v;if(typeof v=="boolean")return v?1:0;const t=v.trim();if(!/^[+-]?[\d.]+(e[+-]?\d+)?%?$/i.test(t))throw V1;const x=Number(t.split("%")[0]);if(x!==x)throw V1;return t.at(-1)==="%"?x/100:x}
const S=v=>v===null?"":typeof v=="string"?v:v===true?"TRUE":v===false?"FALSE":""+ +v.toPrecision(15)
const B=v=>v===null?!1:typeof v=="boolean"?v:Yn(v)?v!==0:(v=v.toLowerCase())==="true"?!0:v==="false"?!1:T(V1)
const F=v=>v===null?"0":Yn(v)?""+v:v===true?"TRUE":v===false?"FALSE":v.e||JSON.stringify(v)
const K=s=>s.match(/\d+(\.\d+)?|"(""|[^"])*"|\$?[A-Za-z]\$?\d+|[A-Za-z]+|<>|<=|>=|[()&,:\-+*/^%<>=]/g).map(w=>w[0]==='"'?["s",w.slice(1,-1).replace(/""/g,'"')]:/^\d/.test(w)?["n",+w]:(w==="TRUE"||w==="FALSE")?["b",w==="TRUE"]:/^\$?[A-Za-z]\$?\d+$/.test(w)?["r",w.toUpperCase().charCodeAt(w[0]==="$"?1:0)-65,+w.replace(/\D/g,"")]:/^[A-Za-z]/.test(w)?["w",w.toUpperCase()]:w)
const P=s=>{const T=K(s);let p=0
const e=b=>{let t=T[p++],l;if(!t)throw 0
if(t==="+")l=e(6)
else if(t==="-")l=["o","-",["n",0],e(6)]
else if(t==="("){l=e(0);if(T[p++]!==")")throw 0}
else if("nsb".includes(t[0]))l=[t[0],t[1]]
else if(t[0]==="r"){if(T[p]===":"){p++;const w=T[p++];if(!w||w[0]!=="r")throw 0;l=["g",M.min(t[1],w[1]),M.min(t[2],w[2]),M.max(t[1],w[1]),M.max(t[2],w[2])]}else l=["f",t[1],t[2]]}
else if(t[0]==="w"){if(T[p]==="("){p++;const a=[];for(;T[p]!==")";){a.push(e(0));if(T[p]!==",")break;p++}if(T[p++]!==")")throw 0;l=["c",t[1],a]}else l=["w"]}
else throw 0
for(;;){const o=T[p];if(Array.isArray(o))break;const q=/^[=<>]+$/.test(o)?1:o==="&"?2:"+-".includes(o)?3:"*/".includes(o)?4:o==="^"?5:o==="%"?6:0;if(!q||q<=b)break;p++;if(o==="%"){l=["o","/",l,["n",100]];continue}l=["o",o,l,e(q)]}return l}
const a=e(0);if(p<T.length)throw 0;return a}
let CE,MO,VS;
const G=(c,r)=>{const k=c+","+r,cl=CE.get(k);if(!cl)return null;if(cl.a){if(MO.has(k))return MO.get(k);if(VS.has(k))throw CI;VS.add(k);try{const v=V(cl.a);MO.set(k,v);return v}finally{VS.delete(k)}}return cl.v};
const RC=(n,sk)=>{const o=[];const ps=(c,r)=>{try{o.push(G(c,r))}catch(q){if(!sk)throw q}};const[r1,c1,r2,c2]=BN(n);for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)ps(c,r);return o}
const CC=(a,b)=>{const R=v=>Yn(v)?0:typeof v=="string"?1:2;if(a===null)a=[0,"",false][R(b)];if(b===null)b=[0,"",false][R(a)];const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===0)return a<b?-1:a>b?1:0;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a===b?0:a?1:-1}
const AR=(o,a,b)=>{a=N(a);b=N(b);let r=o==="+"?a+b:o==="-"?a-b:o==="*"?a*b:o==="/"?b===0?T(DV):a/b:a===0&&b===0?T(NM):a===0&&b<0?T(DV):M.pow(a,b);if(!isFinite(r))throw NM;return r}
const V=n=>{const k=n[0];if("nsb".includes(k))return n[1];if(k==="w")throw NP;if(k==="f")return G(n[1],n[2]);if(k==="g")throw V1;if(k==="c")return C(n);const a=V(n[2]),b=V(n[3]),o=n[1];if(o==="&")return S(a)+S(b);const c=CC(a,b);return o==="="?c===0:o==="<>"?c!==0:o==="<"?c<0:o===">"?c>0:o==="<="?c<=0:o===">="?c>=0:AR(o,a,b)}
const IA=v=>M.trunc(N(v))
const BN=t=>t[0]==="f"?[t[2],t[1],t[2],t[1]]:[t[2],t[1],t[4],t[3]]
const AV=(a,sk,rw)=>{const o=[];for(const x of a){try{const rf="fg".includes(x[0]),vs=rf?RC(x,sk):[V(x)];for(const v of vs)o.push(rf||rw?v:v===null?null:N(v))}catch(q){if(sk)continue;throw q}}return o}
const LK=a=>{const v=V(a[0]);if(v===null)throw NA;const t=a[1];if(!"fg".includes(t[0]))throw V1;return[v,t]}
const B0=Date.UTC(1899,11,30)
const CK=s=>!(s>=61&&s<=2958465)?T(NM):s
const IX=(t,r,c)=>{const[r1,c1,r2,c2]=BN(t);if(r<1||c<1)throw V1;if(r+r1>r2+1||c+c1>c2+1)throw RF;return G(c1+c-1,r1+r-1)}
const MH=(v,t,ty)=>{if(t[0]==="g"&&t[4]>t[2]&&t[3]>t[1])throw NA;const l=RC(t,1),sk=c=>c===null||typeof c!==typeof v;let b=-1;for(let i=0;i<l.length;i++){if(sk(l[i]))continue;const k=CC(l[i],v);if(ty===0){if(!k)return i+1}else if(ty===1?k<=0:k>=0)b=i;else break}if(b<0)throw NA;return b+1}
const C=n=>{const a=n[2],nm=n[1];
if("SUM AVERAGE MIN MAX".includes(nm)){if(!a.length)throw V1;const s=AV(a).filter(Yn);if(nm==="SUM"||nm==="AVERAGE"){const t=s.reduce((x,v)=>x+v,0);if(!isFinite(t))throw NM;if(nm==="SUM")return t;if(!s.length)throw DV;return t/s.length}if(!s.length)return 0;return s.reduce((m,v)=>M[nm==="MIN"?"min":"max"](m,v))}
if(nm==="COUNT"){if(!a.length)throw V1;return AV(a,1).filter(Yn).length}
if(nm==="IF"){if(a.length<2||a.length>3)throw V1;return B(V(a[0]))?V(a[1]):a.length>2?V(a[2]):!1}
if(nm==="VLOOKUP"){if(a.length<3||a.length>4)throw V1;const q=LK(a),ci=IA(V(a[2])),ap=a.length>3?B(V(a[3])):!0;if(ci<1)throw V1;const b=BN(q[1]);if(ci>b[3]-b[1]+1)throw RF;return IX(q[1],MH(q[0],["g",b[1],b[0],b[1],b[2]],ap?1:0),ci)}
if(nm==="INDEX"){if(a.length<2||a.length>3)throw V1;const t=a[0];if(!"fg".includes(t[0]))throw V1;const k1=IA(V(a[1]));let r=k1,c=1;if(a.length===2){const b=BN(t);if(b[2]===b[0]&&b[3]>b[1])c=k1}else c=IA(V(a[2]));return IX(t,r,c)}
if(nm==="MATCH"){if(a.length<2||a.length>3)throw V1;const q=LK(a),k=a.length>2?IA(V(a[2])):1,ty=k===0?0:k>0?1:-1;return MH(q[0],q[1],ty);}
if(nm==="CONCAT"){if(!a.length)throw V1;return AV(a,0,1).map(S).join("");}
if("LEFT RIGHT LEN".includes(nm)){if(a.length<1||a.length>(nm==="LEN"?1:2))throw V1;const s=S(V(a[0]));if(nm==="LEN")return s.length;const k=a.length>1?IA(V(a[1])):1;if(k<0)throw V1;return nm==="LEFT"?s.slice(0,k):s.slice(s.length-k)}
if(nm==="DATE"){if(a.length!==3)throw V1;const[y,m,d]=a.map(x=>IA(V(x)));if(y<1900||y>9999)throw NM;return CK((Date.UTC(y,m-1,d)-B0)/864e5)}
if("YEAR MONTH DAY".includes(nm)){if(a.length!==1)throw V1;const s=CK(M.floor(N(V(a[0]))));const d=new Date(B0+s*864e5);return nm==="YEAR"?d.getUTCFullYear():nm==="MONTH"?d.getUTCMonth()+1:d.getUTCDate()}
throw NP;};
const RN=(id,txt)=>{CE=new Map();VS=new Set();const od=[];for(const ln of txt.split(/\r?\n/)){if(!ln)continue;const[ref,ct]=ln.split("\t"),k=(ref.charCodeAt(0)-65)+","+ +ref.slice(1);let cl;if(ct[0]==="="){try{cl={a:P(ct.slice(1))}}catch{cl={a:["w"]}}}else if(ct[0]==="'")cl={v:ct.slice(1)};else if(ct==="TRUE"||ct==="FALSE")cl={v:ct==="TRUE"};else if(/^-?\d+(\.\d+)?$/.test(ct))cl={v:+ct};else cl={v:ct};CE.set(k,cl);if(ct[0]==="=")od.push([ref,cl.a]);}MO=new Map();const ls=[];for(const[ref,a]of od){let v;try{v=V(a)}catch(z){v={e:z}}ls.push(ref+"\t"+F(v))}D(O+"/"+id,{recursive:!0});W(O+"/"+id+"/values.txt",ls.join("\n")+"\n")}
for(const id of Q(I)){let t;try{t=R(I+"/"+id+"/workbook.txt","utf8")}catch{continue}RN(id,t)}
