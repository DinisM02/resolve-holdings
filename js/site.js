{
const WA='https://wa.me/351963926487?text=';
const $=s=>document.querySelector(s);

const btn=$('.mbtn'),nav=$('.nav');
btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.textContent=o?'Fechar':'Menu'});

// Soluções: recomenda o produto ou serviço conforme as necessidades marcadas
const pick=$('#pick');
if(pick){
  const P={
    f:['Fiscora','A Fiscora trata da facturação e da gestão. Pode experimentar no plano gratuito, com 5 facturas por mês.','fiscora.html','Conhecer a Fiscora'],
    c:['CloudHost','A CloudHost trata dos domínios e servidores, com pagamento por M-Pesa ou e-Mola.','cloudhost.html','Conhecer a CloudHost'],
    s:['Software à medida','Desenvolvemos o que é específico da sua empresa. Começa por uma conversa e uma proposta escrita.','servicos.html#software','Ver os serviços'],
    k:['Consultoria','Na consultoria ajudamos a comparar opções antes de investir.','servicos.html#consultoria','Ver a consultoria']
  };
  const draw=()=>{
    const on=[...pick.querySelectorAll('input:checked')],r=Object.keys(P).filter(k=>on.some(i=>i.dataset.p===k)).map(k=>P[k]);
    const t=$('#r-t'),d=$('#r-d'),l=$('#r-l'),w=$('#r-w');
    if(!r.length){t.textContent='Marque o que precisa';d.textContent='A recomendação aparece aqui.';l.hidden=w.hidden=true;return}
    t.textContent=r.map(p=>p[0]).join(' + ');
    d.textContent=r.map(p=>p[1]).join(' ');
    l.hidden=r.length>1;
    l.href=r[0][2];
    l.textContent=r[0][3];
    w.hidden=false;
    w.href=WA+encodeURIComponent('Olá! Vi o site da Resolve Holdings e preciso de:\n'+on.map(i=>'- '+i.value).join('\n'));
  };
  pick.addEventListener('change',draw);
  draw();
}

// Contacto: prepara a mensagem e abre o WhatsApp
const form=$('#cf');
if(form){
  const subj=$('#assunto'),map={fiscora:'Fiscora',cloudhost:'CloudHost',software:'Desenvolvimento de software',consultoria:'Consultoria',parcerias:'Parcerias'};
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
