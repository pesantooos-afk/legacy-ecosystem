/* Acompanhamento de projetos: usado em conta.html (cliente) e equipe.html (equipe). Os dados vêm do Supabase, com acesso só do dono e da equipe. */
window.PROJETO = (() => {
  const T = window.IDIOMA ? IDIOMA.T : (s, x) => x === undefined ? s : s.replace('{x}', () => x), lingua = () => window.IDIOMA ? IDIOMA.atual : 'pt-BR';
  const ETAPAS = ['Conversa', 'Proposta', 'Criação', 'Ajustes', 'No ar'];
  const AGORA = ['Estamos entendendo o que você precisa.', 'A proposta está com você. Leia com calma e tire as dúvidas.', 'Estamos criando o seu projeto.', 'Veja a prévia e conte o que quer mudar.', 'Seu projeto está no ar.'];
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
  const ou = r => { if (r.error) throw r.error; return r.data; };
  const dia = s => new Date(s.length === 10 ? s + 'T12:00' : s).toLocaleDateString(lingua(), { day: 'numeric', month: 'short', year: s.length === 10 ? 'numeric' : undefined });
  const quando = s => dia(s) + ', ' + new Date(s).toLocaleTimeString(lingua(), { hour: '2-digit', minute: '2-digit' });
  const link = (u, t, c) => { const a = el('a', c, T(t)); a.href = u; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };

  function trilha(n, interno) {
    const T2 = interno ? s => s : T;
    const o = el('ol', 'etapas');
    ETAPAS.forEach((e, i) => { const l = el('li', i + 1 < n || n === 5 ? 'feita' : i + 1 === n ? 'atual' : '', T2(e)); if (i + 1 === n) l.setAttribute('aria-current', 'step'); o.append(l); });
    return o;
  }
  function historico(recados, equipe) {
    const u = el('ul', 'historico');
    recados.forEach(r => {
      const l = el('li', 'de-' + r.autor + ' t-' + r.tipo), eu = (r.autor === 'equipe') === equipe;
      const t = r.tipo === 'etapa' ? T('Etapa: {x}', T(ETAPAS[r.texto - 1] || '')) : r.tipo === 'aprovado' ? T('Prévia aprovada') : r.texto;
      const quem = r.tipo === 'etapa' ? '' : (eu ? T('Você') : r.autor === 'equipe' ? 'Legacy' : T('Cliente')) + (r.tipo === 'ajuste' ? ' · ' + T('Pedido de ajuste') : '') + ' · ';
      l.append(el('p', '', t), el('small', '', quem + quando(r.criado_em))); u.append(l);
    });
    return u;
  }
  const manda = async (db, projeto, tipo, texto) => ou(await db.from('recados').insert({ projeto, tipo, texto }));

  /** Cartão que o cliente vê */
  function doCliente(db, p, recados, recarrega, aviso) {
    const a = el('article', 'projeto'); a.append(el('h3', '', p.nome), trilha(p.etapa), el('p', 'agora', T(AGORA[p.etapa - 1])));
    if (p.resumo) a.append(el('p', 'resumo', p.resumo));
    if (p.previsao && p.etapa < 5) a.append(el('p', 'previsao', T('Previsão: {x}', dia(p.previsao))));
    const bts = el('div', 'projeto__bts');
    if (p.site && p.etapa === 5) bts.append(link(p.site, 'Abrir meu site', 'pilula')); else if (p.previa) bts.append(link(p.previa, 'Ver a prévia', 'pilula'));
    const tenta = async (b, faz, ok) => { b.disabled = true; try { await faz(); await recarrega(); aviso(ok); } catch { b.disabled = false; aviso('Não deu certo agora. Confira a internet e tente de novo.', true); } };
    // a aprovação vale até o cliente pedir outro ajuste
    const ult = recados.find(x => x.tipo === 'aprovado' || x.tipo === 'ajuste'), aprovou = !!ult && ult.tipo === 'aprovado';
    const f = el('form', 'recado-novo'), r = el('label', 'rot', T('Escreva para a equipe')), t = el('textarea'); t.maxLength = 1000; t.rows = 3; r.append(t);
    const bs = el('div', 'projeto__dois'), envia = el('button', 'pilula', T('Enviar recado')); envia.type = 'submit'; bs.append(envia);
    if (p.previa && (p.etapa === 3 || p.etapa === 4)) {
      const aj = el('button', 'liso', T('Pedir ajuste')); aj.type = 'button';
      aj.addEventListener('click', () => { if (!t.value.trim()) { aviso('Conte o que quer mudar e toque em Pedir ajuste.', true); return t.focus(); } tenta(aj, () => manda(db, p.id, 'ajuste', t.value.trim()), 'Pedido de ajuste enviado.'); }); bs.append(aj);
      if (aprovou) a.append(el('p', 'aprovada', T('Você já aprovou esta prévia. Se mudar de ideia, peça um ajuste.')));
      const ap = el('button', 'liso', T('Aprovar a prévia')); ap.type = 'button'; let certeza = false;
      ap.addEventListener('click', () => { if (!certeza) { certeza = true; ap.textContent = T('Toque de novo para aprovar'); setTimeout(() => { certeza = false; if (ap.isConnected) ap.textContent = T('Aprovar a prévia'); }, 5000); return; } tenta(ap, () => manda(db, p.id, 'aprovado', ''), 'Prévia aprovada. Obrigado!'); });
      if (!aprovou) bts.append(ap);
    }
    if (bts.children.length) a.append(bts);
    f.addEventListener('submit', e => { e.preventDefault(); if (!t.value.trim()) { aviso('Escreva o recado antes de enviar.', true); return t.focus(); } tenta(envia, () => manda(db, p.id, 'recado', t.value.trim()), 'Recado enviado.'); });
    f.append(r, bs); a.append(f, el('h4', '', T('Histórico')), historico(recados, false));
    return a;
  }
  async function carrega(db) {
    const ps = ou(await db.from('projetos').select('*').order('atualizado_em', { ascending: false })), rs = ps.length ? ou(await db.from('recados').select('*').in('projeto', ps.map(p => p.id)).order('id', { ascending: false }).limit(500)) : [];
    return ps.map(p => [p, rs.filter(r => r.projeto === p.id)]);
  }
  return { ETAPAS, el, ou, trilha, historico, manda, doCliente, carrega, dia };
})();
