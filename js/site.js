{
const WA='https://wa.me/351963926487?text=';
const $=s=>document.querySelector(s);

const btn=$('.mbtn'),nav=$('.nav');
btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.textContent=o?'Fechar':'Menu'});

// Soluções: recomenda o produto conforme as necessidades marcadas
const pick=$('#pick');
if(pick){
  const draw=()=>{
    const on=[...pick.querySelectorAll('input:checked')],f=on.some(i=>i.dataset.p==='f'),c=on.some(i=>i.dataset.p==='c');
    const t=$('#r-t'),d=$('#r-d'),l=$('#r-l'),w=$('#r-w');
    if(!on.length){t.textContent='Marque o que precisa';d.textContent='A recomendação aparece aqui.';l.hidden=w.hidden=true;return}
    t.textContent=f&&c?'Fiscora + CloudHost':f?'Fiscora':'CloudHost';
    d.textContent=f&&c?'A Fiscora trata da gestão do negócio e a CloudHost dos domínios e servidores. São contas separadas.':f?'Tudo o que marcou faz-se na Fiscora. Pode experimentar no plano gratuito, com 5 facturas por mês.':'Tudo o que marcou trata-se na CloudHost, com pagamento por M-Pesa ou e-Mola.';
    l.hidden=f&&c;
    l.href=f?'fiscora.html':'cloudhost.html';
    l.textContent=f?'Conhecer a Fiscora':'Conhecer a CloudHost';
    w.hidden=false;
    w.href=WA+encodeURIComponent('Olá! Vi o site da Resolve Holdings e preciso de:\n'+on.map(i=>'- '+i.value).join('\n'));
  };
  pick.addEventListener('change',draw);
  draw();
}

// Contacto: prepara a mensagem e abre o WhatsApp
const form=$('#cf');
if(form){
  const subj=$('#assunto'),map={fiscora:'Fiscora',cloudhost:'CloudHost',parcerias:'Parcerias'};
  const sync=()=>{const v=map[location.hash.slice(1)];if(v)subj.value=v};
  sync();
  addEventListener('hashchange',sync);
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const n=$('#nome'),x=$('#msg'),er=$('#err'),bad=!n.value.trim()?n:!x.value.trim()?x:null;
    n.removeAttribute('aria-invalid');
    x.removeAttribute('aria-invalid');
    if(bad){er.textContent=bad===n?'Escreva o seu nome.':'Escreva a sua mensagem.';er.hidden=false;bad.setAttribute('aria-invalid','true');bad.focus();return}
    er.hidden=true;
    const emp=$('#empresa').value.trim();
    location.href=WA+encodeURIComponent('Olá! Sou '+n.value.trim()+(emp?', da empresa '+emp:'')+'.\nAssunto: '+subj.value+'\n\n'+x.value.trim());
  });
}
}
