# Ritmo ENEM

Site de estudos para o ENEM em HTML, CSS e JavaScript. Funciona no navegador, sem conta, servidor de aplicação ou banco de dados.

## Como usar

Abra `index.html` e clique em **Iniciar diagnóstico**. O teste apresenta 16 questões das quatro áreas e ajusta a dificuldade conforme as respostas. Ao terminar, você pode revisar os erros, ver a distância até a meta de acertos e consultar o cronograma.

Em **Cronograma**, abra **Ajustar rotina** para definir os dias e o tempo de estudo. Cada bloco dura 30 minutos. Clique na matéria para iniciar o treino.

Em **Provas do ENEM**, consulte o [acervo oficial do Inep](https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos). A seção **Detalhes** permite registrar os acertos de cada edição e praticar redação com um rascunho.

O aplicativo salva os dados em `localStorage` no navegador usado. A cópia local e a versão publicada mantêm históricos separados. Pessoas que usam o mesmo perfil do navegador no mesmo dispositivo podem ver os dados salvos. Limpar os dados do site apaga o progresso.

## Publicar no GitHub Pages

1. Crie um repositório público, por exemplo `ritmo-enem`.
2. Envie os arquivos extraídos para a raiz do repositório. Confira se `index.html` aparece no mesmo nível de `app.js` e `estilo.css`. Confirme em **Commit changes**.
3. Abra **Settings → Pages**. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Selecione a branch `main` e a pasta `/ (root)`. Clique em **Save**. Se sua branch principal tiver outro nome, use esse nome.
5. Quando a publicação terminar, abra o endereço indicado em **Settings → Pages**.

[Instruções oficiais do GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Onde editar

| Arquivo | Função |
| --- | --- |
| `index.html` | Estrutura da página e ordem de carregamento dos scripts |
| `estilo.css` | Cores, componentes e adaptação ao celular |
| `conteudo.js` | 48 questões autorais, resoluções, resumos dos temas de redação e links do Inep |
| `estudo.js` | Perfil padrão, diagnóstico, metas, agenda e armazenamento local |
| `app.js` | Telas, navegação, formulários e interações |
| `marca.svg` e `mascote.png` | Identidade visual |
| `Inter.woff2` e `OFL.txt` | Fonte Inter e a licença correspondente |

## Como interpretar os resultados

Os níveis usam os acertos do último diagnóstico ou da última prova registrada. As metas iniciais de 800 pontos e 85% de acertos são independentes e podem ser alteradas nas configurações. O painel compara as cinco notas de um boletim por média simples. O diagnóstico não calcula a nota oficial pela TRI nem corrige redações.

[Guia do Inep sobre o cálculo da nota](https://download.inep.gov.br/publicacoes/institucionais/avaliacoes_e_exames_da_educacao_basica/entenda_a_sua_nota_no_enem_guia_do_participante.pdf)
