// Gera as páginas do site. Uso: node tools/build.js
// Quando houver domínio próprio, mude apenas SITE.
const fs=require('fs'),path=require('path');
const SITE='https://dinism02.github.io/resolve-holdings/';
const WA='https://wa.me/351963926487',WAT='+351 963 926 487',TEL='+258 86 915 4483',TELH='tel:+258869154483';
const HOJE=new Date().toISOString().slice(0,10);
const OUT=path.join(__dirname,'..');
// ?v= muda quando o ficheiro muda, para o browser não misturar HTML novo com CSS antigo
const V=f=>f+'?v='+require('crypto').createHash('sha1').update(fs.readFileSync(path.join(OUT,f))).digest('hex').slice(0,8);
const MK='<svg viewBox="10 10 80 80" aria-hidden="true"><rect x="10" y="10" width="24" height="80" rx="3" fill="currentColor"/><path d="M40 10H58A22 22 0 0 1 58 54H40Z" fill="currentColor"/><path d="M40 60H63L90 90H67Z" fill="#ff5a1f"/></svg>';
const BRAND=`<a class="brand" href="index.html" aria-label="Resolve Holdings, início">${MK}<span><b>Resolve</b><small>Holdings</small></span></a>`;
const AR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h19m-7-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
const NAV=[['index.html','Início'],['servicos.html','Serviços'],['fiscora.html','Fiscora'],['cloudhost.html','CloudHost'],['jurisflow.html','JurisFlow'],['solucoes.html','Soluções'],['sobre.html','Sobre'],['contacto.html','Contacto']];
// Site do JurisFlow: quando tiver domínio próprio, mude apenas aqui
const JF='https://jurisflow.158-220-74-224.sslip.io/';
const url=f=>SITE+(f==='index.html'?'':f);
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
// Botão: caixa com o texto e o quadrado da seta, como duas peças
const go=(h,t,c='')=>`<a class="go ${c}" href="${h}"><span>${t}</span><i>${AR}</i></a>`;

// Ícones dos serviços: três peças cada, com a última em laranja, como no símbolo
const ICO={
sites:'<path d="M10 10H90V28H10ZM10 34H60V90H10Z" fill="currentColor"/><path d="M66 34H90V90H66Z" fill="#ff5a1f"/>',
apps:'<path d="M10 10H62V68H10ZM10 74H33V90H10Z" fill="currentColor"/><path d="M39 74H62V90H39Z" fill="#ff5a1f"/>',
sistemas:'<path d="M10 56H32V90H10ZM39 34H61V90H39Z" fill="currentColor"/><path d="M68 10H90V90H68Z" fill="#ff5a1f"/>',
integracoes:'<path d="M10 26H36V74H10ZM64 26H90V74H64Z" fill="currentColor"/><path d="M42 42H58V58H42Z" fill="#ff5a1f"/>',
consultoria:'<path d="M10 10H90V34H10ZM10 40H90V64H10Z" fill="currentColor"/><path d="M22 70H46L22 90Z" fill="#ff5a1f"/>'};
const ico=(k,c='ico')=>`<svg class="${c}" viewBox="10 10 80 80" aria-hidden="true">${ICO[k]}</svg>`;
const SERV=[
['sites','Sites','Sites institucionais, lojas online e portais, preparados para telemóvel.'],
['apps','Aplicações móveis','Aplicações para os seus clientes ou para a sua equipa usar no terreno.'],
['sistemas','Sistemas de gestão','Um sistema com as regras da sua empresa, quando um produto pronto não chega.'],
['integracoes','Integrações','Ligamos os sistemas que já usa, para os dados não serem escritos duas vezes.']];
// Desenhos de linha para os passos: as peças do R em contorno
const LINE={
a:'<rect x="34" y="14" width="22" height="72" fill="none"/><circle cx="74" cy="30" r="6" fill="#ff5a1f" stroke="none"/>',
b:'<rect x="18" y="14" width="18" height="72" fill="#dfe6ff"/><path d="M44 14H62A22 22 0 0 1 62 58H44Z" fill="none"/>',
c:'<path d="M26 54H52L80 86H54Z" fill="none"/><path d="M34 46H60L88 78H62Z" fill="#ff5a1f" stroke="none" opacity=".85"/>',
d:'<rect x="14" y="14" width="20" height="72" fill="none"/><path d="M40 14H58A20 20 0 0 1 58 54H40Z" fill="none"/><path d="M40 60H62L86 86H64Z" fill="#ff5a1f" stroke="none"/>'};
const line=k=>`<svg class="ln" viewBox="0 0 100 100" aria-hidden="true">${LINE[k]}</svg>`;

// O R em 3D (tools/imagens.js) e o lugar onde ele pousa ao descer a página
const R3D=(cls='')=>`<div class="r3d ${cls}" aria-hidden="true"><img src="img/3d/r-sombra.webp" alt="" class="l0"><img src="img/3d/r-claro-base.webp" alt="" class="l1"><img src="img/3d/r-claro-arco.webp" alt="" class="l2"><img src="img/3d/r-avanco.webp" alt="" class="l3"></div>`;
const stop=w=>slot('st '+w,0,0,0);
const slot=(cls='',rot=0,sp=0,o=1)=>`<div class="slot ${cls}" data-slot data-rot="${rot}" data-sp="${sp}" data-o="${o}" aria-hidden="true"></div>`;

const FOTO={
loja:'Dona de uma mercearia a registar uma venda num tablet ao balcão',
restaurante:'Empregado de restaurante a registar um pedido no telemóvel',
entregas:'Estafeta de mota com caixa de entregas a consultar o telemóvel',
equipa:'Equipa a planear um projecto com notas autocolantes e um portátil',
consultoria:'Consultor a explicar um plano a um empresário, à mesa',
servidores:'Servidores num centro de dados, com luzes azuis',
facturas:'Contabilista a emitir facturas no portátil'};
// Se a fotografia ainda não existir, usa uma peça da marca
const ph=(k,cls='',eager=false)=>{const lz=eager?' fetchpriority="high"':' loading="lazy"';
if(fs.existsSync(path.join(OUT,'img/fotos',k+'.webp')))return `<img class="ph ${cls}" src="img/fotos/${k}.webp" srcset="img/fotos/${k}-720.webp 720w, img/fotos/${k}.webp 1344w" sizes="(max-width:800px) 100vw, 50vw" width="1344" height="768" alt="${FOTO[k]}"${lz}>`;
return `<span class="ph alt ${k} ${cls}" aria-hidden="true"><img src="img/3d/${k==='facturas'?'peca-arco':'peca-avanco'}.webp" alt=""${lz}></span>`;};
// Fundador: retrato a preto e branco que ganha cor ao passar o rato
const FUND={nome:'Dinis Matavele',cargo:'Fundador',img:'img/equipa/dinis-matavele'};
const fundImg=(sizes='(max-width:700px) 90vw, 420px')=>`<img class="fdi" src="${FUND.img}.webp" srcset="${FUND.img}-400.webp 400w, ${FUND.img}.webp 640w" sizes="${sizes}" width="640" height="800" alt="Retrato de ${FUND.nome}, fundador da Resolve Holdings" loading="lazy">`;
const SHF='<img class="shot" src="img/fiscora.webp" width="1400" height="708" loading="lazy" alt="Página inicial da Fiscora">';
const SHC='<img class="shot" src="img/cloudhost.webp" width="1400" height="708" loading="lazy" alt="Página inicial da CloudHost">';
const SHJ='<img class="shot" src="img/jurisflow.webp" width="1400" height="708" loading="lazy" alt="Página inicial do JurisFlow">';

// Dados estruturados (schema.org), para o Google perceber quem é a empresa
const ORG={'@type':'Organization','@id':SITE+'#org',name:'Resolve Holdings',alternateName:'Resolve',url:SITE,logo:SITE+'logo/png/resolve-marca-512px.png',image:SITE+'img/partilha.png',
description:'Grupo de tecnologia moçambicano: software à medida, consultoria e as plataformas Fiscora, CloudHost e JurisFlow.',
areaServed:{'@type':'Country',name:'Moçambique'},knowsLanguage:'pt',
contactPoint:[{'@type':'ContactPoint',telephone:'+258869154483',contactType:'customer service',areaServed:'MZ',availableLanguage:['Portuguese']},{'@type':'ContactPoint',telephone:'+351963926487',contactType:'sales',areaServed:'MZ',availableLanguage:['Portuguese']}],
brand:[{'@type':'Brand',name:'Fiscora',url:'https://fiscora.cloud'},{'@type':'Brand',name:'CloudHost',url:'https://cloudhosthere.com'},{'@type':'Brand',name:'JurisFlow',url:JF}],
founder:{'@type':'Person','@id':SITE+'#fundador',name:FUND.nome,jobTitle:FUND.cargo,image:SITE+FUND.img+'.webp',url:SITE+'sobre.html#equipa',worksFor:{'@id':SITE+'#org'}},
knowsAbout:['Desenvolvimento de software','Consultoria em tecnologia','Facturação','Servidores VPS','Domínios','Aplicações móveis','Sistemas de gestão','Gestão de escritórios de advogados']};
const crumbs=(file,name)=>({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Início',item:SITE},...(file==='index.html'?[]:[{'@type':'ListItem',position:2,name,item:url(file)}])]});
const FAQ=[
['Preciso de cartão ou de conta em dólares?','Não. A CloudHost recebe em metical por M-Pesa ou e-Mola, e os planos da Fiscora estão em meticais.'],
['Posso experimentar a Fiscora sem pagar?','Sim. O plano gratuito permite emitir 5 facturas por mês, com 1 utilizador.'],
['Quanto custa um software à medida?','Depende do que for preciso. Depois de uma conversa, recebe uma proposta escrita com o que será feito, o prazo e o preço, antes de começar.'],
['A Fiscora serve para restaurantes?','Sim. Tem módulos para mesas, comandas, cozinha, take-away e pedidos por WhatsApp ou código QR. Os módulos disponíveis dependem do plano.'],
['Têm alguma solução para escritórios de advogados?','Sim, o JurisFlow. Junta processos, prazos, horas, honorários e documentos do escritório num só lugar. Começa por uma demonstração.'],
['Como falo convosco?','Por WhatsApp, no '+WAT+', ou por chamada, no '+TEL+'. Atendemos em português.']];
const faqOf=L=>({'@type':'FAQPage',mainEntity:L.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
const faqLD=faqOf(FAQ);

const page=({file,title,desc,name,kw,ld=[],body})=>{
const graph={'@context':'https://schema.org','@graph':[ORG,{'@type':'WebSite','@id':SITE+'#site',url:SITE,name:'Resolve Holdings',inLanguage:'pt-MZ',publisher:{'@id':SITE+'#org'}},{'@type':'WebPage','@id':url(file)+'#pagina',url:url(file),name:title,description:desc,inLanguage:'pt-MZ',isPartOf:{'@id':SITE+'#site'},about:{'@id':SITE+'#org'},primaryImageOfPage:SITE+'img/partilha.png'},crumbs(file,name),...ld]};
const four=file==='404.html';
return `<!DOCTYPE html>
<html lang="pt-MZ">
<head>
<meta charset="utf-8">
<title>${title}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${esc(desc)}">
<meta name="keywords" content="${esc(kw||'Resolve Holdings, software Moçambique, desenvolvimento de software Maputo, consultoria em tecnologia, Fiscora, CloudHost, JurisFlow, facturação Moçambique, VPS Moçambique, software para advogados, M-Pesa, e-Mola')}">
<meta name="author" content="Resolve Holdings">
<meta name="robots" content="${four?'noindex, follow':'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}">
<meta name="theme-color" content="#070b2e">
<meta name="geo.region" content="MZ">
<meta name="geo.placename" content="Moçambique">
${four?`<base href="${SITE}">`:`<link rel="canonical" href="${url(file)}">
<link rel="alternate" hreflang="pt-MZ" href="${url(file)}">
<link rel="alternate" hreflang="x-default" href="${url(file)}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Resolve Holdings">
<meta property="og:locale" content="pt_MZ">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url(file)}">
<meta property="og:image" content="${SITE}img/partilha.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Logótipo da Resolve Holdings e o símbolo R em três peças">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}img/partilha.png">
<meta name="twitter:image:alt" content="Logótipo da Resolve Holdings e o símbolo R em três peças">
<link rel="icon" href="logo/resolve-icone-app.svg" type="image/svg+xml">
<link rel="icon" href="logo/png/resolve-icone-app-32px.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="img/icone-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="${V('css/site.css')}">
<script type="application/ld+json">${JSON.stringify(graph)}</script>
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#conteudo">Saltar para o conteúdo</a>
<header class="hd" data-tone="dk"><div class="bar">
${BRAND}
<div class="hr">${go('contacto.html','Falar connosco','sm out')}
<button class="mb" type="button" aria-expanded="false" aria-controls="menu"><span class="sr">Abrir o menu</span><i></i><i></i><i></i></button></div>
</div></header>
<div class="ov" id="menu" role="dialog" aria-modal="true" aria-label="Menu">
<div class="ovp"><div class="ovi">
<div class="ovf">${ph('equipa','',false)}</div>
<nav aria-label="Principal"><ul>${NAV.map(([h,t])=>`<li><a href="${h}"${h===file?' aria-current="page"':''}>${t}</a></li>`).join('')}</ul></nav>
<div class="ovc"><p><span>WhatsApp</span><a href="${WA}">${WAT}</a></p><p><span>Chamadas</span><a href="${TELH}">${TEL}</a></p></div>
<div class="ova">${go('contacto.html','Falar connosco','solid')}<p class="hora" data-hora>Maputo</p></div>
</div></div>
<button class="ovb" type="button" tabindex="-1" aria-label="Fechar o menu"></button>
</div>
<div class="trav" aria-hidden="true">${R3D()}</div>
<main id="conteudo">${body}
</main>
<footer class="ft aur dk"><div class="in">
<div class="fg">
<nav aria-label="Rodapé"><ul>${NAV.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul></nav>
<ul class="fgr"><li><a href="https://fiscora.cloud">fiscora.cloud</a></li><li><a href="https://cloudhosthere.com">cloudhosthere.com</a></li><li><a href="${JF}">Site do JurisFlow</a></li><li><a href="sobre.html#parcerias">Parcerias</a></li><li><a href="identidade.html">Identidade visual</a></li></ul>
<div class="fq"><p>Tem uma tarefa que gostava de resolver?</p>${go('contacto.html','Falar connosco')}<p class="fc"><a href="${WA}">WhatsApp ${WAT}</a><a href="${TELH}">Chamadas ${TEL}</a></p></div>
</div>
<p class="giant" aria-hidden="true">RES<span>OLVE</span></p>
<p class="fin"><span>© 2026 Resolve Holdings. Algumas fotografias são ilustrativas.</span><span>Feito em Moçambique</span></p>
</div></footer>
<script src="${V('js/site.js')}"></script>
</body>
</html>
`;};

// Componentes
const hero=(eyebrow,h1,lead,acts,side,cls='')=>`
<section class="hero aur dk ${cls}"><div class="in hg">
<div class="ht"><p class="eb">${eyebrow}</p><h1>${h1}</h1>${lead?`<p class="lead">${lead}</p>`:''}${acts?`<div class="acts">${acts}</div>`:''}</div>
<div class="hs">${side||slot('big',-8,0)}</div>
</div></section>`;
const reveal=(t,id='')=>`
<section class="stmt aur lt"${id?` id="${id}"`:''}><div class="in">${slot('sm',6,.15)}<p class="rtx" data-reveal>${t}</p></div></section>`;
const label=t=>`<p class="lbl">${t}</p>`;
const head=(eb,h,p='')=>`<div class="sh"><p class="eb">${eb}</p><h2>${h}</h2>${p?`<p class="lead">${p}</p>`:''}</div>`;
const rows=a=>`<ul class="rows">${a.map(([t,d])=>`\n<li class="rv"><h3>${t}</h3><p>${d}</p></li>`).join('')}\n</ul>`;
const grid=(a,cls='')=>`<ul class="grid ${cls}">${a.map(([t,d,i],n)=>`\n<li class="rv">${i||`<span class="num">${String(n+1).padStart(2,'0')}</span>`}<h3>${t}</h3><p>${d}</p></li>`).join('')}\n</ul>`;
const steps=(a,eb)=>`
<section class="steps soft"><div class="in">${slot('xs',0,.1)}${label(eb)}
<ol>${a.map(([t,d,k])=>`\n<li class="rv">${line(k)}<h3>${t}</h3><p>${d}</p></li>`).join('')}\n</ol></div></section>`;
const close=(h,p,a)=>`
<section class="close aur lt"><div class="in">${slot('sm',-4,0)}<p class="rtx big" data-reveal>${h}</p>${p?`<p class="lead">${p}</p>`:''}<div class="acts">${a}</div></div></section>`;
// Painéis que deslizam na horizontal enquanto a página desce
const hscroll=(eb,h,items)=>`
<section class="hsc dk" style="--n:${items.length}"><div class="pin"><div class="track">
<div class="pn intro aur"><p class="eb">${eb}</p><h2>${h}</h2>${slot('md',10,.25)}</div>
${items.map(([t,d,href,vis])=>`<a class="pn" href="${href}"><div class="pt aur"><p>${d}</p><h3>${t}</h3><i>${AR}</i></div><div class="pv">${vis}</div></a>`).join('\n')}
</div></div></section>`;
const art=k=>`<span class="art aur">${ico(k,'big')}</span>`;
// Etiquetas que vão aparecendo à volta do R
const tags=(eb,h,list,link)=>`
<section class="tg lt" data-tags><div class="pin"><div class="in">
<p class="eb">${eb}</p><h2>${h}</h2>
<ul>${list.map(t=>`<li>${t}</li>`).join('')}</ul>
${slot('md',-6,0)}
${link?`<p class="tgl">${link}</p>`:''}
</div></div></section>`;
// Frase com fotografia que se abre ao descer
const story=(h,p,k)=>`
<section class="story lt"><div class="in sg">${slot('sm',4,.1)}<div><h2>${h}</h2><p class="lead">${p}</p></div></div>
<figure class="opn" data-open>${ph(k)}</figure></section>`;
const faq=a=>`<div class="faq">${a.map(([q,r])=>`\n<details class="rv"><summary>${q}</summary><p>${r}</p></details>`).join('')}\n</div>`;
const marquee=t=>`<p class="mq" aria-hidden="true"><span>${(t+' · ').repeat(6)}</span><span>${(t+' · ').repeat(6)}</span></p>`;
const usos=[
['loja','Lojas e mercearias','Vendas rápidas ao balcão, stock com alertas e fecho de caixa no fim do dia.'],
['restaurante','Restaurantes e take-away','Mesas, comandas, cozinha e pedidos por WhatsApp ou código QR.'],
['entregas','Negócios com entregas','Estafetas, zonas de entrega e acerto de contas no fim do turno.']];
const usoCards=href=>`<div class="usos">${usos.map(([k,t,d])=>`<a class="uso rv" href="${href}">${ph(k)}<h3>${t}</h3><p>${d}</p></a>`).join('')}</div>`;

const MODS=[['Facturação','Facturas, vendas a dinheiro, notas de crédito e fiados, com IVA e descontos.'],['Vendas e POS','Caixa, vendas rápidas ao balcão e fundo de caixa.'],['Restaurante','Mesas, comandas, cozinha e take-away.'],['Pedidos e menu digital','Pedidos por WhatsApp ou código QR, com o estado de cada um.'],['Estafetas e entregas','Atribuição de entregas, zonas e acerto de contas com estafetas.'],['Stock e catálogo','Inventário, compras, lotes, contagens, quebras, lojas e transferências, combos, cupões e promoções.'],['Clientes e CRM','Clientes ligados à facturação, com visão 360°, histórico e métricas.'],['Fecho e tesouraria','Fundo de caixa, fecho diário e mensal e relatório de turno.'],['Relatórios e auditoria','Relatórios mensais e anuais, análises avançadas e registo de quem fez o quê.'],['Folha de pagamento','Funcionários, salários e pagamentos da equipa.'],['Dashboard','Facturação, cobrança e actividade da equipa em tempo real.'],['Configurações','Dados da empresa, logótipo, moeda e métodos de pagamento.']];
// Fiscora: ecrãs reais da aplicação, com a loja de demonstração do site do produto (Dezembro de 2026).
// O do dashboard é um fotograma do vídeo do site, cortado acima do gráfico.
const FZF=[
['Caixa','Venda rápida, sem burocracia.','Procure o artigo ou leia o código de barras, junte-o ao carrinho e escolha como o cliente paga. A venda fica registada como venda a dinheiro ou como factura.',['Código de barras','Dinheiro, M-Pesa ou e-Mola','Pagamento misto','Venda a fiado'],'caixa',1440,900,'Caixa da Fiscora com artigos, carrinho e meios de pagamento'],
['Stock','Cada venda actualiza o stock.','O catálogo mostra o código, o preço e a quantidade de cada artigo. Importe a lista de artigos, carregue as fotografias de uma vez, crie combos e acerte o stock depois de uma contagem.',['Importar artigos','Fotos em massa','Combos','Acerto de stock'],'stock',1440,900,'Gestão de stock da Fiscora com o catálogo de artigos, preços e quantidades'],
['Dashboard','Quanto entrou e quanto falta cobrar.','O dashboard junta o total recebido, o valor por cobrar, as facturas emitidas, os artigos abaixo do stock mínimo e a receita e o lucro do mês.',['Total recebido','A cobrar','Stock crítico','Receita do mês'],'dashboard',1280,556,'Dashboard da Fiscora com o total recebido, o valor a cobrar e o stock crítico']];
const VPS=[['Starter',4,8,100,13],['Plus',6,12,200,18],['Business',8,24,300,32],['Pro',12,48,400,52],['Advanced',16,64,500,72],['Elite',18,96,600,92]];
// JurisFlow: textos e ecrãs do site do produto (Dezembro de 2026)
const JFF=[
['Processos e prazos','Nenhum prazo esquecido.','Abra um processo e as tarefas são criadas a partir do modelo da área, com as datas certas. A agenda junta audiências e prazos, e os processos parados geram alerta.',['Modelos de tarefas','Agenda','Alertas','Lembretes por e-mail'],'tarefas',1580,1060,'Modelo de tarefas aplicado a um novo processo'],
['Conflito de interesses','Verifique antes de aceitar.','Ao registar um cliente, o nome e o NUIT são comparados com as partes contrárias de todos os processos abertos. Para avançar, o motivo fica registado na auditoria.',['Nome e NUIT','Motivo obrigatório','Auditoria'],'conflito',1200,860,'Aviso de possível conflito de interesses ao registar um cliente'],
['Horas e honorários','Cada hora, cobrada.','Um cronómetro sempre visível regista o tempo por processo. As horas passam a nota de honorários, com prestações e pagamentos por M-Pesa, e-Mola, banco ou numerário.',['Cronómetro','Nota de honorários','Prestações','Relatórios'],'nota-horas',1580,1220,'Nota de honorários criada a partir das horas registadas'],
['Documentos','Minutas em segundos.','Modelos com campos automáticos, como o cliente, o NUIT e o número do processo, geram procurações, requerimentos e cartas prontas em PDF. As digitalizações passam por leitura de texto (OCR).',['Modelos','PDF','Anexos','OCR'],'documento',1580,1060,'Novo documento gerado a partir de um modelo'],
['Equipa e permissões','Cada um vê o que lhe compete.','Sócio, advogado, financeiro ou secretariado: cada função tem permissões aplicadas no servidor, não apenas escondidas no ecrã. Cada alteração importante fica no histórico.',['Funções','Convites por e-mail','Auditoria'],'matriz',1600,711,'Matriz de permissões por função']];
const JFM=[['Painel','Prazos da semana, tarefas, processos activos e valores a receber à primeira vista.'],['Clientes','Particulares e empresas, com NUIT, contactos e todos os processos associados.'],['Processos','Referência automática, área, tribunal, parte contrária, estado e responsável.'],['Agenda','Audiências, reuniões e prazos, exportáveis para o Google ou o Outlook.'],['Tarefas','Atribuídas por pessoa, com modelos por área de prática.'],['Registo de horas','Manual ou por cronómetro, com valor por hora.'],['Honorários','Notas de honorários, prestações e pagamentos parciais.'],['Documentos','Modelos com campos automáticos, PDF, anexos e OCR.'],['Relatórios','Horas, receita e valores em atraso, exportáveis em CSV.'],['Equipa','Funções e permissões por pessoa, aplicadas no servidor.'],['Auditoria','Registo de quem fez o quê e quando.'],['Exportação','Os dados do escritório são seus: exportação completa quando quiser.']];
const JFA=['Contencioso cível','Laboral','Comercial','Família e menores','Imobiliário','Terras e DUAT','Administrativo','Fiscal','Societário','Contratos','Penal','Sucessões','Bancário e seguros','Propriedade intelectual','Migração','Ambiente'];
const JFS=[['Dados separados por escritório','Cada escritório tem o seu espaço isolado. Nenhum outro cliente da plataforma vê os seus dados.'],['Ligação cifrada','Todo o acesso é feito por HTTPS, com sessões protegidas. As palavras-passe nunca são guardadas em texto simples.'],['Cópias de segurança diárias','A base de dados é copiada automaticamente todos os dias.'],['Os dados são seus','Pode exportar toda a informação do escritório a qualquer momento.']];
const JFI=['Processos e clientes ilimitados','Agenda, tarefas e alertas','Horas e cronómetro','Honorários e pagamentos','Modelos de documentos e OCR','Permissões e auditoria','Cópias de segurança diárias','Apoio em português'];
const JFQ=[
['Preciso de instalar alguma coisa?','Não. O JurisFlow funciona no navegador (Chrome, Edge, Safari ou Firefox), no computador, no tablet ou no telemóvel.'],
['Quem consegue ver os dados do escritório?','Apenas os membros da sua equipa, de acordo com a função de cada um. Os dados de cada escritório estão separados dos restantes.'],
['O JurisFlow emite facturas fiscais?','Não. Gere as notas de honorários e os pagamentos. A factura fiscal é emitida no software certificado do escritório e o seu número fica registado no JurisFlow.'],
['Posso experimentar antes de assinar?','Sim. Depois da demonstração, configuramos um período de experiência para a equipa usar a plataforma no trabalho real.'],
['E se quiser deixar de usar?','Pode exportar todos os dados do escritório a qualquer momento. A informação é sua.'],
['Funciona para escritórios pequenos?','Sim. Serve tanto um advogado em prática individual como uma sociedade com vários sócios, advogados e pessoal administrativo.']];
// Ecrãs reais do produto, em moldura, alternando de lado. dir é a pasta em img/ e a classe da moldura.
const feats=(a,dir='jurisflow')=>`<div class="shw ${dir}">${a.map(([eb,h,p,chips,k,w,hh,alt],i)=>`
<article class="shr rv"><div class="sht"><p class="eb">${String(i+1).padStart(2,'0')} · ${eb}</p><h3>${h}</h3><p>${p}</p><ul class="chips">${chips.map(c=>`<li>${c}</li>`).join('')}</ul></div>
<figure class="shi">${k==='nota-horas'?'<img class="cr" src="img/jurisflow/cronometro.webp" width="1100" height="132" alt="Cronómetro activo no topo da aplicação" loading="lazy">':''}<img src="img/${dir}/${k}.webp" width="${w}" height="${hh}" alt="${alt}" loading="lazy"></figure></article>`).join('')}
</div>`;
// Painel da página inicial: o painel do JurisFlow e o telemóvel, sobre o brilho da marca
const jfArt='<span class="art aur jfa"><img class="d" src="img/jurisflow/painel.webp" width="1440" height="900" alt="" loading="lazy"><img class="m" src="img/jurisflow/telemovel.webp" width="480" height="1039" alt="" loading="lazy"></span>';
const COMO=[['Ouvimos primeiro','Pedimos a quem faz o trabalho que nos mostre como trabalha e onde perde tempo.','a'],['Proposta por escrito','Antes de começar, recebe o que será feito, o prazo e o preço.','b'],['Vê o trabalho a crescer','Mostramos versões a funcionar pelo caminho, para corrigir cedo o que falta.','c'],['Experimenta antes de pagar','Nos produtos, comece pelos planos de entrada e cresça quando fizer sentido.','d']];

const pages=[
{file:'index.html',name:'Início',title:'Resolve Holdings | Software e servidores em Moçambique',desc:'Software à medida, consultoria e três plataformas: a Fiscora (facturação), a CloudHost (servidores pagos por M-Pesa) e o JurisFlow (escritórios de advogados).',ld:[faqLD],body:`
${hero('Tecnologia · Moçambique','Resolvemos a parte técnica. Você trata do negócio.','',go('contacto.html','Falar connosco','lg'),'','home')}
${reveal('O nosso símbolo é um <em>R</em> feito de três peças: a base onde tudo corre, a solução que encaixa no problema e o passo em frente que a sua empresa dá. Juntas, tiram a tecnologia do caminho da sua equipa.')}
${hscroll('O que fazemos','Cinco formas de resolver',[
['Software à medida','Sites, aplicações e sistemas feitos com as regras da sua empresa.','servicos.html',ph('equipa')],
['Consultoria','Ajudamos a ver onde a equipa perde tempo, a comparar opções e a decidir por onde começar.','servicos.html#consultoria',ph('consultoria')],
['Fiscora','Facturação, vendas ao balcão, restaurante, stock e entregas numa só plataforma.','fiscora.html',ph('loja')],
['CloudHost','Servidores e domínios pagos em metical, por M-Pesa ou e-Mola.','cloudhost.html',ph('servidores')],
['JurisFlow','Processos, prazos, horas e honorários do escritório de advogados, num só lugar.','jurisflow.html',jfArt]])}
${tags('Para quem','Feito para negócios como o seu',['Lojas e mercearias','Restaurantes','Take-away','Negócios com entregas','Importadores','Distribuidores','Empresas com várias lojas','Prestadores de serviços','Escritórios de advogados','Programadores','Agências','Contabilistas','Consultores'],'<a class="lnk" href="solucoes.html">Descubra o que serve ao seu negócio</a>')}
${story('Um pedido chega. A sua equipa sabe o que acontece a seguir.','Há pedidos para acompanhar, contas para fechar e clientes à espera. Desenhamos a solução com quem a vai usar, para cada pessoa saber o próximo passo.','restaurante')}
${steps(COMO,'Como trabalhamos')}
<section class="nums aur dk"><div class="in">
<ul>${[[12,'','módulos na Fiscora, da factura à folha de pagamento'],[5,'','facturas por mês grátis, no plano gratuito da Fiscora'],[13,'US$ ','por mês: o VPS mais barato da CloudHost, pago em metical'],[2,'','carteiras móveis aceites: M-Pesa e e-Mola']].map(([n,pre,t])=>`<li class="rv"><b>${pre}<span data-count="${n}">${n}</span></b><p>${t}</p></li>`).join('')}</ul>
</div></section>
<section class="pil dk" data-pillars>${slot('pil',0,0,0)}<div class="pin aur"><div class="in pilg">
<div class="pilv">${R3D('pr3d')}</div>
<div class="pilt"><p class="eb">As três peças da Resolve</p>
<ol>
<li class="on"><span>01</span><h2>Base</h2><p>A haste do R. Servidores e domínios onde os sistemas correm: a <a href="cloudhost.html">CloudHost</a>.</p></li>
<li><span>02</span><h2>Solução</h2><p>O arco. O sistema certo, encaixado no problema: a <a href="fiscora.html">Fiscora</a>, o <a href="jurisflow.html">JurisFlow</a> ou um <a href="servicos.html">software à medida</a>.</p></li>
<li><span>03</span><h2>Avanço</h2><p>A perna em laranja. O passo em frente que o seu negócio dá com menos papel e menos problemas técnicos.</p></li>
</ol></div>
</div></div></section>
<section class="sect lt" id="perguntas"><div class="in split">
${head('Perguntas frequentes','Respostas rápidas')}
${faq(FAQ)}
</div></section>
<section class="meet aur dk" id="fundador">${slot('mt',0,0,0)}<h2 class="sr">Conheça-nos</h2>${marquee('Conheça-nos')}<div class="in mg">
<figure class="fnd rv"><a href="sobre.html#equipa" aria-label="Conhecer a equipa">${fundImg('(max-width:700px) 90vw, (max-width:1000px) 40vw, 420px')}</a><figcaption><span>${FUND.nome}</span><span>${FUND.cargo}</span></figcaption></figure>
<div class="mside">
<figure class="mquote rv"><blockquote><p>“A tecnologia só ajuda quando quem a usa no <span class="nw">dia-a-dia</span> a percebe.”</p></blockquote><figcaption>${FUND.nome}, fundador</figcaption></figure>
<div class="mct rv"><dl><div><dt>WhatsApp</dt><dd><a href="${WA}">${WAT}</a></dd></div><div><dt>Chamadas</dt><dd><a href="${TELH}">${TEL}</a></dd></div></dl>
${go('contacto.html','Falar connosco')}</div>
</div>
</div></section>
${close('Se pudesse deixar de fazer uma tarefa à mão amanhã, qual seria?','',go('contacto.html','Contar-nos','lg'))}`},

{file:'servicos.html',name:'Serviços',title:'Desenvolvimento de software e consultoria | Resolve Holdings',desc:'Desenvolvimento de software em Moçambique: sites, aplicações móveis, sistemas de gestão e integrações à medida, e consultoria em tecnologia.',kw:'desenvolvimento de software Moçambique, criação de sites Maputo, aplicações móveis Moçambique, sistemas de gestão à medida, integrações, consultoria em tecnologia, Resolve Holdings',
ld:[{'@type':'ItemList',name:'Serviços da Resolve',itemListElement:[...SERV,['consultoria','Consultoria em tecnologia','Escolher sistemas, planear projectos e rever o que já existe.']].map(([k,t,d],i)=>({'@type':'ListItem',position:i+1,item:{'@type':'Service',name:t,description:d,serviceType:t,provider:{'@id':SITE+'#org'},areaServed:{'@type':'Country',name:'Moçambique'}}}))}],body:`
${hero('Serviços','O que tornaria o trabalho da sua equipa mais simples?','Desenvolvemos sites, aplicações e sistemas à medida. Se ainda está a decidir o que precisa, começamos pela consultoria.',go('contacto.html#software','Falar do meu projecto','lg'))}
${reveal('Começamos por perceber como a sua equipa trabalha e o que quer melhorar. A partir daí, ajudamos a <em>escolher</em>, construir ou melhorar as ferramentas do dia-a-dia.')}
<div id="software"></div>
${hscroll('Desenvolvimento','Cinco serviços, uma equipa',[
['Consultoria','Se tem várias opções em cima da mesa, vemos onde a equipa perde tempo, explicamos o que cada uma resolve e ajudamos a decidir por onde começar.','contacto.html#consultoria',ph('consultoria')],
['Sistemas de gestão','Um sistema com as regras da sua empresa, do pedido ao fecho do dia, quando um produto pronto não chega.','contacto.html#software',ph('loja')],
['Aplicações móveis','Aplicações para os seus clientes ou para a equipa usar no terreno, ligadas aos seus sistemas.','contacto.html#software',ph('restaurante')],
['Sites','Sites institucionais, lojas online e portais, rápidos e preparados para telemóvel.','contacto.html#software',art('sites')],
['Integrações','Ligamos os sistemas que já usa, para os dados não serem escritos duas vezes.','contacto.html#software',art('integracoes')]])}
<section class="sect lt" id="consultoria"><div class="in split">
<div>${head('Consultoria','Uma opinião técnica antes de gastar dinheiro','Serve também para quem vai contratar outra equipa.')}<div class="acts">${go('contacto.html#consultoria','Pedir consultoria')}</div></div>
${rows([['Escolher sistemas','Comparamos as opções e dizemos se vale a pena comprar pronto ou desenvolver.'],['Planear um projecto','Transformamos a ideia numa lista do que fazer, por ordem de prioridade.'],['Rever o que já existe','Analisamos os sistemas actuais e apontamos o que convém corrigir primeiro.'],['Passar do papel ao digital','Definimos que tarefas mudar primeiro e como a equipa se adapta.']])}
</div></section>
${story('Um projecto, do primeiro pedido à ferramenta a funcionar.','Começa por uma conversa. Recebe uma proposta escrita com o que será feito, o prazo e o preço. Depois vê versões a funcionar pelo caminho.','equipa')}
${steps(COMO,'Como trabalhamos')}
<section class="sect dk aur" id="trabalho"><div class="in">
${head('Trabalho feito','Feito por nós','A Fiscora, a CloudHost e o JurisFlow são produtos do grupo. Estão online e pode conhecê-los.')}
<div class="work c3">
<a class="rv" href="fiscora.html">${SHF}<h3>Fiscora</h3><p>Facturação, vendas, restaurante, stock e entregas numa só plataforma.</p></a>
<a class="rv" href="cloudhost.html">${SHC}<h3>CloudHost</h3><p>Venda de servidores e domínios, com pagamentos por M-Pesa e e-Mola.</p></a>
<a class="rv" href="jurisflow.html">${SHJ}<h3>JurisFlow</h3><p>Processos, prazos, horas, honorários e documentos para escritórios de advogados.</p></a>
</div></div></section>
${close('Conte-nos o que quer construir.','Basta uma ideia geral. As perguntas fazemos nós.',go('contacto.html#software','Enviar mensagem','lg'))}`},

{file:'fiscora.html',name:'Fiscora',title:'Fiscora: facturação, vendas e entregas | Resolve Holdings',desc:'Facturação com IVA para Moçambique, com vendas ao balcão, restaurante, stock, entregas com estafetas e folha de pagamento. Tem plano gratuito.',kw:'Fiscora, software de facturação Moçambique, facturas com IVA, POS Moçambique, sistema para restaurante, gestão de stock, entregas estafetas, folha de pagamento, meticais',
ld:[{'@type':'SoftwareApplication',name:'Fiscora',url:'https://fiscora.cloud',applicationCategory:'BusinessApplication',operatingSystem:'Web',inLanguage:'pt',publisher:{'@id':SITE+'#org'},description:'Facturação, vendas, restaurante, stock, entregas e folha de pagamento para empresas moçambicanas.',featureList:MODS.map(m=>m[0]).join(', '),screenshot:FZF.map(f=>SITE+'img/fiscora/'+f[4]+'.webp'),offers:[['Gratuito',0],['Premium',1250],['Enterprise',15000]].map(([n,p])=>({'@type':'Offer',name:n,price:p,priceCurrency:'MZN',url:'https://fiscora.cloud'}))}],body:`
${hero('Produto · fiscora.cloud','Fiscora: facturação, vendas e entregas','Facture, venda ao balcão ou no restaurante, controle o stock, faça entregas com estafetas e acompanhe cobranças numa só plataforma.',go('https://fiscora.cloud','Começar gratuitamente','lg')+'<a class="lnk" href="contacto.html#fiscora">Pedir demonstração</a>',`<div class="hshot">${SHF}${slot('corner',-10,.1)}</div>`,'fis')}
${reveal('Do balcão à entrega, a Fiscora regista cada venda com <em>IVA</em>, actualiza o stock e mostra quem ainda tem contas por pagar.')}
<section class="sect lt" id="por-dentro"><div class="in">${stop('top')}
${head('A aplicação','A Fiscora por dentro','Uma venda no caixa, o stock que se actualiza e o dinheiro no dashboard. São ecrãs reais da aplicação, com os dados de uma loja de demonstração.')}
${feats(FZF,'fiscora')}
</div></section>
<section class="sect lt soft" id="modulos"><div class="in">
${head('Módulos','O que a Fiscora faz','Os módulos disponíveis dependem do plano.')}
${grid(MODS,'c3')}
</div></section>
<section class="sect lt" id="para-quem"><div class="in">
${head('Para quem','Do balcão à entrega')}
${usoCards('https://fiscora.cloud')}
${stop('bot')}</div></section>
${story('Da conta à cobrança em três passos.','Configure a empresa com os dados fiscais e o logótipo. Emita a factura com cliente, itens, IVA e descontos. Envie em PDF ou por email e acompanhe o pagamento.','loja')}
<section class="sect lt" id="planos"><div class="in">${stop('top')}
${head('Planos','Preços em meticais')}
<div class="plans">
<div class="plan rv"><h3>Gratuito</h3><p class="pr">0 <small>MTn/mês</small></p><ul><li>5 facturas por mês</li><li>1 utilizador</li><li>100 MB de armazenamento</li><li>Módulo de facturação</li></ul></div>
<div class="plan hot rv"><h3>Premium</h3><p class="pr">1.250 <small>MTn/mês</small></p><ul><li>Facturas e utilizadores ilimitados</li><li>1 GB de armazenamento</li><li>Facturação e inventário</li><li>Notas de crédito</li><li>Multi-moeda</li></ul></div>
<div class="plan rv"><h3>Enterprise</h3><p class="pr">15.000 <small>MTn/mês</small></p><ul><li>Todos os módulos</li><li>CRM e dashboards</li><li>100 GB de armazenamento</li><li>Acesso à API</li><li>Relatórios avançados e suporte prioritário</li></ul></div>
</div>
<p class="note">Preços publicados em fiscora.cloud em Dezembro de 2026. Confirme no site antes de aderir.</p>
${stop('bot')}</div></section>${close('Experimente com as suas próprias facturas.','O plano gratuito permite emitir 5 facturas por mês.',go('https://fiscora.cloud','Abrir fiscora.cloud','lg')+'<a class="lnk" href="contacto.html#fiscora">Tirar dúvidas</a>')}`},

{file:'cloudhost.html',name:'CloudHost',title:'CloudHost: VPS e domínios pagos em metical | Resolve Holdings',desc:'Servidores VPS desde 13 dólares por mês, domínios e certificados SSL, pagos em metical por M-Pesa ou e-Mola, com suporte em português.',kw:'CloudHost, VPS Moçambique, servidor VPS M-Pesa, registar domínio Moçambique, alojamento Moçambique, certificado SSL, servidor Ubuntu, e-Mola',
ld:[{'@type':'Service',name:'CloudHost: servidores VPS',url:'https://cloudhosthere.com',serviceType:'Alojamento em servidores VPS',provider:{'@id':SITE+'#org'},areaServed:{'@type':'Country',name:'Moçambique'},offers:{'@type':'AggregateOffer',priceCurrency:'USD',lowPrice:13,highPrice:92,offerCount:6,offers:VPS.map(r=>({'@type':'Offer',name:'VPS '+r[0],price:r[4],priceCurrency:'USD'}))}}],body:`
${hero('Produto · cloudhosthere.com','CloudHost: servidores e domínios pagos por telemóvel','VPS, domínios e certificados SSL numa só conta. A factura paga-se em metical, por M-Pesa ou e-Mola.',go('https://cloudhosthere.com/#planos','Escolher um plano','lg')+'<a class="lnk" href="contacto.html#cloudhost">Pedir ajuda</a>',`<div class="hshot">${SHC}${slot('corner',-10,.1)}</div>`,'chh')}
${reveal('A <em>base</em> onde os seus sistemas correm. Sem cartão internacional: escolhe o plano, confirma no telemóvel e recebe os acessos.')}
<section class="sect lt" id="planos"><div class="in">
${head('Planos VPS','Do primeiro projecto ao sistema da empresa','Preços em dólares, cobrados em metical. O pagamento anual custa o equivalente a 10 meses.')}
<div class="plans six">
${VPS.map(r=>`<div class="plan rv"><h3>${r[0]}</h3><p class="pr">US$ ${r[4]} <small>/mês</small></p><ul><li>${r[1]} vCPU</li><li>${r[2]} GB de RAM</li><li>${r[3]} GB SSD</li></ul></div>`).join('\n')}
</div>
<p class="note">Preços publicados em cloudhosthere.com em Dezembro de 2026.</p>
</div></section>
${story('Em todos os VPS, o servidor chega pronto a usar.','Ubuntu 24.04 LTS instalado, acesso root por SSH, um IP público só seu e datacenter na Europa com redundância de rede.','servidores')}
${steps([['Escolha o serviço','VPS, domínio ou certificado, na sua conta.','a'],['Confirme no telemóvel','Aprove o pagamento M-Pesa ou e-Mola com o PIN.','b'],['Receba os acessos','Activação normalmente entre poucos minutos e algumas horas, conforme o serviço.','d']],'Como funciona')}
<section class="sect lt" id="mais"><div class="in split">
${head('Mais serviços','Além do VPS')}
${rows([['Domínios','.com a US$ 16, .org a US$ 18 e .net a US$ 19 por ano.'],['Certificados SSL','PositiveSSL e Wildcard, configurados pela equipa.'],['WordPress gerido','EasyWP, para ter um site sem administrar um servidor.'],['PremiumDNS e VPN','DNS com protecção contra ataques e navegação privada com FastVPN.'],['Alojamento de sites e email profissional','Brevemente.']])}
</div></section>${close('Precisa de ajuda para escolher?','Diga-nos o que vai alojar e sugerimos um plano.',go('contacto.html#cloudhost','Falar connosco','lg')+'<a class="lnk" href="https://cloudhosthere.com">Abrir cloudhosthere.com</a>')}`},

{file:'jurisflow.html',name:'JurisFlow',title:'JurisFlow: gestão para escritórios de advogados | Resolve Holdings',desc:'JurisFlow: processos, prazos, clientes, horas, honorários e documentos do escritório num só lugar. Gestão para escritórios de advogados em Moçambique.',kw:'JurisFlow, software para advogados Moçambique, gestão de escritório de advogados, software jurídico Maputo, gestão de processos, prazos judiciais, honorários, registo de horas, conflito de interesses, procurações',
ld:[{'@type':'SoftwareApplication',name:'JurisFlow',url:JF,applicationCategory:'BusinessApplication',applicationSubCategory:'Gestão de escritórios de advogados',operatingSystem:'Web',inLanguage:'pt',publisher:{'@id':SITE+'#org'},description:'Gestão para escritórios de advogados em Moçambique: processos, prazos, clientes, horas, honorários, documentos e equipa num só lugar.',featureList:JFM.map(m=>m[0]).join(', '),screenshot:SITE+'img/jurisflow/painel.webp'},faqOf(JFQ)],body:`
${hero('Produto · Gestão jurídica','JurisFlow: gestão para escritórios de advogados','Processos, prazos, clientes, horas, honorários e documentos do escritório, num só lugar. No navegador, no computador e no telemóvel, sem instalação.',go('contacto.html#jurisflow','Pedir demonstração','lg')+`<a class="lnk" href="${JF}#video">Ver o vídeo (3 min)</a>`,`<div class="hshot">${SHJ}${slot('corner',-10,.1)}</div>`,'jfh')}
${reveal('Prazos num caderno, horas numa folha de Excel, minutas em pastas pessoais. O JurisFlow junta o escritório num só lugar, para que nenhuma hora fique por <em>cobrar</em>.')}
<section class="sect lt" id="funcionalidades"><div class="in">${stop('top')}
${head('Funcionalidades','Feito para o dia-a-dia de um escritório de advogados','Ecrãs reais da plataforma, com dados fictícios de demonstração.')}
${feats(JFF)}
</div></section>
<section class="sect lt soft" id="modulos"><div class="in">
${head('Tudo incluído','Tudo o que o escritório precisa, sem módulos extra','Uma única plataforma, com todas as funcionalidades incluídas para toda a equipa.')}
${grid(JFM,'c3')}${stop('bot')}
</div></section>
${tags('Áreas de prática','Para qualquer área do direito',JFA,'Cada escritório define as suas áreas e os modelos de tarefas de cada uma.')}
${steps([['Demonstração','Mostramos a plataforma com exemplos do seu tipo de prática, presencialmente ou por videochamada.','a'],['Configuração','Criamos o espaço do escritório, as contas da equipa e as funções de cada pessoa.','b'],['Período de experiência','A equipa usa o JurisFlow no trabalho real antes de decidir.','d']],'Como começamos')}
<section class="sect dk aur" id="seguranca"><div class="in split">${stop('top')}
${head('Segurança','A informação dos seus clientes, protegida')}
${rows(JFS)}
</div></section>
<section class="sect lt" id="preco"><div class="in split">
<div>${head('Preço','Uma assinatura, tudo incluído','Assinatura mensal por escritório. O valor depende do número de utilizadores e do espaço para ficheiros, e inclui todas as funcionalidades.')}<div class="acts">${go('contacto.html#jurisflow','Pedir proposta')}</div></div>
<div><div class="plan hot rv"><h3>JurisFlow</h3><p class="pr">Sob consulta</p><ul>${JFI.map(t=>`<li>${t}</li>`).join('')}</ul></div>
<p class="note">O JurisFlow controla os honorários e os pagamentos do escritório, mas não é um software de facturação certificado. A factura fiscal continua a ser emitida no sistema certificado que o escritório já usa, e o número fica registado no JurisFlow.</p></div>
</div></section>
<section class="sect lt soft" id="perguntas"><div class="in split">
${head('Perguntas frequentes','Sobre o JurisFlow')}
${faq(JFQ)}${stop('bot')}
</div></section>
${close('Quantas horas de trabalho o seu escritório deixou por facturar no mês passado?','Marcamos uma demonstração de 30 minutos, presencial ou por videochamada.',go('contacto.html#jurisflow','Pedir demonstração','lg')+`<a class="lnk" href="${JF}">Abrir o site do JurisFlow</a>`)}`},

{file:'solucoes.html',name:'Soluções',title:'Que solução serve ao seu negócio? | Resolve Holdings',desc:'Marque o que a sua empresa precisa e veja se o indicado é a Fiscora, a CloudHost, o JurisFlow, um software à medida ou consultoria.',kw:'solução para empresas Moçambique, software para loja, software para restaurante, facturação, domínio, VPS, software à medida',body:`
${hero('Soluções','O que a sua empresa precisa de resolver?','Marque as opções e indicamos o produto ou serviço certo.','')}
<section class="sect lt"><div class="in">${stop('top')}
<div class="pick" id="pick">
<div class="grps">
${(()=>{const O=[['f','Emitir facturas com IVA',1],['f','Controlar o stock'],['f','Registar vendas ao balcão e fechar a caixa'],['f','Gerir mesas, comandas e cozinha'],['f','Receber pedidos por WhatsApp ou QR'],['f','Organizar entregas com estafetas'],['f','Pagar salários da equipa'],['f','Saber quem me deve'],['c','Registar um domínio',1],['c','Ter um site em WordPress'],['c','Alojar um sistema ou uma aplicação'],['c','Pagar servidores em metical'],['s','Um site feito à medida'],['s','Uma aplicação móvel'],['s','Um sistema próprio para a minha empresa'],['s','Ligar sistemas que já uso'],['k','Ajuda para decidir que tecnologia usar'],['j','Controlar prazos e audiências'],['j','Registar horas e emitir notas de honorários'],['j','Gerar procurações e requerimentos a partir de modelos'],['j','Verificar conflitos de interesses']];
const G=[['f','Facturação, vendas e gestão'],['c','Internet e servidores'],['j','Escritório de advogados'],['s','Software feito à medida'],['k','Ainda a decidir']];
return G.map(([g,l])=>`<fieldset class="grp"><legend>${l}</legend>${O.map((o,i)=>o[0]!==g?'':`<label class="opt" for="o${i}"><span>${o[1]}</span><input type="checkbox" id="o${i}" data-p="${o[0]}" value="${o[1]}"${o[2]?' checked':''}></label>`).join('')}</fieldset>`).join('\n')})()}
</div>
<div class="res aur dk" aria-live="polite"><p class="eb">Recomendação</p><h2 id="r-t">Fiscora + CloudHost</h2><p id="r-d">A Fiscora trata da facturação e a CloudHost dos domínios e servidores.</p><div class="acts"><a class="go" id="r-w" href="${WA}"><span>Pedir por WhatsApp</span><i>${AR}</i></a><a class="lnk" id="r-l" href="fiscora.html" hidden>Conhecer a Fiscora</a></div></div>
</div></div></section>
<section class="sect lt soft"><div class="in">
${head('Exemplos','Por tipo de negócio')}
<div class="scroll"><table><thead><tr><th scope="col">Negócio</th><th scope="col">Na Fiscora</th><th scope="col">Na CloudHost ou à medida</th></tr></thead><tbody>
<tr><th scope="row">Loja ou mercearia</th><td>Vendas rápidas, stock e fecho de caixa</td><td>Domínio, quando quiser estar online</td></tr>
<tr><th scope="row">Restaurante ou take-away</th><td>Mesas, comandas, cozinha e pedidos por WhatsApp ou QR</td><td>Site com o menu, em WordPress</td></tr>
<tr><th scope="row">Negócio com entregas</th><td>Estafetas, zonas de entrega e acerto de contas</td><td>Aplicação própria, se precisar</td></tr>
<tr><th scope="row">Prestador de serviços</th><td>Facturas em PDF, clientes e cobranças</td><td>Domínio e site em WordPress</td></tr>
<tr><th scope="row">Importador ou distribuidor</th><td>Multi-moeda, inventário, lotes e relatórios</td><td>VPS para sistemas internos</td></tr>
<tr><th scope="row">Programador ou agência</th><td>Facturação aos clientes</td><td>VPS com acesso root e domínios dos projectos</td></tr>
</tbody></table></div>${stop('bot')}</div></section>${close('Não encontrou o que procura?','Descreva o problema e dizemos se temos resposta para ele.',go('contacto.html','Enviar mensagem','lg'))}`},

{file:'sobre.html',name:'Sobre',title:'Sobre a Resolve Holdings | Grupo de tecnologia moçambicano',desc:'A Resolve Holdings, fundada por Dinis Matavele, é o grupo de tecnologia moçambicano por trás da Fiscora, da CloudHost e do JurisFlow.',body:`
${hero('Sobre a Resolve Holdings','Um grupo moçambicano para tirar a tecnologia do caminho.','')}
${reveal('Muitas ferramentas de gestão e de alojamento são pensadas para outros mercados: em inglês, cobradas em dólares e pagas com cartão. As nossas partem da realidade <em>moçambicana</em>.')}
<section class="ed lt"><div class="in">
<div class="edr rv"><h2>A nossa ideia</h2><p>A Fiscora factura em metical e com IVA. A CloudHost recebe por M-Pesa e e-Mola. O JurisFlow organiza os processos, os prazos e os honorários dos escritórios de advogados. Com o nome Resolve, desenvolvemos software à medida e prestamos consultoria a quem precisa de mais do que um produto pronto.</p>${ph('loja','edi')}</div>
<div class="edr rv flip"><h2>A nossa missão</h2><p>Queremos que mais empresas moçambicanas usem ferramentas digitais que a equipa entende e gosta de usar, pagas da forma que já usam no dia-a-dia.</p>${ph('servidores','edi')}</div>
<div class="edr rv"><h2>O que fazemos</h2><p>Ajudamos a escolher o que melhorar primeiro. Depois indicamos ou construímos a ferramenta certa e apoiamos quem a usa.</p>${ph('equipa','edi')}</div>
</div></section>
<section class="bands"><div class="in">
${[['Base','r-claro-base','A haste do R. Os servidores e domínios onde tudo corre: a CloudHost.'],['Solução','r-claro-arco','O arco. O sistema certo, encaixado no problema: a Fiscora, o JurisFlow ou um software à medida.'],['Avanço','r-avanco','A perna em laranja. O passo em frente que a sua empresa dá.']].map(([t,img,d])=>`<div class="band aur dk rv"><span class="bk"><img src="img/3d/${img}.webp" alt="" loading="lazy"></span><h2>${t}</h2><p>${d}</p></div>`).join('\n')}
</div></section>
<section class="meet team aur dk" id="equipa"><h2 class="sr">Conheça a equipa</h2>${marquee('Conheça a equipa')}<div class="in tmi">
<figure class="fnd big rv">${fundImg()}<figcaption>${FUND.nome}, fundador da Resolve Holdings</figcaption></figure>
<div class="tmb rv"><p>Fundou a Resolve Holdings, o grupo por trás da Fiscora, da CloudHost e do JurisFlow, para que as empresas moçambicanas tenham ferramentas digitais pensadas para a sua realidade: em português e pagas em metical.</p>
<p>Na Resolve, trabalha com as equipas para perceber onde o trabalho emperra e criar ferramentas que tornam o dia-a-dia mais simples.</p></div>
</div></section>
<section class="sect lt" id="principios"><div class="in split">
${head('Princípios','Como trabalhamos')}
${rows([['Preço à vista','Os planos da Fiscora e da CloudHost estão publicados. No JurisFlow e nos projectos à medida, recebe uma proposta escrita antes de começar.'],['Experimentar antes de pagar','A Fiscora tem um plano gratuito e o JurisFlow tem um período de experiência.'],['Contacto directo','Fala connosco por WhatsApp ou chamada, em português.'],['Só o que precisa','Pode usar um produto, vários ou apenas contratar um serviço.']])}
</div></section>
<section class="sect lt soft" id="marcas"><div class="in">
${head('As marcas','Três plataformas, um grupo','Cada uma mantém o seu nome e o seu site.')}
<div class="work c3">
<a class="rv" href="fiscora.html">${SHF}<h3>Fiscora</h3><p>Facturação, vendas, restaurante, stock e entregas.</p></a>
<a class="rv" href="cloudhost.html">${SHC}<h3>CloudHost</h3><p>Servidores, domínios e certificados, pagos em metical.</p></a>
<a class="rv" href="jurisflow.html">${SHJ}<h3>JurisFlow</h3><p>Processos, prazos, horas e honorários de escritórios de advogados.</p></a>
</div></div></section>
<section class="sect dk aur" id="parcerias"><div class="in split">
${head('Parcerias','Trabalhar connosco','A Fiscora tem um programa para afiliados e revendedores. Se é contabilista, consultor ou agência e quer levar os nossos produtos aos seus clientes, fale connosco.')}
<div class="acts">${go('contacto.html#parcerias','Propor parceria','lg')}<a class="lnk" href="identidade.html">Ver a identidade visual</a></div>
</div></section>`},

{file:'contacto.html',name:'Contacto',title:'Contacto | Resolve Holdings',desc:'Fale com a Resolve Holdings por WhatsApp ou chamada sobre software à medida, consultoria, a Fiscora, a CloudHost, o JurisFlow ou parcerias.',ld:[faqLD],body:`
${hero('Em que podemos ajudar?','Vamos falar sobre o que está a atrasar o seu negócio.','')}
<section class="cf lt"><div class="in">
<p class="cfi">Diga-nos o que quer melhorar ou que ideia quer pôr em prática.<small>Prefere falar já? WhatsApp <a href="${WA}">${WAT}</a> ou chamada <a href="${TELH}">${TEL}</a>.</small></p>
<form id="cf" novalidate>
<div class="fr" role="group" aria-labelledby="lg-a"><p class="frl" id="lg-a">Em que podemos ajudar? <small>(opcional)</small></p><div><p class="hint">Marque as opções que se aplicam.</p>
${['Desenvolvimento de software','Consultoria','Fiscora','CloudHost','JurisFlow','Parcerias','Ainda não sei'].map((t,i)=>`<label class="opt" for="a${i}"><span>${t}</span><input type="checkbox" id="a${i}" name="assunto" value="${t}"></label>`).join('')}
</div></div>
<div class="fr"><p class="frl"><label for="msg">A sua mensagem</label></p><div><p class="hint">O que gostava de melhorar?</p><textarea id="msg" name="msg" required aria-describedby="err" placeholder="Por exemplo: recebemos pedidos por WhatsApp e é difícil saber em que ponto está cada um."></textarea></div></div>
<div class="fr"><p class="frl">Os seus dados</p><div>
<label class="ul" for="nome"><span class="sr">Nome</span><input id="nome" name="nome" autocomplete="name" required aria-describedby="err" placeholder="Nome"></label>
<label class="ul" for="empresa"><span class="sr">Empresa (opcional)</span><input id="empresa" name="empresa" autocomplete="organization" placeholder="Empresa (opcional)"></label>
<p class="err" id="err" role="alert" hidden></p>
<button class="send" type="submit">Continuar no WhatsApp</button>
<p class="small">O WhatsApp abre com o texto pronto e só segue quando carregar em enviar. Este site não guarda os seus dados.</p>
</div></div>
</form></div></section>
<section class="sect lt soft"><div class="in split">
${head('Perguntas frequentes','Antes de escrever')}
${faq(FAQ)}
</div></section>`},

{file:'404.html',name:'Página não encontrada',title:'Página não encontrada | Resolve Holdings',desc:'Esta página não existe no site da Resolve Holdings.',body:`
${hero('Erro 404','Esta peça não encaixa aqui.','O endereço pode ter mudado. Escolha um destes caminhos:',go('index.html','Ir para o início','lg')+'<a class="lnk" href="servicos.html">Serviços</a><a class="lnk" href="fiscora.html">Fiscora</a><a class="lnk" href="cloudhost.html">CloudHost</a><a class="lnk" href="jurisflow.html">JurisFlow</a>')}`}
];
for(const p of pages)fs.writeFileSync(path.join(OUT,p.file),page(p));
const idx=[...pages.filter(p=>p.file!=='404.html').map(p=>p.file),'identidade.html'];
fs.writeFileSync(path.join(OUT,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${idx.map(f=>`<url><loc>${url(f)}</loc><lastmod>${HOJE}</lastmod><changefreq>monthly</changefreq><priority>${f==='index.html'?'1.0':f==='identidade.html'?'0.3':'0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT,'robots.txt'),`User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log('Páginas geradas:',pages.map(p=>p.file).join(', '));
