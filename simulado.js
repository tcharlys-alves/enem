'use strict';
// Um simulado em andamento e resultados separados do diagnóstico curto.
const letras = 'ABCDE';
const opcoesSim = {ano:2026, area:0, idioma:'Inglês'};
let paginaSim = 'menu', revisando = null, posRevisao = 0;
let relogioSim = null, iniciouEm = null;

function modeloMisto(){
  // As 11 de Natureza e as 11 de Humanas incluem as 17 edições.
  const itens = [1,3,2,0].flatMap(a=>{
    const grupo = ineditas.map((q,id)=>({q,id})).filter(i=>i.q.area===a);
    return mistura(grupo).slice(0, a===0?12:11).map(({id,q})=>{
      const ordem = mistura([0,1,2,3,4]);
      return {id, area:a, ordem, correta:letras[ordem.indexOf(0)], resposta:null, marcada:false};
    });
  });
  return {modo:'misto',itens, pos:0, tempo:0};
}

function modeloOficial({ano,area,idioma}){
  // Em 2017, Linguagens e Humanas passaram a compor o primeiro dia.
  const primeira = (ano<2017 ? [136,91,46,1] : [136,1,91,46])[area];
  const dia = primeira>90?2:1;
  const itens = Array.from({length:45},(_,i)=>{
    const numero = primeira+i;
    const espanhol = area===1 && idioma==='Espanhol' && i<5;
    const correta = espanhol?cadernos[ano].espanhol[i]:cadernos[ano].respostas[numero-1];
    return {numero,area,correta,resposta:null,marcada:false};
  });
  return {modo:'azul',ano,area,idioma,dia,itens,pos:0,tempo:0};
}

const tituloSim = s=>s.modo==='ling'?nomeLing(s):s.modo==='mat'?'Simulado de Matemática':s.modo==='misto'?'Simulado misto':`ENEM ${s.ano} · ${areas[s.area].nome}${s.area===1?' · '+s.idioma:''}`;
const dadosAzul = s=>`Caderno ${s.dia===1?1:7} azul · ${s.dia}º dia · Questões ${s.itens[0].numero} a ${s.itens[44].numero}`;
const pdfAzul = s=>cadernos[s.ano].provas[s.dia-1];
const externo = (url,titulo,estilo='link')=>`<a class="${estilo}" href="${url}" target="_blank" rel="noopener noreferrer">${titulo}</a>`;
const preenchidas = s=>s.itens.filter(i=>i.resposta!==null).length;
const situacao = q=>q.correta==='X'?'anulada':!q.resposta?'branco':q.resposta===q.correta?'acerto':'erro';
const textSituacao = {acerto:'Correta',erro:'Incorreta',anulada:'Anulada',branco:'Em branco'};
function pontuar(s){
  return areas.slice(0,4).map((_,a)=>{
    const validas=s.itens.filter(q=>q.area===a && q.correta!=='X');
    return {certos:validas.filter(q=>q.resposta===q.correta).length,total:validas.length};
  });
}
function tempoSim(ms){
  const seg=Math.floor(ms/1000);
  return [Math.floor(seg/3600),Math.floor(seg/60)%60,seg%60].map(n=>String(n).padStart(2,'0')).join(':');
}
function tempoAtivo(){return iniciouEm===null?0:Math.max(0,Date.now()-iniciouEm)}
function pausarTempo(){
  clearInterval(relogioSim);
  if(iniciouEm!==null && estado.simulado){
    estado.simulado.tempo+=tempoAtivo();
    salvar();
  }
  iniciouEm=null;
}
function ligarTempo(){
  if(tela!=='simulado'||paginaSim!=='prova'||!estado.simulado||iniciouEm!==null)return;
  iniciouEm=Date.now();
  relogioSim=setInterval(()=>{
    const campo=$('#tempoSim');
    if(!campo||!estado.simulado){pausarTempo();return}
    campo.textContent=tempoSim(estado.simulado.tempo+tempoAtivo());
    if(tempoAtivo()>=15000){
      estado.simulado.tempo+=tempoAtivo();iniciouEm=Date.now();salvar();
    }
  },1000);
}
window.addEventListener('pagehide',pausarTempo);
window.addEventListener('pageshow',ligarTempo);

function simulado(){
  if(paginaSim==='prova'&&estado.simulado)return fazerSimulado(estado.simulado);
  if(paginaSim==='revisao'&&revisando)return revisarSimulado(revisando);
  const s=estado.simulado;
  const historico=estado.simulados.map((r,i)=>{
    const n=total(r.notas);
    return `<button class="history" data-cmd="sim-historico" data-i="${i}"><span><strong>${tituloSim(r)}</strong><small>${data(new Date(r.data),{day:'numeric',month:'short',year:'numeric'})} · ${tempoSim(r.tempo)}</small></span><b>${n.certos}/${n.total} · ${formato(n.p)}%</b></button>`;
  }).join('');
  return `<div class="intro"><h1>Simulado ENEM</h1><span class="pill">45 questões por prova</span></div>
    ${s?`<section class="card retomar"><div><h2>${ic('time',23)}${tituloSim(s)}</h2><p>${preenchidas(s)} de 45 respondidas · ${tempoSim(s.tempo)}</p></div>${botao('sim-continuar','Continuar prova','primary','play')}</section>`:''}
    <section class="mat-faixa sim-mat-faixa"><div class="row">${etiqueta(0)}<div><h2>Simulado de Matemática</h2><small>45 questões entre 500 · Sorteio por frequência e desempenho</small></div></div>
      <div class="row"><a class="link" href="#matematica">Avaliar e ajustar foco</a>${s?.modo==='mat'?botao('sim-continuar','Continuar Matemática','primary','play'):botao('sim-mat','Iniciar Matemática','primary','play')}</div></section>
    <section class="mat-faixa sim-ling-faixa"><div class="row">${etiqueta(1)}<div><h2>Simulado de Linguagens</h2><small>45 questões · 5 de ${temasLing[s?.modo==='ling'?s.idioma:estado.ling.idioma]} · Correção comentada</small></div></div>
      <div class="row"><a class="link" href="#linguagens">Escolher idioma e foco</a>${s?.modo==='ling'?botao('sim-continuar','Continuar Linguagens','primary','play'):botao('sim-ling','Iniciar Linguagens','primary','play')}</div></section>
    <div class="sim-opcoes">
     <section class="card sim-misto">
      <div class="eyebrow">${ic('spark',18)}De 2010 a 2026</div>
      <h2>Simulado misto</h2>
      <p>Resolva as questões aqui mesmo. Os enunciados são autorais e usam os temas de redação das 17 edições como contexto.</p>
      <div class="distribuicao">${[0,1,2,3].map(a=>`<div class="row">${etiqueta(a)}<b>${areas[a].nome}</b><strong>${a?11:12}</strong></div>`).join('')}</div>
      <small>Inclui tabelas, gabarito comentado e revisão dos erros.</small>
      ${botao('sim-misto','Iniciar simulado misto','primary','play')}
     </section>
     <section class="card sim-azul">
      <div class="eyebrow">${ic('book',18)}Caderno azul · Inep</div>
      <h2>Prova por área</h2>
      <p>Leia o caderno oficial e marque as respostas no cartão digital para receber a correção.</p>
      <div class="sim-filtros">
       <label>Edição<select id="anoSim">${Object.keys(cadernos).reverse().map(y=>`<option value="${y}" ${+y===opcoesSim.ano?'selected':''}>${y}</option>`).join('')}</select></label>
       <label>Área<select id="areaSim">${areas.slice(0,4).map((a,i)=>`<option value="${i}" ${i===opcoesSim.area?'selected':''}>${a.nome}</option>`).join('')}</select></label>
      </div>
      <label id="lblIdioma" ${opcoesSim.area===1?'':'hidden'}>Língua estrangeira<select id="idiomaSim">${['Inglês','Espanhol'].map(k=>`<option ${k===opcoesSim.idioma?'selected':''}>${k}</option>`).join('')}</select></label>
      <div id="pdfSim">${linksSimulado()}</div>
      <small>Aplicação regular. O PDF do Inep requer internet.</small>
      ${botao('sim-oficial','Iniciar prova por área','primary','play')}
     </section>
    </div>
    <div class="sim-info">${ic('time',19)}<span>O cronômetro conta o tempo sem limite. Salve e saia para fazer uma pausa. O resultado aparece só ao finalizar.</span></div>
    ${historico?`<section class="card sim-historico"><h2>${ic('graph',21)}Meus simulados</h2>${historico}</section>`:''}`;
}
function linksSimulado(){
  const s=modeloOficial(opcoesSim);
  return `<strong>${dadosAzul(s)}</strong><div>${externo(pdfAzul(s),'Ver PDF')} · ${externo(urlAno(s.ano),'Página do Inep')}</div>`;
}
document.addEventListener('change',e=>{
  if(!['anoSim','areaSim','idiomaSim'].includes(e.target.id))return;
  opcoesSim.ano=Number($('#anoSim').value);
  opcoesSim.area=Number($('#areaSim').value);
  opcoesSim.idioma=$('#idiomaSim').value;
  $('#lblIdioma').hidden=opcoesSim.area!==1;
  $('#pdfSim').innerHTML=linksSimulado();
});

function mapaSim(s,revisao=false){
  const atual=revisao?posRevisao:s.pos;
  return `<div class="sim-mapa">${s.itens.map((q,i)=>{
    const tipo=revisao?situacao(q):q.resposta?'preenchida':'pendente';
    const legenda=revisao?textSituacao[tipo]:q.resposta?'respondida':'em branco';
    const n=q.numero??i+1;
    return `<button class="${tipo} ${q.marcada?'marcada':''}" data-cmd="${revisao?'sim-rever':'sim-ir'}" data-i="${i}" ${atual===i?'aria-current="step"':''} aria-label="Questão ${n}, ${legenda}${q.marcada?', marcada para revisão':''}">${n}</button>`;
  }).join('')}</div>`;
}

function perguntaSim(s,i,revisao=false){
  const q=s.itens[i], mat=s.modo==='mat', ling=s.modo==='ling', base=ling?bancoLing[q.id]:mat?bancoMat[q.id]:ineditas[q.id], n=i+1;
  const tabela=base.tabela?`<div class="tabelaSim"><table>${base.tabela.map((linha,j)=>`<tr>${linha.map(v=>j?`<td>${v}</td>`:`<th scope="col">${v}</th>`).join('')}</tr>`).join('')}</table></div>`:'';
  return `<div class="between pergunta-top"><div class="row">${etiqueta(q.area)}<div><b>${areas[q.area].nome}</b><small>Questão ${n} de 45</small></div></div>
   ${revisao?`<span class="pill ${situacao(q)}">${textSituacao[situacao(q)]}</span>`:botao('sim-marcar',q.marcada?'Marcada':'Revisar depois','link','flag',`aria-pressed="${q.marcada}"`)}</div>
   ${ling?textoLing(base,revisao):''}<p class="question">${base.texto}</p>${tabela}
   <div class="choices sim-choices">${q.ordem.map((id,j)=>{
      const letra=letras[j], escolhida=letra===q.resposta, correta=letra===q.correta;
      return revisao?`<div class="rev-op ${correta?'acerto':escolhida?'erro':''}"><b>${letra}</b><span>${base.opcoes[id]}${escolhida?' <strong>· Sua resposta</strong>':''}</span>${correta?ic('check'):''}</div>`:
      `<button data-cmd="sim-opcao" data-i="${i}" data-letra="${letra}" aria-pressed="${escolhida}"><b>${letra}</b><span>${base.opcoes[id]}</span></button>`;
    }).join('')}</div>
   ${revisao?ling?correcaoLing(q,'prova',i):mat?correcaoMat(q,'prova',i):`<div class="note"><b>Resposta ${q.correta} · ${topicos[base.t].nome}</b><p>${base.explica}</p></div><small>Questão autoral inspirada no tema de ${externo(urlAno(base.ano),'redação de '+base.ano)} · ${temas[base.ano-2010][0]}.</small>`:''}
   <div class="between quizFoot">${botao(revisao?'sim-rever':'sim-ir','Anterior','secondary','',`data-i="${i-1}" ${i===0?'disabled':''}`)}
    ${!revisao?botao('sim-limpar','Limpar','link','',`data-i="${i}" ${q.resposta?'':'disabled'}`):''}
    ${n===45?botao(revisao?'sim-menu':'sim-finalizar',revisao?'Fechar revisão':'Finalizar'):botao(revisao?'sim-rever':'sim-ir','Próxima','primary','',`data-i="${n}"`)}</div>`;
}

function cartaoSim(s,revisao=false){
  return `<div class="sim-cartao"><section class="card sim-documento">
    <h2>${ic('book')}Caderno azul do ENEM ${s.ano}</h2>
    <p>${dadosAzul(s)}${s.area===1?' · '+s.idioma:''}</p>
    <div class="row">${externo(pdfAzul(s),'Abrir PDF em outra aba','secondary')}${externo(urlAno(s.ano),'Página do Inep')}</div>
    <small>Use a prova da aplicação regular. Se o link direto não abrir, procure o caderno na página do Inep.</small>
    <div class="sim-leitor" data-ano="${s.ano}" data-dia="${s.dia}">
      <div class="pdf-acoes">${botao('sim-pdf','Mostrar PDF aqui','link','book')}
      <label class="secondary">Abrir PDF do computador<input type="file" id="localSim" accept=".pdf,application/pdf"></label></div>
      <small>O arquivo selecionado fica apenas nesta aba. Confira o ano, o dia e a cor do caderno.</small>
      <div id="painelPdf">${imagemPdf(s)}</div>
    </div>
    <div class="note sim-nota">${s.area===1?'Responda somente às cinco primeiras questões de '+s.idioma+'. Continue a partir da questão '+(s.itens[5].numero)+'.':'Comece pela questão '+s.itens[0].numero+' e pare na '+s.itens[44].numero+'. Confira a numeração antes de preencher o cartão.'}</div>
    </section>
    <section class="card sim-folha">
    <h2>${ic('test')} ${revisao?'Gabarito':'Cartão-resposta'}</h2>
    ${revisao?`<p>${externo(cadernos[s.ano].gabaritos[s.dia-1],'Gabarito do Inep')}</p>`:`<p>Marque uma letra por linha. Para apagar, clique na mesma letra novamente.</p>`}
    <div class="rolagem" tabindex="0" role="region" aria-label="Questões do caderno azul">
    ${revisao?'<div class="linha-gab"><b>Questão</b><b>Você</b><b>Gabarito</b></div>':''}
    ${s.itens.map((q,i)=>revisao?`<div class="linha-gab ${situacao(q)}"><b>${q.numero}</b><span>${q.resposta||'—'}</span><strong>${q.correta==='X'?'Anulada':q.correta}</strong></div>`:
    `<div class="azul-linha" role="group" aria-label="Questão ${q.numero}"><b>${q.numero}</b>${[...letras].map(l=>`<button data-cmd="sim-opcao" data-i="${i}" data-letra="${l}" aria-pressed="${q.resposta===l}" aria-label="Questão ${q.numero}, letra ${l}">${l}</button>`).join('')}</div>`).join('')}
    </div>
    ${revisao?botao('sim-menu','Voltar aos simulados','secondary'):botao('sim-finalizar','Finalizar prova','primary','check')}
    </section></div>`;
}
function barraSim(s){
  const n=preenchidas(s);
  return `<div class="between"><b>${n} de 45 respondidas</b><span>${45-n} em branco</span></div><progress aria-label="Questões respondidas" value="${n}" max="45"></progress>`;
}
function fazerSimulado(s){
  return `<div class="between sim-titulo"><h1>${tituloSim(s)}</h1><div class="row"><span class="sim-tempo">${ic('time',18)}<span id="tempoSim">${tempoSim(s.tempo+tempoAtivo())}</span></span>${botao('sim-pausar','Salvar e sair','secondary')}</div></div>
   ${s.modo==='azul'?`<div class="card sim-contagem">${barraSim(s)}</div>${cartaoSim(s)}`:
   `<div class="sim-grid"><section class="card sim-pergunta">${perguntaSim(s,s.pos)}</section>
   <section class="card sim-lateral"><h2>${ic('home',21)}Mapa da prova</h2>
   <div class="sim-contagem">${barraSim(s)}</div><div id="mapaSim">${mapaSim(s)}</div>
   <div class="sim-legenda"><span><i></i>Respondida</span><span><i></i>Para revisar</span></div>
   ${botao('sim-finalizar','Finalizar prova','primary','check')}</section></div>`}`;
}

function revisarSimulado(s){
  const r=resumo(s);
  const qtd=tipo=>s.itens.filter(q=>situacao(q)===tipo).length;
  return `<div class="intro"><h1>Resultado do simulado</h1>${botao('sim-menu','Voltar aos simulados','secondary')}</div>
  <section class="card sim-painel">
   <div class="between"><h2>${tituloSim(s)}</h2><span class="pill">${nivel(r.p)}</span></div>
   <div class="sim-metricas">${[[formato(r.p)+'%','Aproveitamento'],[r.certos+'/'+r.total,'Acertos'],[qtd('erro'),'Erros'],[qtd('branco'),'Em branco'],[qtd('anulada'),'Anuladas'],[tempoSim(s.tempo),'Tempo']].map(([v,l])=>`<div><strong>${v}</strong><small>${l}</small></div>`).join('')}</div>
   ${s.modo==='misto'?`<div class="sim-areas">${r.notas.map((a,j)=>`<div class="${areas[j].cor}"><span>${areas[j].nome}</span><b>${a.certos}/${a.total}</b><progress max="${a.total}" value="${a.certos}" aria-label="${areas[j].nome}"></progress></div>`).join('')}</div>`:''}
   ${s.modo==='mat'?distribuicaoMat(s):s.modo==='ling'?distribuicaoLing(s):''}
   <p>${r.faltam?`Para atingir ${estado.alvo}% de acertos em ${r.total} questões válidas, você precisa de ${r.certos+r.faltam}. ${r.faltam===1?'Faltou um acerto.':`Faltaram ${r.faltam} acertos.`} Revise ${areas[r.ordem[0]].nome}.`:`Você atingiu a meta de ${estado.alvo}% de acertos.`} <a class="link" href="#cronograma">Ver cronograma</a></p>
   <small>${qtd('anulada')?'Questões anuladas ficam fora do cálculo. ':''}O percentual é um indicador de treino. A nota oficial depende da TRI.</small>
  </section>
  ${s.modo==='azul'?cartaoSim(s,true):`<div class="sim-grid"><section class="card sim-pergunta" id="comentario">${perguntaSim(s,posRevisao,true)}</section><section class="card sim-lateral">
  <h2>${ic('test')}Revisão das questões</h2><p>Escolha uma questão para ver a resolução.</p>${mapaSim(s,true)}
  <div class="sim-legenda correcao"><span><i></i>Correta</span><span><i></i>Incorreta</span><span><i></i>Em branco</span></div>
  ${qtd('erro')+qtd('branco')?botao('sim-erro','Próxima para revisar','secondary'):''}</section></div>`}`;
}
function paginaDoSimulado(pagina,rolar=true){
  pausarTempo();
  paginaSim=pagina;
  if(tela!=='simulado'){navegar('simulado');return}
  renderizar();
  if(rolar)window.scrollTo(0,0);
  app.focus({preventScroll:true});
}
function confirmarSimulado(){
  const s=estado.simulado;
  if(!s)return;
  const brancos=45-preenchidas(s),marcadas=s.itens.filter(i=>i.marcada).length;
  abrir('Finalizar a prova?',`<p>Você respondeu <strong>${45-brancos} de 45</strong> questões.${marcadas?` Você marcou ${marcadas} para revisar.`:''}</p>
    <p>${brancos?'As questões em branco contam como erro. ':''}Depois da entrega você poderá consultar o gabarito e seu desempenho.${s.modo==='azul'?' As questões anuladas serão desconsideradas.':''}</p>
    <div class="actions">${botao('sim-entregar','Entregar prova','primary','check')}${botao('fechar','Voltar à prova','secondary')}</div>`);
}
function concluirSimulado(){
  const s=estado.simulado;
  if(!s)return;
  pausarTempo();
  s.notas=pontuar(s);
  s.data=Date.now();
  estado.simulados.unshift(s);
  estado.simulado=null;
  salvar();
  modal.close();
  abrirResultado(s);
}
function abrirResultado(s){
  revisando=s;
  posRevisao=Math.max(0,s.itens.findIndex(q=>situacao(q)!=='acerto'));
  paginaDoSimulado('revisao');
}
function atualizarMarcacoes(s){
  $('.sim-contagem').innerHTML=barraSim(s);
  if(s.modo!=='azul')$('#mapaSim').innerHTML=mapaSim(s);
  salvar();
}
function acaoSimulado(el){
  const {cmd,letra}=el.dataset,i=Number(el.dataset.i),s=estado.simulado;
  switch(cmd){
    case 'sim-pdf':{
      const leitor=$('.sim-leitor');
      const url=cadernos[leitor.dataset.ano].provas[Number(leitor.dataset.dia)-1];
      $('#painelPdf').innerHTML=leitorPdf(url);
      return;
    }
    case 'sim-menu':return paginaDoSimulado('menu');
    case 'sim-edicao':
      opcoesSim.ano=Number(el.dataset.ano);
      if(modal.open)modal.close();
      return paginaDoSimulado('menu');
    case 'sim-ling':case 'sim-mat':case 'sim-misto':case 'sim-oficial':
      if(s)return abrir('Substituir a prova em andamento?',`<p>${tituloSim(s)} · ${preenchidas(s)} respostas salvas. Ao iniciar outra prova você perde as respostas desta tentativa.</p><div class="actions">${botao('sim-continuar','Continuar prova','primary')}${botao(cmd==='sim-ling'?'sim-novo-ling':cmd==='sim-mat'?'sim-novo-mat':cmd==='sim-misto'?'sim-novo-misto':'sim-novo-azul','Substituir e iniciar','secondary')}</div>`);
    // Sem tentativa anterior, inicia a modalidade escolhida.
    case 'sim-novo-ling':case 'sim-novo-mat':case 'sim-novo-misto':case 'sim-novo-azul':
      estado.simulado=cmd.endsWith('ling')?modeloLing():cmd.endsWith('mat')?modeloMat():cmd.endsWith('misto')?modeloMisto():modeloOficial(opcoesSim);
      salvar();
      if(modal.open)modal.close();
      return paginaDoSimulado('prova');
    case 'sim-continuar':
      if(modal.open)modal.close();
      return paginaDoSimulado('prova');
    case 'sim-pausar':return paginaDoSimulado('menu');
    case 'sim-opcao':case 'sim-limpar':{
      const q=s.itens[i];
      q.resposta=cmd==='sim-limpar'||(s.modo==='azul'&&q.resposta===letra)?null:letra;
      document.querySelectorAll(`[data-cmd="sim-opcao"][data-i="${i}"]`).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.letra===q.resposta)));
      if(s.modo!=='azul')$('[data-cmd="sim-limpar"]').disabled=!q.resposta;
      atualizarMarcacoes(s);return;
    }
    case 'sim-marcar':{
      const q=s.itens[s.pos];q.marcada=!q.marcada;
      el.innerHTML=ic('flag',18)+(q.marcada?'Marcada':'Revisar depois');
      el.setAttribute('aria-pressed',String(q.marcada));
      atualizarMarcacoes(s);return;
    }
    case 'sim-ir':
      if(i<0||i>=45)return;
      s.pos=i;salvar();
      $('.sim-pergunta').innerHTML=perguntaSim(s,i);
      $('#mapaSim').innerHTML=mapaSim(s);
      app.focus({preventScroll:true});window.scrollTo(0,0);return;
    case 'sim-finalizar':return confirmarSimulado();
    case 'sim-entregar':return concluirSimulado();
    case 'sim-historico':return abrirResultado(estado.simulados[i]);
    case 'sim-rever':case 'sim-erro':{
      if(cmd==='sim-rever')posRevisao=i;
      else for(let n=1;n<=45;n++){
        const j=(posRevisao+n)%45;
        if(situacao(revisando.itens[j])!=='acerto'){posRevisao=j;break}
      }
      $('#comentario').innerHTML=perguntaSim(revisando,posRevisao,true);
      $('.sim-lateral .sim-mapa').outerHTML=mapaSim(revisando,true);
      $('#comentario').scrollIntoView({block:'start'});return;
    }
  }
}
// O PDF aberto pelo aluno fica na memória da aba, fora do localStorage.
let arquivoSim=null;
function leitorPdf(url){
  return `<iframe title="Leitor do caderno azul" src="${esc(url)}#view=FitH" referrerpolicy="no-referrer"></iframe>`;
}
function imagemPdf(s){
  return arquivoSim?.chave===`${s.ano}-${s.dia}`?leitorPdf(arquivoSim.url):'';
}
document.addEventListener('change',async e=>{
  if(e.target.id!=='localSim')return;
  const file=e.target.files[0], leitor=$('.sim-leitor');
  if(!file||!leitor)return;
  try{
    const inicio=await file.slice(0,5).text();
    if(!leitor.isConnected)return;
    if(inicio!=='%PDF-'){notificar('Selecione o caderno em formato PDF.');return}
    if(arquivoSim)URL.revokeObjectURL(arquivoSim.url);
    const url=URL.createObjectURL(new Blob([file],{type:'application/pdf'}));
    arquivoSim={chave:`${leitor.dataset.ano}-${leitor.dataset.dia}`,url};
    $('#painelPdf').innerHTML=leitorPdf(url);
    e.target.value='';
  }catch{notificar('Não foi possível ler o arquivo. Abra o PDF em outra aba.')}
});
