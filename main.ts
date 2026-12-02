import{readFileSync as R,writeFileSync as W,mkdirSync as D,readdirSync as Q}from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";
const V1="#VALUE!",NA="#N/A",RF="#REF!",NM="#NUM!",DV="#DIV/0!",CI="#CIRC!",NP="#NAME?";
const Yn=v=>typeof v=="number",T=c=>{throw c};
const N=v=>{if(v===null)return 0;if(Yn(v))return v;if(typeof v=="boolean")return v?1:0;const t=v.trim();if(!/^[+-]?[\d.]+(e[+-]?\d+)?%?$/i.test(t))throw V1;const x=Number(t.replace("%",""));if(x!==x)throw V1;return t.endsWith("%")?x/100:x;};
const S=v=>v===null?"":typeof v=="string"?v:v===true?"TRUE":v===false?"FALSE":""+ +v.toPrecision(15);
const B=v=>v===null?false:typeof v=="boolean"?v:Yn(v)?v!==0:(v=v.toLowerCase())==="true"?true:v==="false"?false:T(V1);
const F=v=>v===null?"0":Yn(v)?String(v):v===true?"TRUE":v===false?"FALSE":v.e||JSON.stringify(v);
const K=s=>s.match(/\d+(\.\d+)?|"(""|[^"])*"|\$?[A-Za-z]\$?\d+|[A-Za-z]+|<>|<=|>=|[()&,:\-+*/^%<>=]/g).map(w=>w[0]==='"'?["s",w.slice(1,-1).replace(/""/g,'"')]:/^\d/.test(w)?["n",+w]:w==="TRUE"?["b",true]:w==="FALSE"?["b",false]:/^\$?[A-Za-z]\$?\d+$/.test(w)?["r",w.replace(/\$/g,"").toUpperCase().charCodeAt(0)-65,+w.replace(/\D/g,"")]:/^[A-Za-z]/.test(w)?["w",w.toUpperCase()]:w);
const BP={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5,"%":6};
const P=s=>{const T=K(s);let p=0;const pk=()=>T[p],nx=()=>T[p++];
const e=b=>{let t=nx(),l;if(!t)throw 0;
if(t==="+")l=e(6);
else if(t==="-")l=["o","-",["n",0],e(6)];
else if(t==="("){l=e(0);if(nx()!==")")throw 0;}
else if(t[0]==="n"||t[0]==="s"||t[0]==="b")l=[t[0],t[1]];
else if(t[0]==="r"){if(pk()===":"){nx();const w=nx();if(!w||w[0]!=="r")throw 0;l=["g",Math.min(t[1],w[1]),Math.min(t[2],w[2]),Math.max(t[1],w[1]),Math.max(t[2],w[2])];}else l=["f",t[1],t[2]];}
else if(t[0]==="w"){if(pk()==="("){nx();const a=[];for(;pk()!==")";){a.push(e(0));if(pk()!==",")break;nx();}if(nx()!==")")throw 0;l=["c",t[1],a];}else l=["w"];}
else throw 0;
for(;;){const o=pk();if(typeof o!=="string")break;const q=BP[o];if(q===undefined||q<=b)break;nx();if(o==="%"){l=["o","/",l,["n",100]];continue;}l=["o",o,l,e(q)];}return l;};
const a=e(0);if(p<T.length)throw 0;return a;};
let CE,MO;
const G=(c,r)=>{const k=c+","+r,cl=CE.get(k);if(!cl)return null;if(cl.a){if(MO.has(k))return MO.get(k);if(cl.y)throw CI;const v=V(cl.a);MO.set(k,v);return v;}return cl.v;};
const RC=(n,sk)=>{const o=[];const ps=(c,r)=>{try{o.push(G(c,r));}catch(q){if(!sk)throw q;}};if(n[0]==="f"){ps(n[1],n[2]);return o;}for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)ps(c,r);return o;};
const CC=(a,b)=>{const R=v=>Yn(v)?0:typeof v=="string"?1:2;if(a===null)a=R(b)===0?0:R(b)===1?"":false;if(b===null)b=R(a)===0?0:R(a)===1?"":false;const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===0)return a<b?-1:a>b?1:0;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a===b?0:a?1:-1;};
const AR=(o,a,b)=>{a=N(a);b=N(b);let r;if(o==="+")r=a+b;else if(o==="-")r=a-b;else if(o==="*")r=a*b;else if(o==="/"){if(b===0)throw DV;r=a/b;}else{if(a===0&&b===0)throw NM;if(a===0&&b<0)throw DV;r=Math.pow(a,b);if(Number.isNaN(r))throw NM;}if(!Number.isFinite(r))throw NM;return r;};
const V=n=>{const k=n[0];if("nsb".includes(k))return n[1];if(k==="w")throw NP;if(k==="f")return G(n[1],n[2]);if(k==="g")throw V1;if(k==="c")return C(n);const a=V(n[2]),b=V(n[3]);if(n[1]==="&")return S(a)+S(b);const i=["=","<>","<",">","<=",">="].indexOf(n[1]);if(i>=0){const c=CC(a,b);return[c===0,c!==0,c<0,c>0,c<=0,c>=0][i];}return AR(n[1],a,b);};
const LU=(v,l,ty)=>{const sk=c=>c===null||typeof c!==typeof v;if(ty===0){for(let i=0;i<l.length;i++)if(!sk(l[i])&&CC(l[i],v)===0)return i;return -1;}let b=-1;for(let i=0;i<l.length;i++){if(sk(l[i]))continue;const k=CC(l[i],v),ok=ty===1?k<=0:k>=0;if(ok)b=i;else break;}return b;};
const IA=v=>Math.trunc(N(v));
const BN=t=>[t[2],t[1],t[0]==="f"?t[2]:t[4],t[0]==="f"?t[1]:t[3]];
const AV=(a,sk,rw)=>{const o=[];for(const x of a){try{const rf=x[0]==="f"||x[0]==="g",vs=rf?RC(x,sk):[V(x)];for(const v of vs){if(rf||rw){o.push(v);continue;}o.push(v===null?null:N(v));}}catch(q){if(sk)continue;throw q;}}return o;};
const LK=a=>{const v=V(a[0]);if(v===null)throw NA;const t=a[1];if(t[0]!=="f"&&t[0]!=="g")throw V1;return[v,t];};
const B0=Date.UTC(1899,11,30);
const CK=s=>s<61||s>2958465||s!==s?T(NM):s;
const IX=(t,r,c)=>{const[r1,c1,r2,c2]=BN(t),h=r2-r1+1,w=c2-c1+1;if(r<1||c<1)throw V1;if(r>h||c>w)throw RF;return G(c1+c-1,r1+r-1);};
const MH=(v,t,ty)=>{const[r1,c1,r2,c2]=BN(t);if(r2-r1+1>1&&c2-c1+1>1)throw NA;const ix=LU(v,RC(t,1),ty);if(ix<0)throw NA;return ix+1;};
const C=n=>{const a=n[2],nm=n[1];
if("SUM AVERAGE MIN MAX".includes(nm)){if(!a.length)throw V1;const s=AV(a).filter(v=>Yn(v));if(nm==="SUM"||nm==="AVERAGE"){const t=s.reduce((x,v)=>x+v,0);if(!Number.isFinite(t))throw NM;if(nm==="SUM")return t;if(!s.length)throw DV;return t/s.length;}if(!s.length)return 0;return s.reduce((m,v)=>nm==="MIN"?Math.min(m,v):Math.max(m,v));}
if(nm==="COUNT"){if(!a.length)throw V1;return AV(a,1).filter(v=>Yn(v)).length;}
if(nm==="IF"){if(a.length<2||a.length>3)throw V1;return B(V(a[0]))?V(a[1]):a.length>2?V(a[2]):false;}
if(nm==="VLOOKUP"){if(a.length<3||a.length>4)throw V1;const q=LK(a),ci=IA(V(a[2])),ap=a.length>3?B(V(a[3])):true;if(ci<1)throw V1;const b=BN(q[1]);if(ci>b[3]-b[1]+1)throw RF;return IX(q[1],MH(q[0],["g",b[1],b[0],b[1],b[2]],ap?1:0),ci);}
if(nm==="INDEX"){if(a.length<2||a.length>3)throw V1;const t=a[0];if(t[0]!=="f"&&t[0]!=="g")throw V1;const b=BN(t),h=b[2]-b[0]+1,w=b[3]-b[1]+1,k1=IA(V(a[1]));let r=k1,c=1;if(a.length===2){if(h===1&&w>1)c=k1;}else{const k2=IA(V(a[2]));r=k1;c=k2;}return IX(t,r,c);}
if(nm==="MATCH"){if(a.length<2||a.length>3)throw V1;const q=LK(a),k=a.length>2?IA(V(a[2])):1,ty=k===0?0:k>0?1:-1;return MH(q[0],q[1],ty);}
if(nm==="CONCAT"){if(!a.length)throw V1;return AV(a,0,1).map(S).join("");}
if("LEFT RIGHT LEN".includes(nm)){if(a.length<1||a.length>(nm==="LEN"?1:2))throw V1;const s=S(V(a[0]));if(nm==="LEN")return s.length;const k=a.length>1?IA(V(a[1])):1;if(k<0)throw V1;return nm==="LEFT"?s.slice(0,k):s.slice(Math.max(0,s.length-k));}
if(nm==="DATE"){if(a.length!==3)throw V1;const y=IA(V(a[0])),m=IA(V(a[1])),d=IA(V(a[2]));if(y<1900||y>9999)throw NM;return CK((Date.UTC(y,m-1,d)-B0)/864e5);}
if("YEAR MONTH DAY".includes(nm)){if(a.length!==1)throw V1;const s=CK(Math.floor(N(V(a[0]))));const d=new Date(B0+s*864e5);return nm==="YEAR"?d.getUTCFullYear():nm==="MONTH"?d.getUTCMonth()+1:d.getUTCDate();}
throw NP;};
const RI=(n,o)=>{if(n[0]==="f"||n[0]==="g"){const r2=n[0]==="f"?n[2]:n[4],c2=n[0]==="f"?n[1]:n[3];for(let r=n[2];r<=r2;r++)for(let c=n[1];c<=c2;c++){const k=c+","+r;if(CE.get(k)?.a)o.push(k);}}else if(n[0]==="c")for(const x of n[2])RI(x,o);else if(n[0]==="o"){RI(n[2],o);RI(n[3],o);}};
const RN=(id,txt)=>{CE=new Map();const od=[];for(const ln of txt.split(/\r?\n/)){if(!ln)continue;const[ref,ct]=ln.split("\t"),c=ref.charCodeAt(0)-65,r=+ref.slice(1),k=c+","+r;let cl;if(ct[0]==="="){try{cl={a:P(ct.slice(1))};}catch(q){cl={a:["w"]};}}else if(ct[0]==="'")cl={v:ct.slice(1)};else if(ct==="TRUE"||ct==="FALSE")cl={v:ct==="TRUE"};else if(/^-?\d+(\.\d+)?$/.test(ct))cl={v:+ct};else cl={v:ct};CE.set(k,cl);if(ct[0]==="=")od.push([k,ref]);}for(const cl of CE.values()){if(!cl.a)continue;cl.g=[];RI(cl.a,cl.g);}for(const[k,cl]of CE){if(!cl.g)continue;const sn=new Set(),st=[...cl.g];while(st.length){const x=st.pop();if(x===k){CE.get(k).y=1;break;}if(sn.has(x))continue;sn.add(x);for(const y of CE.get(x).g)st.push(y);}}MO=new Map();const ls=[];for(const[k,ref]of od){let v;try{v=V(CE.get(k).a);}catch(z){v={e:z};}ls.push(ref+"\t"+F(v));}D(O+"/"+id,{recursive:true});W(O+"/"+id+"/values.txt",ls.join("\n")+"\n");};
for(const id of Q(I)){let t;try{t=R(I+"/"+id+"/workbook.txt","utf8");}catch(q){continue;}RN(id,t);}
