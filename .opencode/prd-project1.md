# PRD — Selah, Bíblia e estudo

## 1. Visão do produto

Selah é um aplicativo bíblico em português para leitura contínua, busca e estudo pessoal.
O produto parte da Bíblia Livre completa fornecida pelo usuário.
A experiência deve tratar o texto bíblico como conteúdo principal, não como enfeite de interface.
Cada recurso precisa responder a uma necessidade concreta de leitura ou estudo.
A primeira versão deve funcionar bem para um visitante sem conta.
Recursos pessoais podem exigir autenticação, sem bloquear o acesso às Escrituras.
O aplicativo deve ser útil tanto em sessões breves quanto em estudos longos.
A navegação deve manter o leitor orientado entre livros, capítulos e versículos.
A identidade visual deve transmitir calma, permanência e cuidado editorial.
O resultado busca acabamento de produto real, não uma coleção de demonstrações.

## 2. Fonte de verdade bíblica

A fonte principal é `.opencode/fontes/Biblia_Livre_organizada.zip`.
O ZIP original deve permanecer preservado e imutável.
O pacote contém 66 livros em Markdown.
A validação inicial confirmou 1.189 capítulos.
A validação inicial confirmou 31.102 versículos.
Cada livro está separado por testamento.
Nos arquivos, `##` identifica o capítulo.
Nos arquivos, `**capítulo:versículo**` identifica o versículo.
O texto deve ser importado integralmente, sem paráfrases automáticas.
Nenhum versículo pode ser reescrito para caber em um componente.
A grafia e a pontuação da fonte devem ser preservadas.
O nome oficial da tradução é Bíblia Livre, também identificada como BLIVRE.
A edição informada pela fonte é fevereiro de 2018.
Os autores informados são Diego Santos, Mario Sérgio e Marco Teles.
A licença informada é Creative Commons Atribuição 3.0 Brasil.
A atribuição deve aparecer na página Sobre e no rodapé.
O link da licença deve ser oferecido ao visitante.
O aplicativo não deve sugerir que outras traduções estão disponíveis antes de estarem.
Referências bíblicas devem usar os nomes em português presentes na fonte.
O índice canônico segue a ordem dos 66 livros no pacote.
Antigo Testamento contém os livros 1 a 39.
Novo Testamento contém os livros 40 a 66.
A importação deve validar capítulos e versículos por livro.
Duplicidades de referência devem falhar a importação.
Lacunas inesperadas de numeração devem ser relatadas.
Um livro inválido não pode ser aceito silenciosamente como vazio.

## 3. Público e necessidades

O primeiro público é o leitor devocional que deseja continuar uma leitura diária.
O segundo público é o estudante que consulta passagens e registra percepções.
O terceiro público é o leitor ocasional que procura uma referência específica.
O visitante novo precisa encontrar um ponto de entrada sem instruções extensas.
O leitor recorrente precisa retomar sua última passagem rapidamente.
O estudante precisa reunir notas, destaques e favoritos em um só lugar.
A pessoa em um plano precisa saber exatamente qual é a próxima leitura.
Usuários de celular precisam ler sem controles ocupando a maior parte da tela.
Usuários de desktop precisam aproveitar a largura sem linhas excessivamente longas.
Pessoas com baixa visão precisam controlar o tamanho do texto.
Pessoas sensíveis a movimento precisam de animações reduzidas.
Leitores noturnos precisam de um tema escuro confortável.
Nenhum recurso essencial pode depender apenas de gesto ou de mouse.

## 4. Princípios de experiência

A leitura vem antes da gamificação.
O progresso deve incentivar constância, não competição.
O texto bíblico deve permanecer legível em todos os temas.
Ações pessoais devem ser reversíveis sempre que possível.
A busca deve mostrar contexto suficiente para reconhecer uma passagem.
Um clique em um resultado deve abrir exatamente o versículo correspondente.
A navegação entre capítulos deve preservar a posição lógica da leitura.
A interface deve diferenciar ações globais de ações sobre um versículo.
Controles frequentes devem estar visíveis.
Controles secundários podem ficar em menus ou painéis.
O visitante não deve perder o texto ao ser convidado a criar uma conta.
Estados vazios devem sugerir uma próxima ação útil.
Mensagens de erro devem explicar o que aconteceu e como tentar novamente.
Confirmações devem ser breves e próximas da ação realizada.
O produto deve evitar linguagem triunfalista sobre sequências e metas.
O conteúdo deve ser apresentado com respeito e sem sensacionalismo.

## 5. Identidade visual

O nome de trabalho do produto é Selah.
A assinatura é Bíblia e estudo.
A direção visual é editorial contemporânea com influência de encadernação clássica.
A base cromática usa marfim quente, verde profundo e dourado discreto.
O dourado serve para acentos e nunca para longos blocos de texto.
Tipografia serifada deve ser usada em títulos e no texto bíblico.
Tipografia sem serifa deve ser usada em navegação e controles.
O texto bíblico deve ter entrelinha generosa.
A largura ideal da coluna de leitura fica entre 65 e 75 caracteres.
Versículos não devem ser apresentados como cartões isolados por padrão.
Números de versículos devem ser discretos, porém identificáveis.
O cabeçalho deve ser compacto e estável.
A navegação lateral no desktop deve deixar os destinos principais claros.
No celular, a navegação deve se adaptar sem esconder a leitura.
Ícones devem usar a biblioteca já instalada.
A marca deve ter um favicon correspondente.
Cantos, sombras e bordas devem ser usados com moderação.
O tema escuro deve manter contraste e hierarquia equivalentes.
Animações devem ser curtas e dispensáveis.
Não haverá carrossel automático nem conteúdo essencial girando por tempo.

## 6. Arquitetura de informação

A página inicial é `/`.
A biblioteca de livros é `/biblia`.
O leitor usa `/biblia/$livro/$capitulo`.
A busca é `/busca`.
Os planos são `/planos`.
A área pessoal é `/notas`.
A autenticação é `/entrar`.
As informações da tradução são `/sobre`.
A navegação principal deve incluir Início, Bíblia, Busca, Planos e Notas.
Sobre deve ser acessível pelo rodapé.
O endereço do leitor deve ser compartilhável.
Livro e capítulo devem aparecer como parâmetros de rota.
O termo de busca deve aparecer na URL.
Filtros de busca devem aparecer na URL.
Uma rota inválida deve oferecer retorno à biblioteca.
Um livro ou capítulo inexistente deve gerar estado de não encontrado.
O cabeçalho deve permitir abrir a busca em qualquer página.
O rodapé deve identificar a Bíblia Livre e sua licença.

## 7. Página inicial

A página inicial deve dar boas-vindas sem depender do nome do visitante.
O bloco principal deve apresentar uma passagem de destaque.
A passagem deve conter texto, referência e ação para abrir o capítulo.
A seleção diária deve ser determinística para uma mesma data.
A data usada na seleção deve ser definida no servidor.
A home deve mostrar uma ação clara para começar ou continuar a leitura.
Sem histórico, a recomendação inicial deve ser o Evangelho de João.
Com histórico, a ação deve apontar para a última passagem salva.
O visitante deve encontrar atalhos para busca, biblioteca e planos.
Um plano em andamento pode aparecer com seu próximo dia.
Um resumo pessoal só deve aparecer quando houver dados reais.
Números de notas e favoritos não podem ser inventados.
Uma seção de exploração deve apresentar os dois testamentos.
A home deve indicar que a Bíblia completa está disponível.
O texto institucional deve ser curto.
O primeiro acesso deve funcionar sem cadastro.

## 8. Biblioteca de livros

A biblioteca deve listar os 66 livros.
Os livros devem ser agrupados por Antigo e Novo Testamento.
Cada item deve mostrar nome e quantidade de capítulos.
Cada item deve abrir o capítulo 1 do livro.
A biblioteca deve oferecer busca local por nome do livro.
Abreviações comuns devem poder ser encontradas.
O filtro por testamento deve ser claro.
O resultado vazio deve permitir limpar o filtro.
A ordem deve seguir a sequência canônica da fonte.
A interface não deve exigir paginação para apenas 66 itens.
No desktop, os livros podem ser apresentados em grade.
No celular, os itens devem permanecer confortáveis para toque.
A quantidade total de livros e capítulos pode ser apresentada como informação da coleção.

## 9. Leitor bíblico

O leitor deve carregar somente o capítulo solicitado.
O título deve combinar livro e capítulo.
O texto deve vir da tabela de versículos importada.
Cada versículo deve ter identificador estável.
O identificador deve permitir rolar até um versículo compartilhado.
O seletor de livro deve listar todos os livros na ordem canônica.
O seletor de capítulo deve respeitar o total do livro atual.
Trocar de livro deve selecionar um capítulo válido.
Anterior e próximo devem atravessar limites de livro quando aplicável.
No primeiro capítulo de Gênesis, anterior deve ficar desabilitado.
No último capítulo de Apocalipse, próximo deve ficar desabilitado.
A navegação não deve criar capítulo zero.
A navegação não deve ultrapassar o total de capítulos.
O leitor deve oferecer retorno à biblioteca.
O capítulo deve ser renderizado sem paginação interna.
O carregamento deve ter estado visual compatível com o layout.
Erros devem permitir nova tentativa.
Uma referência inexistente deve mostrar não encontrado, não uma página vazia.
A posição de leitura deve ser registrada para usuários autenticados.
O registro deve ocorrer sem interromper a navegação.

## 10. Preferências de leitura

O leitor deve permitir aumentar e reduzir o tamanho da fonte.
Os limites devem evitar texto ilegível ou quebra extrema de layout.
O valor atual deve ser perceptível.
O leitor deve oferecer fonte serifada e sem serifa.
O espaçamento entre linhas deve ter pelo menos dois modos.
O tema claro e o tema escuro devem ser selecionáveis.
As preferências visuais devem ser aplicadas sem recarregar a página.
Preferências estritamente visuais podem ser mantidas no dispositivo.
Dados de estudo e progresso devem ser persistidos no Lovable Cloud.
A interface deve respeitar a preferência de movimento reduzido do sistema.
Os controles devem ter nomes acessíveis.
As opções devem funcionar por teclado.

## 11. Ações sobre versículos

Cada versículo deve permitir selecionar uma ação sem poluir a leitura.
No desktop, a ação pode aparecer ao focar ou selecionar o versículo.
No celular, um botão visível deve abrir as ações.
Copiar deve incluir texto e referência.
Compartilhar deve usar a capacidade do dispositivo quando disponível.
Como alternativa, compartilhar deve copiar o link.
Favoritar deve salvar a referência para o usuário autenticado.
Remover dos favoritos deve ser possível na mesma passagem.
Destacar deve oferecer uma paleta pequena e consistente.
Remover o destaque deve ser possível.
Anotar deve abrir um editor vinculado ao versículo.
O editor deve mostrar a referência e, preferencialmente, o texto.
Salvar deve informar sucesso ou erro.
Ações pessoais devem solicitar entrada somente quando necessárias.
Depois de entrar, o usuário deve poder refazer a ação sem procurar a passagem novamente.

## 12. Busca bíblica

A busca deve aceitar palavras e expressões.
A consulta deve ignorar diferenças entre maiúsculas e minúsculas.
A consulta deve ignorar acentos por meio de um campo normalizado.
Espaços extras devem ser tratados.
Consultas vazias não devem pesquisar a tabela inteira.
Resultados devem ser limitados para proteger desempenho e legibilidade.
A interface deve informar quando houver mais resultados do que os exibidos.
Cada resultado deve mostrar livro, capítulo, versículo e trecho.
O termo encontrado deve ser evidenciado quando for seguro fazê-lo.
O resultado deve abrir o capítulo na posição do versículo.
Deve haver filtro por testamento.
Deve haver filtro opcional por livro.
O filtro de livro deve ser compatível com o testamento escolhido.
A busca deve usar o banco, não baixar todos os versículos para o navegador.
Consultas devem ser executadas com parâmetros, sem concatenar SQL.
O campo normalizado deve ser gerado a partir do texto original.
Resultados devem seguir a ordem canônica.
Um estado inicial deve sugerir exemplos reais de termos.
Um estado vazio deve orientar a alterar o termo ou os filtros.

## 13. Notas, favoritos e destaques

A área pessoal deve reunir os registros do usuário.
Notas devem ter título opcional e conteúdo obrigatório.
Uma nota pode estar vinculada a um versículo.
A nota deve mostrar sua referência quando houver.
O usuário deve poder editar uma nota.
O usuário deve poder excluir uma nota.
A exclusão deve pedir confirmação.
Favoritos devem listar referência e texto.
Um favorito deve abrir o versículo correspondente.
Destaques devem mostrar a cor escolhida e o texto.
A área pessoal deve ter abas ou filtros claros.
Contagens devem vir dos registros reais.
O estado vazio deve apontar para a leitura.
Somente o proprietário pode ler ou alterar seus dados.
O identificador do usuário deve vir da sessão no servidor.
O cliente nunca deve decidir qual usuário será consultado.
Datas devem ser apresentadas em português.
Atualizações devem refletir imediatamente na lista após sucesso.

## 14. Planos de leitura

Os planos devem ter objetivo, duração e descrição.
O plano inicial Evangelho de João deve durar 21 dias.
Cada dia deve apontar para um capítulo de João.
O plano Salmos para a alma deve oferecer uma seleção explícita de capítulos.
A seleção não deve fingir cobrir todos os Salmos se não cobrir.
Um plano de Novo Testamento pode ser preparado com duração e divisões verificáveis.
O catálogo deve separar planos disponíveis de planos em andamento.
Iniciar um plano exige conta.
Iniciar deve criar uma única inscrição por usuário e plano.
O dia atual deve começar em 1.
Concluir uma leitura deve registrar o dia correspondente.
Dias concluídos devem ser visíveis.
O progresso deve ser calculado a partir das conclusões.
O usuário deve poder abrir a leitura do dia.
Concluir fora de ordem pode ser permitido, mas deve ser explícito.
Reabrir um plano concluído não deve apagar seu histórico.
Um plano não iniciado deve mostrar uma chamada para começar.
O catálogo não deve exibir porcentagens fictícias.

## 15. Autenticação e conta

A leitura, a biblioteca, a busca e o catálogo de planos são públicos.
Notas, favoritos, destaques, progresso e inscrições são privados.
A autenticação deve usar o mecanismo do Lovable Cloud.
A tela de entrada deve permitir criar conta e entrar.
E-mail e senha são o método inicial.
Erros de credenciais devem ser apresentados sem expor detalhes internos.
O formulário deve validar campos obrigatórios.
O usuário autenticado deve poder sair.
O cabeçalho deve refletir a sessão atual.
Rotas pessoais devem orientar a entrada quando não houver sessão.
Funções de escrita devem verificar a sessão no servidor.
Esconder um botão não substitui autorização.
O cadastro não deve criar dados de demonstração.
A interface não deve prometer confirmação de e-mail desativada ou ativa sem verificar a configuração.

## 16. Modelo de dados

A tabela de livros deve usar um identificador canônico estável.
O slug do livro deve ser único e adequado a URLs.
O nome e o testamento devem ser armazenados.
O total de capítulos deve ser armazenado para navegação.
O total de versículos pode ser armazenado para validação.
A tabela de versículos deve referenciar o livro.
Capítulo e número do versículo devem ser inteiros positivos.
Deve existir unicidade composta para livro, capítulo e versículo.
O texto original deve ser obrigatório.
O texto normalizado de busca deve ser obrigatório.
Índices devem atender consulta por capítulo e busca textual.
Favoritos devem referenciar usuário e versículo.
Deve haver no máximo um favorito por usuário e versículo.
Destaques devem referenciar usuário e versículo.
Deve haver no máximo um destaque por usuário e versículo.
Notas devem pertencer ao usuário.
Progresso deve ter no máximo uma última posição por usuário.
Inscrições devem ser únicas por usuário e plano.
Conclusões devem ser únicas por inscrição e dia.
Todas as tabelas pessoais devem ter RLS ativa.
Livros e versículos devem permitir leitura pública.
Escrita nas tabelas bíblicas não deve ser liberada ao cliente comum.

## 17. Importação e integridade

A importação deve ocorrer a partir dos arquivos extraídos temporariamente.
O ZIP original não deve ser alterado.
Um script reproduzível deve gerar os dados de carga.
A geração deve validar a quantidade de livros.
A geração deve validar a quantidade total de capítulos.
A geração deve validar a quantidade total de versículos.
O normalizador deve remover acentos sem alterar o texto exibido.
A carga deve ser idempotente.
A carga deve apagar ou atualizar somente as tabelas bíblicas previstas.
Dados pessoais não devem ser apagados pela recarga da tradução.
A contagem no banco deve ser comparada à contagem da fonte.
Amostras de Gênesis 1, Salmos 23 e João 3 devem ser conferidas.
O último versículo de Apocalipse 22 deve estar presente.
Nomes com numeração devem manter seus slugs distintos.
O processo não deve inserir o PDF nem o Markdown completo como código do aplicativo.

## 18. Desempenho e execução publicada

O servidor não deve importar a Bíblia inteira como um módulo de texto.
O capítulo deve ser consultado pelo banco.
A busca deve retornar no máximo um lote limitado.
Consultas de listagem pessoal devem ser limitadas e ordenadas.
O cliente deve usar TanStack Query para leituras e mutações.
Rotas devem usar loaders para dados iniciais.
As chaves de consulta devem incluir referência e filtros relevantes.
Não deve haver cache de promessas entre requisições.
Não deve haver estado de usuário em variáveis globais no servidor.
Não deve haver dependência de filesystem arbitrário no runtime publicado.
O conteúdo bíblico deve estar no banco, não em dezenas de milhões de linhas de JavaScript.
Imagens não são necessárias para a primeira direção editorial.
A ausência de imagens não deve ser preenchida por placeholders.
Metadados devem ser específicos por página.
A página de capítulo deve ter título com livro e capítulo.
Páginas pessoais não devem expor conteúdo em metadados.
O HTML inicial deve usar idioma português do Brasil.

## 19. Acessibilidade

A navegação deve ter um destino principal identificável.
Botões com somente ícone devem ter nome acessível.
Campos devem ter rótulos.
Diálogos devem ter título e descrição quando necessário.
O foco deve permanecer visível.
Menus devem ser operáveis por teclado.
Mensagens de sucesso não devem ser a única evidência de uma mudança.
Contraste deve ser verificado nos dois temas.
O texto deve tolerar zoom sem sobreposição.
O alvo de toque deve ser confortável.
Números de versículos não devem atrapalhar a leitura por tecnologia assistiva.
A página deve usar hierarquia de títulos coerente.
Links devem ter texto que indique o destino.
A navegação por capítulos deve anunciar livro e capítulo.

## 20. Segurança e privacidade

Nenhuma chave privada deve aparecer no código do cliente.
A chave pública do Cloud pode ser usada conforme a configuração da plataforma.
Segredos devem permanecer no gerenciador de segredos.
Consultas pessoais devem derivar o usuário da sessão.
RLS deve ser testada com usuário anônimo e autenticado.
Um usuário não pode acessar registros de outro.
A busca não deve registrar termos em logs visíveis ao cliente.
Notas não devem ser enviadas a serviços externos.
Compartilhamento só ocorre por ação explícita do usuário.
O texto copiado deve permanecer no dispositivo até uma ação do usuário.
Não haverá endpoint público para modificar a Bíblia.
Entradas devem ser validadas por esquema.
Conteúdo de notas deve ser renderizado como texto, não HTML arbitrário.

## 21. Critérios de aceite — fundação

Os três pilares do remix existem e estão coerentes.
O ZIP original permanece presente.
Os 66 livros são reconhecidos pelo importador.
A soma de capítulos é 1.189.
A soma de versículos é 31.102.
O banco possui estrutura para livros e versículos.
As políticas públicas permitem somente leitura da Bíblia.
A licença está documentada na interface.
O projeto mantém a estrutura TanStack Start.
Não há página placeholder na rota inicial.
O favicon corresponde à marca Selah.

## 22. Critérios de aceite — home e biblioteca

A home apresenta uma passagem real da fonte.
O botão da passagem abre o capítulo correto.
A ação de começar abre João 1 para um novo visitante.
A biblioteca lista 66 livros.
O filtro de Antigo Testamento lista 39 livros.
O filtro de Novo Testamento lista 27 livros.
Cada livro mostra o total correto de capítulos.
A busca por `João` encontra o livro.
A busca por `1 João` não confunde o resultado com João.
Clicar em Salmos abre Salmos 1.
A home funciona sem conta.

## 23. Critérios de aceite — leitor

Gênesis 1 começa com o texto fornecido.
Salmos 23 contém seis versículos.
João 3 contém 36 versículos.
Apocalipse 22 termina no versículo 21.
Os seletores refletem a referência atual.
Próximo em Gênesis 50 abre Êxodo 1.
Anterior em Êxodo 1 abre Gênesis 50.
Próximo em Apocalipse 22 está indisponível.
Um capítulo acima do limite gera não encontrado.
O tamanho da fonte muda imediatamente.
O tema escuro mantém legibilidade.
Copiar inclui texto e referência.
O link de um resultado abre e destaca o versículo de destino.

## 24. Critérios de aceite — busca

Buscar `luz` retorna passagens reais.
Buscar `Gênesis` não é tratado como busca textual quando o campo é o termo bíblico.
Buscar `amor` com filtro de Novo Testamento não retorna Antigo Testamento.
Buscar por `joao` no filtro de livros encontra João.
Uma busca vazia não dispara consulta irrestrita.
Resultados respeitam o limite definido.
A URL preserva termo e filtros.
Recarregar a página mantém a consulta.
Cada referência mostrada corresponde ao texto exibido.
O resultado abre o capítulo e versículo corretos.
Nenhum resultado inventado é usado para preencher a interface.

## 25. Critérios de aceite — área pessoal

Sem sessão, a área pessoal orienta a entrada.
Com sessão, favoritos criados aparecem na lista.
Um favorito pode ser removido.
Um destaque aparece no capítulo após nova consulta.
Uma nota pode ser criada com conteúdo.
Uma nota pode ser editada.
Uma nota pode ser excluída após confirmação.
Notas vazias não são aceitas.
As listas pertencem somente ao usuário autenticado.
O progresso retoma a última referência salva.
Erros de salvamento não mostram falso sucesso.

## 26. Critérios de aceite — planos

O catálogo mostra duração e descrição reais.
João em 21 dias possui 21 leituras.
O dia 1 abre João 1.
O dia 21 abre João 21.
Iniciar duas vezes não duplica a inscrição.
Concluir um dia atualiza o progresso real.
A porcentagem usa o número de dias do plano.
Recarregar mantém o estado no banco.
O próximo dia é calculado pelas conclusões.
Usuários diferentes não compartilham progresso.
Planos públicos podem ser explorados sem conta.

## 27. Verificação técnica

O typecheck deve terminar sem erros.
Os testes de parsing devem cobrir livro, capítulo e versículo.
Os testes de navegação devem cobrir limites do cânone.
Os testes de normalização devem cobrir acentos e caixa.
Os testes de planos devem cobrir cálculo de progresso.
O teste de rotas deve reconhecer as novas páginas.
O navegador deve verificar home, biblioteca, leitor e busca.
O navegador deve verificar navegação entre capítulos.
O navegador deve verificar preferências de leitura.
O navegador deve verificar o estado sem conta da área pessoal.
Erros de console devem ser investigados.
O build posterior às mudanças deve ser considerado antes de declarar conclusão.
Dados reais devem ser contados no banco após a carga.
A interface deve ser conferida em desktop e em largura móvel.

## 28. Fases de entrega

Fase 1 cria a fundação, a marca, o modelo bíblico e a carga validada.
Fase 2 constrói o shell visual, a home e a biblioteca.
Fase 3 entrega o leitor completo e as preferências de apresentação.
Fase 4 entrega a busca real com filtros e links profundos.
Fase 5 entrega autenticação, registros pessoais e continuação da leitura.
Fase 6 entrega planos e acompanhamento de progresso.
Fase 7 conclui acessibilidade, metadados, testes e acabamento.
A ordem só pode mudar com justificativa no roadmap.
Cada fase exige gates verificáveis antes de ser marcada como concluída.
Recursos não verificados devem permanecer pendentes.

## 29. Fora do escopo inicial

Não haverá outras traduções até que uma fonte adicional seja fornecida.
Não haverá comentários teológicos gerados automaticamente apresentados como autoridade.
Não haverá chat de IA nesta etapa.
Não haverá aplicativo nativo nesta etapa.
Não haverá pagamentos.
Não haverá rede social pública.
Não haverá compartilhamento automático de notas.
Não haverá áudio enquanto uma fonte adequada não for definida.
Não haverá modo offline completo antes de uma decisão específica de PWA.
Não haverá monitor OpenCode durante a produção do remix.

## 30. Ideias opcionais posteriores

Comparação entre traduções devidamente licenciadas.
Plano anual completo com calendário personalizado.
Lembretes de leitura por notificação opt-in.
Exportação de notas em Markdown ou PDF.
Coleções temáticas curadas manualmente.
Referências cruzadas com fonte editorial identificada.
Modo de leitura em grupo com privacidade por convite.
Áudio com licença e acessibilidade verificadas.
Aplicativo móvel quando houver pedido explícito.
PWA e cache offline com estratégia de atualização do texto.

## 31. Decisões registradas

O nome Selah é uma decisão de produto deste PRD, não um nome fornecido pelo usuário.
A experiência pública sem cadastro foi escolhida para não criar atrito à leitura.
O Lovable Cloud foi escolhido para o texto consultável e os dados pessoais.
A busca usa campo normalizado para equivalência sem acentos.
O texto bíblico não será incorporado como um grande módulo JavaScript.
Preferências puramente visuais podem ficar no dispositivo.
Notas e progresso não ficarão apenas no dispositivo.
A home começa com João como porta de entrada editorial para novos leitores.
Planos iniciais são conteúdo editorial do aplicativo, separados do texto bíblico.
O escopo será implementado por fases, sem reduzir a ambição por estimativa de créditos.
