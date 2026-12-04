(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();const De="jlpt_selected_level",ke={N3:"jlpt_n3_daily_state_v1",N4:"jlpt_n4_daily_state_v1"};function ze(){try{const i=(new URLSearchParams(window.location.search).get("level")||"").toUpperCase();if(i==="N3"||i==="N4")return localStorage.setItem(De,i),i;const n=(localStorage.getItem(De)||"").toUpperCase();if(n==="N3"||n==="N4")return n}catch{}return"N3"}const ye="v29";if("serviceWorker"in navigator){let a=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{a||(a=!0,window.location.reload())}),window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(i=>i.update().catch(()=>{})).catch(()=>{})})}function Ae(a){try{const i=ke[a]||ke.N3,n=localStorage.getItem(i);if(n){const s=JSON.parse(n);if(s&&typeof s=="object"&&s.days)return a==="N3"&&!s.n3FullLengthDec1&&(s.days={},s.n3FullLengthDec1=!0,localStorage.setItem(i,JSON.stringify(s))),s}}catch(i){console.warn("Failed to parse saved state:",i)}return a==="N3"?{days:{},n3FullLengthDec1:!0}:{days:{}}}const Ne=ze(),e={level:Ne,examsByLevel:{},decksByLevel:{},loadingExams:!0,loadingDeck:!1,store:Ae(Ne),activeTab:"daily",currentExamDay:null,activeBooklet:1,timerPaused:!1,timerInterval:null,showJumpDrawer:!1,openTranscripts:{},playingQuestion:null,activeWordPopup:null,showBackupModal:!1,deckFilter:"all",deckHideMastered:!1,deckHideKatakana:!0,deckViewMode:"card",tableMaskReading:!1,tableMaskMeaning:!1,deckQueue:[],deckCursor:0,deckFlipped:!1,deckSessionReviewed:0,qDeckFilter:"all",qDeckQueue:[],qDeckCursor:0,qDeckSelected:null,qDeckRevealed:!1,qDeckTimedOut:!1,qDeckRemaining:45,qDeckTotalSec:45,qDeckTimerInterval:null,qDeckStarSlots:[null,null,null,null],qDeckShowScript:!1,qDeckShowPivot:!1,qDeckEliminated:{},activeStepHighlight:null,qDeckSessionRight:0,qDeckSessionTotal:0};function X(){return e.examsByLevel[e.level]||[]}function Ie(){return e.decksByLevel[e.level]||[]}function Pe(){return e.level==="N4"?90:95}async function je(a){if(e.examsByLevel[a]){e.loadingExams=!1;return}e.loadingExams=!0,k();try{const i=a==="N4"?`./data/exams-n4.json?v=${ye}`:`./data/exams-n3.json?v=${ye}`,s=await(await fetch(i,{cache:"no-cache"})).json();e.examsByLevel[a]=s}catch(i){console.error("Failed to load exams for",a,i),e.examsByLevel[a]=[]}e.loadingExams=!1,e.activeTab==="qdeck"&&pe(!0),k()}async function Ce(a){if(e.decksByLevel[a]){e.deckQueue.length||oe(!1);return}e.loadingDeck=!0,k();try{const i=a==="N4"?`./data/deck-n4.json?v=${ye}`:`./data/deck-n3.json?v=${ye}`,s=await(await fetch(i,{cache:"no-cache"})).json();e.decksByLevel[a]=s}catch(i){console.error("Failed to load deck for",a,i),e.decksByLevel[a]=[]}e.loadingDeck=!1,oe(!1),k()}function me(a){var i,n,s;if(e.store.deck||(e.store.deck={}),a&&typeof a=="object"){const o=String(a.w||"").trim();return((i=e.store.deck[o])==null?void 0:i.status)||((n=e.store.deck[a.id])==null?void 0:n.status)||"new"}return((s=e.store.deck[a])==null?void 0:s.status)||"new"}function fe(a,i){e.store.deck||(e.store.deck={});const n=a&&typeof a=="object"?String(a.w||"").trim():String(a||"").trim(),s=e.store.deck[n]||{reps:0};e.store.deck[n]={status:i,reps:(s.reps||0)+1},a&&typeof a=="object"&&a.id&&(e.store.deck[a.id]=e.store.deck[n]),H()}function ve(a){var c,u;if(!a.day||!a.qNum)return!1;const i=(c=e.store.days)==null?void 0:c[a.day];if(!i||i.status!=="completed")return!1;const s=X().find(S=>S.day===a.day),o=s==null?void 0:s.questions.find(S=>S.qNum===a.qNum);return o?((u=i.answers)==null?void 0:u[a.qNum])!==o.answer:!1}function we(a){return/[\u30a0-\u30ff]/.test(String(a||""))}function oe(a=!1){const i=Ie();if(!i.length){e.deckQueue=[],e.deckCursor=0,e.deckFlipped=!1;return}const n=new Set;let s=i.filter(o=>{const c=String(o.w||"").replace(/^[〜～\s]+/,"").trim();if(!c||e.deckHideKatakana&&we(c)||n.has(c))return!1;n.add(c);const u=me(o),S=/[\u4e00-\u9faf]/.test(c);return e.deckHideMastered&&u==="mastered"&&e.deckFilter!=="weak"&&e.deckFilter!=="yellow"&&e.deckViewMode!=="table"?!1:e.deckFilter==="weak"?u==="struggling"||ve(o):e.deckFilter==="yellow"?u==="reviewing":e.deckFilter==="kanji"?S:e.deckFilter==="kana"?!S&&!we(c):e.deckFilter==="adverb_grammar"?o.cat==="adverb_grammar":!0});if(!a)s=[...s].sort((o,c)=>{const u=String(o.w||"").replace(/^[〜～\s]+/,""),S=String(c.w||"").replace(/^[〜～\s]+/,""),y=/[\u4e00-\u9faf]/.test(u),m=/[\u4e00-\u9faf]/.test(S);if(y!==m)return y?1:-1;if(y){const t=u.replace(/^[^\u4e00-\u9faf]+/,""),r=S.replace(/^[^\u4e00-\u9faf]+/,""),d=t.localeCompare(r,"ja");if(d!==0)return d}return u.localeCompare(S,"ja")});else{s=[...s];for(let o=s.length-1;o>0;o--){const c=Math.floor(Math.random()*(o+1));[s[o],s[c]]=[s[c],s[o]]}}e.deckQueue=s,e.deckCursor=0,e.deckFlipped=!1}function H(){try{const a=ke[e.level]||ke.N3;localStorage.setItem(a,JSON.stringify(e.store))}catch(a){console.warn("Failed to save state:",a)}}function Te(a){return X().find(n=>n.day===a)||null}function W(a){const i=Te(a),n=(i==null?void 0:i.format)==="full",s=(i==null?void 0:i.durationSeconds)||(e.level==="N3"?8400:1800),o=(i==null?void 0:i.totalQuestions)||(e.level==="N3"?101:20);if(!e.store.days[a])e.store.days[a]={status:"not_started",answers:{},starSlots:{},remainingSeconds:s,bookletTimers:n?{1:1800,2:4200,3:2400}:null,lastBooklet:1,lastQuestion:1,score:null,completedAt:null};else{const c=e.store.days[a];if(n&&!c.bookletTimers&&(c.bookletTimers={1:1800,2:4200,3:2400}),c.remainingSeconds>s&&(c.remainingSeconds=s),c.lastQuestion>o&&(c.lastQuestion=1),c.answers)for(const u of Object.keys(c.answers))Number(u)>o&&delete c.answers[u]}return e.store.days[a]}function Je(a,i){const n=(a==null?void 0:a.format)==="full";let s=0,o=0,c=0,u=0,S=0,y=0,m=0;const t={};for(const v of a.questions){const M=i[v.qNum]===v.answer;if(t[v.mondaiId]||(t[v.mondaiId]={right:0,total:0}),t[v.mondaiId].total++,M&&t[v.mondaiId].right++,v.section==="vocab"||v.section==="grammar")o++,M&&s++;else if(v.section==="reading"){S++;const z=n?v.mondaiId==="r-m4"?3:4:v.mondaiId==="r-m4"?12:16;M&&(u++,c+=z)}else v.section==="listening"&&(m++,M&&y++)}const r=Math.round(s/Math.max(1,o)*60),d=Math.min(60,Math.round(c)),b=Math.round(y/Math.max(1,m)*60),D=r+d+b,g=e.level==="N4"?D>=90&&r+d>=38&&b>=19:D>=95&&r>=19&&d>=19&&b>=19;return{langScore:r,readScore:d,listenScore:b,totalScore:D,passed:g,langRaw:s,langTotal:o,readRaw:u,readTotal:S,listenRaw:y,listenTotal:m,mondaiStats:t}}function ie(a){const i=Math.max(0,Math.floor(a)),n=Math.floor(i/60),s=i%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function f(a=""){return String(a).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const Re=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("ja",{granularity:"word"}):null;function $e(a){return`https://jpdb.io/search?q=${encodeURIComponent(a)}&lang=english#a`}function Me(a){if(!a)return"";if(!Re)return`<a class="jp-word" href="${$e(a)}" target="_blank" rel="noopener noreferrer">${f(a)}</a>`;const i=[...Re.segment(a)];let n="";for(const s of i){const o=s.segment;if(!(s.isWordLike&&/[\u3040-\u30ff\u4e00-\u9faf]/.test(o))){n+=f(o);continue}n+=`<a class="jp-word" href="${$e(o)}" target="_blank" rel="noopener noreferrer">${f(o)}</a>`}return n}function N(a){return a?String(a).split(/(<u>[\s\S]*?<\/u>)/g).map(n=>{if(n.startsWith("<u>")&&n.endsWith("</u>")){const s=n.slice(3,-4);return`<u>${Me(s)}</u>`}return n.split(`
`).map(s=>Me(s)).join("<br/>")}).join(""):""}function Ye(){const a=X();if(!a.length)return 1;for(const i of a)if(W(i.day).status==="in_progress")return i.day;for(const i of a)if(W(i.day).status!=="completed")return i.day;return a.length}let U=null;function Se(){return!document.hidden&&document.hasFocus()}function Be(a,i){var y;if((a==null?void 0:a.format)==="full"){const m=e.activeBooklet||1,t=((y=a.booklets)==null?void 0:y.find(h=>h.id===m))||{durationSeconds:1800,startQ:1,endQ:35},r=t.durationSeconds,d=i.bookletTimers?i.bookletTimers[m]??r:r,b=Math.max(0,r-d),D=i.answers||{};let g=0;const v=t.endQ-t.startQ+1;let T=0;for(let h=t.startQ;h<=t.endQ;h++)D[h]!==void 0&&(g++,m===1?h<=14?T+=33.33/14:h<=25?T+=33.33/11:T+=33.34/10:m===2?h<=57?T+=24.29/22:h>=72?T+=8.57/2:h<=67?T+=42.86/10:T+=24.28/4:h<=79?T+=25/6:h<=88?T+=35/9:T+=40/13);let M="",z=[],l=[];return m===1?(b<600?M="Booklet 1 Target: M1–M2 Kanji (by 20:00 left / 10m)":b<1200?M="Booklet 1 Target: M3 Context (by 10:00 left / 20m)":M="Booklet 1 Target: M4–M5 Synonyms/Usage (finish by 00:00)",z=[33.33,66.67],l=[{w:33.33,text:"M1–M2 漢字 · <b>by 10m</b>"},{w:33.33,text:"M3 文脈 · <b>by 20m</b>"},{w:33.34,text:"M4–M5 類義/用法 · <b>by 30m</b>"}]):m===2?(b<1020?M="⏱ TIMESTAMP 1: Grammar Q36–57 (HARD STOP at 53:00 left / 17m!)":b<1380?M="⚡ TIMESTAMP 2: Jump to M7 Flyer Q72–73 FIRST (by 47:00 left / 23m)":b<3180?M="Target: Reading M4 Short → M5 Medium Q58–67 (by 17:00 left)":M="Target: Reading M6 Long Q68–71 + Review (finish by 00:00)",z=[24.29,32.86,75.71],l=[{w:24.29,text:"文法 Q36–57 · <b>17m STOP</b>"},{w:8.57,text:"<b>M7</b> 23m"},{w:42.85,text:"短文/中文 Q58–67 · <b>by 53m</b>"},{w:24.29,text:"長文 Q68–71 · <b>by 70m</b>"}]):(b<600?M="Listening M1 Task (85% 1st-proposal trap · prefer 2/3 on ties)":b<1440?M="Listening M2–M3 Point/Gist (listen for 実は/でも · prefer 2/3)":M="Listening M4–M5 (3 OPTIONS ONLY — NEVER 4! Drop echo word)",z=[25,60],l=[{w:25,text:"M1 課題 (4択) · <b>10m</b>"},{w:35,text:"M2–M3 (4択) · <b>24m</b>"},{w:40,text:"M4–M5 (<b>3択のみ!</b>) · <b>40m</b>"}]),{totalSec:r,remSec:d,elapsed:b,totalMins:Math.round(r/60),qPct:Math.min(100,Math.round(T*10)/10),timePct:Math.min(100,b/r*100),answeredLabel:`${g} / ${v}`,targetText:M,ticks:z,zones:l}}const n=1800,s=i.remainingSeconds??1800,o=Math.max(0,n-s);let c=0,u=0;for(const m of Object.keys(i.answers||{})){const t=Number(m);u++,t>=1&&t<=7?c+=23.3333/7:t>=8&&t<=12?c+=16.6667/5:t>=13&&t<=16?c+=33.3333/4:t>=17&&t<=20&&(c+=26.6667/4)}let S="Target: 聴解 Q17–20 (Finish by 00:00 / 30m)";return o<420?S="Target: 語彙 Q1–7 (Finish by 23:00 left / 7m)":o<720?S="Target: 文法 Q8–12 (Finish by 18:00 left / 12m)":o<1320&&(S="Target: 読解 Q13–16 (Finish by 08:00 left / 22m)"),{totalSec:n,remSec:s,elapsed:o,totalMins:30,qPct:Math.min(100,Math.round(c*10)/10),timePct:Math.min(100,o/n*100),answeredLabel:`${u} / ${(a==null?void 0:a.totalQuestions)||20}`,targetText:S,ticks:[23.33,40,73.33],zones:[{w:23.33,text:"語彙 Q1–7 · <b>by 7m</b>"},{w:16.67,text:"文法 Q8–12 · <b>by 12m</b>"},{w:33.33,text:"読解 Q13–16 · <b>by 22m</b>"},{w:26.67,text:"聴解 Q17–20 · <b>by 30m</b>"}]}}function ne(){if(!e.currentExamDay)return;const a=Te(e.currentExamDay);if(!a)return;const i=W(e.currentExamDay),n=Be(a,i),s=document.getElementById("live-timer-val"),o=document.getElementById("live-timer-box");s&&(s.textContent=ie(n.remSec)),o&&(o.classList.toggle("paused",e.timerPaused),o.classList.toggle("urgent",n.remSec<300));const c=document.getElementById("live-time-bar-fill");c&&(c.style.width=`${n.timePct.toFixed(1)}%`,c.classList.toggle("behind",n.timePct>n.qPct+6));const u=document.getElementById("live-time-bar-label");u&&(u.textContent=`⏱ ${Math.floor(n.elapsed/60)}m / ${n.totalMins}m`);const S=document.getElementById("live-pace-target-text");S&&(S.textContent=n.targetText)}function Qe(a){le();const i=Te(a),n=W(a);n.status!=="completed"&&(n.status==="not_started"&&(n.status="in_progress",H()),e.timerPaused=!Se(),e.timerInterval=setInterval(()=>{if(e.activeTab!=="exam"||!e.currentExamDay)return;if(!Se()){e.timerPaused||(e.timerPaused=!0,H(),ne());return}e.timerPaused&&(e.timerPaused=!1,ne());const o=W(e.currentExamDay);if(o.status==="completed"){le();return}if((i==null?void 0:i.format)==="full"&&o.bookletTimers){const c=e.activeBooklet||1;o.bookletTimers[c]>0&&(o.bookletTimers[c]--,o.remainingSeconds=(o.bookletTimers[1]||0)+(o.bookletTimers[2]||0)+(o.bookletTimers[3]||0),ne(),o.bookletTimers[c]%5===0&&H())}else o.remainingSeconds>0&&(o.remainingSeconds--,ne(),o.remainingSeconds%5===0&&H())},1e3))}function le(){e.timerInterval&&(clearInterval(e.timerInterval),e.timerInterval=null),H()}function ee(){U&&(U.pause(),U.currentTime=0,U=null),e.playingQuestion=null}document.addEventListener("visibilitychange",()=>{document.hidden?(e.timerPaused=!0,H(),ne()):e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,ne())});window.addEventListener("blur",()=>{e.timerPaused=!0,H(),ne()});window.addEventListener("focus",()=>{!document.hidden&&e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,ne())});window.addEventListener("pagehide",()=>{e.timerPaused=!0,H()});window.addEventListener("beforeunload",()=>{H()});function Fe(){return new Promise(a=>{try{const i=window.AudioContext||window.webkitAudioContext;if(!i)return a();const n=new i,s=n.currentTime,o=(c,u,S)=>{const y=n.createOscillator(),m=n.createGain();y.type="sine",y.frequency.setValueAtTime(c,u),m.gain.setValueAtTime(.15,u),m.gain.exponentialRampToValueAtTime(.001,u+S),y.connect(m),m.connect(n.destination),y.start(u),y.stop(u+S)};o(659.25,s,.35),o(523.25,s+.35,.55),setTimeout(()=>{n.close().catch(()=>{}),a()},950)}catch{a()}})}async function Ke(a){if(e.playingQuestion===a.qNum){ee(),k();return}if(ee(),e.playingQuestion=a.qNum,k(),await Fe(),e.playingQuestion!==a.qNum)return;const i=a.audioFile||`./audio/d${e.currentExamDay}-q${a.qNum}.mp3`,n=new Audio(i);U=n,n.onended=()=>{e.playingQuestion===a.qNum&&(e.playingQuestion=null,U=null,k())},n.onerror=()=>{e.playingQuestion=null,U=null,e.openTranscripts[a.qNum]=!0,k()};try{await n.play()}catch{e.playingQuestion=null,U=null,e.openTranscripts[a.qNum]=!0,k()}}function Ve(){var D;const a=X();if(e.loadingExams||!a.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Daily Exam Papers...</b></div>`;const i=Pe(),n=Ye(),s=a.find(g=>g.day===n)||a[0],o=W(s.day),c=Object.keys(o.answers).length;let u=0,S=0,y=0;for(const g of a){const v=W(g.day);v.status==="completed"&&v.score&&(u++,S+=v.score.totalScore,v.score.passed&&y++)}const m=u>0?Math.round(S/u):null,t=((D=a[0])==null?void 0:D.format)==="full",r=a.length;let d="";o.status==="in_progress"?d=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${s.day}">
      ▶ Resume ${e.level} Paper #${s.day} (Q${o.lastQuestion||1} · ${c}/${s.totalQuestions} · ${ie(o.remainingSeconds)} left)
    </button>`:d=`<button class="btn-primary" data-action="open-exam" data-day="${s.day}">
      ▶ Start ${e.level} Paper #${s.day} (${t?"Full 140m · 101 Qs":"30 min · 20 Qs"})
    </button>`;const b=a.map(g=>{const v=W(g.day),T=Object.keys(v.answers).length,M=Math.round(T/g.totalQuestions*100),z=g.day===n,l=g.format==="full";let h=l?'<span class="badge badge-not-started">Full Exam · 140 min (30m + 70m + 40m)</span>':'<span class="badge badge-not-started">Not Started · 30:00</span>',C=l?"<span>101 Qs (Booklet 1: Vocab 35 · Booklet 2: Grammar 22 + Reading 16 · Booklet 3: Listening 28)</span>":"<span>20 Questions (Vocab 7 · Grammar 5 · Reading 4 · Listening 4)</span>",A=`<button class="btn-primary" data-action="open-exam" data-day="${g.day}">${l?"Start Full Paper":"Start 30m Paper"}</button>`;if(v.status==="in_progress")h=`<span class="badge badge-progress">In Progress · ${T}/${g.totalQuestions} Answered · ${ie(v.remainingSeconds)} left</span>`,C=`<span>Paused at Question ${v.lastQuestion||1}${l?` (Booklet ${v.lastBooklet||1})`:""} — Ready to resume anytime</span>`,A=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${g.day}">Resume (Q${v.lastQuestion||1}) →</button>`;else if(v.status==="completed"&&v.score){const L=v.score;h=L.passed?`<span class="badge badge-pass">PASS 合格 · ${L.totalScore} / 180</span>`:`<span class="badge badge-fail">SCORE · ${L.totalScore} / 180 (Need ${i})</span>`,C=`<span>言語知識 <b>${L.langScore}/60</b> (${L.langRaw}/${L.langTotal}) · 読解 <b>${L.readScore}/60</b> (${L.readRaw}/${L.readTotal}) · 聴解 <b>${L.listenScore}/60</b> (${L.listenRaw}/${L.listenTotal})</span>`,A=`
          <button class="btn-secondary" data-action="open-exam" data-day="${g.day}">🎯 Review & Tips</button>
          <button class="btn-secondary" data-action="reset-day" data-day="${g.day}" title="Reset and retake this paper">Retake</button>
        `}return`
        <div class="day-card ${z?"is-current":""} ${v.status==="completed"?"is-completed":""}">
          <div class="day-left">
            <div class="day-num-box">
              <span class="d-small">${e.level} #</span>
              <span class="d-big">${g.day}</span>
            </div>
            <div class="day-info">
              <div class="day-date-row">
                <span class="day-date-title">${f(g.labelEn)}</span>
                <span class="day-date-ja">${f(g.labelJa)}</span>
                ${h}
              </div>
              <div class="day-meta-row">
                ${C}
              </div>
              <div class="day-progress-bar">
                <div class="day-progress-fill ${v.status==="completed"?"done":""}" style="width: ${v.status==="completed"?100:M}%"></div>
              </div>
            </div>
          </div>
          <div class="day-actions">
            ${A}
          </div>
        </div>
      `}).join("");return`
    <div class="hero-banner">
      <div class="hero-top">
        <div>
          <span class="hero-eyebrow">${t?`FINAL WEEK SPRINT · 11 FULL-LENGTH JLPT ${e.level} PAPERS (140 MIN · 101 QS)`:`NEXT UP · 30-MINUTE SCALED JLPT ${e.level} EXAM`}</span>
          <h1 class="hero-title">${f(s.labelEn)}（${f(s.labelJa)}）</h1>
          <p class="hero-desc">
            ${t?"Authentic 3-booklet JLPT N3 exam simulation (<b>30m Vocab + 70m Grammar/Reading + 40m Listening</b>). Do 1 booklet at a time or all 3 together—timer auto-pauses when you leave the tab, and grading unlocks full <b>Exam Strategy Tips & Elimination Reviews</b>.":"20 exam-style questions in 30 minutes. Start and stop whenever you want—timer auto-pauses when you leave the tab. Tap any Japanese word to open it in <b>jpdb.io</b>."}
          </p>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.45rem; align-items:flex-end;">
          ${d}
          <button class="btn-secondary" style="font-size:0.75rem; padding:0.3rem 0.65rem;" data-action="share-level-link">
            🔗 Copy Direct ${e.level==="N3"?"N4 (Friend)":"N3"} Link
          </button>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat-pill">
          <div class="stat-label">${e.level} PAPERS COMPLETED</div>
          <div class="stat-val">${u} / ${r} Papers</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${m!==null?`${m} / 180`:"— / 180"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">PASS RATE (≥${i}/180)</div>
          <div class="stat-val">${u>0?`${y} / ${u} Passed`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">EXAM DAY</div>
          <div class="stat-val">Sun, 6 Dec 2026</div>
        </div>
      </div>
    </div>

    <div class="days-grid">
      ${b}
    </div>

    <div class="exam-day-milestone">
      <div>
        <div style="font-size:0.75rem; font-weight:800; color:#fcd34d; letter-spacing:0.06em;">TARGET EXAM DAY · SUNDAY DEC 6</div>
        <div style="font-size:1.2rem; font-weight:900; font-family:var(--font-serif);">Sunday, 6 December 2026（12月6日・日曜日）</div>
        <div style="font-size:0.84rem; color:#d4d4d8; margin-top:0.15rem;">
          Official JLPT ${e.level} Test Day · Pass Mark: ${i} / 180 Total (Safe Raw Targets: 35/57 LK · 10/16 Reading · 19/28 Listening)
        </div>
      </div>
      <button class="btn-secondary" data-action="switch-tab" data-tab="progress">
        📈 View ${e.level} Score Trend
      </button>
    </div>
  `}function _e(){const a=X();if(!a.length)return"";const i=a.find(l=>l.day===e.currentExamDay)||a[0],n=W(i.day),s=n.status==="completed",o=i.format==="full",c=o?e.activeBooklet||n.lastBooklet||1:null,u=Object.keys(n.answers).length,S=Pe();let y=null,m=null;const t=o?{vocab:{title:"第1冊：言語知識（文字・語彙）",meta:"試験時間：30分（全35問 · Q1〜Q35）"},grammar:{title:"第2冊：言語知識（文法）・読解 【文法】",meta:"目標時間：17分以内！（全22問 · Q36〜Q57）"},reading:{title:"第2冊：言語知識（文法）・読解 【読解】",meta:"目標時間：53分（全16問 · Q58〜Q73 · ※まずQ72–73 情報検索から！）"},listening:{title:"第3冊：聴解（リスニング）",meta:"試験時間：40分（全28問 · Q74〜Q101 · M4/M5は3択のみ！）"}}:{vocab:{title:"第1部：言語知識（文字・語彙）",meta:"目安時間：7分（全7問 · Q1〜Q7）"},grammar:{title:"第2部：言語知識（文法）・読解 【文法】",meta:"目安時間：5分（全5問 · Q8〜Q12）"},reading:{title:"第2部：言語知識（文法）・読解 【読解】",meta:"目安時間：10分（全4問 · Q13〜Q16）"},listening:{title:"第3部：聴解（リスニング）",meta:"目安時間：8分（全4問 · Q17〜Q20）"}},r=o?i.questions.filter(l=>l.booklet===c):i.questions;let d="";for(const l of r){if(l.section!==y){y=l.section;const B=t[l.section];d+=`
        <div class="section-divider-banner" id="sec-${l.section}">
          <span>${f(B.title)}</span>
          <span style="font-size:0.78rem; font-weight:600; color:#d4d4d8;">${f(B.meta)}</span>
        </div>
      `}if(l.mondaiId!==m&&(m=l.mondaiId,d+=`
        <div class="mondai-header">
          ${N(l.mondaiTitle)}
        </div>
      `),l.passageText||l.passageTable){const B=l.passageGroupId||`q${l.qNum}`,p=e.activeStepHighlight;let q=null,$=[],R="";if(p&&p.targetKey.startsWith("paper-q")){const O=Number(p.targetKey.slice(7)),G=i.questions.find(Y=>Y.qNum===O);G&&(G.qNum===l.qNum||l.passageGroupId&&G.passageGroupId===l.passageGroupId)&&(q=p.step,$=xe(G.flyerWalkthrough,p.step),R=p.returnId)}const I=q===2,w=q===3,P=l.passageTitle?`<div class="passage-title-bar">${N(l.passageTitle)}</div>`:"",Q=l.passageLabel?`<b>${f(l.passageLabel)}</b> `:"",x=(l.passageText||"").split(/\n\n+/).filter(Boolean).map((O,G)=>`<p class="passage-paragraph">${G===0?Q:""}${I?te(O,$):N(O)}</p>`).join("");let F="";if(l.passageTable){const O=l.passageTable.headers.map(Y=>`<th class="${I&&qe(Y,$)?"step-spot-cell":""}">${I?te(Y,$):N(Y)}</th>`).join(""),G=l.passageTable.rows.map(Y=>`<tr>${Y.map(_=>`<td class="${I&&qe(_,$)?"step-spot-cell":""}">${I?te(_,$):N(_)}</td>`).join("")}</tr>`).join("");F=`
          ${I?ce(2,R):""}
          <div id="paper-table-${f(B)}" class="info-table-wrap ${I?"step-spot-focus":""}">
            <table class="info-table">
              <thead><tr>${O}</tr></thead>
              <tbody>${G}</tbody>
            </table>
          </div>
        `}const E=l.passageNotes?`${w?ce(3,R):""}<div id="paper-notes-${f(B)}" class="passage-notes ${w?"step-spot-focus":""}">${w?te(l.passageNotes,$):N(l.passageNotes)}</div>`:"";d+=`
        <div class="reading-passage-box style-${l.passageStyle||"essay"}">
          ${P}
          ${x}
          ${F}
          ${E}
        </div>
      `}let h="";if(l.section==="listening"){const B=e.playingQuestion===l.qNum,p=s||!!e.openTranscripts[l.qNum],q=l.audioFile||`./audio/d${i.day}-q${l.qNum}.mp3`,$=(l.dialogue||[]).map(R=>`
          <div class="dialogue-line">
            <span class="speaker-tag">${R.speaker==="M"?"男 (Male)":"女 (Female)"}</span>
            ${N(R.text)}
          </div>
        `).join("");h=`
        <div class="listening-box">
          <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
            🎧 <b>状況：</b>${N(l.listeningIntro)}
          </div>
          <div class="listening-controls">
            <button class="btn-audio ${B?"playing":""}" data-action="play-audio" data-qnum="${l.qNum}">
              ${B?"⏹ 音声を停止 (Stop Audio)":"▶ 会話音声を再生 (Play Dialogue MP3)"}
            </button>
            <audio controls preload="none" src="${f(q)}" style="height:32px; max-width:240px;"></audio>
            <button class="btn-secondary" data-action="toggle-script" data-qnum="${l.qNum}">
              ${p?"スクリプトを隠す (Hide Text)":"📖 スクリプトを見る (Show Dialogue Text)"}
            </button>
          </div>
          ${p?`<div class="dialogue-transcript">
                  ${$}
                </div>`:""}
        </div>
      `}let C="";if(l.type==="star"){const B=n.starSlots[l.qNum]||[null,null,null,null],p=[0,1,2,3].map($=>{const R=$+1===l.starPosition,I=B[$],w=I!=null?`${I+1}. ${l.options[I]}`:R?"★":`Slot ${$+1}`;return`<span class="star-slot ${R?"is-star":""}" data-action="clear-star-slot" data-qnum="${l.qNum}" data-slot="${$}" title="Tap to clear slot">${f(w)}</span>`}).join(""),q=l.options.map(($,R)=>`<button class="btn-secondary" style="padding:0.22rem 0.55rem; font-size:0.78rem;" data-action="add-star-frag" data-qnum="${l.qNum}" data-optidx="${R}">+${R+1}: ${f($)}</button>`).join(" ");C=`
        <div class="star-builder-box">
          <div style="font-size:0.75rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.3rem;">
            ★ Sentence Scramble Helper (Tap fragments below to test order; slot ${l.starPosition} is ★):
          </div>
          <div class="star-slots-row">
            <span>${N(l.prefix)}</span>
            ${p}
            <span>${N(l.suffix)}</span>
          </div>
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
            ${q}
            <button class="btn-secondary" style="padding:0.22rem 0.5rem; font-size:0.72rem;" data-action="reset-star" data-qnum="${l.qNum}">Clear</button>
          </div>
        </div>
      `}const A=n.answers[l.qNum],L=l.options.every(B=>B.length<=16)?"compact-grid":"";!s&&l.hideTargetReading&&l.targetWord;const K=l.options.map((B,p)=>{var w,P;const q=A===p,$=!s&&!!((P=(w=n.eliminated)==null?void 0:w[l.qNum])!=null&&P[p]);let R=q?"selected":$?"eliminated":"";s&&(p===l.answer?R="graded-correct":q&&p!==l.answer&&(R="graded-wrong"));const I=l.mondaiId==="v-m1"?f(B):N(B,{qNum:l.qNum});return`
          <div class="option-row ${R}">
            <button
              type="button"
              class="option-bubble"
              data-action="select-option"
              data-qnum="${l.qNum}"
              data-optidx="${p}"
              aria-label="Select choice ${p+1}"
            >
              ${p+1}
            </button>
            <div class="option-text">
              ${I}
            </div>
            ${s?p===l.answer?'<span class="badge badge-pass">✓ 正解</span>':q?'<span class="badge badge-fail">✗ 選択</span>':"":`<div class="option-actions">
                    <button
                      type="button"
                      class="option-elim-btn ${$?"active":""}"
                      data-action="toggle-elim-option"
                      data-qnum="${l.qNum}"
                      data-optidx="${p}"
                      title="${$?"Restore choice":"Cross out / eliminate choice"}"
                      aria-label="${$?"Restore choice":"Eliminate choice"} ${p+1}"
                    >${$?"↺":"✕"}</button>
                    <button type="button" class="option-select-Action" data-action="select-option" data-qnum="${l.qNum}" data-optidx="${p}">
                      ${q?"✓ Chosen":"Select"}
                    </button>
                  </div>`}
          </div>
        `}).join("");let j="";if(s){const B=A===l.answer,p=l.optionReasons||[],q=l.options.map(($,R)=>{const I=R===l.answer,w=A===R&&!I,P=I?"elim-correct":w?"elim-user-wrong":"",Q=w?' <span class="badge badge-fail" style="margin-left:0.35rem;">✗ Your Pick</span>':I&&A===R?' <span class="badge badge-pass" style="margin-left:0.35rem;">✓ Your Pick</span>':"",x=p[R]||(I?"✓ Correct choice.":"✗ Distractor.");return`
            <div class="elimination-item ${P}">
              <div>
                <b>Choice ${R+1}: 「${f($.replace(/<\/?u>/g,""))}」</b>${Q}
              </div>
              <div style="margin-top:0.15rem; color:#27272a;">
                ${f(x)}
              </div>
            </div>
          `}).join("");j=`
        <div class="explanation-box ${B?"is-correct":"is-wrong"}">
          <div style="font-size:0.92rem; margin-bottom:0.35rem;">
            <b>${B?`✓ Correct (正解：選択肢 ${l.answer+1})`:A!==void 0?`✗ Incorrect (You picked ${A+1} · Correct Answer: Choice ${l.answer+1})`:`✗ Unanswered (Correct Answer: Choice ${l.answer+1})`}</b>
          </div>
          <div>${f(l.explanation)}</div>
          ${He(l,{targetKey:`paper-q${l.qNum}`,returnId:`paper-wt-${l.qNum}`,promptId:`paper-prompt-${l.qNum}`,tableId:`paper-table-${l.passageGroupId||`q${l.qNum}`}`,notesId:`paper-notes-${l.passageGroupId||`q${l.qNum}`}`})}
          <div class="elimination-list">
            <div class="elimination-title">🔍 Why Choices 1–${l.options.length} Are Right or Wrong:</div>
            ${q}
          </div>
        </div>
      `}const V=e.activeStepHighlight,J=!!(V&&V.targetKey===`paper-q${l.qNum}`&&V.step===1&&l.flyerWalkthrough),Z=J?xe(l.flyerWalkthrough,1):[];d+=`
      <div class="question-block" id="q-block-${l.qNum}">
        ${h}
        ${J?ce(1,V.returnId):""}
        <div id="paper-prompt-${l.qNum}" class="question-prompt-row ${J?"step-spot-focus":""}">
          <span class="q-number-box">${l.qNum}</span>
          <div class="q-prompt-text">
            ${J?te(l.prompt,Z):N(l.prompt)}
          </div>
        </div>
        ${C}
        <div class="options-list ${L}">
          ${K}
        </div>
        ${j}
      </div>
    `}let b="";if(e.showJumpDrawer){const l=(C,A,L)=>{let K="";for(let j=A;j<=L;j++){const V=i.questions[j-1];if(!V)continue;const J=n.answers[j];let Z=J!==void 0?"answered":"";s&&(Z=J===V.answer?"correct":"wrong"),K+=`<button class="q-jump-pill ${Z}" data-action="jump-to-q" data-qnum="${j}">${j}</button>`}return`
        <div class="q-jump-section-label">${f(C)}</div>
        <div class="q-jump-grid">${K}</div>
      `};b=`
      <div class="q-jump-drawer">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
          <b style="font-size:0.86rem;">Question Navigator (Tap to Jump · Progress Saved Automatically)</b>
          <button class="btn-secondary" style="padding:0.2rem 0.55rem;" data-action="toggle-jump-drawer">Close ✕</button>
        </div>
        ${o?`
        ${l("第1冊：文字・語彙 (Booklet 1 · Vocab · Q1–Q35 · 30m)",1,35)}
        ${l("第2冊：文法 (Booklet 2 · Grammar · Q36–Q57 · ≤17m)",36,57)}
        ${l("第2冊：読解 (Booklet 2 · Reading · Q58–Q73 · 53m — Do Q72–73 FIRST!)",58,73)}
        ${l("第3冊：聴解 (Booklet 3 · Listening · Q74–Q101 · 40m)",74,101)}
      `:`
        ${l("第1部：文字・語彙 (Vocabulary · Q1–Q7 · ~7m)",1,7)}
        ${l("第2部：文法 (Grammar · Q8–Q12 · ~5m)",8,12)}
        ${l("第2部：読解 (Reading · Q13–Q16 · ~10m)",13,16)}
        ${l("第3部：聴解 (Listening · Q17–Q20 · ~8m)",17,20)}
      `}
      </div>
    `}let D="";if(s&&n.score){const l=n.score,h=l.mondaiStats||{},C=[];o&&(l.readRaw<10&&C.push(`<b>Reading Bottleneck (${l.readRaw}/16 raw — Safe Pass Target: ≥10/16):</b> Reading is the #1 N3 fail point (~3.5–4 scaled pts per question!). Enforce the <b>Minute-17 Hard Stop on Grammar</b> so you always keep 53 minutes for Reading.`),h["r-m7"]&&h["r-m7"].right<h["r-m7"].total&&C.push(`<b>Missed Flyer Points (M7 情報検索: ${h["r-m7"].right}/${h["r-m7"].total}):</b> Jump to M7 <b>FIRST at Minute 17</b> while fresh (~8 easy scaled pts!). Extract the 3–4 constraints first, then always read the <b>※ / ただし</b> footnotes.`),h["v-m1"]&&h["v-m1"].right<h["v-m1"].total-1&&C.push(`<b>Kanji Reading 2×2 Grids (M1: ${h["v-m1"].right}/${h["v-m1"].total}):</b> 5/8 questions are exact <b>2×2 grids</b> (Left Kanji × Right Kanji). Solve the ONE kanji you know from speaking to kill 2 options instantly, and watch long vs. short vowels (う/い).`),h["g-m2"]&&h["g-m2"].right<h["g-m2"].total-1&&C.push(`<b>★ Sentence Scramble (M2: ${h["g-m2"].right}/${h["g-m2"].total}):</b> Lock Slot 4 (Right Boundary) & Slot 1 (Left Boundary) first, then fuse any 2-tile fixed frame. Remember ★ sits in Slot 3 ~92% of the time on real N3.`),h["l-問題1"]&&h["l-問題1"].right<h["l-問題1"].total-1&&C.push(`<b>Listening M1 Reversals (${h["l-問題1"].right}/${h["l-問題1"].total}):</b> The 1st action chronologically proposed in the dialogue is <b>wrong 85% of the time</b>. Lock onto <b>まず / 〜てから / その前に</b> — don't blindly pick the last thing mentioned at the end!`),h["l-問題5"]&&h["l-問題5"].right<h["l-問題5"].total-2&&C.push(`<b>Listening M5 Quick Response (${h["l-問題5"].right}/${h["l-問題5"].total}):</b> Immediately cross out any reply awkwardly repeating a content word from the prompt (<b>86% wrong</b>), rest your finger over Column 4 (3 options only!), and trust your spoken ear.`),C.length===0&&C.push("<b>Strong Paper!</b> You cleared the core accuracy targets across sections. Review any red-flagged questions below using each question's <b>🎯 Strategy Tip</b> and <b>Process of Elimination</b>."));const A=o?`
        <div class="coaching-summary-box">
          <h3>🎯 Post-Exam Strategy & Gaming Review (Based on Your Mistakes)</h3>
          <ul>
            ${C.map(L=>`<li>${L}</li>`).join("")}
          </ul>
          <details class="cheatsheet-details">
            <summary>⚡ Open Sunday Exam-Day Quick-Cheat Sheet (Data-Backed Tie-Breakers & Timing)</summary>
            <ul style="margin-top:0.45rem;">
              <li><b>Universal Tie-Breaker (ONLY on 50/50 or blind guesses — NEVER override a Japanese hunch!):</b> (1) Inside the <b>same 問題</b>, avoid repeating your previous confident answer (13.3% repeat rate; 0 four-in-a-row runs across 2,446 real Qs). (2) Written default: <b>3</b> (or <b>2</b> if previous was 3). (3) Listening M1–M3 (4-opt): prefer <b>2 or 3</b> (58.8% invariant). (4) Listening M4–M5 (3-opt ONLY): <b>NEVER mark 4</b>; default to <b>2</b>.</li>
              <li><b>Booklet 2 Two-Timestamp Plan (70 min):</b> Hard stop Grammar at <b>Minute 17</b> (bubble placeholder 3s on any unfinished Grammar Qs) → Jump straight to back page <b>M7 情報検索</b> (point at exact row numbers on the bubble sheet!) → Work <b>M4 → M5 → M6</b> with 47 mins left.</li>
              <li><b>Reading Myths to IGNORE:</b> Do <i>NOT</i> blindly delete <code>だけ/しか</code> (29% correct in N3!). Do <i>NOT</i> assume the longest option is right (only 17% correct!). Follow <b>Question First → 確かに A (Trap) → しかし / でも / つまり B (Answer)</b>.</li>
              <li><b>Safe Raw Pass Benchmarks (for 95+/180):</b> Language Knowledge <b>≥35/57</b> · Reading <b>≥10/16</b> (floor ≥8/16) · Listening <b>≥19/28</b> (floor ≥15/28).</li>
            </ul>
          </details>
        </div>
      `:"";D=`
      <div class="score-report-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <span class="badge ${l.passed?"badge-pass":"badge-fail"}" style="font-size:0.82rem; padding:0.22rem 0.65rem;">
              ${l.passed?`合格圏 (PASSED · ≥${S}/180)`:`不合格圏 (BELOW ${S}/180 PASS THRESHOLD)`}
            </span>
            <h2 style="margin:0.35rem 0 0; font-family:var(--font-serif); font-size:1.5rem;">
              JLPT ${e.level} 総合得点：${l.totalScore} / 180 点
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
            <div style="font-size:1.25rem; font-weight:900;">${l.langScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${l.langScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${l.langRaw}/${l.langTotal}${o?" (Safe ≥35)":""} · ${l.langScore>=19?"✓ ≥19":"✗ <19"}
            </div>
          </div>
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">読解（Reading Comprehension）</div>
            <div style="font-size:1.25rem; font-weight:900;">${l.readScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${l.readScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${l.readRaw}/${l.readTotal}${o?" (Safe ≥10)":""} · ${l.readScore>=19?"✓ ≥19":"✗ <19"}
            </div>
          </div>
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">聴解（Listening）</div>
            <div style="font-size:1.25rem; font-weight:900;">${l.listenScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${l.listenScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${l.listenRaw}/${l.listenTotal}${o?" (Safe ≥19)":""} · ${l.listenScore>=19?"✓ ≥19":"✗ <19"}
            </div>
          </div>
        </div>
        ${A}
      </div>
    `}const g=Be(i,n),v=g.timePct>g.qPct+6,T=g.ticks.map(l=>`<div class="pacing-tick" style="left:${l}%;"></div>`).join(""),M=g.zones.map(l=>`<div class="pacing-zone-item" style="width:${l.w}%;">${l.text}</div>`).join("");let z="";return o&&i.booklets&&(z=`<div class="booklet-switcher-row">${i.booklets.map(C=>{let A=0;const L=C.endQ-C.startQ+1;for(let j=C.startQ;j<=C.endQ;j++)n.answers[j]!==void 0&&A++;const K=C.id===1?"1. Vocab 30m":C.id===2?"2. Gram+Read 70m":"3. Listen 40m";return`<button type="button" class="booklet-tab-btn ${c===C.id?"active":""}" data-action="switch-booklet" data-booklet="${C.id}">${K} (${A}/${L})</button>`}).join("")}${c===2?'<button type="button" class="booklet-tab-btn m7-jump-btn" data-action="jump-to-q" data-qnum="72">⚡ Jump to M7 Flyer (Q72–73)</button>':""}</div>`),`
    <div class="exam-sticky-bar">
      <div class="exam-sticky-top-row">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-secondary" data-action="pause-and-exit" title="Save progress and return to Daily List">
            ← Save & Exit
          </button>
          <span style="font-weight:800; font-size:0.88rem;">${e.level} #${i.day} (${f(i.labelJa)})</span>
          ${s?"":`<span id="live-pace-target-text" style="font-size:0.72rem; font-weight:700; color:var(--accent); background:var(--accent-bg); padding:0.12rem 0.45rem; border-radius:4px;">${f(g.targetText)}</span>`}
        </div>

        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          ${s?'<span class="badge badge-pass">Graded · Review & Tips</span>':`
            <div id="live-timer-box" class="timer-box ${e.timerPaused?"paused":""} ${g.remSec<300?"urgent":""}" title="Timer automatically pauses when you switch tabs or close the browser">
              <span>⏱</span>
              <span id="live-timer-val">${ie(g.remSec)}</span>
            </div>
          `}
          <button class="btn-secondary" data-action="toggle-jump-drawer">
            📋 ${u}/${i.totalQuestions} Qs
          </button>
          ${s?"":`<button class="btn-primary" style="padding:0.45rem 0.85rem; font-size:0.82rem;" data-action="grade-exam">
                  ✓ Finish & Grade
                </button>`}
        </div>
      </div>

      ${z}

      ${s?"":`
        <div class="dual-pacing-wrap">
          <div class="pacing-row">
            <div class="pacing-label">✓ Questions<br/><b>${g.answeredLabel} Done</b></div>
            <div class="pacing-track" title="Your Question Progress aligned with section time weights">
              ${T}
              <div class="pacing-fill-questions" style="width:${g.qPct}%;"></div>
            </div>
          </div>

          <div class="pacing-row">
            <div class="pacing-label">⏱ Time Pace<br/><b id="live-time-bar-label">⏱ ${Math.floor(g.elapsed/60)}m / ${g.totalMins}m</b></div>
            <div class="pacing-track" title="Time Pacing with Section Deadlines">
              ${T}
              <div id="live-time-bar-fill" class="pacing-fill-time ${v?"behind":""}" style="width:${g.timePct.toFixed(1)}%;"></div>
            </div>
          </div>

          <div class="pacing-zones-legend">
            ${M}
          </div>
        </div>
      `}
    </div>

    ${b}
    ${D}

    <div class="exam-booklet">
      <div class="booklet-cover-banner">
        <div class="b-series">${o?`2026年12月6日対策 · 本試験フル実戦模試（第${i.day}回 / 全${a.length}回 · 140分・全101問）`:`2026年12月6日対策 · 30分短縮実戦模試（第${i.day}回 / 全${a.length}回 · 全20問）`}</div>
        <div class="b-level">日本語能力試験 ${e.level}（${f(i.labelJa)}）</div>
        <div class="b-meta">
          💡 <b>Tap any Japanese word</b> to open it in <b>jpdb.io</b>. Tap the numbered circle <b>(1–4)</b> to choose your answer. ${o&&c===2?"<b>⚡ Booklet 2 Plan:</b> Stop Grammar at 17m → Jump to M7 Flyer (Q72–73) first!":""}
        </div>
      </div>

      ${d}

      ${o&&c<3?`
        <div style="margin-top:1.5rem; padding-top:1rem; border-top:2px dashed #27272a; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem;">
          <b>Finished Booklet ${c}?</b>
          <button class="btn-primary" data-action="switch-booklet" data-booklet="${c+1}">
            Next: Open Booklet ${c+1} →
          </button>
        </div>
      `:""}

      ${s?"":`
        <div style="margin-top:1.5rem; padding-top:1.25rem; border-top:2px solid #18181b; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <b>Total Answered: ${u} / ${i.totalQuestions} questions</b>
            <div style="font-size:0.8rem; color:var(--ink-muted);">
              Not finished yet? Tap "Save & Pause for Later" to stop now and resume your remaining booklets later today.
            </div>
          </div>
          <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
            <button class="btn-secondary" data-action="pause-and-exit">⏸ Save & Pause for Later</button>
            <button class="btn-primary" data-action="grade-exam">✓ Complete & Grade Paper #${i.day}</button>
          </div>
        </div>
      `}
    </div>
  `}function Ue(){const a=X();if(e.loadingExams||!a.length)return`<div class="hero-banner"><b>Loading ${e.level} Score Progress...</b></div>`;const i=Pe(),n=a.map(p=>({exam:p,state:W(p.day)})).filter(p=>p.state.status==="completed"&&p.state.score),s=n.length,o=s>0?n[s-1].state.score.totalScore:null,c=s>0?Math.max(...n.map(p=>p.state.score.totalScore)):null,u=s>0?Math.round(n.reduce((p,q)=>p+q.state.score.totalScore,0)/s):null,S=Math.max(2,a.length),y=760,m=260,t=44,r=24,d=22,b=38,D=y-t-r,g=m-d-b,v=p=>t+(p-1)/(S-1)*D,T=(p,q=180)=>d+g-p/q*g,z=[0,60,i,120,180].map(p=>{const q=T(p,180),$=p===i;return`
        <line x1="${t}" y1="${q}" x2="${y-r}" y2="${q}"
          stroke="${$?"#15803d":"#d6d3c9"}"
          stroke-width="${$?"2":"1"}"
          stroke-dasharray="${$?"6,4":"none"}" />
        <text x="${t-8}" y="${q+4}" text-anchor="end" font-size="11" font-weight="${$?"800":"600"}" fill="${$?"#15803d":"#52525b"}">${p}</text>
      `}).join(""),h=(a.length<=12?a.map(p=>p.day):[1,5,10,15,20,25,30,a.length]).map(p=>{const q=v(p),$=a[p-1];if(!$)return"";const R=a.length<=12?`#${p} (${$.tag||""})`:`D${p} (${$.labelJa.replace(/（.*）/,"")})`;return`
        <line x1="${q}" y1="${d}" x2="${q}" y2="${d+g}" stroke="#ece9df" stroke-width="1" />
        <text x="${q}" y="${m-12}" text-anchor="middle" font-size="10" font-weight="700" fill="#52525b">${f(R)}</text>
      `}).join(""),C=n.map(p=>`${v(p.exam.day)},${T(p.state.score.totalScore,180)}`).join(" "),A=n.map(p=>{const q=v(p.exam.day),$=T(p.state.score.totalScore,180),R=p.state.score.passed;return`
        <circle cx="${q}" cy="${$}" r="5.5" fill="${R?"#15803d":"#b45309"}" stroke="#ffffff" stroke-width="2" />
        <text x="${q}" y="${$-9}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#18181b">${p.state.score.totalScore}</text>
      `}).join(""),K=[0,19,30,45,60].map(p=>{const q=T(p,60),$=p===19;return`
        <line x1="${t}" y1="${q}" x2="${y-r}" y2="${q}"
          stroke="${$?"#b91c1c":"#d6d3c9"}"
          stroke-width="${$?"1.8":"1"}"
          stroke-dasharray="${$?"5,4":"none"}" />
        <text x="${t-8}" y="${q+4}" text-anchor="end" font-size="11" font-weight="${$?"800":"600"}" fill="${$?"#b91c1c":"#52525b"}">${p}</text>
      `}).join(""),j=n.map(p=>`${v(p.exam.day)},${T(p.state.score.langScore,60)}`).join(" "),V=n.map(p=>`${v(p.exam.day)},${T(p.state.score.readScore,60)}`).join(" "),J=n.map(p=>`${v(p.exam.day)},${T(p.state.score.listenScore,60)}`).join(" "),Z=n.map(p=>{const q=v(p.exam.day);return`
        <circle cx="${q}" cy="${T(p.state.score.langScore,60)}" r="4" fill="#1d4ed8" />
        <circle cx="${q}" cy="${T(p.state.score.readScore,60)}" r="4" fill="#b45309" />
        <circle cx="${q}" cy="${T(p.state.score.listenScore,60)}" r="4" fill="#15803d" />
      `}).join(""),B=n.length===0?`<tr><td colspan="7" style="text-align:center; padding:1.25rem; color:var(--ink-muted);">No completed ${e.level} daily exams yet. Complete Day 1 to see your score plotted here!</td></tr>`:n.slice().reverse().map(({exam:p,state:q})=>{const $=q.score,R=p.durationSeconds||1800,I=ie(R-Math.min(R,q.remainingSeconds||0));return`
              <tr>
                <td><b>${e.level} #${p.day}</b> (${f(p.labelJa)})</td>
                <td><b>${$.totalScore} / 180</b></td>
                <td>${$.langScore} / 60</td>
                <td>${$.readScore} / 60</td>
                <td>${$.listenScore} / 60</td>
                <td>${I}</td>
                <td>
                  <span class="badge ${$.passed?"badge-pass":"badge-fail"}">${$.passed?"PASS":"FAIL"}</span>
                  <button class="btn-secondary" style="padding:0.2rem 0.5rem; margin-left:0.35rem; font-size:0.74rem;" data-action="open-exam" data-day="${p.day}">Review</button>
                </td>
              </tr>
            `}).join("");return`
    <div class="hero-banner">
      <div class="hero-top">
        <div>
          <span class="hero-eyebrow">${e.level} SCORE TRAJECTORY · FINAL WEEK TO DEC 6</span>
          <h1 class="hero-title">JLPT ${e.level} Score Progress（成績推移）</h1>
          <p class="hero-desc">
            Track your ${e.level} scaled score out of 180 across all ${a.length} papers leading up to the exam on Sunday, 6 December.
          </p>
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button class="btn-secondary" data-action="toggle-backup-modal">💾 Backup / Restore ${e.level}</button>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat-pill">
          <div class="stat-label">${e.level} COMPLETED</div>
          <div class="stat-val">${s} / ${a.length}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">LATEST SCORE</div>
          <div class="stat-val">${o!==null?`${o} / 180`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">BEST SCORE</div>
          <div class="stat-val">${c!==null?`${c} / 180`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${u!==null?`${u} / 180`:"—"}</div>
        </div>
      </div>
    </div>

    <div class="chart-card">
      <h2 class="chart-title">JLPT ${e.level} Total Scaled Score Over Time (0 – 180 Points)</h2>
      <p class="chart-sub">Green dashed line = <b>${i} / 180 Official JLPT ${e.level} Overall Pass Threshold (合格ライン)</b></p>
      <div class="svg-chart-wrap">
        <svg viewBox="0 0 ${y} ${m}" width="100%" style="min-width:520px; display:block;">
          ${z}
          ${h}
          ${n.length>=2?`<polyline fill="none" stroke="#18181b" stroke-width="3" points="${C}" />`:""}
          ${A}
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
        <svg viewBox="0 0 ${y} ${m}" width="100%" style="min-width:520px; display:block;">
          ${K}
          ${h}
          ${n.length>=2?`
            <polyline fill="none" stroke="#1d4ed8" stroke-width="2.2" points="${j}" />
            <polyline fill="none" stroke="#b45309" stroke-width="2.2" points="${V}" />
            <polyline fill="none" stroke="#15803d" stroke-width="2.2" points="${J}" />
          `:""}
          ${Z}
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
            ${B}
          </tbody>
        </table>
      </div>
    </div>
  `}function Xe(){const a=Ie();if(e.loadingDeck||!a.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Unlimited Exam Word Deck...</b></div>`;let i=0,n=0,s=0,o=0;for(const y of a){if(e.deckHideKatakana&&we(y.w))continue;!/[\u4e00-\u9faf]/.test(y.w)&&!we(y.w)&&o++;const m=me(y);m==="mastered"?i++:m==="struggling"||ve(y)?n++:m==="reviewing"&&s++}const c=e.deckQueue,u=c.length>0?c[e.deckCursor%c.length]:null;let S="";if(!u)S=`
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
    `;else if(e.deckViewMode==="table"){const y=c.map(m=>{const t=me(m),r=t==="struggling"||ve(m),d=/[\u4e00-\u9faf]/.test(m.w);return`
          <tr class="${t==="mastered"?"row-mastered":r?"row-struggling":t==="reviewing"?"row-reviewing":""}" id="tbl-row-${m.id}">
            <td class="cell-word">
              <div class="td-word-stack">
                <span class="td-word-kanji">
                  <a class="jp-word" href="${$e(m.w)}" target="_blank" rel="noopener noreferrer">${f(m.w)}</a>
                </span>
                ${d&&m.r&&m.r!==m.w?`<span class="td-word-faint-hira" data-action="reveal-masked-cell" title="Tap to darken reading">${f(m.r)}</span>`:""}
              </div>
            </td>
            <td class="cell-rate">
              <div class="mini-rate-group">
                <button type="button" class="mini-rate-btn ${r?"active":""}" data-action="rate-table-row" data-cid="${m.id}" data-word="${f(m.w)}" data-status="struggling" title="Red · Weak">🔴</button>
                <button type="button" class="mini-rate-btn ${t==="reviewing"?"active":""}" data-action="rate-table-row" data-cid="${m.id}" data-word="${f(m.w)}" data-status="reviewing" title="Amber · Good">🟡</button>
                <button type="button" class="mini-rate-btn ${t==="mastered"?"active":""}" data-action="rate-table-row" data-cid="${m.id}" data-word="${f(m.w)}" data-status="mastered" title="Green · Mastered">🟢</button>
              </div>
            </td>
            <td class="cell-kparts td-kparts-cell">${f(m.km||"かな語 (Kana)")}</td>
            <td class="cell-meaning td-meaning-cell">${f(m.m)}</td>
          </tr>
        `}).join("");S=`
      <div class="deck-table-container">
        <table class="deck-compact-table">
          <thead>
            <tr>
              <th class="col-word">漢字 (${c.length}) · <span style="opacity:0.65; font-weight:600;">Swipe ➔ for Meaning</span></th>
              <th class="col-rate">🔴 🟡 🟢</th>
              <th class="col-kparts">漢字のパーツ (Kanji Parts)</th>
              <th class="col-meaning">英語の意味 (Definition)</th>
            </tr>
          </thead>
          <tbody>
            ${y}
          </tbody>
        </table>
      </div>
    `}else{const y=me(u),m=ve(u),t=u.day?`${e.level} · Day ${u.day} Paper (Q${u.qNum})`:`JLPT ${e.level} Core Exam Bank`;let r='<span class="badge badge-not-started">New Card</span>';y==="mastered"?r='<span class="badge badge-pass">🟢 Mastered</span>':y==="struggling"||m?r=`<span class="badge badge-fail">🔴 ${m?"Missed in Paper":"Struggling / Again"}</span>`:y==="reviewing"&&(r='<span class="badge badge-progress">🟡 Reviewing</span>');const d=$e(u.w);S=`
      <div class="anki-card" data-action="flip-anki-card" title="Tap anywhere on card to flip">
        <div>
          <div class="anki-card-top">
            <span style="font-size:0.72rem; font-weight:800; color:var(--ink-muted);">
              ${e.deckCursor%c.length+1}/${c.length} · ${f(t)} · 🟢${i} 🔥${n}
            </span>
            <div style="display:flex; gap:0.35rem; align-items:center;">
              ${r}
            </div>
          </div>

          <div class="anki-word-front">${f(u.w)}</div>

          ${u.ja?`<div class="anki-sentence-front">
                  ${N(u.ja)}
                </div>`:""}
        </div>

        ${e.deckFlipped?`
          <div class="anki-back-reveal">
            <div class="anki-reading-back">【 ${f(u.r)} 】</div>
            <div class="anki-meaning-back">${f(u.m)}</div>
            ${u.km?`<div class="anki-kanji-parts-back">漢字: ${f(u.km)}</div>`:""}
            ${u.en?`<div class="anki-note-back"><b>Context:</b> ${f(u.en)}</div>`:""}
            ${u.note?`<div class="anki-note-back"><b>💡 Note:</b> ${f(u.note)}</div>`:""}
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-top:0.15rem;">
              <a class="btn-jpdb" style="padding:0.32rem 0.7rem; font-size:0.78rem;" href="${d}" target="_blank" rel="noopener noreferrer">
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
          📚 All (${c.length})
        </button>
        <button type="button" class="deck-filter-pill ${e.deckFilter==="weak"?"active":""}" data-action="set-deck-filter" data-filter="weak">
          🔴 Weak (${n})
        </button>
        <button type="button" class="deck-filter-pill ${e.deckFilter==="yellow"?"active":""}" data-action="set-deck-filter" data-filter="yellow">
          🟡 Yellow / Good (${s})
        </button>
        <button type="button" class="deck-filter-pill ${e.deckFilter==="kana"?"active":""}" data-action="set-deck-filter" data-filter="kana">
          あ Kana / Adverbs (${o})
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

      ${S}
    </div>
  `}function Ze(a){if(!a)return 45;const i=a.mondaiId||"";return i==="v-m1"||i==="v-m2"?30:i==="v-m3"||i==="v-m4"||i==="v-m5"?50:i==="g-m1"?40:i==="g-m2"?60:i==="g-m3"?75:i==="r-m4"?150:i==="r-m5"||i==="r-m7"?180:i==="r-m6"?210:i==="l-問題1"||i==="l-問題2"||i==="l-問題3"?90:i==="l-問題4"||i==="l-問題5"?45:60}function xe(a,i){if(!a)return[];const n=i===1?(a.step1||[]).join(" "):i===2?a.step2||"":i===3&&a.step3||"",s=new Set,o=[];for(const c of String(n).matchAll(/「([^」]+)」/g)){const u=c[1].trim();u&&!s.has(u)&&(s.add(u),o.push(u))}return o.sort((c,u)=>u.length-c.length)}function qe(a,i){if(!a||!i||!i.length)return!1;const n=String(a);return i.some(s=>s&&n.includes(s))}function te(a,i,n=N){if(!a)return"";if(!i||!i.length)return n(a);const s=String(a),o=i.filter(u=>u&&s.includes(u));return o.length?s.split(/(<u>[\s\S]*?<\/u>)/g).map(u=>{if(u.startsWith("<u>")&&u.endsWith("</u>"))return n(u);const S=[];for(const t of o){let r=0;for(;(r=u.indexOf(t,r))!==-1;){const d=r+t.length;S.some(b=>r<b.end&&d>b.start)||S.push({start:r,end:d}),r=d}}if(!S.length)return n(u);S.sort((t,r)=>t.start-r.start);let y="",m=0;for(const t of S)t.start>m&&(y+=n(u.slice(m,t.start))),y+=`<mark class="step-spot-mark">${N(u.slice(t.start,t.end))}</mark>`,m=t.end;return m<u.length&&(y+=n(u.slice(m))),y}).join(""):n(a)}function ce(a,i){return`
    <div class="step-spot-banner">
      <span>👁 Showing ${a===1?"Step 1 · Facts in Question":a===2?"Step 2 · Where to Look in Table":"Step 3 · Bottom ※ Notes"}</span>
      <span class="step-spot-banner-btns">
        <button type="button" class="btn-spot-mini" data-action="scroll-to-el" data-target="${f(i)}">⬇ Back to Steps</button>
        <button type="button" class="btn-spot-mini" data-action="clear-step-highlight">✕ Clear</button>
      </span>
    </div>
  `}function He(a,i=null){const n=(a==null?void 0:a.mondaiId)||"";if(a!=null&&a.flyerWalkthrough){const c=a.flyerWalkthrough,u=(c.step1||[]).map(r=>`<li>${f(r)}</li>`).join(""),S=c.patternBanner?`<div class="flyer-pattern-alert">${f(c.patternBanner)}</div>`:'<div class="flyer-pattern-normal">✓ Follows the normal Poster/Flyer pattern: Facts → Eliminate table rows → Apply bottom ※ notes → Final answer.</div>',y=e.activeStepHighlight,m=r=>!!(i&&y&&y.targetKey===i.targetKey&&y.step===r),t=(r,d)=>{if(!i||!d)return"";const b=m(r);return`<button type="button" class="btn-step-show ${b?"active":""}" data-action="show-flyer-step" data-targetkey="${f(i.targetKey)}" data-step="${r}" data-scrollid="${f(d)}" data-returnid="${f(i.returnId)}">${b?"✓ Showing":"👁 Show"}</button>`};return`
      <div class="flyer-walkthrough-box" ${i!=null&&i.returnId?`id="${f(i.returnId)}"`:""}>
        <div class="flyer-wt-header">🟢 TYPE A · Poster / Flyer — How to Solve THIS Question Step-by-Step</div>
        ${S}

        <div class="flyer-wt-step">
          <div class="flyer-wt-step-head-row">
            <div class="flyer-wt-step-head" style="margin:0;">Step 1 — Read the Question First &amp; Pull Out the Facts</div>
            ${t(1,i==null?void 0:i.promptId)}
          </div>
          <div class="flyer-wt-general">General rule: Don’t read the flyer top-to-bottom. Pull out who, when, which plan, and what the question asks.</div>
          <div class="flyer-wt-specific">
            <div class="flyer-wt-spec-tag">👉 For this question:</div>
            <ul class="flyer-wt-facts">${u}</ul>
          </div>
        </div>

        <div class="flyer-wt-step">
          <div class="flyer-wt-step-head-row">
            <div class="flyer-wt-step-head" style="margin:0;">Step 2 — Use the Table (Eliminate Rows OR Lock Base Price)</div>
            ${t(2,i==null?void 0:i.tableId)}
          </div>
          <div class="flyer-wt-general">General rule: Cross out rows that break the person’s facts—or if the plan is named, lock straight onto that row’s base price.</div>
          <div class="flyer-wt-specific">
            <div class="flyer-wt-spec-tag">👉 For this question:</div>
            <div>${f(c.step2)}</div>
          </div>
        </div>

        <div class="flyer-wt-step">
          <div class="flyer-wt-step-head-row">
            <div class="flyer-wt-step-head" style="margin:0;">Step 3 — Read the Bottom ※ / ただし / （…） Notes All the Way to the End</div>
            ${t(3,i==null?void 0:i.notesId)}
          </div>
          <div class="flyer-wt-general">General rule: Always check every ※ note—especially discounts, extra fees, and exceptions hidden inside parentheses （…）!</div>
          <div class="flyer-wt-specific">
            <div class="flyer-wt-spec-tag">👉 For this question:</div>
            <div>${f(c.step3)}</div>
          </div>
        </div>

        <div class="flyer-wt-step flyer-wt-final">
          <div class="flyer-wt-step-head">Step 4 — Final Math / Remaining Choices → Winner</div>
          <div class="flyer-wt-specific" style="border-left-color:#15803d; background:#dcfce7;">
            <div><b>${f(c.step4)}</b></div>
          </div>
        </div>
      </div>
    `}let s="🎯 Step-by-Step Process",o=[];if((a==null?void 0:a.section)==="reading"){const c=re(a);c==="A"?(s="🟢 TYPE A · Poster / Flyer Process",o=["<b>Read the question first</b> and underline the person’s 3–4 facts (age, day, resident?, first time?).","<b>IF choices are plans/courses:</b> cross out table rows that break those facts. <b>IF choices are prices/times:</b> lock onto the 1 matching row for the base price.","<b>ALWAYS read the tiny ※ / ただし notes all the way to the end</b> — especially anything inside parentheses <b>（…）</b> where exceptions hide!"]):c==="B"?(s="🔵 TYPE B · Email / Office Notice Process",o=["<b>Read the 1-line question first</b> (usually “What must you do?” or “When is the new deadline?”).","<b>Skip the polite greeting</b> and ignore <b>通常</b> (“normally”) — that’s the old rule / trap.","<b>Jump straight to</b> <b>しかし / ただし / つきましては / なお / 必ず / 締め切り / 〜てください</b> — the real rule is right there."]):c==="C"?(s="🟣 TYPE C · Underlined Line (＿＿線) Process",o=["<b>Jump straight to the underlined line</b> — don’t read the whole essay first!","<b>IF</b> the underline is <b>これ / それ / その〜</b> → read 1–2 sentences <b>right before</b> it. <b>IF</b> “Why?” (<b>なぜか</b>) → read 2 sentences <b>before &amp; after</b> (spot <b>から / ので / ため</b>).","Match the choice saying that <b>same idea in different words</b>, and cross out real-life advice the writer never mentioned."]):(s="🟠 TYPE D · No Underline / Main Idea Process",o=["<b>Read the VERY LAST PARAGRAPH first</b> (especially the last 1–2 lines: <b>〜と思う / 〜大切だ / 〜ではないだろうか</b>).","<b>Scan for turning words</b> (<b>しかし / でも / ところが / つまり</b>) — ignore <b>確かに / もちろん</b> setup lines (usually traps!).","Match the choice that <b>rephrases</b> the post-pivot line, cross out unmentioned real-life advice, and be suspicious of the longest outlier."])}else n==="v-m1"?(s="🎯 Vocab Section 1 · Reading Kanji Process",o=["<b>Solve 2-kanji words 1 kanji at a time:</b> pick the 1st kanji using an everyday word you know → cross out 2 wrong choices.","<b>Then pick the 2nd kanji</b> to lock the winner (knowing even 1 kanji turns it into a 1-in-2 choice!).","<b>Cross out standalone verb readings</b> (like <b>つく</b> from 着く or <b>でる</b> from 出る) stuck inside a 2-kanji word."]):n==="v-m2"?(s="🎯 Vocab Section 2 · Choosing Kanji Process",o=["<b>For 2-kanji words, check the 1st kanji by meaning</b> → cross out 2 wrong choices immediately.","<b>Check the 2nd kanji by meaning</b> → lock the final answer.","<b>If all 4 kanji look similar:</b> check the <b>left side</b> for a meaning hint (<b>車</b> = transport, <b>言</b> = speech, <b>氵</b> = water)."]):n==="v-m3"?(s="🎯 Vocab Section 3 · Fill-in-the-Blank Process",o=["Don’t translate each word alone — plug each choice into the phrase and <b>say it quietly in your head</b>.","Check what sounds natural with the particle and verb right beside the blank.","Use clue words in the first half of the sentence (cause, mood, or contrast)."]):n==="v-m4"?(s="🎯 Vocab Section 4 · Closest Meaning Process",o=["Read the underlined word in context and think of a <b>simpler everyday Japanese phrase</b> with the same meaning.","<b>Watch shared kanji carefully:</b> don’t auto-pick or auto-cross-out — always check real meaning (trap: 当然→自然; right: 変更→変える).","Plug your pick back into the original sentence to make sure it still means the same thing."]):n==="v-m5"?(s="🎯 Vocab Section 5 · Correct Usage Process",o=["<b>NEVER pick a sentence just because it translates okay into English!</b>","Ask: <i>“Would a Japanese speaker normally use a different, similar cousin word here?”</i>","Cross out the 3 cousin-word traps and pick the 1 sentence where the word sounds 100% natural."]):n==="g-m1"?(s="🎯 Grammar Section 1 · Fill-in-the-Blank Process",o=["<b>Look strictly at the words right before &amp; after the blank FIRST</b> — grammar form rules cut 2 choices immediately half the time.","Spot matching pairs: <b>もし〜たら</b>, <b>いくら〜ても</b>, <b>決して〜ない</b>, <b>せっかく〜のに</b>, <b>まるで〜ようだ</b>.","Read the full sentence to choose between the remaining 2 options by meaning."]):n==="g-m2"?(s="🎯 Grammar Section 2 · Star ★ Put in Order Process",o=["<b>Never try all 24 orders!</b> Lock <b>Slot 4 (last blank)</b> first using the words right after it.","Lock <b>Slot 1 (first blank)</b> next using the words right before it.","Snap the middle 2 pieces together and bubble whichever piece sits on <b>★</b>."]):n==="g-m3"?(s="🎯 Grammar Section 3 · Short Text Blanks Process",o=["Read <b>1 sentence before and 1 sentence after</b> the blank — don’t re-read the whole essay.","Check if it tests <b>この/その</b> (last sentence), a linking word (<b>しかし</b> vs <b>つまり</b>), or the writer’s viewpoint (<b>〜てきた</b> vs hearsay <b>そうです</b>)."]):n==="l-問題1"?(s="🎯 Listening Section 1 · What To Do First Process",o=["<b>Expect the 1st suggested action to be WRONG (85%)</b> — it’s usually already done or moved to later.","Lock onto time-order words: <b>まず</b>, <b>先に</b>, <b>AてからB</b> (answer = A), <b>Bの前にA</b> (answer = A).","Don’t blindly pick the last thing spoken — they often discuss later tasks at the end."]):n==="l-問題2"?(s="🎯 Listening Section 2 · Main Reason Process",o=["Skim the 4 printed choices during the pause to see how they differ.","Ignore early bait words that match a choice word-for-word.","Wait for the reversal (<b>いえ / 実は / でも / 一番は</b>) and match the <b>rephrased</b> reason."]):n==="l-問題3"?(s="🎯 Listening Section 3 · Main Idea (Blank Page) Process",o=["Don’t try to write down middle details.","Jot 2–3 quick words for the <b>Opening Topic</b> (1st sentence) and the <b>Closing Conclusion</b> (<b>つまり / 〜と思います</b>)."]):n==="l-問題4"?(s="🎯 Listening Section 4 · Picture (ONLY 3 Choices!)",o=["Find the <b>arrow (→)</b> in the picture (that person is speaking).","Ask: <b>Who physically does the action?</b> Speaker → <b>〜ましょうか / 〜てもいいですか</b>. Listener → <b>〜てくれませんか / 〜てもらえますか</b>.","<b>ONLY 3 choices (1, 2, 3) — NO choice 4!</b>"]):n==="l-問題5"?(s="🎯 Listening Section 5 · Quick Reply (ONLY 3 Choices!)",o=["<b>ONLY 3 choices (1, 2, 3) — NO choice 4!</b> Audio jumps right to the next question after choice 3.","<b>Kill repeated-word traps (86% wrong!):</b> cross out any reply that awkwardly repeats a key word from the prompt.","Trust your spoken ear — polite trailing refusals (<b>〜んですが… / 〜けど…</b>) and natural replies win."]):o=["Use the <b>✕</b> button to cross out wrong choices first.","If completely stuck inside the same section, avoid repeating your previous answer."];return`
    <div class="strategy-tip-banner">
      <div class="strategy-tip-title">${s}</div>
      <ol class="strategy-step-list">
        ${o.map(c=>`<li>${c}</li>`).join("")}
      </ol>
    </div>
  `}function Oe(){const a=X(),i=[];for(const n of a){const s={};for(const o of n.questions)o.passageGroupId&&(o.passageText||o.passageTable)&&(s[o.passageGroupId]={passageTitle:o.passageTitle||null,passageStyle:o.passageStyle||"essay",passageText:o.passageText||null,passageTable:o.passageTable||null,passageNotes:o.passageNotes||null});for(const o of n.questions){const c=o.passageGroupId?s[o.passageGroupId]:null;i.push({...o,uid:`${e.level}-p${n.day}-q${o.qNum}`,paperDay:n.day,paperLabel:n.labelEn,passageTitle:o.passageTitle||(c==null?void 0:c.passageTitle)||null,passageStyle:o.passageStyle||(c==null?void 0:c.passageStyle)||"essay",passageText:o.passageText||(c==null?void 0:c.passageText)||null,passageTable:o.passageTable||(c==null?void 0:c.passageTable)||null,passageNotes:o.passageNotes||(c==null?void 0:c.passageNotes)||null})}}return i}function Ge(a){return e.store.qDeck||(e.store.qDeck={}),e.store.qDeck[a]||null}function et(a,i){e.store.qDeck||(e.store.qDeck={});const n=e.store.qDeck[a]||{reps:0};e.store.qDeck[a]={result:i?"right":"wrong",reps:(n.reps||0)+1},H()}function be(){e.qDeckTimerInterval&&(clearInterval(e.qDeckTimerInterval),e.qDeckTimerInterval=null)}function Le(){const a=document.getElementById("qdeck-timer-val"),i=document.getElementById("qdeck-timer-box"),n=document.getElementById("qdeck-timer-fill"),s=e.qDeckRemaining,o=Math.max(1,e.qDeckTotalSec),c=Math.max(0,Math.min(100,s/o*100));a&&(a.textContent=ie(s)),i&&(i.classList.toggle("urgent",s<=10),i.classList.toggle("paused",!Se())),n&&(n.style.width=`${c.toFixed(1)}%`,n.classList.toggle("warn",c<=40&&c>18),n.classList.toggle("danger",c<=18))}function We(a=!1){be();const i=e.qDeckQueue;if(!i.length)return;const n=i[e.qDeckCursor%i.length];if(e.qDeckRevealed)return;e.qDeckRevealed=!0,e.qDeckTimedOut=a;const s=e.qDeckSelected===n.answer;e.qDeckSessionTotal++,s&&e.qDeckSessionRight++,et(n.uid,s),k()}function he(){be(),ee();const a=e.qDeckQueue;if(e.qDeckSelected=null,e.qDeckRevealed=!1,e.qDeckTimedOut=!1,e.qDeckStarSlots=[null,null,null,null],e.qDeckShowScript=!1,e.qDeckShowPivot=!1,e.qDeckEliminated={},e.activeStepHighlight=null,!a.length){e.qDeckTotalSec=45,e.qDeckRemaining=45;return}const i=a[e.qDeckCursor%a.length],n=Ze(i);e.qDeckTotalSec=n,e.qDeckRemaining=n,e.qDeckTimerInterval=setInterval(()=>{if(e.activeTab!=="qdeck"||e.qDeckRevealed){be();return}if(!Se()){Le();return}e.qDeckRemaining>0&&(e.qDeckRemaining--,Le(),e.qDeckRemaining<=0&&We(!0))},1e3)}const tt={A:{label:"TYPE A · Poster / Flyer",short:"TYPE A · Poster/Flyer",cls:"type-a"},B:{label:"TYPE B · Email / Notice",short:"TYPE B · Email/Notice",cls:"type-b"},C:{label:"TYPE C · Underlined Line",short:"TYPE C · Underlined",cls:"type-c"},D:{label:"TYPE D · No Underline",short:"TYPE D · No Underline",cls:"type-d"}};function re(a){if(!a||a.section!=="reading")return null;const i=a.passageStyle||"essay",n=!!a.passageTable,s=a.passageText||"",o=a.prompt||"",c=i==="email"||i==="notice"||i==="memo"||/各位|お知らせ|締め切り|拝啓|お疲れ様/.test(s.slice(0,60));return a.mondaiId==="r-m7"||n?"A":c&&!/＿＿線|下線/.test(o)?"B":/＿＿線|下線|<u>/.test(o)?"C":"D"}function pe(a=!0){let n=Oe().filter(s=>{if(e.qDeckFilter==="reading")return s.section==="reading";if(e.qDeckFilter==="reading-a")return re(s)==="A";if(e.qDeckFilter==="reading-b")return re(s)==="B";if(e.qDeckFilter==="reading-c")return re(s)==="C";if(e.qDeckFilter==="reading-d")return re(s)==="D";if(e.qDeckFilter==="grammar")return s.section==="grammar";if(e.qDeckFilter==="vocab")return s.section==="vocab";if(e.qDeckFilter==="listening")return s.section==="listening";if(e.qDeckFilter==="missed"){const o=Ge(s.uid);return o&&o.result==="wrong"}return!0});if(a){n=[...n];for(let s=n.length-1;s>0;s--){const o=Math.floor(Math.random()*(s+1));[n[s],n[o]]=[n[o],n[s]]}}e.qDeckQueue=n,e.qDeckCursor=0,e.activeTab==="qdeck"&&he()}function at(){const a=X();if(e.loadingExams||!a.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Timed Question Deck...</b></div>`;const i=Oe();let n=0,s=0;const o={A:0,B:0,C:0,D:0};let c=0,u=0,S=0;for(const w of i){if(w.section==="reading"){s++;const Q=re(w);Q&&o[Q]++}else w.section==="grammar"?c++:w.section==="vocab"?u++:w.section==="listening"&&S++;const P=Ge(w.uid);P&&P.result==="wrong"&&n++}const y=e.qDeckFilter==="reading"||e.qDeckFilter.startsWith("reading-"),m=e.qDeckQueue,t=m.length>0?m[e.qDeckCursor%m.length]:null,r=e.qDeckSessionTotal>0?Math.round(e.qDeckSessionRight/e.qDeckSessionTotal*100):null,d=y?`
      <div class="reading-subfilter-bar">
        <button type="button" class="rtype-pill ${e.qDeckFilter==="reading"?"active":""}" data-action="set-qdeck-filter" data-filter="reading">
          All Reading (${s})
        </button>
        <button type="button" class="rtype-pill type-a ${e.qDeckFilter==="reading-a"?"active":""}" data-action="set-qdeck-filter" data-filter="reading-a">
          TYPE A · Poster/Flyer (${o.A})
        </button>
        <button type="button" class="rtype-pill type-b ${e.qDeckFilter==="reading-b"?"active":""}" data-action="set-qdeck-filter" data-filter="reading-b">
          TYPE B · Email/Notice (${o.B})
        </button>
        <button type="button" class="rtype-pill type-c ${e.qDeckFilter==="reading-c"?"active":""}" data-action="set-qdeck-filter" data-filter="reading-c">
          TYPE C · Underlined (${o.C})
        </button>
        <button type="button" class="rtype-pill type-d ${e.qDeckFilter==="reading-d"?"active":""}" data-action="set-qdeck-filter" data-filter="reading-d">
          TYPE D · No Underline (${o.D})
        </button>
      </div>
    `:"",b=`
    <div class="deck-filter-bar">
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="all"?"active":""}" data-action="set-qdeck-filter" data-filter="all">
        🎲 Mix All (${i.length})
      </button>
      <button type="button" class="deck-filter-pill ${y?"active":""}" data-action="set-qdeck-filter" data-filter="reading">
        📖 Reading (${s})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="grammar"?"active":""}" data-action="set-qdeck-filter" data-filter="grammar">
        📝 Grammar (${c})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="vocab"?"active":""}" data-action="set-qdeck-filter" data-filter="vocab">
        漢字 Vocab (${u})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="listening"?"active":""}" data-action="set-qdeck-filter" data-filter="listening">
        🎧 Listening (${S})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="missed"?"active":""}" data-action="set-qdeck-filter" data-filter="missed">
        🔴 Missed (${n})
      </button>
      <button type="button" class="deck-filter-pill" data-action="shuffle-qdeck">
        🔀 Shuffle
      </button>
    </div>
    ${d}
  `;if(!t)return`
      <div class="qdeck-wrap">
        ${b}
        <div class="hero-banner" style="text-align:center; padding:1.75rem 1.2rem;">
          <h2 style="margin:0 0 0.5rem;">🎉 No missed questions in this filter yet!</h2>
          <p style="font-size:0.88rem; color:var(--ink-muted); margin:0 0 1rem;">
            Pick <b>Mix All</b> or any section filter above to start timed question-by-question practice.
          </p>
          <button class="btn-primary" data-action="set-qdeck-filter" data-filter="all">Start Mix All (${i.length} Qs)</button>
        </div>
      </div>
    `;const D=e.qDeckRevealed,g=e.qDeckSelected,v=Math.max(0,Math.min(100,e.qDeckRemaining/Math.max(1,e.qDeckTotalSec)*100)),T=v<=18?"danger":v<=40?"warn":"",M=/(しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※)/g,z=/(つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)/g,l=/(確かに|たしかに|もちろん|通常|しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※|つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)/g;function h(w){return w?String(w).split(/(<u>[\s\S]*?<\/u>)/g).map(Q=>Q.startsWith("<u>")&&Q.endsWith("</u>")?N(Q):Q.split(l).filter(Boolean).map(x=>/^(確かに|たしかに|もちろん|通常)$/.test(x)?`<mark class="pivot-trap">${N(x)}</mark>`:/^(しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※)$/.test(x)?`<mark class="pivot-turn">${N(x)}</mark>`:/^(つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)$/.test(x)?`<mark class="pivot-ans-word">${N(x)}</mark>`:N(x)).join("")).join(""):""}function C(w){return w?(M.lastIndex=0,z.lastIndex=0,M.test(w)||z.test(w)):!1}function A(w,P,Q=!1){if(!w)return"";if(!P)return N(w);const x=String(w).match(/[^。！？\n]+[。！？]?|\n+/g)||[String(w)],F=(()=>{for(let E=x.length-1;E>=0;E--)if(x[E].trim())return E;return-1})();return x.map((E,O)=>{if(!E.trim())return E.replace(/\n/g,"<br/>");M.lastIndex=0;const G=M.exec(E);if(G){const Y=E.slice(0,G.index),_=G[0],ge=E.slice(G.index+_.length),ae=(Y.match(/<u>/g)||[]).length,de=(Y.match(/<\/u>/g)||[]).length;return ae===de?`${h(Y)}<mark class="pivot-turn">${N(_)}</mark><span class="pivot-answer-zone">${h(ge)}</span>`:`<span class="pivot-answer-zone">${h(E)}</span>`}return z.lastIndex=0,z.test(E)?`<span class="pivot-answer-zone">${h(E)}</span>`:Q&&O===F?`<span class="pivot-answer-zone">${h(E)}</span>`:h(E)}).join("")}const L=e.activeStepHighlight,K=L&&L.targetKey===t.uid&&t.flyerWalkthrough?L.step:null,j=K?xe(t.flyerWalkthrough,K):[],V=K===1,J=K===2,Z=K===3;let B="";if(t.passageText||t.passageTable){const w=t.section==="reading"&&e.qDeckShowPivot,P=`${t.passageText||""}
${t.passageNotes||""}`,Q=w&&!C(P),x=t.section==="reading"?re(t):null,F=x?tt[x]:null,E=t.section==="reading"?`
      <div class="pivot-toolbar">
        <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
          ${F?`<span class="rtype-card-badge ${F.cls}">${F.label}</span>`:""}
          <button type="button" class="btn-pivot-hint ${w?"active":""}" data-action="qdeck-toggle-pivot">
            🔍 ${w?"Hide Pivot Hint":"Pivot Hint"}
          </button>
        </div>
        ${w?`<span class="pivot-legend">
                <span class="pl-chip pl-trap">Setup</span>
                <span class="pl-chip pl-turn">Pivot / ※</span>
                <span class="pl-chip pl-ans">Answer Zone</span>
              </span>`:""}
      </div>
    `:"",O=t.passageTitle?`<div class="passage-title-bar">${N(t.passageTitle)}</div>`:"",G=(t.passageText||"").split(/\n\n+/).filter(Boolean),Y=G.map((ae,de)=>{const se=de===G.length-1&&!t.passageNotes;return`<p class="passage-paragraph">${J?te(ae,j,Ee=>A(Ee,w,Q&&se)):A(ae,w,Q&&se)}</p>`}).join("");let _="";if(t.passageTable){const ae=t.passageTable.headers.map(se=>`<th class="${J&&qe(se,j)?"step-spot-cell":""}">${J?te(se,j):N(se)}</th>`).join(""),de=t.passageTable.rows.map(se=>`<tr>${se.map(ue=>`<td class="${J&&qe(ue,j)?"step-spot-cell":""}">${J?te(ue,j):N(ue)}</td>`).join("")}</tr>`).join("");_=`
        ${J?ce(2,"qdeck-flyer-wt"):""}
        <div id="qdeck-table-wrap" class="info-table-wrap ${J?"step-spot-focus":""}">
          <table class="info-table"><thead><tr>${ae}</tr></thead><tbody>${de}</tbody></table>
        </div>
      `}const ge=t.passageNotes?`${Z?ce(3,"qdeck-flyer-wt"):""}<div id="qdeck-notes-box" class="passage-notes ${Z?"step-spot-focus":""}">${Z?te(t.passageNotes,j,ae=>A(ae,w,Q)):A(t.passageNotes,w,Q)}</div>`:"";B=`
      ${E}
      <div class="reading-passage-box style-${t.passageStyle||"essay"}" style="margin-top:0.35rem;">
        ${O}
        ${Y}
        ${_}
        ${ge}
      </div>
    `}let p="";if(t.section==="listening"){const w=e.playingQuestion===t.uid,P=D||e.qDeckShowScript,Q=t.audioFile||`./audio/d${t.paperDay}-q${t.qNum}.mp3`,x=(t.dialogue||[]).map(F=>`
        <div class="dialogue-line">
          <span class="speaker-tag">${F.speaker==="M"?"男 (Male)":"女 (Female)"}</span>
          ${N(F.text)}
        </div>
      `).join("");p=`
      <div class="listening-box" style="margin-top:0.35rem;">
        <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
          🎧 <b>状況：</b>${N(t.listeningIntro)}
        </div>
        <div class="listening-controls">
          <button class="btn-audio ${w?"playing":""}" data-action="qdeck-play-audio">
            ${w?"⏹ 音声を停止 (Stop)":"▶ 音声を再生 (Play MP3)"}
          </button>
          <audio controls preload="none" src="${f(Q)}" style="height:32px; max-width:230px;"></audio>
          <button class="btn-secondary" data-action="qdeck-toggle-script">
            ${P?"隠す (Hide Text)":"📖 スクリプト (Script)"}
          </button>
        </div>
        ${P?`<div class="dialogue-transcript">${x}</div>`:""}
      </div>
    `}let q="";if(t.type==="star"){const w=e.qDeckStarSlots||[null,null,null,null],P=[0,1,2,3].map(x=>{const F=x+1===t.starPosition,E=w[x],O=E!=null?`${E+1}. ${t.options[E]}`:F?"★":`Slot ${x+1}`;return`<span class="star-slot ${F?"is-star":""}" data-action="qdeck-clear-star" data-slot="${x}">${f(O)}</span>`}).join(""),Q=t.options.map((x,F)=>`<button class="btn-secondary" style="padding:0.2rem 0.5rem; font-size:0.78rem;" data-action="qdeck-add-star" data-optidx="${F}">+${F+1}: ${f(x)}</button>`).join(" ");q=`
      <div class="star-builder-box">
        <div style="font-size:0.74rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.28rem;">
          ★ Scramble Helper (Lock Right/Left boundary first; Slot ${t.starPosition} is ★):
        </div>
        <div class="star-slots-row">
          <span>${N(t.prefix)}</span>
          ${P}
          <span>${N(t.suffix)}</span>
        </div>
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
          ${Q}
          <button class="btn-secondary" style="padding:0.2rem 0.5rem; font-size:0.72rem;" data-action="qdeck-reset-star">Clear</button>
        </div>
      </div>
    `}const $=t.options.every(w=>w.length<=16)?"compact-grid":"",R=t.options.map((w,P)=>{var O;const Q=g===P,x=!D&&!!((O=e.qDeckEliminated)!=null&&O[P]);let F=Q?"selected":x?"eliminated":"";D&&(P===t.answer?F="graded-correct":Q&&P!==t.answer&&(F="graded-wrong"));const E=t.mondaiId==="v-m1"?f(w):N(w);return`
        <div class="option-row ${F}">
          <button type="button" class="option-bubble" data-action="qdeck-select-option" data-optidx="${P}">
            ${P+1}
          </button>
          <div class="option-text">${E}</div>
          ${D?P===t.answer?'<span class="badge badge-pass">✓ 正解</span>':Q?'<span class="badge badge-fail">✗ 選択</span>':"":`<div class="option-actions">
                  <button
                    type="button"
                    class="option-elim-btn ${x?"active":""}"
                    data-action="qdeck-toggle-elim"
                    data-optidx="${P}"
                    title="${x?"Restore choice":"Cross out / eliminate choice"}"
                    aria-label="${x?"Restore choice":"Eliminate choice"} ${P+1}"
                  >${x?"↺":"✕"}</button>
                  <button type="button" class="option-select-Action" data-action="qdeck-select-option" data-optidx="${P}">
                    ${Q?"✓ Picked":"Pick"}
                  </button>
                </div>`}
        </div>
      `}).join("");let I="";if(D){const w=g===t.answer,P=t.optionReasons||[],Q=t.options.map((F,E)=>{const O=E===t.answer,G=g===E&&!O,Y=O?"elim-correct":G?"elim-user-wrong":"",_=G?' <span class="badge badge-fail" style="margin-left:0.3rem;">✗ Your Pick</span>':O&&g===E?' <span class="badge badge-pass" style="margin-left:0.3rem;">✓ Your Pick</span>':"";return`
          <div class="elimination-item ${Y}">
            <div><b>Choice ${E+1}: 「${f(F.replace(/<\/?u>/g,""))}」</b>${_}</div>
            <div style="margin-top:0.15rem; color:#27272a;">${f(P[E]||(O?"✓ Correct answer.":"✗ Distractor."))}</div>
          </div>
        `}).join(""),x=e.qDeckTimedOut?w?`⏱ Time's Up — ✓ Your pick (${g+1}) was CORRECT!`:`⏱ Time's Up! Correct Answer: Choice ${t.answer+1}`:w?`✓ Correct! (正解：選択肢 ${t.answer+1})`:g!=null?`✗ Incorrect (You picked ${g+1} · Correct Answer: Choice ${t.answer+1})`:`👁 Answer Revealed — Correct Answer: Choice ${t.answer+1}`;I=`
      <div class="explanation-box ${w?"is-correct":"is-wrong"}" style="margin-top:0.85rem;">
        <div style="font-size:0.94rem; margin-bottom:0.35rem;"><b>${x}</b></div>
        <div>${f(t.explanation)}</div>
        ${He(t,{targetKey:t.uid,returnId:"qdeck-flyer-wt",promptId:"qdeck-prompt-row",tableId:"qdeck-table-wrap",notesId:"qdeck-notes-box"})}
        <div class="elimination-list">
          <div class="elimination-title">🔍 Why Choices 1–${t.options.length} Are Right or Wrong:</div>
          ${Q}
        </div>
        <details class="cheatsheet-details">
          <summary>⚡ Simple Rules ONLY When You Truly Have to Guess (Tap to View)</summary>
          <ol style="margin:0.4rem 0 0; padding-left:1.25rem; font-size:0.79rem; line-height:1.45;">
            <li><b>Always trust your Japanese instinct first!</b> Never override a real hunch with guessing numbers.</li>
            <li><b>Don’t repeat inside the same section:</b> The same answer number rarely appears twice in a row (only ~13%). If torn between two choices, pick the one different from your previous answer.</li>
            <li><b>Quick Defaults:</b> Written (Vocab/Grammar/Reading) → <b>3</b> (or <b>2</b> if previous was 3). Listening Sections 1–3 (4 choices) → <b>2 or 3</b>. Listening Sections 4–5 (<b>ONLY 3 choices, NO 4!</b>) → <b>2</b> (or <b>1</b> if previous was 2).</li>
          </ol>
        </details>
      </div>
    `}return`
    <div class="qdeck-wrap">
      ${b}

      <div class="qdeck-topbar">
        <div class="qdeck-top-meta">
          <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
            <span class="badge badge-not-started">#${e.qDeckCursor%m.length+1} / ${m.length}</span>
            <span style="font-size:0.78rem; font-weight:800; color:var(--ink);">
              ${e.level} Paper #${t.paperDay} · Q${t.qNum} (${f(t.mondaiId.toUpperCase())})
            </span>
            ${r!==null?`<span class="badge ${r>=63?"badge-pass":"badge-progress"}">Session: ${e.qDeckSessionRight}/${e.qDeckSessionTotal} (${r}%)</span>`:""}
          </div>
          <div id="qdeck-timer-box" class="timer-box ${e.qDeckRemaining<=10?"urgent":""}" title="Target exam pace for this question (auto-pauses if you open jpdb.io)">
            <span>⏱</span>
            <span id="qdeck-timer-val">${ie(e.qDeckRemaining)}</span>
            <span style="font-size:0.72rem; opacity:0.75; font-weight:600;">/ ${ie(e.qDeckTotalSec)}</span>
          </div>
        </div>
        <div class="qdeck-timer-track">
          <div id="qdeck-timer-fill" class="qdeck-timer-fill ${T}" style="width:${v.toFixed(1)}%;"></div>
        </div>
      </div>

      <div class="qdeck-card">
        <div class="mondai-header" style="margin:0 0 0.7rem; font-size:0.84rem; padding:0.45rem 0.65rem;">
          ${N(t.mondaiTitle)}
        </div>

        ${B}
        ${p}

        ${V?ce(1,"qdeck-flyer-wt"):""}
        <div id="qdeck-prompt-row" class="question-prompt-row ${V?"step-spot-focus":""}" style="margin-top:0.5rem;">
          <span class="q-number-box">Q</span>
          <div class="q-prompt-text">${V?te(t.prompt,j):N(t.prompt)}</div>
        </div>

        ${q}

        <div class="options-list ${$}">
          ${R}
        </div>

        ${I}
      </div>

      ${D?`
        <div class="qdeck-dock revealed-mode">
          <button type="button" class="btn-qdeck-big btn-qdeck-secondary" data-action="qdeck-prev">
            ⬅ Back
          </button>
          <button type="button" class="btn-qdeck-big btn-qdeck-next" data-action="qdeck-next">
            Next Question ➡
          </button>
        </div>
      `:`
        <div class="qdeck-dock">
          <button type="button" class="btn-qdeck-big btn-qdeck-secondary" data-action="qdeck-next">
            Skip ➡
          </button>
          <button type="button" class="btn-qdeck-big btn-qdeck-finish" data-action="qdeck-finish">
            ${g!=null?`✓ Finish & Check (Choice ${g+1})`:"👁 Finish & Reveal Answer"}
          </button>
        </div>
      `}
    </div>
  `}function st(){if(!e.showBackupModal)return"";const a=btoa(unescape(encodeURIComponent(JSON.stringify(e.store))));return`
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
        <textarea id="backup-code-box" rows="3" style="width:100%; font-family:monospace; font-size:0.76rem; padding:0.45rem; border-radius:4px;">${f(a)}</textarea>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-jpdb" data-action="copy-backup">📋 Copy Backup Code</button>
          <button class="btn-jpdb secondary" data-action="restore-backup">📥 Restore from Code in Box</button>
        </div>
      </div>
    </div>
  `}function k(){const a=document.getElementById("app");if(!a)return;let i="";e.activeTab==="exam"&&e.currentExamDay?i=_e():e.activeTab==="qdeck"?i=at():e.activeTab==="deck"?i=Xe():e.activeTab==="progress"?i=Ue():i=Ve(),a.innerHTML=`
    <header class="app-header">
      <div class="header-inner">
        <div class="brand-group">
          <div class="level-switcher" role="group" aria-label="Select JLPT Level">
            <button type="button" class="level-btn ${e.level==="N3"?"active":""}" data-action="switch-level" data-level="N3">N3</button>
            <button type="button" class="level-btn ${e.level==="N4"?"active":""}" data-action="switch-level" data-level="N4">N4</button>
          </div>
          <div style="cursor:pointer;" data-action="switch-tab" data-tab="qdeck">
            <div class="brand-title">JLPT ${e.level} · ${e.level==="N3"?"Exam & Q-Deck":"30-Min Daily Exam"}</div>
            <div class="brand-sub">Target: Sun 6 Dec 2026 · Tap any word for jpdb.io</div>
          </div>
        </div>
        <nav class="nav-tabs">
          <button class="nav-tab ${e.activeTab==="qdeck"?"active":""}" data-action="switch-tab" data-tab="qdeck">
            🎯 Q-Deck
          </button>
          <button class="nav-tab ${e.activeTab==="daily"||e.activeTab==="exam"?"active":""}" data-action="switch-tab" data-tab="daily">
            📅 Papers
          </button>
          <button class="nav-tab ${e.activeTab==="deck"?"active":""}" data-action="switch-tab" data-tab="deck">
            🃏 Words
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

    ${st()}
  `}document.addEventListener("click",a=>{var o,c,u,S,y,m;if(a.target.closest(".jp-word, a.btn-jpdb")){a.stopPropagation();return}const n=a.target.closest("[data-action]");if(!n)return;const s=n.getAttribute("data-action");if(s==="switch-level"){const t=(n.getAttribute("data-level")||"N3").toUpperCase();if(t===e.level)return;le(),be(),ee(),e.level=t;try{localStorage.setItem(De,t);const r=new URL(window.location.href);r.searchParams.set("level",t.toLowerCase()),window.history.replaceState({},"",r.toString())}catch{}e.store=Ae(t),e.currentExamDay=null,e.deckQueue=[],e.qDeckQueue=[],e.activeTab==="exam"&&(e.activeTab="daily"),je(t),e.activeTab==="deck"&&Ce(t),e.activeTab==="qdeck"&&e.examsByLevel[t]&&(pe(!0),k());return}if(s==="share-level-link"){const t=e.level==="N3"?"n4":"n3",r=`${window.location.origin}${window.location.pathname}?level=${t}`;(o=navigator.clipboard)==null||o.writeText(r),alert(`Copied direct ${t.toUpperCase()} link to clipboard:
${r}

Send this to your friend—it will open directly on the ${t.toUpperCase()} exam papers with his own independent progress!`);return}if(s==="switch-tab"){const t=n.getAttribute("data-tab");le(),be(),ee(),e.activeWordPopup=null,e.activeTab=t,t==="deck"?Ce(e.level):t==="qdeck"&&(e.qDeckQueue.length?e.qDeckRevealed||he():pe(!0)),window.scrollTo({top:0,behavior:"smooth"}),k();return}if(s==="set-qdeck-filter"){e.qDeckFilter=n.getAttribute("data-filter")||"all",pe(!0),window.scrollTo({top:0,behavior:"smooth"}),k();return}if(s==="shuffle-qdeck"){pe(!0),window.scrollTo({top:0,behavior:"smooth"}),k();return}if(s==="qdeck-select-option"){if(e.qDeckRevealed)return;const t=Number(n.getAttribute("data-optidx"));e.qDeckSelected===t?e.qDeckSelected=null:(e.qDeckSelected=t,(c=e.qDeckEliminated)!=null&&c[t]&&delete e.qDeckEliminated[t]),k();return}if(s==="qdeck-toggle-elim"){if(e.qDeckRevealed)return;const t=Number(n.getAttribute("data-optidx"));e.qDeckEliminated||(e.qDeckEliminated={}),e.qDeckEliminated[t]?delete e.qDeckEliminated[t]:(e.qDeckEliminated[t]=!0,e.qDeckSelected===t&&(e.qDeckSelected=null)),k();return}if(s==="qdeck-finish"){We(!1);return}if(s==="qdeck-next"){const t=e.qDeckQueue;if(!t.length)return;e.qDeckCursor=(e.qDeckCursor+1)%t.length,he(),window.scrollTo({top:0,behavior:"smooth"}),k();return}if(s==="qdeck-prev"){const t=e.qDeckQueue;if(!t.length)return;e.qDeckCursor=(e.qDeckCursor-1+t.length)%t.length,he(),window.scrollTo({top:0,behavior:"smooth"}),k();return}if(s==="qdeck-add-star"){if(e.qDeckRevealed)return;const t=Number(n.getAttribute("data-optidx")),r=[...e.qDeckStarSlots||[null,null,null,null]],d=r.findIndex(b=>b==null);if(d!==-1&&!r.includes(t)){r[d]=t,e.qDeckStarSlots=r;const b=e.qDeckQueue[e.qDeckCursor%Math.max(1,e.qDeckQueue.length)];b&&r[b.starPosition-1]!==null&&(e.qDeckSelected=r[b.starPosition-1]),k()}return}if(s==="qdeck-clear-star"){if(e.qDeckRevealed)return;const t=Number(n.getAttribute("data-slot"));e.qDeckStarSlots&&(e.qDeckStarSlots[t]=null),k();return}if(s==="qdeck-reset-star"){if(e.qDeckRevealed)return;e.qDeckStarSlots=[null,null,null,null],k();return}if(s==="qdeck-toggle-script"){e.qDeckShowScript=!e.qDeckShowScript,k();return}if(s==="qdeck-toggle-pivot"){e.qDeckShowPivot=!e.qDeckShowPivot,k();return}if(s==="show-flyer-step"){const t=n.getAttribute("data-targetkey"),r=Number(n.getAttribute("data-step")),d=n.getAttribute("data-scrollid"),b=n.getAttribute("data-returnid"),D=e.activeStepHighlight;if(D&&D.targetKey===t&&D.step===r){e.activeStepHighlight=null,k();return}e.activeStepHighlight={targetKey:t,step:r,returnId:b},k(),d&&setTimeout(()=>{const g=document.getElementById(d);g&&g.scrollIntoView({behavior:"smooth",block:"center"})},30);return}if(s==="clear-step-highlight"){e.activeStepHighlight=null,k();return}if(s==="scroll-to-el"){const t=n.getAttribute("data-target");if(t){const r=document.getElementById(t);r&&r.scrollIntoView({behavior:"smooth",block:"start"})}return}if(s==="qdeck-play-audio"){const t=e.qDeckQueue,r=t.length?t[e.qDeckCursor%t.length]:null;if(!r)return;if(e.playingQuestion===r.uid){ee(),k();return}ee(),e.playingQuestion=r.uid,k(),Fe().then(()=>{if(e.playingQuestion!==r.uid)return;const d=r.audioFile||`./audio/d${r.paperDay}-q${r.qNum}.mp3`,b=new Audio(d);U=b,b.onended=()=>{e.playingQuestion===r.uid&&(e.playingQuestion=null,U=null,k())},b.onerror=()=>{e.playingQuestion=null,U=null,e.qDeckShowScript=!0,k()},b.play().catch(()=>{e.playingQuestion=null,U=null,e.qDeckShowScript=!0,k()})});return}if(s==="toggle-deck-view-mode"){const t=(u=e.deckQueue[e.deckCursor%Math.max(1,e.deckQueue.length)])==null?void 0:u.w;if(e.deckViewMode=e.deckViewMode==="card"?"table":"card",oe(!1),t&&e.deckQueue.length){const r=e.deckQueue.findIndex(d=>d.w===t);r!==-1&&(e.deckCursor=r)}k();return}if(s==="toggle-hide-katakana"){e.deckHideKatakana=!e.deckHideKatakana,oe(!1),k();return}if(s==="toggle-mask-reading"){e.tableMaskReading=!e.tableMaskReading,k();return}if(s==="toggle-mask-meaning"){e.tableMaskMeaning=!e.tableMaskMeaning,k();return}if(s==="reveal-masked-cell"){n.classList.toggle("revealed");return}if(s==="rate-table-row"){const t=n.getAttribute("data-cid"),r=n.getAttribute("data-word"),d=n.getAttribute("data-status");if(t&&d){const b={id:t,w:r||t},g=me(b)===d?"new":d;fe(b,g);const v=document.getElementById(`tbl-row-${t}`);v&&(v.classList.remove("row-struggling","row-reviewing","row-mastered"),g==="struggling"?v.classList.add("row-struggling"):g==="reviewing"?v.classList.add("row-reviewing"):g==="mastered"&&v.classList.add("row-mastered"),v.querySelectorAll(".mini-rate-btn").forEach(T=>{T.classList.toggle("active",T.getAttribute("data-status")===g)}))}return}if(s==="flip-anki-card"){if(!e.deckFlipped)e.deckFlipped=!0;else{const t=e.deckQueue;t.length>0&&(e.deckCursor=(e.deckCursor+1)%t.length,e.deckSessionReviewed++),e.deckFlipped=!1}k();return}if(s==="rate-anki-card"){const t=n.getAttribute("data-rating"),r=e.deckQueue;if(!r.length)return;const d=e.deckCursor%r.length,b=r[d];if(e.deckSessionReviewed++,t==="again"){fe(b,"struggling"),r.splice(d,1);const D=Math.min(r.length,d+5);r.splice(D,0,b),r.length>0&&(e.deckCursor=d%r.length)}else t==="good"?(fe(b,"reviewing"),e.deckCursor=(d+1)%r.length):t==="easy"&&(fe(b,"mastered"),e.deckHideMastered&&e.deckFilter!=="weak"?(r.splice(d,1),r.length>0&&(e.deckCursor=d%r.length)):e.deckCursor=(d+1)%r.length);e.deckFlipped=!1,k();return}if(s==="set-deck-filter"){e.deckFilter=n.getAttribute("data-filter")||"all",oe(!1),k();return}if(s==="toggle-hide-mastered"){e.deckHideMastered=!e.deckHideMastered,oe(!1),k();return}if(s==="shuffle-deck"){oe(!0),k();return}if(s==="prev-anki-card"){const t=e.deckQueue;if(!t.length)return;e.deckCursor=(e.deckCursor-1+t.length)%t.length,e.deckFlipped=!1,k();return}if(s==="next-anki-card"){const t=e.deckQueue;if(!t.length)return;e.deckCursor=(e.deckCursor+1)%t.length,e.deckFlipped=!1,k();return}if(s==="open-exam"){const t=Number(n.getAttribute("data-day"));e.currentExamDay=t,e.activeTab="exam",e.showJumpDrawer=!1,e.activeWordPopup=null;const r=W(t);e.activeBooklet=r.lastBooklet||1,Qe(t),k(),r.status==="in_progress"&&r.lastQuestion>1?setTimeout(()=>{const d=document.getElementById(`q-block-${r.lastQuestion}`);d&&d.scrollIntoView({behavior:"smooth",block:"center"})},60):window.scrollTo({top:0,behavior:"smooth"});return}if(s==="switch-booklet"){const t=Number(n.getAttribute("data-booklet"))||1;if(ee(),e.activeBooklet=t,e.currentExamDay){const r=W(e.currentExamDay);r.lastBooklet=t,H()}window.scrollTo({top:0,behavior:"smooth"}),k();return}if(s==="pause-and-exit"){le(),ee(),e.activeWordPopup=null,e.activeTab="daily",window.scrollTo({top:0,behavior:"smooth"}),k();return}if(s==="toggle-jump-drawer"){e.showJumpDrawer=!e.showJumpDrawer,k();return}if(s==="jump-to-q"){const t=Number(n.getAttribute("data-qnum"));if(e.showJumpDrawer=!1,e.currentExamDay){const r=Te(e.currentExamDay),d=r==null?void 0:r.questions.find(b=>b.qNum===t);if((r==null?void 0:r.format)==="full"&&(d!=null&&d.booklet)){e.activeBooklet=d.booklet;const b=W(e.currentExamDay);b.lastBooklet=d.booklet,H()}}k(),setTimeout(()=>{const r=document.getElementById(`q-block-${t}`);r&&r.scrollIntoView({behavior:"smooth",block:"center"})},30);return}if(s==="select-option"){const t=Number(n.getAttribute("data-qnum")),r=Number(n.getAttribute("data-optidx"));if(!e.currentExamDay)return;const d=W(e.currentExamDay);if(d.status==="completed")return;d.answers[t]===r?delete d.answers[t]:(d.answers[t]=r,(y=(S=d.eliminated)==null?void 0:S[t])!=null&&y[r]&&delete d.eliminated[t][r]),d.lastQuestion=t,d.status="in_progress",e.activeWordPopup=null,H(),k();return}if(s==="toggle-elim-option"){const t=Number(n.getAttribute("data-qnum")),r=Number(n.getAttribute("data-optidx"));if(!e.currentExamDay)return;const d=W(e.currentExamDay);if(d.status==="completed")return;d.eliminated||(d.eliminated={}),d.eliminated[t]||(d.eliminated[t]={}),d.eliminated[t][r]?delete d.eliminated[t][r]:(d.eliminated[t][r]=!0,d.answers[t]===r&&delete d.answers[t]),d.status="in_progress",H(),k();return}if(s==="add-star-frag"){const t=Number(n.getAttribute("data-qnum")),r=Number(n.getAttribute("data-optidx")),d=W(e.currentExamDay);if(d.status==="completed")return;const b=d.starSlots[t]?[...d.starSlots[t]]:[null,null,null,null],D=b.findIndex(g=>g==null);if(D!==-1&&!b.includes(r)){b[D]=r,d.starSlots[t]=b;const v=X().find(M=>M.day===e.currentExamDay),T=v==null?void 0:v.questions.find(M=>M.qNum===t);T&&b[T.starPosition-1]!==null&&(d.answers[t]=b[T.starPosition-1]),d.lastQuestion=t,H(),k()}return}if(s==="clear-star-slot"){const t=Number(n.getAttribute("data-qnum")),r=Number(n.getAttribute("data-slot")),d=W(e.currentExamDay);if(d.status==="completed"||!d.starSlots[t])return;d.starSlots[t][r]=null,H(),k();return}if(s==="reset-star"){const t=Number(n.getAttribute("data-qnum")),r=W(e.currentExamDay);if(r.status==="completed")return;delete r.starSlots[t],H(),k();return}if(s==="play-audio"){const t=Number(n.getAttribute("data-qnum")),d=X().find(D=>D.day===e.currentExamDay),b=d==null?void 0:d.questions.find(D=>D.qNum===t);b&&Ke(b);return}if(s==="toggle-script"){const t=Number(n.getAttribute("data-qnum"));e.openTranscripts[t]=!e.openTranscripts[t],k();return}if(s==="grade-exam"){if(!e.currentExamDay)return;const r=X().find(D=>D.day===e.currentExamDay),d=W(r.day),b=Object.keys(d.answers).length;if(b<r.totalQuestions&&!window.confirm(`You have answered ${b} of ${r.totalQuestions} questions.

If you just want to take a break and continue later today, tap Cancel and use "Save & Exit".

Grade ${e.level} Day ${r.day} paper now?`))return;le(),ee(),d.status="completed",d.score=Je(r,d.answers),d.completedAt=new Date().toISOString(),H(),window.scrollTo({top:0,behavior:"smooth"}),k();return}if(s==="reset-day"){const t=Number(n.getAttribute("data-day"));if(!window.confirm(`Reset all answers and timer for ${e.level} Day ${t}?`))return;delete e.store.days[t],H(),e.activeTab==="exam"&&e.currentExamDay===t&&Qe(t),k();return}if(s==="toggle-backup-modal"){e.showBackupModal=!e.showBackupModal,k();return}if(s==="copy-backup"){const t=document.getElementById("backup-code-box");t&&(t.select(),(m=navigator.clipboard)==null||m.writeText(t.value),alert("Backup code copied to clipboard!"));return}if(s==="restore-backup"){const t=document.getElementById("backup-code-box");if(!t||!t.value.trim())return;try{const r=JSON.parse(decodeURIComponent(escape(atob(t.value.trim()))));r&&r.days&&(e.store=r,H(),e.showBackupModal=!1,k(),alert("Progress restored successfully!"))}catch{alert("Invalid backup code.")}}});document.addEventListener("keydown",a=>{var i,n,s,o,c,u;e.activeTab!=="deck"||e.showBackupModal||a.target&&(a.target.tagName==="INPUT"||a.target.tagName==="TEXTAREA")||(a.code==="Space"?(a.preventDefault(),(i=document.querySelector('[data-action="flip-anki-card"]'))==null||i.click()):a.key==="1"?(n=document.querySelector('[data-rating="again"]'))==null||n.click():a.key==="2"?(s=document.querySelector('[data-rating="good"]'))==null||s.click():a.key==="3"?(o=document.querySelector('[data-rating="easy"]'))==null||o.click():a.key==="ArrowRight"?(c=document.querySelector('[data-action="next-anki-card"]'))==null||c.click():a.key==="ArrowLeft"&&((u=document.querySelector('[data-action="prev-anki-card"]'))==null||u.click()))});je(e.level);
