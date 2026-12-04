(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const m of u.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&s(m)}).observe(document,{childList:!0,subtree:!0});function n(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(o){if(o.ep)return;o.ep=!0;const u=n(o);fetch(o.href,u)}})();const fe="jlpt_selected_level",ce={N3:"jlpt_n3_daily_state_v1",N4:"jlpt_n4_daily_state_v1"};function Re(){try{const a=(new URLSearchParams(window.location.search).get("level")||"").toUpperCase();if(a==="N3"||a==="N4")return localStorage.setItem(fe,a),a;const n=(localStorage.getItem(fe)||"").toUpperCase();if(n==="N3"||n==="N4")return n}catch{}return"N3"}const de="v24";if("serviceWorker"in navigator){let t=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{t||(t=!0,window.location.reload())}),window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(a=>a.update().catch(()=>{})).catch(()=>{})})}function qe(t){try{const a=ce[t]||ce.N3,n=localStorage.getItem(a);if(n){const s=JSON.parse(n);if(s&&typeof s=="object"&&s.days)return t==="N3"&&!s.n3FullLengthDec1&&(s.days={},s.n3FullLengthDec1=!0,localStorage.setItem(a,JSON.stringify(s))),s}}catch(a){console.warn("Failed to parse saved state:",a)}return t==="N3"?{days:{},n3FullLengthDec1:!0}:{days:{}}}const ke=Re(),e={level:ke,examsByLevel:{},decksByLevel:{},loadingExams:!0,loadingDeck:!1,store:qe(ke),activeTab:"daily",currentExamDay:null,activeBooklet:1,timerPaused:!1,timerInterval:null,showJumpDrawer:!1,openTranscripts:{},playingQuestion:null,activeWordPopup:null,showBackupModal:!1,deckFilter:"all",deckHideMastered:!1,deckHideKatakana:!0,deckViewMode:"card",tableMaskReading:!1,tableMaskMeaning:!1,deckQueue:[],deckCursor:0,deckFlipped:!1,deckSessionReviewed:0,qDeckFilter:"all",qDeckQueue:[],qDeckCursor:0,qDeckSelected:null,qDeckRevealed:!1,qDeckTimedOut:!1,qDeckRemaining:45,qDeckTotalSec:45,qDeckTimerInterval:null,qDeckStarSlots:[null,null,null,null],qDeckShowScript:!1,qDeckShowPivot:!1,qDeckSessionRight:0,qDeckSessionTotal:0};function J(){return e.examsByLevel[e.level]||[]}function Te(){return e.decksByLevel[e.level]||[]}function ve(){return e.level==="N4"?90:95}async function xe(t){if(e.examsByLevel[t]){e.loadingExams=!1;return}e.loadingExams=!0,y();try{const a=t==="N4"?`./data/exams-n4.json?v=${de}`:`./data/exams-n3.json?v=${de}`,s=await(await fetch(a,{cache:"no-cache"})).json();e.examsByLevel[t]=s}catch(a){console.error("Failed to load exams for",t,a),e.examsByLevel[t]=[]}e.loadingExams=!1,e.activeTab==="qdeck"&&se(!0),y()}async function ye(t){if(e.decksByLevel[t]){e.deckQueue.length||W(!1);return}e.loadingDeck=!0,y();try{const a=t==="N4"?`./data/deck-n4.json?v=${de}`:`./data/deck-n3.json?v=${de}`,s=await(await fetch(a,{cache:"no-cache"})).json();e.decksByLevel[t]=s}catch(a){console.error("Failed to load deck for",t,a),e.decksByLevel[t]=[]}e.loadingDeck=!1,W(!1),y()}function ne(t){var a,n,s;if(e.store.deck||(e.store.deck={}),t&&typeof t=="object"){const o=String(t.w||"").trim();return((a=e.store.deck[o])==null?void 0:a.status)||((n=e.store.deck[t.id])==null?void 0:n.status)||"new"}return((s=e.store.deck[t])==null?void 0:s.status)||"new"}function oe(t,a){e.store.deck||(e.store.deck={});const n=t&&typeof t=="object"?String(t.w||"").trim():String(t||"").trim(),s=e.store.deck[n]||{reps:0};e.store.deck[n]={status:a,reps:(s.reps||0)+1},t&&typeof t=="object"&&t.id&&(e.store.deck[t.id]=e.store.deck[n]),j()}function re(t){var u,m;if(!t.day||!t.qNum)return!1;const a=(u=e.store.days)==null?void 0:u[t.day];if(!a||a.status!=="completed")return!1;const s=J().find(i=>i.day===t.day),o=s==null?void 0:s.questions.find(i=>i.qNum===t.qNum);return o?((m=a.answers)==null?void 0:m[t.qNum])!==o.answer:!1}function ue(t){return/[\u30a0-\u30ff]/.test(String(t||""))}function W(t=!1){const a=Te();if(!a.length){e.deckQueue=[],e.deckCursor=0,e.deckFlipped=!1;return}const n=new Set;let s=a.filter(o=>{const u=String(o.w||"").replace(/^[〜～\s]+/,"").trim();if(!u||e.deckHideKatakana&&ue(u)||n.has(u))return!1;n.add(u);const m=ne(o),i=/[\u4e00-\u9faf]/.test(u);return e.deckHideMastered&&m==="mastered"&&e.deckFilter!=="weak"&&e.deckFilter!=="yellow"&&e.deckViewMode!=="table"?!1:e.deckFilter==="weak"?m==="struggling"||re(o):e.deckFilter==="yellow"?m==="reviewing":e.deckFilter==="kanji"?i:e.deckFilter==="kana"?!i&&!ue(u):e.deckFilter==="adverb_grammar"?o.cat==="adverb_grammar":!0});if(!t)s=[...s].sort((o,u)=>{const m=String(o.w||"").replace(/^[〜～\s]+/,""),i=String(u.w||"").replace(/^[〜～\s]+/,""),l=/[\u4e00-\u9faf]/.test(m),d=/[\u4e00-\u9faf]/.test(i);if(l!==d)return l?1:-1;if(l){const r=m.replace(/^[^\u4e00-\u9faf]+/,""),$=i.replace(/^[^\u4e00-\u9faf]+/,""),S=r.localeCompare($,"ja");if(S!==0)return S}return m.localeCompare(i,"ja")});else{s=[...s];for(let o=s.length-1;o>0;o--){const u=Math.floor(Math.random()*(o+1));[s[o],s[u]]=[s[u],s[o]]}}e.deckQueue=s,e.deckCursor=0,e.deckFlipped=!1}function j(){try{const t=ce[e.level]||ce.N3;localStorage.setItem(t,JSON.stringify(e.store))}catch(t){console.warn("Failed to save state:",t)}}function ge(t){return J().find(n=>n.day===t)||null}function I(t){const a=ge(t),n=(a==null?void 0:a.format)==="full",s=(a==null?void 0:a.durationSeconds)||(e.level==="N3"?8400:1800),o=(a==null?void 0:a.totalQuestions)||(e.level==="N3"?101:20);if(!e.store.days[t])e.store.days[t]={status:"not_started",answers:{},starSlots:{},remainingSeconds:s,bookletTimers:n?{1:1800,2:4200,3:2400}:null,lastBooklet:1,lastQuestion:1,score:null,completedAt:null};else{const u=e.store.days[t];if(n&&!u.bookletTimers&&(u.bookletTimers={1:1800,2:4200,3:2400}),u.remainingSeconds>s&&(u.remainingSeconds=s),u.lastQuestion>o&&(u.lastQuestion=1),u.answers)for(const m of Object.keys(u.answers))Number(m)>o&&delete u.answers[m]}return e.store.days[t]}function Qe(t,a){const n=(t==null?void 0:t.format)==="full";let s=0,o=0,u=0,m=0,i=0,l=0,d=0;const r={};for(const w of t.questions){const C=a[w.qNum]===w.answer;if(r[w.mondaiId]||(r[w.mondaiId]={right:0,total:0}),r[w.mondaiId].total++,C&&r[w.mondaiId].right++,w.section==="vocab"||w.section==="grammar")o++,C&&s++;else if(w.section==="reading"){i++;const B=n?w.mondaiId==="r-m4"?3:4:w.mondaiId==="r-m4"?12:16;C&&(m++,u+=B)}else w.section==="listening"&&(d++,C&&l++)}const $=Math.round(s/Math.max(1,o)*60),S=Math.min(60,Math.round(u)),q=Math.round(l/Math.max(1,d)*60),M=$+S+q,k=e.level==="N4"?M>=90&&$+S>=38&&q>=19:M>=95&&$>=19&&S>=19&&q>=19;return{langScore:$,readScore:S,listenScore:q,totalScore:M,passed:k,langRaw:s,langTotal:o,readRaw:m,readTotal:i,listenRaw:l,listenTotal:d,mondaiStats:r}}function V(t){const a=Math.max(0,Math.floor(t)),n=Math.floor(a/60),s=a%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function h(t=""){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const he=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("ja",{granularity:"word"}):null;function pe(t){return`https://jpdb.io/search?q=${encodeURIComponent(t)}&lang=english#a`}function $e(t){if(!t)return"";if(!he)return`<a class="jp-word" href="${pe(t)}" target="_blank" rel="noopener noreferrer">${h(t)}</a>`;const a=[...he.segment(t)];let n="";for(const s of a){const o=s.segment;if(!(s.isWordLike&&/[\u3040-\u30ff\u4e00-\u9faf]/.test(o))){n+=h(o);continue}n+=`<a class="jp-word" href="${pe(o)}" target="_blank" rel="noopener noreferrer">${h(o)}</a>`}return n}function P(t){return t?String(t).split(/(<u>[\s\S]*?<\/u>)/g).map(n=>{if(n.startsWith("<u>")&&n.endsWith("</u>")){const s=n.slice(3,-4);return`<u>${$e(s)}</u>`}return n.split(`
`).map(s=>$e(s)).join("<br/>")}).join(""):""}function Le(){const t=J();if(!t.length)return 1;for(const a of t)if(I(a.day).status==="in_progress")return a.day;for(const a of t)if(I(a.day).status!=="completed")return a.day;return t.length}let z=null;function me(){return!document.hidden&&document.hasFocus()}function De(t,a){var l;if((t==null?void 0:t.format)==="full"){const d=e.activeBooklet||1,r=((l=t.booklets)==null?void 0:l.find(v=>v.id===d))||{durationSeconds:1800,startQ:1,endQ:35},$=r.durationSeconds,S=a.bookletTimers?a.bookletTimers[d]??$:$,q=Math.max(0,$-S),M=a.answers||{};let k=0;const w=r.endQ-r.startQ+1;let x=0;for(let v=r.startQ;v<=r.endQ;v++)M[v]!==void 0&&(k++,d===1?v<=14?x+=33.33/14:v<=25?x+=33.33/11:x+=33.34/10:d===2?v<=57?x+=24.29/22:v>=72?x+=8.57/2:v<=67?x+=42.86/10:x+=24.28/4:v<=79?x+=25/6:v<=88?x+=35/9:x+=40/13);let C="",B=[],c=[];return d===1?(q<600?C="Booklet 1 Target: M1–M2 Kanji (by 20:00 left / 10m)":q<1200?C="Booklet 1 Target: M3 Context (by 10:00 left / 20m)":C="Booklet 1 Target: M4–M5 Synonyms/Usage (finish by 00:00)",B=[33.33,66.67],c=[{w:33.33,text:"M1–M2 漢字 · <b>by 10m</b>"},{w:33.33,text:"M3 文脈 · <b>by 20m</b>"},{w:33.34,text:"M4–M5 類義/用法 · <b>by 30m</b>"}]):d===2?(q<1020?C="⏱ TIMESTAMP 1: Grammar Q36–57 (HARD STOP at 53:00 left / 17m!)":q<1380?C="⚡ TIMESTAMP 2: Jump to M7 Flyer Q72–73 FIRST (by 47:00 left / 23m)":q<3180?C="Target: Reading M4 Short → M5 Medium Q58–67 (by 17:00 left)":C="Target: Reading M6 Long Q68–71 + Review (finish by 00:00)",B=[24.29,32.86,75.71],c=[{w:24.29,text:"文法 Q36–57 · <b>17m STOP</b>"},{w:8.57,text:"<b>M7</b> 23m"},{w:42.85,text:"短文/中文 Q58–67 · <b>by 53m</b>"},{w:24.29,text:"長文 Q68–71 · <b>by 70m</b>"}]):(q<600?C="Listening M1 Task (85% 1st-proposal trap · prefer 2/3 on ties)":q<1440?C="Listening M2–M3 Point/Gist (listen for 実は/でも · prefer 2/3)":C="Listening M4–M5 (3 OPTIONS ONLY — NEVER 4! Drop echo word)",B=[25,60],c=[{w:25,text:"M1 課題 (4択) · <b>10m</b>"},{w:35,text:"M2–M3 (4択) · <b>24m</b>"},{w:40,text:"M4–M5 (<b>3択のみ!</b>) · <b>40m</b>"}]),{totalSec:$,remSec:S,elapsed:q,totalMins:Math.round($/60),qPct:Math.min(100,Math.round(x*10)/10),timePct:Math.min(100,q/$*100),answeredLabel:`${k} / ${w}`,targetText:C,ticks:B,zones:c}}const n=1800,s=a.remainingSeconds??1800,o=Math.max(0,n-s);let u=0,m=0;for(const d of Object.keys(a.answers||{})){const r=Number(d);m++,r>=1&&r<=7?u+=23.3333/7:r>=8&&r<=12?u+=16.6667/5:r>=13&&r<=16?u+=33.3333/4:r>=17&&r<=20&&(u+=26.6667/4)}let i="Target: 聴解 Q17–20 (Finish by 00:00 / 30m)";return o<420?i="Target: 語彙 Q1–7 (Finish by 23:00 left / 7m)":o<720?i="Target: 文法 Q8–12 (Finish by 18:00 left / 12m)":o<1320&&(i="Target: 読解 Q13–16 (Finish by 08:00 left / 22m)"),{totalSec:n,remSec:s,elapsed:o,totalMins:30,qPct:Math.min(100,Math.round(u*10)/10),timePct:Math.min(100,o/n*100),answeredLabel:`${m} / ${(t==null?void 0:t.totalQuestions)||20}`,targetText:i,ticks:[23.33,40,73.33],zones:[{w:23.33,text:"語彙 Q1–7 · <b>by 7m</b>"},{w:16.67,text:"文法 Q8–12 · <b>by 12m</b>"},{w:33.33,text:"読解 Q13–16 · <b>by 22m</b>"},{w:26.67,text:"聴解 Q17–20 · <b>by 30m</b>"}]}}function _(){if(!e.currentExamDay)return;const t=ge(e.currentExamDay);if(!t)return;const a=I(e.currentExamDay),n=De(t,a),s=document.getElementById("live-timer-val"),o=document.getElementById("live-timer-box");s&&(s.textContent=V(n.remSec)),o&&(o.classList.toggle("paused",e.timerPaused),o.classList.toggle("urgent",n.remSec<300));const u=document.getElementById("live-time-bar-fill");u&&(u.style.width=`${n.timePct.toFixed(1)}%`,u.classList.toggle("behind",n.timePct>n.qPct+6));const m=document.getElementById("live-time-bar-label");m&&(m.textContent=`⏱ ${Math.floor(n.elapsed/60)}m / ${n.totalMins}m`);const i=document.getElementById("live-pace-target-text");i&&(i.textContent=n.targetText)}function we(t){X();const a=ge(t),n=I(t);n.status!=="completed"&&(n.status==="not_started"&&(n.status="in_progress",j()),e.timerPaused=!me(),e.timerInterval=setInterval(()=>{if(e.activeTab!=="exam"||!e.currentExamDay)return;if(!me()){e.timerPaused||(e.timerPaused=!0,j(),_());return}e.timerPaused&&(e.timerPaused=!1,_());const o=I(e.currentExamDay);if(o.status==="completed"){X();return}if((a==null?void 0:a.format)==="full"&&o.bookletTimers){const u=e.activeBooklet||1;o.bookletTimers[u]>0&&(o.bookletTimers[u]--,o.remainingSeconds=(o.bookletTimers[1]||0)+(o.bookletTimers[2]||0)+(o.bookletTimers[3]||0),_(),o.bookletTimers[u]%5===0&&j())}else o.remainingSeconds>0&&(o.remainingSeconds--,_(),o.remainingSeconds%5===0&&j())},1e3))}function X(){e.timerInterval&&(clearInterval(e.timerInterval),e.timerInterval=null),j()}function Y(){z&&(z.pause(),z.currentTime=0,z=null),e.playingQuestion=null}document.addEventListener("visibilitychange",()=>{document.hidden?(e.timerPaused=!0,j(),_()):e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,_())});window.addEventListener("blur",()=>{e.timerPaused=!0,j(),_()});window.addEventListener("focus",()=>{!document.hidden&&e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,_())});window.addEventListener("pagehide",()=>{e.timerPaused=!0,j()});window.addEventListener("beforeunload",()=>{j()});function Ee(){return new Promise(t=>{try{const a=window.AudioContext||window.webkitAudioContext;if(!a)return t();const n=new a,s=n.currentTime,o=(u,m,i)=>{const l=n.createOscillator(),d=n.createGain();l.type="sine",l.frequency.setValueAtTime(u,m),d.gain.setValueAtTime(.15,m),d.gain.exponentialRampToValueAtTime(.001,m+i),l.connect(d),d.connect(n.destination),l.start(m),l.stop(m+i)};o(659.25,s,.35),o(523.25,s+.35,.55),setTimeout(()=>{n.close().catch(()=>{}),t()},950)}catch{t()}})}async function Ae(t){if(e.playingQuestion===t.qNum){Y(),y();return}if(Y(),e.playingQuestion=t.qNum,y(),await Ee(),e.playingQuestion!==t.qNum)return;const a=t.audioFile||`./audio/d${e.currentExamDay}-q${t.qNum}.mp3`,n=new Audio(a);z=n,n.onended=()=>{e.playingQuestion===t.qNum&&(e.playingQuestion=null,z=null,y())},n.onerror=()=>{e.playingQuestion=null,z=null,e.openTranscripts[t.qNum]=!0,y()};try{await n.play()}catch{e.playingQuestion=null,z=null,e.openTranscripts[t.qNum]=!0,y()}}function je(){var M;const t=J();if(e.loadingExams||!t.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Daily Exam Papers...</b></div>`;const a=ve(),n=Le(),s=t.find(k=>k.day===n)||t[0],o=I(s.day),u=Object.keys(o.answers).length;let m=0,i=0,l=0;for(const k of t){const w=I(k.day);w.status==="completed"&&w.score&&(m++,i+=w.score.totalScore,w.score.passed&&l++)}const d=m>0?Math.round(i/m):null,r=((M=t[0])==null?void 0:M.format)==="full",$=t.length;let S="";o.status==="in_progress"?S=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${s.day}">
      ▶ Resume ${e.level} Paper #${s.day} (Q${o.lastQuestion||1} · ${u}/${s.totalQuestions} · ${V(o.remainingSeconds)} left)
    </button>`:S=`<button class="btn-primary" data-action="open-exam" data-day="${s.day}">
      ▶ Start ${e.level} Paper #${s.day} (${r?"Full 140m · 101 Qs":"30 min · 20 Qs"})
    </button>`;const q=t.map(k=>{const w=I(k.day),x=Object.keys(w.answers).length,C=Math.round(x/k.totalQuestions*100),B=k.day===n,c=k.format==="full";let v=c?'<span class="badge badge-not-started">Full Exam · 140 min (30m + 70m + 40m)</span>':'<span class="badge badge-not-started">Not Started · 30:00</span>',D=c?"<span>101 Qs (Booklet 1: Vocab 35 · Booklet 2: Grammar 22 + Reading 16 · Booklet 3: Listening 28)</span>":"<span>20 Questions (Vocab 7 · Grammar 5 · Reading 4 · Listening 4)</span>",L=`<button class="btn-primary" data-action="open-exam" data-day="${k.day}">${c?"Start Full Paper":"Start 30m Paper"}</button>`;if(w.status==="in_progress")v=`<span class="badge badge-progress">In Progress · ${x}/${k.totalQuestions} Answered · ${V(w.remainingSeconds)} left</span>`,D=`<span>Paused at Question ${w.lastQuestion||1}${c?` (Booklet ${w.lastBooklet||1})`:""} — Ready to resume anytime</span>`,L=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${k.day}">Resume (Q${w.lastQuestion||1}) →</button>`;else if(w.status==="completed"&&w.score){const N=w.score;v=N.passed?`<span class="badge badge-pass">PASS 合格 · ${N.totalScore} / 180</span>`:`<span class="badge badge-fail">SCORE · ${N.totalScore} / 180 (Need ${a})</span>`,D=`<span>言語知識 <b>${N.langScore}/60</b> (${N.langRaw}/${N.langTotal}) · 読解 <b>${N.readScore}/60</b> (${N.readRaw}/${N.readTotal}) · 聴解 <b>${N.listenScore}/60</b> (${N.listenRaw}/${N.listenTotal})</span>`,L=`
          <button class="btn-secondary" data-action="open-exam" data-day="${k.day}">🎯 Review & Tips</button>
          <button class="btn-secondary" data-action="reset-day" data-day="${k.day}" title="Reset and retake this paper">Retake</button>
        `}return`
        <div class="day-card ${B?"is-current":""} ${w.status==="completed"?"is-completed":""}">
          <div class="day-left">
            <div class="day-num-box">
              <span class="d-small">${e.level} #</span>
              <span class="d-big">${k.day}</span>
            </div>
            <div class="day-info">
              <div class="day-date-row">
                <span class="day-date-title">${h(k.labelEn)}</span>
                <span class="day-date-ja">${h(k.labelJa)}</span>
                ${v}
              </div>
              <div class="day-meta-row">
                ${D}
              </div>
              <div class="day-progress-bar">
                <div class="day-progress-fill ${w.status==="completed"?"done":""}" style="width: ${w.status==="completed"?100:C}%"></div>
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
          <span class="hero-eyebrow">${r?`FINAL WEEK SPRINT · 11 FULL-LENGTH JLPT ${e.level} PAPERS (140 MIN · 101 QS)`:`NEXT UP · 30-MINUTE SCALED JLPT ${e.level} EXAM`}</span>
          <h1 class="hero-title">${h(s.labelEn)}（${h(s.labelJa)}）</h1>
          <p class="hero-desc">
            ${r?"Authentic 3-booklet JLPT N3 exam simulation (<b>30m Vocab + 70m Grammar/Reading + 40m Listening</b>). Do 1 booklet at a time or all 3 together—timer auto-pauses when you leave the tab, and grading unlocks full <b>Exam Strategy Tips & Elimination Reviews</b>.":"20 exam-style questions in 30 minutes. Start and stop whenever you want—timer auto-pauses when you leave the tab. Tap any Japanese word to open it in <b>jpdb.io</b>."}
          </p>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.45rem; align-items:flex-end;">
          ${S}
          <button class="btn-secondary" style="font-size:0.75rem; padding:0.3rem 0.65rem;" data-action="share-level-link">
            🔗 Copy Direct ${e.level==="N3"?"N4 (Friend)":"N3"} Link
          </button>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat-pill">
          <div class="stat-label">${e.level} PAPERS COMPLETED</div>
          <div class="stat-val">${m} / ${$} Papers</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${d!==null?`${d} / 180`:"— / 180"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">PASS RATE (≥${a}/180)</div>
          <div class="stat-val">${m>0?`${l} / ${m} Passed`:"—"}</div>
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
  `}function Be(){const t=J();if(!t.length)return"";const a=t.find(c=>c.day===e.currentExamDay)||t[0],n=I(a.day),s=n.status==="completed",o=a.format==="full",u=o?e.activeBooklet||n.lastBooklet||1:null,m=Object.keys(n.answers).length,i=ve();let l=null,d=null;const r=o?{vocab:{title:"第1冊：言語知識（文字・語彙）",meta:"試験時間：30分（全35問 · Q1〜Q35）"},grammar:{title:"第2冊：言語知識（文法）・読解 【文法】",meta:"目標時間：17分以内！（全22問 · Q36〜Q57）"},reading:{title:"第2冊：言語知識（文法）・読解 【読解】",meta:"目標時間：53分（全16問 · Q58〜Q73 · ※まずQ72–73 情報検索から！）"},listening:{title:"第3冊：聴解（リスニング）",meta:"試験時間：40分（全28問 · Q74〜Q101 · M4/M5は3択のみ！）"}}:{vocab:{title:"第1部：言語知識（文字・語彙）",meta:"目安時間：7分（全7問 · Q1〜Q7）"},grammar:{title:"第2部：言語知識（文法）・読解 【文法】",meta:"目安時間：5分（全5問 · Q8〜Q12）"},reading:{title:"第2部：言語知識（文法）・読解 【読解】",meta:"目安時間：10分（全4問 · Q13〜Q16）"},listening:{title:"第3部：聴解（リスニング）",meta:"目安時間：8分（全4問 · Q17〜Q20）"}},$=o?a.questions.filter(c=>c.booklet===u):a.questions;let S="";for(const c of $){if(c.section!==l){l=c.section;const R=r[c.section];S+=`
        <div class="section-divider-banner" id="sec-${c.section}">
          <span>${h(R.title)}</span>
          <span style="font-size:0.78rem; font-weight:600; color:#d4d4d8;">${h(R.meta)}</span>
        </div>
      `}if(c.mondaiId!==d&&(d=c.mondaiId,S+=`
        <div class="mondai-header">
          ${P(c.mondaiTitle)}
        </div>
      `),c.passageText||c.passageTable){const R=c.passageTitle?`<div class="passage-title-bar">${P(c.passageTitle)}</div>`:"",Q=c.passageLabel?`<b>${h(c.passageLabel)}</b> `:"",A=(c.passageText||"").split(/\n\n+/).filter(Boolean).map((b,g)=>`<p class="passage-paragraph">${g===0?Q:""}${P(b)}</p>`).join("");let f="";if(c.passageTable){const b=c.passageTable.headers.map(E=>`<th>${P(E)}</th>`).join(""),g=c.passageTable.rows.map(E=>`<tr>${E.map(T=>`<td>${P(T)}</td>`).join("")}</tr>`).join("");f=`
          <div class="info-table-wrap">
            <table class="info-table">
              <thead><tr>${b}</tr></thead>
              <tbody>${g}</tbody>
            </table>
          </div>
        `}const p=c.passageNotes?`<div class="passage-notes">${P(c.passageNotes)}</div>`:"";S+=`
        <div class="reading-passage-box style-${c.passageStyle||"essay"}">
          ${R}
          ${A}
          ${f}
          ${p}
        </div>
      `}let v="";if(c.section==="listening"){const R=e.playingQuestion===c.qNum,Q=s||!!e.openTranscripts[c.qNum],A=c.audioFile||`./audio/d${a.day}-q${c.qNum}.mp3`,f=(c.dialogue||[]).map(p=>`
          <div class="dialogue-line">
            <span class="speaker-tag">${p.speaker==="M"?"男 (Male)":"女 (Female)"}</span>
            ${P(p.text)}
          </div>
        `).join("");v=`
        <div class="listening-box">
          <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
            🎧 <b>状況：</b>${P(c.listeningIntro)}
          </div>
          <div class="listening-controls">
            <button class="btn-audio ${R?"playing":""}" data-action="play-audio" data-qnum="${c.qNum}">
              ${R?"⏹ 音声を停止 (Stop Audio)":"▶ 会話音声を再生 (Play Dialogue MP3)"}
            </button>
            <audio controls preload="none" src="${h(A)}" style="height:32px; max-width:240px;"></audio>
            <button class="btn-secondary" data-action="toggle-script" data-qnum="${c.qNum}">
              ${Q?"スクリプトを隠す (Hide Text)":"📖 スクリプトを見る (Show Dialogue Text)"}
            </button>
          </div>
          ${Q?`<div class="dialogue-transcript">
                  ${f}
                </div>`:""}
        </div>
      `}let D="";if(c.type==="star"){const R=n.starSlots[c.qNum]||[null,null,null,null],Q=[0,1,2,3].map(f=>{const p=f+1===c.starPosition,b=R[f],g=b!=null?`${b+1}. ${c.options[b]}`:p?"★":`Slot ${f+1}`;return`<span class="star-slot ${p?"is-star":""}" data-action="clear-star-slot" data-qnum="${c.qNum}" data-slot="${f}" title="Tap to clear slot">${h(g)}</span>`}).join(""),A=c.options.map((f,p)=>`<button class="btn-secondary" style="padding:0.22rem 0.55rem; font-size:0.78rem;" data-action="add-star-frag" data-qnum="${c.qNum}" data-optidx="${p}">+${p+1}: ${h(f)}</button>`).join(" ");D=`
        <div class="star-builder-box">
          <div style="font-size:0.75rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.3rem;">
            ★ Sentence Scramble Helper (Tap fragments below to test order; slot ${c.starPosition} is ★):
          </div>
          <div class="star-slots-row">
            <span>${P(c.prefix)}</span>
            ${Q}
            <span>${P(c.suffix)}</span>
          </div>
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
            ${A}
            <button class="btn-secondary" style="padding:0.22rem 0.5rem; font-size:0.72rem;" data-action="reset-star" data-qnum="${c.qNum}">Clear</button>
          </div>
        </div>
      `}const L=n.answers[c.qNum],N=c.options.every(R=>R.length<=16)?"compact-grid":"";!s&&c.hideTargetReading&&c.targetWord;const O=c.options.map((R,Q)=>{const A=L===Q;let f=A?"selected":"";s&&(Q===c.answer?f="graded-correct":A&&Q!==c.answer&&(f="graded-wrong"));const p=c.mondaiId==="v-m1"?h(R):P(R,{qNum:c.qNum});return`
          <div class="option-row ${f}">
            <button
              type="button"
              class="option-bubble"
              data-action="select-option"
              data-qnum="${c.qNum}"
              data-optidx="${Q}"
              aria-label="Select choice ${Q+1}"
            >
              ${Q+1}
            </button>
            <div class="option-text">
              ${p}
            </div>
            ${s?Q===c.answer?'<span class="badge badge-pass">✓ 正解</span>':A?'<span class="badge badge-fail">✗ 選択</span>':"":`<button type="button" class="option-select-Action" data-action="select-option" data-qnum="${c.qNum}" data-optidx="${Q}">
                    ${A?"✓ Chosen":"Select"}
                  </button>`}
          </div>
        `}).join("");let F="";if(s){const R=L===c.answer,Q=c.optionReasons||[],A=c.options.map((f,p)=>{const b=p===c.answer,g=L===p&&!b,E=b?"elim-correct":g?"elim-user-wrong":"",T=g?' <span class="badge badge-fail" style="margin-left:0.35rem;">✗ Your Pick</span>':b&&L===p?' <span class="badge badge-pass" style="margin-left:0.35rem;">✓ Your Pick</span>':"",H=Q[p]||(b?"✓ Correct choice.":"✗ Distractor.");return`
            <div class="elimination-item ${E}">
              <div>
                <b>Choice ${p+1}: 「${h(f.replace(/<\/?u>/g,""))}」</b>${T}
              </div>
              <div style="margin-top:0.15rem; color:#27272a;">
                ${h(H)}
              </div>
            </div>
          `}).join("");F=`
        <div class="explanation-box ${R?"is-correct":"is-wrong"}">
          <div style="font-size:0.92rem; margin-bottom:0.35rem;">
            <b>${R?`✓ Correct (正解：選択肢 ${c.answer+1})`:L!==void 0?`✗ Incorrect (You picked ${L+1} · Correct Answer: Choice ${c.answer+1})`:`✗ Unanswered (Correct Answer: Choice ${c.answer+1})`}</b>
          </div>
          <div>${h(c.explanation)}</div>
          ${c.strategyTip?`<div class="strategy-tip-banner">${h(c.strategyTip)}</div>`:""}
          <div class="elimination-list">
            <div class="elimination-title">🔍 Process of Elimination (消去法 — Why 1–${c.options.length} Are Right or Wrong):</div>
            ${A}
          </div>
        </div>
      `}S+=`
      <div class="question-block" id="q-block-${c.qNum}">
        ${v}
        <div class="question-prompt-row">
          <span class="q-number-box">${c.qNum}</span>
          <div class="q-prompt-text">
            ${P(c.prompt)}
          </div>
        </div>
        ${D}
        <div class="options-list ${N}">
          ${O}
        </div>
        ${F}
      </div>
    `}let q="";if(e.showJumpDrawer){const c=(D,L,N)=>{let O="";for(let F=L;F<=N;F++){const R=a.questions[F-1];if(!R)continue;const Q=n.answers[F];let A=Q!==void 0?"answered":"";s&&(A=Q===R.answer?"correct":"wrong"),O+=`<button class="q-jump-pill ${A}" data-action="jump-to-q" data-qnum="${F}">${F}</button>`}return`
        <div class="q-jump-section-label">${h(D)}</div>
        <div class="q-jump-grid">${O}</div>
      `};q=`
      <div class="q-jump-drawer">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
          <b style="font-size:0.86rem;">Question Navigator (Tap to Jump · Progress Saved Automatically)</b>
          <button class="btn-secondary" style="padding:0.2rem 0.55rem;" data-action="toggle-jump-drawer">Close ✕</button>
        </div>
        ${o?`
        ${c("第1冊：文字・語彙 (Booklet 1 · Vocab · Q1–Q35 · 30m)",1,35)}
        ${c("第2冊：文法 (Booklet 2 · Grammar · Q36–Q57 · ≤17m)",36,57)}
        ${c("第2冊：読解 (Booklet 2 · Reading · Q58–Q73 · 53m — Do Q72–73 FIRST!)",58,73)}
        ${c("第3冊：聴解 (Booklet 3 · Listening · Q74–Q101 · 40m)",74,101)}
      `:`
        ${c("第1部：文字・語彙 (Vocabulary · Q1–Q7 · ~7m)",1,7)}
        ${c("第2部：文法 (Grammar · Q8–Q12 · ~5m)",8,12)}
        ${c("第2部：読解 (Reading · Q13–Q16 · ~10m)",13,16)}
        ${c("第3部：聴解 (Listening · Q17–Q20 · ~8m)",17,20)}
      `}
      </div>
    `}let M="";if(s&&n.score){const c=n.score,v=c.mondaiStats||{},D=[];o&&(c.readRaw<10&&D.push(`<b>Reading Bottleneck (${c.readRaw}/16 raw — Safe Pass Target: ≥10/16):</b> Reading is the #1 N3 fail point (~3.5–4 scaled pts per question!). Enforce the <b>Minute-17 Hard Stop on Grammar</b> so you always keep 53 minutes for Reading.`),v["r-m7"]&&v["r-m7"].right<v["r-m7"].total&&D.push(`<b>Missed Flyer Points (M7 情報検索: ${v["r-m7"].right}/${v["r-m7"].total}):</b> Jump to M7 <b>FIRST at Minute 17</b> while fresh (~8 easy scaled pts!). Extract the 3–4 constraints first, then always read the <b>※ / ただし</b> footnotes.`),v["v-m1"]&&v["v-m1"].right<v["v-m1"].total-1&&D.push(`<b>Kanji Reading 2×2 Grids (M1: ${v["v-m1"].right}/${v["v-m1"].total}):</b> 5/8 questions are exact <b>2×2 grids</b> (Left Kanji × Right Kanji). Solve the ONE kanji you know from speaking to kill 2 options instantly, and watch long vs. short vowels (う/い).`),v["g-m2"]&&v["g-m2"].right<v["g-m2"].total-1&&D.push(`<b>★ Sentence Scramble (M2: ${v["g-m2"].right}/${v["g-m2"].total}):</b> Lock Slot 4 (Right Boundary) & Slot 1 (Left Boundary) first, then fuse any 2-tile fixed frame. Remember ★ sits in Slot 3 ~92% of the time on real N3.`),v["l-問題1"]&&v["l-問題1"].right<v["l-問題1"].total-1&&D.push(`<b>Listening M1 Reversals (${v["l-問題1"].right}/${v["l-問題1"].total}):</b> The 1st action chronologically proposed in the dialogue is <b>wrong 85% of the time</b>. Lock onto <b>まず / 〜てから / その前に</b> — don't blindly pick the last thing mentioned at the end!`),v["l-問題5"]&&v["l-問題5"].right<v["l-問題5"].total-2&&D.push(`<b>Listening M5 Quick Response (${v["l-問題5"].right}/${v["l-問題5"].total}):</b> Immediately cross out any reply awkwardly repeating a content word from the prompt (<b>86% wrong</b>), rest your finger over Column 4 (3 options only!), and trust your spoken ear.`),D.length===0&&D.push("<b>Strong Paper!</b> You cleared the core accuracy targets across sections. Review any red-flagged questions below using each question's <b>🎯 Strategy Tip</b> and <b>Process of Elimination</b>."));const L=o?`
        <div class="coaching-summary-box">
          <h3>🎯 Post-Exam Strategy & Gaming Review (Based on Your Mistakes)</h3>
          <ul>
            ${D.map(N=>`<li>${N}</li>`).join("")}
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
      `:"";M=`
      <div class="score-report-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <span class="badge ${c.passed?"badge-pass":"badge-fail"}" style="font-size:0.82rem; padding:0.22rem 0.65rem;">
              ${c.passed?`合格圏 (PASSED · ≥${i}/180)`:`不合格圏 (BELOW ${i}/180 PASS THRESHOLD)`}
            </span>
            <h2 style="margin:0.35rem 0 0; font-family:var(--font-serif); font-size:1.5rem;">
              JLPT ${e.level} 総合得点：${c.totalScore} / 180 点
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
            <div style="font-size:1.25rem; font-weight:900;">${c.langScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${c.langScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${c.langRaw}/${c.langTotal}${o?" (Safe ≥35)":""} · ${c.langScore>=19?"✓ ≥19":"✗ <19"}
            </div>
          </div>
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">読解（Reading Comprehension）</div>
            <div style="font-size:1.25rem; font-weight:900;">${c.readScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${c.readScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${c.readRaw}/${c.readTotal}${o?" (Safe ≥10)":""} · ${c.readScore>=19?"✓ ≥19":"✗ <19"}
            </div>
          </div>
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">聴解（Listening）</div>
            <div style="font-size:1.25rem; font-weight:900;">${c.listenScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${c.listenScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${c.listenRaw}/${c.listenTotal}${o?" (Safe ≥19)":""} · ${c.listenScore>=19?"✓ ≥19":"✗ <19"}
            </div>
          </div>
        </div>
        ${L}
      </div>
    `}const k=De(a,n),w=k.timePct>k.qPct+6,x=k.ticks.map(c=>`<div class="pacing-tick" style="left:${c}%;"></div>`).join(""),C=k.zones.map(c=>`<div class="pacing-zone-item" style="width:${c.w}%;">${c.text}</div>`).join("");let B="";return o&&a.booklets&&(B=`<div class="booklet-switcher-row">${a.booklets.map(D=>{let L=0;const N=D.endQ-D.startQ+1;for(let F=D.startQ;F<=D.endQ;F++)n.answers[F]!==void 0&&L++;const O=D.id===1?"1. Vocab 30m":D.id===2?"2. Gram+Read 70m":"3. Listen 40m";return`<button type="button" class="booklet-tab-btn ${u===D.id?"active":""}" data-action="switch-booklet" data-booklet="${D.id}">${O} (${L}/${N})</button>`}).join("")}${u===2?'<button type="button" class="booklet-tab-btn m7-jump-btn" data-action="jump-to-q" data-qnum="72">⚡ Jump to M7 Flyer (Q72–73)</button>':""}</div>`),`
    <div class="exam-sticky-bar">
      <div class="exam-sticky-top-row">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-secondary" data-action="pause-and-exit" title="Save progress and return to Daily List">
            ← Save & Exit
          </button>
          <span style="font-weight:800; font-size:0.88rem;">${e.level} #${a.day} (${h(a.labelJa)})</span>
          ${s?"":`<span id="live-pace-target-text" style="font-size:0.72rem; font-weight:700; color:var(--accent); background:var(--accent-bg); padding:0.12rem 0.45rem; border-radius:4px;">${h(k.targetText)}</span>`}
        </div>

        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          ${s?'<span class="badge badge-pass">Graded · Review & Tips</span>':`
            <div id="live-timer-box" class="timer-box ${e.timerPaused?"paused":""} ${k.remSec<300?"urgent":""}" title="Timer automatically pauses when you switch tabs or close the browser">
              <span>⏱</span>
              <span id="live-timer-val">${V(k.remSec)}</span>
            </div>
          `}
          <button class="btn-secondary" data-action="toggle-jump-drawer">
            📋 ${m}/${a.totalQuestions} Qs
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
            <div class="pacing-label">✓ Questions<br/><b>${k.answeredLabel} Done</b></div>
            <div class="pacing-track" title="Your Question Progress aligned with section time weights">
              ${x}
              <div class="pacing-fill-questions" style="width:${k.qPct}%;"></div>
            </div>
          </div>

          <div class="pacing-row">
            <div class="pacing-label">⏱ Time Pace<br/><b id="live-time-bar-label">⏱ ${Math.floor(k.elapsed/60)}m / ${k.totalMins}m</b></div>
            <div class="pacing-track" title="Time Pacing with Section Deadlines">
              ${x}
              <div id="live-time-bar-fill" class="pacing-fill-time ${w?"behind":""}" style="width:${k.timePct.toFixed(1)}%;"></div>
            </div>
          </div>

          <div class="pacing-zones-legend">
            ${C}
          </div>
        </div>
      `}
    </div>

    ${q}
    ${M}

    <div class="exam-booklet">
      <div class="booklet-cover-banner">
        <div class="b-series">${o?`2026年12月6日対策 · 本試験フル実戦模試（第${a.day}回 / 全${t.length}回 · 140分・全101問）`:`2026年12月6日対策 · 30分短縮実戦模試（第${a.day}回 / 全${t.length}回 · 全20問）`}</div>
        <div class="b-level">日本語能力試験 ${e.level}（${h(a.labelJa)}）</div>
        <div class="b-meta">
          💡 <b>Tap any Japanese word</b> to open it in <b>jpdb.io</b>. Tap the numbered circle <b>(1–4)</b> to choose your answer. ${o&&u===2?"<b>⚡ Booklet 2 Plan:</b> Stop Grammar at 17m → Jump to M7 Flyer (Q72–73) first!":""}
        </div>
      </div>

      ${S}

      ${o&&u<3?`
        <div style="margin-top:1.5rem; padding-top:1rem; border-top:2px dashed #27272a; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem;">
          <b>Finished Booklet ${u}?</b>
          <button class="btn-primary" data-action="switch-booklet" data-booklet="${u+1}">
            Next: Open Booklet ${u+1} →
          </button>
        </div>
      `:""}

      ${s?"":`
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
  `}function Fe(){const t=J();if(e.loadingExams||!t.length)return`<div class="hero-banner"><b>Loading ${e.level} Score Progress...</b></div>`;const a=ve(),n=t.map(p=>({exam:p,state:I(p.day)})).filter(p=>p.state.status==="completed"&&p.state.score),s=n.length,o=s>0?n[s-1].state.score.totalScore:null,u=s>0?Math.max(...n.map(p=>p.state.score.totalScore)):null,m=s>0?Math.round(n.reduce((p,b)=>p+b.state.score.totalScore,0)/s):null,i=Math.max(2,t.length),l=760,d=260,r=44,$=24,S=22,q=38,M=l-r-$,k=d-S-q,w=p=>r+(p-1)/(i-1)*M,x=(p,b=180)=>S+k-p/b*k,B=[0,60,a,120,180].map(p=>{const b=x(p,180),g=p===a;return`
        <line x1="${r}" y1="${b}" x2="${l-$}" y2="${b}"
          stroke="${g?"#15803d":"#d6d3c9"}"
          stroke-width="${g?"2":"1"}"
          stroke-dasharray="${g?"6,4":"none"}" />
        <text x="${r-8}" y="${b+4}" text-anchor="end" font-size="11" font-weight="${g?"800":"600"}" fill="${g?"#15803d":"#52525b"}">${p}</text>
      `}).join(""),v=(t.length<=12?t.map(p=>p.day):[1,5,10,15,20,25,30,t.length]).map(p=>{const b=w(p),g=t[p-1];if(!g)return"";const E=t.length<=12?`#${p} (${g.tag||""})`:`D${p} (${g.labelJa.replace(/（.*）/,"")})`;return`
        <line x1="${b}" y1="${S}" x2="${b}" y2="${S+k}" stroke="#ece9df" stroke-width="1" />
        <text x="${b}" y="${d-12}" text-anchor="middle" font-size="10" font-weight="700" fill="#52525b">${h(E)}</text>
      `}).join(""),D=n.map(p=>`${w(p.exam.day)},${x(p.state.score.totalScore,180)}`).join(" "),L=n.map(p=>{const b=w(p.exam.day),g=x(p.state.score.totalScore,180),E=p.state.score.passed;return`
        <circle cx="${b}" cy="${g}" r="5.5" fill="${E?"#15803d":"#b45309"}" stroke="#ffffff" stroke-width="2" />
        <text x="${b}" y="${g-9}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#18181b">${p.state.score.totalScore}</text>
      `}).join(""),O=[0,19,30,45,60].map(p=>{const b=x(p,60),g=p===19;return`
        <line x1="${r}" y1="${b}" x2="${l-$}" y2="${b}"
          stroke="${g?"#b91c1c":"#d6d3c9"}"
          stroke-width="${g?"1.8":"1"}"
          stroke-dasharray="${g?"5,4":"none"}" />
        <text x="${r-8}" y="${b+4}" text-anchor="end" font-size="11" font-weight="${g?"800":"600"}" fill="${g?"#b91c1c":"#52525b"}">${p}</text>
      `}).join(""),F=n.map(p=>`${w(p.exam.day)},${x(p.state.score.langScore,60)}`).join(" "),R=n.map(p=>`${w(p.exam.day)},${x(p.state.score.readScore,60)}`).join(" "),Q=n.map(p=>`${w(p.exam.day)},${x(p.state.score.listenScore,60)}`).join(" "),A=n.map(p=>{const b=w(p.exam.day);return`
        <circle cx="${b}" cy="${x(p.state.score.langScore,60)}" r="4" fill="#1d4ed8" />
        <circle cx="${b}" cy="${x(p.state.score.readScore,60)}" r="4" fill="#b45309" />
        <circle cx="${b}" cy="${x(p.state.score.listenScore,60)}" r="4" fill="#15803d" />
      `}).join(""),f=n.length===0?`<tr><td colspan="7" style="text-align:center; padding:1.25rem; color:var(--ink-muted);">No completed ${e.level} daily exams yet. Complete Day 1 to see your score plotted here!</td></tr>`:n.slice().reverse().map(({exam:p,state:b})=>{const g=b.score,E=p.durationSeconds||1800,T=V(E-Math.min(E,b.remainingSeconds||0));return`
              <tr>
                <td><b>${e.level} #${p.day}</b> (${h(p.labelJa)})</td>
                <td><b>${g.totalScore} / 180</b></td>
                <td>${g.langScore} / 60</td>
                <td>${g.readScore} / 60</td>
                <td>${g.listenScore} / 60</td>
                <td>${T}</td>
                <td>
                  <span class="badge ${g.passed?"badge-pass":"badge-fail"}">${g.passed?"PASS":"FAIL"}</span>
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
          <div class="stat-val">${s} / ${t.length}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">LATEST SCORE</div>
          <div class="stat-val">${o!==null?`${o} / 180`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">BEST SCORE</div>
          <div class="stat-val">${u!==null?`${u} / 180`:"—"}</div>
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
        <svg viewBox="0 0 ${l} ${d}" width="100%" style="min-width:520px; display:block;">
          ${B}
          ${v}
          ${n.length>=2?`<polyline fill="none" stroke="#18181b" stroke-width="3" points="${D}" />`:""}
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
        <svg viewBox="0 0 ${l} ${d}" width="100%" style="min-width:520px; display:block;">
          ${O}
          ${v}
          ${n.length>=2?`
            <polyline fill="none" stroke="#1d4ed8" stroke-width="2.2" points="${F}" />
            <polyline fill="none" stroke="#b45309" stroke-width="2.2" points="${R}" />
            <polyline fill="none" stroke="#15803d" stroke-width="2.2" points="${Q}" />
          `:""}
          ${A}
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
            ${f}
          </tbody>
        </table>
      </div>
    </div>
  `}function Ie(){const t=Te();if(e.loadingDeck||!t.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Unlimited Exam Word Deck...</b></div>`;let a=0,n=0,s=0,o=0;for(const l of t){if(e.deckHideKatakana&&ue(l.w))continue;!/[\u4e00-\u9faf]/.test(l.w)&&!ue(l.w)&&o++;const d=ne(l);d==="mastered"?a++:d==="struggling"||re(l)?n++:d==="reviewing"&&s++}const u=e.deckQueue,m=u.length>0?u[e.deckCursor%u.length]:null;let i="";if(!m)i=`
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
    `;else if(e.deckViewMode==="table"){const l=u.map(d=>{const r=ne(d),$=r==="struggling"||re(d),S=/[\u4e00-\u9faf]/.test(d.w);return`
          <tr class="${r==="mastered"?"row-mastered":$?"row-struggling":r==="reviewing"?"row-reviewing":""}" id="tbl-row-${d.id}">
            <td class="cell-word">
              <div class="td-word-stack">
                <span class="td-word-kanji">
                  <a class="jp-word" href="${pe(d.w)}" target="_blank" rel="noopener noreferrer">${h(d.w)}</a>
                </span>
                ${S&&d.r&&d.r!==d.w?`<span class="td-word-faint-hira" data-action="reveal-masked-cell" title="Tap to darken reading">${h(d.r)}</span>`:""}
              </div>
            </td>
            <td class="cell-rate">
              <div class="mini-rate-group">
                <button type="button" class="mini-rate-btn ${$?"active":""}" data-action="rate-table-row" data-cid="${d.id}" data-word="${h(d.w)}" data-status="struggling" title="Red · Weak">🔴</button>
                <button type="button" class="mini-rate-btn ${r==="reviewing"?"active":""}" data-action="rate-table-row" data-cid="${d.id}" data-word="${h(d.w)}" data-status="reviewing" title="Amber · Good">🟡</button>
                <button type="button" class="mini-rate-btn ${r==="mastered"?"active":""}" data-action="rate-table-row" data-cid="${d.id}" data-word="${h(d.w)}" data-status="mastered" title="Green · Mastered">🟢</button>
              </div>
            </td>
            <td class="cell-kparts td-kparts-cell">${h(d.km||"かな語 (Kana)")}</td>
            <td class="cell-meaning td-meaning-cell">${h(d.m)}</td>
          </tr>
        `}).join("");i=`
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
    `}else{const l=ne(m),d=re(m),r=m.day?`${e.level} · Day ${m.day} Paper (Q${m.qNum})`:`JLPT ${e.level} Core Exam Bank`;let $='<span class="badge badge-not-started">New Card</span>';l==="mastered"?$='<span class="badge badge-pass">🟢 Mastered</span>':l==="struggling"||d?$=`<span class="badge badge-fail">🔴 ${d?"Missed in Paper":"Struggling / Again"}</span>`:l==="reviewing"&&($='<span class="badge badge-progress">🟡 Reviewing</span>');const S=pe(m.w);i=`
      <div class="anki-card" data-action="flip-anki-card" title="Tap anywhere on card to flip">
        <div>
          <div class="anki-card-top">
            <span style="font-size:0.72rem; font-weight:800; color:var(--ink-muted);">
              ${e.deckCursor%u.length+1}/${u.length} · ${h(r)} · 🟢${a} 🔥${n}
            </span>
            <div style="display:flex; gap:0.35rem; align-items:center;">
              ${$}
            </div>
          </div>

          <div class="anki-word-front">${h(m.w)}</div>

          ${m.ja?`<div class="anki-sentence-front">
                  ${P(m.ja)}
                </div>`:""}
        </div>

        ${e.deckFlipped?`
          <div class="anki-back-reveal">
            <div class="anki-reading-back">【 ${h(m.r)} 】</div>
            <div class="anki-meaning-back">${h(m.m)}</div>
            ${m.km?`<div class="anki-kanji-parts-back">漢字: ${h(m.km)}</div>`:""}
            ${m.en?`<div class="anki-note-back"><b>Context:</b> ${h(m.en)}</div>`:""}
            ${m.note?`<div class="anki-note-back"><b>💡 Note:</b> ${h(m.note)}</div>`:""}
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-top:0.15rem;">
              <a class="btn-jpdb" style="padding:0.32rem 0.7rem; font-size:0.78rem;" href="${S}" target="_blank" rel="noopener noreferrer">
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

      ${i}
    </div>
  `}function He(t){if(!t)return 45;const a=t.mondaiId||"";return a==="v-m1"||a==="v-m2"?30:a==="v-m3"||a==="v-m4"||a==="v-m5"?50:a==="g-m1"?40:a==="g-m2"?60:a==="g-m3"?75:a==="r-m4"?150:a==="r-m5"||a==="r-m7"?180:a==="r-m6"?210:a==="l-問題1"||a==="l-問題2"||a==="l-問題3"?90:a==="l-問題4"||a==="l-問題5"?45:60}function ze(t){if(t.strategyTip)return t.strategyTip;const a=t.mondaiId||"";return a==="v-m1"||a==="v-m2"?"🎯 2×2 Grid Split: Solve the Left Kanji vs Right Kanji separately—knowing just 1 kanji cuts to 50/50. Watch long vs short vowels (う/い).":a==="v-m3"||a==="v-m4"||a==="v-m5"?"🎯 Collocation & Paraphrase: Test the particle/verb collocation aloud mentally; in M4 prefer simpler native Japanese (和語) and distrust shared-kanji bait.":a==="g-m1"?"🎯 Connection (接続) First: Check left/right form attachment (Noun+の, V plain, ます-stem) before translating — eliminates ~50% immediately.":a==="g-m2"?"🎯 ★ Scramble Solver: Anchor Slot 4 (Right Boundary) & Slot 1 (Left Boundary) first, then fuse any 2-tile fixed frame.":a==="g-m3"?"🎯 Passage Cloze: Check the sentence right before the blank for この/その, and match the narrator viewpoint (〜てきた / 〜てくれる).":a==="r-m7"?"🎯 Flyer Protocol: Extract the person's 3–4 constraints first, cut 2 table rows, and ALWAYS check the ※ / ただし footnotes!":t.section==="reading"?"🎯 Reading Pivot GPS: Read Question Stem FIRST → locate 確かに A (Trap) → しかし / でも / つまり B (Answer). Match the paraphrase, kill unmentioned truisms.":a==="l-問題1"||a==="l-問題2"?"🎯 Listening Pivot: 1st action chronologically proposed in M1 is wrong 85% of the time; lock onto まず / 〜てから / 実は / でも. Blind tie-break: 2 or 3 (58.8%).":a==="l-問題4"||a==="l-問題5"?"🎯 Listening 3-Option ONLY (NEVER 4!): In M4 check who the arrow points to; in M5 cross out any reply repeating a content word from the prompt (86% wrong!).":"🎯 Exam Strategy: Use process of elimination (消去法) first; on blind ties inside the same 問題, avoid repeating your previous answer."}function Pe(){const t=J(),a=[];for(const n of t){const s={};for(const o of n.questions)o.passageGroupId&&(o.passageText||o.passageTable)&&(s[o.passageGroupId]={passageTitle:o.passageTitle||null,passageStyle:o.passageStyle||"essay",passageText:o.passageText||null,passageTable:o.passageTable||null,passageNotes:o.passageNotes||null});for(const o of n.questions){const u=o.passageGroupId?s[o.passageGroupId]:null;a.push({...o,uid:`${e.level}-p${n.day}-q${o.qNum}`,paperDay:n.day,paperLabel:n.labelEn,passageTitle:o.passageTitle||(u==null?void 0:u.passageTitle)||null,passageStyle:o.passageStyle||(u==null?void 0:u.passageStyle)||"essay",passageText:o.passageText||(u==null?void 0:u.passageText)||null,passageTable:o.passageTable||(u==null?void 0:u.passageTable)||null,passageNotes:o.passageNotes||(u==null?void 0:u.passageNotes)||null})}}return a}function Me(t){return e.store.qDeck||(e.store.qDeck={}),e.store.qDeck[t]||null}function Oe(t,a){e.store.qDeck||(e.store.qDeck={});const n=e.store.qDeck[t]||{reps:0};e.store.qDeck[t]={result:a?"right":"wrong",reps:(n.reps||0)+1},j()}function ie(){e.qDeckTimerInterval&&(clearInterval(e.qDeckTimerInterval),e.qDeckTimerInterval=null)}function Se(){const t=document.getElementById("qdeck-timer-val"),a=document.getElementById("qdeck-timer-box"),n=document.getElementById("qdeck-timer-fill"),s=e.qDeckRemaining,o=Math.max(1,e.qDeckTotalSec),u=Math.max(0,Math.min(100,s/o*100));t&&(t.textContent=V(s)),a&&(a.classList.toggle("urgent",s<=10),a.classList.toggle("paused",!me())),n&&(n.style.width=`${u.toFixed(1)}%`,n.classList.toggle("warn",u<=40&&u>18),n.classList.toggle("danger",u<=18))}function Ce(t=!1){ie();const a=e.qDeckQueue;if(!a.length)return;const n=a[e.qDeckCursor%a.length];if(e.qDeckRevealed)return;e.qDeckRevealed=!0,e.qDeckTimedOut=t;const s=e.qDeckSelected===n.answer;e.qDeckSessionTotal++,s&&e.qDeckSessionRight++,Oe(n.uid,s),y()}function le(){ie(),Y();const t=e.qDeckQueue;if(e.qDeckSelected=null,e.qDeckRevealed=!1,e.qDeckTimedOut=!1,e.qDeckStarSlots=[null,null,null,null],e.qDeckShowScript=!1,e.qDeckShowPivot=!1,!t.length){e.qDeckTotalSec=45,e.qDeckRemaining=45;return}const a=t[e.qDeckCursor%t.length],n=He(a);e.qDeckTotalSec=n,e.qDeckRemaining=n,e.qDeckTimerInterval=setInterval(()=>{if(e.activeTab!=="qdeck"||e.qDeckRevealed){ie();return}if(!me()){Se();return}e.qDeckRemaining>0&&(e.qDeckRemaining--,Se(),e.qDeckRemaining<=0&&Ce(!0))},1e3)}const Je={A:{label:"TYPE A · Poster / Flyer",short:"TYPE A · Poster/Flyer",cls:"type-a"},B:{label:"TYPE B · Email / Notice",short:"TYPE B · Email/Notice",cls:"type-b"},C:{label:"TYPE C · Underlined Line",short:"TYPE C · Underlined",cls:"type-c"},D:{label:"TYPE D · No Underline",short:"TYPE D · No Underline",cls:"type-d"}};function Z(t){if(!t||t.section!=="reading")return null;const a=t.passageStyle||"essay",n=!!t.passageTable,s=t.passageText||"",o=t.prompt||"",u=a==="email"||a==="notice"||a==="memo"||/各位|お知らせ|締め切り|拝啓|お疲れ様/.test(s.slice(0,60));return t.mondaiId==="r-m7"||n?"A":u&&!/＿＿線|下線/.test(o)?"B":/＿＿線|下線|<u>/.test(o)?"C":"D"}function se(t=!0){let n=Pe().filter(s=>{if(e.qDeckFilter==="reading")return s.section==="reading";if(e.qDeckFilter==="reading-a")return Z(s)==="A";if(e.qDeckFilter==="reading-b")return Z(s)==="B";if(e.qDeckFilter==="reading-c")return Z(s)==="C";if(e.qDeckFilter==="reading-d")return Z(s)==="D";if(e.qDeckFilter==="grammar")return s.section==="grammar";if(e.qDeckFilter==="vocab")return s.section==="vocab";if(e.qDeckFilter==="listening")return s.section==="listening";if(e.qDeckFilter==="missed"){const o=Me(s.uid);return o&&o.result==="wrong"}return!0});if(t){n=[...n];for(let s=n.length-1;s>0;s--){const o=Math.floor(Math.random()*(s+1));[n[s],n[o]]=[n[o],n[s]]}}e.qDeckQueue=n,e.qDeckCursor=0,e.activeTab==="qdeck"&&le()}function Ge(){const t=J();if(e.loadingExams||!t.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Timed Question Deck...</b></div>`;const a=Pe();let n=0,s=0;const o={A:0,B:0,C:0,D:0};let u=0,m=0,i=0;for(const f of a){if(f.section==="reading"){s++;const b=Z(f);b&&o[b]++}else f.section==="grammar"?u++:f.section==="vocab"?m++:f.section==="listening"&&i++;const p=Me(f.uid);p&&p.result==="wrong"&&n++}const l=e.qDeckFilter==="reading"||e.qDeckFilter.startsWith("reading-"),d=e.qDeckQueue,r=d.length>0?d[e.qDeckCursor%d.length]:null,$=e.qDeckSessionTotal>0?Math.round(e.qDeckSessionRight/e.qDeckSessionTotal*100):null,S=l?`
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
    `:"",q=`
    <div class="deck-filter-bar">
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="all"?"active":""}" data-action="set-qdeck-filter" data-filter="all">
        🎲 Mix All (${a.length})
      </button>
      <button type="button" class="deck-filter-pill ${l?"active":""}" data-action="set-qdeck-filter" data-filter="reading">
        📖 Reading (${s})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="grammar"?"active":""}" data-action="set-qdeck-filter" data-filter="grammar">
        📝 Grammar (${u})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="vocab"?"active":""}" data-action="set-qdeck-filter" data-filter="vocab">
        漢字 Vocab (${m})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="listening"?"active":""}" data-action="set-qdeck-filter" data-filter="listening">
        🎧 Listening (${i})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="missed"?"active":""}" data-action="set-qdeck-filter" data-filter="missed">
        🔴 Missed (${n})
      </button>
      <button type="button" class="deck-filter-pill" data-action="shuffle-qdeck">
        🔀 Shuffle
      </button>
    </div>
    ${S}
  `;if(!r)return`
      <div class="qdeck-wrap">
        ${q}
        <div class="hero-banner" style="text-align:center; padding:1.75rem 1.2rem;">
          <h2 style="margin:0 0 0.5rem;">🎉 No missed questions in this filter yet!</h2>
          <p style="font-size:0.88rem; color:var(--ink-muted); margin:0 0 1rem;">
            Pick <b>Mix All</b> or any section filter above to start timed question-by-question practice.
          </p>
          <button class="btn-primary" data-action="set-qdeck-filter" data-filter="all">Start Mix All (${a.length} Qs)</button>
        </div>
      </div>
    `;const M=e.qDeckRevealed,k=e.qDeckSelected,w=Math.max(0,Math.min(100,e.qDeckRemaining/Math.max(1,e.qDeckTotalSec)*100)),x=w<=18?"danger":w<=40?"warn":"",C=/(しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※)/g,B=/(つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)/g,c=/(確かに|たしかに|もちろん|通常|しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※|つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)/g;function v(f){return f?String(f).split(/(<u>[\s\S]*?<\/u>)/g).map(b=>b.startsWith("<u>")&&b.endsWith("</u>")?P(b):b.split(c).filter(Boolean).map(g=>/^(確かに|たしかに|もちろん|通常)$/.test(g)?`<mark class="pivot-trap">${P(g)}</mark>`:/^(しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※)$/.test(g)?`<mark class="pivot-turn">${P(g)}</mark>`:/^(つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)$/.test(g)?`<mark class="pivot-ans-word">${P(g)}</mark>`:P(g)).join("")).join(""):""}function D(f){return f?(C.lastIndex=0,B.lastIndex=0,C.test(f)||B.test(f)):!1}function L(f,p,b=!1){if(!f)return"";if(!p)return P(f);const g=String(f).match(/[^。！？\n]+[。！？]?|\n+/g)||[String(f)],E=(()=>{for(let T=g.length-1;T>=0;T--)if(g[T].trim())return T;return-1})();return g.map((T,H)=>{if(!T.trim())return T.replace(/\n/g,"<br/>");C.lastIndex=0;const G=C.exec(T);if(G){const K=T.slice(0,G.index),U=G[0],be=T.slice(G.index+U.length),ee=(K.match(/<u>/g)||[]).length,te=(K.match(/<\/u>/g)||[]).length;return ee===te?`${v(K)}<mark class="pivot-turn">${P(U)}</mark><span class="pivot-answer-zone">${v(be)}</span>`:`<span class="pivot-answer-zone">${v(T)}</span>`}return B.lastIndex=0,B.test(T)?`<span class="pivot-answer-zone">${v(T)}</span>`:b&&H===E?`<span class="pivot-answer-zone">${v(T)}</span>`:v(T)}).join("")}let N="";if(r.passageText||r.passageTable){const f=r.section==="reading"&&e.qDeckShowPivot,p=`${r.passageText||""}
${r.passageNotes||""}`,b=f&&!D(p),g=r.section==="reading"?Z(r):null,E=g?Je[g]:null,T=r.section==="reading"?`
      <div class="pivot-toolbar">
        <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
          ${E?`<span class="rtype-card-badge ${E.cls}">${E.label}</span>`:""}
          <button type="button" class="btn-pivot-hint ${f?"active":""}" data-action="qdeck-toggle-pivot">
            🔍 ${f?"Hide Pivot Hint":"Pivot Hint"}
          </button>
        </div>
        ${f?`<span class="pivot-legend">
                <span class="pl-chip pl-trap">Setup</span>
                <span class="pl-chip pl-turn">Pivot / ※</span>
                <span class="pl-chip pl-ans">Answer Zone</span>
              </span>`:""}
      </div>
    `:"",H=r.passageTitle?`<div class="passage-title-bar">${P(r.passageTitle)}</div>`:"",G=(r.passageText||"").split(/\n\n+/).filter(Boolean),K=G.map((ee,te)=>{const ae=te===G.length-1&&!r.passageNotes;return`<p class="passage-paragraph">${L(ee,f,b&&ae)}</p>`}).join("");let U="";if(r.passageTable){const ee=r.passageTable.headers.map(ae=>`<th>${P(ae)}</th>`).join(""),te=r.passageTable.rows.map(ae=>`<tr>${ae.map(Ne=>`<td>${P(Ne)}</td>`).join("")}</tr>`).join("");U=`<div class="info-table-wrap"><table class="info-table"><thead><tr>${ee}</tr></thead><tbody>${te}</tbody></table></div>`}const be=r.passageNotes?`<div class="passage-notes">${L(r.passageNotes,f,b)}</div>`:"";N=`
      ${T}
      <div class="reading-passage-box style-${r.passageStyle||"essay"}" style="margin-top:0.35rem;">
        ${H}
        ${K}
        ${U}
        ${be}
      </div>
    `}let O="";if(r.section==="listening"){const f=e.playingQuestion===r.uid,p=M||e.qDeckShowScript,b=r.audioFile||`./audio/d${r.paperDay}-q${r.qNum}.mp3`,g=(r.dialogue||[]).map(E=>`
        <div class="dialogue-line">
          <span class="speaker-tag">${E.speaker==="M"?"男 (Male)":"女 (Female)"}</span>
          ${P(E.text)}
        </div>
      `).join("");O=`
      <div class="listening-box" style="margin-top:0.35rem;">
        <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
          🎧 <b>状況：</b>${P(r.listeningIntro)}
        </div>
        <div class="listening-controls">
          <button class="btn-audio ${f?"playing":""}" data-action="qdeck-play-audio">
            ${f?"⏹ 音声を停止 (Stop)":"▶ 音声を再生 (Play MP3)"}
          </button>
          <audio controls preload="none" src="${h(b)}" style="height:32px; max-width:230px;"></audio>
          <button class="btn-secondary" data-action="qdeck-toggle-script">
            ${p?"隠す (Hide Text)":"📖 スクリプト (Script)"}
          </button>
        </div>
        ${p?`<div class="dialogue-transcript">${g}</div>`:""}
      </div>
    `}let F="";if(r.type==="star"){const f=e.qDeckStarSlots||[null,null,null,null],p=[0,1,2,3].map(g=>{const E=g+1===r.starPosition,T=f[g],H=T!=null?`${T+1}. ${r.options[T]}`:E?"★":`Slot ${g+1}`;return`<span class="star-slot ${E?"is-star":""}" data-action="qdeck-clear-star" data-slot="${g}">${h(H)}</span>`}).join(""),b=r.options.map((g,E)=>`<button class="btn-secondary" style="padding:0.2rem 0.5rem; font-size:0.78rem;" data-action="qdeck-add-star" data-optidx="${E}">+${E+1}: ${h(g)}</button>`).join(" ");F=`
      <div class="star-builder-box">
        <div style="font-size:0.74rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.28rem;">
          ★ Scramble Helper (Lock Right/Left boundary first; Slot ${r.starPosition} is ★):
        </div>
        <div class="star-slots-row">
          <span>${P(r.prefix)}</span>
          ${p}
          <span>${P(r.suffix)}</span>
        </div>
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
          ${b}
          <button class="btn-secondary" style="padding:0.2rem 0.5rem; font-size:0.72rem;" data-action="qdeck-reset-star">Clear</button>
        </div>
      </div>
    `}const R=r.options.every(f=>f.length<=16)?"compact-grid":"",Q=r.options.map((f,p)=>{const b=k===p;let g=b?"selected":"";M&&(p===r.answer?g="graded-correct":b&&p!==r.answer&&(g="graded-wrong"));const E=r.mondaiId==="v-m1"?h(f):P(f);return`
        <div class="option-row ${g}">
          <button type="button" class="option-bubble" data-action="qdeck-select-option" data-optidx="${p}">
            ${p+1}
          </button>
          <div class="option-text">${E}</div>
          ${M?p===r.answer?'<span class="badge badge-pass">✓ 正解</span>':b?'<span class="badge badge-fail">✗ 選択</span>':"":`<button type="button" class="option-select-Action" data-action="qdeck-select-option" data-optidx="${p}">
                  ${b?"✓ Picked":"Pick"}
                </button>`}
        </div>
      `}).join("");let A="";if(M){const f=k===r.answer,p=r.optionReasons||[],b=r.options.map((E,T)=>{const H=T===r.answer,G=k===T&&!H,K=H?"elim-correct":G?"elim-user-wrong":"",U=G?' <span class="badge badge-fail" style="margin-left:0.3rem;">✗ Your Pick</span>':H&&k===T?' <span class="badge badge-pass" style="margin-left:0.3rem;">✓ Your Pick</span>':"";return`
          <div class="elimination-item ${K}">
            <div><b>Choice ${T+1}: 「${h(E.replace(/<\/?u>/g,""))}」</b>${U}</div>
            <div style="margin-top:0.15rem; color:#27272a;">${h(p[T]||(H?"✓ Correct answer.":"✗ Distractor."))}</div>
          </div>
        `}).join(""),g=e.qDeckTimedOut?f?`⏱ Time's Up — ✓ Your pick (${k+1}) was CORRECT!`:`⏱ Time's Up! Correct Answer: Choice ${r.answer+1}`:f?`✓ Correct! (正解：選択肢 ${r.answer+1})`:k!=null?`✗ Incorrect (You picked ${k+1} · Correct Answer: Choice ${r.answer+1})`:`👁 Answer Revealed — Correct Answer: Choice ${r.answer+1}`;A=`
      <div class="explanation-box ${f?"is-correct":"is-wrong"}" style="margin-top:0.85rem;">
        <div style="font-size:0.94rem; margin-bottom:0.35rem;"><b>${g}</b></div>
        <div>${h(r.explanation)}</div>
        <div class="strategy-tip-banner">${h(ze(r))}</div>
        <div class="elimination-list">
          <div class="elimination-title">🔍 Process of Elimination (消去法 — Why 1–${r.options.length} Are Right or Wrong):</div>
          ${b}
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
      ${q}

      <div class="qdeck-topbar">
        <div class="qdeck-top-meta">
          <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
            <span class="badge badge-not-started">#${e.qDeckCursor%d.length+1} / ${d.length}</span>
            <span style="font-size:0.78rem; font-weight:800; color:var(--ink);">
              ${e.level} Paper #${r.paperDay} · Q${r.qNum} (${h(r.mondaiId.toUpperCase())})
            </span>
            ${$!==null?`<span class="badge ${$>=63?"badge-pass":"badge-progress"}">Session: ${e.qDeckSessionRight}/${e.qDeckSessionTotal} (${$}%)</span>`:""}
          </div>
          <div id="qdeck-timer-box" class="timer-box ${e.qDeckRemaining<=10?"urgent":""}" title="Target exam pace for this question (auto-pauses if you open jpdb.io)">
            <span>⏱</span>
            <span id="qdeck-timer-val">${V(e.qDeckRemaining)}</span>
            <span style="font-size:0.72rem; opacity:0.75; font-weight:600;">/ ${V(e.qDeckTotalSec)}</span>
          </div>
        </div>
        <div class="qdeck-timer-track">
          <div id="qdeck-timer-fill" class="qdeck-timer-fill ${x}" style="width:${w.toFixed(1)}%;"></div>
        </div>
      </div>

      <div class="qdeck-card">
        <div class="mondai-header" style="margin:0 0 0.7rem; font-size:0.84rem; padding:0.45rem 0.65rem;">
          ${P(r.mondaiTitle)}
        </div>

        ${N}
        ${O}

        <div class="question-prompt-row" style="margin-top:0.5rem;">
          <span class="q-number-box">Q</span>
          <div class="q-prompt-text">${P(r.prompt)}</div>
        </div>

        ${F}

        <div class="options-list ${R}">
          ${Q}
        </div>

        ${A}
      </div>

      ${M?`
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
  `}function Ye(){if(!e.showBackupModal)return"";const t=btoa(unescape(encodeURIComponent(JSON.stringify(e.store))));return`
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
        <textarea id="backup-code-box" rows="3" style="width:100%; font-family:monospace; font-size:0.76rem; padding:0.45rem; border-radius:4px;">${h(t)}</textarea>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-jpdb" data-action="copy-backup">📋 Copy Backup Code</button>
          <button class="btn-jpdb secondary" data-action="restore-backup">📥 Restore from Code in Box</button>
        </div>
      </div>
    </div>
  `}function y(){const t=document.getElementById("app");if(!t)return;let a="";e.activeTab==="exam"&&e.currentExamDay?a=Be():e.activeTab==="qdeck"?a=Ge():e.activeTab==="deck"?a=Ie():e.activeTab==="progress"?a=Fe():a=je(),t.innerHTML=`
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

    ${Ye()}
  `}document.addEventListener("click",t=>{var o,u,m;if(t.target.closest(".jp-word, a.btn-jpdb")){t.stopPropagation();return}const n=t.target.closest("[data-action]");if(!n)return;const s=n.getAttribute("data-action");if(s==="switch-level"){const i=(n.getAttribute("data-level")||"N3").toUpperCase();if(i===e.level)return;X(),ie(),Y(),e.level=i;try{localStorage.setItem(fe,i);const l=new URL(window.location.href);l.searchParams.set("level",i.toLowerCase()),window.history.replaceState({},"",l.toString())}catch{}e.store=qe(i),e.currentExamDay=null,e.deckQueue=[],e.qDeckQueue=[],e.activeTab==="exam"&&(e.activeTab="daily"),xe(i),e.activeTab==="deck"&&ye(i),e.activeTab==="qdeck"&&e.examsByLevel[i]&&(se(!0),y());return}if(s==="share-level-link"){const i=e.level==="N3"?"n4":"n3",l=`${window.location.origin}${window.location.pathname}?level=${i}`;(o=navigator.clipboard)==null||o.writeText(l),alert(`Copied direct ${i.toUpperCase()} link to clipboard:
${l}

Send this to your friend—it will open directly on the ${i.toUpperCase()} exam papers with his own independent progress!`);return}if(s==="switch-tab"){const i=n.getAttribute("data-tab");X(),ie(),Y(),e.activeWordPopup=null,e.activeTab=i,i==="deck"?ye(e.level):i==="qdeck"&&(e.qDeckQueue.length?e.qDeckRevealed||le():se(!0)),window.scrollTo({top:0,behavior:"smooth"}),y();return}if(s==="set-qdeck-filter"){e.qDeckFilter=n.getAttribute("data-filter")||"all",se(!0),window.scrollTo({top:0,behavior:"smooth"}),y();return}if(s==="shuffle-qdeck"){se(!0),window.scrollTo({top:0,behavior:"smooth"}),y();return}if(s==="qdeck-select-option"){if(e.qDeckRevealed)return;const i=Number(n.getAttribute("data-optidx"));e.qDeckSelected=e.qDeckSelected===i?null:i,y();return}if(s==="qdeck-finish"){Ce(!1);return}if(s==="qdeck-next"){const i=e.qDeckQueue;if(!i.length)return;e.qDeckCursor=(e.qDeckCursor+1)%i.length,le(),window.scrollTo({top:0,behavior:"smooth"}),y();return}if(s==="qdeck-prev"){const i=e.qDeckQueue;if(!i.length)return;e.qDeckCursor=(e.qDeckCursor-1+i.length)%i.length,le(),window.scrollTo({top:0,behavior:"smooth"}),y();return}if(s==="qdeck-add-star"){if(e.qDeckRevealed)return;const i=Number(n.getAttribute("data-optidx")),l=[...e.qDeckStarSlots||[null,null,null,null]],d=l.findIndex(r=>r==null);if(d!==-1&&!l.includes(i)){l[d]=i,e.qDeckStarSlots=l;const r=e.qDeckQueue[e.qDeckCursor%Math.max(1,e.qDeckQueue.length)];r&&l[r.starPosition-1]!==null&&(e.qDeckSelected=l[r.starPosition-1]),y()}return}if(s==="qdeck-clear-star"){if(e.qDeckRevealed)return;const i=Number(n.getAttribute("data-slot"));e.qDeckStarSlots&&(e.qDeckStarSlots[i]=null),y();return}if(s==="qdeck-reset-star"){if(e.qDeckRevealed)return;e.qDeckStarSlots=[null,null,null,null],y();return}if(s==="qdeck-toggle-script"){e.qDeckShowScript=!e.qDeckShowScript,y();return}if(s==="qdeck-toggle-pivot"){e.qDeckShowPivot=!e.qDeckShowPivot,y();return}if(s==="qdeck-play-audio"){const i=e.qDeckQueue,l=i.length?i[e.qDeckCursor%i.length]:null;if(!l)return;if(e.playingQuestion===l.uid){Y(),y();return}Y(),e.playingQuestion=l.uid,y(),Ee().then(()=>{if(e.playingQuestion!==l.uid)return;const d=l.audioFile||`./audio/d${l.paperDay}-q${l.qNum}.mp3`,r=new Audio(d);z=r,r.onended=()=>{e.playingQuestion===l.uid&&(e.playingQuestion=null,z=null,y())},r.onerror=()=>{e.playingQuestion=null,z=null,e.qDeckShowScript=!0,y()},r.play().catch(()=>{e.playingQuestion=null,z=null,e.qDeckShowScript=!0,y()})});return}if(s==="toggle-deck-view-mode"){const i=(u=e.deckQueue[e.deckCursor%Math.max(1,e.deckQueue.length)])==null?void 0:u.w;if(e.deckViewMode=e.deckViewMode==="card"?"table":"card",W(!1),i&&e.deckQueue.length){const l=e.deckQueue.findIndex(d=>d.w===i);l!==-1&&(e.deckCursor=l)}y();return}if(s==="toggle-hide-katakana"){e.deckHideKatakana=!e.deckHideKatakana,W(!1),y();return}if(s==="toggle-mask-reading"){e.tableMaskReading=!e.tableMaskReading,y();return}if(s==="toggle-mask-meaning"){e.tableMaskMeaning=!e.tableMaskMeaning,y();return}if(s==="reveal-masked-cell"){n.classList.toggle("revealed");return}if(s==="rate-table-row"){const i=n.getAttribute("data-cid"),l=n.getAttribute("data-word"),d=n.getAttribute("data-status");if(i&&d){const r={id:i,w:l||i},S=ne(r)===d?"new":d;oe(r,S);const q=document.getElementById(`tbl-row-${i}`);q&&(q.classList.remove("row-struggling","row-reviewing","row-mastered"),S==="struggling"?q.classList.add("row-struggling"):S==="reviewing"?q.classList.add("row-reviewing"):S==="mastered"&&q.classList.add("row-mastered"),q.querySelectorAll(".mini-rate-btn").forEach(M=>{M.classList.toggle("active",M.getAttribute("data-status")===S)}))}return}if(s==="flip-anki-card"){if(!e.deckFlipped)e.deckFlipped=!0;else{const i=e.deckQueue;i.length>0&&(e.deckCursor=(e.deckCursor+1)%i.length,e.deckSessionReviewed++),e.deckFlipped=!1}y();return}if(s==="rate-anki-card"){const i=n.getAttribute("data-rating"),l=e.deckQueue;if(!l.length)return;const d=e.deckCursor%l.length,r=l[d];if(e.deckSessionReviewed++,i==="again"){oe(r,"struggling"),l.splice(d,1);const $=Math.min(l.length,d+5);l.splice($,0,r),l.length>0&&(e.deckCursor=d%l.length)}else i==="good"?(oe(r,"reviewing"),e.deckCursor=(d+1)%l.length):i==="easy"&&(oe(r,"mastered"),e.deckHideMastered&&e.deckFilter!=="weak"?(l.splice(d,1),l.length>0&&(e.deckCursor=d%l.length)):e.deckCursor=(d+1)%l.length);e.deckFlipped=!1,y();return}if(s==="set-deck-filter"){e.deckFilter=n.getAttribute("data-filter")||"all",W(!1),y();return}if(s==="toggle-hide-mastered"){e.deckHideMastered=!e.deckHideMastered,W(!1),y();return}if(s==="shuffle-deck"){W(!0),y();return}if(s==="prev-anki-card"){const i=e.deckQueue;if(!i.length)return;e.deckCursor=(e.deckCursor-1+i.length)%i.length,e.deckFlipped=!1,y();return}if(s==="next-anki-card"){const i=e.deckQueue;if(!i.length)return;e.deckCursor=(e.deckCursor+1)%i.length,e.deckFlipped=!1,y();return}if(s==="open-exam"){const i=Number(n.getAttribute("data-day"));e.currentExamDay=i,e.activeTab="exam",e.showJumpDrawer=!1,e.activeWordPopup=null;const l=I(i);e.activeBooklet=l.lastBooklet||1,we(i),y(),l.status==="in_progress"&&l.lastQuestion>1?setTimeout(()=>{const d=document.getElementById(`q-block-${l.lastQuestion}`);d&&d.scrollIntoView({behavior:"smooth",block:"center"})},60):window.scrollTo({top:0,behavior:"smooth"});return}if(s==="switch-booklet"){const i=Number(n.getAttribute("data-booklet"))||1;if(Y(),e.activeBooklet=i,e.currentExamDay){const l=I(e.currentExamDay);l.lastBooklet=i,j()}window.scrollTo({top:0,behavior:"smooth"}),y();return}if(s==="pause-and-exit"){X(),Y(),e.activeWordPopup=null,e.activeTab="daily",window.scrollTo({top:0,behavior:"smooth"}),y();return}if(s==="toggle-jump-drawer"){e.showJumpDrawer=!e.showJumpDrawer,y();return}if(s==="jump-to-q"){const i=Number(n.getAttribute("data-qnum"));if(e.showJumpDrawer=!1,e.currentExamDay){const l=ge(e.currentExamDay),d=l==null?void 0:l.questions.find(r=>r.qNum===i);if((l==null?void 0:l.format)==="full"&&(d!=null&&d.booklet)){e.activeBooklet=d.booklet;const r=I(e.currentExamDay);r.lastBooklet=d.booklet,j()}}y(),setTimeout(()=>{const l=document.getElementById(`q-block-${i}`);l&&l.scrollIntoView({behavior:"smooth",block:"center"})},30);return}if(s==="select-option"){const i=Number(n.getAttribute("data-qnum")),l=Number(n.getAttribute("data-optidx"));if(!e.currentExamDay)return;const d=I(e.currentExamDay);if(d.status==="completed")return;d.answers[i]===l?delete d.answers[i]:d.answers[i]=l,d.lastQuestion=i,d.status="in_progress",e.activeWordPopup=null,j(),y();return}if(s==="add-star-frag"){const i=Number(n.getAttribute("data-qnum")),l=Number(n.getAttribute("data-optidx")),d=I(e.currentExamDay);if(d.status==="completed")return;const r=d.starSlots[i]?[...d.starSlots[i]]:[null,null,null,null],$=r.findIndex(S=>S==null);if($!==-1&&!r.includes(l)){r[$]=l,d.starSlots[i]=r;const q=J().find(k=>k.day===e.currentExamDay),M=q==null?void 0:q.questions.find(k=>k.qNum===i);M&&r[M.starPosition-1]!==null&&(d.answers[i]=r[M.starPosition-1]),d.lastQuestion=i,j(),y()}return}if(s==="clear-star-slot"){const i=Number(n.getAttribute("data-qnum")),l=Number(n.getAttribute("data-slot")),d=I(e.currentExamDay);if(d.status==="completed"||!d.starSlots[i])return;d.starSlots[i][l]=null,j(),y();return}if(s==="reset-star"){const i=Number(n.getAttribute("data-qnum")),l=I(e.currentExamDay);if(l.status==="completed")return;delete l.starSlots[i],j(),y();return}if(s==="play-audio"){const i=Number(n.getAttribute("data-qnum")),d=J().find($=>$.day===e.currentExamDay),r=d==null?void 0:d.questions.find($=>$.qNum===i);r&&Ae(r);return}if(s==="toggle-script"){const i=Number(n.getAttribute("data-qnum"));e.openTranscripts[i]=!e.openTranscripts[i],y();return}if(s==="grade-exam"){if(!e.currentExamDay)return;const l=J().find($=>$.day===e.currentExamDay),d=I(l.day),r=Object.keys(d.answers).length;if(r<l.totalQuestions&&!window.confirm(`You have answered ${r} of ${l.totalQuestions} questions.

If you just want to take a break and continue later today, tap Cancel and use "Save & Exit".

Grade ${e.level} Day ${l.day} paper now?`))return;X(),Y(),d.status="completed",d.score=Qe(l,d.answers),d.completedAt=new Date().toISOString(),j(),window.scrollTo({top:0,behavior:"smooth"}),y();return}if(s==="reset-day"){const i=Number(n.getAttribute("data-day"));if(!window.confirm(`Reset all answers and timer for ${e.level} Day ${i}?`))return;delete e.store.days[i],j(),e.activeTab==="exam"&&e.currentExamDay===i&&we(i),y();return}if(s==="toggle-backup-modal"){e.showBackupModal=!e.showBackupModal,y();return}if(s==="copy-backup"){const i=document.getElementById("backup-code-box");i&&(i.select(),(m=navigator.clipboard)==null||m.writeText(i.value),alert("Backup code copied to clipboard!"));return}if(s==="restore-backup"){const i=document.getElementById("backup-code-box");if(!i||!i.value.trim())return;try{const l=JSON.parse(decodeURIComponent(escape(atob(i.value.trim()))));l&&l.days&&(e.store=l,j(),e.showBackupModal=!1,y(),alert("Progress restored successfully!"))}catch{alert("Invalid backup code.")}}});document.addEventListener("keydown",t=>{var a,n,s,o,u,m;e.activeTab!=="deck"||e.showBackupModal||t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA")||(t.code==="Space"?(t.preventDefault(),(a=document.querySelector('[data-action="flip-anki-card"]'))==null||a.click()):t.key==="1"?(n=document.querySelector('[data-rating="again"]'))==null||n.click():t.key==="2"?(s=document.querySelector('[data-rating="good"]'))==null||s.click():t.key==="3"?(o=document.querySelector('[data-rating="easy"]'))==null||o.click():t.key==="ArrowRight"?(u=document.querySelector('[data-action="next-anki-card"]'))==null||u.click():t.key==="ArrowLeft"&&((m=document.querySelector('[data-action="prev-anki-card"]'))==null||m.click()))});xe(e.level);
