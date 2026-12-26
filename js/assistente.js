/* Assistente da Legacy: conversa guiada, com respostas prontas nos quatro idiomas. Não usa IA e não envia nada para fora.
   Para mudar uma resposta, edite RESP. Preços e prazos precisam bater com apresentacao/ e experiencia/. */
(() => {
  const COL = { 'pt-BR': 0, 'pt-PT': 1, es: 2, en: 3 }, l = () => COL[window.IDIOMA ? IDIOMA.atual : 'pt-BR'] || 0;
  const x = (a, ...v) => { let s = Array.isArray(a) ? (a[l()] || a[0]) : a; v.forEach((q, i) => s = s.replaceAll('{' + i + '}', () => q)); return s; };
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, ZAP = 'https://wa.me/5511915473953?text=';
  const P = {
    launch: { n: 'LEGACY LAUNCH', i: ['R$ 700', '490 €', '490 €', '£590'], m: ['R$ 200/mês', '49 €/mês', '49 €/mes', '£59/month'], d: ['até 7 dias úteis', 'até 7 dias úteis', 'hasta 7 días hábiles', 'up to 7 working days'], q: ['até 4 páginas, com WhatsApp, mapa e formulário', 'até 4 páginas, com WhatsApp, mapa e formulário', 'hasta 4 páginas, con WhatsApp, mapa y formulario', 'up to 4 pages, with WhatsApp, map and form'] },
    growth: { n: 'LEGACY GROWTH', i: ['R$ 1.200', '890 €', '890 €', '£1,090'], m: ['R$ 300/mês', '79 €/mês', '79 €/mes', '£95/month'], d: ['10 a 14 dias úteis', '10 a 14 dias úteis', '10 a 14 días hábiles', '10 to 14 working days'], q: ['até 8 páginas, com catálogo de até 30 itens e pedido pelo WhatsApp', 'até 8 páginas, com catálogo de até 30 artigos e pedido pelo WhatsApp', 'hasta 8 páginas, con catálogo de hasta 30 artículos y pedido por WhatsApp', 'up to 8 pages, with a catalogue of up to 30 items and orders by WhatsApp'] },
    signature: { n: 'LEGACY SIGNATURE', i: ['R$ 2.000', '1.490 €', '1.490 €', '£1,890'], m: ['R$ 450/mês', '119 €/mês', '119 €/mes', '£139/month'], d: ['20 a 30 dias úteis', '20 a 30 dias úteis', '20 a 30 días hábiles', '20 to 30 working days'], q: ['até 12 páginas, com cena em 3D ou animação e agendamento ou simulador', 'até 12 páginas, com cena em 3D ou animação e marcações ou simulador', 'hasta 12 páginas, con escena 3D o animación y reservas o simulador', 'up to 12 pages, with a 3D scene or animation and booking or a simulator'] }
  };
  const B = {
    escolher: ['Me ajude a escolher', 'Ajude-me a escolher', 'Ayúdame a elegir', 'Help me choose'],
    fazem: ['O que vocês fazem?', 'O que fazem?', '¿Qué hacen?', 'What do you do?'],
    preco: ['Quanto custa?', 'Quanto custa?', '¿Cuánto cuesta?', 'How much is it?'],
    prazo: ['Quanto demora?', 'Quanto demora?', '¿Cuánto tarda?', 'How long does it take?'],
    processo: ['Como funciona?', 'Como funciona?', '¿Cómo funciona?', 'How does it work?'],
    exemplos: ['Quero ver exemplos', 'Quero ver exemplos', 'Quiero ver ejemplos', 'Show me examples'],
    contrato: ['Tem fidelidade?', 'Tem fidelização?', '¿Hay permanencia?', 'Is there a contract?'],
    incluso: ['O que a mensalidade inclui?', 'O que inclui a mensalidade?', '¿Qué incluye la cuota?', 'What does the monthly fee include?'],
    pessoa: ['Falar com uma pessoa', 'Falar com uma pessoa', 'Hablar con una persona', 'Talk to a person'],
    apelido: ['Escolher meu apelido', 'Escolher a minha alcunha', 'Elegir mi apodo', 'Choose my nickname']
  };
  const L = { // links
    dig: ['experiencia/', ['Fazer meu diagnóstico', 'Fazer o meu diagnóstico', 'Hacer mi diagnóstico', 'Check my company']],
    apr: ['#planos', ['Ver planos e preços', 'Ver planos e preços', 'Ver planes y precios', 'See plans and prices']],
    pre: ['previa/', ['Ver prévias de sites', 'Ver pré-visualizações', 'Ver vistas previas', 'See website previews']],
    mar: ['#marca', ['Ver com a minha marca', 'Ver com a minha marca', 'Ver con mi marca', 'See it with my brand']],
    cta: ['conta.html', ['Abrir a área do cliente', 'Abrir a área de cliente', 'Abrir el área de cliente', 'Open the client area']],
    pri: ['privacidade.html', ['Política de privacidade', 'Política de privacidade', 'Política de privacidad', 'Privacy policy']]
  };
  const RESP = {
    fazem: { t: ['Três coisas, juntas ou separadas: sites, planilhas e dashboards, e gestão de mídia (flyers, vídeos e stories). A ideia é organizar a presença digital da sua empresa e acompanhar você depois da entrega.', 'Três coisas, juntas ou separadas: sites, folhas de cálculo e dashboards, e gestão de redes (flyers, vídeos e stories). A ideia é organizar a presença digital da sua empresa e acompanhá-lo depois da entrega.', 'Tres cosas, juntas o por separado: sitios web, hojas de cálculo y dashboards, y gestión de redes (flyers, vídeos y stories). La idea es ordenar la presencia digital de tu empresa y acompañarte después de la entrega.', 'Three things, together or separately: websites, spreadsheets and dashboards, and media management (flyers, videos and stories). The idea is to organise your digital presence and stay with you after delivery.'], c: ['escolher', 'preco', 'exemplos'] },
    preco: { f: () => ['launch', 'growth', 'signature'].map(k => `${P[k].n}: ${x(P[k].i)} + ${x(P[k].m)}`), t: ['Os planos de site são estes. O primeiro valor é a implantação, e o segundo é a mensalidade. Dashboards e mídia têm orçamento à parte.', 'Os planos de site são estes. O primeiro valor é a implementação, e o segundo é a mensalidade. Dashboards e redes têm orçamento à parte.', 'Estos son los planes de sitio web. El primer valor es la puesta en marcha y el segundo, la cuota mensual. Dashboards y redes se presupuestan aparte.', 'These are the website plans. The first figure is setup and the second is the monthly fee. Dashboards and media are quoted separately.'], k: ['apr'], c: ['escolher', 'incluso', 'contrato'] },
    prazo: { f: () => ['launch', 'growth', 'signature'].map(k => `${P[k].n}: ${x(P[k].d)}`), t: ['Depende do plano. O prazo conta a partir do primeiro pagamento e de você enviar os textos e as fotos.', 'Depende do plano. O prazo conta a partir do primeiro pagamento e de enviar os textos e as fotografias.', 'Depende del plan. El plazo cuenta desde el primer pago y desde que envías los textos y las fotos.', 'It depends on the plan. Time counts from the first payment and from when you send your texts and photos.'], c: ['escolher', 'processo', 'preco'] },
    processo: { t: ['São quatro passos: a gente conversa, você recebe a proposta com prazo e valor, criamos com você acompanhando, e o site vai ao ar depois de conferido no celular e no computador. Nada começa sem o seu ok.', 'São quatro passos: conversamos, recebe a proposta com prazo e valor, criamos consigo a acompanhar, e o site vai para o ar depois de verificado no telemóvel e no computador. Nada começa sem o seu ok.', 'Son cuatro pasos: conversamos, recibes la propuesta con plazo y precio, creamos contigo al lado y el sitio se publica después de revisarlo en móvil y ordenador. Nada empieza sin tu visto bueno.', 'Four steps: we talk, you get a proposal with timeline and price, we build it with you following along, and the site goes live after being checked on phone and desktop. Nothing starts without your ok.'], c: ['prazo', 'preco', 'pessoa'] },
    exemplos: { t: ['Dá para ver de três jeitos: um mini site com o nome da sua marca, prévias separadas por ramo e um diagnóstico da sua presença digital.', 'Pode ver de três formas: um mini site com o nome da sua marca, pré-visualizações por ramo e um diagnóstico da sua presença digital.', 'Puedes verlo de tres maneras: un mini sitio con el nombre de tu marca, vistas previas por sector y un diagnóstico de tu presencia digital.', 'Three ways to see it: a mini site with your brand name, previews by industry, and a check of your digital presence.'], k: ['mar', 'pre', 'dig'], c: ['escolher', 'preco'] },
    contrato: { t: ['A mensalidade começa quando o site vai ao ar e tem período mínimo de três meses. Sair antes disso tem multa, prevista no contrato. Tudo fica por escrito antes de você fechar.', 'A mensalidade começa quando o site vai para o ar e tem um período mínimo de três meses. Sair antes tem penalização, prevista no contrato. Tudo fica por escrito antes de fechar.', 'La cuota empieza cuando el sitio se publica y tiene un mínimo de tres meses. Salir antes tiene una penalización, prevista en el contrato. Todo queda por escrito antes de cerrar.', 'The monthly fee starts when the site goes live and has a three-month minimum. Leaving earlier carries a charge, set out in the contract. Everything is in writing before you commit.'], c: ['incluso', 'preco', 'pessoa'] },
    incluso: { t: ['Hospedagem, certificado SSL, manutenção técnica, suporte por WhatsApp e e-mail e as alterações do plano. Registro de domínio, verba de anúncios e produção de fotos e vídeos ficam fora, salvo acordo.', 'Alojamento, certificado SSL, manutenção técnica, suporte por WhatsApp e e-mail e as alterações do plano. Registo de domínio, verba de anúncios e produção de fotografias e vídeos ficam de fora, salvo acordo.', 'Alojamiento, certificado SSL, mantenimiento técnico, soporte por WhatsApp y correo y los cambios del plan. El registro de dominio, la inversión en anuncios y la producción de fotos y vídeos no entran, salvo acuerdo.', 'Hosting, SSL certificate, technical maintenance, WhatsApp and e-mail support and the plan’s changes. Domain registration, ad budget and photo or video production are not included, unless agreed.'], c: ['preco', 'contrato', 'pessoa'] },
    projeto: { t: ['Na sua conta você vê a etapa do projeto, abre a prévia, aprova ou pede ajuste e troca recados com a equipe.', 'Na sua conta vê a etapa do projeto, abre a pré-visualização, aprova ou pede ajustes e troca recados com a equipa.', 'En tu cuenta ves la etapa del proyecto, abres la vista previa, apruebas o pides cambios y hablas con el equipo.', 'In your account you can see the project stage, open the preview, approve it or ask for changes, and message the team.'], k: ['cta'], c: ['processo', 'pessoa'] },
    dados: { t: ['Esta conversa fica só no seu aparelho e some quando você fecha a página. Nada é enviado para a gente, a não ser que você toque no WhatsApp.', 'Esta conversa fica só no seu aparelho e desaparece quando fecha a página. Nada nos é enviado, a não ser que toque no WhatsApp.', 'Esta conversación queda solo en tu dispositivo y desaparece al cerrar la página. No se nos envía nada, salvo que toques WhatsApp.', 'This chat stays on your device and disappears when you close the page. Nothing is sent to us unless you tap WhatsApp.'], k: ['pri'], c: ['pessoa'] },
    robo: { t: ['Sou um assistente automático, com respostas prontas da Legacy. Para algo fora do roteiro, chamo uma pessoa.', 'Sou um assistente automático, com respostas preparadas pela Legacy. Para algo fora do guião, chamo uma pessoa.', 'Soy un asistente automático, con respuestas preparadas por Legacy. Para algo fuera del guion, llamo a una persona.', 'I’m an automated assistant with ready-made answers from Legacy. For anything off script, I’ll bring in a person.'], c: ['pessoa', 'fazem', 'escolher'] },
    oi: { t: ['Oi! Me conte o que você procura, ou toque em uma das opções.', 'Olá! Conte-me o que procura, ou toque numa das opções.', '¡Hola! Cuéntame qué buscas o toca una de las opciones.', 'Hi! Tell me what you’re after, or tap an option.'], c: ['escolher', 'fazem', 'preco', 'exemplos'] },
    obrigado: { t: ['Por nada! Se surgir outra dúvida, é só escrever.', 'De nada! Se surgir outra dúvida, é só escrever.', '¡De nada! Si surge otra duda, escríbeme.', 'You’re welcome! If anything else comes up, just type.'], c: ['escolher', 'pessoa'] },
    pessoa: { t: ['Claro. O botão abre o WhatsApp com a mensagem pronta, e você decide se envia. O número é +55 11 91547-3953.', 'Claro. O botão abre o WhatsApp com a mensagem pronta, e decide se envia. O número é +55 11 91547-3953.', 'Claro. El botón abre WhatsApp con el mensaje listo y tú decides si lo envías. El número es +55 11 91547-3953.', 'Of course. The button opens WhatsApp with the message ready, and you decide whether to send it. The number is +55 11 91547-3953.'], z: ['Oi! Vim pelo assistente do site e quero falar com uma pessoa.', 'Olá! Vim pelo assistente do site e quero falar com uma pessoa.', '¡Hola! Vengo del asistente del sitio y quiero hablar con una persona.', 'Hi! I came from the website assistant and would like to talk to a person.'], c: ['escolher', 'preco'] }
  };
  // a ordem importa: vale a primeira que combinar
  const ENTENDE = [
    ['robo', /\b(robo|bot|ia|ai|inteligencia artificial|artificial intelligence)\b|voce e (uma pessoa|humano)|are you (human|real)|eres (una persona|humano)/],
    ['dados', /privacidad|privacy|lgpd|gdpr|meus dados|os meus dados|mis datos|my data/],
    ['apelido', /apelido|alcunha|apodo|nickname|me cham[ae]|meu nome|mi nombre|my name|llamame|call me/],
    ['projeto', /meu projeto|minha conta|area do cliente|acompanh|andamento|mi proyecto|mi cuenta|my project|my account|progress/],
    ['escolher', /escolh|qual (plano|o melhor)|indica|recomend|eleg|que plan|which plan|choose|recommend/],
    ['prazo', /prazo|demora|quanto tempo|quantos dias|rapido|urgente|plazo|tarda|cuanto tiempo|how long|deadline|turnaround/],
    ['contrato', /contrat|multa|cancel|fideli|permanencia|penaliza|minimum|desist/],
    ['incluso', /inclu|hosped|alojam|domini|ssl|manuten|suporte|mantenim|soporte|hosting|domain|support|maintenance/],
    ['preco', /prec|custa|valor|quanto|orcament|plano|mensalidade|cuest|cuanto|presupuest|cuota|price|cost|how much|quote|fee|plans?\b/],
    ['exemplos', /exempl|model|previ|portfol|ejempl|vista|exampl|sample|mostra|ver sites|muestra/],
    ['processo', /como funciona|etapa|passo|processo|proceso|pasos|how (does|do) (it|you)|process|steps/],
    ['pessoa', /pessoa|atendente|humano|whats|telefone|telemovel|ligar|contat|contact|falar com|hablar|persona|person|human|phone|call\b/],
    ['fazem', /o que (voces )?faz|servic|fazem|quem sao|sobre a|legacy|que hacen|quienes|what do you|about (you|the)|who are|(fazer|criar|quero|preciso de|need|want|necesito|quiero) (um |o |a |an |un )?(site|website|web)|dashboard|planilha|instagram|midia|redes|video/],
    ['obrigado', /obrigad|valeu|gracias|thank|thanks/],
    ['oi', /^(oi+|ola|hola|hi|hello|hey|bom dia|boa (tarde|noite)|buen[ao]s|good (morning|evening|afternoon)|e ai|opa)\b/]
  ];
  const U = {
    titulo: ['Assistente da Legacy', 'Assistente da Legacy', 'Asistente de Legacy', 'Legacy assistant'], sub: ['Respostas automáticas', 'Respostas automáticas', 'Respuestas automáticas', 'Automated answers'],
    abre: ['Tirar uma dúvida', 'Tirar uma dúvida', 'Resolver una duda', 'Ask a question'], fecha: ['Fechar conversa', 'Fechar conversa', 'Cerrar conversación', 'Close chat'], campo: ['Escreva sua dúvida', 'Escreva a sua dúvida', 'Escribe tu duda', 'Type your question'], envia: ['Enviar', 'Enviar', 'Enviar', 'Send'], zap: ['Abrir o WhatsApp', 'Abrir o WhatsApp', 'Abrir WhatsApp', 'Open WhatsApp'],
    ola: ['{0}! Sou o assistente da Legacy. Posso explicar o que fazemos, mostrar preços ou ajudar você a escolher um plano.', '{0}! Sou o assistente da Legacy. Posso explicar o que fazemos, mostrar preços ou ajudá-lo a escolher um plano.', '¡{0}! Soy el asistente de Legacy. Puedo explicarte qué hacemos, mostrarte precios o ayudarte a elegir un plan.', '{0}! I’m the Legacy assistant. I can explain what we do, show prices or help you choose a plan.'],
    hora: [['Bom dia', 'Boa tarde', 'Boa noite'], ['Bom dia', 'Boa tarde', 'Boa noite'], ['Buenos días', 'Buenas tardes', 'Buenas noches'], ['Good morning', 'Good afternoon', 'Good evening']],
    qApelido: ['Como você quer que eu te chame? Pode ser nome ou apelido.', 'Como quer que o trate? Pode ser nome ou alcunha.', '¿Cómo quieres que te llame? Puede ser nombre o apodo.', 'What should I call you? A name or a nickname is fine.'],
    okApelido: ['Combinado, {0}! Guardei só neste aparelho.', 'Combinado, {0}! Guardei só neste aparelho.', '¡Hecho, {0}! Lo guardé solo en este dispositivo.', 'Got it, {0}! I saved it on this device only.'],
    nada: ['Essa eu não sei responder com segurança. Quer que eu leve sua pergunta para uma pessoa no WhatsApp?', 'Essa não sei responder com segurança. Quer que leve a sua pergunta a uma pessoa no WhatsApp?', 'Esa no sé responderla con seguridad. ¿Quieres que lleve tu pregunta a una persona por WhatsApp?', 'I can’t answer that one with confidence. Shall I take your question to a person on WhatsApp?'],
    zDuvida: ['Oi! Vim pelo assistente do site. Minha dúvida: ', 'Olá! Vim pelo assistente do site. A minha dúvida: ', '¡Hola! Vengo del asistente del sitio. Mi duda: ', 'Hi! I came from the website assistant. My question: '],
    q1: ['Vamos lá. O que o site precisa fazer?', 'Vamos lá. O que o site precisa de fazer?', 'Vamos. ¿Qué necesita hacer el sitio?', 'Let’s go. What does the website need to do?'],
    a1: [[['Apresentar minha empresa', 'Apresentar a minha empresa', 'Presentar mi empresa', 'Present my company'], 1], [['Mostrar produtos e receber pedidos', 'Mostrar produtos e receber pedidos', 'Mostrar productos y recibir pedidos', 'Show products and take orders'], 2], [['Agendar, simular ou impressionar', 'Marcações, simulador ou impressionar', 'Reservas, simulador o impresionar', 'Bookings, a simulator or a wow effect'], 3], [['Preciso de redes ou planilhas', 'Preciso de redes ou folhas de cálculo', 'Necesito redes u hojas de cálculo', 'I need media or spreadsheets'], 0]],
    q2: ['E de quantas páginas você precisa, mais ou menos?', 'E de quantas páginas precisa, mais ou menos?', '¿Y cuántas páginas necesitas, más o menos?', 'And roughly how many pages do you need?'],
    a2: [[['Até 4', 'Até 4', 'Hasta 4', 'Up to 4'], 1], [['De 5 a 8', 'De 5 a 8', 'De 5 a 8', '5 to 8'], 2], [['Mais de 8', 'Mais de 8', 'Más de 8', 'More than 8'], 3], [['Ainda não sei', 'Ainda não sei', 'Aún no lo sé', 'Not sure yet'], 1]],
    fim: ['Eu começaria pelo {0}: {1}. Fica {2} de implantação e {3}, com prazo de {4}. É uma sugestão; a proposta final sai depois da conversa.', 'Eu começaria pelo {0}: {1}. Fica {2} de implementação e {3}, com prazo de {4}. É uma sugestão; a proposta final sai depois da conversa.', 'Yo empezaría por {0}: {1}. Son {2} de puesta en marcha y {3}, con un plazo de {4}. Es una sugerencia; la propuesta final llega después de conversar.', 'I’d start with {0}: {1}. That’s {2} setup and {3}, taking {4}. It’s a suggestion; the final proposal comes after we talk.'],
    fim0: ['Para redes e planilhas o orçamento é feito caso a caso. Conte o que você precisa no WhatsApp e respondemos com o valor.', 'Para redes e folhas de cálculo o orçamento é feito caso a caso. Conte o que precisa no WhatsApp e respondemos com o valor.', 'Para redes y hojas de cálculo el presupuesto es caso por caso. Cuéntanos qué necesitas por WhatsApp y te respondemos con el precio.', 'Media and spreadsheets are quoted case by case. Tell us what you need on WhatsApp and we’ll reply with a price.'],
    zFim: ['Oi! O assistente do site me sugeriu o plano {0}. Preciso de: {1}. Páginas: {2}.', 'Olá! O assistente do site sugeriu-me o plano {0}. Preciso de: {1}. Páginas: {2}.', '¡Hola! El asistente del sitio me sugirió el plan {0}. Necesito: {1}. Páginas: {2}.', 'Hi! The website assistant suggested the {0} plan. I need: {1}. Pages: {2}.'],
    zFim0: ['Oi! Vim pelo assistente do site e preciso de redes ou planilhas.', 'Olá! Vim pelo assistente do site e preciso de redes ou folhas de cálculo.', '¡Hola! Vengo del asistente del sitio y necesito redes u hojas de cálculo.', 'Hi! I came from the website assistant and need media or spreadsheets.']
  };

  const nome = () => (window.PERFIL && PERFIL.apelido) || '';
  const oi = () => { const h = new Date().getHours(), s = U.hora[l()][h >= 5 && h < 12 ? 0 : h >= 12 && h < 18 ? 1 : 2], n = nome(); return n ? s + ', ' + n : s; };
  const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt !== undefined) e.textContent = txt; return e; };

  const bt = el('button', 'as-bt'); bt.type = 'button'; bt.setAttribute('aria-expanded', 'false'); bt.setAttribute('aria-controls', 'assistente');
  bt.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5a8 7 0 1 1 3.4 5.7L4 18.5l1-3.2a6.600 6.600 0 0 1-1-3.800Z"/><path d="M9 11.500h.01M12 11.500h.01M15 11.500h.01"/></svg>';
  const cx = el('section', 'as'); cx.id = 'assistente'; cx.hidden = true; cx.setAttribute('role', 'dialog'); cx.setAttribute('translate', 'no'); cx.dataset.lenisPrevent = '';
  cx.innerHTML = '<header><img src="apresentacao/icone.svg" alt="" width="36" height="36"><p><b></b><span></span></p><button type="button" class="as-x"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header><div class="as-log" role="log" aria-live="polite" tabindex="0"></div><form><input type="text" maxlength="160" autocomplete="off" enterkeyhint="send"><button><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12.500 6 18.500 12l-6 6"/></svg></button></form>';
  document.body.append(cx, bt);
  const log = cx.querySelector('.as-log'), campo = cx.querySelector('input'), form = cx.querySelector('form');
  let espera = null, vez = 0, r1;
  const rotulos = () => { bt.setAttribute('aria-label', x(U.abre)); bt.title = x(U.abre); cx.setAttribute('aria-label', x(U.titulo)); cx.querySelector('b').textContent = x(U.titulo); cx.querySelector('header span').textContent = x(U.sub); cx.querySelector('.as-x').setAttribute('aria-label', x(U.fecha)); campo.placeholder = x(U.campo); campo.setAttribute('aria-label', x(U.campo)); form.querySelector('button').setAttribute('aria-label', x(U.envia)); };
  const desce = () => log.scrollTo({ top: log.scrollHeight, behavior: calmo ? 'auto' : 'smooth' });
  const eu = t => { log.querySelectorAll('.as-op').forEach(o => o.remove()); log.append(el('p', 'as-eu', t)); desce(); };
  const zap = (t, n) => { const a = el('a', 'as-zap', x(U.zap)); a.href = ZAP + encodeURIComponent(t); a.target = '_blank'; a.rel = 'noopener'; return a; };
  function fala(t, o = {}) {
    const meu = ++vez, p = el('div', 'as-ele'); p.innerHTML = '<i></i><i></i><i></i>'; p.classList.add('as-pensa'); log.append(p); desce();
    setTimeout(() => {
      p.classList.remove('as-pensa'); p.textContent = ''; p.append(el('p', '', t));
      if (o.f) { const u = el('ul'); o.f().forEach(i => u.append(el('li', '', i))); p.append(u); }
      const ks = (o.k || []).map(k => { const a = el('a', 'as-link', x(L[k][1])); a.href = L[k][0]; if (L[k][0][0] === '#') a.addEventListener('click', ev => { ev.preventDefault(); fecha(); const n = document.querySelector('.menu a[href="' + L[k][0] + '"]'); if (n) n.click(); }); return a; });
      if (o.z) ks.push(zap(o.z)); ks.forEach(a => p.append(a));
      if (meu === vez && o.op) { const d = el('div', 'as-op'); o.op.forEach(([txt, faz]) => { const b = el('button', '', txt); b.type = 'button'; b.addEventListener('click', () => { eu(txt); faz(); }); d.append(b); }); log.append(d); }
      desce();
    }, calmo ? 0 : 520);
  }
  const ops = c => (c || []).map(k => [x(B[k]), () => vai(k)]);
  function vai(k) {
    espera = null;
    if (k === 'escolher') return fala(x(U.q1), { op: U.a1.map(a => [x(a[0]), () => { r1 = a; a[1] ? fala(x(U.q2), { op: U.a2.map(b => [x(b[0]), () => fim(b)]) }) : fala(x(U.fim0), { z: x(U.zFim0), op: ops(['fazem', 'exemplos']) }); }]) });
    if (k === 'apelido') { espera = 'apelido'; fala(x(U.qApelido)); campo.focus(); return; }
    const r = RESP[k]; fala(x(r.t), { f: r.f, k: r.k, z: r.z && x(r.z), op: ops(r.c) });
  }
  function fim(b) { const p = P[['launch', 'growth', 'signature'][Math.max(r1[1], b[1]) - 1]]; fala(x(U.fim, p.n, x(p.q), x(p.i), x(p.m), x(p.d)), { z: x(U.zFim, p.n, x(r1[0]), x(b[0])), k: ['apr'], op: ops(['incluso', 'contrato', 'exemplos']) }); }
  form.addEventListener('submit', e => {
    e.preventDefault(); const t = campo.value.trim(); if (!t) return; campo.value = ''; eu(t);
    if (espera === 'apelido') { espera = null; const n = t.replace(/^(me chama de|me chame de|pode me chamar de|meu nome é|o meu nome é|sou o|sou a|sou|eu sou|llámame|me llamo|soy|call me|my name is|i'm|i am)\s+/i, '').replace(/[<>.!]/g, '').trim().slice(0, 24); if (n) { if (window.PERFIL) PERFIL.visitante(n); return fala(x(U.okApelido, n), { op: ops(['escolher', 'fazem', 'preco', 'exemplos']) }); } }
    const n = t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), a = ENTENDE.find(i => i[1].test(n));
    a ? vai(a[0]) : fala(x(U.nada), { z: x(U.zDuvida) + t, op: ops(['escolher', 'preco', 'fazem']) });
  });
  const comeca = () => { log.textContent = ''; espera = null; fala(x(U.ola, oi()), { op: ops(['escolher', 'fazem', 'preco', 'exemplos', ...(nome() ? [] : ['apelido'])]) }); };
  const abre = () => { cx.hidden = false; bt.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('as-aberto'); if (!log.children.length) comeca(); if (matchMedia('(hover:hover)').matches) campo.focus(); };
  const fecha = () => { cx.hidden = true; bt.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('as-aberto'); };
  bt.addEventListener('click', () => { cx.hidden ? abre() : fecha(); });
  cx.querySelector('.as-x').addEventListener('click', () => { fecha(); bt.focus(); });
  cx.addEventListener('keydown', e => { if (e.key === 'Escape') { fecha(); bt.focus(); } });
  addEventListener('idioma', () => { rotulos(); if (log.children.length) comeca(); });
  document.addEventListener('click', e => { const b = e.target.closest('[data-assistente]'); if (b) { e.preventDefault(); const k = b.dataset.assistente; if (k && log.children.length) { eu(x(B[k])); } abre(); if (k) setTimeout(() => vai(k), log.children.length > 1 ? 0 : 700); } });
  rotulos();
})();
