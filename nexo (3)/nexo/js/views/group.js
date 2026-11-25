/* Meta em grupo: divisão, anel, gráficos, ranking, confetes, feed, convite e histórico.
   Tudo local/simulado: convite e conversa entre pessoas reais dependem do backend. */
const gMem=i=>i==0?avatar(36):avTile(AVATARS[(i*3+1)%8][0],36);
const quota=(G,i)=>{const t=Math.round(G.target*100),b=Math.floor(t/G.exp);return (b+(i==0?t-b*G.exp:0))/100}; // centavos que sobram vão para o administrador
const ranking=G=>G.members.map((m,i)=>({...m,i,f:G.h.findIndex(a=>a.u==m.n)})).sort((a,b)=>b.c-a.c||((a.f<0)-(b.f<0))||(a.f-b.f));
const RK=['🥇','🥈','🥉'];

function donut(items,total){
 const R=40,C=2*Math.PI*R;let off=0;
 return `<svg viewBox="0 0 100 100" role="img" aria-label="Contribuições por participante"><circle cx="50" cy="50" r="${R}" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="14"/>${items.map(x=>{const l=total?x.v/total*C:0,s=`<circle cx="50" cy="50" r="${R}" fill="none" stroke="${x.col}" stroke-width="14" stroke-dasharray="${Math.max(l-1.5,0)} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 50 50)"/>`;off+=l;return s}).join('')}</svg>`;
}
function group(){
 const G=S.group;
 if(!G.h)G.h=G.members.filter(m=>m.c>0).map(m=>({u:m.n,v:m.c,d:Date.now()}));
 G.exp=Math.max(G.exp||G.members.length,G.members.length);G.inv=G.inv||Math.random().toString(36).slice(2,10);
 const c=G.members.reduce((a,m)=>a+m.c,0),p=pct(c,G.target),f=Math.max(G.target-c,0),R=42,C=2*Math.PI*R,rk=ranking(G),me=rk.findIndex(x=>x.i==0)+1,meM=G.members[0];
 const ms=G.dl?Math.ceil((new Date(G.dl+'T12:00:00')-Date.now())/2629800000):null;
 const cc=rk.filter(x=>x.c>0).map((x,j)=>({v:x.c,col:CCOL[j%5],x}));
 const items=[...cc,...(f>0?[{v:f,col:'rgba(255,255,255,.2)'}]:[])];
 const pie=`<div class="pie">${donut(items,Math.max(G.target,c))}<div class="pc"><span class="mu">Guardado</span><b>${money(c)}</b></div></div><div class="legend">${cc.map(x=>`<div class="lg"><span class="dot" style="background:${x.col}"></span>${avTile(x.x.i==0?(S.profile&&S.profile.avatar):AVATARS[(x.x.i*3+1)%8][0],24)}<span class="ln">${esc(x.x.n)}</span><span class="mu">${Math.round(x.v/Math.max(G.target,c)*100)}%</span><b>${money(x.v)}</b></div>`).join('')}${f>0?`<div class="lg"><span class="dot" style="background:rgba(255,255,255,.2)"></span><span class="ln">Falta guardar</span><b>${money(f)}</b></div>`:''}</div>`;
 const now=new Date(),mo=[];for(let j=5;j>=0;j--){const d=new Date(now.getFullYear(),now.getMonth()-j,1);mo.push({k:d.getFullYear()+'-'+d.getMonth(),l:d.toLocaleDateString('pt-BR',{month:'short'}).replace('.',''),v:0})}
 G.h.forEach(a=>{const m=mo.find(m=>m.k==mkey(a.d));if(m)m.v+=a.v});
 const mx=Math.max(...mo.map(m=>m.v),1);
 const cols=`<div class="cols">${mo.map((m,j)=>`<button class="col ${j==5?'cur':''}" aria-label="${m.l}: ${money(m.v)}" onclick="this.classList.toggle('on')"><span class="cv">${money(m.v)}</span><i style="height:${Math.max(m.v/mx*100,2)}%"></i><small>${m.l}</small></button>`).join('')}</div>`;
 const rankTxt=meM.c>0?`Você está em ${me}º lugar`:'Faça seu primeiro aporte para entrar no ranking';
 return `<h2>${esc(G.name)}</h2><div class="xg"><div>
 <div class="card hero" style="text-align:center"><div class="pie ring"><svg viewBox="0 0 100 100" role="img" aria-label="${Math.round(p)}% da meta"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF4D8D"/><stop offset=".55" stop-color="#FF8A4C"/><stop offset="1" stop-color="#FFC857"/></linearGradient></defs>
 <circle cx="50" cy="50" r="${R}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="10"/>
 <circle class="rp" style="--c:${C}" cx="50" cy="50" r="${R}" fill="none" stroke="url(#rg)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-p/100)}" transform="rotate(-90 50 50)"/>
 ${p>0&&p<100?`<g class="mk" style="--a:${3.6*p}deg"><circle cx="50" cy="8" r="6" fill="#fff" opacity=".25"/><circle cx="50" cy="8" r="3" fill="#fff"/></g>`:''}</svg>
 <div class="pc"><b style="font-size:28px">${Math.round(p)}%</b><span class="mu">${money(c)}</span></div></div>
 <div class="mu">Meta ${money(G.target)} · falta ${money(f)}${ms!=null?` · ${ms>0?'faltam '+ms+(ms==1?' mês':' meses'):'prazo vencido'}`:''}</div>
 <div class="mu" style="margin-top:6px">Sua cota: ${money(quota(G,0))} · ${G.members.length} de ${G.exp} entraram</div></div>
 <div class="card row"><div class="row" style="justify-content:flex-start">${avatar(40)}<b>${rankTxt}</b></div></div>
 <div class="pill" style="--i:${chartI}" role="tablist"><i class="pind"></i><button role="tab" class="${chartI==0?'on':''}" aria-selected="${chartI==0}" onclick="setChart(0)">Participantes</button><button role="tab" class="${chartI==1?'on':''}" aria-selected="${chartI==1}" onclick="setChart(1)">Meses</button></div>
 <div class="cp ${chartI==0?'on':''}">${pie}</div><div class="cp ${chartI==1?'on':''}">${cols}</div>
 <h2>Ranking</h2><div class="card">${rk.map((x,j)=>`<div class="mv"><span style="width:28px;text-align:center">${j<3&&x.c>0?RK[j]:j+1}</span><div style="position:relative">${gMem(x.i)}${j==0&&x.c>0&&x.i!=0?'<span class="crown">👑</span>':''}</div><div class="mt"><b>${esc(x.n)}</b><div class="mu">${x.i==0?'Administrador':'Membro'} · ${money(x.c)} de ${money(quota(G,x.i))}</div></div><b>${money(x.c)}</b></div>`).join('')}</div>
 <div class="mini"><input id="gc" inputmode="numeric" placeholder="R$ 0,00" oninput="mm(this)"><button onclick="contrib()">Contribuir</button></div></div>
 <div><h2 style="margin-top:0">Conversa</h2><div class="card"><div class="msgs">${G.msgs.map(m=>m.ev?`<div class="evt">${esc(m.t)}</div>`:`<div class="m ${m.u=='Você'?'me':''}"><small>${esc(m.u)}</small>${esc(m.t)}</div>`).join('')}</div>
 <div class="mini"><input id="cm" placeholder="Mensagem"><button aria-label="Enviar" onclick="send()">➤</button></div></div>
 <h2>Contribuições</h2>${G.h.length?`<div class="card">${[...G.h].reverse().map(a=>{const i=Math.max(G.members.findIndex(m=>m.n==a.u),0);return `<div class="mv">${gMem(i)}<div class="mt"><b>${esc(a.u)}</b></div><div class="mr"><b class="pos">+${money(a.v)}</b><div class="md">${dayLabel(a.d)}</div></div></div>`}).join('')}</div>`:'<div class="card mu">Nenhuma contribuição ainda.</div>'}
 <h2>Convidar</h2><div class="card"><div class="mu" style="word-break:break-all;margin-bottom:var(--s2)">nexo.app/convite/${G.inv}</div><div class="mini"><button id="cpb" onclick="copyInv()">Copiar link</button><button class="o" onclick="shareInv()">Compartilhar</button></div>
 <p class="mu" style="margin:var(--s2) 0">O link funcionará de verdade com o backend. Por enquanto, adicione um participante de teste:</p>
 <div class="mini"><input id="inv" placeholder="Nome do amigo"><button class="o" onclick="invite()">Adicionar</button></div></div>
 <h2>Nova meta em grupo</h2><div class="card"><input id="cgn" placeholder="Nome da meta"><input id="cgv" inputmode="numeric" placeholder="Valor total" oninput="mm(this);gPrev()"><input id="cgd" type="date"><input id="cgp2" class="hide"><input id="cgn2" type="number" min="2" max="20" placeholder="Quantidade de participantes" oninput="gPrev()"><p class="mu" id="cgp" style="min-height:20px"></p><button style="width:100%" onclick="newGroup()">Criar meta em grupo</button></div></div></div>`;
}
function gPrev(){const t=mv($('#cgv'))||0,n=+$('#cgn2').value||0;$('#cgp').textContent=t&&n>=2?`${brl(t)} ÷ ${n} = ${brl(t/n)} por pessoa`:''}
function newGroup(){
 const n=$('#cgn').value.trim(),t=mv($('#cgv')),e=Math.round(+$('#cgn2').value);
 if(!n||!t||!(e>=2&&e<=20)){alert('Preencha nome, valor e de 2 a 20 participantes.');return}
 if(!confirm('Isso substitui a meta em grupo atual. Continuar?'))return;
 S.group={name:n,target:t,dl:$('#cgd').value||null,exp:e,members:[{n:'Você',c:0}],msgs:[{ev:1,t:'Meta criada'}],h:[],inv:Math.random().toString(36).slice(2,10),cel:false};save();render();
}
function contrib(){const v=mv($('#gc'));if(!v)return;const G=S.group;G.members[0].c+=v;G.h.push({u:'Você',v,d:Date.now()});G.msgs.push({ev:1,t:'Você guardou '+brl(v)});save();render()}
function send(){const t=$('#cm').value.trim();if(!t)return;S.group.msgs.push({u:'Você',t});save();render()}
function invite(){const n=$('#inv').value.trim();if(!n)return;const G=S.group;G.members.push({n,c:0});G.exp=Math.max(G.exp,G.members.length);G.msgs.push({ev:1,t:n+' entrou na meta'});save();render()}
const invLink=()=>'https://nexo.app/convite/'+S.group.inv;
function copyInv(){try{navigator.clipboard.writeText(invLink())}catch(e){}$('#cpb').textContent='Link copiado'}
function shareInv(){if(navigator.share)navigator.share({title:'Nexo',text:'Entre na meta '+S.group.name,url:invLink()}).catch(()=>{});else copyInv()}

/* Comemoração do 1º lugar: uma vez por conquista da posição. */
function celeb(){
 const G=S.group,f=ranking(G)[0],win=G.members.length>1&&f.i==0&&f.c>0;
 if(!win){if(G.cel){G.cel=false;save()}return}
 if(G.cel)return;G.cel=true;save();
 const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,d=document.createElement('div');d.className='celeb';
 let h='';if(!rm)for(let i=0;i<28;i++)h+=`<i class="cf" style="left:${Math.random()*100}%;background:${CCOL[i%5]};animation-delay:${(Math.random()*.6).toFixed(2)}s"></i>`;
 d.innerHTML=h+'<div class="cc" role="status">Parabéns! Você foi quem mais contribuiu para essa meta!</div>';
 d.querySelector('.cc').onclick=()=>d.remove();document.body.appendChild(d);setTimeout(()=>d.remove(),5000);
}
