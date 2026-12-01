(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))a(d);new MutationObserver(d=>{for(const c of d)if(c.type==="childList")for(const m of c.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&a(m)}).observe(document,{childList:!0,subtree:!0});function s(d){const c={};return d.integrity&&(c.integrity=d.integrity),d.referrerPolicy&&(c.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?c.credentials="include":d.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(d){if(d.ep)return;d.ep=!0;const c=s(d);fetch(d.href,c)}})();const se="jlpt_selected_level",X={N3:"jlpt_n3_daily_state_v1",N4:"jlpt_n4_daily_state_v1"};function fe(){try{const o=(new URLSearchParams(window.location.search).get("level")||"").toUpperCase();if(o==="N3"||o==="N4")return localStorage.setItem(se,o),o;const s=(localStorage.getItem(se)||"").toUpperCase();if(s==="N3"||s==="N4")return s}catch{}return"N3"}const Z="v21";if("serviceWorker"in navigator){let t=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{t||(t=!0,window.location.reload())}),window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(o=>o.update().catch(()=>{})).catch(()=>{})})}function ue(t){try{const o=X[t]||X.N3,s=localStorage.getItem(o);if(s){const a=JSON.parse(s);if(a&&typeof a=="object"&&a.days)return t==="N3"&&!a.n3FullLengthDec1&&(a.days={},a.n3FullLengthDec1=!0,localStorage.setItem(o,JSON.stringify(a))),a}}catch(o){console.warn("Failed to parse saved state:",o)}return t==="N3"?{days:{},n3FullLengthDec1:!0}:{days:{}}}const ie=fe(),e={level:ie,examsByLevel:{},decksByLevel:{},loadingExams:!0,loadingDeck:!1,store:ue(ie),activeTab:"daily",currentExamDay:null,activeBooklet:1,timerPaused:!1,timerInterval:null,showJumpDrawer:!1,openTranscripts:{},playingQuestion:null,activeWordPopup:null,showBackupModal:!1,deckFilter:"all",deckHideMastered:!1,deckHideKatakana:!0,deckViewMode:"card",tableMaskReading:!1,tableMaskMeaning:!1,deckQueue:[],deckCursor:0,deckFlipped:!1,deckSessionReviewed:0};function F(){return e.examsByLevel[e.level]||[]}function me(){return e.decksByLevel[e.level]||[]}function ne(){return e.level==="N4"?90:95}async function pe(t){if(e.examsByLevel[t]){e.loadingExams=!1;return}e.loadingExams=!0,w();try{const o=t==="N4"?`./data/exams-n4.json?v=${Z}`:`./data/exams-n3.json?v=${Z}`,a=await(await fetch(o,{cache:"no-cache"})).json();e.examsByLevel[t]=a}catch(o){console.error("Failed to load exams for",t,o),e.examsByLevel[t]=[]}e.loadingExams=!1,w()}async function oe(t){if(e.decksByLevel[t]){e.deckQueue.length||O(!1);return}e.loadingDeck=!0,w();try{const o=t==="N4"?`./data/deck-n4.json?v=${Z}`:`./data/deck-n3.json?v=${Z}`,a=await(await fetch(o,{cache:"no-cache"})).json();e.decksByLevel[t]=a}catch(o){console.error("Failed to load deck for",t,o),e.decksByLevel[t]=[]}e.loadingDeck=!1,O(!1),w()}function V(t){var o,s,a;if(e.store.deck||(e.store.deck={}),t&&typeof t=="object"){const d=String(t.w||"").trim();return((o=e.store.deck[d])==null?void 0:o.status)||((s=e.store.deck[t.id])==null?void 0:s.status)||"new"}return((a=e.store.deck[t])==null?void 0:a.status)||"new"}function U(t,o){e.store.deck||(e.store.deck={});const s=t&&typeof t=="object"?String(t.w||"").trim():String(t||"").trim(),a=e.store.deck[s]||{reps:0};e.store.deck[s]={status:o,reps:(a.reps||0)+1},t&&typeof t=="object"&&t.id&&(e.store.deck[t.id]=e.store.deck[s]),q()}function Y(t){var c,m;if(!t.day||!t.qNum)return!1;const o=(c=e.store.days)==null?void 0:c[t.day];if(!o||o.status!=="completed")return!1;const a=F().find(n=>n.day===t.day),d=a==null?void 0:a.questions.find(n=>n.qNum===t.qNum);return d?((m=o.answers)==null?void 0:m[t.qNum])!==d.answer:!1}function ee(t){return/[\u30a0-\u30ff]/.test(String(t||""))}function O(t=!1){const o=me();if(!o.length){e.deckQueue=[],e.deckCursor=0,e.deckFlipped=!1;return}const s=new Set;let a=o.filter(d=>{const c=String(d.w||"").replace(/^[〜～\s]+/,"").trim();if(!c||e.deckHideKatakana&&ee(c)||s.has(c))return!1;s.add(c);const m=V(d),n=/[\u4e00-\u9faf]/.test(c);return e.deckHideMastered&&m==="mastered"&&e.deckFilter!=="weak"&&e.deckFilter!=="yellow"&&e.deckViewMode!=="table"?!1:e.deckFilter==="weak"?m==="struggling"||Y(d):e.deckFilter==="yellow"?m==="reviewing":e.deckFilter==="kanji"?n:e.deckFilter==="kana"?!n&&!ee(c):e.deckFilter==="adverb_grammar"?d.cat==="adverb_grammar":!0});if(!t)a=[...a].sort((d,c)=>{const m=String(d.w||"").replace(/^[〜～\s]+/,""),n=String(c.w||"").replace(/^[〜～\s]+/,""),l=/[\u4e00-\u9faf]/.test(m),r=/[\u4e00-\u9faf]/.test(n);if(l!==r)return l?1:-1;if(l){const p=m.replace(/^[^\u4e00-\u9faf]+/,""),g=n.replace(/^[^\u4e00-\u9faf]+/,""),y=p.localeCompare(g,"ja");if(y!==0)return y}return m.localeCompare(n,"ja")});else{a=[...a];for(let d=a.length-1;d>0;d--){const c=Math.floor(Math.random()*(d+1));[a[d],a[c]]=[a[c],a[d]]}}e.deckQueue=a,e.deckCursor=0,e.deckFlipped=!1}function q(){try{const t=X[e.level]||X.N3;localStorage.setItem(t,JSON.stringify(e.store))}catch(t){console.warn("Failed to save state:",t)}}function ae(t){return F().find(s=>s.day===t)||null}function C(t){const o=ae(t),s=(o==null?void 0:o.format)==="full",a=(o==null?void 0:o.durationSeconds)||(e.level==="N3"?8400:1800),d=(o==null?void 0:o.totalQuestions)||(e.level==="N3"?101:20);if(!e.store.days[t])e.store.days[t]={status:"not_started",answers:{},starSlots:{},remainingSeconds:a,bookletTimers:s?{1:1800,2:4200,3:2400}:null,lastBooklet:1,lastQuestion:1,score:null,completedAt:null};else{const c=e.store.days[t];if(s&&!c.bookletTimers&&(c.bookletTimers={1:1800,2:4200,3:2400}),c.remainingSeconds>a&&(c.remainingSeconds=a),c.lastQuestion>d&&(c.lastQuestion=1),c.answers)for(const m of Object.keys(c.answers))Number(m)>d&&delete c.answers[m]}return e.store.days[t]}function ve(t,o){const s=(t==null?void 0:t.format)==="full";let a=0,d=0,c=0,m=0,n=0,l=0,r=0;const p={};for(const v of t.questions){const P=o[v.qNum]===v.answer;if(p[v.mondaiId]||(p[v.mondaiId]={right:0,total:0}),p[v.mondaiId].total++,P&&p[v.mondaiId].right++,v.section==="vocab"||v.section==="grammar")d++,P&&a++;else if(v.section==="reading"){n++;const A=s?v.mondaiId==="r-m4"?3:4:v.mondaiId==="r-m4"?12:16;P&&(m++,c+=A)}else v.section==="listening"&&(r++,P&&l++)}const g=Math.round(a/Math.max(1,d)*60),y=Math.min(60,Math.round(c)),S=Math.round(l/Math.max(1,r)*60),L=g+y+S,f=e.level==="N4"?L>=90&&g+y>=38&&S>=19:L>=95&&g>=19&&y>=19&&S>=19;return{langScore:g,readScore:y,listenScore:S,totalScore:L,passed:f,langRaw:a,langTotal:d,readRaw:m,readTotal:n,listenRaw:l,listenTotal:r,mondaiStats:p}}function W(t){const o=Math.max(0,Math.floor(t)),s=Math.floor(o/60),a=o%60;return`${String(s).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function k(t=""){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const re=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("ja",{granularity:"word"}):null;function te(t){return`https://jpdb.io/search?q=${encodeURIComponent(t)}&lang=english#a`}function le(t){if(!t)return"";if(!re)return`<a class="jp-word" href="${te(t)}" target="_blank" rel="noopener noreferrer">${k(t)}</a>`;const o=[...re.segment(t)];let s="";for(const a of o){const d=a.segment;if(!(a.isWordLike&&/[\u3040-\u30ff\u4e00-\u9faf]/.test(d))){s+=k(d);continue}s+=`<a class="jp-word" href="${te(d)}" target="_blank" rel="noopener noreferrer">${k(d)}</a>`}return s}function B(t){return t?String(t).split(/(<u>[\s\S]*?<\/u>)/g).map(s=>{if(s.startsWith("<u>")&&s.endsWith("</u>")){const a=s.slice(3,-4);return`<u>${le(a)}</u>`}return s.split(`
`).map(a=>le(a)).join("<br/>")}).join(""):""}function ye(){const t=F();if(!t.length)return 1;for(const o of t)if(C(o.day).status==="in_progress")return o.day;for(const o of t)if(C(o.day).status!=="completed")return o.day;return t.length}let J=null;function de(){return!document.hidden&&document.hasFocus()}function be(t,o){var l;if((t==null?void 0:t.format)==="full"){const r=e.activeBooklet||1,p=((l=t.booklets)==null?void 0:l.find(b=>b.id===r))||{durationSeconds:1800,startQ:1,endQ:35},g=p.durationSeconds,y=o.bookletTimers?o.bookletTimers[r]??g:g,S=Math.max(0,g-y),L=o.answers||{};let f=0;const v=p.endQ-p.startQ+1;let x=0;for(let b=p.startQ;b<=p.endQ;b++)L[b]!==void 0&&(f++,r===1?b<=14?x+=33.33/14:b<=25?x+=33.33/11:x+=33.34/10:r===2?b<=57?x+=24.29/22:b>=72?x+=8.57/2:b<=67?x+=42.86/10:x+=24.28/4:b<=79?x+=25/6:b<=88?x+=35/9:x+=40/13);let P="",A=[],i=[];return r===1?(S<600?P="Booklet 1 Target: M1–M2 Kanji (by 20:00 left / 10m)":S<1200?P="Booklet 1 Target: M3 Context (by 10:00 left / 20m)":P="Booklet 1 Target: M4–M5 Synonyms/Usage (finish by 00:00)",A=[33.33,66.67],i=[{w:33.33,text:"M1–M2 漢字 · <b>by 10m</b>"},{w:33.33,text:"M3 文脈 · <b>by 20m</b>"},{w:33.34,text:"M4–M5 類義/用法 · <b>by 30m</b>"}]):r===2?(S<1020?P="⏱ TIMESTAMP 1: Grammar Q36–57 (HARD STOP at 53:00 left / 17m!)":S<1380?P="⚡ TIMESTAMP 2: Jump to M7 Flyer Q72–73 FIRST (by 47:00 left / 23m)":S<3180?P="Target: Reading M4 Short → M5 Medium Q58–67 (by 17:00 left)":P="Target: Reading M6 Long Q68–71 + Review (finish by 00:00)",A=[24.29,32.86,75.71],i=[{w:24.29,text:"文法 Q36–57 · <b>17m STOP</b>"},{w:8.57,text:"<b>M7</b> 23m"},{w:42.85,text:"短文/中文 Q58–67 · <b>by 53m</b>"},{w:24.29,text:"長文 Q68–71 · <b>by 70m</b>"}]):(S<600?P="Listening M1 Task (85% 1st-proposal trap · prefer 2/3 on ties)":S<1440?P="Listening M2–M3 Point/Gist (listen for 実は/でも · prefer 2/3)":P="Listening M4–M5 (3 OPTIONS ONLY — NEVER 4! Drop echo word)",A=[25,60],i=[{w:25,text:"M1 課題 (4択) · <b>10m</b>"},{w:35,text:"M2–M3 (4択) · <b>24m</b>"},{w:40,text:"M4–M5 (<b>3択のみ!</b>) · <b>40m</b>"}]),{totalSec:g,remSec:y,elapsed:S,totalMins:Math.round(g/60),qPct:Math.min(100,Math.round(x*10)/10),timePct:Math.min(100,S/g*100),answeredLabel:`${f} / ${v}`,targetText:P,ticks:A,zones:i}}const s=1800,a=o.remainingSeconds??1800,d=Math.max(0,s-a);let c=0,m=0;for(const r of Object.keys(o.answers||{})){const p=Number(r);m++,p>=1&&p<=7?c+=23.3333/7:p>=8&&p<=12?c+=16.6667/5:p>=13&&p<=16?c+=33.3333/4:p>=17&&p<=20&&(c+=26.6667/4)}let n="Target: 聴解 Q17–20 (Finish by 00:00 / 30m)";return d<420?n="Target: 語彙 Q1–7 (Finish by 23:00 left / 7m)":d<720?n="Target: 文法 Q8–12 (Finish by 18:00 left / 12m)":d<1320&&(n="Target: 読解 Q13–16 (Finish by 08:00 left / 22m)"),{totalSec:s,remSec:a,elapsed:d,totalMins:30,qPct:Math.min(100,Math.round(c*10)/10),timePct:Math.min(100,d/s*100),answeredLabel:`${m} / ${(t==null?void 0:t.totalQuestions)||20}`,targetText:n,ticks:[23.33,40,73.33],zones:[{w:23.33,text:"語彙 Q1–7 · <b>by 7m</b>"},{w:16.67,text:"文法 Q8–12 · <b>by 12m</b>"},{w:33.33,text:"読解 Q13–16 · <b>by 22m</b>"},{w:26.67,text:"聴解 Q17–20 · <b>by 30m</b>"}]}}function z(){if(!e.currentExamDay)return;const t=ae(e.currentExamDay);if(!t)return;const o=C(e.currentExamDay),s=be(t,o),a=document.getElementById("live-timer-val"),d=document.getElementById("live-timer-box");a&&(a.textContent=W(s.remSec)),d&&(d.classList.toggle("paused",e.timerPaused),d.classList.toggle("urgent",s.remSec<300));const c=document.getElementById("live-time-bar-fill");c&&(c.style.width=`${s.timePct.toFixed(1)}%`,c.classList.toggle("behind",s.timePct>s.qPct+6));const m=document.getElementById("live-time-bar-label");m&&(m.textContent=`⏱ ${Math.floor(s.elapsed/60)}m / ${s.totalMins}m`);const n=document.getElementById("live-pace-target-text");n&&(n.textContent=s.targetText)}function ce(t){K();const o=ae(t),s=C(t);s.status!=="completed"&&(s.status==="not_started"&&(s.status="in_progress",q()),e.timerPaused=!de(),e.timerInterval=setInterval(()=>{if(e.activeTab!=="exam"||!e.currentExamDay)return;if(!de()){e.timerPaused||(e.timerPaused=!0,q(),z());return}e.timerPaused&&(e.timerPaused=!1,z());const d=C(e.currentExamDay);if(d.status==="completed"){K();return}if((o==null?void 0:o.format)==="full"&&d.bookletTimers){const c=e.activeBooklet||1;d.bookletTimers[c]>0&&(d.bookletTimers[c]--,d.remainingSeconds=(d.bookletTimers[1]||0)+(d.bookletTimers[2]||0)+(d.bookletTimers[3]||0),z(),d.bookletTimers[c]%5===0&&q())}else d.remainingSeconds>0&&(d.remainingSeconds--,z(),d.remainingSeconds%5===0&&q())},1e3))}function K(){e.timerInterval&&(clearInterval(e.timerInterval),e.timerInterval=null),q()}function G(){J&&(J.pause(),J.currentTime=0,J=null),e.playingQuestion=null}document.addEventListener("visibilitychange",()=>{document.hidden?(e.timerPaused=!0,q(),z()):e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,z())});window.addEventListener("blur",()=>{e.timerPaused=!0,q(),z()});window.addEventListener("focus",()=>{!document.hidden&&e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,z())});window.addEventListener("pagehide",()=>{e.timerPaused=!0,q()});window.addEventListener("beforeunload",()=>{q()});function he(){return new Promise(t=>{try{const o=window.AudioContext||window.webkitAudioContext;if(!o)return t();const s=new o,a=s.currentTime,d=(c,m,n)=>{const l=s.createOscillator(),r=s.createGain();l.type="sine",l.frequency.setValueAtTime(c,m),r.gain.setValueAtTime(.15,m),r.gain.exponentialRampToValueAtTime(.001,m+n),l.connect(r),r.connect(s.destination),l.start(m),l.stop(m+n)};d(659.25,a,.35),d(523.25,a+.35,.55),setTimeout(()=>{s.close().catch(()=>{}),t()},950)}catch{t()}})}async function ke(t){if(e.playingQuestion===t.qNum){G(),w();return}if(G(),e.playingQuestion=t.qNum,w(),await he(),e.playingQuestion!==t.qNum)return;const o=t.audioFile||`./audio/d${e.currentExamDay}-q${t.qNum}.mp3`,s=new Audio(o);J=s,s.onended=()=>{e.playingQuestion===t.qNum&&(e.playingQuestion=null,J=null,w())},s.onerror=()=>{e.playingQuestion=null,J=null,e.openTranscripts[t.qNum]=!0,w()};try{await s.play()}catch{e.playingQuestion=null,J=null,e.openTranscripts[t.qNum]=!0,w()}}function we(){var L;const t=F();if(e.loadingExams||!t.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Daily Exam Papers...</b></div>`;const o=ne(),s=ye(),a=t.find(f=>f.day===s)||t[0],d=C(a.day),c=Object.keys(d.answers).length;let m=0,n=0,l=0;for(const f of t){const v=C(f.day);v.status==="completed"&&v.score&&(m++,n+=v.score.totalScore,v.score.passed&&l++)}const r=m>0?Math.round(n/m):null,p=((L=t[0])==null?void 0:L.format)==="full",g=t.length;let y="";d.status==="in_progress"?y=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${a.day}">
      ▶ Resume ${e.level} Paper #${a.day} (Q${d.lastQuestion||1} · ${c}/${a.totalQuestions} · ${W(d.remainingSeconds)} left)
    </button>`:y=`<button class="btn-primary" data-action="open-exam" data-day="${a.day}">
      ▶ Start ${e.level} Paper #${a.day} (${p?"Full 140m · 101 Qs":"30 min · 20 Qs"})
    </button>`;const S=t.map(f=>{const v=C(f.day),x=Object.keys(v.answers).length,P=Math.round(x/f.totalQuestions*100),A=f.day===s,i=f.format==="full";let b=i?'<span class="badge badge-not-started">Full Exam · 140 min (30m + 70m + 40m)</span>':'<span class="badge badge-not-started">Not Started · 30:00</span>',T=i?"<span>101 Qs (Booklet 1: Vocab 35 · Booklet 2: Grammar 22 + Reading 16 · Booklet 3: Listening 28)</span>":"<span>20 Questions (Vocab 7 · Grammar 5 · Reading 4 · Listening 4)</span>",Q=`<button class="btn-primary" data-action="open-exam" data-day="${f.day}">${i?"Start Full Paper":"Start 30m Paper"}</button>`;if(v.status==="in_progress")b=`<span class="badge badge-progress">In Progress · ${x}/${f.totalQuestions} Answered · ${W(v.remainingSeconds)} left</span>`,T=`<span>Paused at Question ${v.lastQuestion||1}${i?` (Booklet ${v.lastBooklet||1})`:""} — Ready to resume anytime</span>`,Q=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${f.day}">Resume (Q${v.lastQuestion||1}) →</button>`;else if(v.status==="completed"&&v.score){const N=v.score;b=N.passed?`<span class="badge badge-pass">PASS 合格 · ${N.totalScore} / 180</span>`:`<span class="badge badge-fail">SCORE · ${N.totalScore} / 180 (Need ${o})</span>`,T=`<span>言語知識 <b>${N.langScore}/60</b> (${N.langRaw}/${N.langTotal}) · 読解 <b>${N.readScore}/60</b> (${N.readRaw}/${N.readTotal}) · 聴解 <b>${N.listenScore}/60</b> (${N.listenRaw}/${N.listenTotal})</span>`,Q=`
          <button class="btn-secondary" data-action="open-exam" data-day="${f.day}">🎯 Review & Tips</button>
          <button class="btn-secondary" data-action="reset-day" data-day="${f.day}" title="Reset and retake this paper">Retake</button>
        `}return`
        <div class="day-card ${A?"is-current":""} ${v.status==="completed"?"is-completed":""}">
          <div class="day-left">
            <div class="day-num-box">
              <span class="d-small">${e.level} #</span>
              <span class="d-big">${f.day}</span>
            </div>
            <div class="day-info">
              <div class="day-date-row">
                <span class="day-date-title">${k(f.labelEn)}</span>
                <span class="day-date-ja">${k(f.labelJa)}</span>
                ${b}
              </div>
              <div class="day-meta-row">
                ${T}
              </div>
              <div class="day-progress-bar">
                <div class="day-progress-fill ${v.status==="completed"?"done":""}" style="width: ${v.status==="completed"?100:P}%"></div>
              </div>
            </div>
          </div>
          <div class="day-actions">
            ${Q}
          </div>
        </div>
      `}).join("");return`
    <div class="hero-banner">
      <div class="hero-top">
        <div>
          <span class="hero-eyebrow">${p?`FINAL WEEK SPRINT · 11 FULL-LENGTH JLPT ${e.level} PAPERS (140 MIN · 101 QS)`:`NEXT UP · 30-MINUTE SCALED JLPT ${e.level} EXAM`}</span>
          <h1 class="hero-title">${k(a.labelEn)}（${k(a.labelJa)}）</h1>
          <p class="hero-desc">
            ${p?"Authentic 3-booklet JLPT N3 exam simulation (<b>30m Vocab + 70m Grammar/Reading + 40m Listening</b>). Do 1 booklet at a time or all 3 together—timer auto-pauses when you leave the tab, and grading unlocks full <b>Exam Strategy Tips & Elimination Reviews</b>.":"20 exam-style questions in 30 minutes. Start and stop whenever you want—timer auto-pauses when you leave the tab. Tap any Japanese word to open it in <b>jpdb.io</b>."}
          </p>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.45rem; align-items:flex-end;">
          ${y}
          <button class="btn-secondary" style="font-size:0.75rem; padding:0.3rem 0.65rem;" data-action="share-level-link">
            🔗 Copy Direct ${e.level==="N3"?"N4 (Friend)":"N3"} Link
          </button>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat-pill">
          <div class="stat-label">${e.level} PAPERS COMPLETED</div>
          <div class="stat-val">${m} / ${g} Papers</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${r!==null?`${r} / 180`:"— / 180"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">PASS RATE (≥${o}/180)</div>
          <div class="stat-val">${m>0?`${l} / ${m} Passed`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">EXAM DAY</div>
          <div class="stat-val">Sun, 6 Dec 2026</div>
        </div>
      </div>
    </div>

    <div class="days-grid">
      ${S}
    </div>

    <div class="exam-day-milestone">
      <div>
        <div style="font-size:0.75rem; font-weight:800; color:#fcd34d; letter-spacing:0.06em;">TARGET EXAM DAY · SUNDAY DEC 6</div>
        <div style="font-size:1.2rem; font-weight:900; font-family:var(--font-serif);">Sunday, 6 December 2026（12月6日・日曜日）</div>
        <div style="font-size:0.84rem; color:#d4d4d8; margin-top:0.15rem;">
          Official JLPT ${e.level} Test Day · Pass Mark: ${o} / 180 Total (Safe Raw Targets: 35/57 LK · 10/16 Reading · 19/28 Listening)
        </div>
      </div>
      <button class="btn-secondary" data-action="switch-tab" data-tab="progress">
        📈 View ${e.level} Score Trend
      </button>
    </div>
  `}function $e(){const t=F();if(!t.length)return"";const o=t.find(i=>i.day===e.currentExamDay)||t[0],s=C(o.day),a=s.status==="completed",d=o.format==="full",c=d?e.activeBooklet||s.lastBooklet||1:null,m=Object.keys(s.answers).length,n=ne();let l=null,r=null;const p=d?{vocab:{title:"第1冊：言語知識（文字・語彙）",meta:"試験時間：30分（全35問 · Q1〜Q35）"},grammar:{title:"第2冊：言語知識（文法）・読解 【文法】",meta:"目標時間：17分以内！（全22問 · Q36〜Q57）"},reading:{title:"第2冊：言語知識（文法）・読解 【読解】",meta:"目標時間：53分（全16問 · Q58〜Q73 · ※まずQ72–73 情報検索から！）"},listening:{title:"第3冊：聴解（リスニング）",meta:"試験時間：40分（全28問 · Q74〜Q101 · M4/M5は3択のみ！）"}}:{vocab:{title:"第1部：言語知識（文字・語彙）",meta:"目安時間：7分（全7問 · Q1〜Q7）"},grammar:{title:"第2部：言語知識（文法）・読解 【文法】",meta:"目安時間：5分（全5問 · Q8〜Q12）"},reading:{title:"第2部：言語知識（文法）・読解 【読解】",meta:"目安時間：10分（全4問 · Q13〜Q16）"},listening:{title:"第3部：聴解（リスニング）",meta:"目安時間：8分（全4問 · Q17〜Q20）"}},g=d?o.questions.filter(i=>i.booklet===c):o.questions;let y="";for(const i of g){if(i.section!==l){l=i.section;const E=p[i.section];y+=`
        <div class="section-divider-banner" id="sec-${i.section}">
          <span>${k(E.title)}</span>
          <span style="font-size:0.78rem; font-weight:600; color:#d4d4d8;">${k(E.meta)}</span>
        </div>
      `}if(i.mondaiId!==r&&(r=i.mondaiId,y+=`
        <div class="mondai-header">
          ${B(i.mondaiTitle)}
        </div>
      `),i.passageText||i.passageTable){const E=i.passageTitle?`<div class="passage-title-bar">${B(i.passageTitle)}</div>`:"",M=i.passageLabel?`<b>${k(i.passageLabel)}</b> `:"",R=(i.passageText||"").split(/\n\n+/).filter(Boolean).map((h,$)=>`<p class="passage-paragraph">${$===0?M:""}${B(h)}</p>`).join("");let D="";if(i.passageTable){const h=i.passageTable.headers.map(I=>`<th>${B(I)}</th>`).join(""),$=i.passageTable.rows.map(I=>`<tr>${I.map(_=>`<td>${B(_)}</td>`).join("")}</tr>`).join("");D=`
          <div class="info-table-wrap">
            <table class="info-table">
              <thead><tr>${h}</tr></thead>
              <tbody>${$}</tbody>
            </table>
          </div>
        `}const u=i.passageNotes?`<div class="passage-notes">${B(i.passageNotes)}</div>`:"";y+=`
        <div class="reading-passage-box style-${i.passageStyle||"essay"}">
          ${E}
          ${R}
          ${D}
          ${u}
        </div>
      `}let b="";if(i.section==="listening"){const E=e.playingQuestion===i.qNum,M=a||!!e.openTranscripts[i.qNum],R=i.audioFile||`./audio/d${o.day}-q${i.qNum}.mp3`,D=(i.dialogue||[]).map(u=>`
          <div class="dialogue-line">
            <span class="speaker-tag">${u.speaker==="M"?"男 (Male)":"女 (Female)"}</span>
            ${B(u.text)}
          </div>
        `).join("");b=`
        <div class="listening-box">
          <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
            🎧 <b>状況：</b>${B(i.listeningIntro)}
          </div>
          <div class="listening-controls">
            <button class="btn-audio ${E?"playing":""}" data-action="play-audio" data-qnum="${i.qNum}">
              ${E?"⏹ 音声を停止 (Stop Audio)":"▶ 会話音声を再生 (Play Dialogue MP3)"}
            </button>
            <audio controls preload="none" src="${k(R)}" style="height:32px; max-width:240px;"></audio>
            <button class="btn-secondary" data-action="toggle-script" data-qnum="${i.qNum}">
              ${M?"スクリプトを隠す (Hide Text)":"📖 スクリプトを見る (Show Dialogue Text)"}
            </button>
          </div>
          ${M?`<div class="dialogue-transcript">
                  ${D}
                </div>`:""}
        </div>
      `}let T="";if(i.type==="star"){const E=s.starSlots[i.qNum]||[null,null,null,null],M=[0,1,2,3].map(D=>{const u=D+1===i.starPosition,h=E[D],$=h!=null?`${h+1}. ${i.options[h]}`:u?"★":`Slot ${D+1}`;return`<span class="star-slot ${u?"is-star":""}" data-action="clear-star-slot" data-qnum="${i.qNum}" data-slot="${D}" title="Tap to clear slot">${k($)}</span>`}).join(""),R=i.options.map((D,u)=>`<button class="btn-secondary" style="padding:0.22rem 0.55rem; font-size:0.78rem;" data-action="add-star-frag" data-qnum="${i.qNum}" data-optidx="${u}">+${u+1}: ${k(D)}</button>`).join(" ");T=`
        <div class="star-builder-box">
          <div style="font-size:0.75rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.3rem;">
            ★ Sentence Scramble Helper (Tap fragments below to test order; slot ${i.starPosition} is ★):
          </div>
          <div class="star-slots-row">
            <span>${B(i.prefix)}</span>
            ${M}
            <span>${B(i.suffix)}</span>
          </div>
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
            ${R}
            <button class="btn-secondary" style="padding:0.22rem 0.5rem; font-size:0.72rem;" data-action="reset-star" data-qnum="${i.qNum}">Clear</button>
          </div>
        </div>
      `}const Q=s.answers[i.qNum],N=i.options.every(E=>E.length<=16)?"compact-grid":"";!a&&i.hideTargetReading&&i.targetWord;const H=i.options.map((E,M)=>{const R=Q===M;let D=R?"selected":"";a&&(M===i.answer?D="graded-correct":R&&M!==i.answer&&(D="graded-wrong"));const u=i.mondaiId==="v-m1"?k(E):B(E,{qNum:i.qNum});return`
          <div class="option-row ${D}">
            <button
              type="button"
              class="option-bubble"
              data-action="select-option"
              data-qnum="${i.qNum}"
              data-optidx="${M}"
              aria-label="Select choice ${M+1}"
            >
              ${M+1}
            </button>
            <div class="option-text">
              ${u}
            </div>
            ${a?M===i.answer?'<span class="badge badge-pass">✓ 正解</span>':R?'<span class="badge badge-fail">✗ 選択</span>':"":`<button type="button" class="option-select-Action" data-action="select-option" data-qnum="${i.qNum}" data-optidx="${M}">
                    ${R?"✓ Chosen":"Select"}
                  </button>`}
          </div>
        `}).join("");let j="";if(a){const E=Q===i.answer,M=i.optionReasons||[],R=i.options.map((D,u)=>{const h=u===i.answer,$=Q===u&&!h,I=h?"elim-correct":$?"elim-user-wrong":"",_=$?' <span class="badge badge-fail" style="margin-left:0.35rem;">✗ Your Pick</span>':h&&Q===u?' <span class="badge badge-pass" style="margin-left:0.35rem;">✓ Your Pick</span>':"",ge=M[u]||(h?"✓ Correct choice.":"✗ Distractor.");return`
            <div class="elimination-item ${I}">
              <div>
                <b>Choice ${u+1}: 「${k(D.replace(/<\/?u>/g,""))}」</b>${_}
              </div>
              <div style="margin-top:0.15rem; color:#27272a;">
                ${k(ge)}
              </div>
            </div>
          `}).join("");j=`
        <div class="explanation-box ${E?"is-correct":"is-wrong"}">
          <div style="font-size:0.92rem; margin-bottom:0.35rem;">
            <b>${E?`✓ Correct (正解：選択肢 ${i.answer+1})`:Q!==void 0?`✗ Incorrect (You picked ${Q+1} · Correct Answer: Choice ${i.answer+1})`:`✗ Unanswered (Correct Answer: Choice ${i.answer+1})`}</b>
          </div>
          <div>${k(i.explanation)}</div>
          ${i.strategyTip?`<div class="strategy-tip-banner">${k(i.strategyTip)}</div>`:""}
          <div class="elimination-list">
            <div class="elimination-title">🔍 Process of Elimination (消去法 — Why 1–${i.options.length} Are Right or Wrong):</div>
            ${R}
          </div>
        </div>
      `}y+=`
      <div class="question-block" id="q-block-${i.qNum}">
        ${b}
        <div class="question-prompt-row">
          <span class="q-number-box">${i.qNum}</span>
          <div class="q-prompt-text">
            ${B(i.prompt)}
          </div>
        </div>
        ${T}
        <div class="options-list ${N}">
          ${H}
        </div>
        ${j}
      </div>
    `}let S="";if(e.showJumpDrawer){const i=(T,Q,N)=>{let H="";for(let j=Q;j<=N;j++){const E=o.questions[j-1];if(!E)continue;const M=s.answers[j];let R=M!==void 0?"answered":"";a&&(R=M===E.answer?"correct":"wrong"),H+=`<button class="q-jump-pill ${R}" data-action="jump-to-q" data-qnum="${j}">${j}</button>`}return`
        <div class="q-jump-section-label">${k(T)}</div>
        <div class="q-jump-grid">${H}</div>
      `};S=`
      <div class="q-jump-drawer">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
          <b style="font-size:0.86rem;">Question Navigator (Tap to Jump · Progress Saved Automatically)</b>
          <button class="btn-secondary" style="padding:0.2rem 0.55rem;" data-action="toggle-jump-drawer">Close ✕</button>
        </div>
        ${d?`
        ${i("第1冊：文字・語彙 (Booklet 1 · Vocab · Q1–Q35 · 30m)",1,35)}
        ${i("第2冊：文法 (Booklet 2 · Grammar · Q36–Q57 · ≤17m)",36,57)}
        ${i("第2冊：読解 (Booklet 2 · Reading · Q58–Q73 · 53m — Do Q72–73 FIRST!)",58,73)}
        ${i("第3冊：聴解 (Booklet 3 · Listening · Q74–Q101 · 40m)",74,101)}
      `:`
        ${i("第1部：文字・語彙 (Vocabulary · Q1–Q7 · ~7m)",1,7)}
        ${i("第2部：文法 (Grammar · Q8–Q12 · ~5m)",8,12)}
        ${i("第2部：読解 (Reading · Q13–Q16 · ~10m)",13,16)}
        ${i("第3部：聴解 (Listening · Q17–Q20 · ~8m)",17,20)}
      `}
      </div>
    `}let L="";if(a&&s.score){const i=s.score,b=i.mondaiStats||{},T=[];d&&(i.readRaw<10&&T.push(`<b>Reading Bottleneck (${i.readRaw}/16 raw — Safe Pass Target: ≥10/16):</b> Reading is the #1 N3 fail point (~3.5–4 scaled pts per question!). Enforce the <b>Minute-17 Hard Stop on Grammar</b> so you always keep 53 minutes for Reading.`),b["r-m7"]&&b["r-m7"].right<b["r-m7"].total&&T.push(`<b>Missed Flyer Points (M7 情報検索: ${b["r-m7"].right}/${b["r-m7"].total}):</b> Jump to M7 <b>FIRST at Minute 17</b> while fresh (~8 easy scaled pts!). Extract the 3–4 constraints first, then always read the <b>※ / ただし</b> footnotes.`),b["v-m1"]&&b["v-m1"].right<b["v-m1"].total-1&&T.push(`<b>Kanji Reading 2×2 Grids (M1: ${b["v-m1"].right}/${b["v-m1"].total}):</b> 5/8 questions are exact <b>2×2 grids</b> (Left Kanji × Right Kanji). Solve the ONE kanji you know from speaking to kill 2 options instantly, and watch long vs. short vowels (う/い).`),b["g-m2"]&&b["g-m2"].right<b["g-m2"].total-1&&T.push(`<b>★ Sentence Scramble (M2: ${b["g-m2"].right}/${b["g-m2"].total}):</b> Lock Slot 4 (Right Boundary) & Slot 1 (Left Boundary) first, then fuse any 2-tile fixed frame. Remember ★ sits in Slot 3 ~92% of the time on real N3.`),b["l-問題1"]&&b["l-問題1"].right<b["l-問題1"].total-1&&T.push(`<b>Listening M1 Reversals (${b["l-問題1"].right}/${b["l-問題1"].total}):</b> The 1st action chronologically proposed in the dialogue is <b>wrong 85% of the time</b>. Lock onto <b>まず / 〜てから / その前に</b> — don't blindly pick the last thing mentioned at the end!`),b["l-問題5"]&&b["l-問題5"].right<b["l-問題5"].total-2&&T.push(`<b>Listening M5 Quick Response (${b["l-問題5"].right}/${b["l-問題5"].total}):</b> Immediately cross out any reply awkwardly repeating a content word from the prompt (<b>86% wrong</b>), rest your finger over Column 4 (3 options only!), and trust your spoken ear.`),T.length===0&&T.push("<b>Strong Paper!</b> You cleared the core accuracy targets across sections. Review any red-flagged questions below using each question's <b>🎯 Strategy Tip</b> and <b>Process of Elimination</b>."));const Q=d?`
        <div class="coaching-summary-box">
          <h3>🎯 Post-Exam Strategy & Gaming Review (Based on Your Mistakes)</h3>
          <ul>
            ${T.map(N=>`<li>${N}</li>`).join("")}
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
      `:"";L=`
      <div class="score-report-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <span class="badge ${i.passed?"badge-pass":"badge-fail"}" style="font-size:0.82rem; padding:0.22rem 0.65rem;">
              ${i.passed?`合格圏 (PASSED · ≥${n}/180)`:`不合格圏 (BELOW ${n}/180 PASS THRESHOLD)`}
            </span>
            <h2 style="margin:0.35rem 0 0; font-family:var(--font-serif); font-size:1.5rem;">
              JLPT ${e.level} 総合得点：${i.totalScore} / 180 点
            </h2>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button class="btn-secondary" data-action="switch-tab" data-tab="progress">📈 View Score Graph</button>
            <button class="btn-secondary" data-action="reset-day" data-day="${o.day}">Retake Paper</button>
          </div>
        </div>
        <div class="score-sections-grid">
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">言語知識（文字・語彙・文法）</div>
            <div style="font-size:1.25rem; font-weight:900;">${i.langScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${i.langScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${i.langRaw}/${i.langTotal}${d?" (Safe ≥35)":""} · ${i.langScore>=19?"✓ ≥19":"✗ <19"}
            </div>
          </div>
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">読解（Reading Comprehension）</div>
            <div style="font-size:1.25rem; font-weight:900;">${i.readScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${i.readScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${i.readRaw}/${i.readTotal}${d?" (Safe ≥10)":""} · ${i.readScore>=19?"✓ ≥19":"✗ <19"}
            </div>
          </div>
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">聴解（Listening）</div>
            <div style="font-size:1.25rem; font-weight:900;">${i.listenScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${i.listenScore>=19?"var(--pass)":"var(--fail)"};">
              Raw: ${i.listenRaw}/${i.listenTotal}${d?" (Safe ≥19)":""} · ${i.listenScore>=19?"✓ ≥19":"✗ <19"}
            </div>
          </div>
        </div>
        ${Q}
      </div>
    `}const f=be(o,s),v=f.timePct>f.qPct+6,x=f.ticks.map(i=>`<div class="pacing-tick" style="left:${i}%;"></div>`).join(""),P=f.zones.map(i=>`<div class="pacing-zone-item" style="width:${i.w}%;">${i.text}</div>`).join("");let A="";return d&&o.booklets&&(A=`<div class="booklet-switcher-row">${o.booklets.map(T=>{let Q=0;const N=T.endQ-T.startQ+1;for(let j=T.startQ;j<=T.endQ;j++)s.answers[j]!==void 0&&Q++;const H=T.id===1?"1. Vocab 30m":T.id===2?"2. Gram+Read 70m":"3. Listen 40m";return`<button type="button" class="booklet-tab-btn ${c===T.id?"active":""}" data-action="switch-booklet" data-booklet="${T.id}">${H} (${Q}/${N})</button>`}).join("")}${c===2?'<button type="button" class="booklet-tab-btn m7-jump-btn" data-action="jump-to-q" data-qnum="72">⚡ Jump to M7 Flyer (Q72–73)</button>':""}</div>`),`
    <div class="exam-sticky-bar">
      <div class="exam-sticky-top-row">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-secondary" data-action="pause-and-exit" title="Save progress and return to Daily List">
            ← Save & Exit
          </button>
          <span style="font-weight:800; font-size:0.88rem;">${e.level} #${o.day} (${k(o.labelJa)})</span>
          ${a?"":`<span id="live-pace-target-text" style="font-size:0.72rem; font-weight:700; color:var(--accent); background:var(--accent-bg); padding:0.12rem 0.45rem; border-radius:4px;">${k(f.targetText)}</span>`}
        </div>

        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          ${a?'<span class="badge badge-pass">Graded · Review & Tips</span>':`
            <div id="live-timer-box" class="timer-box ${e.timerPaused?"paused":""} ${f.remSec<300?"urgent":""}" title="Timer automatically pauses when you switch tabs or close the browser">
              <span>⏱</span>
              <span id="live-timer-val">${W(f.remSec)}</span>
            </div>
          `}
          <button class="btn-secondary" data-action="toggle-jump-drawer">
            📋 ${m}/${o.totalQuestions} Qs
          </button>
          ${a?"":`<button class="btn-primary" style="padding:0.45rem 0.85rem; font-size:0.82rem;" data-action="grade-exam">
                  ✓ Finish & Grade
                </button>`}
        </div>
      </div>

      ${A}

      ${a?"":`
        <div class="dual-pacing-wrap">
          <div class="pacing-row">
            <div class="pacing-label">✓ Questions<br/><b>${f.answeredLabel} Done</b></div>
            <div class="pacing-track" title="Your Question Progress aligned with section time weights">
              ${x}
              <div class="pacing-fill-questions" style="width:${f.qPct}%;"></div>
            </div>
          </div>

          <div class="pacing-row">
            <div class="pacing-label">⏱ Time Pace<br/><b id="live-time-bar-label">⏱ ${Math.floor(f.elapsed/60)}m / ${f.totalMins}m</b></div>
            <div class="pacing-track" title="Time Pacing with Section Deadlines">
              ${x}
              <div id="live-time-bar-fill" class="pacing-fill-time ${v?"behind":""}" style="width:${f.timePct.toFixed(1)}%;"></div>
            </div>
          </div>

          <div class="pacing-zones-legend">
            ${P}
          </div>
        </div>
      `}
    </div>

    ${S}
    ${L}

    <div class="exam-booklet">
      <div class="booklet-cover-banner">
        <div class="b-series">${d?`2026年12月6日対策 · 本試験フル実戦模試（第${o.day}回 / 全${t.length}回 · 140分・全101問）`:`2026年12月6日対策 · 30分短縮実戦模試（第${o.day}回 / 全${t.length}回 · 全20問）`}</div>
        <div class="b-level">日本語能力試験 ${e.level}（${k(o.labelJa)}）</div>
        <div class="b-meta">
          💡 <b>Tap any Japanese word</b> to open it in <b>jpdb.io</b>. Tap the numbered circle <b>(1–4)</b> to choose your answer. ${d&&c===2?"<b>⚡ Booklet 2 Plan:</b> Stop Grammar at 17m → Jump to M7 Flyer (Q72–73) first!":""}
        </div>
      </div>

      ${y}

      ${d&&c<3?`
        <div style="margin-top:1.5rem; padding-top:1rem; border-top:2px dashed #27272a; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem;">
          <b>Finished Booklet ${c}?</b>
          <button class="btn-primary" data-action="switch-booklet" data-booklet="${c+1}">
            Next: Open Booklet ${c+1} →
          </button>
        </div>
      `:""}

      ${a?"":`
        <div style="margin-top:1.5rem; padding-top:1.25rem; border-top:2px solid #18181b; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <b>Total Answered: ${m} / ${o.totalQuestions} questions</b>
            <div style="font-size:0.8rem; color:var(--ink-muted);">
              Not finished yet? Tap "Save & Pause for Later" to stop now and resume your remaining booklets later today.
            </div>
          </div>
          <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
            <button class="btn-secondary" data-action="pause-and-exit">⏸ Save & Pause for Later</button>
            <button class="btn-primary" data-action="grade-exam">✓ Complete & Grade Paper #${o.day}</button>
          </div>
        </div>
      `}
    </div>
  `}function Se(){const t=F();if(e.loadingExams||!t.length)return`<div class="hero-banner"><b>Loading ${e.level} Score Progress...</b></div>`;const o=ne(),s=t.map(u=>({exam:u,state:C(u.day)})).filter(u=>u.state.status==="completed"&&u.state.score),a=s.length,d=a>0?s[a-1].state.score.totalScore:null,c=a>0?Math.max(...s.map(u=>u.state.score.totalScore)):null,m=a>0?Math.round(s.reduce((u,h)=>u+h.state.score.totalScore,0)/a):null,n=Math.max(2,t.length),l=760,r=260,p=44,g=24,y=22,S=38,L=l-p-g,f=r-y-S,v=u=>p+(u-1)/(n-1)*L,x=(u,h=180)=>y+f-u/h*f,A=[0,60,o,120,180].map(u=>{const h=x(u,180),$=u===o;return`
        <line x1="${p}" y1="${h}" x2="${l-g}" y2="${h}"
          stroke="${$?"#15803d":"#d6d3c9"}"
          stroke-width="${$?"2":"1"}"
          stroke-dasharray="${$?"6,4":"none"}" />
        <text x="${p-8}" y="${h+4}" text-anchor="end" font-size="11" font-weight="${$?"800":"600"}" fill="${$?"#15803d":"#52525b"}">${u}</text>
      `}).join(""),b=(t.length<=12?t.map(u=>u.day):[1,5,10,15,20,25,30,t.length]).map(u=>{const h=v(u),$=t[u-1];if(!$)return"";const I=t.length<=12?`#${u} (${$.tag||""})`:`D${u} (${$.labelJa.replace(/（.*）/,"")})`;return`
        <line x1="${h}" y1="${y}" x2="${h}" y2="${y+f}" stroke="#ece9df" stroke-width="1" />
        <text x="${h}" y="${r-12}" text-anchor="middle" font-size="10" font-weight="700" fill="#52525b">${k(I)}</text>
      `}).join(""),T=s.map(u=>`${v(u.exam.day)},${x(u.state.score.totalScore,180)}`).join(" "),Q=s.map(u=>{const h=v(u.exam.day),$=x(u.state.score.totalScore,180),I=u.state.score.passed;return`
        <circle cx="${h}" cy="${$}" r="5.5" fill="${I?"#15803d":"#b45309"}" stroke="#ffffff" stroke-width="2" />
        <text x="${h}" y="${$-9}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#18181b">${u.state.score.totalScore}</text>
      `}).join(""),H=[0,19,30,45,60].map(u=>{const h=x(u,60),$=u===19;return`
        <line x1="${p}" y1="${h}" x2="${l-g}" y2="${h}"
          stroke="${$?"#b91c1c":"#d6d3c9"}"
          stroke-width="${$?"1.8":"1"}"
          stroke-dasharray="${$?"5,4":"none"}" />
        <text x="${p-8}" y="${h+4}" text-anchor="end" font-size="11" font-weight="${$?"800":"600"}" fill="${$?"#b91c1c":"#52525b"}">${u}</text>
      `}).join(""),j=s.map(u=>`${v(u.exam.day)},${x(u.state.score.langScore,60)}`).join(" "),E=s.map(u=>`${v(u.exam.day)},${x(u.state.score.readScore,60)}`).join(" "),M=s.map(u=>`${v(u.exam.day)},${x(u.state.score.listenScore,60)}`).join(" "),R=s.map(u=>{const h=v(u.exam.day);return`
        <circle cx="${h}" cy="${x(u.state.score.langScore,60)}" r="4" fill="#1d4ed8" />
        <circle cx="${h}" cy="${x(u.state.score.readScore,60)}" r="4" fill="#b45309" />
        <circle cx="${h}" cy="${x(u.state.score.listenScore,60)}" r="4" fill="#15803d" />
      `}).join(""),D=s.length===0?`<tr><td colspan="7" style="text-align:center; padding:1.25rem; color:var(--ink-muted);">No completed ${e.level} daily exams yet. Complete Day 1 to see your score plotted here!</td></tr>`:s.slice().reverse().map(({exam:u,state:h})=>{const $=h.score,I=u.durationSeconds||1800,_=W(I-Math.min(I,h.remainingSeconds||0));return`
              <tr>
                <td><b>${e.level} #${u.day}</b> (${k(u.labelJa)})</td>
                <td><b>${$.totalScore} / 180</b></td>
                <td>${$.langScore} / 60</td>
                <td>${$.readScore} / 60</td>
                <td>${$.listenScore} / 60</td>
                <td>${_}</td>
                <td>
                  <span class="badge ${$.passed?"badge-pass":"badge-fail"}">${$.passed?"PASS":"FAIL"}</span>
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
          <div class="stat-val">${a} / ${t.length}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">LATEST SCORE</div>
          <div class="stat-val">${d!==null?`${d} / 180`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">BEST SCORE</div>
          <div class="stat-val">${c!==null?`${c} / 180`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${m!==null?`${m} / 180`:"—"}</div>
        </div>
      </div>
    </div>

    <div class="chart-card">
      <h2 class="chart-title">JLPT ${e.level} Total Scaled Score Over Time (0 – 180 Points)</h2>
      <p class="chart-sub">Green dashed line = <b>${o} / 180 Official JLPT ${e.level} Overall Pass Threshold (合格ライン)</b></p>
      <div class="svg-chart-wrap">
        <svg viewBox="0 0 ${l} ${r}" width="100%" style="min-width:520px; display:block;">
          ${A}
          ${b}
          ${s.length>=2?`<polyline fill="none" stroke="#18181b" stroke-width="3" points="${T}" />`:""}
          ${Q}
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
        <svg viewBox="0 0 ${l} ${r}" width="100%" style="min-width:520px; display:block;">
          ${H}
          ${b}
          ${s.length>=2?`
            <polyline fill="none" stroke="#1d4ed8" stroke-width="2.2" points="${j}" />
            <polyline fill="none" stroke="#b45309" stroke-width="2.2" points="${E}" />
            <polyline fill="none" stroke="#15803d" stroke-width="2.2" points="${M}" />
          `:""}
          ${R}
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
            ${D}
          </tbody>
        </table>
      </div>
    </div>
  `}function xe(){const t=me();if(e.loadingDeck||!t.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Unlimited Exam Word Deck...</b></div>`;let o=0,s=0,a=0,d=0;for(const l of t){if(e.deckHideKatakana&&ee(l.w))continue;!/[\u4e00-\u9faf]/.test(l.w)&&!ee(l.w)&&d++;const r=V(l);r==="mastered"?o++:r==="struggling"||Y(l)?s++:r==="reviewing"&&a++}const c=e.deckQueue,m=c.length>0?c[e.deckCursor%c.length]:null;let n="";if(!m)n=`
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
    `;else if(e.deckViewMode==="table"){const l=c.map(r=>{const p=V(r),g=p==="struggling"||Y(r),y=/[\u4e00-\u9faf]/.test(r.w);return`
          <tr class="${p==="mastered"?"row-mastered":g?"row-struggling":p==="reviewing"?"row-reviewing":""}" id="tbl-row-${r.id}">
            <td class="cell-word">
              <div class="td-word-stack">
                <span class="td-word-kanji">
                  <a class="jp-word" href="${te(r.w)}" target="_blank" rel="noopener noreferrer">${k(r.w)}</a>
                </span>
                ${y&&r.r&&r.r!==r.w?`<span class="td-word-faint-hira" data-action="reveal-masked-cell" title="Tap to darken reading">${k(r.r)}</span>`:""}
              </div>
            </td>
            <td class="cell-rate">
              <div class="mini-rate-group">
                <button type="button" class="mini-rate-btn ${g?"active":""}" data-action="rate-table-row" data-cid="${r.id}" data-word="${k(r.w)}" data-status="struggling" title="Red · Weak">🔴</button>
                <button type="button" class="mini-rate-btn ${p==="reviewing"?"active":""}" data-action="rate-table-row" data-cid="${r.id}" data-word="${k(r.w)}" data-status="reviewing" title="Amber · Good">🟡</button>
                <button type="button" class="mini-rate-btn ${p==="mastered"?"active":""}" data-action="rate-table-row" data-cid="${r.id}" data-word="${k(r.w)}" data-status="mastered" title="Green · Mastered">🟢</button>
              </div>
            </td>
            <td class="cell-kparts td-kparts-cell">${k(r.km||"かな語 (Kana)")}</td>
            <td class="cell-meaning td-meaning-cell">${k(r.m)}</td>
          </tr>
        `}).join("");n=`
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
            ${l}
          </tbody>
        </table>
      </div>
    `}else{const l=V(m),r=Y(m),p=m.day?`${e.level} · Day ${m.day} Paper (Q${m.qNum})`:`JLPT ${e.level} Core Exam Bank`;let g='<span class="badge badge-not-started">New Card</span>';l==="mastered"?g='<span class="badge badge-pass">🟢 Mastered</span>':l==="struggling"||r?g=`<span class="badge badge-fail">🔴 ${r?"Missed in Paper":"Struggling / Again"}</span>`:l==="reviewing"&&(g='<span class="badge badge-progress">🟡 Reviewing</span>');const y=te(m.w);n=`
      <div class="anki-card" data-action="flip-anki-card" title="Tap anywhere on card to flip">
        <div>
          <div class="anki-card-top">
            <span style="font-size:0.72rem; font-weight:800; color:var(--ink-muted);">
              ${e.deckCursor%c.length+1}/${c.length} · ${k(p)} · 🟢${o} 🔥${s}
            </span>
            <div style="display:flex; gap:0.35rem; align-items:center;">
              ${g}
            </div>
          </div>

          <div class="anki-word-front">${k(m.w)}</div>

          ${m.ja?`<div class="anki-sentence-front">
                  ${B(m.ja)}
                </div>`:""}
        </div>

        ${e.deckFlipped?`
          <div class="anki-back-reveal">
            <div class="anki-reading-back">【 ${k(m.r)} 】</div>
            <div class="anki-meaning-back">${k(m.m)}</div>
            ${m.km?`<div class="anki-kanji-parts-back">漢字: ${k(m.km)}</div>`:""}
            ${m.en?`<div class="anki-note-back"><b>Context:</b> ${k(m.en)}</div>`:""}
            ${m.note?`<div class="anki-note-back"><b>💡 Note:</b> ${k(m.note)}</div>`:""}
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-top:0.15rem;">
              <a class="btn-jpdb" style="padding:0.32rem 0.7rem; font-size:0.78rem;" href="${y}" target="_blank" rel="noopener noreferrer">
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
  `}function Te(){if(!e.showBackupModal)return"";const t=btoa(unescape(encodeURIComponent(JSON.stringify(e.store))));return`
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
        <textarea id="backup-code-box" rows="3" style="width:100%; font-family:monospace; font-size:0.76rem; padding:0.45rem; border-radius:4px;">${k(t)}</textarea>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-jpdb" data-action="copy-backup">📋 Copy Backup Code</button>
          <button class="btn-jpdb secondary" data-action="restore-backup">📥 Restore from Code in Box</button>
        </div>
      </div>
    </div>
  `}function w(){const t=document.getElementById("app");if(!t)return;let o="";e.activeTab==="exam"&&e.currentExamDay?o=$e():e.activeTab==="deck"?o=xe():e.activeTab==="progress"?o=Se():o=we(),t.innerHTML=`
    <header class="app-header">
      <div class="header-inner">
        <div class="brand-group">
          <div class="level-switcher" role="group" aria-label="Select JLPT Level">
            <button type="button" class="level-btn ${e.level==="N3"?"active":""}" data-action="switch-level" data-level="N3">N3</button>
            <button type="button" class="level-btn ${e.level==="N4"?"active":""}" data-action="switch-level" data-level="N4">N4</button>
          </div>
          <div style="cursor:pointer;" data-action="switch-tab" data-tab="daily">
            <div class="brand-title">JLPT ${e.level} · ${e.level==="N3"?"Full-Length Exam (140m)":"30-Min Daily Exam"}</div>
            <div class="brand-sub">Target: Sun 6 Dec 2026 · Tap any word for jpdb.io</div>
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
      ${o}
    </main>

    ${Te()}
  `}document.addEventListener("click",t=>{var d,c,m;if(t.target.closest(".jp-word, a.btn-jpdb")){t.stopPropagation();return}const s=t.target.closest("[data-action]");if(!s)return;const a=s.getAttribute("data-action");if(a==="switch-level"){const n=(s.getAttribute("data-level")||"N3").toUpperCase();if(n===e.level)return;K(),G(),e.level=n;try{localStorage.setItem(se,n);const l=new URL(window.location.href);l.searchParams.set("level",n.toLowerCase()),window.history.replaceState({},"",l.toString())}catch{}e.store=ue(n),e.currentExamDay=null,e.deckQueue=[],e.activeTab==="exam"&&(e.activeTab="daily"),pe(n),e.activeTab==="deck"&&oe(n);return}if(a==="share-level-link"){const n=e.level==="N3"?"n4":"n3",l=`${window.location.origin}${window.location.pathname}?level=${n}`;(d=navigator.clipboard)==null||d.writeText(l),alert(`Copied direct ${n.toUpperCase()} link to clipboard:
${l}

Send this to your friend—it will open directly on the ${n.toUpperCase()} exam papers with his own independent progress!`);return}if(a==="switch-tab"){const n=s.getAttribute("data-tab");K(),G(),e.activeWordPopup=null,e.activeTab=n,n==="deck"&&oe(e.level),window.scrollTo({top:0,behavior:"smooth"}),w();return}if(a==="toggle-deck-view-mode"){const n=(c=e.deckQueue[e.deckCursor%Math.max(1,e.deckQueue.length)])==null?void 0:c.w;if(e.deckViewMode=e.deckViewMode==="card"?"table":"card",O(!1),n&&e.deckQueue.length){const l=e.deckQueue.findIndex(r=>r.w===n);l!==-1&&(e.deckCursor=l)}w();return}if(a==="toggle-hide-katakana"){e.deckHideKatakana=!e.deckHideKatakana,O(!1),w();return}if(a==="toggle-mask-reading"){e.tableMaskReading=!e.tableMaskReading,w();return}if(a==="toggle-mask-meaning"){e.tableMaskMeaning=!e.tableMaskMeaning,w();return}if(a==="reveal-masked-cell"){s.classList.toggle("revealed");return}if(a==="rate-table-row"){const n=s.getAttribute("data-cid"),l=s.getAttribute("data-word"),r=s.getAttribute("data-status");if(n&&r){const p={id:n,w:l||n},y=V(p)===r?"new":r;U(p,y);const S=document.getElementById(`tbl-row-${n}`);S&&(S.classList.remove("row-struggling","row-reviewing","row-mastered"),y==="struggling"?S.classList.add("row-struggling"):y==="reviewing"?S.classList.add("row-reviewing"):y==="mastered"&&S.classList.add("row-mastered"),S.querySelectorAll(".mini-rate-btn").forEach(L=>{L.classList.toggle("active",L.getAttribute("data-status")===y)}))}return}if(a==="flip-anki-card"){if(!e.deckFlipped)e.deckFlipped=!0;else{const n=e.deckQueue;n.length>0&&(e.deckCursor=(e.deckCursor+1)%n.length,e.deckSessionReviewed++),e.deckFlipped=!1}w();return}if(a==="rate-anki-card"){const n=s.getAttribute("data-rating"),l=e.deckQueue;if(!l.length)return;const r=e.deckCursor%l.length,p=l[r];if(e.deckSessionReviewed++,n==="again"){U(p,"struggling"),l.splice(r,1);const g=Math.min(l.length,r+5);l.splice(g,0,p),l.length>0&&(e.deckCursor=r%l.length)}else n==="good"?(U(p,"reviewing"),e.deckCursor=(r+1)%l.length):n==="easy"&&(U(p,"mastered"),e.deckHideMastered&&e.deckFilter!=="weak"?(l.splice(r,1),l.length>0&&(e.deckCursor=r%l.length)):e.deckCursor=(r+1)%l.length);e.deckFlipped=!1,w();return}if(a==="set-deck-filter"){e.deckFilter=s.getAttribute("data-filter")||"all",O(!1),w();return}if(a==="toggle-hide-mastered"){e.deckHideMastered=!e.deckHideMastered,O(!1),w();return}if(a==="shuffle-deck"){O(!0),w();return}if(a==="prev-anki-card"){const n=e.deckQueue;if(!n.length)return;e.deckCursor=(e.deckCursor-1+n.length)%n.length,e.deckFlipped=!1,w();return}if(a==="next-anki-card"){const n=e.deckQueue;if(!n.length)return;e.deckCursor=(e.deckCursor+1)%n.length,e.deckFlipped=!1,w();return}if(a==="open-exam"){const n=Number(s.getAttribute("data-day"));e.currentExamDay=n,e.activeTab="exam",e.showJumpDrawer=!1,e.activeWordPopup=null;const l=C(n);e.activeBooklet=l.lastBooklet||1,ce(n),w(),l.status==="in_progress"&&l.lastQuestion>1?setTimeout(()=>{const r=document.getElementById(`q-block-${l.lastQuestion}`);r&&r.scrollIntoView({behavior:"smooth",block:"center"})},60):window.scrollTo({top:0,behavior:"smooth"});return}if(a==="switch-booklet"){const n=Number(s.getAttribute("data-booklet"))||1;if(G(),e.activeBooklet=n,e.currentExamDay){const l=C(e.currentExamDay);l.lastBooklet=n,q()}window.scrollTo({top:0,behavior:"smooth"}),w();return}if(a==="pause-and-exit"){K(),G(),e.activeWordPopup=null,e.activeTab="daily",window.scrollTo({top:0,behavior:"smooth"}),w();return}if(a==="toggle-jump-drawer"){e.showJumpDrawer=!e.showJumpDrawer,w();return}if(a==="jump-to-q"){const n=Number(s.getAttribute("data-qnum"));if(e.showJumpDrawer=!1,e.currentExamDay){const l=ae(e.currentExamDay),r=l==null?void 0:l.questions.find(p=>p.qNum===n);if((l==null?void 0:l.format)==="full"&&(r!=null&&r.booklet)){e.activeBooklet=r.booklet;const p=C(e.currentExamDay);p.lastBooklet=r.booklet,q()}}w(),setTimeout(()=>{const l=document.getElementById(`q-block-${n}`);l&&l.scrollIntoView({behavior:"smooth",block:"center"})},30);return}if(a==="select-option"){const n=Number(s.getAttribute("data-qnum")),l=Number(s.getAttribute("data-optidx"));if(!e.currentExamDay)return;const r=C(e.currentExamDay);if(r.status==="completed")return;r.answers[n]===l?delete r.answers[n]:r.answers[n]=l,r.lastQuestion=n,r.status="in_progress",e.activeWordPopup=null,q(),w();return}if(a==="add-star-frag"){const n=Number(s.getAttribute("data-qnum")),l=Number(s.getAttribute("data-optidx")),r=C(e.currentExamDay);if(r.status==="completed")return;const p=r.starSlots[n]?[...r.starSlots[n]]:[null,null,null,null],g=p.findIndex(y=>y==null);if(g!==-1&&!p.includes(l)){p[g]=l,r.starSlots[n]=p;const S=F().find(f=>f.day===e.currentExamDay),L=S==null?void 0:S.questions.find(f=>f.qNum===n);L&&p[L.starPosition-1]!==null&&(r.answers[n]=p[L.starPosition-1]),r.lastQuestion=n,q(),w()}return}if(a==="clear-star-slot"){const n=Number(s.getAttribute("data-qnum")),l=Number(s.getAttribute("data-slot")),r=C(e.currentExamDay);if(r.status==="completed"||!r.starSlots[n])return;r.starSlots[n][l]=null,q(),w();return}if(a==="reset-star"){const n=Number(s.getAttribute("data-qnum")),l=C(e.currentExamDay);if(l.status==="completed")return;delete l.starSlots[n],q(),w();return}if(a==="play-audio"){const n=Number(s.getAttribute("data-qnum")),r=F().find(g=>g.day===e.currentExamDay),p=r==null?void 0:r.questions.find(g=>g.qNum===n);p&&ke(p);return}if(a==="toggle-script"){const n=Number(s.getAttribute("data-qnum"));e.openTranscripts[n]=!e.openTranscripts[n],w();return}if(a==="grade-exam"){if(!e.currentExamDay)return;const l=F().find(g=>g.day===e.currentExamDay),r=C(l.day),p=Object.keys(r.answers).length;if(p<l.totalQuestions&&!window.confirm(`You have answered ${p} of ${l.totalQuestions} questions.

If you just want to take a break and continue later today, tap Cancel and use "Save & Exit".

Grade ${e.level} Day ${l.day} paper now?`))return;K(),G(),r.status="completed",r.score=ve(l,r.answers),r.completedAt=new Date().toISOString(),q(),window.scrollTo({top:0,behavior:"smooth"}),w();return}if(a==="reset-day"){const n=Number(s.getAttribute("data-day"));if(!window.confirm(`Reset all answers and timer for ${e.level} Day ${n}?`))return;delete e.store.days[n],q(),e.activeTab==="exam"&&e.currentExamDay===n&&ce(n),w();return}if(a==="toggle-backup-modal"){e.showBackupModal=!e.showBackupModal,w();return}if(a==="copy-backup"){const n=document.getElementById("backup-code-box");n&&(n.select(),(m=navigator.clipboard)==null||m.writeText(n.value),alert("Backup code copied to clipboard!"));return}if(a==="restore-backup"){const n=document.getElementById("backup-code-box");if(!n||!n.value.trim())return;try{const l=JSON.parse(decodeURIComponent(escape(atob(n.value.trim()))));l&&l.days&&(e.store=l,q(),e.showBackupModal=!1,w(),alert("Progress restored successfully!"))}catch{alert("Invalid backup code.")}}});document.addEventListener("keydown",t=>{var o,s,a,d,c,m;e.activeTab!=="deck"||e.showBackupModal||t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA")||(t.code==="Space"?(t.preventDefault(),(o=document.querySelector('[data-action="flip-anki-card"]'))==null||o.click()):t.key==="1"?(s=document.querySelector('[data-rating="again"]'))==null||s.click():t.key==="2"?(a=document.querySelector('[data-rating="good"]'))==null||a.click():t.key==="3"?(d=document.querySelector('[data-rating="easy"]'))==null||d.click():t.key==="ArrowRight"?(c=document.querySelector('[data-action="next-anki-card"]'))==null||c.click():t.key==="ArrowLeft"&&((m=document.querySelector('[data-action="prev-anki-card"]'))==null||m.click()))});pe(e.level);
