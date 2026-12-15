{
const WA='https://wa.me/351963926487?text=';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

// Menu em ecrã inteiro
const hd=$('.hd'),mb=$('.mb'),ov=$('#menu');
const setMenu=o=>{ov.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);document.body.classList.toggle('lock',o);if(o)setTimeout(()=>ov.querySelector('a').focus(),60)};
mb.addEventListener('click',()=>setMenu(!ov.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('open')){setMenu(false);mb.focus()}});
ov.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});

// Frases que escurecem palavra a palavra
const rtx=$$('[data-reveal]');
for(const p of rtx){
  const walk=n=>{for(const c of [...n.childNodes]){
    if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))f.append(t);else{const s=document.createElement('span');s.className='w';s.textContent=t;f.append(s)}});c.replaceWith(f)}
    else walk(c)}};
  walk(p);p._w=[...p.querySelectorAll('.w')];
}

// Aparecer ao entrar no ecrã
$$('[data-pop] li').forEach((li,i)=>li.style.setProperty('--i',i));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.rv,[data-pop]').forEach(el=>io.observe(el));

// Números que contam até ao valor quando aparecem
const cnt=$$('[data-count]');
if(cnt.length&&!calm){
  cnt.forEach(el=>el.textContent='0');
  const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,n=+el.dataset.count,t0=performance.now();
    const step=t=>{const k=clamp((t-t0)/1100);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
  cnt.forEach(el=>co.observe(el));
}

// Barra "Nesta página": marca a secção que está à vista
const sub=$$('.sub a');
if(sub.length){
  const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.id;sub.forEach(a=>{const on=a.hash==='#'+id;a.classList.toggle('on',on);if(on){a.setAttribute('aria-current','location');a.parentElement.scrollTo({left:a.offsetLeft-60,behavior:calm?'auto':'smooth'})}else a.removeAttribute('aria-current')})}}),{rootMargin:'-35% 0px -60% 0px'});
  sub.forEach(a=>{const t=document.getElementById(a.hash.slice(1));if(t)so.observe(t)});
}

const heroR=$('.hero .hr3d'),pil=$('[data-pillars]'),pli=pil?[...pil.querySelectorAll('li')]:[];
let tick=false;
const frame=()=>{
  tick=false;
  const vh=innerHeight;
  hd.classList.toggle('sc',scrollY>8);
  // cor do cabeçalho conforme a faixa que está por baixo
  const under=document.elementsFromPoint(innerWidth/2,38).find(el=>!el.closest('.hd')&&el.closest('.dk,.lt'));
  if(under)hd.dataset.tone=under.closest('.dk,.lt').classList.contains('lt')?'lt':'dk';
  if(calm)return;
  if(heroR)heroR.style.setProperty('--sp',clamp(scrollY/vh*.9).toFixed(3));
  for(const p of rtx){
    const r=p.getBoundingClientRect(),k=clamp((vh*.92-r.top)/(r.height+vh*.12));
    const n=Math.round(k*p._w.length);p._w.forEach((w,i)=>w.classList.toggle('on',i<n));
  }
  if(pil){
    const r=pil.getBoundingClientRect(),k=clamp(-r.top/(r.height-vh)),on=Math.min(2,Math.floor(k*3));
    if(pil.dataset.on!=String(on)){pil.dataset.on=on;pli.forEach((li,i)=>li.classList.toggle('on',i===on))}
  }
};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});
addEventListener('resize',frame);
frame();

// Soluções: recomenda o produto ou serviço conforme as necessidades marcadas
const pick=$('#pick');
if(pick){
  const P={
    f:['Fiscora','A Fiscora trata da facturação, das vendas, do restaurante, das entregas e da gestão. Pode experimentar no plano gratuito.','fiscora.html','Conhecer a Fiscora'],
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
