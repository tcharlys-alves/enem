# Ritmo ENEM

Aplicativo de estudos com simulados de 45 questões, diagnóstico rápido e cronograma adaptativo. Feito em HTML, CSS e JavaScript, sem backend nem bibliotecas externas.

## Português e Linguagens

Abra **Linguagens** e escolha inglês ou espanhol. A escolha altera os próximos treinos e simulados. Uma prova iniciada conserva o idioma original.

- **Avaliar meu nível** começa com uma questão intermediária em cada um dos dez assuntos ativos. A segunda rodada aumenta a dificuldade nos acertos e oferece uma questão básica nos erros. São 20 questões ao todo.
- **Treinar** apresenta 5 questões por assunto, com correção imediata e uma pista destacada no texto. O painel mostra o aproveitamento nas últimas 10 questões concluídas de cada assunto, incluindo revisões. Cada idioma tem seu próprio histórico de acertos.
- **Caderno de erros** permite refazer até 5 questões por vez. A última resposta em atividade concluída determina se a questão ainda está pendente. As causas de erro são opcionais e indicadas pelo estudante. A seleção de idioma também filtra as pendências.
- **Iniciar simulado** reserva as 5 primeiras questões ao idioma escolhido. As outras 40 abrangem interpretação, gêneros, gramática e coesão, figuras de linguagem, variação linguística, literatura, argumentação, artes e linguagem corporal, mídias e tecnologia. O sorteio usa o histórico e os pesos de **Ajustar foco**. Exclui os itens dos dois últimos simulados de Linguagens. O cronograma também considera os resultados ao sugerir revisões.
- O banco tem 135 textos em português, 15 em inglês e 15 em espanhol. Cada texto autoral tem uma questão e uma explicação. Os temas tomam como referência a [matriz do Inep](https://download.inep.gov.br/enem/outros_documentos/enem_matriz_referencia.pdf). Os níveis e a distribuição por assunto são didáticos. Use **Prova por área** para resolver os cadernos oficiais.

## Começar por Matemática

Entre em **Matemática → Avaliar meu nível**. São 20 questões. Na primeira rodada, você resolve uma intermediária de cada assunto. Na segunda, um acerto leva a uma questão mais difícil no mesmo assunto e um erro leva a uma básica. Marcar **Não sei** conta como erro.

Depois, use **Iniciar meu simulado** para montar uma prova de 45 questões. Se quiser começar direto, a primeira prova usa a distribuição inicial. **Ajustar foco** permite priorizar ou reduzir temas. **Treinar** abre uma série de 5 questões do assunto escolhido. **Treinar operações** trabalha a primeira conta e o motivo da escolha, com pontuação própria.

O painel mostra a taxa de acertos das últimas 10 questões concluídas por assunto, ou das disponíveis quando houver menos de 10. Questões em branco contam como erro no simulado. O percentual descreve essa amostra. A classificação é didática e pode mudar bastante nas primeiras rodadas. Os dados desses treinos e simulados de Matemática ajustam os assuntos dos blocos de Matemática no cronograma. O diagnóstico geral continua separado.

Na revisão, indique se a dificuldade foi de interpretação, conta, fórmula ou raciocínio. A marcação é opcional, pode ser alterada e serve para gerar dicas. O site não tenta adivinhar a causa de um erro.

### Banco e sorteio

São 100 modelos autorais, com cinco versões de cada um. Cada prova usa 45 modelos diferentes. O sorteio evita as questões exatas dos dois últimos simulados de Matemática entregues, dá preferência a exercícios ainda não vistos e embaralha as alternativas. As variações de um modelo podem aparecer em provas diferentes.

| Assunto | Banco | Prova inicial |
| --- | ---: | ---: |
| Razão e proporção | 80 | 7 |
| Porcentagem | 60 | 4 |
| Geometria plana | 60 | 5 |
| Geometria espacial | 50 | 5 |
| Funções e equações | 50 | 6 |
| Estatística | 50 | 6 |
| Probabilidade e combinatória | 40 | 5 |
| Matemática financeira | 40 | 2 |
| Unidades de medida e escalas | 40 | 3 |
| Lógica matemática | 30 | 2 |
| **Total** | **500** | **45** |

A distribuição inicial adapta dois levantamentos que agrupam os assuntos de maneiras diferentes. O [Raio X do SAS Educação](https://prod-assets-saseducacao.s3.amazonaws.com/public/2026-04/RAIO-X_ENEM%20SAS.pdf?VersionId=1qwKGl_vetiOrP1ROPpo8oO823hRWGF9#page=9) cobre 2009 a 2025. O [Todas do ENEM](https://www.todasdoenem.com.br/blog/o-que-mais-cai-em-matematica-no-enem) cobre 2009 a 2026. As cotas são escolhas pedagógicas para este banco. A quantidade por tema no próximo ENEM é desconhecida.

Para personalizar a prova, o programa calcula a taxa de erro suavizada como (erros + 1) ÷ (questões + 2). O peso de cada tema é a cota inicial multiplicada por (0,4 + 1,2 × taxa de erro suavizada) e pelo ajuste manual (1 para automático, 1,8 para priorizar ou 0,55 para reduzir). Cada tema recebe uma vaga. As demais são distribuídas uma por vez pela maior razão entre peso e (vagas + 0,5), respeitando a quantidade de modelos. A dificuldade preferida usa o desempenho recente. A prova mantém uma mistura de níveis.

### Verificação opcional

Para repetir as verificações em um computador com Node.js, execute `node testes.cjs .` na pasta extraída. O uso do site não requer Node.js.

## Simulados de 45 questões

- **Simulado de Linguagens** combina os textos em português e na língua escolhida. As explicações e as pistas aparecem após a entrega.

- **Simulado de Matemática** usa a distribuição personalizada descrita acima. Há cronômetro, mapa de questões, marcação para revisar e gabarito comentado.

- **Simulado misto** sorteia 45 de 51 questões autorais, com alternativas embaralhadas. Cada prova tem 12 questões de Matemática e 11 de cada uma das outras três áreas. Os contextos foram inspirados nos temas de redação de 2010 a 2026. Os dados dos exercícios são fictícios. A revisão traz explicações e links para as edições de referência.
- **Prova por área** usa o caderno azul da aplicação regular. Escolha o ano, a área e, em Linguagens, inglês ou espanhol. Consulte o PDF e preencha o cartão de 45 respostas. Ao finalizar, compare as alternativas marcadas com o gabarito. As questões anuladas são excluídas da pontuação. No computador, também é possível exibir um PDF baixado na própria página. Escolha o arquivo correspondente ao ano, dia e cor indicados.
- **Salvar e sair** pausa o cronômetro. As respostas ficam no navegador. Use **Continuar prova** para retomar. Só uma tentativa pode estar aberta por vez. As tentativas entregues ficam no histórico. Não há limite de tempo.

O modo misto e os gabaritos ficam no código. Os PDFs oficiais são externos. Se o link direto não funcionar, consulte a [página de provas e gabaritos do Inep](https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos). Os links por edição estão em `gabaritos.js`. Para 2010, o caderno com respostas foi complementado pela [transcrição de Relatos Humanos](https://www.relatoshumanos.com.br/enem/gabarito/2010).

## Interpretar o resultado

O nível de treino usa o último diagnóstico, prova registrada manualmente ou simulado entregue. Em provas por área ele descreve só a matéria escolhida. Uma resposta em branco vale zero em uma questão válida. Os percentuais de treino e a meta em pontos são independentes. A nota do ENEM usa a [Teoria de Resposta ao Item](https://download.inep.gov.br/publicacoes/institucionais/avaliacoes_e_exames_da_educacao_basica/entenda_a_sua_nota_no_enem_guia_do_participante.pdf).

O diagnóstico de 16 questões continua disponível. Ajuste dias e tempo em **Cronograma**. A distribuição dos blocos prioriza as áreas com mais dificuldade. A seção de redação permite salvar rascunhos, sem correção automática.

## Abrir e atualizar

Extraia os arquivos e abra `index.html`. Para usar o GitHub Pages, envie o conteúdo extraído para a pasta publicada do repositório. Em uma atualização, substitua os arquivos de mesmo nome e adicione os arquivos novos. Mantenha `index.html` na raiz da pasta publicada.

Para uma primeira publicação, escolha **Settings → Pages → Deploy from a branch**, a branch `main` e `/ (root)`. Consulte o [guia do GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

O armazenamento é local. A atualização mantém a chave anterior do `localStorage`. Para preservar o progresso, mantenha o mesmo endereço e perfil de navegador. Outros usuários desse perfil podem ver os dados. Limpar os dados do site apaga o progresso.

## Arquivos

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Página inicial e ordem dos scripts |
| `estilo.css`, `simulado.css`, `matematica.css`, `linguagens.css` | Interface e adaptação ao celular |
| `banco-linguagens.js` | Textos, perguntas, pistas, alternativas e explicações |
| `motor-linguagens.js` | Treino adaptativo, revisão e seleção de 45 questões |
| `linguagens.js` | Painel e histórico de Português e Linguagens |
| `banco-matematica.js` | Enunciados, alternativas e resoluções dos 100 modelos |
| `motor-matematica.js` | Pesos, sorteio, níveis e situações de operações |
| `matematica.js` | Painel de Matemática, avaliação, treinos e análise dos erros |
| `testes.cjs` | Testes opcionais de distribuição, histórico e resultados |
| `app.js` | Navegação, painel e formulários |
| `estudo.js` | Diagnóstico, agenda e armazenamento |
| `conteudo.js` | 48 questões do diagnóstico e treinos, dicas e temas de redação |
| `simulado.js` | Montagem da prova, cronômetro, respostas e correção |
| `questoes.js` | 51 questões autorais do modo misto |
| `gabaritos.js` | Respostas por edição, idiomas e links para as fontes |
| `marca.svg`, `mascote.png` | Identidade visual |
| `Inter.woff2`, `OFL.txt` | Fonte Inter e sua licença |
