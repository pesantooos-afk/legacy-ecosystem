/* Preencha aqui. Campo vazio não aparece no site. */
window.NEXUS = {
  // Contas de clientes (Supabase > Project Settings > API). Use só a chave pública ("publishable" ou "anon"),
  // nunca a chave secreta ("secret" ou "service_role").
  supabaseUrl: 'https://civhplgxiuyobzymgmrx.supabase.co',
  supabaseChave: 'sb_publishable_0HQP3tDFacjYN5KPVGZCGA_gi6f8prI',
  dominios: ['www.legacyecosystem.com.br', 'legacyecosystem.com.br', 'localhost'], // o cadastro só abre nestes endereços

  // Dados da empresa, mostrados no rodapé e nas páginas legais
  razaoSocial: '',
  cnpj: '',
  endereco: '',
  email: '',

  // Medição e anúncios. Só carregam depois que a pessoa aceita.
  googleAnalytics: '', // ex.: G-XXXXXXX
  metaPixel: '',       // só números

  // Mude a data sempre que alterar os Termos ou a Política: ela fica registrada em cada aceite
  versaoTermos: '2026-12-23'
};
