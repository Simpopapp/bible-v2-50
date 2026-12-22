# PRD — Selah: ferramentas reais de estudo

Projeto 2; derivado de project2.md e validado no projeto vigente.

## Objetivo e precedência

1. Fonte de escopo: project2.md; project1 permanece como requisito de Bíblia completa.
2. O projeto 1 está encerrado no roadmap; o projeto 2 passa a ser o vigente.
3. Utilidade real precede multiplicação de botões.
4. Cada ferramenta deve resolver uma tarefa distinta.
5. O leitor continua sendo o destino para contexto completo.
6. Não usar OpenCode nem monitor durante a produção.
7. Não alterar a tradução fornecida.
8. Não introduzir IA para simular pesquisa bíblica.
9. Trabalhar até os gates verificáveis deste escopo passarem.
10. Não publicar sem decisão do proprietário.

## Diagnóstico confirmado

1. O catálogo de 66 livros está em src/data/bible-books.json.
2. O texto de leitura é consultado em bible_verses.
3. A home exige uma passagem diária no loader.
4. O navegador mostrou Não foi possível carregar na home.
5. Uma consulta no Cloud confirmou zero bible_books.
6. A mesma consulta confirmou zero bible_verses.
7. Os esquemas e políticas públicas de leitura existem.
8. As tabelas de importação existem com RLS.
9. A fonte original está em .opencode/fontes/Biblia_Livre_organizada.zip.
10. Os atalhos atuais levam a biblioteca, busca e planos.

## Recuperação da fonte

1. Usar scripts/import_bible.py para validar e produzir CSV.
2. Gerar arquivos temporários fora do projeto.
3. Manter o ZIP original intacto.
4. Não reescrever o catálogo se a comparação confirmar igualdade.
5. Importar pelos staging tables existentes.
6. Mesclar livros antes de versículos por causa das referências.
7. Usar upsert para preservar identificadores existentes.
8. Conferir 66 livros e 1.189 capítulos distintos.
9. Conferir 31.102 versículos e 115 inscrições.
10. Conferir João 3:16 e Salmos 23 no Cloud e no navegador.

## Arquitetura

1. Manter TanStack Start e as rotas de arquivos.
2. Reutilizar chapterQueryOptions para leituras públicas.
3. Reutilizar saveNote para estudos pessoais.
4. Texto bíblico deve vir do Cloud, nunca de cópias editoriais.
5. Só referências, descrições e perguntas editoriais ficam em código.
6. Novas páginas: ferramentas, temas, paralelos, memorizar e estudo.
7. Não criar esquema pessoal redundante.
8. Exercício de memorização é uma sessão, sem histórico prometido.
9. Anotação final do estudo é persistida na conta.
10. Não modificar arquivos gerados ou credenciais.

## Direção visual

1. Preservar o estilo editorial Selah: verde, papel e serifas.
2. Usar tokens existentes nos dois temas.
3. Ferramentas recebem numeração e finalidade visível.
4. Cards devem mencionar o resultado da ação.
5. Não confundir tema editorial com busca textual.
6. Comparação deve mostrar dois textos independentes.
7. Memorização deve esconder o texto durante a tentativa.
8. Estudo guiado deve mostrar perguntas e campos distintos.
9. No celular, empilhar conteúdos sem rolagem horizontal.
10. Evitar inventar imagens quando as ferramentas são baseadas em texto.

## Temas

1. Oferecer curadoria inicial de 12 temas.
2. Cada tema tem título, descrição e pergunta editorial.
3. Referências devem existir no catálogo.
4. Exibir texto real de cada faixa escolhida.
5. A curadoria não afirma ser exaustiva.
6. Não tratar versículos isolados como conselho clínico.
7. Mostrar um link de contexto para cada passagem.
8. Guardar o tema selecionado na URL.
9. Tema inválido deve mostrar seleção padrão válida.
10. Navegar entre temas não deve deixar texto anterior visível com novo título.

## Paralelos

1. Oferecer episódios editoriais dos Evangelhos como pontos de partida.
2. Explicar que paralelos são relatos relacionados, não versões da mesma tradução.
3. Permitir comparar dois capítulos livremente.
4. Cada lado tem seletor de livro e capítulo.
5. Os capítulos carregam do Cloud com chaves independentes.
6. Usar URL para preservar as duas referências.
7. Ao trocar livro, voltar ao primeiro capítulo válido.
8. Ao trocar capítulo, preservar o outro lado.
9. O mesmo capítulo nos dois lados é permitido.
10. Links de contexto abrem o leitor com livro e capítulo corretos.

## Memorização

1. Oferecer uma seleção editorial de versículos curtos.
2. Carregar texto original antes de iniciar a prática.
3. Permitir ler, ocultar, escrever e conferir.
4. Não incluir a resposta original no estado oculto antes da conferência.
5. Normalizar acentos, caixa, pontuação e espaços ao avaliar.
6. Não aceitar omissões nem palavras trocadas como resposta completa.
7. Mostrar texto original após a conferência.
8. Permitir nova tentativa sem mudar o versículo.
9. Troca de versículo limpa tentativa e resultado.
10. Informar que não há histórico nem pontuação permanente.

## Estudo guiado

1. Permitir selecionar qualquer livro e capítulo.
2. Carregar o capítulo ao lado do roteiro.
3. Observação pergunta o que o texto efetivamente diz.
4. Interpretação pede considerar o contexto e dúvidas.
5. Aplicação pede uma ação concreta e responsável.
6. Campos são preenchidos pelo usuário, sem respostas predefinidas.
7. Exigir ao menos um campo não vazio para salvar.
8. Salvar uma única anotação com seções nomeadas.
9. Vincular ao primeiro versículo real do capítulo.
10. Após sucesso, oferecer abrir a anotação no espaço pessoal.

## Salvamento e privacidade

1. Somente usuário autenticado pode gravar estudo.
2. Reutilizar middleware de saveNote e RLS existente.
3. Não enviar user_id escolhido pelo navegador.
4. Não guardar reflexões em localStorage.
5. Visitante pode ler o roteiro sem salvar.
6. Indicar entrar antes de redigir quando não houver conta.
7. Informar que trocar a passagem limpa o rascunho, pedindo confirmação.
8. Não esvaziar os campos em erro de gravação.
9. Desativar gravação duplicada enquanto a operação está pendente.
10. Nenhum dado de estudo privado entra em páginas públicas.

## Integração do início

1. Manter a passagem diária real e sua referência.
2. Trocar a área de atalhos por ferramentas com destinos próprios.
3. Ligar estudo guiado diretamente à sua página.
4. Ligar temas diretamente à curadoria.
5. Ligar paralelos à comparação.
6. Ligar memorizar ao exercício.
7. Biblioteca e busca continuam disponíveis no shell.
8. Manter retorno à leitura anterior de usuário autenticado.
9. Não descrever busca de palavras como curadoria de temas.
10. A home deve explicar as novas tarefas em poucas palavras.

## Navegação

1. Criar uma central de ferramentas acessível no shell.
2. Manter Bíblia, busca, planos e notas acessíveis.
3. Na navegação móvel, usar central de ferramentas sem comprimir sete ícones.
4. Expor todas as ferramentas no topo da central.
5. Incluir rótulos textuais junto aos ícones.
6. Sinalizar a central ativa nas páginas internas de ferramentas.
7. Nome de página deve mudar com a ferramenta.
8. Não apontar todas as ações para a biblioteca.
9. Não remover rotas antigas.
10. Preservar login, tema e licença no shell.

## Leitor e notas

1. Adicionar estudo guiado do capítulo aberto.
2. Adicionar comparação do capítulo aberto.
3. Não mudar a persistência de posição de leitura.
4. Manter seletores e navegação canônica existentes.
5. Corrigir hash vN em notas para versiculo-N.
6. Corrigir o mesmo hash em favoritos e destaques.
7. Buscar outros caminhos que compartilhem o hash antigo.
8. Manter copiar, compartilhar, favoritos e destaques.
9. Não criar funcionalidade de áudio sem um reprodutor real.
10. Conferir que ações de estudo carregam a referência atual.

## Conteúdo e atribuição

1. Manter Bíblia Livre BLIVRE, fevereiro de 2018.
2. Manter Diego Santos, Mario Sérgio e Marco Teles na página de licença.
3. Manter CC BY 3.0 Brasil.
4. Perguntas e descrições novas são conteúdo editorial do Selah.
5. Não atribuir perguntas editoriais a autores bíblicos.
6. Não substituir versos por paráfrases.
7. Não prometer consenso entre tradições.
8. Não inventar fatos históricos para enriquecer cards.
9. Usar linguagem de investigação, não respostas doutrinárias automáticas.
10. Respeitar o contexto por meio de links para capítulo completo.

## Erros e limites

1. Cada rota de texto tem estado de erro e opção de tentar novamente.
2. Referência inexistente não pode causar consulta inválida.
3. Faixa inexistente deve informar indisponibilidade.
4. Não apresentar sucesso de gravação em falha de rede.
5. Não apresentar placar fabricado.
6. Não ler coleção inteira para obter uma passagem.
7. Limitar seleção às 66 entradas do catálogo.
8. Capítulos devem ser inteiros dentro do livro.
9. Não introduzir cron, monitor ou trabalho invisível após o turno.
10. Registrar qualquer verificação impossível como pendente.

## Qualidade e aceite

1. Criar testes de seleção e limites das referências.
2. Criar testes de normalização de memorização.
3. Criar teste que reprova resposta parcial.
4. Criar teste de composição de estudo com campos vazios.
5. Conferir rotas novas no teste de matching.
6. Executar Vitest com no máximo dois workers.
7. Ler o registro de build após as alterações.
8. Exercitar seleção de tema, comparação e prática no navegador.
9. Exercitar estudo salvo quando sessão de teste estiver disponível.
10. Conferir desktop, celular e tema escuro.

## Fora do escopo e decisões

1. Não recriar biblioteca, busca ou identidade do zero.
2. Não criar uma nova tradução bíblica.
3. Não duplicar notas com uma tabela de diário.
4. Não usar serviços externos para reflexões pessoais.
5. Não prometer revisão espaçada: esta entrega é prática imediata.
6. Não prometer comparação entre traduções: é comparação de passagens.
7. Não adicionar eventos de analytics ao exercício.
8. Não publicar automaticamente.
9. Não ativar monitor.
10. Não reduzir ferramenta funcional a link disfarçado.

## Entrega e continuidade

1. Marcar gates somente com evidências coletadas.
2. Guardar testes pequenos junto aos existentes.
3. Manter roadmap.md como lista atual, não histórico.
4. Atualizar roadmap-proj2 com métricas e limitações.
5. Salvar novas regras de arquitetura no AGENTS apenas se necessárias.
6. Registrar utilidade real como preferência do usuário.
7. Comitar alterações intencionais antes da resposta final.
8. Explicar quais recursos agora podem ser usados.
9. Declarar verificações pessoais indisponíveis sem alegar sucesso.
10. Se houver dependência externa, não fingir conclusão dessa dependência.

## Roteiro de aceite — Recuperar a leitura

- Passo 01: Executar o importador com o ZIP preservado.
- Passo 02: Conferir o manifesto gerado.
- Passo 03: Copiar livros para staging.
- Passo 04: Copiar versículos para staging.
- Passo 05: Mesclar livros por id.
- Passo 06: Mesclar versículos pela referência única.
- Passo 07: Consultar contagens reais.
- Passo 08: Abrir início no navegador.
- Passo 09: Abrir João 3.
- Passo 10: Buscar Deus amou ao mundo.
- Passo 11: Abrir o resultado em João 3:16.
- Passo 12: Confirmar o hash e texto visível.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Roteiro de aceite — Escolher um tema

- Passo 01: Abrir a central de ferramentas.
- Passo 02: Escolher Temas para a vida.
- Passo 03: Selecionar Esperança.
- Passo 04: Conferir título e pergunta.
- Passo 05: Conferir três passagens carregadas.
- Passo 06: Abrir contexto da primeira passagem.
- Passo 07: Retornar à curadoria.
- Passo 08: Escolher Perdão.
- Passo 09: Conferir mudança na URL.
- Passo 10: Recarregar a página.
- Passo 11: Conferir seleção preservada.
- Passo 12: Conferir que texto não foi substituído por descrição.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Roteiro de aceite — Comparar livremente

- Passo 01: Abrir Leitura paralela.
- Passo 02: Conferir o episódio inicial.
- Passo 03: Trocar o livro esquerdo para João.
- Passo 04: Conferir retorno ao capítulo 1.
- Passo 05: Escolher capítulo 3.
- Passo 06: Conferir texto de João 3.
- Passo 07: Conferir que o lado direito não mudou.
- Passo 08: Trocar o lado direito para Gênesis 1.
- Passo 09: Recarregar a URL.
- Passo 10: Conferir as duas referências.
- Passo 11: Abrir contexto direito.
- Passo 12: Conferir leitor em Gênesis 1.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Roteiro de aceite — Comparar episódios

- Passo 01: Abrir o seletor de episódios.
- Passo 02: Escolher A tempestade acalmada.
- Passo 03: Conferir Mateus 8.
- Passo 04: Conferir Marcos 4.
- Passo 05: Conferir a pergunta de comparação.
- Passo 06: Ler os dois relatos.
- Passo 07: Escolher O semeador.
- Passo 08: Conferir Mateus 13.
- Passo 09: Conferir Marcos 4.
- Passo 10: Alterar um capítulo manualmente.
- Passo 11: Conferir identificação como comparação livre.
- Passo 12: Manter os dois textos legíveis.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Roteiro de aceite — Memorizar com acerto

- Passo 01: Abrir Memorizar.
- Passo 02: Escolher Salmos 23:1.
- Passo 03: Conferir texto carregado.
- Passo 04: Ler a passagem.
- Passo 05: Iniciar tentativa.
- Passo 06: Conferir que o texto desapareceu.
- Passo 07: Digitar resposta completa.
- Passo 08: Conferir a resposta.
- Passo 09: Conferir mensagem de acerto.
- Passo 10: Conferir texto original revelado.
- Passo 11: Iniciar nova tentativa.
- Passo 12: Conferir campo limpo e texto oculto.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Roteiro de aceite — Memorizar com erro

- Passo 01: Selecionar João 3:16.
- Passo 02: Iniciar tentativa.
- Passo 03: Digitar uma resposta parcial.
- Passo 04: Conferir a resposta.
- Passo 05: Conferir ausência de acerto.
- Passo 06: Conferir original para revisão.
- Passo 07: Iniciar novamente.
- Passo 08: Digitar palavras em ordem incorreta.
- Passo 09: Conferir reprovação.
- Passo 10: Trocar a referência.
- Passo 11: Conferir tentativa limpa.
- Passo 12: Conferir novo texto antes de começar.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Roteiro de aceite — Estudo de visitante

- Passo 01: Abrir Estudo guiado.
- Passo 02: Conferir texto de João 3.
- Passo 03: Conferir as três perguntas.
- Passo 04: Conferir aviso de conta para guardar.
- Passo 05: Conferir que salvar não cria uma anotação.
- Passo 06: Trocar para Salmos 23.
- Passo 07: Conferir seis versículos.
- Passo 08: Conferir nova referência.
- Passo 09: Abrir contexto.
- Passo 10: Conferir leitor em Salmos 23.
- Passo 11: Voltar à ferramenta.
- Passo 12: Conferir que nenhum histórico pessoal foi prometido.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Roteiro de aceite — Estudo autenticado

- Passo 01: Obter sessão permitida de teste.
- Passo 02: Abrir estudo e conferir conta.
- Passo 03: Preencher observação.
- Passo 04: Preencher interpretação.
- Passo 05: Preencher aplicação.
- Passo 06: Salvar estudo.
- Passo 07: Conferir mensagem de sucesso.
- Passo 08: Abrir notas.
- Passo 09: Conferir título com referência.
- Passo 10: Conferir três seções.
- Passo 11: Recarregar notas.
- Passo 12: Conferir persistência da anotação.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Roteiro de aceite — Proteção de rascunho

- Passo 01: Abrir estudo com conta.
- Passo 02: Preencher observação.
- Passo 03: Pedir troca de livro.
- Passo 04: Conferir confirmação.
- Passo 05: Cancelar troca.
- Passo 06: Conferir texto preservado.
- Passo 07: Pedir troca novamente.
- Passo 08: Confirmar descarte.
- Passo 09: Conferir novo capítulo.
- Passo 10: Conferir campos limpos.
- Passo 11: Tentar salvar sem conteúdo.
- Passo 12: Conferir botão desativado.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Roteiro de aceite — Notas ligadas ao texto

- Passo 01: Abrir nota de capítulo.
- Passo 02: Conferir referência.
- Passo 03: Abrir link da referência.
- Passo 04: Conferir hash versiculo-N.
- Passo 05: Conferir alvo existente.
- Passo 06: Retornar às notas.
- Passo 07: Abrir favoritos.
- Passo 08: Abrir contexto de um favorito.
- Passo 09: Conferir hash correto.
- Passo 10: Abrir destaques.
- Passo 11: Abrir contexto de um destaque.
- Passo 12: Conferir mesma convenção de hash.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Roteiro de aceite — Uso no celular

- Passo 01: Configurar largura de 390 pixels.
- Passo 02: Abrir início.
- Passo 03: Conferir navegação móvel.
- Passo 04: Abrir ferramentas.
- Passo 05: Conferir cards empilhados.
- Passo 06: Abrir temas.
- Passo 07: Selecionar tema.
- Passo 08: Abrir paralelos.
- Passo 09: Conferir textos empilhados.
- Passo 10: Abrir memorizar.
- Passo 11: Preencher tentativa.
- Passo 12: Conferir ausência de rolagem horizontal.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Roteiro de aceite — Tema escuro

- Passo 01: Abrir central no desktop.
- Passo 02: Ativar tema escuro.
- Passo 03: Conferir mudança do controle.
- Passo 04: Abrir temas.
- Passo 05: Conferir texto e pergunta legíveis.
- Passo 06: Abrir paralelos.
- Passo 07: Conferir seletores e colunas legíveis.
- Passo 08: Abrir memorizar.
- Passo 09: Conferir texto oculto durante tentativa.
- Passo 10: Abrir estudo.
- Passo 11: Conferir campos legíveis.
- Passo 12: Retornar ao tema claro.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Roteiro de aceite — Regressão do projeto 1

- Passo 01: Abrir biblioteca.
- Passo 02: Conferir 66 livros.
- Passo 03: Filtrar Novo Testamento.
- Passo 04: Conferir 27 livros.
- Passo 05: Abrir leitor.
- Passo 06: Ir para capítulo seguinte.
- Passo 07: Ir para capítulo anterior.
- Passo 08: Abrir busca.
- Passo 09: Buscar expressão real.
- Passo 10: Abrir planos.
- Passo 11: Abrir roteiro de João.
- Passo 12: Conferir 21 leituras.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Roteiro de aceite — Limites de URL

- Passo 01: Abrir tema inexistente.
- Passo 02: Conferir fallback válido.
- Passo 03: Abrir livro inexistente na comparação.
- Passo 04: Conferir fallback canônico.
- Passo 05: Abrir capítulo negativo.
- Passo 06: Conferir limite inferior.
- Passo 07: Abrir capítulo maior que o livro.
- Passo 08: Conferir limite superior.
- Passo 09: Abrir memorizar com índice inválido.
- Passo 10: Conferir primeira referência.
- Passo 11: Abrir estudo com referência inválida.
- Passo 12: Conferir texto válido ou estado explícito.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Roteiro de aceite — Gate final

- Passo 01: Executar testes de regras.
- Passo 02: Executar testes existentes.
- Passo 03: Ler build-errors.log novo.
- Passo 04: Corrigir todos os erros encontrados.
- Passo 05: Executar roteiro de ferramentas.
- Passo 06: Ler capturas de tela.
- Passo 07: Conferir console e erros de página.
- Passo 08: Registrar limite de sessão se houver.
- Passo 09: Atualizar roadmap detalhado.
- Passo 10: Atualizar tarefas atuais.
- Passo 11: Comitar o conjunto intencional.
- Passo 12: Responder com resultado e limitações.
- Gate: cada passo deve produzir o resultado descrito; indisponibilidade fica registrada.

## Contrato de interação — Temas

- Ação principal: selecionar curadoria.
- Nome do controle deve indicar a ação real.
- Navegação deve preservar referências válidas.
- Teclado deve alcançar controles na ordem visual.
- Foco deve continuar visível nos dois temas.
- Texto carregado deve corresponder ao título.
- Conteúdo privado não deve aparecer para visitante.
- Estado de erro não pode parecer sucesso.
- Repetir ação não deve produzir estado contraditório.
- Recarregar deve preservar parâmetros públicos, não rascunhos.
- Celular deve manter controles de toque acessíveis.
- Evidência exigida: interação no navegador e testes de regras aplicáveis.

## Contrato de interação — Paralelos

- Ação principal: comparar capítulos.
- Nome do controle deve indicar a ação real.
- Navegação deve preservar referências válidas.
- Teclado deve alcançar controles na ordem visual.
- Foco deve continuar visível nos dois temas.
- Texto carregado deve corresponder ao título.
- Conteúdo privado não deve aparecer para visitante.
- Estado de erro não pode parecer sucesso.
- Repetir ação não deve produzir estado contraditório.
- Recarregar deve preservar parâmetros públicos, não rascunhos.
- Celular deve manter controles de toque acessíveis.
- Evidência exigida: interação no navegador e testes de regras aplicáveis.

## Contrato de interação — Memorizar

- Ação principal: conferir uma tentativa.
- Nome do controle deve indicar a ação real.
- Navegação deve preservar referências válidas.
- Teclado deve alcançar controles na ordem visual.
- Foco deve continuar visível nos dois temas.
- Texto carregado deve corresponder ao título.
- Conteúdo privado não deve aparecer para visitante.
- Estado de erro não pode parecer sucesso.
- Repetir ação não deve produzir estado contraditório.
- Recarregar deve preservar parâmetros públicos, não rascunhos.
- Celular deve manter controles de toque acessíveis.
- Evidência exigida: interação no navegador e testes de regras aplicáveis.

## Contrato de interação — Estudo

- Ação principal: guardar uma reflexão.
- Nome do controle deve indicar a ação real.
- Navegação deve preservar referências válidas.
- Teclado deve alcançar controles na ordem visual.
- Foco deve continuar visível nos dois temas.
- Texto carregado deve corresponder ao título.
- Conteúdo privado não deve aparecer para visitante.
- Estado de erro não pode parecer sucesso.
- Repetir ação não deve produzir estado contraditório.
- Recarregar deve preservar parâmetros públicos, não rascunhos.
- Celular deve manter controles de toque acessíveis.
- Evidência exigida: interação no navegador e testes de regras aplicáveis.

