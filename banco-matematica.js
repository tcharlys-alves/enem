'use strict';
// Banco estável. Cada modelo tem cinco versões e um ID por versão.
// Adicione novos modelos ao fim do arquivo para preservar os históricos.
const assuntosMat = [
 'Razão e proporção','Porcentagem','Geometria plana','Geometria espacial',
 'Funções e equações','Estatística','Probabilidade e combinatória',
 'Matemática financeira','Unidades de medida e escalas','Lógica matemática'
];
const grausMat = ['Básico','Intermediário','Avançado'];
const bancoMat = (()=>{
 const itens=[];
 const numero = new Intl.NumberFormat('pt-BR',{maximumFractionDigits:4});
 const reais = new Intl.NumberFormat('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
 const f=x=>numero.format(x);
 const moeda=x=>'R$ '+reais.format(x);
 const texto=(x,u)=>u==='$'?moeda(x):f(x)+(u==='%'||u==='taxa'?'%':u?' '+u:'');
 const seq=a=>a.map(f).join(' · ');
 // O gabarito fica na posição 0. A interface embaralha antes de mostrar.
 function q(enunciado,r,u,erros,explica,tabela){
   const opcoes=[texto(r,u)];
   const passo=Number.isInteger(r)?Math.max(1,Math.round(r/10)):0.1;
   for(const x of [...erros,r-passo,r+passo,r+2*passo,r+3*passo,r+4*passo,r+5*passo]){
     if(x<0 || !Number.isFinite(x) || (u==='%'&&x>100))continue;
     const opcao=texto(x,u);
     if(!opcoes.includes(opcao))opcoes.push(opcao);
     if(opcoes.length===5)break;
   }
   if(!Number.isFinite(r)||opcoes.length!==5)throw Error(enunciado);
   return {texto:enunciado,opcoes,explica,tabela};
 }
 function modelo(assunto,nivel,habilidade,gerar){
   const grupo=itens.length/5;
   for(let i=0;i<5;i++){
     const item=gerar(i);
     itens.push({...item,id:itens.length,grupo,assunto,nivel,habilidade});
   }
 }
 // 01 • Razão e proporção (80)
 modelo(0,0,'Valor por unidade',i=>{
   const n=4+i,v=3+2*i,p=n*v,obj=['cadernos','cartazes','pincéis','vasos','chaveiros'][i];
   return q(`Uma turma pagou ${moeda(p)} por ${n} ${obj} de mesmo preço. Quanto custou cada unidade?`,v,'$',[p-n,p+n,p,v+2,v-1],`O preço total se reparte em ${n} partes iguais. Divida ${p} por ${n} para obter ${moeda(v)} por unidade.`);
 });
 modelo(0,0,'Razão entre grupos',i=>{
   const a=i+2,b=a+3,k=4+i;
   return q(`Uma sala de leitura tem ${a*k} revistas e ${b*k} livros. Para cada ${a} revistas, quantos livros há nessa mesma proporção?`,b,'',[a,k,a+b,b+2,b*k],`Para passar de ${a*k} a ${a}, divida por ${k}. Faça o mesmo com os livros. São ${b*k} ÷ ${k} = ${b} livros.`);
 });
 modelo(0,0,'Regra de três simples',i=>{
   const a=4+i,b=9+i*2,c=25+5*i;
   return q(`Uma receita usa ${a*c} g de aveia para ${a} porções. Mantendo cada porção do mesmo tamanho, quantos gramas são necessários para ${b} porções?`,b*c,'g',[a*c,c,(b-a)*c,(a+b)*c],`Mais porções exigem mais aveia. Cada uma leva ${a*c} ÷ ${a} = ${c} g. Multiplique por ${b} para obter ${b*c} g.`);
 });
 modelo(0,0,'Ritmo constante',i=>{
   const t=3+i,r=12+2*i,h=8+i;
   return q(`Em ${t} minutos, uma impressora produz ${t*r} etiquetas. Sem interrupção e no mesmo ritmo, quantas produzirá em ${h} minutos?`,h*r,'',[t*r,r,r*(h-t),r*h+t],`Divida para descobrir o ritmo. São ${t*r} ÷ ${t} = ${r} por minuto. Em ${h} minutos serão ${h} × ${r} = ${h*r}.`);
 });
 modelo(0,0,'Consumo médio',i=>{
   const a=9+i,n=4+i,k=11+i;
   return q(`Uma van percorreu ${a*n} km com ${n} L de combustível. Se mantiver esse rendimento, de quantos litros precisará para percorrer ${a*k} km?`,k,'L',[n,a*k,a*k-n,a,k+n],`O rendimento é ${a*n} ÷ ${n} = ${a} km por litro. Divida a distância pelos quilômetros de cada litro. ${a*k} ÷ ${a} = ${k} L.`);
 });
 modelo(0,1,'Divisão em partes proporcionais',i=>{
   const a=2+i,b=5+i,k=8+2*i;
   return q(`Duas escolas receberam juntas ${(a+b)*k} mudas. A distribuição seguiu a razão ${a} para ${b}, nessa ordem. Quantas mudas a segunda escola recebeu?`,b*k,'',[a*k,k,(a+b)*k,(b-a)*k],`O total corresponde a ${a} + ${b} = ${a+b} partes. Cada parte vale ${(a+b)*k} ÷ ${a+b} = ${k}. A segunda escola fica com ${b} × ${k} = ${b*k} mudas.`);
 });
 modelo(0,1,'Grandezas inversamente proporcionais',i=>{
   const a=3+i,b=a+2,t=2*(a+2);
   return q(`Uma equipe de ${a} pessoas cataloga um acervo em ${t} horas. Com ${b} pessoas igualmente produtivas, trabalhando juntas sem interferir umas nas outras, quanto tempo levaria o mesmo trabalho?`,2*a,'h',[t,t+2,t*2,a,2*a+1],`O trabalho exige ${a} × ${t} = ${a*t} horas de uma pessoa. Mais pessoas diminuem o tempo. Divida ${a*t} por ${b} e obtenha ${2*a} horas.`);
 });
 modelo(0,1,'Velocidade e tempo',i=>{
   const v=45+3*i,w=60+4*i,h=3+i,d=v*h,min=45*h;
   return q(`Um ônibus faz um trajeto em ${h} h a ${v} km/h de média. Em outro dia, a média foi de ${w} km/h no mesmo percurso. Quantos minutos durou a segunda viagem?`,min,'min',[60*h,80*h,30*h,min+30],`O percurso mede ${h} × ${v} = ${d} km. Com velocidade maior, o tempo cai para ${d} ÷ ${w} = ${f(d/w)} horas. Multiplique por 60 para chegar a ${min} minutos.`);
 });
 modelo(0,1,'Mistura na proporção indicada',i=>{
   const a=2+i,b=7+i,k=i+3;
   return q(`Para preparar suco, uma cantina mistura ${a} partes de polpa com ${b} de água. Ela já separou ${k*a} L de polpa. Quantos litros de água deve acrescentar?`,b*k,'L',[a*k,k,(a+b)*k,b*k-a*k,b],`As ${a} partes de polpa valem ${k*a} L. Uma parte vale ${k} L. Multiplique as ${b} partes de água por ${k} para obter ${b*k} L.`);
 });
 modelo(0,1,'Taxa por mil habitantes',i=>{
   const p=8+2*i,v=7+i;
   return q(`Uma cidade com ${f(p*1000)} habitantes tem ${p*v} bicicletas compartilhadas. Quantas bicicletas há por mil habitantes?`,v,'',[p*v,p,10*v,v+2,v-2],`O denominador pedido é mil. Como a cidade tem ${p} grupos de mil pessoas, distribua ${p*v} bicicletas por ${p} grupos. Isso dá ${v} por mil.`);
 });
 modelo(0,1,'Ampliação proporcional',i=>{
   const a=8+i,b=5+i,k=3+i;
   return q(`Uma ilustração de ${a} cm de largura por ${b} cm de altura será ampliada sem distorção. Se a largura passar a ${a*k} cm, qual será a nova altura?`,b*k,'cm',[a*k,a*k-a+b,b+k,b*k*2],`A largura foi multiplicada por ${a*k} ÷ ${a} = ${k}. Aplique esse fator também à altura. ${b} × ${k} = ${b*k} cm.`);
 });
 modelo(0,2,'Regra de três composta',i=>{
   const a=3+i,b=5+i,r=8+i,h=4+i;
   return q(`Em 3 horas, ${a} máquinas iguais embalam ${3*a*r} caixas. Em um turno de ${h} horas, só ${b} máquinas estarão em uso. Com produtividade constante, quantas caixas serão embaladas nesse turno?`,b*h*r,'',[b*3*r,a*h*r,b*r,a*3*r,b*h*r+r],`Divida a produção por máquinas e por horas. ${3*a*r} ÷ ${a} ÷ 3 = ${r} caixas por máquina por hora. Agora multiplique ${r} × ${b} × ${h} = ${b*h*r}.`);
 });
 modelo(0,2,'Tempo com equipe e jornada diferentes',i=>{
   const a=3+i,b=2*a,d=6+3*i;
   return q(`Trabalhando 6 horas por dia, ${a} revisores levariam ${d} dias para concluir um projeto. Se ${b} revisores com a mesma produtividade trabalharem 4 horas por dia, quantos dias de trabalho serão necessários? Considere também frações de dia.`,d*.75,'dias',[d,d/2,1.5*d,2*d],`O total de horas de trabalho é ${a} × 6 × ${d} = ${6*a*d}. A nova equipe entrega ${b} × 4 = ${b*4} horas de trabalho por dia. Divida ${6*a*d} por ${4*b} para obter ${f(d*.75)} dias.`);
 });
 modelo(0,2,'Vazões simultâneas',i=>{
   const t=2+i;
   return q(`Uma torneira enche um tanque vazio em ${2*t} horas e outra em ${3*t} horas. Com vazões constantes e ralo fechado, quanto tempo, em minutos, as duas juntas levam para encher o tanque?`,72*t,'min',[120*t,180*t,60*t,150*t],`Por hora, as torneiras enchem 1/${2*t} + 1/${3*t} = 5/${6*t} do tanque. Inverta a taxa para obter ${6*t}/5 horas e multiplique por 60. O tempo é de ${72*t} minutos.`);
 });
 modelo(0,2,'Ajuste de concentração',i=>{
   const a=3+i,b=a+2,k=i+4;
   return q(`Um balde contém ${k*a} L de tinta azul e ${k*b} L de tinta branca. Deseja-se uma mistura com o dobro de tinta branca em relação à azul, acrescentando apenas tinta branca. Quantos litros devem ser acrescentados?`,2*a*k-b*k,'L',[k*a,k*b,k*(b+a),2*a*k,k*2+1],`A quantidade azul é fixa. A parte branca deve chegar a 2 × ${a*k} = ${2*a*k} L. Desconte os ${b*k} L já presentes. Faltam ${2*a*k-b*k} L.`);
 });
 modelo(0,2,'Repartição inversamente proporcional',i=>{
   const a=i+2,b=a+3,k=10+i;
   return q(`Dois setores receberam ${(a+b)*k} horas de suporte em partes inversamente proporcionais a seus números de técnicos, ${a} e ${b}, respectivamente. Quantas horas couberam ao primeiro setor?`,b*k,'h',[a*k,(a+b)*k,k,(b-a)*k,b*k+5],`Inverta a razão. As partes 1/${a} e 1/${b} equivalem à razão ${b} para ${a}. Cada parte vale ${(a+b)*k} ÷ ${a+b} = ${k} h. O primeiro setor recebe ${b*k} h.`);
 });
 // 02 • Porcentagem (60)
 modelo(1,0,'Parte de um total',i=>{
   const n=200+100*i,p=15+5*i;
   return q(`Dos ${n} inscritos em uma oficina, ${p}% escolheram a manhã. Quantos escolheram esse turno?`,n*p/100,'',[p,n-p,n*(100-p)/100,n*p/10],`O total vale 100%. Divida ${n} por 100 e multiplique por ${p}. São ${n*p/100} inscritos.`);
 });
 modelo(1,0,'Percentual de um grupo',i=>{
   const n=40+20*i,p=20+10*i,r=n*p/100;
   return q(`Uma biblioteca recebeu ${n} livros, dos quais ${r} são de poesia. Qual é a porcentagem de poesia nessa doação?`,p,'%',[100-p,r,p+10,p-10,5],`Divida a parte pelo total e multiplique por 100. (${r} ÷ ${n}) × 100 = ${p}%.`);
 });
 modelo(1,0,'Desconto em reais',i=>{
   const n=120+40*i,p=10+5*i,r=n*p/100;
   return q(`Uma mochila de ${moeda(n)} está com ${p}% de desconto. Qual é o valor economizado na compra?`,r,'$',[n-r,p,n-p,n+r],`A pergunta pede a economia. Ela equivale a ${p}/100 do preço. Assim, ${n} × ${p} ÷ 100 = ${moeda(r)}.`);
 });
 modelo(1,0,'Percentual complementar',i=>{
   const n=300+50*i,p=16+4*i,r=n*(100-p)/100;
   return q(`Em uma turma de ${n} participantes, ${p}% faltaram a uma aula. Quantas pessoas compareceram?`,r,'',[n-r,n-p,p,n],`Quem compareceu representa 100% − ${p}% = ${100-p}%. Multiplique ${n} por ${100-p}/100 e obtenha ${r}.`);
 });
 modelo(1,1,'Aumento em relação à base',i=>{
   const n=(5+i)*20,p=20+5*i,r=n+n*p/100;
   return q(`A coleta semanal de papel subiu de ${n} kg para ${r} kg. Qual foi o aumento percentual em relação à primeira semana?`,p,'%',[r-n,p+5,p-5,100-p],`O acréscimo foi de ${r-n} kg. Compare com a quantidade inicial. (${r-n} ÷ ${n}) × 100 = ${p}%.`);
 });
 modelo(1,1,'Valor antes do desconto',i=>{
   const n=200+50*i,p=10+10*i,r=n*(100-p)/100;
   return q(`Após um desconto de ${p}%, uma bicicleta usada custou ${moeda(r)}. Qual era o preço anunciado antes do desconto?`,n,'$',[r,r*(1+p/100),r+p,n-r],`O valor pago equivale a ${100-p}% do inicial. Divida ${r} por ${f(1-p/100)} para recuperar ${moeda(n)}.`);
 });
 modelo(1,1,'Pontos percentuais',i=>{
   const a=20+4*i,b=a+6+i;
   return q(`A participação de alunos ciclistas subiu de ${a}% para ${b}%. Qual é a diferença em pontos percentuais?`,b-a,'p.p.',[a,b,a+b,100-b],`Como a unidade é ponto percentual, basta subtrair as duas taxas. ${b} − ${a} = ${b-a} pontos percentuais.`);
 });
 modelo(1,1,'Porcentagem de uma parte',i=>{
   const n=500+100*i,p=20+5*i;
   return q(`Um evento recebeu ${n} pessoas. Destas, ${p}% vieram de outra cidade e 40% desse grupo vieram de ônibus. Quantas vieram de outra cidade de ônibus?`,n*p/250,'',[n*p/100,n*.4,n*(40+p)/100,n*p/500],`Primeiro separe ${p}% de ${n}, ou ${n*p/100} pessoas. Apenas essa parte vira a nova base. Calcule 40% de ${n*p/100} e obtenha ${n*p/250}.`);
 });
 modelo(1,2,'Descontos sucessivos',i=>{
   const p=10+5*i,r=20+0.8*p;
   return q(`Uma loja oferece um desconto de 20% e, em seguida, um cupom de ${p}% sobre o preço já reduzido. Qual é o desconto total em relação ao preço original?`,r,'%',[20+p,100-r,20*p/100,p],`Imagine um preço de R$ 100. Sobram R$ 80 após o primeiro desconto. O cupom retira mais ${moeda(.8*p)}. Ao todo o desconto equivale a ${f(r)}%.`);
 });
 modelo(1,2,'Variação inversa',i=>{
   const p=[20,25,36,50,60][i],r=Math.round(10000*p/(100-p))/100;
   return q(`A produção caiu ${p}%. Em relação à produção reduzida, qual aumento percentual recupera o nível anterior? Arredonde para duas casas decimais quando necessário.`,r,'taxa',[p,100-p,p*2,r+10],`Parta de 100 unidades. Restam ${100-p} e faltam ${p}. O aumento usa a base reduzida. ${p} ÷ ${100-p} × 100 ≈ ${f(r)}%.`);
 });
 modelo(1,2,'Mudanças opostas',i=>{
   const p=10+5*i,r=p*p/100;
   return q(`Um equipamento ficou ${p}% mais caro e depois teve desconto de ${p}% sobre o novo preço. Qual foi a redução percentual em relação ao valor inicial?`,r,'%',[0,p,2*p,100-r],`Use R$ 100 como referência. O preço sobe para ${moeda(100+p)} e cai para ${moeda(100-r)} ao multiplicar por ${f(1-p/100)}. A perda é ${f(r)}%.`);
 });
 modelo(1,2,'Percentuais em grupos de tamanhos diferentes',i=>{
   const p=35+5*i,a=100+i*20,b=2*a;
   return q(`Em uma escola, ${p}% dos ${a} alunos da manhã e ${p+15}% dos ${b} da tarde usam bicicleta. Qual porcentagem do total desses dois turnos usa bicicleta?`,p+10,'%',[p,p+15,p+7.5,p+5],`A tarde tem o dobro de alunos. Dê peso 2 à taxa da tarde e peso 1 à da manhã. (${p} + 2 × ${p+15}) ÷ 3 = ${p+10}%.`);
 });

 // 03 • Geometria plana (60)
 modelo(2,0,'Área de retângulo',i=>{
   const a=5+i,b=8+2*i;
   return q(`Uma parede retangular de ${a} m por ${b} m será pintada de ponta a ponta. Qual é a área a pintar?`,a*b,'m²',[a+b,2*(a+b),a*a,b*b],`Para cobrir uma superfície, multiplique largura e altura. ${a} × ${b} = ${a*b} m².`);
 });
 modelo(2,0,'Perímetro com abertura',i=>{
   const a=6+i,b=14+i,k=i+2;
   return q(`Será cercado um terreno de ${a} m por ${b} m, retangular. Um portão ocupará ${k} m do contorno. Quantos metros de cerca serão necessários, sem sobreposições?`,2*(a+b)-k,'m',[a*b,2*(a+b),a+b-k,2*(a+b)+k],`O contorno tem dois lados de cada medida. Retire a abertura uma vez. 2 × (${a} + ${b}) − ${k} = ${2*(a+b)-k} m.`);
 });
 modelo(2,0,'Área triangular',i=>{
   const a=8+2*i,b=5+i;
   return q(`Uma bandeira triangular tem base de ${a} cm e altura perpendicular de ${b} cm. Qual é a área de tecido, sem sobras?`,a*b/2,'cm²',[a*b,a+b,b*b,2*(a+b)],`O triângulo tem metade da área do retângulo com a mesma base e altura. Calcule ${a} × ${b} ÷ 2 = ${a*b/2} cm².`);
 });
 modelo(2,0,'Lado de um quadrado',i=>{
   const a=7+2*i;
   return q(`O piso quadrado de um salão tem área de ${a*a} m². Quanto mede um lado?`,a,'m',[a*a/2,4*a,a*2,a+1],`A área é lado × lado. Como ${a}² = ${a*a}, a raiz quadrada de ${a*a} é ${a} m.`);
 });
 modelo(2,1,'Trapézio',i=>{
   const a=5+i,b=11+i,h=4+i;
   return q(`O desenho de um canteiro é um trapézio com bases de ${a} m e ${b} m, separadas por ${h} m de distância perpendicular. Qual a área do canteiro?`,(a+b)*h/2,'m²',[a*h,b*h,(a+b)*h,(b-a)*h/2],`Multiplique a média das bases pela altura. (${a} + ${b}) ÷ 2 × ${h} = ${(a+b)*h/2} m².`);
 });
 modelo(2,1,'Teorema de Pitágoras',i=>{
   const a=i+2;
   return q(`Uma praça retangular mede ${3*a} m por ${4*a} m. Um caminho reto ligará dois cantos opostos. Qual será seu comprimento?`,5*a,'m',[7*a,12*a,4*a,6*a],`A diagonal é a hipotenusa. Seu quadrado vale ${3*a}² + ${4*a}² = ${25*a*a}. Extraia a raiz quadrada para obter ${5*a} m.`);
 });
 modelo(2,1,'Área do círculo',i=>{
   const r=3+i;
   return q(`Um tapete circular tem ${r*2} m de diâmetro. Use π = 3,14. Qual é a área que ele cobre?`,3.14*r*r,'m²',[6.28*r,12.56*r*r,3.14*r,r*r],`O raio mede metade do diâmetro, ou ${r} m. Para a área, calcule π × raio² = 3,14 × ${r}² = ${f(3.14*r*r)} m².`);
 });
 modelo(2,1,'Comprimento da circunferência',i=>{
   const d=10+i*2,n=3+i;
   return q(`Uma pista circular tem diâmetro de ${d} m. Use π = 3,14. Quantos metros percorre uma pessoa ao completar ${n} voltas?`,3.14*d*n,'m',[3.14*d,3.14*d*n/2,6.28*d*n,d*n],`Uma volta mede π × diâmetro, ou ${f(3.14*d)} m. Multiplique por ${n} para chegar a ${f(3.14*d*n)} m.`);
 });
 modelo(2,2,'Faixa ao redor de uma região',i=>{
   const a=8+i,b=12+i,w=i+1,r=(a+2*w)*(b+2*w)-a*b;
   return q(`Um jardim retangular de ${a} m por ${b} m ganhará uma faixa externa de piso com ${w} m de largura em todos os lados, incluindo os cantos. Qual a área só da faixa?`,r,'m²',[2*(a+b)*w,a*b,(a+2*w)*(b+2*w),(a+w)*(b+w)-a*b],`Some a largura duas vezes em cada dimensão. Do retângulo de ${a+2*w} m por ${b+2*w} m retire ${a*b} m² de jardim. Restam ${r} m².`);
 });
 modelo(2,2,'Semelhança de triângulos',i=>{
   const a=3+i,b=2+i,k=4+i;
   return q(`Num terreno plano, uma haste vertical de ${a} m faz uma sombra de ${b} m. No mesmo instante, a sombra de uma torre vertical mede ${b*k} m. Qual é a altura da torre?`,a*k,'m',[b*k,a+b*k,a*k+b,k],`As sombras formam triângulos semelhantes. A sombra da torre é ${b*k} ÷ ${b} = ${k} vezes a outra. Multiplique a altura da haste por ${k} e obtenha ${a*k} m.`);
 });
 modelo(2,2,'Setor circular',i=>{
   const r=6+2*i,g=[60,90,120,180,45][i],v=3*r*r*g/360;
   return q(`Um aspersor varre um setor de ${g}° e raio de ${r} m. Usando π = 3, qual área recebe água em uma passagem completa?`,v,'m²',[3*r*r,6*r,v*2,3*r*r-v,v/2],`O círculo inteiro teria área 3 × ${r}² = ${3*r*r} m². O setor cobre a fração ${g}/360 dessa área. O produto é ${f(v)} m².`);
 });
 modelo(2,2,'Revestimento com reserva',i=>{
   const a=i+3,b=i+6,r=4*a*b;
   return q(`Uma sala de ${a} m por ${b} m será revestida com placas quadradas de 50 cm de lado. A compra deve incluir 10% de reserva sobre a quantidade exata. Qual é o menor número inteiro de placas a comprar?`,Math.ceil(r*1.1),'',[r,2*a*b,Math.ceil(a*b*1.1),Math.ceil(r*1.1)+1],`Cada placa cobre 0,5² = 0,25 m². Divida ${a*b} por 0,25 para obter ${r} placas. Com a reserva, são ${f(r*1.1)}. Arredonde para cima quando houver fração. Compre ${Math.ceil(r*1.1)} placas.`);
 });
 // 04 • Geometria espacial (50)
 modelo(3,0,'Volume do bloco retangular',i=>{
   const a=3+i,b=4+i,c=8+i;
   return q(`Uma caixa tem dimensões internas de ${a} cm, ${b} cm e ${c} cm. Qual é seu volume interno?`,a*b*c,'cm³',[a*b,a+b+c,2*(a*b+b*c+a*c),a*c],`A base ocupa ${a*b} cm². Multiplique pela altura de ${c} cm. O volume interno é ${a*b*c} cm³.`);
 });
 modelo(3,0,'Cubo',i=>{
   const a=4+i;
   return q(`Um bloco cúbico de aresta ${a} cm será montado com cubinhos de 1 cm de aresta, sem deixar espaços. Quantos cubinhos serão usados?`,a**3,'',[a*a,6*a*a,a*3,a*4],`Cada camada tem ${a} × ${a} cubinhos. São ${a} camadas, totalizando ${a}³ = ${a**3} cubinhos.`);
 });
 modelo(3,0,'Prisma de base conhecida',i=>{
   const a=15+3*i,h=6+i;
   return q(`Um suporte em forma de prisma reto tem base de área ${a} cm² e altura de ${h} cm. Qual é seu volume?`,a*h,'cm³',[a+h,a*h/3,2*a+h,a*h/2],`O prisma mantém a mesma seção em toda a altura. Multiplique a área da base pela altura. ${a} × ${h} = ${a*h} cm³.`);
 });
 modelo(3,1,'Área de superfície',i=>{
   const a=5+i;
   return q(`Uma embalagem cúbica fechada tem ${a} cm de aresta. Desprezando as abas, qual área de papel é necessária para cobrir todas as faces?`,6*a*a,'cm²',[a*a,5*a*a,a**3,4*a*a],`Cada face é um quadrado de ${a*a} cm². Conte as seis faces, incluindo tampa e fundo. 6 × ${a*a} = ${6*a*a} cm².`);
 });
 modelo(3,1,'Cilindro',i=>{
   const r=i+3,h=10+2*i,v=3.14*r*r*h;
   return q(`Um molde cilíndrico tem diâmetro interno de ${r*2} cm e altura de ${h} cm. Adote π = 3,14. Qual o volume de massa necessário para preenchê-lo?`,v,'cm³',[v*4,6.28*r*h,v/h,v/2],`O raio mede ${r} cm. A área circular é π × ${r}². Multiplicando pela altura de ${h} cm, o volume é ${f(v)} cm³.`);
 });
 modelo(3,1,'Cone',i=>{
   const r=i+2,h=9+3*i;
   return q(`Um recipiente cônico de raio interno ${r} cm e altura ${h} cm está cheio de areia. Usando π = 3, qual é o volume da areia?`,r*r*h,'cm³',[3*r*r*h,3*r*r,2*r*h,r*h],`O cone ocupa um terço do cilindro de mesma base e altura. Calcule 3 × ${r}² × ${h} ÷ 3 = ${r*r*h} cm³.`);
 });
 modelo(3,1,'Capacidade em litros',i=>{
   const a=4+i,h=3+i;
   return q(`Um tanque retangular de dimensões internas ${a} m por 2 m por ${h} m está com água até a metade da altura. Quantos litros de água contém?`,a*h*1000,'L',[2*a*h*1000,a*h,a*h*100,a*h*500],`A capacidade é ${a} × 2 × ${h} = ${2*a*h} m³. Metade equivale a ${a*h} m³. Como cada m³ contém 1.000 litros, há ${f(a*h*1000)} L.`);
 });
 modelo(3,2,'Deslocamento de água',i=>{
   const a=25+5*i,b=20+2*i,h=2+i;
   return q(`Ao mergulhar completamente uma peça em um aquário sem transbordar, o nível subiu ${h} cm. A base interna retangular mede ${a} cm por ${b} cm. Qual o volume da peça em litros?`,a*b*h/1000,'L',[a*b/1000,a*b*h/100,a*b*h/10,(a+b)*h/1000],`A peça desloca o mesmo volume de água que ocupa. Multiplique a base pela subida. ${a} × ${b} × ${h} = ${f(a*b*h)} cm³. Divida por 1.000 para obter ${f(a*b*h/1000)} L.`);
 });
 modelo(3,2,'Redimensionamento do cilindro',i=>{
   const k=i+2;
   return q(`Uma lata cilíndrica terá o raio multiplicado por ${k} e a altura reduzida à metade. A capacidade nova será quantas vezes a antiga?`,k*k/2,'vezes',[k/2,k*k,2*k*k,k+1],`O volume é π × raio² × altura. O fator do raio entra ao quadrado e o da altura entra uma vez. O fator final é ${k}² ÷ 2 = ${f(k*k/2)}.`);
 });
 modelo(3,2,'Ocupação com caixas inteiras',i=>{
   const a=43+i*10,b=34+10*i,c=22+10*i,r=(4+i)*(3+i)*(2+i);
   return q(`Um compartimento mede ${a} cm por ${b} cm por ${c} cm por dentro. Caixas cúbicas de 10 cm de aresta serão alinhadas às paredes, sem inclinação. Quantas cabem no máximo?`,r,'',[Math.floor(a*b*c/1000),r+1,(4+i)*(3+i),r+(4+i)*(3+i)],`Só contam caixas inteiras em cada direção. Cabem ${4+i} no comprimento, ${3+i} na largura e ${2+i} camadas. Multiplique para obter ${r} caixas.`);
 });

 // 05 • Funções e equações (50)
 modelo(4,0,'Parcela fixa e parcela variável',i=>{
   const a=6+i,b=2+i,n=7+2*i;
   return q(`Uma entrega custa ${moeda(a)} de taxa fixa mais ${moeda(b)} por quilômetro. Quanto custa uma entrega de ${n} km?`,a+b*n,'$',[a*n+b,b*n,(a+b)*n,a+b+n],`A taxa fixa entra uma vez. O preço por quilômetro se repete ${n} vezes. Some ${a} + ${b} × ${n} = ${moeda(a+b*n)}.`);
 });
 modelo(4,0,'Equação do primeiro grau',i=>{
   const a=3+i,b=8+3*i,x=12+2*i;
   return q(`Uma compra de ${a} livros do mesmo preço mais frete de ${moeda(b)} totalizou ${moeda(a*x+b)}. Quanto custou cada livro?`,x,'$',[x*a,a*x+2*b,x+b,x-2],`Retire o frete antes de dividir. Os livros custaram ${a*x+b} − ${b} = ${a*x}. Cada um saiu por ${a*x} ÷ ${a} = ${moeda(x)}.`);
 });
 modelo(4,0,'Valor de uma função',i=>{
   const a=180+20*i,b=8+2*i,x=5+i;
   return q(`A expressão V(t) = ${a} − ${b}t dá o volume, em litros, de uma caixa de água após t minutos de uso. Quantos litros restam após ${x} minutos?`,a-b*x,'L',[a+b*x,b*x,a-b-x,a],`Substitua t por ${x}. O consumo foi de ${b} × ${x} = ${b*x} L. Subtraia esse valor de ${a} L. Restam ${a-b*x} L.`);
 });
 modelo(4,1,'Taxa em tabela',i=>{
   const a=15+5*i,b=3+i,k=9+i;
   return q(`Uma gráfica cobra uma taxa fixa mais um valor por cartaz. Veja dois orçamentos. Quanto custariam ${k} cartazes?`,a+b*k,'$',[b*k,a+b*k*2,a+b*5,(a+b*2)*k],`A diferença de ${moeda(3*b)} corresponde a três cartazes, então cada um custa ${moeda(b)}. Retire o preço dos dois primeiros para achar a taxa de ${moeda(a)}. O total é ${a} + ${b} × ${k} = ${moeda(a+b*k)}.`,[['Cartazes','Valor'],[2,moeda(a+b*2)],[5,moeda(a+b*5)]]);
 });
 modelo(4,1,'Comparação de planos',i=>{
   const a=10+i,b=3+i,x=8+i;
   return q(`A locadora A cobra ${moeda(a)} mais ${moeda(b+2)} por hora. A locadora B cobra ${moeda(a+2*x)} mais ${moeda(b)} por hora. Com quantas horas os preços se igualam?`,x,'h',[x*2,b,a,x+1],`A diferença inicial é ${moeda(2*x)}. A cada hora ela diminui R$ 2,00. Divida ${2*x} por 2. Os planos se igualam em ${x} horas.`);
 });
 modelo(4,1,'Dois valores desconhecidos',i=>{
   const n=20+2*i,x=6+i,p=5+i,t=n*p+x*4;
   return q(`Uma sessão de cinema vendeu ${n} ingressos. O ingresso promocional custou ${moeda(p)} e o comum ${moeda(p+4)}. A arrecadação foi de ${moeda(t)}. Quantos ingressos comuns foram vendidos?`,x,'',[n-x,n,x+4,x*2],`Se todos fossem promocionais, a receita seria ${moeda(n*p)}. A diferença de ${moeda(4*x)} vem dos ingressos comuns, cada um R$ 4,00 mais caro. Divida por 4 para obter ${x}.`);
 });
 modelo(4,1,'Progressão aritmética',i=>{
   const a=12+i,d=3+i,n=8+i;
   return q(`Um auditório tem ${a} cadeiras na primeira fileira e ${d} a mais a cada fileira seguinte. Quantas cadeiras há na ${n}ª fileira?`,a+(n-1)*d,'',[a+n*d,a*n,n*d,a+(n-2)*d],`Da primeira até a ${n}ª fileira há ${n-1} aumentos. Calcule ${a} + ${n-1} × ${d} = ${a+(n-1)*d}.`);
 });
 modelo(4,2,'Máximo da função quadrática',i=>{
   const t=3+i,h=4+i;
   return q(`No modelo h(t) = −t² + ${2*t}t + ${h}, a altura de um jato de água é medida em metros e o tempo t em segundos a partir de zero. Qual altura máxima o modelo prevê?`,t*t+h,'m',[t,2*t,h,t*t,t*t+2*h],`A parábola abre para baixo. No vértice, t = −b/(2a) = ${2*t} ÷ 2 = ${t}. Substitua na função. −${t*t} + ${2*t*t} + ${h} = ${t*t+h} m.`);
 });
 modelo(4,2,'Crescimento exponencial',i=>{
   const a=5+i,t=3+i;
   return q(`Um arquivo de fotos começa com ${a} imagens. A cada 2 horas, um processo automático duplica o total. Após quantas horas haverá ${a*2**t} imagens?`,2*t,'h',[t,2**t,t+1,4*t],`A meta dividida pelo início é ${a*2**t} ÷ ${a} = ${2**t} = 2 elevado a ${t}. São ${t} duplicações de 2 horas, ou ${2*t} horas.`);
 });
 modelo(4,2,'Equação de área',i=>{
   const x=6+i,k=3+i;
   return q(`Um jardim retangular tem comprimento ${k} m maior que a largura e área de ${x*(x+k)} m². Qual é o perímetro?`,4*x+2*k,'m',[x,x+k,2*x+k,x*(x+k)],`Se x é a largura, x(x + ${k}) = ${x*(x+k)}. A solução positiva é ${x}, pois ${x} × ${x+k} = ${x*(x+k)}. Some os quatro lados. 2 × (${x} + ${x+k}) = ${4*x+2*k} m.`);
 });
 // 06 • Estatística (50)
 modelo(5,0,'Média aritmética',i=>{
   const a=12+i*3,lista=[a+2,a-1,a+5,a-6];
   return q(`O clube de leitura do ${['bairro','colégio','condomínio','centro cultural','museu'][i]} registrou as páginas lidas em quatro encontros semanais. Qual foi a média de páginas por encontro?`,a,'',[a+2,a-1,a*4,a-2],`Some as quatro contagens, obtendo ${4*a}. Reparta o total pelos quatro encontros. A média é ${4*a} ÷ 4 = ${a}.`,[['Semana','Páginas'],...lista.map((v,j)=>[j+1,v])]);
 });
 modelo(5,0,'Mediana com número ímpar',i=>{
   const a=12+i,lista=[a+9,a-4,a+1,a,a-2];
   return q(`Os tempos em minutos de cinco atendimentos foram ${seq(lista)}. Qual foi a mediana?`,a,'min',[a+9,a-4,a+1,a-2],`Ordene os tempos. ${seq(lista.sort((a,b)=>a-b))}. Com cinco dados, o terceiro fica no centro. São ${a} minutos.`);
 });
 modelo(5,0,'Moda',i=>{
   const a=35+i;
   return q(`Uma loja anotou os números dos calçados vendidos em uma manhã. Foram ${seq([a-2,a+2,a,a+1,a,a+2,a])}. Qual foi a moda?`,a,'',[a-2,a-1,a+1,a+2],`A moda é o valor mais frequente. O número ${a} foi vendido três vezes, mais que qualquer outro.`);
 });
 modelo(5,0,'Amplitude',i=>{
   const n=22+i,k=6+i;
   return q(`Uma estação registrou temperaturas de ${seq([n+1,n,n+k,n+4,n+2])} °C em cinco leituras. Qual foi a amplitude térmica dessas leituras?`,k,'°C',[n+k,n,n+1,n+k/2],`A amplitude mede a distância entre os extremos. Subtraia a menor leitura da maior. ${n+k} − ${n} = ${k} °C.`);
 });
 modelo(5,1,'Mediana com número par',i=>{
   const n=10+i*3,lista=[n+6,n-2,n+3,n-5,n,n+8];
   return q(`Seis atletas completaram uma volta em ${seq(lista)} segundos. Qual é a mediana dos tempos?`,n+1.5,'s',[n,n+3,n+6,n+3.5],`Em ordem crescente, os tempos são ${seq(lista.sort((a,b)=>a-b))}. Faça a média dos dois centrais. (${n} + ${n+3}) ÷ 2 = ${f(n+1.5)} s.`);
 });
 modelo(5,1,'Média ponderada',i=>{
   const a=4+i,b=9-i%2;
   return q(`Uma disciplina tem duas avaliações. A primeira, de peso 2, recebeu nota ${a}. A segunda, de peso 3, recebeu nota ${b}. Qual foi a média ponderada?`,(a*2+b*3)/5,'',[a,b,(a+b)/2,(3*a+2*b)/5],`Cada nota contribui de acordo com o seu peso. Divida a soma ponderada pela soma dos pesos. (2 × ${a} + 3 × ${b}) ÷ 5 = ${f((2*a+3*b)/5)}.`);
 });
 modelo(5,1,'Média com valor desconhecido',i=>{
   const n=15+i*2;
   return q(`Um grupo quer entregar em média ${n} kits por dia durante cinco dias. Nos quatro primeiros, entregou ${seq([n-2,n+3,n-4,n-2])}. Quantos precisa entregar no quinto dia para atingir exatamente essa média?`,n+5,'',[n,5*n,4*n-5,n-5],`O total necessário é 5 × ${n} = ${5*n}. Os primeiros dias somam ${4*n-5}. Subtraia do total para achar os ${n+5} kits que faltam.`);
 });
 modelo(5,2,'Média de grupos diferentes',i=>{
   const n=12+2*i,a=5+i;
   return q(`Uma turma com ${n} estudantes leu, em média, ${a} livros por aluno. Outra, com ${n*3}, leu em média ${a+4}. Qual é a média considerando todos os estudantes juntos?`,a+3,'',[a,a+4,a+2,a+1],`Recupere os totais por turma e divida pelo número total de alunos. (${n*a} + ${n*3*(a+4)}) ÷ ${4*n} = ${a+3} livros por aluno.`);
 });
 modelo(5,2,'Mediana na tabela de frequências',i=>{
   const n=5+i;
   return q(`Na turma ${['A','B','C','D','E'][i]}, cada estudante informou quanto tempo levou para chegar à escola. Segundo a tabela, qual é o tempo mediano?`,n+6,'min',[n,n+4,n+8,n+5],`São 20 estudantes. Até ${n+4} minutos há 9 registros. Os registros 10 e 11 estão ambos em ${n+6} minutos. A média desses dois valores é ${n+6}.`,[['Tempo (min)','Estudantes'],[n,4],[n+4,5],[n+6,4],[n+8,7]]);
 });
 modelo(5,2,'Correção de um dado',i=>{
   const n=8+2*i,a=40+2*i,k=2+i;
   return q(`Uma planilha com ${n} entregas registrou tempo médio de ${a} minutos. Um tempo de 15 minutos foi digitado como ${15+n*k} minutos. Sem outros erros, qual é a média corrigida?`,a-k,'min',[a+k,a,a-n*k,a-1],`O total ficou ${n*k} minutos acima do correto. Distribua a correção pelas ${n} entregas. A média diminui ${n*k} ÷ ${n} = ${k} minutos, chegando a ${a-k}.`);
 });
 // 07 • Probabilidade e combinatória (40)
 modelo(6,0,'Casos favoráveis',i=>{
   const a=3+2*i;
   return q(`Uma caixa contém 20 peças iguais ao toque, sendo ${a} verdes e as demais amarelas. Uma peça é retirada ao acaso. Qual a probabilidade de ser verde?`,a*5,'%',[a,20,100-a*5,5,a*4],`Há ${a} peças favoráveis entre 20 igualmente possíveis. Calcule ${a} ÷ 20 × 100 = ${5*a}%.`);
 });
 modelo(6,0,'Princípio multiplicativo',i=>{
   const a=3+i,b=5+i;
   return q(`Uma cantina oferece ${a} tipos de sanduíche e ${b} de suco. Um lanche inclui um de cada. Quantos lanches diferentes podem ser montados?`,a*b,'',[a+b,a,a*a,b*b],`Cada sanduíche combina com todos os sucos. Há ${a} grupos de ${b} combinações, ou ${a*b} lanches.`);
 });
 modelo(6,1,'Evento complementar',i=>{
   const n=2+i;
   return q(`Entre 25 cartões diferentes, ${n} têm um desenho de estrela. Ao escolher um cartão ao acaso, qual é a probabilidade de ele não ter estrela?`,100-4*n,'%',[n,4*n,25-n,100-n],`Há 25 − ${n} = ${25-n} cartões sem estrela. Divida por 25 e converta para porcentagem. O resultado é ${100-4*n}%.`);
 });
 modelo(6,1,'Ordenação sem repetição',i=>{
   const a=5+i;
   return q(`Entre ${a} trabalhos distintos, um júri selecionará um primeiro, um segundo e um terceiro colocados, sem empate. Quantos resultados ordenados são possíveis?`,a*(a-1)*(a-2),'',[a**3,a*(a-1),a*(a-1)*(a-2)/6,3*a],`A ordem importa e o escolhido sai das opções seguintes. São ${a} × ${a-1} × ${a-2} = ${a*(a-1)*(a-2)} resultados.`);
 });
 modelo(6,1,'Pares sem ordem',i=>{
   const a=6+i;
   return q(`Um clube com ${a} integrantes escolherá uma dupla para apresentar um projeto. Os dois terão a mesma função. Quantas duplas diferentes existem?`,a*(a-1)/2,'',[a*(a-1),a*a,a*2,a-1],`Há ${a} × ${a-1} escolhas em sequência. Cada dupla é contada duas vezes, nas duas ordens. Divida por 2 e obtenha ${a*(a-1)/2}.`);
 });
 modelo(6,2,'Duas escolhas sem reposição',i=>{
   const a=3+i,r=a*(a-1);
   return q(`Um pacote contém 16 fichas idênticas ao toque, ${a} azuis e as outras vermelhas. Retiram-se duas ao acaso sem devolução. Qual a probabilidade de ambas serem azuis? Expresse em porcentagem e arredonde para duas casas decimais quando necessário.`,Math.round(r/240*10000)/100,'%',[a/16*100,Math.round(a*a/256*10000)/100,r,r*2],`A chance inicial é ${a}/16. Após o primeiro acerto, restam ${a-1} azuis em 15 fichas. Multiplique as frações. São ${r}/240, ou cerca de ${f(Math.round(r/240*10000)/100)}%.`);
 });
 modelo(6,2,'Pelo menos um sucesso',i=>{
   const n=2+i;
   return q(`Uma moeda equilibrada é lançada ${n} vezes de forma independente. Qual a probabilidade de aparecer cara pelo menos uma vez?`,100-100/2**n,'%',[100/2**n,50,100-50/n,100-100/2**(n+1),0],`Só falha o caso de sair coroa em todos os lançamentos. Sua chance é 1/${2**n}. Subtraia essa chance de 1 e multiplique por 100. O resultado é ${f(100-100/2**n)}%.`);
 });
 modelo(6,2,'Escolha com restrição',i=>{
   const a=4+i,b=3+i,r=a*(a-1)*b/2;
   return q(`Uma comissão terá dois representantes de uma turma com ${a} interessados e um de outra com ${b} interessados. Não há cargos distintos. Quantas comissões são possíveis?`,r,'',[a*b,2*r,a*a*b,a+b],`Na primeira turma, a ordem da dupla não importa. Há ${a} × ${a-1} ÷ 2 = ${a*(a-1)/2} duplas. Cada uma combina com ${b} pessoas da outra turma, totalizando ${r} comissões.`);
 });
 // 08 • Matemática financeira (40)
 modelo(7,0,'Preço a prazo',i=>{
   const a=35+5*i,n=4+i,p=15+i;
   return q(`Um aparelho custa uma entrada de ${moeda(p)} mais ${n} parcelas de ${moeda(a)}. Qual é o valor total pago?`,p+n*a,'$',[n*a,p+a,n*(a+p),n+a+p],`As parcelas somam ${n} × ${a} = ${n*a} reais. Acrescente a entrada uma única vez. O total é ${moeda(n*a+p)}.`);
 });
 modelo(7,0,'Saldo',i=>{
   const a=300+50*i,b=85+5*i,c=62+3*i;
   return q(`Um projeto recebeu ${moeda(a)}. Pagou ${moeda(b)} em material e ${moeda(c)} em transporte. Qual foi o saldo?`,a-b-c,'$',[a-b,a-c,b+c,a+b-c],`Os dois gastos juntos somam ${moeda(b+c)}. Subtraia essa quantia do que entrou. ${a} − ${b+c} = ${moeda(a-b-c)}.`);
 });
 modelo(7,1,'Juros simples',i=>{
   const c=500+100*i,p=i+2,t=3+i,j=c*p*t/100;
   return q(`Um exercício simula juros simples de ${p}% ao mês sobre ${moeda(c)}, por ${t} meses. Qual o valor apenas dos juros?`,j,'$',[c+j,c*p/100,c-j,j*2],`Nos juros simples a base é constante. Um mês rende ${moeda(c*p/100)}. Multiplique por ${t} para obter ${moeda(j)} de juros.`);
 });
 modelo(7,1,'Lucro sobre o custo',i=>{
   const c=40+10*i,p=20+5*i;
   return q(`Produzir uma peça custa ${moeda(c)}. Para ter lucro de ${p}% sobre esse custo, por quanto o artesão precisa vendê-la, sem outros gastos?`,c*(1+p/100),'$',[c*p/100,c*(1-p/100),c+p,c],`O lucro é ${p}% de ${moeda(c)}, ou ${moeda(c*p/100)}. Some-o ao custo e chegue ao preço de ${moeda(c*(1+p/100))}.`);
 });
 modelo(7,1,'Acréscimo no parcelamento',i=>{
   const c=200+100*i,p=10+5*i,n=5,v=c*(100+p)/500;
   return q(`Um móvel custa ${moeda(c)} à vista ou ${n} parcelas de ${moeda(v)}, sem entrada. Qual é o acréscimo percentual do total parcelado sobre o valor à vista?`,p,'%',[p/2,p*2,100-p,5],`As parcelas somam ${moeda(n*v)}. O acréscimo de ${moeda(n*v-c)} é comparado com ${moeda(c)}. Divida a diferença pelo preço à vista e multiplique por 100. São ${p}%.`);
 });
 modelo(7,2,'Juros compostos',i=>{
   const c=500+100*i,p=3+i,r=c*(1+p/100)**2;
   return q(`Uma simulação escolar parte de ${moeda(c)} com juros compostos de ${p}% ao mês. Sem taxas ou movimentações, qual o montante após dois meses?`,r,'$',[c*(1+2*p/100),c*(1+p/100),r-c,c*(1-p/100)**2],`No segundo mês os juros incidem sobre o novo saldo. Por isso, aplique o fator ${f(1+p/100)} duas vezes sobre ${moeda(c)}. O saldo final é ${moeda(r)}.`);
 });
 modelo(7,2,'Ponto de equilíbrio',i=>{
   const a=10+i,b=15+2*i,n=21+i,c=n*(b-a)-2;
   return q(`Uma feira tem custo fixo de ${moeda(c)} e cada peça custa ${moeda(a)} para produzir. Cada peça produzida é vendida por ${moeda(b)}. Qual o menor número de vendas que cobre todos os custos?`,n,'',[n-1,n+1,Math.ceil(c/b),Math.ceil(c/a)],`Cada venda cobre ${moeda(b-a)} dos custos fixos. Com ${n-1} peças seriam ${moeda((n-1)*(b-a))}, ainda abaixo do custo fixo. Divida ${c} por ${b-a} e arredonde para cima. São ${n} peças.`);
 });
 modelo(7,2,'Preço antes de taxas',i=>{
   const a=100+20*i,p=10+5*i,t=5+i,r=a*(1-p/100)-t;
   return q(`De cada venda, uma plataforma desconta ${p}% do preço anunciado e mais ${moeda(t)} fixos. Para receber exatamente ${moeda(r)} líquidos, qual deve ser o preço anunciado?`,a,'$',[r+t,r*(1+p/100)+t,r+t+p,a+t],`Desfaça as operações de trás para a frente. Some a taxa fixa ao valor líquido, obtendo ${moeda(r+t)}. Esse valor representa ${100-p}% do preço. Divida por ${f(1-p/100)} e obtenha ${moeda(a)}.`);
 });

 // 09 • Unidades de medida e escalas (40)
 modelo(8,0,'Quilômetros para metros',i=>{
   const n=1.25+0.5*i;
   return q(`O percurso de uma caminhada tem ${f(n)} km. Qual é a extensão em metros?`,n*1000,'m',[n*10,n*100,n*10000,n],`Cada quilômetro contém mil metros. Multiplique ${f(n)} por 1.000 para obter ${f(n*1000)} m.`);
 });
 modelo(8,0,'Horas e minutos',i=>{
   const h=2+i,n=15+i*5;
   return q(`Uma oficina durou ${h} h e ${n} min. Qual foi a duração total em minutos?`,h*60+n,'min',[h*100+n,h*60,h+n,h*60-n],`Cada hora corresponde a 60 minutos. Converta as horas e depois some o restante. ${h} × 60 + ${n} = ${h*60+n} min.`);
 });
 modelo(8,0,'Litros para mililitros',i=>{
   const v=3+i,d=250;
   return q(`Uma jarra inteira com ${v} L de suco será repartida em copos de ${d} mL. Quantos copos completos podem ser enchidos?`,4*v,'',[v*2,v*10,v*1000,4*v+1],`Converta os litros para ${f(v*1000)} mL. Depois divida esse volume pela capacidade de um copo. ${f(v*1000)} ÷ 250 = ${4*v}.`);
 });
 modelo(8,1,'Escala de mapa',i=>{
   const n=2+i,d=3+i;
   return q(`Em um mapa na escala 1 para ${f(100000*n)}, dois pontos estão a ${d} cm de distância. Qual é a distância real em linha reta, em quilômetros?`,n*d,'km',[n*d*10,n*d/10,n+d,n*d*100],`Cada centímetro representa ${f(n*100000)} cm, ou ${n} km. Multiplique por ${d}. A distância é ${n*d} km.`);
 });
 modelo(8,1,'Conversão de velocidade',i=>{
   const v=10+5*i;
   return q(`O painel de um veículo marca ${f(3.6*v)} km/h. Qual é essa velocidade em metros por segundo?`,v,'m/s',[v*3.6,v*10,v*2,v/2],`Multiplique por 1.000 e divida por 3.600 para trocar quilômetros por metros e horas por segundos. Isso equivale a dividir ${f(3.6*v)} por 3,6. São ${v} m/s.`);
 });
 modelo(8,1,'Área em unidades diferentes',i=>{
   const n=2.5+i;
   return q(`Uma placa ocupa ${f(n)} m². Para preencher uma ficha de produção, é preciso informar a área em centímetros quadrados. Que valor deve ser registrado?`,n*10000,'cm²',[n*100,n*1000,n*10,n*100000],`Um quadrado de 1 m de lado tem 100 cm por 100 cm. Cada metro quadrado vale 10.000 cm². Logo, a placa ocupa ${f(n*10000)} cm².`);
 });
 modelo(8,2,'Escala de área',i=>{
   const k=2+i,a=3+i,b=5+i;
   return q(`A planta de um salão retangular tem escala 1 para ${100*k}. As medidas no papel são ${a} cm e ${b} cm. Qual a área real do salão?`,a*b*k*k,'m²',[a*b*k,a*b,2*k*(a+b),a*b*k*k*10],`Cada centímetro no papel equivale a ${k} m reais. Converta os dois lados antes de multiplicar. ${a*k} × ${b*k} = ${a*b*k*k} m².`);
 });
 modelo(8,2,'Vazão com unidades distintas',i=>{
   const n=4+i,d=12+3*i;
   return q(`Uma bomba transfere ${d} litros por minuto. Quantos minutos são necessários para transferir ${f(d*n/100)} m³ de água, sem perdas?`,10*n,'min',[n,100*n,d,n*60],`Converta o volume para litros multiplicando por 1.000. Divida ${f(d*n*10)} litros pela vazão de ${d} litros por minuto. São ${10*n} minutos.`);
 });

 // 10 • Lógica matemática (30)
 modelo(9,0,'Sequência com regra dada',i=>{
   const a=3+i,d=4+i;
   return q(`Um painel exibe ${seq([a,a+d,a+2*d,a+3*d])}. O programa sempre acrescenta o mesmo número. Qual será o próximo valor?`,a+4*d,'',[a+3*d+1,a+5*d,2*(a+3*d),a+3*d],`A diferença é sempre ${d}. Some ${d} ao último valor, ${a+3*d}, para obter ${a+4*d}.`);
 });
 modelo(9,0,'Agrupamento com sobra',i=>{
   const a=4+i,n=5+i,r=2+i;
   return q(`Há ${a*n+r} estudantes para uma atividade em grupos de exatamente ${a}. Depois de formar o máximo de grupos completos, quantos ficam sem grupo?`,r,'',[n,a,a-r,a*n,1,0],`Os ${n} grupos completos reúnem ${n} × ${a} = ${a*n} estudantes. Subtraia esse total de ${a*n+r}. O resto é ${r}.`);
 });
 modelo(9,1,'Interseção de conjuntos',i=>{
   const a=25+i,b=18+2*i,c=7+i;
   return q(`Entre os visitantes de um centro cultural, ${a} foram à mostra de arte e ${b} à de fotografia. Desses visitantes, ${c} estiveram nas duas mostras. Quantas pessoas diferentes viram pelo menos uma?`,a+b-c,'',[a+b,a+b-2*c,a+b+c,a],`Ao somar ${a} + ${b}, as ${c} pessoas que viram ambas são contadas duas vezes. Desconte uma ocorrência de cada. Restam ${a+b-c} pessoas.`);
 });
 modelo(9,1,'Coincidência de ciclos',i=>{
   const n=2+i,a=2*n,b=3*n;
   return q(`Duas luzes acendem juntas agora. Uma pisca a cada ${a} segundos e a outra a cada ${b} segundos. Em quantos segundos voltarão a piscar juntas pela primeira vez?`,6*n,'s',[a*b,a+b,b-a,12*n],`Procure o menor múltiplo comum positivo. O terceiro múltiplo de ${a} coincide com o segundo de ${b}. A primeira coincidência ocorre em ${6*n} segundos.`);
 });
 modelo(9,2,'Garantia pelo pior caso',i=>{
   const n=3+i,k=3+i%3;
   return q(`Uma gaveta contém 10 meias de cada uma de ${n} cores. Sem olhar, qual é o menor número de meias que é preciso retirar para garantir pelo menos ${k} de uma mesma cor?`,n*(k-1)+1,'',[k,n*k,n*(k-1),n+1],`No pior caso, saem ${k-1} de cada uma das ${n} cores, somando ${n*(k-1)}. A próxima necessariamente completa ${k} de alguma cor. A garantia é de ${n*(k-1)+1} retiradas.`);
 });
 modelo(9,2,'Posição em um ciclo',i=>{
   const n=6+i,k=7+i,r=i+2;
   return q(`Um painel acende uma lâmpada por vez, da 1 até a ${n}, e reinicia na 1. Se o primeiro acendimento é o da lâmpada 1, qual o número da lâmpada no ${n*k+r}º acendimento?`,r,'',[1,r+1,n,r-1,2,3,4,5],`Separe os ciclos completos. ${n*k+r} = ${n} × ${k} + ${r}. Depois de ${k} ciclos, avance ${r} posições no seguinte. A lâmpada é a de número ${r}.`);
 });
 return itens;
})();
