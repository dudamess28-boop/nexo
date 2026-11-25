/* Perfil: avatar, total acumulado, dados financeiros e pessoais, mensagens, sair e excluir conta. */
let avOpen=false;
function motivMsgs(){
 const a=[],saved=S.goals.reduce((x,g)=>x+g.c,0)+S.group.members[0].c,G=S.group;
 if(saved>0)a.push(`Você já guardou ${money(saved)} no total.`);
 const g=S.goals.filter(g=>g.c>0&&g.c<g.t).sort((x,y)=>y.c/y.t-x.c/x.t)[0];
 if(g)a.push(`Sua meta ${g.n} está em ${Math.round(pct(g.c,g.t))}%.`);
 const d=S.goals.filter(g=>g.c>=g.t).length;
 if(d)a.push(d==1?'Você concluiu 1 meta. Bom trabalho!':`Você concluiu ${d} metas. Bom trabalho!`);
 if(G.h&&G.members.length>1&&ranking(G)[0].i==0&&G.members[0].c>0)a.push('Você é o 1º lugar na meta do grupo.');
 return a.length?a:['Que tal começar com um primeiro aporte? Qualquer valor conta.'];
}
function profile(){
 const G=S.group,P=S.profile||{},gs=G.members[0].c,saved=S.goals.reduce((x,g)=>x+g.c,0)+gs,free=(S.income||0)-(P.spend||0);
 return `<h2>Perfil</h2><div class="card hero" style="text-align:center"><button class="avbtn" aria-label="Trocar avatar" onclick="avOpen=!avOpen;render()">${avatar(72)}</button>
 <div style="margin-top:var(--s2)"><b>${esc(S.user)}</b><div class="mu">${esc(S.email||'sem e-mail')}</div></div>
 ${avOpen?`<div class="avgrid" style="margin:var(--s3) 0 0">${AVATARS.map(a=>`<button class="${P.avatar==a[0]?'on':''}" aria-label="${a[0]}" onclick="setAv('${a[0]}')">${avTile(a[0],48)}</button>`).join('')}</div>`:''}</div>
 <div class="card hero total"><div class="mu">Total acumulado em metas</div><div class="bigv">${money(saved)}</div></div>
 <div class="card">${S.goals.map(g=>`<div class="mv"><div class="mi" aria-hidden="true">${gIcon(g)}</div><div class="mt"><b>${esc(g.n)}</b>${g.c>=g.t?'<div class="mu">Concluída ✓</div>':''}</div><b>${money(g.c)}</b></div>`).join('')}
 <div class="mv"><div class="mi" aria-hidden="true">👥</div><div class="mt"><b>${esc(G.name)}</b><div class="mu">Sua parte no grupo</div></div><b>${money(gs)}</b></div></div>
 <h2>Mensagens</h2><div class="carousel">${motivMsgs().map(t=>`<div class="card">${esc(t)}</div>`).join('')}</div>
 <h2>Informações financeiras</h2><div class="card"><div class="mu">Renda mensal</div><input id="pf_inc" inputmode="numeric" oninput="mm(this)" placeholder="R$ 0,00" value="${S.income?brl(S.income):''}">
 <div class="mu">Regularidade da renda</div><select id="pf_reg">${[['','Não informado'],['fixa','Fixa'],['variavel','Variável'],['mista','Mista']].map(o=>`<option value="${o[0]}" ${P.regular==o[0]?'selected':''}>${o[1]}</option>`).join('')}</select>
 <div class="mu">Gastos mensais</div><input id="pf_sp" inputmode="numeric" oninput="mm(this)" placeholder="R$ 0,00" value="${P.spend?brl(P.spend):''}">
 <div class="mu">Gastos fixos</div><input id="pf_fx" inputmode="numeric" oninput="mm(this)" placeholder="R$ 0,00" value="${P.fixedSpend?brl(P.fixedSpend):''}">
 <div class="mu">Dia de recebimento</div><input id="pf_pd" inputmode="numeric" maxlength="2" placeholder="1 a 31" value="${P.payday||''}">
 <p class="mu">Saldo livre estimado: <b class="${free<0?'neg':'pos'}">${money(free)}</b></p><button style="width:100%" onclick="saveFin()">Salvar</button></div>
 <h2>Informações pessoais</h2><div class="card"><div class="row"><span class="mu">Nome</span><b>${esc(S.user)}</b></div><div class="row"><span class="mu">E-mail</span><b>${esc(S.email||'—')}</b></div>
 <p class="mu" style="margin:var(--s2) 0 0">Seu nome e avatar aparecem para os outros nas metas em grupo.</p></div>
 <button class="o" style="width:100%;margin-top:var(--s4)" onclick="if(confirm('Deseja sair?')){Auth.signOut();render()}">Sair da conta</button>
 <div class="card danger"><b>Zona de risco</b><p class="mu">Excluir a conta apaga seus dados de forma definitiva.</p><button class="o" onclick="openDel()">Excluir conta</button></div>`;
}
function setAv(id){S.profile=S.profile||{};S.profile.avatar=id;avOpen=false;save();render()}
function saveFin(){
 const P=S.profile=S.profile||{},pd=+$('#pf_pd').value;
 S.income=mv($('#pf_inc'))||0;P.income=S.income||null;P.regular=$('#pf_reg').value||null;P.spend=mv($('#pf_sp'));P.fixedSpend=mv($('#pf_fx'));P.payday=pd>=1&&pd<=31?pd:null;
 save();render();
}
function openDel(){
 const d=document.createElement('div');d.className='sheet';d.id='delsheet';
 d.innerHTML=`<div class="card" role="dialog" aria-modal="true" aria-label="Excluir conta"><b>Excluir conta</b>
 <p class="mu">Serão apagados seus dados pessoais, perfil financeiro, metas pessoais e movimentações. Nas metas em grupo, suas contribuições continuam no histórico como "Ex-participante".</p>
 <p class="mu">Para confirmar, digite <b>DELETE</b>:</p><input id="delin" autocomplete="off" oninput="$('#delgo').disabled=this.value!=='DELETE'">
 <button id="delgo" class="danger-btn" disabled onclick="delAccount()">Excluir definitivamente</button><button class="o" style="width:100%;margin-top:var(--s2)" onclick="$('#delsheet').remove()">Cancelar</button></div>`;
 document.body.appendChild(d);$('#delin').focus();
}
function delAccount(){
 if($('#delin').value!=='DELETE')return;
 try{localStorage.removeItem('nexo')}catch(e){}
 S=JSON.parse(JSON.stringify(def));$('#delsheet').remove();authMode='in';avOpen=false;render();
 $('#lerr').textContent='Sua conta foi excluída.';
}
