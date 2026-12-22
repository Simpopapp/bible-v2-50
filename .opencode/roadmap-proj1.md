# Roadmap — Selah, Bíblia e estudo

## Fase 0 — Completar os pilares e validar a fonte
- [x] Preservar o ZIP da Bíblia Livre e confirmar formato, licença e atribuição.
- [x] Confirmar 66 livros, 1.189 capítulos e 31.102 versículos na fonte.
- [x] Derivar `.opencode/prd-project1.md` de `project1.md` e registrar decisões.
- Gates: fonte inspecionada; contagens conferidas; PRD e roadmap tratam do mesmo Selah e das mesmas fases.

## Fase 1 — Fundação técnica e bíblica
- [x] Ativar Lovable Cloud, criar modelo bíblico/pessoal e políticas de acesso.
- [x] Criar importador reproduzível e carregar a Bíblia Livre com contagens validadas.
- [x] Criar catálogo canônico, navegação entre capítulos e consultas de leitura.
- Gates: 66 livros, 1.189 capítulos, 31.102 versículos e 115 inscrições no banco; amostras e RLS conferidas; testes de navegação verdes.

## Fase 2 — Identidade, shell, home e biblioteca
- [x] Aplicar direção editorial Selah, marca/favicon, navegação e temas.
- [x] Construir home com passagem real e biblioteca filtrável dos 66 livros.
- Gates: 7 rotas públicas reconhecidas; metadados próprios; 39+27 livros; browser sem erros.

## Fase 3 — Leitor bíblico
- [x] Implementar capítulo, seletores, anterior/próximo e link profundo por versículo.
- [x] Implementar tamanho/família/espaçamento, copiar e compartilhar.
- Gates: Gênesis 1, Salmos 23 (6 versículos), João 3 (36) e Apocalipse 22 conferidos; limites testados; leitor a 390px sem overflow.

## Fase 4 — Busca bíblica
- [x] Implementar busca no banco sem acentos/caixa, filtros na URL e resultados limitados.
- [x] Ligar cada resultado ao versículo exato no leitor.
- Gates: busca “Deus amou ao mundo” abriu João 3:16 no hash correto; filtros na URL; nenhum dado fictício.

## Fase 5 — Conta e estudo pessoal
- [x] Implementar entrar/cadastrar/sair e guardas de rotas/funções pessoais.
- [x] Implementar favoritos, destaques, notas CRUD e última posição.
- Gates: visitante redirecionado; provedores Google/Lovable ativos; RLS testada com anon e duas contas simuladas; inserção para outra conta bloqueada. O retorno OAuth real não foi exercitado sem uma conta de teste.

## Fase 6 — Planos de leitura
- [x] Publicar catálogo editorial e inscrição única por usuário.
- [x] Implementar leituras diárias, conclusão e progresso persistido.
- Gates: João 1→21 dias; inscrição repetida resultou em 1 registro; conclusão repetida em 1; percentuais cobertos por testes; RLS isola usuários.

## Fase 7 — Qualidade e acabamento
- [x] Revisar acessibilidade, responsividade, erros, vazios e metadados.
- [x] Rodar testes, typecheck/build e roteiro browser completo; corrigir regressões.
- Gates: build OK; 19 testes verdes; auditoria WCAG AA sem violações em 6 páginas claras e 2 fluxos escuros; fluxos desktop/mobile reproduzidos; linter apenas com 2 avisos INFO nas tabelas de importação desativadas.

Projeto 1 concluído. Monitor/OpenCode permaneceu fora da produção, conforme o protocolo.
