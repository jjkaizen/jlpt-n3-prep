(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const p of c.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&s(p)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();const fe="jlpt_selected_level",ce={N3:"jlpt_n3_daily_state_v1",N4:"jlpt_n4_daily_state_v1"};function Qe(){try{const i=(new URLSearchParams(window.location.search).get("level")||"").toUpperCase();if(i==="N3"||i==="N4")return localStorage.setItem(fe,i),i;const n=(localStorage.getItem(fe)||"").toUpperCase();if(n==="N3"||n==="N4")return n}catch{}return"N3"}const de="v28";if("serviceWorker"in navigator){let a=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{a||(a=!0,window.location.reload())}),window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(i=>i.update().catch(()=>{})).catch(()=>{})})}function qe(a){try{const i=ce[a]||ce.N3,n=localStorage.getItem(i);if(n){const s=JSON.parse(n);if(s&&typeof s=="object"&&s.days)return a==="N3"&&!s.n3FullLengthDec1&&(s.days={},s.n3FullLengthDec1=!0,localStorage.setItem(i,JSON.stringify(s))),s}}catch(i){console.warn("Failed to parse saved state:",i)}return a==="N3"?{days:{},n3FullLengthDec1:!0}:{days:{}}}const he=Qe(),e={level:he,examsByLevel:{},decksByLevel:{},loadingExams:!0,loadingDeck:!1,store:qe(he),activeTab:"daily",currentExamDay:null,activeBooklet:1,timerPaused:!1,timerInterval:null,showJumpDrawer:!1,openTranscripts:{},playingQuestion:null,activeWordPopup:null,showBackupModal:!1,deckFilter:"all",deckHideMastered:!1,deckHideKatakana:!0,deckViewMode:"card",tableMaskReading:!1,tableMaskMeaning:!1,deckQueue:[],deckCursor:0,deckFlipped:!1,deckSessionReviewed:0,qDeckFilter:"all",qDeckQueue:[],qDeckCursor:0,qDeckSelected:null,qDeckRevealed:!1,qDeckTimedOut:!1,qDeckRemaining:45,qDeckTotalSec:45,qDeckTimerInterval:null,qDeckStarSlots:[null,null,null,null],qDeckShowScript:!1,qDeckShowPivot:!1,qDeckEliminated:{},qDeckSessionRight:0,qDeckSessionTotal:0};function G(){return e.examsByLevel[e.level]||[]}function Te(){return e.decksByLevel[e.level]||[]}function ve(){return e.level==="N4"?90:95}async function xe(a){if(e.examsByLevel[a]){e.loadingExams=!1;return}e.loadingExams=!0,w();try{const i=a==="N4"?`./data/exams-n4.json?v=${de}`:`./data/exams-n3.json?v=${de}`,s=await(await fetch(i,{cache:"no-cache"})).json();e.examsByLevel[a]=s}catch(i){console.error("Failed to load exams for",a,i),e.examsByLevel[a]=[]}e.loadingExams=!1,e.activeTab==="qdeck"&&se(!0),w()}async function ke(a){if(e.decksByLevel[a]){e.deckQueue.length||K(!1);return}e.loadingDeck=!0,w();try{const i=a==="N4"?`./data/deck-n4.json?v=${de}`:`./data/deck-n3.json?v=${de}`,s=await(await fetch(i,{cache:"no-cache"})).json();e.decksByLevel[a]=s}catch(i){console.error("Failed to load deck for",a,i),e.decksByLevel[a]=[]}e.loadingDeck=!1,K(!1),w()}function ne(a){var i,n,s;if(e.store.deck||(e.store.deck={}),a&&typeof a=="object"){const o=String(a.w||"").trim();return((i=e.store.deck[o])==null?void 0:i.status)||((n=e.store.deck[a.id])==null?void 0:n.status)||"new"}return((s=e.store.deck[a])==null?void 0:s.status)||"new"}function oe(a,i){e.store.deck||(e.store.deck={});const n=a&&typeof a=="object"?String(a.w||"").trim():String(a||"").trim(),s=e.store.deck[n]||{reps:0};e.store.deck[n]={status:i,reps:(s.reps||0)+1},a&&typeof a=="object"&&a.id&&(e.store.deck[a.id]=e.store.deck[n]),A()}function re(a){var c,p;if(!a.day||!a.qNum)return!1;const i=(c=e.store.days)==null?void 0:c[a.day];if(!i||i.status!=="completed")return!1;const s=G().find(q=>q.day===a.day),o=s==null?void 0:s.questions.find(q=>q.qNum===a.qNum);return o?((p=i.answers)==null?void 0:p[a.qNum])!==o.answer:!1}function ue(a){return/[\u30a0-\u30ff]/.test(String(a||""))}function K(a=!1){const i=Te();if(!i.length){e.deckQueue=[],e.deckCursor=0,e.deckFlipped=!1;return}const n=new Set;let s=i.filter(o=>{const c=String(o.w||"").replace(/^[〜～\s]+/,"").trim();if(!c||e.deckHideKatakana&&ue(c)||n.has(c))return!1;n.add(c);const p=ne(o),q=/[\u4e00-\u9faf]/.test(c);return e.deckHideMastered&&p==="mastered"&&e.deckFilter!=="weak"&&e.deckFilter!=="yellow"&&e.deckViewMode!=="table"?!1:e.deckFilter==="weak"?p==="struggling"||re(o):e.deckFilter==="yellow"?p==="reviewing":e.deckFilter==="kanji"?q:e.deckFilter==="kana"?!q&&!ue(c):e.deckFilter==="adverb_grammar"?o.cat==="adverb_grammar":!0});if(!a)s=[...s].sort((o,c)=>{const p=String(o.w||"").replace(/^[〜～\s]+/,""),q=String(c.w||"").replace(/^[〜～\s]+/,""),S=/[\u4e00-\u9faf]/.test(p),b=/[\u4e00-\u9faf]/.test(q);if(S!==b)return S?1:-1;if(S){const t=p.replace(/^[^\u4e00-\u9faf]+/,""),r=q.replace(/^[^\u4e00-\u9faf]+/,""),d=t.localeCompare(r,"ja");if(d!==0)return d}return p.localeCompare(q,"ja")});else{s=[...s];for(let o=s.length-1;o>0;o--){const c=Math.floor(Math.random()*(o+1));[s[o],s[c]]=[s[c],s[o]]}}e.deckQueue=s,e.deckCursor=0,e.deckFlipped=!1}function A(){try{const a=ce[e.level]||ce.N3;localStorage.setItem(a,JSON.stringify(e.store))}catch(a){console.warn("Failed to save state:",a)}}function be(a){return G().find(n=>n.day===a)||null}function F(a){const i=be(a),n=(i==null?void 0:i.format)==="full",s=(i==null?void 0:i.durationSeconds)||(e.level==="N3"?8400:1800),o=(i==null?void 0:i.totalQuestions)||(e.level==="N3"?101:20);if(!e.store.days[a])e.store.days[a]={status:"not_started",answers:{},starSlots:{},remainingSeconds:s,bookletTimers:n?{1:1800,2:4200,3:2400}:null,lastBooklet:1,lastQuestion:1,score:null,completedAt:null};else{const c=e.store.days[a];if(n&&!c.bookletTimers&&(c.bookletTimers={1:1800,2:4200,3:2400}),c.remainingSeconds>s&&(c.remainingSeconds=s),c.lastQuestion>o&&(c.lastQuestion=1),c.answers)for(const p of Object.keys(c.answers))Number(p)>o&&delete c.answers[p]}return e.store.days[a]}function Le(a,i){const n=(a==null?void 0:a.format)==="full";let s=0,o=0,c=0,p=0,q=0,S=0,b=0;const t={};for(const k of a.questions){const C=i[k.qNum]===k.answer;if(t[k.mondaiId]||(t[k.mondaiId]={right:0,total:0}),t[k.mondaiId].total++,C&&t[k.mondaiId].right++,k.section==="vocab"||k.section==="grammar")o++,C&&s++;else if(k.section==="reading"){q++;const B=n?k.mondaiId==="r-m4"?3:4:k.mondaiId==="r-m4"?12:16;C&&(p++,c+=B)}else k.section==="listening"&&(b++,C&&S++)}const r=Math.round(s/Math.max(1,o)*60),d=Math.min(60,Math.round(c)),f=Math.round(S/Math.max(1,b)*60),P=r+d+f,h=e.level==="N4"?P>=90&&r+d>=38&&f>=19:P>=95&&r>=19&&d>=19&&f>=19;return{langScore:r,readScore:d,listenScore:f,totalScore:P,passed:h,langRaw:s,langTotal:o,readRaw:p,readTotal:q,listenRaw:S,listenTotal:b,mondaiStats:t}}function V(a){const i=Math.max(0,Math.floor(a)),n=Math.floor(i/60),s=i%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function $(a=""){return String(a).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const ye=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("ja",{granularity:"word"}):null;function pe(a){return`https://jpdb.io/search?q=${encodeURIComponent(a)}&lang=english#a`}function we(a){if(!a)return"";if(!ye)return`<a class="jp-word" href="${pe(a)}" target="_blank" rel="noopener noreferrer">${$(a)}</a>`;const i=[...ye.segment(a)];let n="";for(const s of i){const o=s.segment;if(!(s.isWordLike&&/[\u3040-\u30ff\u4e00-\u9faf]/.test(o))){n+=$(o);continue}n+=`<a class="jp-word" href="${pe(o)}" target="_blank" rel="noopener noreferrer">${$(o)}</a>`}return n}function R(a){return a?String(a).split(/(<u>[\s\S]*?<\/u>)/g).map(n=>{if(n.startsWith("<u>")&&n.endsWith("</u>")){const s=n.slice(3,-4);return`<u>${we(s)}</u>`}return n.split(`
`).map(s=>we(s)).join("<br/>")}).join(""):""}function Ae(){const a=G();if(!a.length)return 1;for(const i of a)if(F(i.day).status==="in_progress")return i.day;for(const i of a)if(F(i.day).status!=="completed")return i.day;return a.length}let O=null;function me(){return!document.hidden&&document.hasFocus()}function De(a,i){var S;if((a==null?void 0:a.format)==="full"){const b=e.activeBooklet||1,t=((S=a.booklets)==null?void 0:S.find(y=>y.id===b))||{durationSeconds:1800,startQ:1,endQ:35},r=t.durationSeconds,d=i.bookletTimers?i.bookletTimers[b]??r:r,f=Math.max(0,r-d),P=i.answers||{};let h=0;const k=t.endQ-t.startQ+1;let T=0;for(let y=t.startQ;y<=t.endQ;y++)P[y]!==void 0&&(h++,b===1?y<=14?T+=33.33/14:y<=25?T+=33.33/11:T+=33.34/10:b===2?y<=57?T+=24.29/22:y>=72?T+=8.57/2:y<=67?T+=42.86/10:T+=24.28/4:y<=79?T+=25/6:y<=88?T+=35/9:T+=40/13);let C="",B=[],l=[];return b===1?(f<600?C="Booklet 1 Target: M1–M2 Kanji (by 20:00 left / 10m)":f<1200?C="Booklet 1 Target: M3 Context (by 10:00 left / 20m)":C="Booklet 1 Target: M4–M5 Synonyms/Usage (finish by 00:00)",B=[33.33,66.67],l=[{w:33.33,text:"M1–M2 漢字 · <b>by 10m</b>"},{w:33.33,text:"M3 文脈 · <b>by 20m</b>"},{w:33.34,text:"M4–M5 類義/用法 · <b>by 30m</b>"}]):b===2?(f<1020?C="⏱ TIMESTAMP 1: Grammar Q36–57 (HARD STOP at 53:00 left / 17m!)":f<1380?C="⚡ TIMESTAMP 2: Jump to M7 Flyer Q72–73 FIRST (by 47:00 left / 23m)":f<3180?C="Target: Reading M4 Short → M5 Medium Q58–67 (by 17:00 left)":C="Target: Reading M6 Long Q68–71 + Review (finish by 00:00)",B=[24.29,32.86,75.71],l=[{w:24.29,text:"文法 Q36–57 · <b>17m STOP</b>"},{w:8.57,text:"<b>M7</b> 23m"},{w:42.85,text:"短文/中文 Q58–67 · <b>by 53m</b>"},{w:24.29,text:"長文 Q68–71 · <b>by 70m</b>"}]):(f<600?C="Listening M1 Task (85% 1st-proposal trap · prefer 2/3 on ties)":f<1440?C="Listening M2–M3 Point/Gist (listen for 実は/でも · prefer 2/3)":C="Listening M4–M5 (3 OPTIONS ONLY — NEVER 4! Drop echo word)",B=[25,60],l=[{w:25,text:"M1 課題 (4択) · <b>10m</b>"},{w:35,text:"M2–M3 (4択) · <b>24m</b>"},{w:40,text:"M4–M5 (<b>3択のみ!</b>) · <b>40m</b>"}]),{totalSec:r,remSec:d,elapsed:f,totalMins:Math.round(r/60),qPct:Math.min(100,Math.round(T*10)/10),timePct:Math.min(100,f/r*100),answeredLabel:`${h} / ${k}`,targetText:C,ticks:B,zones:l}}const n=1800,s=i.remainingSeconds??1800,o=Math.max(0,n-s);let c=0,p=0;for(const b of Object.keys(i.answers||{})){const t=Number(b);p++,t>=1&&t<=7?c+=23.3333/7:t>=8&&t<=12?c+=16.6667/5:t>=13&&t<=16?c+=33.3333/4:t>=17&&t<=20&&(c+=26.6667/4)}let q="Target: 聴解 Q17–20 (Finish by 00:00 / 30m)";return o<420?q="Target: 語彙 Q1–7 (Finish by 23:00 left / 7m)":o<720?q="Target: 文法 Q8–12 (Finish by 18:00 left / 12m)":o<1320&&(q="Target: 読解 Q13–16 (Finish by 08:00 left / 22m)"),{totalSec:n,remSec:s,elapsed:o,totalMins:30,qPct:Math.min(100,Math.round(c*10)/10),timePct:Math.min(100,o/n*100),answeredLabel:`${p} / ${(a==null?void 0:a.totalQuestions)||20}`,targetText:q,ticks:[23.33,40,73.33],zones:[{w:23.33,text:"語彙 Q1–7 · <b>by 7m</b>"},{w:16.67,text:"文法 Q8–12 · <b>by 12m</b>"},{w:33.33,text:"読解 Q13–16 · <b>by 22m</b>"},{w:26.67,text:"聴解 Q17–20 · <b>by 30m</b>"}]}}function W(){if(!e.currentExamDay)return;const a=be(e.currentExamDay);if(!a)return;const i=F(e.currentExamDay),n=De(a,i),s=document.getElementById("live-timer-val"),o=document.getElementById("live-timer-box");s&&(s.textContent=V(n.remSec)),o&&(o.classList.toggle("paused",e.timerPaused),o.classList.toggle("urgent",n.remSec<300));const c=document.getElementById("live-time-bar-fill");c&&(c.style.width=`${n.timePct.toFixed(1)}%`,c.classList.toggle("behind",n.timePct>n.qPct+6));const p=document.getElementById("live-time-bar-label");p&&(p.textContent=`⏱ ${Math.floor(n.elapsed/60)}m / ${n.totalMins}m`);const q=document.getElementById("live-pace-target-text");q&&(q.textContent=n.targetText)}function $e(a){Z();const i=be(a),n=F(a);n.status!=="completed"&&(n.status==="not_started"&&(n.status="in_progress",A()),e.timerPaused=!me(),e.timerInterval=setInterval(()=>{if(e.activeTab!=="exam"||!e.currentExamDay)return;if(!me()){e.timerPaused||(e.timerPaused=!0,A(),W());return}e.timerPaused&&(e.timerPaused=!1,W());const o=F(e.currentExamDay);if(o.status==="completed"){Z();return}if((i==null?void 0:i.format)==="full"&&o.bookletTimers){const c=e.activeBooklet||1;o.bookletTimers[c]>0&&(o.bookletTimers[c]--,o.remainingSeconds=(o.bookletTimers[1]||0)+(o.bookletTimers[2]||0)+(o.bookletTimers[3]||0),W(),o.bookletTimers[c]%5===0&&A())}else o.remainingSeconds>0&&(o.remainingSeconds--,W(),o.remainingSeconds%5===0&&A())},1e3))}function Z(){e.timerInterval&&(clearInterval(e.timerInterval),e.timerInterval=null),A()}function Y(){O&&(O.pause(),O.currentTime=0,O=null),e.playingQuestion=null}document.addEventListener("visibilitychange",()=>{document.hidden?(e.timerPaused=!0,A(),W()):e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,W())});window.addEventListener("blur",()=>{e.timerPaused=!0,A(),W()});window.addEventListener("focus",()=>{!document.hidden&&e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,W())});window.addEventListener("pagehide",()=>{e.timerPaused=!0,A()});window.addEventListener("beforeunload",()=>{A()});function Pe(){return new Promise(a=>{try{const i=window.AudioContext||window.webkitAudioContext;if(!i)return a();const n=new i,s=n.currentTime,o=(c,p,q)=>{const S=n.createOscillator(),b=n.createGain();S.type="sine",S.frequency.setValueAtTime(c,p),b.gain.setValueAtTime(.15,p),b.gain.exponentialRampToValueAtTime(.001,p+q),S.connect(b),b.connect(n.destination),S.start(p),S.stop(p+q)};o(659.25,s,.35),o(523.25,s+.35,.55),setTimeout(()=>{n.close().catch(()=>{}),a()},950)}catch{a()}})}async function je(a){if(e.playingQuestion===a.qNum){Y(),w();return}if(Y(),e.playingQuestion=a.qNum,w(),await Pe(),e.playingQuestion!==a.qNum)return;const i=a.audioFile||`./audio/d${e.currentExamDay}-q${a.qNum}.mp3`,n=new Audio(i);O=n,n.onended=()=>{e.playingQuestion===a.qNum&&(e.playingQuestion=null,O=null,w())},n.onerror=()=>{e.playingQuestion=null,O=null,e.openTranscripts[a.qNum]=!0,w()};try{await n.play()}catch{e.playingQuestion=null,O=null,e.openTranscripts[a.qNum]=!0,w()}}function Fe(){var P;const a=G();if(e.loadingExams||!a.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Daily Exam Papers...</b></div>`;const i=ve(),n=Ae(),s=a.find(h=>h.day===n)||a[0],o=F(s.day),c=Object.keys(o.answers).length;let p=0,q=0,S=0;for(const h of a){const k=F(h.day);k.status==="completed"&&k.score&&(p++,q+=k.score.totalScore,k.score.passed&&S++)}const b=p>0?Math.round(q/p):null,t=((P=a[0])==null?void 0:P.format)==="full",r=a.length;let d="";o.status==="in_progress"?d=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${s.day}">
      ▶ Resume ${e.level} Paper #${s.day} (Q${o.lastQuestion||1} · ${c}/${s.totalQuestions} · ${V(o.remainingSeconds)} left)
    </button>`:d=`<button class="btn-primary" data-action="open-exam" data-day="${s.day}">
      ▶ Start ${e.level} Paper #${s.day} (${t?"Full 140m · 101 Qs":"30 min · 20 Qs"})
    </button>`;const f=a.map(h=>{const k=F(h.day),T=Object.keys(k.answers).length,C=Math.round(T/h.totalQuestions*100),B=h.day===n,l=h.format==="full";let y=l?'<span class="badge badge-not-started">Full Exam · 140 min (30m + 70m + 40m)</span>':'<span class="badge badge-not-started">Not Started · 30:00</span>',E=l?"<span>101 Qs (Booklet 1: Vocab 35 · Booklet 2: Grammar 22 + Reading 16 · Booklet 3: Listening 28)</span>":"<span>20 Questions (Vocab 7 · Grammar 5 · Reading 4 · Listening 4)</span>",L=`<button class="btn-primary" data-action="open-exam" data-day="${h.day}">${l?"Start Full Paper":"Start 30m Paper"}</button>`;if(k.status==="in_progress")y=`<span class="badge badge-progress">In Progress · ${T}/${h.totalQuestions} Answered · ${V(k.remainingSeconds)} left</span>`,E=`<span>Paused at Question ${k.lastQuestion||1}${l?` (Booklet ${k.lastBooklet||1})`:""} — Ready to resume anytime</span>`,L=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${h.day}">Resume (Q${k.lastQuestion||1}) →</button>`;else if(k.status==="completed"&&k.score){const M=k.score;y=M.passed?`<span class="badge badge-pass">PASS 合格 · ${M.totalScore} / 180</span>`:`<span class="badge badge-fail">SCORE · ${M.totalScore} / 180 (Need ${i})</span>`,E=`<span>言語知識 <b>${M.langScore}/60</b> (${M.langRaw}/${M.langTotal}) · 読解 <b>${M.readScore}/60</b> (${M.readRaw}/${M.readTotal}) · 聴解 <b>${M.listenScore}/60</b> (${M.listenRaw}/${M.listenTotal})</span>`,L=`
          <button class="btn-secondary" data-action="open-exam" data-day="${h.day}">🎯 Review & Tips</button>
          <button class="btn-secondary" data-action="reset-day" data-day="${h.day}" title="Reset and retake this paper">Retake</button>
        `}return`
        <div class="day-card ${B?"is-current":""} ${k.status==="completed"?"is-completed":""}">
          <div class="day-left">
            <div class="day-num-box">
              <span class="d-small">${e.level} #</span>
              <span class="d-big">${h.day}</span>
            </div>
            <div class="day-info">
              <div class="day-date-row">
                <span class="day-date-title">${$(h.labelEn)}</span>
                <span class="day-date-ja">${$(h.labelJa)}</span>
                ${y}
              </div>
              <div class="day-meta-row">
                ${E}
              </div>
              <div class="day-progress-bar">
                <div class="day-progress-fill ${k.status==="completed"?"done":""}" style="width: ${k.status==="completed"?100:C}%"></div>
              </div>
            </div>
          </div>
          <div class="day-actions">
            ${L}
          </div>
        </div>
      `}).join("");return`
    <div class="hero-banner">
      <div class="hero-top">
        <div>
          <span class="hero-eyebrow">${t?`FINAL WEEK SPRINT · 11 FULL-LENGTH JLPT ${e.level} PAPERS (140 MIN · 101 QS)`:`NEXT UP · 30-MINUTE SCALED JLPT ${e.level} EXAM`}</span>
          <h1 class="hero-title">${$(s.labelEn)}（${$(s.labelJa)}）</h1>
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
          <div class="stat-val">${p} / ${r} Papers</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${b!==null?`${b} / 180`:"— / 180"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">PASS RATE (≥${i}/180)</div>
          <div class="stat-val">${p>0?`${S} / ${p} Passed`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">EXAM DAY</div>
          <div class="stat-val">Sun, 6 Dec 2026</div>
        </div>
      </div>
    </div>

    <div class="days-grid">
      ${f}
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
  `}function Be(){const a=G();if(!a.length)return"";const i=a.find(l=>l.day===e.currentExamDay)||a[0],n=F(i.day),s=n.status==="completed",o=i.format==="full",c=o?e.activeBooklet||n.lastBooklet||1:null,p=Object.keys(n.answers).length,q=ve();let S=null,b=null;const t=o?{vocab:{title:"第1冊：言語知識（文字・語彙）",meta:"試験時間：30分（全35問 · Q1〜Q35）"},grammar:{title:"第2冊：言語知識（文法）・読解 【文法】",meta:"目標時間：17分以内！（全22問 · Q36〜Q57）"},reading:{title:"第2冊：言語知識（文法）・読解 【読解】",meta:"目標時間：53分（全16問 · Q58〜Q73 · ※まずQ72–73 情報検索から！）"},listening:{title:"第3冊：聴解（リスニング）",meta:"試験時間：40分（全28問 · Q74〜Q101 · M4/M5は3択のみ！）"}}:{vocab:{title:"第1部：言語知識（文字・語彙）",meta:"目安時間：7分（全7問 · Q1〜Q7）"},grammar:{title:"第2部：言語知識（文法）・読解 【文法】",meta:"目安時間：5分（全5問 · Q8〜Q12）"},reading:{title:"第2部：言語知識（文法）・読解 【読解】",meta:"目安時間：10分（全4問 · Q13〜Q16）"},listening:{title:"第3部：聴解（リスニング）",meta:"目安時間：8分（全4問 · Q17〜Q20）"}},r=o?i.questions.filter(l=>l.booklet===c):i.questions;let d="";for(const l of r){if(l.section!==S){S=l.section;const Q=t[l.section];d+=`
        <div class="section-divider-banner" id="sec-${l.section}">
          <span>${$(Q.title)}</span>
          <span style="font-size:0.78rem; font-weight:600; color:#d4d4d8;">${$(Q.meta)}</span>
        </div>
      `}if(l.mondaiId!==b&&(b=l.mondaiId,d+=`
        <div class="mondai-header">
          ${R(l.mondaiTitle)}
        </div>
      `),l.passageText||l.passageTable){const Q=l.passageTitle?`<div class="passage-title-bar">${R(l.passageTitle)}</div>`:"",N=l.passageLabel?`<b>${$(l.passageLabel)}</b> `:"",j=(l.passageText||"").split(/\n\n+/).filter(Boolean).map((g,m)=>`<p class="passage-paragraph">${m===0?N:""}${R(g)}</p>`).join("");let v="";if(l.passageTable){const g=l.passageTable.headers.map(x=>`<th>${R(x)}</th>`).join(""),m=l.passageTable.rows.map(x=>`<tr>${x.map(D=>`<td>${R(D)}</td>`).join("")}</tr>`).join("");v=`
          <div class="info-table-wrap">
            <table class="info-table">
              <thead><tr>${g}</tr></thead>
              <tbody>${m}</tbody>
            </table>
          </div>
        `}const u=l.passageNotes?`<div class="passage-notes">${R(l.passageNotes)}</div>`:"";d+=`
        <div class="reading-passage-box style-${l.passageStyle||"essay"}">
          ${Q}
          ${j}
          ${v}
          ${u}
        </div>
      `}let y="";if(l.section==="listening"){const Q=e.playingQuestion===l.qNum,N=s||!!e.openTranscripts[l.qNum],j=l.audioFile||`./audio/d${i.day}-q${l.qNum}.mp3`,v=(l.dialogue||[]).map(u=>`
          <div class="dialogue-line">
            <span class="speaker-tag">${u.speaker==="M"?"男 (Male)":"女 (Female)"}</span>
            ${R(u.text)}
          </div>
        `).join("");y=`
        <div class="listening-box">
          <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
            🎧 <b>状況：</b>${R(l.listeningIntro)}
          </div>
          <div class="listening-controls">
            <button class="btn-audio ${Q?"playing":""}" data-action="play-audio" data-qnum="${l.qNum}">
              ${Q?"⏹ 音声を停止 (Stop Audio)":"▶ 会話音声を再生 (Play Dialogue MP3)"}
            </button>
            <audio controls preload="none" src="${$(j)}" style="height:32px; max-width:240px;"></audio>
            <button class="btn-secondary" data-action="toggle-script" data-qnum="${l.qNum}">
              ${N?"スクリプトを隠す (Hide Text)":"📖 スクリプトを見る (Show Dialogue Text)"}
            </button>
          </div>
          ${N?`<div class="dialogue-transcript">
                  ${v}
                </div>`:""}
        </div>
      `}let E="";if(l.type==="star"){const Q=n.starSlots[l.qNum]||[null,null,null,null],N=[0,1,2,3].map(v=>{const u=v+1===l.starPosition,g=Q[v],m=g!=null?`${g+1}. ${l.options[g]}`:u?"★":`Slot ${v+1}`;return`<span class="star-slot ${u?"is-star":""}" data-action="clear-star-slot" data-qnum="${l.qNum}" data-slot="${v}" title="Tap to clear slot">${$(m)}</span>`}).join(""),j=l.options.map((v,u)=>`<button class="btn-secondary" style="padding:0.22rem 0.55rem; font-size:0.78rem;" data-action="add-star-frag" data-qnum="${l.qNum}" data-optidx="${u}">+${u+1}: ${$(v)}</button>`).join(" ");E=`
        <div class="star-builder-box">
          <div style="font-size:0.75rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.3rem;">
            ★ Sentence Scramble Helper (Tap fragments below to test order; slot ${l.starPosition} is ★):
          </div>
          <div class="star-slots-row">
            <span>${R(l.prefix)}</span>
            ${N}
            <span>${R(l.suffix)}</span>
          </div>
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
            ${j}
            <button class="btn-secondary" style="padding:0.22rem 0.5rem; font-size:0.72rem;" data-action="reset-star" data-qnum="${l.qNum}">Clear</button>
          </div>
        </div>
      `}const L=n.answers[l.qNum],M=l.options.every(Q=>Q.length<=16)?"compact-grid":"";!s&&l.hideTargetReading&&l.targetWord;const z=l.options.map((Q,N)=>{var m,x;const j=L===N,v=!s&&!!((x=(m=n.eliminated)==null?void 0:m[l.qNum])!=null&&x[N]);let u=j?"selected":v?"eliminated":"";s&&(N===l.answer?u="graded-correct":j&&N!==l.answer&&(u="graded-wrong"));const g=l.mondaiId==="v-m1"?$(Q):R(Q,{qNum:l.qNum});return`
          <div class="option-row ${u}">
            <button
              type="button"
              class="option-bubble"
              data-action="select-option"
              data-qnum="${l.qNum}"
              data-optidx="${N}"
              aria-label="Select choice ${N+1}"
            >
              ${N+1}
            </button>
            <div class="option-text">
              ${g}
            </div>
            ${s?N===l.answer?'<span class="badge badge-pass">✓ 正解</span>':j?'<span class="badge badge-fail">✗ 選択</span>':"":`<div class="option-actions">
                    <button
                      type="button"
                      class="option-elim-btn ${v?"active":""}"
                      data-action="toggle-elim-option"
                      data-qnum="${l.qNum}"
                      data-optidx="${N}"
                      title="${v?"Restore choice":"Cross out / eliminate choice"}"
                      aria-label="${v?"Restore choice":"Eliminate choice"} ${N+1}"
                    >${v?"↺":"✕"}</button>
                    <button type="button" class="option-select-Action" data-action="select-option" data-qnum="${l.qNum}" data-optidx="${N}">
                      ${j?"✓ Chosen":"Select"}
                    </button>
                  </div>`}
          </div>
        `}).join("");let I="";if(s){const Q=L===l.answer,N=l.optionReasons||[],j=l.options.map((v,u)=>{const g=u===l.answer,m=L===u&&!g,x=g?"elim-correct":m?"elim-user-wrong":"",D=m?' <span class="badge badge-fail" style="margin-left:0.35rem;">✗ Your Pick</span>':g&&L===u?' <span class="badge badge-pass" style="margin-left:0.35rem;">✓ Your Pick</span>':"",H=N[u]||(g?"✓ Correct choice.":"✗ Distractor.");return`
            <div class="elimination-item ${x}">
              <div>
                <b>Choice ${u+1}: 「${$(v.replace(/<\/?u>/g,""))}」</b>${D}
              </div>
              <div style="margin-top:0.15rem; color:#27272a;">
                ${$(H)}
              </div>
            </div>
          `}).join("");I=`
        <div class="explanation-box ${Q?"is-correct":"is-wrong"}">
          <div style="font-size:0.92rem; margin-bottom:0.35rem;">
            <b>${Q?`✓ Correct (正解：選択肢 ${l.answer+1})`:L!==void 0?`✗ Incorrect (You picked ${L+1} · Correct Answer: Choice ${l.answer+1})`:`✗ Unanswered (Correct Answer: Choice ${l.answer+1})`}</b>
          </div>
          <div>${$(l.explanation)}</div>
          ${Ee(l)}
          <div class="elimination-list">
            <div class="elimination-title">🔍 Why Choices 1–${l.options.length} Are Right or Wrong:</div>
            ${j}
          </div>
        </div>
      `}d+=`
      <div class="question-block" id="q-block-${l.qNum}">
        ${y}
        <div class="question-prompt-row">
          <span class="q-number-box">${l.qNum}</span>
          <div class="q-prompt-text">
            ${R(l.prompt)}
          </div>
        </div>
        ${E}
        <div class="options-list ${M}">
          ${z}
        </div>
        ${I}
      </div>
    `}let f="";if(e.showJumpDrawer){const l=(E,L,M)=>{let z="";for(let I=L;I<=M;I++){const Q=i.questions[I-1];if(!Q)continue;const N=n.answers[I];let j=N!==void 0?"answered":"";s&&(j=N===Q.answer?"correct":"wrong"),z+=`<button class="q-jump-pill ${j}" data-action="jump-to-q" data-qnum="${I}">${I}</button>`}return`
        <div class="q-jump-section-label">${$(E)}</div>
        <div class="q-jump-grid">${z}</div>
      `};f=`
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
    `}let P="";if(s&&n.score){const l=n.score,y=l.mondaiStats||{},E=[];o&&(l.readRaw<10&&E.push(`<b>Reading Bottleneck (${l.readRaw}/16 raw — Safe Pass Target: ≥10/16):</b> Reading is the #1 N3 fail point (~3.5–4 scaled pts per question!). Enforce the <b>Minute-17 Hard Stop on Grammar</b> so you always keep 53 minutes for Reading.`),y["r-m7"]&&y["r-m7"].right<y["r-m7"].total&&E.push(`<b>Missed Flyer Points (M7 情報検索: ${y["r-m7"].right}/${y["r-m7"].total}):</b> Jump to M7 <b>FIRST at Minute 17</b> while fresh (~8 easy scaled pts!). Extract the 3–4 constraints first, then always read the <b>※ / ただし</b> footnotes.`),y["v-m1"]&&y["v-m1"].right<y["v-m1"].total-1&&E.push(`<b>Kanji Reading 2×2 Grids (M1: ${y["v-m1"].right}/${y["v-m1"].total}):</b> 5/8 questions are exact <b>2×2 grids</b> (Left Kanji × Right Kanji). Solve the ONE kanji you know from speaking to kill 2 options instantly, and watch long vs. short vowels (う/い).`),y["g-m2"]&&y["g-m2"].right<y["g-m2"].total-1&&E.push(`<b>★ Sentence Scramble (M2: ${y["g-m2"].right}/${y["g-m2"].total}):</b> Lock Slot 4 (Right Boundary) & Slot 1 (Left Boundary) first, then fuse any 2-tile fixed frame. Remember ★ sits in Slot 3 ~92% of the time on real N3.`),y["l-問題1"]&&y["l-問題1"].right<y["l-問題1"].total-1&&E.push(`<b>Listening M1 Reversals (${y["l-問題1"].right}/${y["l-問題1"].total}):</b> The 1st action chronologically proposed in the dialogue is <b>wrong 85% of the time</b>. Lock onto <b>まず / 〜てから / その前に</b> — don't blindly pick the last thing mentioned at the end!`),y["l-問題5"]&&y["l-問題5"].right<y["l-問題5"].total-2&&E.push(`<b>Listening M5 Quick Response (${y["l-問題5"].right}/${y["l-問題5"].total}):</b> Immediately cross out any reply awkwardly repeating a content word from the prompt (<b>86% wrong</b>), rest your finger over Column 4 (3 options only!), and trust your spoken ear.`),E.length===0&&E.push("<b>Strong Paper!</b> You cleared the core accuracy targets across sections. Review any red-flagged questions below using each question's <b>🎯 Strategy Tip</b> and <b>Process of Elimination</b>."));const L=o?`
        <div class="coaching-summary-box">
          <h3>🎯 Post-Exam Strategy & Gaming Review (Based on Your Mistakes)</h3>
          <ul>
            ${E.map(M=>`<li>${M}</li>`).join("")}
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
      `:"";P=`
      <div class="score-report-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <span class="badge ${l.passed?"badge-pass":"badge-fail"}" style="font-size:0.82rem; padding:0.22rem 0.65rem;">
              ${l.passed?`合格圏 (PASSED · ≥${q}/180)`:`不合格圏 (BELOW ${q}/180 PASS THRESHOLD)`}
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
        ${L}
      </div>
    `}const h=De(i,n),k=h.timePct>h.qPct+6,T=h.ticks.map(l=>`<div class="pacing-tick" style="left:${l}%;"></div>`).join(""),C=h.zones.map(l=>`<div class="pacing-zone-item" style="width:${l.w}%;">${l.text}</div>`).join("");let B="";return o&&i.booklets&&(B=`<div class="booklet-switcher-row">${i.booklets.map(E=>{let L=0;const M=E.endQ-E.startQ+1;for(let I=E.startQ;I<=E.endQ;I++)n.answers[I]!==void 0&&L++;const z=E.id===1?"1. Vocab 30m":E.id===2?"2. Gram+Read 70m":"3. Listen 40m";return`<button type="button" class="booklet-tab-btn ${c===E.id?"active":""}" data-action="switch-booklet" data-booklet="${E.id}">${z} (${L}/${M})</button>`}).join("")}${c===2?'<button type="button" class="booklet-tab-btn m7-jump-btn" data-action="jump-to-q" data-qnum="72">⚡ Jump to M7 Flyer (Q72–73)</button>':""}</div>`),`
    <div class="exam-sticky-bar">
      <div class="exam-sticky-top-row">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-secondary" data-action="pause-and-exit" title="Save progress and return to Daily List">
            ← Save & Exit
          </button>
          <span style="font-weight:800; font-size:0.88rem;">${e.level} #${i.day} (${$(i.labelJa)})</span>
          ${s?"":`<span id="live-pace-target-text" style="font-size:0.72rem; font-weight:700; color:var(--accent); background:var(--accent-bg); padding:0.12rem 0.45rem; border-radius:4px;">${$(h.targetText)}</span>`}
        </div>

        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          ${s?'<span class="badge badge-pass">Graded · Review & Tips</span>':`
            <div id="live-timer-box" class="timer-box ${e.timerPaused?"paused":""} ${h.remSec<300?"urgent":""}" title="Timer automatically pauses when you switch tabs or close the browser">
              <span>⏱</span>
              <span id="live-timer-val">${V(h.remSec)}</span>
            </div>
          `}
          <button class="btn-secondary" data-action="toggle-jump-drawer">
            📋 ${p}/${i.totalQuestions} Qs
          </button>
          ${s?"":`<button class="btn-primary" style="padding:0.45rem 0.85rem; font-size:0.82rem;" data-action="grade-exam">
                  ✓ Finish & Grade
                </button>`}
        </div>
      </div>

      ${B}

      ${s?"":`
        <div class="dual-pacing-wrap">
          <div class="pacing-row">
            <div class="pacing-label">✓ Questions<br/><b>${h.answeredLabel} Done</b></div>
            <div class="pacing-track" title="Your Question Progress aligned with section time weights">
              ${T}
              <div class="pacing-fill-questions" style="width:${h.qPct}%;"></div>
            </div>
          </div>

          <div class="pacing-row">
            <div class="pacing-label">⏱ Time Pace<br/><b id="live-time-bar-label">⏱ ${Math.floor(h.elapsed/60)}m / ${h.totalMins}m</b></div>
            <div class="pacing-track" title="Time Pacing with Section Deadlines">
              ${T}
              <div id="live-time-bar-fill" class="pacing-fill-time ${k?"behind":""}" style="width:${h.timePct.toFixed(1)}%;"></div>
            </div>
          </div>

          <div class="pacing-zones-legend">
            ${C}
          </div>
        </div>
      `}
    </div>

    ${f}
    ${P}

    <div class="exam-booklet">
      <div class="booklet-cover-banner">
        <div class="b-series">${o?`2026年12月6日対策 · 本試験フル実戦模試（第${i.day}回 / 全${a.length}回 · 140分・全101問）`:`2026年12月6日対策 · 30分短縮実戦模試（第${i.day}回 / 全${a.length}回 · 全20問）`}</div>
        <div class="b-level">日本語能力試験 ${e.level}（${$(i.labelJa)}）</div>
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
            <b>Total Answered: ${p} / ${i.totalQuestions} questions</b>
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
  `}function Ie(){const a=G();if(e.loadingExams||!a.length)return`<div class="hero-banner"><b>Loading ${e.level} Score Progress...</b></div>`;const i=ve(),n=a.map(u=>({exam:u,state:F(u.day)})).filter(u=>u.state.status==="completed"&&u.state.score),s=n.length,o=s>0?n[s-1].state.score.totalScore:null,c=s>0?Math.max(...n.map(u=>u.state.score.totalScore)):null,p=s>0?Math.round(n.reduce((u,g)=>u+g.state.score.totalScore,0)/s):null,q=Math.max(2,a.length),S=760,b=260,t=44,r=24,d=22,f=38,P=S-t-r,h=b-d-f,k=u=>t+(u-1)/(q-1)*P,T=(u,g=180)=>d+h-u/g*h,B=[0,60,i,120,180].map(u=>{const g=T(u,180),m=u===i;return`
        <line x1="${t}" y1="${g}" x2="${S-r}" y2="${g}"
          stroke="${m?"#15803d":"#d6d3c9"}"
          stroke-width="${m?"2":"1"}"
          stroke-dasharray="${m?"6,4":"none"}" />
        <text x="${t-8}" y="${g+4}" text-anchor="end" font-size="11" font-weight="${m?"800":"600"}" fill="${m?"#15803d":"#52525b"}">${u}</text>
      `}).join(""),y=(a.length<=12?a.map(u=>u.day):[1,5,10,15,20,25,30,a.length]).map(u=>{const g=k(u),m=a[u-1];if(!m)return"";const x=a.length<=12?`#${u} (${m.tag||""})`:`D${u} (${m.labelJa.replace(/（.*）/,"")})`;return`
        <line x1="${g}" y1="${d}" x2="${g}" y2="${d+h}" stroke="#ece9df" stroke-width="1" />
        <text x="${g}" y="${b-12}" text-anchor="middle" font-size="10" font-weight="700" fill="#52525b">${$(x)}</text>
      `}).join(""),E=n.map(u=>`${k(u.exam.day)},${T(u.state.score.totalScore,180)}`).join(" "),L=n.map(u=>{const g=k(u.exam.day),m=T(u.state.score.totalScore,180),x=u.state.score.passed;return`
        <circle cx="${g}" cy="${m}" r="5.5" fill="${x?"#15803d":"#b45309"}" stroke="#ffffff" stroke-width="2" />
        <text x="${g}" y="${m-9}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#18181b">${u.state.score.totalScore}</text>
      `}).join(""),z=[0,19,30,45,60].map(u=>{const g=T(u,60),m=u===19;return`
        <line x1="${t}" y1="${g}" x2="${S-r}" y2="${g}"
          stroke="${m?"#b91c1c":"#d6d3c9"}"
          stroke-width="${m?"1.8":"1"}"
          stroke-dasharray="${m?"5,4":"none"}" />
        <text x="${t-8}" y="${g+4}" text-anchor="end" font-size="11" font-weight="${m?"800":"600"}" fill="${m?"#b91c1c":"#52525b"}">${u}</text>
      `}).join(""),I=n.map(u=>`${k(u.exam.day)},${T(u.state.score.langScore,60)}`).join(" "),Q=n.map(u=>`${k(u.exam.day)},${T(u.state.score.readScore,60)}`).join(" "),N=n.map(u=>`${k(u.exam.day)},${T(u.state.score.listenScore,60)}`).join(" "),j=n.map(u=>{const g=k(u.exam.day);return`
        <circle cx="${g}" cy="${T(u.state.score.langScore,60)}" r="4" fill="#1d4ed8" />
        <circle cx="${g}" cy="${T(u.state.score.readScore,60)}" r="4" fill="#b45309" />
        <circle cx="${g}" cy="${T(u.state.score.listenScore,60)}" r="4" fill="#15803d" />
      `}).join(""),v=n.length===0?`<tr><td colspan="7" style="text-align:center; padding:1.25rem; color:var(--ink-muted);">No completed ${e.level} daily exams yet. Complete Day 1 to see your score plotted here!</td></tr>`:n.slice().reverse().map(({exam:u,state:g})=>{const m=g.score,x=u.durationSeconds||1800,D=V(x-Math.min(x,g.remainingSeconds||0));return`
              <tr>
                <td><b>${e.level} #${u.day}</b> (${$(u.labelJa)})</td>
                <td><b>${m.totalScore} / 180</b></td>
                <td>${m.langScore} / 60</td>
                <td>${m.readScore} / 60</td>
                <td>${m.listenScore} / 60</td>
                <td>${D}</td>
                <td>
                  <span class="badge ${m.passed?"badge-pass":"badge-fail"}">${m.passed?"PASS":"FAIL"}</span>
                  <button class="btn-secondary" style="padding:0.2rem 0.5rem; margin-left:0.35rem; font-size:0.74rem;" data-action="open-exam" data-day="${u.day}">Review</button>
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
          <div class="stat-val">${p!==null?`${p} / 180`:"—"}</div>
        </div>
      </div>
    </div>

    <div class="chart-card">
      <h2 class="chart-title">JLPT ${e.level} Total Scaled Score Over Time (0 – 180 Points)</h2>
      <p class="chart-sub">Green dashed line = <b>${i} / 180 Official JLPT ${e.level} Overall Pass Threshold (合格ライン)</b></p>
      <div class="svg-chart-wrap">
        <svg viewBox="0 0 ${S} ${b}" width="100%" style="min-width:520px; display:block;">
          ${B}
          ${y}
          ${n.length>=2?`<polyline fill="none" stroke="#18181b" stroke-width="3" points="${E}" />`:""}
          ${L}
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
        <svg viewBox="0 0 ${S} ${b}" width="100%" style="min-width:520px; display:block;">
          ${z}
          ${y}
          ${n.length>=2?`
            <polyline fill="none" stroke="#1d4ed8" stroke-width="2.2" points="${I}" />
            <polyline fill="none" stroke="#b45309" stroke-width="2.2" points="${Q}" />
            <polyline fill="none" stroke="#15803d" stroke-width="2.2" points="${N}" />
          `:""}
          ${j}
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
            ${v}
          </tbody>
        </table>
      </div>
    </div>
  `}function He(){const a=Te();if(e.loadingDeck||!a.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Unlimited Exam Word Deck...</b></div>`;let i=0,n=0,s=0,o=0;for(const S of a){if(e.deckHideKatakana&&ue(S.w))continue;!/[\u4e00-\u9faf]/.test(S.w)&&!ue(S.w)&&o++;const b=ne(S);b==="mastered"?i++:b==="struggling"||re(S)?n++:b==="reviewing"&&s++}const c=e.deckQueue,p=c.length>0?c[e.deckCursor%c.length]:null;let q="";if(!p)q=`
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
    `;else if(e.deckViewMode==="table"){const S=c.map(b=>{const t=ne(b),r=t==="struggling"||re(b),d=/[\u4e00-\u9faf]/.test(b.w);return`
          <tr class="${t==="mastered"?"row-mastered":r?"row-struggling":t==="reviewing"?"row-reviewing":""}" id="tbl-row-${b.id}">
            <td class="cell-word">
              <div class="td-word-stack">
                <span class="td-word-kanji">
                  <a class="jp-word" href="${pe(b.w)}" target="_blank" rel="noopener noreferrer">${$(b.w)}</a>
                </span>
                ${d&&b.r&&b.r!==b.w?`<span class="td-word-faint-hira" data-action="reveal-masked-cell" title="Tap to darken reading">${$(b.r)}</span>`:""}
              </div>
            </td>
            <td class="cell-rate">
              <div class="mini-rate-group">
                <button type="button" class="mini-rate-btn ${r?"active":""}" data-action="rate-table-row" data-cid="${b.id}" data-word="${$(b.w)}" data-status="struggling" title="Red · Weak">🔴</button>
                <button type="button" class="mini-rate-btn ${t==="reviewing"?"active":""}" data-action="rate-table-row" data-cid="${b.id}" data-word="${$(b.w)}" data-status="reviewing" title="Amber · Good">🟡</button>
                <button type="button" class="mini-rate-btn ${t==="mastered"?"active":""}" data-action="rate-table-row" data-cid="${b.id}" data-word="${$(b.w)}" data-status="mastered" title="Green · Mastered">🟢</button>
              </div>
            </td>
            <td class="cell-kparts td-kparts-cell">${$(b.km||"かな語 (Kana)")}</td>
            <td class="cell-meaning td-meaning-cell">${$(b.m)}</td>
          </tr>
        `}).join("");q=`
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
            ${S}
          </tbody>
        </table>
      </div>
    `}else{const S=ne(p),b=re(p),t=p.day?`${e.level} · Day ${p.day} Paper (Q${p.qNum})`:`JLPT ${e.level} Core Exam Bank`;let r='<span class="badge badge-not-started">New Card</span>';S==="mastered"?r='<span class="badge badge-pass">🟢 Mastered</span>':S==="struggling"||b?r=`<span class="badge badge-fail">🔴 ${b?"Missed in Paper":"Struggling / Again"}</span>`:S==="reviewing"&&(r='<span class="badge badge-progress">🟡 Reviewing</span>');const d=pe(p.w);q=`
      <div class="anki-card" data-action="flip-anki-card" title="Tap anywhere on card to flip">
        <div>
          <div class="anki-card-top">
            <span style="font-size:0.72rem; font-weight:800; color:var(--ink-muted);">
              ${e.deckCursor%c.length+1}/${c.length} · ${$(t)} · 🟢${i} 🔥${n}
            </span>
            <div style="display:flex; gap:0.35rem; align-items:center;">
              ${r}
            </div>
          </div>

          <div class="anki-word-front">${$(p.w)}</div>

          ${p.ja?`<div class="anki-sentence-front">
                  ${R(p.ja)}
                </div>`:""}
        </div>

        ${e.deckFlipped?`
          <div class="anki-back-reveal">
            <div class="anki-reading-back">【 ${$(p.r)} 】</div>
            <div class="anki-meaning-back">${$(p.m)}</div>
            ${p.km?`<div class="anki-kanji-parts-back">漢字: ${$(p.km)}</div>`:""}
            ${p.en?`<div class="anki-note-back"><b>Context:</b> ${$(p.en)}</div>`:""}
            ${p.note?`<div class="anki-note-back"><b>💡 Note:</b> ${$(p.note)}</div>`:""}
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

      ${q}
    </div>
  `}function Oe(a){if(!a)return 45;const i=a.mondaiId||"";return i==="v-m1"||i==="v-m2"?30:i==="v-m3"||i==="v-m4"||i==="v-m5"?50:i==="g-m1"?40:i==="g-m2"?60:i==="g-m3"?75:i==="r-m4"?150:i==="r-m5"||i==="r-m7"?180:i==="r-m6"?210:i==="l-問題1"||i==="l-問題2"||i==="l-問題3"?90:i==="l-問題4"||i==="l-問題5"?45:60}function Ee(a){const i=(a==null?void 0:a.mondaiId)||"";if(a!=null&&a.flyerWalkthrough){const o=a.flyerWalkthrough,c=(o.step1||[]).map(q=>`<li>${$(q)}</li>`).join("");return`
      <div class="flyer-walkthrough-box">
        <div class="flyer-wt-header">🟢 TYPE A · Poster / Flyer — How to Solve THIS Question Step-by-Step</div>
        ${o.patternBanner?`<div class="flyer-pattern-alert">${$(o.patternBanner)}</div>`:'<div class="flyer-pattern-normal">✓ Follows the normal Poster/Flyer pattern: Facts → Eliminate table rows → Apply bottom ※ notes → Final answer.</div>'}

        <div class="flyer-wt-step">
          <div class="flyer-wt-step-head">Step 1 — Read the Question First &amp; Pull Out the Facts</div>
          <div class="flyer-wt-general">General rule: Don’t read the flyer top-to-bottom. Pull out who, when, which plan, and what the question asks.</div>
          <div class="flyer-wt-specific">
            <div class="flyer-wt-spec-tag">👉 For this question:</div>
            <ul class="flyer-wt-facts">${c}</ul>
          </div>
        </div>

        <div class="flyer-wt-step">
          <div class="flyer-wt-step-head">Step 2 — Use the Table (Eliminate Rows OR Lock Base Price)</div>
          <div class="flyer-wt-general">General rule: Cross out rows that break the person’s facts—or if the plan is named, lock straight onto that row’s base price.</div>
          <div class="flyer-wt-specific">
            <div class="flyer-wt-spec-tag">👉 For this question:</div>
            <div>${$(o.step2)}</div>
          </div>
        </div>

        <div class="flyer-wt-step">
          <div class="flyer-wt-step-head">Step 3 — Read the Bottom ※ / ただし / （…） Notes All the Way to the End</div>
          <div class="flyer-wt-general">General rule: Always check every ※ note—especially discounts, extra fees, and exceptions hidden inside parentheses （…）!</div>
          <div class="flyer-wt-specific">
            <div class="flyer-wt-spec-tag">👉 For this question:</div>
            <div>${$(o.step3)}</div>
          </div>
        </div>

        <div class="flyer-wt-step flyer-wt-final">
          <div class="flyer-wt-step-head">Step 4 — Final Math / Remaining Choices → Winner</div>
          <div class="flyer-wt-specific" style="border-left-color:#15803d; background:#dcfce7;">
            <div><b>${$(o.step4)}</b></div>
          </div>
        </div>
      </div>
    `}let n="🎯 Step-by-Step Process",s=[];if((a==null?void 0:a.section)==="reading"){const o=X(a);o==="A"?(n="🟢 TYPE A · Poster / Flyer Process",s=["<b>Read the question first</b> and underline the person’s 3–4 facts (age, day, resident?, first time?).","<b>IF choices are plans/courses:</b> cross out table rows that break those facts. <b>IF choices are prices/times:</b> lock onto the 1 matching row for the base price.","<b>ALWAYS read the tiny ※ / ただし notes all the way to the end</b> — especially anything inside parentheses <b>（…）</b> where exceptions hide!"]):o==="B"?(n="🔵 TYPE B · Email / Office Notice Process",s=["<b>Read the 1-line question first</b> (usually “What must you do?” or “When is the new deadline?”).","<b>Skip the polite greeting</b> and ignore <b>通常</b> (“normally”) — that’s the old rule / trap.","<b>Jump straight to</b> <b>しかし / ただし / つきましては / なお / 必ず / 締め切り / 〜てください</b> — the real rule is right there."]):o==="C"?(n="🟣 TYPE C · Underlined Line (＿＿線) Process",s=["<b>Jump straight to the underlined line</b> — don’t read the whole essay first!","<b>IF</b> the underline is <b>これ / それ / その〜</b> → read 1–2 sentences <b>right before</b> it. <b>IF</b> “Why?” (<b>なぜか</b>) → read 2 sentences <b>before &amp; after</b> (spot <b>から / ので / ため</b>).","Match the choice saying that <b>same idea in different words</b>, and cross out real-life advice the writer never mentioned."]):(n="🟠 TYPE D · No Underline / Main Idea Process",s=["<b>Read the VERY LAST PARAGRAPH first</b> (especially the last 1–2 lines: <b>〜と思う / 〜大切だ / 〜ではないだろうか</b>).","<b>Scan for turning words</b> (<b>しかし / でも / ところが / つまり</b>) — ignore <b>確かに / もちろん</b> setup lines (usually traps!).","Match the choice that <b>rephrases</b> the post-pivot line, cross out unmentioned real-life advice, and be suspicious of the longest outlier."])}else i==="v-m1"?(n="🎯 Vocab Section 1 · Reading Kanji Process",s=["<b>Solve 2-kanji words 1 kanji at a time:</b> pick the 1st kanji using an everyday word you know → cross out 2 wrong choices.","<b>Then pick the 2nd kanji</b> to lock the winner (knowing even 1 kanji turns it into a 1-in-2 choice!).","<b>Cross out standalone verb readings</b> (like <b>つく</b> from 着く or <b>でる</b> from 出る) stuck inside a 2-kanji word."]):i==="v-m2"?(n="🎯 Vocab Section 2 · Choosing Kanji Process",s=["<b>For 2-kanji words, check the 1st kanji by meaning</b> → cross out 2 wrong choices immediately.","<b>Check the 2nd kanji by meaning</b> → lock the final answer.","<b>If all 4 kanji look similar:</b> check the <b>left side</b> for a meaning hint (<b>車</b> = transport, <b>言</b> = speech, <b>氵</b> = water)."]):i==="v-m3"?(n="🎯 Vocab Section 3 · Fill-in-the-Blank Process",s=["Don’t translate each word alone — plug each choice into the phrase and <b>say it quietly in your head</b>.","Check what sounds natural with the particle and verb right beside the blank.","Use clue words in the first half of the sentence (cause, mood, or contrast)."]):i==="v-m4"?(n="🎯 Vocab Section 4 · Closest Meaning Process",s=["Read the underlined word in context and think of a <b>simpler everyday Japanese phrase</b> with the same meaning.","<b>Watch shared kanji carefully:</b> don’t auto-pick or auto-cross-out — always check real meaning (trap: 当然→自然; right: 変更→変える).","Plug your pick back into the original sentence to make sure it still means the same thing."]):i==="v-m5"?(n="🎯 Vocab Section 5 · Correct Usage Process",s=["<b>NEVER pick a sentence just because it translates okay into English!</b>","Ask: <i>“Would a Japanese speaker normally use a different, similar cousin word here?”</i>","Cross out the 3 cousin-word traps and pick the 1 sentence where the word sounds 100% natural."]):i==="g-m1"?(n="🎯 Grammar Section 1 · Fill-in-the-Blank Process",s=["<b>Look strictly at the words right before &amp; after the blank FIRST</b> — grammar form rules cut 2 choices immediately half the time.","Spot matching pairs: <b>もし〜たら</b>, <b>いくら〜ても</b>, <b>決して〜ない</b>, <b>せっかく〜のに</b>, <b>まるで〜ようだ</b>.","Read the full sentence to choose between the remaining 2 options by meaning."]):i==="g-m2"?(n="🎯 Grammar Section 2 · Star ★ Put in Order Process",s=["<b>Never try all 24 orders!</b> Lock <b>Slot 4 (last blank)</b> first using the words right after it.","Lock <b>Slot 1 (first blank)</b> next using the words right before it.","Snap the middle 2 pieces together and bubble whichever piece sits on <b>★</b>."]):i==="g-m3"?(n="🎯 Grammar Section 3 · Short Text Blanks Process",s=["Read <b>1 sentence before and 1 sentence after</b> the blank — don’t re-read the whole essay.","Check if it tests <b>この/その</b> (last sentence), a linking word (<b>しかし</b> vs <b>つまり</b>), or the writer’s viewpoint (<b>〜てきた</b> vs hearsay <b>そうです</b>)."]):i==="l-問題1"?(n="🎯 Listening Section 1 · What To Do First Process",s=["<b>Expect the 1st suggested action to be WRONG (85%)</b> — it’s usually already done or moved to later.","Lock onto time-order words: <b>まず</b>, <b>先に</b>, <b>AてからB</b> (answer = A), <b>Bの前にA</b> (answer = A).","Don’t blindly pick the last thing spoken — they often discuss later tasks at the end."]):i==="l-問題2"?(n="🎯 Listening Section 2 · Main Reason Process",s=["Skim the 4 printed choices during the pause to see how they differ.","Ignore early bait words that match a choice word-for-word.","Wait for the reversal (<b>いえ / 実は / でも / 一番は</b>) and match the <b>rephrased</b> reason."]):i==="l-問題3"?(n="🎯 Listening Section 3 · Main Idea (Blank Page) Process",s=["Don’t try to write down middle details.","Jot 2–3 quick words for the <b>Opening Topic</b> (1st sentence) and the <b>Closing Conclusion</b> (<b>つまり / 〜と思います</b>)."]):i==="l-問題4"?(n="🎯 Listening Section 4 · Picture (ONLY 3 Choices!)",s=["Find the <b>arrow (→)</b> in the picture (that person is speaking).","Ask: <b>Who physically does the action?</b> Speaker → <b>〜ましょうか / 〜てもいいですか</b>. Listener → <b>〜てくれませんか / 〜てもらえますか</b>.","<b>ONLY 3 choices (1, 2, 3) — NO choice 4!</b>"]):i==="l-問題5"?(n="🎯 Listening Section 5 · Quick Reply (ONLY 3 Choices!)",s=["<b>ONLY 3 choices (1, 2, 3) — NO choice 4!</b> Audio jumps right to the next question after choice 3.","<b>Kill repeated-word traps (86% wrong!):</b> cross out any reply that awkwardly repeats a key word from the prompt.","Trust your spoken ear — polite trailing refusals (<b>〜んですが… / 〜けど…</b>) and natural replies win."]):s=["Use the <b>✕</b> button to cross out wrong choices first.","If completely stuck inside the same section, avoid repeating your previous answer."];return`
    <div class="strategy-tip-banner">
      <div class="strategy-tip-title">${n}</div>
      <ol class="strategy-step-list">
        ${s.map(o=>`<li>${o}</li>`).join("")}
      </ol>
    </div>
  `}function Ce(){const a=G(),i=[];for(const n of a){const s={};for(const o of n.questions)o.passageGroupId&&(o.passageText||o.passageTable)&&(s[o.passageGroupId]={passageTitle:o.passageTitle||null,passageStyle:o.passageStyle||"essay",passageText:o.passageText||null,passageTable:o.passageTable||null,passageNotes:o.passageNotes||null});for(const o of n.questions){const c=o.passageGroupId?s[o.passageGroupId]:null;i.push({...o,uid:`${e.level}-p${n.day}-q${o.qNum}`,paperDay:n.day,paperLabel:n.labelEn,passageTitle:o.passageTitle||(c==null?void 0:c.passageTitle)||null,passageStyle:o.passageStyle||(c==null?void 0:c.passageStyle)||"essay",passageText:o.passageText||(c==null?void 0:c.passageText)||null,passageTable:o.passageTable||(c==null?void 0:c.passageTable)||null,passageNotes:o.passageNotes||(c==null?void 0:c.passageNotes)||null})}}return i}function Re(a){return e.store.qDeck||(e.store.qDeck={}),e.store.qDeck[a]||null}function ze(a,i){e.store.qDeck||(e.store.qDeck={});const n=e.store.qDeck[a]||{reps:0};e.store.qDeck[a]={result:i?"right":"wrong",reps:(n.reps||0)+1},A()}function ie(){e.qDeckTimerInterval&&(clearInterval(e.qDeckTimerInterval),e.qDeckTimerInterval=null)}function Se(){const a=document.getElementById("qdeck-timer-val"),i=document.getElementById("qdeck-timer-box"),n=document.getElementById("qdeck-timer-fill"),s=e.qDeckRemaining,o=Math.max(1,e.qDeckTotalSec),c=Math.max(0,Math.min(100,s/o*100));a&&(a.textContent=V(s)),i&&(i.classList.toggle("urgent",s<=10),i.classList.toggle("paused",!me())),n&&(n.style.width=`${c.toFixed(1)}%`,n.classList.toggle("warn",c<=40&&c>18),n.classList.toggle("danger",c<=18))}function Ne(a=!1){ie();const i=e.qDeckQueue;if(!i.length)return;const n=i[e.qDeckCursor%i.length];if(e.qDeckRevealed)return;e.qDeckRevealed=!0,e.qDeckTimedOut=a;const s=e.qDeckSelected===n.answer;e.qDeckSessionTotal++,s&&e.qDeckSessionRight++,ze(n.uid,s),w()}function le(){ie(),Y();const a=e.qDeckQueue;if(e.qDeckSelected=null,e.qDeckRevealed=!1,e.qDeckTimedOut=!1,e.qDeckStarSlots=[null,null,null,null],e.qDeckShowScript=!1,e.qDeckShowPivot=!1,e.qDeckEliminated={},!a.length){e.qDeckTotalSec=45,e.qDeckRemaining=45;return}const i=a[e.qDeckCursor%a.length],n=Oe(i);e.qDeckTotalSec=n,e.qDeckRemaining=n,e.qDeckTimerInterval=setInterval(()=>{if(e.activeTab!=="qdeck"||e.qDeckRevealed){ie();return}if(!me()){Se();return}e.qDeckRemaining>0&&(e.qDeckRemaining--,Se(),e.qDeckRemaining<=0&&Ne(!0))},1e3)}const Ge={A:{label:"TYPE A · Poster / Flyer",short:"TYPE A · Poster/Flyer",cls:"type-a"},B:{label:"TYPE B · Email / Notice",short:"TYPE B · Email/Notice",cls:"type-b"},C:{label:"TYPE C · Underlined Line",short:"TYPE C · Underlined",cls:"type-c"},D:{label:"TYPE D · No Underline",short:"TYPE D · No Underline",cls:"type-d"}};function X(a){if(!a||a.section!=="reading")return null;const i=a.passageStyle||"essay",n=!!a.passageTable,s=a.passageText||"",o=a.prompt||"",c=i==="email"||i==="notice"||i==="memo"||/各位|お知らせ|締め切り|拝啓|お疲れ様/.test(s.slice(0,60));return a.mondaiId==="r-m7"||n?"A":c&&!/＿＿線|下線/.test(o)?"B":/＿＿線|下線|<u>/.test(o)?"C":"D"}function se(a=!0){let n=Ce().filter(s=>{if(e.qDeckFilter==="reading")return s.section==="reading";if(e.qDeckFilter==="reading-a")return X(s)==="A";if(e.qDeckFilter==="reading-b")return X(s)==="B";if(e.qDeckFilter==="reading-c")return X(s)==="C";if(e.qDeckFilter==="reading-d")return X(s)==="D";if(e.qDeckFilter==="grammar")return s.section==="grammar";if(e.qDeckFilter==="vocab")return s.section==="vocab";if(e.qDeckFilter==="listening")return s.section==="listening";if(e.qDeckFilter==="missed"){const o=Re(s.uid);return o&&o.result==="wrong"}return!0});if(a){n=[...n];for(let s=n.length-1;s>0;s--){const o=Math.floor(Math.random()*(s+1));[n[s],n[o]]=[n[o],n[s]]}}e.qDeckQueue=n,e.qDeckCursor=0,e.activeTab==="qdeck"&&le()}function Je(){const a=G();if(e.loadingExams||!a.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Timed Question Deck...</b></div>`;const i=Ce();let n=0,s=0;const o={A:0,B:0,C:0,D:0};let c=0,p=0,q=0;for(const v of i){if(v.section==="reading"){s++;const g=X(v);g&&o[g]++}else v.section==="grammar"?c++:v.section==="vocab"?p++:v.section==="listening"&&q++;const u=Re(v.uid);u&&u.result==="wrong"&&n++}const S=e.qDeckFilter==="reading"||e.qDeckFilter.startsWith("reading-"),b=e.qDeckQueue,t=b.length>0?b[e.qDeckCursor%b.length]:null,r=e.qDeckSessionTotal>0?Math.round(e.qDeckSessionRight/e.qDeckSessionTotal*100):null,d=S?`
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
    `:"",f=`
    <div class="deck-filter-bar">
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="all"?"active":""}" data-action="set-qdeck-filter" data-filter="all">
        🎲 Mix All (${i.length})
      </button>
      <button type="button" class="deck-filter-pill ${S?"active":""}" data-action="set-qdeck-filter" data-filter="reading">
        📖 Reading (${s})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="grammar"?"active":""}" data-action="set-qdeck-filter" data-filter="grammar">
        📝 Grammar (${c})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="vocab"?"active":""}" data-action="set-qdeck-filter" data-filter="vocab">
        漢字 Vocab (${p})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="listening"?"active":""}" data-action="set-qdeck-filter" data-filter="listening">
        🎧 Listening (${q})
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
        ${f}
        <div class="hero-banner" style="text-align:center; padding:1.75rem 1.2rem;">
          <h2 style="margin:0 0 0.5rem;">🎉 No missed questions in this filter yet!</h2>
          <p style="font-size:0.88rem; color:var(--ink-muted); margin:0 0 1rem;">
            Pick <b>Mix All</b> or any section filter above to start timed question-by-question practice.
          </p>
          <button class="btn-primary" data-action="set-qdeck-filter" data-filter="all">Start Mix All (${i.length} Qs)</button>
        </div>
      </div>
    `;const P=e.qDeckRevealed,h=e.qDeckSelected,k=Math.max(0,Math.min(100,e.qDeckRemaining/Math.max(1,e.qDeckTotalSec)*100)),T=k<=18?"danger":k<=40?"warn":"",C=/(しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※)/g,B=/(つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)/g,l=/(確かに|たしかに|もちろん|通常|しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※|つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)/g;function y(v){return v?String(v).split(/(<u>[\s\S]*?<\/u>)/g).map(g=>g.startsWith("<u>")&&g.endsWith("</u>")?R(g):g.split(l).filter(Boolean).map(m=>/^(確かに|たしかに|もちろん|通常)$/.test(m)?`<mark class="pivot-trap">${R(m)}</mark>`:/^(しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※)$/.test(m)?`<mark class="pivot-turn">${R(m)}</mark>`:/^(つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)$/.test(m)?`<mark class="pivot-ans-word">${R(m)}</mark>`:R(m)).join("")).join(""):""}function E(v){return v?(C.lastIndex=0,B.lastIndex=0,C.test(v)||B.test(v)):!1}function L(v,u,g=!1){if(!v)return"";if(!u)return R(v);const m=String(v).match(/[^。！？\n]+[。！？]?|\n+/g)||[String(v)],x=(()=>{for(let D=m.length-1;D>=0;D--)if(m[D].trim())return D;return-1})();return m.map((D,H)=>{if(!D.trim())return D.replace(/\n/g,"<br/>");C.lastIndex=0;const J=C.exec(D);if(J){const _=D.slice(0,J.index),U=J[0],ge=D.slice(J.index+U.length),ee=(_.match(/<u>/g)||[]).length,te=(_.match(/<\/u>/g)||[]).length;return ee===te?`${y(_)}<mark class="pivot-turn">${R(U)}</mark><span class="pivot-answer-zone">${y(ge)}</span>`:`<span class="pivot-answer-zone">${y(D)}</span>`}return B.lastIndex=0,B.test(D)?`<span class="pivot-answer-zone">${y(D)}</span>`:g&&H===x?`<span class="pivot-answer-zone">${y(D)}</span>`:y(D)}).join("")}let M="";if(t.passageText||t.passageTable){const v=t.section==="reading"&&e.qDeckShowPivot,u=`${t.passageText||""}
${t.passageNotes||""}`,g=v&&!E(u),m=t.section==="reading"?X(t):null,x=m?Ge[m]:null,D=t.section==="reading"?`
      <div class="pivot-toolbar">
        <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
          ${x?`<span class="rtype-card-badge ${x.cls}">${x.label}</span>`:""}
          <button type="button" class="btn-pivot-hint ${v?"active":""}" data-action="qdeck-toggle-pivot">
            🔍 ${v?"Hide Pivot Hint":"Pivot Hint"}
          </button>
        </div>
        ${v?`<span class="pivot-legend">
                <span class="pl-chip pl-trap">Setup</span>
                <span class="pl-chip pl-turn">Pivot / ※</span>
                <span class="pl-chip pl-ans">Answer Zone</span>
              </span>`:""}
      </div>
    `:"",H=t.passageTitle?`<div class="passage-title-bar">${R(t.passageTitle)}</div>`:"",J=(t.passageText||"").split(/\n\n+/).filter(Boolean),_=J.map((ee,te)=>{const ae=te===J.length-1&&!t.passageNotes;return`<p class="passage-paragraph">${L(ee,v,g&&ae)}</p>`}).join("");let U="";if(t.passageTable){const ee=t.passageTable.headers.map(ae=>`<th>${R(ae)}</th>`).join(""),te=t.passageTable.rows.map(ae=>`<tr>${ae.map(Me=>`<td>${R(Me)}</td>`).join("")}</tr>`).join("");U=`<div class="info-table-wrap"><table class="info-table"><thead><tr>${ee}</tr></thead><tbody>${te}</tbody></table></div>`}const ge=t.passageNotes?`<div class="passage-notes">${L(t.passageNotes,v,g)}</div>`:"";M=`
      ${D}
      <div class="reading-passage-box style-${t.passageStyle||"essay"}" style="margin-top:0.35rem;">
        ${H}
        ${_}
        ${U}
        ${ge}
      </div>
    `}let z="";if(t.section==="listening"){const v=e.playingQuestion===t.uid,u=P||e.qDeckShowScript,g=t.audioFile||`./audio/d${t.paperDay}-q${t.qNum}.mp3`,m=(t.dialogue||[]).map(x=>`
        <div class="dialogue-line">
          <span class="speaker-tag">${x.speaker==="M"?"男 (Male)":"女 (Female)"}</span>
          ${R(x.text)}
        </div>
      `).join("");z=`
      <div class="listening-box" style="margin-top:0.35rem;">
        <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
          🎧 <b>状況：</b>${R(t.listeningIntro)}
        </div>
        <div class="listening-controls">
          <button class="btn-audio ${v?"playing":""}" data-action="qdeck-play-audio">
            ${v?"⏹ 音声を停止 (Stop)":"▶ 音声を再生 (Play MP3)"}
          </button>
          <audio controls preload="none" src="${$(g)}" style="height:32px; max-width:230px;"></audio>
          <button class="btn-secondary" data-action="qdeck-toggle-script">
            ${u?"隠す (Hide Text)":"📖 スクリプト (Script)"}
          </button>
        </div>
        ${u?`<div class="dialogue-transcript">${m}</div>`:""}
      </div>
    `}let I="";if(t.type==="star"){const v=e.qDeckStarSlots||[null,null,null,null],u=[0,1,2,3].map(m=>{const x=m+1===t.starPosition,D=v[m],H=D!=null?`${D+1}. ${t.options[D]}`:x?"★":`Slot ${m+1}`;return`<span class="star-slot ${x?"is-star":""}" data-action="qdeck-clear-star" data-slot="${m}">${$(H)}</span>`}).join(""),g=t.options.map((m,x)=>`<button class="btn-secondary" style="padding:0.2rem 0.5rem; font-size:0.78rem;" data-action="qdeck-add-star" data-optidx="${x}">+${x+1}: ${$(m)}</button>`).join(" ");I=`
      <div class="star-builder-box">
        <div style="font-size:0.74rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.28rem;">
          ★ Scramble Helper (Lock Right/Left boundary first; Slot ${t.starPosition} is ★):
        </div>
        <div class="star-slots-row">
          <span>${R(t.prefix)}</span>
          ${u}
          <span>${R(t.suffix)}</span>
        </div>
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
          ${g}
          <button class="btn-secondary" style="padding:0.2rem 0.5rem; font-size:0.72rem;" data-action="qdeck-reset-star">Clear</button>
        </div>
      </div>
    `}const Q=t.options.every(v=>v.length<=16)?"compact-grid":"",N=t.options.map((v,u)=>{var H;const g=h===u,m=!P&&!!((H=e.qDeckEliminated)!=null&&H[u]);let x=g?"selected":m?"eliminated":"";P&&(u===t.answer?x="graded-correct":g&&u!==t.answer&&(x="graded-wrong"));const D=t.mondaiId==="v-m1"?$(v):R(v);return`
        <div class="option-row ${x}">
          <button type="button" class="option-bubble" data-action="qdeck-select-option" data-optidx="${u}">
            ${u+1}
          </button>
          <div class="option-text">${D}</div>
          ${P?u===t.answer?'<span class="badge badge-pass">✓ 正解</span>':g?'<span class="badge badge-fail">✗ 選択</span>':"":`<div class="option-actions">
                  <button
                    type="button"
                    class="option-elim-btn ${m?"active":""}"
                    data-action="qdeck-toggle-elim"
                    data-optidx="${u}"
                    title="${m?"Restore choice":"Cross out / eliminate choice"}"
                    aria-label="${m?"Restore choice":"Eliminate choice"} ${u+1}"
                  >${m?"↺":"✕"}</button>
                  <button type="button" class="option-select-Action" data-action="qdeck-select-option" data-optidx="${u}">
                    ${g?"✓ Picked":"Pick"}
                  </button>
                </div>`}
        </div>
      `}).join("");let j="";if(P){const v=h===t.answer,u=t.optionReasons||[],g=t.options.map((x,D)=>{const H=D===t.answer,J=h===D&&!H,_=H?"elim-correct":J?"elim-user-wrong":"",U=J?' <span class="badge badge-fail" style="margin-left:0.3rem;">✗ Your Pick</span>':H&&h===D?' <span class="badge badge-pass" style="margin-left:0.3rem;">✓ Your Pick</span>':"";return`
          <div class="elimination-item ${_}">
            <div><b>Choice ${D+1}: 「${$(x.replace(/<\/?u>/g,""))}」</b>${U}</div>
            <div style="margin-top:0.15rem; color:#27272a;">${$(u[D]||(H?"✓ Correct answer.":"✗ Distractor."))}</div>
          </div>
        `}).join(""),m=e.qDeckTimedOut?v?`⏱ Time's Up — ✓ Your pick (${h+1}) was CORRECT!`:`⏱ Time's Up! Correct Answer: Choice ${t.answer+1}`:v?`✓ Correct! (正解：選択肢 ${t.answer+1})`:h!=null?`✗ Incorrect (You picked ${h+1} · Correct Answer: Choice ${t.answer+1})`:`👁 Answer Revealed — Correct Answer: Choice ${t.answer+1}`;j=`
      <div class="explanation-box ${v?"is-correct":"is-wrong"}" style="margin-top:0.85rem;">
        <div style="font-size:0.94rem; margin-bottom:0.35rem;"><b>${m}</b></div>
        <div>${$(t.explanation)}</div>
        ${Ee(t)}
        <div class="elimination-list">
          <div class="elimination-title">🔍 Why Choices 1–${t.options.length} Are Right or Wrong:</div>
          ${g}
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
      ${f}

      <div class="qdeck-topbar">
        <div class="qdeck-top-meta">
          <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
            <span class="badge badge-not-started">#${e.qDeckCursor%b.length+1} / ${b.length}</span>
            <span style="font-size:0.78rem; font-weight:800; color:var(--ink);">
              ${e.level} Paper #${t.paperDay} · Q${t.qNum} (${$(t.mondaiId.toUpperCase())})
            </span>
            ${r!==null?`<span class="badge ${r>=63?"badge-pass":"badge-progress"}">Session: ${e.qDeckSessionRight}/${e.qDeckSessionTotal} (${r}%)</span>`:""}
          </div>
          <div id="qdeck-timer-box" class="timer-box ${e.qDeckRemaining<=10?"urgent":""}" title="Target exam pace for this question (auto-pauses if you open jpdb.io)">
            <span>⏱</span>
            <span id="qdeck-timer-val">${V(e.qDeckRemaining)}</span>
            <span style="font-size:0.72rem; opacity:0.75; font-weight:600;">/ ${V(e.qDeckTotalSec)}</span>
          </div>
        </div>
        <div class="qdeck-timer-track">
          <div id="qdeck-timer-fill" class="qdeck-timer-fill ${T}" style="width:${k.toFixed(1)}%;"></div>
        </div>
      </div>

      <div class="qdeck-card">
        <div class="mondai-header" style="margin:0 0 0.7rem; font-size:0.84rem; padding:0.45rem 0.65rem;">
          ${R(t.mondaiTitle)}
        </div>

        ${M}
        ${z}

        <div class="question-prompt-row" style="margin-top:0.5rem;">
          <span class="q-number-box">Q</span>
          <div class="q-prompt-text">${R(t.prompt)}</div>
        </div>

        ${I}

        <div class="options-list ${Q}">
          ${N}
        </div>

        ${j}
      </div>

      ${P?`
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
            ${h!=null?`✓ Finish & Check (Choice ${h+1})`:"👁 Finish & Reveal Answer"}
          </button>
        </div>
      `}
    </div>
  `}function Ye(){if(!e.showBackupModal)return"";const a=btoa(unescape(encodeURIComponent(JSON.stringify(e.store))));return`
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
        <textarea id="backup-code-box" rows="3" style="width:100%; font-family:monospace; font-size:0.76rem; padding:0.45rem; border-radius:4px;">${$(a)}</textarea>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-jpdb" data-action="copy-backup">📋 Copy Backup Code</button>
          <button class="btn-jpdb secondary" data-action="restore-backup">📥 Restore from Code in Box</button>
        </div>
      </div>
    </div>
  `}function w(){const a=document.getElementById("app");if(!a)return;let i="";e.activeTab==="exam"&&e.currentExamDay?i=Be():e.activeTab==="qdeck"?i=Je():e.activeTab==="deck"?i=He():e.activeTab==="progress"?i=Ie():i=Fe(),a.innerHTML=`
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

    ${Ye()}
  `}document.addEventListener("click",a=>{var o,c,p,q,S,b;if(a.target.closest(".jp-word, a.btn-jpdb")){a.stopPropagation();return}const n=a.target.closest("[data-action]");if(!n)return;const s=n.getAttribute("data-action");if(s==="switch-level"){const t=(n.getAttribute("data-level")||"N3").toUpperCase();if(t===e.level)return;Z(),ie(),Y(),e.level=t;try{localStorage.setItem(fe,t);const r=new URL(window.location.href);r.searchParams.set("level",t.toLowerCase()),window.history.replaceState({},"",r.toString())}catch{}e.store=qe(t),e.currentExamDay=null,e.deckQueue=[],e.qDeckQueue=[],e.activeTab==="exam"&&(e.activeTab="daily"),xe(t),e.activeTab==="deck"&&ke(t),e.activeTab==="qdeck"&&e.examsByLevel[t]&&(se(!0),w());return}if(s==="share-level-link"){const t=e.level==="N3"?"n4":"n3",r=`${window.location.origin}${window.location.pathname}?level=${t}`;(o=navigator.clipboard)==null||o.writeText(r),alert(`Copied direct ${t.toUpperCase()} link to clipboard:
${r}

Send this to your friend—it will open directly on the ${t.toUpperCase()} exam papers with his own independent progress!`);return}if(s==="switch-tab"){const t=n.getAttribute("data-tab");Z(),ie(),Y(),e.activeWordPopup=null,e.activeTab=t,t==="deck"?ke(e.level):t==="qdeck"&&(e.qDeckQueue.length?e.qDeckRevealed||le():se(!0)),window.scrollTo({top:0,behavior:"smooth"}),w();return}if(s==="set-qdeck-filter"){e.qDeckFilter=n.getAttribute("data-filter")||"all",se(!0),window.scrollTo({top:0,behavior:"smooth"}),w();return}if(s==="shuffle-qdeck"){se(!0),window.scrollTo({top:0,behavior:"smooth"}),w();return}if(s==="qdeck-select-option"){if(e.qDeckRevealed)return;const t=Number(n.getAttribute("data-optidx"));e.qDeckSelected===t?e.qDeckSelected=null:(e.qDeckSelected=t,(c=e.qDeckEliminated)!=null&&c[t]&&delete e.qDeckEliminated[t]),w();return}if(s==="qdeck-toggle-elim"){if(e.qDeckRevealed)return;const t=Number(n.getAttribute("data-optidx"));e.qDeckEliminated||(e.qDeckEliminated={}),e.qDeckEliminated[t]?delete e.qDeckEliminated[t]:(e.qDeckEliminated[t]=!0,e.qDeckSelected===t&&(e.qDeckSelected=null)),w();return}if(s==="qdeck-finish"){Ne(!1);return}if(s==="qdeck-next"){const t=e.qDeckQueue;if(!t.length)return;e.qDeckCursor=(e.qDeckCursor+1)%t.length,le(),window.scrollTo({top:0,behavior:"smooth"}),w();return}if(s==="qdeck-prev"){const t=e.qDeckQueue;if(!t.length)return;e.qDeckCursor=(e.qDeckCursor-1+t.length)%t.length,le(),window.scrollTo({top:0,behavior:"smooth"}),w();return}if(s==="qdeck-add-star"){if(e.qDeckRevealed)return;const t=Number(n.getAttribute("data-optidx")),r=[...e.qDeckStarSlots||[null,null,null,null]],d=r.findIndex(f=>f==null);if(d!==-1&&!r.includes(t)){r[d]=t,e.qDeckStarSlots=r;const f=e.qDeckQueue[e.qDeckCursor%Math.max(1,e.qDeckQueue.length)];f&&r[f.starPosition-1]!==null&&(e.qDeckSelected=r[f.starPosition-1]),w()}return}if(s==="qdeck-clear-star"){if(e.qDeckRevealed)return;const t=Number(n.getAttribute("data-slot"));e.qDeckStarSlots&&(e.qDeckStarSlots[t]=null),w();return}if(s==="qdeck-reset-star"){if(e.qDeckRevealed)return;e.qDeckStarSlots=[null,null,null,null],w();return}if(s==="qdeck-toggle-script"){e.qDeckShowScript=!e.qDeckShowScript,w();return}if(s==="qdeck-toggle-pivot"){e.qDeckShowPivot=!e.qDeckShowPivot,w();return}if(s==="qdeck-play-audio"){const t=e.qDeckQueue,r=t.length?t[e.qDeckCursor%t.length]:null;if(!r)return;if(e.playingQuestion===r.uid){Y(),w();return}Y(),e.playingQuestion=r.uid,w(),Pe().then(()=>{if(e.playingQuestion!==r.uid)return;const d=r.audioFile||`./audio/d${r.paperDay}-q${r.qNum}.mp3`,f=new Audio(d);O=f,f.onended=()=>{e.playingQuestion===r.uid&&(e.playingQuestion=null,O=null,w())},f.onerror=()=>{e.playingQuestion=null,O=null,e.qDeckShowScript=!0,w()},f.play().catch(()=>{e.playingQuestion=null,O=null,e.qDeckShowScript=!0,w()})});return}if(s==="toggle-deck-view-mode"){const t=(p=e.deckQueue[e.deckCursor%Math.max(1,e.deckQueue.length)])==null?void 0:p.w;if(e.deckViewMode=e.deckViewMode==="card"?"table":"card",K(!1),t&&e.deckQueue.length){const r=e.deckQueue.findIndex(d=>d.w===t);r!==-1&&(e.deckCursor=r)}w();return}if(s==="toggle-hide-katakana"){e.deckHideKatakana=!e.deckHideKatakana,K(!1),w();return}if(s==="toggle-mask-reading"){e.tableMaskReading=!e.tableMaskReading,w();return}if(s==="toggle-mask-meaning"){e.tableMaskMeaning=!e.tableMaskMeaning,w();return}if(s==="reveal-masked-cell"){n.classList.toggle("revealed");return}if(s==="rate-table-row"){const t=n.getAttribute("data-cid"),r=n.getAttribute("data-word"),d=n.getAttribute("data-status");if(t&&d){const f={id:t,w:r||t},h=ne(f)===d?"new":d;oe(f,h);const k=document.getElementById(`tbl-row-${t}`);k&&(k.classList.remove("row-struggling","row-reviewing","row-mastered"),h==="struggling"?k.classList.add("row-struggling"):h==="reviewing"?k.classList.add("row-reviewing"):h==="mastered"&&k.classList.add("row-mastered"),k.querySelectorAll(".mini-rate-btn").forEach(T=>{T.classList.toggle("active",T.getAttribute("data-status")===h)}))}return}if(s==="flip-anki-card"){if(!e.deckFlipped)e.deckFlipped=!0;else{const t=e.deckQueue;t.length>0&&(e.deckCursor=(e.deckCursor+1)%t.length,e.deckSessionReviewed++),e.deckFlipped=!1}w();return}if(s==="rate-anki-card"){const t=n.getAttribute("data-rating"),r=e.deckQueue;if(!r.length)return;const d=e.deckCursor%r.length,f=r[d];if(e.deckSessionReviewed++,t==="again"){oe(f,"struggling"),r.splice(d,1);const P=Math.min(r.length,d+5);r.splice(P,0,f),r.length>0&&(e.deckCursor=d%r.length)}else t==="good"?(oe(f,"reviewing"),e.deckCursor=(d+1)%r.length):t==="easy"&&(oe(f,"mastered"),e.deckHideMastered&&e.deckFilter!=="weak"?(r.splice(d,1),r.length>0&&(e.deckCursor=d%r.length)):e.deckCursor=(d+1)%r.length);e.deckFlipped=!1,w();return}if(s==="set-deck-filter"){e.deckFilter=n.getAttribute("data-filter")||"all",K(!1),w();return}if(s==="toggle-hide-mastered"){e.deckHideMastered=!e.deckHideMastered,K(!1),w();return}if(s==="shuffle-deck"){K(!0),w();return}if(s==="prev-anki-card"){const t=e.deckQueue;if(!t.length)return;e.deckCursor=(e.deckCursor-1+t.length)%t.length,e.deckFlipped=!1,w();return}if(s==="next-anki-card"){const t=e.deckQueue;if(!t.length)return;e.deckCursor=(e.deckCursor+1)%t.length,e.deckFlipped=!1,w();return}if(s==="open-exam"){const t=Number(n.getAttribute("data-day"));e.currentExamDay=t,e.activeTab="exam",e.showJumpDrawer=!1,e.activeWordPopup=null;const r=F(t);e.activeBooklet=r.lastBooklet||1,$e(t),w(),r.status==="in_progress"&&r.lastQuestion>1?setTimeout(()=>{const d=document.getElementById(`q-block-${r.lastQuestion}`);d&&d.scrollIntoView({behavior:"smooth",block:"center"})},60):window.scrollTo({top:0,behavior:"smooth"});return}if(s==="switch-booklet"){const t=Number(n.getAttribute("data-booklet"))||1;if(Y(),e.activeBooklet=t,e.currentExamDay){const r=F(e.currentExamDay);r.lastBooklet=t,A()}window.scrollTo({top:0,behavior:"smooth"}),w();return}if(s==="pause-and-exit"){Z(),Y(),e.activeWordPopup=null,e.activeTab="daily",window.scrollTo({top:0,behavior:"smooth"}),w();return}if(s==="toggle-jump-drawer"){e.showJumpDrawer=!e.showJumpDrawer,w();return}if(s==="jump-to-q"){const t=Number(n.getAttribute("data-qnum"));if(e.showJumpDrawer=!1,e.currentExamDay){const r=be(e.currentExamDay),d=r==null?void 0:r.questions.find(f=>f.qNum===t);if((r==null?void 0:r.format)==="full"&&(d!=null&&d.booklet)){e.activeBooklet=d.booklet;const f=F(e.currentExamDay);f.lastBooklet=d.booklet,A()}}w(),setTimeout(()=>{const r=document.getElementById(`q-block-${t}`);r&&r.scrollIntoView({behavior:"smooth",block:"center"})},30);return}if(s==="select-option"){const t=Number(n.getAttribute("data-qnum")),r=Number(n.getAttribute("data-optidx"));if(!e.currentExamDay)return;const d=F(e.currentExamDay);if(d.status==="completed")return;d.answers[t]===r?delete d.answers[t]:(d.answers[t]=r,(S=(q=d.eliminated)==null?void 0:q[t])!=null&&S[r]&&delete d.eliminated[t][r]),d.lastQuestion=t,d.status="in_progress",e.activeWordPopup=null,A(),w();return}if(s==="toggle-elim-option"){const t=Number(n.getAttribute("data-qnum")),r=Number(n.getAttribute("data-optidx"));if(!e.currentExamDay)return;const d=F(e.currentExamDay);if(d.status==="completed")return;d.eliminated||(d.eliminated={}),d.eliminated[t]||(d.eliminated[t]={}),d.eliminated[t][r]?delete d.eliminated[t][r]:(d.eliminated[t][r]=!0,d.answers[t]===r&&delete d.answers[t]),d.status="in_progress",A(),w();return}if(s==="add-star-frag"){const t=Number(n.getAttribute("data-qnum")),r=Number(n.getAttribute("data-optidx")),d=F(e.currentExamDay);if(d.status==="completed")return;const f=d.starSlots[t]?[...d.starSlots[t]]:[null,null,null,null],P=f.findIndex(h=>h==null);if(P!==-1&&!f.includes(r)){f[P]=r,d.starSlots[t]=f;const k=G().find(C=>C.day===e.currentExamDay),T=k==null?void 0:k.questions.find(C=>C.qNum===t);T&&f[T.starPosition-1]!==null&&(d.answers[t]=f[T.starPosition-1]),d.lastQuestion=t,A(),w()}return}if(s==="clear-star-slot"){const t=Number(n.getAttribute("data-qnum")),r=Number(n.getAttribute("data-slot")),d=F(e.currentExamDay);if(d.status==="completed"||!d.starSlots[t])return;d.starSlots[t][r]=null,A(),w();return}if(s==="reset-star"){const t=Number(n.getAttribute("data-qnum")),r=F(e.currentExamDay);if(r.status==="completed")return;delete r.starSlots[t],A(),w();return}if(s==="play-audio"){const t=Number(n.getAttribute("data-qnum")),d=G().find(P=>P.day===e.currentExamDay),f=d==null?void 0:d.questions.find(P=>P.qNum===t);f&&je(f);return}if(s==="toggle-script"){const t=Number(n.getAttribute("data-qnum"));e.openTranscripts[t]=!e.openTranscripts[t],w();return}if(s==="grade-exam"){if(!e.currentExamDay)return;const r=G().find(P=>P.day===e.currentExamDay),d=F(r.day),f=Object.keys(d.answers).length;if(f<r.totalQuestions&&!window.confirm(`You have answered ${f} of ${r.totalQuestions} questions.

If you just want to take a break and continue later today, tap Cancel and use "Save & Exit".

Grade ${e.level} Day ${r.day} paper now?`))return;Z(),Y(),d.status="completed",d.score=Le(r,d.answers),d.completedAt=new Date().toISOString(),A(),window.scrollTo({top:0,behavior:"smooth"}),w();return}if(s==="reset-day"){const t=Number(n.getAttribute("data-day"));if(!window.confirm(`Reset all answers and timer for ${e.level} Day ${t}?`))return;delete e.store.days[t],A(),e.activeTab==="exam"&&e.currentExamDay===t&&$e(t),w();return}if(s==="toggle-backup-modal"){e.showBackupModal=!e.showBackupModal,w();return}if(s==="copy-backup"){const t=document.getElementById("backup-code-box");t&&(t.select(),(b=navigator.clipboard)==null||b.writeText(t.value),alert("Backup code copied to clipboard!"));return}if(s==="restore-backup"){const t=document.getElementById("backup-code-box");if(!t||!t.value.trim())return;try{const r=JSON.parse(decodeURIComponent(escape(atob(t.value.trim()))));r&&r.days&&(e.store=r,A(),e.showBackupModal=!1,w(),alert("Progress restored successfully!"))}catch{alert("Invalid backup code.")}}});document.addEventListener("keydown",a=>{var i,n,s,o,c,p;e.activeTab!=="deck"||e.showBackupModal||a.target&&(a.target.tagName==="INPUT"||a.target.tagName==="TEXTAREA")||(a.code==="Space"?(a.preventDefault(),(i=document.querySelector('[data-action="flip-anki-card"]'))==null||i.click()):a.key==="1"?(n=document.querySelector('[data-rating="again"]'))==null||n.click():a.key==="2"?(s=document.querySelector('[data-rating="good"]'))==null||s.click():a.key==="3"?(o=document.querySelector('[data-rating="easy"]'))==null||o.click():a.key==="ArrowRight"?(c=document.querySelector('[data-action="next-anki-card"]'))==null||c.click():a.key==="ArrowLeft"&&((p=document.querySelector('[data-action="prev-anki-card"]'))==null||p.click()))});xe(e.level);
