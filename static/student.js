/* The learner code selects a local training profile. It is never a password or a staff login. */
(() => {
  "use strict";
  const base = "study:v1:" + new URL(".",document.baseURI).pathname;
  const activeKey = base + ":active";
  const dialog = document.getElementById("student-profile");
  const practice = document.getElementById("practice");
  const mast = document.querySelector(".mast-tools");
  const levels = [[0,"Стажёр"],[80,"Практик"],[200,"Знаток кассы"],[360,"Наставник"]];
  const bonus = /^(clean|refusal|cash)$/;
  const codes = /^\d{4,8}$/;
  const icons = {
    medal:'<circle cx="12" cy="15" r="6"/><path d="M8 10 3 2h6l3 5 3-5h6l-5 8M10 15l1.5 1.5L14 14"/>',
    spark:'<path d="m12 2 2.7 6.6L22 10l-5.3 5 .9 7-5.6-3.5L6 22l1.3-7L2 10l7-1.4Z"/>',
    receipt:'<path d="M5 22V2l3 2 4-2 4 2 3-2v20l-3-2-4 2-4-2Z M9 9h6M9 13h4"/>',
    bag:'<path d="m4 8-1 13h18L20 8H4M8 10V6a4 4 0 1 1 8 0v4"/>',
    cash:'<rect x="2" y="5" width="20" height="14" rx="3"/><circle cx="12" cy="12" r="3"/><path d="M5 12h1m12 0h1"/>',
    check:'<path d="m4 12 5 5L20 6"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
    dice:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 8h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1"/>'
  };
  const icon = key => '<svg class="study-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[key]+'</svg>';
  const account = () => identity === "guest" ? "Гостевой профиль" : identity === "review" ? "Режим правок" : "Ученик · "+identity;
  let identity="", profile, currentAward, enterCourse, homeState, homeURL;
  let temporary=false;
  const cache = new Map();
  function read(key, tab=false) {
    try { return (tab?sessionStorage:localStorage).getItem(key) ?? cache.get(key); }
    catch { temporary=true; return cache.get(key); }
  }
  function write(key,value,tab=false) {
    cache.set(key,value);
    try { (tab?sessionStorage:localStorage).setItem(key,value); }
    catch { temporary=true; }
  }
  function save() {
    write(base+":"+identity,JSON.stringify(profile));
  }
  function load(id) {
    identity=id;
    let data;
    try { data=JSON.parse(read(base+":"+id)||"null"); } catch { data=null; }
    if (!data || !/^[a-f0-9]{24}$/.test(data.device) || !data.scores || !data.shifts) {
      const device=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,"0")).join("");
      data={device,intro:false,scores:{},shifts:{}};
    }
    profile=data;
    save();
    if (!isReview) write(activeKey,id,true);
  }
  function stats() {
    const records=Object.values(profile.scores);
    const xp=records.reduce((n,r)=>n+(r.passed?40:10),0);
    const points=records.reduce((n,r)=>n+(!r.passed?0:r.first?100:60),0);
    const level=levels.findLastIndex(([min])=>min<=xp);
    const solved=records.filter(r=>r.passed).length;
    const done=id=>!!profile.scores[id]?.passed;
    const route=role=>[0,1,2].every(n=>done(role+n));
    const awards=[
      ["first","Первый зачёт","Справиться с одним заданием",solved>0,"spark"],
      ["cashier","Точный чек","Пройти все три покупки кассира без ошибок, можно с повтором",route("cashier"),"receipt"],
      ["admin","Вопрос решён","Помочь трём покупателям за администратора",route("admin"),"bag"],
      ["cash","До копейки","Верно выдать сдачу",done("cash"),"cash"],
      ["shift","На все случаи","Справиться с тремя заданиями практики",extraShift.missions.every(m=>done(m.id)),"medal"],
      ["mentor","Напарник","Дать верный совет новичку в обеих ролях",!!(profile.helped?.cashier && profile.helped?.admin),"spark"]
    ];
    return {xp,points,level,awards,solved};
  }
  function grant(id,success,attempt) {
    const before=stats();
    const old=profile.scores[id];
    if (old?.attempt===attempt) return {xp:0,points:0};
    profile.scores[id]={first:old?.first??success,passed:!!old?.passed||success,attempt};
    const after=stats();
    const gained=after.awards.filter((a,i)=>a[3]&&!before.awards[i][3]).map(a=>a[1]);
    const levelUp=after.level>before.level;
    const award={id,attempt,xp:after.xp-before.xp,points:after.points-before.points,gained,levelUp};
    profile.last=award;
    save();
    updateChip();
    if (award.xp) {
      const chip=document.querySelector("[data-profile]");
      if (chip && !matchMedia("(prefers-reduced-motion: reduce)").matches)
        chip.animate([{transform:"scale(1)"},{transform:"scale(1.07)"},{transform:"scale(1)"}],{duration:480});
    }
    return award;
  }
  function updateChip() {
    if (!identity) return;
    let chip=mast.querySelector("[data-profile]");
    if (!chip) {
      chip=document.createElement("button");
      chip.type="button";
      chip.dataset.profile="";
      chip.className="profile-chip";
      mast.prepend(chip);
    }
    const {xp,points,level}=stats();
    chip.setAttribute("aria-label","Профиль и достижения. "+xp+" XP, "+points+" очков");
    chip.innerHTML='<span class="rank">'+(level+1)+'</span><span data-xp>'+xp+' XP</span><span data-points>'+points+' очков</span>';
    document.querySelector(".mast").classList.add("with-student");
  }
  function levelCard() {
    const {level,xp,points,solved}=stats();
    const goal=levels[level+1]?.[0];
    return '<div class="level-card"><p>Уровень '+(level+1)+' · '+levels[level][1]+'</p><div><strong>'+xp+' XP</strong><span>'+points+' очков</span></div>'+
      '<progress value="'+xp+'" max="'+(goal||360)+'" aria-label="Опыт до следующего уровня"></progress>'+
      '<small>'+(goal?'Ещё '+(goal-xp)+' XP до уровня «'+levels[level+1][1]+'»':'Все 9 заданий пройдены')+'<span>Решено '+solved+' из 9</span></small></div>';
  }
  function showProfile() {
    const {awards}=stats();
    dialog.innerHTML='<div class="profile-top"><h2 id="student-title">'+account()+'</h2><button data-profile-close aria-label="Закрыть профиль">×</button></div>'+
      levelCard()+'<div class="profile-actions"><button data-toggle-audio>'+(register.isQuiet()?"Включить":"Выключить")+' звук</button>'+
      (isReview?'':'<button data-signout>Выйти из профиля</button>')+'</div><h3>Достижения</h3><ul class="award-list">'+awards.map(([key,title,goal,earned,symbol])=>
        '<li data-award="'+key+'" data-earned="'+earned+'"><span class="award-icon">'+icon(earned?symbol:"lock")+'</span><div><b>'+title+
        '</b><small>'+(earned?"Получено · ":"")+goal+'</small></div></li>').join("")+'</ul>'+
      '<details><summary>Как получить опыт и очки</summary><p>За верное решение с первой попытки вы получаете 40 XP и 100 очков. За первую ошибку получите 10 XP. Когда исправите её, добавим 30 XP и 60 очков. Всего за задание можно набрать 40 XP. Повторять можно сколько угодно.</p></details>';
    if (!dialog.open) dialog.showModal();
  }
  function practiceMenu() {
    const visual={clean:"receipt",refusal:"bag",cash:"cash"};
    return '<section class="practice-list"><div class="practice-head"><h2>Свободная практика</h2>'+
      '<button data-random>'+icon("dice")+'Наугад</button></div><div class="missions">'+extraShift.missions.map(m=>{
        const passed=profile.scores[m.id]?.passed;
        const inProgress=profile.shifts[m.id] && profile.shifts[m.id].phase!=="done";
        const retry=profile.scores[m.id]&&!passed;
        return '<button class="mission" data-mission="'+m.id+'"><span class="mission-icon">'+icon(visual[m.id])+'</span><span><b>'+m.title+
        '</b><span>'+m.description+'</span></span><small>'+(inProgress?'Продолжить':passed?'Пройдено':retry?'Повторить':'40 XP')+'</small></button>';
      }).join("")+'</div></section>';
  }
  function onScreen(s,archived,previous) {
    currentAward=null;
    if (s.screen==="review" && !archived) {
      const id=s.role+s.stage, attempt=s.participantCode+"/"+id+"/"+s.attemptNo;
      const fresh=previous?.screen==="case" && previous.participantCode===s.participantCode &&
        previous.stage===s.stage && previous.attemptNo===s.attemptNo;
      if (profile.last?.attempt===attempt) currentAward=profile.last;
      else if (!isReview || fresh) {
        currentAward=grant(id,s.case.outcome.success,attempt);
        if (fresh) register.play(!s.case.outcome.success?"error":currentAward.levelUp?"level":"success");
      }
    }
    updateChip();
  }
  function reward() {
    if (!currentAward) return "";
    const {xp,points,gained,levelUp}=currentAward;
    if (!xp) return '<div class="practice-award repeat">Повтор для тренировки. Результат в профиле сохранён.</div>';
    const labels=["+"+xp+" XP",points?"+"+points+" очков":"",levelUp?"Новый уровень · "+levels[stats().level][1]:"",...gained].filter(Boolean);
    return '<div class="practice-award" role="status">'+icon("medal")+'<b>'+labels.join(" · ")+'</b></div>';
  }
  const advice={
    cashier:{
      question:"«Сканер пикнул дважды, а в чеке одна бутылка сока. Мне пробить ещё раз?»",
      answers:["Да, пробей и потом убери лишнее.","Сначала пересчитай бутылки. Если она одна, чек уже верный."],
      correct:1,
      tip:"Звук помогает заметить сбой. Сколько спишется, видно по строке в чеке."
    },
    admin:{
      question:"«Покупатель оплатил два йогурта, а в пакете один. Оформлять возврат?»",
      answers:["Проверь прилавок. Может, второй йогурт всё ещё там.","Сразу верни деньги за один йогурт по чеку."],
      correct:0,
      tip:"Если йогурт у кассы, его можно сразу отдать. Покупателю не придётся ждать возврата."
    }
  };
  function mentor(s) {
    const task=advice[s.role];
    return '<section class="frame mentor" data-mentor="'+s.role+'"><h2>Новичок просит совета</h2><p>'+task.question+'</p>'+
      '<div class="mentor-options">'+task.answers.map((text,i)=>'<button data-mentor-answer="'+i+'">'+text+'</button>').join("")+'</div>'+
      '<p class="mentor-reply" role="status"></p></section>';
  }
  function answerPeer(button) {
    const panel=button.closest("[data-mentor]");
    const role=panel.dataset.mentor;
    const task=advice[role];
    const correct=Number(button.dataset.mentorAnswer)===task.correct;
    const reply=panel.querySelector(".mentor-reply");
    const known=profile.helped?.[role];
    if (correct) {
      profile.helped={...profile.helped,[role]:true};
      save();
      const unlocked=profile.helped.cashier && profile.helped.admin && !known;
      reply.textContent=(unlocked?"Значок «Напарник» ваш! ":"Хороший совет. ")+task.tip;
      panel.querySelectorAll("button").forEach(b=>b.disabled=true);
      register.play(unlocked?"level":"success");
    } else {
      reply.textContent=role==="cashier"?"Если бутылка одна, после ещё одного сканирования в чеке будет две. Как это проверить заранее?":
        "Вдруг второй йогурт просто забыли положить в пакет? Где его стоит поискать?";
      register.play("error");
    }
    button.dataset.correct=correct;
  }
  function show(html,route) {
    window.checkoutUI?.dispose(app);
    mast.querySelector("[data-profile]")?.remove();
    document.querySelector(".mast").classList.remove("with-student");
    context.textContent="";
    if(isReview) {
      history.replaceState(null,"",route);
      window.dispatchEvent(new Event("hashchange"));
    } else offerReview(route);
    app.dataset.screen="entry";
    app.innerHTML=html;
    app.setAttribute("aria-busy","false");
    document.title=app.querySelector("h1").textContent+" — Учебная касса";
    window.checkoutUI?.mount(app);
    window.scrollTo(0,0);
    app.querySelector("h1").focus({preventScroll:true});
  }
  function loginScreen() {
    show('<div class="student-entry"><img class="student-art" src="./welcome.webp" alt="Кассир и администратор встречают вас в магазине">'+
      '<div class="signin-panel">'+heading("Вход в тренажёр")+
      '<p>Попробуйте себя за кассой. Ошибки здесь можно исправить, а смену — повторить.</p>'+
      '<form id="student-form" novalidate><label for="student-code">Учебный код</label>'+
      '<input id="student-code" inputmode="numeric" autocomplete="off" placeholder="От 4 до 8 цифр" aria-describedby="code-note code-error">'+
      '<small id="code-note">Придумайте код или введите прежний. Он открывает ваш прогресс только в этом браузере. Не используйте личный ПИН.</small>'+
      '<small id="code-error" role="alert" hidden></small>'+
      '<button class="strong" data-fluid-button="primary" data-student-login type="submit">Войти</button></form>'+
      '<button data-fluid-button="secondary" data-demo>Попробовать без кода</button></div></div>',"#login");
  }
  function openTour(levelsPage=false) {
    const bar='<div class="tour-bar"><span>Знакомство · '+(levelsPage?2:1)+' из 2</span><button data-tour-skip>Пропустить</button></div>';
    const screen=levelsPage?
      heading("Здесь можно ошибаться")+'<p>Проверьте чек, пока покупатель не приложил карту. Если ошибка останется, разберём её вместе.</p>'+
      '<div class="tour-awards"><div>'+icon("spark")+'<b>40 XP · 100 очков</b><span>За верное решение с первого раза</span></div>'+
      '<div>'+icon("medal")+'<b>40 XP · 60 очков</b><span>Если сначала ошиблись, а потом исправили</span></div></div>'+
      '<p class="meta">Опыт повышает уровень. Очки показывают, как часто вы справляетесь с первой попытки. Спешить не нужно.</p>'+
      '<div class="actions"><button data-tour-back>Назад</button><button class="strong" data-fluid-button="primary" data-tour-done>Выбрать роль</button></div>':
      heading("Первый товар")+'<p data-tour-text>Нажмите на сок или перетащите его на сканер. Посмотрите, что появится в чеке.</p>'+
      '<div class="counter tour-counter"><div class="conveyor"><button class="unit" data-move="product" data-tour-scan aria-label="Сканировать сок"><span class="product-art product-juice"></span><span>Сок</span></button></div>'+
      '<button data-scanner><span class="scanner-window"><i></i></span><span>Сканер</span></button></div>'+
      '<div class="tour-check" role="status"><b>Чек пока пуст</b><strong>0 ₽</strong></div>'+
      '<button class="strong" data-fluid-button="primary" data-tour-next disabled>Дальше</button>';
    show('<section class="tour-panel">'+bar+screen+'</section>',levelsPage?"#tour/levels":"#tour");
  }
  function signIn(id) {
    load(isReview?"review":id);
    if (!profile.intro||isReview) openTour(); else resume();
  }
  function resume() {
    if (isReview && ["#login","#tour","#tour/levels"].includes(location.hash)) history.replaceState(null,"","#welcome");
    if (temporary) showError(new Error("Браузер не сохраняет данные. Прогресс доступен, пока эта страница открыта."));
    if (missionHash()) playMission(missionHash(),false);
    else enterCourse();
  }
  const missionHash=()=>location.hash.match(/^#practice\/(clean|refusal|cash)$/)?.[1];
  const hasRoute=()=>!!missionHash()||["#login","#tour","#tour/levels"].includes(location.hash);
  function closePractice() {
    practice.replaceChildren();
    practice.hidden=true;
    app.hidden=false;
  }
  function leave() {
    if (missionHash() && history.state?.courseShift && homeURL) return history.back();
    closePractice();
    if (missionHash()) history.replaceState(homeState||null,"",homeURL||location.pathname+location.search+(isReview?"#welcome":""));
    if(state) draw(state); else enterCourse();
    window.scrollTo(0,0);
  }
  function playMission(id,push) {
    if (!bonus.test(id)) return;
    if (push) {
      homeState=history.state;
      homeURL=location.href;
      history.pushState({courseShift:id},"","#practice/"+id);
    }
    if(isReview) window.dispatchEvent(new Event("hashchange"));
    else offerReview("#practice/"+id);
    updateChip();
    context.textContent="";
    app.hidden=true;
    practice.hidden=false;
    const previous=profile.shifts[id];
    const snapshot=push && previous?.phase==="done"?null:previous;
    document.title=extraShift.missions.find(m=>m.id===id).title+" — Учебная касса";
    extraShift.mount(practice,id,{
      onExit:leave,play:register.play,
      save(s){profile.shifts[id]=s;save()},
      onResult(result){
        if (!isPages && !isReview) {
          const {attemptId,hintUsed,success}=result;
          request("practice",{id,attemptId,hintUsed,success}).catch(()=>showError(new Error("Ваш прогресс сохранён в браузере. Результат практики не удалось передать в отчёт.")));
        }
        return grant(id,!!result.success,"extra/"+id+"/"+result.attemptId);
      }
    },snapshot);
    window.scrollTo(0,0);
  }
  function start(ready) {
    enterCourse=ready;
    document.addEventListener("submit",event=>{
      if (event.target.id!=="student-form") return;
      event.preventDefault();
      const input=app.querySelector("#student-code");
      const id=input.value.trim();
      if (!codes.test(id)) {
        input.setAttribute("aria-invalid","true");
        const message=app.querySelector("#code-error");
        message.textContent="Введите от 4 до 8 цифр без пробелов.";
        message.hidden=false;
        input.focus();
        return;
      }
      signIn(id);
    });
    document.addEventListener("click",event=>{
      const b=event.target.closest("button");
      if (!b || b.disabled || pending) return;
      const d=b.dataset;
      if ("mentorAnswer" in d) answerPeer(b);
      if ("demo" in d) signIn("guest");
      if ("tourScan" in d) {
        register.play("scan");
        const scanner=app.querySelector("[data-scanner]");
        register.fly(b,scanner,false);
        app.querySelector("[data-tour-text]").textContent="Одна бутылка на ленте, одна в чеке. Так же сверяйте количество перед оплатой.";
        scanner.classList.add("just-read");
        scanner.disabled=true;
        app.querySelector(".conveyor").innerHTML='<span>У покупателя · Сок × 1</span>';
        app.querySelector(".tour-check").innerHTML='<b>Сок · 1 шт.</b><strong>110 ₽</strong>';
        const next=app.querySelector("[data-tour-next]");
        next.disabled=false;
        next.focus({preventScroll:true});
      }
      if ("tourBack" in d) openTour();
      if ("tourNext" in d) openTour(true);
      if ("tourDone" in d || "tourSkip" in d) {profile.intro=true;save();resume()}
      if ("profile" in d) showProfile();
      if ("profileClose" in d) dialog.close();
      if ("toggleAudio" in d) {
        register.toggle();
        const sound=app.querySelector("[data-sound]");
        if(sound) sound.outerHTML=register.soundButton();
        b.textContent=register.isQuiet()?"Включить звук":"Выключить звук";
      }
      if ("signout" in d) {
        write(activeKey,"",true);
        history.replaceState(null,"",location.pathname);
        location.reload();
      }
      if (d.mission) playMission(d.mission,true);
      if ("random" in d) {
        const unseen=extraShift.missions.filter(m=>!profile.scores[m.id]?.passed);
        const pool=unseen.length?unseen:extraShift.missions;
        playMission(pool[Math.floor(Math.random()*pool.length)].id,true);
      }
    });
    window.addEventListener("popstate",event=>{
      if (!profile) return;
      if (missionHash()) playMission(missionHash(),false);
      else if (isReview && hasRoute()) {
        closePractice();
        if (location.hash==="#login") loginScreen();
        else openTour(location.hash==="#tour/levels");
      }
      // Let the review hash handler open a pasted case without overwriting its fragment.
      else if (isReview && isPages && !event.state?.checkoutScreen) closePractice();
      else if (!practice.hidden) leave();
    });
    if (isReview) {
      load("review");
      if (location.hash==="#login") return loginScreen();
      if (location.hash==="#tour"||location.hash==="#tour/levels") return openTour(location.hash.endsWith("levels"));
      return resume();
    }
    const id=read(activeKey,true);
    if (!codes.test(id) && id!=="guest") return loginScreen();
    signIn(id);
  }
  const device=()=>identity && identity!=="guest" ? profile.device : "";
  window.Student={start,onScreen,practiceMenu,finish:levelCard,mentor,reward,device,hasRoute,
    practising:()=>!practice.hidden,suffix:()=>device()?":"+device():""};
})();
