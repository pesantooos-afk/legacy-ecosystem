/* Página inicial de quem já entrou na conta: troca "Entrar" por "Minha conta" e confirma o cadastro ou a entrada. */
(() => {
  let email = '', recado = '';
  try {
    const s = JSON.parse(localStorage.getItem('nexus-conta')); email = s && s.refresh_token && s.user ? s.user.email || '' : '';
    recado = sessionStorage.getItem('nexus-recado') || ''; sessionStorage.removeItem('nexus-recado');
  } catch {}
  if (!email) return;
  document.querySelectorAll('.nav__conta,.menu a[href="conta.html"]').forEach(a => { a.textContent = 'Minha conta'; a.href = 'conta.html'; });
  const titulo = { criar: 'Conta criada!', entrar: 'Você entrou.' }[recado]; if (!titulo) return;
  const c = document.createElement('div'); c.className = 'recado'; c.setAttribute('role', 'status');
  c.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><p><b></b> <span></span></p><button type="button" aria-label="Fechar aviso"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  document.body.append(c);
  const some = () => { c.classList.remove('on'); setTimeout(() => c.remove(), 500); };
  c.querySelector('button').addEventListener('click', some);
  // o texto entra depois da caixa, para o leitor de tela anunciar
  setTimeout(() => { c.querySelector('b').textContent = titulo; c.querySelector('span').textContent = (recado === 'criar' ? 'Você já está na sua conta: ' : 'Sua conta: ') + email; c.classList.add('on'); }, 350);
  setTimeout(some, 9000);
})();
