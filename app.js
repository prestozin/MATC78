const modules = [
  {id:1,title:"Todo mundo tem uma história",tag:"IDENTIDADE E DIVERSIDADE",description:"Conheça a riqueza das nossas origens e o valor de cada pessoa.",icon:"✺",tone:"#fce9df",color:"#c47a5d",time:"10 min",stages:[
    {title:"Cada pessoa é única",body:"Pessoas têm histórias, costumes, aparências, famílias e experiências diferentes. Essas diferenças fazem parte de quem somos e tornam nossa comunidade mais rica. Ninguém é melhor ou pior por ser diferente.",callout:"Diversidade é reconhecer, respeitar e valorizar as diferenças entre as pessoas."},
    {title:"Muitas culturas, muitas contribuições",body:"A cultura brasileira foi construída por muitos povos. Os povos indígenas já habitavam este território muito antes da chegada dos europeus. Os povos africanos e seus descendentes também contribuíram profundamente para nossa língua, culinária, música, conhecimentos e formas de viver.",callout:"A história do Brasil tem muitas vozes. Conhecer essas histórias ajuda a compreender quem somos."},
    {title:"Representatividade importa",body:"Quando vemos pessoas diferentes em livros, histórias, brincadeiras e espaços de decisão, entendemos que todos podem participar e criar. É importante ouvir diferentes experiências e não resumir um povo inteiro a uma única imagem ou costume."}
  ],quiz:[
    {q:"O que significa valorizar a diversidade?",opts:["Achar que todo mundo deve ser igual","Reconhecer e respeitar as diferenças","Evitar conhecer pessoas diferentes"],a:1,why:"Valorizar a diversidade é respeitar as diferenças e entender que todas as pessoas têm valor."},
    {q:"Quem contribuiu para a formação da cultura brasileira?",opts:["Somente um povo","Muitos povos, incluindo indígenas e africanos","Apenas pessoas que vivem nas cidades"],a:1,why:"A cultura brasileira foi construída pela contribuição de muitos povos e comunidades."},
    {q:"Por que a representatividade é importante?",opts:["Porque mostra que todos podem participar e criar","Porque todos precisam ter a mesma história","Porque algumas histórias são mais importantes"],a:0,why:"Ver diferentes pessoas representadas ajuda a reconhecer que todos pertencem e podem participar."}
  ,{q:"Qual atitude ajuda a conhecer melhor uma cultura?",opts:["Ouvir diferentes pessoas e suas experiências","Acreditar que todas as pessoas de um povo são iguais","Evitar aprender sobre outras histórias"],a:0,why:"Ouvir diferentes experiências ajuda a conhecer a diversidade sem criar estereótipos."}]},
  {id:2,title:"Respeito é a nossa regra",tag:"CONVIVÊNCIA E EMPATIA",description:"Descubra como atitudes respeitosas tornam os espaços melhores para todos.",icon:"♡",tone:"#e5f4ed",color:"#4b9b78",time:"12 min",stages:[
    {title:"Colocar-se no lugar do outro",body:"Empatia é tentar compreender como outra pessoa se sente. Antes de falar ou agir, podemos pensar: como eu me sentiria nessa situação? Ouvir com atenção é uma forma importante de demonstrar respeito.",callout:"Respeitar não é concordar com tudo. É tratar as pessoas com dignidade, mesmo quando pensamos diferente."},
    {title:"Brincadeiras que machucam",body:"Uma brincadeira deixa de ser divertida quando humilha, exclui ou machuca alguém. Apelidos sobre aparência, origem, cor da pele, religião, deficiência ou jeito de falar podem causar sofrimento. Se alguém pede para parar, precisamos respeitar.",callout:"Se não é divertido para todo mundo, não é uma brincadeira legal."},
    {title:"Construindo combinados",body:"Uma turma respeitosa combina regras: ouvir sem interromper, não usar apelidos ofensivos, dividir os espaços, acolher quem está chegando e pedir desculpas quando erra. Todo mundo pode ajudar a cuidar da convivência."}
  ],quiz:[
    {q:"O que é empatia?",opts:["Fazer sempre o que os outros querem","Tentar compreender o sentimento de outra pessoa","Ignorar quando alguém está triste"],a:1,why:"Empatia é tentar compreender o que outra pessoa sente e considerar seu ponto de vista."},
    {q:"Quando uma brincadeira machuca alguém, o que devemos fazer?",opts:["Continuar porque era só brincadeira","Dizer que a pessoa não sabe brincar","Parar, ouvir e respeitar o sentimento dela"],a:2,why:"Uma brincadeira precisa ser boa para todos. Se machuca alguém, devemos parar."},
    {q:"Qual atitude ajuda na convivência?",opts:["Ouvir sem interromper","Excluir quem pensa diferente","Usar apelidos que a pessoa não gosta"],a:0,why:"Ouvir com atenção demonstra respeito e ajuda a turma a conviver melhor."}
  ,{q:"Se um colega está sendo excluído, qual atitude demonstra respeito?",opts:["Fingir que não percebeu","Convidá-lo a participar e oferecer apoio","Rir junto com o grupo"],a:1,why:"Acolher e convidar alguém a participar ajuda a construir um ambiente respeitoso."}]},
  {id:3,title:"Lógica para resolver problemas",tag:"PRIMEIROS PASSOS NA PROGRAMAÇÃO",description:"Aprenda a organizar ideias em passos claros, como um computador.",icon:"⌘",tone:"#eeebff",color:"#7866cb",time:"15 min",stages:[
    {title:"Pensar em etapas",body:"Um algoritmo é uma sequência de passos organizados para realizar uma tarefa ou resolver um problema. Uma receita, por exemplo, tem instruções em uma ordem. Na programação, usamos essa mesma ideia para orientar o computador.",callout:"Algoritmo é uma sequência finita e organizada de instruções para alcançar um objetivo."},
    {title:"A ordem faz diferença",body:"Imagine escovar os dentes: primeiro pegamos a escova, depois colocamos pasta, escovamos e enxaguamos. Se mudarmos a ordem sem pensar, a tarefa pode não funcionar. Na programação, a sequência das instruções também importa.",callout:"Um bom algoritmo precisa de passos claros e em uma ordem que faça sentido."},
    {title:"Instruções sem ambiguidades",body:"Computadores seguem instruções literalmente. Por isso, precisamos explicar o que fazer de maneira clara. Em vez de dizer 'arrume tudo', podemos dividir a tarefa em ações menores: guardar os livros, organizar os lápis e limpar a mesa."}
  ],quiz:[
    {q:"O que é um algoritmo?",opts:["Uma sequência organizada de instruções","Um computador muito rápido","Um desenho sem instruções"],a:0,why:"Algoritmo é uma sequência de passos para realizar uma tarefa ou resolver um problema."},
    {q:"Por que a ordem dos passos importa?",opts:["Porque computadores escolhem a ordem sozinhos","Porque a sequência pode mudar o resultado","Porque toda tarefa tem apenas um passo"],a:1,why:"A ordem correta ajuda a executar a tarefa e alcançar o resultado esperado."},
    {q:"Qual instrução é mais clara?",opts:["Faça alguma coisa legal","Organize tudo","Coloque os livros na estante"],a:2,why:"Instruções específicas e claras ajudam a entender exatamente o que deve ser feito."}
  ,{q:"Qual atividade do cotidiano pode ser descrita como um algoritmo?",opts:["Uma sequência de passos para preparar um lanche","Uma ideia sem começo ou fim","Uma imagem sem instruções"],a:0,why:"Preparar um lanche seguindo passos organizados é um exemplo de algoritmo."}]},
  {id:4,title:"Código para incluir",tag:"CONDIÇÕES E ESCOLHAS",description:"Use decisões e condições para criar soluções que acolhem todo mundo.",icon:"⌥",tone:"#fff2d8",color:"#bf8c32",time:"15 min",stages:[
    {title:"Fazendo escolhas",body:"Na programação, uma condição permite que o computador escolha o que fazer de acordo com uma situação. Por exemplo: se estiver chovendo, levar um guarda-chuva; caso contrário, sair sem ele.",callout:"Uma condição funciona como uma pergunta que pode ter respostas, como sim ou não."},
    {title:"Se... então... senão",body:"Podemos escrever uma regra assim: SE a pessoa precisa de ajuda para acessar a atividade, ENTÃO oferecer outro formato; SENÃO, continuar a atividade normalmente. A ideia é pensar em caminhos diferentes para necessidades diferentes.",callout:"Uma solução inclusiva considera diferentes formas de participação."},
    {title:"Tecnologia para todos",body:"Uma atividade digital pode oferecer texto, áudio, legendas, contraste adequado e navegação por teclado. Essas escolhas ajudam mais pessoas a utilizar a tecnologia. Programar também é pensar em quem vai usar aquilo que criamos."}
  ],quiz:[
    {q:"Para que serve uma condição na programação?",opts:["Para decorar o código","Para tomar uma decisão conforme uma situação","Para impedir qualquer escolha"],a:1,why:"Condições permitem escolher ações diferentes dependendo de uma situação."},
    {q:"Qual exemplo representa uma condição?",opts:["SE chover, ENTÃO levar guarda-chuva","Pintar um desenho de azul","Escrever uma palavra várias vezes sem motivo"],a:0,why:"A frase apresenta uma situação e uma ação que depende dela."},
    {q:"Qual recurso pode tornar uma atividade digital mais acessível?",opts:["Retirar todas as instruções","Usar apenas uma forma de comunicação","Adicionar legendas e navegação por teclado"],a:2,why:"Legendas e navegação por teclado ampliam as possibilidades de acesso."}
  ,{q:"Uma plataforma oferece áudio quando o estudante seleciona essa opção. Isso é:",opts:["Uma condição que leva a uma ação","Um erro que impede o uso","Uma instrução sem relação com a escolha"],a:0,why:"A ação acontece conforme a opção escolhida, como em uma estrutura condicional."}]},
  {id:5,title:"Nossa ideia, nosso impacto",tag:"CRIAR E TRANSFORMAR",description:"Junte o que aprendeu e imagine uma solução para melhorar sua comunidade.",icon:"✦",tone:"#e5efff",color:"#5988c7",time:"18 min",stages:[
    {title:"Identificar um desafio",body:"Toda criação começa com uma pergunta. Na escola, alguém está ficando de fora das brincadeiras? Uma informação importante não chega a todos? Observar o cotidiano ajuda a encontrar desafios que merecem atenção.",callout:"Antes de criar uma solução, escute as pessoas que vivem a situação."},
    {title:"Planejar uma solução",body:"Pense em uma ideia que ajude a resolver o desafio. Divida a ideia em passos: o que precisa acontecer primeiro? Quem vai participar? Como saberemos se funcionou? Um plano simples já é um bom começo.",callout:"Uma boa solução é construída com as pessoas, não apenas para elas."},
    {title:"Compartilhar e melhorar",body:"Apresente sua ideia, ouça sugestões e pense no que pode melhorar. Errar faz parte do processo de aprendizagem. Quando trabalhamos juntos e respeitamos diferentes opiniões, podemos criar soluções mais criativas e inclusivas."}
  ],quiz:[
    {q:"Qual deve ser um dos primeiros passos para criar uma solução?",opts:["Escolher uma resposta sem ouvir ninguém","Observar o desafio e ouvir as pessoas envolvidas","Começar a programar sem planejar"],a:1,why:"Entender o desafio e ouvir as pessoas ajuda a criar uma solução que realmente faça sentido."},
    {q:"Por que dividir uma ideia em passos ajuda?",opts:["Porque facilita organizar e executar o plano","Porque impede mudanças","Porque elimina a necessidade de colaboração"],a:0,why:"Passos menores tornam o plano mais claro e fácil de colocar em prática."},
    {q:"O que fazer depois de receber sugestões?",opts:["Ignorar todas as opiniões","Desistir da ideia","Avaliar as sugestões e melhorar a solução"],a:2,why:"Ouvir sugestões e ajustar a ideia faz parte de criar e aprender."}
  ,{q:"Por que devemos testar uma solução depois de criá-la?",opts:["Para evitar ouvir outras pessoas","Para descobrir se funciona e o que pode melhorar","Para garantir que nunca precisará mudar"],a:1,why:"Testar permite avaliar o resultado, encontrar problemas e melhorar a solução."}]}
];

const defaultState = {completed:[],stars:0,answers:{},unlocked:1};
let state = loadState();
let currentModule = 1;
let currentStage = 0;
let quizAnswers = {};
let quizSubmitted = false;
let theme = localStorage.getItem("trilha-theme") || "light";
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
function loadState(){try{return {...defaultState,...JSON.parse(localStorage.getItem("trilha-progress")||"{}")}}catch{return {...defaultState}}}
function saveState(){localStorage.setItem("trilha-progress",JSON.stringify(state));renderStats()}
function renderStats(){
 const done=state.completed.length,percent=Math.round(done/5*100);
 $("#progressPercent").textContent=percent+"%";$("#overallProgress").style.width=percent+"%";
 $("#starTotal").textContent=state.stars;$("#streakCount").textContent=state.stars;
 $("#completedTotal").innerHTML=done+' <small>/ 5</small>';$("#achievementStars").textContent=state.stars;
}
function moduleStatus(m){return state.completed.includes(m.id)?"done":m.id<=state.unlocked?"open":"locked"}
function renderModules(){
 $("#moduleGrid").innerHTML=modules.map(m=>{const status=moduleStatus(m);const label=status==="done"?"Revisar módulo":status==="locked"?"Bloqueado":"Começar módulo";return `<article class="module-card ${status==="locked"?"locked":""}"><div class="module-top"><span class="module-number">MÓDULO 0${m.id}</span><span class="module-illustration" style="background:${m.tone};color:${m.color}">${m.icon}</span></div><h3>${m.title}</h3><p>${m.description}</p><div class="module-bottom"><span class="module-progress">${status==="done"?"✓ Concluído":m.time+" · "+m.stages.length+" etapas"}</span><button class="module-action" data-module="${m.id}" ${status==="locked"?"disabled":""}>${label}</button></div></article>`}).join("");
 $$("[data-module]").forEach(b=>b.addEventListener("click",()=>openModule(Number(b.dataset.module))));
}
function renderJourney(){
 $("#journeyList").innerHTML=modules.map(m=>{const status=moduleStatus(m);const text=status==="done"?"Concluído":status==="open"?"Disponível":"Conclua o módulo anterior";return `<article class="journey-row"><div class="journey-symbol" style="background:${m.tone};color:${m.color}">${m.icon}</div><div><h3>0${m.id}. ${m.title}</h3><p>${m.description}</p></div><span class="journey-status">${text}</span></article>`}).join("");
}
function renderBadges(){
 const badges=[["✺","Primeira descoberta","Conclua seu primeiro módulo",state.completed.length>=1],["♡","Parceiro do respeito","Conclua o módulo sobre convivência",state.completed.includes(2)],["⌘","Pensamento lógico","Conclua o módulo de lógica",state.completed.includes(3)],["✦","Agente de transformação","Conclua todos os módulos",state.completed.length===5]];
 $("#badgeGrid").innerHTML=badges.map(b=>`<article class="badge-card ${b[3]?"":"unearned"}"><div class="badge-medal">${b[0]}</div><strong>${b[1]}</strong><p>${b[2]}</p></article>`).join("");
}
function showView(name){
 $$(".view").forEach(v=>v.classList.remove("active"));
 const target=$("#"+name+"View")||$("#lessonView");target.classList.add("active");
 const labels={home:"Início",journey:"Minha jornada",achievements:"Conquistas",lesson:"Módulo"};
 $("#breadcrumbCurrent").textContent=labels[name]||"Início";
 $$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
 $("#sidebar").classList.remove("open");
 window.scrollTo({top:0,behavior:"smooth"});
}
function openModule(id){if(id>state.unlocked&&!state.completed.includes(id))return;currentModule=id;currentStage=0;quizAnswers={};quizSubmitted=false;renderLesson();showView("lesson")}
function renderLesson(){
 const m=modules[currentModule-1],isQuiz=currentStage===m.stages.length;
 const stageTabs=m.stages.map((s,i)=>`<button class="stage-pill ${i===currentStage?"active":i<currentStage?"done":""}" data-stage="${i}">${i+1}. ${s.title}</button>`).join("");
 let content="";
 if(!isQuiz){const s=m.stages[currentStage];content=`<article class="lesson-body"><h2>${s.title}</h2><p>${s.body}</p>${s.callout?`<div class="lesson-callout">✦ &nbsp;${s.callout}</div>`:""}<p> Pense em como essa ideia aparece no seu dia a dia. Aprender também é observar, conversar e experimentar.</p></article>`}
 else {content=renderQuiz(m)}
 $("#lessonContent").innerHTML=`<div class="lesson-header"><div class="eyebrow">${m.tag}</div><h1>${m.title}</h1><p>${m.description}</p><div class="lesson-meta"><span>◷ ${m.time}</span><span>•</span><span>${m.stages.length} etapas + desafio final</span></div></div><div class="stage-nav">${stageTabs}<button class="stage-pill ${isQuiz?"active":""}" data-stage="quiz">★ Desafio final</button></div>${content}<div class="lesson-footer"><button class="secondary-button" id="prevStage" ${currentStage===0?"disabled":""}>← Anterior</button><button class="primary-button" id="nextStage">${isQuiz?(quizSubmitted?"Finalizar":"Conferir respostas"):"Próxima etapa →"}</button></div>`;
 $$("[data-stage]").forEach(b=>b.addEventListener("click",()=>{const v=b.dataset.stage;currentStage=v==="quiz"?m.stages.length:Number(v);renderLesson()}));
 $(".quiz-option").forEach(button=>button.addEventListener("click",()=>{
  const question=Number(button.dataset.question), option=Number(button.dataset.option);
  if(quizSubmitted || Object.prototype.hasOwnProperty.call(quizAnswers,question)) return;
  quizAnswers[question]=option;
  renderLesson();
}));
 $("#prevStage").addEventListener("click",()=>{currentStage=Math.max(0,currentStage-1);renderLesson()});
 $("#nextStage").addEventListener("click",()=>{if(!isQuiz){currentStage++;renderLesson();return}if(!quizSubmitted){submitQuiz();return}finishModule()});
}
function renderQuiz(m){
 const answered=Object.prototype.hasOwnProperty.bind(quizAnswers);
 const totalAnswered=Object.keys(quizAnswers).length;
 return \`<article class="lesson-body quiz-panel"><div class="eyebrow">DESAFIO FINAL</div><h2>Hora de mostrar o que você descobriu!</h2><p>Escolha uma alternativa em cada pergunta. O feedback aparece imediatamente. Você precisa acertar pelo menos 75% para concluir o módulo.</p>
 <div class="quiz-progress"><span>\${totalAnswered} de \${m.quiz.length} respondidas</span><div><i style="width:\${totalAnswered/m.quiz.length*100}%"></i></div></div>
 \${m.quiz.map((q,i)=>{const hasAnswer=answered(i),chosen=quizAnswers[i],correct=chosen===q.a;return \`<div class="quiz-question \${hasAnswer?"answered":""}"><div class="question-kicker">PERGUNTA \${String(i+1).padStart(2,"0")}</div><h3>\${q.q}</h3>\${q.opts.map((o,j)=>{const isCorrect=j===q.a,isChosen=hasAnswer&&chosen===j;const resultClass=hasAnswer?(isCorrect?"correct":isChosen?"wrong":""):"";return \`<button type="button" class="quiz-option \${resultClass}" data-question="\${i}" data-option="\${j}" \${hasAnswer||quizSubmitted?"disabled":""}><span class="option-letter">\${String.fromCharCode(65+j)}</span><span>\${o}</span><span class="option-result">\${hasAnswer&&isCorrect?"✓":hasAnswer&&isChosen?"✕":""}</span></button>\`}).join("")}
 \${hasAnswer?\`<div class="feedback \${correct?"good":"bad"}" role="status"><strong>\${correct?"Resposta correta!":"Não foi dessa vez."}</strong> \${q.why}</div>\`:""}</div>\`}).join("")}
 \${quizSubmitted?quizScore(m)>=75?\`<div class="feedback good"><strong>Parabéns! Você conseguiu!</strong> Acertou \${quizScore(m)}% e atingiu a pontuação necessária.</div>\`:\`<div class="feedback bad"><strong>Vamos tentar novamente?</strong> Você acertou \${quizScore(m)}%. Precisa de pelo menos 75%. Revise as explicações e tente novamente.</div>\`:""}
 </article>\`;
}
function quizScore(m){return Math.round(m.quiz.filter((q,i)=>quizAnswers[i]===q.a).length/m.quiz.length*100)}
function submitQuiz(){
 const m=modules[currentModule-1];if(Object.keys(quizAnswers).length!==m.quiz.length){toast("Responda a todas as perguntas antes de conferir.");return}
 quizSubmitted=true;renderLesson();
}
function finishModule(){
 const m=modules[currentModule-1],score=quizScore(m);
 if(score<75){quizSubmitted=false;quizAnswers={};renderLesson();toast("Tente novamente. Você consegue!");return}
 if(!state.completed.includes(m.id)){state.completed.push(m.id);state.stars+=3;state.unlocked=Math.min(5,Math.max(state.unlocked,m.id+1));saveState();toast("Módulo concluído! +3 estrelas conquistadas.");}
 renderModules();renderJourney();renderBadges();showView("home");
}
function applyTheme(nextTheme){
 theme=nextTheme==="dark"?"dark":"light";
 document.body.dataset.theme=theme;
 localStorage.setItem("trilha-theme",theme);
 document.querySelector('meta[name="theme-color"]')?.setAttribute("content",theme==="dark"?"#111827":"#f7f8fc");
 $( "[data-theme-choice]" ).forEach(button=>{
  const active=button.dataset.themeChoice===theme;
  button.classList.toggle("active",active);
  button.setAttribute("aria-pressed",String(active));
 });
}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600)}
$$(".nav-item").forEach(b=>b.addEventListener("click",()=>{const v=b.dataset.view;showView(v);if(v==="journey")renderJourney();if(v==="achievements")renderBadges()}));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>{showView(b.dataset.go);renderJourney()}));
$("#continueButton").addEventListener("click",()=>{const next=modules.find(m=>!state.completed.includes(m.id)&&m.id<=state.unlocked);if(next)openModule(next.id);else showView("journey")});
$("#backToHome").addEventListener("click",()=>showView("home"));
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$( "[data-theme-choice]" ).forEach(button=>button.addEventListener("click",()=>applyTheme(button.dataset.themeChoice)));
applyTheme(theme);
renderStats();renderModules();renderJourney();renderBadges();
