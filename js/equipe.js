/* Painel da equipe (equipe.html). Só em português: é ferramenta interna. Quem não é da equipe não recebe nada do banco. */
(async () => {
  const C = window.NEXUS, { el, ou, trilha, historico, manda, carrega, ETAPAS } = PROJETO, $ = s => document.querySelector(s);
  const aviso = (t, mau) => { const a = $('#aviso'); a.textContent = t; a.classList.toggle('mau', !!mau); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.textContent = '', 6000); };
  const fecha = (t, l, h) => { $('#porta').textContent = t + ' '; if (l) { const a = el('a', '', l); a.href = h; $('#porta').append(a); } };
  if (!C.dominios.includes(location.hostname)) return fecha('O painel só abre no endereço oficial.');
  const db = supabase.createClient(C.supabaseUrl, C.supabaseChave, { auth: { storageKey: 'nexus-conta' } });
  const { data: { session } } = await db.auth.getSession();
  if (!session) return fecha('Entre na sua conta para abrir o painel.', 'Entrar', 'conta.html#entrar');
  const { data: sim, error } = await db.rpc('sou_da_equipe');
  if (error) return fecha('Não deu para conferir o acesso agora. Recarregue a página.');
  if (!sim) return fecha('Esta página é só da equipe da Legacy.', 'Voltar para a minha conta', 'conta.html');
  $('#porta').hidden = true; $('#mesa').hidden = false;

  let clientes = []; const nome = c => c ? [c.apelido, c.negocio].filter(Boolean).join(', ') || c.email : 'Cliente';
  const campo = (r, n, t, v, extra = {}) => { const l = el('label', 'rot', r), i = el(t === 'area' ? 'textarea' : 'input'); if (t === 'area') i.rows = 2; else i.type = t; i.name = n; i.value = v || ''; Object.assign(i, extra); l.append(i); return l; };
  const tenta = async (b, faz, ok) => { b.disabled = true; try { await faz(); await tudo(); aviso(ok); } catch (e) { aviso(e.code === '23514' ? 'Confira os campos. Os links precisam começar com https://' : 'Não deu certo. Confira a internet e tente de novo.', true); } b.disabled = false; };

  function cartao([p, rs]) {
    const c = clientes.find(x => x.id === p.cliente), ult = rs.find(r => r.tipo !== 'etapa'), espera = ult && ult.autor === 'cliente';
    const d = el('details', 'projeto mesa__p'), s = el('summary'), tx = el('span'); tx.append(el('b', '', p.nome), el('small', '', nome(c) + ' · ' + ETAPAS[p.etapa - 1])); s.append(tx); if (espera) s.append(el('em', '', ult.tipo === 'aprovado' ? 'Aprovou a prévia' : ult.tipo === 'ajuste' ? 'Pediu ajuste' : 'Escreveu')); d.append(s, trilha(p.etapa, true)); d.dataset.id = p.id;
    const f = el('form'), le = el('label', 'rot', 'Etapa'), se = el('select'); se.name = 'etapa'; ETAPAS.forEach((e, i) => { const o = el('option', '', i + 1 + '. ' + e); o.value = i + 1; se.append(o); }); se.value = p.etapa; le.append(se);
    const sv = el('button', 'pilula', 'Salvar'); f.append(campo('Nome do projeto', 'nome', 'text', p.nome, { maxLength: 80, required: true }), le, campo('Link da prévia', 'previa', 'url', p.previa, { placeholder: 'https://' }), campo('Link do site pronto', 'site', 'url', p.site, { placeholder: 'https://' }), campo('Previsão de entrega', 'previsao', 'date', p.previsao), campo('Resumo para o cliente', 'resumo', 'area', p.resumo, { maxLength: 600 }), sv);
    f.addEventListener('submit', e => { e.preventDefault(); const v = n => f.elements[n].value.trim() || null; tenta(sv, async () => ou(await db.from('projetos').update({ nome: v('nome'), etapa: +v('etapa'), previa: v('previa'), site: v('site'), previsao: v('previsao'), resumo: v('resumo') }).eq('id', p.id)), 'Projeto salvo. O cliente já vê a mudança.'); });
    const g = el('form', 'recado-novo'), en = el('button', 'pilula', 'Responder no site'); g.append(campo('Recado para o cliente', 'texto', 'area', '', { maxLength: 1000, required: true }), en);
    g.addEventListener('submit', e => { e.preventDefault(); tenta(en, () => manda(db, p.id, 'recado', g.elements.texto.value.trim()), 'Recado enviado.'); });
    const ac = el('div', 'acoes'); if (c) { const z = el('a', 'liso', 'Avisar no WhatsApp'); z.href = 'https://wa.me/' + c.telefone + '?text=' + encodeURIComponent(`Oi${c.apelido ? ', ' + c.apelido : ''}! O projeto ${p.nome} está na etapa "${ETAPAS[p.etapa - 1]}". Dá para ver tudo na sua conta: https://www.legacyecosystem.com.br/conta.html`); z.target = '_blank'; z.rel = 'noopener'; ac.append(z); }
    const ex = el('button', 'liso', 'Excluir projeto'); ex.type = 'button'; ex.addEventListener('click', () => { if (confirm(`Excluir "${p.nome}" e todo o histórico? Não dá para desfazer.`)) tenta(ex, async () => ou(await db.from('projetos').delete().eq('id', p.id)), 'Projeto excluído.'); }); ac.append(ex);
    d.append(f, g, el('h4', '', 'Histórico'), historico(rs, true), ac); return d;
  }
  async function tudo() {
    const abertos = [...document.querySelectorAll('.mesa__p[open]')].map(d => d.dataset.id);
    clientes = ou(await db.from('perfis').select('id,email,telefone,apelido,negocio,criado_em').order('criado_em', { ascending: false }));
    const s = $('#n-cliente'), v = s.value; s.textContent = ''; clientes.forEach(c => { const o = el('option', '', nome(c) === c.email ? c.email : nome(c) + ' (' + c.email + ')'); o.value = c.id; s.append(o); }); if (v) s.value = v;
    const l = await carrega(db), q = $('#lista'); q.textContent = ''; l.forEach(x => { const d = cartao(x); d.open = abertos.includes(d.dataset.id); q.append(d); });
    $('#vazio').hidden = !!l.length; $('#conta').textContent = `${l.length} ${l.length === 1 ? 'projeto' : 'projetos'}, ${clientes.length} ${clientes.length === 1 ? 'cliente cadastrado' : 'clientes cadastrados'}`;
  }
  $('#novo').addEventListener('submit', e => { e.preventDefault(); const f = e.target; tenta(f.querySelector('.pilula'), async () => { ou(await db.from('projetos').insert({ cliente: f.cliente.value, nome: f.nome.value.trim() })); f.nome.value = ''; }, 'Projeto criado. O cliente já vê na conta dele.'); });
  $('#atualiza').addEventListener('click', e => tenta(e.target, async () => {}, 'Atualizado.'));
  tudo().catch(() => aviso('Não deu para carregar. Recarregue a página.', true));
})();
