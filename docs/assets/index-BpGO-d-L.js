(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const d of r)if(d.type==="childList")for(const m of d.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&n(m)}).observe(document,{childList:!0,subtree:!0});function i(r){const d={};return r.integrity&&(d.integrity=r.integrity),r.referrerPolicy&&(d.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?d.credentials="include":r.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function n(r){if(r.ep)return;r.ep=!0;const d=i(r);fetch(r.href,d)}})();const re="jlpt_selected_level",te={N3:"jlpt_n3_daily_state_v1",N4:"jlpt_n4_daily_state_v1"};function qe(){try{const a=(new URLSearchParams(window.location.search).get("level")||"").toUpperCase();if(a==="N3"||a==="N4")return localStorage.setItem(re,a),a;const i=(localStorage.getItem(re)||"").toUpperCase();if(i==="N3"||i==="N4")return i}catch{}return"N3"}const ae="v22";if("serviceWorker"in navigator){let t=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{t||(t=!0,window.location.reload())}),window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(a=>a.update().catch(()=>{})).catch(()=>{})})}function ge(t){try{const a=te[t]||te.N3,i=localStorage.getItem(a);if(i){const n=JSON.parse(i);if(n&&typeof n=="object"&&n.days)return t==="N3"&&!n.n3FullLengthDec1&&(n.days={},n.n3FullLengthDec1=!0,localStorage.setItem(a,JSON.stringify(n))),n}}catch(a){console.warn("Failed to parse saved state:",a)}return t==="N3"?{days:{},n3FullLengthDec1:!0}:{days:{}}}const ce=qe(),e={level:ce,examsByLevel:{},decksByLevel:{},loadingExams:!0,loadingDeck:!1,store:ge(ce),activeTab:"daily",currentExamDay:null,activeBooklet:1,timerPaused:!1,timerInterval:null,showJumpDrawer:!1,openTranscripts:{},playingQuestion:null,activeWordPopup:null,showBackupModal:!1,deckFilter:"all",deckHideMastered:!1,deckHideKatakana:!0,deckViewMode:"card",tableMaskReading:!1,tableMaskMeaning:!1,deckQueue:[],deckCursor:0,deckFlipped:!1,deckSessionReviewed:0,qDeckFilter:"all",qDeckQueue:[],qDeckCursor:0,qDeckSelected:null,qDeckRevealed:!1,qDeckTimedOut:!1,qDeckRemaining:45,qDeckTotalSec:45,qDeckTimerInterval:null,qDeckStarSlots:[null,null,null,null],qDeckShowScript:!1,qDeckSessionRight:0,qDeckSessionTotal:0};function z(){return e.examsByLevel[e.level]||[]}function fe(){return e.decksByLevel[e.level]||[]}function le(){return e.level==="N4"?90:95}async function ve(t){if(e.examsByLevel[t]){e.loadingExams=!1;return}e.loadingExams=!0,f();try{const a=t==="N4"?`./data/exams-n4.json?v=${ae}`:`./data/exams-n3.json?v=${ae}`,n=await(await fetch(a,{cache:"no-cache"})).json();e.examsByLevel[t]=n}catch(a){console.error("Failed to load exams for",t,a),e.examsByLevel[t]=[]}e.loadingExams=!1,e.activeTab==="qdeck"&&_(!0),f()}async function de(t){if(e.decksByLevel[t]){e.deckQueue.length||V(!1);return}e.loadingDeck=!0,f();try{const a=t==="N4"?`./data/deck-n4.json?v=${ae}`:`./data/deck-n3.json?v=${ae}`,n=await(await fetch(a,{cache:"no-cache"})).json();e.decksByLevel[t]=n}catch(a){console.error("Failed to load deck for",t,a),e.decksByLevel[t]=[]}e.loadingDeck=!1,V(!1),f()}function U(t){var a,i,n;if(e.store.deck||(e.store.deck={}),t&&typeof t=="object"){const r=String(t.w||"").trim();return((a=e.store.deck[r])==null?void 0:a.status)||((i=e.store.deck[t.id])==null?void 0:i.status)||"new"}return((n=e.store.deck[t])==null?void 0:n.status)||"new"}function X(t,a){e.store.deck||(e.store.deck={});const i=t&&typeof t=="object"?String(t.w||"").trim():String(t||"").trim(),n=e.store.deck[i]||{reps:0};e.store.deck[i]={status:a,reps:(n.reps||0)+1},t&&typeof t=="object"&&t.id&&(e.store.deck[t.id]=e.store.deck[i]),A()}function Z(t){var d,m;if(!t.day||!t.qNum)return!1;const a=(d=e.store.days)==null?void 0:d[t.day];if(!a||a.status!=="completed")return!1;const n=z().find(o=>o.day===t.day),r=n==null?void 0:n.questions.find(o=>o.qNum===t.qNum);return r?((m=a.answers)==null?void 0:m[t.qNum])!==r.answer:!1}function se(t){return/[\u30a0-\u30ff]/.test(String(t||""))}function V(t=!1){const a=fe();if(!a.length){e.deckQueue=[],e.deckCursor=0,e.deckFlipped=!1;return}const i=new Set;let n=a.filter(r=>{const d=String(r.w||"").replace(/^[〜～\s]+/,"").trim();if(!d||e.deckHideKatakana&&se(d)||i.has(d))return!1;i.add(d);const m=U(r),o=/[\u4e00-\u9faf]/.test(d);return e.deckHideMastered&&m==="mastered"&&e.deckFilter!=="weak"&&e.deckFilter!=="yellow"&&e.deckViewMode!=="table"?!1:e.deckFilter==="weak"?m==="struggling"||Z(r):e.deckFilter==="yellow"?m==="reviewing":e.deckFilter==="kanji"?o:e.deckFilter==="kana"?!o&&!se(d):e.deckFilter==="adverb_grammar"?r.cat==="adverb_grammar":!0});if(!t)n=[...n].sort((r,d)=>{const m=String(r.w||"").replace(/^[〜～\s]+/,""),o=String(d.w||"").replace(/^[〜～\s]+/,""),s=/[\u4e00-\u9faf]/.test(m),c=/[\u4e00-\u9faf]/.test(o);if(s!==c)return s?1:-1;if(s){const u=m.replace(/^[^\u4e00-\u9faf]+/,""),k=o.replace(/^[^\u4e00-\u9faf]+/,""),g=u.localeCompare(k,"ja");if(g!==0)return g}return m.localeCompare(o,"ja")});else{n=[...n];for(let r=n.length-1;r>0;r--){const d=Math.floor(Math.random()*(r+1));[n[r],n[d]]=[n[d],n[r]]}}e.deckQueue=n,e.deckCursor=0,e.deckFlipped=!1}function A(){try{const t=te[e.level]||te.N3;localStorage.setItem(t,JSON.stringify(e.store))}catch(t){console.warn("Failed to save state:",t)}}function oe(t){return z().find(i=>i.day===t)||null}function B(t){const a=oe(t),i=(a==null?void 0:a.format)==="full",n=(a==null?void 0:a.durationSeconds)||(e.level==="N3"?8400:1800),r=(a==null?void 0:a.totalQuestions)||(e.level==="N3"?101:20);if(!e.store.days[t])e.store.days[t]={status:"not_started",answers:{},starSlots:{},remainingSeconds:n,bookletTimers:i?{1:1800,2:4200,3:2400}:null,lastBooklet:1,lastQuestion:1,score:null,completedAt:null};else{const d=e.store.days[t];if(i&&!d.bookletTimers&&(d.bookletTimers={1:1800,2:4200,3:2400}),d.remainingSeconds>n&&(d.remainingSeconds=n),d.lastQuestion>r&&(d.lastQuestion=1),d.answers)for(const m of Object.keys(d.answers))Number(m)>r&&delete d.answers[m]}return e.store.days[t]}function xe(t,a){const i=(t==null?void 0:t.format)==="full";let n=0,r=0,d=0,m=0,o=0,s=0,c=0;const u={};for(const $ of t.questions){const P=a[$.qNum]===$.answer;if(u[$.mondaiId]||(u[$.mondaiId]={right:0,total:0}),u[$.mondaiId].total++,P&&u[$.mondaiId].right++,$.section==="vocab"||$.section==="grammar")r++,P&&n++;else if($.section==="reading"){o++;const I=i?$.mondaiId==="r-m4"?3:4:$.mondaiId==="r-m4"?12:16;P&&(m++,d+=I)}else $.section==="listening"&&(c++,P&&s++)}const k=Math.round(n/Math.max(1,r)*60),g=Math.min(60,Math.round(d)),q=Math.round(s/Math.max(1,c)*60),N=k+g+q,h=e.level==="N4"?N>=90&&k+g>=38&&q>=19:N>=95&&k>=19&&g>=19&&q>=19;return{langScore:k,readScore:g,listenScore:q,totalScore:N,passed:h,langRaw:n,langTotal:r,readRaw:m,readTotal:o,listenRaw:s,listenTotal:c,mondaiStats:u}}function G(t){const a=Math.max(0,Math.floor(t)),i=Math.floor(a/60),n=a%60;return`${String(i).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function y(t=""){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const ue=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("ja",{granularity:"word"}):null;function ne(t){return`https://jpdb.io/search?q=${encodeURIComponent(t)}&lang=english#a`}function pe(t){if(!t)return"";if(!ue)return`<a class="jp-word" href="${ne(t)}" target="_blank" rel="noopener noreferrer">${y(t)}</a>`;const a=[...ue.segment(t)];let i="";for(const n of a){const r=n.segment;if(!(n.isWordLike&&/[\u3040-\u30ff\u4e00-\u9faf]/.test(r))){i+=y(r);continue}i+=`<a class="jp-word" href="${ne(r)}" target="_blank" rel="noopener noreferrer">${y(r)}</a>`}return i}function R(t){return t?String(t).split(/(<u>[\s\S]*?<\/u>)/g).map(i=>{if(i.startsWith("<u>")&&i.endsWith("</u>")){const n=i.slice(3,-4);return`<u>${pe(n)}</u>`}return i.split(`
`).map(n=>pe(n)).join("<br/>")}).join(""):""}function Te(){const t=z();if(!t.length)return 1;for(const a of t)if(B(a.day).status==="in_progress")return a.day;for(const a of t)if(B(a.day).status!=="completed")return a.day;return t.length}let H=null;function ie(){return!document.hidden&&document.hasFocus()}function ke(t,a){var s;if((t==null?void 0:t.format)==="full"){const c=e.activeBooklet||1,u=((s=t.booklets)==null?void 0:s.find(b=>b.id===c))||{durationSeconds:1800,startQ:1,endQ:35},k=u.durationSeconds,g=a.bookletTimers?a.bookletTimers[c]??k:k,q=Math.max(0,k-g),N=a.answers||{};let h=0;const $=u.endQ-u.startQ+1;let M=0;for(let b=u.startQ;b<=u.endQ;b++)N[b]!==void 0&&(h++,c===1?b<=14?M+=33.33/14:b<=25?M+=33.33/11:M+=33.34/10:c===2?b<=57?M+=24.29/22:b>=72?M+=8.57/2:b<=67?M+=42.86/10:M+=24.28/4:b<=79?M+=25/6:b<=88?M+=35/9:M+=40/13);let P="",I=[],l=[];return c===1?(q<600?P="Booklet 1 Target: M1–M2 Kanji (by 20:00 left / 10m)":q<1200?P="Booklet 1 Target: M3 Context (by 10:00 left / 20m)":P="Booklet 1 Target: M4–M5 Synonyms/Usage (finish by 00:00)",I=[33.33,66.67],l=[{w:33.33,text:"M1–M2 漢字 · <b>by 10m</b>"},{w:33.33,text:"M3 文脈 · <b>by 20m</b>"},{w:33.34,text:"M4–M5 類義/用法 · <b>by 30m</b>"}]):c===2?(q<1020?P="⏱ TIMESTAMP 1: Grammar Q36–57 (HARD STOP at 53:00 left / 17m!)":q<1380?P="⚡ TIMESTAMP 2: Jump to M7 Flyer Q72–73 FIRST (by 47:00 left / 23m)":q<3180?P="Target: Reading M4 Short → M5 Medium Q58–67 (by 17:00 left)":P="Target: Reading M6 Long Q68–71 + Review (finish by 00:00)",I=[24.29,32.86,75.71],l=[{w:24.29,text:"文法 Q36–57 · <b>17m STOP</b>"},{w:8.57,text:"<b>M7</b> 23m"},{w:42.85,text:"短文/中文 Q58–67 · <b>by 53m</b>"},{w:24.29,text:"長文 Q68–71 · <b>by 70m</b>"}]):(q<600?P="Listening M1 Task (85% 1st-proposal trap · prefer 2/3 on ties)":q<1440?P="Listening M2–M3 Point/Gist (listen for 実は/でも · prefer 2/3)":P="Listening M4–M5 (3 OPTIONS ONLY — NEVER 4! Drop echo word)",I=[25,60],l=[{w:25,text:"M1 課題 (4択) · <b>10m</b>"},{w:35,text:"M2–M3 (4択) · <b>24m</b>"},{w:40,text:"M4–M5 (<b>3択のみ!</b>) · <b>40m</b>"}]),{totalSec:k,remSec:g,elapsed:q,totalMins:Math.round(k/60),qPct:Math.min(100,Math.round(M*10)/10),timePct:Math.min(100,q/k*100),answeredLabel:`${h} / ${$}`,targetText:P,ticks:I,zones:l}}const i=1800,n=a.remainingSeconds??1800,r=Math.max(0,i-n);let d=0,m=0;for(const c of Object.keys(a.answers||{})){const u=Number(c);m++,u>=1&&u<=7?d+=23.3333/7:u>=8&&u<=12?d+=16.6667/5:u>=13&&u<=16?d+=33.3333/4:u>=17&&u<=20&&(d+=26.6667/4)}let o="Target: 聴解 Q17–20 (Finish by 00:00 / 30m)";return r<420?o="Target: 語彙 Q1–7 (Finish by 23:00 left / 7m)":r<720?o="Target: 文法 Q8–12 (Finish by 18:00 left / 12m)":r<1320&&(o="Target: 読解 Q13–16 (Finish by 08:00 left / 22m)"),{totalSec:i,remSec:n,elapsed:r,totalMins:30,qPct:Math.min(100,Math.round(d*10)/10),timePct:Math.min(100,r/i*100),answeredLabel:`${m} / ${(t==null?void 0:t.totalQuestions)||20}`,targetText:o,ticks:[23.33,40,73.33],zones:[{w:23.33,text:"語彙 Q1–7 · <b>by 7m</b>"},{w:16.67,text:"文法 Q8–12 · <b>by 12m</b>"},{w:33.33,text:"読解 Q13–16 · <b>by 22m</b>"},{w:26.67,text:"聴解 Q17–20 · <b>by 30m</b>"}]}}function J(){if(!e.currentExamDay)return;const t=oe(e.currentExamDay);if(!t)return;const a=B(e.currentExamDay),i=ke(t,a),n=document.getElementById("live-timer-val"),r=document.getElementById("live-timer-box");n&&(n.textContent=G(i.remSec)),r&&(r.classList.toggle("paused",e.timerPaused),r.classList.toggle("urgent",i.remSec<300));const d=document.getElementById("live-time-bar-fill");d&&(d.style.width=`${i.timePct.toFixed(1)}%`,d.classList.toggle("behind",i.timePct>i.qPct+6));const m=document.getElementById("live-time-bar-label");m&&(m.textContent=`⏱ ${Math.floor(i.elapsed/60)}m / ${i.totalMins}m`);const o=document.getElementById("live-pace-target-text");o&&(o.textContent=i.targetText)}function me(t){K();const a=oe(t),i=B(t);i.status!=="completed"&&(i.status==="not_started"&&(i.status="in_progress",A()),e.timerPaused=!ie(),e.timerInterval=setInterval(()=>{if(e.activeTab!=="exam"||!e.currentExamDay)return;if(!ie()){e.timerPaused||(e.timerPaused=!0,A(),J());return}e.timerPaused&&(e.timerPaused=!1,J());const r=B(e.currentExamDay);if(r.status==="completed"){K();return}if((a==null?void 0:a.format)==="full"&&r.bookletTimers){const d=e.activeBooklet||1;r.bookletTimers[d]>0&&(r.bookletTimers[d]--,r.remainingSeconds=(r.bookletTimers[1]||0)+(r.bookletTimers[2]||0)+(r.bookletTimers[3]||0),J(),r.bookletTimers[d]%5===0&&A())}else r.remainingSeconds>0&&(r.remainingSeconds--,J(),r.remainingSeconds%5===0&&A())},1e3))}function K(){e.timerInterval&&(clearInterval(e.timerInterval),e.timerInterval=null),A()}function O(){H&&(H.pause(),H.currentTime=0,H=null),e.playingQuestion=null}document.addEventListener("visibilitychange",()=>{document.hidden?(e.timerPaused=!0,A(),J()):e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,J())});window.addEventListener("blur",()=>{e.timerPaused=!0,A(),J()});window.addEventListener("focus",()=>{!document.hidden&&e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,J())});window.addEventListener("pagehide",()=>{e.timerPaused=!0,A()});window.addEventListener("beforeunload",()=>{A()});function ye(){return new Promise(t=>{try{const a=window.AudioContext||window.webkitAudioContext;if(!a)return t();const i=new a,n=i.currentTime,r=(d,m,o)=>{const s=i.createOscillator(),c=i.createGain();s.type="sine",s.frequency.setValueAtTime(d,m),c.gain.setValueAtTime(.15,m),c.gain.exponentialRampToValueAtTime(.001,m+o),s.connect(c),c.connect(i.destination),s.start(m),s.stop(m+o)};r(659.25,n,.35),r(523.25,n+.35,.55),setTimeout(()=>{i.close().catch(()=>{}),t()},950)}catch{t()}})}async function De(t){if(e.playingQuestion===t.qNum){O(),f();return}if(O(),e.playingQuestion=t.qNum,f(),await ye(),e.playingQuestion!==t.qNum)return;const a=t.audioFile||`./audio/d${e.currentExamDay}-q${t.qNum}.mp3`,i=new Audio(a);H=i,i.onended=()=>{e.playingQuestion===t.qNum&&(e.playingQuestion=null,H=null,f())},i.onerror=()=>{e.playingQuestion=null,H=null,e.openTranscripts[t.qNum]=!0,f()};try{await i.play()}catch{e.playingQuestion=null,H=null,e.openTranscripts[t.qNum]=!0,f()}}function Me(){var N;const t=z();if(e.loadingExams||!t.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Daily Exam Papers...</b></div>`;const a=le(),i=Te(),n=t.find(h=>h.day===i)||t[0],r=B(n.day),d=Object.keys(r.answers).length;let m=0,o=0,s=0;for(const h of t){const $=B(h.day);$.status==="completed"&&$.score&&(m++,o+=$.score.totalScore,$.score.passed&&s++)}const c=m>0?Math.round(o/m):null,u=((N=t[0])==null?void 0:N.format)==="full",k=t.length;let g="";r.status==="in_progress"?g=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${n.day}">
      ▶ Resume ${e.level} Paper #${n.day} (Q${r.lastQuestion||1} · ${d}/${n.totalQuestions} · ${G(r.remainingSeconds)} left)
    </button>`:g=`<button class="btn-primary" data-action="open-exam" data-day="${n.day}">
      ▶ Start ${e.level} Paper #${n.day} (${u?"Full 140m · 101 Qs":"30 min · 20 Qs"})
    </button>`;const q=t.map(h=>{const $=B(h.day),M=Object.keys($.answers).length,P=Math.round(M/h.totalQuestions*100),I=h.day===i,l=h.format==="full";let b=l?'<span class="badge badge-not-started">Full Exam · 140 min (30m + 70m + 40m)</span>':'<span class="badge badge-not-started">Not Started · 30:00</span>',v=l?"<span>101 Qs (Booklet 1: Vocab 35 · Booklet 2: Grammar 22 + Reading 16 · Booklet 3: Listening 28)</span>":"<span>20 Questions (Vocab 7 · Grammar 5 · Reading 4 · Listening 4)</span>",T=`<button class="btn-primary" data-action="open-exam" data-day="${h.day}">${l?"Start Full Paper":"Start 30m Paper"}</button>`;if($.status==="in_progress")b=`<span class="badge badge-progress">In Progress · ${M}/${h.totalQuestions} Answered · ${G($.remainingSeconds)} left</span>`,v=`<span>Paused at Question ${$.lastQuestion||1}${l?` (Booklet ${$.lastBooklet||1})`:""} — Ready to resume anytime</span>`,T=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${h.day}">Resume (Q${$.lastQuestion||1}) →</button>`;else if($.status==="completed"&&$.score){const S=$.score;b=S.passed?`<span class="badge badge-pass">PASS 合格 · ${S.totalScore} / 180</span>`:`<span class="badge badge-fail">SCORE · ${S.totalScore} / 180 (Need ${a})</span>`,v=`<span>言語知識 <b>${S.langScore}/60</b> (${S.langRaw}/${S.langTotal}) · 読解 <b>${S.readScore}/60</b> (${S.readRaw}/${S.readTotal}) · 聴解 <b>${S.listenScore}/60</b> (${S.listenRaw}/${S.listenTotal})</span>`,T=`
          <button class="btn-secondary" data-action="open-exam" data-day="${h.day}">🎯 Review & Tips</button>
          <button class="btn-secondary" data-action="reset-day" data-day="${h.day}" title="Reset and retake this paper">Retake</button>
        `}return`
        <div class="day-card ${I?"is-current":""} ${$.status==="completed"?"is-completed":""}">
          <div class="day-left">
            <div class="day-num-box">
              <span class="d-small">${e.level} #</span>
              <span class="d-big">${h.day}</span>
            </div>
            <div class="day-info">
              <div class="day-date-row">
                <span class="day-date-title">${y(h.labelEn)}</span>
                <span class="day-date-ja">${y(h.labelJa)}</span>
                ${b}
              </div>
              <div class="day-meta-row">
                ${v}
              </div>
              <div class="day-progress-bar">
                <div class="day-progress-fill ${$.status==="completed"?"done":""}" style="width: ${$.status==="completed"?100:P}%"></div>
              </div>
            </div>
          </div>
          <div class="day-actions">
            ${T}
          </div>
        </div>
      `}).join("");return`
    <div class="hero-banner">
      <div class="hero-top">
        <div>
          <span class="hero-eyebrow">${u?`FINAL WEEK SPRINT · 11 FULL-LENGTH JLPT ${e.level} PAPERS (140 MIN · 101 QS)`:`NEXT UP · 30-MINUTE SCALED JLPT ${e.level} EXAM`}</span>
          <h1 class="hero-title">${y(n.labelEn)}（${y(n.labelJa)}）</h1>
          <p class="hero-desc">
            ${u?"Authentic 3-booklet JLPT N3 exam simulation (<b>30m Vocab + 70m Grammar/Reading + 40m Listening</b>). Do 1 booklet at a time or all 3 together—timer auto-pauses when you leave the tab, and grading unlocks full <b>Exam Strategy Tips & Elimination Reviews</b>.":"20 exam-style questions in 30 minutes. Start and stop whenever you want—timer auto-pauses when you leave the tab. Tap any Japanese word to open it in <b>jpdb.io</b>."}
          </p>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.45rem; align-items:flex-end;">
          ${g}
          <button class="btn-secondary" style="font-size:0.75rem; padding:0.3rem 0.65rem;" data-action="share-level-link">
            🔗 Copy Direct ${e.level==="N3"?"N4 (Friend)":"N3"} Link
          </button>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat-pill">
          <div class="stat-label">${e.level} PAPERS COMPLETED</div>
          <div class="stat-val">${m} / ${k} Papers</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${c!==null?`${c} / 180`:"— / 180"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">PASS RATE (≥${a}/180)</div>
          <div class="stat-val">${m>0?`${s} / ${m} Passed`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">EXAM DAY</div>
          <div class="stat-val">Sun, 6 Dec 2026</div>
        </div>
      </div>
    </div>

    <div class="days-grid">
      ${q}
    </div>

    <div class="exam-day-milestone">
      <div>
        <div style="font-size:0.75rem; font-weight:800; color:#fcd34d; letter-spacing:0.06em;">TARGET EXAM DAY · SUNDAY DEC 6</div>
        <div style="font-size:1.2rem; font-weight:900; font-family:var(--font-serif);">Sunday, 6 December 2026（12月6日・日曜日）</div>
        <div style="font-size:0.84rem; color:#d4d4d8; margin-top:0.15rem;">
          Official JLPT ${e.level} Test Day · Pass Mark: ${a} / 180 Total (Safe Raw Targets: 35/57 LK · 10/16 Reading · 19/28 Listening)
        </div>
      </div>
      <button class="btn-secondary" data-action="switch-tab" data-tab="progress">
        📈 View ${e.level} Score Trend
      </button>
    </div>
  `}function Ee(){const t=z();if(!t.length)return"";const a=t.find(l=>l.day===e.currentExamDay)||t[0],i=B(a.day),n=i.status==="completed",r=a.format==="full",d=r?e.activeBooklet||i.lastBooklet||1:null,m=Object.keys(i.answers).length,o=le();let s=null,c=null;const u=r?{vocab:{title:"第1冊：言語知識（文字・語彙）",meta:"試験時間：30分（全35問 · Q1〜Q35）"},grammar:{title:"第2冊：言語知識（文法）・読解 【文法】",meta:"目標時間：17分以内！（全22問 · Q36〜Q57）"},reading:{title:"第2冊：言語知識（文法）・読解 【読解】",meta:"目標時間：53分（全16問 · Q58〜Q73 · ※まずQ72–73 情報検索から！）"},listening:{title:"第3冊：聴解（リスニング）",meta:"試験時間：40分（全28問 · Q74〜Q101 · M4/M5は3択のみ！）"}}:{vocab:{title:"第1部：言語知識（文字・語彙）",meta:"目安時間：7分（全7問 · Q1〜Q7）"},grammar:{title:"第2部：言語知識（文法）・読解 【文法】",meta:"目安時間：5分（全5問 · Q8〜Q12）"},reading:{title:"第2部：言語知識（文法）・読解 【読解】",meta:"目安時間：10分（全4問 · Q13〜Q16）"},listening:{title:"第3部：聴解（リスニング）",meta:"目安時間：8分（全4問 · Q17〜Q20）"}},k=r?a.questions.filter(l=>l.booklet===d):a.questions;let g="";for(const l of k){if(l.section!==s){s=l.section;const D=u[l.section];g+=`
        <div class="section-divider-banner" id="sec-${l.section}">
          <span>${y(D.title)}</span>
          <span style="font-size:0.78rem; font-weight:600; color:#d4d4d8;">${y(D.meta)}</span>
        </div>
      `}if(l.mondaiId!==c&&(c=l.mondaiId,g+=`
        <div class="mondai-header">
          ${R(l.mondaiTitle)}
        </div>
      `),l.passageText||l.passageTable){const D=l.passageTitle?`<div class="passage-title-bar">${R(l.passageTitle)}</div>`:"",C=l.passageLabel?`<b>${y(l.passageLabel)}</b> `:"",j=(l.passageText||"").split(/\n\n+/).filter(Boolean).map((w,x)=>`<p class="passage-paragraph">${x===0?C:""}${R(w)}</p>`).join("");let L="";if(l.passageTable){const w=l.passageTable.headers.map(F=>`<th>${R(F)}</th>`).join(""),x=l.passageTable.rows.map(F=>`<tr>${F.map(W=>`<td>${R(W)}</td>`).join("")}</tr>`).join("");L=`
          <div class="info-table-wrap">
            <table class="info-table">
              <thead><tr>${w}</tr></thead>
              <tbody>${x}</tbody>
            </table>
          </div>
        `}const p=l.passageNotes?`<div class="passage-notes">${R(l.passageNotes)}</div>`:"";g+=`
        <div class="reading-passage-box style-${l.passageStyle||"essay"}">
          ${D}
          ${j}
          ${L}
          ${p}
        </div>
      `}let b="";if(l.section==="listening"){const D=e.playingQuestion===l.qNum,C=n||!!e.openTranscripts[l.qNum],j=l.audioFile||`./audio/d${a.day}-q${l.qNum}.mp3`,L=(l.dialogue||[]).map(p=>`
          <div class="dialogue-line">
            <span class="speaker-tag">${p.speaker==="M"?"男 (Male)":"女 (Female)"}</span>
            ${R(p.text)}
          </div>
        `).join("");b=`
        <div class="listening-box">
          <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
            🎧 <b>状況：</b>${R(l.listeningIntro)}
          </div>
          <div class="listening-controls">
            <button class="btn-audio ${D?"playing":""}" data-action="play-audio" data-qnum="${l.qNum}">
              ${D?"⏹ 音声を停止 (Stop Audio)":"▶ 会話音声を再生 (Play Dialogue MP3)"}
            </button>
            <audio controls preload="none" src="${y(j)}" style="height:32px; max-width:240px;"></audio>
            <button class="btn-secondary" data-action="toggle-script" data-qnum="${l.qNum}">
              ${C?"スクリプトを隠す (Hide Text)":"📖 スクリプトを見る (Show Dialogue Text)"}
            </button>
          </div>
          ${C?`<div class="dialogue-transcript">
                  ${L}
                </div>`:""}
        </div>
      `}let v="";if(l.type==="star"){const D=i.starSlots[l.qNum]||[null,null,null,null],C=[0,1,2,3].map(L=>{const p=L+1===l.starPosition,w=D[L],x=w!=null?`${w+1}. ${l.options[w]}`:p?"★":`Slot ${L+1}`;return`<span class="star-slot ${p?"is-star":""}" data-action="clear-star-slot" data-qnum="${l.qNum}" data-slot="${L}" title="Tap to clear slot">${y(x)}</span>`}).join(""),j=l.options.map((L,p)=>`<button class="btn-secondary" style="padding:0.22rem 0.55rem; font-size:0.78rem;" data-action="add-star-frag" data-qnum="${l.qNum}" data-optidx="${p}">+${p+1}: ${y(L)}</button>`).join(" ");v=`
        <div class="star-builder-box">
          <div style="font-size:0.75rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.3rem;">
            ★ Sentence Scramble Helper (Tap fragments below to test order; slot ${l.starPosition} is ★):
          </div>
          <div class="star-slots-row">
            <span>${R(l.prefix)}</span>
            ${C}
            <span>${R(l.suffix)}</span>
          </div>
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
            ${j}
            <button class="btn-secondary" style="padding:0.22rem 0.5rem; font-size:0.72rem;" data-action="reset-star" data-qnum="${l.qNum}">Clear</button>
          </div>
        </div>
      `}const T=i.answers[l.qNum],S=l.options.every(D=>D.length<=16)?"compact-grid":"";!n&&l.hideTargetReading&&l.targetWord;const Q=l.options.map((D,C)=>{const j=T===C;let L=j?"selected":"";n&&(C===l.answer?L="graded-correct":j&&C!==l.answer&&(L="graded-wrong"));const p=l.mondaiId==="v-m1"?y(D):R(D,{qNum:l.qNum});return`
          <div class="option-row ${L}">
            <button
              type="button"
              class="option-bubble"
              data-action="select-option"
              data-qnum="${l.qNum}"
              data-optidx="${C}"
              aria-label="Select choice ${C+1}"
            >
              ${C+1}
            </button>
            <div class="option-text">
              ${p}
            </div>
            ${n?C===l.answer?'<span class="badge badge-pass">✓ 正解</span>':j?'<span class="badge badge-fail">✗ 選択</span>':"":`<button type="button" class="option-select-Action" data-action="select-option" data-qnum="${l.qNum}" data-optidx="${C}">
                    ${j?"✓ Chosen":"Select"}
                  </button>`}
          </div>
        `}).join("");let E="";if(n){const D=T===l.answer,C=l.optionReasons||[],j=l.options.map((L,p)=>{const w=p===l.answer,x=T===p&&!w,F=w?"elim-correct":x?"elim-user-wrong":"",W=x?' <span class="badge badge-fail" style="margin-left:0.35rem;">✗ Your Pick</span>':w&&T===p?' <span class="badge badge-pass" style="margin-left:0.35rem;">✓ Your Pick</span>':"",Se=C[p]||(w?"✓ Correct choice.":"✗ Distractor.");return`
            <div class="elimination-item ${F}">
              <div>
                <b>Choice ${p+1}: 「${y(L.replace(/<\/?u>/g,""))}」</b>${W}
              </div>
              <div style="margin-top:0.15rem; color:#27272a;">
                ${y(Se)}
              </div>
            </div>
          `}).join("");E=`
        <div class="explanation-box ${D?"is-correct":"is-wrong"}">
          <div style="font-size:0.92rem; margin-bottom:0.35rem;">
            <b>${D?`✓ Correct (正解：選択肢 ${l.answer+1})`:T!==void 0?`✗ Incorrect (You picked ${T+1} · Correct Answer: Choice ${l.answer+1})`:`✗ Unanswered (Correct Answer: Choice ${l.answer+1})`}</b>
          </div>
          <div>${y(l.explanation)}</div>
          ${l.strategyTip?`<div class="strategy-tip-banner">${y(l.strategyTip)}</div>`:""}
          <div class="elimination-list">
            <div class="elimination-title">🔍 Process of Elimination (消去法 — Why 1–${l.options.length} Are Right or Wrong):</div>
            ${j}
          </div>
        </div>
      `}g+=`
      <div class="question-block" id="q-block-${l.qNum}">
        ${b}
        <div class="question-prompt-row">
          <span class="q-number-box">${l.qNum}</span>
          <div class="q-prompt-text">
            ${R(l.prompt)}
          </div>
        </div>
        ${v}
        <div class="options-list ${S}">
          ${Q}
        </div>
        ${E}
      </div>
    `}let q="";if(e.showJumpDrawer){const l=(v,T,S)=>{let Q="";for(let E=T;E<=S;E++){const D=a.questions[E-1];if(!D)continue;const C=i.answers[E];let j=C!==void 0?"answered":"";n&&(j=C===D.answer?"correct":"wrong"),Q+=`<button class="q-jump-pill ${j}" data-action="jump-to-q" data-qnum="${E}">${E}</button>`}return`
        <div class="q-jump-section-label">${y(v)}</div>
        <div class="q-jump-grid">${Q}</div>
      `};q=`
      <div class="q-jump-drawer">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
          <b style="font-size:0.86rem;">Question Navigator (Tap to Jump · Progress Saved Automatically)</b>
          <button class="btn-secondary" style="padding:0.2rem 0.55rem;" data-action="toggle-jump-drawer">Close ✕</button>
        </div>
        ${r?`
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
    `}let N="";if(n&&i.score){const l=i.score,b=l.mondaiStats||{},v=[];r&&(l.readRaw<10&&v.push(`<b>Reading Bottleneck (${l.readRaw}/16 raw — Safe Pass Target: ≥10/16):</b> Reading is the #1 N3 fail point (~3.5–4 scaled pts per question!). Enforce the <b>Minute-17 Hard Stop on Grammar</b> so you always keep 53 minutes for Reading.`),b["r-m7"]&&b["r-m7"].right<b["r-m7"].total&&v.push(`<b>Missed Flyer Points (M7 情報検索: ${b["r-m7"].right}/${b["r-m7"].total}):</b> Jump to M7 <b>FIRST at Minute 17</b> while fresh (~8 easy scaled pts!). Extract the 3–4 constraints first, then always read the <b>※ / ただし</b> footnotes.`),b["v-m1"]&&b["v-m1"].right<b["v-m1"].total-1&&v.push(`<b>Kanji Reading 2×2 Grids (M1: ${b["v-m1"].right}/${b["v-m1"].total}):</b> 5/8 questions are exact <b>2×2 grids</b> (Left Kanji × Right Kanji). Solve the ONE kanji you know from speaking to kill 2 options instantly, and watch long vs. short vowels (う/い).`),b["g-m2"]&&b["g-m2"].right<b["g-m2"].total-1&&v.push(`<b>★ Sentence Scramble (M2: ${b["g-m2"].right}/${b["g-m2"].total}):</b> Lock Slot 4 (Right Boundary) & Slot 1 (Left Boundary) first, then fuse any 2-tile fixed frame. Remember ★ sits in Slot 3 ~92% of the time on real N3.`),b["l-問題1"]&&b["l-問題1"].right<b["l-問題1"].total-1&&v.push(`<b>Listening M1 Reversals (${b["l-問題1"].right}/${b["l-問題1"].total}):</b> The 1st action chronologically proposed in the dialogue is <b>wrong 85% of the time</b>. Lock onto <b>まず / 〜てから / その前に</b> — don't blindly pick the last thing mentioned at the end!`),b["l-問題5"]&&b["l-問題5"].right<b["l-問題5"].total-2&&v.push(`<b>Listening M5 Quick Response (${b["l-問題5"].right}/${b["l-問題5"].total}):</b> Immediately cross out any reply awkwardly repeating a content word from the prompt (<b>86% wrong</b>), rest your finger over Column 4 (3 options only!), and trust your spoken ear.`),v.length===0&&v.push("<b>Strong Paper!</b> You cleared the core accuracy targets across sections. Review any red-flagged questions below using each question's <b>🎯 Strategy Tip</b> and <b>Process of Elimination</b>."));const T=r?`
        <div class="coaching-summary-box">
          <h3>🎯 Post-Exam Strategy & Gaming Review (Based on Your Mistakes)</h3>
          <ul>
            ${v.map(S=>`<li>${S}</li>`).join("")}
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
      `:"";N=`
      <div class="score-report-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <span class="badge ${l.passed?"badge-pass":"badge-fail"}" style="font-size:0.82rem; padding:0.22rem 0.65rem;">
              ${l.passed?`合格圏 (PASSED · ≥${o}/180)`:`不合格圏 (BELOW ${o}/180 PASS THRESHOLD)`}
            </span>
            <h2 style="margin:0.35rem 0 0; font-family:var(--font-serif); font-size:1.5rem;">
              JLPT ${e.level} 総合得点：${l.totalScore} / 180 点
            </h2>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button class="btn-secondary" data-action="switch-tab" data-tab="progress">📈 View Score Graph</button>
            <button class="btn-secondary" data-action="reset-day" data-day="${a.day}">Retake Paper</button>
          </div>
        </div>
        <div class="score-sections-grid">
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">言語知識（文字・語彙・文法）</div>
            <div style="font-size:1.25rem; font-weight:900;">${l.langScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${l.langScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${l.langRaw}/${l.langTotal}${r?" (Safe ≥35)":""} · ${l.langScore>=19?"✓ ≥19":"✗ <19"}
            </div>
          </div>
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">読解（Reading Comprehension）</div>
            <div style="font-size:1.25rem; font-weight:900;">${l.readScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${l.readScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${l.readRaw}/${l.readTotal}${r?" (Safe ≥10)":""} · ${l.readScore>=19?"✓ ≥19":"✗ <19"}
            </div>
          </div>
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">聴解（Listening）</div>
            <div style="font-size:1.25rem; font-weight:900;">${l.listenScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${l.listenScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${l.listenRaw}/${l.listenTotal}${r?" (Safe ≥19)":""} · ${l.listenScore>=19?"✓ ≥19":"✗ <19"}
            </div>
          </div>
        </div>
        ${T}
      </div>
    `}const h=ke(a,i),$=h.timePct>h.qPct+6,M=h.ticks.map(l=>`<div class="pacing-tick" style="left:${l}%;"></div>`).join(""),P=h.zones.map(l=>`<div class="pacing-zone-item" style="width:${l.w}%;">${l.text}</div>`).join("");let I="";return r&&a.booklets&&(I=`<div class="booklet-switcher-row">${a.booklets.map(v=>{let T=0;const S=v.endQ-v.startQ+1;for(let E=v.startQ;E<=v.endQ;E++)i.answers[E]!==void 0&&T++;const Q=v.id===1?"1. Vocab 30m":v.id===2?"2. Gram+Read 70m":"3. Listen 40m";return`<button type="button" class="booklet-tab-btn ${d===v.id?"active":""}" data-action="switch-booklet" data-booklet="${v.id}">${Q} (${T}/${S})</button>`}).join("")}${d===2?'<button type="button" class="booklet-tab-btn m7-jump-btn" data-action="jump-to-q" data-qnum="72">⚡ Jump to M7 Flyer (Q72–73)</button>':""}</div>`),`
    <div class="exam-sticky-bar">
      <div class="exam-sticky-top-row">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-secondary" data-action="pause-and-exit" title="Save progress and return to Daily List">
            ← Save & Exit
          </button>
          <span style="font-weight:800; font-size:0.88rem;">${e.level} #${a.day} (${y(a.labelJa)})</span>
          ${n?"":`<span id="live-pace-target-text" style="font-size:0.72rem; font-weight:700; color:var(--accent); background:var(--accent-bg); padding:0.12rem 0.45rem; border-radius:4px;">${y(h.targetText)}</span>`}
        </div>

        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          ${n?'<span class="badge badge-pass">Graded · Review & Tips</span>':`
            <div id="live-timer-box" class="timer-box ${e.timerPaused?"paused":""} ${h.remSec<300?"urgent":""}" title="Timer automatically pauses when you switch tabs or close the browser">
              <span>⏱</span>
              <span id="live-timer-val">${G(h.remSec)}</span>
            </div>
          `}
          <button class="btn-secondary" data-action="toggle-jump-drawer">
            📋 ${m}/${a.totalQuestions} Qs
          </button>
          ${n?"":`<button class="btn-primary" style="padding:0.45rem 0.85rem; font-size:0.82rem;" data-action="grade-exam">
                  ✓ Finish & Grade
                </button>`}
        </div>
      </div>

      ${I}

      ${n?"":`
        <div class="dual-pacing-wrap">
          <div class="pacing-row">
            <div class="pacing-label">✓ Questions<br/><b>${h.answeredLabel} Done</b></div>
            <div class="pacing-track" title="Your Question Progress aligned with section time weights">
              ${M}
              <div class="pacing-fill-questions" style="width:${h.qPct}%;"></div>
            </div>
          </div>

          <div class="pacing-row">
            <div class="pacing-label">⏱ Time Pace<br/><b id="live-time-bar-label">⏱ ${Math.floor(h.elapsed/60)}m / ${h.totalMins}m</b></div>
            <div class="pacing-track" title="Time Pacing with Section Deadlines">
              ${M}
              <div id="live-time-bar-fill" class="pacing-fill-time ${$?"behind":""}" style="width:${h.timePct.toFixed(1)}%;"></div>
            </div>
          </div>

          <div class="pacing-zones-legend">
            ${P}
          </div>
        </div>
      `}
    </div>

    ${q}
    ${N}

    <div class="exam-booklet">
      <div class="booklet-cover-banner">
        <div class="b-series">${r?`2026年12月6日対策 · 本試験フル実戦模試（第${a.day}回 / 全${t.length}回 · 140分・全101問）`:`2026年12月6日対策 · 30分短縮実戦模試（第${a.day}回 / 全${t.length}回 · 全20問）`}</div>
        <div class="b-level">日本語能力試験 ${e.level}（${y(a.labelJa)}）</div>
        <div class="b-meta">
          💡 <b>Tap any Japanese word</b> to open it in <b>jpdb.io</b>. Tap the numbered circle <b>(1–4)</b> to choose your answer. ${r&&d===2?"<b>⚡ Booklet 2 Plan:</b> Stop Grammar at 17m → Jump to M7 Flyer (Q72–73) first!":""}
        </div>
      </div>

      ${g}

      ${r&&d<3?`
        <div style="margin-top:1.5rem; padding-top:1rem; border-top:2px dashed #27272a; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem;">
          <b>Finished Booklet ${d}?</b>
          <button class="btn-primary" data-action="switch-booklet" data-booklet="${d+1}">
            Next: Open Booklet ${d+1} →
          </button>
        </div>
      `:""}

      ${n?"":`
        <div style="margin-top:1.5rem; padding-top:1.25rem; border-top:2px solid #18181b; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <b>Total Answered: ${m} / ${a.totalQuestions} questions</b>
            <div style="font-size:0.8rem; color:var(--ink-muted);">
              Not finished yet? Tap "Save & Pause for Later" to stop now and resume your remaining booklets later today.
            </div>
          </div>
          <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
            <button class="btn-secondary" data-action="pause-and-exit">⏸ Save & Pause for Later</button>
            <button class="btn-primary" data-action="grade-exam">✓ Complete & Grade Paper #${a.day}</button>
          </div>
        </div>
      `}
    </div>
  `}function Ce(){const t=z();if(e.loadingExams||!t.length)return`<div class="hero-banner"><b>Loading ${e.level} Score Progress...</b></div>`;const a=le(),i=t.map(p=>({exam:p,state:B(p.day)})).filter(p=>p.state.status==="completed"&&p.state.score),n=i.length,r=n>0?i[n-1].state.score.totalScore:null,d=n>0?Math.max(...i.map(p=>p.state.score.totalScore)):null,m=n>0?Math.round(i.reduce((p,w)=>p+w.state.score.totalScore,0)/n):null,o=Math.max(2,t.length),s=760,c=260,u=44,k=24,g=22,q=38,N=s-u-k,h=c-g-q,$=p=>u+(p-1)/(o-1)*N,M=(p,w=180)=>g+h-p/w*h,I=[0,60,a,120,180].map(p=>{const w=M(p,180),x=p===a;return`
        <line x1="${u}" y1="${w}" x2="${s-k}" y2="${w}"
          stroke="${x?"#15803d":"#d6d3c9"}"
          stroke-width="${x?"2":"1"}"
          stroke-dasharray="${x?"6,4":"none"}" />
        <text x="${u-8}" y="${w+4}" text-anchor="end" font-size="11" font-weight="${x?"800":"600"}" fill="${x?"#15803d":"#52525b"}">${p}</text>
      `}).join(""),b=(t.length<=12?t.map(p=>p.day):[1,5,10,15,20,25,30,t.length]).map(p=>{const w=$(p),x=t[p-1];if(!x)return"";const F=t.length<=12?`#${p} (${x.tag||""})`:`D${p} (${x.labelJa.replace(/（.*）/,"")})`;return`
        <line x1="${w}" y1="${g}" x2="${w}" y2="${g+h}" stroke="#ece9df" stroke-width="1" />
        <text x="${w}" y="${c-12}" text-anchor="middle" font-size="10" font-weight="700" fill="#52525b">${y(F)}</text>
      `}).join(""),v=i.map(p=>`${$(p.exam.day)},${M(p.state.score.totalScore,180)}`).join(" "),T=i.map(p=>{const w=$(p.exam.day),x=M(p.state.score.totalScore,180),F=p.state.score.passed;return`
        <circle cx="${w}" cy="${x}" r="5.5" fill="${F?"#15803d":"#b45309"}" stroke="#ffffff" stroke-width="2" />
        <text x="${w}" y="${x-9}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#18181b">${p.state.score.totalScore}</text>
      `}).join(""),Q=[0,19,30,45,60].map(p=>{const w=M(p,60),x=p===19;return`
        <line x1="${u}" y1="${w}" x2="${s-k}" y2="${w}"
          stroke="${x?"#b91c1c":"#d6d3c9"}"
          stroke-width="${x?"1.8":"1"}"
          stroke-dasharray="${x?"5,4":"none"}" />
        <text x="${u-8}" y="${w+4}" text-anchor="end" font-size="11" font-weight="${x?"800":"600"}" fill="${x?"#b91c1c":"#52525b"}">${p}</text>
      `}).join(""),E=i.map(p=>`${$(p.exam.day)},${M(p.state.score.langScore,60)}`).join(" "),D=i.map(p=>`${$(p.exam.day)},${M(p.state.score.readScore,60)}`).join(" "),C=i.map(p=>`${$(p.exam.day)},${M(p.state.score.listenScore,60)}`).join(" "),j=i.map(p=>{const w=$(p.exam.day);return`
        <circle cx="${w}" cy="${M(p.state.score.langScore,60)}" r="4" fill="#1d4ed8" />
        <circle cx="${w}" cy="${M(p.state.score.readScore,60)}" r="4" fill="#b45309" />
        <circle cx="${w}" cy="${M(p.state.score.listenScore,60)}" r="4" fill="#15803d" />
      `}).join(""),L=i.length===0?`<tr><td colspan="7" style="text-align:center; padding:1.25rem; color:var(--ink-muted);">No completed ${e.level} daily exams yet. Complete Day 1 to see your score plotted here!</td></tr>`:i.slice().reverse().map(({exam:p,state:w})=>{const x=w.score,F=p.durationSeconds||1800,W=G(F-Math.min(F,w.remainingSeconds||0));return`
              <tr>
                <td><b>${e.level} #${p.day}</b> (${y(p.labelJa)})</td>
                <td><b>${x.totalScore} / 180</b></td>
                <td>${x.langScore} / 60</td>
                <td>${x.readScore} / 60</td>
                <td>${x.listenScore} / 60</td>
                <td>${W}</td>
                <td>
                  <span class="badge ${x.passed?"badge-pass":"badge-fail"}">${x.passed?"PASS":"FAIL"}</span>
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
            Track your ${e.level} scaled score out of 180 across all ${t.length} papers leading up to the exam on Sunday, 6 December.
          </p>
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button class="btn-secondary" data-action="toggle-backup-modal">💾 Backup / Restore ${e.level}</button>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat-pill">
          <div class="stat-label">${e.level} COMPLETED</div>
          <div class="stat-val">${n} / ${t.length}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">LATEST SCORE</div>
          <div class="stat-val">${r!==null?`${r} / 180`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">BEST SCORE</div>
          <div class="stat-val">${d!==null?`${d} / 180`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${m!==null?`${m} / 180`:"—"}</div>
        </div>
      </div>
    </div>

    <div class="chart-card">
      <h2 class="chart-title">JLPT ${e.level} Total Scaled Score Over Time (0 – 180 Points)</h2>
      <p class="chart-sub">Green dashed line = <b>${a} / 180 Official JLPT ${e.level} Overall Pass Threshold (合格ライン)</b></p>
      <div class="svg-chart-wrap">
        <svg viewBox="0 0 ${s} ${c}" width="100%" style="min-width:520px; display:block;">
          ${I}
          ${b}
          ${i.length>=2?`<polyline fill="none" stroke="#18181b" stroke-width="3" points="${v}" />`:""}
          ${T}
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
        <svg viewBox="0 0 ${s} ${c}" width="100%" style="min-width:520px; display:block;">
          ${Q}
          ${b}
          ${i.length>=2?`
            <polyline fill="none" stroke="#1d4ed8" stroke-width="2.2" points="${E}" />
            <polyline fill="none" stroke="#b45309" stroke-width="2.2" points="${D}" />
            <polyline fill="none" stroke="#15803d" stroke-width="2.2" points="${C}" />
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
            ${L}
          </tbody>
        </table>
      </div>
    </div>
  `}function Qe(){const t=fe();if(e.loadingDeck||!t.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Unlimited Exam Word Deck...</b></div>`;let a=0,i=0,n=0,r=0;for(const s of t){if(e.deckHideKatakana&&se(s.w))continue;!/[\u4e00-\u9faf]/.test(s.w)&&!se(s.w)&&r++;const c=U(s);c==="mastered"?a++:c==="struggling"||Z(s)?i++:c==="reviewing"&&n++}const d=e.deckQueue,m=d.length>0?d[e.deckCursor%d.length]:null;let o="";if(!m)o=`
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
    `;else if(e.deckViewMode==="table"){const s=d.map(c=>{const u=U(c),k=u==="struggling"||Z(c),g=/[\u4e00-\u9faf]/.test(c.w);return`
          <tr class="${u==="mastered"?"row-mastered":k?"row-struggling":u==="reviewing"?"row-reviewing":""}" id="tbl-row-${c.id}">
            <td class="cell-word">
              <div class="td-word-stack">
                <span class="td-word-kanji">
                  <a class="jp-word" href="${ne(c.w)}" target="_blank" rel="noopener noreferrer">${y(c.w)}</a>
                </span>
                ${g&&c.r&&c.r!==c.w?`<span class="td-word-faint-hira" data-action="reveal-masked-cell" title="Tap to darken reading">${y(c.r)}</span>`:""}
              </div>
            </td>
            <td class="cell-rate">
              <div class="mini-rate-group">
                <button type="button" class="mini-rate-btn ${k?"active":""}" data-action="rate-table-row" data-cid="${c.id}" data-word="${y(c.w)}" data-status="struggling" title="Red · Weak">🔴</button>
                <button type="button" class="mini-rate-btn ${u==="reviewing"?"active":""}" data-action="rate-table-row" data-cid="${c.id}" data-word="${y(c.w)}" data-status="reviewing" title="Amber · Good">🟡</button>
                <button type="button" class="mini-rate-btn ${u==="mastered"?"active":""}" data-action="rate-table-row" data-cid="${c.id}" data-word="${y(c.w)}" data-status="mastered" title="Green · Mastered">🟢</button>
              </div>
            </td>
            <td class="cell-kparts td-kparts-cell">${y(c.km||"かな語 (Kana)")}</td>
            <td class="cell-meaning td-meaning-cell">${y(c.m)}</td>
          </tr>
        `}).join("");o=`
      <div class="deck-table-container">
        <table class="deck-compact-table">
          <thead>
            <tr>
              <th class="col-word">漢字 (${d.length}) · <span style="opacity:0.65; font-weight:600;">Swipe ➔ for Meaning</span></th>
              <th class="col-rate">🔴 🟡 🟢</th>
              <th class="col-kparts">漢字のパーツ (Kanji Parts)</th>
              <th class="col-meaning">英語の意味 (Definition)</th>
            </tr>
          </thead>
          <tbody>
            ${s}
          </tbody>
        </table>
      </div>
    `}else{const s=U(m),c=Z(m),u=m.day?`${e.level} · Day ${m.day} Paper (Q${m.qNum})`:`JLPT ${e.level} Core Exam Bank`;let k='<span class="badge badge-not-started">New Card</span>';s==="mastered"?k='<span class="badge badge-pass">🟢 Mastered</span>':s==="struggling"||c?k=`<span class="badge badge-fail">🔴 ${c?"Missed in Paper":"Struggling / Again"}</span>`:s==="reviewing"&&(k='<span class="badge badge-progress">🟡 Reviewing</span>');const g=ne(m.w);o=`
      <div class="anki-card" data-action="flip-anki-card" title="Tap anywhere on card to flip">
        <div>
          <div class="anki-card-top">
            <span style="font-size:0.72rem; font-weight:800; color:var(--ink-muted);">
              ${e.deckCursor%d.length+1}/${d.length} · ${y(u)} · 🟢${a} 🔥${i}
            </span>
            <div style="display:flex; gap:0.35rem; align-items:center;">
              ${k}
            </div>
          </div>

          <div class="anki-word-front">${y(m.w)}</div>

          ${m.ja?`<div class="anki-sentence-front">
                  ${R(m.ja)}
                </div>`:""}
        </div>

        ${e.deckFlipped?`
          <div class="anki-back-reveal">
            <div class="anki-reading-back">【 ${y(m.r)} 】</div>
            <div class="anki-meaning-back">${y(m.m)}</div>
            ${m.km?`<div class="anki-kanji-parts-back">漢字: ${y(m.km)}</div>`:""}
            ${m.en?`<div class="anki-note-back"><b>Context:</b> ${y(m.en)}</div>`:""}
            ${m.note?`<div class="anki-note-back"><b>💡 Note:</b> ${y(m.note)}</div>`:""}
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-top:0.15rem;">
              <a class="btn-jpdb" style="padding:0.32rem 0.7rem; font-size:0.78rem;" href="${g}" target="_blank" rel="noopener noreferrer">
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
          📚 All (${d.length})
        </button>
        <button type="button" class="deck-filter-pill ${e.deckFilter==="weak"?"active":""}" data-action="set-deck-filter" data-filter="weak">
          🔴 Weak (${i})
        </button>
        <button type="button" class="deck-filter-pill ${e.deckFilter==="yellow"?"active":""}" data-action="set-deck-filter" data-filter="yellow">
          🟡 Yellow / Good (${n})
        </button>
        <button type="button" class="deck-filter-pill ${e.deckFilter==="kana"?"active":""}" data-action="set-deck-filter" data-filter="kana">
          あ Kana / Adverbs (${r})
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

      ${o}
    </div>
  `}function Re(t){if(!t)return 45;const a=t.mondaiId||"";return a==="v-m1"||a==="v-m2"?30:a==="v-m3"||a==="v-m4"||a==="v-m5"?50:a==="g-m1"?40:a==="g-m2"?60:a==="g-m3"?75:a==="r-m4"?150:a==="r-m5"||a==="r-m7"?180:a==="r-m6"?210:a==="l-問題1"||a==="l-問題2"||a==="l-問題3"?90:a==="l-問題4"||a==="l-問題5"?45:60}function Pe(t){if(t.strategyTip)return t.strategyTip;const a=t.mondaiId||"";return a==="v-m1"||a==="v-m2"?"🎯 2×2 Grid Split: Solve the Left Kanji vs Right Kanji separately—knowing just 1 kanji cuts to 50/50. Watch long vs short vowels (う/い).":a==="v-m3"||a==="v-m4"||a==="v-m5"?"🎯 Collocation & Paraphrase: Test the particle/verb collocation aloud mentally; in M4 prefer simpler native Japanese (和語) and distrust shared-kanji bait.":a==="g-m1"?"🎯 Connection (接続) First: Check left/right form attachment (Noun+の, V plain, ます-stem) before translating — eliminates ~50% immediately.":a==="g-m2"?"🎯 ★ Scramble Solver: Anchor Slot 4 (Right Boundary) & Slot 1 (Left Boundary) first, then fuse any 2-tile fixed frame.":a==="g-m3"?"🎯 Passage Cloze: Check the sentence right before the blank for この/その, and match the narrator viewpoint (〜てきた / 〜てくれる).":a==="r-m7"?"🎯 Flyer Protocol: Extract the person's 3–4 constraints first, cut 2 table rows, and ALWAYS check the ※ / ただし footnotes!":t.section==="reading"?"🎯 Reading Pivot GPS: Read Question Stem FIRST → locate 確かに A (Trap) → しかし / でも / つまり B (Answer). Match the paraphrase, kill unmentioned truisms.":a==="l-問題1"||a==="l-問題2"?"🎯 Listening Pivot: 1st action chronologically proposed in M1 is wrong 85% of the time; lock onto まず / 〜てから / 実は / でも. Blind tie-break: 2 or 3 (58.8%).":a==="l-問題4"||a==="l-問題5"?"🎯 Listening 3-Option ONLY (NEVER 4!): In M4 check who the arrow points to; in M5 cross out any reply repeating a content word from the prompt (86% wrong!).":"🎯 Exam Strategy: Use process of elimination (消去法) first; on blind ties inside the same 問題, avoid repeating your previous answer."}function he(){const t=z(),a=[];for(const i of t){const n={};for(const r of i.questions)r.passageGroupId&&(r.passageText||r.passageTable)&&(n[r.passageGroupId]={passageTitle:r.passageTitle||null,passageStyle:r.passageStyle||"essay",passageText:r.passageText||null,passageTable:r.passageTable||null,passageNotes:r.passageNotes||null});for(const r of i.questions){const d=r.passageGroupId?n[r.passageGroupId]:null;a.push({...r,uid:`${e.level}-p${i.day}-q${r.qNum}`,paperDay:i.day,paperLabel:i.labelEn,passageTitle:r.passageTitle||(d==null?void 0:d.passageTitle)||null,passageStyle:r.passageStyle||(d==null?void 0:d.passageStyle)||"essay",passageText:r.passageText||(d==null?void 0:d.passageText)||null,passageTable:r.passageTable||(d==null?void 0:d.passageTable)||null,passageNotes:r.passageNotes||(d==null?void 0:d.passageNotes)||null})}}return a}function $e(t){return e.store.qDeck||(e.store.qDeck={}),e.store.qDeck[t]||null}function Ne(t,a){e.store.qDeck||(e.store.qDeck={});const i=e.store.qDeck[t]||{reps:0};e.store.qDeck[t]={result:a?"right":"wrong",reps:(i.reps||0)+1},A()}function Y(){e.qDeckTimerInterval&&(clearInterval(e.qDeckTimerInterval),e.qDeckTimerInterval=null)}function be(){const t=document.getElementById("qdeck-timer-val"),a=document.getElementById("qdeck-timer-box"),i=document.getElementById("qdeck-timer-fill"),n=e.qDeckRemaining,r=Math.max(1,e.qDeckTotalSec),d=Math.max(0,Math.min(100,n/r*100));t&&(t.textContent=G(n)),a&&(a.classList.toggle("urgent",n<=10),a.classList.toggle("paused",!ie())),i&&(i.style.width=`${d.toFixed(1)}%`,i.classList.toggle("warn",d<=40&&d>18),i.classList.toggle("danger",d<=18))}function we(t=!1){Y();const a=e.qDeckQueue;if(!a.length)return;const i=a[e.qDeckCursor%a.length];if(e.qDeckRevealed)return;e.qDeckRevealed=!0,e.qDeckTimedOut=t;const n=e.qDeckSelected===i.answer;e.qDeckSessionTotal++,n&&e.qDeckSessionRight++,Ne(i.uid,n),f()}function ee(){Y(),O();const t=e.qDeckQueue;if(e.qDeckSelected=null,e.qDeckRevealed=!1,e.qDeckTimedOut=!1,e.qDeckStarSlots=[null,null,null,null],e.qDeckShowScript=!1,!t.length){e.qDeckTotalSec=45,e.qDeckRemaining=45;return}const a=t[e.qDeckCursor%t.length],i=Re(a);e.qDeckTotalSec=i,e.qDeckRemaining=i,e.qDeckTimerInterval=setInterval(()=>{if(e.activeTab!=="qdeck"||e.qDeckRevealed){Y();return}if(!ie()){be();return}e.qDeckRemaining>0&&(e.qDeckRemaining--,be(),e.qDeckRemaining<=0&&we(!0))},1e3)}function _(t=!0){let i=he().filter(n=>{if(e.qDeckFilter==="reading")return n.section==="reading";if(e.qDeckFilter==="grammar")return n.section==="grammar";if(e.qDeckFilter==="vocab")return n.section==="vocab";if(e.qDeckFilter==="listening")return n.section==="listening";if(e.qDeckFilter==="missed"){const r=$e(n.uid);return r&&r.result==="wrong"}return!0});if(t){i=[...i];for(let n=i.length-1;n>0;n--){const r=Math.floor(Math.random()*(n+1));[i[n],i[r]]=[i[r],i[n]]}}e.qDeckQueue=i,e.qDeckCursor=0,e.activeTab==="qdeck"&&ee()}function Le(){const t=z();if(e.loadingExams||!t.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Timed Question Deck...</b></div>`;const a=he();let i=0,n=0,r=0,d=0,m=0;for(const b of a){b.section==="reading"?n++:b.section==="grammar"?r++:b.section==="vocab"?d++:b.section==="listening"&&m++;const v=$e(b.uid);v&&v.result==="wrong"&&i++}const o=e.qDeckQueue,s=o.length>0?o[e.qDeckCursor%o.length]:null,c=e.qDeckSessionTotal>0?Math.round(e.qDeckSessionRight/e.qDeckSessionTotal*100):null,u=`
    <div class="deck-filter-bar">
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="all"?"active":""}" data-action="set-qdeck-filter" data-filter="all">
        🎲 Mix All (${a.length})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="reading"?"active":""}" data-action="set-qdeck-filter" data-filter="reading">
        📖 Reading (${n})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="grammar"?"active":""}" data-action="set-qdeck-filter" data-filter="grammar">
        📝 Grammar (${r})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="vocab"?"active":""}" data-action="set-qdeck-filter" data-filter="vocab">
        漢字 Vocab (${d})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="listening"?"active":""}" data-action="set-qdeck-filter" data-filter="listening">
        🎧 Listening (${m})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="missed"?"active":""}" data-action="set-qdeck-filter" data-filter="missed">
        🔴 Missed (${i})
      </button>
      <button type="button" class="deck-filter-pill" data-action="shuffle-qdeck">
        🔀 Shuffle
      </button>
    </div>
  `;if(!s)return`
      <div class="qdeck-wrap">
        ${u}
        <div class="hero-banner" style="text-align:center; padding:1.75rem 1.2rem;">
          <h2 style="margin:0 0 0.5rem;">🎉 No missed questions in this filter yet!</h2>
          <p style="font-size:0.88rem; color:var(--ink-muted); margin:0 0 1rem;">
            Pick <b>Mix All</b> or any section filter above to start timed question-by-question practice.
          </p>
          <button class="btn-primary" data-action="set-qdeck-filter" data-filter="all">Start Mix All (${a.length} Qs)</button>
        </div>
      </div>
    `;const k=e.qDeckRevealed,g=e.qDeckSelected,q=Math.max(0,Math.min(100,e.qDeckRemaining/Math.max(1,e.qDeckTotalSec)*100)),N=q<=18?"danger":q<=40?"warn":"";let h="";if(s.passageText||s.passageTable){const b=s.passageTitle?`<div class="passage-title-bar">${R(s.passageTitle)}</div>`:"",v=(s.passageText||"").split(/\n\n+/).filter(Boolean).map(Q=>`<p class="passage-paragraph">${R(Q)}</p>`).join("");let T="";if(s.passageTable){const Q=s.passageTable.headers.map(D=>`<th>${R(D)}</th>`).join(""),E=s.passageTable.rows.map(D=>`<tr>${D.map(C=>`<td>${R(C)}</td>`).join("")}</tr>`).join("");T=`<div class="info-table-wrap"><table class="info-table"><thead><tr>${Q}</tr></thead><tbody>${E}</tbody></table></div>`}const S=s.passageNotes?`<div class="passage-notes">${R(s.passageNotes)}</div>`:"";h=`
      <div class="reading-passage-box style-${s.passageStyle||"essay"}" style="margin-top:0.4rem;">
        ${b}
        ${v}
        ${T}
        ${S}
      </div>
    `}let $="";if(s.section==="listening"){const b=e.playingQuestion===s.uid,v=k||e.qDeckShowScript,T=s.audioFile||`./audio/d${s.paperDay}-q${s.qNum}.mp3`,S=(s.dialogue||[]).map(Q=>`
        <div class="dialogue-line">
          <span class="speaker-tag">${Q.speaker==="M"?"男 (Male)":"女 (Female)"}</span>
          ${R(Q.text)}
        </div>
      `).join("");$=`
      <div class="listening-box" style="margin-top:0.35rem;">
        <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
          🎧 <b>状況：</b>${R(s.listeningIntro)}
        </div>
        <div class="listening-controls">
          <button class="btn-audio ${b?"playing":""}" data-action="qdeck-play-audio">
            ${b?"⏹ 音声を停止 (Stop)":"▶ 音声を再生 (Play MP3)"}
          </button>
          <audio controls preload="none" src="${y(T)}" style="height:32px; max-width:230px;"></audio>
          <button class="btn-secondary" data-action="qdeck-toggle-script">
            ${v?"隠す (Hide Text)":"📖 スクリプト (Script)"}
          </button>
        </div>
        ${v?`<div class="dialogue-transcript">${S}</div>`:""}
      </div>
    `}let M="";if(s.type==="star"){const b=e.qDeckStarSlots||[null,null,null,null],v=[0,1,2,3].map(S=>{const Q=S+1===s.starPosition,E=b[S],D=E!=null?`${E+1}. ${s.options[E]}`:Q?"★":`Slot ${S+1}`;return`<span class="star-slot ${Q?"is-star":""}" data-action="qdeck-clear-star" data-slot="${S}">${y(D)}</span>`}).join(""),T=s.options.map((S,Q)=>`<button class="btn-secondary" style="padding:0.2rem 0.5rem; font-size:0.78rem;" data-action="qdeck-add-star" data-optidx="${Q}">+${Q+1}: ${y(S)}</button>`).join(" ");M=`
      <div class="star-builder-box">
        <div style="font-size:0.74rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.28rem;">
          ★ Scramble Helper (Lock Right/Left boundary first; Slot ${s.starPosition} is ★):
        </div>
        <div class="star-slots-row">
          <span>${R(s.prefix)}</span>
          ${v}
          <span>${R(s.suffix)}</span>
        </div>
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
          ${T}
          <button class="btn-secondary" style="padding:0.2rem 0.5rem; font-size:0.72rem;" data-action="qdeck-reset-star">Clear</button>
        </div>
      </div>
    `}const P=s.options.every(b=>b.length<=16)?"compact-grid":"",I=s.options.map((b,v)=>{const T=g===v;let S=T?"selected":"";k&&(v===s.answer?S="graded-correct":T&&v!==s.answer&&(S="graded-wrong"));const Q=s.mondaiId==="v-m1"?y(b):R(b);return`
        <div class="option-row ${S}">
          <button type="button" class="option-bubble" data-action="qdeck-select-option" data-optidx="${v}">
            ${v+1}
          </button>
          <div class="option-text">${Q}</div>
          ${k?v===s.answer?'<span class="badge badge-pass">✓ 正解</span>':T?'<span class="badge badge-fail">✗ 選択</span>':"":`<button type="button" class="option-select-Action" data-action="qdeck-select-option" data-optidx="${v}">
                  ${T?"✓ Picked":"Pick"}
                </button>`}
        </div>
      `}).join("");let l="";if(k){const b=g===s.answer,v=s.optionReasons||[],T=s.options.map((Q,E)=>{const D=E===s.answer,C=g===E&&!D,j=D?"elim-correct":C?"elim-user-wrong":"",L=C?' <span class="badge badge-fail" style="margin-left:0.3rem;">✗ Your Pick</span>':D&&g===E?' <span class="badge badge-pass" style="margin-left:0.3rem;">✓ Your Pick</span>':"";return`
          <div class="elimination-item ${j}">
            <div><b>Choice ${E+1}: 「${y(Q.replace(/<\/?u>/g,""))}」</b>${L}</div>
            <div style="margin-top:0.15rem; color:#27272a;">${y(v[E]||(D?"✓ Correct answer.":"✗ Distractor."))}</div>
          </div>
        `}).join(""),S=e.qDeckTimedOut?b?`⏱ Time's Up — ✓ Your pick (${g+1}) was CORRECT!`:`⏱ Time's Up! Correct Answer: Choice ${s.answer+1}`:b?`✓ Correct! (正解：選択肢 ${s.answer+1})`:g!=null?`✗ Incorrect (You picked ${g+1} · Correct Answer: Choice ${s.answer+1})`:`👁 Answer Revealed — Correct Answer: Choice ${s.answer+1}`;l=`
      <div class="explanation-box ${b?"is-correct":"is-wrong"}" style="margin-top:0.85rem;">
        <div style="font-size:0.94rem; margin-bottom:0.35rem;"><b>${S}</b></div>
        <div>${y(s.explanation)}</div>
        <div class="strategy-tip-banner">${y(Pe(s))}</div>
        <div class="elimination-list">
          <div class="elimination-title">🔍 Process of Elimination (消去法 — Why 1–${s.options.length} Are Right or Wrong):</div>
          ${T}
        </div>
        <details class="cheatsheet-details">
          <summary>⚡ Sunday Exam Tie-Breaker Rules (Tap to View)</summary>
          <ul style="margin:0.4rem 0 0; padding-left:1.15rem; font-size:0.79rem;">
            <li><b>NEVER override a Japanese hunch!</b> Use meta-rules ONLY on blind guesses or dead 50/50s.</li>
            <li><b>Same-問題 Anti-Repeat:</b> Adjacent answers repeat only <b>13.3%</b> of the time inside the same 問題 (never 4-in-a-row).</li>
            <li><b>Written Default:</b> <b>3</b> (or <b>2</b> if previous was 3). <b>Listening M1–M3 (4-opt):</b> prefer <b>2 or 3</b> (58.8%). <b>Listening M4–M5 (3-opt):</b> <b>NEVER mark 4</b>; default to <b>2</b>.</li>
          </ul>
        </details>
      </div>
    `}return`
    <div class="qdeck-wrap">
      ${u}

      <div class="qdeck-topbar">
        <div class="qdeck-top-meta">
          <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
            <span class="badge badge-not-started">#${e.qDeckCursor%o.length+1} / ${o.length}</span>
            <span style="font-size:0.78rem; font-weight:800; color:var(--ink);">
              ${e.level} Paper #${s.paperDay} · Q${s.qNum} (${y(s.mondaiId.toUpperCase())})
            </span>
            ${c!==null?`<span class="badge ${c>=63?"badge-pass":"badge-progress"}">Session: ${e.qDeckSessionRight}/${e.qDeckSessionTotal} (${c}%)</span>`:""}
          </div>
          <div id="qdeck-timer-box" class="timer-box ${e.qDeckRemaining<=10?"urgent":""}" title="Target exam pace for this question (auto-pauses if you open jpdb.io)">
            <span>⏱</span>
            <span id="qdeck-timer-val">${G(e.qDeckRemaining)}</span>
            <span style="font-size:0.72rem; opacity:0.75; font-weight:600;">/ ${G(e.qDeckTotalSec)}</span>
          </div>
        </div>
        <div class="qdeck-timer-track">
          <div id="qdeck-timer-fill" class="qdeck-timer-fill ${N}" style="width:${q.toFixed(1)}%;"></div>
        </div>
      </div>

      <div class="qdeck-card">
        <div class="mondai-header" style="margin:0 0 0.7rem; font-size:0.84rem; padding:0.45rem 0.65rem;">
          ${R(s.mondaiTitle)}
        </div>

        ${h}
        ${$}

        <div class="question-prompt-row" style="margin-top:0.5rem;">
          <span class="q-number-box">Q</span>
          <div class="q-prompt-text">${R(s.prompt)}</div>
        </div>

        ${M}

        <div class="options-list ${P}">
          ${I}
        </div>

        ${l}
      </div>

      ${k?`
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
  `}function Ae(){if(!e.showBackupModal)return"";const t=btoa(unescape(encodeURIComponent(JSON.stringify(e.store))));return`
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
        <textarea id="backup-code-box" rows="3" style="width:100%; font-family:monospace; font-size:0.76rem; padding:0.45rem; border-radius:4px;">${y(t)}</textarea>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-jpdb" data-action="copy-backup">📋 Copy Backup Code</button>
          <button class="btn-jpdb secondary" data-action="restore-backup">📥 Restore from Code in Box</button>
        </div>
      </div>
    </div>
  `}function f(){const t=document.getElementById("app");if(!t)return;let a="";e.activeTab==="exam"&&e.currentExamDay?a=Ee():e.activeTab==="qdeck"?a=Le():e.activeTab==="deck"?a=Qe():e.activeTab==="progress"?a=Ce():a=Me(),t.innerHTML=`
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
      ${a}
    </main>

    ${Ae()}
  `}document.addEventListener("click",t=>{var r,d,m;if(t.target.closest(".jp-word, a.btn-jpdb")){t.stopPropagation();return}const i=t.target.closest("[data-action]");if(!i)return;const n=i.getAttribute("data-action");if(n==="switch-level"){const o=(i.getAttribute("data-level")||"N3").toUpperCase();if(o===e.level)return;K(),Y(),O(),e.level=o;try{localStorage.setItem(re,o);const s=new URL(window.location.href);s.searchParams.set("level",o.toLowerCase()),window.history.replaceState({},"",s.toString())}catch{}e.store=ge(o),e.currentExamDay=null,e.deckQueue=[],e.qDeckQueue=[],e.activeTab==="exam"&&(e.activeTab="daily"),ve(o),e.activeTab==="deck"&&de(o),e.activeTab==="qdeck"&&e.examsByLevel[o]&&(_(!0),f());return}if(n==="share-level-link"){const o=e.level==="N3"?"n4":"n3",s=`${window.location.origin}${window.location.pathname}?level=${o}`;(r=navigator.clipboard)==null||r.writeText(s),alert(`Copied direct ${o.toUpperCase()} link to clipboard:
${s}

Send this to your friend—it will open directly on the ${o.toUpperCase()} exam papers with his own independent progress!`);return}if(n==="switch-tab"){const o=i.getAttribute("data-tab");K(),Y(),O(),e.activeWordPopup=null,e.activeTab=o,o==="deck"?de(e.level):o==="qdeck"&&(e.qDeckQueue.length?e.qDeckRevealed||ee():_(!0)),window.scrollTo({top:0,behavior:"smooth"}),f();return}if(n==="set-qdeck-filter"){e.qDeckFilter=i.getAttribute("data-filter")||"all",_(!0),window.scrollTo({top:0,behavior:"smooth"}),f();return}if(n==="shuffle-qdeck"){_(!0),window.scrollTo({top:0,behavior:"smooth"}),f();return}if(n==="qdeck-select-option"){if(e.qDeckRevealed)return;const o=Number(i.getAttribute("data-optidx"));e.qDeckSelected=e.qDeckSelected===o?null:o,f();return}if(n==="qdeck-finish"){we(!1);return}if(n==="qdeck-next"){const o=e.qDeckQueue;if(!o.length)return;e.qDeckCursor=(e.qDeckCursor+1)%o.length,ee(),window.scrollTo({top:0,behavior:"smooth"}),f();return}if(n==="qdeck-prev"){const o=e.qDeckQueue;if(!o.length)return;e.qDeckCursor=(e.qDeckCursor-1+o.length)%o.length,ee(),window.scrollTo({top:0,behavior:"smooth"}),f();return}if(n==="qdeck-add-star"){if(e.qDeckRevealed)return;const o=Number(i.getAttribute("data-optidx")),s=[...e.qDeckStarSlots||[null,null,null,null]],c=s.findIndex(u=>u==null);if(c!==-1&&!s.includes(o)){s[c]=o,e.qDeckStarSlots=s;const u=e.qDeckQueue[e.qDeckCursor%Math.max(1,e.qDeckQueue.length)];u&&s[u.starPosition-1]!==null&&(e.qDeckSelected=s[u.starPosition-1]),f()}return}if(n==="qdeck-clear-star"){if(e.qDeckRevealed)return;const o=Number(i.getAttribute("data-slot"));e.qDeckStarSlots&&(e.qDeckStarSlots[o]=null),f();return}if(n==="qdeck-reset-star"){if(e.qDeckRevealed)return;e.qDeckStarSlots=[null,null,null,null],f();return}if(n==="qdeck-toggle-script"){e.qDeckShowScript=!e.qDeckShowScript,f();return}if(n==="qdeck-play-audio"){const o=e.qDeckQueue,s=o.length?o[e.qDeckCursor%o.length]:null;if(!s)return;if(e.playingQuestion===s.uid){O(),f();return}O(),e.playingQuestion=s.uid,f(),ye().then(()=>{if(e.playingQuestion!==s.uid)return;const c=s.audioFile||`./audio/d${s.paperDay}-q${s.qNum}.mp3`,u=new Audio(c);H=u,u.onended=()=>{e.playingQuestion===s.uid&&(e.playingQuestion=null,H=null,f())},u.onerror=()=>{e.playingQuestion=null,H=null,e.qDeckShowScript=!0,f()},u.play().catch(()=>{e.playingQuestion=null,H=null,e.qDeckShowScript=!0,f()})});return}if(n==="toggle-deck-view-mode"){const o=(d=e.deckQueue[e.deckCursor%Math.max(1,e.deckQueue.length)])==null?void 0:d.w;if(e.deckViewMode=e.deckViewMode==="card"?"table":"card",V(!1),o&&e.deckQueue.length){const s=e.deckQueue.findIndex(c=>c.w===o);s!==-1&&(e.deckCursor=s)}f();return}if(n==="toggle-hide-katakana"){e.deckHideKatakana=!e.deckHideKatakana,V(!1),f();return}if(n==="toggle-mask-reading"){e.tableMaskReading=!e.tableMaskReading,f();return}if(n==="toggle-mask-meaning"){e.tableMaskMeaning=!e.tableMaskMeaning,f();return}if(n==="reveal-masked-cell"){i.classList.toggle("revealed");return}if(n==="rate-table-row"){const o=i.getAttribute("data-cid"),s=i.getAttribute("data-word"),c=i.getAttribute("data-status");if(o&&c){const u={id:o,w:s||o},g=U(u)===c?"new":c;X(u,g);const q=document.getElementById(`tbl-row-${o}`);q&&(q.classList.remove("row-struggling","row-reviewing","row-mastered"),g==="struggling"?q.classList.add("row-struggling"):g==="reviewing"?q.classList.add("row-reviewing"):g==="mastered"&&q.classList.add("row-mastered"),q.querySelectorAll(".mini-rate-btn").forEach(N=>{N.classList.toggle("active",N.getAttribute("data-status")===g)}))}return}if(n==="flip-anki-card"){if(!e.deckFlipped)e.deckFlipped=!0;else{const o=e.deckQueue;o.length>0&&(e.deckCursor=(e.deckCursor+1)%o.length,e.deckSessionReviewed++),e.deckFlipped=!1}f();return}if(n==="rate-anki-card"){const o=i.getAttribute("data-rating"),s=e.deckQueue;if(!s.length)return;const c=e.deckCursor%s.length,u=s[c];if(e.deckSessionReviewed++,o==="again"){X(u,"struggling"),s.splice(c,1);const k=Math.min(s.length,c+5);s.splice(k,0,u),s.length>0&&(e.deckCursor=c%s.length)}else o==="good"?(X(u,"reviewing"),e.deckCursor=(c+1)%s.length):o==="easy"&&(X(u,"mastered"),e.deckHideMastered&&e.deckFilter!=="weak"?(s.splice(c,1),s.length>0&&(e.deckCursor=c%s.length)):e.deckCursor=(c+1)%s.length);e.deckFlipped=!1,f();return}if(n==="set-deck-filter"){e.deckFilter=i.getAttribute("data-filter")||"all",V(!1),f();return}if(n==="toggle-hide-mastered"){e.deckHideMastered=!e.deckHideMastered,V(!1),f();return}if(n==="shuffle-deck"){V(!0),f();return}if(n==="prev-anki-card"){const o=e.deckQueue;if(!o.length)return;e.deckCursor=(e.deckCursor-1+o.length)%o.length,e.deckFlipped=!1,f();return}if(n==="next-anki-card"){const o=e.deckQueue;if(!o.length)return;e.deckCursor=(e.deckCursor+1)%o.length,e.deckFlipped=!1,f();return}if(n==="open-exam"){const o=Number(i.getAttribute("data-day"));e.currentExamDay=o,e.activeTab="exam",e.showJumpDrawer=!1,e.activeWordPopup=null;const s=B(o);e.activeBooklet=s.lastBooklet||1,me(o),f(),s.status==="in_progress"&&s.lastQuestion>1?setTimeout(()=>{const c=document.getElementById(`q-block-${s.lastQuestion}`);c&&c.scrollIntoView({behavior:"smooth",block:"center"})},60):window.scrollTo({top:0,behavior:"smooth"});return}if(n==="switch-booklet"){const o=Number(i.getAttribute("data-booklet"))||1;if(O(),e.activeBooklet=o,e.currentExamDay){const s=B(e.currentExamDay);s.lastBooklet=o,A()}window.scrollTo({top:0,behavior:"smooth"}),f();return}if(n==="pause-and-exit"){K(),O(),e.activeWordPopup=null,e.activeTab="daily",window.scrollTo({top:0,behavior:"smooth"}),f();return}if(n==="toggle-jump-drawer"){e.showJumpDrawer=!e.showJumpDrawer,f();return}if(n==="jump-to-q"){const o=Number(i.getAttribute("data-qnum"));if(e.showJumpDrawer=!1,e.currentExamDay){const s=oe(e.currentExamDay),c=s==null?void 0:s.questions.find(u=>u.qNum===o);if((s==null?void 0:s.format)==="full"&&(c!=null&&c.booklet)){e.activeBooklet=c.booklet;const u=B(e.currentExamDay);u.lastBooklet=c.booklet,A()}}f(),setTimeout(()=>{const s=document.getElementById(`q-block-${o}`);s&&s.scrollIntoView({behavior:"smooth",block:"center"})},30);return}if(n==="select-option"){const o=Number(i.getAttribute("data-qnum")),s=Number(i.getAttribute("data-optidx"));if(!e.currentExamDay)return;const c=B(e.currentExamDay);if(c.status==="completed")return;c.answers[o]===s?delete c.answers[o]:c.answers[o]=s,c.lastQuestion=o,c.status="in_progress",e.activeWordPopup=null,A(),f();return}if(n==="add-star-frag"){const o=Number(i.getAttribute("data-qnum")),s=Number(i.getAttribute("data-optidx")),c=B(e.currentExamDay);if(c.status==="completed")return;const u=c.starSlots[o]?[...c.starSlots[o]]:[null,null,null,null],k=u.findIndex(g=>g==null);if(k!==-1&&!u.includes(s)){u[k]=s,c.starSlots[o]=u;const q=z().find(h=>h.day===e.currentExamDay),N=q==null?void 0:q.questions.find(h=>h.qNum===o);N&&u[N.starPosition-1]!==null&&(c.answers[o]=u[N.starPosition-1]),c.lastQuestion=o,A(),f()}return}if(n==="clear-star-slot"){const o=Number(i.getAttribute("data-qnum")),s=Number(i.getAttribute("data-slot")),c=B(e.currentExamDay);if(c.status==="completed"||!c.starSlots[o])return;c.starSlots[o][s]=null,A(),f();return}if(n==="reset-star"){const o=Number(i.getAttribute("data-qnum")),s=B(e.currentExamDay);if(s.status==="completed")return;delete s.starSlots[o],A(),f();return}if(n==="play-audio"){const o=Number(i.getAttribute("data-qnum")),c=z().find(k=>k.day===e.currentExamDay),u=c==null?void 0:c.questions.find(k=>k.qNum===o);u&&De(u);return}if(n==="toggle-script"){const o=Number(i.getAttribute("data-qnum"));e.openTranscripts[o]=!e.openTranscripts[o],f();return}if(n==="grade-exam"){if(!e.currentExamDay)return;const s=z().find(k=>k.day===e.currentExamDay),c=B(s.day),u=Object.keys(c.answers).length;if(u<s.totalQuestions&&!window.confirm(`You have answered ${u} of ${s.totalQuestions} questions.

If you just want to take a break and continue later today, tap Cancel and use "Save & Exit".

Grade ${e.level} Day ${s.day} paper now?`))return;K(),O(),c.status="completed",c.score=xe(s,c.answers),c.completedAt=new Date().toISOString(),A(),window.scrollTo({top:0,behavior:"smooth"}),f();return}if(n==="reset-day"){const o=Number(i.getAttribute("data-day"));if(!window.confirm(`Reset all answers and timer for ${e.level} Day ${o}?`))return;delete e.store.days[o],A(),e.activeTab==="exam"&&e.currentExamDay===o&&me(o),f();return}if(n==="toggle-backup-modal"){e.showBackupModal=!e.showBackupModal,f();return}if(n==="copy-backup"){const o=document.getElementById("backup-code-box");o&&(o.select(),(m=navigator.clipboard)==null||m.writeText(o.value),alert("Backup code copied to clipboard!"));return}if(n==="restore-backup"){const o=document.getElementById("backup-code-box");if(!o||!o.value.trim())return;try{const s=JSON.parse(decodeURIComponent(escape(atob(o.value.trim()))));s&&s.days&&(e.store=s,A(),e.showBackupModal=!1,f(),alert("Progress restored successfully!"))}catch{alert("Invalid backup code.")}}});document.addEventListener("keydown",t=>{var a,i,n,r,d,m;e.activeTab!=="deck"||e.showBackupModal||t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA")||(t.code==="Space"?(t.preventDefault(),(a=document.querySelector('[data-action="flip-anki-card"]'))==null||a.click()):t.key==="1"?(i=document.querySelector('[data-rating="again"]'))==null||i.click():t.key==="2"?(n=document.querySelector('[data-rating="good"]'))==null||n.click():t.key==="3"?(r=document.querySelector('[data-rating="easy"]'))==null||r.click():t.key==="ArrowRight"?(d=document.querySelector('[data-action="next-anki-card"]'))==null||d.click():t.key==="ArrowLeft"&&((m=document.querySelector('[data-action="prev-anki-card"]'))==null||m.click()))});ve(e.level);
