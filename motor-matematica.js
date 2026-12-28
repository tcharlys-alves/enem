'use strict';
// As cotas iniciais são uma adaptação pedagógica, não frequências oficiais.
// Ordem dos assuntos em banco-matematica.js. Total de 45 questões.
const baseMat = [7,4,5,5,6,6,5,2,3,2];
const porTema = assuntosMat.map((_,i)=>bancoMat.filter(q=>q.assunto===i));
const limitesMat = porTema.map(lista=>new Set(lista.map(q=>q.grupo)).size);
const causasMat = ['Interpretação','Conta','Fórmula','Raciocínio'];
const dicasErroMat = [
 'Reescreva a pergunta em uma frase e destaque a unidade pedida. Depois separe os dados que realmente entram na conta.',
 'Faça uma estimativa antes de calcular. No final, confira o resultado com a operação inversa.',
 'Escreva o que cada letra representa e confira se o resultado sai na unidade pedida.',
 'Divida o problema em etapas. Explique o que a primeira conta descobre antes de fazer a próxima.'
];
const padraoMat=()=>({pesos:assuntosMat.map(()=>1),historico:[],sessao:null});
estado.mat={...padraoMat(),...estado.mat};
const registrosMat=()=>[
  ...estado.mat.historico.filter(r=>r.tipo!=='operacoes'),
  ...estado.simulados.filter(s=>s.modo==='mat')
].sort((a,b)=>b.data-a.data);
const ehAcertoMat=q=>q.resposta===q.correta;
const respondidaMat=q=>q.resposta!=null;
const nomeTreinoMat=r=>r.tipo==='avaliar'?'Avaliação de Matemática':r.tipo==='operacoes'?'Qual operação usar?':assuntosMat[r.assunto];
function dadosMat(){
  // Só resultados encerrados entram nas métricas. Em branco vale zero no simulado.
  const grupos=assuntosMat.map(()=>[]);
  for(const r of registrosMat()){
    for(let j=r.itens.length-1;j>=0;j--){
      const item=r.itens[j],grupo=grupos[bancoMat[item.id].assunto];
      if(grupo.length<10)grupo.push(item);
    }
    if(grupos.every(g=>g.length===10))break;
  }
  return grupos.map((grupo,i)=>{
    const n=grupo.length,certos=grupo.filter(ehAcertoMat).length;
    const taxa=n?Math.round(100*certos/n):null;
    // Duas observações neutras suavizam o efeito de uma única resposta.
    const erro=(n-certos+1)/(n+2);
    const ajuste=estado.mat.pesos[i]||1;
    const peso=baseMat[i]*(0.4+1.2*erro)*ajuste;
    const nivel=taxa===null?0:taxa<50?0:taxa>=80&&n>=2?2:1;
    return {i,n,certos,taxa,peso,nivel,ajuste};
  });
}
// Método de maiores médias. Garante variedade, cotas exatas e um modelo por questão.
function cotasMat(dados=dadosMat()){
  const vagas=assuntosMat.map(()=>1);
  for(let n=vagas.length;n<45;n++){
    let indice=-1,maior=-1;
    for(const d of dados){
      if(vagas[d.i]>=limitesMat[d.i])continue;
      const media=d.peso/(vagas[d.i]+0.5);
      if(media>maior){maior=media;indice=d.i}
    }
    vagas[indice]++;
  }
  return vagas;
}
function prioridadesMat(dados=dadosMat()){
  return dados.slice().sort((a,b)=>b.peso-a.peso||a.i-b.i);
}
function memoriaMat(){
  const registros=registrosMat(),reservados=new Set(),vistos=new Set(),ultimos=new Set();
  const recentes=registros.filter(r=>r.modo==='mat').slice(0,2);
  recentes.forEach(r=>r.itens.forEach(x=>reservados.add(x.id)));
  const sessao=estado.mat.sessao;
  if(sessao&&sessao.tipo!=='operacoes')sessao.itens.forEach(x=>reservados.add(x.id));
  if(estado.simulado?.modo==='mat')estado.simulado.itens.forEach(x=>reservados.add(x.id));
  registros.forEach((r,k)=>r.itens.forEach(x=>{
    vistos.add(x.id);
    if(k<3)ultimos.add(x.id);
  }));
  const modelos=new Set((recentes[0]?.itens||[]).map(q=>bancoMat[q.id].grupo));
  return {reservados,vistos,ultimos,modelos};
}
function sortearMat(assunto,nivel,usados,memoria,exato=false){
  const candidatos=porTema[assunto].filter(q=>!usados.has(q.grupo)&&(!exato||q.nivel===nivel));
  // Math.random desempata e varia a seleção. Nenhuma prova repete um modelo.
  // Há 5 versões por modelo e são reservadas as duas últimas provas completas.
  let melhor,menor=Infinity;
  for(const q of candidatos){
    const custo=50*Number(memoria.reservados.has(q.id))+
      12*Number(memoria.ultimos.has(q.id))+
      1.75*Number(memoria.vistos.has(q.id))+
      2.1*Number(memoria.modelos.has(q.grupo))+
      1.8*Math.abs(q.nivel-nivel)+Math.random()*1.25;
    if(custo<menor){menor=custo;melhor=q}
  }
  usados.add(melhor.grupo);
  const ordem=mistura([0,1,2,3,4]);
  return {id:melhor.id,area:0,ordem,correta:letras[ordem.indexOf(0)],resposta:null,marcada:false};
}
function modeloMat(){
  const dados=dadosMat(),vagas=cotasMat(dados);
  const memoria=memoriaMat(),usados=new Set(),itens=[];
  for(const d of dados){
    for(let j=0;j<vagas[d.i];j++){
      let nivel=d.nivel;
      if(!d.n)nivel=[0,1,0,1,2][j%5];
      else if(j%4===2)nivel=d.nivel===2?1:d.nivel+1;
      itens.push(sortearMat(d.i,nivel,usados,memoria));
    }
  }
  return {modo:'mat',itens:mistura(itens),pos:0,tempo:0};
}
function resumoPorTemaMat(itens){
  return gruposPorAssuntoMat(itens).map(({i,grupo})=>({
    i,certos:grupo.filter(ehAcertoMat).length,total:grupo.length
  }));
}
function gruposPorAssuntoMat(itens){
  return assuntosMat.map((_,i)=>({i,grupo:itens.filter(q=>bancoMat[q.id].assunto===i)})).filter(d=>d.grupo.length);
}
// O treino de raciocínio avalia a escolha da primeira conta e a justificativa.
const operacoesMat=['Somar','Subtrair','Multiplicar','Dividir'];
const motivosMat=[
 'Juntar quantidades diferentes para encontrar o total.',
 'Retirar uma parte ou descobrir a diferença entre dois valores.',
 'Repetir a mesma quantidade em grupos iguais.',
 'Repartir em partes iguais ou descobrir quantos grupos cabem.'
];
const situacoesMat=[
 [0,'A biblioteca recebeu 28 livros de manhã e 17 à tarde. Quantos livros chegaram nesse dia?','Junte as duas entregas. 28 + 17 = 45 livros.'],
 [1,'Uma trilha tem 12 km. Você já percorreu 7 km. Quantos ainda faltam?','Retire o trecho percorrido do total. 12 − 7 = 5 km.'],
 [2,'Cada uma das 8 mesas tem 6 lugares. Quantas pessoas podem se sentar ao todo?','São 8 grupos de 6 lugares. 8 × 6 = 48 lugares.'],
 [3,'Uma turma distribuiu 72 lápis igualmente entre 9 grupos. Quantos recebeu cada grupo?','O total é conhecido. Reparta-o em 9 partes. 72 ÷ 9 = 8 lápis por grupo.'],
 [0,'Uma pessoa pedalou 6 km até o parque, deu uma volta de 4 km e voltou 6 km para casa. Quantos quilômetros pedalou?','Junte todos os trechos. 6 + 4 + 6 = 16 km.'],
 [1,'Uma sala de cinema tem 150 lugares, dos quais 93 estão ocupados. Quantos estão livres?','Subtraia os ocupados do total. 150 − 93 = 57 lugares.'],
 [2,'Oito caixas têm 15 mudas cada. Antes de separar 20 para doação, é preciso descobrir quantas mudas chegaram. Qual é esse total?','Cada caixa repete a quantidade 15. Multiplique 8 × 15 = 120 mudas. A doação vem depois.'],
 [3,'Uma fita de 96 cm será cortada em pedaços de 12 cm, sem perdas. Quantos pedaços serão obtidos?','Conte quantas vezes 12 cabe em 96. 96 ÷ 12 = 8 pedaços.'],
 [0,'Uma equipe recebeu R$ 120 da feira e R$ 80 de doações. Vai dividir a arrecadação igualmente entre 5 oficinas. Primeiro, quanto foi arrecadado?','As duas fontes compõem o total. 120 + 80 = 200 reais. Só depois divida 200 por 5.'],
 [1,'Um grupo arrecadou R$ 390 e gastou R$ 90 com materiais. Antes de dividir o restante entre 6 projetos, que saldo ficou disponível?','O gasto saiu do total. 390 − 90 = 300 reais. Dividindo por 6, cada projeto recebe R$ 50.'],
 [2,'Uma gráfica cobra R$ 3 por folha e mais R$ 8 pela entrega. Para imprimir 18 folhas, como calcular primeiro só o custo das folhas?','Repita o preço de uma folha 18 vezes. 18 × 3 = 54 reais. Com entrega, o total é R$ 62.'],
 [3,'Cinco cadernos iguais custam R$ 45. Para calcular o preço de oito, qual operação revela primeiro o preço de um?','Distribua os R$ 45 pelos 5 cadernos. 45 ÷ 5 = 9 reais por caderno. Depois faça 8 × 9 = 72 reais.'],
 [0,'Uma escola guardou 35 kg de papel em abril e mais 49 kg em maio. Quantos quilos reuniu nesses dois meses?','Junte os pesos dos meses. 35 + 49 = 84 kg.'],
 [1,'A equipe azul marcou 73 pontos e a verde, 59. Qual foi a vantagem da azul?','A vantagem é a diferença. 73 − 59 = 14 pontos.'],
 [2,'Um ciclista mantém 15 km por hora durante 4 horas. Quantos quilômetros percorre?','O percurso de uma hora se repete 4 vezes. 15 × 4 = 60 km.'],
 [3,'Um ônibus leva 40 passageiros. Para transportar exatamente 240 pessoas em viagens lotadas, quantas viagens são necessárias?','A capacidade de uma viagem está dada. 240 ÷ 40 = 6 viagens.'],
 [0,'Um aplicativo registrou 3.200 passos pela manhã e 2.700 à noite. Qual foi o total desses dois períodos?','Junte as contagens. 3.200 + 2.700 = 5.900 passos.'],
 [1,'Uma mochila custava R$ 160 e passou a custar R$ 128. Quanto o preço caiu em reais?','Compare o preço anterior com o atual. 160 − 128 = 32 reais.'],
 [2,'Um piso tem 9 fileiras de 12 ladrilhos. Quantos ladrilhos foram usados?','Há 9 grupos iguais. 9 × 12 = 108 ladrilhos.'],
 [3,'Uma ciclista percorreu 54 km em 3 horas. Qual foi a distância média por hora?','Divida a distância pelo número de horas. 54 ÷ 3 = 18 km por hora.']
];
function iniciarTreinoMat(tipo,assunto){
  const r={tipo,assunto,itens:[],pos:0};
  if(tipo==='operacoes'){
    const anterior=estado.mat.historico.find(t=>t.tipo==='operacoes');
    const livres=mistura(situacoesMat.map((_,i)=>i).filter(i=>!anterior?.itens.some(q=>q.id===i)));
    const ids=operacoesMat.map((_,i)=>livres.find(id=>situacoesMat[id][0]===i));
    ids.push(livres.find(id=>!ids.includes(id)));
    r.itens=mistura(ids).map(id=>({id,ordem:mistura([0,1,2,3]),razoes:mistura([0,1,2,3]),op:null,porque:null,resposta:null,correta:true}));
  }else{
    if(tipo==='avaliar')r.temas=mistura(assuntosMat.map((_,i)=>i));
    adicionarMat(r);
  }
  estado.mat.sessao=r;salvar();
}
function adicionarMat(r){
  const j=r.itens.length,avaliar=r.tipo==='avaliar';
  const assunto=avaliar?r.temas[j%10]:r.assunto;
  const anterior=avaliar?r.itens[j-10]:r.itens.at(-1);
  let nivel=avaliar?1:dadosMat()[assunto].nivel;
  if(anterior){
    nivel=Math.max(0,Math.min(2,bancoMat[anterior.id].nivel+(ehAcertoMat(anterior)?1:-1)));
  }
  const grupos=new Set(r.itens.map(q=>bancoMat[q.id].grupo));
  // Na avaliação há uma questão intermediária e depois uma básica ou avançada em cada tema.
  r.itens.push(sortearMat(assunto,nivel,grupos,memoriaMat(),avaliar));
}
function tamanhoMat(r){return r.tipo==='avaliar'?20:5}
function proximaMat(){
  const r=estado.mat.sessao;
  if(!r||!respondidaMat(r.itens[r.pos]))return null;
  if(r.pos+1===tamanhoMat(r)){
    r.data=Date.now();
    estado.mat.historico.unshift(r);
    estado.mat.sessao=null;
    salvar();return r;
  }
  r.pos++;
  if(r.tipo!=='operacoes')adicionarMat(r);
  salvar();return null;
}
