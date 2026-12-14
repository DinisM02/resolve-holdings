// Gera as páginas do site. Uso: node tools/build.js
// Quando houver domínio próprio, mude apenas SITE.
const fs=require('fs'),path=require('path');
const SITE='https://dinism02.github.io/resolve-holdings/';
const WA='https://wa.me/351963926487',WAT='+351 963 926 487',TEL='+258 86 915 4483';
const OUT=path.join(__dirname,'..');
const MK='<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="10" y="10" width="24" height="80" rx="3" fill="currentColor"/><path d="M40 10H58A22 22 0 0 1 58 54H40Z" fill="currentColor"/><path d="M40 60H63L90 90H67Z" fill="#ff5a1f"/></svg>';
const BRAND=`<a class="brand" href="index.html">${MK}<span><b>Resolve</b><small>Holdings</small></span></a>`;
const NAV=[['index.html','Início'],['fiscora.html','Fiscora'],['cloudhost.html','CloudHost'],['servicos.html','Serviços'],['solucoes.html','Soluções'],['sobre.html','Sobre'],['contacto.html','Contacto']];
const url=f=>SITE+(f==='index.html'?'':f);

const page=({file,title,desc,body})=>`<!DOCTYPE html>
<html lang="pt-MZ">
<head>
<meta charset="utf-8">
<title>${title}</title>
<meta name="claude:search" content="${desc}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${desc}">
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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="css/site.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#conteudo">Saltar para o conteúdo</a>
<header><div class="bar in">
${BRAND}
<button class="mbtn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav class="nav" id="nav" aria-label="Principal">${NAV.map(([h,t])=>`<a href="${h}"${h===file?' aria-current="page"':''}>${t}</a>`).join('')}</nav>
</div></header>
<main id="conteudo">${body}
</main>
<footer><div class="in">
<div class="fg">
<div>${BRAND}<p class="small" style="margin-top:12px;max-width:34ch">Software, servidores e consultoria para empresas moçambicanas.</p></div>
<div><h2>Produtos</h2><ul><li><a href="fiscora.html">Fiscora</a></li><li><a href="cloudhost.html">CloudHost</a></li><li><a href="solucoes.html">Soluções</a></li></ul></div>
<div><h2>Serviços</h2><ul><li><a href="servicos.html#software">Desenvolvimento de software</a></li><li><a href="servicos.html#consultoria">Consultoria</a></li></ul></div>
<div><h2>Grupo</h2><ul><li><a href="sobre.html">Sobre</a></li><li><a href="contacto.html#parcerias">Parcerias</a></li><li><a href="identidade.html">Identidade visual</a></li></ul></div>
<div><h2>Contacto</h2><ul><li><a href="${WA}">WhatsApp<br>${WAT}</a></li><li><a href="tel:+258869154483">Chamadas<br>${TEL}</a></li></ul></div>
</div>
<p class="small fin">© 2026 Resolve Holdings</p>
</div></footer>
<script src="js/site.js"></script>
</body>
</html>
`;

const cta=(h,p,a)=>`
<section class="band cta"><div class="in"><div><h2>${h}</h2><p>${p}</p></div><div class="acts">${a}</div></div></section>`;
const rows=a=>`<ul class="rows">${a.map(([t,d])=>`\n<li><h3>${t}</h3><p>${d}</p></li>`).join('')}\n</ul>`;
const steps=a=>`<ol class="steps">${a.map(([t,d])=>`\n<li><h3>${t}</h3><p>${d}</p></li>`).join('')}\n</ol>`;
const SHF='<div class="shot"><img src="img/fiscora.webp" width="1400" height="708" alt="Página inicial da Fiscora: facturação, clientes e cobrança num só lugar"></div>';
const SHC='<div class="shot"><img src="img/cloudhost.webp" width="1400" height="708" alt="Página inicial da CloudHost: servidores VPS, domínios e certificados SSL"></div>';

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
const servs=a=>`<ul class="servs">${a.map(([k,t,d])=>`\n<li id="${k}">${ico(k)}<h3>${t}</h3><p>${d}</p></li>`).join('')}\n</ul>`;

const pages=[
{file:'index.html',title:'Resolve Holdings',desc:'Software à medida, consultoria e dois produtos: a Fiscora, para facturação e gestão, e a CloudHost, para servidores e domínios pagos por M-Pesa e e-Mola.',body:`
<section class="band hero home"><div class="in">
<div class="htop">
<h1>Software e servidores para empresas moçambicanas</h1>
<div><p class="lead">Use a Fiscora para facturar e gerir, e a CloudHost para alojar. Quando precisa de algo só seu, desenvolvemos à medida.</p>
<div class="acts"><a class="btn b1" href="solucoes.html">Ver o que preciso</a><a class="btn b2" href="contacto.html">Falar connosco</a></div></div>
</div>
<div class="bp">
<div class="fig"><svg viewBox="0 0 120 120" role="img" aria-label="Símbolo da Resolve: três peças que formam um R"><g transform="translate(10 10)"><rect class="pc p1" x="10" y="10" width="24" height="80" rx="3" fill="#fff" style="transform-origin:22px 50px"/><path class="pc p2" d="M40 10H58A22 22 0 0 1 58 54H40Z" fill="#fff" style="transform-origin:60px 32px"/><path class="pc p3" d="M40 60H63L90 90H67Z" fill="#ff5a1f" style="transform-origin:65px 75px"/></g></svg></div>
<ul class="leg">
<li><span>A haste é a base</span><b><a href="cloudhost.html">CloudHost</a></b><p>Servidores, domínios e certificados onde os sistemas funcionam.</p></li>
<li><span>O arco é a solução</span><b><a href="fiscora.html">Fiscora</a></b><p>Facturas, stock, vendas e caixa numa só plataforma.</p></li>
<li><span>A perna é o avanço</span><b>O seu negócio</b><p>Menos tempo em papel e em problemas técnicos, mais tempo com clientes.</p></li>
</ul></div>
</div></section>
<section class="band"><div class="in">
<h2>Dois produtos, já em funcionamento</h2>
<div class="prods">
<article class="prod fi"><div class="tx"><h3>Fiscora</h3><p class="mut">Emite facturas com IVA, controla o stock, regista vendas ao balcão e fecha a caixa do dia. Há um plano gratuito para experimentar.</p><div class="acts"><a class="btn b1" href="fiscora.html">Conhecer a Fiscora</a><a class="btn b2" href="https://fiscora.cloud">Abrir fiscora.cloud</a></div></div>${SHF}</article>
<article class="prod ch"><div class="tx"><h3>CloudHost</h3><p class="mut">Servidores VPS com discos SSD, registo de domínios e certificados SSL. Paga por M-Pesa ou e-Mola, sem cartão nem conta em dólares.</p><div class="acts"><a class="btn b1" href="cloudhost.html">Conhecer a CloudHost</a><a class="btn b2" href="https://cloudhosthere.com">Abrir cloudhosthere.com</a></div></div>${SHC}</article>
</div></div></section>
<section class="band pale"><div class="in">
<div class="split"><h2>Também desenvolvemos à medida</h2><p class="lead">Construímos software para a sua empresa com a equipa que fez a Fiscora e a CloudHost. Fazemos ainda consultoria, para decidir bem antes de investir.</p></div>
${servs(SERV)}
<div class="acts"><a class="btn b1" href="servicos.html">Ver os serviços</a><a class="btn b2" href="servicos.html#consultoria">Consultoria</a></div>
</div></section>
<section class="band"><div class="in split">
<div class="stack"><h2>Por onde começar</h2><p class="lead">Comece pelo problema que mais pesa hoje.</p><p><a class="more" href="solucoes.html">Escolher pelas necessidades</a></p></div>
${rows([['Facturo em papel ou Excel','Fiscora. Crie a factura, descarregue o PDF ou envie por email e acompanhe o pagamento.'],['Não sei o stock que tenho','Fiscora. Catálogo de produtos, existências e alertas de nível mínimo.'],['Quero um domínio para a empresa','CloudHost. Verifique se o nome está livre e registe .com, .net ou .org.'],['Tenho um sistema para alojar','CloudHost. VPS com Ubuntu, IP próprio e acesso root.'],['Nenhum programa serve ao meu negócio','Desenvolvimento à medida. Conte-nos como trabalha e propomos um sistema.']])}
</div></section>${cta('Diga-nos o que precisa de resolver','A conversa é por WhatsApp, em português.','<a class="btn b1" href="contacto.html">Enviar mensagem</a>')}`},

{file:'fiscora.html',title:'Fiscora | Resolve Holdings',desc:'Fiscora: facturação com IVA, inventário, vendas rápidas, fecho de caixa e relatórios para empresas moçambicanas. Plano gratuito e Premium a 1.250 MTn por mês.',body:`
<section class="band fi ph"><div class="in">
<div class="htop"><h1>Fiscora: facturas, stock e caixa no mesmo sítio</h1><div><p class="lead">Plataforma de facturação e gestão feita para empresas moçambicanas. Entra com a conta Google e começa a usar.</p><div class="acts"><a class="btn b1" href="https://fiscora.cloud">Começar gratuitamente</a><a class="btn b2" href="contacto.html#fiscora">Pedir demonstração</a></div></div></div>
${SHF}</div></section>
<section class="band"><div class="in">
<h2>O que a Fiscora faz</h2>
<ul class="mods">${[['Facturas','Facturas, vendas a dinheiro e notas de crédito, com IVA e descontos, em PDF.'],['Cobranças','Veja o que está pago, pendente e vencido.'],['Inventário','Catálogo de produtos, existências e alertas de nível mínimo.'],['Vendas rápidas','Registo de vendas ao balcão sem criar uma factura completa.'],['Fecho de caixa','Totais do dia por método de pagamento e diferenças de caixa.'],['Clientes','Total facturado, última factura e histórico de cada cliente.'],['Relatórios','Leitura mensal e anual da receita, do que foi pago e do que falta.'],['Multi-moeda','Emissão em metical, dólar, euro e outras moedas.'],['Dados da empresa','Logótipo, assinatura e métodos de pagamento nos documentos.']].map(m=>`\n<li><h3>${m[0]}</h3><p>${m[1]}</p></li>`).join('')}
</ul></div></section>
<section class="band pale" style="--ac:#ee0042"><div class="in">
<h2>Da conta à cobrança em três passos</h2>
${steps([['Configure a empresa','Dados fiscais, logótipo e métodos de pagamento.'],['Emita a factura','Cliente, itens, IVA, descontos e notas.'],['Envie e acompanhe','PDF ou email, registo do pagamento e estado da factura.']])}
</div></section>
<section class="band"><div class="in">
<h2>Planos</h2>
<div class="scroll"><table><caption>Preços publicados em fiscora.cloud em Dezembro de 2026. Confirme no site antes de aderir.</caption><thead><tr><th scope="col">Plano</th><th scope="col">Inclui</th><th scope="col" class="n">Por mês</th></tr></thead><tbody>
<tr><th scope="row">Gratuito</th><td>5 facturas por mês, 1 utilizador, 100 MB, módulo de facturação</td><td class="n">0 MTn</td></tr>
<tr><th scope="row">Premium</th><td>Facturas e utilizadores ilimitados, 1 GB, inventário, notas de crédito, multi-moeda</td><td class="n">1.250 MTn</td></tr>
<tr><th scope="row">Enterprise</th><td>Todos os módulos, CRM e dashboards, 100 GB, API, relatórios avançados, suporte prioritário</td><td class="n">15.000 MTn</td></tr>
</tbody></table></div></div></section>${cta('Experimente com as suas próprias facturas','O plano gratuito permite emitir 5 facturas por mês.','<a class="btn b1" href="https://fiscora.cloud">Abrir fiscora.cloud</a><a class="btn b2" href="contacto.html#fiscora">Tirar dúvidas</a>')}`},

{file:'cloudhost.html',title:'CloudHost | Resolve Holdings',desc:'CloudHost: servidores VPS com SSD a partir de 13 dólares por mês, domínios e certificados SSL, pagos por M-Pesa ou e-Mola, com suporte em português.',body:`
<section class="band ch ph"><div class="in">
<div class="htop"><h1>CloudHost: servidores e domínios pagos por telemóvel</h1><div><p class="lead">VPS, domínios e certificados SSL numa só conta. A factura paga-se em metical, por M-Pesa ou e-Mola.</p><div class="acts"><a class="btn b1" href="https://cloudhosthere.com/#planos">Escolher um plano</a><a class="btn b2" href="contacto.html#cloudhost">Pedir ajuda</a></div></div></div>
${SHC}</div></section>
<section class="band"><div class="in">
<h2>Planos VPS</h2>
<div class="scroll"><table><caption>Preços publicados em cloudhosthere.com em Dezembro de 2026, cobrados em metical. O pagamento anual custa o equivalente a 10 meses.</caption><thead><tr><th scope="col">Plano</th><th scope="col" class="n">vCPU</th><th scope="col" class="n">RAM</th><th scope="col" class="n">SSD</th><th scope="col" class="n">Por mês</th></tr></thead><tbody>
${[['Starter',4,8,100,13],['Plus',6,12,200,18],['Business',8,24,300,32],['Pro',12,48,400,52],['Advanced',16,64,500,72],['Elite',18,96,600,92]].map(r=>`<tr><th scope="row">${r[0]}</th><td class="n">${r[1]}</td><td class="n">${r[2]} GB</td><td class="n">${r[3]} GB</td><td class="n">US$ ${r[4]}</td></tr>`).join('\n')}
</tbody></table></div></div></section>
<section class="band pale"><div class="in split">
<div class="stack"><h2>Incluído em todos os VPS</h2><p class="lead">O servidor chega com o sistema instalado e os dados de acesso no seu painel.</p></div>
${rows([['Ubuntu 24.04 LTS','Versão com suporte de longa duração, pronta a usar.'],['Acesso root por SSH','Controlo total para instalar o que precisar.'],['IP público próprio','Um endereço IPv4 só para o seu servidor.'],['Datacenter na Europa','Infra-estrutura com redundância de rede.']])}
</div></section>
<section class="band" style="--ac:#ff4d1c"><div class="in">
<h2>Do pedido ao acesso</h2>
${steps([['Escolha o serviço','VPS, domínio ou certificado, na sua conta.'],['Confirme no telemóvel','Aprove o pagamento M-Pesa ou e-Mola com o PIN.'],['Receba os acessos','Activação normalmente entre poucos minutos e algumas horas, conforme o serviço.']])}
</div></section>
<section class="band pale"><div class="in split">
<h2>Além do VPS</h2>
${rows([['Domínios','.com a US$ 16, .org a US$ 18 e .net a US$ 19 por ano.'],['Certificados SSL','PositiveSSL e Wildcard, configurados pela equipa.'],['WordPress gerido','EasyWP, para ter um site sem administrar um servidor.'],['PremiumDNS e VPN','DNS com protecção contra ataques e navegação privada com FastVPN.'],['Alojamento de sites e email profissional','Brevemente.']])}
</div></section>${cta('Precisa de ajuda para escolher?','Diga-nos o que vai alojar e sugerimos um plano.','<a class="btn b1" href="contacto.html#cloudhost">Falar connosco</a><a class="btn b2" href="https://cloudhosthere.com">Abrir cloudhosthere.com</a>')}`},

{file:'servicos.html',title:'Serviços | Resolve Holdings',desc:'Desenvolvimento de software e consultoria: sites, aplicações móveis, sistemas de gestão e integrações, pela equipa que criou a Fiscora e a CloudHost.',body:`
<section class="band hero"><div class="in htop"><h1>Software feito para a sua empresa</h1><div><p class="lead">Desenvolvemos sites, aplicações e sistemas à medida. Se ainda está a decidir o que precisa, começamos pela consultoria.</p><div class="acts"><a class="btn b1" href="contacto.html#software">Falar do meu projecto</a><a class="btn b2" href="#trabalho">Ver o que já fizemos</a></div></div></div></section>
<section class="band" id="software"><div class="in">
<h2>Desenvolvimento de software</h2>
${servs(SERV)}
</div></section>
<section class="band pale" id="consultoria"><div class="in split">
<div class="stack">${ico('consultoria')}<h2>Consultoria</h2><p class="lead">Uma opinião técnica antes de gastar dinheiro. Serve também para quem vai contratar outra equipa.</p><p><a class="more" href="contacto.html#consultoria">Pedir consultoria</a></p></div>
${rows([['Escolher sistemas','Comparamos as opções e dizemos se vale a pena comprar pronto ou desenvolver.'],['Planear um projecto','Transformamos a ideia numa lista do que fazer, por ordem de prioridade.'],['Rever o que já existe','Analisamos os sistemas actuais e apontamos o que convém corrigir primeiro.'],['Passar do papel ao digital','Definimos que tarefas mudar primeiro e como a equipa se adapta.']])}
</div></section>
<section class="band"><div class="in">
<h2>Como corre um projecto</h2>
${steps([['Conversa','Explica-nos o problema, quem vai usar e o que já existe.'],['Proposta','Recebe por escrito o que será feito, o prazo e o preço.'],['Desenvolvimento','Vê versões a funcionar pelo caminho e vai dando a sua opinião.']])}
</div></section>
<section class="band pale" id="trabalho"><div class="in">
<h2>Trabalho feito por nós</h2>
<p class="lead" style="margin-top:16px">A Fiscora e a CloudHost são produtos do grupo. Estão online e pode experimentá-los.</p>
<div class="work">
<article><a href="fiscora.html"><img src="img/fiscora.webp" width="1400" height="708" loading="lazy" alt="Página inicial da Fiscora"><h3>Fiscora</h3></a><p>Plataforma de gestão com facturas em PDF, stock, vendas ao balcão e relatórios.</p></article>
<article><a href="cloudhost.html"><img src="img/cloudhost.webp" width="1400" height="708" loading="lazy" alt="Página inicial da CloudHost"><h3>CloudHost</h3></a><p>Venda de servidores e domínios, com pagamentos por M-Pesa e e-Mola.</p></article>
</div></div></section>${cta('Conte-nos o que quer construir','Basta uma ideia geral. As perguntas fazemos nós.','<a class="btn b1" href="contacto.html#software">Enviar mensagem</a>')}`},

{file:'solucoes.html',title:'Soluções | Resolve Holdings',desc:'Marque o que a sua empresa precisa, de facturação e domínios a software à medida, e veja que produto ou serviço da Resolve é o indicado.',body:`
<section class="band"><div class="in">
<h1>O que a sua empresa precisa de resolver?</h1>
<p class="lead" style="margin:18px 0 44px">Marque as opções e indicamos o produto ou serviço certo.</p>
<div class="pick" id="pick">
<fieldset><legend>Preciso de</legend>
${[['f','Emitir facturas com IVA',1],['f','Controlar o stock'],['f','Registar vendas ao balcão e fechar a caixa'],['f','Saber quem me deve'],['f','Ter relatórios mensais de receita'],['c','Registar um domínio',1],['c','Ter um site em WordPress'],['c','Alojar um sistema ou uma aplicação'],['c','Pagar servidores em metical'],['s','Um site feito à medida'],['s','Uma aplicação móvel'],['s','Um sistema próprio para a minha empresa'],['s','Ligar sistemas que já uso'],['k','Ajuda para decidir que tecnologia usar']].map((o,i)=>`<label class="opt" for="o${i}"><input type="checkbox" id="o${i}" data-p="${o[0]}" value="${o[1]}"${o[2]?' checked':''}>${o[1]}</label>`).join('\n')}
</fieldset>
<div class="res" aria-live="polite"><h2 id="r-t">Fiscora + CloudHost</h2><p id="r-d">A Fiscora trata da gestão do negócio e a CloudHost dos domínios e servidores.</p><div class="acts"><a class="btn b1" id="r-w" href="${WA}">Pedir por WhatsApp</a><a class="btn b2" id="r-l" href="fiscora.html" hidden>Conhecer a Fiscora</a></div></div>
</div></div></section>
<section class="band pale"><div class="in">
<h2>Exemplos por tipo de negócio</h2>
<div class="scroll"><table><thead><tr><th scope="col">Negócio</th><th scope="col">Na Fiscora</th><th scope="col">Na CloudHost</th></tr></thead><tbody>
<tr><th scope="row">Loja ou mercearia</th><td>Vendas rápidas, stock e fecho de caixa</td><td>Domínio, quando quiser estar online</td></tr>
<tr><th scope="row">Prestador de serviços</th><td>Facturas em PDF, clientes e cobranças</td><td>Domínio e site em WordPress</td></tr>
<tr><th scope="row">Importador ou distribuidor</th><td>Multi-moeda, inventário e relatórios</td><td>VPS para sistemas internos</td></tr>
<tr><th scope="row">Programador ou agência</th><td>Facturação aos clientes</td><td>VPS com acesso root e domínios dos projectos</td></tr>
</tbody></table></div></div></section>${cta('Não encontrou o que procura?','Descreva o problema e dizemos se temos resposta para ele.','<a class="btn b1" href="contacto.html">Enviar mensagem</a>')}`},

{file:'sobre.html',title:'Sobre | Resolve Holdings',desc:'A Resolve Holdings é o grupo da Fiscora e da CloudHost. Também desenvolve software à medida e presta consultoria a empresas.',body:`
<section class="band hero"><div class="in htop"><h1>O grupo por trás da Fiscora e da CloudHost</h1><p class="lead">Cada marca mantém o seu nome, o seu site e a sua função. Com o nome Resolve, desenvolvemos software à medida e prestamos consultoria. O objectivo é o mesmo: resolver problemas reais das empresas moçambicanas.</p></div></section>
<section class="band"><div class="in split">
<h2>Porque existe</h2>
<div class="stack"><p class="lead">Muitas ferramentas de gestão e de alojamento são pensadas para outros mercados: em inglês, cobradas em dólares e pagas com cartão.</p><p class="lead">As nossas partem da realidade moçambicana. A Fiscora factura em metical e com IVA. A CloudHost recebe por M-Pesa e e-Mola. As duas falam português.</p></div>
</div></section>
<section class="band pale"><div class="in split">
<h2>Como trabalhamos</h2>
${rows([['Preço à vista','Os planos dos produtos estão publicados. Nos projectos à medida, recebe uma proposta escrita antes de começar.'],['Experimentar antes de pagar','A Fiscora tem um plano gratuito.'],['Contacto directo','Fala connosco por WhatsApp ou chamada, em português.'],['Só o que precisa','Pode usar um produto, os dois ou apenas contratar um serviço.']])}
</div></section>
<section class="band"><div class="in split">
<h2>Trabalhar connosco</h2>
<div><p class="lead">A Fiscora tem um programa para afiliados e revendedores. Se é contabilista, consultor ou agência e quer levar os nossos produtos aos seus clientes, fale connosco.</p><div class="acts"><a class="btn b1" href="contacto.html#parcerias">Propor parceria</a><a class="btn b2" href="identidade.html">Ver a identidade visual</a></div></div>
</div></section>`},

{file:'contacto.html',title:'Contacto | Resolve Holdings',desc:'Fale com a Resolve Holdings por WhatsApp ou chamada sobre a Fiscora, a CloudHost, software à medida, consultoria ou parcerias.',body:`
<section class="band hero"><div class="in cg">
<div><h1>Fale connosco</h1><p class="lead" style="margin-top:18px">Escreva a mensagem aqui e continue a conversa no WhatsApp.</p>
<dl class="ways"><div><dt>WhatsApp</dt><dd><a href="${WA}">${WAT}</a></dd></div><div><dt>Chamadas</dt><dd><a href="tel:+258869154483">${TEL}</a></dd></div></dl></div>
<form id="cf" novalidate>
<label class="f" for="nome">Nome<input id="nome" name="nome" autocomplete="name" required aria-describedby="err"></label>
<label class="f" for="empresa">Empresa (opcional)<input id="empresa" name="empresa" autocomplete="organization"></label>
<label class="f" for="assunto">Assunto<select id="assunto" name="assunto"><option>Fiscora</option><option>CloudHost</option><option>Fiscora e CloudHost</option><option>Desenvolvimento de software</option><option>Consultoria</option><option>Parcerias</option><option>Outro assunto</option></select></label>
<label class="f" for="msg">Mensagem<textarea id="msg" name="msg" required aria-describedby="err"></textarea></label>
<p class="err" id="err" role="alert" hidden></p>
<button class="btn b1" type="submit">Continuar no WhatsApp</button>
<p class="small">O WhatsApp abre com o texto pronto e só segue quando carregar em enviar. Este site não guarda os seus dados.</p>
</form></div></section>`},

{file:'404.html',title:'Página não encontrada | Resolve Holdings',desc:'Esta página não existe no site da Resolve Holdings.',body:`
<section class="band"><div class="in"><h1>Esta página não existe</h1><p class="lead" style="margin-top:18px">O endereço pode ter mudado. Comece pela página inicial ou escolha um produto no menu.</p><div class="acts"><a class="btn b1" href="index.html">Ir para o início</a></div></div></section>`}
];
for(const p of pages)fs.writeFileSync(path.join(OUT,p.file),page(p));
const idx=[...pages.filter(p=>p.file!=='404.html').map(p=>p.file),'identidade.html'];
fs.writeFileSync(path.join(OUT,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${idx.map(f=>`<url><loc>${url(f)}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log('Páginas geradas:',pages.map(p=>p.file).join(', '));
