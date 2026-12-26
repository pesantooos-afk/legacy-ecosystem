/* Página inicial de quem já entrou na conta: troca "Entrar" por "Minha conta" e confirma o cadastro ou a entrada. */
(() => {
  const T = window.IDIOMA ? IDIOMA.T : (s, x) => x === undefined ? s : s.replace('{x}', () => x);
  let email = '', recado = '';
  try {
    const s = JSON.parse(localStorage.getItem('nexus-conta')); email = s && s.refresh_token && s.user ? s.user.email || '' : '';
    recado = sessionStorage.getItem('nexus-recado') || ''; sessionStorage.removeItem('nexus-recado');
  } catch {}
  // perfil: da conta (salvo no banco, com cópia aqui) ou só o apelido que o visitante escolheu neste aparelho
  let conta = {}, visita = '';
  try { if (email) conta = JSON.parse(localStorage.getItem('legacy-perfil')) || {}; else localStorage.removeItem('legacy-perfil'); visita = localStorage.getItem('legacy-apelido') || ''; } catch {}
  window.PERFIL = { get apelido() { return conta.apelido || visita; }, visitante(n) { visita = n; try { localStorage.setItem('legacy-apelido', n); } catch {} preenche(); } };
  const $ = s => document.querySelector(s), poe = (e, v) => { if (e && v && !e.value) { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); } };
  function preenche() {
    poe($('#nome-pessoa'), PERFIL.apelido); poe($('#nome-marca'), conta.negocio);
    const r = conta.ramo && [...document.querySelectorAll('[name=ramo]')].find(i => i.value === conta.ramo); if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
  }
  preenche();
  if (!email) return;
  const links = [...document.querySelectorAll('.nav__conta,.menu a[href="conta.html"]')], rotula = () => links.forEach(a => {
    a.href = 'conta.html';
    if (a.className.startsWith('nav__conta') && conta.apelido) {
      a.className = 'nav__conta nav__conta--eu'; a.textContent = ''; a.setAttribute('aria-label', T('Minha conta'));
      const o = document.createElement('span'), n = document.createElement('span'); o.className = 'rosto'; o.dataset.cor = conta.cor || 'azul'; o.textContent = [...conta.apelido][0]; n.textContent = conta.apelido; a.append(o, n);
    } else a.textContent = T(a.className === 'nav__conta' && innerWidth < 800 ? 'Conta' : 'Minha conta');
  });
  rotula(); addEventListener('idioma', rotula);
  const titulo = { criar: 'Conta criada!', entrar: 'Você entrou.' }[recado]; if (!titulo) return;
  const c = document.createElement('div'); c.className = 'recado'; c.setAttribute('role', 'status');
  c.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><p><b></b> <span></span></p><button type="button" aria-label="' + T('Fechar aviso') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  document.body.append(c);
  const some = () => { c.classList.remove('on'); setTimeout(() => c.remove(), 500); };
  c.querySelector('button').addEventListener('click', some);
  // o texto entra depois da caixa, para o leitor de tela anunciar
  setTimeout(() => { c.querySelector('b').textContent = conta.apelido ? T('Oi, {x}!', conta.apelido) : T(titulo); c.querySelector('span').textContent = T(recado === 'criar' ? 'Você já está na sua conta: {x}' : 'Sua conta: {x}', email); if (!conta.apelido) { const e = document.createElement('a'); e.href = 'conta.html'; e.textContent = T('Escolher meu apelido'); c.querySelector('p').append(e); } c.classList.add('on'); }, 350);
  setTimeout(some, 9000);
})();
