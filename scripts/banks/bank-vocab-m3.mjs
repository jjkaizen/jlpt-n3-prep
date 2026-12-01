// Curated JLPT N3 問題3 文脈規定 (Context Vocabulary) Bank — 121 Questions (11 Papers × 11 Qs)
// Balanced per 11-question paper: 4 nouns, 3 verbs, 2 adverbs, 1 adjective, 1 katakana loanword.

export const CURATED_M3_CONTEXT = [
  // ==================== PAPER 1 (Q1–Q11) ====================
  {
    sentence: "初めて彼女に会ったとき、話し方が丁寧でとても良い（　　）を受けた。",
    options: ["様子", "間隔", "姿勢", "印象"],
    answer: 3,
    posGroup: "noun",
    optionGlossary: [
      "様子（ようす）= state / appearance / situation",
      "間隔（かんかく）= interval / spacing",
      "姿勢（しせい）= posture / attitude",
      "印象（いんしょう）= impression"
    ],
    explanation: "\"When I met her for the first time, her polite way of speaking gave me a very good impression.\" 「良い印象を受ける」 means to get a good impression; 様子, 姿勢, and 間隔 cannot be used with 良い〜を受ける."
  },
  {
    sentence: "昨日は山登りでとても疲れていたので、布団に入ったら朝まで（　　）眠れた。",
    options: ["うっかり", "ぐっすり", "ふらふら", "がらがら"],
    answer: 1,
    posGroup: "adverb",
    optionGlossary: [
      "うっかり = carelessly / absentmindedly",
      "ぐっすり = soundly / deeply (sleeping)",
      "ふらふら = dizzy / unsteady on one's feet",
      "がらがら = nearly empty / rattling"
    ],
    explanation: "\"Because I was exhausted from climbing a mountain yesterday, once I got into my futon I slept soundly until morning.\" 「ぐっすり眠る」 describes deep, restful sleep; ふらふら, がらがら, and うっかり do not modify 眠る in this way."
  },
  {
    sentence: "地震や火事が起きたときは、慌てずに係員の指示に（　　）避難してください。",
    options: ["逆らって", "慣れて", "従って", "頼って"],
    answer: 2,
    posGroup: "verb",
    optionGlossary: [
      "逆らって（さからって）= defying / going against",
      "慣れて（なれて）= getting used to",
      "従って（したがって）= following / obeying",
      "頼って（たよって）= relying on / depending on"
    ],
    explanation: "\"When an earthquake or fire occurs, please stay calm and evacuate following the staff's instructions.\" 「指示に従う」 means to follow instructions; 頼って (depend on), 逆らって (disobey), and 慣れて (get used to) do not fit emergency evacuation instructions."
  },
  {
    sentence: "彼は観察力がとても（　　）ので、他の人が見落とすような小さな変化にもすぐ気づく。",
    options: ["怪しい", "鋭い", "惜しい", "貧しい"],
    answer: 1,
    posGroup: "adj",
    optionGlossary: [
      "怪しい（あやしい）= suspicious / doubtful",
      "鋭い（するどい）= sharp / keen",
      "惜しい（おしい）= regrettable / close",
      "貧しい（まずしい）= poor / impoverished"
    ],
    explanation: "\"Because his powers of observation are very keen, he immediately notices small changes that others overlook.\" 「観察力が鋭い」 means sharp observation; 貧しい (poor), 怪しい (suspicious), and 惜しい (close/regrettable) do not collocate positively with 観察力."
  },
  {
    sentence: "久しぶりに家族全員が集まり、大きな食卓を（　　）ながら楽しく食事をした。",
    options: ["通し", "囲み", "越え", "包み"],
    answer: 1,
    posGroup: "verb",
    optionGlossary: [
      "通し（とおし）= letting through / passing",
      "囲み（かこみ）= surrounding / gathering around",
      "越え（こえ）= crossing over / exceeding",
      "包み（つつみ）= wrapping"
    ],
    explanation: "\"The whole family got together for the first time in a long while and enjoyed a meal sitting around a big dining table.\" 「食卓を囲む」 is the idiomatic collocation for gathering around a table; 通し, 包み, and 越え make no sense with 食卓."
  },
  {
    sentence: "引っ越し用の段ボール箱の中に、本や雑誌が隙間なく（　　）詰まっている。",
    options: ["ぎっしり", "すっかり", "ぴったり", "すっきり"],
    answer: 0,
    posGroup: "adverb",
    optionGlossary: [
      "ぎっしり = tightly packed / crammed full",
      "すっかり = completely / thoroughly",
      "ぴったり = fittingly / right on the dot",
      "すっきり = refreshed / neat and clear"
    ],
    explanation: "\"Inside the moving cardboard box, books and magazines are packed tightly with no gaps.\" 「隙間なくぎっしり詰まる」 describes things crammed full; ぴったり means an exact match/fit, すっきり means refreshed, and すっかり means completely changed."
  },
  {
    sentence: "クイズの答えがどうしてもわからなかったので、司会者にもう一つ（　　）を出してもらった。",
    options: ["イメージ", "タイトル", "ヒント", "アイディア"],
    answer: 2,
    posGroup: "katakana",
    optionGlossary: [
      "イメージ = image / impression",
      "タイトル = title",
      "ヒント = hint / clue",
      "アイディア = idea"
    ],
    explanation: "\"Since I couldn't figure out the answer to the quiz at all, I asked the host to give one more hint.\" 「ヒントを出す」 means to give a clue to an answer; タイトル, アイディア, and イメージ do not fit guessing a quiz answer."
  },
  {
    sentence: "夕日がゆっくりと海の向こうへ（　　）いくのを、浜辺から静かに眺めていた。",
    options: ["しずんで", "おぼれて", "ころんで", "たおれて"],
    answer: 0,
    posGroup: "verb",
    optionGlossary: [
      "しずんで（沈んで）= sinking / setting",
      "おぼれて（溺れて）= drowning",
      "ころんで（転んで）= tripping / falling down",
      "たおれて（倒れて）= collapsing / toppling over"
    ],
    explanation: "\"From the beach, I quietly watched the evening sun slowly sinking beyond the sea.\" The sun setting is always 「夕日が沈む（しずむ）」; ころんで (tripping), たおれて (toppling), and おぼれて (drowning) cannot describe the sun."
  },
  {
    sentence: "毎日の厳しい練習の成果が出て、今日の大会では自分の（　　）を十分に発揮することができた。",
    options: ["専門", "特長", "主張", "実力"],
    answer: 3,
    posGroup: "noun",
    optionGlossary: [
      "専門（せんもん）= specialty / major",
      "特長（とくちょう）= strong point / merit",
      "主張（しゅちょう）= claim / assertion",
      "実力（じつりょく）= real ability / true strength"
    ],
    explanation: "\"The results of tough daily practice showed, and in today's tournament I was able to fully demonstrate my true ability.\" 「実力を発揮する」 is a fixed collocation; 特長 (product merit), 専門 (academic/work specialty), and 主張 (assertion) do not collocate with 発揮する."
  },
  {
    sentence: "来月この駅前に新しい映画館ができるという（　　）を聞いたが、本当だろうか。",
    options: ["冗談", "うそ", "うわさ", "宣伝"],
    answer: 2,
    posGroup: "noun",
    optionGlossary: [
      "冗談（じょうだん）= joke",
      "うそ = lie",
      "うわさ = rumor / talk",
      "宣伝（せんでん）= advertisement / publicity"
    ],
    explanation: "\"I heard a rumor that a new movie theater will open in front of this station next month, though I wonder if it's true.\" 「〜といううわさを聞く」 fits unverified talk followed by 本当だろうか; 宣伝 is commercial advertising, while うそ and 冗談 already assume the statement is false or a joke."
  },
  {
    sentence: "大型の台風が近づいているため、明日の運動会は来週の土曜日に（　　）された。",
    options: ["継続", "停止", "延長", "延期"],
    answer: 3,
    posGroup: "noun",
    optionGlossary: [
      "継続（けいぞく）= continuation",
      "停止（ていし）= suspension / halting",
      "延長（えんちょう）= extension (of duration/deadline)",
      "延期（えんき）= postponement"
    ],
    explanation: "\"Because a large typhoon is approaching, tomorrow's sports day was postponed to next Saturday.\" Moving a scheduled event to a later date is 「延期する」; 延長 extends length/hours, 継続 continues an ongoing activity, and 停止 stops operation."
  },

  // ==================== PAPER 2 (Q12–Q22) ====================
  {
    sentence: "この料理は野菜を細かく刻んで何時間も煮込むので（　　）がかかるが、とてもおいしい。",
    options: ["調子", "具合", "手順", "手間"],
    answer: 3,
    posGroup: "noun",
    optionGlossary: [
      "調子（ちょうし）= tone / condition",
      "具合（ぐあい）= condition / state",
      "手順（てじゅん）= procedure / sequence of steps",
      "手間（てま）= time and effort / trouble"
    ],
    explanation: "\"This dish takes a lot of time and effort because you finely chop vegetables and simmer it for hours, but it is delicious.\" 「手間がかかる」 is a fixed idiom meaning labor-intensive; 手順, 具合, and 調子 do not take がかかる."
  },
  {
    sentence: "会議の残り時間が少ないので、細かい部分の説明は（　　）ことにしましょう。",
    options: ["抜く", "省く", "避ける", "防ぐ"],
    answer: 1,
    posGroup: "verb",
    optionGlossary: [
      "抜く（ぬく）= pull out / extract",
      "省く（はぶく）= omit / leave out",
      "避ける（さける）= avoid / dodge",
      "防ぐ（ふせぐ）= prevent"
    ],
    explanation: "\"Since there isn't much meeting time left, let's leave out the explanation of minor details.\" Skipping steps or explanations to save time is 「説明を省く」; 抜く pulls something out physically, 避ける avoids danger/trouble, and 防ぐ prevents harm."
  },
  {
    sentence: "卒業式のあと、彼女は両手で大きな花束を（　　）うれしそうに写真を撮っていた。",
    options: ["担いで", "抱えて", "背負って", "握って"],
    answer: 1,
    posGroup: "verb",
    optionGlossary: [
      "担いで（かついで）= carrying on one's shoulder",
      "抱えて（かかえて）= holding in one's arms",
      "背負って（せおって）= carrying on one's back",
      "握って（にぎって）= gripping in one's fist"
    ],
    explanation: "\"After the graduation ceremony, she happily took photos holding a big bouquet in both arms.\" Holding something bulky against one's chest with both arms is 「両手で抱える」; 背負う is on the back, 担ぐ is over the shoulder, and 握る is gripping inside a fist."
  },
  {
    sentence: "このクリニックは毎日隅々まで掃除が行き届いていて、いつ来ても（　　）感じがする。",
    options: ["慎重な", "明確な", "清潔な", "素直な"],
    answer: 2,
    posGroup: "adj",
    optionGlossary: [
      "慎重な（しんちょうな）= cautious / careful",
      "明確な（めいかくな）= clear / definite",
      "清潔な（せいけつな）= clean / sanitary",
      "素直な（すなおな）= honest / receptive"
    ],
    explanation: "\"This clinic is thoroughly cleaned in every corner every day, so it feels clean and sanitary whenever I visit.\" Hygiene and thorough cleaning match 「清潔な」; 明確な (clear), 慎重な (cautious), and 素直な (obedient/honest) do not describe a well-cleaned room."
  },
  {
    sentence: "早めに家を出たので、新幹線の出発時刻までまだ十分に（　　）がある。",
    options: ["都合", "手本", "余裕", "機会"],
    answer: 2,
    posGroup: "noun",
    optionGlossary: [
      "都合（つごう）= convenience / circumstances",
      "手本（てほん）= model / example",
      "余裕（よゆう）= leeway / room / time to spare",
      "機会（きかい）= opportunity / chance"
    ],
    explanation: "\"Since I left home early, I still have plenty of time to spare before the Shinkansen's departure time.\" 「時間に余裕がある」 means having extra leeway in time; 都合, 機会, and 手本 cannot follow 出発時刻まで十分に〜がある."
  },
  {
    sentence: "道路の脇に、５メートルずつの（　　）で桜の木がきれいに植えられている。",
    options: ["間隔", "範囲", "面積", "距離"],
    answer: 0,
    posGroup: "noun",
    optionGlossary: [
      "間隔（かんかく）= interval / spacing",
      "範囲（はんい）= range / scope",
      "面積（めんせき）= area / square measure",
      "距離（きょり）= distance (between two points)"
    ],
    explanation: "\"Along the side of the road, cherry trees are neatly planted at 5-meter intervals.\" Regular spacing between repeated items in a row is 「〜の間隔で」; 範囲 (scope), 面積 (surface area), and 距離 (point-to-point distance) do not fit repeated spacing."
  },
  {
    sentence: "健康のために、肉ばかりでなく野菜や魚も食べて栄養の（　　）に気をつけている。",
    options: ["ルール", "マナー", "チャンス", "バランス"],
    answer: 3,
    posGroup: "katakana",
    optionGlossary: [
      "ルール = rule",
      "マナー = manners / etiquette",
      "チャンス = chance / opportunity",
      "バランス = balance"
    ],
    explanation: "\"For my health, I eat not just meat but also vegetables and fish, paying attention to nutritional balance.\" 「栄養のバランス」 is a core collocation; チャンス, マナー, and ルール cannot follow 栄養の."
  },
  {
    sentence: "もっと早くから試験勉強を始めておけばよかったと、今になって（　　）している。",
    options: ["後悔", "緊張", "我慢", "遠慮"],
    answer: 0,
    posGroup: "noun",
    optionGlossary: [
      "後悔（こうかい）= regret / remorse",
      "緊張（きんちょう）= nervousness / tension",
      "我慢（がまん）= endurance / patience",
      "遠慮（えんりょ）= restraint / holding back"
    ],
    explanation: "\"Only now am I regretting that I didn't start studying for the exam earlier.\" Wishing one had done something differently in the past (`〜ておけばよかった`) leads to 「後悔する」; 遠慮, 我慢, and 緊張 do not express remorse."
  },
  {
    sentence: "お忙しい中、私たちのために（　　）駅まで迎えに来てくださってありがとうございました。",
    options: ["わざわざ", "わざと", "ついでに", "さっそく"],
    answer: 0,
    posGroup: "adverb",
    optionGlossary: [
      "わざわざ = going out of one's way / expressly",
      "わざと = on purpose (usually negative/pretending)",
      "ついでに = while at it / on the way",
      "さっそく = right away / promptly"
    ],
    explanation: "\"Thank you so much for going out of your way to come pick us up at the station despite your busy schedule.\" Expressing gratitude for someone's special effort requires 「わざわざ」; わざと implies deliberate mischief, ついでに sounds rude ('just as an afterthought'), and さっそく means promptly."
  },
  {
    sentence: "人気バンドのコンサートのチケットは、予約が始まると（　　）売り切れてしまった。",
    options: ["たまたま", "たびたび", "たちまち", "しばらく"],
    answer: 2,
    posGroup: "adverb",
    optionGlossary: [
      "たまたま = by chance / accidentally",
      "たびたび = repeatedly / often",
      "たちまち = in an instant / right away",
      "しばらく = for a while"
    ],
    explanation: "\"Tickets for the popular band's concert sold out in an instant as soon as reservations opened.\" Sudden, immediate completion is 「たちまち」; たびたび (repeatedly), たまたま (by coincidence), and しばらく (for a while) do not fit instant sellout."
  },
  {
    sentence: "相手の失礼な言葉に腹が立ったが、その場では怒りを（　　）冷静に話し合った。",
    options: ["守って", "防いで", "許して", "抑えて"],
    answer: 3,
    posGroup: "verb",
    optionGlossary: [
      "守って（まもって）= protecting / keeping",
      "防いで（ふせいで）= preventing / defending against",
      "許して（ゆるして）= forgiving / permitting",
      "抑えて（おさえて）= holding back / suppressing"
    ],
    explanation: "\"I got angry at the other person's rude words, but on the spot I held back my anger and talked calmly.\" Controlling an emotion like anger is 「怒りを抑える」; 防ぐ prevents external events, 守る protects, and 許す forgives a person/mistake, not one's own 怒り."
  },

  // ==================== PAPER 3 (Q23–Q33) ====================
  {
    sentence: "部長は朝からずっと笑顔で冗談を言っていて、今日はとても（　　）がよさそうだ。",
    options: ["表情", "性質", "機嫌", "態度"],
    answer: 2,
    posGroup: "noun",
    optionGlossary: [
      "表情（ひょうじょう）= facial expression",
      "性質（せいしつ）= nature / property",
      "機嫌（きげん）= mood / humor",
      "態度（たいど）= attitude / demeanor"
    ],
    explanation: "\"The department manager has been smiling and telling jokes since morning, so he seems to be in a very good mood today.\" Being cheerful and in good spirits is 「機嫌がいい」; 態度がいい means polite behavior, while 表情 and 性質 do not express temporary mood."
  },
  {
    sentence: "渋滞に巻き込まれて遅れそうになったが、開演の１分前に（　　）会場に着いた。",
    options: ["むしろ", "かえって", "いまにも", "ようやく"],
    answer: 3,
    posGroup: "adverb",
    optionGlossary: [
      "むしろ = rather / preferably",
      "かえって = on the contrary / instead",
      "いまにも = at any moment (about to happen)",
      "ようやく = finally / barely at last"
    ],
    explanation: "\"I got caught in traffic and almost arrived late, but I finally made it to the venue one minute before the show started.\" Barely succeeding after difficulty is 「ようやく」; かえって (contrary result), むしろ (rather), and いまにも (about to) do not fit."
  },
  {
    sentence: "来年海外へ留学する費用をためるために、毎月食費や電気代を（　　）している。",
    options: ["保存", "節約", "省略", "整理"],
    answer: 1,
    posGroup: "noun",
    optionGlossary: [
      "保存（ほぞん）= preservation / saving (data/food)",
      "節約（せつやく）= economizing / saving (money/resources)",
      "省略（しょうりゃく）= omission / abbreviation",
      "整理（せいり）= sorting / organizing"
    ],
    explanation: "\"To save up money to study abroad next year, I am economizing on food and electricity bills every month.\" Cutting down on expenses or utility use is 「節約する」; 保存 preserves food/files, 省略 omits words/steps, and 整理 tidies things up."
  },
  {
    sentence: "今日提出する大学のレポートが終わらず、昨日は一晩中（　　）して書き上げた。",
    options: ["徹夜", "遅刻", "欠席", "残業"],
    answer: 0,
    posGroup: "noun",
    optionGlossary: [
      "徹夜（てつや）= staying up all night",
      "遅刻（ちこく）= arriving late / tardiness",
      "欠席（けっせき）= absence",
      "残業（ざんぎょう）= overtime work (at a job)"
    ],
    explanation: "\"Because I hadn't finished my university report due today, I stayed up all night writing it yesterday.\" Staying awake all night (`一晩中`) to finish work/study is 「徹夜する」; 遅刻 and 欠席 don't fit 一晩中〜して書き上げた, and 残業 refers to company overtime, not a university report."
  },
  {
    sentence: "あと１点取れば全国大会で優勝できたのに、本当に（　　）試合だった。",
    options: ["怪しい", "貧しい", "賢い", "惜しい"],
    answer: 3,
    posGroup: "adj",
    optionGlossary: [
      "怪しい（あやしい）= suspicious / dubious",
      "貧しい（まずしい）= poor / needy",
      "賢い（かしこい）= wise / clever",
      "惜しい（おしい）= close / regrettable"
    ],
    explanation: "\"Just one more point would have won us the national championship—it was truly a close, regrettable game.\" Falling just short of victory is described as 「惜しい試合」; 怪しい, 貧しい, and 賢い do not fit losing narrowly."
  },
  {
    sentence: "前の車がずっと遅いスピードで走っていて、急いでいた私はだんだん（　　）してきた。",
    options: ["うろうろ", "わくわく", "にこにこ", "いらいら"],
    answer: 3,
    posGroup: "adverb",
    optionGlossary: [
      "うろうろ = wandering / loitering aimlessly",
      "わくわく = excited / thrilled",
      "にこにこ = smiling cheerfully",
      "いらいら = irritated / impatient"
    ],
    explanation: "\"The car ahead kept driving slowly, and since I was in a hurry, I gradually started getting irritated.\" Feeling impatient and frustrated is 「いらいらする」; わくわく (excited), にこにこ (smiling), and うろうろ (wandering around) contradict being stuck in a rush."
  },
  {
    sentence: "この交差点では事故が相次いでいるため、市は早急に安全（　　）を立てることにした。",
    options: ["規則", "対策", "条件", "制度"],
    answer: 1,
    posGroup: "noun",
    optionGlossary: [
      "規則（きそく）= regulation / rule",
      "対策（たいさく）= countermeasure / measure",
      "条件（じょうけん）= condition / requirement",
      "制度（せいど）= system / institution"
    ],
    explanation: "\"Because accidents keep happening at this intersection, the city decided to urgently draw up safety countermeasures.\" 「安全対策を立てる」 is a fixed collocation; 規則, 制度, and 条件 do not collocate with を立てる."
  },
  {
    sentence: "混んでいるバスの中で、重い荷物を持ったお年寄りに席を（　　）あげた。",
    options: ["預けて", "貸して", "譲って", "配って"],
    answer: 2,
    posGroup: "verb",
    optionGlossary: [
      "預けて（あずけて）= leaving in someone's care",
      "貸して（かして）= lending",
      "譲って（ゆずって）= giving up / yielding (a seat/turn)",
      "配って（くばって）= distributing / handing out"
    ],
    explanation: "\"On a crowded bus, I gave up my seat to an elderly person carrying heavy bags.\" Offering one's seat to someone else is 「席を譲る」; 貸す (lend temporarily), 預ける (entrust), and 配る (distribute) are not used for giving up a seat."
  },
  {
    sentence: "新製品を開発するために、駅前の買い物客１００人に商品についての（　　）を行った。",
    options: ["コミュニケーション", "アンケート", "リサイクル", "スケジュール"],
    answer: 1,
    posGroup: "katakana",
    optionGlossary: [
      "コミュニケーション = communication",
      "アンケート = questionnaire / survey",
      "リサイクル = recycling",
      "スケジュール = schedule"
    ],
    explanation: "\"To develop a new product, we conducted a questionnaire survey about the item with 100 shoppers in front of the station.\" 「アンケートを行う」 means to conduct a survey; スケジュール, コミュニケーション, and リサイクル cannot fit 買い物客１００人に〜を行う."
  },
  {
    sentence: "今週末は引っ越しの準備で忙しいため、友人からの食事の誘いを（　　）。",
    options: ["断った", "諦めた", "嫌った", "疑った"],
    answer: 0,
    posGroup: "verb",
    optionGlossary: [
      "断った（ことわった）= declined / refused",
      "諦めた（あきらめた）= gave up",
      "嫌った（きらった）= disliked / hated",
      "疑った（うたがった）= doubted / suspected"
    ],
    explanation: "\"Because I am busy preparing to move this weekend, I declined a dinner invitation from my friend.\" Turning down an invitation or request is 「誘いを断る」; 嫌った, 疑った, and 諦めた do not fit politely declining someone's offer."
  },
  {
    sentence: "今週は毎日遅くまで残業が続いたので、体にかなり疲れが（　　）いる。",
    options: ["たまって", "つまって", "あまって", "まとまって"],
    answer: 0,
    posGroup: "verb",
    optionGlossary: [
      "たまって（溜まって）= accumulating / building up",
      "つまって（詰まって）= getting clogged / packed",
      "あまって（余って）= being left over",
      "まとまって = coming together / being settled"
    ],
    explanation: "\"Because overtime continued until late every day this week, a lot of fatigue has built up in my body.\" Fatigue or stress building up is 「疲れがたまる」; あまる (be left over), つまる (clog), and まとまる (be organized) cannot take 疲れが."
  },

  // ==================== PAPER 4 (Q34–Q44) ====================
  {
    sentence: "急に熱が出て行けなくなったので、電話をして今夜のホテルの予約を（　　）した。",
    options: ["リサイクル", "チェック", "キャンセル", "アドバイス"],
    answer: 2,
    posGroup: "katakana",
    optionGlossary: [
      "リサイクル = recycling",
      "チェック = checking / inspection",
      "キャンセル = cancellation",
      "アドバイス = advice"
    ],
    explanation: "\"Because I suddenly got a fever and couldn't go, I called and canceled tonight's hotel reservation.\" Calling off a booking because one cannot go is 「予約をキャンセルする」; アドバイス, リサイクル, and チェック do not fit."
  },
  {
    sentence: "優れたリーダーは、部下一人ひとりの意見にしっかりと耳を（　　）くれるものだ。",
    options: ["寄せて", "当てて", "向けて", "傾けて"],
    answer: 3,
    posGroup: "verb",
    optionGlossary: [
      "寄せて（よせて）= bringing close / gathering",
      "当てて（あてて）= pressing against / hitting",
      "向けて（むけて）= pointing / turning toward",
      "傾けて（かたむけて）= inclining / lending (an ear)"
    ],
    explanation: "\"A great leader listens attentively to the opinions of each and every subordinate.\" 「意見に耳を傾ける」 is an idiom meaning to listen earnestly; 耳を向ける/寄せる are unidiomatic, and 耳を当てる means physically pressing one's ear against a wall/door."
  },
  {
    sentence: "いつも応援してくれる両親や先生の（　　）に応えられるよう、精いっぱい頑張りたい。",
    options: ["期待", "予想", "理想", "想像"],
    answer: 0,
    posGroup: "noun",
    optionGlossary: [
      "期待（きたい）= expectation / hope",
      "予想（よそう）= prediction / forecast",
      "理想（りそう）= ideal",
      "想像（そうぞう）= imagination"
    ],
    explanation: "\"I want to do my very best so that I can live up to the expectations of my parents and teachers who always support me.\" 「期待に応える」 is a set phrase meaning to meet expectations; 想像, 予想, and 理想 do not collocate with に応える."
  },
  {
    sentence: "スマホを見ながら歩いていたら、（　　）反対方向の電車に乗ってしまった。",
    options: ["きっちり", "しっかり", "はっきり", "うっかり"],
    answer: 3,
    posGroup: "adverb",
    optionGlossary: [
      "きっちり = precisely / punctually",
      "しっかり = firmly / reliably",
      "はっきり = clearly / distinctly",
      "うっかり = carelessly / without paying attention"
    ],
    explanation: "\"While walking and looking at my smartphone, I carelessly got on a train going the wrong way.\" Making an accidental slip from inattention is 「うっかり」; しっかり, はっきり, and きっちり all describe careful precision."
  },
  {
    sentence: "その映画は感動的な物語が人気を呼び、今、若者の間で大きな（　　）になっている。",
    options: ["知識", "話題", "議論", "記事"],
    answer: 1,
    posGroup: "noun",
    optionGlossary: [
      "知識（ちしき）= knowledge",
      "話題（わだい）= topic of conversation",
      "議論（ぎろん）= debate / argument",
      "記事（きじ）= news article"
    ],
    explanation: "\"That movie's moving story has gained popularity and is now a big topic of conversation among young people.\" 「大きな話題になる」 means becoming the talk of the town; 議論 (debate), 記事 (article), and 知識 (knowledge) do not fit."
  },
  {
    sentence: "デパートへ買い物に行ったら、売り場で高校時代の同級生に（　　）会った。",
    options: ["だんだん", "たまたま", "つぎつぎ", "たびたび"],
    answer: 1,
    posGroup: "adverb",
    optionGlossary: [
      "だんだん = gradually",
      "たまたま = by chance / coincidentally",
      "つぎつぎ = one after another",
      "たびたび = frequently / repeatedly"
    ],
    explanation: "\"When I went shopping at the department store, I happened to run into a high-school classmate on the sales floor.\" Meeting unexpectedly by coincidence is 「たまたま会う」; たびたび (repeatedly), つぎつぎ (in succession), and だんだん (gradually) do not fit a single visit."
  },
  {
    sentence: "卒業論文の提出日が来週に（　　）いるのに、まだ半分しか書けていない。",
    options: ["迫って", "至って", "当たって", "届いて"],
    answer: 0,
    posGroup: "verb",
    optionGlossary: [
      "迫って（せまって）= approaching / drawing near",
      "至って（いたって）= arriving at / leading to",
      "当たって（あたって）= hitting / corresponding to",
      "届いて（とどいて）= reaching / being delivered"
    ],
    explanation: "\"Even though the submission date for my graduation thesis is fast approaching next week, I've only written half of it.\" A deadline drawing near is 「締め切り・提出日が迫る」; 届いて, 当たって, and 至って do not express an approaching date."
  },
  {
    sentence: "彼は大学時代、レストランのアルバイトで毎月１０万円ほど（　　）いたそうだ。",
    options: ["預けて", "稼いで", "支払って", "納めて"],
    answer: 1,
    posGroup: "verb",
    optionGlossary: [
      "預けて（あずけて）= depositing / entrusting",
      "稼いで（かせいで）= earning (money by working)",
      "支払って（しはらって）= paying (a bill)",
      "納めて（おさめて）= paying (taxes/tuition) / storing"
    ],
    explanation: "\"During his university days, he apparently earned about 100,000 yen a month from his restaurant part-time job.\" Making money through labor (`アルバイトで`) is 「稼ぐ」; 納める (pay fees), 預ける (deposit), and 支払う (pay bills) contradict earning from a job."
  },
  {
    sentence: "大型連休の間は高速道路がひどく（　　）するので、朝早く出発したほうがいい。",
    options: ["通過", "移動", "混雑", "集合"],
    answer: 2,
    posGroup: "noun",
    optionGlossary: [
      "通過（つうか）= passing through",
      "移動（いどう）= movement / transfer",
      "混雑（こんざつ）= congestion / crowding",
      "集合（しゅうごう）= gathering / assembling (of people)"
    ],
    explanation: "\"Because expressways get heavily congested during the long holiday, it's better to leave early in the morning.\" Heavy traffic or crowding of roads/trains is 「混雑する」; 集合, 移動, and 通過 cannot have 高速道路が as their subject."
  },
  {
    sentence: "大きな契約書にサインするときは、後で問題が起きないよう（　　）判断が必要だ。",
    options: ["退屈な", "謙虚な", "慎重な", "器用な"],
    answer: 2,
    posGroup: "adj",
    optionGlossary: [
      "退屈な（たいくつな）= boring / tedious",
      "謙虚な（けんきょな）= humble / modest",
      "慎重な（しんちょうな）= careful / cautious",
      "器用な（きような）= skillful / dexterous"
    ],
    explanation: "\"When signing a major contract, cautious judgment is required so that problems won't arise afterward.\" 「慎重な判断」 means careful, deliberate judgment; 器用な (handy), 謙虚な (humble), and 退屈な (boring) do not modify 判断 here."
  },
  {
    sentence: "先週の集中豪雨によって、川沿いの畑や住宅が大きな（　　）を受けた。",
    options: ["被害", "迷惑", "故障", "怪我"],
    answer: 0,
    posGroup: "noun",
    optionGlossary: [
      "被害（ひがい）= damage / harm (from a disaster/crime)",
      "迷惑（めいわく）= annoyance / trouble",
      "故障（こしょう）= mechanical breakdown",
      "怪我（けが）= physical injury (to a person/animal)"
    ],
    explanation: "\"Due to last week's torrential rain, riverside fields and houses suffered heavy damage.\" Disaster damage to crops and homes is 「被害を受ける」; 故障 is for machines, 怪我 is bodily injury, and 迷惑 is interpersonal inconvenience."
  },

  // ==================== PAPER 5 (Q45–Q55) ====================
  {
    sentence: "疲れを取ろうと思って昼過ぎまで寝ていたら、頭が重くなって（　　）疲れてしまった。",
    options: ["なるべく", "かえって", "せっかく", "ついに"],
    answer: 1,
    posGroup: "adverb",
    optionGlossary: [
      "なるべく = as much as possible",
      "かえって = on the contrary / backfiring with the opposite result",
      "せっかく = with much trouble /preciously",
      "ついに = finally / at last"
    ],
    explanation: "\"I slept past noon hoping to relieve my fatigue, but my head felt heavy and I ended up even more tired instead.\" When an action produces the exact opposite of the intended effect, 「かえって」 is used; ついに, せっかく, and なるべく do not express a backfiring result."
  },
  {
    sentence: "慣れない都会での暮らしや忙しい仕事が続いて、最近かなり（　　）がたまっている。",
    options: ["スピード", "レベル", "エネルギー", "ストレス"],
    answer: 3,
    posGroup: "katakana",
    optionGlossary: [
      "スピード = speed",
      "レベル = level",
      "エネルギー = energy",
      "ストレス = stress"
    ],
    explanation: "\"With unfamiliar city life and busy work continuing, quite a lot of stress has built up lately.\" 「ストレスがたまる」 expresses mental strain accumulating from hard work and unfamiliar surroundings; エネルギー, スピード, and レベル do not fit."
  },
  {
    sentence: "駅から歩いて５分以内というのが、私が部屋を探すときの第一の（　　）だ。",
    options: ["資格", "制限", "規則", "条件"],
    answer: 3,
    posGroup: "noun",
    optionGlossary: [
      "資格（しかく）= qualification / license",
      "制限（せいげん）= restriction / limit",
      "規則（きそく）= rule / regulation",
      "条件（じょうけん）= condition / requirement"
    ],
    explanation: "\"Being within a 5-minute walk from the station is my top requirement when looking for an apartment.\" Criteria when choosing housing or jobs are 「条件」; 規則 (institutional rule), 制限 (limit), and 資格 (license) do not fit."
  },
  {
    sentence: "夜遅くに家の前で何度も中をのぞいている（　　）男を見かけたので、警察に知らせた。",
    options: ["恋しい", "怪しい", "親しい", "詳しい"],
    answer: 1,
    posGroup: "adj",
    optionGlossary: [
      "恋しい（こいしい）= dearly missed / longed for",
      "怪しい（あやしい）= suspicious / shady",
      "親しい（したしい）= close / intimate",
      "詳しい（くわしい）= detailed / knowledgeable"
    ],
    explanation: "\"Because I saw a suspicious man repeatedly peering inside in front of our house late at night, I notified the police.\" Suspicious behavior prompting a call to the police is 「怪しい」; 親しい (close friend), 詳しい (well-informed), and 恋しい (missed) do not fit."
  },
  {
    sentence: "美術館の展示室で写真を撮りたい場合は、事前に係員の（　　）を得なければならない。",
    options: ["賛成", "納得", "許可", "満足"],
    answer: 2,
    posGroup: "noun",
    optionGlossary: [
      "賛成（さんせい）= agreement / approval (of an opinion)",
      "納得（なっとく）= being convinced / understanding",
      "許可（きょか）= permission / authorization",
      "満足（まんぞく）= satisfaction"
    ],
    explanation: "\"If you want to take photos in the museum gallery, you must obtain permission from a staff member in advance.\" 「許可を得る」 means getting official permission; 賛成 (voting/agreeing with an idea), 納得, and 満足 do not fit museum rules."
  },
  {
    sentence: "今回の旅行は３日間とも素晴らしい天候に（　　）、頂上からきれいな景色が見られた。",
    options: ["恵まれて", "誘われて", "選ばれて", "招かれて"],
    answer: 0,
    posGroup: "verb",
    optionGlossary: [
      "恵まれて（めぐまれて）= being blessed with",
      "誘われて（さそわれて）= being asked along / enticed",
      "選ばれて（えらばれて）= being chosen",
      "招かれて（まねかれて）= being invited"
    ],
    explanation: "\"On this trip we were blessed with wonderful weather all three days, and we could see a beautiful view from the summit.\" 「天候に恵まれる」 is the standard expression for enjoying good weather; 選ばれる, 招かれる, and 誘われる cannot take 天候に."
  },
  {
    sentence: "お湯でウールのセーターを洗ったら、すっかり（　　）子ども用みたいに小さくなってしまった。",
    options: ["縮んで", "折れて", "割れて", "欠けて"],
    answer: 0,
    posGroup: "verb",
    optionGlossary: [
      "縮んで（ちぢんで）= shrinking",
      "折れて（おれて）= snapping / breaking in two",
      "割れて（われて）= cracking / shattering",
      "欠けて（かけて）= chipping / missing a piece"
    ],
    explanation: "\"When I washed my wool sweater in hot water, it shrank completely and became tiny like a child's sweater.\" Cloth becoming smaller when washed is 「縮む」; 折れる (sticks/bones), 欠ける (dishes chipping), and 割れる (glass shattering) apply to hard objects."
  },
  {
    sentence: "この地域は冬でも温暖で、１年に１度あるかないかというほど雪が積もることは（　　）ない。",
    options: ["けっして", "かならずしも", "めったに", "ちっとも"],
    answer: 2,
    posGroup: "adverb",
    optionGlossary: [
      "けっして = never (by any means / absolute denial)",
      "かならずしも = not necessarily",
      "めったに = rarely / seldom (with negative)",
      "ちっとも = not at all / not a bit"
    ],
    explanation: "\"This region is warm even in winter, so snow rarely accumulates—maybe once a year if at all.\" 「めったに〜ない」 means 'seldom/rarely' and matches 'once a year or not at all'; けっして and ちっとも mean 100% zero, while かならずしも pairs with 〜とは限らない."
  },
  {
    sentence: "コップにぬるま湯を入れて、この粉薬をよく（　　）から飲んでください。",
    options: ["湿らせて", "溶かして", "浮かべて", "流して"],
    answer: 1,
    posGroup: "verb",
    optionGlossary: [
      "湿らせて（しめらせて）= dampening / moistening",
      "溶かして（とかして）= dissolving / melting",
      "浮かべて（うかべて）= floating on the surface",
      "流して（ながして）= pouring / flushing away"
    ],
    explanation: "\"Please pour lukewarm water into a cup, dissolve this powdered medicine thoroughly, and then drink it.\" Dissolving powder in water is 「水に溶かす」; 流す washes away, 浮かべる floats it on top, and 湿らせる merely dampens something."
  },
  {
    sentence: "彼とは出身地も違うし年齢も離れているが、登山という（　　）の趣味がある。",
    options: ["一般", "共同", "共通", "全体"],
    answer: 2,
    posGroup: "noun",
    optionGlossary: [
      "一般（いっぱん）= general / ordinary",
      "共同（きょうどう）= joint / doing together (work/living)",
      "共通（きょうつう）= common / shared",
      "全体（ぜんたい）= whole / entirety"
    ],
    explanation: "\"He and I are from different hometowns and far apart in age, but we share the common hobby of mountain climbing.\" Something shared between two or more people is 「共通の趣味」; 共同 means joint operation (`共同作業`), while 一般 and 全体 do not mean shared."
  },
  {
    sentence: "「料理をたくさん作ったので、（　　）しないで好きなだけ食べてくださいね。」",
    options: ["後悔", "我慢", "反省", "遠慮"],
    answer: 3,
    posGroup: "noun",
    optionGlossary: [
      "後悔（こうかい）= regret",
      "我慢（がまん）= patience / endurance",
      "反省（はんせい）= self-reflection",
      "遠慮（えんりょ）= holding back / hesitation out of politeness"
    ],
    explanation: "\"'I made plenty of food, so please don't hold back—eat as much as you like!'\" Telling guests to help themselves freely is 「遠慮しないで」; 我慢, 後悔, and 反省 are never used to offer food."
  },

  // ==================== PAPER 6 (Q56–Q66) ====================
  {
    sentence: "近くで雷が鳴り始めたので、パソコンが壊れないようにコンセントを（　　）おいた。",
    options: ["抜いて", "離して", "切って", "除いて"],
    answer: 0,
    posGroup: "verb",
    optionGlossary: [
      "抜いて（ぬいて）= pulling out / unplugging",
      "離して（はなして）= separating / keeping apart",
      "切って（きって）= cutting / turning off (a switch)",
      "除いて（のぞいて）= excluding / removing"
    ],
    explanation: "\"Because thunder started rumbling nearby, I unplugged the power cord so my computer wouldn't break.\" Unplugging an electrical plug from the wall socket is 「コンセントを抜く」; 切る is used with 電源/スイッチ, not コンセント."
  },
  {
    sentence: "どちらも魅力的なデザインだったので、赤い靴にするか黒い靴にするか最後まで（　　）。",
    options: ["慌てた", "迷った", "怒った", "困った"],
    answer: 1,
    posGroup: "verb",
    optionGlossary: [
      "慌てた（あわてた）= panicked / hurried",
      "迷った（まよった）= hesitated / couldn't decide",
      "怒った（おこった）= got angry",
      "困った（こまった）= was troubled / in a bind"
    ],
    explanation: "\"Because both designs were attractive, I hesitated right up to the end over whether to choose the red shoes or the black ones.\" Wavering between two choices (`AにするかBにするか`) is 「迷う」; 困った, 怒った, and 慌てた do not express choosing between options."
  },
  {
    sentence: "郵便局へ切手を買いに行くから、（　　）駅前のパン屋で明日のパンも買ってこよう。",
    options: ["せっかく", "わざと", "ついでに", "さっそく"],
    answer: 2,
    posGroup: "adverb",
    optionGlossary: [
      "せっかく = at great pains / precious",
      "わざと = intentionally / on purpose",
      "ついでに = while at it / on the way",
      "さっそく = right away"
    ],
    explanation: "\"Since I'm going to the post office to buy stamps, while I'm out I'll also buy tomorrow's bread at the bakery in front of the station.\" Doing an extra errand along with a main trip is 「ついでに」; わざと, せっかく, and さっそく do not express 'on the way'."
  },
  {
    sentence: "ペットボトルや古紙はゴミとして燃やさずに、資源として（　　）することが大切だ。",
    options: ["リサイクル", "トレーニング", "アドバイス", "キャンセル"],
    answer: 0,
    posGroup: "katakana",
    optionGlossary: [
      "リサイクル = recycling",
      "トレーニング = training / workout",
      "アドバイス = advice",
      "キャンセル = cancellation"
    ],
    explanation: "\"Rather than burning PET bottles and used paper as trash, it is important to recycle them as resources.\" Reusing waste materials as resources is 「資源としてリサイクルする」; トレーニング, アドバイス, and キャンセル make no sense here."
  },
  {
    sentence: "彼女は先輩からの注意や助言も嫌な顔をせずに聞く、（　　）性格だ。",
    options: ["素直な", "頑固な", "曖昧な", "贅沢な"],
    answer: 0,
    posGroup: "adj",
    optionGlossary: [
      "素直な（すなおな）= honest / receptive / open-minded",
      "頑固な（がんこな）= stubborn / obstinate",
      "曖昧な（あいまいな）= vague / ambiguous",
      "贅沢な（ぜいたくな）= extravagant / luxurious"
    ],
    explanation: "\"She has an open, receptive personality and listens to corrections and advice from seniors without making an unpleasant face.\" Willingness to accept advice honestly is 「素直な性格」; 頑固な (stubborn) is the opposite, and 曖昧な / 贅沢な are unrelated."
  },
  {
    sentence: "手術のあと１週間ほど入院したが、おかげさまで体力もすっかり（　　）した。",
    options: ["完成", "成長", "進歩", "回復"],
    answer: 3,
    posGroup: "noun",
    optionGlossary: [
      "完成（かんせい）= completion (of a work/building)",
      "成長（せいちょう）= growth",
      "進歩（しんぽ）= progress / advancement",
      "回復（かいふく）= recovery / restoration"
    ],
    explanation: "\"I was hospitalized for about a week after surgery, but thankfully my physical strength has completely recovered.\" Regaining health or strength after illness is 「体力が回復する」; 完成, 成長, and 進歩 do not mean medical recovery."
  },
  {
    sentence: "田中さんはどんな小さな約束でも必ず守るので、職場のみんなから厚い（　　）を得ている。",
    options: ["信仰", "自信", "信頼", "自慢"],
    answer: 2,
    posGroup: "noun",
    optionGlossary: [
      "信仰（しんこう）= religious faith",
      "自信（じしん）= self-confidence",
      "信頼（しんらい）= trust / confidence (in someone)",
      "自慢（じまん）= boasting / pride"
    ],
    explanation: "\"Because Mr. Tanaka always keeps even the smallest promise, he has earned deep trust from everyone at work.\" 「厚い信頼を得る」 means winning people's trust; 信仰 is religious faith, while 自信 and 自慢 refer to one's own feelings, not what others give you."
  },
  {
    sentence: "なくしたと思っていた大切な指輪がカバンの奥から見つかり、心から（　　）した。",
    options: ["がっかり", "ほっと", "びっくり", "うんざり"],
    answer: 1,
    posGroup: "adverb",
    optionGlossary: [
      "がっかり = disappointed / dejected",
      "ほっと = relieved",
      "びっくり = surprised / startled",
      "うんざり = fed up / sick and tired"
    ],
    explanation: "\"The precious ring I thought I had lost was found deep inside my bag, and I felt relieved from the bottom of my heart.\" Feeling deep relief after worry disappears (`心から〜する`) is 「ほっとする」; がっかり and うんざり are negative, and 心からびっくりした is unnatural."
  },
  {
    sentence: "狭い部屋でも広く見えるように、家具の配置や照明の色をいろいろ（　　）している。",
    options: ["発見", "製造", "工夫", "発明"],
    answer: 2,
    posGroup: "noun",
    optionGlossary: [
      "発見（はっけん）= discovery",
      "製造（せいぞう）= manufacturing",
      "工夫（くふう）= devising clever ways / ingenuity",
      "発明（はつめい）= invention (of new technology)"
    ],
    explanation: "\"So that even a small room looks spacious, I am devising clever arrangements for furniture placement and lighting colors.\" Using creativity to improve everyday methods/arrangements is 「工夫する」; 発明, 発見, and 製造 do not fit arranging room decor."
  },
  {
    sentence: "火事を（　　）ために、寝る前には必ずストーブの火を消したか確認している。",
    options: ["守る", "救う", "直す", "防ぐ"],
    answer: 3,
    posGroup: "verb",
    optionGlossary: [
      "守る（まもる）= protect / obey",
      "救う（すくう）= rescue / save",
      "直す（なおす）= repair / fix",
      "防ぐ（ふせぐ）= prevent / ward off"
    ],
    explanation: "\"To prevent a fire, I always check before going to bed that I have turned off the heater.\" Preventing an accident or disaster is 「火事・事故を防ぐ」; 火事を守る/直す/救う are semantically impossible."
  },
  {
    sentence: "薬局で勧められたこの新しい薬は、ひどい頭痛にとても（　　）があるそうだ。",
    options: ["利益", "影響", "価値", "効果"],
    answer: 3,
    posGroup: "noun",
    optionGlossary: [
      "利益（りえき）= profit / financial gain",
      "影響（えいきょう）= influence / impact",
      "価値（かち）= value / worth",
      "効果（こうか）= effectiveness / efficacy"
    ],
    explanation: "\"This new medicine recommended at the pharmacy is said to be very effective for bad headaches.\" Medicine working on symptoms is 「〜に効果がある」; 影響 (general impact), 利益 (profit), and 価値 (worth) are not used for medical efficacy."
  },

  // ==================== PAPER 7 (Q67–Q77) ====================
  {
    sentence: "毎日元気に働けるよう健康を（　　）ためには、規則正しい生活と十分な睡眠が大切だ。",
    options: ["救う", "続ける", "保つ", "残す"],
    answer: 2,
    posGroup: "verb",
    optionGlossary: [
      "救う（すくう）= rescue / save",
      "続ける（つづける）= continue (an action)",
      "保つ（たもつ）= maintain / keep (a state)",
      "残す（のこす）= leave behind"
    ],
    explanation: "\"To maintain good health so you can work energetically every day, a regular lifestyle and enough sleep are important.\" Keeping a desirable state like health or quality is 「健康を保つ」; 残す, 続ける, and 救う cannot take 健康を here."
  },
  {
    sentence: "試着してみたコートは、肩幅も袖の長さも私の体に（　　）合っていた。",
    options: ["ぴったり", "さっぱり", "たっぷり", "ぎっしり"],
    answer: 0,
    posGroup: "adverb",
    optionGlossary: [
      "ぴったり = snugly / fittingly / to a T",
      "さっぱり = refreshing / not at all (with negative)",
      "たっぷり = generously / plenty",
      "ぎっしり = tightly packed"
    ],
    explanation: "\"The coat I tried on fit my body perfectly in both shoulder width and sleeve length.\" Clothes fitting one's measurements exactly is 「体にぴったり合う」; ぎっしり (crammed), たっぷり (plenty), and さっぱり (refreshed) do not describe size fit."
  },
  {
    sentence: "電車が３０分以上止まっているが、今のところ故障の（　　）はまだわかっていないそうだ。",
    options: ["理由", "目的", "根拠", "原因"],
    answer: 3,
    posGroup: "noun",
    optionGlossary: [
      "理由（りゆう）= personal reason / motive",
      "目的（もくてき）= purpose / objective",
      "根拠（こんきょ）= basis / grounds (for a claim)",
      "原因（げんいん）= cause (of an accident/breakdown/illness)"
    ],
    explanation: "\"The train has been stopped for over 30 minutes, and so far the cause of the breakdown is apparently still unknown.\" Mechanical failures, accidents, and illnesses take 「故障・事故の原因」; 理由 is used for human motives/decisions, not mechanical breakdowns."
  },
  {
    sentence: "母を驚かせようと思って、誕生日ケーキを誰にも見られないように（　　）冷蔵庫に入れた。",
    options: ["こっそり", "ゆっくり", "はっきり", "あっさり"],
    answer: 0,
    posGroup: "adverb",
    optionGlossary: [
      "こっそり = secretly / stealthily",
      "ゆっくり = slowly / leisurely",
      "はっきり = clearly",
      "あっさり = lightly / easily"
    ],
    explanation: "\"Wanting to surprise my mother, I secretly put the birthday cake in the fridge so nobody would see me.\" Acting quietly in secret (`誰にも見られないように`) is 「こっそり」; はっきり, あっさり, and ゆっくり do not mean secretly."
  },
  {
    sentence: "住民に十分な説明をしないまま工事を始めたため、市に対して強い（　　）が集まった。",
    options: ["議論", "主張", "批判", "評価"],
    answer: 2,
    posGroup: "noun",
    optionGlossary: [
      "議論（ぎろん）= discussion / debate",
      "主張（しゅちょう）= claim / insistence",
      "批判（ひはん）= criticism",
      "評価（ひょうか）= evaluation / praise"
    ],
    explanation: "\"Because construction began without sufficient explanation to residents, strong criticism was directed at the city.\" Negative public backlash (`市に対して強い〜が集まる`) is 「批判」; 評価 (appraisal), 議論 (debate), and 主張 (claim) do not fit."
  },
  {
    sentence: "電車の中で大声で通話をするのは、周りの乗客に迷惑をかける（　　）違反だ。",
    options: ["リズム", "ブーム", "ユーモア", "マナー"],
    answer: 3,
    posGroup: "katakana",
    optionGlossary: [
      "リズム = rhythm",
      "ブーム = boom / fad",
      "ユーモア = humor",
      "マナー = manners / etiquette"
    ],
    explanation: "\"Talking loudly on the phone inside a train is a breach of etiquette that bothers surrounding passengers.\" 「マナー違反」 means bad public manners; リズム, ブーム, and ユーモア cannot form 〜違反."
  },
  {
    sentence: "彼は自分の間違いを素直に（　　）、すぐに相手へ頭を下げて謝った。",
    options: ["褒めて", "認めて", "信じて", "許して"],
    answer: 1,
    posGroup: "verb",
    optionGlossary: [
      "褒めて（ほめて）= praising",
      "認めて（みとめて）= admitting / acknowledging",
      "信じて（しんじて）= believing",
      "許して（ゆるして）= forgiving"
    ],
    explanation: "\"He frankly admitted his own mistake and immediately bowed and apologized to the other person.\" Acknowledging one's own fault is 「自分の間違いを認める」; forgiving, believing, or praising one's own mistake makes no sense."
  },
  {
    sentence: "その店のパンがおいしいという評判は、SNSを通じてあっという間に全国へ（　　）。",
    options: ["増えた", "広まった", "深まった", "伸びた"],
    answer: 1,
    posGroup: "verb",
    optionGlossary: [
      "増えた（ふえた）= increased in number",
      "広まった（ひろまった）= spread / circulated widely",
      "深まった（ふかまった）= deepened",
      "伸びた（のびた）= stretched / grew"
    ],
    explanation: "\"The reputation that the bakery's bread is delicious spread nationwide in no time via social media.\" News, rumors, or reputation spreading widely is 「評判・うわさが広まる」; 伸びる (grow longer), 増える (increase in count), and 深まる (deepen) do not fit."
  },
  {
    sentence: "今回のトラブルはリーダーである私のミスなので、最後まで私が（　　）を持って対応します。",
    options: ["責任", "担当", "役割", "義務"],
    answer: 0,
    posGroup: "noun",
    optionGlossary: [
      "責任（せきにん）= responsibility",
      "担当（たんとう）= being in charge",
      "役割（やくわり）= role / part",
      "義務（ぎむ）= duty / legal obligation"
    ],
    explanation: "\"Since this trouble was my mistake as the leader, I will take responsibility and handle it through to the end.\" 「責任を持って対応する」 is a fixed expression meaning to see something through responsibly; 義務, 役割, and 担当 do not form 〜を持って対応する."
  },
  {
    sentence: "環境にやさしいその新しい技術は、今、世界中の企業から（　　）を集めている。",
    options: ["視線", "見物", "観察", "注目"],
    answer: 3,
    posGroup: "noun",
    optionGlossary: [
      "視線（しせん）= physical line of sight / gaze",
      "見物（けんぶつ）= sightseeing / watching a spectacle",
      "観察（かんさつ）= scientific observation",
      "注目（ちゅうもく）= attention / notice"
    ],
    explanation: "\"That eco-friendly new technology is currently attracting attention from companies all over the world.\" 「注目を集める」 means drawing widespread interest; 視線を集める is physical eyes in person, while 観察 and 見物 do not collocate with を集める."
  },
  {
    sentence: "急に空が暗くなったと思ったら、バケツをひっくり返したような（　　）雨が降り出した。",
    options: ["親しい", "激しい", "厳しい", "詳しい"],
    answer: 1,
    posGroup: "adj",
    optionGlossary: [
      "親しい（したしい）= close / friendly",
      "激しい（はげしい）= heavy / fierce / intense",
      "厳しい（きびしい）= strict / harsh",
      "詳しい（くわしい）= detailed"
    ],
    explanation: "\"Just as the sky suddenly turned dark, torrential rain started pouring down as if buckets had been overturned.\" Heavy, violent rain is 「激しい雨」; 厳しい describes cold/heat or rules, while 詳しい and 親しい cannot describe rain."
  },

  // ==================== PAPER 8 (Q78–Q88) ====================
  {
    sentence: "来週は出張や会議が重なっていて、月曜日から金曜日まで（　　）がいっぱいだ。",
    options: ["スケジュール", "メッセージ", "インタビュー", "ボランティア"],
    answer: 0,
    posGroup: "katakana",
    optionGlossary: [
      "スケジュール = schedule",
      "メッセージ = message",
      "インタビュー = interview",
      "ボランティア = volunteer"
    ],
    explanation: "\"Next week business trips and meetings overlap, so my schedule is packed from Monday through Friday.\" 「スケジュールがいっぱいだ」 means having a full calendar; メッセージ, インタビュー, and ボランティア do not fit."
  },
  {
    sentence: "図書館で借りた本の返却（　　）は明日までなので、今日のうちに返しに行こう。",
    options: ["時刻", "期間", "時期", "期限"],
    answer: 3,
    posGroup: "noun",
    optionGlossary: [
      "時刻（じこく）= clock time",
      "期間（きかん）= period / duration",
      "時期（じき）= season / time of year",
      "期限（きげん）= deadline / due date"
    ],
    explanation: "\"The due date for returning the book I borrowed from the library is tomorrow, so let's go return it today.\" A final deadline date (`明日まで`) is 「返却期限」; 期間 is a span of time, 時期 is a broad season, and 時刻 is a specific hour/minute."
  },
  {
    sentence: "強い風で飛ばされた麦わら帽子を慌てて（　　）走ったが、川に落ちてしまった。",
    options: ["引き止めて", "見送って", "追いかけて", "出迎えて"],
    answer: 2,
    posGroup: "verb",
    optionGlossary: [
      "引き止めて（ひきとめて）= holding back / detaining (a person)",
      "見送って（みおくって）= seeing off",
      "追いかけて（おいかけて）= chasing after",
      "出迎えて（でむかえて）= meeting / welcoming"
    ],
    explanation: "\"I hurriedly ran chasing after my straw hat that was blown away by the strong wind, but it fell into the river.\" Running after a moving object is 「追いかける」; 見送る, 出迎える, and 引き止める are used for people leaving or arriving."
  },
  {
    sentence: "あまりにもうまい儲け話だったので、最初は本当かどうか彼の言葉を（　　）。",
    options: ["叱った", "嫌った", "恨んだ", "疑った"],
    answer: 3,
    posGroup: "verb",
    optionGlossary: [
      "叱った（しかった）= scolded",
      "嫌った（きらった）= disliked",
      "恨んだ（うらんだ）= resented / held a grudge against",
      "疑った（うたがった）= doubted / suspected"
    ],
    explanation: "\"Because the money-making story sounded far too good to be true, at first I doubted his words as to whether it was real.\" Questioning whether words are true (`本当かどうか`) is 「言葉を疑う」; 嫌った, 叱った, and 恨んだ do not pair with 本当かどうか."
  },
  {
    sentence: "海外で活躍している同年代の友人たちの話を聞いて、私も良い（　　）を受けた。",
    options: ["応援", "遠慮", "刺激", "指導"],
    answer: 2,
    posGroup: "noun",
    optionGlossary: [
      "応援（おうえん）= cheering / support",
      "遠慮（えんりょ）= restraint / hesitation",
      "刺激（しげき）= stimulation / inspiration",
      "指導（しどう）= coaching / supervision"
    ],
    explanation: "\"Hearing stories about friends my age thriving overseas gave me great inspiration as well.\" Being motivated by peers' achievements is 「良い刺激を受ける」; 応援, 指導, and 遠慮 do not fit hearing peers' stories."
  },
  {
    sentence: "大勢の観客の前に立ったとたん、ひどく（　　）して頭の中が真っ白になってしまった。",
    options: ["安心", "緊張", "退屈", "感動"],
    answer: 1,
    posGroup: "noun",
    optionGlossary: [
      "安心（あんしん）= relief / peace of mind",
      "緊張（きんちょう）= stage fright / nervousness",
      "退屈（たいくつ）= boredom",
      "感動（かんどう）= being deeply moved"
    ],
    explanation: "\"The moment I stood in front of the large audience, I got terribly nervous and my mind went completely blank.\" Stage fright in front of a crowd causing one's mind to go blank is 「緊張する」; 感動, 退屈, and 安心 contradict freezing up."
  },
  {
    sentence: "祖母が暮らす海辺の小さな村は、一年を通して気候が暖かく（　　）ところだ。",
    options: ["盛んな", "穏やかな", "妙な", "急な"],
    answer: 1,
    posGroup: "adj",
    optionGlossary: [
      "盛んな（さかんな）= thriving / active",
      "穏やかな（おだやかな）= calm / mild / peaceful",
      "妙な（みょうな）= strange / odd",
      "急な（きゅうな）= sudden / steep"
    ],
    explanation: "\"The small seaside village where my grandmother lives has a warm climate year-round and is a calm, peaceful place.\" Warm, gentle weather and a peaceful town are described as 「穏やかな」; 盛んな (bustling), 急な (sudden/steep), and 妙な (weird) do not fit."
  },
  {
    sentence: "引っ越しをしたら、２週間以内に市役所で住所変更の（　　）をしなければならない。",
    options: ["手続き", "手入れ", "手本", "手当て"],
    answer: 0,
    posGroup: "noun",
    optionGlossary: [
      "手続き（てつづき）= administrative procedure / paperwork",
      "手入れ（ていれ）= care / maintenance",
      "手本（てほん）= model / example",
      "手当て（てあて）= medical treatment / allowance"
    ],
    explanation: "\"After you move, you must complete the address-change procedures at city hall within two weeks.\" Official paperwork/formalities at an office are 「手続きをする」; 手当て is first aid/allowance, 手入れ is maintenance, and 手本 is a role model."
  },
  {
    sentence: "（　　）早起きして弁当を作ったのに、急いで家を出て台所に忘れてきてしまった。",
    options: ["わざと", "さっそく", "せっかく", "ついでに"],
    answer: 2,
    posGroup: "adverb",
    optionGlossary: [
      "わざと = on purpose",
      "さっそく = right away",
      "せっかく = taking the trouble to / preciously",
      "ついでに = on the way / while at it"
    ],
    explanation: "\"Even though I took the trouble to get up early and make a boxed lunch, I rushed out of the house and left it in the kitchen.\" 「せっかく〜たのに」 expresses regret when effort goes to waste; わざと, ついでに, and さっそく do not fit this wasted-effort pattern."
  },
  {
    sentence: "昨日の記者会見で、社長は秋に発売する新商品についても少し（　　）。",
    options: ["触れた", "届いた", "慣れた", "当たった"],
    answer: 0,
    posGroup: "verb",
    optionGlossary: [
      "触れた（ふれた）= touched upon / mentioned",
      "届いた（とどいた）= reached / arrived",
      "慣れた（なれた）= got used to",
      "当たった（あたった）= hit / won"
    ],
    explanation: "\"At yesterday's press conference, the company president also briefly touched upon the new product launching in autumn.\" Briefly mentioning a topic (`〜について触れる`) uses 「触れた」; 届いた, 慣れた, and 当たった cannot follow 〜についても少し."
  },
  {
    sentence: "合格発表の掲示板で自分の受験番号を探すときは、胸が激しく（　　）した。",
    options: ["のろのろ", "どきどき", "ぶつぶつ", "うろうろ"],
    answer: 1,
    posGroup: "adverb",
    optionGlossary: [
      "のろのろ = sluggishly / slowly",
      "どきどき = pounding (of one's heart with suspense/nerves)",
      "ぶつぶつ = muttering / grumbling",
      "うろうろ = wandering around"
    ],
    explanation: "\"When I looked for my examinee number on the results board, my heart pounded hard.\" A pounding heart from anxiety or excitement (`胸が〜する`) is 「どきどきする」; のろのろ, ぶつぶつ, and うろうろ cannot take 胸が as subject."
  },

  // ==================== PAPER 9 (Q89–Q99) ====================
  {
    sentence: "天候にも恵まれ、新しい橋の建設工事は予定どおり（　　）進んでいる。",
    options: ["順調に", "率直に", "気軽に", "謙虚に"],
    answer: 0,
    posGroup: "adj",
    optionGlossary: [
      "順調に（じゅんちょうに）= smoothly / favorably",
      "率直に（そっちょくに）= frankly / candidly",
      "気軽に（きがるに）= casually / without hesitation",
      "謙虚に（けんきょに）= humbly / modestly"
    ],
    explanation: "\"Blessed with good weather as well, construction of the new bridge is progressing smoothly on schedule.\" Work or plans progressing without trouble is 「順調に進む」; 気軽に, 率直に, and 謙虚に describe human attitudes, not construction progress."
  },
  {
    sentence: "子どものころからの夢だった自分のパン屋を開くことが、今年ついに（　　）した。",
    options: ["実施", "実験", "実現", "実行"],
    answer: 2,
    posGroup: "noun",
    optionGlossary: [
      "実施（じっし）= enforcement / holding (an exam/survey)",
      "実験（じっけん）= scientific experiment",
      "実現（じつげん）= realization / coming true",
      "実行（じっこう）= carrying out (a plan/action)"
    ],
    explanation: "\"Opening my own bakery, which had been my dream since childhood, finally came true this year.\" Dreams or ideals coming true (`夢が〜する`) is 「実現する」; 実施 enforces policies/events, 実行 executes plans, and 実験 tests hypotheses."
  },
  {
    sentence: "弟は顔つきだけでなく、話し方や笑い方まで父に（　　）だ。",
    options: ["ぎりぎり", "ぴったり", "ばらばら", "そっくり"],
    answer: 3,
    posGroup: "adverb",
    optionGlossary: [
      "ぎりぎり = just barely / at the last limit",
      "ぴったり = exact fit / right on time",
      "ばらばら = scattered / disconnected",
      "そっくり = looking/acting just like / spitting image"
    ],
    explanation: "\"My younger brother is the spitting image of my father not only in his facial features but even in how he talks and laughs.\" Strong resemblance (`〜にそっくりだ`) requires 「そっくり」; ぴったり, ぎりぎり, and ばらばら do not express likeness to a person."
  },
  {
    sentence: "歯の健康のために、夜寝る前は甘いお菓子やジュースを（　　）控えるようにしている。",
    options: ["たまたま", "いったん", "なるべく", "いまにも"],
    answer: 2,
    posGroup: "adverb",
    optionGlossary: [
      "たまたま = by coincidence",
      "いったん = once / temporarily",
      "なるべく = as much as possible",
      "いまにも = at any moment"
    ],
    explanation: "\"For the health of my teeth, I try to refrain from sweet snacks and juice before going to bed at night as much as possible.\" Making an ongoing effort to avoid something whenever possible is 「なるべく控える」; いまにも, たまたま, and いったん do not fit habitual restraint."
  },
  {
    sentence: "就職活動の面接がうまくいかず悩んでいたとき、先輩からとても役立つ（　　）をもらった。",
    options: ["インタビュー", "アドバイス", "スケジュール", "アンケート"],
    answer: 1,
    posGroup: "katakana",
    optionGlossary: [
      "インタビュー = interview",
      "アドバイス = advice",
      "スケジュール = schedule",
      "アンケート = questionnaire"
    ],
    explanation: "\"When I was struggling because my job-hunting interviews weren't going well, I received very helpful advice from a senior.\" 「役立つアドバイスをもらう」 fits helpful guidance during job hunting; スケジュール, アンケート, and インタビュー do not."
  },
  {
    sentence: "今年は夏に日照時間が長かったおかげで、秋にたくさんの米を（　　）することができた。",
    options: ["製造", "収穫", "収集", "吸収"],
    answer: 1,
    posGroup: "noun",
    optionGlossary: [
      "製造（せいぞう）= factory manufacturing",
      "収穫（しゅうかく）= harvesting (crops)",
      "収集（しゅうしゅう）= collecting (stamps/garbage/data)",
      "吸収（きゅうしゅう）= absorption"
    ],
    explanation: "\"Thanks to long hours of sunshine this summer, we were able to harvest a lot of rice in autumn.\" Gathering ripened crops like rice or vegetables is 「収穫する」; 収集 collects objects/trash, 吸収 absorbs liquids/nutrients, and 製造 is industrial production."
  },
  {
    sentence: "あの喫茶店は静かなジャズが流れていて、とても落ち着いた（　　）が気に入っている。",
    options: ["気配", "景色", "模様", "雰囲気"],
    answer: 3,
    posGroup: "noun",
    optionGlossary: [
      "気配（けはい）= sign / presence (felt faintly)",
      "景色（けしき）= scenery / view",
      "模様（もよう）= pattern / design",
      "雰囲気（ふんいき）= atmosphere / ambiance"
    ],
    explanation: "\"Quiet jazz plays in that coffee shop, and I really like its calm atmosphere.\" The overall mood of a cafe (`落ち着いた〜`) is 「雰囲気」; 景色 is outdoor scenery, 模様 is visual pattern, and 気配 is a sensed presence."
  },
  {
    sentence: "町のゴミを減らしてきれいな環境を守るには、住民一人ひとりの（　　）が欠かせない。",
    options: ["協力", "指導", "応援", "援助"],
    answer: 0,
    posGroup: "noun",
    optionGlossary: [
      "協力（きょうりょく）= cooperation",
      "指導（しどう）= instruction / guidance",
      "応援（おうえん）= cheering / rooting for",
      "援助（えんじょ）= financial/humanitarian aid"
    ],
    explanation: "\"To reduce town litter and protect a clean environment, the cooperation of every single resident is indispensable.\" Working together toward a community goal is 「住民の協力」; 援助 is relief aid, 応援 is cheering from the sidelines, and 指導 is supervision."
  },
  {
    sentence: "急いで出かけたせいで、私の机の上には書類やペンがひどく（　　）いる。",
    options: ["離れて", "分かれて", "崩れて", "散らかって"],
    answer: 3,
    posGroup: "verb",
    optionGlossary: [
      "離れて（はなれて）= moving apart",
      "分かれて（わかれて）= dividing / splitting up",
      "崩れて（くずれて）= collapsing / crumbling",
      "散らかって（ちらかって）= lying cluttered / scattered messily"
    ],
    explanation: "\"Because I left in a hurry, papers and pens are lying in a terrible mess on my desk.\" A messy, untidy desk or room is 「散らかっている」; 分かれて, 離れて, and 崩れて do not describe clutter left behind."
  },
  {
    sentence: "家電製品を買う前には、いくつかの店の値段やサービスをよく（　　）から決めるようにしている。",
    options: ["数えて", "測って", "比べて", "揃えて"],
    answer: 2,
    posGroup: "verb",
    optionGlossary: [
      "数えて（かぞえて）= counting",
      "測って（はかって）= measuring",
      "比べて（くらべて）= comparing",
      "揃えて（そろえて）= gathering a full set / aligning"
    ],
    explanation: "\"Before buying home appliances, I make sure to compare the prices and services of several stores carefully before deciding.\" Weighing multiple stores' prices and services is 「比べる」; 数える (count), 測る (measure size), and 揃える (assemble) do not fit."
  },
  {
    sentence: "仕事で大きな失敗をして落ち込んでいたとき、先輩の優しい言葉にとても（　　）。",
    options: ["誘われた", "救われた", "頼まれた", "選ばれた"],
    answer: 1,
    posGroup: "verb",
    optionGlossary: [
      "誘われた（さそわれた）= was invited",
      "救われた（すくわれた）= was saved / comforted emotionally",
      "頼まれた（たのまれた）= was asked a favor",
      "選ばれた（えらばれた）= was chosen"
    ],
    explanation: "\"When I was depressed after making a big mistake at work, I felt deeply comforted by my senior's kind words.\" 「優しい言葉に救われる」 is an idiomatic passive expression meaning to be emotionally saved/comforted; the other three verbs cannot take 言葉に."
  },

  // ==================== PAPER 10 (Q100–Q110) ====================
  {
    sentence: "走っている途中で解けないように、スタートの前に運動靴のひもを固く（　　）おいた。",
    options: ["編んで", "巻いて", "結んで", "縫って"],
    answer: 2,
    posGroup: "verb",
    optionGlossary: [
      "編んで（あんで）= knitting / braiding",
      "巻いて（まいて）= wrapping / winding around",
      "結んで（むすんで）= tying (a knot/shoelace)",
      "縫って（ぬって）= sewing / stitching"
    ],
    explanation: "\"So they wouldn't come undone while running, I tied my sneaker laces tightly before the start.\" Tying shoelaces is 「靴のひもを結ぶ」; 巻く winds a scarf/bandage, 編む knits yarn, and 縫う sews fabric with a needle."
  },
  {
    sentence: "来月から住むマンションが決まったので、今日、不動産屋で（　　）を結んだ。",
    options: ["契約", "予約", "記録", "約束"],
    answer: 0,
    posGroup: "noun",
    optionGlossary: [
      "契約（けいやく）= contract / lease",
      "予約（よやく）= reservation",
      "記録（きろく）= record",
      "約束（やくそく）= personal promise / appointment"
    ],
    explanation: "\"Since the apartment I'll move into next month was decided, I signed a lease contract at the real estate agency today.\" 「契約を結ぶ」 is the exact legal/business collocation; 約束 takes をする, while 予約 and 記録 cannot collocate with を結ぶ."
  },
  {
    sentence: "この食品工場では厳しい衛生（　　）に従って、すべての商品を細かく検査している。",
    options: ["基準", "基礎", "基地", "基本"],
    answer: 0,
    posGroup: "noun",
    optionGlossary: [
      "基準（きじゅん）= standard / criterion",
      "基礎（きそ）= foundation / groundwork",
      "基地（きち）= military/expedition base",
      "基本（きほん）= basics / fundamentals"
    ],
    explanation: "\"At this food factory, every product is inspected thoroughly according to strict hygiene standards.\" Official inspection benchmarks are 「衛生・安全基準」; 基本 and 基礎 mean basics/foundations, and 基地 means an operational base."
  },
  {
    sentence: "高熱が出て頭が痛く、立ち上がると足元が（　　）してまっすぐ歩けなかった。",
    options: ["つるつる", "きらきら", "さらさら", "ふらふら"],
    answer: 3,
    posGroup: "adverb",
    optionGlossary: [
      "つるつる = slippery / glossy smooth",
      "きらきら = sparkling / glittering",
      "さらさら = smooth and dry / rustling",
      "ふらふら = dizzy / unsteady / staggering"
    ],
    explanation: "\"I had a high fever and a headache, and when I stood up my legs felt unsteady and I couldn't walk straight.\" Staggering from dizziness or fever is 「足元がふらふらする」; きらきら (sparkling), さらさら (silky), and つるつる (slippery surface) do not describe dizziness."
  },
  {
    sentence: "会議をここで（　　）休憩にして、１５分後の午後２時から再開します。",
    options: ["めったに", "とうとう", "しきりに", "いったん"],
    answer: 3,
    posGroup: "adverb",
    optionGlossary: [
      "めったに = rarely (with negative)",
      "とうとう = finally / in the end",
      "しきりに = incessantly / repeatedly",
      "いったん = temporarily / for the time being"
    ],
    explanation: "\"We will pause the meeting here for a break for now, and resume in 15 minutes at 2:00 p.m.\" Pausing an activity temporarily with the intention of resuming is 「いったん」; とうとう, しきりに, and めったに do not mean 'temporarily'."
  },
  {
    sentence: "朝から奥歯が痛かったが、大事なプレゼンが終わるまでずっと（　　）していた。",
    options: ["反省", "苦労", "我慢", "遠慮"],
    answer: 2,
    posGroup: "noun",
    optionGlossary: [
      "反省（はんせい）= self-reflection on a mistake",
      "苦労（くろう）= hardship / toil",
      "我慢（がまん）= enduring / putting up with pain or desire",
      "遠慮（えんりょ）= polite hesitation"
    ],
    explanation: "\"My back tooth had been hurting since morning, but I endured it until my important presentation was over.\" Putting up with physical pain is 「痛みを我慢する」; 遠慮, 反省, and 苦労 do not mean bearing a toothache."
  },
  {
    sentence: "最近の調査によると、若い世代ほど新聞を紙では読まない（　　）があるそうだ。",
    options: ["都合", "傾向", "流行", "方向"],
    answer: 1,
    posGroup: "noun",
    optionGlossary: [
      "都合（つごう）= convenience / circumstances",
      "傾向（けいこう）= tendency / trend",
      "流行（りゅうこう）= fashion / epidemic",
      "方向（ほうこう）= spatial/policy direction"
    ],
    explanation: "\"According to a recent survey, the younger the generation, the stronger the tendency not to read newspapers on paper.\" Statistical trends (`〜しない傾向がある`) use 「傾向」; 方向, 流行, and 都合 cannot follow 〜読まない in this pattern."
  },
  {
    sentence: "職場でのミスを減らすためには、普段から社員同士がしっかり（　　）をとることが大切だ。",
    options: ["リサイクル", "ボランティア", "コミュニケーション", "トレーニング"],
    answer: 2,
    posGroup: "katakana",
    optionGlossary: [
      "リサイクル = recycling",
      "ボランティア = volunteer work",
      "コミュニケーション = communication",
      "トレーニング = training"
    ],
    explanation: "\"To reduce workplace mistakes, it is important for employees to maintain good communication with each other on a daily basis.\" 「コミュニケーションをとる」 is a fixed collocation; トレーニング, ボランティア, and リサイクル do not collocate with をとる."
  },
  {
    sentence: "外で大きな雷の音が鳴り響いて、夜中の３時に突然目を（　　）。",
    options: ["通した", "覚ました", "閉じた", "向けた"],
    answer: 1,
    posGroup: "verb",
    optionGlossary: [
      "通した（とおした）= looked through / scanned",
      "覚ました（さました）= woke up (目を覚ます)",
      "閉じた（とじた）= closed",
      "向けた（むけた）= turned toward"
    ],
    explanation: "\"A loud clap of thunder echoed outside, and I suddenly woke up at 3 a.m.\" Waking from sleep is 「目を覚ます」; 目を閉じる means closing one's eyes, 目を向ける means turning attention to, and 目を通す means skimming documents."
  },
  {
    sentence: "海外で１年間ボランティア活動をしたことは、私の人生にとってとても（　　）経験になった。",
    options: ["窮屈な", "曖昧な", "器用な", "貴重な"],
    answer: 3,
    posGroup: "adj",
    optionGlossary: [
      "窮屈な（きゅうくつな）= cramped / tight",
      "曖昧な（あいまいな）= vague / ambiguous",
      "器用な（きような）= dexterous / handy",
      "貴重な（きちょうな）= precious / invaluable"
    ],
    explanation: "\"Doing volunteer work overseas for a year became a truly invaluable experience in my life.\" 「貴重な経験」 is a standard collocation for a rare, valuable experience; 器用な, 窮屈な, and 曖昧な cannot positively modify 経験 here."
  },
  {
    sentence: "試験終了まであと５分しかないのに問題が半分も残っていて、ひどく（　　）。",
    options: ["焦った", "怒った", "飽きた", "懲りた"],
    answer: 0,
    posGroup: "verb",
    optionGlossary: [
      "焦った（あせった）= felt rushed / panicked from time pressure",
      "怒った（おこった）= got angry",
      "飽きた（あきた）= got tired/bored of",
      "懲りた（こりた）= learned one's lesson the hard way"
    ],
    explanation: "\"With only five minutes left until the end of the exam and half the questions still remaining, I felt terribly rushed and panicked.\" Feeling flustered as time runs out is 「焦る」; 怒った, 飽きた, and 懲りた do not express time-pressure panic."
  },

  // ==================== PAPER 11 (Q111–Q121) ====================
  {
    sentence: "会場代や料理代を合計してみたら、パーティーの費用が（　　）を大幅に超えてしまった。",
    options: ["予定", "予算", "予備", "予想"],
    answer: 1,
    posGroup: "noun",
    optionGlossary: [
      "予定（よてい）= schedule / plan",
      "予算（よさん）= budget",
      "予備（よび）= spare / reserve",
      "予想（よそう）= prediction / expectation"
    ],
    explanation: "\"When we totaled the venue fee and food cost, the party expenses far exceeded the budget.\" Costs exceeding planned money is 「費用が予算を超える」; 予定 (schedule) and 予備 (spare) do not measure cost, and 予算 specifically targets financial limits."
  },
  {
    sentence: "この地方の料理は、唐辛子をたっぷり使った辛い味付けが大きな（　　）だ。",
    options: ["機能", "特徴", "性質", "役割"],
    answer: 1,
    posGroup: "noun",
    optionGlossary: [
      "機能（きのう）= function / feature (of a tool/machine)",
      "特徴（とくちょう）= distinctive characteristic / feature",
      "性質（せいしつ）= innate nature / chemical property",
      "役割（やくわり）= role / duty"
    ],
    explanation: "\"A major characteristic of this region's cuisine is its spicy seasoning using plenty of chili peppers.\" A distinguishing trait of regional culture or cuisine is 「特徴」; 性質 is material nature, 機能 is mechanical function, and 役割 is an assigned role."
  },
  {
    sentence: "濡れたタオルを固く（　　）、テーブルの上の汚れをきれいに拭き取った。",
    options: ["畳んで", "丸めて", "折って", "絞って"],
    answer: 3,
    posGroup: "verb",
    optionGlossary: [
      "畳んで（たたんで）= folding neatly (clothes/futon)",
      "丸めて（まるめて）= rolling into a ball",
      "折って（おって）= folding / snapping",
      "絞って（しぼって）= wringing out"
    ],
    explanation: "\"I wrung out the wet towel tightly and wiped the dirt cleanly off the table.\" Twisting water out of a wet cloth (`濡れたタオルを固く〜`) is 「絞る」; 折る, 畳む, and 丸める do not wring out water."
  },
  {
    sentence: "途中でどんなに苦しくても、最後まで（　　）で走り抜いた選手たちに大きな拍手が送られた。",
    options: ["逆らわない", "断らない", "疑わない", "諦めない"],
    answer: 3,
    posGroup: "verb",
    optionGlossary: [
      "逆らわない（さからわない）= not defying",
      "断らない（ことわらない）= not refusing",
      "疑わない（うたがわない）= not doubting",
      "諦めない（あきらめない）= not giving up"
    ],
    explanation: "\"Loud applause was given to the runners who never gave up until the very end no matter how painful it got along the way.\" Persevering without quitting is 「最後まで諦めない」; 逆らわない, 疑わない, and 断らない do not fit finishing a tough race."
  },
  {
    sentence: "窓の外で道路工事が始まってとても（　　）ので、図書館へ移動して勉強することにした。",
    options: ["騒がしい", "懐かしい", "慌ただしい", "羨ましい"],
    answer: 0,
    posGroup: "adj",
    optionGlossary: [
      "騒がしい（さわがしい）= noisy / loud",
      "懐かしい（なつかしい）= nostalgic / fondly remembered",
      "慌ただしい（あわただしい）= hectic / hurried",
      "羨ましい（うらやましい）= envious / enviable"
    ],
    explanation: "\"Because road construction started outside the window and it was very noisy, I decided to move to the library to study.\" Loud noise from construction interfering with study is 「騒がしい」; 羨ましい (envious), 慌ただしい (hectic schedule), and 懐かしい (nostalgic) do not fit."
  },
  {
    sentence: "友人から勧められた小説を本屋で買ってきて、家に帰ると（　　）読み始めた。",
    options: ["かえって", "せっかく", "さっそく", "ようやく"],
    answer: 2,
    posGroup: "adverb",
    optionGlossary: [
      "かえって = on the contrary",
      "せっかく = taking the trouble to",
      "さっそく = right away / without delay",
      "ようやく = finally after much difficulty"
    ],
    explanation: "\"I bought the novel my friend recommended at the bookstore and started reading it right away as soon as I got home.\" Promptly acting out of eagerness is 「さっそく」; せっかく, ようやく (after struggle), and かえって (backfiring) do not fit."
  },
  {
    sentence: "山田さんはこの工場で３０年以上も働いている（　　）の技術者なので、どんな修理も任せられる。",
    options: ["ライバル", "ゲスト", "ファン", "ベテラン"],
    answer: 3,
    posGroup: "katakana",
    optionGlossary: [
      "ライバル = rival",
      "ゲスト = guest",
      "ファン = fan / supporter",
      "ベテラン = veteran / experienced expert"
    ],
    explanation: "\"Because Mr. Yamada is a veteran engineer who has worked at this factory for over 30 years, you can entrust him with any repair.\" Someone with decades of seasoned expertise is 「ベテラン」; ゲスト, ライバル, and ファン do not describe experienced skill."
  },
  {
    sentence: "奨学金を希望する学生は、金曜日までに必要な書類を事務室へ（　　）してください。",
    options: ["報告", "連絡", "提出", "発表"],
    answer: 2,
    posGroup: "noun",
    optionGlossary: [
      "報告（ほうこく）= report (of results/status)",
      "連絡（れんらく）= contact / notification",
      "提出（ていしゅつ）= submission (of documents/assignments)",
      "発表（はっぴょう）= presentation / announcement"
    ],
    explanation: "\"Students applying for the scholarship should submit the required documents to the office by Friday.\" Handing in official forms or homework is 「書類を提出する」; 発表, 報告, and 連絡 are not used for turning in application papers."
  },
  {
    sentence: "休日の午後、電車の窓から流れる田舎の景色を何も考えずに（　　）眺めていた。",
    options: ["ぼんやり", "ぐっすり", "しっかり", "きっちり"],
    answer: 0,
    posGroup: "adverb",
    optionGlossary: [
      "ぼんやり = absentmindedly / vacantly",
      "ぐっすり = soundly (sleeping)",
      "しっかり = firmly / attentively",
      "きっちり = precisely / neatly"
    ],
    explanation: "\"On a holiday afternoon, I gazed absentmindedly at the countryside scenery passing outside the train window without thinking of anything.\" Daydreaming or gazing blankly (`何も考えずに〜眺める`) is 「ぼんやり」; しっかり and きっちり mean attentively, and ぐっすり modifies sleeping."
  },
  {
    sentence: "食事中に肘をついたり立ち歩いたりするのは、（　　）が悪いと祖父に叱られた。",
    options: ["行儀", "都合", "具合", "機嫌"],
    answer: 0,
    posGroup: "noun",
    optionGlossary: [
      "行儀（ぎょうぎ）= table/personal manners / deportment",
      "都合（つごう）= convenience / schedule",
      "具合（ぐあい）= health/mechanical condition",
      "機嫌（きげん）= mood / temper"
    ],
    explanation: "\"My grandfather scolded me that putting elbows on the table or walking around during a meal is bad manners.\" Table and posture etiquette is 「行儀が悪い」; 機嫌が悪い means grumpy, 都合が悪い means inconvenient, and 具合が悪い means feeling unwell."
  },
  {
    sentence: "駅のコインロッカーに重いスーツケースを（　　）から、身軽に古い町並みを観光した。",
    options: ["届けて", "預けて", "渡して", "授けて"],
    answer: 1,
    posGroup: "verb",
    optionGlossary: [
      "届けて（とどけて）= delivering",
      "預けて（あずけて）= leaving / storing temporarily (luggage/valuables)",
      "渡して（わたして）= handing over",
      "授けて（さずけて）= granting / bestowing"
    ],
    explanation: "\"After storing my heavy suitcase in a station coin locker, I toured the historic townscape light-handed.\" Leaving luggage in a locker or cloakroom is 「荷物を預ける」; 届ける delivers to a recipient, 渡す hands over, and 授ける bestows an award/title."
  }
];
