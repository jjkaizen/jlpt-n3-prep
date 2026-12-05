(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const u of r.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&i(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=n(o);fetch(o.href,r)}})();const Ne="jlpt_selected_level",$e={N3:"jlpt_n3_daily_state_v1",N4:"jlpt_n4_daily_state_v1"};function Xe(){try{const s=(new URLSearchParams(window.location.search).get("level")||"").toUpperCase();if(s==="N3"||s==="N4")return localStorage.setItem(Ne,s),s;const n=(localStorage.getItem(Ne)||"").toUpperCase();if(n==="N3"||n==="N4")return n}catch{}return"N3"}const Se="v31";if("serviceWorker"in navigator){let a=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{a||(a=!0,window.location.reload())}),window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(s=>s.update().catch(()=>{})).catch(()=>{})})}function Oe(a){try{const s=$e[a]||$e.N3,n=localStorage.getItem(s);if(n){const i=JSON.parse(n);if(i&&typeof i=="object"&&i.days)return a==="N3"&&!i.n3FullLengthDec1&&(i.days={},i.n3FullLengthDec1=!0,localStorage.setItem(s,JSON.stringify(i))),i}}catch(s){console.warn("Failed to parse saved state:",s)}return a==="N3"?{days:{},n3FullLengthDec1:!0}:{days:{}}}const Le=Xe(),e={level:Le,examsByLevel:{},decksByLevel:{},loadingExams:!0,loadingDeck:!1,store:Oe(Le),activeTab:"daily",currentExamDay:null,activeBooklet:1,timerPaused:!1,timerInterval:null,showJumpDrawer:!1,openTranscripts:{},playingQuestion:null,activeWordPopup:null,showBackupModal:!1,deckFilter:"all",deckHideMastered:!1,deckHideKatakana:!0,deckViewMode:"card",tableMaskReading:!1,tableMaskMeaning:!1,deckQueue:[],deckCursor:0,deckFlipped:!1,deckSessionReviewed:0,qDeckFilter:"all",qDeckQueue:[],qDeckCursor:0,qDeckSelected:null,qDeckRevealed:!1,qDeckTimedOut:!1,qDeckRemaining:45,qDeckTotalSec:45,qDeckTimerInterval:null,qDeckStarSlots:[null,null,null,null],qDeckShowScript:!1,qDeckShowPivot:!1,qDeckEliminated:{},activeStepHighlight:null,qDeckSessionRight:0,qDeckSessionTotal:0};function ae(){return e.examsByLevel[e.level]||[]}function We(){return e.decksByLevel[e.level]||[]}function Qe(){return e.level==="N4"?90:95}async function ze(a){if(e.examsByLevel[a]){e.loadingExams=!1;return}e.loadingExams=!0,y();try{const s=a==="N4"?`./data/exams-n4.json?v=${Se}`:`./data/exams-n3.json?v=${Se}`,i=await(await fetch(s,{cache:"no-cache"})).json();e.examsByLevel[a]=i}catch(s){console.error("Failed to load exams for",a,s),e.examsByLevel[a]=[]}e.loadingExams=!1,e.activeTab==="qdeck"&&fe(!0),y()}async function Ie(a){if(e.decksByLevel[a]){e.deckQueue.length||de(!1);return}e.loadingDeck=!0,y();try{const s=a==="N4"?`./data/deck-n4.json?v=${Se}`:`./data/deck-n3.json?v=${Se}`,i=await(await fetch(s,{cache:"no-cache"})).json();e.decksByLevel[a]=i}catch(s){console.error("Failed to load deck for",a,s),e.decksByLevel[a]=[]}e.loadingDeck=!1,de(!1),y()}function he(a){var s,n,i;if(e.store.deck||(e.store.deck={}),a&&typeof a=="object"){const o=String(a.w||"").trim();return((s=e.store.deck[o])==null?void 0:s.status)||((n=e.store.deck[a.id])==null?void 0:n.status)||"new"}return((i=e.store.deck[a])==null?void 0:i.status)||"new"}function ke(a,s){e.store.deck||(e.store.deck={});const n=a&&typeof a=="object"?String(a.w||"").trim():String(a||"").trim(),i=e.store.deck[n]||{reps:0};e.store.deck[n]={status:s,reps:(i.reps||0)+1},a&&typeof a=="object"&&a.id&&(e.store.deck[a.id]=e.store.deck[n]),G()}function ye(a){var r,u;if(!a.day||!a.qNum)return!1;const s=(r=e.store.days)==null?void 0:r[a.day];if(!s||s.status!=="completed")return!1;const i=ae().find(b=>b.day===a.day),o=i==null?void 0:i.questions.find(b=>b.qNum===a.qNum);return o?((u=s.answers)==null?void 0:u[a.qNum])!==o.answer:!1}function qe(a){return/[\u30a0-\u30ff]/.test(String(a||""))}function de(a=!1){const s=We();if(!s.length){e.deckQueue=[],e.deckCursor=0,e.deckFlipped=!1;return}const n=new Set;let i=s.filter(o=>{const r=String(o.w||"").replace(/^[〜～\s]+/,"").trim();if(!r||e.deckHideKatakana&&qe(r)||n.has(r))return!1;n.add(r);const u=he(o),b=/[\u4e00-\u9faf]/.test(r);return e.deckHideMastered&&u==="mastered"&&e.deckFilter!=="weak"&&e.deckFilter!=="yellow"&&e.deckViewMode!=="table"?!1:e.deckFilter==="weak"?u==="struggling"||ye(o):e.deckFilter==="yellow"?u==="reviewing":e.deckFilter==="kanji"?b:e.deckFilter==="kana"?!b&&!qe(r):e.deckFilter==="adverb_grammar"?o.cat==="adverb_grammar":!0});if(!a)i=[...i].sort((o,r)=>{const u=String(o.w||"").replace(/^[〜～\s]+/,""),b=String(r.w||"").replace(/^[〜～\s]+/,""),w=/[\u4e00-\u9faf]/.test(u),m=/[\u4e00-\u9faf]/.test(b);if(w!==m)return w?1:-1;if(w){const t=u.replace(/^[^\u4e00-\u9faf]+/,""),c=b.replace(/^[^\u4e00-\u9faf]+/,""),d=t.localeCompare(c,"ja");if(d!==0)return d}return u.localeCompare(b,"ja")});else{i=[...i];for(let o=i.length-1;o>0;o--){const r=Math.floor(Math.random()*(o+1));[i[o],i[r]]=[i[r],i[o]]}}e.deckQueue=i,e.deckCursor=0,e.deckFlipped=!1}function G(){try{const a=$e[e.level]||$e.N3;localStorage.setItem(a,JSON.stringify(e.store))}catch(a){console.warn("Failed to save state:",a)}}function Ee(a){return ae().find(n=>n.day===a)||null}function z(a){const s=Ee(a),n=(s==null?void 0:s.format)==="full",i=(s==null?void 0:s.durationSeconds)||(e.level==="N3"?8400:1800),o=(s==null?void 0:s.totalQuestions)||(e.level==="N3"?101:20);if(!e.store.days[a])e.store.days[a]={status:"not_started",answers:{},starSlots:{},remainingSeconds:i,bookletTimers:n?{1:1800,2:4200,3:2400}:null,lastBooklet:1,lastQuestion:1,score:null,completedAt:null};else{const r=e.store.days[a];if(n&&!r.bookletTimers&&(r.bookletTimers={1:1800,2:4200,3:2400}),r.remainingSeconds>i&&(r.remainingSeconds=i),r.lastQuestion>o&&(r.lastQuestion=1),r.answers)for(const u of Object.keys(r.answers))Number(u)>o&&delete r.answers[u]}return e.store.days[a]}function Ze(a,s){const n=(a==null?void 0:a.format)==="full";let i=0,o=0,r=0,u=0,b=0,w=0,m=0;const t={};for(const h of a.questions){const R=s[h.qNum]===h.answer;if(t[h.mondaiId]||(t[h.mondaiId]={right:0,total:0}),t[h.mondaiId].total++,R&&t[h.mondaiId].right++,h.section==="vocab"||h.section==="grammar")o++,R&&i++;else if(h.section==="reading"){b++;const J=n?h.mondaiId==="r-m4"?3:4:h.mondaiId==="r-m4"?12:16;R&&(u++,r+=J)}else h.section==="listening"&&(m++,R&&w++)}const c=Math.round(i/Math.max(1,o)*60),d=Math.min(60,Math.round(r)),g=Math.round(w/Math.max(1,m)*60),q=c+d+g,f=e.level==="N4"?q>=90&&c+d>=38&&g>=19:q>=95&&c>=19&&d>=19&&g>=19;return{langScore:c,readScore:d,listenScore:g,totalScore:q,passed:f,langRaw:i,langTotal:o,readRaw:u,readTotal:b,listenRaw:w,listenTotal:m,mondaiStats:t}}function ce(a){const s=Math.max(0,Math.floor(a)),n=Math.floor(s/60),i=s%60;return`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function v(a=""){return String(a).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const Be=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("ja",{granularity:"word"}):null;function Te(a){return`https://jpdb.io/search?q=${encodeURIComponent(a)}&lang=english#a`}function Fe(a){if(!a)return"";if(!Be)return`<a class="jp-word" href="${Te(a)}" target="_blank" rel="noopener noreferrer">${v(a)}</a>`;const s=[...Be.segment(a)];let n="";for(const i of s){const o=i.segment;if(!(i.isWordLike&&/[\u3040-\u30ff\u4e00-\u9faf]/.test(o))){n+=v(o);continue}n+=`<a class="jp-word" href="${Te(o)}" target="_blank" rel="noopener noreferrer">${v(o)}</a>`}return n}function E(a){return a?String(a).split(/(<u>[\s\S]*?<\/u>)/g).map(n=>{if(n.startsWith("<u>")&&n.endsWith("</u>")){const i=n.slice(3,-4);return`<u>${Fe(i)}</u>`}return n.split(`
`).map(i=>Fe(i)).join("<br/>")}).join(""):""}function et(){const a=ae();if(!a.length)return 1;for(const s of a)if(z(s.day).status==="in_progress")return s.day;for(const s of a)if(z(s.day).status!=="completed")return s.day;return a.length}let te=null;function De(){return!document.hidden&&document.hasFocus()}function Je(a,s){var w;if((a==null?void 0:a.format)==="full"){const m=e.activeBooklet||1,t=((w=a.booklets)==null?void 0:w.find(k=>k.id===m))||{durationSeconds:1800,startQ:1,endQ:35},c=t.durationSeconds,d=s.bookletTimers?s.bookletTimers[m]??c:c,g=Math.max(0,c-d),q=s.answers||{};let f=0;const h=t.endQ-t.startQ+1;let x=0;for(let k=t.startQ;k<=t.endQ;k++)q[k]!==void 0&&(f++,m===1?k<=14?x+=33.33/14:k<=25?x+=33.33/11:x+=33.34/10:m===2?k<=57?x+=24.29/22:k>=72?x+=8.57/2:k<=67?x+=42.86/10:x+=24.28/4:k<=79?x+=25/6:k<=88?x+=35/9:x+=40/13);let R="",J=[],l=[];return m===1?(g<600?R="Booklet 1 Target: M1–M2 Kanji (by 20:00 left / 10m)":g<1200?R="Booklet 1 Target: M3 Context (by 10:00 left / 20m)":R="Booklet 1 Target: M4–M5 Synonyms/Usage (finish by 00:00)",J=[33.33,66.67],l=[{w:33.33,text:"M1–M2 漢字 · <b>by 10m</b>"},{w:33.33,text:"M3 文脈 · <b>by 20m</b>"},{w:33.34,text:"M4–M5 類義/用法 · <b>by 30m</b>"}]):m===2?(g<1020?R="⏱ TIMESTAMP 1: Grammar Q36–57 (HARD STOP at 53:00 left / 17m!)":g<1380?R="⚡ TIMESTAMP 2: Jump to M7 Flyer Q72–73 FIRST (by 47:00 left / 23m)":g<3180?R="Target: Reading M4 Short → M5 Medium Q58–67 (by 17:00 left)":R="Target: Reading M6 Long Q68–71 + Review (finish by 00:00)",J=[24.29,32.86,75.71],l=[{w:24.29,text:"文法 Q36–57 · <b>17m STOP</b>"},{w:8.57,text:"<b>M7</b> 23m"},{w:42.85,text:"短文/中文 Q58–67 · <b>by 53m</b>"},{w:24.29,text:"長文 Q68–71 · <b>by 70m</b>"}]):(g<600?R="Listening M1 Task (85% 1st-proposal trap · prefer 2/3 on ties)":g<1440?R="Listening M2–M3 Point/Gist (listen for 実は/でも · prefer 2/3)":R="Listening M4–M5 (3 OPTIONS ONLY — NEVER 4! Drop echo word)",J=[25,60],l=[{w:25,text:"M1 課題 (4択) · <b>10m</b>"},{w:35,text:"M2–M3 (4択) · <b>24m</b>"},{w:40,text:"M4–M5 (<b>3択のみ!</b>) · <b>40m</b>"}]),{totalSec:c,remSec:d,elapsed:g,totalMins:Math.round(c/60),qPct:Math.min(100,Math.round(x*10)/10),timePct:Math.min(100,g/c*100),answeredLabel:`${f} / ${h}`,targetText:R,ticks:J,zones:l}}const n=1800,i=s.remainingSeconds??1800,o=Math.max(0,n-i);let r=0,u=0;for(const m of Object.keys(s.answers||{})){const t=Number(m);u++,t>=1&&t<=7?r+=23.3333/7:t>=8&&t<=12?r+=16.6667/5:t>=13&&t<=16?r+=33.3333/4:t>=17&&t<=20&&(r+=26.6667/4)}let b="Target: 聴解 Q17–20 (Finish by 00:00 / 30m)";return o<420?b="Target: 語彙 Q1–7 (Finish by 23:00 left / 7m)":o<720?b="Target: 文法 Q8–12 (Finish by 18:00 left / 12m)":o<1320&&(b="Target: 読解 Q13–16 (Finish by 08:00 left / 22m)"),{totalSec:n,remSec:i,elapsed:o,totalMins:30,qPct:Math.min(100,Math.round(r*10)/10),timePct:Math.min(100,o/n*100),answeredLabel:`${u} / ${(a==null?void 0:a.totalQuestions)||20}`,targetText:b,ticks:[23.33,40,73.33],zones:[{w:23.33,text:"語彙 Q1–7 · <b>by 7m</b>"},{w:16.67,text:"文法 Q8–12 · <b>by 12m</b>"},{w:33.33,text:"読解 Q13–16 · <b>by 22m</b>"},{w:26.67,text:"聴解 Q17–20 · <b>by 30m</b>"}]}}function re(){if(!e.currentExamDay)return;const a=Ee(e.currentExamDay);if(!a)return;const s=z(e.currentExamDay),n=Je(a,s),i=document.getElementById("live-timer-val"),o=document.getElementById("live-timer-box");i&&(i.textContent=ce(n.remSec)),o&&(o.classList.toggle("paused",e.timerPaused),o.classList.toggle("urgent",n.remSec<300));const r=document.getElementById("live-time-bar-fill");r&&(r.style.width=`${n.timePct.toFixed(1)}%`,r.classList.toggle("behind",n.timePct>n.qPct+6));const u=document.getElementById("live-time-bar-label");u&&(u.textContent=`⏱ ${Math.floor(n.elapsed/60)}m / ${n.totalMins}m`);const b=document.getElementById("live-pace-target-text");b&&(b.textContent=n.targetText)}function je(a){me();const s=Ee(a),n=z(a);n.status!=="completed"&&(n.status==="not_started"&&(n.status="in_progress",G()),e.timerPaused=!De(),e.timerInterval=setInterval(()=>{if(e.activeTab!=="exam"||!e.currentExamDay)return;if(!De()){e.timerPaused||(e.timerPaused=!0,G(),re());return}e.timerPaused&&(e.timerPaused=!1,re());const o=z(e.currentExamDay);if(o.status==="completed"){me();return}if((s==null?void 0:s.format)==="full"&&o.bookletTimers){const r=e.activeBooklet||1;o.bookletTimers[r]>0&&(o.bookletTimers[r]--,o.remainingSeconds=(o.bookletTimers[1]||0)+(o.bookletTimers[2]||0)+(o.bookletTimers[3]||0),re(),o.bookletTimers[r]%5===0&&G())}else o.remainingSeconds>0&&(o.remainingSeconds--,re(),o.remainingSeconds%5===0&&G())},1e3))}function me(){e.timerInterval&&(clearInterval(e.timerInterval),e.timerInterval=null),G()}function se(){te&&(te.pause(),te.currentTime=0,te=null),e.playingQuestion=null}document.addEventListener("visibilitychange",()=>{document.hidden?(e.timerPaused=!0,G(),re()):e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,re())});window.addEventListener("blur",()=>{e.timerPaused=!0,G(),re()});window.addEventListener("focus",()=>{!document.hidden&&e.activeTab==="exam"&&e.currentExamDay&&(e.timerPaused=!1,re())});window.addEventListener("pagehide",()=>{e.timerPaused=!0,G()});window.addEventListener("beforeunload",()=>{G()});function Ke(){return new Promise(a=>{try{const s=window.AudioContext||window.webkitAudioContext;if(!s)return a();const n=new s,i=n.currentTime,o=(r,u,b)=>{const w=n.createOscillator(),m=n.createGain();w.type="sine",w.frequency.setValueAtTime(r,u),m.gain.setValueAtTime(.15,u),m.gain.exponentialRampToValueAtTime(.001,u+b),w.connect(m),m.connect(n.destination),w.start(u),w.stop(u+b)};o(659.25,i,.35),o(523.25,i+.35,.55),setTimeout(()=>{n.close().catch(()=>{}),a()},950)}catch{a()}})}async function tt(a){if(e.playingQuestion===a.qNum){se(),y();return}if(se(),e.playingQuestion=a.qNum,y(),await Ke(),e.playingQuestion!==a.qNum)return;const s=a.audioFile||`./audio/d${e.currentExamDay}-q${a.qNum}.mp3`,n=new Audio(s);te=n,n.onended=()=>{e.playingQuestion===a.qNum&&(e.playingQuestion=null,te=null,y())},n.onerror=()=>{e.playingQuestion=null,te=null,e.openTranscripts[a.qNum]=!0,y()};try{await n.play()}catch{e.playingQuestion=null,te=null,e.openTranscripts[a.qNum]=!0,y()}}function at(){var q;const a=ae();if(e.loadingExams||!a.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Daily Exam Papers...</b></div>`;const s=Qe(),n=et(),i=a.find(f=>f.day===n)||a[0],o=z(i.day),r=Object.keys(o.answers).length;let u=0,b=0,w=0;for(const f of a){const h=z(f.day);h.status==="completed"&&h.score&&(u++,b+=h.score.totalScore,h.score.passed&&w++)}const m=u>0?Math.round(b/u):null,t=((q=a[0])==null?void 0:q.format)==="full",c=a.length;let d="";o.status==="in_progress"?d=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${i.day}">
      ▶ Resume ${e.level} Paper #${i.day} (Q${o.lastQuestion||1} · ${r}/${i.totalQuestions} · ${ce(o.remainingSeconds)} left)
    </button>`:d=`<button class="btn-primary" data-action="open-exam" data-day="${i.day}">
      ▶ Start ${e.level} Paper #${i.day} (${t?"Full 140m · 101 Qs":"30 min · 20 Qs"})
    </button>`;const g=a.map(f=>{const h=z(f.day),x=Object.keys(h.answers).length,R=Math.round(x/f.totalQuestions*100),J=f.day===n,l=f.format==="full";let k=l?'<span class="badge badge-not-started">Full Exam · 140 min (30m + 70m + 40m)</span>':'<span class="badge badge-not-started">Not Started · 30:00</span>',C=l?"<span>101 Qs (Booklet 1: Vocab 35 · Booklet 2: Grammar 22 + Reading 16 · Booklet 3: Listening 28)</span>":"<span>20 Questions (Vocab 7 · Grammar 5 · Reading 4 · Listening 4)</span>",B=`<button class="btn-primary" data-action="open-exam" data-day="${f.day}">${l?"Start Full Paper":"Start 30m Paper"}</button>`;if(h.status==="in_progress")k=`<span class="badge badge-progress">In Progress · ${x}/${f.totalQuestions} Answered · ${ce(h.remainingSeconds)} left</span>`,C=`<span>Paused at Question ${h.lastQuestion||1}${l?` (Booklet ${h.lastBooklet||1})`:""} — Ready to resume anytime</span>`,B=`<button class="btn-primary btn-resume" data-action="open-exam" data-day="${f.day}">Resume (Q${h.lastQuestion||1}) →</button>`;else if(h.status==="completed"&&h.score){const I=h.score;k=I.passed?`<span class="badge badge-pass">PASS 合格 · ${I.totalScore} / 180</span>`:`<span class="badge badge-fail">SCORE · ${I.totalScore} / 180 (Need ${s})</span>`,C=`<span>言語知識 <b>${I.langScore}/60</b> (${I.langRaw}/${I.langTotal}) · 読解 <b>${I.readScore}/60</b> (${I.readRaw}/${I.readTotal}) · 聴解 <b>${I.listenScore}/60</b> (${I.listenRaw}/${I.listenTotal})</span>`,B=`
          <button class="btn-secondary" data-action="open-exam" data-day="${f.day}">🎯 Review & Tips</button>
          <button class="btn-secondary" data-action="reset-day" data-day="${f.day}" title="Reset and retake this paper">Retake</button>
        `}return`
        <div class="day-card ${J?"is-current":""} ${h.status==="completed"?"is-completed":""}">
          <div class="day-left">
            <div class="day-num-box">
              <span class="d-small">${e.level} #</span>
              <span class="d-big">${f.day}</span>
            </div>
            <div class="day-info">
              <div class="day-date-row">
                <span class="day-date-title">${v(f.labelEn)}</span>
                <span class="day-date-ja">${v(f.labelJa)}</span>
                ${k}
              </div>
              <div class="day-meta-row">
                ${C}
              </div>
              <div class="day-progress-bar">
                <div class="day-progress-fill ${h.status==="completed"?"done":""}" style="width: ${h.status==="completed"?100:R}%"></div>
              </div>
            </div>
          </div>
          <div class="day-actions">
            ${B}
          </div>
        </div>
      `}).join("");return`
    <div class="hero-banner">
      <div class="hero-top">
        <div>
          <span class="hero-eyebrow">${t?`FINAL WEEK SPRINT · 11 FULL-LENGTH JLPT ${e.level} PAPERS (140 MIN · 101 QS)`:`NEXT UP · 30-MINUTE SCALED JLPT ${e.level} EXAM`}</span>
          <h1 class="hero-title">${v(i.labelEn)}（${v(i.labelJa)}）</h1>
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
          <div class="stat-val">${u} / ${c} Papers</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${m!==null?`${m} / 180`:"— / 180"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">PASS RATE (≥${s}/180)</div>
          <div class="stat-val">${u>0?`${w} / ${u} Passed`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">EXAM DAY</div>
          <div class="stat-val">Sun, 6 Dec 2026</div>
        </div>
      </div>
    </div>

    <div class="days-grid">
      ${g}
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
  `}function st(){const a=ae();if(!a.length)return"";const s=a.find(l=>l.day===e.currentExamDay)||a[0],n=z(s.day),i=n.status==="completed",o=s.format==="full",r=o?e.activeBooklet||n.lastBooklet||1:null,u=Object.keys(n.answers).length,b=Qe();let w=null,m=null;const t=o?{vocab:{title:"第1冊：言語知識（文字・語彙）",meta:"試験時間：30分（全35問 · Q1〜Q35）"},grammar:{title:"第2冊：言語知識（文法）・読解 【文法】",meta:"目標時間：17分以内！（全22問 · Q36〜Q57）"},reading:{title:"第2冊：言語知識（文法）・読解 【読解】",meta:"目標時間：53分（全16問 · Q58〜Q73 · ※まずQ72–73 情報検索から！）"},listening:{title:"第3冊：聴解（リスニング）",meta:"試験時間：40分（全28問 · Q74〜Q101 · M4/M5は3択のみ！）"}}:{vocab:{title:"第1部：言語知識（文字・語彙）",meta:"目安時間：7分（全7問 · Q1〜Q7）"},grammar:{title:"第2部：言語知識（文法）・読解 【文法】",meta:"目安時間：5分（全5問 · Q8〜Q12）"},reading:{title:"第2部：言語知識（文法）・読解 【読解】",meta:"目安時間：10分（全4問 · Q13〜Q16）"},listening:{title:"第3部：聴解（リスニング）",meta:"目安時間：8分（全4問 · Q17〜Q20）"}},c=o?s.questions.filter(l=>l.booklet===r):s.questions;let d="";for(const l of c){if(l.section!==w){w=l.section;const p=t[l.section];d+=`
        <div class="section-divider-banner" id="sec-${l.section}">
          <span>${v(p.title)}</span>
          <span style="font-size:0.78rem; font-weight:600; color:#d4d4d8;">${v(p.meta)}</span>
        </div>
      `}if(l.mondaiId!==m&&(m=l.mondaiId,d+=`
        <div class="mondai-header">
          ${E(l.mondaiTitle)}
        </div>
      `),l.passageText||l.passageTable){const p=l.passageGroupId||`q${l.qNum}`,$=e.activeStepHighlight;let T=null,D="A",N=[],W="";if($&&$.targetKey.startsWith("paper-q")){const O=Number($.targetKey.slice(7)),Y=s.questions.find(ee=>ee.qNum===O),K=xe(Y);Y&&K&&(Y.qNum===l.qNum||l.passageGroupId&&Y.passageGroupId===l.passageGroupId)&&(T=$.step,D=K.kind,N=Re(K,$.step),W=$.returnId)}const H=T===2,_=T===3,pe=D==="A"&&H||D!=="A"&&(H||_),S=D==="A"&&_||D!=="A"&&(H||_),Q=l.passageTitle?`<div class="passage-title-bar">${E(l.passageTitle)}</div>`:"",M=l.passageLabel?`<b>${v(l.passageLabel)}</b> `:"",P=(l.passageText||"").split(/\n\n+/).filter(Boolean).map((O,Y)=>`<p class="passage-paragraph">${Y===0?M:""}${pe?ne(O,N):E(O)}</p>`).join("");let F="";if(l.passageTable){const O=l.passageTable.headers.map(K=>`<th class="${D==="A"&&H&&Pe(K,N)?"step-spot-cell":""}">${D==="A"&&H?ne(K,N):E(K)}</th>`).join(""),Y=l.passageTable.rows.map(K=>`<tr>${K.map(ee=>`<td class="${D==="A"&&H&&Pe(ee,N)?"step-spot-cell":""}">${D==="A"&&H?ne(ee,N):E(ee)}</td>`).join("")}</tr>`).join("");F=`
          ${D==="A"&&H?le(2,W,"A"):""}
          <div id="paper-table-${v(p)}" class="info-table-wrap ${D==="A"&&H?"step-spot-focus":""}">
            <table class="info-table">
              <thead><tr>${O}</tr></thead>
              <tbody>${Y}</tbody>
            </table>
          </div>
        `}const A=l.passageNotes?`${D==="A"&&_?le(3,W,"A"):""}<div id="paper-notes-${v(p)}" class="passage-notes ${D==="A"&&_?"step-spot-focus":""}">${S?ne(l.passageNotes,N):E(l.passageNotes)}</div>`:"";d+=`
        ${D!=="A"&&(H||_)?le(T,W,D):""}
        <div id="paper-passage-${v(p)}" class="reading-passage-box style-${l.passageStyle||"essay"} ${D!=="A"&&(H||_)?"step-spot-focus":""}">
          ${Q}
          ${P}
          ${F}
          ${A}
        </div>
      `}let k="";if(l.section==="listening"){const p=e.playingQuestion===l.qNum,$=i||!!e.openTranscripts[l.qNum],T=l.audioFile||`./audio/d${s.day}-q${l.qNum}.mp3`,D=(l.dialogue||[]).map(N=>`
          <div class="dialogue-line">
            <span class="speaker-tag">${N.speaker==="M"?"男 (Male)":"女 (Female)"}</span>
            ${E(N.text)}
          </div>
        `).join("");k=`
        <div class="listening-box">
          <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
            🎧 <b>状況：</b>${E(l.listeningIntro)}
          </div>
          <div class="listening-controls">
            <button class="btn-audio ${p?"playing":""}" data-action="play-audio" data-qnum="${l.qNum}">
              ${p?"⏹ 音声を停止 (Stop Audio)":"▶ 会話音声を再生 (Play Dialogue MP3)"}
            </button>
            <audio controls preload="none" src="${v(T)}" style="height:32px; max-width:240px;"></audio>
            <button class="btn-secondary" data-action="toggle-script" data-qnum="${l.qNum}">
              ${$?"スクリプトを隠す (Hide Text)":"📖 スクリプトを見る (Show Dialogue Text)"}
            </button>
          </div>
          ${$?`<div class="dialogue-transcript">
                  ${D}
                </div>`:""}
        </div>
      `}let C="";if(l.type==="star"){const p=n.starSlots[l.qNum]||[null,null,null,null],$=[0,1,2,3].map(D=>{const N=D+1===l.starPosition,W=p[D],H=W!=null?`${W+1}. ${l.options[W]}`:N?"★":`Slot ${D+1}`;return`<span class="star-slot ${N?"is-star":""}" data-action="clear-star-slot" data-qnum="${l.qNum}" data-slot="${D}" title="Tap to clear slot">${v(H)}</span>`}).join(""),T=l.options.map((D,N)=>`<button class="btn-secondary" style="padding:0.22rem 0.55rem; font-size:0.78rem;" data-action="add-star-frag" data-qnum="${l.qNum}" data-optidx="${N}">+${N+1}: ${v(D)}</button>`).join(" ");C=`
        <div class="star-builder-box">
          <div style="font-size:0.75rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.3rem;">
            ★ Sentence Scramble Helper (Tap fragments below to test order; slot ${l.starPosition} is ★):
          </div>
          <div class="star-slots-row">
            <span>${E(l.prefix)}</span>
            ${$}
            <span>${E(l.suffix)}</span>
          </div>
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
            ${T}
            <button class="btn-secondary" style="padding:0.22rem 0.5rem; font-size:0.72rem;" data-action="reset-star" data-qnum="${l.qNum}">Clear</button>
          </div>
        </div>
      `}const B=n.answers[l.qNum],I=l.options.every(p=>p.length<=16)?"compact-grid":"";!i&&l.hideTargetReading&&l.targetWord;const X=l.options.map((p,$)=>{var H,_;const T=B===$,D=!i&&!!((_=(H=n.eliminated)==null?void 0:H[l.qNum])!=null&&_[$]);let N=T?"selected":D?"eliminated":"";i&&($===l.answer?N="graded-correct":T&&$!==l.answer&&(N="graded-wrong"));const W=l.mondaiId==="v-m1"?v(p):E(p,{qNum:l.qNum});return`
          <div class="option-row ${N}">
            <button
              type="button"
              class="option-bubble"
              data-action="select-option"
              data-qnum="${l.qNum}"
              data-optidx="${$}"
              aria-label="Select choice ${$+1}"
            >
              ${$+1}
            </button>
            <div class="option-text">
              ${W}
            </div>
            ${i?$===l.answer?'<span class="badge badge-pass">✓ 正解</span>':T?'<span class="badge badge-fail">✗ 選択</span>':"":`<div class="option-actions">
                    <button
                      type="button"
                      class="option-elim-btn ${D?"active":""}"
                      data-action="toggle-elim-option"
                      data-qnum="${l.qNum}"
                      data-optidx="${$}"
                      title="${D?"Restore choice":"Cross out / eliminate choice"}"
                      aria-label="${D?"Restore choice":"Eliminate choice"} ${$+1}"
                    >${D?"↺":"✕"}</button>
                    <button type="button" class="option-select-Action" data-action="select-option" data-qnum="${l.qNum}" data-optidx="${$}">
                      ${T?"✓ Chosen":"Select"}
                    </button>
                  </div>`}
          </div>
        `}).join("");let j="";if(i){const p=B===l.answer,$=l.optionReasons||[],T=l.options.map((D,N)=>{const W=N===l.answer,H=B===N&&!W,_=W?"elim-correct":H?"elim-user-wrong":"",pe=H?' <span class="badge badge-fail" style="margin-left:0.35rem;">✗ Your Pick</span>':W&&B===N?' <span class="badge badge-pass" style="margin-left:0.35rem;">✓ Your Pick</span>':"",S=$[N]||(W?"✓ Correct choice.":"✗ Distractor.");return`
            <div class="elimination-item ${_}">
              <div>
                <b>Choice ${N+1}: 「${v(D.replace(/<\/?u>/g,""))}」</b>${pe}
              </div>
              <div style="margin-top:0.15rem; color:#27272a;">
                ${v(S)}
              </div>
            </div>
          `}).join("");j=`
        <div class="explanation-box ${p?"is-correct":"is-wrong"}">
          <div style="font-size:0.92rem; margin-bottom:0.35rem;">
            <b>${p?`✓ Correct (正解：選択肢 ${l.answer+1})`:B!==void 0?`✗ Incorrect (You picked ${B+1} · Correct Answer: Choice ${l.answer+1})`:`✗ Unanswered (Correct Answer: Choice ${l.answer+1})`}</b>
          </div>
          <div>${v(l.explanation)}</div>
          ${Ye(l,{targetKey:`paper-q${l.qNum}`,returnId:`paper-wt-${l.qNum}`,promptId:`paper-prompt-${l.qNum}`,passageId:`paper-passage-${l.passageGroupId||`q${l.qNum}`}`,tableId:`paper-table-${l.passageGroupId||`q${l.qNum}`}`,notesId:`paper-notes-${l.passageGroupId||`q${l.qNum}`}`})}
          <div class="elimination-list">
            <div class="elimination-title">🔍 Why Choices 1–${l.options.length} Are Right or Wrong:</div>
            ${T}
          </div>
        </div>
      `}const L=e.activeStepHighlight,U=xe(l),Z=!!(L&&L.targetKey===`paper-q${l.qNum}`&&L.step===1&&U),V=Z?Re(U,1):[];d+=`
      <div class="question-block" id="q-block-${l.qNum}">
        ${k}
        ${Z?le(1,L.returnId,U.kind):""}
        <div id="paper-prompt-${l.qNum}" class="question-prompt-row ${Z?"step-spot-focus":""}">
          <span class="q-number-box">${l.qNum}</span>
          <div class="q-prompt-text">
            ${Z?ne(l.prompt,V):E(l.prompt)}
          </div>
        </div>
        ${C}
        <div class="options-list ${I}">
          ${X}
        </div>
        ${j}
      </div>
    `}let g="";if(e.showJumpDrawer){const l=(C,B,I)=>{let X="";for(let j=B;j<=I;j++){const L=s.questions[j-1];if(!L)continue;const U=n.answers[j];let Z=U!==void 0?"answered":"";i&&(Z=U===L.answer?"correct":"wrong"),X+=`<button class="q-jump-pill ${Z}" data-action="jump-to-q" data-qnum="${j}">${j}</button>`}return`
        <div class="q-jump-section-label">${v(C)}</div>
        <div class="q-jump-grid">${X}</div>
      `};g=`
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
    `}let q="";if(i&&n.score){const l=n.score,k=l.mondaiStats||{},C=[];o&&(l.readRaw<10&&C.push(`<b>Reading Bottleneck (${l.readRaw}/16 raw — Safe Pass Target: ≥10/16):</b> Reading is the #1 N3 fail point (~3.5–4 scaled pts per question!). Enforce the <b>Minute-17 Hard Stop on Grammar</b> so you always keep 53 minutes for Reading.`),k["r-m7"]&&k["r-m7"].right<k["r-m7"].total&&C.push(`<b>Missed Flyer Points (M7 情報検索: ${k["r-m7"].right}/${k["r-m7"].total}):</b> Jump to M7 <b>FIRST at Minute 17</b> while fresh (~8 easy scaled pts!). Extract the 3–4 constraints first, then always read the <b>※ / ただし</b> footnotes.`),k["v-m1"]&&k["v-m1"].right<k["v-m1"].total-1&&C.push(`<b>Kanji Reading 2×2 Grids (M1: ${k["v-m1"].right}/${k["v-m1"].total}):</b> 5/8 questions are exact <b>2×2 grids</b> (Left Kanji × Right Kanji). Solve the ONE kanji you know from speaking to kill 2 options instantly, and watch long vs. short vowels (う/い).`),k["g-m2"]&&k["g-m2"].right<k["g-m2"].total-1&&C.push(`<b>★ Sentence Scramble (M2: ${k["g-m2"].right}/${k["g-m2"].total}):</b> Lock Slot 4 (Right Boundary) & Slot 1 (Left Boundary) first, then fuse any 2-tile fixed frame. Remember ★ sits in Slot 3 ~92% of the time on real N3.`),k["l-問題1"]&&k["l-問題1"].right<k["l-問題1"].total-1&&C.push(`<b>Listening M1 Reversals (${k["l-問題1"].right}/${k["l-問題1"].total}):</b> The 1st action chronologically proposed in the dialogue is <b>wrong 85% of the time</b>. Lock onto <b>まず / 〜てから / その前に</b> — don't blindly pick the last thing mentioned at the end!`),k["l-問題5"]&&k["l-問題5"].right<k["l-問題5"].total-2&&C.push(`<b>Listening M5 Quick Response (${k["l-問題5"].right}/${k["l-問題5"].total}):</b> Immediately cross out any reply awkwardly repeating a content word from the prompt (<b>86% wrong</b>), rest your finger over Column 4 (3 options only!), and trust your spoken ear.`),C.length===0&&C.push("<b>Strong Paper!</b> You cleared the core accuracy targets across sections. Review any red-flagged questions below using each question's <b>🎯 Strategy Tip</b> and <b>Process of Elimination</b>."));const B=o?`
        <div class="coaching-summary-box">
          <h3>🎯 Post-Exam Strategy & Gaming Review (Based on Your Mistakes)</h3>
          <ul>
            ${C.map(I=>`<li>${I}</li>`).join("")}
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
      `:"";q=`
      <div class="score-report-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <span class="badge ${l.passed?"badge-pass":"badge-fail"}" style="font-size:0.82rem; padding:0.22rem 0.65rem;">
              ${l.passed?`合格圏 (PASSED · ≥${b}/180)`:`不合格圏 (BELOW ${b}/180 PASS THRESHOLD)`}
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
        ${B}
      </div>
    `}const f=Je(s,n),h=f.timePct>f.qPct+6,x=f.ticks.map(l=>`<div class="pacing-tick" style="left:${l}%;"></div>`).join(""),R=f.zones.map(l=>`<div class="pacing-zone-item" style="width:${l.w}%;">${l.text}</div>`).join("");let J="";return o&&s.booklets&&(J=`<div class="booklet-switcher-row">${s.booklets.map(C=>{let B=0;const I=C.endQ-C.startQ+1;for(let j=C.startQ;j<=C.endQ;j++)n.answers[j]!==void 0&&B++;const X=C.id===1?"1. Vocab 30m":C.id===2?"2. Gram+Read 70m":"3. Listen 40m";return`<button type="button" class="booklet-tab-btn ${r===C.id?"active":""}" data-action="switch-booklet" data-booklet="${C.id}">${X} (${B}/${I})</button>`}).join("")}${r===2?'<button type="button" class="booklet-tab-btn m7-jump-btn" data-action="jump-to-q" data-qnum="72">⚡ Jump to M7 Flyer (Q72–73)</button>':""}</div>`),`
    <div class="exam-sticky-bar">
      <div class="exam-sticky-top-row">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-secondary" data-action="pause-and-exit" title="Save progress and return to Daily List">
            ← Save & Exit
          </button>
          <span style="font-weight:800; font-size:0.88rem;">${e.level} #${s.day} (${v(s.labelJa)})</span>
          ${i?"":`<span id="live-pace-target-text" style="font-size:0.72rem; font-weight:700; color:var(--accent); background:var(--accent-bg); padding:0.12rem 0.45rem; border-radius:4px;">${v(f.targetText)}</span>`}
        </div>

        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          ${i?'<span class="badge badge-pass">Graded · Review & Tips</span>':`
            <div id="live-timer-box" class="timer-box ${e.timerPaused?"paused":""} ${f.remSec<300?"urgent":""}" title="Timer automatically pauses when you switch tabs or close the browser">
              <span>⏱</span>
              <span id="live-timer-val">${ce(f.remSec)}</span>
            </div>
          `}
          <button class="btn-secondary" data-action="toggle-jump-drawer">
            📋 ${u}/${s.totalQuestions} Qs
          </button>
          ${i?"":`<button class="btn-primary" style="padding:0.45rem 0.85rem; font-size:0.82rem;" data-action="grade-exam">
                  ✓ Finish & Grade
                </button>`}
        </div>
      </div>

      ${J}

      ${i?"":`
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
              <div id="live-time-bar-fill" class="pacing-fill-time ${h?"behind":""}" style="width:${f.timePct.toFixed(1)}%;"></div>
            </div>
          </div>

          <div class="pacing-zones-legend">
            ${R}
          </div>
        </div>
      `}
    </div>

    ${g}
    ${q}

    <div class="exam-booklet">
      <div class="booklet-cover-banner">
        <div class="b-series">${o?`2026年12月6日対策 · 本試験フル実戦模試（第${s.day}回 / 全${a.length}回 · 140分・全101問）`:`2026年12月6日対策 · 30分短縮実戦模試（第${s.day}回 / 全${a.length}回 · 全20問）`}</div>
        <div class="b-level">日本語能力試験 ${e.level}（${v(s.labelJa)}）</div>
        <div class="b-meta">
          💡 <b>Tap any Japanese word</b> to open it in <b>jpdb.io</b>. Tap the numbered circle <b>(1–4)</b> to choose your answer. ${o&&r===2?"<b>⚡ Booklet 2 Plan:</b> Stop Grammar at 17m → Jump to M7 Flyer (Q72–73) first!":""}
        </div>
      </div>

      ${d}

      ${o&&r<3?`
        <div style="margin-top:1.5rem; padding-top:1rem; border-top:2px dashed #27272a; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem;">
          <b>Finished Booklet ${r}?</b>
          <button class="btn-primary" data-action="switch-booklet" data-booklet="${r+1}">
            Next: Open Booklet ${r+1} →
          </button>
        </div>
      `:""}

      ${i?"":`
        <div style="margin-top:1.5rem; padding-top:1.25rem; border-top:2px solid #18181b; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <b>Total Answered: ${u} / ${s.totalQuestions} questions</b>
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
  `}function nt(){const a=ae();if(e.loadingExams||!a.length)return`<div class="hero-banner"><b>Loading ${e.level} Score Progress...</b></div>`;const s=Qe(),n=a.map(p=>({exam:p,state:z(p.day)})).filter(p=>p.state.status==="completed"&&p.state.score),i=n.length,o=i>0?n[i-1].state.score.totalScore:null,r=i>0?Math.max(...n.map(p=>p.state.score.totalScore)):null,u=i>0?Math.round(n.reduce((p,$)=>p+$.state.score.totalScore,0)/i):null,b=Math.max(2,a.length),w=760,m=260,t=44,c=24,d=22,g=38,q=w-t-c,f=m-d-g,h=p=>t+(p-1)/(b-1)*q,x=(p,$=180)=>d+f-p/$*f,J=[0,60,s,120,180].map(p=>{const $=x(p,180),T=p===s;return`
        <line x1="${t}" y1="${$}" x2="${w-c}" y2="${$}"
          stroke="${T?"#15803d":"#d6d3c9"}"
          stroke-width="${T?"2":"1"}"
          stroke-dasharray="${T?"6,4":"none"}" />
        <text x="${t-8}" y="${$+4}" text-anchor="end" font-size="11" font-weight="${T?"800":"600"}" fill="${T?"#15803d":"#52525b"}">${p}</text>
      `}).join(""),k=(a.length<=12?a.map(p=>p.day):[1,5,10,15,20,25,30,a.length]).map(p=>{const $=h(p),T=a[p-1];if(!T)return"";const D=a.length<=12?`#${p} (${T.tag||""})`:`D${p} (${T.labelJa.replace(/（.*）/,"")})`;return`
        <line x1="${$}" y1="${d}" x2="${$}" y2="${d+f}" stroke="#ece9df" stroke-width="1" />
        <text x="${$}" y="${m-12}" text-anchor="middle" font-size="10" font-weight="700" fill="#52525b">${v(D)}</text>
      `}).join(""),C=n.map(p=>`${h(p.exam.day)},${x(p.state.score.totalScore,180)}`).join(" "),B=n.map(p=>{const $=h(p.exam.day),T=x(p.state.score.totalScore,180),D=p.state.score.passed;return`
        <circle cx="${$}" cy="${T}" r="5.5" fill="${D?"#15803d":"#b45309"}" stroke="#ffffff" stroke-width="2" />
        <text x="${$}" y="${T-9}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#18181b">${p.state.score.totalScore}</text>
      `}).join(""),X=[0,19,30,45,60].map(p=>{const $=x(p,60),T=p===19;return`
        <line x1="${t}" y1="${$}" x2="${w-c}" y2="${$}"
          stroke="${T?"#b91c1c":"#d6d3c9"}"
          stroke-width="${T?"1.8":"1"}"
          stroke-dasharray="${T?"5,4":"none"}" />
        <text x="${t-8}" y="${$+4}" text-anchor="end" font-size="11" font-weight="${T?"800":"600"}" fill="${T?"#b91c1c":"#52525b"}">${p}</text>
      `}).join(""),j=n.map(p=>`${h(p.exam.day)},${x(p.state.score.langScore,60)}`).join(" "),L=n.map(p=>`${h(p.exam.day)},${x(p.state.score.readScore,60)}`).join(" "),U=n.map(p=>`${h(p.exam.day)},${x(p.state.score.listenScore,60)}`).join(" "),Z=n.map(p=>{const $=h(p.exam.day);return`
        <circle cx="${$}" cy="${x(p.state.score.langScore,60)}" r="4" fill="#1d4ed8" />
        <circle cx="${$}" cy="${x(p.state.score.readScore,60)}" r="4" fill="#b45309" />
        <circle cx="${$}" cy="${x(p.state.score.listenScore,60)}" r="4" fill="#15803d" />
      `}).join(""),V=n.length===0?`<tr><td colspan="7" style="text-align:center; padding:1.25rem; color:var(--ink-muted);">No completed ${e.level} daily exams yet. Complete Day 1 to see your score plotted here!</td></tr>`:n.slice().reverse().map(({exam:p,state:$})=>{const T=$.score,D=p.durationSeconds||1800,N=ce(D-Math.min(D,$.remainingSeconds||0));return`
              <tr>
                <td><b>${e.level} #${p.day}</b> (${v(p.labelJa)})</td>
                <td><b>${T.totalScore} / 180</b></td>
                <td>${T.langScore} / 60</td>
                <td>${T.readScore} / 60</td>
                <td>${T.listenScore} / 60</td>
                <td>${N}</td>
                <td>
                  <span class="badge ${T.passed?"badge-pass":"badge-fail"}">${T.passed?"PASS":"FAIL"}</span>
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
          <div class="stat-val">${i} / ${a.length}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">LATEST SCORE</div>
          <div class="stat-val">${o!==null?`${o} / 180`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">BEST SCORE</div>
          <div class="stat-val">${r!==null?`${r} / 180`:"—"}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${u!==null?`${u} / 180`:"—"}</div>
        </div>
      </div>
    </div>

    <div class="chart-card">
      <h2 class="chart-title">JLPT ${e.level} Total Scaled Score Over Time (0 – 180 Points)</h2>
      <p class="chart-sub">Green dashed line = <b>${s} / 180 Official JLPT ${e.level} Overall Pass Threshold (合格ライン)</b></p>
      <div class="svg-chart-wrap">
        <svg viewBox="0 0 ${w} ${m}" width="100%" style="min-width:520px; display:block;">
          ${J}
          ${k}
          ${n.length>=2?`<polyline fill="none" stroke="#18181b" stroke-width="3" points="${C}" />`:""}
          ${B}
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
        <svg viewBox="0 0 ${w} ${m}" width="100%" style="min-width:520px; display:block;">
          ${X}
          ${k}
          ${n.length>=2?`
            <polyline fill="none" stroke="#1d4ed8" stroke-width="2.2" points="${j}" />
            <polyline fill="none" stroke="#b45309" stroke-width="2.2" points="${L}" />
            <polyline fill="none" stroke="#15803d" stroke-width="2.2" points="${U}" />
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
            ${V}
          </tbody>
        </table>
      </div>
    </div>
  `}function it(){const a=We();if(e.loadingDeck||!a.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Unlimited Exam Word Deck...</b></div>`;let s=0,n=0,i=0,o=0;for(const w of a){if(e.deckHideKatakana&&qe(w.w))continue;!/[\u4e00-\u9faf]/.test(w.w)&&!qe(w.w)&&o++;const m=he(w);m==="mastered"?s++:m==="struggling"||ye(w)?n++:m==="reviewing"&&i++}const r=e.deckQueue,u=r.length>0?r[e.deckCursor%r.length]:null;let b="";if(!u)b=`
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
    `;else if(e.deckViewMode==="table"){const w=r.map(m=>{const t=he(m),c=t==="struggling"||ye(m),d=/[\u4e00-\u9faf]/.test(m.w);return`
          <tr class="${t==="mastered"?"row-mastered":c?"row-struggling":t==="reviewing"?"row-reviewing":""}" id="tbl-row-${m.id}">
            <td class="cell-word">
              <div class="td-word-stack">
                <span class="td-word-kanji">
                  <a class="jp-word" href="${Te(m.w)}" target="_blank" rel="noopener noreferrer">${v(m.w)}</a>
                </span>
                ${d&&m.r&&m.r!==m.w?`<span class="td-word-faint-hira" data-action="reveal-masked-cell" title="Tap to darken reading">${v(m.r)}</span>`:""}
              </div>
            </td>
            <td class="cell-rate">
              <div class="mini-rate-group">
                <button type="button" class="mini-rate-btn ${c?"active":""}" data-action="rate-table-row" data-cid="${m.id}" data-word="${v(m.w)}" data-status="struggling" title="Red · Weak">🔴</button>
                <button type="button" class="mini-rate-btn ${t==="reviewing"?"active":""}" data-action="rate-table-row" data-cid="${m.id}" data-word="${v(m.w)}" data-status="reviewing" title="Amber · Good">🟡</button>
                <button type="button" class="mini-rate-btn ${t==="mastered"?"active":""}" data-action="rate-table-row" data-cid="${m.id}" data-word="${v(m.w)}" data-status="mastered" title="Green · Mastered">🟢</button>
              </div>
            </td>
            <td class="cell-kparts td-kparts-cell">${v(m.km||"かな語 (Kana)")}</td>
            <td class="cell-meaning td-meaning-cell">${v(m.m)}</td>
          </tr>
        `}).join("");b=`
      <div class="deck-table-container">
        <table class="deck-compact-table">
          <thead>
            <tr>
              <th class="col-word">漢字 (${r.length}) · <span style="opacity:0.65; font-weight:600;">Swipe ➔ for Meaning</span></th>
              <th class="col-rate">🔴 🟡 🟢</th>
              <th class="col-kparts">漢字のパーツ (Kanji Parts)</th>
              <th class="col-meaning">英語の意味 (Definition)</th>
            </tr>
          </thead>
          <tbody>
            ${w}
          </tbody>
        </table>
      </div>
    `}else{const w=he(u),m=ye(u),t=u.day?`${e.level} · Day ${u.day} Paper (Q${u.qNum})`:`JLPT ${e.level} Core Exam Bank`;let c='<span class="badge badge-not-started">New Card</span>';w==="mastered"?c='<span class="badge badge-pass">🟢 Mastered</span>':w==="struggling"||m?c=`<span class="badge badge-fail">🔴 ${m?"Missed in Paper":"Struggling / Again"}</span>`:w==="reviewing"&&(c='<span class="badge badge-progress">🟡 Reviewing</span>');const d=Te(u.w);b=`
      <div class="anki-card" data-action="flip-anki-card" title="Tap anywhere on card to flip">
        <div>
          <div class="anki-card-top">
            <span style="font-size:0.72rem; font-weight:800; color:var(--ink-muted);">
              ${e.deckCursor%r.length+1}/${r.length} · ${v(t)} · 🟢${s} 🔥${n}
            </span>
            <div style="display:flex; gap:0.35rem; align-items:center;">
              ${c}
            </div>
          </div>

          <div class="anki-word-front">${v(u.w)}</div>

          ${u.ja?`<div class="anki-sentence-front">
                  ${E(u.ja)}
                </div>`:""}
        </div>

        ${e.deckFlipped?`
          <div class="anki-back-reveal">
            <div class="anki-reading-back">【 ${v(u.r)} 】</div>
            <div class="anki-meaning-back">${v(u.m)}</div>
            ${u.km?`<div class="anki-kanji-parts-back">漢字: ${v(u.km)}</div>`:""}
            ${u.en?`<div class="anki-note-back"><b>Context:</b> ${v(u.en)}</div>`:""}
            ${u.note?`<div class="anki-note-back"><b>💡 Note:</b> ${v(u.note)}</div>`:""}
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
          📚 All (${r.length})
        </button>
        <button type="button" class="deck-filter-pill ${e.deckFilter==="weak"?"active":""}" data-action="set-deck-filter" data-filter="weak">
          🔴 Weak (${n})
        </button>
        <button type="button" class="deck-filter-pill ${e.deckFilter==="yellow"?"active":""}" data-action="set-deck-filter" data-filter="yellow">
          🟡 Yellow / Good (${i})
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

      ${b}
    </div>
  `}function ot(a){if(!a)return 45;const s=a.mondaiId||"";return s==="v-m1"||s==="v-m2"?30:s==="v-m3"||s==="v-m4"||s==="v-m5"?50:s==="g-m1"?40:s==="g-m2"?60:s==="g-m3"?75:s==="r-m4"?150:s==="r-m5"||s==="r-m7"?180:s==="r-m6"?210:s==="l-問題1"||s==="l-問題2"||s==="l-問題3"?90:s==="l-問題4"||s==="l-問題5"?45:60}function xe(a){return a?a.flyerWalkthrough?{kind:"A",data:a.flyerWalkthrough}:a.readingWalkthrough?{kind:a.readingWalkthrough.type||"D",data:a.readingWalkthrough}:null:null}function Re(a,s){if(!a)return[];const n=a.data||a,i=s===1?(n.step1||[]).join(" "):s===2?n.step2||"":s===3&&n.step3||"",o=new Set,r=[];for(const u of String(i).matchAll(/「([^」]+)」/g)){const b=u[1].trim();b&&!o.has(b)&&(o.add(b),r.push(b))}return r.sort((u,b)=>b.length-u.length)}function Pe(a,s){if(!a||!s||!s.length)return!1;const n=String(a).replace(/<\/?u>/g,"");return s.some(i=>i&&n.includes(i))}function He(a,s,n){const i=[];for(const u of s){let b=0;for(;(b=a.indexOf(u,b))!==-1;){const w=b+u.length;i.some(m=>b<m.end&&w>m.start)||i.push({start:b,end:w}),b=w}}if(!i.length)return n(a);i.sort((u,b)=>u.start-b.start);let o="",r=0;for(const u of i)u.start>r&&(o+=n(a.slice(r,u.start))),o+=`<mark class="step-spot-mark">${E(a.slice(u.start,u.end))}</mark>`,r=u.end;return r<a.length&&(o+=n(a.slice(r))),o}function ne(a,s,n=E){if(!a)return"";if(!s||!s.length)return n(a);const i=String(a),o=i.replace(/<\/?u>/g,""),r=s.filter(b=>b&&o.includes(b));return r.length?i.split(/(<u>[\s\S]*?<\/u>)/g).map(b=>{if(b.startsWith("<u>")&&b.endsWith("</u>")){const w=b.slice(3,-4);return`<u>${He(w,r,E)}</u>`}return He(b,r,n)}).join(""):n(a)}function le(a,s,n="A"){var r;return`
    <div class="step-spot-banner">
      <span>👁 Showing ${((r={A:{1:"Step 1 · Facts in Question",2:"Step 2 · Where to Look in Table",3:"Step 3 · Bottom ※ Notes"},B:{1:"Step 1 · What the Question Asks",2:"Step 2 · Setup / Old Rule to Skip",3:"Step 3 · Key Rule / Action / Deadline"},C:{1:"Step 1 · What the Question Asks",2:"Step 2 · Exact Underlined Line",3:"Step 3 · Clue Right Before / After"},D:{1:"Step 1 · What the Question Asks",2:"Step 2 · Setup / Background to Watch",3:"Step 3 · Pivot & Real Answer Line"}}[n])==null?void 0:r[a])||`Step ${a} Highlight`}</span>
      <span class="step-spot-banner-btns">
        <button type="button" class="btn-spot-mini" data-action="scroll-to-el" data-target="${v(s)}">⬇ Back to Steps</button>
        <button type="button" class="btn-spot-mini" data-action="clear-step-highlight">✕ Clear</button>
      </span>
    </div>
  `}function Ye(a,s=null){const n=(a==null?void 0:a.mondaiId)||"",i=xe(a);if(i){const u=i.kind,b=i.data,w=(b.step1||[]).map(q=>`<li>${v(q)}</li>`).join(""),m={A:{themeCls:"theme-a",header:"🟢 TYPE A · Poster / Flyer — How to Solve THIS Question Step-by-Step",normalBanner:"✓ Follows the normal Poster/Flyer pattern: Facts → Eliminate table rows → Apply bottom ※ notes → Final answer.",s1Head:"Step 1 — Read the Question First & Pull Out the Facts",s1Gen:"General rule: Don’t read the flyer top-to-bottom. Pull out who, when, which plan, and what the question asks.",s2Head:"Step 2 — Use the Table (Eliminate Rows OR Lock Base Price)",s2Gen:"General rule: Cross out rows that break the person’s facts—or if the plan is named, lock straight onto that row’s base price.",s3Head:"Step 3 — Read the Bottom ※ / ただし / （…） Notes All the Way to the End",s3Gen:"General rule: Always check every ※ note—especially discounts, extra fees, and exceptions hidden inside parentheses （…）!",s4Head:"Step 4 — Final Math / Remaining Choices → Winner",s2Scroll:(s==null?void 0:s.tableId)||(s==null?void 0:s.passageId),s3Scroll:(s==null?void 0:s.notesId)||(s==null?void 0:s.passageId)},B:{themeCls:"theme-b",header:"🔵 TYPE B · Email / Office Notice — How to Solve THIS Question Step-by-Step",normalBanner:"✓ Follows the normal Email/Notice pattern: Question first → Skip greeting/old rule → Jump to key action/change.",s1Head:"Step 1 — Read the 1-Line Question First",s1Gen:"General rule: Spot whether it asks “What must you do?”, “When is the new deadline?”, or “What changed?”.",s2Head:"Step 2 — Skip the Polite Greeting & Old-Rule Setup (通常)",s2Gen:"General rule: Don’t pick the usual/old rule at the top as your answer—that is the #1 email trap.",s3Head:"Step 3 — Jump Straight to the Key Rule / Action / Deadline",s3Gen:"General rule: Lock onto しかし / ただし / つきましては / なお / 必ず / 締め切り / 〜てください.",s4Head:"Step 4 — Match the Surviving Choice → Winner",s2Scroll:s==null?void 0:s.passageId,s3Scroll:s==null?void 0:s.passageId},C:{themeCls:"theme-c",header:"🟣 TYPE C · Underlined Line (＿＿線) — How to Solve THIS Question Step-by-Step",normalBanner:"✓ Follows the normal Underlined-Line pattern: Question first → Jump to underline → Check 1–2 lines before/after → Rephrase.",s1Head:"Step 1 — Read the Question First",s1Gen:"General rule: Check if it asks for a reference (これ/それ), reason (なぜか), or meaning (どういうことか).",s2Head:"Step 2 — Jump Straight to the Underlined Line",s2Gen:"General rule: Don’t read the whole essay top-to-bottom first—go directly to the exact underlined sentence.",s3Head:"Step 3 — Check 1–2 Lines Right Before / After the Underline",s3Gen:"General rule: For これ/それ look right BEFORE; for なぜか (“why?”) look right BEFORE & AFTER (spot から / ので / ため).",s4Head:"Step 4 — Match the Same Idea in Different Words → Winner",s2Scroll:s==null?void 0:s.passageId,s3Scroll:s==null?void 0:s.passageId},D:{themeCls:"theme-d",header:"🟠 TYPE D · No Underline / Main Idea — How to Solve THIS Question Step-by-Step",normalBanner:"✓ Follows the normal Main-Idea pattern: Question first → Ignore Setup trap → Read after しかし/つまり or last paragraph → Rephrase.",s1Head:"Step 1 — Read the Question First",s1Gen:"General rule: Know what you are hunting for (writer’s main point, reason, or advice) before reading.",s2Head:"Step 2 — Spot the Setup / Background (Trap to Ignore)",s2Gen:"General rule: Watch out for opening setups (確かに / もちろん / common view)—choices repeating these are usually traps!",s3Head:"Step 3 — Lock Onto the Pivot / Real Answer Sentence",s3Gen:"General rule: Read right after しかし / でも / ところが / つまり and check the final paragraph (〜と思う / 〜大切だ).",s4Head:"Step 4 — Match the Paraphrase & Kill Unmentioned Advice → Winner",s2Scroll:s==null?void 0:s.passageId,s3Scroll:s==null?void 0:s.passageId}}[u],t=b.patternBanner?`<div class="flyer-pattern-alert">${v(b.patternBanner)}</div>`:`<div class="flyer-pattern-normal">${m.normalBanner}</div>`,c=e.activeStepHighlight,d=q=>!!(s&&c&&c.targetKey===s.targetKey&&c.step===q),g=(q,f)=>{if(!s||!f)return"";const h=d(q);return`<button type="button" class="btn-step-show ${h?"active":""}" data-action="show-flyer-step" data-targetkey="${v(s.targetKey)}" data-step="${q}" data-scrollid="${v(f)}" data-returnid="${v(s.returnId)}">${h?"✓ Showing":"👁 Show"}</button>`};return`
      <div class="flyer-walkthrough-box ${m.themeCls}" ${s!=null&&s.returnId?`id="${v(s.returnId)}"`:""}>
        <div class="flyer-wt-header">${m.header}</div>
        ${t}

        <div class="flyer-wt-step">
          <div class="flyer-wt-step-head-row">
            <div class="flyer-wt-step-head" style="margin:0;">${m.s1Head}</div>
            ${g(1,s==null?void 0:s.promptId)}
          </div>
          <div class="flyer-wt-general">${m.s1Gen}</div>
          <div class="flyer-wt-specific">
            <div class="flyer-wt-spec-tag">👉 For this question:</div>
            <ul class="flyer-wt-facts">${w}</ul>
          </div>
        </div>

        <div class="flyer-wt-step">
          <div class="flyer-wt-step-head-row">
            <div class="flyer-wt-step-head" style="margin:0;">${m.s2Head}</div>
            ${g(2,m.s2Scroll)}
          </div>
          <div class="flyer-wt-general">${m.s2Gen}</div>
          <div class="flyer-wt-specific">
            <div class="flyer-wt-spec-tag">👉 For this question:</div>
            <div>${v(b.step2)}</div>
          </div>
        </div>

        <div class="flyer-wt-step">
          <div class="flyer-wt-step-head-row">
            <div class="flyer-wt-step-head" style="margin:0;">${m.s3Head}</div>
            ${g(3,m.s3Scroll)}
          </div>
          <div class="flyer-wt-general">${m.s3Gen}</div>
          <div class="flyer-wt-specific">
            <div class="flyer-wt-spec-tag">👉 For this question:</div>
            <div>${v(b.step3)}</div>
          </div>
        </div>

        <div class="flyer-wt-step flyer-wt-final">
          <div class="flyer-wt-step-head">${m.s4Head}</div>
          <div class="flyer-wt-specific" style="border-left-color:#15803d; background:#dcfce7;">
            <div><b>${v(b.step4)}</b></div>
          </div>
        </div>
      </div>
    `}let o="🎯 Step-by-Step Process",r=[];if((a==null?void 0:a.section)==="reading"){const u=ue(a);u==="A"?(o="🟢 TYPE A · Poster / Flyer Process",r=["<b>Read the question first</b> and underline the person’s 3–4 facts (age, day, resident?, first time?).","<b>IF choices are plans/courses:</b> cross out table rows that break those facts. <b>IF choices are prices/times:</b> lock onto the 1 matching row for the base price.","<b>ALWAYS read the tiny ※ / ただし notes all the way to the end</b> — especially anything inside parentheses <b>（…）</b> where exceptions hide!"]):u==="B"?(o="🔵 TYPE B · Email / Office Notice Process",r=["<b>Read the 1-line question first</b> (usually “What must you do?” or “When is the new deadline?”).","<b>Skip the polite greeting</b> and ignore <b>通常</b> (“normally”) — that’s the old rule / trap.","<b>Jump straight to</b> <b>しかし / ただし / つきましては / なお / 必ず / 締め切り / 〜てください</b> — the real rule is right there."]):u==="C"?(o="🟣 TYPE C · Underlined Line (＿＿線) Process",r=["<b>Jump straight to the underlined line</b> — don’t read the whole essay first!","<b>IF</b> the underline is <b>これ / それ / その〜</b> → read 1–2 sentences <b>right before</b> it. <b>IF</b> “Why?” (<b>なぜか</b>) → read 2 sentences <b>before &amp; after</b> (spot <b>から / ので / ため</b>).","Match the choice saying that <b>same idea in different words</b>, and cross out real-life advice the writer never mentioned."]):(o="🟠 TYPE D · No Underline / Main Idea Process",r=["<b>Read the VERY LAST PARAGRAPH first</b> (especially the last 1–2 lines: <b>〜と思う / 〜大切だ / 〜ではないだろうか</b>).","<b>Scan for turning words</b> (<b>しかし / でも / ところが / つまり</b>) — ignore <b>確かに / もちろん</b> setup lines (usually traps!).","Match the choice that <b>rephrases</b> the post-pivot line, cross out unmentioned real-life advice, and be suspicious of the longest outlier."])}else n==="v-m1"?(o="🎯 Vocab Section 1 · Reading Kanji Process",r=["<b>Solve 2-kanji words 1 kanji at a time:</b> pick the 1st kanji using an everyday word you know → cross out 2 wrong choices.","<b>Then pick the 2nd kanji</b> to lock the winner (knowing even 1 kanji turns it into a 1-in-2 choice!).","<b>Cross out standalone verb readings</b> (like <b>つく</b> from 着く or <b>でる</b> from 出る) stuck inside a 2-kanji word."]):n==="v-m2"?(o="🎯 Vocab Section 2 · Choosing Kanji Process",r=["<b>For 2-kanji words, check the 1st kanji by meaning</b> → cross out 2 wrong choices immediately.","<b>Check the 2nd kanji by meaning</b> → lock the final answer.","<b>If all 4 kanji look similar:</b> check the <b>left side</b> for a meaning hint (<b>車</b> = transport, <b>言</b> = speech, <b>氵</b> = water)."]):n==="v-m3"?(o="🎯 Vocab Section 3 · Fill-in-the-Blank Process",r=["Don’t translate each word alone — plug each choice into the phrase and <b>say it quietly in your head</b>.","Check what sounds natural with the particle and verb right beside the blank.","Use clue words in the first half of the sentence (cause, mood, or contrast)."]):n==="v-m4"?(o="🎯 Vocab Section 4 · Closest Meaning Process",r=["Read the underlined word in context and think of a <b>simpler everyday Japanese phrase</b> with the same meaning.","<b>Watch shared kanji carefully:</b> don’t auto-pick or auto-cross-out — always check real meaning (trap: 当然→自然; right: 変更→変える).","Plug your pick back into the original sentence to make sure it still means the same thing."]):n==="v-m5"?(o="🎯 Vocab Section 5 · Correct Usage Process",r=["<b>NEVER pick a sentence just because it translates okay into English!</b>","Ask: <i>“Would a Japanese speaker normally use a different, similar cousin word here?”</i>","Cross out the 3 cousin-word traps and pick the 1 sentence where the word sounds 100% natural."]):n==="g-m1"?(o="🎯 Grammar Section 1 · Fill-in-the-Blank Process",r=["<b>Look strictly at the words right before &amp; after the blank FIRST</b> — grammar form rules cut 2 choices immediately half the time.","Spot matching pairs: <b>もし〜たら</b>, <b>いくら〜ても</b>, <b>決して〜ない</b>, <b>せっかく〜のに</b>, <b>まるで〜ようだ</b>.","Read the full sentence to choose between the remaining 2 options by meaning."]):n==="g-m2"?(o="🎯 Grammar Section 2 · Star ★ Put in Order Process",r=["<b>Never try all 24 orders!</b> Lock <b>Slot 4 (last blank)</b> first using the words right after it.","Lock <b>Slot 1 (first blank)</b> next using the words right before it.","Snap the middle 2 pieces together and bubble whichever piece sits on <b>★</b>."]):n==="g-m3"?(o="🎯 Grammar Section 3 · Short Text Blanks Process",r=["Read <b>1 sentence before and 1 sentence after</b> the blank — don’t re-read the whole essay.","Check if it tests <b>この/その</b> (last sentence), a linking word (<b>しかし</b> vs <b>つまり</b>), or the writer’s viewpoint (<b>〜てきた</b> vs hearsay <b>そうです</b>)."]):n==="l-問題1"?(o="🎯 Listening Section 1 · What To Do First Process",r=["<b>Expect the 1st suggested action to be WRONG (85%)</b> — it’s usually already done or moved to later.","Lock onto time-order words: <b>まず</b>, <b>先に</b>, <b>AてからB</b> (answer = A), <b>Bの前にA</b> (answer = A).","Don’t blindly pick the last thing spoken — they often discuss later tasks at the end."]):n==="l-問題2"?(o="🎯 Listening Section 2 · Main Reason Process",r=["Skim the 4 printed choices during the pause to see how they differ.","Ignore early bait words that match a choice word-for-word.","Wait for the reversal (<b>いえ / 実は / でも / 一番は</b>) and match the <b>rephrased</b> reason."]):n==="l-問題3"?(o="🎯 Listening Section 3 · Main Idea (Blank Page) Process",r=["Don’t try to write down middle details.","Jot 2–3 quick words for the <b>Opening Topic</b> (1st sentence) and the <b>Closing Conclusion</b> (<b>つまり / 〜と思います</b>)."]):n==="l-問題4"?(o="🎯 Listening Section 4 · Picture (ONLY 3 Choices!)",r=["Find the <b>arrow (→)</b> in the picture (that person is speaking).","Ask: <b>Who physically does the action?</b> Speaker → <b>〜ましょうか / 〜てもいいですか</b>. Listener → <b>〜てくれませんか / 〜てもらえますか</b>.","<b>ONLY 3 choices (1, 2, 3) — NO choice 4!</b>"]):n==="l-問題5"?(o="🎯 Listening Section 5 · Quick Reply (ONLY 3 Choices!)",r=["<b>ONLY 3 choices (1, 2, 3) — NO choice 4!</b> Audio jumps right to the next question after choice 3.","<b>Kill repeated-word traps (86% wrong!):</b> cross out any reply that awkwardly repeats a key word from the prompt.","Trust your spoken ear — polite trailing refusals (<b>〜んですが… / 〜けど…</b>) and natural replies win."]):r=["Use the <b>✕</b> button to cross out wrong choices first.","If completely stuck inside the same section, avoid repeating your previous answer."];return`
    <div class="strategy-tip-banner">
      <div class="strategy-tip-title">${o}</div>
      <ol class="strategy-step-list">
        ${r.map(u=>`<li>${u}</li>`).join("")}
      </ol>
    </div>
  `}function Ue(){const a=ae(),s=[];for(const n of a){const i={};for(const o of n.questions)o.passageGroupId&&(o.passageText||o.passageTable)&&(i[o.passageGroupId]={passageTitle:o.passageTitle||null,passageStyle:o.passageStyle||"essay",passageText:o.passageText||null,passageTable:o.passageTable||null,passageNotes:o.passageNotes||null});for(const o of n.questions){const r=o.passageGroupId?i[o.passageGroupId]:null;s.push({...o,uid:`${e.level}-p${n.day}-q${o.qNum}`,paperDay:n.day,paperLabel:n.labelEn,passageTitle:o.passageTitle||(r==null?void 0:r.passageTitle)||null,passageStyle:o.passageStyle||(r==null?void 0:r.passageStyle)||"essay",passageText:o.passageText||(r==null?void 0:r.passageText)||null,passageTable:o.passageTable||(r==null?void 0:r.passageTable)||null,passageNotes:o.passageNotes||(r==null?void 0:r.passageNotes)||null})}}return s}function Ve(a){return e.store.qDeck||(e.store.qDeck={}),e.store.qDeck[a]||null}function rt(a,s){e.store.qDeck||(e.store.qDeck={});const n=e.store.qDeck[a]||{reps:0};e.store.qDeck[a]={result:s?"right":"wrong",reps:(n.reps||0)+1},G()}function ve(){e.qDeckTimerInterval&&(clearInterval(e.qDeckTimerInterval),e.qDeckTimerInterval=null)}function Ge(){const a=document.getElementById("qdeck-timer-val"),s=document.getElementById("qdeck-timer-box"),n=document.getElementById("qdeck-timer-fill"),i=e.qDeckRemaining,o=Math.max(1,e.qDeckTotalSec),r=Math.max(0,Math.min(100,i/o*100));a&&(a.textContent=ce(i)),s&&(s.classList.toggle("urgent",i<=10),s.classList.toggle("paused",!De())),n&&(n.style.width=`${r.toFixed(1)}%`,n.classList.toggle("warn",r<=40&&r>18),n.classList.toggle("danger",r<=18))}function _e(a=!1){ve();const s=e.qDeckQueue;if(!s.length)return;const n=s[e.qDeckCursor%s.length];if(e.qDeckRevealed)return;e.qDeckRevealed=!0,e.qDeckTimedOut=a;const i=e.qDeckSelected===n.answer;e.qDeckSessionTotal++,i&&e.qDeckSessionRight++,rt(n.uid,i),y()}function we(){ve(),se();const a=e.qDeckQueue;if(e.qDeckSelected=null,e.qDeckRevealed=!1,e.qDeckTimedOut=!1,e.qDeckStarSlots=[null,null,null,null],e.qDeckShowScript=!1,e.qDeckShowPivot=!1,e.qDeckEliminated={},e.activeStepHighlight=null,!a.length){e.qDeckTotalSec=45,e.qDeckRemaining=45;return}const s=a[e.qDeckCursor%a.length],n=ot(s);e.qDeckTotalSec=n,e.qDeckRemaining=n,e.qDeckTimerInterval=setInterval(()=>{if(e.activeTab!=="qdeck"||e.qDeckRevealed){ve();return}if(!De()){Ge();return}e.qDeckRemaining>0&&(e.qDeckRemaining--,Ge(),e.qDeckRemaining<=0&&_e(!0))},1e3)}const lt={A:{label:"TYPE A · Poster / Flyer",short:"TYPE A · Poster/Flyer",cls:"type-a"},B:{label:"TYPE B · Email / Notice",short:"TYPE B · Email/Notice",cls:"type-b"},C:{label:"TYPE C · Underlined Line",short:"TYPE C · Underlined",cls:"type-c"},D:{label:"TYPE D · No Underline",short:"TYPE D · No Underline",cls:"type-d"}};function ue(a){if(!a||a.section!=="reading")return null;const s=a.passageStyle||"essay",n=!!a.passageTable,i=a.passageText||"",o=a.prompt||"",r=s==="email"||s==="notice"||s==="memo"||/各位|お知らせ|締め切り|拝啓|お疲れ様/.test(i.slice(0,60));if(a.mondaiId==="r-m7"||n)return"A";if(r&&!/＿＿線|下線/.test(o))return"B";if(/＿＿線|下線|<u>/.test(o))return"C";for(const u of i.matchAll(/<u>([^<]+)<\/u>/g))if(u[1]&&o.includes(u[1]))return"C";return"D"}function fe(a=!0){let n=Ue().filter(i=>{if(e.qDeckFilter==="reading")return i.section==="reading";if(e.qDeckFilter==="reading-a")return ue(i)==="A";if(e.qDeckFilter==="reading-b")return ue(i)==="B";if(e.qDeckFilter==="reading-c")return ue(i)==="C";if(e.qDeckFilter==="reading-d")return ue(i)==="D";if(e.qDeckFilter==="grammar")return i.section==="grammar";if(e.qDeckFilter==="vocab")return i.section==="vocab";if(e.qDeckFilter==="listening")return i.section==="listening";if(e.qDeckFilter==="missed"){const o=Ve(i.uid);return o&&o.result==="wrong"}return!0});if(a){n=[...n];for(let i=n.length-1;i>0;i--){const o=Math.floor(Math.random()*(i+1));[n[i],n[o]]=[n[o],n[i]]}}e.qDeckQueue=n,e.qDeckCursor=0,e.activeTab==="qdeck"&&we()}function ct(){const a=ae();if(e.loadingExams||!a.length)return`<div class="hero-banner"><b>Loading JLPT ${e.level} Timed Question Deck...</b></div>`;const s=Ue();let n=0,i=0;const o={A:0,B:0,C:0,D:0};let r=0,u=0,b=0;for(const S of s){if(S.section==="reading"){i++;const M=ue(S);M&&o[M]++}else S.section==="grammar"?r++:S.section==="vocab"?u++:S.section==="listening"&&b++;const Q=Ve(S.uid);Q&&Q.result==="wrong"&&n++}const w=e.qDeckFilter==="reading"||e.qDeckFilter.startsWith("reading-"),m=e.qDeckQueue,t=m.length>0?m[e.qDeckCursor%m.length]:null,c=e.qDeckSessionTotal>0?Math.round(e.qDeckSessionRight/e.qDeckSessionTotal*100):null,d=w?`
      <div class="reading-subfilter-bar">
        <button type="button" class="rtype-pill ${e.qDeckFilter==="reading"?"active":""}" data-action="set-qdeck-filter" data-filter="reading">
          All Reading (${i})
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
    `:"",g=`
    <div class="deck-filter-bar">
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="all"?"active":""}" data-action="set-qdeck-filter" data-filter="all">
        🎲 Mix All (${s.length})
      </button>
      <button type="button" class="deck-filter-pill ${w?"active":""}" data-action="set-qdeck-filter" data-filter="reading">
        📖 Reading (${i})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="grammar"?"active":""}" data-action="set-qdeck-filter" data-filter="grammar">
        📝 Grammar (${r})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="vocab"?"active":""}" data-action="set-qdeck-filter" data-filter="vocab">
        漢字 Vocab (${u})
      </button>
      <button type="button" class="deck-filter-pill ${e.qDeckFilter==="listening"?"active":""}" data-action="set-qdeck-filter" data-filter="listening">
        🎧 Listening (${b})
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
        ${g}
        <div class="hero-banner" style="text-align:center; padding:1.75rem 1.2rem;">
          <h2 style="margin:0 0 0.5rem;">🎉 No missed questions in this filter yet!</h2>
          <p style="font-size:0.88rem; color:var(--ink-muted); margin:0 0 1rem;">
            Pick <b>Mix All</b> or any section filter above to start timed question-by-question practice.
          </p>
          <button class="btn-primary" data-action="set-qdeck-filter" data-filter="all">Start Mix All (${s.length} Qs)</button>
        </div>
      </div>
    `;const q=e.qDeckRevealed,f=e.qDeckSelected,h=Math.max(0,Math.min(100,e.qDeckRemaining/Math.max(1,e.qDeckTotalSec)*100)),x=h<=18?"danger":h<=40?"warn":"",R=/(しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※)/g,J=/(つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)/g,l=/(確かに|たしかに|もちろん|通常|しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※|つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)/g;function k(S){return S?String(S).split(/(<u>[\s\S]*?<\/u>)/g).map(M=>M.startsWith("<u>")&&M.endsWith("</u>")?E(M):M.split(l).filter(Boolean).map(P=>/^(確かに|たしかに|もちろん|通常)$/.test(P)?`<mark class="pivot-trap">${E(P)}</mark>`:/^(しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※)$/.test(P)?`<mark class="pivot-turn">${E(P)}</mark>`:/^(つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)$/.test(P)?`<mark class="pivot-ans-word">${E(P)}</mark>`:E(P)).join("")).join(""):""}function C(S){return S?(R.lastIndex=0,J.lastIndex=0,R.test(S)||J.test(S)):!1}function B(S,Q,M=!1){if(!S)return"";if(!Q)return E(S);const P=String(S).match(/[^。！？\n]+[。！？]?|\n+/g)||[String(S)],F=(()=>{for(let A=P.length-1;A>=0;A--)if(P[A].trim())return A;return-1})();return P.map((A,O)=>{if(!A.trim())return A.replace(/\n/g,"<br/>");R.lastIndex=0;const Y=R.exec(A);if(Y){const K=A.slice(0,Y.index),ee=Y[0],be=A.slice(Y.index+ee.length),Ae=(K.match(/<u>/g)||[]).length,ie=(K.match(/<\/u>/g)||[]).length;return Ae===ie?`${k(K)}<mark class="pivot-turn">${E(ee)}</mark><span class="pivot-answer-zone">${k(be)}</span>`:`<span class="pivot-answer-zone">${k(A)}</span>`}return J.lastIndex=0,J.test(A)?`<span class="pivot-answer-zone">${k(A)}</span>`:M&&O===F?`<span class="pivot-answer-zone">${k(A)}</span>`:k(A)}).join("")}const I=e.activeStepHighlight,X=xe(t),j=I&&I.targetKey===t.uid&&X?I.step:null,L=X?X.kind:"A",U=j?Re(X,j):[],Z=j===1,V=j===2,p=j===3,$=L==="A"&&V||L!=="A"&&(V||p),T=L==="A"&&p||L!=="A"&&(V||p);let D="";if(t.passageText||t.passageTable){const S=t.section==="reading"&&e.qDeckShowPivot,Q=`${t.passageText||""}
${t.passageNotes||""}`,M=S&&!C(Q),P=t.section==="reading"?ue(t):null,F=P?lt[P]:null,A=t.section==="reading"?`
      <div class="pivot-toolbar">
        <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
          ${F?`<span class="rtype-card-badge ${F.cls}">${F.label}</span>`:""}
          <button type="button" class="btn-pivot-hint ${S?"active":""}" data-action="qdeck-toggle-pivot">
            🔍 ${S?"Hide Pivot Hint":"Pivot Hint"}
          </button>
        </div>
        ${S?`<span class="pivot-legend">
                <span class="pl-chip pl-trap">Setup</span>
                <span class="pl-chip pl-turn">Pivot / ※</span>
                <span class="pl-chip pl-ans">Answer Zone</span>
              </span>`:""}
      </div>
    `:"",O=t.passageTitle?`<div class="passage-title-bar">${E(t.passageTitle)}</div>`:"",K=(P==="D"?(t.passageText||"").replace(/<\/?u>/g,""):t.passageText||"").split(/\n\n+/).filter(Boolean),ee=K.map((ie,Ce)=>{const oe=Ce===K.length-1&&!t.passageNotes;return`<p class="passage-paragraph">${$?ne(ie,U,Me=>B(Me,S,M&&oe)):B(ie,S,M&&oe)}</p>`}).join("");let be="";if(t.passageTable){const ie=t.passageTable.headers.map(oe=>`<th class="${L==="A"&&V&&Pe(oe,U)?"step-spot-cell":""}">${L==="A"&&V?ne(oe,U):E(oe)}</th>`).join(""),Ce=t.passageTable.rows.map(oe=>`<tr>${oe.map(ge=>`<td class="${L==="A"&&V&&Pe(ge,U)?"step-spot-cell":""}">${L==="A"&&V?ne(ge,U):E(ge)}</td>`).join("")}</tr>`).join("");be=`
        ${L==="A"&&V?le(2,"qdeck-flyer-wt","A"):""}
        <div id="qdeck-table-wrap" class="info-table-wrap ${L==="A"&&V?"step-spot-focus":""}">
          <table class="info-table"><thead><tr>${ie}</tr></thead><tbody>${Ce}</tbody></table>
        </div>
      `}const Ae=t.passageNotes?`${L==="A"&&p?le(3,"qdeck-flyer-wt","A"):""}<div id="qdeck-notes-box" class="passage-notes ${L==="A"&&p?"step-spot-focus":""}">${T?ne(t.passageNotes,U,ie=>B(ie,S,M)):B(t.passageNotes,S,M)}</div>`:"";D=`
      ${A}
      ${L!=="A"&&(V||p)?le(j,"qdeck-flyer-wt",L):""}
      <div id="qdeck-passage-box" class="reading-passage-box style-${t.passageStyle||"essay"} ${L!=="A"&&(V||p)?"step-spot-focus":""}" style="margin-top:0.35rem;">
        ${O}
        ${ee}
        ${be}
        ${Ae}
      </div>
    `}let N="";if(t.section==="listening"){const S=e.playingQuestion===t.uid,Q=q||e.qDeckShowScript,M=t.audioFile||`./audio/d${t.paperDay}-q${t.qNum}.mp3`,P=(t.dialogue||[]).map(F=>`
        <div class="dialogue-line">
          <span class="speaker-tag">${F.speaker==="M"?"男 (Male)":"女 (Female)"}</span>
          ${E(F.text)}
        </div>
      `).join("");N=`
      <div class="listening-box" style="margin-top:0.35rem;">
        <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
          🎧 <b>状況：</b>${E(t.listeningIntro)}
        </div>
        <div class="listening-controls">
          <button class="btn-audio ${S?"playing":""}" data-action="qdeck-play-audio">
            ${S?"⏹ 音声を停止 (Stop)":"▶ 音声を再生 (Play MP3)"}
          </button>
          <audio controls preload="none" src="${v(M)}" style="height:32px; max-width:230px;"></audio>
          <button class="btn-secondary" data-action="qdeck-toggle-script">
            ${Q?"隠す (Hide Text)":"📖 スクリプト (Script)"}
          </button>
        </div>
        ${Q?`<div class="dialogue-transcript">${P}</div>`:""}
      </div>
    `}let W="";if(t.type==="star"){const S=e.qDeckStarSlots||[null,null,null,null],Q=[0,1,2,3].map(P=>{const F=P+1===t.starPosition,A=S[P],O=A!=null?`${A+1}. ${t.options[A]}`:F?"★":`Slot ${P+1}`;return`<span class="star-slot ${F?"is-star":""}" data-action="qdeck-clear-star" data-slot="${P}">${v(O)}</span>`}).join(""),M=t.options.map((P,F)=>`<button class="btn-secondary" style="padding:0.2rem 0.5rem; font-size:0.78rem;" data-action="qdeck-add-star" data-optidx="${F}">+${F+1}: ${v(P)}</button>`).join(" ");W=`
      <div class="star-builder-box">
        <div style="font-size:0.74rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.28rem;">
          ★ Scramble Helper (Lock Right/Left boundary first; Slot ${t.starPosition} is ★):
        </div>
        <div class="star-slots-row">
          <span>${E(t.prefix)}</span>
          ${Q}
          <span>${E(t.suffix)}</span>
        </div>
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
          ${M}
          <button class="btn-secondary" style="padding:0.2rem 0.5rem; font-size:0.72rem;" data-action="qdeck-reset-star">Clear</button>
        </div>
      </div>
    `}const H=t.options.every(S=>S.length<=16)?"compact-grid":"",_=t.options.map((S,Q)=>{var O;const M=f===Q,P=!q&&!!((O=e.qDeckEliminated)!=null&&O[Q]);let F=M?"selected":P?"eliminated":"";q&&(Q===t.answer?F="graded-correct":M&&Q!==t.answer&&(F="graded-wrong"));const A=t.mondaiId==="v-m1"?v(S):E(S);return`
        <div class="option-row ${F}">
          <button type="button" class="option-bubble" data-action="qdeck-select-option" data-optidx="${Q}">
            ${Q+1}
          </button>
          <div class="option-text">${A}</div>
          ${q?Q===t.answer?'<span class="badge badge-pass">✓ 正解</span>':M?'<span class="badge badge-fail">✗ 選択</span>':"":`<div class="option-actions">
                  <button
                    type="button"
                    class="option-elim-btn ${P?"active":""}"
                    data-action="qdeck-toggle-elim"
                    data-optidx="${Q}"
                    title="${P?"Restore choice":"Cross out / eliminate choice"}"
                    aria-label="${P?"Restore choice":"Eliminate choice"} ${Q+1}"
                  >${P?"↺":"✕"}</button>
                  <button type="button" class="option-select-Action" data-action="qdeck-select-option" data-optidx="${Q}">
                    ${M?"✓ Picked":"Pick"}
                  </button>
                </div>`}
        </div>
      `}).join("");let pe="";if(q){const S=f===t.answer,Q=t.optionReasons||[],M=t.options.map((F,A)=>{const O=A===t.answer,Y=f===A&&!O,K=O?"elim-correct":Y?"elim-user-wrong":"",ee=Y?' <span class="badge badge-fail" style="margin-left:0.3rem;">✗ Your Pick</span>':O&&f===A?' <span class="badge badge-pass" style="margin-left:0.3rem;">✓ Your Pick</span>':"";return`
          <div class="elimination-item ${K}">
            <div><b>Choice ${A+1}: 「${v(F.replace(/<\/?u>/g,""))}」</b>${ee}</div>
            <div style="margin-top:0.15rem; color:#27272a;">${v(Q[A]||(O?"✓ Correct answer.":"✗ Distractor."))}</div>
          </div>
        `}).join(""),P=e.qDeckTimedOut?S?`⏱ Time's Up — ✓ Your pick (${f+1}) was CORRECT!`:`⏱ Time's Up! Correct Answer: Choice ${t.answer+1}`:S?`✓ Correct! (正解：選択肢 ${t.answer+1})`:f!=null?`✗ Incorrect (You picked ${f+1} · Correct Answer: Choice ${t.answer+1})`:`👁 Answer Revealed — Correct Answer: Choice ${t.answer+1}`;pe=`
      <div class="explanation-box ${S?"is-correct":"is-wrong"}" style="margin-top:0.85rem;">
        <div style="font-size:0.94rem; margin-bottom:0.35rem;"><b>${P}</b></div>
        <div>${v(t.explanation)}</div>
        ${Ye(t,{targetKey:t.uid,returnId:"qdeck-flyer-wt",promptId:"qdeck-prompt-row",passageId:"qdeck-passage-box",tableId:"qdeck-table-wrap",notesId:"qdeck-notes-box"})}
        <div class="elimination-list">
          <div class="elimination-title">🔍 Why Choices 1–${t.options.length} Are Right or Wrong:</div>
          ${M}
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
      ${g}

      <div class="qdeck-topbar">
        <div class="qdeck-top-meta">
          <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
            <span class="badge badge-not-started">#${e.qDeckCursor%m.length+1} / ${m.length}</span>
            <span style="font-size:0.78rem; font-weight:800; color:var(--ink);">
              ${e.level} Paper #${t.paperDay} · Q${t.qNum} (${v(t.mondaiId.toUpperCase())})
            </span>
            ${c!==null?`<span class="badge ${c>=63?"badge-pass":"badge-progress"}">Session: ${e.qDeckSessionRight}/${e.qDeckSessionTotal} (${c}%)</span>`:""}
          </div>
          <div id="qdeck-timer-box" class="timer-box ${e.qDeckRemaining<=10?"urgent":""}" title="Target exam pace for this question (auto-pauses if you open jpdb.io)">
            <span>⏱</span>
            <span id="qdeck-timer-val">${ce(e.qDeckRemaining)}</span>
            <span style="font-size:0.72rem; opacity:0.75; font-weight:600;">/ ${ce(e.qDeckTotalSec)}</span>
          </div>
        </div>
        <div class="qdeck-timer-track">
          <div id="qdeck-timer-fill" class="qdeck-timer-fill ${x}" style="width:${h.toFixed(1)}%;"></div>
        </div>
      </div>

      <div class="qdeck-card">
        <div class="mondai-header" style="margin:0 0 0.7rem; font-size:0.84rem; padding:0.45rem 0.65rem;">
          ${E(t.mondaiTitle)}
        </div>

        ${D}
        ${N}

        ${Z?le(1,"qdeck-flyer-wt",L):""}
        <div id="qdeck-prompt-row" class="question-prompt-row ${Z?"step-spot-focus":""}" style="margin-top:0.5rem;">
          <span class="q-number-box">Q</span>
          <div class="q-prompt-text">${Z?ne(t.prompt,U):E(t.prompt)}</div>
        </div>

        ${W}

        <div class="options-list ${H}">
          ${_}
        </div>

        ${pe}
      </div>

      ${q?`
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
            ${f!=null?`✓ Finish & Check (Choice ${f+1})`:"👁 Finish & Reveal Answer"}
          </button>
        </div>
      `}
    </div>
  `}function dt(){if(!e.showBackupModal)return"";const a=btoa(unescape(encodeURIComponent(JSON.stringify(e.store))));return`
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
        <textarea id="backup-code-box" rows="3" style="width:100%; font-family:monospace; font-size:0.76rem; padding:0.45rem; border-radius:4px;">${v(a)}</textarea>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-jpdb" data-action="copy-backup">📋 Copy Backup Code</button>
          <button class="btn-jpdb secondary" data-action="restore-backup">📥 Restore from Code in Box</button>
        </div>
      </div>
    </div>
  `}function y(){const a=document.getElementById("app");if(!a)return;let s="";e.activeTab==="exam"&&e.currentExamDay?s=st():e.activeTab==="qdeck"?s=ct():e.activeTab==="deck"?s=it():e.activeTab==="progress"?s=nt():s=at(),a.innerHTML=`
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

    ${dt()}
  `}document.addEventListener("click",a=>{var o,r,u,b,w,m;if(a.target.closest(".jp-word, a.btn-jpdb")){a.stopPropagation();return}const n=a.target.closest("[data-action]");if(!n)return;const i=n.getAttribute("data-action");if(i==="switch-level"){const t=(n.getAttribute("data-level")||"N3").toUpperCase();if(t===e.level)return;me(),ve(),se(),e.level=t;try{localStorage.setItem(Ne,t);const c=new URL(window.location.href);c.searchParams.set("level",t.toLowerCase()),window.history.replaceState({},"",c.toString())}catch{}e.store=Oe(t),e.currentExamDay=null,e.deckQueue=[],e.qDeckQueue=[],e.activeTab==="exam"&&(e.activeTab="daily"),ze(t),e.activeTab==="deck"&&Ie(t),e.activeTab==="qdeck"&&e.examsByLevel[t]&&(fe(!0),y());return}if(i==="share-level-link"){const t=e.level==="N3"?"n4":"n3",c=`${window.location.origin}${window.location.pathname}?level=${t}`;(o=navigator.clipboard)==null||o.writeText(c),alert(`Copied direct ${t.toUpperCase()} link to clipboard:
${c}

Send this to your friend—it will open directly on the ${t.toUpperCase()} exam papers with his own independent progress!`);return}if(i==="switch-tab"){const t=n.getAttribute("data-tab");me(),ve(),se(),e.activeWordPopup=null,e.activeTab=t,t==="deck"?Ie(e.level):t==="qdeck"&&(e.qDeckQueue.length?e.qDeckRevealed||we():fe(!0)),window.scrollTo({top:0,behavior:"smooth"}),y();return}if(i==="set-qdeck-filter"){e.qDeckFilter=n.getAttribute("data-filter")||"all",fe(!0),window.scrollTo({top:0,behavior:"smooth"}),y();return}if(i==="shuffle-qdeck"){fe(!0),window.scrollTo({top:0,behavior:"smooth"}),y();return}if(i==="qdeck-select-option"){if(e.qDeckRevealed)return;const t=Number(n.getAttribute("data-optidx"));e.qDeckSelected===t?e.qDeckSelected=null:(e.qDeckSelected=t,(r=e.qDeckEliminated)!=null&&r[t]&&delete e.qDeckEliminated[t]),y();return}if(i==="qdeck-toggle-elim"){if(e.qDeckRevealed)return;const t=Number(n.getAttribute("data-optidx"));e.qDeckEliminated||(e.qDeckEliminated={}),e.qDeckEliminated[t]?delete e.qDeckEliminated[t]:(e.qDeckEliminated[t]=!0,e.qDeckSelected===t&&(e.qDeckSelected=null)),y();return}if(i==="qdeck-finish"){_e(!1);return}if(i==="qdeck-next"){const t=e.qDeckQueue;if(!t.length)return;e.qDeckCursor=(e.qDeckCursor+1)%t.length,we(),window.scrollTo({top:0,behavior:"smooth"}),y();return}if(i==="qdeck-prev"){const t=e.qDeckQueue;if(!t.length)return;e.qDeckCursor=(e.qDeckCursor-1+t.length)%t.length,we(),window.scrollTo({top:0,behavior:"smooth"}),y();return}if(i==="qdeck-add-star"){if(e.qDeckRevealed)return;const t=Number(n.getAttribute("data-optidx")),c=[...e.qDeckStarSlots||[null,null,null,null]],d=c.findIndex(g=>g==null);if(d!==-1&&!c.includes(t)){c[d]=t,e.qDeckStarSlots=c;const g=e.qDeckQueue[e.qDeckCursor%Math.max(1,e.qDeckQueue.length)];g&&c[g.starPosition-1]!==null&&(e.qDeckSelected=c[g.starPosition-1]),y()}return}if(i==="qdeck-clear-star"){if(e.qDeckRevealed)return;const t=Number(n.getAttribute("data-slot"));e.qDeckStarSlots&&(e.qDeckStarSlots[t]=null),y();return}if(i==="qdeck-reset-star"){if(e.qDeckRevealed)return;e.qDeckStarSlots=[null,null,null,null],y();return}if(i==="qdeck-toggle-script"){e.qDeckShowScript=!e.qDeckShowScript,y();return}if(i==="qdeck-toggle-pivot"){e.qDeckShowPivot=!e.qDeckShowPivot,y();return}if(i==="show-flyer-step"){const t=n.getAttribute("data-targetkey"),c=Number(n.getAttribute("data-step")),d=n.getAttribute("data-scrollid"),g=n.getAttribute("data-returnid"),q=e.activeStepHighlight;if(q&&q.targetKey===t&&q.step===c){e.activeStepHighlight=null,y();return}e.activeStepHighlight={targetKey:t,step:c,returnId:g},y(),d&&setTimeout(()=>{const f=document.getElementById(d);if(!f)return;(f.querySelector(".step-spot-mark")||f).scrollIntoView({behavior:"smooth",block:"center"})},30);return}if(i==="clear-step-highlight"){e.activeStepHighlight=null,y();return}if(i==="scroll-to-el"){const t=n.getAttribute("data-target");if(t){const c=document.getElementById(t);c&&c.scrollIntoView({behavior:"smooth",block:"start"})}return}if(i==="qdeck-play-audio"){const t=e.qDeckQueue,c=t.length?t[e.qDeckCursor%t.length]:null;if(!c)return;if(e.playingQuestion===c.uid){se(),y();return}se(),e.playingQuestion=c.uid,y(),Ke().then(()=>{if(e.playingQuestion!==c.uid)return;const d=c.audioFile||`./audio/d${c.paperDay}-q${c.qNum}.mp3`,g=new Audio(d);te=g,g.onended=()=>{e.playingQuestion===c.uid&&(e.playingQuestion=null,te=null,y())},g.onerror=()=>{e.playingQuestion=null,te=null,e.qDeckShowScript=!0,y()},g.play().catch(()=>{e.playingQuestion=null,te=null,e.qDeckShowScript=!0,y()})});return}if(i==="toggle-deck-view-mode"){const t=(u=e.deckQueue[e.deckCursor%Math.max(1,e.deckQueue.length)])==null?void 0:u.w;if(e.deckViewMode=e.deckViewMode==="card"?"table":"card",de(!1),t&&e.deckQueue.length){const c=e.deckQueue.findIndex(d=>d.w===t);c!==-1&&(e.deckCursor=c)}y();return}if(i==="toggle-hide-katakana"){e.deckHideKatakana=!e.deckHideKatakana,de(!1),y();return}if(i==="toggle-mask-reading"){e.tableMaskReading=!e.tableMaskReading,y();return}if(i==="toggle-mask-meaning"){e.tableMaskMeaning=!e.tableMaskMeaning,y();return}if(i==="reveal-masked-cell"){n.classList.toggle("revealed");return}if(i==="rate-table-row"){const t=n.getAttribute("data-cid"),c=n.getAttribute("data-word"),d=n.getAttribute("data-status");if(t&&d){const g={id:t,w:c||t},f=he(g)===d?"new":d;ke(g,f);const h=document.getElementById(`tbl-row-${t}`);h&&(h.classList.remove("row-struggling","row-reviewing","row-mastered"),f==="struggling"?h.classList.add("row-struggling"):f==="reviewing"?h.classList.add("row-reviewing"):f==="mastered"&&h.classList.add("row-mastered"),h.querySelectorAll(".mini-rate-btn").forEach(x=>{x.classList.toggle("active",x.getAttribute("data-status")===f)}))}return}if(i==="flip-anki-card"){if(!e.deckFlipped)e.deckFlipped=!0;else{const t=e.deckQueue;t.length>0&&(e.deckCursor=(e.deckCursor+1)%t.length,e.deckSessionReviewed++),e.deckFlipped=!1}y();return}if(i==="rate-anki-card"){const t=n.getAttribute("data-rating"),c=e.deckQueue;if(!c.length)return;const d=e.deckCursor%c.length,g=c[d];if(e.deckSessionReviewed++,t==="again"){ke(g,"struggling"),c.splice(d,1);const q=Math.min(c.length,d+5);c.splice(q,0,g),c.length>0&&(e.deckCursor=d%c.length)}else t==="good"?(ke(g,"reviewing"),e.deckCursor=(d+1)%c.length):t==="easy"&&(ke(g,"mastered"),e.deckHideMastered&&e.deckFilter!=="weak"?(c.splice(d,1),c.length>0&&(e.deckCursor=d%c.length)):e.deckCursor=(d+1)%c.length);e.deckFlipped=!1,y();return}if(i==="set-deck-filter"){e.deckFilter=n.getAttribute("data-filter")||"all",de(!1),y();return}if(i==="toggle-hide-mastered"){e.deckHideMastered=!e.deckHideMastered,de(!1),y();return}if(i==="shuffle-deck"){de(!0),y();return}if(i==="prev-anki-card"){const t=e.deckQueue;if(!t.length)return;e.deckCursor=(e.deckCursor-1+t.length)%t.length,e.deckFlipped=!1,y();return}if(i==="next-anki-card"){const t=e.deckQueue;if(!t.length)return;e.deckCursor=(e.deckCursor+1)%t.length,e.deckFlipped=!1,y();return}if(i==="open-exam"){const t=Number(n.getAttribute("data-day"));e.currentExamDay=t,e.activeTab="exam",e.showJumpDrawer=!1,e.activeWordPopup=null;const c=z(t);e.activeBooklet=c.lastBooklet||1,je(t),y(),c.status==="in_progress"&&c.lastQuestion>1?setTimeout(()=>{const d=document.getElementById(`q-block-${c.lastQuestion}`);d&&d.scrollIntoView({behavior:"smooth",block:"center"})},60):window.scrollTo({top:0,behavior:"smooth"});return}if(i==="switch-booklet"){const t=Number(n.getAttribute("data-booklet"))||1;if(se(),e.activeBooklet=t,e.currentExamDay){const c=z(e.currentExamDay);c.lastBooklet=t,G()}window.scrollTo({top:0,behavior:"smooth"}),y();return}if(i==="pause-and-exit"){me(),se(),e.activeWordPopup=null,e.activeTab="daily",window.scrollTo({top:0,behavior:"smooth"}),y();return}if(i==="toggle-jump-drawer"){e.showJumpDrawer=!e.showJumpDrawer,y();return}if(i==="jump-to-q"){const t=Number(n.getAttribute("data-qnum"));if(e.showJumpDrawer=!1,e.currentExamDay){const c=Ee(e.currentExamDay),d=c==null?void 0:c.questions.find(g=>g.qNum===t);if((c==null?void 0:c.format)==="full"&&(d!=null&&d.booklet)){e.activeBooklet=d.booklet;const g=z(e.currentExamDay);g.lastBooklet=d.booklet,G()}}y(),setTimeout(()=>{const c=document.getElementById(`q-block-${t}`);c&&c.scrollIntoView({behavior:"smooth",block:"center"})},30);return}if(i==="select-option"){const t=Number(n.getAttribute("data-qnum")),c=Number(n.getAttribute("data-optidx"));if(!e.currentExamDay)return;const d=z(e.currentExamDay);if(d.status==="completed")return;d.answers[t]===c?delete d.answers[t]:(d.answers[t]=c,(w=(b=d.eliminated)==null?void 0:b[t])!=null&&w[c]&&delete d.eliminated[t][c]),d.lastQuestion=t,d.status="in_progress",e.activeWordPopup=null,G(),y();return}if(i==="toggle-elim-option"){const t=Number(n.getAttribute("data-qnum")),c=Number(n.getAttribute("data-optidx"));if(!e.currentExamDay)return;const d=z(e.currentExamDay);if(d.status==="completed")return;d.eliminated||(d.eliminated={}),d.eliminated[t]||(d.eliminated[t]={}),d.eliminated[t][c]?delete d.eliminated[t][c]:(d.eliminated[t][c]=!0,d.answers[t]===c&&delete d.answers[t]),d.status="in_progress",G(),y();return}if(i==="add-star-frag"){const t=Number(n.getAttribute("data-qnum")),c=Number(n.getAttribute("data-optidx")),d=z(e.currentExamDay);if(d.status==="completed")return;const g=d.starSlots[t]?[...d.starSlots[t]]:[null,null,null,null],q=g.findIndex(f=>f==null);if(q!==-1&&!g.includes(c)){g[q]=c,d.starSlots[t]=g;const h=ae().find(R=>R.day===e.currentExamDay),x=h==null?void 0:h.questions.find(R=>R.qNum===t);x&&g[x.starPosition-1]!==null&&(d.answers[t]=g[x.starPosition-1]),d.lastQuestion=t,G(),y()}return}if(i==="clear-star-slot"){const t=Number(n.getAttribute("data-qnum")),c=Number(n.getAttribute("data-slot")),d=z(e.currentExamDay);if(d.status==="completed"||!d.starSlots[t])return;d.starSlots[t][c]=null,G(),y();return}if(i==="reset-star"){const t=Number(n.getAttribute("data-qnum")),c=z(e.currentExamDay);if(c.status==="completed")return;delete c.starSlots[t],G(),y();return}if(i==="play-audio"){const t=Number(n.getAttribute("data-qnum")),d=ae().find(q=>q.day===e.currentExamDay),g=d==null?void 0:d.questions.find(q=>q.qNum===t);g&&tt(g);return}if(i==="toggle-script"){const t=Number(n.getAttribute("data-qnum"));e.openTranscripts[t]=!e.openTranscripts[t],y();return}if(i==="grade-exam"){if(!e.currentExamDay)return;const c=ae().find(q=>q.day===e.currentExamDay),d=z(c.day),g=Object.keys(d.answers).length;if(g<c.totalQuestions&&!window.confirm(`You have answered ${g} of ${c.totalQuestions} questions.

If you just want to take a break and continue later today, tap Cancel and use "Save & Exit".

Grade ${e.level} Day ${c.day} paper now?`))return;me(),se(),d.status="completed",d.score=Ze(c,d.answers),d.completedAt=new Date().toISOString(),G(),window.scrollTo({top:0,behavior:"smooth"}),y();return}if(i==="reset-day"){const t=Number(n.getAttribute("data-day"));if(!window.confirm(`Reset all answers and timer for ${e.level} Day ${t}?`))return;delete e.store.days[t],G(),e.activeTab==="exam"&&e.currentExamDay===t&&je(t),y();return}if(i==="toggle-backup-modal"){e.showBackupModal=!e.showBackupModal,y();return}if(i==="copy-backup"){const t=document.getElementById("backup-code-box");t&&(t.select(),(m=navigator.clipboard)==null||m.writeText(t.value),alert("Backup code copied to clipboard!"));return}if(i==="restore-backup"){const t=document.getElementById("backup-code-box");if(!t||!t.value.trim())return;try{const c=JSON.parse(decodeURIComponent(escape(atob(t.value.trim()))));c&&c.days&&(e.store=c,G(),e.showBackupModal=!1,y(),alert("Progress restored successfully!"))}catch{alert("Invalid backup code.")}}});document.addEventListener("keydown",a=>{var s,n,i,o,r,u;e.activeTab!=="deck"||e.showBackupModal||a.target&&(a.target.tagName==="INPUT"||a.target.tagName==="TEXTAREA")||(a.code==="Space"?(a.preventDefault(),(s=document.querySelector('[data-action="flip-anki-card"]'))==null||s.click()):a.key==="1"?(n=document.querySelector('[data-rating="again"]'))==null||n.click():a.key==="2"?(i=document.querySelector('[data-rating="good"]'))==null||i.click():a.key==="3"?(o=document.querySelector('[data-rating="easy"]'))==null||o.click():a.key==="ArrowRight"?(r=document.querySelector('[data-action="next-anki-card"]'))==null||r.click():a.key==="ArrowLeft"&&((u=document.querySelector('[data-action="prev-anki-card"]'))==null||u.click()))});ze(e.level);
