(() => {
  'use strict';
  const apps = [
    {id:'sobre',name:'Sobre Mim',icon:'✳',template:'content-sobre'},
    {id:'projetos',name:'Meus Projetos',icon:'▧',template:'content-projetos'},
    {id:'habilidades',name:'Habilidades',icon:'⌘',template:'content-habilidades'},
    {id:'curriculo',name:'Currículo',icon:'▤',template:'content-curriculo'},
    {id:'contato',name:'Contato',icon:'↗',template:'content-contato'},
    {id:'terminal',name:'Terminal',icon:'>_',template:'content-terminal'},
    {id:'lab',name:'Kauã Lab',icon:'✦',template:'content-lab'}
  ];
  const openWindows = new Map();
  const layer = document.querySelector('#window-layer');
  const taskbarApps = document.querySelector('#taskbar-apps');
  const launcher = document.querySelector('#launcher');
  let topZ = 10;

  function updateClock(){
    const now=new Date();
    document.querySelector('#clock-time').textContent=new Intl.DateTimeFormat('pt-BR',{hour:'2-digit',minute:'2-digit'}).format(now);
    document.querySelector('#clock-date').textContent=new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short'}).format(now).replace('.','');
  }
  function focusWindow(id){
    const entry=openWindows.get(id); if(!entry)return;
    entry.window.classList.remove('is-minimized');
    entry.window.style.zIndex=String(++topZ);
    entry.taskButton.classList.remove('minimized');
    entry.taskButton.classList.add('active');
    openWindows.forEach((other,key)=>{if(key!==id)other.taskButton.classList.remove('active');});
  }
  function closeWindow(id){
    const entry=openWindows.get(id);if(!entry)return;
    entry.window.remove();entry.taskButton.remove();openWindows.delete(id);
  }
  function minimizeWindow(id){
    const entry=openWindows.get(id);if(!entry)return;
    entry.window.classList.add('is-minimized');entry.taskButton.classList.remove('active');entry.taskButton.classList.add('minimized');
  }
  function makeDraggable(win,bar){
    let startX=0,startY=0,left=0,top=0,moving=false;
    bar.addEventListener('pointerdown',event=>{
      if(event.target.closest('button')||window.matchMedia('(max-width: 700px)').matches)return;
      moving=true;bar.setPointerCapture(event.pointerId);startX=event.clientX;startY=event.clientY;
      const rect=win.getBoundingClientRect();const parent=layer.getBoundingClientRect();
      left=rect.left-parent.left;top=rect.top-parent.top;win.style.transform='none';win.style.left=`${left}px`;win.style.top=`${top}px`;win.style.margin='0';focusWindow(win.dataset.app);
    });
    bar.addEventListener('pointermove',event=>{
      if(!moving)return;const maxX=Math.max(0,layer.clientWidth-win.offsetWidth);const maxY=Math.max(0,layer.clientHeight-win.offsetHeight);
      win.style.left=`${Math.max(0,Math.min(maxX,left+event.clientX-startX))}px`;win.style.top=`${Math.max(0,Math.min(maxY,top+event.clientY-startY))}px`;
    });
    const stop=()=>{moving=false;};bar.addEventListener('pointerup',stop);bar.addEventListener('pointercancel',stop);
  }
  function openApp(id){
    const app=apps.find(item=>item.id===id);if(!app)return;
    launcher.hidden=true;document.querySelector('#start-button').classList.remove('active');
    if(openWindows.has(id)){focusWindow(id);return;}
    const contentSource=document.querySelector(`#${app.template}`);
    const contentTemplate=document.createElement('template');
    contentTemplate.innerHTML=contentSource.textContent.trim();
    const fragment=document.querySelector('#window-template').content.cloneNode(true);
    const win=fragment.querySelector('.app-window');win.dataset.app=id;
    win.querySelector('.window-app-icon').textContent=app.icon;win.querySelector('.window-title').textContent=app.name;
    win.querySelector('.window-content').append(contentTemplate.content.cloneNode(true));
    layer.append(win);
    const taskButton=document.createElement('button');taskButton.className='taskbar-app active';taskButton.type='button';taskButton.textContent=app.icon;taskButton.title=app.name;taskButton.setAttribute('aria-label',`Mostrar ${app.name}`);taskbarApps.append(taskButton);
    openWindows.set(id,{window:win,taskButton});win.style.zIndex=String(++topZ);
    win.addEventListener('pointerdown',()=>focusWindow(id));
    win.querySelector('.close-button').addEventListener('click',()=>closeWindow(id));
    win.querySelector('.minimize-button').addEventListener('click',()=>minimizeWindow(id));
    taskButton.addEventListener('click',()=>{const entry=openWindows.get(id);if(entry.window.classList.contains('is-minimized'))focusWindow(id);else if(entry.window.style.zIndex===String(topZ))minimizeWindow(id);else focusWindow(id);});
    makeDraggable(win,win.querySelector('.window-titlebar'));
    if(id==='lab')setupLab(win);
    if(id==='terminal')setupTerminal(win);
    if(id==='contato')setupContactForm(win);
  }
  function setupLab(win){
    const form=win.querySelector('.idea-form'),input=win.querySelector('#idea-input'),list=win.querySelector('.idea-list'),empty=win.querySelector('.lab-empty'),count=win.querySelector('.idea-count');
    let ideas=[];try{const saved=JSON.parse(localStorage.getItem('kauaos-ideas')||'[]');if(Array.isArray(saved))ideas=saved.filter(v=>typeof v==='string').slice(0,50);}catch{}
    const save=()=>{try{localStorage.setItem('kauaos-ideas',JSON.stringify(ideas));}catch{}};
    const render=()=>{list.replaceChildren();ideas.forEach((idea,index)=>{const item=document.createElement('li'),button=document.createElement('button'),text=document.createElement('span'),remove=document.createElement('span');button.type='button';text.textContent=idea;remove.textContent='× remover';button.append(text,remove);button.addEventListener('click',()=>{ideas.splice(index,1);save();render();});item.append(button);list.append(item);});empty.hidden=ideas.length>0;count.textContent=`${ideas.length} ${ideas.length===1?'ITEM':'ITENS'}`;};
    form.addEventListener('submit',event=>{event.preventDefault();const idea=input.value.trim();if(!idea)return;ideas.unshift(idea);ideas=ideas.slice(0,50);input.value='';save();render();input.focus();});render();
  }
  function setupTerminal(win){
    const form=win.querySelector('.terminal-form'),input=win.querySelector('#terminal-input'),history=win.querySelector('.terminal-history');
    const commands={help:'Comandos: whoami, skills, projects, status, clear, help',whoami:'Kauã Mattheus Buzzi — estudante do Ensino Médio Integrado em Informática para Internet (3ª A).',skills:'HTML5 · CSS3 · JavaScript · PHP · Vue.js · Ionic · MySQL · SQLite · Git · GitHub · APIs REST · Composer · Postman · VS Code · Desenvolvimento responsivo',projects:'Álbum da Copa (Ionic, Vue, SQLite) · SmartEvent (Ionic, Vue) · SkillLink 2.0 · APIs em PHP e Slim · Projeto de Drone',status:'Em desenvolvimento — aprendendo, criando e evoluindo.'};
    form.addEventListener('submit',event=>{event.preventDefault();const command=input.value.trim().toLowerCase();if(!command)return;if(command==='clear'){history.replaceChildren();input.value='';return;}const line=document.createElement('div');line.className='terminal-line';const typed=document.createElement('span');typed.className='command';typed.textContent=`kaua@kauaos:~$ ${command}`;const result=document.createElement('div');result.className='terminal-line';result.textContent=commands[command]||`Comando não encontrado: ${command}. Digite help.`;line.append(typed);history.append(line,result);input.value='';win.querySelector('.window-content').scrollTop=win.querySelector('.window-content').scrollHeight;});
    win.addEventListener('pointerdown',()=>input.focus(),{once:true});
  }
  function setupContactForm(win){
    const form=win.querySelector('.contact-form'),feedback=win.querySelector('.form-feedback');
    form.addEventListener('submit',async event=>{
      event.preventDefault();feedback.classList.remove('error');feedback.textContent='Enviando…';
      try{const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}});const result=await response.json();if(!response.ok||!result.success)throw new Error(result.message||'Não foi possível enviar a mensagem.');feedback.textContent=result.message;form.reset();}
      catch(error){feedback.classList.add('error');feedback.textContent=error instanceof TypeError?'Não foi possível conectar. Abra o projeto pelo XAMPP para enviar a mensagem.':error.message;}
    });
  }
  function initLauncher(){
    const grid=launcher.querySelector('.launcher-grid');
    apps.forEach(app=>{const button=document.createElement('button');button.type='button';button.className='desktop-app';button.innerHTML=`<span class="app-icon icon-${app.id}">${app.icon}</span><span></span>`;button.querySelector('span:last-child').textContent=app.name;button.addEventListener('click',()=>openApp(app.id));grid.append(button);});
  }
  document.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>openApp(button.dataset.open)));
  document.querySelector('#start-button').addEventListener('click',()=>{launcher.hidden=!launcher.hidden;document.querySelector('#start-button').classList.toggle('active',!launcher.hidden);});
  document.addEventListener('click',event=>{if(!launcher.hidden&&!launcher.contains(event.target)&&!event.target.closest('#start-button')){launcher.hidden=true;document.querySelector('#start-button').classList.remove('active');}});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!launcher.hidden){launcher.hidden=true;document.querySelector('#start-button').classList.remove('active');}});
  initLauncher();updateClock();setInterval(updateClock,1000);
})();
