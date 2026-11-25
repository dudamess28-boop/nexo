/* Metas pessoais: lista, criação, detalhe com anel, aportes e histórico. */
let gid=null,nic='outro';
const GI={viagem:'✈️',casa:'🏠',carro:'🚗',celular:'📱',estudos:'🎓',reserva:'🛟',presente:'🎁',casamento:'💍',saude:'💊',outro:'⭐'}; // provisórios até os ícones 3D
const gDate=d=>new Date(d+'T12:00:00').toLocaleDateString('pt-BR',{month:'short',year:'numeric'}).replace('.','');
const gIcon=g=>GI[g.ic]||GI.outro;

function goalCard(g,i){
 const p=pct(g.c,g.t),done=g.c>=g.t,f=Math.max(g.t-g.c,0);
 return `<div class="card gc" role="button" tabindex="0" onclick="gid=${i};render();scrollTo(0,0)" onkeydown="if(event.key=='Enter')this.click()">
 <div class="row"><div class="mi" aria-hidden="true">${gIcon(g)}</div><div class="mt"><b>${esc(g.n)}</b><div class="mu">${done?'Meta atingida ✓':'Faltam '+money(f)}${g.dl?' · até '+gDate(g.dl):''}</div></div><span class="mu">${Math.round(p)}%</span></div>
 <div class="bar"><i style="width:${p}%"></i></div><div class="mu">${money(g.c)} de ${money(g.t)}</div></div>`;
}
function goalDetail(g,i){
 const p=pct(g.c,g.t),f=Math.max(g.t-g.c,0),R=42,C=2*Math.PI*R;
 let est='';
 if(g.dl&&f>0){const ms=Math.ceil((new Date(g.dl+'T12:00:00')-Date.now())/2629800000);est=ms<1?'O prazo já venceu. Ajuste a data ou conclua a meta.':`Para chegar a tempo, guarde cerca de <b>${money(f/ms)}</b> por mês.`}
 return `<button class="link" style="margin:0 0 var(--s2);padding:0" onclick="gid=null;render()">‹ Metas</button>
 <div class="card hero" style="text-align:center"><div class="mi" style="margin:0 auto var(--s1)" aria-hidden="true">${gIcon(g)}</div><b>${esc(g.n)}</b>
 <div class="pie ring"><svg viewBox="0 0 100 100" role="img" aria-label="${Math.round(p)}% concluído"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF4D8D"/><stop offset=".55" stop-color="#FF8A4C"/><stop offset="1" stop-color="#FFC857"/></linearGradient></defs>
 <circle cx="50" cy="50" r="${R}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="10"/>
 <circle class="rp" style="--c:${C}" cx="50" cy="50" r="${R}" fill="none" stroke="url(#rg)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-p/100)}" transform="rotate(-90 50 50)"/></svg>
 <div class="pc"><b style="font-size:28px">${Math.round(p)}%</b>${g.c>=g.t?'<span class="mu">Atingida ✓</span>':''}</div></div>
 <div class="row" style="align-items:flex-start"><div><div class="mu">Guardado</div><b>${money(g.c)}</b></div><div><div class="mu">Falta</div><b>${money(f)}</b></div><div><div class="mu">Prazo</div><b>${g.dl?gDate(g.dl):'Sem prazo'}</b></div></div>
 ${est?`<p class="mu" style="margin:var(--s3) 0 0">${est}</p>`:''}</div>
 <h2>Adicionar dinheiro</h2><div class="card"><input id="dv" inputmode="numeric" placeholder="R$ 0,00" oninput="mm(this)">
 <div class="chips">${[50,100,200].map(n=>`<button class="chip" onclick="qa(${n})">+R$ ${n}</button>`).join('')}</div>
 <button style="width:100%" onclick="dep(${i})">Adicionar dinheiro</button></div>
 <h2>Aportes</h2>${(g.h||[]).length?`<div class="card">${[...g.h].reverse().map(a=>`<div class="mv"><div class="mi" aria-hidden="true">＋</div><div class="mt"><b>Aporte</b></div><div class="mr"><b class="pos">+${money(a.v)}</b><div class="md">${dayLabel(a.d)}</div></div></div>`).join('')}</div>`:'<div class="card mu">Nenhum aporte registrado ainda.</div>'}
 <button class="o" style="width:100%;margin-top:var(--s3)" onclick="delG(${i})">Excluir meta</button>`;
}
function goals(){
 if(gid!=null&&S.goals[gid])return goalDetail(S.goals[gid],gid);
 gid=null;
 const act=S.goals.map((g,i)=>[g,i]).filter(x=>x[0].c<x[0].t),done=S.goals.map((g,i)=>[g,i]).filter(x=>x[0].c>=x[0].t);
 return `<h2>Minhas metas</h2>${act.map(x=>goalCard(x[0],x[1])).join('')||'<div class="card mu">Crie sua primeira meta abaixo.</div>'}
 ${done.length?`<h2>Concluídas</h2>${done.map(x=>goalCard(x[0],x[1])).join('')}`:''}
 <h2>Nova meta</h2><div class="card"><input id="gn" placeholder="Ex: Viagem para o Japão"><input id="gt" inputmode="numeric" placeholder="Valor desejado" oninput="mm(this)">
 <div class="mu" style="margin-bottom:6px">Prazo (opcional)</div><input id="gd" type="date">
 <div class="icg">${Object.keys(GI).map(k=>`<button class="${k==nic?'on':''}" data-i="${k}" aria-label="${k}" onclick="pickIc('${k}')">${GI[k]}</button>`).join('')}</div>
 <button onclick="addG()" style="width:100%">Criar meta</button></div>`;
}
function pickIc(id){nic=id;document.querySelectorAll('.icg button').forEach(b=>b.classList.toggle('on',b.dataset.i==id))}
function addG(){const n=$('#gn').value.trim(),t=mv($('#gt'));if(!n||!t)return;S.goals.push({n,t,c:0,dl:$('#gd').value||null,ic:nic,h:[]});nic='outro';save();render()}
function qa(n){const e=$('#dv');e.value=brl((mv(e)||0)+n)}
function dep(i){
 const g=S.goals[i];let v=mv($('#dv'));if(!v)return;
 const f=Math.max(g.t-g.c,0);
 if(v>f&&f>0&&confirm(`Esse valor passa do que falta (${brl(f)}). Completar só o necessário?\nOK = completar com ${brl(f)}. Cancelar = manter ${brl(v)}.`))v=f;
 (g.h=g.h||[]).push({v,d:Date.now()});g.c+=v;save();render();
}
function delG(i){
 const g=S.goals[i];
 if(!confirm(g.c>0?`Excluir "${g.n}"? Os ${brl(g.c)} guardados vão sair do seu total guardado.`:`Excluir "${g.n}"?`))return;
 S.goals.splice(i,1);gid=null;save();render();
}
