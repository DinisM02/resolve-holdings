// Gera as páginas do site. Uso: node tools/build.js
// Quando houver domínio próprio, mude apenas SITE.
const fs=require('fs'),path=require('path');
const SITE='https://dinism02.github.io/resolve-holdings/';
const WA='https://wa.me/351963926487',WAT='+351 963 926 487',TEL='+258 86 915 4483',TELH='tel:+258869154483';
const OUT=path.join(__dirname,'..');
const MK='<svg viewBox="10 10 80 80" aria-hidden="true"><rect x="10" y="10" width="24" height="80" rx="3" fill="currentColor"/><path d="M40 10H58A22 22 0 0 1 58 54H40Z" fill="currentColor"/><path d="M40 60H63L90 90H67Z" fill="#ff5a1f"/></svg>';
const BRAND=`<a class="brand" href="index.html" aria-label="Resolve Holdings, início">${MK}<span><b>Resolve</b><small>Holdings</small></span></a>`;
const AR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h16m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const NAV=[['index.html','Início'],['servicos.html','Serviços'],['fiscora.html','Fiscora'],['cloudhost.html','CloudHost'],['solucoes.html','Soluções'],['sobre.html','Sobre'],['contacto.html','Contacto']];
const url=f=>SITE+(f==='index.html'?'':f);
// Botão com o quadrado da seta ao lado, como mais uma peça
const go=(h,t,c='')=>`<a class="go ${c}" href="${h}"><span>${t}</span><i>${AR}</i></a>`;

// Ícones dos serviços: três peças cada, com a última em laranja, como no símbolo.
const ICO={
sites:'<path d="M10 10H90V28H10ZM10 34H60V90H10Z" fill="currentColor"/><path d="M66 34H90V90H66Z" fill="#ff5a1f"/>',
apps:'<path d="M10 10H62V68H10ZM10 74H33V90H10Z" fill="currentColor"/><path d="M39 74H62V90H39Z" fill="#ff5a1f"/>',
sistemas:'<path d="M10 56H32V90H10ZM39 34H61V90H39Z" fill="currentColor"/><path d="M68 10H90V90H68Z" fill="#ff5a1f"/>',
integracoes:'<path d="M10 26H36V74H10ZM64 26H90V74H64Z" fill="currentColor"/><path d="M42 42H58V58H42Z" fill="#ff5a1f"/>',
consultoria:'<path d="M10 10H90V34H10ZM10 40H90V64H10Z" fill="currentColor"/><path d="M22 70H46L22 90Z" fill="#ff5a1f"/>'};
const ico=k=>`<svg class="ico" viewBox="10 10 80 80" aria-hidden="true">${ICO[k]}</svg>`;
const SERV=[
['sites','Sites','Sites institucionais, lojas online e portais, preparados para telemóvel.'],
['apps','Aplicações móveis','Aplicações para os seus clientes ou para a sua equipa usar no terreno.'],
['sistemas','Sistemas de gestão','Um sistema com as regras da sua empresa, quando um produto pronto não chega.'],
['integracoes','Integrações','Ligamos os sistemas que já usa, para os dados não serem escritos duas vezes.']];

// O R em 3D, em camadas que o scroll afasta e junta (imagens de tools/imagens.js)
const R3D=(cls='')=>`<div class="r3d ${cls}" aria-hidden="true"><img src="img/3d/r-sombra.webp" alt="" class="l0"><img src="img/3d/r-claro-base.webp" alt="" class="l1"><img src="img/3d/r-claro-arco.webp" alt="" class="l2"><img src="img/3d/r-avanco.webp" alt="" class="l3"></div>`;
const PECA=(n,cls='')=>`<img class="peca ${cls}" src="img/3d/peca-${n}.webp" width="900" height="900" alt="">`;
const SHF='<img class="shot" src="img/fiscora.webp" width="1400" height="708" loading="lazy" alt="Página inicial da Fiscora">';
const SHC='<img class="shot" src="img/cloudhost.webp" width="1400" height="708" loading="lazy" alt="Página inicial da CloudHost">';

const page=({file,title,desc,body})=>`<!DOCTYPE html>
<html lang="pt-MZ">
<head>
<meta charset="utf-8">
<title>${title}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${desc}">
<meta name="theme-color" content="#070b2e">
${file==='404.html'?`<meta name="robots" content="noindex">\n<base href="${SITE}">`:`<link rel="canonical" href="${url(file)}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Resolve Holdings">
<meta property="og:locale" content="pt_MZ">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url(file)}">
<meta property="og:image" content="${SITE}img/partilha.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="logo/resolve-icone-app.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="img/icone-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="css/site.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#conteudo">Saltar para o conteúdo</a>
<header class="hd" data-tone="dk"><div class="bar">
${BRAND}
<div class="hr">${go('contacto.html','Falar connosco','sm')}
<button class="mb" type="button" aria-expanded="false" aria-controls="menu"><span class="sr">Menu</span><i></i><i></i><i></i></button></div>
</div>
<nav class="ov" id="menu" aria-label="Principal"><div class="ovi">
<ul>${NAV.map(([h,t],i)=>`<li><a href="${h}"${h===file?' aria-current="page"':''}><small>0${i+1}</small>${t}</a></li>`).join('')}</ul>
<div class="ovc"><p>WhatsApp<br><a href="${WA}">${WAT}</a></p><p>Chamadas<br><a href="${TELH}">${TEL}</a></p></div>
</div></nav>
</header>
<main id="conteudo">${body}
</main>
<footer class="ft aur dk"><div class="in">
<div class="fta"><p class="fq">Tem um problema para resolver?</p>${go('contacto.html','Falar connosco','lg')}</div>
<div class="fg">
<div>${BRAND}<p class="fs">Software, servidores e consultoria para empresas moçambicanas.</p></div>
<div><h2>Navegar</h2><ul>${NAV.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
<div><h2>Grupo</h2><ul><li><a href="https://fiscora.cloud">fiscora.cloud</a></li><li><a href="https://cloudhosthere.com">cloudhosthere.com</a></li><li><a href="contacto.html#parcerias">Parcerias</a></li><li><a href="identidade.html">Identidade visual</a></li></ul></div>
<div><h2>Contacto</h2><ul><li><a href="${WA}">WhatsApp<br>${WAT}</a></li><li><a href="${TELH}">Chamadas<br>${TEL}</a></li></ul></div>
</div>
<p class="fin">© 2026 Resolve Holdings</p>
</div><p class="giant" aria-hidden="true">Resolve</p></footer>
<script src="js/site.js"></script>
</body>
</html>
`;

// Componentes
const hero=(eyebrow,h1,lead,acts,side='',cls='')=>`
<section class="hero aur dk ${cls}"><div class="in hg">
<div class="ht"><p class="eb">${eyebrow}</p><h1>${h1}</h1><p class="lead">${lead}</p>${acts?`<div class="acts">${acts}</div>`:''}</div>
${side}
</div></section>`;
const reveal=t=>`
<section class="stmt aur lt"><div class="in"><p class="rtx" data-reveal>${t}</p></div></section>`;
const head=(eb,h,p='')=>`<div class="sh"><p class="eb">${eb}</p><h2>${h}</h2>${p?`<p class="lead">${p}</p>`:''}</div>`;
const cards=(a,cls='')=>`<ul class="cards ${cls}">${a.map(([t,d,i],n)=>`\n<li class="rv">${i||`<span class="num">${String(n+1).padStart(2,'0')}</span>`}<h3>${t}</h3><p>${d}</p></li>`).join('')}\n</ul>`;
const rows=a=>`<ul class="rows">${a.map(([t,d])=>`\n<li class="rv"><h3>${t}</h3><p>${d}</p></li>`).join('')}\n</ul>`;
const cta=(h,p,a)=>`
<section class="close aur lt"><div class="in"><p class="rtx big" data-reveal>${h}</p><p class="lead">${p}</p><div class="acts">${a}</div></div></section>`;
const panel=(k,eb,t,d,media,acts)=>`
<section class="panel ${k} dk"><div class="pin aur"><div class="in pg">
<div class="pm">${media}</div>
<div class="pt"><p class="eb">${eb}</p><p class="pd">${d}</p><h2>${t}</h2><div class="acts">${acts}</div></div>
</div></div></section>`;

const MODS=[['Facturação','Facturas, vendas a dinheiro, notas de crédito e fiados, com IVA e descontos.'],['Vendas e POS','Caixa, vendas rápidas ao balcão e fundo de caixa.'],['Restaurante','Mesas, comandas, cozinha e take-away.'],['Pedidos e menu digital','Pedidos por WhatsApp ou código QR, com o estado de cada um.'],['Estafetas e entregas','Atribuição de entregas, zonas e acerto de contas com estafetas.'],['Stock e catálogo','Inventário, compras, lotes, contagens, quebras, lojas e transferências, combos, cupões e promoções.'],['Clientes e CRM','Clientes ligados à facturação, com histórico e métricas.'],['Fecho e tesouraria','Fundo de caixa, fecho diário e mensal e relatório de turno.'],['Relatórios e auditoria','Relatórios mensais e anuais e registo de quem fez o quê.'],['Folha de pagamento','Funcionários, salários e pagamentos da equipa.'],['Dashboard','Facturação, cobrança e actividade da equipa em tempo real.'],['Configurações','Dados da empresa, logótipo, moeda e métodos de pagamento.']];

const pages=[
{file:'index.html',title:'Resolve Holdings | Software, servidores e consultoria em Moçambique',desc:'A Resolve desenvolve software à medida, presta consultoria e tem dois produtos: a Fiscora, para facturação e gestão, e a CloudHost, para servidores e domínios pagos em metical.',body:`
<section class="hero aur dk home"><div class="in hg">
<div class="ht"><p class="eb">Tecnologia · Moçambique</p><h1>Resolvemos a parte técnica. Você trata do negócio.</h1><p class="lead">Software à medida, consultoria e duas plataformas prontas a usar: a Fiscora e a CloudHost.</p><div class="acts">${go('contacto.html','Falar connosco','lg')}<a class="lnk" href="#pecas">Ver o que fazemos</a></div></div>
${R3D('hr3d')}
</div></section>
${reveal('O nosso símbolo é um <em>R</em> feito de três peças. Uma é a base onde tudo corre. Outra é a solução que encaixa no problema. A terceira é o passo em frente que a sua empresa dá quando a tecnologia deixa de ser um problema.')}
<div id="pecas" class="stack">
${panel('p1','01 · Serviço','Software à medida','Sites, aplicações móveis, sistemas de gestão e integrações, feitos para a forma como a sua equipa trabalha.',PECA('arco','fl'),go('servicos.html#software','Ver serviços'))}
${panel('p2','02 · Serviço','Consultoria','Uma opinião técnica antes de investir: comparamos opções, planeamos e revemos o que já existe.',PECA('base','fl'),go('servicos.html#consultoria','Pedir consultoria'))}
${panel('p3','03 · Produto','Fiscora','Facturação, vendas ao balcão e no restaurante, stock, entregas e cobranças numa só plataforma.',SHF,go('fiscora.html','Conhecer a Fiscora')+'<a class="lnk" href="https://fiscora.cloud">fiscora.cloud</a>')}
${panel('p4','04 · Produto','CloudHost','Servidores VPS, domínios e certificados, pagos em metical por M-Pesa ou e-Mola.',SHC,go('cloudhost.html','Conhecer a CloudHost')+'<a class="lnk" href="https://cloudhosthere.com">cloudhosthere.com</a>')}
</div>
<section class="sect lt"><div class="in">
${head('Para quem','Feito para negócios como o seu')}
<ul class="pills" data-pop>${['Lojas e mercearias','Restaurantes e take-away','Entregas e estafetas','Importadores e distribuidores','Empresas com várias lojas','Prestadores de serviços','Programadores e agências','Contabilistas e consultores'].map(t=>`<li>${t}</li>`).join('')}</ul>
<p class="cen"><a class="lnk" href="solucoes.html">Descubra o que serve ao seu negócio</a></p>
</div></section>
<section class="sect lt soft"><div class="in">
${head('Como trabalhamos','Um pedido chega. A sua equipa sabe o que acontece a seguir.','Desenhamos a solução com quem a vai usar, para que cada pessoa saiba qual é o passo seguinte.')}
${cards([['Ouvimos primeiro','Pedimos a quem faz o trabalho que nos mostre como trabalha e onde perde tempo.'],['Proposta por escrito','Antes de começar, recebe o que será feito, o prazo e o preço.'],['Vê o trabalho a crescer','Mostramos versões a funcionar pelo caminho, para corrigir cedo o que falta.'],['Experimenta antes de pagar','Nos produtos, comece pelos planos de entrada e cresça quando fizer sentido.']])}
</div></section>
<section class="pil dk" data-pillars><div class="pin aur"><div class="in pilg">
<div class="pilv">${R3D('pr3d')}</div>
<div class="pilt"><p class="eb">As três peças da Resolve</p>
<ol>
<li class="on"><span>01</span><h2>Base</h2><p>A haste do R. Servidores e domínios onde os sistemas correm: a CloudHost.</p></li>
<li><span>02</span><h2>Solução</h2><p>O arco. O sistema certo, encaixado no problema: a Fiscora ou um software à medida.</p></li>
<li><span>03</span><h2>Avanço</h2><p>A perna em laranja. O passo em frente que o seu negócio dá com menos papel e menos problemas técnicos.</p></li>
</ol></div>
</div></div></section>
${cta('Se pudesse deixar de fazer uma tarefa à mão amanhã, qual seria?','Conte-nos por WhatsApp. Respondemos em português.',go('contacto.html','Falar connosco','lg')+`<a class="lnk" href="${WA}">Abrir o WhatsApp</a>`)}`},

{file:'servicos.html',title:'Serviços | Resolve Holdings',desc:'Desenvolvimento de software e consultoria: sites, aplicações móveis, sistemas de gestão e integrações, pela equipa que criou a Fiscora e a CloudHost.',body:`
${hero('Serviços','Software feito para a sua empresa','Desenvolvemos sites, aplicações e sistemas à medida. Se ainda está a decidir o que precisa, começamos pela consultoria.',go('contacto.html#software','Falar do meu projecto','lg')+'<a class="lnk" href="#trabalho">Ver o que já fizemos</a>',PECA('arco','hp fl'))}
<section class="sect lt" id="software"><div class="in">
${head('Desenvolvimento','Desenvolvimento de software')}
${cards(SERV.map(([k,t,d])=>[t,d,ico(k)]),'c4')}
</div></section>
<section class="sect lt soft" id="consultoria"><div class="in split">
<div>${head('Consultoria','Uma opinião técnica antes de gastar dinheiro','Serve também para quem vai contratar outra equipa.')}<div class="acts">${go('contacto.html#consultoria','Pedir consultoria')}</div></div>
${rows([['Escolher sistemas','Comparamos as opções e dizemos se vale a pena comprar pronto ou desenvolver.'],['Planear um projecto','Transformamos a ideia numa lista do que fazer, por ordem de prioridade.'],['Rever o que já existe','Analisamos os sistemas actuais e apontamos o que convém corrigir primeiro.'],['Passar do papel ao digital','Definimos que tarefas mudar primeiro e como a equipa se adapta.']])}
</div></section>
<section class="sect lt"><div class="in">
${head('Processo','Como corre um projecto')}
${cards([['Conversa','Explica-nos o problema, quem vai usar e o que já existe.'],['Proposta','Recebe por escrito o que será feito, o prazo e o preço.'],['Desenvolvimento','Vê versões a funcionar pelo caminho e vai dando a sua opinião.']],'c3')}
</div></section>
<section class="sect dk aur" id="trabalho"><div class="in">
${head('Trabalho feito','Feito por nós','A Fiscora e a CloudHost são produtos do grupo. Estão online e pode experimentá-los.')}
<div class="work">
<a class="rv" href="fiscora.html">${SHF}<h3>Fiscora</h3><p>Facturação, vendas, restaurante, stock e entregas numa só plataforma.</p></a>
<a class="rv" href="cloudhost.html">${SHC}<h3>CloudHost</h3><p>Venda de servidores e domínios, com pagamentos por M-Pesa e e-Mola.</p></a>
</div></div></section>
${cta('Conte-nos o que quer construir.','Basta uma ideia geral. As perguntas fazemos nós.',go('contacto.html#software','Enviar mensagem','lg'))}`},

{file:'fiscora.html',title:'Fiscora | Resolve Holdings',desc:'Fiscora: facturação com IVA, vendas ao balcão e no restaurante, stock, entregas com estafetas, fecho de caixa e folha de pagamento, para empresas moçambicanas.',body:`
${hero('Produto · fiscora.cloud','Fiscora: facturação, vendas e entregas','Facture, venda ao balcão ou no restaurante, controle o stock, faça entregas com estafetas e acompanhe cobranças numa só plataforma.',go('https://fiscora.cloud','Começar gratuitamente','lg')+'<a class="lnk" href="contacto.html#fiscora">Pedir demonstração</a>',`<div class="hshot">${SHF}</div>`,'fis')}
<section class="sect lt"><div class="in">
${head('Módulos','O que a Fiscora faz','Os módulos disponíveis dependem do plano.')}
${cards(MODS,'c3 mods')}
</div></section>
<section class="sect lt soft"><div class="in">
${head('Começar','Da conta à cobrança em três passos')}
${cards([['Configure a empresa','Dados fiscais, logótipo e métodos de pagamento.'],['Emita a factura','Cliente, itens, IVA, descontos e notas.'],['Envie e acompanhe','PDF ou email, registo do pagamento e estado da factura.']],'c3')}
</div></section>
<section class="sect lt"><div class="in">
${head('Planos','Preços em meticais')}
<div class="plans">
<div class="plan rv"><h3>Gratuito</h3><p class="pr">0 <small>MTn/mês</small></p><ul><li>5 facturas por mês</li><li>1 utilizador</li><li>100 MB de armazenamento</li><li>Módulo de facturação</li></ul></div>
<div class="plan hot rv"><h3>Premium</h3><p class="pr">1.250 <small>MTn/mês</small></p><ul><li>Facturas e utilizadores ilimitados</li><li>1 GB de armazenamento</li><li>Facturação e inventário</li><li>Notas de crédito</li><li>Multi-moeda</li></ul></div>
<div class="plan rv"><h3>Enterprise</h3><p class="pr">15.000 <small>MTn/mês</small></p><ul><li>Todos os módulos</li><li>CRM e dashboards</li><li>100 GB de armazenamento</li><li>Acesso à API</li><li>Relatórios avançados e suporte prioritário</li></ul></div>
</div>
<p class="note">Preços publicados em fiscora.cloud em Dezembro de 2026. Confirme no site antes de aderir.</p>
</div></section>${cta('Experimente com as suas próprias facturas.','O plano gratuito permite emitir 5 facturas por mês.',go('https://fiscora.cloud','Abrir fiscora.cloud','lg')+'<a class="lnk" href="contacto.html#fiscora">Tirar dúvidas</a>')}`},

{file:'cloudhost.html',title:'CloudHost | Resolve Holdings',desc:'CloudHost: servidores VPS com SSD a partir de 13 dólares por mês, domínios e certificados SSL, pagos em metical por M-Pesa ou e-Mola, com suporte em português.',body:`
${hero('Produto · cloudhosthere.com','CloudHost: servidores e domínios pagos por telemóvel','VPS, domínios e certificados SSL numa só conta. A factura paga-se em metical, por M-Pesa ou e-Mola.',go('https://cloudhosthere.com/#planos','Escolher um plano','lg')+'<a class="lnk" href="contacto.html#cloudhost">Pedir ajuda</a>',`<div class="hshot">${SHC}</div>`,'chh')}
<section class="sect lt"><div class="in">
${head('Planos VPS','Do primeiro projecto ao sistema da empresa','Preços em dólares, cobrados em metical. O pagamento anual custa o equivalente a 10 meses.')}
<div class="plans six">
${[['Starter',4,8,100,13],['Plus',6,12,200,18],['Business',8,24,300,32],['Pro',12,48,400,52],['Advanced',16,64,500,72],['Elite',18,96,600,92]].map(r=>`<div class="plan rv"><h3>${r[0]}</h3><p class="pr">US$ ${r[4]} <small>/mês</small></p><ul><li>${r[1]} vCPU</li><li>${r[2]} GB de RAM</li><li>${r[3]} GB SSD</li></ul></div>`).join('\n')}
</div>
<p class="note">Preços publicados em cloudhosthere.com em Dezembro de 2026.</p>
</div></section>
<section class="sect lt soft"><div class="in split">
${head('Incluído','Em todos os VPS','O servidor chega com o sistema instalado e os dados de acesso no seu painel.')}
${rows([['Ubuntu 24.04 LTS','Versão com suporte de longa duração, pronta a usar.'],['Acesso root por SSH','Controlo total para instalar o que precisar.'],['IP público próprio','Um endereço IPv4 só para o seu servidor.'],['Datacenter na Europa','Infra-estrutura com redundância de rede.']])}
</div></section>
<section class="sect lt"><div class="in">
${head('Como funciona','Do pedido ao acesso')}
${cards([['Escolha o serviço','VPS, domínio ou certificado, na sua conta.'],['Confirme no telemóvel','Aprove o pagamento M-Pesa ou e-Mola com o PIN.'],['Receba os acessos','Activação normalmente entre poucos minutos e algumas horas, conforme o serviço.']],'c3')}
</div></section>
<section class="sect lt soft"><div class="in split">
${head('Mais serviços','Além do VPS')}
${rows([['Domínios','.com a US$ 16, .org a US$ 18 e .net a US$ 19 por ano.'],['Certificados SSL','PositiveSSL e Wildcard, configurados pela equipa.'],['WordPress gerido','EasyWP, para ter um site sem administrar um servidor.'],['PremiumDNS e VPN','DNS com protecção contra ataques e navegação privada com FastVPN.'],['Alojamento de sites e email profissional','Brevemente.']])}
</div></section>${cta('Precisa de ajuda para escolher?','Diga-nos o que vai alojar e sugerimos um plano.',go('contacto.html#cloudhost','Falar connosco','lg')+'<a class="lnk" href="https://cloudhosthere.com">Abrir cloudhosthere.com</a>')}`},

{file:'solucoes.html',title:'Soluções | Resolve Holdings',desc:'Marque o que a sua empresa precisa, de facturação e restaurante a domínios e software à medida, e veja que produto ou serviço da Resolve é o indicado.',body:`
${hero('Soluções','O que a sua empresa precisa de resolver?','Marque as opções e indicamos o produto ou serviço certo.','',R3D('hr3d sm'))}
<section class="sect lt"><div class="in">
<div class="pick" id="pick">
<fieldset><legend>Preciso de</legend>
${[['f','Emitir facturas com IVA',1],['f','Controlar o stock'],['f','Registar vendas ao balcão e fechar a caixa'],['f','Gerir mesas, comandas e cozinha'],['f','Receber pedidos por WhatsApp ou QR'],['f','Organizar entregas com estafetas'],['f','Pagar salários da equipa'],['f','Saber quem me deve'],['c','Registar um domínio',1],['c','Ter um site em WordPress'],['c','Alojar um sistema ou uma aplicação'],['c','Pagar servidores em metical'],['s','Um site feito à medida'],['s','Uma aplicação móvel'],['s','Um sistema próprio para a minha empresa'],['s','Ligar sistemas que já uso'],['k','Ajuda para decidir que tecnologia usar']].map((o,i)=>`<label class="opt" for="o${i}"><input type="checkbox" id="o${i}" data-p="${o[0]}" value="${o[1]}"${o[2]?' checked':''}><span>${o[1]}</span></label>`).join('\n')}
</fieldset>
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
</tbody></table></div></div></section>${cta('Não encontrou o que procura?','Descreva o problema e dizemos se temos resposta para ele.',go('contacto.html','Enviar mensagem','lg'))}`},

{file:'sobre.html',title:'Sobre | Resolve Holdings',desc:'A Resolve Holdings é o grupo da Fiscora e da CloudHost. Também desenvolve software à medida e presta consultoria a empresas.',body:`
${hero('Sobre','O grupo por trás da Fiscora e da CloudHost','Cada marca mantém o seu nome, o seu site e a sua função. Com o nome Resolve, desenvolvemos software à medida e prestamos consultoria.','',PECA('avanco','hp fl'))}
${reveal('Muitas ferramentas de gestão e de alojamento são pensadas para outros mercados: em inglês, cobradas em dólares e pagas com cartão. As nossas partem da realidade <em>moçambicana</em>. A Fiscora factura em metical e com IVA. A CloudHost recebe por M-Pesa e e-Mola. As duas falam português.')}
<section class="sect lt"><div class="in split">
${head('Princípios','Como trabalhamos')}
${rows([['Preço à vista','Os planos dos produtos estão publicados. Nos projectos à medida, recebe uma proposta escrita antes de começar.'],['Experimentar antes de pagar','A Fiscora tem um plano gratuito.'],['Contacto directo','Fala connosco por WhatsApp ou chamada, em português.'],['Só o que precisa','Pode usar um produto, os dois ou apenas contratar um serviço.']])}
</div></section>
<section class="sect dk aur" id="parcerias"><div class="in split">
${head('Parcerias','Trabalhar connosco','A Fiscora tem um programa para afiliados e revendedores. Se é contabilista, consultor ou agência e quer levar os nossos produtos aos seus clientes, fale connosco.')}
<div class="acts">${go('contacto.html#parcerias','Propor parceria','lg')}<a class="lnk" href="identidade.html">Ver a identidade visual</a></div>
</div></section>`},

{file:'contacto.html',title:'Contacto | Resolve Holdings',desc:'Fale com a Resolve Holdings por WhatsApp ou chamada sobre software à medida, consultoria, a Fiscora, a CloudHost ou parcerias.',body:`
<section class="hero aur dk"><div class="in cg">
<div class="ht"><p class="eb">Contacto</p><h1>Fale connosco</h1><p class="lead">Escreva a mensagem aqui e continue a conversa no WhatsApp.</p>
<dl class="ways"><div><dt>WhatsApp</dt><dd><a href="${WA}">${WAT}</a></dd></div><div><dt>Chamadas</dt><dd><a href="${TELH}">${TEL}</a></dd></div></dl></div>
<form id="cf" novalidate>
<label class="f" for="nome">Nome<input id="nome" name="nome" autocomplete="name" required aria-describedby="err"></label>
<label class="f" for="empresa">Empresa (opcional)<input id="empresa" name="empresa" autocomplete="organization"></label>
<label class="f" for="assunto">Assunto<select id="assunto" name="assunto"><option>Desenvolvimento de software</option><option>Consultoria</option><option>Fiscora</option><option>CloudHost</option><option>Fiscora e CloudHost</option><option>Parcerias</option><option>Outro assunto</option></select></label>
<label class="f" for="msg">Mensagem<textarea id="msg" name="msg" required aria-describedby="err"></textarea></label>
<p class="err" id="err" role="alert" hidden></p>
<button class="go lg" type="submit"><span>Continuar no WhatsApp</span><i>${AR}</i></button>
<p class="small">O WhatsApp abre com o texto pronto e só segue quando carregar em enviar. Este site não guarda os seus dados.</p>
</form></div></section>`},

{file:'404.html',title:'Página não encontrada | Resolve Holdings',desc:'Esta página não existe no site da Resolve Holdings.',body:`
${hero('Erro 404','Esta peça não encaixa aqui','O endereço pode ter mudado. Comece pela página inicial ou escolha uma secção no menu.',go('index.html','Ir para o início','lg'),PECA('avanco','hp fl'))}`}
];
for(const p of pages)fs.writeFileSync(path.join(OUT,p.file),page(p));
const idx=[...pages.filter(p=>p.file!=='404.html').map(p=>p.file),'identidade.html'];
fs.writeFileSync(path.join(OUT,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${idx.map(f=>`<url><loc>${url(f)}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log('Páginas geradas:',pages.map(p=>p.file).join(', '));
