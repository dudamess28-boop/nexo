/* Utilitários: seletor, formatação em R$, escape de HTML e cálculos simples. */
const $=s=>document.querySelector(s);
const brl=n=>'R$ '+Number(n).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const sum=a=>a.reduce((x,y)=>x+y.v,0);
const pct=(a,b)=>Math.min(100,b?a/b*100:0);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* Máscara de moeda: mm() formata o campo, mv() lê o valor (null se vazio). */
const mm=el=>{const d=el.value.replace(/\D/g,'').slice(0,11);el.value=d?brl(d/100):''};
const mv=el=>{const d=el.value.replace(/\D/g,'');return d?d/100:null};
/* Avatares: salvos só como identificador. Os ícones 3D entram quando a referência chegar. */
const AVATARS=[['sol','☀','#FFC857','#FF8A4C'],['lua','☾','#FF8A4C','#FF4D8D'],['flor','✿','#FF4D8D','#FFC857'],['estrela','✦','#FFC857','#FF4D8D'],['onda','≈','#FF4D8D','#FF8A4C'],['raio','✧','#FF8A4C','#FFC857'],['gota','◆','#FF4D8D','#FF8A4C'],['nexo','✺','#FFC857','#FF8A4C']];
const avTile=(id,size)=>{const a=AVATARS.find(x=>x[0]==id);return `<div class="av" style="width:${size}px;height:${size}px;font-size:${Math.round(size*.45)}px;background:${a?`linear-gradient(135deg,${a[2]},${a[3]})`:'var(--g)'}">${a?a[1]:esc(S.user[0].toUpperCase())}</div>`};
const avatar=(size=34)=>avTile(S.profile&&S.profile.avatar,size);
