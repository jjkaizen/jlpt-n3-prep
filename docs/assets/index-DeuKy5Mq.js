(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const d of r)if(d.type==="childList")for(const m of d.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&n(m)}).observe(document,{childList:!0,subtree:!0});function i(r){const d={};return r.integrity&&(d.integrity=r.integrity),r.referrerPolicy&&(d.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?d.credentials="include":r.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function n(r){if(r.ep)return;r.ep=!0;const d=i(r);fetch(r.href,d)}})();const ue="jlpt_selected_level",ne={N3:"jlpt_n3_daily_state_v1",N4:"jlpt_n4_daily_state_v1"};function De(){try{const s=(new URLSearchParams(window.location.search).get("level")||"").toUpperCase();if(s==="N3"||s==="N4")return localStorage.setItem(ue,s),s;const i=(localStorage.getItem(ue)||"").toUpperCase();if(i==="N3"||i==="N4")return i}catch{}return"N3"}const ie="v23";if("serviceWorker"in navigator){let t=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{t||(t=!0,window.location.reload())}),window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(s=>s.update().catch(()=>{})).catch(()=>{})})}function ye(t){try{const s=ne[t]||ne.N3,i=localStorage.getItem(s);if(i){const n=JSON.parse(i);if(n&&typeof n=="object"&&n.days)return t==="N3"&&!n.n3FullLengthDec1&&(n.days={},n.n3FullLengthDec1=!0,localStorage.setItem(s,JSON.stringify(n))),n}}catch(s){console.warn("Failed to parse saved state:",s)}return t==="N3"?{days:{},n3FullLengthDec1:!0}:{days:{}}}const me=De(),e={level:me,examsByLevel:{},decksByLevel:{},loadingExams:!0,loadingDeck:!1,store:ye(me),activeTab:"daily",currentExamDay:null,activeBooklet:1,timerPaused:!1,timerInterval:null,showJumpDrawer:!1,openTranscripts:{},playingQuestion:null,activeWordPopup:null,showBackupModal:!1,deckFilter:"all",deckHideMastered:!1,deckHideKatakana:!0,deckViewMode:"card",tableMaskReading:!1,tableMaskMeaning:!1,deckQueue:[],deckCursor:0,deckFlipped:!1,deckSessionReviewed:0,qDeckFilter:"all",qDeckQueue:[],qDeckCursor:0,qDeckSelected:null,qDeckRevealed:!1,qDeckTimedOut:!1,qDeckRemaining:45,qDeckTotalSec:45,qDeckTimerInterval:null,qDeckStarSlots:[null,null,null,null],qDeckShowScript:!1,qDeckShowPivot:!1,qDeckSessionRight:0,qDeckSessionTotal:0};function z(){return e.examsByLevel[e.level]||[]}function he(){return e.decksByLevel[e.level]||[]}function pe(){return e.level==="N4"?90:95}async function $e(t){if(e.examsByLevel[t]){e.loadingExams=!1;return}e.loadingExams=!0,v();try{const s=t==="N4"?`./data/exams-n4.json?v=${ie}`:`./data/exams-n3.json?v=${ie}`,n=await(await fetch(s,{cache:"no-cache"})).json();e.examsByLevel[t]=n}catch(s){console.error("Failed to load exams for",t,s),e.examsByLevel[t]=[]}e.loadingExams=!1,e.activeTab==="qdeck"&&X(!0),v()}async function ge(t){if(e.decksByLevel[t]){e.deckQueue.length||W(!1);return}e.loadingDeck=!0,v();try{const s=t==="N4"?`./data/deck-n4.json?v=${ie}`:`./data/deck-n3.json?v=${ie}`,n=await(await fetch(s,{cache:"no-cache"})).json();e.decksByLevel[t]=n}catch(s){console.error("Failed to load deck for",t,s),e.decksByLevel[t]=[]}e.loadingDeck=!1,W(!1),v()}function Z(t){var s,i,n;if(e.store.deck||(e.store.deck={}),t&&typeof t=="object"){const r=String(t.w||"").trim();return((s=e.store.deck[r])==null?void 0:s.status)||((i=e.store.deck[t.id])==null?void 0:i.status)||"new"}return((n=e.store.deck[t])==null?void 0:n.status)||"new"}function te(t,s){e.store.deck||(e.store.deck={});const i=t&&typeof t=="object"?String(t.w||"").trim():String(t||"").trim(),n=e.store.deck[i]||{reps:0};e.store.deck[i]={status:s,reps:(n.reps||0)+1},t&&typeof t=="object"&&t.id&&(e.store.deck[t.id]=e.store.deck[i]),A()}function ae(t){var d,m;if(!t.day||!t.qNum)return!1;const s=(d=e.store.days)==null?void 0:d[t.day];if(!s||s.status!=="completed")return!1;const n=z().find(o=>o.day===t.day),r=n==null?void 0:n.questions.find(o=>o.qNum===t.qNum);return r?((m=s.answers)==null?void 0:m[t.qNum])!==r.answer:!1}function oe(t){return/[\u30a0-\u30ff]/.test(String(t||""))}function W(t=!1){const s=he();if(!s.length){e.deckQueue=[],e.deckCursor=0,e.deckFlipped=!1;return}const i=new Set;let n=s.filter(r=>{const d=String(r.w||"").replace(/^[〜～\s]+/,"").trim();if(!d||e.deckHideKatakana&&oe(d)||i.has(d))return!1;i.add(d);const m=Z(r),o=/[\u4e00-\u9faf]/.test(d);return e.deckHideMastered&&m==="mastered"&&e.deckFilter!=="weak"&&e.deckFilter!=="yellow"&&e.deckViewMode!=="table"?!1:e.deckFilter==="weak"?m==="struggling"||ae(r):e.deckFilter==="yellow"?m==="reviewing":e.deckFilter==="kanji"?o:e.deckFilter==="kana"?!o&&!oe(d):e.deckFilter==="adverb_grammar"?r.cat==="adverb_grammar":!0});if(!t)n=[...n].sort((r,d)=>{const m=String(r.w||"").replace(/^[〜～\s]+/,""),o=String(d.w||"").replace(/^[〜～\s]+/,""),a=/[\u4e00-\u9faf]/.test(m),c=/[\u4e00-\u9faf]/.test(o);if(a!==c)return a?1:-1;if(a){const p=m.replace(/^[^\u4e00-\u9faf]+/,""),y=o.replace(/^[^\u4e00-\u9faf]+/,""),k=p.localeCompare(y,"ja");if(k!==0)return k}return m.localeCompare(o,"ja")});else{n=[...n];for(let r=n.length-1;r>0;r--){const d=Math.floor(Math.random()*(r+1));[n[r],n[d]]=[n[d],n[r]]}}e.deckQueue=n,e.deckCursor=0,e.deckFlipped=!1}function A(){try{const t=ne[e.level]||ne.N3;localStorage.setItem(t,JSON.stringify(e.store))}catch(t){console.warn("Failed to save state:",t)}}function ce(t){return z().find(i=>i.day===t)||null}function B(t){const s=ce(t),i=(s==null?void 0:s.format)==="full",n=(s==null?void 0:s.durationSeconds)||(e.level==="N3"?8400:1800),r=(s==null?void 0:s.totalQuestions)||(e.level==="N3"?101:20);if(!e.store.days[t])e.store.days[t]={status:"not_started",answers:{},starSlots:{},remainingSeconds:n,bookletTimers:i?{1:1800,2:4200,3:2400}:null,lastBooklet:1,lastQuestion:1,score:null,completedAt:null};else{const d=e.store.days[t];if(i&&!d.bookletTimers&&(d.bookletTimers={1:1800,2:4200,3:2400}),d.remainingSeconds>n&&(d.remainingSeconds=n),d.lastQuestion>r&&(d.lastQuestion=1),d.answers)for(const m of Object.keys(d.answers))Number(m)>r&&delete d.answers[m]}return e.store.days[t]}function Ee(t,s){const i=(t==null?void 0:t.format)==="full";let n=0,r=0,d=0,m=0,o=0,a=0,c=0;const p={};for(const S of t.questions){const C=s[S.qNum]===S.answer;if(p[S.mondaiId]||(p[S.mondaiId]={right:0,total:0}),p[S.mondaiId].total++,C&&p[S.mondaiId].right++,S.section==="vocab"||S.section==="grammar")r++,C&&n++;else if(S.section==="reading"){o++;const I=i?S.mondaiId==="r-m4"?3:4:S.mondaiId==="r-m4"?12:16;C&&(m++,d+=I)}else S.section==="listening"&&(c++,C&&a++)}const y=Math.round(n/Math.max(1,r)*60),k=Math.min(60,Math.round(d)),D=Math.round(a/Math.max(1,c)*60),N=y+k+D,w=e.level==="N4"?N>=90&&y+k>=38&&D>=19:N>=95&&y>=19&&k>=19&&D>=19;return{langScore:y,readScore:k,listenScore:D,totalScore:N,passed:w,langRaw:n,langTotal:r,readRaw:m,readTotal:o,listenRaw:a,listenTotal:c,mondaiStats:p}}function _(t){const s=Math.max(0,Math.floor(t)),i=Math.floor(s/60),n=s%60;return`${String(i).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function $(t=""){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const be=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("ja",{granularity:"word"}):null;function re(t){return`https://jpdb.io/search?q=${encodeURIComponent(t)}&lang=english#a`}function fe(t){if(!t)return"";if(!be)return`<a class="jp-word" href="${re(t)}" target="_blank" rel="noopener noreferrer">${$(t)}</a>`;const s=[...be.segment(t)];let i="";for(const n of s){const r=n.segment;if(!(n.isWordLike&&/[\u3040-\u30ff\u4e00-\u9faf]/.test(r))){i+=$(r);continue}i+=`<a class="jp-word" href="${re(r)}" target="_blank" rel="noopener noreferrer">${$(r)}</a>`}return i}function M(t){return t?String(t).split(/(<u>[\s\S]*?<\/u>)/g).map(i=>{if(i.startsWith("<u>")&&i.endsWith("</u>")){const n=i.slice(3,-4);return`<u>${fe(n)}</u>`}return i.split(`
`).map(n=>fe(n)).join("<br/>")}).join(""):""}function Pe(){const t=z();if(!t.length)return 1;for(const s of t)if(B(s.day).status==="in_progress")return s.day;for(const s of t)if(B(s.day).status!=="completed")return s.day;return t.length}let H=null;function le(){return!document.hidden&&document.hasFocus()}function we(t,s){var a;if((t==null?void 0:t.format)==="full"){const c=e.activeBooklet||1,p=((a=t.booklets)==null?void 0:a.find(f=>f.id===c))||{durationSeconds:1800,startQ:1,endQ:35},y=p.durationSeconds,k=s.bookletTimers?s.bookletTimers[c]??y:y,D=Math.max(0,y-k),N=s.answers||{};let w=0;const S=p.endQ-p.startQ+1;let P=0;for(let f=p.startQ;f<=p.endQ;f++)N[f]!==void 0&&(w++,c===1?f<=14?P+=33.33/14:f<=25?P+=33.33/11:P+=33.34/10:c===2?f<=57?P+=24.29/22:f>=72?P+=8.57/2:f<=67?P+=42.86/10:P+=24.28/4:f<=79?P+=25/6:f<=88?P+=35/9:P+=40/13);let C="",I=[],l=[];return c===1?(D<600?C="Booklet 1 Target: M1–M2 Kanji (by 20:00 left / 10m)":D<1200?C="Booklet 1 Target: M3 Context (by 10:00 left / 20m)":C="Booklet 1 Target: M4–M5 Synonyms/Usage (finish by 00:00)",I=[33.33,66.67],l=[{w:33.33,text:"M1–M2 漢字 · <b>by 10m</b>"},{w:33.33,text:"M3 文脈 · <b>by 20m</b>"},{w:33.34,text:"M4–M5 類義/用法 · <b>by 30m</b>"}]):c===2?(D<1020?C="⏱ TIMESTAMP 1: Grammar Q36–57 (HARD STOP at 53:00 left / 17m!)":D<1380?C="⚡ TIMESTAMP 2: Jump to M7 Flyer Q72–73 FIRST (by 47:00 left / 23m)":D<3180?C="Target: Reading M4 Short → M5 Medium Q58–67 (by 17:00 left)":C="Target: Reading M6 Long Q68–71 + Review (finish by 00:00)",I=[24.29,32.86,75.71],l=[{w:24.29,text:"文法 Q36–57 · <b>17m STOP</b>"},{w:8.57,text:"<b>M7</b> 23m"},{w:42.85,text:"短文/中文 Q58–67 · <b>by 53m</b>"},{w:24.29,text:"長文 Q68–71 · <b>by 70m</b>"}]):(D<600?C="Listening M1 Task (85% 1st-proposal trap · prefer 2/3 on ties)":D<1440?C="Listening M2–M3 Point/Gist (listen for 実は/でも · prefer 2/3)":C="Listening M4–M5 (3 OPTIONS ONLY — NEVER 4! Drop echo word)",I=[25,60],l=[{w:25,text:"M1 課題 (4択) · <b>10m</b>"},{w:35,text:"M2–M3 (4択) · <b>24m</b>"},{w:40,text:"M4–M5 (<b>3択のみ!</b>) · <b>40m</b>"}]),{totalSec:y,remSec:k,elapsed:D,totalMins:Math.round(y/60),qPct:Math.min(100,Math.round(P*10)/10),timePct:Math.min(100,D/y*100),answeredLabel:`${w} / ${S}`,targetText:C,ticks:I,zones:l}}const i=1800,n=s.remainingSeconds??1800,r=Math.max(0,i-n);let d=0,m=0;for(const c of Object.keys(s.answers||{})){const p=Number(c);m++,p>=1&&p<=7?d+=23.3333/7:p>=8&&p<=12?d+=16.6667/5:p>=13&&p<=16?d+=33.3333/4:p>=17&&p<=20&&(d+=26.6667/4)}let o="Target: 聴解 Q17–20 (Finish by 00:00 / 30m)";return r<420?o="Target: 語彙 Q1–7 (Finish by 23:00 left / 7m)":r<720?o="Target: 文法 Q8–12 (Finish by 18:00 left / 12m)":r<1320&&(o="Target: 読解 Q13–16 (Finish by 08:00 left / 22m)"),{totalSec:i,remSec:n,elapsed:r,totalMins:30,qPct:Math.min(100,Math.round(d*10)/10),timePct:Math.min(100,r/i*100),answeredLabel:`${m} / ${(t==null?void 0:t.totalQuestions)||20}`,targetText:o,ticks:[23.33,40,73.33],zones:[{w:23.33,text:"語彙 Q1–7 · <b>by 7m</b>"},{w:16.67,text:"文法 Q8–12 · <b>by 12m</b>"},{w:33.33,text:"読解 Q13–16 · <b>by 22m</b>"},{w:26.67,text:"聴解 Q17–20 · <b>by 30m</b>"}]}}function V(){if(!e.currentExamDay)return;const t=ce(e.currentExamDay);if(!t)return;const s=B(e.currentExamDay),i=we(t,s),n=document.getElementById("live-timer-val"),r=document.getElementById("live-timer-box");n&&(n.textContent=_(i.remSec)),r&&(r.classList.toggle("paused",e.timerPaused),r.classList.toggle("urgent",i.remSec<300));const d=document.getElementById("live-time-bar-fill");d&&(d.style.width=`${i.timePct.toFixed(1)}%`,d.classList.toggle("behind",i.timePct>i.qPct+6));const m=document.getElementById("live-time-bar-label");m&&(m.textContent=`⏱ ${Math.floor(i.elapsed/60)}m / ${i.totalMins}m`);const o=document.getElementById("live-pace-target-text");o&&(o.textContent=i.targetText)}function ve(t){U();const s=ce(t),i=B(t);i.status!=="completed"&&(i.status==="not_started"&&(i.status="in_progress",A()),e.timerPaused=!le(),e.timerInterval=setInterval(()=>{if(e.activeTab!=="exam"||!e.currentExamDay)return;if(!le()){e.timerPaused||(e.timerPaused=!0,A(),V());return}e.timerPaused&&(e.timerPaused=!1,V());const r=B(e.currentExamDay);if(r.status==="completed"){U();return}if((s==null?void 0:s.format)==="full"&&r.bookletTimers){const d=e.activeBooklet||1;r.bookletTimers[d]>0&&(r.bookletTimers[d]--,r.remainingSeconds=(r.bookletTimers[1]||0)+(r.bookletTimers[2]||0)+(r.bookletTimers[3]||0),V(),r.bookletTimers[d]%5===0&&A())}else r.remainingSeconds>0&&(r.remainingSeconds--,V(),r.remainingSeconds%5===0&&A())},1e3))}function U(){e.timerInterval&&(clearInterval(e.timerInterval),e.timerInterval=null),A()}function G(){H&&(H.pause(),H.currentTime=0,H=null),e.playingQuestion=null}document.addEventListener("visibilitychange",()=>{document.hidden?(e.timerPaused=!0,A(),V()):e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,V())});window.addEventListener("blur",()=>{e.timerPaused=!0,A(),V()});window.addEventListener("focus",()=>{!document.hidden&&e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,V())});window.addEventListener("pagehide",()=>{e.timerPaused=!0,A()});window.addEventListener("beforeunload",()=>{A()});function Se(){return new Promise(t=>{try{const s=window.AudioContext||window.webkitAudioContext;if(!s)return t();const i=new s,n=i.currentTime,r=(d,m,o)=>{const a=i.createOscillator(),c=i.createGain();a.type="sine",a.frequency.setValueAtTime(d,m),c.gain.setValueAtTime(.15,m),c.gain.exponentialRampToValueAtTime(.001,m+o),a.connect(c),c.connect(i.destination),a.start(m),a.stop(m+o)};r(659.25,n,.35),r(523.25,n+.35,.55),setTimeout(()=>{i.close().catch(()=>{}),t()},950)}catch{t()}})}async function Me(t){if(e.playingQuestion===t.qNum){G(),v();return}if(G(),e.playingQuestion=t.qNum,v(),await Se(),e.playingQuestion!==t.qNum)return;const s=t.audioFile||`./audio/d${e.currentExamDay}-q${t.qNum}.mp3`,i=new Audio(s);H=i,i.onended=()=>{e.playingQuestion===t.qNum&&(e.playingQuestion=null,H=null,v())},i.onerror=()=>{e.playingQuestion=null,H=null,e.openTranscripts[t.qNum]=!0,v()};try{await i.play()}catch{e.playingQuestion=null,H=null,e.openTranscripts[t.qNum]=!0,v()}}function Ce(){var N;const t=z();if(e.loadingExams||!t.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Daily Exam Papers...</b></div>`;const s=pe(),i=Pe(),n=t.find(w=>w.day===i)||t[0],r=B(n.day),d=Object.keys(r.answers).length;let m=0,o=0,a=0;for(const w of t){const S=B(w.day);S.status==="completed"&&S.score&&(m++,o+=S.score.totalScore,S.score.passed&&a++)}const c=m>0?Math.round(o/m):null,p=((N=t[0])==null?void 0:N.format)==="full",y=t.length;let k="";r.status==="in_progress"?k=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${n.day}">
      ▶ Resume ${e.level} Paper #${n.day} (Q${r.lastQuestion||1} · ${d}/${n.totalQuestions} · ${_(r.remainingSeconds)} left)
    </button>`:k=`<button class="btn-primary" data-action="open-exam" data-day="${n.day}">
      ▶ Start ${e.level} Paper #${n.day} (${p?"Full 140m · 101 Qs":"30 min · 20 Qs"})
    </button>`;const D=t.map(w=>{const S=B(w.day),P=Object.keys(S.answers).length,C=Math.round(P/w.totalQuestions*100),I=w.day===i,l=w.format==="full";let f=l?'<span class="badge badge-not-started">Full Exam · 140 min (30m + 70m + 40m)</span>':'<span class="badge badge-not-started">Not Started · 30:00</span>',E=l?"<span>101 Qs (Booklet 1: Vocab 35 · Booklet 2: Grammar 22 + Reading 16 · Booklet 3: Listening 28)</span>":"<span>20 Questions (Vocab 7 · Grammar 5 · Reading 4 · Listening 4)</span>",L=`<button class="btn-primary" data-action="open-exam" data-day="${w.day}">${l?"Start Full Paper":"Start 30m Paper"}</button>`;if(S.status==="in_progress")f=`<span class="badge badge-progress">In Progress · ${P}/${w.totalQuestions} Answered · ${_(S.remainingSeconds)} left</span>`,E=`<span>Paused at Question ${S.lastQuestion||1}${l?` (Booklet ${S.lastBooklet||1})`:""} — Ready to resume anytime</span>`,L=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${w.day}">Resume (Q${S.lastQuestion||1}) →</button>`;else if(S.status==="completed"&&S.score){const Q=S.score;f=Q.passed?`<span class="badge badge-pass">PASS 合格 · ${Q.totalScore} / 180</span>`:`<span class="badge badge-fail">SCORE · ${Q.totalScore} / 180 (Need ${s})</span>`,E=`<span>言語知識 <b>${Q.langScore}/60</b> (${Q.langRaw}/${Q.langTotal}) · 読解 <b>${Q.readScore}/60</b> (${Q.readRaw}/${Q.readTotal}) · 聴解 <b>${Q.listenScore}/60</b> (${Q.listenRaw}/${Q.listenTotal})</span>`,L=`
          <button class="btn-secondary" data-action="open-exam" data-day="${w.day}">🎯 Review & Tips</button>
          <button class="btn-secondary" data-action="reset-day" data-day="${w.day}" title="Reset and retake this paper">Retake</button>
        `}return`
        <div class="day-card ${I?"is-current":""} ${S.status==="completed"?"is-completed":""}">
          <div class="day-left">
            <div class="day-num-box">
              <span class="d-small">${e.level} #</span>
              <span class="d-big">${w.day}</span>
            </div>
            <div class="day-info">
              <div class="day-date-row">
                <span class="day-date-title">${$(w.labelEn)}</span>
                <span class="day-date-ja">${$(w.labelJa)}</span>
                ${f}
              </div>
              <div class="day-meta-row">
                ${E}
              </div>
              <div class="day-progress-bar">
                <div class="day-progress-fill ${S.status==="completed"?"done":""}" style="width: ${S.status==="completed"?100:C}%"></div>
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
          <span class="hero-eyebrow">${p?`FINAL WEEK SPRINT · 11 FULL-LENGTH JLPT ${e.level} PAPERS (140 MIN · 101 QS)`:`NEXT UP · 30-MINUTE SCALED JLPT ${e.level} EXAM`}</span>
          <h1 class="hero-title">${$(n.labelEn)}（${$(n.labelJa)}）</h1>
          <p class="hero-desc">
            ${p?"Authentic 3-booklet JLPT N3 exam simulation (<b>30m Vocab + 70m Grammar/Reading + 40m Listening</b>). Do 1 booklet at a time or all 3 together—timer auto-pauses when you leave the tab, and grading unlocks full <b>Exam Strategy Tips & Elimination Reviews</b>.":"20 exam-style questions in 30 minutes. Start and stop whenever you want—timer auto-pauses when you leave the tab. Tap any Japanese word to open it in <b>jpdb.io</b>."}
          </p>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.45rem; align-items:flex-end;">
          ${k}
          <button class="btn-secondary" style="font-size:0.75rem; padding:0.3rem 0.65rem;" data-action="share-level-link">
            🔗 Copy Direct ${e.level==="N3"?"N4 (Friend)":"N3"} Link
          </button>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat-pill">
          <div class="stat-label">${e.level} PAPERS COMPLETED</div>
          <div class="stat-val">${m} / ${y} Papers</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${c!==null?`${c} / 180`:"— / 180"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">PASS RATE (≥${s}/180)</div>
          <div class="stat-val">${m>0?`${a} / ${m} Passed`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">EXAM DAY</div>
          <div class="stat-val">Sun, 6 Dec 2026</div>
        </div>
      </div>
    </div>

    <div class="days-grid">
      ${D}
    </div>

    <div class="exam-day-milestone">
      <div>
        <div style="font-size:0.75rem; font-weight:800; color:#fcd34d; letter-spacing:0.06em;">TARGET EXAM DAY · SUNDAY DEC 6</div>
        <div style="font-size:1.2rem; font-weight:900; font-family:var(--font-serif);">Sunday, 6 December 2026（12月6日・日曜日）</div>
        <div style="font-size:0.84rem; color:#d4d4d8; margin-top:0.15rem;">
          Official JLPT ${e.level} Test Day · Pass Mark: ${s} / 180 Total (Safe Raw Targets: 35/57 LK · 10/16 Reading · 19/28 Listening)
        </div>
      </div>
      <button class="btn-secondary" data-action="switch-tab" data-tab="progress">
        📈 View ${e.level} Score Trend
      </button>
    </div>
  `}function Qe(){const t=z();if(!t.length)return"";const s=t.find(l=>l.day===e.currentExamDay)||t[0],i=B(s.day),n=i.status==="completed",r=s.format==="full",d=r?e.activeBooklet||i.lastBooklet||1:null,m=Object.keys(i.answers).length,o=pe();let a=null,c=null;const p=r?{vocab:{title:"第1冊：言語知識（文字・語彙）",meta:"試験時間：30分（全35問 · Q1〜Q35）"},grammar:{title:"第2冊：言語知識（文法）・読解 【文法】",meta:"目標時間：17分以内！（全22問 · Q36〜Q57）"},reading:{title:"第2冊：言語知識（文法）・読解 【読解】",meta:"目標時間：53分（全16問 · Q58〜Q73 · ※まずQ72–73 情報検索から！）"},listening:{title:"第3冊：聴解（リスニング）",meta:"試験時間：40分（全28問 · Q74〜Q101 · M4/M5は3択のみ！）"}}:{vocab:{title:"第1部：言語知識（文字・語彙）",meta:"目安時間：7分（全7問 · Q1〜Q7）"},grammar:{title:"第2部：言語知識（文法）・読解 【文法】",meta:"目安時間：5分（全5問 · Q8〜Q12）"},reading:{title:"第2部：言語知識（文法）・読解 【読解】",meta:"目安時間：10分（全4問 · Q13〜Q16）"},listening:{title:"第3部：聴解（リスニング）",meta:"目安時間：8分（全4問 · Q17〜Q20）"}},y=r?s.questions.filter(l=>l.booklet===d):s.questions;let k="";for(const l of y){if(l.section!==a){a=l.section;const b=p[l.section];k+=`
        <div class="section-divider-banner" id="sec-${l.section}">
          <span>${$(b.title)}</span>
          <span style="font-size:0.78rem; font-weight:600; color:#d4d4d8;">${$(b.meta)}</span>
        </div>
      `}if(l.mondaiId!==c&&(c=l.mondaiId,k+=`
        <div class="mondai-header">
          ${M(l.mondaiTitle)}
        </div>
      `),l.passageText||l.passageTable){const b=l.passageTitle?`<div class="passage-title-bar">${M(l.passageTitle)}</div>`:"",q=l.passageLabel?`<b>${$(l.passageLabel)}</b> `:"",T=(l.passageText||"").split(/\n\n+/).filter(Boolean).map((g,x)=>`<p class="passage-paragraph">${x===0?q:""}${M(g)}</p>`).join("");let h="";if(l.passageTable){const g=l.passageTable.headers.map(R=>`<th>${M(R)}</th>`).join(""),x=l.passageTable.rows.map(R=>`<tr>${R.map(F=>`<td>${M(F)}</td>`).join("")}</tr>`).join("");h=`
          <div class="info-table-wrap">
            <table class="info-table">
              <thead><tr>${g}</tr></thead>
              <tbody>${x}</tbody>
            </table>
          </div>
        `}const u=l.passageNotes?`<div class="passage-notes">${M(l.passageNotes)}</div>`:"";k+=`
        <div class="reading-passage-box style-${l.passageStyle||"essay"}">
          ${b}
          ${T}
          ${h}
          ${u}
        </div>
      `}let f="";if(l.section==="listening"){const b=e.playingQuestion===l.qNum,q=n||!!e.openTranscripts[l.qNum],T=l.audioFile||`./audio/d${s.day}-q${l.qNum}.mp3`,h=(l.dialogue||[]).map(u=>`
          <div class="dialogue-line">
            <span class="speaker-tag">${u.speaker==="M"?"男 (Male)":"女 (Female)"}</span>
            ${M(u.text)}
          </div>
        `).join("");f=`
        <div class="listening-box">
          <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
            🎧 <b>状況：</b>${M(l.listeningIntro)}
          </div>
          <div class="listening-controls">
            <button class="btn-audio ${b?"playing":""}" data-action="play-audio" data-qnum="${l.qNum}">
              ${b?"⏹ 音声を停止 (Stop Audio)":"▶ 会話音声を再生 (Play Dialogue MP3)"}
            </button>
            <audio controls preload="none" src="${$(T)}" style="height:32px; max-width:240px;"></audio>
            <button class="btn-secondary" data-action="toggle-script" data-qnum="${l.qNum}">
              ${q?"スクリプトを隠す (Hide Text)":"📖 スクリプトを見る (Show Dialogue Text)"}
            </button>
          </div>
          ${q?`<div class="dialogue-transcript">
                  ${h}
                </div>`:""}
        </div>
      `}let E="";if(l.type==="star"){const b=i.starSlots[l.qNum]||[null,null,null,null],q=[0,1,2,3].map(h=>{const u=h+1===l.starPosition,g=b[h],x=g!=null?`${g+1}. ${l.options[g]}`:u?"★":`Slot ${h+1}`;return`<span class="star-slot ${u?"is-star":""}" data-action="clear-star-slot" data-qnum="${l.qNum}" data-slot="${h}" title="Tap to clear slot">${$(x)}</span>`}).join(""),T=l.options.map((h,u)=>`<button class="btn-secondary" style="padding:0.22rem 0.55rem; font-size:0.78rem;" data-action="add-star-frag" data-qnum="${l.qNum}" data-optidx="${u}">+${u+1}: ${$(h)}</button>`).join(" ");E=`
        <div class="star-builder-box">
          <div style="font-size:0.75rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.3rem;">
            ★ Sentence Scramble Helper (Tap fragments below to test order; slot ${l.starPosition} is ★):
          </div>
          <div class="star-slots-row">
            <span>${M(l.prefix)}</span>
            ${q}
            <span>${M(l.suffix)}</span>
          </div>
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
            ${T}
            <button class="btn-secondary" style="padding:0.22rem 0.5rem; font-size:0.72rem;" data-action="reset-star" data-qnum="${l.qNum}">Clear</button>
          </div>
        </div>
      `}const L=i.answers[l.qNum],Q=l.options.every(b=>b.length<=16)?"compact-grid":"";!n&&l.hideTargetReading&&l.targetWord;const O=l.options.map((b,q)=>{const T=L===q;let h=T?"selected":"";n&&(q===l.answer?h="graded-correct":T&&q!==l.answer&&(h="graded-wrong"));const u=l.mondaiId==="v-m1"?$(b):M(b,{qNum:l.qNum});return`
          <div class="option-row ${h}">
            <button
              type="button"
              class="option-bubble"
              data-action="select-option"
              data-qnum="${l.qNum}"
              data-optidx="${q}"
              aria-label="Select choice ${q+1}"
            >
              ${q+1}
            </button>
            <div class="option-text">
              ${u}
            </div>
            ${n?q===l.answer?'<span class="badge badge-pass">✓ 正解</span>':T?'<span class="badge badge-fail">✗ 選択</span>':"":`<button type="button" class="option-select-Action" data-action="select-option" data-qnum="${l.qNum}" data-optidx="${q}">
                    ${T?"✓ Chosen":"Select"}
                  </button>`}
          </div>
        `}).join("");let j="";if(n){const b=L===l.answer,q=l.optionReasons||[],T=l.options.map((h,u)=>{const g=u===l.answer,x=L===u&&!g,R=g?"elim-correct":x?"elim-user-wrong":"",F=x?' <span class="badge badge-fail" style="margin-left:0.35rem;">✗ Your Pick</span>':g&&L===u?' <span class="badge badge-pass" style="margin-left:0.35rem;">✓ Your Pick</span>':"",J=q[u]||(g?"✓ Correct choice.":"✗ Distractor.");return`
            <div class="elimination-item ${R}">
              <div>
                <b>Choice ${u+1}: 「${$(h.replace(/<\/?u>/g,""))}」</b>${F}
              </div>
              <div style="margin-top:0.15rem; color:#27272a;">
                ${$(J)}
              </div>
            </div>
          `}).join("");j=`
        <div class="explanation-box ${b?"is-correct":"is-wrong"}">
          <div style="font-size:0.92rem; margin-bottom:0.35rem;">
            <b>${b?`✓ Correct (正解：選択肢 ${l.answer+1})`:L!==void 0?`✗ Incorrect (You picked ${L+1} · Correct Answer: Choice ${l.answer+1})`:`✗ Unanswered (Correct Answer: Choice ${l.answer+1})`}</b>
          </div>
          <div>${$(l.explanation)}</div>
          ${l.strategyTip?`<div class="strategy-tip-banner">${$(l.strategyTip)}</div>`:""}
          <div class="elimination-list">
            <div class="elimination-title">🔍 Process of Elimination (消去法 — Why 1–${l.options.length} Are Right or Wrong):</div>
            ${T}
          </div>
        </div>
      `}k+=`
      <div class="question-block" id="q-block-${l.qNum}">
        ${f}
        <div class="question-prompt-row">
          <span class="q-number-box">${l.qNum}</span>
          <div class="q-prompt-text">
            ${M(l.prompt)}
          </div>
        </div>
        ${E}
        <div class="options-list ${Q}">
          ${O}
        </div>
        ${j}
      </div>
    `}let D="";if(e.showJumpDrawer){const l=(E,L,Q)=>{let O="";for(let j=L;j<=Q;j++){const b=s.questions[j-1];if(!b)continue;const q=i.answers[j];let T=q!==void 0?"answered":"";n&&(T=q===b.answer?"correct":"wrong"),O+=`<button class="q-jump-pill ${T}" data-action="jump-to-q" data-qnum="${j}">${j}</button>`}return`
        <div class="q-jump-section-label">${$(E)}</div>
        <div class="q-jump-grid">${O}</div>
      `};D=`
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
    `}let N="";if(n&&i.score){const l=i.score,f=l.mondaiStats||{},E=[];r&&(l.readRaw<10&&E.push(`<b>Reading Bottleneck (${l.readRaw}/16 raw — Safe Pass Target: ≥10/16):</b> Reading is the #1 N3 fail point (~3.5–4 scaled pts per question!). Enforce the <b>Minute-17 Hard Stop on Grammar</b> so you always keep 53 minutes for Reading.`),f["r-m7"]&&f["r-m7"].right<f["r-m7"].total&&E.push(`<b>Missed Flyer Points (M7 情報検索: ${f["r-m7"].right}/${f["r-m7"].total}):</b> Jump to M7 <b>FIRST at Minute 17</b> while fresh (~8 easy scaled pts!). Extract the 3–4 constraints first, then always read the <b>※ / ただし</b> footnotes.`),f["v-m1"]&&f["v-m1"].right<f["v-m1"].total-1&&E.push(`<b>Kanji Reading 2×2 Grids (M1: ${f["v-m1"].right}/${f["v-m1"].total}):</b> 5/8 questions are exact <b>2×2 grids</b> (Left Kanji × Right Kanji). Solve the ONE kanji you know from speaking to kill 2 options instantly, and watch long vs. short vowels (う/い).`),f["g-m2"]&&f["g-m2"].right<f["g-m2"].total-1&&E.push(`<b>★ Sentence Scramble (M2: ${f["g-m2"].right}/${f["g-m2"].total}):</b> Lock Slot 4 (Right Boundary) & Slot 1 (Left Boundary) first, then fuse any 2-tile fixed frame. Remember ★ sits in Slot 3 ~92% of the time on real N3.`),f["l-問題1"]&&f["l-問題1"].right<f["l-問題1"].total-1&&E.push(`<b>Listening M1 Reversals (${f["l-問題1"].right}/${f["l-問題1"].total}):</b> The 1st action chronologically proposed in the dialogue is <b>wrong 85% of the time</b>. Lock onto <b>まず / 〜てから / その前に</b> — don't blindly pick the last thing mentioned at the end!`),f["l-問題5"]&&f["l-問題5"].right<f["l-問題5"].total-2&&E.push(`<b>Listening M5 Quick Response (${f["l-問題5"].right}/${f["l-問題5"].total}):</b> Immediately cross out any reply awkwardly repeating a content word from the prompt (<b>86% wrong</b>), rest your finger over Column 4 (3 options only!), and trust your spoken ear.`),E.length===0&&E.push("<b>Strong Paper!</b> You cleared the core accuracy targets across sections. Review any red-flagged questions below using each question's <b>🎯 Strategy Tip</b> and <b>Process of Elimination</b>."));const L=r?`
        <div class="coaching-summary-box">
          <h3>🎯 Post-Exam Strategy & Gaming Review (Based on Your Mistakes)</h3>
          <ul>
            ${E.map(Q=>`<li>${Q}</li>`).join("")}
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
            <button class="btn-secondary" data-action="reset-day" data-day="${s.day}">Retake Paper</button>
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
        ${L}
      </div>
    `}const w=we(s,i),S=w.timePct>w.qPct+6,P=w.ticks.map(l=>`<div class="pacing-tick" style="left:${l}%;"></div>`).join(""),C=w.zones.map(l=>`<div class="pacing-zone-item" style="width:${l.w}%;">${l.text}</div>`).join("");let I="";return r&&s.booklets&&(I=`<div class="booklet-switcher-row">${s.booklets.map(E=>{let L=0;const Q=E.endQ-E.startQ+1;for(let j=E.startQ;j<=E.endQ;j++)i.answers[j]!==void 0&&L++;const O=E.id===1?"1. Vocab 30m":E.id===2?"2. Gram+Read 70m":"3. Listen 40m";return`<button type="button" class="booklet-tab-btn ${d===E.id?"active":""}" data-action="switch-booklet" data-booklet="${E.id}">${O} (${L}/${Q})</button>`}).join("")}${d===2?'<button type="button" class="booklet-tab-btn m7-jump-btn" data-action="jump-to-q" data-qnum="72">⚡ Jump to M7 Flyer (Q72–73)</button>':""}</div>`),`
    <div class="exam-sticky-bar">
      <div class="exam-sticky-top-row">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-secondary" data-action="pause-and-exit" title="Save progress and return to Daily List">
            ← Save & Exit
          </button>
          <span style="font-weight:800; font-size:0.88rem;">${e.level} #${s.day} (${$(s.labelJa)})</span>
          ${n?"":`<span id="live-pace-target-text" style="font-size:0.72rem; font-weight:700; color:var(--accent); background:var(--accent-bg); padding:0.12rem 0.45rem; border-radius:4px;">${$(w.targetText)}</span>`}
        </div>

        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          ${n?'<span class="badge badge-pass">Graded · Review & Tips</span>':`
            <div id="live-timer-box" class="timer-box ${e.timerPaused?"paused":""} ${w.remSec<300?"urgent":""}" title="Timer automatically pauses when you switch tabs or close the browser">
              <span>⏱</span>
              <span id="live-timer-val">${_(w.remSec)}</span>
            </div>
          `}
          <button class="btn-secondary" data-action="toggle-jump-drawer">
            📋 ${m}/${s.totalQuestions} Qs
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
            <div class="pacing-label">✓ Questions<br/><b>${w.answeredLabel} Done</b></div>
            <div class="pacing-track" title="Your Question Progress aligned with section time weights">
              ${P}
              <div class="pacing-fill-questions" style="width:${w.qPct}%;"></div>
            </div>
          </div>

          <div class="pacing-row">
            <div class="pacing-label">⏱ Time Pace<br/><b id="live-time-bar-label">⏱ ${Math.floor(w.elapsed/60)}m / ${w.totalMins}m</b></div>
            <div class="pacing-track" title="Time Pacing with Section Deadlines">
              ${P}
              <div id="live-time-bar-fill" class="pacing-fill-time ${S?"behind":""}" style="width:${w.timePct.toFixed(1)}%;"></div>
            </div>
          </div>

          <div class="pacing-zones-legend">
            ${C}
          </div>
        </div>
      `}
    </div>

    ${D}
    ${N}

    <div class="exam-booklet">
      <div class="booklet-cover-banner">
        <div class="b-series">${r?`2026年12月6日対策 · 本試験フル実戦模試（第${s.day}回 / 全${t.length}回 · 140分・全101問）`:`2026年12月6日対策 · 30分短縮実戦模試（第${s.day}回 / 全${t.length}回 · 全20問）`}</div>
        <div class="b-level">日本語能力試験 ${e.level}（${$(s.labelJa)}）</div>
        <div class="b-meta">
          💡 <b>Tap any Japanese word</b> to open it in <b>jpdb.io</b>. Tap the numbered circle <b>(1–4)</b> to choose your answer. ${r&&d===2?"<b>⚡ Booklet 2 Plan:</b> Stop Grammar at 17m → Jump to M7 Flyer (Q72–73) first!":""}
        </div>
      </div>

      ${k}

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
            <b>Total Answered: ${m} / ${s.totalQuestions} questions</b>
            <div style="font-size:0.8rem; color:var(--ink-muted);">
              Not finished yet? Tap "Save & Pause for Later" to stop now and resume your remaining booklets later today.
            </div>
          </div>
          <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
            <button class="btn-secondary" data-action="pause-and-exit">⏸ Save & Pause for Later</button>
            <button class="btn-primary" data-action="grade-exam">✓ Complete & Grade Paper #${s.day}</button>
          </div>
        </div>
      `}
    </div>
  `}function Re(){const t=z();if(e.loadingExams||!t.length)return`<div class="hero-banner"><b>Loading ${e.level} Score Progress...</b></div>`;const s=pe(),i=t.map(u=>({exam:u,state:B(u.day)})).filter(u=>u.state.status==="completed"&&u.state.score),n=i.length,r=n>0?i[n-1].state.score.totalScore:null,d=n>0?Math.max(...i.map(u=>u.state.score.totalScore)):null,m=n>0?Math.round(i.reduce((u,g)=>u+g.state.score.totalScore,0)/n):null,o=Math.max(2,t.length),a=760,c=260,p=44,y=24,k=22,D=38,N=a-p-y,w=c-k-D,S=u=>p+(u-1)/(o-1)*N,P=(u,g=180)=>k+w-u/g*w,I=[0,60,s,120,180].map(u=>{const g=P(u,180),x=u===s;return`
        <line x1="${p}" y1="${g}" x2="${a-y}" y2="${g}"
          stroke="${x?"#15803d":"#d6d3c9"}"
          stroke-width="${x?"2":"1"}"
          stroke-dasharray="${x?"6,4":"none"}" />
        <text x="${p-8}" y="${g+4}" text-anchor="end" font-size="11" font-weight="${x?"800":"600"}" fill="${x?"#15803d":"#52525b"}">${u}</text>
      `}).join(""),f=(t.length<=12?t.map(u=>u.day):[1,5,10,15,20,25,30,t.length]).map(u=>{const g=S(u),x=t[u-1];if(!x)return"";const R=t.length<=12?`#${u} (${x.tag||""})`:`D${u} (${x.labelJa.replace(/（.*）/,"")})`;return`
        <line x1="${g}" y1="${k}" x2="${g}" y2="${k+w}" stroke="#ece9df" stroke-width="1" />
        <text x="${g}" y="${c-12}" text-anchor="middle" font-size="10" font-weight="700" fill="#52525b">${$(R)}</text>
      `}).join(""),E=i.map(u=>`${S(u.exam.day)},${P(u.state.score.totalScore,180)}`).join(" "),L=i.map(u=>{const g=S(u.exam.day),x=P(u.state.score.totalScore,180),R=u.state.score.passed;return`
        <circle cx="${g}" cy="${x}" r="5.5" fill="${R?"#15803d":"#b45309"}" stroke="#ffffff" stroke-width="2" />
        <text x="${g}" y="${x-9}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#18181b">${u.state.score.totalScore}</text>
      `}).join(""),O=[0,19,30,45,60].map(u=>{const g=P(u,60),x=u===19;return`
        <line x1="${p}" y1="${g}" x2="${a-y}" y2="${g}"
          stroke="${x?"#b91c1c":"#d6d3c9"}"
          stroke-width="${x?"1.8":"1"}"
          stroke-dasharray="${x?"5,4":"none"}" />
        <text x="${p-8}" y="${g+4}" text-anchor="end" font-size="11" font-weight="${x?"800":"600"}" fill="${x?"#b91c1c":"#52525b"}">${u}</text>
      `}).join(""),j=i.map(u=>`${S(u.exam.day)},${P(u.state.score.langScore,60)}`).join(" "),b=i.map(u=>`${S(u.exam.day)},${P(u.state.score.readScore,60)}`).join(" "),q=i.map(u=>`${S(u.exam.day)},${P(u.state.score.listenScore,60)}`).join(" "),T=i.map(u=>{const g=S(u.exam.day);return`
        <circle cx="${g}" cy="${P(u.state.score.langScore,60)}" r="4" fill="#1d4ed8" />
        <circle cx="${g}" cy="${P(u.state.score.readScore,60)}" r="4" fill="#b45309" />
        <circle cx="${g}" cy="${P(u.state.score.listenScore,60)}" r="4" fill="#15803d" />
      `}).join(""),h=i.length===0?`<tr><td colspan="7" style="text-align:center; padding:1.25rem; color:var(--ink-muted);">No completed ${e.level} daily exams yet. Complete Day 1 to see your score plotted here!</td></tr>`:i.slice().reverse().map(({exam:u,state:g})=>{const x=g.score,R=u.durationSeconds||1800,F=_(R-Math.min(R,g.remainingSeconds||0));return`
              <tr>
                <td><b>${e.level} #${u.day}</b> (${$(u.labelJa)})</td>
                <td><b>${x.totalScore} / 180</b></td>
                <td>${x.langScore} / 60</td>
                <td>${x.readScore} / 60</td>
                <td>${x.listenScore} / 60</td>
                <td>${F}</td>
                <td>
                  <span class="badge ${x.passed?"badge-pass":"badge-fail"}">${x.passed?"PASS":"FAIL"}</span>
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
      <p class="chart-sub">Green dashed line = <b>${s} / 180 Official JLPT ${e.level} Overall Pass Threshold (合格ライン)</b></p>
      <div class="svg-chart-wrap">
        <svg viewBox="0 0 ${a} ${c}" width="100%" style="min-width:520px; display:block;">
          ${I}
          ${f}
          ${i.length>=2?`<polyline fill="none" stroke="#18181b" stroke-width="3" points="${E}" />`:""}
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
        <svg viewBox="0 0 ${a} ${c}" width="100%" style="min-width:520px; display:block;">
          ${O}
          ${f}
          ${i.length>=2?`
            <polyline fill="none" stroke="#1d4ed8" stroke-width="2.2" points="${j}" />
            <polyline fill="none" stroke="#b45309" stroke-width="2.2" points="${b}" />
            <polyline fill="none" stroke="#15803d" stroke-width="2.2" points="${q}" />
          `:""}
          ${T}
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
            ${h}
          </tbody>
        </table>
      </div>
    </div>
  `}function Ne(){const t=he();if(e.loadingDeck||!t.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Unlimited Exam Word Deck...</b></div>`;let s=0,i=0,n=0,r=0;for(const a of t){if(e.deckHideKatakana&&oe(a.w))continue;!/[\u4e00-\u9faf]/.test(a.w)&&!oe(a.w)&&r++;const c=Z(a);c==="mastered"?s++:c==="struggling"||ae(a)?i++:c==="reviewing"&&n++}const d=e.deckQueue,m=d.length>0?d[e.deckCursor%d.length]:null;let o="";if(!m)o=`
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
    `;else if(e.deckViewMode==="table"){const a=d.map(c=>{const p=Z(c),y=p==="struggling"||ae(c),k=/[\u4e00-\u9faf]/.test(c.w);return`
          <tr class="${p==="mastered"?"row-mastered":y?"row-struggling":p==="reviewing"?"row-reviewing":""}" id="tbl-row-${c.id}">
            <td class="cell-word">
              <div class="td-word-stack">
                <span class="td-word-kanji">
                  <a class="jp-word" href="${re(c.w)}" target="_blank" rel="noopener noreferrer">${$(c.w)}</a>
                </span>
                ${k&&c.r&&c.r!==c.w?`<span class="td-word-faint-hira" data-action="reveal-masked-cell" title="Tap to darken reading">${$(c.r)}</span>`:""}
              </div>
            </td>
            <td class="cell-rate">
              <div class="mini-rate-group">
                <button type="button" class="mini-rate-btn ${y?"active":""}" data-action="rate-table-row" data-cid="${c.id}" data-word="${$(c.w)}" data-status="struggling" title="Red · Weak">🔴</button>
                <button type="button" class="mini-rate-btn ${p==="reviewing"?"active":""}" data-action="rate-table-row" data-cid="${c.id}" data-word="${$(c.w)}" data-status="reviewing" title="Amber · Good">🟡</button>
                <button type="button" class="mini-rate-btn ${p==="mastered"?"active":""}" data-action="rate-table-row" data-cid="${c.id}" data-word="${$(c.w)}" data-status="mastered" title="Green · Mastered">🟢</button>
              </div>
            </td>
            <td class="cell-kparts td-kparts-cell">${$(c.km||"かな語 (Kana)")}</td>
            <td class="cell-meaning td-meaning-cell">${$(c.m)}</td>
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
            ${a}
          </tbody>
        </table>
      </div>
    `}else{const a=Z(m),c=ae(m),p=m.day?`${e.level} · Day ${m.day} Paper (Q${m.qNum})`:`JLPT ${e.level} Core Exam Bank`;let y='<span class="badge badge-not-started">New Card</span>';a==="mastered"?y='<span class="badge badge-pass">🟢 Mastered</span>':a==="struggling"||c?y=`<span class="badge badge-fail">🔴 ${c?"Missed in Paper":"Struggling / Again"}</span>`:a==="reviewing"&&(y='<span class="badge badge-progress">🟡 Reviewing</span>');const k=re(m.w);o=`
      <div class="anki-card" data-action="flip-anki-card" title="Tap anywhere on card to flip">
        <div>
          <div class="anki-card-top">
            <span style="font-size:0.72rem; font-weight:800; color:var(--ink-muted);">
              ${e.deckCursor%d.length+1}/${d.length} · ${$(p)} · 🟢${s} 🔥${i}
            </span>
            <div style="display:flex; gap:0.35rem; align-items:center;">
              ${y}
            </div>
          </div>

          <div class="anki-word-front">${$(m.w)}</div>

          ${m.ja?`<div class="anki-sentence-front">
                  ${M(m.ja)}
                </div>`:""}
        </div>

        ${e.deckFlipped?`
          <div class="anki-back-reveal">
            <div class="anki-reading-back">【 ${$(m.r)} 】</div>
            <div class="anki-meaning-back">${$(m.m)}</div>
            ${m.km?`<div class="anki-kanji-parts-back">漢字: ${$(m.km)}</div>`:""}
            ${m.en?`<div class="anki-note-back"><b>Context:</b> ${$(m.en)}</div>`:""}
            ${m.note?`<div class="anki-note-back"><b>💡 Note:</b> ${$(m.note)}</div>`:""}
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-top:0.15rem;">
              <a class="btn-jpdb" style="padding:0.32rem 0.7rem; font-size:0.78rem;" href="${k}" target="_blank" rel="noopener noreferrer">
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
  `}function Le(t){if(!t)return 45;const s=t.mondaiId||"";return s==="v-m1"||s==="v-m2"?30:s==="v-m3"||s==="v-m4"||s==="v-m5"?50:s==="g-m1"?40:s==="g-m2"?60:s==="g-m3"?75:s==="r-m4"?150:s==="r-m5"||s==="r-m7"?180:s==="r-m6"?210:s==="l-問題1"||s==="l-問題2"||s==="l-問題3"?90:s==="l-問題4"||s==="l-問題5"?45:60}function Ae(t){if(t.strategyTip)return t.strategyTip;const s=t.mondaiId||"";return s==="v-m1"||s==="v-m2"?"🎯 2×2 Grid Split: Solve the Left Kanji vs Right Kanji separately—knowing just 1 kanji cuts to 50/50. Watch long vs short vowels (う/い).":s==="v-m3"||s==="v-m4"||s==="v-m5"?"🎯 Collocation & Paraphrase: Test the particle/verb collocation aloud mentally; in M4 prefer simpler native Japanese (和語) and distrust shared-kanji bait.":s==="g-m1"?"🎯 Connection (接続) First: Check left/right form attachment (Noun+の, V plain, ます-stem) before translating — eliminates ~50% immediately.":s==="g-m2"?"🎯 ★ Scramble Solver: Anchor Slot 4 (Right Boundary) & Slot 1 (Left Boundary) first, then fuse any 2-tile fixed frame.":s==="g-m3"?"🎯 Passage Cloze: Check the sentence right before the blank for この/その, and match the narrator viewpoint (〜てきた / 〜てくれる).":s==="r-m7"?"🎯 Flyer Protocol: Extract the person's 3–4 constraints first, cut 2 table rows, and ALWAYS check the ※ / ただし footnotes!":t.section==="reading"?"🎯 Reading Pivot GPS: Read Question Stem FIRST → locate 確かに A (Trap) → しかし / でも / つまり B (Answer). Match the paraphrase, kill unmentioned truisms.":s==="l-問題1"||s==="l-問題2"?"🎯 Listening Pivot: 1st action chronologically proposed in M1 is wrong 85% of the time; lock onto まず / 〜てから / 実は / でも. Blind tie-break: 2 or 3 (58.8%).":s==="l-問題4"||s==="l-問題5"?"🎯 Listening 3-Option ONLY (NEVER 4!): In M4 check who the arrow points to; in M5 cross out any reply repeating a content word from the prompt (86% wrong!).":"🎯 Exam Strategy: Use process of elimination (消去法) first; on blind ties inside the same 問題, avoid repeating your previous answer."}function qe(){const t=z(),s=[];for(const i of t){const n={};for(const r of i.questions)r.passageGroupId&&(r.passageText||r.passageTable)&&(n[r.passageGroupId]={passageTitle:r.passageTitle||null,passageStyle:r.passageStyle||"essay",passageText:r.passageText||null,passageTable:r.passageTable||null,passageNotes:r.passageNotes||null});for(const r of i.questions){const d=r.passageGroupId?n[r.passageGroupId]:null;s.push({...r,uid:`${e.level}-p${i.day}-q${r.qNum}`,paperDay:i.day,paperLabel:i.labelEn,passageTitle:r.passageTitle||(d==null?void 0:d.passageTitle)||null,passageStyle:r.passageStyle||(d==null?void 0:d.passageStyle)||"essay",passageText:r.passageText||(d==null?void 0:d.passageText)||null,passageTable:r.passageTable||(d==null?void 0:d.passageTable)||null,passageNotes:r.passageNotes||(d==null?void 0:d.passageNotes)||null})}}return s}function xe(t){return e.store.qDeck||(e.store.qDeck={}),e.store.qDeck[t]||null}function je(t,s){e.store.qDeck||(e.store.qDeck={});const i=e.store.qDeck[t]||{reps:0};e.store.qDeck[t]={result:s?"right":"wrong",reps:(i.reps||0)+1},A()}function ee(){e.qDeckTimerInterval&&(clearInterval(e.qDeckTimerInterval),e.qDeckTimerInterval=null)}function ke(){const t=document.getElementById("qdeck-timer-val"),s=document.getElementById("qdeck-timer-box"),i=document.getElementById("qdeck-timer-fill"),n=e.qDeckRemaining,r=Math.max(1,e.qDeckTotalSec),d=Math.max(0,Math.min(100,n/r*100));t&&(t.textContent=_(n)),s&&(s.classList.toggle("urgent",n<=10),s.classList.toggle("paused",!le())),i&&(i.style.width=`${d.toFixed(1)}%`,i.classList.toggle("warn",d<=40&&d>18),i.classList.toggle("danger",d<=18))}function Te(t=!1){ee();const s=e.qDeckQueue;if(!s.length)return;const i=s[e.qDeckCursor%s.length];if(e.qDeckRevealed)return;e.qDeckRevealed=!0,e.qDeckTimedOut=t;const n=e.qDeckSelected===i.answer;e.qDeckSessionTotal++,n&&e.qDeckSessionRight++,je(i.uid,n),v()}function se(){ee(),G();const t=e.qDeckQueue;if(e.qDeckSelected=null,e.qDeckRevealed=!1,e.qDeckTimedOut=!1,e.qDeckStarSlots=[null,null,null,null],e.qDeckShowScript=!1,e.qDeckShowPivot=!1,!t.length){e.qDeckTotalSec=45,e.qDeckRemaining=45;return}const s=t[e.qDeckCursor%t.length],i=Le(s);e.qDeckTotalSec=i,e.qDeckRemaining=i,e.qDeckTimerInterval=setInterval(()=>{if(e.activeTab!=="qdeck"||e.qDeckRevealed){ee();return}if(!le()){ke();return}e.qDeckRemaining>0&&(e.qDeckRemaining--,ke(),e.qDeckRemaining<=0&&Te(!0))},1e3)}function X(t=!0){let i=qe().filter(n=>{if(e.qDeckFilter==="reading")return n.section==="reading";if(e.qDeckFilter==="grammar")return n.section==="grammar";if(e.qDeckFilter==="vocab")return n.section==="vocab";if(e.qDeckFilter==="listening")return n.section==="listening";if(e.qDeckFilter==="missed"){const r=xe(n.uid);return r&&r.result==="wrong"}return!0});if(t){i=[...i];for(let n=i.length-1;n>0;n--){const r=Math.floor(Math.random()*(n+1));[i[n],i[r]]=[i[r],i[n]]}}e.qDeckQueue=i,e.qDeckCursor=0,e.activeTab==="qdeck"&&se()}function Be(){const t=z();if(e.loadingExams||!t.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Timed Question Deck...</b></div>`;const s=qe();let i=0,n=0,r=0,d=0,m=0;for(const b of s){b.section==="reading"?n++:b.section==="grammar"?r++:b.section==="vocab"?d++:b.section==="listening"&&m++;const q=xe(b.uid);q&&q.result==="wrong"&&i++}const o=e.qDeckQueue,a=o.length>0?o[e.qDeckCursor%o.length]:null,c=e.qDeckSessionTotal>0?Math.round(e.qDeckSessionRight/e.qDeckSessionTotal*100):null,p=`
    <div class="deck-filter-bar">
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="all"?"active":""}" data-action="set-qdeck-filter" data-filter="all">
        🎲 Mix All (${s.length})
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
  `;if(!a)return`
      <div class="qdeck-wrap">
        ${p}
        <div class="hero-banner" style="text-align:center; padding:1.75rem 1.2rem;">
          <h2 style="margin:0 0 0.5rem;">🎉 No missed questions in this filter yet!</h2>
          <p style="font-size:0.88rem; color:var(--ink-muted); margin:0 0 1rem;">
            Pick <b>Mix All</b> or any section filter above to start timed question-by-question practice.
          </p>
          <button class="btn-primary" data-action="set-qdeck-filter" data-filter="all">Start Mix All (${s.length} Qs)</button>
        </div>
      </div>
    `;const y=e.qDeckRevealed,k=e.qDeckSelected,D=Math.max(0,Math.min(100,e.qDeckRemaining/Math.max(1,e.qDeckTotalSec)*100)),N=D<=18?"danger":D<=40?"warn":"",w=/(しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※)/g,S=/(つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)/g,P=/(確かに|たしかに|もちろん|通常|しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※|つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)/g;function C(b){return b?String(b).split(/(<u>[\s\S]*?<\/u>)/g).map(T=>T.startsWith("<u>")&&T.endsWith("</u>")?M(T):T.split(P).filter(Boolean).map(h=>/^(確かに|たしかに|もちろん|通常)$/.test(h)?`<mark class="pivot-trap">${M(h)}</mark>`:/^(しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※)$/.test(h)?`<mark class="pivot-turn">${M(h)}</mark>`:/^(つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)$/.test(h)?`<mark class="pivot-ans-word">${M(h)}</mark>`:M(h)).join("")).join(""):""}function I(b){return b?(w.lastIndex=0,S.lastIndex=0,w.test(b)||S.test(b)):!1}function l(b,q,T=!1){if(!b)return"";if(!q)return M(b);const h=String(b).match(/[^。！？\n]+[。！？]?|\n+/g)||[String(b)],u=(()=>{for(let g=h.length-1;g>=0;g--)if(h[g].trim())return g;return-1})();return h.map((g,x)=>{if(!g.trim())return g.replace(/\n/g,"<br/>");w.lastIndex=0;const R=w.exec(g);if(R){const F=g.slice(0,R.index),J=R[0],Y=g.slice(R.index+J.length),K=(F.match(/<u>/g)||[]).length,de=(F.match(/<\/u>/g)||[]).length;return K===de?`${C(F)}<mark class="pivot-turn">${M(J)}</mark><span class="pivot-answer-zone">${C(Y)}</span>`:`<span class="pivot-answer-zone">${C(g)}</span>`}return S.lastIndex=0,S.test(g)?`<span class="pivot-answer-zone">${C(g)}</span>`:T&&x===u?`<span class="pivot-answer-zone">${C(g)}</span>`:C(g)}).join("")}let f="";if(a.passageText||a.passageTable){const b=a.section==="reading"&&e.qDeckShowPivot,q=`${a.passageText||""}
${a.passageNotes||""}`,T=b&&!I(q),h=a.section==="reading"?`
      <div class="pivot-toolbar">
        <button type="button" class="btn-pivot-hint ${b?"active":""}" data-action="qdeck-toggle-pivot">
          🔍 ${b?"Hide Pivot Hint":"Pivot Hint"}
        </button>
        ${b?`<span class="pivot-legend">
                <span class="pl-chip pl-trap">Setup</span>
                <span class="pl-chip pl-turn">Pivot / ※</span>
                <span class="pl-chip pl-ans">Answer Zone</span>
              </span>`:""}
      </div>
    `:"",u=a.passageTitle?`<div class="passage-title-bar">${M(a.passageTitle)}</div>`:"",g=(a.passageText||"").split(/\n\n+/).filter(Boolean),x=g.map((J,Y)=>{const K=Y===g.length-1&&!a.passageNotes;return`<p class="passage-paragraph">${l(J,b,T&&K)}</p>`}).join("");let R="";if(a.passageTable){const J=a.passageTable.headers.map(K=>`<th>${M(K)}</th>`).join(""),Y=a.passageTable.rows.map(K=>`<tr>${K.map(de=>`<td>${M(de)}</td>`).join("")}</tr>`).join("");R=`<div class="info-table-wrap"><table class="info-table"><thead><tr>${J}</tr></thead><tbody>${Y}</tbody></table></div>`}const F=a.passageNotes?`<div class="passage-notes">${l(a.passageNotes,b,T)}</div>`:"";f=`
      ${h}
      <div class="reading-passage-box style-${a.passageStyle||"essay"}" style="margin-top:0.35rem;">
        ${u}
        ${x}
        ${R}
        ${F}
      </div>
    `}let E="";if(a.section==="listening"){const b=e.playingQuestion===a.uid,q=y||e.qDeckShowScript,T=a.audioFile||`./audio/d${a.paperDay}-q${a.qNum}.mp3`,h=(a.dialogue||[]).map(u=>`
        <div class="dialogue-line">
          <span class="speaker-tag">${u.speaker==="M"?"男 (Male)":"女 (Female)"}</span>
          ${M(u.text)}
        </div>
      `).join("");E=`
      <div class="listening-box" style="margin-top:0.35rem;">
        <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
          🎧 <b>状況：</b>${M(a.listeningIntro)}
        </div>
        <div class="listening-controls">
          <button class="btn-audio ${b?"playing":""}" data-action="qdeck-play-audio">
            ${b?"⏹ 音声を停止 (Stop)":"▶ 音声を再生 (Play MP3)"}
          </button>
          <audio controls preload="none" src="${$(T)}" style="height:32px; max-width:230px;"></audio>
          <button class="btn-secondary" data-action="qdeck-toggle-script">
            ${q?"隠す (Hide Text)":"📖 スクリプト (Script)"}
          </button>
        </div>
        ${q?`<div class="dialogue-transcript">${h}</div>`:""}
      </div>
    `}let L="";if(a.type==="star"){const b=e.qDeckStarSlots||[null,null,null,null],q=[0,1,2,3].map(h=>{const u=h+1===a.starPosition,g=b[h],x=g!=null?`${g+1}. ${a.options[g]}`:u?"★":`Slot ${h+1}`;return`<span class="star-slot ${u?"is-star":""}" data-action="qdeck-clear-star" data-slot="${h}">${$(x)}</span>`}).join(""),T=a.options.map((h,u)=>`<button class="btn-secondary" style="padding:0.2rem 0.5rem; font-size:0.78rem;" data-action="qdeck-add-star" data-optidx="${u}">+${u+1}: ${$(h)}</button>`).join(" ");L=`
      <div class="star-builder-box">
        <div style="font-size:0.74rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.28rem;">
          ★ Scramble Helper (Lock Right/Left boundary first; Slot ${a.starPosition} is ★):
        </div>
        <div class="star-slots-row">
          <span>${M(a.prefix)}</span>
          ${q}
          <span>${M(a.suffix)}</span>
        </div>
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
          ${T}
          <button class="btn-secondary" style="padding:0.2rem 0.5rem; font-size:0.72rem;" data-action="qdeck-reset-star">Clear</button>
        </div>
      </div>
    `}const Q=a.options.every(b=>b.length<=16)?"compact-grid":"",O=a.options.map((b,q)=>{const T=k===q;let h=T?"selected":"";y&&(q===a.answer?h="graded-correct":T&&q!==a.answer&&(h="graded-wrong"));const u=a.mondaiId==="v-m1"?$(b):M(b);return`
        <div class="option-row ${h}">
          <button type="button" class="option-bubble" data-action="qdeck-select-option" data-optidx="${q}">
            ${q+1}
          </button>
          <div class="option-text">${u}</div>
          ${y?q===a.answer?'<span class="badge badge-pass">✓ 正解</span>':T?'<span class="badge badge-fail">✗ 選択</span>':"":`<button type="button" class="option-select-Action" data-action="qdeck-select-option" data-optidx="${q}">
                  ${T?"✓ Picked":"Pick"}
                </button>`}
        </div>
      `}).join("");let j="";if(y){const b=k===a.answer,q=a.optionReasons||[],T=a.options.map((u,g)=>{const x=g===a.answer,R=k===g&&!x,F=x?"elim-correct":R?"elim-user-wrong":"",J=R?' <span class="badge badge-fail" style="margin-left:0.3rem;">✗ Your Pick</span>':x&&k===g?' <span class="badge badge-pass" style="margin-left:0.3rem;">✓ Your Pick</span>':"";return`
          <div class="elimination-item ${F}">
            <div><b>Choice ${g+1}: 「${$(u.replace(/<\/?u>/g,""))}」</b>${J}</div>
            <div style="margin-top:0.15rem; color:#27272a;">${$(q[g]||(x?"✓ Correct answer.":"✗ Distractor."))}</div>
          </div>
        `}).join(""),h=e.qDeckTimedOut?b?`⏱ Time's Up — ✓ Your pick (${k+1}) was CORRECT!`:`⏱ Time's Up! Correct Answer: Choice ${a.answer+1}`:b?`✓ Correct! (正解：選択肢 ${a.answer+1})`:k!=null?`✗ Incorrect (You picked ${k+1} · Correct Answer: Choice ${a.answer+1})`:`👁 Answer Revealed — Correct Answer: Choice ${a.answer+1}`;j=`
      <div class="explanation-box ${b?"is-correct":"is-wrong"}" style="margin-top:0.85rem;">
        <div style="font-size:0.94rem; margin-bottom:0.35rem;"><b>${h}</b></div>
        <div>${$(a.explanation)}</div>
        <div class="strategy-tip-banner">${$(Ae(a))}</div>
        <div class="elimination-list">
          <div class="elimination-title">🔍 Process of Elimination (消去法 — Why 1–${a.options.length} Are Right or Wrong):</div>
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
      ${p}

      <div class="qdeck-topbar">
        <div class="qdeck-top-meta">
          <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
            <span class="badge badge-not-started">#${e.qDeckCursor%o.length+1} / ${o.length}</span>
            <span style="font-size:0.78rem; font-weight:800; color:var(--ink);">
              ${e.level} Paper #${a.paperDay} · Q${a.qNum} (${$(a.mondaiId.toUpperCase())})
            </span>
            ${c!==null?`<span class="badge ${c>=63?"badge-pass":"badge-progress"}">Session: ${e.qDeckSessionRight}/${e.qDeckSessionTotal} (${c}%)</span>`:""}
          </div>
          <div id="qdeck-timer-box" class="timer-box ${e.qDeckRemaining<=10?"urgent":""}" title="Target exam pace for this question (auto-pauses if you open jpdb.io)">
            <span>⏱</span>
            <span id="qdeck-timer-val">${_(e.qDeckRemaining)}</span>
            <span style="font-size:0.72rem; opacity:0.75; font-weight:600;">/ ${_(e.qDeckTotalSec)}</span>
          </div>
        </div>
        <div class="qdeck-timer-track">
          <div id="qdeck-timer-fill" class="qdeck-timer-fill ${N}" style="width:${D.toFixed(1)}%;"></div>
        </div>
      </div>

      <div class="qdeck-card">
        <div class="mondai-header" style="margin:0 0 0.7rem; font-size:0.84rem; padding:0.45rem 0.65rem;">
          ${M(a.mondaiTitle)}
        </div>

        ${f}
        ${E}

        <div class="question-prompt-row" style="margin-top:0.5rem;">
          <span class="q-number-box">Q</span>
          <div class="q-prompt-text">${M(a.prompt)}</div>
        </div>

        ${L}

        <div class="options-list ${Q}">
          ${O}
        </div>

        ${j}
      </div>

      ${y?`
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
            ${k!=null?`✓ Finish & Check (Choice ${k+1})`:"👁 Finish & Reveal Answer"}
          </button>
        </div>
      `}
    </div>
  `}function Ie(){if(!e.showBackupModal)return"";const t=btoa(unescape(encodeURIComponent(JSON.stringify(e.store))));return`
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
        <textarea id="backup-code-box" rows="3" style="width:100%; font-family:monospace; font-size:0.76rem; padding:0.45rem; border-radius:4px;">${$(t)}</textarea>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-jpdb" data-action="copy-backup">📋 Copy Backup Code</button>
          <button class="btn-jpdb secondary" data-action="restore-backup">📥 Restore from Code in Box</button>
        </div>
      </div>
    </div>
  `}function v(){const t=document.getElementById("app");if(!t)return;let s="";e.activeTab==="exam"&&e.currentExamDay?s=Qe():e.activeTab==="qdeck"?s=Be():e.activeTab==="deck"?s=Ne():e.activeTab==="progress"?s=Re():s=Ce(),t.innerHTML=`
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
      ${s}
    </main>

    ${Ie()}
  `}document.addEventListener("click",t=>{var r,d,m;if(t.target.closest(".jp-word, a.btn-jpdb")){t.stopPropagation();return}const i=t.target.closest("[data-action]");if(!i)return;const n=i.getAttribute("data-action");if(n==="switch-level"){const o=(i.getAttribute("data-level")||"N3").toUpperCase();if(o===e.level)return;U(),ee(),G(),e.level=o;try{localStorage.setItem(ue,o);const a=new URL(window.location.href);a.searchParams.set("level",o.toLowerCase()),window.history.replaceState({},"",a.toString())}catch{}e.store=ye(o),e.currentExamDay=null,e.deckQueue=[],e.qDeckQueue=[],e.activeTab==="exam"&&(e.activeTab="daily"),$e(o),e.activeTab==="deck"&&ge(o),e.activeTab==="qdeck"&&e.examsByLevel[o]&&(X(!0),v());return}if(n==="share-level-link"){const o=e.level==="N3"?"n4":"n3",a=`${window.location.origin}${window.location.pathname}?level=${o}`;(r=navigator.clipboard)==null||r.writeText(a),alert(`Copied direct ${o.toUpperCase()} link to clipboard:
${a}

Send this to your friend—it will open directly on the ${o.toUpperCase()} exam papers with his own independent progress!`);return}if(n==="switch-tab"){const o=i.getAttribute("data-tab");U(),ee(),G(),e.activeWordPopup=null,e.activeTab=o,o==="deck"?ge(e.level):o==="qdeck"&&(e.qDeckQueue.length?e.qDeckRevealed||se():X(!0)),window.scrollTo({top:0,behavior:"smooth"}),v();return}if(n==="set-qdeck-filter"){e.qDeckFilter=i.getAttribute("data-filter")||"all",X(!0),window.scrollTo({top:0,behavior:"smooth"}),v();return}if(n==="shuffle-qdeck"){X(!0),window.scrollTo({top:0,behavior:"smooth"}),v();return}if(n==="qdeck-select-option"){if(e.qDeckRevealed)return;const o=Number(i.getAttribute("data-optidx"));e.qDeckSelected=e.qDeckSelected===o?null:o,v();return}if(n==="qdeck-finish"){Te(!1);return}if(n==="qdeck-next"){const o=e.qDeckQueue;if(!o.length)return;e.qDeckCursor=(e.qDeckCursor+1)%o.length,se(),window.scrollTo({top:0,behavior:"smooth"}),v();return}if(n==="qdeck-prev"){const o=e.qDeckQueue;if(!o.length)return;e.qDeckCursor=(e.qDeckCursor-1+o.length)%o.length,se(),window.scrollTo({top:0,behavior:"smooth"}),v();return}if(n==="qdeck-add-star"){if(e.qDeckRevealed)return;const o=Number(i.getAttribute("data-optidx")),a=[...e.qDeckStarSlots||[null,null,null,null]],c=a.findIndex(p=>p==null);if(c!==-1&&!a.includes(o)){a[c]=o,e.qDeckStarSlots=a;const p=e.qDeckQueue[e.qDeckCursor%Math.max(1,e.qDeckQueue.length)];p&&a[p.starPosition-1]!==null&&(e.qDeckSelected=a[p.starPosition-1]),v()}return}if(n==="qdeck-clear-star"){if(e.qDeckRevealed)return;const o=Number(i.getAttribute("data-slot"));e.qDeckStarSlots&&(e.qDeckStarSlots[o]=null),v();return}if(n==="qdeck-reset-star"){if(e.qDeckRevealed)return;e.qDeckStarSlots=[null,null,null,null],v();return}if(n==="qdeck-toggle-script"){e.qDeckShowScript=!e.qDeckShowScript,v();return}if(n==="qdeck-toggle-pivot"){e.qDeckShowPivot=!e.qDeckShowPivot,v();return}if(n==="qdeck-play-audio"){const o=e.qDeckQueue,a=o.length?o[e.qDeckCursor%o.length]:null;if(!a)return;if(e.playingQuestion===a.uid){G(),v();return}G(),e.playingQuestion=a.uid,v(),Se().then(()=>{if(e.playingQuestion!==a.uid)return;const c=a.audioFile||`./audio/d${a.paperDay}-q${a.qNum}.mp3`,p=new Audio(c);H=p,p.onended=()=>{e.playingQuestion===a.uid&&(e.playingQuestion=null,H=null,v())},p.onerror=()=>{e.playingQuestion=null,H=null,e.qDeckShowScript=!0,v()},p.play().catch(()=>{e.playingQuestion=null,H=null,e.qDeckShowScript=!0,v()})});return}if(n==="toggle-deck-view-mode"){const o=(d=e.deckQueue[e.deckCursor%Math.max(1,e.deckQueue.length)])==null?void 0:d.w;if(e.deckViewMode=e.deckViewMode==="card"?"table":"card",W(!1),o&&e.deckQueue.length){const a=e.deckQueue.findIndex(c=>c.w===o);a!==-1&&(e.deckCursor=a)}v();return}if(n==="toggle-hide-katakana"){e.deckHideKatakana=!e.deckHideKatakana,W(!1),v();return}if(n==="toggle-mask-reading"){e.tableMaskReading=!e.tableMaskReading,v();return}if(n==="toggle-mask-meaning"){e.tableMaskMeaning=!e.tableMaskMeaning,v();return}if(n==="reveal-masked-cell"){i.classList.toggle("revealed");return}if(n==="rate-table-row"){const o=i.getAttribute("data-cid"),a=i.getAttribute("data-word"),c=i.getAttribute("data-status");if(o&&c){const p={id:o,w:a||o},k=Z(p)===c?"new":c;te(p,k);const D=document.getElementById(`tbl-row-${o}`);D&&(D.classList.remove("row-struggling","row-reviewing","row-mastered"),k==="struggling"?D.classList.add("row-struggling"):k==="reviewing"?D.classList.add("row-reviewing"):k==="mastered"&&D.classList.add("row-mastered"),D.querySelectorAll(".mini-rate-btn").forEach(N=>{N.classList.toggle("active",N.getAttribute("data-status")===k)}))}return}if(n==="flip-anki-card"){if(!e.deckFlipped)e.deckFlipped=!0;else{const o=e.deckQueue;o.length>0&&(e.deckCursor=(e.deckCursor+1)%o.length,e.deckSessionReviewed++),e.deckFlipped=!1}v();return}if(n==="rate-anki-card"){const o=i.getAttribute("data-rating"),a=e.deckQueue;if(!a.length)return;const c=e.deckCursor%a.length,p=a[c];if(e.deckSessionReviewed++,o==="again"){te(p,"struggling"),a.splice(c,1);const y=Math.min(a.length,c+5);a.splice(y,0,p),a.length>0&&(e.deckCursor=c%a.length)}else o==="good"?(te(p,"reviewing"),e.deckCursor=(c+1)%a.length):o==="easy"&&(te(p,"mastered"),e.deckHideMastered&&e.deckFilter!=="weak"?(a.splice(c,1),a.length>0&&(e.deckCursor=c%a.length)):e.deckCursor=(c+1)%a.length);e.deckFlipped=!1,v();return}if(n==="set-deck-filter"){e.deckFilter=i.getAttribute("data-filter")||"all",W(!1),v();return}if(n==="toggle-hide-mastered"){e.deckHideMastered=!e.deckHideMastered,W(!1),v();return}if(n==="shuffle-deck"){W(!0),v();return}if(n==="prev-anki-card"){const o=e.deckQueue;if(!o.length)return;e.deckCursor=(e.deckCursor-1+o.length)%o.length,e.deckFlipped=!1,v();return}if(n==="next-anki-card"){const o=e.deckQueue;if(!o.length)return;e.deckCursor=(e.deckCursor+1)%o.length,e.deckFlipped=!1,v();return}if(n==="open-exam"){const o=Number(i.getAttribute("data-day"));e.currentExamDay=o,e.activeTab="exam",e.showJumpDrawer=!1,e.activeWordPopup=null;const a=B(o);e.activeBooklet=a.lastBooklet||1,ve(o),v(),a.status==="in_progress"&&a.lastQuestion>1?setTimeout(()=>{const c=document.getElementById(`q-block-${a.lastQuestion}`);c&&c.scrollIntoView({behavior:"smooth",block:"center"})},60):window.scrollTo({top:0,behavior:"smooth"});return}if(n==="switch-booklet"){const o=Number(i.getAttribute("data-booklet"))||1;if(G(),e.activeBooklet=o,e.currentExamDay){const a=B(e.currentExamDay);a.lastBooklet=o,A()}window.scrollTo({top:0,behavior:"smooth"}),v();return}if(n==="pause-and-exit"){U(),G(),e.activeWordPopup=null,e.activeTab="daily",window.scrollTo({top:0,behavior:"smooth"}),v();return}if(n==="toggle-jump-drawer"){e.showJumpDrawer=!e.showJumpDrawer,v();return}if(n==="jump-to-q"){const o=Number(i.getAttribute("data-qnum"));if(e.showJumpDrawer=!1,e.currentExamDay){const a=ce(e.currentExamDay),c=a==null?void 0:a.questions.find(p=>p.qNum===o);if((a==null?void 0:a.format)==="full"&&(c!=null&&c.booklet)){e.activeBooklet=c.booklet;const p=B(e.currentExamDay);p.lastBooklet=c.booklet,A()}}v(),setTimeout(()=>{const a=document.getElementById(`q-block-${o}`);a&&a.scrollIntoView({behavior:"smooth",block:"center"})},30);return}if(n==="select-option"){const o=Number(i.getAttribute("data-qnum")),a=Number(i.getAttribute("data-optidx"));if(!e.currentExamDay)return;const c=B(e.currentExamDay);if(c.status==="completed")return;c.answers[o]===a?delete c.answers[o]:c.answers[o]=a,c.lastQuestion=o,c.status="in_progress",e.activeWordPopup=null,A(),v();return}if(n==="add-star-frag"){const o=Number(i.getAttribute("data-qnum")),a=Number(i.getAttribute("data-optidx")),c=B(e.currentExamDay);if(c.status==="completed")return;const p=c.starSlots[o]?[...c.starSlots[o]]:[null,null,null,null],y=p.findIndex(k=>k==null);if(y!==-1&&!p.includes(a)){p[y]=a,c.starSlots[o]=p;const D=z().find(w=>w.day===e.currentExamDay),N=D==null?void 0:D.questions.find(w=>w.qNum===o);N&&p[N.starPosition-1]!==null&&(c.answers[o]=p[N.starPosition-1]),c.lastQuestion=o,A(),v()}return}if(n==="clear-star-slot"){const o=Number(i.getAttribute("data-qnum")),a=Number(i.getAttribute("data-slot")),c=B(e.currentExamDay);if(c.status==="completed"||!c.starSlots[o])return;c.starSlots[o][a]=null,A(),v();return}if(n==="reset-star"){const o=Number(i.getAttribute("data-qnum")),a=B(e.currentExamDay);if(a.status==="completed")return;delete a.starSlots[o],A(),v();return}if(n==="play-audio"){const o=Number(i.getAttribute("data-qnum")),c=z().find(y=>y.day===e.currentExamDay),p=c==null?void 0:c.questions.find(y=>y.qNum===o);p&&Me(p);return}if(n==="toggle-script"){const o=Number(i.getAttribute("data-qnum"));e.openTranscripts[o]=!e.openTranscripts[o],v();return}if(n==="grade-exam"){if(!e.currentExamDay)return;const a=z().find(y=>y.day===e.currentExamDay),c=B(a.day),p=Object.keys(c.answers).length;if(p<a.totalQuestions&&!window.confirm(`You have answered ${p} of ${a.totalQuestions} questions.

If you just want to take a break and continue later today, tap Cancel and use "Save & Exit".

Grade ${e.level} Day ${a.day} paper now?`))return;U(),G(),c.status="completed",c.score=Ee(a,c.answers),c.completedAt=new Date().toISOString(),A(),window.scrollTo({top:0,behavior:"smooth"}),v();return}if(n==="reset-day"){const o=Number(i.getAttribute("data-day"));if(!window.confirm(`Reset all answers and timer for ${e.level} Day ${o}?`))return;delete e.store.days[o],A(),e.activeTab==="exam"&&e.currentExamDay===o&&ve(o),v();return}if(n==="toggle-backup-modal"){e.showBackupModal=!e.showBackupModal,v();return}if(n==="copy-backup"){const o=document.getElementById("backup-code-box");o&&(o.select(),(m=navigator.clipboard)==null||m.writeText(o.value),alert("Backup code copied to clipboard!"));return}if(n==="restore-backup"){const o=document.getElementById("backup-code-box");if(!o||!o.value.trim())return;try{const a=JSON.parse(decodeURIComponent(escape(atob(o.value.trim()))));a&&a.days&&(e.store=a,A(),e.showBackupModal=!1,v(),alert("Progress restored successfully!"))}catch{alert("Invalid backup code.")}}});document.addEventListener("keydown",t=>{var s,i,n,r,d,m;e.activeTab!=="deck"||e.showBackupModal||t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA")||(t.code==="Space"?(t.preventDefault(),(s=document.querySelector('[data-action="flip-anki-card"]'))==null||s.click()):t.key==="1"?(i=document.querySelector('[data-rating="again"]'))==null||i.click():t.key==="2"?(n=document.querySelector('[data-rating="good"]'))==null||n.click():t.key==="3"?(r=document.querySelector('[data-rating="easy"]'))==null||r.click():t.key==="ArrowRight"?(d=document.querySelector('[data-action="next-anki-card"]'))==null||d.click():t.key==="ArrowLeft"&&((m=document.querySelector('[data-action="prev-anki-card"]'))==null||m.click()))});$e(e.level);
