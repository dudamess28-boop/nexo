/* Dashboard: total guardado, receitas, despesas e movimentações recentes. */
const CAT={Moradia:'🏠',Contas:'🧾',Assinaturas:'🔁',Transporte:'🚗','Alimentação':'🍽️',Lazer:'🎬',Compras:'🛍️','Saúde':'💊',Outros:'✨'}; // provisórios até chegarem os ícones 3D
const money=n=>S.hide?'R$ ••••':brl(n);
function dayLabel(t){
 const d=new Date(t||Date.now()),n=new Date(),k=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate()).getTime(),diff=Math.round((k(n)-k(d))/864e5);
 return diff<=0?'Hoje':diff==1?'Ontem':d.toLocaleDateString('pt-BR',{day:'numeric',month:'short'}).replace('.','');
}
function movItem(x){
 return `<div class="mv"><div class="mi" aria-hidden="true">${CAT[x.c]||'✨'}</div><div class="mt"><b>${esc(x.n)}</b><div class="mu">${esc(x.c)}</div></div>
 <div class="mr"><b>−${money(x.v)}</b><div class="md">${dayLabel(x.d)}</div></div></div>`;
}
function home(){
 const saved=S.goals.reduce((a,g)=>a+g.c,0)+S.group.members[0].c,spent=sum(S.fixed)+sum(S.vari);
 const list=[...S.fixed,...S.vari].map(x=>({...x,d:x.d||Date.now()})).sort((a,b)=>b.d-a.d).slice(0,6);
 return `<div class="dash"><div class="dl">
 <div class="card hero total"><div class="row"><span class="mu">Total guardado</span><button class="o s" onclick="S.hide=!S.hide;save();render()">${S.hide?'Mostrar':'Ocultar'}</button></div>
 <div class="bigv">${money(saved)}</div></div>
 <div class="row duo"><div class="card"><div class="mu">Receitas</div><b class="pos">+${money(S.income)}</b></div><div class="card"><div class="mu">Despesas</div><b>−${money(spent)}</b></div></div></div>
 <div class="dr"><div class="row" style="margin:var(--s4) 0 var(--s1)"><h2 style="margin:0">Movimentações recentes</h2><button class="link" style="margin:0" onclick="go('exp')">Ver tudo</button></div>
 ${list.length?`<div class="card">${list.map(movItem).join('')}</div>`:'<div class="card mu">Nenhuma movimentação ainda. Registre seu primeiro gasto em Gastos.<button class="o s" style="margin-top:var(--s2)" onclick="go(\'exp\')">Registrar gasto</button></div>'}</div></div>`;
}
