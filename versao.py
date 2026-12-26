# Rode depois de mudar css/ ou js/: python3 versao.py
# Põe um número (?v=) em cada arquivo, para o navegador não usar a versão antiga guardada.
import re, hashlib
for p in ['index.html', 'conta.html', 'privacidade.html', 'termos.html', '404.html', 'equipe.html', 'previa/index.html', 'apresentacao/index.html']:
    s = open(p, encoding='utf8').read()
    pasta = 'apresentacao/' if p.startswith('apresentacao') else ''
    def poe(m):
        u = m[2]; f = u[3:] if u.startswith('../') else pasta + u
        try: h = hashlib.sha256(open(f, 'rb').read()).hexdigest()[:8]
        except FileNotFoundError: return m[0]
        return f'{m[1]}="{u}?v={h}"'
    n = re.sub(r'\b(href|src)="((?!https?:)[^"?#:]+\.(?:css|js))(?:\?v=\w+)?"', poe, s)
    if n != s: open(p, 'w', encoding='utf8').write(n)
    print(p, len(re.findall(r'\?v=', n)))
