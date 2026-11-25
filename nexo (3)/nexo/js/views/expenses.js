/* Despesas: total, gráficos (categorias e meses) com seletor deslizante, histórico e cadastro. */
let chartI=0,fc=null,fm=null;
const CCOL=['#D6336C','#FF4D8D','#FF8A4C','#FFA94D','#FFC857'];
const mkey=t=>{const d=new Date(t);return d.getFullYear()+'-'+d.getMonth()};
const allE=()=>[...S.fixed.map((x,i)=>({...x,k:'fixed',i})),...S.vari.map((x,i)=>({...x,k:'vari',i}))].map(x=>({...x,d:x.d||Date.now()})).sort((a,b)=>b.d-a.d);

/* Troca de gráfico em lugar (sem render), para o indicador deslizar. */
function setChart(i){
 chartI=i;const p=$('.pill');p.style.setProperty('--i',i);
 p.querySelectorAll('button').forEach((b,j)=>{b.classList.toggle('on',j==i);b.setAttribute('aria-selected',j==i)});
 document.querySelectorAll('.cp').forEach((c,j)=>c.classList.toggle('on',j==i));
}
function setCat(c){fc=fc==c?null:c;render()}
function setMon(k){fm=fm==k?null:k;render()}
function delE(k,i){S[k].splice(i,1);save();render()}

function exp(){
 const all=allE(),tot=all.reduce((a,x)=>a+x.v,0);
 const bc={};all.forEach(x=>bc[x.c]=(bc[x.c]||0)+x.v);
 let cats=Object.entries(bc).sort((a,b)=>b[1]-a[1]);
 if(cats.length>5){const top=cats.slice(0,4).filter(c=>c[0]!='Outros');cats=[...top,['Outros',cats.filter(c=>!top.includes(c)).reduce((a,c)=>a+c[1],0)]]}
 const names=new Set(cats.map(c=>c[0])),inCat=x=>fc=='Outros'?(!names.has(x.c)||x.c=='Outros'||cats.length<=5&&x.c==fc):x.c==fc;
 const col=(c,i)=>c[0]=='Outros'&&cats.length>1?'rgba(255,255,255,.28)':CCOL[i%5];
 const R=40,C=2*Math.PI*R;let off=0;
 const arcs=cats.map((c,i)=>{const l=tot?c[1]/tot*C:0,s=`<circle cx="50" cy="50" r="${R}" fill="none" stroke="${col(c,i)}" stroke-width="14" stroke-dasharray="${Math.max(l-1.5,0)} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 50 50)"/>`;off+=l;return s}).join('');
 const pie=`<div class="pie"><svg viewBox="0 0 100 100" role="img" aria-label="Despesas por categoria"><circle cx="50" cy="50" r="${R}" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="14"/>${arcs}</svg><div class="pc"><span class="mu">Total</span><b>${money(tot)}</b></div></div>
 <div class="legend">${cats.map((c,i)=>`<button class="lg ${fc==c[0]?'on':''}" onclick="setCat('${c[0]}')"><span class="dot" style="background:${col(c,i)}"></span><span class="ln">${CAT[c[0]]||'✨'} ${c[0]}</span><span class="mu">${Math.round(c[1]/tot*100)}%</span><b>${money(c[1])}</b></button>`).join('')}</div>`;
 const now=new Date(),ms=[];for(let j=5;j>=0;j--){const d=new Date(now.getFullYear(),now.getMonth()-j,1);ms.push({k:d.getFullYear()+'-'+d.getMonth(),l:d.toLocaleDateString('pt-BR',{month:'short'}).replace('.',''),y:d.getFullYear(),v:0})}
 all.forEach(x=>{const m=ms.find(m=>m.k==mkey(x.d));if(m)m.v+=x.v});
 const mx=Math.max(...ms.map(m=>m.v),1),avg=ms.reduce((a,m)=>a+m.v,0)/6;
 const cols=`<div class="cols">${ms.map((m,j)=>`<button class="col ${j==5?'cur':''} ${fm==m.k?'on':''}" aria-label="${m.l}: ${money(m.v)}" onclick="setMon('${m.k}')"><span class="cv">${money(m.v)}</span><i style="height:${Math.max(m.v/mx*100,2)}%"></i><small>${m.l}${j==0||ms[j-1].y!=m.y?' '+String(m.y).slice(2):''}</small></button>`).join('')}</div><p class="mu" style="text-align:center">Média dos últimos 6 meses: ${money(avg)}</p>`;
 const list=all.filter(x=>(!fc||inCat(x))&&(!fm||mkey(x.d)==fm));
 const chips=(fc?`<button class="chip" onclick="setCat(null)">${fc} ✕</button>`:'')+(fm?`<button class="chip" onclick="setMon(null)">${ms.find(m=>m.k==fm)?.l||'mês'} ✕</button>`:'');
 return `<h2>Despesas</h2><div class="card hero total"><div class="mu">Total gasto</div><div class="bigv">${money(tot)}</div></div>
 ${tot?`<div class="xg"><div><div class="pill" style="--i:${chartI}" role="tablist"><i class="pind"></i><button role="tab" class="${chartI==0?'on':''}" aria-selected="${chartI==0}" onclick="setChart(0)">Categorias</button><button role="tab" class="${chartI==1?'on':''}" aria-selected="${chartI==1}" onclick="setChart(1)">Meses</button></div>
 <div class="cp ${chartI==0?'on':''}">${pie}</div><div class="cp ${chartI==1?'on':''}">${cols}</div></div>
 <div><h2 style="margin-top:0">Histórico</h2><div class="chips">${chips}</div>${list.length?`<div class="card">${list.map(x=>`<div class="mv"><div class="mi" aria-hidden="true">${CAT[x.c]||'✨'}</div><div class="mt"><b>${esc(x.n)}</b><div class="mu">${esc(x.c)} · ${x.k=='fixed'?'Fixo':'Variável'}</div></div><div class="mr"><b>−${money(x.v)}</b><div class="md">${dayLabel(x.d)}</div></div><button class="o s" aria-label="Remover" onclick="delE('${x.k}',${x.i})">✕</button></div>`).join('')}</div>`:'<div class="card mu">Nenhuma despesa neste filtro.</div>'}</div></div>`:'<div class="card mu" style="margin-top:var(--s3)">Sem despesas ainda. Registre a primeira abaixo.</div>'}
 <h2>Adicionar</h2><div class="card"><input id="en" placeholder="Ex: Mercado"><input id="ev" type="number" placeholder="Valor">
 <select id="ec">${Object.keys(CAT).map(c=>`<option>${c}</option>`).join('')}</select>
 <select id="et"><option value="vari">Variável</option><option value="fixed">Fixo</option></select>
 <button onclick="addE()" style="width:100%">Adicionar</button></div>`;
}
function addE(){const n=$('#en').value.trim(),v=+$('#ev').value;if(!n||!v)return;S[$('#et').value].push({n,v,c:$('#ec').value,d:Date.now()});save();render()}
