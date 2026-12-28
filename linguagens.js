'use strict';
let vistaLing='painel',revisaoLing=null;
function telaLing(vista){
 if(modal.open)modal.close();
 vistaLing=vista;
 if(tela!=='linguagens')return navegar('linguagens');
 renderizar();window.scrollTo(0,0);app.focus({preventScroll:true});
}
function linguagens(){
 if(vistaLing==='treino'&&estado.ling.sessao)return treinoLing(estado.ling.sessao);
 if(vistaLing==='resultado'&&revisaoLing)return resultadoLing(revisaoLing);
 return painelLing();
}
function livroLing(){
 return `<svg class="livro-ling" viewBox="0 0 224 194" fill="none" aria-hidden="true">
 <ellipse cx="110" cy="170" rx="81" ry="10" fill="#5266cc" opacity=".13"/>
 <path d="M22 72Q-6 89 23 132T125 173Q219 148 207 60" stroke="#819df7" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 7"/>
 <g transform="rotate(-9 113 102)" stroke-linejoin="round" stroke-linecap="round">
 <path d="M26 62Q75 51 112 75Q147 51 199 62L205 149Q163 143 118 165H105Q73 142 19 149Z" fill="#392890" stroke="#392890" stroke-width="5"/>
 <path d="M26 56Q75 45 112 69Q147 45 199 56L205 144Q163 138 119 159H105Q73 137 19 144Z" fill="#6b54ed" stroke="#463ab4" stroke-width="3"/>
 <path d="M34 51Q73 44 112 66Q150 43 192 50L198 137Q153 131 112 153Q69 131 26 137Z" fill="#c9d6ff" stroke="#959fe2" stroke-width="2"/>
 <path d="M42 43Q85 41 112 64L112 149Q80 124 31 129Z" fill="#fff"/>
 <path d="M112 64Q138 44 186 42L192 128Q145 127 112 149Z" fill="#f8faff"/>
 <path d="M112 64V149" stroke="#c1cefc" stroke-width="3"/>
 <path d="M53 65Q72 64 96 76M51 80Q75 80 94 91M49 95Q69 95 82 100M128 77Q145 66 173 64M128 92Q145 82 175 80M128 108Q142 100 156 99" stroke="#b2c4f9" stroke-width="5"/>
 <path d="M49 112Q69 111 98 123" stroke="#ffcb52" stroke-width="7"/>
 <path d="M146 51L148 90L157 80L167 84L164 45Q154 46 146 51Z" fill="#ffae37"/>
 </g>
 <path d="M52 24L56 36L69 40L56 44L52 56L48 44L35 40L48 36Z" fill="#ffb532"/>
 <path d="M194 134L197 143L206 146L197 149L194 159L191 149L182 146L191 143Z" fill="#7051f5"/>
 <path d="M91 20h18v14q0 13-16 15v-7q8-2 8-7H91ZM116 20h18v14q0 13-16 15v-7q8-2 8-7h-10Z" fill="#5364da"/>
 </svg>`;
}
function painelLing(){
 const l=estado.ling,r=l.sessao,sim=estado.simulado?.modo==='ling';
 const dados=dadosLing(),vagas=cotasLing(dados),ordem=prioridadesLing(dados);
 const historico=registrosLing(),pendentes=pendentesLing(),ativo=ordem.some(d=>d.n);
 const foco=ordem.find(d=>d.n&&d.taxa<estado.alvo);
 const causas=causasLing.map((_,i)=>historico.reduce((n,h)=>n+h.itens.filter(q=>q.motivo===i).length,0));
 const maior=causas.indexOf(Math.max(...causas));
 const avaliar=r?.tipo==='avaliar'&&r.idioma===l.idioma;
 const teste=botao(avaliar?'ling-continuar':'ling-avaliar',avaliar?'Continuar avaliação':ativo?'Refazer avaliação':'Avaliar meu nível',ativo||sim?'secondary':'primary','test');
 const prova=botao(sim?'sim-continuar':'sim-ling',sim?'Continuar simulado':'Iniciar simulado',ativo||sim?'primary':'secondary','play');
 return `<div class="intro ling-top"><h1>Português e Linguagens</h1>${botao('ling-ajustes','Ajustar foco','secondary','adjust')}</div>
 ${r?`<section class="card retomar"><div><h2>${ic('time')}${nomeLing(r)}</h2><p>${r.itens.filter(q=>q.resposta).length} de ${r.total} respondidas · Progresso salvo</p></div>${botao('ling-continuar','Retomar treino','primary','play')}</section>`:''}
 <div class="mat-start ling-inicio">
   <section class="card ling-hero"><div>
    <span class="eyebrow">${ic('book',18)}165 questões autorais</span>
    <h2>${sim?'Seu simulado está salvo':ativo?'Seu próximo simulado':'Leia nas entrelinhas'}</h2>
    <p>${sim?`Você respondeu ${preenchidas(estado.simulado)} de 45 questões. A língua desta prova é ${temasLing[estado.simulado.idioma]}.`:ativo?`${foco?'Vale revisar <b>'+temasLing[foco.i]+'</b>. ':'Você atingiu sua meta nos temas já avaliados. '}Seu desempenho orienta a distribuição das 45 questões.`:'Responda 20 questões para descobrir o que revisar ou comece um simulado de 45. Na correção, veja a pista que sustenta cada resposta.'}</p>
    <div class="actions">${ativo||sim?prova+teste:teste+prova}</div>
   </div>${livroLing()}</section>
   <section class="card ling-idioma"><h2>${ic('globe',22)}Língua estrangeira</h2>
     <p>Escolha o idioma das 5 primeiras questões do próximo simulado e de 2 questões da avaliação.</p>
     <div role="group" aria-label="Língua estrangeira" class="ling-toggle">${[9,10].map(i=>botao('ling-idioma',temasLing[i],'',i===l.idioma?'check':'',`data-i="${i}" aria-pressed="${i===l.idioma}"`)).join('')}</div>
   </section>
 </div>
 <section class="card mat-panel ling-panel">
  <div class="between"><h2>${ic('graph',22)}Desempenho por assunto</h2><span class="pill">Meta de ${estado.alvo}%</span></div>
  <p>Cada treino tem 5 questões. O domínio considera até 10 respostas recentes por assunto.</p>
  <div class="mat-row mat-head"><span>Assunto</span><span>Domínio</span><span>Próxima prova</span><span>Treino</span></div>
  ${temasAtivosLing().map((i,index)=>{
   const d=dados[i],n=vagas[i];
   return `<div class="mat-row"><div class="mat-titulo"><i style="background:${corTemaMat[index]}"></i><div><b>${temasLing[i]}</b><small>${itensLing[i].length} questões${d.ajuste>1?' · Prioridade':d.ajuste<1?' · Menor peso':''}</small></div></div>
    <div class="mat-barra"><div>${d.n?`<b>${d.taxa}%</b><span>${d.certos}/${d.n} · ${niveisLing[d.nivel]}</span>`:'<span>Sem treino</span>'}</div><progress aria-label="Domínio de ${temasLing[i]}" value="${d.taxa??0}" max="100" class="${d.taxa>=estado.alvo?'atingiu':''}"></progress></div>
    <div class="mat-vagas"><b>${n}</b> ${n===1?'questão':'questões'}</div>
    ${botao('ling-praticar','Treinar','secondary','',`data-i="${i}" aria-label="Treinar ${temasLing[i]}"`)}</div>`;
  }).join('')}
  <details class="mat-fontes"><summary>Como funciona a avaliação?</summary>
    <p>Você responde a uma questão intermediária de cada assunto. O segundo bloco traz uma questão mais difícil onde você acertou e uma básica onde errou. “Não sei” conta como erro.</p>
    <p>O simulado mantém 5 questões do idioma e distribui as outras 40 entre os nove temas. O sorteio considera seu desempenho, o foco escolhido e as questões disponíveis fora das duas últimas provas. O painel mostra a próxima composição, que pode mudar depois de um treino.</p>
    <p>O banco reúne 135 questões em português, 15 de inglês e 15 de espanhol. Os textos são autorais e os temas seguem a ${externo('https://download.inep.gov.br/enem/outros_documentos/enem_matriz_referencia.pdf','matriz de referência do Inep')}. Os pesos e níveis são escolhas de treino. O aplicativo não calcula a TRI.</p>
  </details>
 </section>
 <div class="mat-lower">
  <section class="card"><h2>${ic('target',22)}Caderno de erros</h2>
   <p>${pendentes.length?`${pendentes.length} ${pendentes.length===1?'questão para refazer':'questões para refazer'}. Revise até cinco por vez. Cada acerto retira uma questão da lista ao concluir o treino.`:'Aqui aparecem questões que você errou ou deixou em branco nos assuntos ativos.'}</p>
   ${pendentes.length?botao('ling-rever','Refazer erros','secondary','play'):''}
   <div class="mat-erros">${causasLing.map((c,i)=>`<div><b>${causas[i]}</b><span>${c}</span></div>`).join('')}</div>
   ${causas[maior]?`<div class="note"><b>${causasLing[maior]}</b><p>${conselhosLing[maior]}</p></div>`:'<small>Ao revisar, marque onde teve dificuldade. As marcações dos dois idiomas ficam neste resumo.</small>'}
   <div class="actions"><a href="#cronograma" class="link">Ver cronograma</a></div>
  </section>
  <section class="card"><h2>${ic('time',22)}Histórico de Linguagens</h2>
   <div class="mat-scroll">${historico.map(h=>{
     const sim=h.modo==='ling',idx=(sim?estado.simulados:l.historico).indexOf(h);
     return `<button class="history" data-cmd="${sim?'sim-historico':'ling-historico'}" data-i="${idx}"><span><strong>${nomeLing(h)}</strong><small>${data(new Date(h.data),{day:'numeric',month:'short',year:'numeric'})}</small></span><b>${h.itens.filter(acertoLing).length}/${h.itens.length}</b></button>`;
   }).join('')||'<p>Conclua uma atividade para rever suas respostas aqui.</p>'}</div>
  </section>
 </div>`;
}
function textoLing(base,mostrar=false){
 const fonte=esc(base.trecho).replace(/\[([^\]]+)\]/g,mostrar?'<mark>$1</mark>':'$1').replaceAll(' / ','<br>');
 return `<blockquote class="ling-texto" lang="${base.tema===9?'en':base.tema===10?'es':'pt-BR'}">${fonte}</blockquote>`;
}
function motivoLing(q,lugar,pos){
 if(acertoLing(q))return '';
 return `<div class="mat-causa" role="group" aria-label="Motivo do erro"><b>Onde você teve dificuldade?</b>
  <div>${causasLing.map((nome,i)=>botao('ling-motivo',nome,'secondary','',`data-i="${i}" data-lugar="${lugar}" data-pos="${pos}" aria-pressed="${q.motivo===i}"`)).join('')}</div>
  ${q.motivo!=null?`<p>${conselhosLing[q.motivo]}</p>`:''}</div>`;
}
function correcaoLing(q,lugar,pos){
 const b=bancoLing[q.id],j=letras.indexOf(q.resposta);
 return `${lugar!=='prova'?`<p>Sua resposta · <b>${j<0?'Não sei':q.resposta+' · '+b.opcoes[q.ordem[j]]}</b></p>`:''}
  <div class="note"><b>Resposta ${q.correta} · ${b.opcoes[0]}</b><p>${b.explica}</p></div>
  <small>${temasLing[b.tema]} · ${niveisLing[b.nivel]} · Texto autoral</small>${motivoLing(q,lugar,pos)}`;
}
function treinoLing(r){
 const q=r.itens[r.pos],b=bancoLing[q.id],fim=r.pos+1===r.total;
 return `<section class="card quiz mat-quiz">
  <div class="between"><div class="row">${etiqueta(1)}<div><strong>${nomeLing(r)}</strong><small>Questão ${r.pos+1} de ${r.total}</small></div></div>${botao('ling-painel','Salvar e sair','link')}</div>
  <progress value="${r.pos+1}" max="${r.total}" aria-label="Progresso do treino"></progress>
  <div class="between"><span class="pill">${temasLing[b.tema]}</span><small>${niveisLing[b.nivel]}</small></div>
  ${textoLing(b,!!q.resposta)}
  <p class="question">${b.texto}</p>
  ${q.resposta?`<h3 class="${acertoLing(q)?'certo':'errado'}">${acertoLing(q)?'Você acertou!':'Vamos revisar'}</h3>
    ${correcaoLing(q,'treino',r.pos)}
    <div class="actions">${botao('ling-proxima',fim?'Ver resultado':'Próxima questão')}</div>`:
    `<div class="choices">${q.ordem.map((k,i)=>`<button data-cmd="ling-escolher" data-i="${i}" aria-pressed="${q.escolha===i}"><b>${letras[i]}</b><span>${b.opcoes[k]}</span></button>`).join('')}</div>
    <div class="between quizFoot">${botao('ling-pular','Não sei','link')}${botao('ling-confirmar','Conferir','primary','',q.escolha==null?'disabled':'')}</div>`}
  </section><p class="hint">${q.resposta?'O trecho destacado ajuda a justificar a resposta.':'Leia a pergunta e procure a pista no texto antes de marcar sua resposta.'}</p>`;
}
function distribuicaoLing(r){
 return `<div class="mat-resumo">${temasLing.map((nome,i)=>{
  const grupo=r.itens.filter(q=>temaLing(q)===i);
  return grupo.length?`<div><span>${nome}</span><b>${grupo.filter(acertoLing).length}/${grupo.length}</b></div>`:'';
 }).join('')}</div><div class="actions"><a href="#linguagens" class="link">Ver painel de Linguagens</a></div>`;
}
function resultadoLing(r){
 const n=r.itens.filter(acertoLing).length,p=100*n/r.total,falta=Math.ceil(r.total*estado.alvo/100)-n;
 const erros=r.itens.filter(q=>!acertoLing(q));
 return `<div class="intro"><h1>${nomeLing(r)}</h1>${botao('ling-painel','Ver painel','secondary')}</div>
 <section class="card"><div class="between"><h2>${n} de ${r.total} acertos</h2><span class="pill">${formato(p)}%</span></div>
 <p>${nivel(p)} nesta rodada. ${falta>0?`Para atingir a meta de ${estado.alvo}%, tente acertar ${n+falta} de ${r.total}.`:'Você atingiu a meta de treino.'} ${erros.length?'Revise primeiro '+temasLing[temaLing(erros[0])]+'.':''}</p>
 ${distribuicaoLing(r)}
 <div class="actions">${botao(estado.simulado?.modo==='ling'?'sim-continuar':'sim-ling',estado.simulado?.modo==='ling'?'Continuar simulado':'Iniciar simulado','primary','sim')}
 ${pendentesLing().length?botao('ling-rever','Refazer erros','secondary'):''}</div></section>
 <section class="card mat-panel"><h2>${ic('book')}Revisão das respostas</h2>
 <div class="reviews">${r.itens.map((q,i)=>{
  const b=bancoLing[q.id],ok=acertoLing(q);
  return `<details><summary><span class="${ok?'certo':'errado'}">${ok?'✓':'×'} ${i+1}</span>${b.texto}</summary>${textoLing(b,true)}${correcaoLing(q,'resultado',i)}</details>`;
 }).join('')}</div></section>`;
}

function focoLing(){
 abrir('Ajustar foco de Linguagens',`<p>Defina a prioridade dos temas para os próximos simulados e para o cronograma. As cinco questões de língua estrangeira ficam reservadas.</p>
 <div class="mat-ajustes">${temasLing.slice(0,9).map((nome,i)=>`<label>${nome}<select id="peso-ling-${i}">${[[1,'Automático'],[1.8,'Priorizar'],[.55,'Reduzir']].map(([p,txt])=>`<option value="${p}" ${estado.ling.pesos[i]===p?'selected':''}>${txt}</option>`).join('')}</select></label>`).join('')}</div>
 <div class="actions">${botao('ling-salvar','Salvar ajustes','primary','save')}${botao('ling-auto','Tudo no automático','secondary')}</div>`,true);
}
function novoLing(tipo,i,trocar=false){
 const r=estado.ling.sessao;
 if(r&&!trocar){
   if(r.tipo===tipo&&(tipo==='praticar'?r.tema===i:r.idioma===estado.ling.idioma))return telaLing('treino');
   return abrir('Trocar de treino?',`<p>Você está fazendo “${nomeLing(r)}”. Começar outro treino descarta as respostas dessa atividade em andamento. Os simulados ficam salvos.</p>
   <div class="actions">${botao('ling-continuar','Continuar treino')}${botao('ling-trocar','Trocar de treino','secondary','',`data-tipo="${tipo}" data-i="${i}"`)}</div>`);
 }
 if(iniciarLing(tipo,i))return telaLing('treino');
 telaLing('painel');
}
function acaoLing(el){
 const {cmd,lugar,pos,tipo}=el.dataset,i=Number(el.dataset.i||0);
 const l=estado.ling,r=l.sessao,q=r?.itens[r.pos];
 switch(cmd){
   case 'ling-idioma':
     if(l.idioma===i)return;
     l.idioma=i;salvar();renderizar();
     document.querySelector('.ling-toggle [aria-pressed=true]')?.focus({preventScroll:true});
     return notificar(temasLing[i]+' para as próximas atividades.');
   case 'ling-ajustes':return focoLing();
   case 'ling-auto':for(let k=0;k<9;k++)$('#peso-ling-'+k).value='1';return;
   case 'ling-salvar':
     for(let k=0;k<9;k++)l.pesos[k]=Number($('#peso-ling-'+k).value);
     salvar();modal.close();renderizar();return notificar('Foco atualizado.');
   case 'ling-painel':return telaLing('painel');
   case 'ling-continuar':return telaLing('treino');
   case 'ling-praticar':case 'ling-avaliar':case 'ling-rever':return novoLing(cmd.slice(5),i);
   case 'ling-trocar':return novoLing(tipo,i,true);
   case 'ling-historico':revisaoLing=l.historico[i];return telaLing('resultado');
   case 'ling-escolher':
     q.escolha=i;salvar();
     el.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(el===b)));
     $('[data-cmd="ling-confirmar"]').disabled=false;return;
   case 'ling-pular':case 'ling-confirmar':
     if(q.resposta||(cmd==='ling-confirmar'&&q.escolha==null))return;
     q.resposta=cmd==='ling-pular'?'?':letras[q.escolha];
     salvar();return telaLing('treino');
   case 'ling-proxima':{
     const final=avancarLing();
     if(final){revisaoLing=final;return telaLing('resultado')}
     return telaLing('treino');
   }
   case 'ling-motivo':{
     const alvo=(lugar==='prova'?revisando:lugar==='treino'?r:revisaoLing).itens[Number(pos)];
     if(alvo.motivo===i)delete alvo.motivo;else alvo.motivo=i;
     salvar();
     el.closest('.mat-causa').outerHTML=motivoLing(alvo,lugar,pos);
     document.querySelector(`[data-cmd="ling-motivo"][data-lugar="${lugar}"][data-pos="${pos}"][data-i="${i}"]`)?.focus({preventScroll:true});return;
   }
 }
}
function blocoLing(s){
 const i=s.focoLing,d=dadosLing()[i];
 abrir(temasLing[i],`<div class="row">${etiqueta(1)}<b>Linguagens · 30 min</b></div>
 <p>${d.n?`Você acertou ${d.certos} das últimas ${d.n} questões neste assunto.`:'Comece identificando o que cada pergunta pede.'}</p>
 <ol><li><b>5 min</b> · Leia um trecho e localize duas palavras que revelem a intenção de quem escreve.</li><li><b>15 min</b> · Resolva cinco questões de ${temasLing[i].toLowerCase()}.</li><li><b>10 min</b> · Reveja as pistas destacadas e explique cada erro com suas palavras.</li></ol>
 <div class="actions">${botao('ling-praticar','Treinar agora','primary','play',`data-i="${i}"`)}${botao('concluir',s.feito?'Reabrir bloco':'Concluir bloco','secondary','check')}</div>`);
}
