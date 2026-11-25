/* Cadastro e entrada (simulados via Auth em store.js). */
let authMode='in';
function loginView(){
 const up=authMode=='up';
 return `<div class="login"><h1 class="logo">NEXO</h1><p class="sub">SMART FINANCE</p>
 <div class="tabs" style="margin:var(--s4) 0 var(--s3)"><button class="${up?'o':''}" onclick="setAuth('in')">Entrar</button><button class="${up?'':'o'}" onclick="setAuth('up')">Criar conta</button></div>
 <form onsubmit="return authSubmit(event)" novalidate>
 ${up?'<input id="ln" placeholder="Nome" autocomplete="name">':''}
 <input id="le" type="email" placeholder="E-mail" autocomplete="email">
 <input id="lp" type="password" placeholder="Senha" autocomplete="${up?'new-password':'current-password'}">
 ${up?'<input id="lc" type="password" placeholder="Confirmar senha" autocomplete="new-password">':''}
 <p class="err" id="lerr" role="alert"></p>
 <button type="submit" id="lbtn" style="width:100%">${up?'Criar conta':'Entrar'}</button></form>
 ${up?'':'<button class="link" onclick="$(\'#lerr\').textContent=\'Recuperação de senha chega com a autenticação real.\'">Esqueci minha senha</button>'}</div>`;
}
function setAuth(m){authMode=m;render()}
function authSubmit(ev){
 ev.preventDefault();
 const up=authMode=='up',n=up?$('#ln').value.trim():'',e=$('#le').value.trim(),p=$('#lp').value,err=t=>{$('#lerr').textContent=t;return false};
 if(up&&!n)return err('Informe seu nome.');
 if(!/^\S+@\S+\.\S+$/.test(e))return err('Digite um e-mail válido.');
 if(p.length<6)return err('A senha precisa ter pelo menos 6 caracteres.');
 if(up&&p!==$('#lc').value)return err('As senhas não coincidem.');
 const b=$('#lbtn');b.disabled=true;b.textContent='Aguarde…';err('');
 (up?Auth.signUp(n,e,p):Auth.signIn(e,p)).then(()=>{tab='home';render()});
 return false;
}
