{
const WA='https://wa.me/351963926487?text=';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);

// Menu: painel branco que desce do topo
const hd=$('.hd'),mb=$('.mb'),ov=$('#menu');
const setMenu=o=>{
  ov.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);
  mb.querySelector('.sr').textContent=o?'Fechar o menu':'Abrir o menu';
  document.body.classList.toggle('lock',o);
  if(o)setTimeout(()=>ov.querySelector('nav a').focus(),120);
};
mb.addEventListener('click',()=>setMenu(!ov.classList.contains('open')));
ov.querySelector('.ovb').addEventListener('click',()=>setMenu(false));
ov.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{
  if(!ov.classList.contains('open'))return;
  if(e.key==='Escape'){setMenu(false);mb.focus()}
  if(e.key==='Tab'){ // manter o foco dentro do menu e do botão de fechar
    const f=[mb,...ov.querySelectorAll('.ovp a')],i=f.indexOf(document.activeElement);
    if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}
    else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}
  }
});
// Hora de Maputo no menu
const hora=$('[data-hora]');
if(hora){const fmt=new Intl.DateTimeFormat('pt-PT',{timeZone:'Africa/Maputo',hour:'2-digit',minute:'2-digit'});
  const tick=()=>hora.textContent='Maputo, '+fmt.format(new Date());tick();setInterval(tick,30000)}

// Frases que escurecem palavra a palavra
const rtx=$$('[data-reveal]');
for(const p of rtx){
  const walk=n=>{for(const c of [...n.childNodes]){
    if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))f.append(t);else{const s=document.createElement('span');s.className='w';s.textContent=t;f.append(s)}});c.replaceWith(f)}
    else walk(c)}};
  walk(p);p._w=[...p.querySelectorAll('.w')];
}

// Aparecer ao entrar no ecrã
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.rv').forEach(el=>io.observe(el));

// Números que contam até ao valor
const cnt=$$('[data-count]');
if(cnt.length&&!calm){
  cnt.forEach(el=>el.textContent='0');
  const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,n=+el.dataset.count,t0=performance.now();
    const step=t=>{const k=clamp((t-t0)/1100);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
  cnt.forEach(el=>co.observe(el));
}

// O R que viaja entre os lugares marcados (.slot)
const trav=$('.trav'),slots=$$('[data-slot]');
const moveR=vh=>{
  const S=slots.map(s=>({r:s.getBoundingClientRect(),s})).filter(o=>o.r.width>0);
  if(!S.length){trav.style.opacity=0;return}
  const mid=vh*.5,c=S.map(o=>o.r.top+o.r.height/2);
  let i=-1;for(let k=0;k<S.length;k++)if(c[k]<=mid)i=k;
  let a=S[Math.max(i,0)],b=a,t=0;
  if(i>=0&&i<S.length-1){b=S[i+1];t=ease(clamp((mid-c[i])/Math.max(1,c[i+1]-c[i])))}
  const v=(o,k,d)=>+(o.s.dataset[k]??d);
  const mid2=Math.sin(t*Math.PI); // a meio da viagem o R fica mais pequeno e mais transparente
  const w0=lerp(a.r.width,b.r.width,t),w=w0*(1-mid2*.35),x=lerp(a.r.left,b.r.left,t)+(w0-w)/2,y=lerp(a.r.top,b.r.top,t)+(w0-w)/2;
  const rot=lerp(v(a,'rot',0),v(b,'rot',0),t)+(calm?0:Math.sin(t*Math.PI)*24);
  const sp=lerp(v(a,'sp',0),v(b,'sp',0),t)+(calm?0:Math.sin(t*Math.PI)*.5);
  trav.style.width=trav.style.height=w+'px';
  trav.style.transform=`translate3d(${x}px,${y}px,0) rotate(${rot}deg)`;
  trav.style.opacity=lerp(v(a,'o',1),v(b,'o',1),t)*(1-mid2*.75);
  trav.style.setProperty('--sp',sp.toFixed(3));
};

const hsc=$$('.hsc'),tagS=$$('[data-tags]'),opn=$$('[data-open]');
const pil=$('[data-pillars]'),pli=pil?[...pil.querySelectorAll('.pilt li')]:[];
const wide=matchMedia('(min-width: 801px)');
let tick=false;
const frame=()=>{
  tick=false;
  const vh=innerHeight;
  // cor do cabeçalho conforme a faixa que está por baixo
  const under=document.elementsFromPoint(innerWidth/2,42).find(el=>!el.closest('.hd,.ov')&&el.closest('.dk,.lt'));
  hd.classList.toggle('sc',scrollY>10);
  if(under)hd.dataset.tone=under.closest('.dk,.lt').classList.contains('lt')?'lt':'dk';
  if(trav)moveR(vh);
  for(const s of hsc){
    const tr=s.querySelector('.track');
    if(!wide.matches){tr.style.transform='';continue}
    const r=s.getBoundingClientRect(),k=clamp(-r.top/(r.height-vh));
    tr.style.transform=`translate3d(${-k*(tr.scrollWidth-innerWidth)}px,0,0)`;
  }
  for(const s of tagS){
    const r=s.getBoundingClientRect(),li=s.querySelectorAll('li'),k=clamp(-r.top/(r.height-vh)*1.4+.12);
    const n=Math.ceil(k*li.length);li.forEach((l,i)=>l.classList.toggle('on',i<n));
  }
  for(const f of opn){const r=f.getBoundingClientRect();f.style.setProperty('--k',clamp((vh-r.top)/(vh*.85)).toFixed(3))}
  for(const p of rtx){
    const r=p.getBoundingClientRect(),k=clamp((vh*.9-r.top)/(r.height+vh*.2));
    const n=Math.round(k*p._w.length);p._w.forEach((w,i)=>w.classList.toggle('on',i<n));
  }
  if(pil){
    const r=pil.getBoundingClientRect(),k=clamp(-r.top/(r.height-vh)),on=Math.min(2,Math.floor(k*3));
    if(pil.dataset.on!=String(on)){pil.dataset.on=on;pli.forEach((li,i)=>li.classList.toggle('on',i===on))}
  }
};
const ask=()=>{if(!tick){tick=true;requestAnimationFrame(frame)}};
addEventListener('scroll',ask,{passive:true});
addEventListener('resize',ask);
addEventListener('load',ask);
frame();

// Soluções: recomenda o produto ou serviço conforme as necessidades marcadas
const pick=$('#pick');
if(pick){
  const P={
    f:['Fiscora','A Fiscora trata da facturação, das vendas, do restaurante, das entregas e da gestão. Pode experimentar no plano gratuito.','fiscora.html','Conhecer a Fiscora'],
    c:['CloudHost','A CloudHost trata dos domínios e servidores, com pagamento por M-Pesa ou e-Mola.','cloudhost.html','Conhecer a CloudHost'],
    j:['JurisFlow','O JurisFlow junta processos, prazos, horas, honorários e documentos do escritório. Começa por uma demonstração.','jurisflow.html','Conhecer o JurisFlow'],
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
  const map={fiscora:'Fiscora',cloudhost:'CloudHost',jurisflow:'JurisFlow',software:'Desenvolvimento de software',consultoria:'Consultoria',parcerias:'Parcerias'};
  const sync=()=>{const v=map[location.hash.slice(1)];if(v){const b=form.querySelector(`input[name=assunto][value="${v}"]`);if(b)b.checked=true}};
  sync();
  addEventListener('hashchange',sync);
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const n=$('#nome'),x=$('#msg'),er=$('#err'),bad=!x.value.trim()?x:!n.value.trim()?n:null;
    n.removeAttribute('aria-invalid');
    x.removeAttribute('aria-invalid');
    if(bad){er.textContent=bad===n?'Escreva o seu nome.':'Escreva a sua mensagem.';er.hidden=false;bad.setAttribute('aria-invalid','true');bad.focus();return}
    er.hidden=true;
    const emp=$('#empresa').value.trim(),as=[...form.querySelectorAll('input[name=assunto]:checked')].map(i=>i.value);
    location.href=WA+encodeURIComponent('Olá! Sou '+n.value.trim()+(emp?', da empresa '+emp:'')+'.'+(as.length?'\nAssunto: '+as.join(', '):'')+'\n\n'+x.value.trim());
  });
}
}
