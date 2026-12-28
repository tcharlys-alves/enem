'use strict';
const desenhos={
 flag:'<path d="M5 22V4q3-3 8-1 4 2 7 0v12q-3 2-7 0-4-2-8 0"/>',
 sim:'<path d="M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM8 8h.2M12 8h4M8 12h.2M12 12h4M8 16h.2M12 16h4"/>',
 home:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4m9-4v4M3 10h18m-13.5 4h.1m4.4 0h.1m4.4 0h.1m-9.1 3.5h.1m4.4 0h.1"/>',
 test:'<rect x="8" y="2" width="8" height="5" rx="1.5"/><path d="M8 4H6a2 2 0 0 0-2 2v14q0 2 2 2h12q2 0 2-2V6q0-2-2-2h-2m-8 10 3 3 5-6"/>',
 library:'<path d="M3 4v16M7 4v16M11 4v16m3-15 4-1 4 15-4 1z"/>',
 settings:'<path d="m9.4 3 .5-1h4.2l.5 2 2.3 1.4 2.2-.5 2.1 3.6-1.5 1.6v3.8l1.5 1.6-2.1 3.6-2.2-.5-2.3 1.4-.5 2H9.9l-.5-2-2.3-1.4-2.2.5-2.1-3.6 1.5-1.6v-3.8L2.8 8.5l2.1-3.6 2.2.5L9.4 4z"/><circle cx="12" cy="12" r="3.4"/>',
 spark:'<path d="M9.5 3.5c1.1 6.6 2.3 7.7 8 9-5.7 1.3-6.9 2.5-8 9-1.2-6.5-2.4-7.7-8-9 5.6-1.3 6.8-2.4 8-9ZM18 2v6m-3-3h6m-1 11v5m-2.5-2.5h5"/>',
 time:'<circle cx="12" cy="12" r="9.3"/><path d="M12 6.6v5.8l3.6 2.2"/>',
 target:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
 play:'<path d="M6 4.8Q6 2.5 8 3.7L20 11Q21.5 12 20 13L8 20.3Q6 21.5 6 19.2Z" fill="currentColor" stroke="none"/>',
 edit:'<path d="m14.5 5.5 4 4M3 21l4.5-1L21 6.5a1.6 1.6 0 0 0 0-2.3L19.8 3a1.6 1.6 0 0 0-2.3 0L4 16.5z"/>',
 pen:'<path d="M4 20l3-11 8-3 4 4-3 8-12 3m0-1 6-6m3-10 3-3 7 7-3 3z"/><circle cx="11" cy="13" r="1.4"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="2.5"/><path d="M8 6h8v3H8zm0 7h.2m3.7 0h.2m3.7 0h.2m-8 4.7h.2m3.7 0h.2m3.7-1v1.2"/>',
 book:'<path d="M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1zm10 1v15"/>',
 atom:'<circle cx="12" cy="12" r="1.2" fill="currentColor"/><ellipse cx="12" cy="12" rx="4.4" ry="11" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="4.4" ry="11" transform="rotate(-45 12 12)"/>',
 globe:'<circle cx="12" cy="12" r="9.6"/><ellipse cx="12" cy="12" rx="4.4" ry="9.6"/><path d="M2.5 12h19"/>',
 check:'<path d="m5 12 4.4 4.5L19 6.5"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',
 adjust:'<path d="M4 7h5m4 0h7M4 17h9m4 0h3"/><circle cx="11" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
 prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
 graph:'<path d="M5 20v-6m7 6V9m7 11V4" stroke-width="3.5"/>',
 info:'<circle cx="12" cy="12" r="9.6"/><path d="M12 11v6m0-10v.25"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.2"/><path d="m16 16 5 5"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',
 save:'<path d="M4 3h13l4 4v14H3V3Zm3 0v6h9V3m-9 18v-8h10v8"/>'
};
const ic=(i,t=20)=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${desenhos[i]}</svg>`;
const botao=(acao,txt,classe='primary',icone='',props='')=>`<button type="button" data-cmd="${acao}" class="${classe}" ${props}>${icone?ic(icone,18):''}${txt}</button>`;
const mini=(acao,ico,label)=>botao(acao,'','mini',ico,`aria-label="${label}" title="${label}"`);
const pag=[['inicio','Início','home'],['cronograma','Cronograma','cal'],['diagnostico','Diagnóstico','test'],['simulado','Simulado','sim'],['matematica','Matemática','calc'],['linguagens','Linguagens','book'],['provas','Provas do ENEM','library']];
const app=$('#app'), modal=$('#modal');
let dia=hoje(), tela='inicio', atual, treino, aviso, recorte='Todas', termo='';
const etiqueta=(a)=>`<span class="symbol ${areas[a].cor}">${ic(areas[a].icon,23)}</span>`;
const tipo=r=>r.modo?tituloSim(r):r.ano?`ENEM ${r.ano}`:'Diagnóstico';
const atrasado=()=>estado.teste?'Continuar diagnóstico':estado.historico.length?'Refazer diagnóstico':'Iniciar diagnóstico';
function notificar(msg){
 const toast=$('#toast');toast.textContent=msg;toast.classList.add('show');clearTimeout(aviso);
 aviso=setTimeout(()=>toast.classList.remove('show'),2600);
}
function abrir(titulo,html,larga=false){
 modal.className=larga?'larga':'';
 modal.innerHTML=`<div class="modalHead"><h2 id="dialogTitle">${titulo}</h2>${mini('fechar','close','Fechar')}</div>${html}`;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function navegar(onde){
 if(modal.open)modal.close();
 if(onde===tela&&location.hash==='#'+onde)rota();
 else location.hash=onde;
}
function rota(){
 pausarTempo();
 if(location.hash!=='#linguagens')vistaLing='painel';
 if(location.hash!=='#matematica')vistaMat='painel';
 if(location.hash!=='#simulado'||tela==='simulado')paginaSim='menu';
 if(modal.open)modal.close();
 if(tela!=='inicio' && location.hash==='#inicio')dia=hoje();
 tela=location.hash.slice(1);
 if(!pag.some(p=>p[0]===tela)&&tela!=='avaliacao')tela='inicio';
 if(tela==='avaliacao'&&!estado.teste)tela='diagnostico';
 renderizar();window.scrollTo(0,0);app.focus({preventScroll:true});
}
// Atualiza o cabeçalho e a tela selecionada pelo endereço.
function renderizar(){
 let base=tela==='avaliacao'?'diagnostico':tela;
 document.title=`${pag.find(p=>p[0]===base)[1]} • Ritmo ENEM`;
 $('#nav').innerHTML=pag.map(([rota,nome,ico])=>`<a href="#${rota}" ${base===rota?'aria-current="page"':''}>${ic(ico,19)}<span>${nome}</span></a>`).join('');
 const iniciais=estado.nome.trim().split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase();
 $('#user').innerHTML=mini('preferencias','settings','Configurações')+botao('preferencias',esc(iniciais),'avatar','','aria-label="Editar perfil"');
 app.innerHTML=({inicio,cronograma,diagnostico,provas,avaliacao,simulado,matematica,linguagens})[tela]();
 ligarTempo();
}
function desenhosHero(){
 return `<div class="art" aria-hidden="true"><svg class="doodles" viewBox="0 0 520 270" fill="none" stroke-linecap="round">
 <g stroke="#9775f6" stroke-width="3"><path d="M48 103q12 2 15-14 1 14 13 16-13 2-15 15-2-13-13-17Z" fill="#b69cff"/>
 <path d="m121 36 6 13m-10-3 14-6M455 184l15 4m-9 5 4-15M84 206l-3 14m-5-8 14 3"/>
 <path d="M392 42q11-2 13-16 3 15 13 17-12 2-13 16-2-15-13-17Z" fill="#fff" stroke-width="2"/>
 <path d="M12 165q-17 15 8 22t28-13q0-17-17-9t4 23q29 18 75-22" stroke-dasharray="6 7" stroke-width="2.5"/>
 <path d="M466 129q3 15 20 13m-18-27q9 12 26 9" stroke-width="4"/></g>
 <g fill="#a688fb"><circle cx="100" cy="62" r="4"/><circle cx="490" cy="81" r="4"/><circle cx="411" cy="237" r="5"/></g>
 </svg><img src="mascote.png" alt=""></div>`;
}
function banner(){
 const r=resumo(), parcial=estado.teste, pronto=r.total>0;
 const titulo=parcial?'Continue seu diagnóstico':pronto?r.faltam?'Seu foco é '+areas[r.ordem[0]].nome:'Meta de treino alcançada!':'Descubra seu nível no <span class="enem">ENEM<svg viewBox="0 0 120 14"><path d="M3 10Q45 -1 116 6Q73 4 16 12" stroke="#ffbb21" fill="none" stroke-width="4.5" stroke-linecap="round"/></svg></span>';
 const desc=parcial?`Você já respondeu ${parcial.itens.filter(i=>i.resposta!=null).length} de 16 questões. Continue de onde parou para ajustar seu plano.`:pronto?`Você acertou ${r.certos} de ${r.total} questões. ${r.faltam?`Com mais ${r.faltam} ${r.faltam===1?'acerto':'acertos'} em uma prova desse tamanho, você atinge sua meta de treino.`:'Continue praticando para manter seu desempenho nas quatro áreas.'}`:'Responda 16 questões e receba um cronograma de estudos personalizado para você.';
 return `<section class="hero"><div class="heroText"><div class="eyebrow">${ic('spark',17)}${parcial?'Em andamento':pronto?'Plano personalizado':'Diagnóstico inicial'}</div>
 <h2>${titulo}</h2><p>${desc}</p>
 <div class="heroActions">${pronto&&!parcial?botao('resultado','Ver meu desempenho','primary','graph')+botao('iniciar',atrasado(),'link'):botao('iniciar',atrasado(),'primary','play')+`<span class="metaTime">${ic('time',17)}${parcial?'Progresso salvo':'Cerca de 20 min'}</span>`}</div>
 </div>${desenhosHero()}</section>`;
}
function inicio(){
 return `<div class="intro"><h1>Olá, ${esc(estado.nome.split(' ')[0])}! <span class="hand" aria-hidden="true">👋</span></h1><div class="date">${ic('cal',18)}${cap(data(hoje(),{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</div></div>
 <section class="hero"><div class="heroText">
 <div class="eyebrow">${ic('sim',17)}45 questões<span class="anos-badge"> · ENEM 2010 a 2026</span></div>
 <h2>${estado.simulado?'Continue seu simulado':'Faça um simulado do <span class="enem">ENEM<svg viewBox="0 0 120 14"><path d="M3 10Q45 -1 116 6Q73 4 16 12" stroke="#ffbb21" fill="none" stroke-width="4.5" stroke-linecap="round"/></svg></span>'}</h2>
 <p>${estado.simulado?tituloSim(estado.simulado)+' · '+preenchidas(estado.simulado)+' de 45 respondidas. Suas respostas estão salvas.':'Faça a prova mista, treine Matemática ou Linguagens ou resolva um caderno azul do ENEM.'}</p>
 <div class="heroActions">${estado.simulado?botao('sim-continuar','Continuar prova','primary','play'):'<a class="primary" href="#simulado">'+ic('play',18)+'Fazer simulado</a>'}
 ${estado.teste||!resumo().total?botao('iniciar',estado.teste?'Continuar diagnóstico':'Diagnóstico rápido','link'):'<a class="link" href="#diagnostico">Meu desempenho</a>'}</div>
 </div>${desenhosHero()}</section>
 <div class="atalhos-estudo">
  <a class="mat-faixa" href="#matematica">${etiqueta(0)}<div><b>Matemática</b><small>500 questões · Treino de operações</small></div>${ic('next')}</a>
  <a class="mat-faixa" href="#linguagens">${etiqueta(1)}<div><b>Português e Linguagens</b><small>165 questões · Leitura e interpretação</small></div>${ic('next')}</a>
 </div>
 <div class="grid"><section class="card agenda">
 <div class="between"><h2>${ic('cal',23)}Meu cronograma</h2><a class="link" href="#cronograma">Ver semana</a></div>
 ${dias()}${blocos(dia)}</section>${metaCard()}</div>
 <section class="archiveHome"><div class="between"><h2>${ic('library',24)}Provas anteriores</h2><a href="#provas" class="link">Ver todas</a></div><div class="archives">${[2026,2025,2024].map(ficha).join('')}</div></section>`;
}
function grafico(){
 const ang=estado.meta*Math.PI/1000;
 const x=135-114*Math.cos(ang),y=132-114*Math.sin(ang);
 return `<div class="gauge" role="img" aria-label="Meta de ${estado.meta} pontos em uma escala de 0 a 1.000">
 <svg viewBox="0 0 270 167"><defs><linearGradient id="purple"><stop stop-color="#9864ff"/><stop offset="1" stop-color="#6138ed"/></linearGradient></defs>
 <path stroke="#edeaf7" stroke-width="19" fill="none" stroke-linecap="round" d="M21 132A114 114 0 0 1 249 132"/>
 <path stroke="url(#purple)" stroke-width="19" fill="none" stroke-linecap="round" d="M21 132A114 114 0 0 1 ${x} ${y}"/>
 ${Array.from({length:21},(_,i)=>`<path stroke="#d6d2e4" stroke-width="1.5" d="M39 132h${i%5?5:9}" transform="rotate(${i*9} 135 132)"/>`).join('')}
 <circle cx="${x}" cy="${y}" r="12" fill="#6239ec"/><circle cx="${x}" cy="${y}" r="7" fill="white"/>
 <text x="21" y="164">0</text><text x="249" y="164">1.000</text></svg>
 <div><strong>${estado.meta}</strong><span>pontos</span></div></div>`;
}
function metaCard(){
 const r=resumo(),bo=estado.boletim;
 return `<section class="card goal"><div class="between"><h2>${ic('target',24)}Minha meta</h2>${mini('metas','edit','Editar metas')}</div>
 ${grafico()}<div class="metric first"><span>Nível atual</span><strong class="pill">${nivel(r.p)}</strong></div>
 <div class="metric"><span>Meta de treino</span><strong>${estado.alvo}% de acertos</strong></div>
 ${bo?`<div class="metric"><span>Média informada</span><strong>${pontos(mediaBoletim())} pts</strong></div>`:''}
 <button class="subtle" data-cmd="${r.total?'resultado':'entender'}">${ic(r.total?'graph':'info',17)}${r.total?'Analisar resultados':'Como funciona a avaliação?'}</button></section>`;
}
function dias(){
 return `<div class="week">${nomesDias.map((n,i)=>{
 const d=mover(inicioSemana(dia),i), mesmo=iso(dia)===iso(d);
 return `<button data-cmd="dia" data-i="${i}" aria-pressed="${mesmo}" aria-label="${data(d,{weekday:'long',day:'numeric',month:'long'})}" class="${mesmo?'active':''}"><span>${n}</span><b>${d.getDate()}</b></button>`;
 }).join('')}</div>`;
}
function blocos(d){
 const sessoes=plano(d);
 return `<div class="tasks">${sessoes.map((s,i)=>`<div class="task ${s.feito?'done':''}">
 <button class="taskName" data-cmd="bloco" data-day="${iso(d)}" data-i="${i}">${etiqueta(s.a)}<span><b>${areas[s.a].nome}</b><small>${tituloBloco(s)}</small></span></button>
 <span class="metaTime">${ic('time',16)}30 min</span>
 <button class="tick" role="checkbox" aria-checked="${s.feito}" aria-label="Concluir ${tituloBloco(s)}" data-cmd="marcar" data-day="${iso(d)}" data-i="${i}">${ic('check',16)}</button></div>`).join('')||`<div class="rest"><strong>Dia de descanso</strong><p>Seu plano está livre neste dia.</p>${botao('ajustar','Alterar dias de estudo','link')}</div>`}</div>`;
}
function cronograma(){
 const inicio=inicioSemana(dia),semana=nomesDias.map((_,i)=>mover(inicio,i)),total=semana.flatMap(plano),feitos=total.filter(s=>s.feito).length;
 return `<div class="intro"><h1>Meu cronograma</h1>${botao('ajustar','Ajustar rotina','secondary','adjust')}</div>
 <section class="card weekCard"><div class="between"><div class="row">${mini('anterior','prev','Semana anterior')}<b>${data(inicio,{day:'numeric',month:'short'})} a ${data(semana[6],{day:'numeric',month:'short',year:'numeric'})}</b>${mini('proxima','next','Próxima semana')}</div>${botao('hoje','Hoje','link')}</div>
 ${dias()}<div class="between"><span>${feitos} de ${total.length} blocos concluídos</span><b>${duracao(total.length*30)} na semana</b></div><progress value="${feitos}" max="${total.length}" aria-label="Progresso semanal"></progress></section>
 <div class="grid"><section class="card"><h2>${ic('cal',23)}${cap(data(dia,{weekday:'long',day:'numeric',month:'long'}))}</h2>${blocos(dia)}</section>
 <section class="card focus"><h2>${ic('spark',22)}Plano da semana</h2><p>${resumo().total?`Seu último resultado define a prioridade. Os erros orientam as revisões. Os treinos e os ajustes de foco orientam os blocos de Matemática e Linguagens.`:'Faça o diagnóstico geral para dar mais tempo às áreas que precisam de reforço. Os treinos de Matemática e Linguagens ajustam os assuntos dos seus blocos.'}</p>
 ${areas.map((a,i)=>`<div class="metric"><span><i class="dot ${a.cor}"></i>${a.nome}</span><strong>${duracao(total.filter(s=>s.a===i).length*30)}</strong></div>`).join('')}</section></div>
 <h2 class="space">Visão da semana</h2><div class="card overview">${semana.map((d,i)=>`<button data-cmd="verDia" data-i="${i}"><strong>${nomesDias[i]}, ${d.getDate()}</strong><span>${plano(d).map(s=>`<span class="short ${areas[s.a].cor}">${s.feito?'✓ ':''}${areas[s.a].nome}</span>`).join('')||'Descanso'}</span></button>`).join('')}</div>`;
}
function ficha(ano){
 const r=estado.provas[ano], t=temas[ano-2010];
 return `<article class="card edition"><div class="row"><span class="cover c${ano%3}">${ic('book',22)}${ano}</span><div><h3>ENEM ${ano}</h3><small>${r?`${total(r.notas).certos} de ${total(r.notas).total} acertos`:'Aplicação regular'}</small></div></div>
 <p><b>Redação</b><br>${t[0]}</p>
 <div class="row"><a href="${urlAno(ano)}" target="_blank" rel="noopener" class="link">Provas e gabaritos</a>${botao('edicao','Detalhes','secondary','',`data-ano="${ano}"`)}</div></article>`;
}
function provas(){
 return `<div class="intro"><h1>Provas do ENEM</h1><a class="link" target="_blank" rel="noopener" href="${inep}">Acervo do Inep</a></div>
 <p class="desc">Consulte as provas e os gabaritos oficiais. Em Detalhes, registre seus acertos ou treine a redação.</p>
 <div class="filters"><label class="search">${ic('search',19)}<input type="search" id="buscar" aria-label="Buscar ano ou tema" placeholder="Buscar ano ou tema de redação" value="${esc(termo)}"></label>
 <select aria-label="Filtrar provas" id="filtro">${['Todas','Com resultado','Sem resultado'].map(k=>`<option ${recorte===k?'selected':''}>${k}</option>`).join('')}</select></div>
 <div class="archives" id="edicoes">${edicoes()}</div>`;
}
function edicoes(){
 const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 return temas.map((t,i)=>i+2010).reverse().filter(y=>normal(`ENEM ${y} ${temas[y-2010][0]}`).includes(normal(termo.trim()))&&(recorte==='Todas'||Boolean(estado.provas[y])===(recorte==='Com resultado'))).map(ficha).join('')||'<p>Nenhuma edição encontrada. Tente outro ano ou tema.</p>';
}
function edicao(y){
 const r=estado.provas[y];
 abrir(`ENEM ${y}`,`<p class="muted">Aplicação regular • Tema de redação resumido</p><h3>${temas[y-2010][0]}</h3>
 <div class="actions"><a class="primary" href="${urlAno(y)}" target="_blank" rel="noopener">Provas e gabaritos do Inep</a>${botao('escrever','Treinar redação','secondary','pen',`data-ano="${y}"`)}</div>
 <div class="actions">${botao('sim-edicao','Simular 45 questões deste ano','subtle','sim',`data-ano="${y}"`)}</div><hr><h3>${r?'Editar resultado':'Registrar acertos'}</h3><p>Confira o gabarito da cor do seu caderno e informe os acertos nas quatro áreas. Ajuste o total se houver anulações.</p>
 <form id="manual" data-ano="${y}"><div class="marks labels"><span>Área</span><span>Acertos</span><span>Total</span></div>
 ${areas.slice(0,4).map((a,i)=>`<div class="marks">${a.nome}<input required type="number" inputmode="numeric" aria-label="Acertos em ${a.nome}" name="n${i}" min="0" max="45" value="${r?.notas[i].certos??''}"><input required type="number" name="t${i}" aria-label="Total em ${a.nome}" inputmode="numeric" min="1" max="45" value="${r?.notas[i].total??45}"></div>`).join('')}
 <p class="error" role="alert"></p><div class="actions"><button class="primary">Salvar resultado</button>${r?botao('excluir','Remover registro','link','',`data-ano="${y}"`):''}</div></form>`,true);
}
function redacao(y,sessao=false){
 const t=temas[y-2010];
 abrir(`Redação do ENEM ${y}`,`<div class="note"><strong>${t[0]}</strong><p>${t[1]}</p></div>
 <p>Leia a proposta completa no <a class="link" href="${urlAno(y)}" target="_blank" rel="noopener">caderno oficial</a>. Em 30 minutos, defina uma tese, esboce dois argumentos e planeje uma intervenção que respeite os direitos humanos.</p>
 <label>Seu rascunho<textarea rows="8" id="rascunho" data-ano="${y}" placeholder="Escreva sua tese aqui…">${esc(estado.redacoes[y]||'')}</textarea></label><small id="autosave">Rascunho local com salvamento automático. Sem correção automática.</small>
 <details><summary>Roteiro de revisão</summary><ol><li>Revise a escrita formal e a pontuação.</li><li>Confira se a tese responde ao tema e se o repertório ajuda a defendê-la.</li><li>Organize os argumentos com exemplos e explicações.</li><li>Conecte os parágrafos sem repetir sempre o mesmo termo.</li><li>Explique quem vai agir, o que fará, como, com qual finalidade e detalhe a proposta.</li></ol></details>
 <div class="actions">${sessao?botao('concluir',atual.feito?'Reabrir bloco':'Concluir bloco','primary','check'):botao('fechar','Concluir rascunho','primary','save')}</div>`,true);
}
function bloco(s){
 atual=s;
 if(s.a===4)return redacao(s.ano,true);
 if(s.focoLing!=null)return blocoLing(s);
 if(s.focoMat!=null){
   const tema=assuntosMat[s.focoMat],d=dadosMat()[s.focoMat];
   return abrir(tema,`<div class="row">${etiqueta(0)}<b>Matemática · 30 min</b></div>
    <p>${d.n?`Você acertou ${d.certos} de ${d.n} questões recentes neste assunto.`:'Este assunto foi escolhido pelo seu plano de estudo.'}</p>
    <ol><li><b>5 min</b> · Relembre o que a questão pede e quais unidades aparecem.</li><li><b>15 min</b> · Resolva cinco questões de ${tema.toLowerCase()}.</li><li><b>10 min</b> · Revise seus erros e anote o motivo.</li></ol>
    <div class="actions">${botao('mat-praticar','Treinar agora','primary','play',`data-i="${s.focoMat}"`)+botao('concluir',s.feito?'Reabrir bloco':'Concluir bloco','secondary','check')}</div>`);
 }
 let top=topicos[s.t];
 abrir(top.nome,`<div class="row">${etiqueta(s.a)}<div><b>${areas[s.a].nome}</b><small>Bloco de 30 minutos</small></div></div>
 <div class="note"><b>Como resolver</b><p>${top.dica}</p></div>
 <ol><li><b>5 min</b> · Releia a dica e crie um exemplo.</li><li><b>15 min</b> · Resolva as três questões no seu ritmo.</li><li><b>10 min</b> · Refaça os erros e explique seu raciocínio no caderno.</li></ol>
 ${estado.praticas[s.t]?`<p>Último treino neste tópico · ${estado.praticas[s.t].certos} de 3 acertos</p>`:''}
 <div class="actions">${botao('praticar','Praticar agora','primary','play')}${botao('concluir',s.feito?'Reabrir bloco':'Concluir bloco','secondary','check')}</div>`);
}
function alternativas(item){
 const q=banco[item.id];
 return `<p class="question">${q.texto}</p><div class="choices">${item.ordem.map((op,i)=>`<button data-cmd="opcao" data-op="${op}" aria-pressed="${item.resposta===op}"><b>${'ABCDE'[i]}</b><span>${q.opcoes[op]}</span></button>`).join('')}</div>`;
}
function praticar(){
 const p=treino.pos, item=treino.itens[p];
 if(!item){
  const certos=treino.itens.filter(i=>i.resposta===0).length;
  estado.praticas[atual.t]={certos,data:Date.now()};salvar();
  abrir(`Você acertou ${certos} de 3`, `<p>${certos===3?'Você concluiu os três desafios.':'Revise as explicações e tente fazer as contas ou justificar cada alternativa no caderno.'} Este treino serve para revisão e fica separado do diagnóstico.</p>${correcao(treino.itens)}<div class="actions">${botao(atual.feito?'fechar':'concluir',atual.feito?'Fechar':'Concluir bloco')}${botao('praticar','Repetir','secondary')}</div>`,true);return;
 }
 abrir(`Treino • ${p+1} de 3`,`${alternativas(item)}<div class="actions">${botao('responder','Conferir','primary','','disabled')}</div>`,true);
}
function avaliacao(){
 const t=estado.teste,item=t.itens[t.pos],q=banco[item.id];
 return `<section class="card quiz"><div class="between"><div class="row">${etiqueta(q.area)}<div><strong>${areas[q.area].nome}</strong><small>Questão ${t.pos+1} de 16</small></div></div>${botao('pausar','Salvar e sair','link')}</div>
 <progress value="${t.pos+1}" max="16" aria-label="Questão atual"></progress>${alternativas(item)}
 <div class="between quizFoot">${botao('voltar','Anterior','secondary','',t.pos===0?'disabled':'')}${botao('naosei','Não sei','link','',`aria-pressed="${item.resposta===-1}"`)}${botao('avancar',t.pos===15?'Ver resultado':'Próxima','primary','',item.resposta==null?'disabled':'')}</div></section>
 <p class="hint">Questões autorais • Se marcar “Não sei”, a questão conta como erro e entra na revisão.</p>`;
}
function correcao(itens){
 return `<div class="reviews">${itens.map((item,i)=>{
 const q=banco[item.id];
 return `<details><summary><span class="${item.resposta===0?'certo':'errado'}">${item.resposta===0?'✓':'×'} ${i+1}</span> ${topicos[q.t].nome}</summary><p>${q.texto}</p><p><strong>Sua resposta</strong> · ${q.opcoes[item.resposta]??'Não sei'}</p>${item.resposta!==0?`<p class="certo"><b>Correta</b> · ${q.opcoes[0]}</p>`:''}<p>${q.explica}</p></details>`;
 }).join('')}</div>`;
}
function relatorio(registro){
 const r=resumo(registro);
 return `<div class="between"><h2>${tipo(registro)}</h2><span class="pill">${nivel(r.p)}</span></div>
 <div class="number">${formato(r.p)}% <small>${r.certos} de ${r.total} acertos</small></div>
 <p>${r.faltam?`Para chegar a ${estado.alvo}% em uma prova desse tamanho, tente acertar <strong>${r.certos+r.faltam} de ${r.total}</strong>. ${r.faltam===1?"Falta":"Faltam"} ${r.faltam} ${r.faltam===1?'acerto':'acertos'}.`:`Meta de ${estado.alvo}% atingida neste treino. Mantenha a prática com novas questões.`} Nível-alvo · <b>${nivel(estado.alvo)}</b>.</p>
 ${r.notas.map(({certos,total},i)=>{
 if(!total)return '';
 const n=Math.ceil(estado.alvo*total/100)-certos;
 return `<div class="areaScore ${areas[i].cor}"><div class="between"><b>${areas[i].nome}</b><span>${certos}/${total} · ${formato(certos*100/total)}%</span></div><progress value="${certos}" max="${total}" aria-label="${areas[i].nome}"></progress><small>${nivel(100*certos/total)} · ${n>0?`Mais ${n} para atingir a meta na área`:'Meta da área atingida'}</small></div>`;
 }).join('')}
 ${r.faltam?`<div class="note"><b>Priorize ${areas[r.ordem[0]].nome}</b><p>${r.registro.modo?'Use o gabarito do simulado para localizar seus erros e refaça essas questões antes da próxima rodada.':r.registro.itens?.filter(i=>i.resposta!==0&&banco[i.id].area===r.ordem[0]).map(i=>topicos[banco[i.id].t].nome).join(' • ')||'Refaça as questões que errou, identifique o assunto e explique sua solução por escrito.'}</p></div>`:''}
 <small>Indicador de treino baseado nesta amostra. A dificuldade varia entre rodadas. ${botao('entender','Entenda os critérios','link')}</small>`;
}
function diagnostico(){
 let r=resumo(), b=estado.boletim;
 return `<div class="intro"><h1>Diagnóstico</h1>${r.total?botao('iniciar',atrasado(),'primary','play'):''}</div>
 ${!r.total?banner():''}
 <div class="grid diagGrid"><section class="card">${r.total?relatorio(r.registro)+`<div class="actions"><a class="primary" href="#cronograma">Ver cronograma ajustado</a>${r.registro.itens?botao('revisar','Revisar respostas','secondary','','data-indice="0"'):''}</div>`:`<h2>${ic('test',23)}Como funciona</h2><p>Resolva quatro questões de cada área. As respostas ajustam a dificuldade das próximas questões da mesma área.</p><p>Você pode pausar e continuar neste navegador. No fim, confira as explicações e veja quais assuntos revisar primeiro.</p>${botao('entender','Ver critérios de avaliação','link')}`}</section>
 <div class="stack"><section class="card"><div class="between"><h2>${ic('target',23)}Meta de ${estado.meta} pontos</h2>${mini('metas','edit','Editar metas')}</div>
 ${b?`<div class="number">${pontos(mediaBoletim())} <small>média simples</small></div><p>${distanciaBoletim()}</p>`:`<p>Se já fez o ENEM, informe as cinco notas do seu boletim para calcular a distância até a meta em pontos.</p>`}
 ${botao('boletim',b?'Editar boletim':'Informar notas do ENEM','secondary','edit')}</section>
 <section class="card"><h2>${ic('time',22)}Histórico</h2>${listas().map((reg,i)=>`<button class="history" data-cmd="revisar" data-indice="${i}"><span><strong>${tipo(reg)}</strong><small>${data(new Date(reg.data),{day:'2-digit',month:'short',year:'numeric'})}</small></span><b>${formato(total(reg.notas).p)}%</b></button>`).join('')||'<p>Seu primeiro resultado aparecerá aqui.</p>'}</section></div></div>`;
}
function criterios(){
 abrir('Como funciona a avaliação?',`<p>Seu nível vem do percentual de acertos do último diagnóstico, simulado ou prova registrada. Em um simulado por área, o nível reflete apenas a matéria escolhida. Cada exercício tem o mesmo peso. A amostra é curta e serve para orientar a próxima revisão.</p>
 <div class="note">Inicial · abaixo de 40%<br>Básico · de 40% a menos de 60%<br>Intermediário · de 60% a menos de 75%<br>Avançado · de 75% a menos de 90%<br>Excelente · 90% ou mais</div>
 <p>A meta de treino é independente da nota desejada. O ENEM usa a Teoria de Resposta ao Item (TRI) nas provas objetivas. Um mesmo total de acertos pode gerar notas diferentes.</p>
 <p>Para comparar pontos, use a média simples das cinco notas de um boletim. Cursos com pesos próprios podem ter outra média. A redação fica fora do diagnóstico objetivo.</p>
 <a class="link" target="_blank" rel="noopener" href="${guiaTRI}">Guia de notas do Inep</a><div class="actions">${botao('boletim','Informar meu boletim','secondary')}</div>`);
}
function mediaBoletim(){return estado.boletim.reduce((s,x)=>s+x,0)/5}
function distanciaBoletim(){
 const n=Number((estado.meta-mediaBoletim()).toFixed(2));
 return n>0?`${n===1?"Falta 1 ponto":"Faltam "+pontos(n)+" pontos"} na média simples para a meta.`:`Sua média simples atingiu a meta.`;
}
const rodape=`<div class="actions"><button class="primary">Salvar alterações</button>${botao('fechar','Cancelar','secondary')}</div>`;
function formMetas(){
 return `<div class="two"><label>Nota desejada<input type="number" inputmode="numeric" name="meta" required min="1" max="1000" value="${estado.meta}"></label>
 <label>Meta de acertos (%)<input type="number" inputmode="numeric" name="alvo" required min="1" max="100" value="${estado.alvo}"></label></div><small>As metas são independentes. O percentual de acertos não prevê a nota da TRI.</small>`;
}
function ajustes(){
 abrir('Ajustar rotina',`<form id="rotina"><fieldset><legend>Dias de estudo</legend><div class="choose">${nomesDias.map((n,i)=>`<label><input type="checkbox" name="dias" value="${i}" ${estado.dias.includes(i)?'checked':''}><span>${n}</span></label>`).join('')}</div></fieldset>
 <label>Tempo por dia<select name="tempo">${[30,60,90,120,150,180].map(n=>`<option value="${n}" ${n===estado.tempo?'selected':''}>${duracao(n)}</option>`).join('')}</select></label>
 <p>O plano distribui blocos de 30 minutos. Os blocos concluídos ficam salvos mesmo se você ocultar um dia.</p><p class="error" role="alert"></p>${rodape}</form>`);
}
function preferencias(){
 abrir('Configurações',`<form id="config"><label>Nome ou apelido<input name="nome" value="${esc(estado.nome)}" maxlength="30" required autocomplete="given-name"></label>${formMetas()}${rodape}</form><hr>
 <div class="between">${botao('ajustar','Ajustar rotina','link','cal')}${botao('boletim','Meu boletim','link','edit')}</div><div class="actions">${botao('mat-ajustes','Foco de Matemática','link','calc')}${botao('ling-ajustes','Foco de Linguagens','link','book')}</div><p>Seus dados ficam neste navegador. Limpar os dados do site apaga seu progresso.</p>`);
}
function boletim(){
 abrir('Notas do meu boletim',`<p>Informe as notas em pontos para comparar a média simples com sua meta. Os acertos e o cronograma ficam separados desse cálculo.</p><form id="notas">
 ${areas.map((a,i)=>`<label class="marks boletim">${a.nome}<input inputmode="decimal" required name="b${i}" value="${estado.boletim?String(estado.boletim[i]).replace('.',','):''}" placeholder="0 a 1000"></label>`).join('')}
 <p class="error" role="alert"></p>${rodape}${estado.boletim?botao('limparNotas','Remover notas','link'):''}</form>`);
}
function enviar(e){
 e.preventDefault();const f=e.target,fd=new FormData(f);
 const erro=msg=>f.querySelector('.error').textContent=msg;
 let msg='Alterações salvas';
 if(f.id==='rotina'){
  const ds=fd.getAll('dias').map(Number);
  if(!ds.length)return erro('Escolha pelo menos um dia de estudo.');
  estado.dias=ds;estado.tempo=Number(fd.get('tempo'));
  if(!ds.includes(diaDaSemana(dia)))dia=mover(inicioSemana(dia),ds[0]);
 }else if(f.id==='config'||f.id==='metas'){
  if(f.id==='config')estado.nome=fd.get('nome').trim().replace(/\s+/g,' ')||estado.nome;
  estado.meta=Number(fd.get('meta'));estado.alvo=Number(fd.get('alvo'));
 }else if(f.id==='notas'){
  const entradas=areas.map((a,i)=>fd.get('b'+i).trim().replace(',','.'));
  if(entradas.some(v=>!/^\d{1,4}(\.\d)?$/.test(v)||Number(v)>1000))return erro('Digite notas entre 0 e 1000, com uma casa decimal.');
  estado.boletim=entradas.map(Number);
  msg='Média de '+pontos(mediaBoletim())+' pontos. '+distanciaBoletim();
 }else if(f.id==='manual'){
  const ano=Number(f.dataset.ano),notas=areas.slice(0,4).map((_,i)=>({certos:Number(fd.get('n'+i)),total:Number(fd.get('t'+i))}));
  if(notas.some(n=>n.certos>n.total))return erro('Os acertos não podem superar o total de questões da área.');
  estado.provas[ano]={ano,notas,data:Date.now()};msg='Resultado salvo e plano atualizado';
 }
 salvar();modal.close();renderizar();notificar(msg);if(f.id==='manual'||f.id==='notas')navegar('diagnostico');
}
// Um único listener atende os botões das telas e dos diálogos.
function clicar(e){
 const el=e.target.closest('[data-cmd]');
 if(!el||el.disabled)return;
 const {cmd,day}=el.dataset,i=Number(el.dataset.i),ano=Number(el.dataset.ano);
 const atualizar=()=>{salvar();modal.close();renderizar()};
 if(cmd.startsWith('sim-'))return acaoSimulado(el);
 if(cmd.startsWith('mat-'))return acaoMat(el);
 if(cmd.startsWith('ling-'))return acaoLing(el);
 switch(cmd){
 case 'preferencias':return preferencias();
 case 'fechar':return modal.close();
 case 'metas':return abrir('Editar metas',`<form id="metas">${formMetas()}${rodape}</form>`);
 case 'ajustar':return ajustes();
 case 'entender':return criterios();
 case 'boletim':return boletim();
 case 'limparNotas':estado.boletim=null;return atualizar();
 case 'edicao':return edicao(ano);
 case 'escrever':return redacao(ano);
 case 'excluir':return abrir('Remover resultado?',`<p>O registro de acertos do ENEM ${ano} será apagado. Seu rascunho de redação será mantido.</p><div class="actions">${botao('remover','Remover resultado','primary','',`data-ano="${ano}"`)}${botao('fechar','Cancelar','secondary')}</div>`);
 case 'remover':delete estado.provas[ano];return atualizar();
 case 'dia':case 'verDia':
  dia=mover(inicioSemana(dia),i);renderizar();
  if(cmd==='verDia')window.scrollTo(0,0);
  else $('.week .active').focus({preventScroll:true});return;
 case 'proxima':case 'anterior':case 'hoje':dia=cmd==='hoje'?hoje():mover(dia,cmd==='proxima'?7:-7);return renderizar();
 case 'bloco':case 'marcar':{
   const s=plano(new Date(day+'T12:00:00'))[i];
   if(cmd==='bloco')return bloco(s);
   alternar(s);renderizar();document.querySelectorAll('.tick')[i]?.focus({preventScroll:true});return;
 }
 case 'concluir':alternar(atual);atualizar();return notificar(atual.feito?'Bloco reaberto':'Bloco concluído!');
 case 'praticar':treino={pos:0,itens:[0,1,2].map(d=>itemTeste(atual.t*3+d))};return praticar();
 case 'opcao':{
   const pratica=el.closest('dialog'),t=pratica?treino:estado.teste;
   t.itens[t.pos].resposta=Number(el.dataset.op);
   el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===el));
   if(!pratica){salvar();$('[data-cmd="naosei"]').setAttribute('aria-pressed','false')}
   $(pratica?'[data-cmd="responder"]':'[data-cmd="avancar"]').disabled=false;return;
 }
 case 'responder':{
  const item=treino.itens[treino.pos],q=banco[item.id];
  abrir(item.resposta===0?'Resposta correta!':'Vamos revisar',`<p>${q.texto}</p><div class="note"><b>${q.opcoes[0]}</b><p>${q.explica}</p></div><div class="actions">${botao('continuar',treino.pos===2?'Ver resumo':'Próxima questão')}</div>`,true);return;
 }
 case 'continuar':treino.pos++;return praticar();
 case 'iniciar':if(!estado.teste)novoTeste();return navegar('avaliacao');
 case 'pausar':return navegar('diagnostico');
 case 'voltar':estado.teste.pos=Math.max(0,estado.teste.pos-1);salvar();return rota();
 case 'naosei':estado.teste.itens[estado.teste.pos].resposta=-1;salvar();renderizar();$('[data-cmd="avancar"]').focus({preventScroll:true});return;
 case 'avancar':avancar();return estado.teste?rota():navegar('diagnostico');
 case 'resultado':return navegar('diagnostico');
 case 'revisar':{
  const reg=listas()[Number(el.dataset.indice)];
  if(reg.modo)return abrirResultado(reg);
  abrir(`Resultado • ${data(new Date(reg.data))}`,relatorio(reg)+(reg.itens?`<h3 class="space">Resoluções</h3>${correcao(reg.itens)}`:botao('edicao','Editar resultado','secondary','edit',`data-ano="${reg.ano}"`)),true);return;
 }
 }
}
document.addEventListener('click',clicar);
document.addEventListener('submit',enviar);
document.addEventListener('input',({target:t})=>{
 if(t.id==='buscar'){termo=t.value;$('#edicoes').innerHTML=edicoes()}
 if(t.id==='filtro'){recorte=t.value;$('#edicoes').innerHTML=edicoes()}
 if(t.id==='rascunho'){
  estado.redacoes[t.dataset.ano]=t.value;salvar();
  $('#autosave').textContent=$('#memory').hidden?'Rascunho salvo neste navegador.':'Armazenamento indisponível. Copie o texto antes de sair.';
 }
});
modal.addEventListener('click',e=>{
 if(e.target!==modal)return;const r=modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
});
window.addEventListener('hashchange',rota);
salvar();rota();
