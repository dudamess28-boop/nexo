/* Dados: único ponto de acesso ao estado e ao localStorage.
   Quando existir backend, a troca acontece aqui. */
const def={user:null,income:0,fixed:[],vari:[],goals:[],group:{name:'Viagem dos amigos',target:6000,members:[{n:'Você',c:0},{n:'Ana',c:800},{n:'Bruno',c:500}],msgs:[{u:'Ana',t:'Bora fechar a meta até dezembro! ✈️'}]}};
let S;try{S=JSON.parse(localStorage.getItem('nexo')||'null')||def}catch(e){S=def}
const save=()=>{try{localStorage.setItem('nexo',JSON.stringify(S))}catch(e){}};

/* Autenticação SIMULADA: ponto único para trocar pelo backend. A senha não é guardada. */
const Auth={
 signUp:(n,e,p)=>new Promise(r=>setTimeout(()=>{S.user=n;S.email=e;S.account={name:n,email:e};if(!S.profile)S.onboarding=true;save();r({ok:true})},700)),
 signIn:(e,p)=>new Promise(r=>setTimeout(()=>{const a=S.account;S.user=(a&&a.email==e)?a.name:e.split('@')[0];S.email=e;if(!S.profile)S.onboarding=true;save();r({ok:true})},700)),
 signOut:()=>{S.user=null;save()}
};
