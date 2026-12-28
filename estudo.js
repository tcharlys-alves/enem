'use strict';
const $ = s=>document.querySelector(s);
const chave = 'ritmo-enem-v1.0';
const nomesDias = ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const hoje = ()=>new Date(new Date().setHours(12,0,0,0));
const mover = (d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);
const diaDaSemana = d=>(d.getDay()+6)%7;
const inicioSemana = d=>mover(d,-diaDaSemana(d));
const iso = d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const data = (d,opts={day:'numeric',month:'long'})=>d.toLocaleDateString('pt-BR',opts);
const cap = str=>str[0].toUpperCase()+str.slice(1);
const formato = x=>Number(x.toFixed(1)).toLocaleString('pt-BR');
const pontos = x=>Number(x.toFixed(2)).toLocaleString('pt-BR');
const esc = str=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
// Cada navegador começa com um perfil em branco e metas editáveis.
const padrao = () => ({
  nome: 'Estudante',
  meta: 800,
  alvo: 85,
  tempo: 90,
  dias: [0, 1, 2, 3, 4, 5, 6],
  origem: iso(hoje()),
  concluidas: {},
  historico: [],
  provas: {},
  redacoes: {},
  teste: null,
  boletim: null,
  praticas: {}
});

function carregar(){
 try{return {simulados:[],simulado:null,...padrao(),...JSON.parse(localStorage.getItem(chave)||'{}')}}
 catch{ $('#memory').hidden=false; return {simulados:[],simulado:null,...padrao()} }
}
let estado=carregar();
function salvar(){
 try{localStorage.setItem(chave,JSON.stringify(estado))}
 catch{$('#memory').hidden=false}
}
const listas = ()=>[...estado.simulados,...estado.historico,...Object.values(estado.provas)].sort((a,b)=>b.data-a.data);
const nivel = p=>p==null?'A avaliar':p<40?'Inicial':p<60?'Básico':p<75?'Intermediário':p<90?'Avançado':'Excelente';
function total(notas){
 const acertos=notas.reduce((n,a)=>n+a.certos,0), soma=notas.reduce((n,a)=>n+a.total,0);
 return {certos:acertos,total:soma,p:soma?100*acertos/soma:null};
}
// Usamos o registro completo mais recente para medir a distância até a meta.
// Os erros por tópico do diagnóstico orientam o conteúdo dentro de cada área.
function resumo(registro=listas()[0]){
 const notas=registro?.notas||[];
 const geral=total(notas);
 const faltam=geral.total?Math.max(0,Math.ceil(estado.alvo*geral.total/100)-geral.certos):null;
 const ordem=[0,1,2,3].filter(a=>!notas.length||notas[a].total>0).sort((a,b)=>notas.length?notas[a].certos/notas[a].total-notas[b].certos/notas[b].total:0);
 return {...geral,notas,ordem,faltam,registro};
}
function mistura(opcoes){
 const itens=opcoes.slice();
 for(let i=itens.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [itens[i],itens[j]]=[itens[j],itens[i]];
 }
 return itens;
}
const itemTeste=id=>({id,ordem:mistura([0,1,2,3,4]),resposta:null});
// O aluno resolve quatro tópicos em cada área. Ajuste de um nível por resposta.
function seguinte(teste){
 let pos=teste.itens.length, a=pos%4;
 const anteriores=teste.itens.filter(x=>banco[x.id].area===a);
 const ultima=anteriores.at(-1);
 const rodada=estado.historico.length;
 const t=4*a+(anteriores.length+rodada)%4;
 let grau=rodada===0?0:1;
 if(ultima) grau=Math.min(2,Math.max(0,banco[ultima.id].nivel+(ultima.resposta===0?1:-1)));
 else if(rodada && estado.historico[0].notas[a].certos===4) grau=2;
 return itemTeste(t*3+grau);
}
function novoTeste(){
 const teste={itens:[],pos:0};
 teste.itens.push(seguinte(teste));estado.teste=teste;salvar();
}
function avancar(){
 const t=estado.teste;
 if(t.itens[t.pos].resposta==null)return;
 if(t.pos===15){
  const notas=areas.slice(0,4).map((_,a)=>({certos:t.itens.filter(i=>banco[i.id].area===a&&i.resposta===0).length,total:4}));
  estado.historico.unshift({data:Date.now(),notas,itens:t.itens});
  estado.teste=null;
 }else{
  if(t.pos===t.itens.length-1)t.itens.push(seguinte(t));
  t.pos++;
 }
 salvar();
}
const blocoId=(d,i)=>iso(d)+'_'+i;
function plano(d){
 if(!estado.dias.includes(diaDaSemana(d)))return [];
 const deslocamento=Math.round((d-new Date(estado.origem+'T12:00:00'))/86400000);
 const k=((deslocamento%60)+60)%60;
 const {notas,ordem}=resumo();
 const quantidade=estado.tempo/30;
 const fonte=listas().find(r=>r.itens&&(!r.modo||r.modo==='misto'));
 const revisoes=fonte?.modo==='misto'
   ? [...new Set(fonte.itens.filter(q=>q.resposta!==q.correta).map(q=>ineditas[q.id].t))]
   : (fonte?.itens.filter(i=>i.resposta!==0).map(i=>banco[i.id].t)||[]);
 const extras=[0,1,4,2,3];
 const usarMat=estado.mat.historico.some(r=>r.tipo!=='operacoes')||estado.simulados.some(r=>r.modo==='mat')||estado.mat.pesos.some(x=>x!==1);
 const prioridades=usarMat?prioridadesMat():[];
 const usarLing=estado.ling.historico.length||estado.simulados.some(r=>r.modo==='ling')||estado.ling.pesos.some(p=>p!==1);
 const listaLing=usarLing?prioridadesLing():[];
 // Um bloco prioritário por dia, depois rodízio para cobrir as outras áreas e a redação.
 let fila=Array.from({length:12},(_,i)=>extras[(i+k*2)%5]);
 if(notas.length){
  const fracas=ordem.filter(a=>notas[a].certos/notas[a].total*100<estado.alvo);
  if(fracas.length && (quantidade>1||k%2===0)){
   const foco=fracas.length>1 && k%3===2?fracas[1]:fracas[0];
   fila=[foco,...fila.filter((n,i)=>n!==foco||i>=4)];
  }
 }
 const prontas=Array.from({length:quantidade},(_,i)=>estado.concluidas[blocoId(d,i)]);
 const usadas=prontas.filter(Boolean).map(s=>s.a);
 const vistos=prontas.filter(Boolean).map(s=>s.t);
 return Array.from({length:quantidade},(_,i)=>{
  const id=blocoId(d,i);
  const pronto=prontas[i];
  if(pronto)return {...pronto,feito:true};
  const a=fila.find(v=>!usadas.includes(v))??fila[0];
  usadas.push(a);
  let t=4*a+(k+usadas.filter(v=>v===a).length-1)%4;
  const erros=revisoes.filter(v=>Math.floor(v/4)===a).sort((u,v)=>(estado.praticas[u]?.certos||0)-(estado.praticas[v]?.certos||0));
  if(erros.length && k%3!==2 && usadas.filter(v=>v===a).length===1){
   const menor=estado.praticas[erros[0]]?.certos||0;
   const urgentes=erros.filter(v=>(estado.praticas[v]?.certos||0)===menor);
   if(menor<3)t=urgentes[Math.floor(k/3)%urgentes.length];
  }
  for(let j=0;j<4&&vistos.includes(t);j++)t=4*a+(t+1)%4;
  vistos.push(t);
  const ano=2026-((deslocamento%17)+17+(usadas.filter(v=>v===4).length-1))%17;
  const sessao={id,a,t,ano,feito:false};
  if(a===0&&usarMat){
    // Alterna o assunto prioritário com outros de maior peso ao longo da semana.
    const rodada=usadas.filter(x=>x===0).length-1;
    const manual=prioridades.filter(d=>d.ajuste>1);
    const giro=(k+rodada)%7;
    const semana=Math.floor(k/7);
    const foco=[0,1,0,2,1,0,3+semana%7][giro];
    sessao.focoMat=manual.length&&[0,3,5].includes(giro)
      ?manual[(semana*3+[0,3,5].indexOf(giro))%manual.length].i
      :prioridades[foco].i;
  }
  if(a===1&&usarLing){
    const rodada=usadas.filter(x=>x===1).length-1;
    const giro=(k+rodada)%7;
    const indice=[0,1,0,2,1,0,3+Math.floor(k/7)%7][giro];
    sessao.focoLing=listaLing[indice].i;
  }
  return sessao;
 });
}
function alternar(sessao){
 if(estado.concluidas[sessao.id])delete estado.concluidas[sessao.id];
 else estado.concluidas[sessao.id]={...sessao,feito:true};
 salvar();
}
const tituloBloco = s=>s.focoLing!=null?temasLing[s.focoLing]:s.focoMat!=null?assuntosMat[s.focoMat]:s.a===4?`Redação do ENEM ${s.ano}`:topicos[s.t].nome;
const duracao = min=>min<60?`${min} min`:`${Math.floor(min/60)}h${min%60?'30':''}`;
const urlAno = ano=>inep+ano;
