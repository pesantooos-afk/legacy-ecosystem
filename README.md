# legacy-ecosystem
site da legacy

## Depois de mudar css/ ou js/

Rode `python3 versao.py` antes de enviar. Ele numera os arquivos para o navegador buscar a versão nova.

## Área de projetos

- `conta.html`: o cliente vê etapa, prévia e recados. `equipe.html`: painel interno.
- Tabelas `projetos` e `recados`, com acesso só do dono e da equipe.
- Para dar acesso ao painel, rode no SQL do Supabase: `insert into privado.equipe (usuario) select id from auth.users where email = 'EMAIL';`
