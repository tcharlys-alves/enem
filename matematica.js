'use strict';
let vistaMat='painel', revisaoMat=null;
const corTemaMat=['#643ce8','#e48a28','#188bb3','#21a585','#9160d8','#3871d2','#d3658e','#738a34','#8a81bc','#ac682d'];
function telaMat(vista){
  if(modal.open)modal.close();
  vistaMat=vista;
  if(tela!=='matematica')return navegar('matematica');
  renderizar();
  window.scrollTo(0,0);app.focus({preventScroll:true});
}
function matematica(){
  if(vistaMat==='treino'&&estado.mat.sessao)return treinoMat();
  if(vistaMat==='resumo'&&revisaoMat)return resultadoTreinoMat(revisaoMat);
  return painelMat();
}
function anelMat(vagas){
  let n=0;
  const cores=vagas.map((v,i)=>{
    const inicio=8*n;n+=v;
    return `${corTemaMat[i]} ${inicio}deg ${8*n-1}deg, #fff ${8*n-1}deg ${8*n}deg`;
  });
  return `<div class="mat-ring" aria-hidden="true" style="background:conic-gradient(${cores.join(',')})"><div><b>45</b><span>questões</span></div></div>`;
}
function retomarMat(){
  const s=estado.mat.sessao;
  return s?`<section class="card retomar"><div><h2>${ic('time')}${nomeTreinoMat(s)}</h2><p>${s.itens.filter(respondidaMat).length} de ${tamanhoMat(s)} respondidas · Treino salvo</p></div>${botao('mat-continuar','Continuar treino','primary','play')}</section>`:'';
}
function fontesMat(){
  return `<details class="mat-fontes"><summary>O que mais cai e como a prova é montada?</summary>
    <p>A frequência depende de como os temas são agrupados. O ${externo('https://prod-assets-saseducacao.s3.amazonaws.com/public/2026-04/RAIO-X_ENEM%20SAS.pdf?VersionId=1qwKGl_vetiOrP1ROPpo8oO823hRWGF9#page=9','Raio X do SAS Educação')} examinou 1.507 itens de Matemática de 2009 a 2025.</p>
    <div class="mat-ranking">${[['Proporcionalidade',223,'14,80'],['Estatística',190,'12,61'],['Geometria plana',111,'7,37'],['Geometria espacial',99,'6,57'],['Probabilidade',83,'5,51'],['Funções',81,'5,37']].map(([n,v,p])=>`<div><span>${n}</span><small>${v} itens</small><b>${p}%</b></div>`).join('')}</div>
    <p>O levantamento do ${externo('https://www.todasdoenem.com.br/blog/o-que-mais-cai-em-matematica-no-enem','Todas do ENEM')} de 2009 a 2026 junta as geometrias em um bloco (21,4%). Estatística e probabilidade somam 14,8%, seguidas por razão e proporção (12,1%) e funções (10,9%). As duas tabelas usam categorias diferentes.</p>
    <p>Adaptamos essas referências aos dez assuntos do banco. Sem histórico, são 10 questões de geometria, 7 de razão e proporção, 6 de estatística, 6 de funções e equações e 16 distribuídas pelos demais assuntos. Essas quantidades são escolhas para treino. A prova real pode ter outra composição.</p>
    <p>Após cada rodada, a taxa de erros recentes e os ajustes de foco mudam o peso de cada assunto. Cada tema mantém ao menos uma questão. As questões são autorais e a dificuldade é uma classificação didática. Os resultados aqui não estimam a TRI.</p></details>`;
}
function painelMat(){
  const dados=dadosMat(),vagas=cotasMat(dados),registros=registrosMat();
  const pronto=registros.length>0,top=prioridadesMat(dados)[0],sessao=estado.mat.sessao;
  const sim=estado.simulado?.modo==='mat';
  const acaoSim=botao(sim?'sim-continuar':'sim-mat',sim?'Continuar simulado':'Iniciar simulado',pronto||sim?'primary':'secondary','sim');
  const acaoTeste=botao(sessao?.tipo==='avaliar'?'mat-continuar':'mat-avaliar',sessao?.tipo==='avaliar'?'Continuar avaliação':pronto?'Refazer avaliação':'Avaliar meu nível',pronto||sim?'secondary':'primary','test');
  const oper=estado.mat.historico.find(r=>r.tipo==='operacoes');
  const erros=registros.flatMap(r=>r.itens).filter(q=>!ehAcertoMat(q)&&Number.isInteger(q.motivo));
  const contagem=causasMat.map((_,i)=>erros.filter(q=>q.motivo===i).length);
  const sugestao=contagem.indexOf(Math.max(...contagem));
  const historico=[...registros,...estado.mat.historico.filter(r=>r.tipo==='operacoes')].sort((a,b)=>b.data-a.data);
  return `<div class="intro"><h1>Matemática</h1>${botao('mat-ajustes','Ajustar foco','secondary','adjust')}</div>
  ${retomarMat()}
  <div class="mat-start">
    <section class="card mat-main"><div><span class="eyebrow">${ic('spark',17)}${pronto?'Seu desempenho':'500 questões autorais'}</span>
      <h2>${sim?'Seu simulado está salvo':pronto?'Seu próximo simulado':'Monte seu simulado'}</h2>
      <p>${sim?`Você respondeu ${preenchidas(estado.simulado)} de 45 questões. Novos ajustes valem para a próxima prova.`:pronto?`O maior peso está em <b>${assuntosMat[top.i]}</b>. As 45 questões combinam a frequência dos temas no ENEM com seus resultados e seu foco.`:'Responda 20 questões para personalizar o simulado de 45 ou comece direto pelos temas mais frequentes do ENEM.'}</p>
      <div class="actions">${pronto||sim?acaoSim+acaoTeste:acaoTeste+acaoSim}</div></div>${anelMat(sim?resumoPorTemaMat(estado.simulado.itens).map(d=>d.total):vagas)}
    </section>
    <section class="card mat-op"><div class="mat-sinais" aria-hidden="true"><b>+</b><b>−</b><b>×</b><b>÷</b></div>
      <h2>Qual operação usar?</h2>
      <p>Escolha a primeira conta e explique o motivo em cinco situações do dia a dia.</p>
      ${oper?`<small>Último treino · ${oper.itens.filter(ehAcertoMat).length}/5 acertos</small>`:''}
      ${botao(sessao?.tipo==='operacoes'?'mat-continuar':'mat-operacoes',sessao?.tipo==='operacoes'?'Continuar operações':'Treinar operações','secondary','play')}
    </section>
  </div>
  <section class="card mat-panel">
   <div class="between"><h2>${ic('graph',22)}Desempenho por assunto</h2><span class="pill">Meta de ${estado.alvo}%</span></div>
   <p>O domínio é a taxa de acertos nas últimas 10 questões de cada assunto, ou nas que você já fez. Cada treino tem 5 questões.</p>
   <div class="mat-row mat-head"><span>Assunto</span><span>Domínio</span><span>Próxima prova</span><span>Treino</span></div>
   ${prioridadesMat(dados).map(d=>linhaMat(d,vagas[d.i])).join('')}
   ${fontesMat()}
  </section>
  <div class="mat-lower">
   <section class="card"><h2>${ic('target',22)}Por que errei?</h2>
    <p>${erros.length?'Causas que você marcou nas revisões dos treinos e simulados de Matemática.':'Ao revisar uma questão, marque onde teve dificuldade. Aqui você verá as causas mais frequentes.'}</p>
    <div class="mat-erros">${causasMat.map((nome,i)=>`<div><b>${contagem[i]}</b><span>${nome}</span></div>`).join('')}</div>
    ${erros.length?`<div class="note"><b>${causasMat[sugestao]}</b><p>${dicasErroMat[sugestao]}</p></div>`:''}
    <div class="actions"><a href="#cronograma" class="link">Ver cronograma</a>${botao('ajustar','Dias e duração','link','cal')}</div>
   </section>
   <section class="card"><h2>${ic('time',22)}Histórico de Matemática</h2>
    <div class="mat-scroll">${historico.map(r=>{
      const prova=r.modo==='mat';
      const i=prova?estado.simulados.indexOf(r):estado.mat.historico.indexOf(r);
      return `<button class="history" data-cmd="${prova?'sim-historico':'mat-historico'}" data-i="${i}"><span><strong>${prova?'Simulado de Matemática':nomeTreinoMat(r)}</strong><small>${data(new Date(r.data),{day:'numeric',month:'short',year:'numeric'})}</small></span><b>${r.itens.filter(ehAcertoMat).length}/${r.itens.length}</b></button>`;
    }).join('')||'<p>As avaliações, os treinos e os simulados de Matemática concluídos aparecem aqui para revisão.</p>'}</div>
   </section>
  </div>`;
}
function linhaMat(d,n){
  const {i,taxa,nivel,ajuste}=d;
  const ajusteNome=ajuste>1?' · Prioridade':ajuste<1?' · Menor peso':'';
  const diferenca=n-baseMat[i];
  return `<div class="mat-row">
   <div class="mat-titulo"><i style="background:${corTemaMat[i]}"></i><div><b>${assuntosMat[i]}</b><small>${porTema[i].length} questões${ajusteNome}</small></div></div>
   <div class="mat-barra"><div>${taxa==null?'<span>Sem treino</span>':`<b>${taxa}%</b><span>${d.certos}/${d.n} · ${grausMat[nivel]}</span>`}</div><progress aria-label="Domínio em ${assuntosMat[i]}" max="100" value="${taxa??0}" class="${taxa>=estado.alvo?'atingiu':''}"></progress></div>
   <div class="mat-vagas"><b>${n}</b> ${n===1?'questão':'questões'}${diferenca?` <span title="Diferença em relação à prova inicial">${diferenca>0?'+':''}${diferenca}</span>`:''}</div>
   ${botao('mat-praticar','Treinar','secondary','',`data-i="${i}" aria-label="Treinar ${assuntosMat[i]}"`)}
  </div>`;
}
function ajustesMat(){
  abrir('Ajustar foco de Matemática',`<p>O modo automático considera o que mais cai e seus erros. Aumente ou reduza o peso de um assunto na próxima prova e nos blocos de Matemática. Para estudar um assunto sozinho, use <b>Treinar</b> no painel.</p>
    <div class="mat-ajustes">${assuntosMat.map((nome,i)=>`<label>${nome}<select id="peso-mat-${i}">${[[1,'Automático'],[1.8,'Priorizar'],[0.55,'Reduzir']].map(([valor,label])=>`<option value="${valor}" ${estado.mat.pesos[i]===valor?'selected':''}>${label}</option>`).join('')}</select></label>`).join('')}</div>
    <div class="actions">${botao('mat-salvar','Salvar ajustes','primary','save')+botao('mat-auto','Tudo no automático','secondary')}</div>`,true);
}
function tabelaMat(base){
  if(!base.tabela)return '';
  return `<div class="tabelaSim"><table>${base.tabela.map((linha,i)=>`<tr>${linha.map(v=>i?`<td>${v}</td>`:`<th scope="col">${v}</th>`).join('')}</tr>`).join('')}</table></div>`;
}
function marcaErroMat(item,lugar,pos){
  if(ehAcertoMat(item))return '';
  const k=item.motivo;
  return `<div class="mat-causa" role="group" aria-label="Causa do erro"><b>Onde você travou?</b><small>Escolha a causa, se souber.</small>
    <div>${causasMat.map((nome,i)=>botao('mat-motivo',nome,'secondary','',`data-i="${i}" data-lugar="${lugar}" data-pos="${pos}" aria-pressed="${k===i}"`)).join('')}</div>
    ${Number.isInteger(k)?`<p>${dicasErroMat[k]}</p>`:''}</div>`;
}
function distribuicaoMat(r){
  return `<div class="mat-resumo">${resumoPorTemaMat(r.itens).map(d=>`<div><span>${assuntosMat[d.i]}</span><b>${d.certos}/${d.total}</b></div>`).join('')}</div>
  <div class="actions"><a class="link" href="#matematica">Ver painel e ajustar foco</a></div>`;
}
function correcaoMat(item,lugar,pos){
  const base=bancoMat[item.id];
  return `<div class="note"><b>Resposta ${item.correta} · ${base.opcoes[0]}</b><p>${base.explica}</p></div>
  <small>${assuntosMat[base.assunto]} · ${base.habilidade} · ${grausMat[base.nivel]}</small>${marcaErroMat(item,lugar,pos)}`;
}
function opcoesTreinoMat(ordem,opcoes,selecionada,acao){
  return `<div class="choices">${ordem.map((ind,j)=>`<button type="button" data-cmd="${acao}" data-i="${j}" aria-pressed="${j===selecionada}"><b>${letras[j]}</b><span>${opcoes[ind]}</span></button>`).join('')}</div>`;
}
function treinoMat(){
  const r=estado.mat.sessao,item=r.itens[r.pos],tam=tamanhoMat(r);
  const op=r.tipo==='operacoes',feito=respondidaMat(item),segundo=op&&item.op!=null;
  const base=op?situacoesMat[item.id]:bancoMat[item.id];
  const texto=op?base[1]:base.texto;
  const assunto=op?'Raciocínio':assuntosMat[base.assunto];
  const legenda=r.tipo==='avaliar'?'A dificuldade muda na segunda rodada. Você pode marcar “Não sei”.':op?'Uma situação só conta como acerto se você acertar a operação e a justificativa.':'A próxima questão usa o resultado desta resposta para ajustar o nível.';
  const escolhas=op?(segundo?opcoesTreinoMat(item.razoes,motivosMat,item.escolha,'mat-escolher'):opcoesTreinoMat(item.ordem,operacoesMat,item.escolha,'mat-escolher')):opcoesTreinoMat(item.ordem,base.opcoes,item.escolha,'mat-escolher');
  return `<section class="card quiz mat-quiz">
    <div class="between"><div class="row">${etiqueta(0)}<div><strong>${nomeTreinoMat(r)}</strong><small>Questão ${r.pos+1} de ${tam}</small></div></div>${botao('mat-painel','Salvar e sair','link')}</div>
    <progress value="${r.pos+1}" max="${tam}" aria-label="Progresso do treino"></progress>
    <div class="between"><span class="pill">${assunto}</span><small>${op?feito?'Correção':segundo?'Etapa 2 de 2':'Etapa 1 de 2':grausMat[base.nivel]}</small></div>
    <p class="question">${texto}</p>${op?'':tabelaMat(base)}
    ${feito?`<h3 class="${ehAcertoMat(item)?'certo':'errado'}">${ehAcertoMat(item)?'Você acertou!':'Vamos revisar'}</h3>
      ${op?correcaoOpMat(item):respostaAlunoMat(item)+correcaoMat(item,'treino',r.pos)}
      <div class="actions">${botao('mat-proxima',r.pos+1===tam?'Ver resultado':'Próxima questão')}</div>`:
    `${op?`<h3>${segundo?'Por que usar essa operação?':'Qual operação usar primeiro?'}</h3>${segundo?`<p>Sua escolha foi <b>${operacoesMat[item.op].toLowerCase()}</b>.</p>`:''}`:''}
     ${escolhas}
     <div class="between quizFoot">${segundo?botao('mat-voltar-op','Trocar operação','link'):botao('mat-naosei','Não sei','link')}
       ${botao('mat-confirmar',op&&!segundo?'Escolher motivo':'Conferir','primary','',item.escolha==null?'disabled':'')}</div>`}
  </section><p class="hint">${legenda}</p>`;
}
function respostaAlunoMat(q){
  const base=bancoMat[q.id];
  const escolha=letras.indexOf(q.resposta);
  return `<p>Sua resposta · <b>${escolha<0?'Não sei':q.resposta+' · '+base.opcoes[q.ordem[escolha]]}</b></p>`;
}
function correcaoOpMat(q){
  const [k,,explica]=situacoesMat[q.id];
  return `<p>Sua escolha · <b>${operacoesMat[q.op]||'Não sei'}</b>${q.porque!=null?' · '+motivosMat[q.porque]:''}</p>
   <div class="note"><b>${operacoesMat[k]}</b><p>${motivosMat[k]}</p><p>${explica}</p></div>`;
}
function resultadoTreinoMat(r){
  const n=r.itens.filter(ehAcertoMat).length,op=r.tipo==='operacoes';
  const vagas=cotasMat(),dados=dadosMat();
  const reforcos=prioridadesMat(dados).filter(d=>d.n&&d.taxa<estado.alvo).slice(0,3);
  return `<div class="intro"><h1>${nomeTreinoMat(r)}</h1>${botao('mat-painel','Ver painel','secondary')}</div>
    <section class="card"><h2>${ic('graph')}${n} de ${r.itens.length} acertos</h2>
    ${op?`<p>Você acertou a operação em ${r.itens.filter(q=>q.op===situacoesMat[q.id][0]).length} de 5 situações e a justificativa em ${r.itens.filter(q=>q.porque===situacoesMat[q.id][0]).length} de 5. O placar principal exige as duas etapas certas. Esse treino fica separado do domínio dos assuntos.</p>`:
    `<p>${r.tipo==='avaliar'?'Você resolveu duas questões de cada assunto. É uma primeira indicação do seu nível. ':''}O próximo simulado já considera essas respostas.</p>
    ${reforcos.length?`<h3>Prioridades para a próxima prova</h3><div class="mat-resumo">${reforcos.map(d=>`<div><span>${assuntosMat[d.i]}</span><b>${vagas[d.i]} de 45</b></div>`).join('')}</div>`:'<p>Os assuntos avaliados atingiram a meta de treino. As próximas questões podem ficar mais difíceis.</p>'}`}
    <div class="actions">${op?botao('mat-operacoes','Treinar de novo','primary','play'):botao('sim-mat','Iniciar meu simulado','primary','sim')}${botao('mat-painel','Ver desempenho por assunto','secondary')}</div>
    </section>
    <section class="card mat-panel"><h2>${ic('test')}Revisão das respostas</h2>
      <div class="reviews">${r.itens.map((q,i)=>{
        const base=op?situacoesMat[q.id]:bancoMat[q.id],ok=ehAcertoMat(q);
        return `<details><summary><span class="${ok?'certo':'errado'}">${ok?'✓':'×'} ${i+1}</span>${op?operacoesMat[base[0]]:base.habilidade}</summary>
          <p>${op?base[1]:base.texto}</p>${op?correcaoOpMat(q):tabelaMat(base)+respostaAlunoMat(q)+correcaoMat(q,'resultado',i)}</details>`;
      }).join('')}</div>
    </section>`;
}
function novoTreinoMat(tipo,i,substituir=false){
  const s=estado.mat.sessao;
  if(s&&!substituir){
    if(s.tipo===tipo&&(tipo!=='praticar'||s.assunto===i))return telaMat('treino');
    return abrir('Trocar de treino?',`<p>O treino “${nomeTreinoMat(s)}” está em andamento. Começar outro descarta só as respostas deste treino incompleto. Seu simulado fica salvo.</p>
      <div class="actions">${botao('mat-continuar','Continuar treino','primary')+botao('mat-trocar','Trocar de treino','secondary','',`data-tipo="${tipo}" data-i="${i}"`)}</div>`);
  }
  iniciarTreinoMat(tipo,i);telaMat('treino');
}
function acaoMat(el){
  const {cmd,lugar,pos,tipo}=el.dataset,i=Number(el.dataset.i||0);
  const r=estado.mat.sessao,q=r?.itens[r.pos];
  switch(cmd){
    case 'mat-ajustes':return ajustesMat();
    case 'mat-auto':return assuntosMat.forEach((_,k)=>$('#peso-mat-'+k).value='1');
    case 'mat-salvar':
      estado.mat.pesos=assuntosMat.map((_,k)=>Number($('#peso-mat-'+k).value));
      salvar();modal.close();renderizar();notificar('Foco salvo para os próximos estudos.');return;
    case 'mat-painel':return telaMat('painel');
    case 'mat-continuar':return telaMat('treino');
    case 'mat-avaliar':case 'mat-praticar':case 'mat-operacoes':return novoTreinoMat(cmd.slice(4),i);
    case 'mat-trocar':return novoTreinoMat(tipo,i,true);
    case 'mat-historico':revisaoMat=estado.mat.historico[i];return telaMat('resumo');
    case 'mat-escolher':
      q.escolha=i;salvar();
      el.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
      $('[data-cmd="mat-confirmar"]').disabled=false;return;
    case 'mat-voltar-op':
      q.escolha=q.ordem.indexOf(q.op);q.op=null;salvar();return telaMat('treino');
    case 'mat-naosei':case 'mat-confirmar':{
      if(respondidaMat(q))return;
      if(cmd==='mat-naosei')q.resposta=r.tipo==='operacoes'?false:'?';
      else if(q.escolha==null)return;
      else if(r.tipo!=='operacoes')q.resposta=letras[q.escolha];
      else if(q.op==null){q.op=q.ordem[q.escolha];q.escolha=null}
      else{
        q.porque=q.razoes[q.escolha];
        q.resposta=q.op===situacoesMat[q.id][0]&&q.porque===q.op;
      }
      salvar();return telaMat('treino');
    }
    case 'mat-proxima':{
      const final=proximaMat();
      if(final){revisaoMat=final;return telaMat('resumo')}
      return telaMat('treino');
    }
    case 'mat-motivo':{
      const item=(lugar==='prova'?revisando:lugar==='treino'?r:revisaoMat).itens[Number(pos)];
      if(item.motivo===i)delete item.motivo;else item.motivo=i;
      salvar();const grupo=el.closest('.mat-causa');
      grupo.outerHTML=marcaErroMat(item,lugar,pos);
      document.querySelector(`[data-lugar="${lugar}"][data-pos="${pos}"][data-i="${i}"]`)?.focus({preventScroll:true});return;
    }
  }
}
