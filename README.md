# Ritmo ENEM

Aplicativo de estudos com simulados de 45 questões, diagnóstico rápido e cronograma adaptativo. Feito em HTML, CSS e JavaScript, sem backend nem bibliotecas externas.

## Simulados de 45 questões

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
| `estilo.css`, `simulado.css` | Interface e adaptação ao celular |
| `app.js` | Navegação, painel e formulários |
| `estudo.js` | Diagnóstico, agenda e armazenamento |
| `conteudo.js` | 48 questões do diagnóstico e treinos, dicas e temas de redação |
| `simulado.js` | Montagem da prova, cronômetro, respostas e correção |
| `questoes.js` | 51 questões autorais do modo misto |
| `gabaritos.js` | Respostas por edição, idiomas e links para as fontes |
| `marca.svg`, `mascote.png` | Identidade visual |
| `Inter.woff2`, `OFL.txt` | Fonte Inter e sua licença |
