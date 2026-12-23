/* Dados da empresa e escolha de cookies. Nada de medição carrega antes do aceite. */
(() => {
  const C = window.NEXUS || {}, CH = 'nexus-cookies', tem = { analise: /^G-\w+$/.test(C.googleAnalytics || ''), anuncios: /^\d+$/.test(C.metaPixel || '') };
  const ha = tem.analise || tem.anuncios;
  document.querySelectorAll('[data-empresa]').forEach(e => { const v = C[e.dataset.empresa]; if (v) (e.querySelector('b') || e).textContent = v; else e.hidden = true; });
  document.querySelectorAll('[data-versao]').forEach(e => e.textContent = (C.versaoTermos || '').split('-').reverse().join('/'));

  const le = () => { try { return JSON.parse(localStorage.getItem(CH)); } catch { return null; } };
  const carrega = src => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.append(s); };
  const feito = {};
  function libera(e) {
    if (e.analise && tem.analise && !feito.a) {
      feito.a = 1; window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
      gtag('js', new Date()); gtag('config', C.googleAnalytics); carrega('https://www.googletagmanager.com/gtag/js?id=' + C.googleAnalytics);
    }
    if (e.anuncios && tem.anuncios && !feito.p) {
      feito.p = 1; const f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
      f.push = f; f.loaded = true; f.version = '2.0'; f.queue = []; window._fbq = f;
      fbq('init', C.metaPixel); fbq('track', 'PageView'); carrega('https://connect.facebook.net/en_US/fbevents.js');
    }
  }
  let caixa;
  function abre() {
    if (caixa) caixa.remove();
    const antes = le() || {};
    caixa = document.createElement('section'); caixa.className = 'cookies'; caixa.setAttribute('aria-label', 'Aviso de cookies');
    const linha = (k, n) => tem[k] ? `<label><span>${n}</span><input type="checkbox" name="${k}" ${antes[k] ? 'checked' : ''}></label>` : '';
    caixa.innerHTML = ha
      ? `<p><b>Você escolhe os cookies.</b> Os essenciais fazem o site funcionar. Os outros só entram se você deixar. <a href="privacidade.html#cookies">Saiba mais</a></p>
         <div class="cookies__op"><label><span>Essenciais</span><em>Sempre ativos</em></label>${linha('analise', 'Medição de visitas')}${linha('anuncios', 'Anúncios')}</div>
         <div class="cookies__bt"><button type="button" data-c="nao">Recusar</button><button type="button" data-c="sel">Salvar escolha</button><button type="button" data-c="sim">Aceitar todos</button></div>`
      : `<p><b>Sem rastreadores.</b> Este site guarda no seu aparelho só o necessário para funcionar. <a href="privacidade.html#cookies">Saiba mais</a></p>
         <div class="cookies__bt"><button type="button" data-c="nao">Entendi</button></div>`;
    caixa.addEventListener('click', e => {
      const b = e.target.closest('[data-c]'); if (!b) return; const q = b.dataset.c, v = { em: new Date().toISOString(), ha };
      for (const k of ['analise', 'anuncios']) v[k] = tem[k] && (q === 'sim' || (q === 'sel' && !!caixa.querySelector(`[name=${k}]`)?.checked));
      try { localStorage.setItem(CH, JSON.stringify(v)); } catch {}
      caixa.remove(); caixa = null;
      // retirou o que já estava carregado: recarrega a página sem ele
      if ((feito.a && !v.analise) || (feito.p && !v.anuncios)) location.reload(); else libera(v);
    });
    document.body.append(caixa);
  }
  const e = le(); if (e) libera(e);
  // aviso novo se a medição foi ligada depois da última escolha
  if (!e || (ha && !e.ha)) abre();
  document.addEventListener('click', ev => { if (ev.target.closest('[data-cookies]')) abre(); });
})();
