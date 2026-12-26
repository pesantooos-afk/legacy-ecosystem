/* Conta do cliente: e-mail, celular e senha. A senha vai direto para o Supabase Auth, que guarda só o hash. */
(() => {
  const T = window.IDIOMA ? IDIOMA.T : s => s, C = window.NEXUS || {}, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const ligado = !!(C.supabaseUrl && C.supabaseChave && window.supabase && (C.dominios || []).includes(location.hostname));
  const aviso = (t, erro) => { const a = $('#aviso'); a.textContent = t ? T(t) : ''; a.classList.toggle('mau', !!erro); if (t) a.scrollIntoView({ block: 'nearest' }); };
  const mostra = id => { $$('.vista').forEach(v => v.hidden = v.id !== id); $$('.abas a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + id)); $('.abas').hidden = !['criar', 'entrar'].includes(id); aviso(''); };
  const daHash = () => mostra(location.hash === '#entrar' ? 'entrar' : 'criar');
  $$('.abas a,[data-vai]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const id = a.dataset.vai || a.hash.slice(1); history.replaceState(null, '', '#' + id); mostra(id); }));
  daHash();
  $$('[data-olho]').forEach(b => b.addEventListener('click', () => { const i = b.parentNode.querySelector('input'), v = i.type === 'password'; i.type = v ? 'text' : 'password'; b.textContent = T(v ? 'Esconder' : 'Mostrar'); b.setAttribute('aria-pressed', v); }));

  addEventListener('idioma', () => { aviso(''); $$('[data-olho]').forEach(b => b.textContent = T(b.getAttribute('aria-pressed') === 'true' ? 'Esconder' : 'Mostrar')); });

  const so = s => s.replace(/\D/g, '');
  const mascara = s => { let d = so(s); if (d.length > 11 && d.startsWith('55')) d = d.slice(2); d = d.slice(0, 11); return d.length < 3 ? d : `(${d.slice(0, 2)}) ` + (d.length < 7 ? d.slice(2) : d.length < 11 ? d.slice(2, 6) + '-' + d.slice(6) : d.slice(2, 7) + '-' + d.slice(7)); };
  $$('input[type=tel]').forEach(i => i.addEventListener('input', () => { if (i.selectionStart === i.value.length) i.value = mascara(i.value); }));
  const falha = (campo, t) => { aviso(t, true); campo.setAttribute('aria-invalid', 'true'); campo.focus(); campo.addEventListener('input', () => campo.removeAttribute('aria-invalid'), { once: true }); return false; };
  const emailOk = i => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim()) || falha(i, 'Confira o e-mail. Exemplo: voce@email.com');
  const telOk = i => /^[1-9]\d(9\d{8}|[2-5]\d{7})$/.test(so(i.value)) || falha(i, 'Confira o celular com DDD. Exemplo: (11) 91234-5678');
  const senhaOk = i => i.value.length >= 8 && /[a-zA-Z]/.test(i.value) && /\d/.test(i.value) || falha(i, 'Use pelo menos 8 caracteres, com letras e números.');

  if (!ligado) { $('#desligado').hidden = false; $$('fieldset').forEach(f => f.disabled = true); return; }
  const db = supabase.createClient(C.supabaseUrl, C.supabaseChave, { auth: { storageKey: 'nexus-conta' } });
  const aqui = location.origin + location.pathname;
  const ERROS = { invalid_credentials: 'E-mail ou senha não conferem.', email_not_confirmed: 'Falta confirmar o e-mail. Abra a mensagem que enviamos.', user_already_exists: 'Já existe uma conta com este e-mail. Entre ou recupere a senha.', email_exists: 'Já existe uma conta com este e-mail. Entre ou recupere a senha.', weak_password: 'Senha fraca ou já vazada na internet. Escolha outra.', same_password: 'A senha nova precisa ser diferente da atual.', over_request_rate_limit: 'Muitas tentativas. Espere alguns minutos.', over_email_send_rate_limit: 'Muitos envios. Espere alguns minutos.', email_address_invalid: 'Este e-mail não parece válido.', email_address_not_authorized: 'O envio de e-mails ainda não foi configurado. Fale com a gente no WhatsApp.' };
  const texto = e => ERROS[e.code] || 'Não deu certo agora. Confira a internet e tente de novo.';
  const ocupado = async (form, faz) => { const b = form.querySelector('[type=submit]') || form; b.disabled = true; try { await faz(); } catch (e) { aviso(texto(e), true); } b.disabled = false; };
  const ou = r => { if (r.error) throw r.error; return r.data; };

  $('#criar').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target;
    if (!emailOk(f.email) || !telOk(f.telefone) || !senhaOk(f.senha)) return;
    if (!f.termos.checked) return falha(f.termos, 'Para criar a conta, confirme sua idade e aceite os Termos de uso.');
    ocupado(f, async () => {
      const d = ou(await db.auth.signUp({ email: f.email.value.trim(), password: f.senha.value, options: { emailRedirectTo: aqui, data: { telefone: '55' + so(f.telefone.value), novidades: f.novidades.checked, versao_termos: C.versaoTermos, maior_de_18: true } } }));
      f.reset();
      if (!d.session) { mostra('entrar'); aviso('Quase lá. Enviamos um link de confirmação para o seu e-mail. Se você já tinha conta, é só entrar.'); }
    });
  });
  $('#entrar').addEventListener('submit', e => { e.preventDefault(); const f = e.target; if (!emailOk(f.email)) return; if (!f.senha.value) return falha(f.senha, 'Digite a senha.'); ocupado(f, async () => { ou(await db.auth.signInWithPassword({ email: f.email.value.trim(), password: f.senha.value })); f.reset(); }); });
  $('#esqueci').addEventListener('submit', e => { e.preventDefault(); const f = e.target; if (!emailOk(f.email)) return; ocupado(f, async () => { ou(await db.auth.resetPasswordForEmail(f.email.value.trim(), { redirectTo: aqui })); aviso('Se houver uma conta com este e-mail, o link para trocar a senha chega em instantes.'); }); });
  $('#nova').addEventListener('submit', e => { e.preventDefault(); const f = e.target; if (!senhaOk(f.senha)) return; ocupado(f, async () => { ou(await db.auth.updateUser({ password: f.senha.value })); f.reset(); trocando = false; await painel(); aviso('Senha trocada.'); }); });

  let trocando = false, perfil, usuario;
  // cópia no aparelho, para a página inicial saudar e preencher sem esperar o banco
  const guardaPerfil = () => { try { const { apelido, negocio, ramo, cor } = perfil; localStorage.setItem('legacy-perfil', JSON.stringify({ apelido, negocio, ramo, cor })); } catch {} };
  const saudacao = () => { const n = perfil && perfil.apelido; $('#p-oi').textContent = n ? T('Oi, {x}!', n) : T('Seus dados'); $('#p-rosto').textContent = n ? [...n][0] : '?'; $('#p-rosto').dataset.cor = perfil && perfil.cor || 'azul'; };
  addEventListener('idioma', saudacao);
  $$('[name=cor]').forEach(i => i.addEventListener('change', () => { $('#p-rosto').dataset.cor = i.value; }));
  $('#p-apelido').addEventListener('input', e => { const v = e.target.value.trim(); $('#p-rosto').textContent = v ? [...v][0] : '?'; });
  async function painel() {
    const { data: { session } } = await db.auth.getSession(); if (!session) return daHash();
    usuario = session.user; perfil = ou(await db.from('perfis').select('*').eq('id', usuario.id).single());
    guardaPerfil(); saudacao(); $('#p-apelido').value = perfil.apelido || ''; $('#p-negocio').value = perfil.negocio || ''; $('#p-ramo').value = perfil.ramo || ''; $(`[name=cor][value=${perfil.cor || 'azul'}]`).checked = true; $('#p-email').textContent = usuario.email; $('#p-tel').value = mascara(perfil.telefone); $('#p-novidades').checked = perfil.novidades; mostra('painel'); document.body.classList.add('dentro'); await projetos(true);
    db.rpc('sou_da_equipe').then(r => { $('#p-equipe').hidden = r.data !== true; });
  }
  let lista = [];
  function pintaProjetos() {
    const q = $('#projetos'), { el } = PROJETO; q.textContent = '';
    if (lista.length) lista.forEach(([p, r]) => q.append(PROJETO.doCliente(db, p, r, projetos, aviso)));
    else { const d = el('div', 'projeto projeto--vazio'); d.append(PROJETO.trilha(0), el('p', '', T('Quando fecharmos um projeto, você acompanha cada etapa por aqui.'))); q.append(d); }
  }
  async function projetos(primeira) { try { lista = (await PROJETO.carrega(db)).filter(([p]) => p.cliente === usuario.id); } catch { lista = []; } pintaProjetos(); if (primeira === true) $('#meus').open = !lista.length; }
  addEventListener('idioma', () => { if (!$('#painel').hidden) pintaProjetos(); });
  // quem acabou de criar a conta ou entrar volta para a página inicial, que mostra a confirmação (js/logado.js)
  let enviou = ''; ['criar', 'entrar'].forEach(id => $('#' + id).addEventListener('submit', () => enviou = id));
  const inicio = async () => {
    try { const { data: { session } } = await db.auth.getSession(); perfil = ou(await db.from('perfis').select('*').eq('id', session.user.id).single()); guardaPerfil(); } catch {}
    try { if (!localStorage.getItem('nexus-conta')) return painel(); sessionStorage.setItem('nexus-recado', enviou); } catch { return painel(); } location.replace('./'); };
  // o cliente do Supabase não pode ser chamado dentro do próprio aviso de sessão
  db.auth.onAuthStateChange((ev, s) => setTimeout(() => {
    if (ev === 'PASSWORD_RECOVERY') { trocando = true; mostra('nova'); }
    else if (ev === 'SIGNED_OUT') { try { localStorage.removeItem('legacy-perfil'); } catch {} document.body.classList.remove('dentro'); daHash(); }
    else if (s && !trocando && (ev === 'SIGNED_IN' || ev === 'INITIAL_SESSION') && $('#painel').hidden) Promise.resolve(ev === 'SIGNED_IN' && enviou ? inicio() : painel()).catch(e => aviso(texto(e), true));
  }));
  $('#dados').addEventListener('submit', e => { e.preventDefault(); const f = e.target; if (!telOk(f.telefone)) return; ocupado(f, async () => { const limpa = v => v.trim().replace(/[<>]/g, '') || null, novo = { apelido: limpa(f.apelido.value), negocio: limpa(f.negocio.value), ramo: f.ramo.value || null, cor: f.cor.value || null }; ou(await db.from('perfis').update({ ...novo, telefone: '55' + so(f.telefone.value), novidades: f.novidades.checked }).eq('id', usuario.id)); Object.assign(perfil, novo); guardaPerfil(); saudacao(); aviso('Dados salvos.'); }); });
  $('#sair').addEventListener('click', () => db.auth.signOut());
  $('#baixar').addEventListener('click', e => ocupado(e.target, async () => {
    const aceites = ou(await db.from('aceites').select('documento,versao,aceito_em,como')), p = ou(await db.from('perfis').select('apelido,negocio,ramo,cor,telefone,novidades,novidades_em,criado_em').eq('id', usuario.id).single()), projetos = (await PROJETO.carrega(db)).filter(([p]) => p.cliente === usuario.id).map(([p, recados]) => ({ ...p, recados }));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ email: usuario.email, ...p, aceites, projetos }, null, 2)], { type: 'application/json' })); a.download = 'meus-dados-legacy-ecosystem.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }));
  $('#excluir').addEventListener('click', () => { $('#confirma').hidden = false; $('#confirma button').focus(); });
  $('#exc-nao').addEventListener('click', () => $('#confirma').hidden = true);
  $('#exc-sim').addEventListener('click', e => ocupado(e.target, async () => { ou(await db.rpc('excluir_minha_conta')); await db.auth.signOut({ scope: 'local' }); $('#confirma').hidden = true; mostra('criar'); aviso('Conta e dados excluídos.'); }));
})();
