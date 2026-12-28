'use strict';
// O idioma é escolhido por sessão. Resultados em outro idioma conservam seus IDs.
estado.ling = {idioma:9,pesos:temasLing.map(()=>1),historico:[],sessao:null,...estado.ling};
const itensLing = temasLing.map((_,i)=>Object.values(bancoLing).filter(b=>b.tema===i));
const temasAtivosLing = (idioma=estado.ling.idioma)=>[0,1,2,3,4,5,6,7,8,idioma];
const acertoLing = item=>item.resposta===item.correta;
const temaLing = item=>bancoLing[item.id].tema;
const registrosLing = ()=>[...estado.ling.historico,...estado.simulados.filter(s=>s.modo==='ling')]
  .sort((a,b)=>b.data-a.data);
const causasLing = ['Comando','Vocabulário','Interpretação','Distração'];
const conselhosLing = [
 'Releia a pergunta. Ela pede uma informação, uma finalidade ou um efeito de sentido?',
 'Troque a expressão por outra no contexto. Confira se o restante da frase continua coerente.',
 'Procure uma pista para sustentar sua resposta. Elimine alternativas que acrescentam informações sem apoio no texto.',
 'Antes de confirmar, procure negações e palavras como “sempre”, “somente” ou “pode”.'
];
// A última tentativa de cada item define se ele ainda precisa de revisão.
function pendentesLing(){
 const ids=new Set(), pendentes=[];
 for(const r of registrosLing())for(const q of r.itens){
   if(ids.has(q.id))continue;
   ids.add(q.id);
   if(!acertoLing(q)&&(temaLing(q)<9||temaLing(q)===estado.ling.idioma))pendentes.push(q.id);
 }
 return pendentes;
}
function dadosLing(){
 const grupos=temasLing.map(()=>[]);
 for(const r of registrosLing()){
   for(let j=r.itens.length-1;j>=0;j--){
     const q=r.itens[j],grupo=grupos[temaLing(q)];
     if(grupo.length<10)grupo.push(q);
   }
 }
 // Pesos didáticos ajustáveis. Os acertos reduzidos aumentam a frequência do tema.
 const base=[7,4,5,4,3,5,5,3,4,5,5];
 return grupos.map((g,i)=>{
   const n=g.length,certos=g.filter(acertoLing).length;
   const taxa=n?Math.round(100*certos/n):null,ajuste=estado.ling.pesos[i];
   const nivel=!n?1:taxa<50?0:taxa>=80&&n>=2?2:1;
   const peso=base[i]*ajuste*(0.4+1.2*(1+n-certos)/(2+n));
   return {i,n,certos,taxa,nivel,peso,ajuste};
 });
}
function prioridadesLing(dados=dadosLing()){
 const urgencia=d=>d.ajuste*(d.n?(1+d.n-d.certos)/(d.n+2):.38);
 return temasAtivosLing().map(i=>dados[i]).sort((a,b)=>urgencia(b)-urgencia(a)||b.peso-a.peso);
}
function memoriaLing(){
 const registros=registrosLing(),ultimas=new Set(),vistos=new Set(),recentes=new Set();
 registros.filter(r=>r.modo==='ling').slice(0,2).forEach(r=>r.itens.forEach(q=>ultimas.add(q.id)));
 registros.forEach((r,i)=>r.itens.forEach(q=>{vistos.add(q.id);if(i<3)recentes.add(q.id)}));
 const abertos=[estado.ling.sessao,estado.simulado?.modo==='ling'?estado.simulado:null];
 const ativos=new Set(abertos.flatMap(r=>r?r.itens.map(q=>q.id):[]));
 return {ultimas,vistos,recentes,ativos};
}
function cotasLing(dados=dadosLing(),mem=memoriaLing()){
 // Reserva as cinco primeiras posições ao idioma. Os 40 lugares restantes
 // respeitam o estoque de cada assunto fora dos dois simulados anteriores.
 const vagas=temasLing.map((_,i)=>i<9?1:Number(i===estado.ling.idioma)*5);
 const limites=itensLing.map(lista=>lista.filter(q=>!mem.ultimas.has(q.id)).length);
 // A cota usual máxima de 7 pode subir apenas se os outros temas se esgotarem.
 // As duas últimas provas deixam pelo menos uma questão livre por tema.
 const anterior=estado.simulados.find(s=>s.modo==='ling');
 for(let i=0;i<9;i++){
   const ocupadas=anterior?.itens.filter(q=>temaLing(q)===i).length||0;
   limites[i]=Math.min(13,14-ocupadas,limites[i]);
 }
 if(limites.slice(0,9).reduce((s,v)=>s+Math.min(7,v),0)>=40)limites.forEach((v,i)=>limites[i]=Math.min(v,7));
 for(let j=9;j<40;j++){
   let melhor=-1,indice=-1;
   for(let i=0;i<9;i++){
     if(vagas[i]>=limites[i])continue;
     const valor=dados[i].peso/(vagas[i]+.5);
     if(valor>melhor){melhor=valor;indice=i}
   }
   vagas[indice]++;
 }
 return vagas;
}
function itemLing(id){
 const ordem=mistura([0,1,2,3,4]);
 return {id,area:1,ordem,correta:letras[ordem.indexOf(0)],resposta:null,marcada:false};
}
function sortearLing(i,nivel,usados,mem,tipo){
 const prova=tipo==='prova',avaliacao=tipo==='avaliar';
 let menor=Infinity,escolha;
 for(const q of itensLing[i]){
   if(usados.has(q.id)||(prova&&mem.ultimas.has(q.id))||(avaliacao&&q.nivel!==nivel))continue;
   const custo=Number(mem.ativos.has(q.id))*50 + Number(mem.recentes.has(q.id))*3
    +Number(mem.vistos.has(q.id))*1.9 + Math.abs(q.nivel-nivel)*1.55 + Math.random()*1.4;
   if(custo<menor){menor=custo;escolha=q}
 }
 usados.add(escolha.id);
 return itemLing(escolha.id);
}
function modeloLing(){
 const dados=dadosLing(),mem=memoriaLing(),vagas=cotasLing(dados,mem),usados=new Set();
 const idioma=estado.ling.idioma;
 const bloco=i=>Array.from({length:vagas[i]},(_,j)=>{
   const grau=dados[i].nivel;
   const alvo=dados[i].n?(j%4===3?(grau===2?1:grau+1):grau):[1,0,1,2,0,1,2][j];
   return sortearLing(i,alvo,usados,mem,'prova');
 });
 const itens=[...mistura(bloco(idioma)),...mistura(temasAtivosLing().slice(0,9).flatMap(bloco))];
 return {modo:'ling',itens,idioma,pos:0,tempo:0};
}
function nomeLing(r){
 if(r.modo==='ling')return 'Simulado de Linguagens · '+temasLing[r.idioma];
 if(r.tipo==='avaliar')return 'Avaliação · '+temasLing[r.idioma];
 if(r.tipo==='rever')return 'Revisão de erros';
 return temasLing[r.tema];
}
function adicionarLing(r){
 const n=r.itens.length,avaliar=r.tipo==='avaliar';
 const i=avaliar?r.temas[n%10]:r.tema, anterior=avaliar?r.itens[n-10]:r.itens.at(-1);
 const alvo=anterior?Math.min(2,Math.max(0,bancoLing[anterior.id].nivel+(acertoLing(anterior)?1:-1))):avaliar?1:dadosLing()[i].nivel;
 r.itens.push(sortearLing(i,alvo,new Set(r.itens.map(q=>q.id)),memoriaLing(),r.tipo));
}
function iniciarLing(tipo,tema){
 const r={tipo,tema,idioma:estado.ling.idioma,pos:0,itens:[],total:tipo==='avaliar'?20:5};
 if(tipo==='rever'){
   r.itens=mistura(pendentesLing()).slice(0,5).map(itemLing);
   r.total=r.itens.length;
   if(!r.total)return false;
 }else{
   if(tipo==='avaliar')r.temas=mistura(temasAtivosLing());
   adicionarLing(r);
 }
 estado.ling.sessao=r;salvar();return true;
}
function avancarLing(){
 const r=estado.ling.sessao;
 if(!r||!r.itens[r.pos].resposta)return null;
 if(r.pos+1===r.total){
   r.data=Date.now();estado.ling.historico.unshift(r);
   estado.ling.sessao=null;salvar();return r;
 }
 r.pos++;
 if(r.tipo!=='rever')adicionarLing(r);
 salvar();return null;
}
