/* Questionário inicial (5 perguntas), resumo e avatar. Salva em S.profile. */
const OB=[
 {k:'income',t:'Quanto você costuma receber por mês?',h:'Um valor aproximado já ajuda.',y:'money'},
 {k:'regular',t:'Como é a sua renda?',y:'choice',o:[['fixa','Fixa (salário)'],['variavel','Variável (autônomo, freelancer)'],['mista','Mista']]},
 {k:'spend',t:'Quanto você costuma gastar por mês?',h:'Considere tudo, fixo e variável.',y:'money'},
 {k:'fixedSpend',t:'Desse total, quanto são gastos fixos?',h:'Aluguel, contas, parcelas.',y:'money'},
 {k:'payday',t:'Em que dia do mês você recebe?',h:'Esse dia define o início do seu ciclo.',y:'day'}
];
let ob={i:0,d:{avatar:'sol'}};
const obShell=(inner,back)=>`<div class="ob"><div class="bar" aria-hidden="true"><i style="width:${Math.round(ob.i/(OB.length+1)*100)}%"></i></div>${back?'<button class="link" style="align-self:flex-start;margin:var(--s2) 0 0;padding:0" onclick="obBack()">‹ Voltar</button>':''}${inner}</div>`;
function obView(){
 const i=ob.i,q=OB[i];
 if(i==OB.length){const d=ob.d,f=v=>brl(v);
  const t=d.income!=null&&d.spend!=null?`Você recebe cerca de <b>${f(d.income)}</b> e gasta cerca de <b>${f(d.spend)}</b> por mês.`:'Vamos completar o que faltou com o uso do app.';
  return obShell(`<h1>Tudo certo?</h1><p class="mu">${t}</p><div class="grow"></div><button onclick="ob.i++;render()">Confirmar</button>`,true)}
 if(i>OB.length)return obShell(`<h1>Escolha seu avatar</h1><p class="mu">Ele aparece no seu perfil e nas metas em grupo.</p>
  <div class="avgrid">${AVATARS.map(a=>`<button class="${ob.d.avatar==a[0]?'on':''}" aria-label="${a[0]}" onclick="ob.d.avatar='${a[0]}';render()">${avTile(a[0],56)}</button>`).join('')}</div>
  <div class="grow"></div><button onclick="obFinish()">Entrar no Nexo</button>`,true);
 const body=q.y=='choice'?q.o.map(o=>`<button class="o opt" onclick="obSet('${o[0]}')">${o[1]}</button>`).join('')
  :`<input id="obv" ${q.y=='money'?'inputmode="numeric" placeholder="R$ 0,00" oninput="mm(this)"':'inputmode="numeric" placeholder="1 a 31" maxlength="2"'} value="${ob.d[q.k]!=null&&q.y=='money'?brl(ob.d[q.k]):(ob.d[q.k]||'')}" autofocus>
  <p class="err" id="oerr" role="alert"></p><div class="grow"></div><button onclick="obNext()">Continuar</button>
  ${q.y=='money'?'<button class="link" onclick="obSkip()">Prefiro não informar</button>':''}`;
 return obShell(`<h1>${q.t}</h1><p class="mu">${q.h||''}</p>${body}`,i>0);
}
function obBack(){ob.i--;render()}
function obSet(v){ob.d[OB[ob.i].k]=v;ob.i++;render()}
function obSkip(){ob.d[OB[ob.i].k]=null;ob.i++;render()}
function obNext(){
 const q=OB[ob.i],el=$('#obv');let v;
 if(q.y=='money'){v=mv(el);if(v==null||v<=0){$('#oerr').textContent='Digite um valor ou toque em "Prefiro não informar".';return}}
 else{v=+el.value;if(!(v>=1&&v<=31)){$('#oerr').textContent='Digite um dia entre 1 e 31.';return}}
 obSet(v);
}
function obFinish(){
 const d=ob.d;S.profile={income:d.income??null,regular:d.regular??null,spend:d.spend??null,fixedSpend:d.fixedSpend??null,payday:d.payday??null,avatar:d.avatar};
 if(d.income)S.income=d.income;
 S.onboarding=false;save();tab='home';render();
}
