// Execute com node testes.cjs dist (ou com o caminho até uma cópia extraída).
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const pasta=path.resolve(process.argv[2]||(fs.existsSync('index.html')?'.':'dist'));
const ler=f=>fs.readFileSync(path.join(pasta,f),'utf8');
const index=ler('index.html');
const refs=Array.from(index.matchAll(/(?:href|src)="([^"#]+)"/g),m=>m[1]);
refs.forEach(f=>assert(fs.existsSync(path.join(pasta,f)),f));
const scripts=refs.filter(f=>f.endsWith('.js'));
const dados={};
const stub={focus(){},addEventListener(){},classList:{add(){},remove(){}}};
const contexto={document:{querySelector:()=>stub,addEventListener(){}},window:{addEventListener(){},scrollTo(){}},location:{hash:'',protocol:'file:'},
 localStorage:{getItem:k=>dados[k],setItem:(k,v)=>dados[k]=v},console,assert,clearInterval(){},setInterval(){},setTimeout(){},clearTimeout(){}};
function iniciar(){
 const c=vm.createContext({...contexto});
 scripts.forEach(f=>vm.runInContext(ler(f),c,{filename:f}));
 return src=>vm.runInContext(src,c);
}
const run=iniciar();
run(`
assert.equal(estado.nome,'Estudante');
assert.equal(bancoMat.length,500);
assert.equal(new Set(bancoMat.map(q=>q.texto)).size,500);
assert.equal(new Set(bancoMat.map(q=>q.grupo)).size,100);
assert.equal(JSON.stringify(porTema.map(a=>a.length)),'[80,60,60,50,50,50,40,40,40,30]');
assert.equal(JSON.stringify(cotasMat()),JSON.stringify(baseMat));
for(const [id,q] of bancoMat.entries()){
 assert.equal(q.id,id);
 assert.equal(new Set(q.opcoes).size,5);
 assert.equal(q.opcoes.length,5);
 assert(q.explica.length>36&&q.texto.length>32);
 assert(!/undefined|NaN|Infinity|@s/.test(JSON.stringify(q)));
 assert(q.opcoes.every(op=>op.length>0));
}
console.log('500 itens, cinco alternativas distintas em cada um e 100 modelos.');
for(let i=0;i<250;i++){
 const s=modeloMisto();
 assert.equal(new Set(s.itens.map(x=>x.id)).size,45);
 assert.equal(new Set(s.itens.map(x=>ineditas[x.id].ano)).size,17);
 assert.equal(s.itens.filter(q=>q.area===0).length,12);
}
assert.equal(Object.keys(cadernos).length,17);
for(let ano=2010;ano<=2026;ano++)for(let area=0;area<4;area++)for(const idioma of area===1?['Inglês','Espanhol']:['Inglês']){
 const s=modeloOficial({ano,area,idioma});
 assert.equal(s.itens.length,45);
 for(const q of s.itens){assert(/^[ABCDEX]$/.test(q.correta));q.resposta=q.correta}
 assert.equal(total(pontuar(s)).p,100);
}
console.log('250 simulados mistos, 68 cartões por edição e área, com os dois idiomas em Linguagens.');
novoTeste();for(let j=0;j<16;j++){estado.teste.itens[j].resposta=0;avancar()}
assert.equal(resumo().p,100);
iniciarTreinoMat('avaliar',0);
for(let j=0;j<20;j++){
 const r=estado.mat.sessao,q=r.itens[r.pos],base=bancoMat[q.id];
 assert.equal(base.nivel,j<10?1:base.assunto===5?0:2);
 q.resposta=base.assunto===5?'?':q.correta;proximaMat();
}
assert.equal(cotasMat()[5],10);
assert.equal(dadosMat()[5].taxa,0);
assert.equal(dadosMat()[0].taxa,100);
assert.equal(estado.mat.historico.length,1);
assert.equal(resumo().p,100);
console.log('A avaliação de 20 respondeu ao desempenho. Estatística passou de 6 para 10.');
const sequencias=new Set(),vistosGlobais=new Set();
let partes=[0,0,0,0,0];
for(let k=0;k<1000;k++){
 if(k%25===0)estado.mat.pesos=assuntosMat.map(()=>[0.55,1,1.8][Math.floor(3*Math.random())]);
 const vagas=cotasMat(),s=modeloMat();
 const recentes=new Set(estado.simulados.slice(0,2).flatMap(s=>s.itens.map(q=>q.id)));
 assert.equal(s.itens.length,45);
 assert.equal(new Set(s.itens.map(q=>bancoMat[q.id].grupo)).size,45);
 assert.equal(resumoPorTemaMat(s.itens).length,10);
 assert.equal(JSON.stringify(resumoPorTemaMat(s.itens).map(g=>g.total)),JSON.stringify(vagas));
 sequencias.add(s.itens.map(q=>q.id).join(','));
 let esperados=0;
 for(const [j,q] of s.itens.entries()){
   assert(!recentes.has(q.id));
   assert.equal(q.ordem[letras.indexOf(q.correta)],0);
   assert.equal(new Set(q.ordem).size,5);
   partes[letras.indexOf(q.correta)]++;
   vistosGlobais.add(q.id);
   if(Math.random()<0.55){q.resposta=q.correta;esperados++}
   else if(j%2)q.resposta=letras[(letras.indexOf(q.correta)+1)%5];
   if(k<3){assert(!/undefined/.test(perguntaSim(s,j,true)));assert(!/undefined/.test(perguntaSim(s,j,false)))}
 }
 s.notas=pontuar(s);s.data=Date.now()+k;
 assert.equal(total(s.notas).certos,esperados);
 estado.simulados.unshift(s);
 if(estado.simulados.length>12)estado.simulados.pop();
 if(k<10){assert(revisarSimulado(s).includes('Resultado do simulado'));assert(plano(hoje()).length>0)}
}
assert.equal(sequencias.size,1000);
assert(partes.every(n=>n>7600&&n<10400));
console.log('1.000 provas válidas sem repetir modelo na mesma prova nem questão das duas anteriores. Itens alcançados:',vistosGlobais.size,'Gabaritos A–E:',partes);
for(let i=0;i<10;i++){
 iniciarTreinoMat('praticar',i);
 for(let j=0;j<5;j++){
   const r=estado.mat.sessao,q=r.itens[r.pos];
   assert.equal(bancoMat[q.id].assunto,i);
   assert(treinoMat().includes('Conferir'));q.resposta=q.correta;assert(treinoMat().includes('Você acertou'));
   proximaMat();
 }
 assert.equal(new Set(estado.mat.historico[0].itens.map(q=>bancoMat[q.id].grupo)).size,5);
}
let anteriores=[];
for(let n=0;n<15;n++){
 iniciarTreinoMat('operacoes',0);
 const r=estado.mat.sessao;
 assert.equal(new Set(r.itens.map(q=>situacoesMat[q.id][0])).size,4);
 assert(!r.itens.some(x=>anteriores.includes(x.id)));anteriores=r.itens.map(x=>x.id);
 for(let j=0;j<5;j++){
   const q=r.itens[j];
   q.op=situacoesMat[q.id][0];q.porque=q.op;q.resposta=true;proximaMat();
 }
}
estado.simulado=modeloMat();estado.simulado.pos=23;estado.simulado.itens[23].resposta='D';
estado.mat.pesos[9]=1.8;
estado.mat.historico[15].itens[0].motivo=1;
salvar();
`);
const reabrir=iniciar();
reabrir(`
assert.equal(estado.simulado.pos,23);
assert.equal(estado.simulado.itens[23].resposta,'D');
assert.equal(estado.mat.pesos[9],1.8);
assert.equal(estado.mat.historico[15].itens[0].motivo,1);
for(const pagina of [inicio,cronograma,diagnostico,provas,simulado,matematica])assert(!pagina().includes('undefined'),pagina.name);
console.log('Treinos, operações, persistência e telas principais validados.');
`);
const antigo=JSON.parse(dados['ritmo-enem-v1.0']);
delete antigo.mat;
antigo.simulado=run('modeloMisto()');
antigo.simulado.pos=12;
antigo.simulados=[];
antigo.nome='Teste de migração';
dados['ritmo-enem-v1.0']=JSON.stringify(antigo);
iniciar()(`assert.equal(estado.simulado.pos,12);assert.equal(estado.nome,'Teste de migração');assert.equal(estado.mat.historico.length,0);assert(fazerSimulado(estado.simulado).includes('Questão 13 de 45'));console.log('Migração da versão anterior validada.');`);

// Testa a nova área também a partir de um perfil salvo na versão anterior.
const testeLing=iniciar();
testeLing(`
estado.simulado=null;
assert.equal(Object.keys(bancoLing).length,165);
assert.equal(new Set(Object.values(bancoLing).map(b=>b.trecho)).size,165);
for(const b of Object.values(bancoLing)){
 assert.equal(new Set(b.opcoes).size,5,b.id);
 assert.equal(b.opcoes.length,5);
 assert.ok(b.explica.length>25&&b.texto.length>8&&b.trecho.includes('[')&&b.trecho.includes(']'),b.id);
 assert(!textoLing(b).includes('<mark>'));assert(textoLing(b,true).includes('<mark>'));
}
for(const idioma of [9,10]){
 estado.ling.idioma=idioma;
 iniciarLing('avaliar',0);
 const r=estado.ling.sessao;
 for(let j=0;j<20;j++){
   const q=r.itens[j];
   const grau=j<10?1:j%2?0:2;
   assert.equal(bancoLing[q.id].nivel,grau);
   assert(!treinoLing(r).includes('undefined'));
   q.resposta=j%2?'?':q.correta;
   assert(treinoLing(r).includes('<mark>'));
   avancarLing();
 }
 assert.equal(r.itens.filter(q=>temaLing(q)===idioma).length,2);
 assert.equal(new Set(r.itens.map(q=>q.id)).size,20);
 assert(!resultadoLing(r).includes('undefined'));
 assert.ok(pendentesLing().length>0);
 iniciarLing('rever',0);
 const rev=estado.ling.sessao;
 for(const q of rev.itens){q.resposta=q.correta;avancarLing()}
 for(const q of rev.itens)assert(!pendentesLing().includes(q.id));
}
for(let i=0;i<11;i++){
 iniciarLing('praticar',i);const r=estado.ling.sessao;
 for(let k=0;k<5;k++){
   const q=r.itens[k];assert.equal(temaLing(q),i);q.resposta=q.correta;avancarLing();
 }
 assert.equal(new Set(r.itens.map(q=>q.id)).size,5);
}
const usadosLing=new Set();
for(let i=0;i<1000;i++){
 estado.ling.idioma=i%10>4?9:10;
 estado.ling.pesos=temasLing.map((_,k)=>k>8?1:mistura([.55,1,1.8])[0]);
 const memoria=memoriaLing(),cotas=cotasLing(),s=modeloLing();
 assert.equal(s.itens.length,45);
 assert.equal(new Set(s.itens.map(q=>q.id)).size,45);
 assert.equal(new Set(s.itens.map(temaLing)).size,10);
 for(let j=0;j<45;j++){
   const q=s.itens[j];usadosLing.add(q.id);
   assert.equal(q.ordem[letras.indexOf(q.correta)],0);
   assert.equal(q.area,1);
   assert(!memoria.ultimas.has(q.id));
   assert(j<5?temaLing(q)===s.idioma:temaLing(q)<9);
   assert(--cotas[temaLing(q)]>=0);
   if(j<i%46)q.resposta=q.correta;
 }
 s.notas=pontuar(s);s.data=Date.now()+i;
 assert.equal(total(s.notas).certos,i%46);
 estado.simulados.unshift(s);
 if(i%100===0){
   assert(!revisarSimulado(s).includes('undefined'));
   assert(!perguntaSim(s,0).includes('<mark>'));
   assert(perguntaSim(s,0,true).includes('<mark>'));
   assert(!relatorio(s).includes('NaN'));
   assert(!linguagens().includes('undefined'));
   assert(plano(hoje()).some(b=>b.focoLing!=null));
 }
 estado.simulados=estado.simulados.slice(0,4);
}
assert.equal(usadosLing.size,165);
estado.simulado=modeloLing();estado.simulado.pos=29;
estado.simulado.itens[29].resposta='B';
iniciarLing('praticar',4);
estado.ling.sessao.itens[0].escolha=3;salvar();
`);
iniciar()(`
assert.equal(estado.simulado.pos,29);
assert.equal(estado.simulado.itens[29].resposta,'B');
assert.equal(estado.ling.sessao.itens[0].escolha,3);
assert(!fazerSimulado(estado.simulado).includes('undefined'));
console.log('Linguagens: 165 textos, 2 idiomas, avaliação adaptativa, revisão, 11 treinos, 1.000 simulados, cronograma e retomada validados.');
`);
