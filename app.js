const scenarios=[
{id:"electricidade",category:"História",title:"E se a humanidade nunca tivesse descoberto a eletricidade?",description:"Sem redes elétricas, a humanidade precisaria reinventar a iluminação, a comunicação e a indústria. O mundo teria seguido outro ritmo.",choices:[{label:"Investir em energia mecânica e vapor",result:"Cidades movidas por sistemas mecânicos se tornam centros de inovação. A indústria cresce, mas a poluição e a logística viram desafios enormes."},{label:"Priorizar energia solar e química",result:"A pesquisa se concentra em materiais, armazenamento e reações químicas. A tecnologia fica diferente — e talvez mais distribuída."},{label:"Desenvolver sociedades de baixa energia",result:"As cidades passam a valorizar deslocamentos curtos, trabalho local e soluções comunitárias. O progresso ganha outra definição."}]},
{id:"dinossauros",category:"Ciência",title:"E se os dinossauros ainda existissem?",description:"A vida moderna teria de dividir espaço com animais gigantes. Ecossistemas, cidades e ciência seriam profundamente diferentes.",choices:[{label:"Criar reservas gigantes protegidas",result:"Grandes áreas naturais são preservadas e a conservação vira prioridade mundial. O desafio é conciliar proteção e expansão humana."},{label:"Adaptar cidades e transportes",result:"A engenharia urbana muda: corredores ecológicos, barreiras e rotas seguras passam a fazer parte do planejamento."},{label:"Conviver por meio da pesquisa",result:"Equipes científicas estudam comportamento e ecologia para reduzir conflitos e proteger as espécies."}]},
{id:"internet",category:"Sociedade",title:"E se a internet tivesse sido inventada em 1800?",description:"Cartas, jornais e máquinas a vapor poderiam ter conectado continentes muito antes da era digital.",choices:[{label:"Uma rede de informação pública",result:"Bibliotecas e universidades lideram uma rede lenta, mas transformadora, que acelera a circulação de conhecimento."},{label:"Uma rede controlada por governos",result:"A comunicação internacional cresce sob forte regulação. A disputa por informação se torna parte central da política."},{label:"Uma rede comercial",result:"Empresas de transporte e imprensa criam serviços de mensagens e notícias, aproximando mercados distantes."}]},
{id:"sono",category:"Ciência",title:"E se os humanos não precisassem dormir?",description:"Imagine ganhar várias horas por dia. Como mudariam o trabalho, a criatividade, as relações e o descanso?",choices:[{label:"Reduzir a jornada de trabalho",result:"A sociedade decide transformar o tempo extra em lazer, estudo e convivência. O descanso deixa de ser medido pelo sono."},{label:"Acelerar a ciência",result:"Laboratórios funcionam por mais tempo e descobertas podem se multiplicar — junto com a pressão por produtividade."},{label:"Criar novas formas de lazer",result:"A cultura floresce em horários antes dedicados ao sono, e as cidades passam a funcionar em ciclos contínuos."}]},
{id:"roma",category:"História",title:"E se o Império Romano nunca tivesse caído?",description:"Instituições, idiomas e fronteiras poderiam ter evoluído de maneiras inesperadas ao longo dos séculos.",choices:[{label:"Reformar o império em federação",result:"Províncias ganham autonomia e uma estrutura federativa tenta manter a unidade por meio de leis compartilhadas."},{label:"Expandir ainda mais",result:"A administração enfrenta distâncias enormes e precisa inovar para conectar culturas muito diferentes."},{label:"Investir em conhecimento",result:"Centros de estudo recebem apoio e o legado romano se transforma em uma tradição científica contínua."}]},
{id:"teleporte",category:"Cotidiano",title:"E se pudéssemos nos teletransportar?",description:"A distância deixaria de ser um obstáculo físico. Mas quem teria acesso a essa tecnologia e como as cidades mudariam?",choices:[{label:"Acesso público e gratuito",result:"A mobilidade se torna um serviço essencial. Novas regras garantem acesso, segurança e capacidade para todos."},{label:"Uso limitado a emergências",result:"Hospitais e equipes de resgate ganham uma ferramenta poderosa, enquanto o cotidiano continua parecido."},{label:"Mercado privado de transporte",result:"Empresas disputam rotas e conveniência. A sociedade precisa decidir como evitar que a distância vire desigualdade."}]}
];
let activeFilter="Todos",currentScenario=null;
const $=s=>document.querySelector(s);
const grid=$("#scenario-grid");
function allScenarios(){let custom=[];try{custom=JSON.parse(localStorage.getItem("ese-custom")||"[]")}catch{}return [...scenarios,...custom]}
const artByCategory={"História":"assets/scene-history.svg","Ciência":"assets/scene-science.svg","Sociedade":"assets/scene-society.svg","Cotidiano":"assets/scene-daily.svg"};
function renderCards(){const query=$("#search").value.trim().toLocaleLowerCase("pt-BR");const items=allScenarios().filter(s=>(activeFilter==="Todos"||s.category===activeFilter)&&(`${s.title} ${s.description}`.toLocaleLowerCase("pt-BR").includes(query)));grid.innerHTML="";if(!items.length){grid.innerHTML='<p class="empty-state">Nenhum cenário encontrado. Tente outra busca.</p>';return}items.forEach((s,i)=>{const card=document.createElement("article");card.className="scenario-card";const art=document.createElement("div");art.className="card-art";const img=document.createElement("img");img.src=artByCategory[s.category]||"assets/scene-science.svg";img.alt="Ilustração temática do cenário";img.loading="lazy";art.append(img);const top=document.createElement("div");top.className="card-top";const cat=document.createElement("span");cat.className="category";cat.textContent=s.category;const num=document.createElement("span");num.className="card-number";num.textContent=String(i+1).padStart(2,"0");top.append(cat,num);const h=document.createElement("h3");h.textContent=s.title;const p=document.createElement("p");p.textContent=s.description;const link=document.createElement("button");link.className="card-link";link.type="button";link.textContent="Explorar cenário ↗";link.addEventListener("click",()=>openScenario(s));card.append(art,top,h,p,link);grid.append(card)})}
function openScenario(s){currentScenario=s;$("#dialog-category").textContent=s.category;$("#dialog-title").textContent=s.title;$("#dialog-description").textContent=s.description;$("#dialog-result").hidden=true;$("#dialog-choices").innerHTML="";s.choices.forEach((choice,i)=>{const b=document.createElement("button");b.className="choice-button";b.type="button";b.textContent=`${i+1}. ${choice.label}`;b.addEventListener("click",()=>choose(s,i));$("#dialog-choices").append(b)});const key="ese-votes-"+s.id;const count=Number(localStorage.getItem(key)||0);$("#vote-count").textContent=count+" escolha(s) neste dispositivo";$("#scenario-dialog").showModal()}
function choose(s,i){const result=$("#dialog-result");result.textContent=s.choices[i].result;result.hidden=false;const key="ese-votes-"+s.id;const count=Number(localStorage.getItem(key)||0)+1;localStorage.setItem(key,String(count));$("#vote-count").textContent=count+" escolha(s) neste dispositivo"}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;renderCards()}));
$("#search").addEventListener("input",renderCards);$("#daily-play").addEventListener("click",()=>openScenario(scenarios[0]));$("#random-top").addEventListener("click",()=>{const list=allScenarios();openScenario(list[Math.floor(Math.random()*list.length)])});$(".dialog-close").addEventListener("click",()=>$("#scenario-dialog").close());$("#scenario-dialog").addEventListener("click",e=>{if(e.target===$("#scenario-dialog"))$("#scenario-dialog").close()});
document.querySelectorAll(".prompt-card").forEach(card=>card.addEventListener("click",()=>{$("#new-title").value=card.dataset.prompt;$("#new-description").value=card.dataset.context;openWorkspaceTab("criar",true);$("#criar").scrollIntoView({behavior:"smooth"});$("#new-title").focus()}));
const ideaBank=[["E se as plantas pudessem conversar?","A comunicação vegetal se torna audível e muda a agricultura, a ciência e a relação das pessoas com a natureza."],["E se a gravidade fosse metade da atual?","Esportes, arquitetura, transporte e até o jeito de caminhar precisariam ser reinventados."],["E se animais pudessem votar?","A política teria de considerar outras espécies e criar formas de representação para os seres vivos."]];
$("#surprise-idea").addEventListener("click",()=>{const idea=ideaBank[Math.floor(Math.random()*ideaBank.length)];$("#new-title").value=idea[0];$("#new-description").value=idea[1]});
$("#create-form").addEventListener("submit",e=>{e.preventDefault();const title=$("#new-title").value.trim(),description=$("#new-description").value.trim(),category=$("#new-category").value;if(!title||!description)return;const custom=JSON.parse(localStorage.getItem("ese-custom")||"[]");custom.push({id:"custom-"+Date.now(),title,description,category,choices:[{label:"Explorar o melhor que pode acontecer",result:"A mudança abre oportunidades inesperadas. Novas comunidades surgem, soluções criativas ganham espaço e pessoas encontram maneiras diferentes de viver. Mas o crescimento também cria responsabilidades."},{label:"Investigar os riscos e efeitos colaterais",result:"Você descobre que nenhuma transformação é neutra. Alguns grupos se adaptam rapidamente, outros precisam de apoio, e decisões importantes passam a definir quem se beneficia."},{label:"Mudar as regras dessa realidade",result:"Em vez de aceitar o novo mundo como ele apareceu, você propõe outras regras. A sociedade começa a testar alternativas e percebe que o futuro ainda pode ser moldado."}]});localStorage.setItem("ese-custom",JSON.stringify(custom));e.target.reset();activeFilter="Todos";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="Todos"));$("#scenario-count").textContent=String(allScenarios().length).padStart(2,"0");renderCards();openWorkspaceTab("explorar",true);$("#explorar").scrollIntoView({behavior:"smooth"});});

const storyBlueprint=[
 {kicker:"O CHAMADO",title:"A primeira rachadura na realidade",beats:["Um sinal impossível aparece e muda a rotina de {hero}.","Uma mensagem chega de uma origem que ninguém consegue explicar.","O lugar onde {hero} vive começa a apresentar acontecimentos que desafiam qualquer explicação."],choices:[["Investigar sem contar a ninguém","curiosidade","Você encontra uma pista escondida, mas percebe que alguém também está seguindo o mesmo rastro."],["Chamar {companion} para ajudar","amizade","Vocês descobrem que duas pessoas observaram detalhes diferentes do mesmo acontecimento."],["Avisar quem pode proteger o lugar","prudência","A situação fica sob controle por enquanto, mas algumas respostas passam a ser mantidas em segredo."]]},
 {kicker:"A PRIMEIRA VIRADA",title:"Uma descoberta muda as regras",beats:["A investigação revela uma passagem para um lugar que não deveria existir.","A pista leva a um grupo que conhece parte da verdade — e não confia facilmente em visitantes.","Uma experiência inesperada mostra que a mudança está se espalhando muito além do primeiro local."],choices:[["Aceitar a missão arriscada","ousadia","Você ganha acesso ao próximo passo, mas assume uma responsabilidade que não pode simplesmente abandonar."],["Negociar uma aliança","diplomacia","Um aliado improvável oferece ajuda. A confiança ainda é frágil e precisará ser conquistada."],["Procurar uma saída alternativa","criatividade","Você encontra uma solução que ninguém havia considerado e abre uma rota menos previsível."]]},
 {kicker:"O MOMENTO DECISIVO",title:"Nem toda verdade vem sem custo",beats:["Uma pessoa próxima revela que sabia mais do que contou.","A descoberta coloca dois grupos importantes em lados opostos.","O plano começa a falhar e {hero} precisa escolher o que vale a pena preservar."],choices:[["Contar toda a verdade","integridade","A revelação provoca uma reação difícil, mas impede que a mentira controle as próximas decisões."],["Proteger alguém importante","lealdade","Você evita uma consequência imediata para essa pessoa, mas terá de lidar com o preço da escolha."],["Mudar o plano no último instante","resiliência","A equipe perde a vantagem inicial, porém encontra uma oportunidade de recomeçar com mais informações."]]},
 {kicker:"A GRANDE REVELAÇÃO",title:"As peças finalmente se conectam",beats:["As pistas mostram que o acontecimento inicial era apenas parte de algo muito maior.","A origem da mudança é revelada, junto com uma consequência que ninguém havia previsto.","O grupo descobre que a solução depende de pessoas que antes pareciam estar em lados opostos."],choices:[["Unir os grupos rivais","cooperação","Pessoas que não se ouviam começam a trabalhar juntas, mesmo sem esquecer os conflitos anteriores."],["Assumir a liderança","liderança","Você organiza o grupo e define prioridades. Agora todos esperam que suas decisões tenham direção."],["Revelar a descoberta ao mundo","transparência","A informação deixa de pertencer a poucos. A reação pública muda completamente o cenário."]]},
 {kicker:"O ÚLTIMO CAPÍTULO",title:"O futuro depende da última escolha",beats:["A última oportunidade aparece, mas não existe uma solução sem consequências.","O destino do lugar e das pessoas envolvidas está prestes a ser definido.","Chega o momento de decidir o que ficará depois que a jornada terminar."],choices:[["Construir um novo começo","esperança","Você transforma a crise em um projeto de futuro e deixa espaço para que outras pessoas participem."],["Garantir que ninguém seja esquecido","propósito","Você escolhe preservar histórias, vínculos e aprendizados para que a mudança não apague quem veio antes."],["Partir para descobrir o que existe além","aventura","Você encerra esta etapa sem tratar o desconhecido como uma ameaça: a próxima jornada já começou."]]}
];
const genreWorlds={
 "fantasia":{place:"um reino onde a magia faz parte da vida cotidiana",threat:"um feitiço antigo está alterando as regras do reino",object:"um mapa que muda quando alguém toma uma decisão",detail:"runas, criaturas e pactos antigos"},
 "mistério":{place:"uma cidade onde todos parecem esconder alguma coisa",threat:"um caso arquivado voltou a produzir pistas",object:"um registro apagado que reaparece em diferentes lugares",detail:"depoimentos contraditórios, códigos e pistas"},
 "ficção científica":{place:"uma colônia tecnológica em um futuro distante",threat:"um sistema central começou a prever eventos impossíveis",object:"um arquivo de dados vindo de uma origem desconhecida",detail:"drones, interfaces e descobertas científicas"},
 "aventura":{place:"uma região isolada que quase ninguém conseguiu mapear",threat:"uma expedição desaparecida deixou um aviso",object:"uma bússola que aponta para algo que ainda não existe",detail:"trilhas, ruínas e desafios de exploração"},
 "cotidiano":{place:"uma cidade comum prestes a passar por uma grande transformação",threat:"uma decisão local pode mudar a vida de muita gente",object:"uma carta que conecta pessoas que nunca se conheceram",detail:"amizades, rotina e escolhas que parecem pequenas"},
 "terror leve":{place:"um lugar silencioso onde os acontecimentos parecem fora de ordem",threat:"um padrão estranho se repete sempre que alguém tenta ignorá-lo",object:"uma gravação com uma mensagem que ninguém lembra de ter feito",detail:"silêncios, sinais e suspense psicológico"}
};
const moodLines={
 "Épico e emocionante":"O clima é grandioso: cada decisão parece ecoar muito além do momento presente.",
 "Engraçado e caótico":"Mesmo nos momentos tensos, coincidências absurdas e reações inesperadas deixam tudo imprevisível.",
 "Sombrio e misterioso":"Há algo inquietante em cada detalhe, e nem todas as respostas parecem confiáveis.",
 "Esperançoso e inspirador":"Pequenos gestos de coragem e cooperação mostram que ainda existe espaço para mudar o futuro.",
 "Cheio de reviravoltas":"As certezas duram pouco: uma informação nova pode transformar completamente o sentido de uma cena."
};
let activeStory=null;
const storyForm=$("#story-form"),storyPlay=$("#story-play"),storyRecap=$("#story-recap");
function beginStory(e){
 e.preventDefault();
 const genre=$("#story-genre").value,world=genreWorlds[genre]||genreWorlds["aventura"];
 activeStory={name:$("#story-name").value.trim(),hero:$("#story-hero").value.trim(),companion:$("#story-companion").value.trim()||"uma pessoa aliada",setting:$("#story-setting").value.trim()||world.place,genre,mood:$("#story-mood").value,world,step:0,choices:[]};
 storyForm.hidden=true;storyRecap.hidden=true;storyPlay.hidden=false;renderStoryStep();storyPlay.scrollIntoView({behavior:"smooth",block:"start"});
}
function renderStoryStep(){
 const s=activeStory,step=storyBlueprint[s.step],hero=s.hero,companion=s.companion,history=s.choices;
 const beat=step.beats[s.step%step.beats.length];
 const previous=history[history.length-1];
 const progression=[
 "O primeiro sinal aparece em "+s.setting+". Entre "+s.world.detail+", um detalhe chama a atenção de "+hero+".",
 "A investigação leva a uma nova área de "+s.setting+". "+s.world.threat.charAt(0).toUpperCase()+s.world.threat.slice(1)+".",
 "A situação fica mais pessoal: "+companion+" também passa a ser afetado pelas consequências. "+s.mood+".",
 "As decisões anteriores começam a produzir resultados visíveis. O que parecia uma sequência de coincidências revela uma ligação.",
 "Tudo converge para "+s.world.object+". O destino de "+s.setting+" depende do que "+hero+" decidir fazer agora."
 ];
 $("#story-step-label").textContent="CAPÍTULO "+String(s.step+1).padStart(2,"0");
 $("#story-progress-text").textContent=s.step+" de 5 escolhas";
 $("#story-progress-bar").style.width=(s.step/5*100)+"%";
 $("#story-chapter-kicker").textContent=step.kicker+" · "+s.genre.toUpperCase();
 $("#story-chapter-title").textContent=step.title;
 const opening=beat.replaceAll("{hero}",hero);
 const relation=s.companion!=="uma pessoa aliada"?" "+companion+" está envolvido nesta etapa, e a relação entre vocês pode mudar conforme as decisões.":"";
 const prior=previous?" A escolha anterior — "+previous.label+" — deixou uma consequência: "+previous.result:"";
 $("#story-chapter-text").textContent=opening+" "+progression[s.step]+" "+moodLines[s.mood]+relation+prior+" O cenário não fica parado: cada capítulo avança a situação e altera o que está em jogo.";
 const options=$("#story-options");options.innerHTML="";
 step.choices.forEach((option,index)=>{
  const label=option[0].replaceAll("{companion}",companion);
  const button=document.createElement("button");button.type="button";button.className="story-option";
  const number=document.createElement("span");number.textContent="0"+(index+1);
  const strong=document.createElement("strong");strong.textContent=label;
  const hint=document.createElement("small");hint.textContent="Ver consequência desta decisão ↗";
  button.append(number,strong,hint);
  button.addEventListener("click",()=>{
   const consequence=option[2].replaceAll("{companion}",companion);
   s.choices.push({label,trait:option[1],result:consequence,chapter:step.kicker,detail:"A decisão de "+hero+" altera prioridades, relações e os próximos acontecimentos. "+consequence});
   s.step++;if(s.step===storyBlueprint.length)finishStory();else renderStoryStep();
  });
  options.append(button);
 });
}
function finishStory(){
 storyPlay.hidden=true;storyRecap.hidden=false;const s=activeStory,traits=s.choices.map(c=>c.trait);
 const counts=traits.reduce((acc,t)=>(acc[t]=(acc[t]||0)+1,acc),{});
 const dominant=Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0];
 const strongest=s.choices.find(c=>c.trait===dominant)||s.choices[0];
 const final=s.choices[4];
 const endings={
  "esperança":"O lugar que parecia condenado encontra uma possibilidade de reconstrução. Nem tudo volta a ser como antes, mas agora existe um futuro que pode ser escolhido.",
  "propósito":"A jornada deixa um legado: pessoas diferentes passam a conhecer a verdade e a carregar adiante o que foi aprendido.",
  "aventura":"A última porta se abre. A história termina neste mundo, mas começa uma nova expedição para além do que era conhecido.",
  "liderança":"O grupo aceita um novo acordo e começa a reconstruir suas regras. A liderança de "+s.hero+" será lembrada como o ponto de virada.",
  "cooperação":"Os antigos lados rivais criam uma aliança difícil, porém real. O futuro passa a depender de decisões compartilhadas.",
  "transparência":"A verdade chega a todos. A reação é intensa, mas ninguém precisa mais decidir com base em informações escondidas.",
  "lealdade":"O vínculo que "+s.hero+" decidiu proteger resiste à crise e se torna uma das bases do novo começo.",
  "integridade":"A verdade muda o rumo dos acontecimentos. A confiança precisa ser reconstruída, mas agora existe uma base honesta para isso.",
  "resiliência":"O plano original deixa de existir, mas a adaptação abre um caminho que antes ninguém conseguia enxergar."
 };
 $("#recap-title").textContent=s.name;
 $("#recap-intro").textContent=s.hero+" viveu uma jornada de "+s.genre+" em "+s.setting+". "+s.mood+". Cinco decisões mudaram relações, abriram caminhos e definiram o destino desse universo.";
 const stats=$("#recap-stats");stats.innerHTML="";
 [["05","CAPÍTULOS"],["05","ESCOLHAS"],[String(new Set(traits).size).padStart(2,"0"),"TRAÇOS EM AÇÃO"]].forEach(item=>{const box=document.createElement("div"),big=document.createElement("b"),small=document.createElement("span");big.textContent=item[0];small.textContent=item[1];box.append(big,small);stats.append(box)});
 const journey=$("#recap-journey");journey.innerHTML="<h4>OS CAPÍTULOS DA SUA JORNADA</h4>";
 s.choices.forEach((choice,index)=>{const item=document.createElement("article");item.className="journey-item";const chapter=document.createElement("span"),heading=document.createElement("strong"),detail=document.createElement("p");chapter.textContent="CAPÍTULO 0"+(index+1)+" · "+choice.chapter;heading.textContent=choice.label;detail.textContent=choice.result;item.append(chapter,heading,detail);journey.append(item)});
 $("#recap-highlight-title").textContent=strongest.label;
 $("#recap-highlight-text").textContent=strongest.result+" Essa decisão representa o traço mais recorrente da sua jornada: "+dominant+".";
 $("#recap-ending-title").textContent=final.label;
 $("#recap-ending-text").textContent=(endings[final.trait]||final.result)+" "+final.result+" "+s.hero+" termina esta etapa em "+s.setting+", mas as consequências continuam.";
 const history=JSON.parse(localStorage.getItem("ese-story-history")||"[]");
 history.unshift({name:s.name,hero:s.hero,genre:s.genre,ending:final.label,date:new Date().toISOString()});
 localStorage.setItem("ese-story-history",JSON.stringify(history.slice(0,10)));
 localStorage.setItem("ese-last-story",JSON.stringify(s));
 $("#story-progress-bar").style.width="100%";storyRecap.scrollIntoView({behavior:"smooth",block:"start"});
}
storyForm.addEventListener("submit",beginStory);
$("#story-restart").addEventListener("click",()=>{storyRecap.hidden=true;storyPlay.hidden=true;storyForm.hidden=false;storyForm.reset();$("#montar-historia").scrollIntoView({behavior:"smooth"})});
$("#story-copy").addEventListener("click",()=>{if(!activeStory)return;const s=activeStory;const lines=["E-SE WRAPPED — "+s.name,"Personagem: "+s.hero,"Universo: "+s.genre,"Clima: "+s.mood,"",...s.choices.map((c,i)=>(i+1)+". "+c.chapter+": "+c.label+" — "+c.result),"","Meu final: "+s.choices[4].label];const value=lines.join("\n");if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(value).then(()=>{$("#story-copy").textContent="Copiado ✓"}).catch(()=>window.prompt("Copie sua retrospectiva:",value))}else window.prompt("Copie sua retrospectiva:",value)});

function storySharePayload(s){return {v:1,name:s.name,hero:s.hero,companion:s.companion||"uma pessoa aliada",setting:s.setting||"um lugar desconhecido",genre:s.genre,mood:s.mood,choices:s.choices.map(c=>({label:c.label,trait:c.trait,result:c.result,chapter:c.chapter}))}}
function encodeStory(s){const bytes=new TextEncoder().encode(JSON.stringify(storySharePayload(s)));let binary="";bytes.forEach(b=>binary+=String.fromCharCode(b));return btoa(binary).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}
function decodeStory(token){try{const base=token.replace(/-/g,"+").replace(/_/g,"/");const binary=atob(base+"=".repeat((4-base.length%4)%4));const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));const data=JSON.parse(new TextDecoder().decode(bytes));if(data.v!==1||!Array.isArray(data.choices)||data.choices.length!==5||typeof data.name!=="string"||typeof data.hero!=="string")return null;return {...data,companion:data.companion||"uma pessoa aliada",setting:data.setting||"um lugar desconhecido",step:5}}catch{return null}}
$("#story-share").addEventListener("click",async()=>{if(!activeStory)return;const url=new URL(location.href);url.hash="story="+encodeStory(activeStory);const link=url.toString();try{if(navigator.share){await navigator.share({title:"Minha história E-SE",text:"Veja a retrospectiva que eu criei no E-SE!",url:link})}else if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(link);$("#story-share").textContent="Link copiado ✓"}else window.prompt("Copie o link da sua história:",link)}catch(error){if(error.name!=="AbortError")window.prompt("Copie o link da sua história:",link)}});
$("#story-card").addEventListener("click",()=>{if(!activeStory)return;const s=activeStory,canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1350;const ctx=canvas.getContext("2d");const gradient=ctx.createLinearGradient(0,0,1080,1350);gradient.addColorStop(0,"#24213a");gradient.addColorStop(1,"#10131d");ctx.fillStyle=gradient;ctx.fillRect(0,0,1080,1350);ctx.fillStyle="#b5f36b";ctx.font="bold 32px Arial";ctx.fillText("E-SE?  /  SUA RETROSPECTIVA",76,100);ctx.fillStyle="#f4f5fb";ctx.font="bold 76px Arial";wrapCanvasText(ctx,s.name,76,250,900,92);ctx.fillStyle="#a68bff";ctx.font="bold 30px Arial";ctx.fillText("UMA HISTÓRIA. CINCO ESCOLHAS.",76,430);ctx.fillStyle="#f4f5fb";ctx.font="40px Arial";ctx.fillText("Personagem: "+s.hero,76,535);ctx.fillText("Universo: "+s.genre,76,600);ctx.fillStyle="#b5f36b";ctx.font="bold 28px Arial";ctx.fillText("MEU MOMENTO MARCANTE",76,740);ctx.fillStyle="#f4f5fb";ctx.font="bold 42px Arial";wrapCanvasText(ctx,s.choices[0].label,76,805,900,55);ctx.fillStyle="#b5f36b";ctx.font="bold 28px Arial";ctx.fillText("O FINAL QUE EU ESCREVI",76,990);ctx.fillStyle="#f4f5fb";ctx.font="bold 42px Arial";wrapCanvasText(ctx,s.choices[4].label,76,1055,900,55);ctx.fillStyle="#aab2c7";ctx.font="24px Arial";ctx.fillText("Crie a sua em miguelvelosopc-beep.github.io/E-SE",76,1270);const a=document.createElement("a");a.download="e-se-wrapped.png";a.href=canvas.toDataURL("image/png");a.click()});
function wrapCanvasText(ctx,text,x,y,maxWidth,lineHeight){const words=String(text).split(" ");let line="";for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y);line=word;y+=lineHeight}else line=test}if(line)ctx.fillText(line,x,y)}
function loadSharedStory(){if(!location.hash.startsWith("#story="))return;const shared=decodeStory(location.hash.slice(7));if(!shared)return;activeStory=shared;openWorkspaceTab("historia",true);storyForm.hidden=true;storyPlay.hidden=true;finishStory();$("#montar-historia").scrollIntoView({behavior:"smooth"})}
window.addEventListener("DOMContentLoaded",loadSharedStory);

const cookieKey="ese-cookie-choice";function cookieBanner(){if(!localStorage.getItem(cookieKey))$("#cookie-banner").hidden=false}function setCookies(value){localStorage.setItem(cookieKey,value);$("#cookie-banner").hidden=true}$("#cookie-accept").addEventListener("click",()=>setCookies("accepted"));$("#cookie-reject").addEventListener("click",()=>setCookies("essential-only"));$("#cookie-settings").addEventListener("click",()=>{$("#cookie-banner").hidden=false});$("#year").textContent=new Date().getFullYear();$("#scenario-count").textContent=String(allScenarios().length).padStart(2,"0");renderCards();cookieBanner();
const feedbackDialog=$("#feedback-dialog");
$("#feedback-open").addEventListener("click",()=>feedbackDialog.showModal());
$("#feedback-footer").addEventListener("click",()=>feedbackDialog.showModal());
$("#feedback-close").addEventListener("click",()=>feedbackDialog.close());
feedbackDialog.addEventListener("click",e=>{if(e.target===feedbackDialog)feedbackDialog.close()});



const workspaceTabs=[...document.querySelectorAll(".sidebar-link")];
const workspacePanels=[...document.querySelectorAll("[data-tab-panel]")];
function openWorkspaceTab(name,updateHash=false){
 const target=workspaceTabs.find(tab=>tab.dataset.tab===name);if(!target)return;
 workspaceTabs.forEach(tab=>{const selected=tab===target;tab.classList.toggle("active",selected);tab.setAttribute("aria-selected",String(selected));tab.tabIndex=selected?0:-1});
 workspacePanels.forEach(panel=>{const selected=panel.dataset.tabPanel===name;panel.hidden=!selected;panel.classList.toggle("active",selected)});
 if(updateHash)history.replaceState(null,"","#"+({explorar:"explorar",historia:"montar-historia",criar:"criar",ideias:"inspiracoes",como:"como-funciona",novidades:"novidades"}[name]||""));
}
workspaceTabs.forEach((tab,index)=>{tab.addEventListener("click",()=>openWorkspaceTab(tab.dataset.tab,true));tab.addEventListener("keydown",event=>{if(!["ArrowDown","ArrowUp","Home","End"].includes(event.key))return;event.preventDefault();const next=event.key==="Home"?0:event.key==="End"?workspaceTabs.length-1:(index+(event.key==="ArrowDown"?1:-1)+workspaceTabs.length)%workspaceTabs.length;workspaceTabs[next].focus();openWorkspaceTab(workspaceTabs[next].dataset.tab,true)})});
document.querySelectorAll("[data-open-tab]").forEach(link=>link.addEventListener("click",()=>openWorkspaceTab(link.dataset.openTab,true)));
