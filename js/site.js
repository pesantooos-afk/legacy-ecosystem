/* Legacy Ecosystem: rolagem, amostra da marca e pedido de orçamento. */
(() => {
  const WHATSAPP = '5511915473953'; // só números, com 55 e DDD

  const T = window.IDIOMA ? IDIOMA.T : (s, x) => x === undefined ? s : s.replace('{x}', () => x); // textos: js/idiomas.js
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const raiz = document.documentElement, G = window.NexusGlobo;
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
  const suave = t => { t = lim(t); return t * t * (3 - 2 * t); };
  const zap = texto => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

  /* ---------- Medidas ---------- */
  let lenis;
  const alt = {}; let W, H, cel;
  const gigante = $('#gigante'), giganteP = $('#gigante-pe'), ponto = $('#ponto');
  const topoDe = el => { let y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; };
  function ajusta(el, larg, teto = 1e4) {
    const r = document.createRange(); el.style.fontSize = '100px'; r.selectNodeContents(el);
    const f = Math.min(teto, 100 * larg / r.getBoundingClientRect().width); el.style.fontSize = f + 'px'; return f;
  }
  function mede(tudo = true) {
    W = raiz.clientWidth; H = tudo || !alt.H ? (alt.H = $('#topo').offsetHeight) : alt.H; cel = W <= 800;
    G.mede();
    const f = ajusta(gigante, W * .985, H * .36 / .686); ajusta(giganteP, W * .985);
    const cap = f * .686;
    const textos = $('.hero__textos');
    const alto = cel ? 84 + textos.offsetHeight + 22 : Math.max(H * .137, 92);
    alt.d = cel ? W * 1.5 : Math.min(W * .515, H * .88);
    alt.globo = alto + cap * .7;
    alt.dr = cel ? Math.min(W * .84, H * .46) : Math.min(H * .74, W * .45);
    const css = raiz.style;
    css.setProperty('--palavra-top', alto - f * .148 + 'px');
    css.setProperty('--textos-top', cel ? '84px' : alto + cap + lim(H * .064, 34, 70) + 'px');
    css.setProperty('--acoes-top', Math.min(H - 84, alt.globo + alt.d * (cel ? .36 : .43)) + 'px');
    css.setProperty('--globo-d', alt.dr + 'px');
    alt.regioes = topoDe($('#regioes')); alt.regFim = alt.regioes + $('#regioes').offsetHeight;
    alt.frase1 = topoDe($('.frase--um')); alt.frase2 = topoDe($('.frase--dois'));
    alt.fecho = topoDe($('#fecho'));
    mostraNome(); medePonto();
  }
  function medePonto() {
    const b = ponto.getBoundingClientRect(); alt.px = b.left + b.width / 2; alt.py = b.top + b.height / 2 + scrollY;
  }

  /* ---------- Sua marca ---------- */
  const campo = $('#nome-marca'), espelho = $('#espelho'), linha = $('#campo-linha'), fechoNome = $('#fecho-nome');
  const limpo = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const guarda = (k, v) => { try { v === undefined ? 0 : sessionStorage.setItem('nexus-' + k, v); return sessionStorage.getItem('nexus-' + k) || ''; } catch { return ''; } };
  function mostraNome() {
    const v = campo.value.trim(), nome = v || T('Sua marca'), slug = limpo(v) || T('suamarca');
    espelho.textContent = campo.value || T('Sua marca');
    $$('[data-nome]').forEach(e => e.textContent = nome);
    $$('[data-slug]').forEach(e => e.textContent = slug + T('.com.br'));
    $$('[data-arroba]').forEach(e => e.textContent = '@' + slug);
    linha.style.fontSize = '';
    const larg = espelho.offsetWidth, cabe = linha.clientWidth * .95, fs = parseFloat(getComputedStyle(linha).fontSize);
    if (larg > cabe) linha.style.fontSize = fs * cabe / larg + 'px';
    fechoNome.textContent = nome; const p = fechoNome.parentNode; p.style.fontSize = '';
    const util = p.parentNode.clientWidth - 2 * parseFloat(getComputedStyle(p.parentNode).paddingLeft), lf = p.offsetWidth;
    if (lf > util) p.style.fontSize = parseFloat(getComputedStyle(p).fontSize) * util / lf + 'px';
  }
  campo.value = guarda('marca');
  campo.addEventListener('input', () => { guarda('marca', campo.value); mostraNome(); medePonto(); pintaMini(); escreve(); });
  $$('.cores input').forEach(i => i.addEventListener('change', () => {
    const [c, n, c2] = i.value.split('|'); $('#amostras').style.setProperty('--cor-2', c2); $('#amostras').style.setProperty('--cor', c); $('#amostras').style.setProperty('--na-cor', n);
  }));

  // Mini site: textos por ramo. Cada item é [nome, preço ou detalhe, desenho]. Edite aqui.
  const IC = {
    sacola: 'M55 75h90l9 80H46z M78 92V68a22 22 0 0 1 44 0v24', camiseta: 'M72 58 42 76l13 26 13-7v60h64v-60l13 7 13-26-30-18a28 18 0 0 1-56 0z', caixa: 'M48 80l52-26 52 26v52l-52 26-52-26z M48 80l52 26 52-26 M100 106v52',
    prato: 'M45 130a55 55 0 0 1 110 0z M36 147h128 M100 75V64', lanche: 'M52 96a48 38 0 0 1 96 0z M46 112h108 M52 128h96v6a16 16 0 0 1-16 16H68a16 16 0 0 1-16-16z', copo: 'M66 70h68l-9 86H75z M100 70l10-26h18 M70 98h60',
    casa: 'M44 100 100 52l56 48 M60 88v66h80V88 M87 154v-34h26v34', predio: 'M64 156V50h72v106z M86 74h4 M110 74h4 M86 98h4 M110 98h4 M88 156v-30h24v30', chave: 'M90 100a22 22 0 1 1-44 0 22 22 0 0 1 44 0z M90 100h68 M142 100v20 M122 100v15',
    coracao: 'M100 154 52 106a29 29 0 0 1 48-34 29 29 0 0 1 48 34z M100 90v32 M84 106h32', agenda: 'M52 66h96v88H52z M52 90h96 M76 54v22 M124 54v22 M100 102v36 M82 120h36', exame: 'M84 48h32 M91 48v38l-29 58a7 7 0 0 0 6 10h64a7 7 0 0 0 6-10l-29-58V48 M76 122h48',
    maleta: 'M44 82h112v70H44z M78 82V64h44v18 M44 112h45 M111 112h45 M89 103h22v20H89z', rolo: 'M52 58h84v28H52z M136 72h18v26h-54v16 M92 114h16v40H92z', raio: 'M110 46 66 110h31l-8 46 46-66h-32z'
  };
  const RAMOS = {
    'loja': { menu: 'Produtos', titulo: 'Novidade toda semana.', botao: 'Comprar', lista: 'Mais vendidos', video: 'Olha o que acabou de chegar', painel: 'Pedidos por semana', itens: [['Camiseta básica', 'R$ 79,90', 'camiseta'], ['Bolsa do dia a dia', 'R$ 149,90', 'sacola'], ['Kit presente', 'R$ 119,90', 'caixa']], texto: 'Aqui entram as fotos, os tamanhos e o prazo de entrega. O cliente escolhe e já fala com você.' },
    'restaurante': { menu: 'Cardápio', titulo: 'Peça sem sair de casa.', botao: 'Fazer pedido', lista: 'Os mais pedidos', video: 'O prato mais pedido da casa', painel: 'Pedidos por semana', itens: [['Prato da casa', 'R$ 42,00', 'prato'], ['Lanche artesanal', 'R$ 34,00', 'lanche'], ['Suco natural', 'R$ 12,00', 'copo']], texto: 'Aqui entram a foto do prato, os ingredientes e os adicionais. O cliente monta o pedido e envia.' },
    'imobiliária': { menu: 'Imóveis', titulo: 'Seu próximo endereço.', botao: 'Agendar visita', lista: 'Imóveis em destaque', video: 'Conheça este apartamento por dentro', painel: 'Visitas por semana', itens: [['Casa com quintal', '3 quartos, à venda', 'casa'], ['Apartamento central', '2 quartos, à venda', 'predio'], ['Studio mobiliado', '1 quarto, para alugar', 'chave']], texto: 'Aqui entram as fotos, a planta, o bairro e o valor. O cliente gosta e marca a visita na hora.' },
    'clínica': { menu: 'Atendimentos', titulo: 'Cuidado com hora marcada.', botao: 'Marcar consulta', lista: 'Atendimentos', video: 'Três dúvidas que todo paciente tem', painel: 'Consultas por semana', itens: [['Primeira consulta', 'Com hora marcada', 'agenda'], ['Exames', 'Veja como se preparar', 'exame'], ['Acompanhamento', 'Retorno com a equipe', 'coracao']], texto: 'Aqui entram a explicação do atendimento, quem atende e como se preparar. O paciente marca sem ligar.' },
    'prestação de serviços': { menu: 'Serviços', titulo: 'Chamou, resolveu.', botao: 'Pedir orçamento', lista: 'O que fazemos', video: 'Antes e depois do serviço', painel: 'Orçamentos por semana', itens: [['Manutenção', 'Casa e empresa', 'maleta'], ['Pintura', 'Interna e externa', 'rolo'], ['Elétrica', 'Instalação e reparo', 'raio']], texto: 'Aqui entram fotos de trabalhos feitos, a região atendida e o que está incluso. O cliente pede o orçamento.' }
  };
  const mini = $('#mini'), html = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
  const desenho = i => `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98"/><path d="${IC[i]}"/></svg>`;
  let ramo = '', tela = { p: 'inicio' };
  function pintaMini(foco) {
    const r = RAMOS[ramo || 'loja'], n = html(campo.value.trim() || T('Sua marca')), it = r.itens[tela.i];
    const volta = '<button type="button" class="ms__volta" data-ir="inicio">' + T('Voltar ao início') + '</button>';
    const corpo = {
      inicio: () => `<div class="ms__capa"><p class="ms__t">${n}. ${T(r.titulo)}</p><button type="button" class="ms__b" data-ir="contato">${T(r.botao)}</button>${desenho(r.itens[0][2])}</div>
        <div class="ms__bloco" data-parte="lista"><h4>${T(r.lista)}</h4><div class="ms__cards">${r.itens.map((x, i) => `<button type="button" data-ir="item" data-i="${i}"><span class="ms__foto">${desenho(x[2])}</span><b>${T(x[0])}</b><span>${T(x[1])}</span></button>`).join('')}</div></div>
        <div class="ms__bloco ms__sobre" data-parte="sobre"><h4>${T('Sobre')}</h4><p>${T('Este é o espaço para contar a história de {x}: quem faz, como trabalha e por que o cliente volta.', n)}</p></div>
        <div class="ms__bloco ms__fim"><h4>${T('Vamos conversar?')}</h4><button type="button" class="ms__b" data-ir="contato">${T(r.botao)}</button></div>`,
      item: () => `<div class="ms__bloco">${volta}<div class="ms__ficha"><div class="ms__foto">${desenho(it[2])}</div><div><h4>${T(it[0])}</h4><p class="ms__preco">${T(it[1])}</p><p>${T(r.texto)}</p><button type="button" class="ms__b" data-ir="contato" data-i="${tela.i}">${T(r.botao)}</button></div></div></div>`,
      contato: () => `<div class="ms__bloco">${volta}<h4>${T(r.botao)}</h4>${it ? `<p>${T('Sobre:')} <b>${T(it[0])}</b></p>` : ''}<form class="ms__form" autocomplete="off"><label>${T('Nome')}<input type="text" name="n" maxlength="40" placeholder="${T('Nome do cliente')}"></label><label>${T('O que você precisa?')}<input type="text" name="q" maxlength="80" placeholder="${T('Escreva aqui')}"></label><button class="ms__b">${T('Enviar')}</button></form></div>`,
      pronto: () => `<div class="ms__bloco">${volta}<h4>${T('Pedido enviado!')}</h4><p class="ms__ok">${T('No site de verdade, esta mensagem chegaria agora no WhatsApp de {x}. Aqui é só uma amostra: nada foi enviado.', n)}</p></div>`
    }[tela.p]();
    mini.innerHTML = `<div class="ms__nav"><button type="button" class="ms__nome" data-ir="inicio">${n}</button><button type="button" data-ir="inicio" data-ate="lista">${T(r.menu)}</button><button type="button" data-ir="inicio" data-ate="sobre">${T('Sobre')}</button><button type="button" data-ir="contato">${T('Contato')}</button></div>${corpo}`;
    if (foco) mini.focus({ preventScroll: true });
  }
  mini.addEventListener('click', e => {
    const b = e.target.closest('[data-ir]'); if (!b) return;
    tela = { p: b.dataset.ir, i: b.dataset.i }; pintaMini(true);
    const parte = b.dataset.ate && mini.querySelector(`[data-parte=${b.dataset.ate}]`);
    mini.scrollTop = 0; if (parte) mini.scrollTo({ top: parte.offsetTop - mini.firstChild.offsetHeight, behavior: calmo ? 'auto' : 'smooth' });
  });
  mini.addEventListener('submit', e => { e.preventDefault(); tela = { p: 'pronto' }; pintaMini(true); mini.scrollTop = 0; });
  const rotulos = () => $$('[data-r]').forEach(e => e.textContent = T(RAMOS[ramo || 'loja'][e.dataset.r]));
  const cheia = $('#cheia'), miniTela = $('#mini-tela');
  $('#mini-abre').addEventListener('click', () => { cheia.style.cssText = $('#amostras').style.cssText; cheia.append(miniTela); cheia.showModal(); mini.scrollTop = 0; if (lenis) lenis.stop(); });
  $('#mini-fecha').addEventListener('click', () => cheia.close());
  cheia.addEventListener('close', () => { $('#mini-casa').prepend(miniTela); if (lenis) lenis.start(); });
  $$('.ramos input').forEach(i => i.addEventListener('change', () => {
    ramo = i.value; rotulos();
    tela = { p: 'inicio' }; mini.scrollTop = 0; pintaMini(); escreve();
  }));

  /* ---------- Pedido ---------- */
  const pessoa = $('#nome-pessoa'), detalhe = $('#detalhe'), itens = $$('#lista input'), enviar = $('#enviar'), erro = $('#erro');
  const BR = { oi: 'Oi!', sou: n => `Aqui é ${n}. `, e: ' e ', s: itens.map(i => i.value), r: {}, pede: 'Vim pelo site e quero um orçamento', de: ' de ', para: ' para ', d: ' O que quero resolver: ' };
  const junta = (a, e) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + e + a[a.length - 1];
  function escreve() {
    const M = window.IDIOMA ? IDIOMA.mensagem : BR, quer = itens.map((i, k) => i.checked && M.s[k]).filter(Boolean);
    const m = campo.value.trim(), n = pessoa.value.trim(), d = detalhe.value.trim(), r = ramo && (M.r[ramo] || ramo);
    const texto = `${M.oi} ${n ? M.sou(n) : ''}${M.pede}${quer.length ? M.de + junta(quer, M.e) : ''}${m ? M.para + m : ''}${r ? (m ? ` (${r})` : (M.paraRamo || {})[ramo] || M.para + r) : ''}.${d ? M.d + d : ''}`;
    $('#balao').textContent = texto; enviar.href = zap(texto);
    if (quer.length) erro.textContent = '';
    $$('[data-zap]').forEach(a => a.href = zap(`${M.oi} ${M.pede}${m ? M.para + m : ''}.`));
  }
  pessoa.value = guarda('pessoa'); detalhe.value = guarda('detalhe');
  pessoa.addEventListener('input', () => { guarda('pessoa', pessoa.value); escreve(); });
  detalhe.addEventListener('input', () => { guarda('detalhe', detalhe.value); escreve(); });
  itens.forEach(i => i.addEventListener('change', escreve));
  enviar.addEventListener('click', e => {
    if (!itens.some(i => i.checked)) { e.preventDefault(); erro.textContent = T('Marque pelo menos um serviço na lista acima.'); itens[0].focus(); }
  });
  $('#orcamento').addEventListener('submit', e => { e.preventDefault(); enviar.click(); });
  escreve(); pintaMini(); rotulos();
  addEventListener('idioma', () => { erro.textContent = ''; abre.textContent = T(menu.hidden ? 'Menu' : 'Fechar'); escreve(); pintaMini(); rotulos(); if (W) mede(); });

  /* ---------- Modelos: setas e arraste ---------- */
  {
    const l = $('#modelos-lista'); let x0 = null, andou = 0;
    $$('[data-passa]').forEach(b => b.addEventListener('click', () => l.scrollBy({ left: b.dataset.passa * l.clientWidth * .7, behavior: calmo ? 'auto' : 'smooth' })));
    const pontas = () => { $('[data-passa="-1"]').disabled = l.scrollLeft < 8; $('[data-passa="1"]').disabled = l.scrollLeft > l.scrollWidth - l.clientWidth - 8; };
    l.addEventListener('scroll', pontas, { passive: true }); addEventListener('resize', pontas); addEventListener('load', pontas); pontas();
    l.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.button) { x0 = e.clientX; andou = 0; } });
    addEventListener('pointermove', e => { if (x0 === null) return; const d = e.clientX - x0; x0 = e.clientX; andou += Math.abs(d); if (andou > 5) { l.classList.add('puxa'); l.scrollLeft -= d; } });
    addEventListener('pointerup', () => { if (x0 === null) return; x0 = null; setTimeout(() => { andou = 0; l.classList.remove('puxa'); }, 0); });
    l.addEventListener('click', e => { if (andou > 5) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  /* ---------- Entradas ---------- */
  const olho = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('viu'); olho.unobserve(e.target); } }), { threshold: .3 });
  $$('[data-entra],.mp').forEach(e => olho.observe(e));

  /* ---------- Relógio e mapa de luzes ---------- */
  const hora = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); $('#hora').innerHTML = `${z(d.getHours())}<i>:</i>${z(d.getMinutes())}`; };
  hora(); setInterval(hora, 5000);
  let dados;
  G.carregada.then(img => {
    const c = document.createElement('canvas'); c.width = 2048; c.height = 2048; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
    const X = (180 - 84) / 360 * 2048 | 0, Y = (90 - 14) / 180 * 1024 | 0, w = 290, h = 290;
    dados = { w, h, luz: x.getImageData(X, Y, w, h).data, ter: x.getImageData(X, Y + 1024, w, h).data }; mapa();
  });
  function mapa() {
    if (!dados) return;
    const c = $('#mapa'), d = Math.min(devicePixelRatio || 1, 2), lw = c.clientWidth, lh = c.clientHeight, x = c.getContext('2d');
    c.width = lw * d; c.height = lh * d; x.scale(d, d);
    const lado = Math.min(lw, lh) * (lw < 600 ? 1.12 : 1.02), ox = (lw - lado) / 2, oy = (lh - lado) / 2, n = lw < 600 ? 74 : 104, p = lado / n, q = dados.w / n;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const a = (Math.floor((j + .5) * q) * dados.w + Math.floor((i + .5) * q)) * 4;
      if (dados.ter[a] < 60) continue;
      let l = 0; for (let v = 0; v < q; v++) for (let u = 0; u < q; u++) l = Math.max(l, dados.luz[(Math.floor(j * q + v) * dados.w + Math.floor(i * q + u)) * 4] || 0);
      l /= 255; x.fillStyle = l > .5 ? '#DCE7FF' : l > .16 ? '#598EFF' : '#263350';
      x.beginPath(); x.arc(ox + (i + .5) * p, oy + (j + .5) * p, p * (.17 + l * .3), 0, 7); x.fill();
    }
  }

  /* ---------- Menu ---------- */
  const menu = $('#menu'), abre = $('#abre'), nav = $('#nav');
  const alterna = v => { menu.hidden = !v; abre.setAttribute('aria-expanded', v); abre.textContent = T(v ? 'Fechar' : 'Menu'); document.body.style.overflow = v ? 'hidden' : ''; nav.style.color = v ? 'var(--creme)' : ''; nav.classList.toggle('aberto', v); raiz.classList.toggle('menu-aberto', v); if (v) { menu.scrollTop = 0; trilho.scrollLeft = 0; } if (lenis) v ? lenis.stop() : lenis.start(); };
  abre.addEventListener('click', () => alterna(menu.hidden));
  // submenu "Apresentações" do topo: fecha ao escolher, ao clicar fora e no Esc
  const sub = $('.nav__links .sub');
  addEventListener('click', e => { if (sub.open && (!sub.contains(e.target) || e.target.closest('a'))) sub.open = false; });
  addEventListener('keydown', e => { if (e.key === 'Escape' && sub.open) { sub.open = false; $('summary', sub).focus(); } });
  menu.addEventListener('click', e => { if (e.target.closest('a') && !menu.hidden) alterna(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { alterna(false); abre.focus(); } });
  // cartelas das apresentações: arrastam com o mouse (com embalo), inclinam com o movimento e seguem o ponteiro
  const trilho = $('#trilho');
  {
  let pega = null, embalo = 0, antes = 0, incl = 0, vivo = false;
  const gira = () => {
    if (!pega && Math.abs(embalo) > .3) { trilho.scrollLeft -= embalo; embalo *= .94; } else if (!pega) embalo = 0;
    const s = trilho.scrollLeft; incl = mix(incl, lim((s - antes) * .9, -14, 14), .22); antes = s;
    trilho.style.setProperty('--incl', incl.toFixed(2) + 'deg');
    vivo = !menu.hidden && (pega || embalo || Math.abs(incl) > .05); if (vivo) requestAnimationFrame(gira);
  };
  const acorda = () => { if (!vivo && !calmo) { vivo = true; requestAnimationFrame(gira); } };
  trilho.addEventListener('scroll', acorda, { passive: true });
  trilho.addEventListener('pointerdown', e => { embalo = 0; if (e.pointerType === 'mouse' && !e.button) pega = { x: e.clientX, de: 0 }; });
  addEventListener('pointermove', e => {
    if (!pega) return; const d = e.clientX - pega.x; pega.x = e.clientX; pega.de += Math.abs(d);
    if (pega.de > 5) { trilho.classList.add('puxa'); trilho.scrollLeft -= d; embalo = calmo ? 0 : mix(embalo, d, .6); acorda(); }
  });
  const solta = () => { if (!pega) return; const m = pega.de > 5; pega = null; trilho.classList.remove('puxa'); if (m) { trilho.dataset.mexeu = 1; setTimeout(() => delete trilho.dataset.mexeu, 0); acorda(); } };
  addEventListener('pointerup', solta); addEventListener('pointercancel', solta);
  trilho.addEventListener('click', e => { if (trilho.dataset.mexeu) { e.preventDefault(); e.stopPropagation(); } }, true);
  trilho.addEventListener('focusin', e => e.target.scrollIntoView({ inline: 'nearest', block: 'nearest' }));
  if (!calmo) {
    $$('.cartela').forEach(c => {
      c.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const b = c.getBoundingClientRect(); c.style.setProperty('--rx', ((.5 - (e.clientY - b.top) / b.height) * 12).toFixed(1) + 'deg'); c.style.setProperty('--ry', (((e.clientX - b.left) / b.width - .5) * 14).toFixed(1) + 'deg'); });
      c.addEventListener('pointerleave', () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); });
    });
    const luz = $('.menu__luz'), segue = e => { luz.style.translate = `${e.clientX}px ${e.clientY}px`; };
    menu.addEventListener('pointermove', segue, { passive: true }); menu.addEventListener('pointerdown', segue, { passive: true });
  }
  }
  if (!calmo && window.Lenis) lenis = new Lenis({ lerp: .11 });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const alvo = $(a.getAttribute('href')); if (!alvo) return; e.preventDefault(); if (!menu.hidden) alterna(false);
    let y = topoDe(alvo) - (alvo.id === 'topo' ? 0 : 70);
    if (alvo.id === 'marca') y += H * (cel ? .2 : .2);
    lenis ? lenis.scrollTo(y, { duration: 1.5, force: true }) : scrollTo({ top: y, behavior: calmo ? 'auto' : 'smooth' });
    if (alvo.id === 'conteudo') { alvo.tabIndex = -1; alvo.focus({ preventScroll: true }); }
  }));

  /* ---------- Girar com a mão ---------- */
  const giro = { lo: 0, la: 0, v: 0, on: false }; let esfera = { cx: 0, cy: 0, r: 0 };
  const hero = $('#topo'), sobre = e => Math.hypot(e.clientX - esfera.cx, e.clientY - esfera.cy) < esfera.r;
  hero.addEventListener('pointerdown', e => {
    if (calmo || e.button || e.target.closest('a') || !sobre(e)) return;
    giro.on = true; giro.x = e.clientX; giro.y = e.clientY; giro.v = 0; giro.te = e.timeStamp; raiz.classList.add('pegando');
    if (e.pointerType === 'mouse') { e.preventDefault(); hero.setPointerCapture(e.pointerId); }
  });
  hero.addEventListener('pointermove', e => {
    if (!giro.on) { if (e.pointerType === 'mouse') hero.classList.toggle('pega', !calmo && sobre(e)); return; }
    const k = 57.3 / esfera.r, dx = (e.clientX - giro.x) * k, dt = Math.max(1, e.timeStamp - giro.te);
    giro.lo -= dx; giro.v = mix(giro.v, -dx / dt * 1000, .5);
    if (e.pointerType === 'mouse') giro.la = lim(giro.la + (e.clientY - giro.y) * k, -40, 40);
    giro.x = e.clientX; giro.y = e.clientY; giro.te = e.timeStamp;
  });
  const solta = () => { giro.on = false; raiz.classList.remove('pegando'); };
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, solta);

  /* ---------- Fundo: azul, preto, azul ---------- */
  const CEU = [[29, 91, 255], [15, 47, 140], [5, 7, 12]], meta = $('meta[name=theme-color]'), fundoRoxo = $('#fundo-roxo'); let ceuAntes = '';
  function ceu(n) { // 0 = roxo, 1 = preto
    const i = n < .5 ? 0 : 1, t = n < .5 ? n * 2 : n * 2 - 1, c = CEU[i].map((v, k) => Math.round(mix(v, CEU[i + 1][k], t))), cor = `rgb(${c})`;
    if (cor === ceuAntes) return; ceuAntes = cor;
    raiz.style.setProperty('--ceu', cor); fundoRoxo.style.opacity = 1 - n; raiz.style.setProperty('--ceu-tinta', 'var(--creme)'); meta.content = cor;
  }

  /* ---------- Quadro a quadro ---------- */
  const voo = $('#voo'); let antes = 0, ultimo = scrollY, dir = 0, t0 = 0, linhas = 0;
  G.carregada.then(() => t0 = performance.now());
  function quadro(ms) {
    requestAnimationFrame(quadro);
    if (lenis) lenis.raf(ms);
    const dt = Math.min(.05, (ms - antes) / 1000); antes = ms;
    const s = scrollY, t = ms / 1000;

    // navegação
    const d = s - ultimo; dir = Math.sign(d) === Math.sign(dir) ? dir + d : d; ultimo = s;
    if (dir > 12 && s > 80) nav.classList.add('some'); else if (dir < -20 || s < 80) nav.classList.remove('some');
    nav.classList.toggle('com-fundo', s > H * .6 && menu.hidden);

    const noite = suave((s - H * .22) / (H * .5)) * (1 - suave((s - alt.fecho + H * .62) / (H * .42)));
    ceu(noite);

    // giro da mão
    if (!giro.on) {
      giro.lo += giro.v * dt; giro.v *= Math.exp(-dt * 1.4); giro.la *= Math.exp(-dt * .9);
      if (s > H * .08) { giro.lo = ((giro.lo + 180) % 360 + 360) % 360 - 180; giro.v = 0; giro.lo *= Math.exp(-dt * 5); }
    }

    // roteiro do globo
    const sobe = suave(s / (H * .95));
    const r = mix(alt.d, alt.dr, sobe) / 2;
    const cyHero = alt.globo + alt.d / 2;
    let cy = mix(cyHero, H * (cel ? .36 : .5), sobe);
    let k; // caminho da volta ao mundo
    if (cel) { cy = Math.min(cy, Math.max(alt.frase1 - s - r - 34, -r * 2)); k = suave((s - H * .1) / (H * .85)); }
    else { cy -= suave((s - (alt.regFim - H * 1.05)) / (H * .95)) * (H * .5 + r * 1.35); k = suave((s - H * .1) / (H * 1.65)); }
    const lon = -52 + 360 * k + giro.lo + (calmo ? 0 : Math.sin(t * .22) * 5 * (1 - sobe));
    const lat = mix(cel ? -44 : -50, -14, sobe) + Math.sin(Math.PI * k) * 26 + giro.la;
    const quer = s > (cel ? H * .74 : H * 1.45) ? 1 : 0;
    linhas = calmo ? quer : lim(linhas + (quer ? dt / 1.7 : -dt / .5));

    // o ponto solta do globo e pousa no fim do nome
    const chega = alt.py - H * .62, sai = chega - H * (cel ? .62 : .72), v = lim((s - sai) / (chega - sai));
    esfera = { cx: W / 2, cy, r };
    const sp = G.desenha({ ...esfera, lon, lat, noite, acesos: t0 ? (calmo ? 99 : (ms - t0) / 1000 - .4) : 0, linhas, t: calmo ? 0 : t, esconde: v > 0 });
    const voa = v > 0 && v < 1 && !calmo;
    voo.style.opacity = voa ? 1 : 0;
    if (voa) voo.style.transform = `translate(${mix(sp[0], alt.px, suave(v))}px,${mix(Math.max(sp[1], -30), alt.py - s, v * v)}px)`;
    ponto.classList.toggle('aceso', v >= 1 || calmo);
  }

  /* ---------- Começo ---------- */
  let largura = innerWidth;
  const comeca = () => { mede(); document.body.classList.add('pronto'); requestAnimationFrame(quadro); };
  Promise.race([document.fonts.load('600 100px Archivo'), new Promise(r => setTimeout(r, 1800))]).then(comeca, comeca);
  document.fonts.ready.then(() => W && mede());
  let espera; addEventListener('resize', () => { clearTimeout(espera); espera = setTimeout(() => {
    // no celular, a barra do navegador só muda a altura: não refaz a página toda
    if (innerWidth === largura && cel) return G.mede();
    largura = innerWidth; mede(); mapa();
  }, 120); });
  new ResizeObserver(() => { if (W) { alt.fecho = topoDe($('#fecho')); } }).observe(document.body);
})();
