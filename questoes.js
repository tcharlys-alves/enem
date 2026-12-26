// Questões autorais contextualizadas pelos temas de redação da aplicação regular.
// Cada edição tem três questões. Os contextos e números dos exercícios são fictícios.
// O tópico usa os índices de conteudo.js. A ordem das alternativas é sorteada na prova.
const ineditas = [];
function nova(ano, t, texto, alternativas, explica, tabela) {
  const opcoes = alternativas.split('|');
  ineditas.push({ano, t, area: Math.floor(t/4), texto, opcoes, explica, tabela});
}

nova(2010,1,'Uma cooperativa recebe R$ 7.200 por uma encomenda. Do pagamento, R$ 1.500 cobrem o material e R$ 300 vão para o fundo coletivo. O restante é dividido igualmente entre os 12 trabalhadores. Quanto recebe cada um?',
 'R$ 450|R$ 475|R$ 500|R$ 575|R$ 600',
 'Procure o valor por pessoa. Antes de dividir, retire os dois gastos. Restam 7.200 − 1.500 − 300 = 5.400 reais. Repartir esse total entre 12 pessoas dá R$ 450 para cada uma.');
nova(2010,7,'“Ao voltar do turno da noite, o bairro inteiro descia do ônibus.” Na crônica, poucos passageiros desembarcam. O narrador usa “o bairro inteiro” para',
 'ampliar a presença dos trabalhadores na imagem coletiva do bairro.|identificar com precisão o número de moradores da região.|contrapor o ônibus aos outros meios de transporte.|explicar a divisão administrativa entre bairros.|reproduzir literalmente um anúncio do motorista.',
 'O lugar representa seus moradores e o exagero dá a um pequeno grupo a dimensão de toda uma comunidade. A leitura literal entraria em conflito com o número de passageiros.');
nova(2010,15,'Antes de formar uma cooperativa, costureiras recebiam por peça e desconheciam o preço final dos produtos. Agora decidem em assembleia os preços, os investimentos e o destino das sobras. Que mudança distingue essa organização da anterior?',
 'Participação das trabalhadoras na gestão da produção.|Eliminação dos custos de matéria-prima.|Retorno ao trabalho voltado à subsistência.|Fim da divisão de tarefas entre as costureiras.|Transferência da gestão para os fornecedores.',
 'O indício decisivo é a assembleia deliberar sobre preços e recursos. Essa participação caracteriza a autogestão, que pode coexistir com a divisão de tarefas.');

nova(2011,0,'Após uma oficina sobre privacidade, a parcela de estudantes com perfil aberto caiu de 40% para 28%. O número de estudantes pesquisados foi o mesmo. Qual foi a redução percentual em relação à quantidade inicial de perfis abertos?',
 '30%|12%|28%|42,9%|70%',
 'Simule 100 estudantes. Havia 40 perfis abertos e passaram a ser 28. A queda de 12 corresponde a 12 ÷ 40 = 30% do valor inicial. A diferença entre as taxas é de 12 pontos percentuais.');
nova(2011,5,'“O aplicativo permite apagar a foto. Mesmo assim, uma cópia pode continuar no aparelho de quem a recebeu.” Se o aviso fosse condensado em uma só frase, que trecho preservaria a relação de sentido?',
 'Embora o aplicativo permita apagar a foto, uma cópia pode continuar em outro aparelho.|Como o aplicativo permite apagar a foto, uma cópia pode continuar em outro aparelho.|O aplicativo permite apagar a foto para que a cópia permaneça em outro aparelho.|Quanto mais fotos se apagam, mais cópias surgem em outros aparelhos.|A cópia continua em outro aparelho somente se a foto for apagada.',
 '“Mesmo assim” introduz uma quebra de expectativa. “Embora” mantém essa concessão e evita sugerir que apagar a foto causa ou condiciona a permanência da cópia.');
nova(2011,9,'Um laboratório substituiu 20 computadores de 120 W por modelos de 75 W. Os equipamentos trabalham por 6 horas diárias em 20 dias do mês. Considerando essas potências constantes, qual é a economia mensal de energia?',
 '108 kWh|5,4 kWh|18 kWh|180 kWh|288 kWh',
 'A economia por computador é 45 W. Para 20 máquinas, são 900 W, ou 0,9 kW. Em 6 × 20 = 120 horas, a economia é 0,9 × 120 = 108 kWh.');

nova(2012,2,'Um centro de acolhimento oferece 80 vagas em dois cursos. A turma de português tem 8 estudantes a mais que o dobro da turma de informática. Todas as vagas foram preenchidas, cada pessoa em um único curso. Quantas pessoas estudam português?',
 '56|24|32|48|64',
 'Se informática tem x alunos, português tem 2x + 8. A soma é 3x + 8 = 80, então x = 24. A pergunta pede a outra turma, com 80 − 24 = 56 estudantes.');
nova(2012,11,'Para manter água aquecida durante o transporte a um abrigo, uma equipe escolhe uma garrafa de paredes duplas, com vácuo entre elas e superfícies internas espelhadas. Qual é a função principal do espelhamento?',
 'Reduzir a transferência de calor por radiação.|Impedir a dilatação da água.|Bloquear correntes de convecção dentro do líquido.|Aumentar a capacidade térmica do recipiente.|Elevar a temperatura de ebulição da água.',
 'Superfícies espelhadas refletem boa parte da radiação térmica. O vácuo entre as paredes já reduz a condução e impede a convecção nessa região.');
nova(2012,14,'Em um mapa de fluxos migratórios, o sentido das setas indica o destino, e sua largura é proporcional ao número de pessoas. Duas setas de mesmo comprimento têm larguras de 2 mm e 6 mm. O que se pode concluir a partir da legenda?',
 'A seta mais larga representa o triplo de pessoas.|Os dois deslocamentos duraram o mesmo tempo.|A seta mais larga indica uma distância três vezes maior.|A população total dos dois destinos é igual.|A renda no destino da seta fina é um terço da outra.',
 'A legenda relaciona largura ao fluxo. Dividir 6 por 2 dá a razão 3. O desenho não informa duração, renda nem população total.');

nova(2013,1,'Uma prefeitura compara os registros de ocorrências de trânsito antes e depois de uma campanha. Para considerar o tamanho da frota, usa a quantidade de ocorrências por 10 mil veículos. Qual foi a variação desse indicador?',
 'Queda de 25%|Queda de 10%|Queda de 15%|Aumento de 20%|Queda de 30%',
 'Antes eram 240 ÷ 40.000 × 10.000 = 60 ocorrências. Depois, 216 ÷ 48.000 × 10.000 = 45. A queda relativa é 15 ÷ 60 = 25%.',
 [['Período','Veículos','Ocorrências'],['Antes','40.000','240'],['Depois','48.000','216']]);
nova(2013,4,'A manchete “Após nova lei, diminuem os acidentes nas rodovias” foi reescrita como “Nova lei reduz acidentes nas rodovias”. Qual mudança de sentido ocorreu?',
 'Uma relação temporal foi apresentada como causa e efeito.|Uma estimativa foi transformada em pergunta.|O recorte espacial foi ampliado para todas as ruas.|O segundo título passou a expressar dúvida explícita.|A ideia de redução foi substituída pela de estabilidade.',
 '“Após” apenas localiza a mudança no tempo. Já o verbo “reduz”, com “nova lei” como sujeito, atribui diretamente o resultado à lei.');
nova(2013,13,'Para avaliar uma política de segurança viária, pesquisadores identificaram que, no ano da mudança, também houve obras nas estradas e expansão do transporte coletivo. Qual estratégia ajuda a distinguir os efeitos das diferentes intervenções?',
 'Comparar séries de ocorrências em regiões semelhantes que receberam obras em momentos distintos.|Usar só o número de ocorrências no último mês do ano.|Selecionar apenas rodovias onde os acidentes diminuíram.|Tomar a opinião de um único gestor como medida dos efeitos.|Desconsiderar mudanças no fluxo de veículos entre os anos.',
 'Comparar trajetórias e momentos de intervenção permite examinar explicações concorrentes. Selecionar apenas casos favoráveis ou um único mês introduz vieses.');

nova(2014,3,'Em um cartaz retangular de 60 cm por 40 cm, uma moldura interna de largura constante ocupa 5 cm em cada borda. A área restante será usada para uma mensagem educativa. Que percentual do cartaz receberá a mensagem?',
 '62,5%|37,5%|50%|75%|80,2%',
 'Retire 5 cm dos dois lados de cada dimensão. Restam 50 × 30 = 1.500 cm². Divida pela área total de 2.400 cm² e multiplique por 100.');
nova(2014,4,'Em um vídeo infantil, o apresentador interrompe uma brincadeira para mostrar repetidamente a marca de um brinquedo recebido de uma empresa. O vídeo não identifica o patrocínio. Qual característica dificulta o reconhecimento da intenção publicitária?',
 'A inserção da mensagem comercial na narrativa de entretenimento.|A presença de linguagem audiovisual em lugar da escrita.|O anúncio explícito de que o vídeo é patrocinado.|O uso exclusivo de dados sobre a fabricação do produto.|A comparação de preços entre várias lojas.',
 'A demonstração parece fazer parte da brincadeira. Sem uma identificação clara, fica mais difícil separar a publicidade do conteúdo editorial.');
nova(2014,10,'Uma fábrica de tintas para cartazes recebe uma mistura de água, sal dissolvido e areia insolúvel. O objetivo é recuperar separadamente a areia, o sal e a água. Qual sequência é adequada?',
 'Filtração seguida de destilação simples do filtrado.|Peneiração seguida de filtração do líquido.|Decantação seguida de imantação dos sólidos.|Evaporação em recipiente aberto seguida de peneiração.|Filtração seguida de nova filtração com o mesmo papel.',
 'A areia fica retida no filtro. Na destilação, a água evapora e depois se condensa em outro recipiente, enquanto o sal permanece no primeiro.');

nova(2015,0,'Uma rede de atendimento recebeu 600 solicitações em um trimestre e 750 no seguinte. A proporção de solicitações respondidas no mesmo dia passou de 70% para 64%. Como variou a quantidade de respostas dadas no mesmo dia?',
 'Aumentou em 60.|Caiu em 6.|Caiu em 60.|Aumentou em 150.|Aumentou em 90.',
 'Converta as duas taxas em quantidades. Foram 0,70 × 600 = 420 e 0,64 × 750 = 480. A diferença é positiva, embora a porcentagem tenha diminuído.');
nova(2015,9,'Em um centro de apoio, as lâmpadas de salas diferentes são conectadas em paralelo à rede elétrica. Ao desligar uma delas, as demais continuam funcionando com o mesmo brilho. Qual propriedade do circuito explica esse comportamento?',
 'Cada ramo permanece ligado à mesma diferença de potencial da fonte ideal.|A corrente de todas as lâmpadas atravessa um único caminho.|A tensão da fonte é dividida igualmente entre as salas.|A resistência de cada lâmpada cai a zero ao abrir um ramo.|A potência total das lâmpadas ligadas sempre permanece igual.',
 'No paralelo, cada lâmpada está entre os mesmos dois pontos da rede. Abrir um ramo não interrompe a passagem de corrente pelos outros.');
nova(2015,12,'Um levantamento de denúncias de violência contra a mulher revelou que os bairros próximos dos serviços de acolhimento tinham mais registros. Para interpretar o mapa, o pesquisador precisa considerar que',
 'a facilidade de acesso ao serviço pode influenciar o número de registros.|o bairro com mais registros é necessariamente o mais violento.|a ausência de registros comprova a inexistência de violência.|o tamanho da população é irrelevante para a comparação.|a proximidade do serviço é a causa direta das agressões.',
 'Os registros dependem tanto dos episódios quanto da possibilidade de denunciá-los. Barreiras de acesso podem produzir subnotificação.');

nova(2016,1,'Um encontro sobre liberdade religiosa terá oficinas simultâneas para 238 participantes. Cada sala comporta 32 pessoas, mas 2 lugares serão reservados aos mediadores em cada uma. Qual é o menor número de salas necessárias?',
 '8|6|7|9|10',
 'Sobram 32 − 2 = 30 vagas por sala. Sete salas recebem apenas 210 pessoas. As 28 restantes exigem uma oitava sala.');
nova(2016,6,'Ao preparar uma exposição sobre diferentes tradições religiosas, uma escola preserva termos usados pelos próprios entrevistados e acrescenta um glossário elaborado com eles. Essa escolha contribui para',
 'valorizar as formas de expressão dos grupos e ampliar o acesso ao sentido dos termos.|padronizar a fala dos entrevistados segundo a norma escrita.|apagar as diferenças entre as práticas culturais.|substituir a memória oral pelo vocabulário acadêmico.|reduzir o público aos falantes de uma única variedade.',
 'Manter os termos respeita a identidade linguística. O glossário permite que pessoas de outros contextos compreendam os relatos.');
nova(2016,13,'Um conselho municipal deve analisar pedidos de uso de um espaço público por associações religiosas e não religiosas. Qual decisão é compatível com o princípio de laicidade do Estado?',
 'Adotar critérios públicos de acesso que independam da crença dos solicitantes.|Dar prioridade permanente à religião com mais seguidores.|Condicionar o uso à adesão a uma doutrina oficial.|Exigir a autorização de uma autoridade religiosa para todos os eventos.|Distribuir os horários segundo a antiguidade de cada crença.',
 'A laicidade exige que o poder público trate as crenças e a ausência de crença com imparcialidade. Regras gerais de acesso tornam esse princípio aplicável.');

nova(2017,2,'Duas empresas oferecem legendagem para um acervo didático. Uma cobra R$ 240 de preparação mais R$ 6 por minuto. A outra cobra R$ 9 por minuto, sem taxa inicial. Para quantos minutos os valores ficam iguais?',
 '80|16|40|60|120',
 'Cada minuto economiza R$ 3 na primeira empresa, mas há R$ 240 iniciais. A igualdade ocorre quando 3x = 240, ou seja, em 80 minutos.');
nova(2017,4,'Uma aluna surda relata que, em certas aulas, precisa alternar o olhar entre o intérprete de Libras e gráficos que desaparecem rapidamente da tela. Que mudança na apresentação atende ao problema descrito?',
 'Manter os gráficos visíveis e reservar um intervalo para sua leitura após a interpretação.|Ler em voz alta todos os rótulos enquanto o slide muda.|Reduzir a duração dos slides para acompanhar a fala.|Trocar os gráficos por uma faixa de áudio detalhada.|Aumentar o volume e manter o ritmo de troca das imagens.',
 'Os dois conteúdos exigem atenção visual. Dar tempo para olhar o gráfico depois de acompanhar o intérprete evita a disputa simultânea pela atenção.');
nova(2017,9,'Uma escola instalou um sinal luminoso de 12 W para indicar a troca de aula. Ele acende por 15 segundos em cada um dos 20 avisos diários. Em 30 dias de uso, qual será o consumo do sinal em Wh?',
 '30 Wh|3 Wh|60 Wh|90 Wh|120 Wh',
 'Em 30 dias são 15 × 20 × 30 = 9.000 segundos. Divida por 3.600 para obter 2,5 h. Multiplique por 12 W para achar 30 Wh.');

nova(2018,0,'Uma plataforma exibe conteúdos de três categorias. O quadro mostra as exibições e os cliques. Um anúncio será inserido na categoria com maior taxa de cliques por exibição. Qual deve ser a escolha?',
 'Cultura, com 8%.|Esporte, com 5%.|Notícias, com 6%.|Notícias, com 12%.|Cultura, com 16%.',
 'Divida cliques por exibições em cada linha. Esporte obtém 5%, notícias, 6%, e cultura, 8%. O maior número absoluto de cliques não garante a maior taxa.',
 [['Categoria','Exibições','Cliques'],['Esporte','2.000','100'],['Notícias','1.000','60'],['Cultura','400','32']]);
nova(2018,11,'Para evitar o aquecimento de servidores de dados, um sistema capta ar frio próximo ao piso e retira o ar aquecido pela parte superior. Qual fenômeno favorece esse arranjo?',
 'A redução da densidade do ar ao se aquecer, favorecendo sua subida.|O aumento da massa do ar ao passar pelas máquinas.|O bloqueio da radiação térmica pelo ar quente.|A transformação de calor em carga elétrica no teto.|A condução de calor exclusiva em meios gasosos.',
 'Em condições de pressão semelhantes, o ar aquecido se expande, fica menos denso e tende a subir. Esse movimento integra a convecção.');
nova(2018,15,'Uma plataforma registra o tempo de conexão dos entregadores, distribui pedidos e modifica a visibilidade de quem recusa chamadas. O trabalhador define quando entrar no aplicativo. Esse cenário evidencia',
 'a coexistência de flexibilidade de horário e controle digital do trabalho.|a eliminação da supervisão com o fim do ponto físico.|o controle coletivo dos critérios de remuneração.|a divisão igualitária dos pedidos entre participantes.|a autonomia individual para definir as regras da plataforma.',
 'A liberdade de escolher o horário convive com incentivos e sanções programados pela plataforma. Os critérios digitais são instrumentos de gestão do trabalho.');
nova(2019,3,'Um cinema itinerante projeta uma imagem de 3,2 m de largura e 1,8 m de altura. Para uma sessão ao ar livre, a largura passará a 4,8 m, mantendo a proporção. Em quanto aumentará a área da imagem?',
 '125%|50%|75%|150%|225%',
 'A largura é multiplicada por 1,5. A altura também. A nova área vale 1,5² = 2,25 vezes a antiga, ou 225% dela. Retire os 100% iniciais para achar o aumento de 125%.');
nova(2019,7,'“Aqui, a tela só chega depois de duas conduções e uma longa caminhada.” Na campanha por salas de cinema nos bairros, a palavra “tela” produz sentido ao',
 'representar a experiência de ir ao cinema por um elemento dela.|indicar que o equipamento é transportado por ônibus.|descrever a montagem técnica de um projetor.|resumir a duração de um filme em trajetos urbanos.|apresentar o cinema como atividade doméstica.',
 'O contexto aponta para a dificuldade de chegar às salas. Usar uma parte, a tela, para mencionar a experiência de cinema é um emprego metonímico.');
nova(2019,14,'Duas localidades distam 8 cm em uma carta de escala 1 para 250.000. A estrada até o cinema regional é 30% mais longa que essa distância em linha reta. Qual a extensão da estrada?',
 '26 km|20 km|23 km|28 km|260 km',
 'Cada centímetro representa 2,5 km. O percurso em linha reta é 8 × 2,5 = 20 km. A estrada acrescenta 30% de 20, ou 6 km.');

nova(2020,1,'Uma pesquisa sobre estigma usou uma escala de 1 a 5. As respostas estão no quadro. Qual é a mediana das notas?',
 '4|2|3|3,35|5',
 'Há 20 respostas. Em ordem crescente, as posições 10 e 11 ficam no grupo de nota 4, pois as notas de 1 a 3 somam 9 pessoas. A média dos dois termos centrais é 4.',
 [['Nota','Pessoas'],['1','2'],['2','3'],['3','4'],['4','8'],['5','3']]);
nova(2020,5,'“A campanha teve grande alcance. Isso, por si só, não demonstra que as atitudes tenham mudado.” Qual expressão poderia substituir “Isso” sem alterar o argumento?',
 'O fato de muitas pessoas terem recebido a mensagem|O abandono das práticas de discriminação|A certeza de uma mudança permanente|A ausência de público para a mensagem|A alteração já comprovada das atitudes',
 'O pronome retoma a afirmação anterior inteira, referente ao alcance. A segunda frase limita o que se pode concluir a partir desse dado.');
nova(2020,10,'Uma equipe usa filtros de carvão ativado para reduzir odores na sala de uma exposição sobre bem-estar. Certas moléculas ficam retidas na superfície porosa do material. O processo responsável por essa retenção é a',
 'adsorção.|destilação.|sublimação.|decantação.|fusão.',
 'Na adsorção, as partículas aderem à superfície do material. A estrutura porosa aumenta a área disponível para a retenção.');

nova(2021,2,'Um mutirão de documentação começa com 360 pedidos pendentes. A cada hora chegam mais 12 pedidos, enquanto a equipe conclui 42. Mantidas essas taxas, quantas horas serão necessárias para zerar a fila?',
 '12|6|8|9|30',
 'A fila diminui pelo saldo de cada hora. Saem 42 e chegam 12, então são 30 a menos. Divida 360 por 30. Usar apenas os 42 ignoraria os novos pedidos.');
nova(2021,9,'Três impressoras idênticas de um posto de documentação funcionam em paralelo. Cada uma tem potência de 440 W sob 220 V. Desprezando perdas, qual é a corrente total quando as três estão em uso?',
 '6 A|2 A|3 A|4 A|9 A',
 'Pela relação P = U × i, cada corrente é 440 ÷ 220 = 2 A. A corrente total é a soma dos três ramos, 6 A.');
nova(2021,13,'Uma família sem comprovante de residência encontra dificuldade para inscrever os filhos em serviços públicos. Um programa passa a aceitar outras formas de comprovação e oferece busca ativa. A medida procura enfrentar qual barreira?',
 'A exclusão produzida por exigências administrativas de acesso.|A perda do direito ao voto por mudança de cidade.|A transferência da responsabilidade estatal para empresas.|A proibição da circulação entre municípios.|A centralização da emissão de moedas.',
 'A pergunta pede o obstáculo que a ação remove. Flexibilizar os meios de comprovação e procurar famílias excluídas atua sobre uma barreira burocrática.');

nova(2022,3,'Em um mapa comunitário, uma área retangular de cultivo mede 4 cm por 6 cm. A escala é de 1 para 5.000. Sabendo que um hectare equivale a 10.000 m², qual é a área real do cultivo?',
 '6 ha|1,2 ha|3 ha|12 ha|60 ha',
 'Um centímetro corresponde a 50 m. O terreno mede 200 m por 300 m. Multiplique para obter 60.000 m² e divida por 10.000 para passar a hectares.');
nova(2022,6,'Um dicionário produzido por uma comunidade tradicional registra, ao lado dos nomes das plantas, histórias contadas pelos mais velhos, exemplos de uso e gravações em áudio. Esse formato permite',
 'preservar relações entre a língua, a memória oral e o território.|eliminar as pronúncias que se afastam do padrão escrito.|substituir as narrativas locais por definições universais.|demonstrar que as palavras têm sentido independente do uso.|restringir o registro aos termos da nomenclatura científica.',
 'As histórias recuperam a memória coletiva, as gravações preservam a fala e as plantas remetem ao ambiente. Os três elementos ampliam o alcance de uma lista de palavras.');
nova(2022,12,'Um plano de proteção territorial foi redesenhado depois que moradores indicaram áreas de pesca sazonal, caminhos de coleta e locais de significado religioso que não apareciam nos mapas oficiais. A contribuição dessa cartografia participativa foi',
 'incorporar usos sociais e culturais do espaço ao planejamento.|trocar os limites do território por fronteiras nacionais.|reduzir a representação do território à propriedade privada.|retirar do mapa atividades que variam com a estação.|impedir o uso de informações produzidas localmente.',
 'Os moradores introduziram informações sobre práticas e vínculos com os lugares. Esses dados tornam o planejamento mais sensível às formas locais de ocupação.');

nova(2023,0,'Em um levantamento sobre trabalho de cuidado, 60% das 200 pessoas entrevistadas declararam cuidar de familiares diariamente. Entre elas, 75% eram mulheres. Quantas mulheres faziam esse trabalho diariamente?',
 '90|75|105|120|150',
 'Identifique a base de cada porcentagem. Primeiro encontre 60% de 200 = 120. Só então calcule 75% de 120 = 90. Aplicar os 75% às 200 pessoas usaria o grupo errado.');
nova(2023,7,'“O expediente acabou às seis. O outro, sem crachá, começava na cozinha.” O efeito crítico do trecho decorre principalmente de',
 'aplicar o vocabulário do emprego remunerado às tarefas domésticas invisibilizadas.|identificar a cozinha como ambiente exclusivo de trabalho formal.|apresentar o crachá como solução para a falta de tempo.|restringir o conceito de trabalho à jornada registrada.|sugerir que as atividades domésticas ocupam somente o fim de semana.',
 'O pronome “outro” retoma “expediente”. Essa repetição implícita aproxima duas jornadas e destaca que a segunda costuma ficar sem reconhecimento.');
nova(2023,11,'Uma cozinha comunitária aquece 2 kg de água de 20 °C a 70 °C. Use calor específico de 4,2 kJ por kg por °C. Se 80% da energia fornecida é transferida para a água, qual energia deve ser fornecida?',
 '525 kJ|336 kJ|420 kJ|500 kJ|735 kJ',
 'A água recebe 2 × 4,2 × (70 − 20) = 420 kJ. Esse valor já corresponde a 80% do total fornecido. Para descobrir o total, divida 420 por 0,8.');

nova(2024,1,'Uma mostra de arte reúne 5 esculturas e 3 pinturas. Duas obras diferentes serão sorteadas, sem reposição, para a capa do catálogo. Qual é a probabilidade de ambas serem pinturas?',
 '3/28|3/8|1/4|9/64|5/14',
 'Na primeira retirada são 3 pinturas entre 8 obras. Se sair uma pintura, restarão 2 em 7. Multiplique 3/8 por 2/7 para obter 6/56, que simplifica para 3/28.');
nova(2024,8,'Um projeto de valorização de práticas agrícolas de matriz africana recupera o cultivo consorciado de milho e feijão. Associadas às raízes do feijão, certas bactérias contribuem para a fertilidade do solo ao',
 'converter nitrogênio atmosférico em compostos nitrogenados assimiláveis após transformações no solo.|produzir luz para a fotossíntese do milho.|converter sais minerais em energia luminosa.|interromper a decomposição dos resíduos das plantas.|consumir todo o gás carbônico do ambiente.',
 'Bactérias fixadoras associadas às leguminosas convertem N₂ em formas de nitrogênio utilizáveis. Parte pode chegar ao solo quando os resíduos vegetais se decompõem.');
nova(2024,13,'Um museu revê sua exposição sobre o Brasil colonial e incorpora documentos produzidos por irmandades negras, incluindo registros de compra de alforrias e organização de festas. Que interpretação essa mudança permite aprofundar?',
 'A atuação de pessoas negras em redes de solidariedade e resistência.|A inexistência de conflitos sociais na sociedade escravista.|A extinção da escravidão no período colonial.|A igualdade jurídica de todas as pessoas nascidas na colônia.|O isolamento completo das irmandades em relação à vida urbana.',
 'As fontes mostram ações coletivas, negociações e práticas culturais. Elas permitem reconhecer a agência histórica de grupos submetidos à escravidão e à discriminação.');

nova(2025,0,'Os dados de dois censos fictícios aparecem na tabela. Qual foi o crescimento percentual da quantidade de pessoas com 60 anos ou mais entre os censos?',
 '50%|3%|20%|25%|45%',
 'No primeiro censo eram 0,12 × 50.000 = 6.000. No segundo, 0,15 × 60.000 = 9.000. A diferença de 3.000 dividida pelos 6.000 iniciais representa 50%.',
 [['Censo','Habitantes','60 anos ou mais'],['Primeiro','50.000','12%'],['Segundo','60.000','15%']]);
nova(2025,4,'“Quando a oficina de tecnologia abriu, disseram que eu aprenderia a usar o celular. Na segunda semana, eu já ensinava a turma a editar os vídeos do coral.” O relato de uma participante de 74 anos questiona qual estereótipo?',
 'O de que pessoas idosas ocupam apenas o papel de aprendizes no meio digital.|O de que oficinas sempre exigem conhecimento prévio de edição.|O de que a produção de vídeos impede atividades musicais.|O de que a aprendizagem só é possível fora de grupos.|O de que o uso de celulares elimina o convívio entre gerações.',
 'O contraste entre a expectativa inicial e a participante assumindo o papel de professora questiona uma visão passiva da velhice.');
nova(2025,12,'Uma cidade compara projetos de mobilidade para uma população que está envelhecendo. O diagnóstico aponta deslocamentos curtos a pé, travessias demoradas e poucos locais de descanso. Qual medida responde mais diretamente aos três aspectos?',
 'Criar rotas de calçadas contínuas com bancos e maior tempo de travessia.|Elevar a velocidade máxima nas vias comerciais.|Concentrar os serviços em um terminal rodoviário distante.|Ampliar as vagas de estacionamento em vias expressas.|Reduzir a duração do sinal para pedestres fora do horário de pico.',
 'O público percorre trajetos a pé. Continuidade, descanso e tempo de travessia são as três condições que a intervenção precisa contemplar.');

nova(2026,2,'Uma rede pública dispõe de R$ 12.000 para uma ação itinerante. A montagem custa R$ 2.400 e cada deslocamento custa R$ 380. Sem ultrapassar o orçamento, qual é o número máximo de deslocamentos?',
 '25|24|26|31|32',
 'Subtraia primeiro a despesa fixa. Dos R$ 9.600 restantes, cada grupo de R$ 380 paga uma viagem. São 25 viagens, com sobra de R$ 100, insuficiente para a próxima.');
nova(2026,5,'“O atendimento é universal. Entretanto, a distância até a unidade ainda impede que parte dos moradores chegue até ela.” Qual reescrita conserva a relação argumentativa do texto?',
 'Apesar da universalidade do atendimento, a distância ainda dificulta o acesso de alguns moradores.|Como o atendimento é universal, a distância impede o acesso de alguns moradores.|O atendimento é universal desde que todos os moradores vivam perto da unidade.|A distância dificulta o acesso a fim de tornar o atendimento universal.|O atendimento se tornou universal porque a unidade fica distante.',
 'O texto contrapõe uma garantia geral a uma barreira concreta. “Apesar de” conserva essa oposição, enquanto as demais opções introduzem causa, condição ou finalidade.');
nova(2026,10,'Um laboratório de controle ambiental da rede pública compara três amostras de água. Cada uma contém uma massa diferente de um mesmo sal dissolvido. Qual amostra apresenta a maior concentração em gramas por litro?',
 'Amostra II, com 5 g/L.|Amostra I, com 4 g/L.|Amostra III, com 3 g/L.|Amostra II, com 2,5 g/L.|Amostra I, com 8 g/L.',
 'Passe os volumes para litros. As concentrações são 0,8 ÷ 0,2 = 4, 1,5 ÷ 0,3 = 5 e 3 ÷ 1 = 3. Escolher a maior massa sem considerar o volume daria a amostra errada.',
 [['Amostra','Sal','Volume'],['I','0,8 g','200 mL'],['II','1,5 g','300 mL'],['III','3,0 g','1.000 mL']]);
