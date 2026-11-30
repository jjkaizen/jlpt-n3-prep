(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))a(d);new MutationObserver(d=>{for(const u of d)if(u.type==="childList")for(const c of u.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function s(d){const u={};return d.integrity&&(u.integrity=d.integrity),d.referrerPolicy&&(u.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?u.credentials="include":d.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(d){if(d.ep)return;d.ep=!0;const u=s(d);fetch(d.href,u)}})();const ee="jlpt_selected_level",G={N3:"jlpt_n3_daily_state_v1",N4:"jlpt_n4_daily_state_v1"};function me(){try{const i=(new URLSearchParams(window.location.search).get("level")||"").toUpperCase();if(i==="N3"||i==="N4")return localStorage.setItem(ee,i),i;const s=(localStorage.getItem(ee)||"").toUpperCase();if(s==="N3"||s==="N4")return s}catch{}return"N3"}const U="v20";if("serviceWorker"in navigator){let t=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{t||(t=!0,window.location.reload())}),window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(i=>i.update().catch(()=>{})).catch(()=>{})})}function le(t){try{const i=G[t]||G.N3,s=localStorage.getItem(i);if(s){const a=JSON.parse(s);if(a&&typeof a=="object"&&a.days)return t==="N3"&&!a.n3ShuffledNov30&&(a.days={},a.n3ShuffledNov30=!0,localStorage.setItem(i,JSON.stringify(a))),a}}catch(i){console.warn("Failed to parse saved state:",i)}return t==="N3"?{days:{},n3ShuffledNov30:!0}:{days:{}}}const ae=me(),e={level:ae,examsByLevel:{},decksByLevel:{},loadingExams:!0,loadingDeck:!1,store:le(ae),activeTab:"daily",currentExamDay:null,timerPaused:!1,timerInterval:null,showJumpDrawer:!1,openTranscripts:{},playingQuestion:null,activeWordPopup:null,showBackupModal:!1,deckFilter:"all",deckHideMastered:!1,deckHideKatakana:!0,deckViewMode:"card",tableMaskReading:!1,tableMaskMeaning:!1,deckQueue:[],deckCursor:0,deckFlipped:!1,deckSessionReviewed:0};function F(){return e.examsByLevel[e.level]||[]}function de(){return e.decksByLevel[e.level]||[]}function te(){return e.level==="N4"?90:95}async function ce(t){if(e.examsByLevel[t]){e.loadingExams=!1;return}e.loadingExams=!0,y();try{const i=t==="N4"?`./data/exams-n4.json?v=${U}`:`./data/exams-n3.json?v=${U}`,a=await(await fetch(i,{cache:"no-cache"})).json();e.examsByLevel[t]=a}catch(i){console.error("Failed to load exams for",t,i),e.examsByLevel[t]=[]}e.loadingExams=!1,y()}async function se(t){if(e.decksByLevel[t]){e.deckQueue.length||B(!1);return}e.loadingDeck=!0,y();try{const i=t==="N4"?`./data/deck-n4.json?v=${U}`:`./data/deck-n3.json?v=${U}`,a=await(await fetch(i,{cache:"no-cache"})).json();e.decksByLevel[t]=a}catch(i){console.error("Failed to load deck for",t,i),e.decksByLevel[t]=[]}e.loadingDeck=!1,B(!1),y()}function _(t){var i,s,a;if(e.store.deck||(e.store.deck={}),t&&typeof t=="object"){const d=String(t.w||"").trim();return((i=e.store.deck[d])==null?void 0:i.status)||((s=e.store.deck[t.id])==null?void 0:s.status)||"new"}return((a=e.store.deck[t])==null?void 0:a.status)||"new"}function V(t,i){e.store.deck||(e.store.deck={});const s=t&&typeof t=="object"?String(t.w||"").trim():String(t||"").trim(),a=e.store.deck[s]||{reps:0};e.store.deck[s]={status:i,reps:(a.reps||0)+1},t&&typeof t=="object"&&t.id&&(e.store.deck[t.id]=e.store.deck[s]),N()}function W(t){var u,c;if(!t.day||!t.qNum)return!1;const i=(u=e.store.days)==null?void 0:u[t.day];if(!i||i.status!=="completed")return!1;const a=F().find(n=>n.day===t.day),d=a==null?void 0:a.questions.find(n=>n.qNum===t.qNum);return d?((c=i.answers)==null?void 0:c[t.qNum])!==d.answer:!1}function Y(t){return/[\u30a0-\u30ff]/.test(String(t||""))}function B(t=!1){const i=de();if(!i.length){e.deckQueue=[],e.deckCursor=0,e.deckFlipped=!1;return}const s=new Set;let a=i.filter(d=>{const u=String(d.w||"").replace(/^[〜～\s]+/,"").trim();if(!u||e.deckHideKatakana&&Y(u)||s.has(u))return!1;s.add(u);const c=_(d),n=/[\u4e00-\u9faf]/.test(u);return e.deckHideMastered&&c==="mastered"&&e.deckFilter!=="weak"&&e.deckFilter!=="yellow"&&e.deckViewMode!=="table"?!1:e.deckFilter==="weak"?c==="struggling"||W(d):e.deckFilter==="yellow"?c==="reviewing":e.deckFilter==="kanji"?n:e.deckFilter==="kana"?!n&&!Y(u):e.deckFilter==="adverb_grammar"?d.cat==="adverb_grammar":!0});if(!t)a=[...a].sort((d,u)=>{const c=String(d.w||"").replace(/^[〜～\s]+/,""),n=String(u.w||"").replace(/^[〜～\s]+/,""),l=/[\u4e00-\u9faf]/.test(c),r=/[\u4e00-\u9faf]/.test(n);if(l!==r)return l?1:-1;if(l){const m=c.replace(/^[^\u4e00-\u9faf]+/,""),v=n.replace(/^[^\u4e00-\u9faf]+/,""),f=m.localeCompare(v,"ja");if(f!==0)return f}return c.localeCompare(n,"ja")});else{a=[...a];for(let d=a.length-1;d>0;d--){const u=Math.floor(Math.random()*(d+1));[a[d],a[u]]=[a[u],a[d]]}}e.deckQueue=a,e.deckCursor=0,e.deckFlipped=!1}function N(){try{const t=G[e.level]||G.N3;localStorage.setItem(t,JSON.stringify(e.store))}catch(t){console.warn("Failed to save state:",t)}}function D(t){if(!e.store.days[t])e.store.days[t]={status:"not_started",answers:{},starSlots:{},remainingSeconds:1800,lastQuestion:1,score:null,completedAt:null};else{const i=e.store.days[t];if(i.remainingSeconds>1800&&(i.remainingSeconds=1800),i.lastQuestion>20&&(i.lastQuestion=1),i.answers)for(const s of Object.keys(i.answers))Number(s)>20&&delete i.answers[s]}return e.store.days[t]}function fe(t,i){let s=0,a=0,d=0,u=0,c=0,n=0,l=0;for(const k of t.questions){const o=i[k.qNum]===k.answer;if(k.section==="vocab"||k.section==="grammar")a++,o&&s++;else if(k.section==="reading"){c++;const M=k.mondaiId==="r-m4"?12:16;o&&(u++,d+=M)}else k.section==="listening"&&(l++,o&&n++)}const r=Math.round(s/Math.max(1,a)*60),m=Math.min(60,Math.round(d)),v=Math.round(n/Math.max(1,l)*60),f=r+m+v,b=e.level==="N4"?f>=90&&r+m>=38&&v>=19:f>=95&&r>=19&&m>=19&&v>=19;return{langScore:r,readScore:m,listenScore:v,totalScore:f,passed:b,langRaw:s,langTotal:a,readRaw:u,readTotal:c,listenRaw:n,listenTotal:l}}function K(t){const i=Math.max(0,Math.floor(t)),s=Math.floor(i/60),a=i%60;return`${String(s).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function g(t=""){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const ne=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("ja",{granularity:"word"}):null;function X(t){return`https://jpdb.io/search?q=${encodeURIComponent(t)}&lang=english#a`}function ie(t){if(!t)return"";if(!ne)return`<a class="jp-word" href="${X(t)}" target="_blank" rel="noopener noreferrer">${g(t)}</a>`;const i=[...ne.segment(t)];let s="";for(const a of i){const d=a.segment;if(!(a.isWordLike&&/[\u3040-\u30ff\u4e00-\u9faf]/.test(d))){s+=g(d);continue}s+=`<a class="jp-word" href="${X(d)}" target="_blank" rel="noopener noreferrer">${g(d)}</a>`}return s}function L(t){return t?String(t).split(/(<u>[\s\S]*?<\/u>)/g).map(s=>{if(s.startsWith("<u>")&&s.endsWith("</u>")){const a=s.slice(3,-4);return`<u>${ie(a)}</u>`}return s.split(`
`).map(a=>ie(a)).join("<br/>")}).join(""):""}function ve(){const t=F();if(!t.length)return 1;for(const i of t)if(D(i.day).status==="in_progress")return i.day;for(const i of t)if(D(i.day).status!=="completed")return i.day;return t.length}let I=null;function oe(){return!document.hidden&&document.hasFocus()}function ue(t){let i=0;for(const s of Object.keys(t||{})){const a=Number(s);a>=1&&a<=7?i+=23.3333/7:a>=8&&a<=12?i+=16.6667/5:a>=13&&a<=16?i+=33.3333/4:a>=17&&a<=20&&(i+=26.6667/4)}return Math.min(100,Math.round(i*10)/10)}function pe(t){const i=Math.max(0,1800-t);return i<420?"Target: 語彙 Q1–7 (Finish by 23:00 left / 7m)":i<720?"Target: 文法 Q8–12 (Finish by 18:00 left / 12m)":i<1320?"Target: 読解 Q13–16 (Finish by 08:00 left / 22m)":"Target: 聴解 Q17–20 (Finish by 00:00 / 30m)"}function H(){if(!e.currentExamDay)return;const t=D(e.currentExamDay),i=document.getElementById("live-timer-val"),s=document.getElementById("live-timer-box");i&&(i.textContent=K(t.remainingSeconds)),s&&(e.timerPaused?s.classList.add("paused"):s.classList.remove("paused"));const a=Math.max(0,1800-t.remainingSeconds),d=Math.min(100,a/1800*100),u=ue(t.answers),c=document.getElementById("live-time-bar-fill");c&&(c.style.width=`${d.toFixed(1)}%`,d>u+6?c.classList.add("behind"):c.classList.remove("behind"));const n=document.getElementById("live-time-bar-label");n&&(n.textContent=`⏱ ${Math.floor(a/60)}m / 30m`);const l=document.getElementById("live-pace-target-text");l&&(l.textContent=pe(t.remainingSeconds))}function re(t){J();const i=D(t);i.status!=="completed"&&(i.status==="not_started"&&(i.status="in_progress",N()),e.timerPaused=!oe(),e.timerInterval=setInterval(()=>{if(e.activeTab!=="exam"||!e.currentExamDay)return;if(!oe()){e.timerPaused||(e.timerPaused=!0,N(),H());return}e.timerPaused&&(e.timerPaused=!1,H());const a=D(e.currentExamDay);if(a.status==="completed"){J();return}a.remainingSeconds>0&&(a.remainingSeconds--,H(),a.remainingSeconds%5===0&&N())},1e3))}function J(){e.timerInterval&&(clearInterval(e.timerInterval),e.timerInterval=null),N()}function O(){I&&(I.pause(),I.currentTime=0,I=null),e.playingQuestion=null}document.addEventListener("visibilitychange",()=>{document.hidden?(e.timerPaused=!0,N(),H()):e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,H())});window.addEventListener("blur",()=>{e.timerPaused=!0,N(),H()});window.addEventListener("focus",()=>{!document.hidden&&e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,H())});window.addEventListener("pagehide",()=>{e.timerPaused=!0,N()});window.addEventListener("beforeunload",()=>{N()});function ge(){return new Promise(t=>{try{const i=window.AudioContext||window.webkitAudioContext;if(!i)return t();const s=new i,a=s.currentTime,d=(u,c,n)=>{const l=s.createOscillator(),r=s.createGain();l.type="sine",l.frequency.setValueAtTime(u,c),r.gain.setValueAtTime(.15,c),r.gain.exponentialRampToValueAtTime(.001,c+n),l.connect(r),r.connect(s.destination),l.start(c),l.stop(c+n)};d(659.25,a,.35),d(523.25,a+.35,.55),setTimeout(()=>{s.close().catch(()=>{}),t()},950)}catch{t()}})}async function be(t){if(e.playingQuestion===t.qNum){O(),y();return}if(O(),e.playingQuestion=t.qNum,y(),await ge(),e.playingQuestion!==t.qNum)return;const i=t.audioFile||`./audio/d${e.currentExamDay}-q${t.qNum}.mp3`,s=new Audio(i);I=s,s.onended=()=>{e.playingQuestion===t.qNum&&(e.playingQuestion=null,I=null,y())},s.onerror=()=>{e.playingQuestion=null,I=null,e.openTranscripts[t.qNum]=!0,y()};try{await s.play()}catch{e.playingQuestion=null,I=null,e.openTranscripts[t.qNum]=!0,y()}}function ye(){const t=F();if(e.loadingExams||!t.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Daily Exam Papers...</b></div>`;const i=te(),s=ve(),a=t.find(f=>f.day===s)||t[0],d=D(a.day),u=Object.keys(d.answers).length;let c=0,n=0,l=0;for(const f of t){const b=D(f.day);b.status==="completed"&&b.score&&(c++,n+=b.score.totalScore,b.score.passed&&l++)}const r=c>0?Math.round(n/c):null;let m="";d.status==="in_progress"?m=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${a.day}">
      ▶ Resume ${e.level} Day ${a.day} (Q${d.lastQuestion||1} · ${u}/${a.totalQuestions} · ${K(d.remainingSeconds)} left)
    </button>`:m=`<button class="btn-primary" data-action="open-exam" data-day="${a.day}">
      ▶ Start ${e.level} Day ${a.day} Paper (${a.labelEn} · 30 min)
    </button>`;const v=t.map(f=>{const b=D(f.day),k=Object.keys(b.answers).length,E=Math.round(k/f.totalQuestions*100),o=f.day===s;let M='<span class="badge badge-not-started">Not Started · 30:00</span>',A="<span>20 Questions (Vocab 7 · Grammar 5 · Reading 4 · Listening 4)</span>",j=`<button class="btn-primary" data-action="open-exam" data-day="${f.day}">Start 30m Paper</button>`;if(b.status==="in_progress")M=`<span class="badge badge-progress">In Progress · ${k}/${f.totalQuestions} Answered · ${K(b.remainingSeconds)} left</span>`,A=`<span>Paused at Question ${b.lastQuestion||1} — Ready to resume anytime</span>`,j=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${f.day}">Resume (Q${b.lastQuestion||1}) →</button>`;else if(b.status==="completed"&&b.score){const P=b.score;M=P.passed?`<span class="badge badge-pass">PASS 合格 · ${P.totalScore} / 180</span>`:`<span class="badge badge-fail">SCORE · ${P.totalScore} / 180 (Need ${i})</span>`,A=`<span>言語知識 <b>${P.langScore}/60</b> · 読解 <b>${P.readScore}/60</b> · 聴解 <b>${P.listenScore}/60</b></span>`,j=`
          <button class="btn-secondary" data-action="open-exam" data-day="${f.day}">Review Paper</button>
          <button class="btn-secondary" data-action="reset-day" data-day="${f.day}" title="Reset and retake this day">Retake</button>
        `}return`
        <div class="day-card ${o?"is-current":""} ${b.status==="completed"?"is-completed":""}">
          <div class="day-left">
            <div class="day-num-box">
              <span class="d-small">${e.level} D</span>
              <span class="d-big">${f.day}</span>
            </div>
            <div class="day-info">
              <div class="day-date-row">
                <span class="day-date-title">${g(f.labelEn)}</span>
                <span class="day-date-ja">${g(f.labelJa)}</span>
                ${M}
              </div>
              <div class="day-meta-row">
                ${A}
              </div>
              <div class="day-progress-bar">
                <div class="day-progress-fill ${b.status==="completed"?"done":""}" style="width: ${b.status==="completed"?100:E}%"></div>
              </div>
            </div>
          </div>
          <div class="day-actions">
            ${j}
          </div>
        </div>
      `}).join("");return`
    <div class="hero-banner">
      <div class="hero-top">
        <div>
          <span class="hero-eyebrow">NEXT UP · 30-MINUTE SCALED JLPT ${e.level} EXAM</span>
          <h1 class="hero-title">${e.level} Day ${a.day}: ${g(a.labelEn)}（${g(a.labelJa)}）</h1>
          <p class="hero-desc">
            20 exam-style questions in 30 minutes. Start and stop whenever you want—timer auto-pauses when you leave the tab. Tap any Japanese word to open it in <b>jpdb.io</b>.
          </p>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.45rem; align-items:flex-end;">
          ${m}
          <button class="btn-secondary" style="font-size:0.75rem; padding:0.3rem 0.65rem;" data-action="share-level-link">
            🔗 Copy Direct ${e.level==="N3"?"N4 (Friend)":"N3"} Link
          </button>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat-pill">
          <div class="stat-label">${e.level} DAYS COMPLETED</div>
          <div class="stat-val">${c} / 34 Days</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${r!==null?`${r} / 180`:"— / 180"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">PASS RATE (≥${i}/180)</div>
          <div class="stat-val">${c>0?`${l} / ${c} Passed`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">EXAM DAY</div>
          <div class="stat-val">Sun, 6 Dec 2026</div>
        </div>
      </div>
    </div>

    <div class="days-grid">
      ${v}
    </div>

    <div class="exam-day-milestone">
      <div>
        <div style="font-size:0.75rem; font-weight:800; color:#fcd34d; letter-spacing:0.06em;">DAY 35 · TARGET EXAM DAY</div>
        <div style="font-size:1.2rem; font-weight:900; font-family:var(--font-serif);">Sunday, 6 December 2026（12月6日・日曜日）</div>
        <div style="font-size:0.84rem; color:#d4d4d8; margin-top:0.15rem;">
          Official JLPT ${e.level} Test Day · Pass Mark: ${i} / 180 Total
        </div>
      </div>
      <button class="btn-secondary" data-action="switch-tab" data-tab="progress">
        📈 View ${e.level} Score Trend
      </button>
    </div>
  `}function we(){const t=F();if(!t.length)return"";const i=t.find(o=>o.day===e.currentExamDay)||t[0],s=D(i.day),a=s.status==="completed",d=Object.keys(s.answers).length,u=te();let c=null,n=null;const l={vocab:{title:"第1部：言語知識（文字・語彙）",meta:"目安時間：7分（全7問 · Q1〜Q7）"},grammar:{title:"第2部：言語知識（文法）・読解 【文法】",meta:"目安時間：5分（全5問 · Q8〜Q12）"},reading:{title:"第2部：言語知識（文法）・読解 【読解】",meta:"目安時間：10分（全4問 · Q13〜Q16）"},listening:{title:"第3部：聴解（リスニング）",meta:"目安時間：8分（全4問 · Q17〜Q20）"}};let r="";for(const o of i.questions){if(o.section!==c){c=o.section;const S=l[o.section];r+=`
        <div class="section-divider-banner" id="sec-${o.section}">
          <span>${g(S.title)}</span>
          <span style="font-size:0.78rem; font-weight:600; color:#d4d4d8;">${g(S.meta)}</span>
        </div>
      `}if(o.mondaiId!==n&&(n=o.mondaiId,r+=`
        <div class="mondai-header">
          ${L(o.mondaiTitle)}
        </div>
      `),o.passageText||o.passageTable){const S=o.passageTitle?`<div class="passage-title-bar">${L(o.passageTitle)}</div>`:"",h=o.passageLabel?`<b>${g(o.passageLabel)}</b> `:"",q=(o.passageText||"").split(/\n\n+/).filter(Boolean).map((C,R)=>`<p class="passage-paragraph">${R===0?h:""}${L(C)}</p>`).join("");let T="";if(o.passageTable){const C=o.passageTable.headers.map(p=>`<th>${L(p)}</th>`).join(""),R=o.passageTable.rows.map(p=>`<tr>${p.map(w=>`<td>${L(w)}</td>`).join("")}</tr>`).join("");T=`
          <div class="info-table-wrap">
            <table class="info-table">
              <thead><tr>${C}</tr></thead>
              <tbody>${R}</tbody>
            </table>
          </div>
        `}const x=o.passageNotes?`<div class="passage-notes">${L(o.passageNotes)}</div>`:"";r+=`
        <div class="reading-passage-box style-${o.passageStyle||"essay"}">
          ${S}
          ${q}
          ${T}
          ${x}
        </div>
      `}let M="";if(o.section==="listening"){const S=e.playingQuestion===o.qNum,h=a||!!e.openTranscripts[o.qNum],q=o.audioFile||`./audio/d${i.day}-q${o.qNum}.mp3`,T=(o.dialogue||[]).map(x=>`
          <div class="dialogue-line">
            <span class="speaker-tag">${x.speaker==="M"?"男 (Male)":"女 (Female)"}</span>
            ${L(x.text)}
          </div>
        `).join("");M=`
        <div class="listening-box">
          <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
            🎧 <b>状況：</b>${L(o.listeningIntro)}
          </div>
          <div class="listening-controls">
            <button class="btn-audio ${S?"playing":""}" data-action="play-audio" data-qnum="${o.qNum}">
              ${S?"⏹ 音声を停止 (Stop Audio)":"▶ 会話音声を再生 (Play Dialogue MP3)"}
            </button>
            <audio controls preload="none" src="${g(q)}" style="height:32px; max-width:240px;"></audio>
            <button class="btn-secondary" data-action="toggle-script" data-qnum="${o.qNum}">
              ${h?"スクリプトを隠す (Hide Text)":"📖 スクリプトを見る (Show Dialogue Text)"}
            </button>
          </div>
          ${h?`<div class="dialogue-transcript">
                  ${T}
                </div>`:""}
        </div>
      `}let A="";if(o.type==="star"){const S=s.starSlots[o.qNum]||[null,null,null,null],h=[0,1,2,3].map(T=>{const x=T+1===o.starPosition,C=S[T],R=C!=null?`${C+1}. ${o.options[C]}`:x?"★":`Slot ${T+1}`;return`<span class="star-slot ${x?"is-star":""}" data-action="clear-star-slot" data-qnum="${o.qNum}" data-slot="${T}" title="Tap to clear slot">${g(R)}</span>`}).join(""),q=o.options.map((T,x)=>`<button class="btn-secondary" style="padding:0.22rem 0.55rem; font-size:0.78rem;" data-action="add-star-frag" data-qnum="${o.qNum}" data-optidx="${x}">+${x+1}: ${g(T)}</button>`).join(" ");A=`
        <div class="star-builder-box">
          <div style="font-size:0.75rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.3rem;">
            ★ Sentence Scramble Helper (Tap fragments below to test order; slot ${o.starPosition} is ★):
          </div>
          <div class="star-slots-row">
            <span>${L(o.prefix)}</span>
            ${h}
            <span>${L(o.suffix)}</span>
          </div>
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
            ${q}
            <button class="btn-secondary" style="padding:0.22rem 0.5rem; font-size:0.72rem;" data-action="reset-star" data-qnum="${o.qNum}">Clear</button>
          </div>
        </div>
      `}const j=s.answers[o.qNum],P=o.options.every(S=>S.length<=16)?"compact-grid":"";!a&&o.hideTargetReading&&o.targetWord;const Q=o.options.map((S,h)=>{const q=j===h;let T=q?"selected":"";a&&(h===o.answer?T="graded-correct":q&&h!==o.answer&&(T="graded-wrong"));const x=o.mondaiId==="v-m1"?g(S):L(S,{qNum:o.qNum});return`
          <div class="option-row ${T}">
            <button
              type="button"
              class="option-bubble"
              data-action="select-option"
              data-qnum="${o.qNum}"
              data-optidx="${h}"
              aria-label="Select choice ${h+1}"
            >
              ${h+1}
            </button>
            <div class="option-text">
              ${x}
            </div>
            ${a?h===o.answer?'<span class="badge badge-pass">✓ 正解</span>':q?'<span class="badge badge-fail">✗ 選択</span>':"":`<button type="button" class="option-select-Action" data-action="select-option" data-qnum="${o.qNum}" data-optidx="${h}">
                    ${q?"✓ Chosen":"Select"}
                  </button>`}
          </div>
        `}).join("");let z="";if(a){const S=j===o.answer,h=o.optionReasons||[],q=o.options.map((T,x)=>{const C=x===o.answer,R=j===x&&!C,p=C?"elim-correct":R?"elim-user-wrong":"",w=R?' <span class="badge badge-fail" style="margin-left:0.35rem;">✗ Your Pick</span>':C&&j===x?' <span class="badge badge-pass" style="margin-left:0.35rem;">✓ Your Pick</span>':"",$=h[x]||(C?"✓ Correct choice.":"✗ Distractor.");return`
            <div class="elimination-item ${p}">
              <div>
                <b>Choice ${x+1}: 「${g(T.replace(/<\/?u>/g,""))}」</b>${w}
              </div>
              <div style="margin-top:0.15rem; color:#27272a;">
                ${g($)}
              </div>
            </div>
          `}).join("");z=`
        <div class="explanation-box ${S?"is-correct":"is-wrong"}">
          <div style="font-size:0.92rem; margin-bottom:0.35rem;">
            <b>${S?`✓ Correct (正解：選択肢 ${o.answer+1})`:j!==void 0?`✗ Incorrect (You picked ${j+1} · Correct Answer: Choice ${o.answer+1})`:`✗ Unanswered (Correct Answer: Choice ${o.answer+1})`}</b>
          </div>
          <div>${g(o.explanation)}</div>
          <div class="elimination-list">
            <div class="elimination-title">🔍 Process of Elimination (消去法 — Why 1–4 Are Right or Wrong):</div>
            ${q}
          </div>
        </div>
      `}r+=`
      <div class="question-block" id="q-block-${o.qNum}">
        ${M}
        <div class="question-prompt-row">
          <span class="q-number-box">${o.qNum}</span>
          <div class="q-prompt-text">
            ${L(o.prompt)}
          </div>
        </div>
        ${A}
        <div class="options-list ${P}">
          ${Q}
        </div>
        ${z}
      </div>
    `}let m="";if(e.showJumpDrawer){const o=(M,A,j)=>{let P="";for(let Q=A;Q<=j;Q++){const z=i.questions[Q-1],S=s.answers[Q];let h=S!==void 0?"answered":"";a&&(h=S===z.answer?"correct":"wrong"),P+=`<button class="q-jump-pill ${h}" data-action="jump-to-q" data-qnum="${Q}">${Q}</button>`}return`
        <div class="q-jump-section-label">${g(M)}</div>
        <div class="q-jump-grid">${P}</div>
      `};m=`
      <div class="q-jump-drawer">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
          <b style="font-size:0.86rem;">Question Navigator (Tap to Jump · Progress Saved Automatically)</b>
          <button class="btn-secondary" style="padding:0.2rem 0.55rem;" data-action="toggle-jump-drawer">Close ✕</button>
        </div>
        ${o("第1部：文字・語彙 (Vocabulary · Q1–Q7 · ~7m)",1,7)}
        ${o("第2部：文法 (Grammar · Q8–Q12 · ~5m)",8,12)}
        ${o("第2部：読解 (Reading · Q13–Q16 · ~10m)",13,16)}
        ${o("第3部：聴解 (Listening · Q17–Q20 · ~8m)",17,20)}
      </div>
    `}let v="";if(a&&s.score){const o=s.score;v=`
      <div class="score-report-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <span class="badge ${o.passed?"badge-pass":"badge-fail"}" style="font-size:0.82rem; padding:0.22rem 0.65rem;">
              ${o.passed?`合格圏 (PASSED · ≥${u}/180)`:`不合格圏 (BELOW ${u}/180 PASS THRESHOLD)`}
            </span>
            <h2 style="margin:0.35rem 0 0; font-family:var(--font-serif); font-size:1.5rem;">
              JLPT ${e.level} 総合得点：${o.totalScore} / 180 点
            </h2>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button class="btn-secondary" data-action="switch-tab" data-tab="progress">📈 View Score Graph</button>
            <button class="btn-secondary" data-action="reset-day" data-day="${i.day}">Retake Paper</button>
          </div>
        </div>
        <div class="score-sections-grid">
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">言語知識（文字・語彙・文法）</div>
            <div style="font-size:1.25rem; font-weight:900;">${o.langScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${o.langScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${o.langRaw}/${o.langTotal} (${o.langScore>=19?"✓ 基準点19点以上":"✗ 基準点19点未満"})
            </div>
          </div>
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">読解（Reading Comprehension）</div>
            <div style="font-size:1.25rem; font-weight:900;">${o.readScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${o.readScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${o.readRaw}/${o.readTotal} (${o.readScore>=19?"✓ 基準点19点以上":"✗ 基準点19点未満"})
            </div>
          </div>
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">聴解（Listening）</div>
            <div style="font-size:1.25rem; font-weight:900;">${o.listenScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${o.listenScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${o.listenRaw}/${o.listenTotal} (${o.listenScore>=19?"✓ 基準点19点以上":"✗ 基準点19点未満"})
            </div>
          </div>
        </div>
      </div>
    `}const f=ue(s.answers),b=Math.max(0,1800-s.remainingSeconds),k=Math.min(100,b/1800*100),E=k>f+6;return`
    <div class="exam-sticky-bar">
      <div class="exam-sticky-top-row">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-secondary" data-action="pause-and-exit" title="Save progress and return to Daily List">
            ← Save & Exit
          </button>
          <span style="font-weight:800; font-size:0.88rem;">${e.level} · Day ${i.day} (${g(i.labelJa)})</span>
          ${a?"":`<span id="live-pace-target-text" style="font-size:0.74rem; font-weight:700; color:var(--accent); background:var(--accent-bg); padding:0.12rem 0.45rem; border-radius:4px;">${g(pe(s.remainingSeconds))}</span>`}
        </div>

        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          ${a?'<span class="badge badge-pass">Graded · Review Mode</span>':`
            <div id="live-timer-box" class="timer-box ${e.timerPaused?"paused":""} ${s.remainingSeconds<300?"urgent":""}" title="Timer automatically pauses when you switch tabs or close the browser">
              <span>⏱</span>
              <span id="live-timer-val">${K(s.remainingSeconds)}</span>
            </div>
          `}
          <button class="btn-secondary" data-action="toggle-jump-drawer">
            📋 ${d}/${i.totalQuestions} Qs
          </button>
          ${a?"":`<button class="btn-primary" style="padding:0.45rem 0.85rem; font-size:0.82rem;" data-action="grade-exam">
                  ✓ Finish & Grade
                </button>`}
        </div>
      </div>

      ${a?"":`
        <div class="dual-pacing-wrap">
          <div class="pacing-row">
            <div class="pacing-label">✓ Questions<br/><b>${d} / ${i.totalQuestions} Done</b></div>
            <div class="pacing-track" title="Your Question Progress aligned with section time weights">
              <div class="pacing-tick" style="left:23.33%;"></div>
              <div class="pacing-tick" style="left:40.00%;"></div>
              <div class="pacing-tick" style="left:73.33%;"></div>
              <div class="pacing-fill-questions" style="width:${f}%;"></div>
            </div>
          </div>

          <div class="pacing-row">
            <div class="pacing-label">⏱ Time Pace<br/><b id="live-time-bar-label">⏱ ${Math.floor(b/60)}m / 30m</b></div>
            <div class="pacing-track" title="30-Minute Time Pacing with Section Deadlines">
              <div class="pacing-tick" style="left:23.33%;"></div>
              <div class="pacing-tick" style="left:40.00%;"></div>
              <div class="pacing-tick" style="left:73.33%;"></div>
              <div id="live-time-bar-fill" class="pacing-fill-time ${E?"behind":""}" style="width:${k.toFixed(1)}%;"></div>
            </div>
          </div>

          <div class="pacing-zones-legend">
            <div class="pacing-zone-item" style="width:23.33%;">語彙 Q1–7 · <b>by 7m</b> (23:00 left)</div>
            <div class="pacing-zone-item" style="width:16.67%;">文法 Q8–12 · <b>by 12m</b> (18:00)</div>
            <div class="pacing-zone-item" style="width:33.33%;">読解 Q13–16 · <b>by 22m</b> (08:00 left)</div>
            <div class="pacing-zone-item" style="width:26.67%;">聴解 Q17–20 · <b>by 30m</b> (00:00)</div>
          </div>
        </div>
      `}
    </div>

    ${m}
    ${v}

    <div class="exam-booklet">
      <div class="booklet-cover-banner">
        <div class="b-series">2026年12月6日対策 · 30分短縮実戦模試（第${i.day}回 / 全34回 · 全20問）</div>
        <div class="b-level">日本語能力試験 ${e.level}（${g(i.labelJa)}）</div>
        <div class="b-meta">
          💡 <b>Tap any Japanese word</b> in the passages, questions, or choices to open it directly in <b>jpdb.io</b>. Tap the numbered circle <b>(1–4)</b> to choose your answer.
        </div>
      </div>

      ${r}

      ${a?"":`
        <div style="margin-top:2rem; padding-top:1.25rem; border-top:2px solid #18181b; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <b>Answered: ${d} / ${i.totalQuestions} questions</b>
            <div style="font-size:0.8rem; color:var(--ink-muted);">
              Not finished yet? Tap "Save & Pause for Later" to stop now and continue at lunch or this evening.
            </div>
          </div>
          <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
            <button class="btn-secondary" data-action="pause-and-exit">⏸ Save & Pause for Later</button>
            <button class="btn-primary" data-action="grade-exam">✓ Complete & Grade Day ${i.day} Paper</button>
          </div>
        </div>
      `}
    </div>
  `}function $e(){const t=F();if(e.loadingExams||!t.length)return`<div class="hero-banner"><b>Loading ${e.level} Score Progress...</b></div>`;const i=te(),s=t.map(p=>({exam:p,state:D(p.day)})).filter(p=>p.state.status==="completed"&&p.state.score),a=s.length,d=a>0?s[a-1].state.score.totalScore:null,u=a>0?Math.max(...s.map(p=>p.state.score.totalScore)):null,c=a>0?Math.round(s.reduce((p,w)=>p+w.state.score.totalScore,0)/a):null,n=760,l=260,r=44,m=24,v=22,f=38,b=n-r-m,k=l-v-f,E=p=>r+(p-1)/33*b,o=(p,w=180)=>v+k-p/w*k,A=[0,60,i,120,180].map(p=>{const w=o(p,180),$=p===i;return`
        <line x1="${r}" y1="${w}" x2="${n-m}" y2="${w}"
          stroke="${$?"#15803d":"#d6d3c9"}"
          stroke-width="${$?"2":"1"}"
          stroke-dasharray="${$?"6,4":"none"}" />
        <text x="${r-8}" y="${w+4}" text-anchor="end" font-size="11" font-weight="${$?"800":"600"}" fill="${$?"#15803d":"#52525b"}">${p}</text>
      `}).join(""),P=[1,5,10,15,20,25,30,34].map(p=>{const w=E(p),$=t[p-1];return`
        <line x1="${w}" y1="${v}" x2="${w}" y2="${v+k}" stroke="#ece9df" stroke-width="1" />
        <text x="${w}" y="${l-12}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#52525b">D${p} (${$.labelJa.replace(/（.*）/,"")})</text>
      `}).join(""),Q=s.map(p=>`${E(p.exam.day)},${o(p.state.score.totalScore,180)}`).join(" "),z=s.map(p=>{const w=E(p.exam.day),$=o(p.state.score.totalScore,180),Z=p.state.score.passed;return`
        <circle cx="${w}" cy="${$}" r="5.5" fill="${Z?"#15803d":"#b45309"}" stroke="#ffffff" stroke-width="2" />
        <text x="${w}" y="${$-9}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#18181b">${p.state.score.totalScore}</text>
      `}).join(""),h=[0,19,30,45,60].map(p=>{const w=o(p,60),$=p===19;return`
        <line x1="${r}" y1="${w}" x2="${n-m}" y2="${w}"
          stroke="${$?"#b91c1c":"#d6d3c9"}"
          stroke-width="${$?"1.8":"1"}"
          stroke-dasharray="${$?"5,4":"none"}" />
        <text x="${r-8}" y="${w+4}" text-anchor="end" font-size="11" font-weight="${$?"800":"600"}" fill="${$?"#b91c1c":"#52525b"}">${p}</text>
      `}).join(""),q=s.map(p=>`${E(p.exam.day)},${o(p.state.score.langScore,60)}`).join(" "),T=s.map(p=>`${E(p.exam.day)},${o(p.state.score.readScore,60)}`).join(" "),x=s.map(p=>`${E(p.exam.day)},${o(p.state.score.listenScore,60)}`).join(" "),C=s.map(p=>{const w=E(p.exam.day);return`
        <circle cx="${w}" cy="${o(p.state.score.langScore,60)}" r="4" fill="#1d4ed8" />
        <circle cx="${w}" cy="${o(p.state.score.readScore,60)}" r="4" fill="#b45309" />
        <circle cx="${w}" cy="${o(p.state.score.listenScore,60)}" r="4" fill="#15803d" />
      `}).join(""),R=s.length===0?`<tr><td colspan="7" style="text-align:center; padding:1.25rem; color:var(--ink-muted);">No completed ${e.level} daily exams yet. Complete Day 1 to see your score plotted here!</td></tr>`:s.slice().reverse().map(({exam:p,state:w})=>{const $=w.score,Z=K(1800-Math.min(1800,w.remainingSeconds||0));return`
              <tr>
                <td><b>${e.level} Day ${p.day}</b> (${g(p.labelJa)})</td>
                <td><b>${$.totalScore} / 180</b></td>
                <td>${$.langScore} / 60</td>
                <td>${$.readScore} / 60</td>
                <td>${$.listenScore} / 60</td>
                <td>${Z}</td>
                <td>
                  <span class="badge ${$.passed?"badge-pass":"badge-fail"}">${$.passed?"PASS":"FAIL"}</span>
                  <button class="btn-secondary" style="padding:0.2rem 0.5rem; margin-left:0.35rem; font-size:0.74rem;" data-action="open-exam" data-day="${p.day}">Review</button>
                </td>
              </tr>
            `}).join("");return`
    <div class="hero-banner">
      <div class="hero-top">
        <div>
          <span class="hero-eyebrow">${e.level} SCORE TRAJECTORY · NOV 2 – DEC 6</span>
          <h1 class="hero-title">JLPT ${e.level} Daily Score Progress（成績推移）</h1>
          <p class="hero-desc">
            Track your ${e.level} scaled score out of 180 across all 34 daily papers leading up to the exam on Sunday, 6 December.
          </p>
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button class="btn-secondary" data-action="toggle-backup-modal">💾 Backup / Restore ${e.level}</button>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat-pill">
          <div class="stat-label">${e.level} COMPLETED</div>
          <div class="stat-val">${a} / 34</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">LATEST SCORE</div>
          <div class="stat-val">${d!==null?`${d} / 180`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">BEST SCORE</div>
          <div class="stat-val">${u!==null?`${u} / 180`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${c!==null?`${c} / 180`:"—"}</div>
        </div>
      </div>
    </div>

    <div class="chart-card">
      <h2 class="chart-title">JLPT ${e.level} Total Scaled Score Over Time (0 – 180 Points)</h2>
      <p class="chart-sub">Green dashed line = <b>${i} / 180 Official JLPT ${e.level} Overall Pass Threshold (合格ライン)</b></p>
      <div class="svg-chart-wrap">
        <svg viewBox="0 0 ${n} ${l}" width="100%" style="min-width:520px; display:block;">
          ${A}
          ${P}
          ${s.length>=2?`<polyline fill="none" stroke="#18181b" stroke-width="3" points="${Q}" />`:""}
          ${z}
        </svg>
      </div>
    </div>

    <div class="chart-card">
      <h2 class="chart-title">Sectional Scores Over Time (0 – 60 Points per Section)</h2>
      <p class="chart-sub">
        <span style="color:#1d4ed8; font-weight:800;">● 言語知識 (Vocab/Grammar)</span> &nbsp;·&nbsp;
        <span style="color:#b45309; font-weight:800;">● 読解 (Reading)</span> &nbsp;·&nbsp;
        <span style="color:#15803d; font-weight:800;">● 聴解 (Listening)</span> &nbsp;·&nbsp;
        <span style="color:#b91c1c; font-weight:700;">--- 19 pt Minimum Sectional Floor</span>
      </p>
      <div class="svg-chart-wrap">
        <svg viewBox="0 0 ${n} ${l}" width="100%" style="min-width:520px; display:block;">
          ${h}
          ${P}
          ${s.length>=2?`
            <polyline fill="none" stroke="#1d4ed8" stroke-width="2.2" points="${q}" />
            <polyline fill="none" stroke="#b45309" stroke-width="2.2" points="${T}" />
            <polyline fill="none" stroke="#15803d" stroke-width="2.2" points="${x}" />
          `:""}
          ${C}
        </svg>
      </div>
    </div>

    <div class="chart-card">
      <h2 class="chart-title">Completed ${e.level} Daily Papers Log</h2>
      <div style="overflow-x:auto; margin-top:0.65rem;">
        <table class="history-table">
          <thead>
            <tr>
              <th>Day & Date</th>
              <th>Total (/180)</th>
              <th>言語知識 (/60)</th>
              <th>読解 (/60)</th>
              <th>聴解 (/60)</th>
              <th>Time Spent</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            ${R}
          </tbody>
        </table>
      </div>
    </div>
  `}function ke(){const t=de();if(e.loadingDeck||!t.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Unlimited Exam Word Deck...</b></div>`;let i=0,s=0,a=0,d=0;for(const l of t){if(e.deckHideKatakana&&Y(l.w))continue;!/[\u4e00-\u9faf]/.test(l.w)&&!Y(l.w)&&d++;const r=_(l);r==="mastered"?i++:r==="struggling"||W(l)?s++:r==="reviewing"&&a++}const u=e.deckQueue,c=u.length>0?u[e.deckCursor%u.length]:null;let n="";if(!c)n=`
      <div class="hero-banner" style="text-align:center; padding:1.5rem 1rem;">
        <h2 style="margin:0 0 0.5rem;">🎉 No cards match this filter right now!</h2>
        <p style="color:var(--ink-muted); font-size:0.86rem; margin:0 0 1rem;">
          ${e.deckFilter==="weak"?"You have no cards marked 🔴 Weak / Again or missed in completed papers yet.":e.deckFilter==="yellow"?"You have no cards marked 🟡 Yellow / Good yet. Mark words 🟡 in Card or Table view to review them here!":'All cards in this view are filtered out. Try toggling "Hide Mastered" or switching filters.'}
        </p>
        <div style="display:flex; gap:0.5rem; justify-content:center; flex-wrap:wrap;">
          <button class="btn-primary" data-action="set-deck-filter" data-filter="all">Show All Exam Words</button>
          <button class="btn-secondary" data-action="toggle-hide-mastered">Toggle Hide Mastered</button>
        </div>
      </div>
    `;else if(e.deckViewMode==="table"){const l=u.map(r=>{const m=_(r),v=m==="struggling"||W(r),f=/[\u4e00-\u9faf]/.test(r.w);return`
          <tr class="${m==="mastered"?"row-mastered":v?"row-struggling":m==="reviewing"?"row-reviewing":""}" id="tbl-row-${r.id}">
            <td class="cell-word">
              <div class="td-word-stack">
                <span class="td-word-kanji">
                  <a class="jp-word" href="${X(r.w)}" target="_blank" rel="noopener noreferrer">${g(r.w)}</a>
                </span>
                ${f&&r.r&&r.r!==r.w?`<span class="td-word-faint-hira" data-action="reveal-masked-cell" title="Tap to darken reading">${g(r.r)}</span>`:""}
              </div>
            </td>
            <td class="cell-rate">
              <div class="mini-rate-group">
                <button type="button" class="mini-rate-btn ${v?"active":""}" data-action="rate-table-row" data-cid="${r.id}" data-word="${g(r.w)}" data-status="struggling" title="Red · Weak">🔴</button>
                <button type="button" class="mini-rate-btn ${m==="reviewing"?"active":""}" data-action="rate-table-row" data-cid="${r.id}" data-word="${g(r.w)}" data-status="reviewing" title="Amber · Good">🟡</button>
                <button type="button" class="mini-rate-btn ${m==="mastered"?"active":""}" data-action="rate-table-row" data-cid="${r.id}" data-word="${g(r.w)}" data-status="mastered" title="Green · Mastered">🟢</button>
              </div>
            </td>
            <td class="cell-kparts td-kparts-cell">${g(r.km||"かな語 (Kana)")}</td>
            <td class="cell-meaning td-meaning-cell">${g(r.m)}</td>
          </tr>
        `}).join("");n=`
      <div class="deck-table-container">
        <table class="deck-compact-table">
          <thead>
            <tr>
              <th class="col-word">漢字 (${u.length}) · <span style="opacity:0.65; font-weight:600;">Swipe ➔ for Meaning</span></th>
              <th class="col-rate">🔴 🟡 🟢</th>
              <th class="col-kparts">漢字のパーツ (Kanji Parts)</th>
              <th class="col-meaning">英語の意味 (Definition)</th>
            </tr>
          </thead>
          <tbody>
            ${l}
          </tbody>
        </table>
      </div>
    `}else{const l=_(c),r=W(c),m=c.day?`${e.level} · Day ${c.day} Paper (Q${c.qNum})`:`JLPT ${e.level} Core Exam Bank`;let v='<span class="badge badge-not-started">New Card</span>';l==="mastered"?v='<span class="badge badge-pass">🟢 Mastered</span>':l==="struggling"||r?v=`<span class="badge badge-fail">🔴 ${r?"Missed in Paper":"Struggling / Again"}</span>`:l==="reviewing"&&(v='<span class="badge badge-progress">🟡 Reviewing</span>');const f=X(c.w);n=`
      <div class="anki-card" data-action="flip-anki-card" title="Tap anywhere on card to flip">
        <div>
          <div class="anki-card-top">
            <span style="font-size:0.72rem; font-weight:800; color:var(--ink-muted);">
              ${e.deckCursor%u.length+1}/${u.length} · ${g(m)} · 🟢${i} 🔥${s}
            </span>
            <div style="display:flex; gap:0.35rem; align-items:center;">
              ${v}
            </div>
          </div>

          <div class="anki-word-front">${g(c.w)}</div>

          ${c.ja?`<div class="anki-sentence-front">
                  ${L(c.ja)}
                </div>`:""}
        </div>

        ${e.deckFlipped?`
          <div class="anki-back-reveal">
            <div class="anki-reading-back">【 ${g(c.r)} 】</div>
            <div class="anki-meaning-back">${g(c.m)}</div>
            ${c.km?`<div class="anki-kanji-parts-back">漢字: ${g(c.km)}</div>`:""}
            ${c.en?`<div class="anki-note-back"><b>Context:</b> ${g(c.en)}</div>`:""}
            ${c.note?`<div class="anki-note-back"><b>💡 Note:</b> ${g(c.note)}</div>`:""}
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-top:0.15rem;">
              <a class="btn-jpdb" style="padding:0.32rem 0.7rem; font-size:0.78rem;" href="${f}" target="_blank" rel="noopener noreferrer">
                🔎 jpdb.io ↗
              </a>
              <span style="font-size:0.78rem; font-weight:800; color:var(--accent);">👆 Tap Card for Next ➡</span>
            </div>
          </div>
        `:`
          <div style="text-align:center; padding-top:0.55rem; border-top:1px dashed var(--border-soft); color:var(--accent); font-weight:800; font-size:0.84rem;">
            👆 Tap Card to Reveal Reading & English
          </div>
        `}
      </div>

      <div class="anki-controls-dock">
        <div class="anki-rating-grid">
          <button type="button" class="btn-anki-rate btn-anki-again" data-action="rate-anki-card" data-rating="again">
            <span>🔴 Again</span>
            <small>Repeat soon</small>
          </button>
          <button type="button" class="btn-anki-rate btn-anki-good" data-action="rate-anki-card" data-rating="good">
            <span>🟡 Good</span>
            <small>Keep in deck</small>
          </button>
          <button type="button" class="btn-anki-rate btn-anki-easy" data-action="rate-anki-card" data-rating="easy">
            <span>🟢 Easy</span>
            <small>Mastered</small>
          </button>
        </div>

        <div class="anki-nav-grid">
          <button type="button" class="btn-anki-rate btn-anki-nav" data-action="prev-anki-card">
            <span>⬅ Back (前へ)</span>
            <small>Previous card</small>
          </button>
          <button type="button" class="btn-anki-rate btn-anki-nav" data-action="next-anki-card">
            <span>Skip (次へ) ➡</span>
            <small>Next card</small>
          </button>
        </div>
      </div>
    `}return`
    <div class="deck-viewport">
      <div class="deck-filter-bar">
        <button type="button" class="deck-filter-pill ${e.deckViewMode==="table"?"active":""}" data-action="toggle-deck-view-mode">
          ${e.deckViewMode==="table"?"🃏 Switch to Card View":"📋 Compact Table View"}
        </button>
        <button type="button" class="deck-filter-pill ${e.deckFilter==="all"?"active":""}" data-action="set-deck-filter" data-filter="all">
          📚 All (${u.length})
        </button>
        <button type="button" class="deck-filter-pill ${e.deckFilter==="weak"?"active":""}" data-action="set-deck-filter" data-filter="weak">
          🔴 Weak (${s})
        </button>
        <button type="button" class="deck-filter-pill ${e.deckFilter==="yellow"?"active":""}" data-action="set-deck-filter" data-filter="yellow">
          🟡 Yellow / Good (${a})
        </button>
        <button type="button" class="deck-filter-pill ${e.deckFilter==="kana"?"active":""}" data-action="set-deck-filter" data-filter="kana">
          あ Kana / Adverbs (${d})
        </button>
        <button type="button" class="deck-filter-pill ${e.deckFilter==="kanji"?"active":""}" data-action="set-deck-filter" data-filter="kanji">
          漢字 Kanji
        </button>
        <button type="button" class="deck-filter-pill ${e.deckFilter==="adverb_grammar"?"active":""}" data-action="set-deck-filter" data-filter="adverb_grammar">
          ✨ Grammar/Adv
        </button>
        <button type="button" class="deck-filter-pill ${e.deckHideKatakana?"active":""}" data-action="toggle-hide-katakana">
          ${e.deckHideKatakana?"ア No Katakana: ON":"ア Katakana: Shown"}
        </button>
        <button type="button" class="deck-filter-pill ${e.deckHideMastered?"active":""}" data-action="toggle-hide-mastered">
          ${e.deckHideMastered?"👁 Hide Mastered":"👁 Show All"}
        </button>
        <button type="button" class="deck-filter-pill" data-action="shuffle-deck">
          🔀 Shuffle
        </button>
      </div>

      ${n}
    </div>
  `}function he(){if(!e.showBackupModal)return"";const t=btoa(unescape(encodeURIComponent(JSON.stringify(e.store))));return`
    <div class="word-popup-backdrop" data-action="toggle-backup-modal"></div>
    <div class="word-popup-sheet" style="border-top-color:#15803d;">
      <div class="word-popup-inner">
        <div class="word-popup-top">
          <b>💾 Backup or Restore Your ${e.level} Progress</b>
          <button class="word-close-btn" data-action="toggle-backup-modal">Close ✕</button>
        </div>
        <div style="font-size:0.82rem; color:#d4d4d8;">
          Your ${e.level} answers and scores are saved automatically in this browser. Copy the backup code below if you want to move your progress to another phone/browser.
        </div>
        <textarea id="backup-code-box" rows="3" style="width:100%; font-family:monospace; font-size:0.76rem; padding:0.45rem; border-radius:4px;">${g(t)}</textarea>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-jpdb" data-action="copy-backup">📋 Copy Backup Code</button>
          <button class="btn-jpdb secondary" data-action="restore-backup">📥 Restore from Code in Box</button>
        </div>
      </div>
    </div>
  `}function y(){const t=document.getElementById("app");if(!t)return;let i="";e.activeTab==="exam"&&e.currentExamDay?i=we():e.activeTab==="deck"?i=ke():e.activeTab==="progress"?i=$e():i=ye(),t.innerHTML=`
    <header class="app-header">
      <div class="header-inner">
        <div class="brand-group">
          <div class="level-switcher" role="group" aria-label="Select JLPT Level">
            <button type="button" class="level-btn ${e.level==="N3"?"active":""}" data-action="switch-level" data-level="N3">N3</button>
            <button type="button" class="level-btn ${e.level==="N4"?"active":""}" data-action="switch-level" data-level="N4">N4</button>
          </div>
          <div style="cursor:pointer;" data-action="switch-tab" data-tab="daily">
            <div class="brand-title">JLPT ${e.level} · 30-Min Daily Exam</div>
            <div class="brand-sub">Mon 2 Nov – Sun 6 Dec 2026 · Tap any word for jpdb.io</div>
          </div>
        </div>
        <nav class="nav-tabs">
          <button class="nav-tab ${e.activeTab==="daily"||e.activeTab==="exam"?"active":""}" data-action="switch-tab" data-tab="daily">
            📅 ${e.level} Papers
          </button>
          <button class="nav-tab ${e.activeTab==="deck"?"active":""}" data-action="switch-tab" data-tab="deck">
            🃏 Word Deck
          </button>
          <button class="nav-tab ${e.activeTab==="progress"?"active":""}" data-action="switch-tab" data-tab="progress">
            📈 Scores
          </button>
        </nav>
      </div>
    </header>

    <main class="main-container ${e.activeTab==="deck"?"is-deck-tab":""}">
      ${i}
    </main>

    ${he()}
  `}document.addEventListener("click",t=>{var d,u,c;if(t.target.closest(".jp-word, a.btn-jpdb")){t.stopPropagation();return}const s=t.target.closest("[data-action]");if(!s)return;const a=s.getAttribute("data-action");if(a==="switch-level"){const n=(s.getAttribute("data-level")||"N3").toUpperCase();if(n===e.level)return;J(),O(),e.level=n;try{localStorage.setItem(ee,n);const l=new URL(window.location.href);l.searchParams.set("level",n.toLowerCase()),window.history.replaceState({},"",l.toString())}catch{}e.store=le(n),e.currentExamDay=null,e.deckQueue=[],e.activeTab==="exam"&&(e.activeTab="daily"),ce(n),e.activeTab==="deck"&&se(n);return}if(a==="share-level-link"){const n=e.level==="N3"?"n4":"n3",l=`${window.location.origin}${window.location.pathname}?level=${n}`;(d=navigator.clipboard)==null||d.writeText(l),alert(`Copied direct ${n.toUpperCase()} link to clipboard:
${l}

Send this to your friend—it will open directly on the ${n.toUpperCase()} exam papers with his own independent progress!`);return}if(a==="switch-tab"){const n=s.getAttribute("data-tab");J(),O(),e.activeWordPopup=null,e.activeTab=n,n==="deck"&&se(e.level),window.scrollTo({top:0,behavior:"smooth"}),y();return}if(a==="toggle-deck-view-mode"){const n=(u=e.deckQueue[e.deckCursor%Math.max(1,e.deckQueue.length)])==null?void 0:u.w;if(e.deckViewMode=e.deckViewMode==="card"?"table":"card",B(!1),n&&e.deckQueue.length){const l=e.deckQueue.findIndex(r=>r.w===n);l!==-1&&(e.deckCursor=l)}y();return}if(a==="toggle-hide-katakana"){e.deckHideKatakana=!e.deckHideKatakana,B(!1),y();return}if(a==="toggle-mask-reading"){e.tableMaskReading=!e.tableMaskReading,y();return}if(a==="toggle-mask-meaning"){e.tableMaskMeaning=!e.tableMaskMeaning,y();return}if(a==="reveal-masked-cell"){s.classList.toggle("revealed");return}if(a==="rate-table-row"){const n=s.getAttribute("data-cid"),l=s.getAttribute("data-word"),r=s.getAttribute("data-status");if(n&&r){const m={id:n,w:l||n},f=_(m)===r?"new":r;V(m,f);const b=document.getElementById(`tbl-row-${n}`);b&&(b.classList.remove("row-struggling","row-reviewing","row-mastered"),f==="struggling"?b.classList.add("row-struggling"):f==="reviewing"?b.classList.add("row-reviewing"):f==="mastered"&&b.classList.add("row-mastered"),b.querySelectorAll(".mini-rate-btn").forEach(k=>{k.classList.toggle("active",k.getAttribute("data-status")===f)}))}return}if(a==="flip-anki-card"){if(!e.deckFlipped)e.deckFlipped=!0;else{const n=e.deckQueue;n.length>0&&(e.deckCursor=(e.deckCursor+1)%n.length,e.deckSessionReviewed++),e.deckFlipped=!1}y();return}if(a==="rate-anki-card"){const n=s.getAttribute("data-rating"),l=e.deckQueue;if(!l.length)return;const r=e.deckCursor%l.length,m=l[r];if(e.deckSessionReviewed++,n==="again"){V(m,"struggling"),l.splice(r,1);const v=Math.min(l.length,r+5);l.splice(v,0,m),l.length>0&&(e.deckCursor=r%l.length)}else n==="good"?(V(m,"reviewing"),e.deckCursor=(r+1)%l.length):n==="easy"&&(V(m,"mastered"),e.deckHideMastered&&e.deckFilter!=="weak"?(l.splice(r,1),l.length>0&&(e.deckCursor=r%l.length)):e.deckCursor=(r+1)%l.length);e.deckFlipped=!1,y();return}if(a==="set-deck-filter"){e.deckFilter=s.getAttribute("data-filter")||"all",B(!1),y();return}if(a==="toggle-hide-mastered"){e.deckHideMastered=!e.deckHideMastered,B(!1),y();return}if(a==="shuffle-deck"){B(!0),y();return}if(a==="prev-anki-card"){const n=e.deckQueue;if(!n.length)return;e.deckCursor=(e.deckCursor-1+n.length)%n.length,e.deckFlipped=!1,y();return}if(a==="next-anki-card"){const n=e.deckQueue;if(!n.length)return;e.deckCursor=(e.deckCursor+1)%n.length,e.deckFlipped=!1,y();return}if(a==="open-exam"){const n=Number(s.getAttribute("data-day"));e.currentExamDay=n,e.activeTab="exam",e.showJumpDrawer=!1,e.activeWordPopup=null;const l=D(n);re(n),y(),l.status==="in_progress"&&l.lastQuestion>1?setTimeout(()=>{const r=document.getElementById(`q-block-${l.lastQuestion}`);r&&r.scrollIntoView({behavior:"smooth",block:"center"})},60):window.scrollTo({top:0,behavior:"smooth"});return}if(a==="pause-and-exit"){J(),O(),e.activeWordPopup=null,e.activeTab="daily",window.scrollTo({top:0,behavior:"smooth"}),y();return}if(a==="toggle-jump-drawer"){e.showJumpDrawer=!e.showJumpDrawer,y();return}if(a==="jump-to-q"){const n=Number(s.getAttribute("data-qnum"));e.showJumpDrawer=!1,y();const l=document.getElementById(`q-block-${n}`);l&&l.scrollIntoView({behavior:"smooth",block:"center"});return}if(a==="select-option"){const n=Number(s.getAttribute("data-qnum")),l=Number(s.getAttribute("data-optidx"));if(!e.currentExamDay)return;const r=D(e.currentExamDay);if(r.status==="completed")return;r.answers[n]===l?delete r.answers[n]:r.answers[n]=l,r.lastQuestion=n,r.status="in_progress",e.activeWordPopup=null,N(),y();return}if(a==="add-star-frag"){const n=Number(s.getAttribute("data-qnum")),l=Number(s.getAttribute("data-optidx")),r=D(e.currentExamDay);if(r.status==="completed")return;const m=r.starSlots[n]?[...r.starSlots[n]]:[null,null,null,null],v=m.findIndex(f=>f==null);if(v!==-1&&!m.includes(l)){m[v]=l,r.starSlots[n]=m;const b=F().find(E=>E.day===e.currentExamDay),k=b==null?void 0:b.questions.find(E=>E.qNum===n);k&&m[k.starPosition-1]!==null&&(r.answers[n]=m[k.starPosition-1]),r.lastQuestion=n,N(),y()}return}if(a==="clear-star-slot"){const n=Number(s.getAttribute("data-qnum")),l=Number(s.getAttribute("data-slot")),r=D(e.currentExamDay);if(r.status==="completed"||!r.starSlots[n])return;r.starSlots[n][l]=null,N(),y();return}if(a==="reset-star"){const n=Number(s.getAttribute("data-qnum")),l=D(e.currentExamDay);if(l.status==="completed")return;delete l.starSlots[n],N(),y();return}if(a==="play-audio"){const n=Number(s.getAttribute("data-qnum")),r=F().find(v=>v.day===e.currentExamDay),m=r==null?void 0:r.questions.find(v=>v.qNum===n);m&&be(m);return}if(a==="toggle-script"){const n=Number(s.getAttribute("data-qnum"));e.openTranscripts[n]=!e.openTranscripts[n],y();return}if(a==="grade-exam"){if(!e.currentExamDay)return;const l=F().find(v=>v.day===e.currentExamDay),r=D(l.day),m=Object.keys(r.answers).length;if(m<l.totalQuestions&&!window.confirm(`You have answered ${m} of ${l.totalQuestions} questions.

If you just want to take a break and continue later today, tap Cancel and use "Save & Exit".

Grade ${e.level} Day ${l.day} paper now?`))return;J(),O(),r.status="completed",r.score=fe(l,r.answers),r.completedAt=new Date().toISOString(),N(),window.scrollTo({top:0,behavior:"smooth"}),y();return}if(a==="reset-day"){const n=Number(s.getAttribute("data-day"));if(!window.confirm(`Reset all answers and timer for ${e.level} Day ${n}?`))return;delete e.store.days[n],N(),e.activeTab==="exam"&&e.currentExamDay===n&&re(n),y();return}if(a==="toggle-backup-modal"){e.showBackupModal=!e.showBackupModal,y();return}if(a==="copy-backup"){const n=document.getElementById("backup-code-box");n&&(n.select(),(c=navigator.clipboard)==null||c.writeText(n.value),alert("Backup code copied to clipboard!"));return}if(a==="restore-backup"){const n=document.getElementById("backup-code-box");if(!n||!n.value.trim())return;try{const l=JSON.parse(decodeURIComponent(escape(atob(n.value.trim()))));l&&l.days&&(e.store=l,N(),e.showBackupModal=!1,y(),alert("Progress restored successfully!"))}catch{alert("Invalid backup code.")}}});document.addEventListener("keydown",t=>{var i,s,a,d,u,c;e.activeTab!=="deck"||e.showBackupModal||t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA")||(t.code==="Space"?(t.preventDefault(),(i=document.querySelector('[data-action="flip-anki-card"]'))==null||i.click()):t.key==="1"?(s=document.querySelector('[data-rating="again"]'))==null||s.click():t.key==="2"?(a=document.querySelector('[data-rating="good"]'))==null||a.click():t.key==="3"?(d=document.querySelector('[data-rating="easy"]'))==null||d.click():t.key==="ArrowRight"?(u=document.querySelector('[data-action="next-anki-card"]'))==null||u.click():t.key==="ArrowLeft"&&((c=document.querySelector('[data-action="prev-anki-card"]'))==null||c.click()))});ce(e.level);
