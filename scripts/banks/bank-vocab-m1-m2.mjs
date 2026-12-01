// Authentic Curated JLPT N3 Vocabulary Question Bank (問題1 漢字読み & 問題2 表記)
// Modeled strictly on Official JLPT N3 (2018 N3V.pdf):
// - CURATED_M1_KANJI_READING: 88 unique items (11 papers × 8 Qs: 56 two-kanji 2×2 Cartesian grids + 32 single-kanji N3 words)
// - CURATED_M2_ORTHOGRAPHY: 66 unique items (11 papers × 6 Qs: 33 two-kanji 2×2 grids + 22 shared-radical/phonetic lookalikes + 11 verb/adj okurigana lookalikes)

export const CURATED_M1_KANJI_READING = [
  // ==================== PAPER 1 (Q1–Q8) ====================
  {
    sentence: "毎朝、健康のために<u>豆</u>を使ったスープを飲んでいる。",
    target: "豆",
    reading: "まめ",
    meaning: "bean; pea; pulse",
    gridHint: null,
    options: ["いも", "まめ", "こめ", "むぎ"],
    answer: 1,
    explanation: "「豆」 is read 「まめ」 (bean/pea). Compare crop kun'yomi: 芋 (いも), 米 (こめ), 麦 (むぎ)."
  },
  {
    sentence: "試合が始まる前から会場は多くの<u>観客</u>でにぎわっていた。",
    target: "観客",
    reading: "かんきゃく",
    meaning: "audience; spectator",
    gridHint: "2×2 Grid: 1st Kanji 観 (かん vs けん) × 2nd Kanji 客 (きゃく vs ぎゃく)",
    options: ["けんぎゃく", "かんぎゃく", "けんきゃく", "かんきゃく"],
    answer: 3,
    explanation: "「観客」 is read 「かんきゃく」 (audience/spectators). Think of 観光 (かんこう) + お客さん (おきゃくさん)."
  },
  {
    sentence: "最近はスマートフォンで代金を<u>払う</u>人が増えている。",
    target: "払う",
    reading: "はらう",
    meaning: "to pay; to brush off",
    gridHint: null,
    options: ["あらう", "はらう", "ひろう", "もらう"],
    answer: 1,
    explanation: "「払う」 is read 「はらう」 (to pay). Do not confuse with 洗う (あらう, to wash) or 拾う (ひろう, to pick up)."
  },
  {
    sentence: "二人は音楽という<u>共通</u>の趣味を持っている。",
    target: "共通",
    reading: "きょうつう",
    meaning: "common; shared; mutual",
    gridHint: "2×2 Grid: 1st Kanji 共 (きょう vs こう) × 2nd Kanji 通 (つう vs つ)",
    options: ["きょうつ", "こうつう", "きょうつう", "こうつ"],
    answer: 2,
    explanation: "「共通」 is read 「きょうつう」 (common/shared), with long vowels in both syllables (cf. 交通 こうつう)."
  },
  {
    sentence: "この会社では新入社員のための<u>訓練</u>が三週間行われる。",
    target: "訓練",
    reading: "くんれん",
    meaning: "training; drill",
    gridHint: "2×2 Grid: 1st Kanji 訓 (くん vs ぐん) × 2nd Kanji 練 (れん vs れい)",
    options: ["くんれい", "くんれん", "ぐんれい", "ぐんれん"],
    answer: 1,
    explanation: "「訓練」 is read 「くんれん」 (training/drill): 訓 (くん, as in 訓読み) + 練 (れん, as in 練習 れんしゅう)."
  },
  {
    sentence: "台風の影響で飛行機の<u>到着</u>が一時間遅れた。",
    target: "到着",
    reading: "とうちゃく",
    meaning: "arrival",
    gridHint: "2×2 Grid: 1st Kanji 到 (とう vs と) × 2nd Kanji 着 (ちゃく vs つく)",
    options: ["とうちゃく", "とうつく", "とちゃく", "とつく"],
    answer: 0,
    explanation: "「到着」 is read 「とうちゃく」 (arrival): long vowel とう + on'yomi ちゃく (つく is the kun'yomi 着く)."
  },
  {
    sentence: "仕上げにレモン汁を少し<u>加える</u>と香りがよくなる。",
    target: "加える",
    reading: "くわえる",
    meaning: "to add; to include",
    gridHint: null,
    options: ["かえる", "くわえる", "こえる", "かぞえる"],
    answer: 1,
    explanation: "「加える」 is read 「くわえる」 (to add). か is the on'yomi (参加 さんか), whereas the verb kun'yomi is くわえる."
  },
  {
    sentence: "買い物をするときは商品の値段だけでなく<u>税金</u>も確認する。",
    target: "税金",
    reading: "ぜいきん",
    meaning: "tax; duty",
    gridHint: "2×2 Grid: 1st Kanji 税 (ぜい/ぜっ vs せい/せっ) × 2nd Kanji 金 (きん)",
    options: ["ぜいきん", "ぜっきん", "せいきん", "せっきん"],
    answer: 0,
    explanation: "「税金」 is read 「ぜいきん」 (tax). Do not confuse 税 (ぜい) with 説 (せつ/せっ), which shares the right-hand component 兌."
  },

  // ==================== PAPER 2 (Q9–Q16) ====================
  {
    sentence: "割れないようにガラスのコップを新聞紙で丁寧に<u>包む</u>。",
    target: "包む",
    reading: "つつむ",
    meaning: "to wrap; to pack",
    gridHint: null,
    options: ["たたむ", "きざむ", "つつむ", "はさむ"],
    answer: 2,
    explanation: "「包む」 is read 「つつむ」 (to wrap). Compare 畳む (たたむ, to fold), 刻む (きざむ, to chop), and 挟む (はさむ, to pinch/insert)."
  },
  {
    sentence: "年に一度は病院で血液の<u>検査</u>を受けるようにしている。",
    target: "検査",
    reading: "けんさ",
    meaning: "inspection; medical checkup",
    gridHint: "2×2 Grid: 1st Kanji 検 (けん vs げん) × 2nd Kanji 査 (さ vs ざ)",
    options: ["げんざ", "けんざ", "げんさ", "けんさ"],
    answer: 3,
    explanation: "「検査」 is read 「けんさ」 (inspection/examination), with unvoiced けん and unvoiced さ."
  },
  {
    sentence: "東京から大阪まで新幹線で<u>往復</u>する切符を買った。",
    target: "往復",
    reading: "おうふく",
    meaning: "round trip; going and returning",
    gridHint: "2×2 Grid: 1st Kanji 往 (おう vs お) × 2nd Kanji 復 (ふく vs ぶく)",
    options: ["おうふく", "おうぶく", "おふく", "おぶく"],
    answer: 0,
    explanation: "「往復」 is read 「おうふく」 (round trip): long vowel おう + unvoiced ふく (no rendaku)."
  },
  {
    sentence: "少し走っただけでたくさん<u>汗</u>をかいてしまった。",
    target: "汗",
    reading: "あせ",
    meaning: "sweat; perspiration",
    gridHint: null,
    options: ["いき", "せき", "ねつ", "あせ"],
    answer: 3,
    explanation: "「汗」 is read 「あせ」 (sweat). Compare 息 (いき, breath), 咳 (せき, cough), and 熱 (ねつ, fever)."
  },
  {
    sentence: "修理に出す前にパソコンの<u>状態</u>を詳しくメモした。",
    target: "状態",
    reading: "じょうたい",
    meaning: "state; condition",
    gridHint: "2×2 Grid: 1st Kanji 状 (じょう vs しょう) × 2nd Kanji 態 (たい vs だい)",
    options: ["しょうたい", "じょうたい", "しょうだい", "じょうだい"],
    answer: 1,
    explanation: "「状態」 is read 「じょうたい」 (state/condition): voiced じょう + unvoiced たい (cf. 態度 たいど)."
  },
  {
    sentence: "この古い切手にはとても高い<u>価値</u>があるそうだ。",
    target: "価値",
    reading: "かち",
    meaning: "value; worth; merit",
    gridHint: "2×2 Grid: 1st Kanji 価 (か vs が) × 2nd Kanji 値 (ち vs じ)",
    options: ["かじ", "がち", "かち", "がじ"],
    answer: 2,
    explanation: "「価値」 is read 「かち」 (value/worth): 価 (か, as in 価格 かかく) + 値 (ち)."
  },
  {
    sentence: "旅行の間、ペットを近くのホテルに<u>預ける</u>ことにした。",
    target: "預ける",
    reading: "あずける",
    meaning: "to leave in someone's care; to deposit",
    gridHint: null,
    options: ["あずける", "とどける", "さずける", "もうける"],
    answer: 0,
    explanation: "「預ける」 is read 「あずける」 (to entrust/deposit). Compare 届ける (とどける, to deliver) and 授ける (さずける, to grant)."
  },
  {
    sentence: "二つの店のサービスと料金を<u>比較</u>してから決めた。",
    target: "比較",
    reading: "ひかく",
    meaning: "comparison",
    gridHint: "2×2 Grid: 1st Kanji 比 (ひ vs び) × 2nd Kanji 較 (かく vs こう)",
    options: ["ひこう", "びこう", "びかく", "ひかく"],
    answer: 3,
    explanation: "「比較」 is read 「ひかく」 (comparison). Even though 較 contains 交 (こう in 学校), here it is read かく."
  },

  // ==================== PAPER 3 (Q17–Q24) ====================
  {
    sentence: "自転車のブレーキに問題がないか定期的に<u>整備</u>している。",
    target: "整備",
    reading: "せいび",
    meaning: "maintenance; servicing; putting in order",
    gridHint: "2×2 Grid: 1st Kanji 整 (せい vs しょう) × 2nd Kanji 備 (び vs ひ)",
    options: ["せいび", "せいひ", "しょうび", "しょうひ"],
    answer: 0,
    explanation: "「整備」 is read 「せいび」 (maintenance): 整 (せい, as in 整理) + 備 (び, as in 準備 じゅんび)."
  },
  {
    sentence: "あまりにもうまい話だったので、最初は少し<u>疑う</u>気持ちがあった。",
    target: "疑う",
    reading: "うたがう",
    meaning: "to doubt; to suspect",
    gridHint: null,
    options: ["したがう", "ためらう", "うたがう", "うやまう"],
    answer: 2,
    explanation: "「疑う」 is read 「うたがう」 (to doubt/suspect). Compare 従う (したがう, to obey/follow) and 敬う (うやまう, to respect)."
  },
  {
    sentence: "地域の人たちの<u>協力</u>のおかげで祭りは大成功だった。",
    target: "協力",
    reading: "きょうりょく",
    meaning: "cooperation; collaboration",
    gridHint: "2×2 Grid: 1st Kanji 協 (きょう vs きょ) × 2nd Kanji 力 (りょく vs りき)",
    options: ["きょうりき", "きょりき", "きょりょく", "きょうりょく"],
    answer: 3,
    explanation: "「協力」 is read 「きょうりょく」 (cooperation): long vowel きょう + りょく (not りき)."
  },
  {
    sentence: "新しい薬を飲んだら、すぐに<u>効果</u>があらわれた。",
    target: "効果",
    reading: "こうか",
    meaning: "effect; effectiveness; result",
    gridHint: "2×2 Grid: 1st Kanji 効 (こう vs こ) × 2nd Kanji 果 (か vs が)",
    options: ["こうが", "こうか", "こか", "こが"],
    answer: 1,
    explanation: "「効果」 is read 「こうか」 (effect/effectiveness): long vowel こう + unvoiced か (cf. 結果 けっか)."
  },
  {
    sentence: "映画の最後の場面で感動して<u>涙</u>が出そうになった。",
    target: "涙",
    reading: "なみだ",
    meaning: "tear; teardrops",
    gridHint: null,
    options: ["まぶた", "ひとみ", "まつげ", "なみだ"],
    answer: 3,
    explanation: "「涙」 is read 「なみだ」 (tears). Compare eye-related nouns: 瞼 (まぶた, eyelid), 瞳 (ひとみ, pupil), 睫毛 (まつげ, eyelash)."
  },
  {
    sentence: "計画を進めるには部長の<u>承認</u>をもらう必要がある。",
    target: "承認",
    reading: "しょうにん",
    meaning: "approval; recognition; consent",
    gridHint: "2×2 Grid: 1st Kanji 承 (しょう vs じょう) × 2nd Kanji 認 (にん vs じん)",
    options: ["しょうにん", "しょうじん", "じょうにん", "じょうじん"],
    answer: 0,
    explanation: "「承認」 is read 「しょうにん」 (approval): 承 (しょう, as in 承知 しょうち) + 認 (にん, as in 確認 かくにん)."
  },
  {
    sentence: "すでに別の予定が入っているため、食事の誘いを<u>断る</u>しかなかった。",
    target: "断る",
    reading: "ことわる",
    meaning: "to refuse; to decline; to ask leave",
    gridHint: null,
    options: ["こだわる", "ことわる", "あやまる", "さだまる"],
    answer: 1,
    explanation: "「断る」 is read 「ことわる」 (to decline/refuse). Do not confuse with こだわる (to be particular about)."
  },
  {
    sentence: "新しい駅ができてから、この町は急速に<u>発展</u>した。",
    target: "発展",
    reading: "はってん",
    meaning: "development; growth; expansion",
    gridHint: "2×2 Grid: 1st Kanji 発 (はっ vs ほっ) × 2nd Kanji 展 (てん vs せん)",
    options: ["ほってん", "はっせん", "はってん", "ほっせん"],
    answer: 2,
    explanation: "「発展」 is read 「はってん」 (development/growth): 発 assimilates to はっ before てん (cf. 展覧会 てんらんかい)."
  },

  // ==================== PAPER 4 (Q25–Q32) ====================
  {
    sentence: "時間が足りないので、細かい例を<u>省く</u>ことにした。",
    target: "省く",
    reading: "はぶく",
    meaning: "to omit; to leave out; to cut down",
    gridHint: null,
    options: ["のぞく", "はじく", "みがく", "はぶく"],
    answer: 3,
    explanation: "「省く」 is read 「はぶく」 (to omit/save). Compare 除く (のぞく, to remove/exclude) and 磨く (みがく, to polish)."
  },
  {
    sentence: "理科の授業で水の性質を調べる<u>実験</u>を行った。",
    target: "実験",
    reading: "じっけん",
    meaning: "experiment; lab test",
    gridHint: "2×2 Grid: 1st Kanji 実 (じつ vs じっ) × 2nd Kanji 験 (けん vs かん)",
    options: ["じつけん", "じっけん", "じつかん", "じっかん"],
    answer: 1,
    explanation: "「実験」 is read 「じっけん」 (experiment), with geminate っ before けん (cf. 実感 じっかん = real feeling)."
  },
  {
    sentence: "自分の気持ちを適切な言葉で<u>表現</u>するのは難しい。",
    target: "表現",
    reading: "ひょうげん",
    meaning: "expression; representation",
    gridHint: "2×2 Grid: 1st Kanji 表 (ひょう vs びょう) × 2nd Kanji 現 (げん vs けん)",
    options: ["ひょうげん", "ひょうけん", "びょうげん", "びょうけん"],
    answer: 0,
    explanation: "「表現」 is read 「ひょうげん」 (expression): 表 (ひょう, as in 発表) + 現 (げん, as in 現在 げんざい)."
  },
  {
    sentence: "今朝は山の方に濃い<u>霧</u>が出ていて、遠くが見えなかった。",
    target: "霧",
    reading: "きり",
    meaning: "fog; mist",
    gridHint: null,
    options: ["しも", "つゆ", "きり", "にじ"],
    answer: 2,
    explanation: "「霧」 is read 「きり」 (fog/mist). Compare weather words: 霜 (しも, frost), 露 (つゆ, dew), 虹 (にじ, rainbow)."
  },
  {
    sentence: "本を読み終わったあと、ノートに短い<u>感想</u>を書いた。",
    target: "感想",
    reading: "かんそう",
    meaning: "impressions; thoughts; feelings",
    gridHint: "2×2 Grid: 1st Kanji 感 (かん vs がん) × 2nd Kanji 想 (そう vs ぞう)",
    options: ["かんぞう", "がんそう", "がんぞう", "かんそう"],
    answer: 3,
    explanation: "「感想」 is read 「かんそう」 (impressions/thoughts). 想 is unvoiced そう here (unlike 想像 そうぞう where 像 is voiced)."
  },
  {
    sentence: "日本の古い木造建築は地震に強い<u>構造</u>になっている。",
    target: "構造",
    reading: "こうぞう",
    meaning: "structure; construction",
    gridHint: "2×2 Grid: 1st Kanji 構 (こう vs ごう) × 2nd Kanji 造 (ぞう vs そう)",
    options: ["こうそう", "こうぞう", "ごうそう", "ごうぞう"],
    answer: 1,
    explanation: "「構造」 is read 「こうぞう」 (structure): 構 (こう) + 造 (ぞう, as in 製造 せいぞう)."
  },
  {
    sentence: "引っ越しが落ち着いたら、友人を新しい家に<u>招く</u>つもりだ。",
    target: "招く",
    reading: "まねく",
    meaning: "to invite; to beckon",
    gridHint: null,
    options: ["まねく", "えがく", "ひびく", "なげく"],
    answer: 0,
    explanation: "「招く」 is read 「まねく」 (to invite). Compare 描く (えがく, to draw), 響く (ひびく, to echo), and 嘆く (なげく, to lament)."
  },
  {
    sentence: "三つのコースの中から自分のレベルに合うものを<u>選択</u>できる。",
    target: "選択",
    reading: "せんたく",
    meaning: "selection; choice",
    gridHint: "2×2 Grid: 1st Kanji 選 (せん vs ぜん) × 2nd Kanji 択 (たく vs しゃく)",
    options: ["せんしゃく", "ぜんたく", "せんたく", "ぜんしゃく"],
    answer: 2,
    explanation: "「選択」 is read 「せんたく」 (selection/choice). Although 択 contains 尺 (しゃく), in 選択 it is read たく."
  },

  // ==================== PAPER 5 (Q33–Q40) ====================
  {
    sentence: "最後まで仕事をやり遂げるのがリーダーの<u>責任</u>だと思う。",
    target: "責任",
    reading: "せきにん",
    meaning: "responsibility; duty",
    gridHint: "2×2 Grid: 1st Kanji 責 (せき vs しゃく) × 2nd Kanji 任 (にん vs じん)",
    options: ["しゃくにん", "せきじん", "しゃくじん", "せきにん"],
    answer: 3,
    explanation: "「責任」 is read 「せきにん」 (responsibility): 責 (せき) + 任 (にん, as in 任せる / 担任 たんにん)."
  },
  {
    sentence: "店が忙しくなったので、新しくアルバイトを二人<u>雇う</u>ことにした。",
    target: "雇う",
    reading: "やとう",
    meaning: "to hire; to employ",
    gridHint: null,
    options: ["まよう", "やとう", "さそう", "かよう"],
    answer: 1,
    explanation: "「雇う」 is read 「やとう」 (to employ/hire). Compare 迷う (まよう), 誘う (さそう), and 通う (かよう)."
  },
  {
    sentence: "口座を開くには住所を<u>証明</u>できる書類が必要です。",
    target: "証明",
    reading: "しょうめい",
    meaning: "proof; verification; certification",
    gridHint: "2×2 Grid: 1st Kanji 証 (しょう vs せい) × 2nd Kanji 明 (めい vs みょう)",
    options: ["しょうめい", "しょうみょう", "せいめい", "せいみょう"],
    answer: 0,
    explanation: "「証明」 is read 「しょうめい」 (proof/certification): 証 (しょう) + 明 (めい, as in 説明 せつめい)."
  },
  {
    sentence: "会議では新しい規則に<u>賛成</u>する意見が多かった。",
    target: "賛成",
    reading: "さんせい",
    meaning: "approval; agreement; favor",
    gridHint: "2×2 Grid: 1st Kanji 賛 (さん vs ざん) × 2nd Kanji 成 (せい vs じょう)",
    options: ["ざんせい", "さんじょう", "さんせい", "ざんじょう"],
    answer: 2,
    explanation: "「賛成」 is read 「さんせい」 (agreement/in favor): unvoiced さん + せい (as in 成功 せいこう)."
  },
  {
    sentence: "急に空が暗くなり、遠くで<u>雷</u>の音が聞こえた。",
    target: "雷",
    reading: "かみなり",
    meaning: "thunder; lightning",
    gridHint: null,
    options: ["かみなり", "いなずま", "あらし", "ふぶき"],
    answer: 0,
    explanation: "「雷」 is read 「かみなり」 (thunder/lightning). Compare 稲妻 (いなずま, flash of lightning), 嵐 (あらし, storm), and 吹雪 (ふぶき, blizzard)."
  },
  {
    sentence: "両親の<u>反対</u>を押し切って海外へ留学した。",
    target: "反対",
    reading: "はんたい",
    meaning: "opposition; opposite; objection",
    gridHint: "2×2 Grid: 1st Kanji 反 (はん vs ばん) × 2nd Kanji 対 (たい vs つい)",
    options: ["はんつい", "ばんたい", "ばんつい", "はんたい"],
    answer: 3,
    explanation: "「反対」 is read 「はんたい」 (opposition/opposite): 反 (はん) + 対 (たい; つい is only used for pairs like 一対)."
  },
  {
    sentence: "困ったときでも親にばかり<u>頼る</u>のではなく、自分で考えたい。",
    target: "頼る",
    reading: "たよる",
    meaning: "to rely on; to depend on",
    gridHint: null,
    options: ["いのる", "さぐる", "たよる", "はかる"],
    answer: 2,
    explanation: "「頼る」 is read 「たよる」 (to rely on). Note that 頼む is たのむ (to request), whereas 頼る is たよる."
  },
  {
    sentence: "来月発売される新作映画に今から大きな<u>期待</u>が集まっている。",
    target: "期待",
    reading: "きたい",
    meaning: "expectation; anticipation; hope",
    gridHint: "2×2 Grid: 1st Kanji 期 (き vs ご) × 2nd Kanji 待 (たい vs だい)",
    options: ["きだい", "きたい", "ごたい", "ごだい"],
    answer: 1,
    explanation: "「期待」 is read 「きたい」 (expectation): 期 (き, as in 期間) + 待 (たい, as in 招待 しょうたい)."
  },

  // ==================== PAPER 6 (Q41–Q48) ====================
  {
    sentence: "転ばないように階段の手すりをしっかり<u>握る</u>ようにしている。",
    target: "握る",
    reading: "にぎる",
    meaning: "to grip; to grasp; to clasp",
    gridHint: null,
    options: ["にぎる", "かぎる", "ちぎる", "よぎる"],
    answer: 0,
    explanation: "「握る」 is read 「にぎる」 (to grasp/hold, also in 握り寿司). Compare 限る (かぎる, to limit) and 千切る (ちぎる, to tear off)."
  },
  {
    sentence: "アンケートの結果、勤務時間の短縮を<u>希望</u>する社員が多かった。",
    target: "希望",
    reading: "きぼう",
    meaning: "hope; wish; aspiration",
    gridHint: "2×2 Grid: 1st Kanji 希 (き vs け) × 2nd Kanji 望 (ぼう vs もう)",
    options: ["きもう", "けぼう", "きぼう", "けもう"],
    answer: 2,
    explanation: "「希望」 is read 「きぼう」 (hope/wish): 希 (き) + 望 (ぼう, as in 展望 てんぼう)."
  },
  {
    sentence: "住民たちは市に対して安全な道路づくりを強く<u>要求</u>した。",
    target: "要求",
    reading: "ようきゅう",
    meaning: "demand; firm request; requirement",
    gridHint: "2×2 Grid: 1st Kanji 要 (よう vs よ) × 2nd Kanji 求 (きゅう vs きゅ)",
    options: ["ようきゅ", "よきゅう", "よきゅ", "ようきゅう"],
    answer: 3,
    explanation: "「要求」 is read 「ようきゅう」 (demand/request), with long vowels in both syllables (cf. 必要 ひつよう + 求人 きゅうじん)."
  },
  {
    sentence: "本棚の上にたまった<u>埃</u>をぬれた布で拭き取った。",
    target: "埃",
    reading: "ほこり",
    meaning: "dust",
    gridHint: null,
    options: ["けむり", "ほこり", "かおり", "くもり"],
    answer: 1,
    explanation: "「埃」 is read 「ほこり」 (dust). Compare 煙 (けむり, smoke), 香り (かおり, fragrance), and 曇り (くもり, cloudiness)."
  },
  {
    sentence: "冷房が強すぎたので、エアコンの温度を少し<u>調節</u>した。",
    target: "調節",
    reading: "ちょうせつ",
    meaning: "adjustment; regulation; tuning",
    gridHint: "2×2 Grid: 1st Kanji 調 (ちょう vs ちょ) × 2nd Kanji 節 (せつ vs ぜつ)",
    options: ["ちょうせつ", "ちょうぜつ", "ちょせつ", "ちょぜつ"],
    answer: 0,
    explanation: "「調節」 is read 「ちょうせつ」 (adjustment): long vowel ちょう + unvoiced せつ (as in 季節 きせつ)."
  },
  {
    sentence: "過去十年間の人口の<u>増減</u>をグラフにまとめた。",
    target: "増減",
    reading: "ぞうげん",
    meaning: "increase and decrease; fluctuation",
    gridHint: "2×2 Grid: 1st Kanji 増 (ぞう vs そう) × 2nd Kanji 減 (げん vs けん)",
    options: ["そうけん", "そうげん", "ぞうげん", "ぞうけん"],
    answer: 2,
    explanation: "「増減」 is read 「ぞうげん」 (increase and decrease): 増 (ぞう, voiced) + 減 (げん, voiced)."
  },
  {
    sentence: "泣いている赤ちゃんを両手でそっと<u>抱く</u>と、すぐに泣きやんだ。",
    target: "抱く",
    reading: "だく",
    meaning: "to hold in one's arms; to hug",
    gridHint: null,
    options: ["まく", "ふく", "ぬく", "だく"],
    answer: 3,
    explanation: "「抱く」 for physically holding a baby/object in one's arms is read 「だく」. Compare 巻く (まく), 拭く (ふく), and 抜く (ぬく)."
  },
  {
    sentence: "地図の文字が小さかったので、画面を<u>拡大</u>して見た。",
    target: "拡大",
    reading: "かくだい",
    meaning: "magnification; enlargement; expansion",
    gridHint: "2×2 Grid: 1st Kanji 拡 (かく vs こう) × 2nd Kanji 大 (だい vs たい)",
    options: ["かくたい", "かくだい", "こうたい", "こうだい"],
    answer: 1,
    explanation: "「拡大」 is read 「かくだい」 (enlargement/expansion): 拡 is かく (unlike 広 こう) + 大 (だい)."
  },

  // ==================== PAPER 7 (Q49–Q56) ====================
  {
    sentence: "野菜と魚を中心に、<u>栄養</u>のバランスを考えて料理を作る。",
    target: "栄養",
    reading: "えいよう",
    meaning: "nutrition; nourishment",
    gridHint: "2×2 Grid: 1st Kanji 栄 (えい vs え) × 2nd Kanji 養 (よう vs よ)",
    options: ["えいよ", "えよう", "えいよう", "えよ"],
    answer: 2,
    explanation: "「栄養」 is read 「えいよう」 (nutrition), with long vowels in both syllables (えい + よう)."
  },
  {
    sentence: "西の海にゆっくりと夕日が<u>沈む</u>景色はとても美しかった。",
    target: "沈む",
    reading: "しずむ",
    meaning: "to sink; to set (of the sun)",
    gridHint: null,
    options: ["しずむ", "すすむ", "ちぢむ", "なやむ"],
    answer: 0,
    explanation: "「沈む」 is read 「しずむ」 (to sink/set). Compare 進む (すすむ, to advance), 縮む (ちぢむ, to shrink), and 悩む (なやむ, to worry)."
  },
  {
    sentence: "睡眠を十分にとることは<u>健康</u>を守るために欠かせない。",
    target: "健康",
    reading: "けんこう",
    meaning: "health; good health",
    gridHint: "2×2 Grid: 1st Kanji 健 (けん vs げん) × 2nd Kanji 康 (こう vs ごう)",
    options: ["けんごう", "げんこう", "げんごう", "けんこう"],
    answer: 3,
    explanation: "「健康」 is read 「けんこう」 (health), with unvoiced けん + unvoiced long vowel こう."
  },
  {
    sentence: "午後は予約した患者の<u>診察</u>だけを行っています。",
    target: "診察",
    reading: "しんさつ",
    meaning: "medical examination; consultation",
    gridHint: "2×2 Grid: 1st Kanji 診 (しん vs ちん) × 2nd Kanji 察 (さつ vs ざつ)",
    options: ["ちんさつ", "しんさつ", "しんざつ", "ちんざつ"],
    answer: 1,
    explanation: "「診察」 is read 「しんさつ」 (medical examination). Do not confuse 診 (しん) with 珍 (ちん, rare), which shares the right-hand component."
  },
  {
    sentence: "祖父は家の裏にある小さな<u>畑</u>でトマトやなすを育てている。",
    target: "畑",
    reading: "はたけ",
    meaning: "cultivated field; vegetable patch",
    gridHint: null,
    options: ["はやし", "みさき", "はたけ", "いずみ"],
    answer: 2,
    explanation: "「畑」 is read 「はたけ」 (field for crops). Compare 林 (はやし, woods), 岬 (みさき, cape), and 泉 (いずみ, spring)."
  },
  {
    sentence: "祖母は目の<u>手術</u>を受けて、新聞が読みやすくなったと喜んでいる。",
    target: "手術",
    reading: "しゅじゅつ",
    meaning: "surgical operation; surgery",
    gridHint: "2×2 Grid: 1st Kanji 手 (しゅ vs しゅう) × 2nd Kanji 術 (じゅつ vs しゅつ)",
    options: ["しゅじゅつ", "しゅしゅつ", "しゅうじゅつ", "しゅうしゅつ"],
    answer: 0,
    explanation: "「手術」 is read 「しゅじゅつ」 (surgery): short しゅ + voiced じゅつ (cf. 技術 ぎじゅつ)."
  },
  {
    sentence: "みんなで大きなテーブルを<u>囲む</u>と、自然と会話がはずんだ。",
    target: "囲む",
    reading: "かこむ",
    meaning: "to surround; to gather around",
    gridHint: null,
    options: ["のぞむ", "たのむ", "はげむ", "かこむ"],
    answer: 3,
    explanation: "「囲む」 is read 「かこむ」 (to surround/encircle). Compare 望む (のぞむ), 頼む (たのむ), and 励む (はげむ)."
  },
  {
    sentence: "駅の案内表示を見やすく<u>改善</u>してほしいという声が多い。",
    target: "改善",
    reading: "かいぜん",
    meaning: "improvement; betterment",
    gridHint: "2×2 Grid: 1st Kanji 改 (かい vs がい) × 2nd Kanji 善 (ぜん vs せん)",
    options: ["かいせん", "かいぜん", "がいせん", "がいぜん"],
    answer: 1,
    explanation: "「改善」 is read 「かいぜん」 (improvement): 改 (かい) + 善 (ぜん, voiced as in 最善 さいぜん)."
  },

  // ==================== PAPER 8 (Q57–Q64) ====================
  {
    sentence: "時間をかけて<u>議論</u>した結果、ようやく全員が納得する案に決まった。",
    target: "議論",
    reading: "ぎろん",
    meaning: "argument; discussion; debate",
    gridHint: "2×2 Grid: 1st Kanji 議 (ぎ vs き) × 2nd Kanji 論 (ろん vs りん)",
    options: ["きろん", "きりん", "ぎろん", "ぎりん"],
    answer: 2,
    explanation: "「議論」 is read 「ぎろん」 (discussion/debate): 議 (ぎ, as in 会議 かいぎ) + 論 (ろん, not りん as in 輪)."
  },
  {
    sentence: "素直に謝ったので、友人も今回の失敗を<u>許す</u>と言ってくれた。",
    target: "許す",
    reading: "ゆるす",
    meaning: "to forgive; to pardon; to permit",
    gridHint: null,
    options: ["ゆるす", "はずす", "こわす", "かくす"],
    answer: 0,
    explanation: "「許す」 is read 「ゆるす」 (to forgive/permit). Compare 外す (はずす, to remove), 壊す (こわす, to break), and 隠す (かくす, to hide)."
  },
  {
    sentence: "駅前で市長の候補者が熱心に<u>演説</u>をしていた。",
    target: "演説",
    reading: "えんぜつ",
    meaning: "public speech; address",
    gridHint: "2×2 Grid: 1st Kanji 演 (えん vs いん) × 2nd Kanji 説 (ぜつ vs せつ)",
    options: ["えんせつ", "いんせつ", "いんぜつ", "えんぜつ"],
    answer: 3,
    explanation: "「演説」 is read 「えんぜつ」 (public speech). Watch the rendaku: 説 becomes voiced ぜつ in 演説 (unlike 説明 せつめい)."
  },
  {
    sentence: "インターネットを使って新しい店の<u>宣伝</u>を始めた。",
    target: "宣伝",
    reading: "せんでん",
    meaning: "publicity; advertisement; promotion",
    gridHint: "2×2 Grid: 1st Kanji 宣 (せん vs ぜん) × 2nd Kanji 伝 (でん vs てん)",
    options: ["せんてん", "せんでん", "ぜんてん", "ぜんでん"],
    answer: 1,
    explanation: "「宣伝」 is read 「せんでん」 (publicity/advertising): unvoiced せん + voiced でん (as in 伝統 でんとう)."
  },
  {
    sentence: "朝早く<u>港</u>へ行くと、とれたばかりの魚が並んでいた。",
    target: "港",
    reading: "みなと",
    meaning: "harbor; port",
    gridHint: null,
    options: ["みさき", "みやこ", "みなと", "いちば"],
    answer: 2,
    explanation: "「港」 is read 「みなと」 (port/harbor). Compare 岬 (みさき, cape), 都 (みやこ, capital), and 市場 (いちば, market)."
  },
  {
    sentence: "そのサッカーの試合は今夜七時から生中継で<u>放送</u>される。",
    target: "放送",
    reading: "ほうそう",
    meaning: "broadcast; broadcasting",
    gridHint: "2×2 Grid: 1st Kanji 放 (ほう vs ほ) × 2nd Kanji 送 (そう vs ぞう)",
    options: ["ほうそう", "ほうぞう", "ほそう", "ほぞう"],
    answer: 0,
    explanation: "「放送」 is read 「ほうそう」 (broadcast): long vowel ほう + unvoiced long vowel そう."
  },
  {
    sentence: "失敗することを<u>恐れる</u>あまり、何も挑戦しないのはもったいない。",
    target: "恐れる",
    reading: "おそれる",
    meaning: "to fear; to be afraid of",
    gridHint: null,
    options: ["かくれる", "やぶれる", "みだれる", "おそれる"],
    answer: 3,
    explanation: "「恐れる」 is read 「おそれる」 (to fear). Compare 隠れる (かくれる), 破れる (やぶれる), and 乱れる (みだれる)."
  },
  {
    sentence: "今朝の新聞に私たちの町のイベントについての<u>記事</u>が載っていた。",
    target: "記事",
    reading: "きじ",
    meaning: "news article; report",
    gridHint: "2×2 Grid: 1st Kanji 記 (き vs ぎ) × 2nd Kanji 事 (じ vs し)",
    options: ["きし", "きじ", "ぎし", "ぎじ"],
    answer: 1,
    explanation: "「記事」 is read 「きじ」 (article): 記 (き, as in 日記) + 事 (じ, as in 食事 しょくじ)."
  },

  // ==================== PAPER 9 (Q65–Q72) ====================
  {
    sentence: "このカメラは暗い場所でもきれいに撮れる点で<u>優れる</u>製品だ。",
    target: "優れる",
    reading: "すぐれる",
    meaning: "to surpass; to excel; to be outstanding",
    gridHint: null,
    options: ["はずれる", "ながれる", "すぐれる", "わかれる"],
    answer: 2,
    explanation: "「優れる」 is read 「すぐれる」 (to excel/be superior). Remember: 優しい is やさしい (kind), while 優れる is すぐれる."
  },
  {
    sentence: "電車のドアの横に貼られていた旅行会社の<u>広告</u>に目が留まった。",
    target: "広告",
    reading: "こうこく",
    meaning: "advertisement; notice",
    gridHint: "2×2 Grid: 1st Kanji 広 (こう vs こ) × 2nd Kanji 告 (こく vs ごく)",
    options: ["こうこく", "こうごく", "ここく", "こごく"],
    answer: 0,
    explanation: "「広告」 is read 「こうこく」 (advertisement): 広 (こう) + 告 (こく, as in 報告 ほうこく)."
  },
  {
    sentence: "四月から奨学金の<u>制度</u>が新しく変わることになった。",
    target: "制度",
    reading: "せいど",
    meaning: "system; institution",
    gridHint: "2×2 Grid: 1st Kanji 制 (せい vs ぜい) × 2nd Kanji 度 (ど vs と)",
    options: ["せいと", "ぜいど", "ぜいと", "せいど"],
    answer: 3,
    explanation: "「制度」 is read 「せいど」 (system/institution): 制 (せい, as in 制限) + 度 (ど, as in 温度 おんど)."
  },
  {
    sentence: "雪の上に小さな動物の歩いた<u>跡</u>がずっと続いていた。",
    target: "跡",
    reading: "あと",
    meaning: "trace; tracks; mark",
    gridHint: null,
    options: ["うら", "あと", "きず", "わな"],
    answer: 1,
    explanation: "「跡」 is read 「あと」 (trace/tracks, as in 足跡 あしあと). Compare 裏 (うら, back), 傷 (きず, wound), and 罠 (わな, trap)."
  },
  {
    sentence: "大学では国際関係や<u>法律</u>について専門的に学んでいます。",
    target: "法律",
    reading: "ほうりつ",
    meaning: "law; legislation",
    gridHint: "2×2 Grid: 1st Kanji 法 (ほう vs ほ) × 2nd Kanji 律 (りつ vs れつ)",
    options: ["ほうりつ", "ほうれつ", "ほりつ", "ほれつ"],
    answer: 0,
    explanation: "「法律」 is read 「ほうりつ」 (law): long vowel ほう (as in 方法 ほうほう) + りつ."
  },
  {
    sentence: "寮で共同生活をするときは、決められた<u>規則</u>を守らなければならない。",
    target: "規則",
    reading: "きそく",
    meaning: "rule; regulation",
    gridHint: "2×2 Grid: 1st Kanji 規 (き vs ぎ) × 2nd Kanji 則 (そく vs ぞく)",
    options: ["きぞく", "ぎそく", "きそく", "ぎぞく"],
    answer: 2,
    explanation: "「規則」 is read 「きそく」 (rule/regulation), with unvoiced そく (unlike 貴族 きぞく or 義足 ぎそく)."
  },
  {
    sentence: "この包丁は刃が<u>鋭い</u>ので、使うときは指に気をつけてください。",
    target: "鋭い",
    reading: "するどい",
    meaning: "sharp; pointed; keen",
    gridHint: null,
    options: ["かしこい", "こまかい", "しぶとい", "するどい"],
    answer: 3,
    explanation: "「鋭い」 is read 「するどい」 (sharp/keen). Compare 賢い (かしこい, smart), 細かい (こまかい, fine), and しぶとい (tenacious)."
  },
  {
    sentence: "地域のパトロールを増やした結果、町の<u>犯罪</u>が大きく減った。",
    target: "犯罪",
    reading: "はんざい",
    meaning: "crime; offense",
    gridHint: "2×2 Grid: 1st Kanji 犯 (はん vs ばん) × 2nd Kanji 罪 (ざい vs さい)",
    options: ["はんさい", "はんざい", "ばんさい", "ばんざい"],
    answer: 1,
    explanation: "「犯罪」 is read 「はんざい」 (crime): 犯 (はん, as in 犯人 はんにん) + 罪 (ざい, voiced)."
  },

  // ==================== PAPER 10 (Q73–Q80) ====================
  {
    sentence: "大雨による農作物の<u>被害</u>は予想以上に大きかった。",
    target: "被害",
    reading: "ひがい",
    meaning: "damage; harm; injury",
    gridHint: "2×2 Grid: 1st Kanji 被 (ひ vs び) × 2nd Kanji 害 (がい vs かい)",
    options: ["ひがい", "ひかい", "びがい", "びかい"],
    answer: 0,
    explanation: "「被害」 is read 「ひがい」 (damage/harm): 被 (ひ) + 害 (がい, as in 災害 さいがい)."
  },
  {
    sentence: "若いころは<u>貧しい</u>暮らしをしていたが、毎日夢を持って働いた。",
    target: "貧しい",
    reading: "まずしい",
    meaning: "poor; needy; impoverished",
    gridHint: null,
    options: ["けわしい", "はげしい", "まずしい", "あやしい"],
    answer: 2,
    explanation: "「貧しい」 is read 「まずしい」 (poor/impoverished). Compare 険しい (けわしい, steep), 激しい (はげしい, intense), and 怪しい (あやしい, suspicious)."
  },
  {
    sentence: "山で道に迷った登山者がヘリコプターで無事に<u>救助</u>された。",
    target: "救助",
    reading: "きゅうじょ",
    meaning: "rescue; relief; aid",
    gridHint: "2×2 Grid: 1st Kanji 救 (きゅう vs きゅ) × 2nd Kanji 助 (じょ vs しょ)",
    options: ["きゅうしょ", "きゅしょ", "きゅじょ", "きゅうじょ"],
    answer: 3,
    explanation: "「救助」 is read 「きゅうじょ」 (rescue): 救 (きゅう, as in 救急車) + 助 (じょ)."
  },
  {
    sentence: "利用する前にアプリに名前とメールアドレスを<u>登録</u>してください。",
    target: "登録",
    reading: "とうろく",
    meaning: "registration; entry",
    gridHint: "2×2 Grid: 1st Kanji 登 (とう vs と) × 2nd Kanji 録 (ろく vs りょく)",
    options: ["とうりょく", "とうろく", "とろく", "とりょく"],
    answer: 1,
    explanation: "「登録」 is read 「とうろく」 (registration). Note: 登 is と in 登山 (とざん) but とう here, and 録 is ろく (not りょく like 緑)."
  },
  {
    sentence: "考えごとをするときに髪を触るのが彼の昔からの<u>癖</u>だ。",
    target: "癖",
    reading: "くせ",
    meaning: "habit; quirk; peculiarity",
    gridHint: null,
    options: ["くせ", "あざ", "しわ", "つみ"],
    answer: 0,
    explanation: "「癖」 is read 「くせ」 (habit/quirk). Compare 痣 (あざ, bruise/birthmark), 皺 (しわ, wrinkle), and 罪 (つみ, sin/crime)."
  },
  {
    sentence: "火事で家や<u>財産</u>を失わないように、日ごろから火の元に注意している。",
    target: "財産",
    reading: "ざいさん",
    meaning: "property; fortune; assets",
    gridHint: "2×2 Grid: 1st Kanji 財 (ざい vs さい) × 2nd Kanji 産 (さん vs ざん)",
    options: ["さいさん", "さいざん", "ざいさん", "ざいざん"],
    answer: 2,
    explanation: "「財産」 is read 「ざいさん」 (property/assets). Watch out: 財 is unvoiced さい in 財布 (さいふ), but voiced ざい in 財産!"
  },
  {
    sentence: "留学して半年が過ぎ、母の作る家庭料理が<u>恋しい</u>と感じる。",
    target: "恋しい",
    reading: "こいしい",
    meaning: "missed; longed for; dear",
    gridHint: null,
    options: ["したしい", "ひとしい", "かなしい", "こいしい"],
    answer: 3,
    explanation: "「恋しい」 is read 「こいしい」 (yearned for/missed). Compare 親しい (したしい, close), 等しい (ひとしい, equal), and 悲しい (かなしい, sad)."
  },
  {
    sentence: "食事のあと、テーブルで別々に<u>勘定</u>を済ませた。",
    target: "勘定",
    reading: "かんじょう",
    meaning: "bill; check; calculation",
    gridHint: "2×2 Grid: 1st Kanji 勘 (かん vs がん) × 2nd Kanji 定 (じょう vs てい)",
    options: ["かんてい", "かんじょう", "がんてい", "がんじょう"],
    answer: 1,
    explanation: "「勘定」 is read 「かんじょう」 (bill/check). Although 定 is usually てい (予定 よてい), in 勘定 it takes the special reading じょう."
  },

  // ==================== PAPER 11 (Q81–Q88) ====================
  {
    sentence: "来週の金曜日は<u>都合</u>が悪いので、別の日に変えていただけますか。",
    target: "都合",
    reading: "つごう",
    meaning: "circumstances; convenience; schedule",
    gridHint: "2×2 Grid: 1st Kanji 都 (つ vs と) × 2nd Kanji 合 (ごう vs こう)",
    options: ["つごう", "つこう", "とごう", "とこう"],
    answer: 0,
    explanation: "「都合」 is read 「つごう」 (convenience/schedule): 都 is read つ here (unlike 都会 とかい) + 合 (ごう)."
  },
  {
    sentence: "長い年月をかけて磨かれた職人の<u>技</u>に、見学者たちは感心した。",
    target: "技",
    reading: "わざ",
    meaning: "technique; skill; craft",
    gridHint: null,
    options: ["えだ", "うで", "わざ", "かた"],
    answer: 2,
    explanation: "「技」 as a standalone noun is read 「わざ」 (skill/technique). Do not confuse visually with 枝 (えだ, branch)."
  },
  {
    sentence: "この地域の気候には夏が涼しく冬に雪が多いという<u>特徴</u>がある。",
    target: "特徴",
    reading: "とくちょう",
    meaning: "feature; characteristic; trait",
    gridHint: "2×2 Grid: 1st Kanji 特 (とく vs とっ) × 2nd Kanji 徴 (ちょう vs ちゅう)",
    options: ["とくちゅう", "とっちょう", "とっちゅう", "とくちょう"],
    answer: 3,
    explanation: "「特徴」 is read 「とくちょう」 (characteristic): 特 stays とく before ち here (unlike 特急 とっきゅう) + 徴 (ちょう)."
  },
  {
    sentence: "双子の兄弟でも、話し方や<u>性格</u>はまったく違っている。",
    target: "性格",
    reading: "せいかく",
    meaning: "personality; character",
    gridHint: "2×2 Grid: 1st Kanji 性 (せい vs しょう) × 2nd Kanji 格 (かく vs きゃく)",
    options: ["せいきゃく", "せいかく", "しょうかく", "しょうきゃく"],
    answer: 1,
    explanation: "「性格」 is read 「せいかく」 (personality): 性 (せい; しょう in 相性) + 格 (かく, not きゃく like 客)."
  },
  {
    sentence: "熱があるかもしれないので、子どもの<u>額</u>にそっと手を当てた。",
    target: "額",
    reading: "ひたい",
    meaning: "forehead; brow",
    gridHint: null,
    options: ["ほお", "あご", "まゆ", "ひたい"],
    answer: 3,
    explanation: "「額」 meaning 'forehead' is read 「ひたい」. Compare facial nouns: 頬 (ほお, cheek), 顎 (あご, chin/jaw), and 眉 (まゆ, eyebrow)."
  },
  {
    sentence: "彼はまじめな顔で<u>冗談</u>を言うので、いつも周りを笑わせる。",
    target: "冗談",
    reading: "じょうだん",
    meaning: "joke; jest",
    gridHint: "2×2 Grid: 1st Kanji 冗 (じょう vs しょう) × 2nd Kanji 談 (だん vs たん)",
    options: ["しょうたん", "しょうだん", "じょうだん", "じょうたん"],
    answer: 2,
    explanation: "「冗談」 is read 「じょうだん」 (joke): voiced じょう + voiced だん (as in 相談 そうだん)."
  },
  {
    sentence: "歯が痛かったが、仕事が終わるまでなんとか<u>我慢</u>した。",
    target: "我慢",
    reading: "がまん",
    meaning: "patience; endurance; self-control",
    gridHint: "2×2 Grid: 1st Kanji 我 (が vs わ) × 2nd Kanji 慢 (まん vs ばん)",
    options: ["がまん", "がばん", "わまん", "わばん"],
    answer: 0,
    explanation: "「我慢」 is read 「がまん」 (patience/endurance): 我 (on'yomi が, vs kun'yomi われ) + 慢 (まん)."
  },
  {
    sentence: "夜遅くに大きな音を出すと、近所の人に<u>迷惑</u>がかかる。",
    target: "迷惑",
    reading: "めいわく",
    meaning: "trouble; annoyance; nuisance",
    gridHint: "2×2 Grid: 1st Kanji 迷 (めい vs まい) × 2nd Kanji 惑 (わく vs こく)",
    options: ["めいこく", "めいわく", "まいわく", "まいこく"],
    answer: 1,
    explanation: "「迷惑」 is read 「めいわく」 (nuisance/trouble). Note: 迷 is まい in 迷子 (まいご), but めい in 迷惑."
  }
];

export const CURATED_M2_ORTHOGRAPHY = [
  // ==================== PAPER 1 (Q1–Q6) ====================
  {
    sentence: "風が強い日は海の<u>なみ</u>が高くなるので泳がない方がいい。",
    target: "なみ",
    kanji: "波",
    meaning: "wave",
    gridHint: "Radical Hint: Water radical 氵 nouns (池 pond, 湖 lake, 港 port, 波 wave)",
    options: ["池", "湖", "港", "波"],
    answer: 3,
    explanation: "「なみ」 (wave) is written 「波」 (氵 water + 皮). Compare 池 (いけ, pond), 湖 (みずうみ, lake), and 港 (みなと, port)."
  },
  {
    sentence: "今回のイベントの結果にはスタッフ全員が<u>まんぞく</u>している。",
    target: "まんぞく",
    kanji: "満足",
    meaning: "satisfaction",
    gridHint: "2×2 Grid: 1st Kanji (満 full vs 万 10,000) × 2nd Kanji (足 enough vs 続 continue)",
    options: ["満続", "万続", "満足", "万足"],
    answer: 2,
    explanation: "「まんぞく」 (satisfaction) is written 「満足」 (満=full + 足=enough/足りる)."
  },
  {
    sentence: "電車の中で赤ちゃんが気持ちよさそうに<u>ねむって</u>います。",
    target: "ねむって",
    kanji: "眠って",
    meaning: "sleeping",
    gridHint: "Okurigana & Radical Hint: 眠る (ねむる → 眠って) vs 寝る (ねる → 寝て) and 眼 (め/がん)",
    options: ["寝って", "宿って", "眼って", "眠って"],
    answer: 3,
    explanation: "「ねむって」 is written 「眠って」 (from 眠る). Watch out: 寝る is read ねる (te-form 寝て, never 寝って), and 眼 means eye."
  },
  {
    sentence: "二時間運転したので、サービスエリアで少し<u>きゅうけい</u>しよう。",
    target: "きゅうけい",
    kanji: "休憩",
    meaning: "rest; break; recess",
    gridHint: "2×2 Grid: 1st Kanji (休 rest vs 急 hurry) × 2nd Kanji (憩 repose vs 係 charge)",
    options: ["休憩", "休係", "急憩", "急係"],
    answer: 0,
    explanation: "「きゅうけい」 (rest/break) is written 「休憩」 (休=rest + 憩=repose)."
  },
  {
    sentence: "この地域で作られた自動車は世界中の国へ<u>ゆしゅつ</u>されている。",
    target: "ゆしゅつ",
    kanji: "輸出",
    meaning: "export",
    gridHint: "Phonetic/Radical Hint: 輸 (transport) vs lookalikes 諭 (admonish), 輪 (wheel), 論 (theory) + 出",
    options: ["諭出", "輸出", "輪出", "論出"],
    answer: 1,
    explanation: "「ゆしゅつ」 (export) is written 「輸出」 (車 vehicle radical + 兪). Do not confuse with 輪 (wheel) or 論 (argument)."
  },
  {
    sentence: "最近は環境問題に強い<u>かんしん</u>を持つ若い人が増えている。",
    target: "かんしん",
    kanji: "関心",
    meaning: "interest; concern",
    gridHint: "2×2 Grid: 1st Kanji (関 relate vs 感 feel) × 2nd Kanji (心 mind vs 信 trust)",
    options: ["感信", "関信", "関心", "感心"],
    answer: 2,
    explanation: "「かんしんを持つ」 (to have interest in) is written 「関心」. Note that 感心 means 'admiration/being impressed'."
  },

  // ==================== PAPER 2 (Q7–Q12) ====================
  {
    sentence: "工事現場では作業員の<u>あんぜん</u>を第一に考えて行動する。",
    target: "あんぜん",
    kanji: "安全",
    meaning: "safety; security",
    gridHint: "2×2 Grid: 1st Kanji (安 safe vs 案 plan) × 2nd Kanji (全 whole vs 然 natural)",
    options: ["案然", "安全", "案全", "安然"],
    answer: 1,
    explanation: "「あんぜん」 (safety) is written 「安全」 (安=peaceful/safe + 全=complete)."
  },
  {
    sentence: "駅の前に新しい図書館を<u>けんちく</u>する工事が始まった。",
    target: "けんちく",
    kanji: "建築",
    meaning: "architecture; construction (of buildings)",
    gridHint: "Radical Hint: 2nd Kanji 竹 radical lookalikes (築 build vs 策 plan, 箱 box, 算 calculate)",
    options: ["建築", "建策", "建箱", "建算"],
    answer: 0,
    explanation: "「けんちく」 (construction/architecture) is written 「建築」 (建=build + 築=construct)."
  },
  {
    sentence: "週末に友だちを<u>さそって</u>新しくできた美術館へ行った。",
    target: "さそって",
    kanji: "誘って",
    meaning: "inviting; asking along",
    gridHint: "Radical Hint: 言 radical verbs (誘う invite vs 誇る boast, 誤る err, 譲る yield)",
    options: ["誇って", "誤って", "譲って", "誘って"],
    answer: 3,
    explanation: "「さそって」 (inviting, from 誘う) is written 「誘って」. Compare 誇って (ほこって), 誤って (あやまって), and 譲って (ゆずって)."
  },
  {
    sentence: "三年かかった橋の工事がついに来月<u>かんせい</u>する予定だ。",
    target: "かんせい",
    kanji: "完成",
    meaning: "completion; perfection",
    gridHint: "2×2 Grid: 1st Kanji (完 complete vs 官 official) × 2nd Kanji (成 achieve vs 製 make)",
    options: ["官成", "官製", "完成", "完製"],
    answer: 2,
    explanation: "「かんせい」 (completion) is written 「完成」 (完=complete + 成=become/accomplish)."
  },
  {
    sentence: "川の向こうの<u>きし</u>にきれいな桜の木が並んでいる。",
    target: "きし",
    kanji: "岸",
    meaning: "shore; bank; coast",
    gridHint: "Radical Hint: 山 mountain-radical nouns (岩 rock, 炭 coal/charcoal, 島 island, 岸 shore)",
    options: ["岸", "岩", "炭", "島"],
    answer: 0,
    explanation: "「きし」 (riverbank/shore) is written 「岸」. Compare 岩 (いわ, rock), 炭 (すみ, charcoal), and 島 (しま, island)."
  },
  {
    sentence: "明日の発表に間に合うように、今夜中に資料の<u>じゅんび</u>を終えたい。",
    target: "じゅんび",
    kanji: "準備",
    meaning: "preparation; arrangements",
    gridHint: "2×2 Grid: 1st Kanji (準 prepare vs 純 pure) × 2nd Kanji (備 equip vs 美 beauty)",
    options: ["純美", "純備", "準美", "準備"],
    answer: 3,
    explanation: "「じゅんび」 (preparation) is written 「準備」 (準=standard/prepare + 備=provide/equip)."
  },

  // ==================== PAPER 3 (Q13–Q18) ====================
  {
    sentence: "駅に着いたら、迎えに行くので電話で<u>れんらく</u>してください。",
    target: "れんらく",
    kanji: "連絡",
    meaning: "contact; getting in touch",
    gridHint: "2×2 Grid: 1st Kanji (連 link vs 練 knead) × 2nd Kanji (絡 connect vs 落 fall)",
    options: ["連落", "連絡", "練絡", "練落"],
    answer: 1,
    explanation: "「れんらく」 (contact) is written 「連絡」 (連=link/take along + 絡=entwine/connect)."
  },
  {
    sentence: "初任給の<u>きゅうりょう</u>で両親にプレゼントを買った。",
    target: "きゅうりょう",
    kanji: "給料",
    meaning: "salary; wages; pay",
    gridHint: "Radical Hint: 1st Kanji 糸 thread-radical lookalikes (絵 picture, 続 continue, 結 tie, 給 supply)",
    options: ["絵料", "続料", "給料", "結料"],
    answer: 2,
    explanation: "「きゅうりょう」 (salary) is written 「給料」 (給=supply/pay + 料=fee/material)."
  },
  {
    sentence: "受験する学生たちの合格を心から<u>いのって</u>います。",
    target: "いのって",
    kanji: "祈って",
    meaning: "praying; wishing",
    gridHint: "Radical & Visual Hint: 祈る (いのる, 礻+斤) vs 祝う (いわう), 折る (おる, 扌+斤), 誓う (ちかう)",
    options: ["祈って", "祝って", "折って", "誓って"],
    answer: 0,
    explanation: "「いのって」 (praying, from 祈る) is written 「祈って」 (礻 altar radical + 斤). Do not confuse with 祝って (いわって) or 折って (おって)."
  },
  {
    sentence: "アルバイトを探している友人に、知り合いの店を<u>しょうかい</u>した。",
    target: "しょうかい",
    kanji: "紹介",
    meaning: "introduction; referral",
    gridHint: "2×2 Grid: 1st Kanji (紹 introduce vs 昭 bright) × 2nd Kanji (介 mediate vs 界 world)",
    options: ["昭界", "昭介", "紹界", "紹介"],
    answer: 3,
    explanation: "「しょうかい」 (introduction) is written 「紹介」 (紹=introduce + 介=mediate)."
  },
  {
    sentence: "大きな木は地面の奥深くまでしっかりと<u>ね</u>を張っている。",
    target: "ね",
    kanji: "根",
    meaning: "root",
    gridHint: "Radical Hint: 木 tree-radical nouns (枝 branch, 板 board, 柱 pillar, 根 root)",
    options: ["枝", "根", "板", "柱"],
    answer: 1,
    explanation: "「ね」 (root) is written 「根」 (木 tree + 艮). Compare 枝 (えだ, branch), 板 (いた, board), and 柱 (はしら, pillar)."
  },
  {
    sentence: "海外で働いた<u>けいけん</u>が今の仕事にとても役立っている。",
    target: "けいけん",
    kanji: "経験",
    meaning: "experience",
    gridHint: "2×2 Grid: 1st Kanji (経 pass through vs 軽 light) × 2nd Kanji (験 test vs 険 danger)",
    options: ["軽険", "軽験", "経験", "経険"],
    answer: 2,
    explanation: "「けいけん」 (experience) is written 「経験」 (経=pass through + 験=test/effect)."
  },

  // ==================== PAPER 4 (Q19–Q24) ====================
  {
    sentence: "故障した時計を専門店に出して<u>しゅうり</u>してもらった。",
    target: "しゅうり",
    kanji: "修理",
    meaning: "repair; mending",
    gridHint: "Radical Hint: 1st Kanji 亻 person-radical lookalikes (倍 double, 修理 repair, 候 season, 借 borrow)",
    options: ["修理", "倍理", "候理", "借理"],
    answer: 0,
    explanation: "「しゅうり」 (repair) is written 「修理」 (修=mend/master + 理=arrange)."
  },
  {
    sentence: "駅の<u>かいさつ</u>を出たところで友だちと待ち合わせをした。",
    target: "かいさつ",
    kanji: "改札",
    meaning: "ticket gate; ticket inspection",
    gridHint: "2×2 Grid: 1st Kanji (改 check/renew vs 開 open) × 2nd Kanji (札 ticket vs 冊 volume)",
    options: ["開冊", "開札", "改冊", "改札"],
    answer: 3,
    explanation: "「かいさつ」 (ticket gate) is written 「改札」 (改=inspect/reform + 札=ticket/tag)."
  },
  {
    sentence: "今朝は気温が氷点下まで下がり、池の水が<u>こおって</u>いた。",
    target: "こおって",
    kanji: "凍って",
    meaning: "frozen",
    gridHint: "Radical & Phonetic Hint: 凍る (冫 ice radical + 東) vs 冷 (ひえる/つめたい), 練って (ねって), 棟 (むね)",
    options: ["冷って", "凍って", "練って", "棟って"],
    answer: 1,
    explanation: "「こおって」 (frozen, from 凍る) is written 「凍って」 (冫 two-stroke ice radical + 東). Note that 冷 does not conjugate as 冷って."
  },
  {
    sentence: "子どものころに見た祭りの景色は今でもはっきり<u>きおく</u>に残っている。",
    target: "きおく",
    kanji: "記憶",
    meaning: "memory; recollection",
    gridHint: "2×2 Grid: 1st Kanji (記 write/remember vs 紀 era) × 2nd Kanji (憶 remember vs 億 100 million)",
    options: ["紀億", "紀憶", "記憶", "記億"],
    answer: 2,
    explanation: "「きおく」 (memory) is written 「記憶」 (記=record + 憶=remember, with 忄 heart radical)."
  },
  {
    sentence: "山と山の間にある深い<u>たに</u>に吊り橋がかかっている。",
    target: "たに",
    kanji: "谷",
    meaning: "valley; ravine",
    gridHint: "Semantic/Terrain Hint: Landform single-kanji nouns (坂 slope, 丘 hill, 岩 rock, 谷 valley)",
    options: ["谷", "坂", "丘", "岩"],
    answer: 0,
    explanation: "「たに」 (valley) is written 「谷」. Compare 坂 (さか, slope), 丘 (おか, hill), and 岩 (いわ, rock/crag)."
  },
  {
    sentence: "留学中は地元の人と日本語で話す<u>きかい</u>をできるだけ作った。",
    target: "きかい",
    kanji: "機会",
    meaning: "opportunity; chance",
    gridHint: "2×2 Grid: 1st Kanji (機 chance vs 期 period) × 2nd Kanji (会 meet vs 回 times)",
    options: ["期回", "期会", "機回", "機会"],
    answer: 3,
    explanation: "「きかい」 meaning 'opportunity/chance' is written 「機会」 (機=occasion + 会=meet)."
  },

  // ==================== PAPER 5 (Q25–Q30) ====================
  {
    sentence: "夜道は暗くて<u>きけん</u>なので、明るい通りを歩いて帰った。",
    target: "きけん",
    kanji: "危険",
    meaning: "danger; hazard; peril",
    gridHint: "2×2 Grid: 1st Kanji (危 dangerous vs 気 spirit) × 2nd Kanji (険 steep/danger vs 検 inspect)",
    options: ["気検", "危険", "気険", "危検"],
    answer: 1,
    explanation: "「きけん」 (danger) is written 「危険」 (危=dangerous/危ない + 険=steep/perilous)."
  },
  {
    sentence: "博物館で地域の古い<u>れきし</u>について調べた。",
    target: "れきし",
    kanji: "歴史",
    meaning: "history",
    gridHint: "Radical Hint: 1st Kanji 厂 cliff-radical lookalikes (厚 thick, 原 original, 歴 history, 圧 pressure)",
    options: ["厚史", "原史", "歴史", "圧史"],
    answer: 2,
    explanation: "「れきし」 (history) is written 「歴史」 (歴=pass through ages + 史=chronicle)."
  },
  {
    sentence: "大勢の人の前に立ったとき、緊張して指先が<u>ふるえて</u>しまった。",
    target: "ふるえて",
    kanji: "震えて",
    meaning: "trembling; shivering",
    gridHint: "Phonetic Component Hint: 辰 family (震える tremble vs 振る swing, 唇 lip, 農 farming)",
    options: ["震えて", "振えて", "唇えて", "農えて"],
    answer: 0,
    explanation: "「ふるえて」 (trembling/shivering, from 震える) is written 「震えて」 (雨 rain radical + 辰). 振る is transitive ふる (te-form 振って)."
  },
  {
    sentence: "会議の前に人数分の資料と飲み物を<u>ようい</u>しておいた。",
    target: "ようい",
    kanji: "用意",
    meaning: "preparation; arrangements; provision",
    gridHint: "2×2 Grid: 1st Kanji (用 use vs 容 contain) × 2nd Kanji (意 mind vs 易 easy)",
    options: ["容易", "容意", "用易", "用意"],
    answer: 3,
    explanation: "「資料をよういする」 (to prepare materials) is written 「用意」. Note that 容易 (ようい) means 'easy' and does not mean 'prepare'."
  },
  {
    sentence: "りんごの<u>かわ</u>を薄くむいて、うさぎの形に切った。",
    target: "かわ",
    kanji: "皮",
    meaning: "peel; skin; rind; bark",
    gridHint: "Component Hint: 皮 family (破 tear, 彼 he, 疲 tired, 皮 skin/peel)",
    options: ["破", "皮", "彼", "疲"],
    answer: 1,
    explanation: "「かわ」 (skin/peel of fruit) is written 「皮」. Compare kanji containing 皮: 破 (やぶる), 彼 (かれ), and 疲 (つかれる)."
  },
  {
    sentence: "若いころの<u>しっぱい</u>から多くの大切なことを学んだ。",
    target: "しっぱい",
    kanji: "失敗",
    meaning: "failure; mistake; blunder",
    gridHint: "2×2 Grid: 1st Kanji (失 lose vs 室 room) × 2nd Kanji (敗 defeat vs 配 distribute)",
    options: ["失配", "室敗", "失敗", "室配"],
    answer: 2,
    explanation: "「しっぱい」 (failure/mistake) is written 「失敗」 (失=lose + 敗=be defeated)."
  },

  // ==================== PAPER 6 (Q31–Q36) ====================
  {
    sentence: "休日の朝は部屋の窓を開けて隅々まで<u>そうじ</u>をする。",
    target: "そうじ",
    kanji: "掃除",
    meaning: "cleaning; sweeping",
    gridHint: "Radical Hint: 1st Kanji 扌 hand-radical lookalikes (掃除 clean vs 指 point, 掛 hang, 探 search)",
    options: ["掃除", "指除", "掛除", "探除"],
    answer: 0,
    explanation: "「そうじ」 (cleaning) is written 「掃除」 (掃=sweep + 除=remove)."
  },
  {
    sentence: "毎日の地道な<u>どりょく</u>が実を結んで、大会で優勝できた。",
    target: "どりょく",
    kanji: "努力",
    meaning: "effort; endeavor; hard work",
    gridHint: "2×2 Grid: 1st Kanji (努 strive vs 怒 anger) × 2nd Kanji (力 power vs 刀 sword)",
    options: ["怒刀", "怒力", "努刀", "努力"],
    answer: 3,
    explanation: "「どりょく」 (effort) is written 「努力」 (奴+力, strive + 力 power). Do not confuse 努 with 怒 (anger, 奴+心)."
  },
  {
    sentence: "今日は風がよく通るので、朝干した洗濯物がもう<u>かわいて</u>いる。",
    target: "かわいて",
    kanji: "乾いて",
    meaning: "dried; dry",
    gridHint: "Component Hint: 倝 left-component lookalikes (朝 morning, 韓 Korea, 幹 trunk, 乾 dry)",
    options: ["朝いて", "乾いて", "韓いて", "幹いて"],
    answer: 1,
    explanation: "「かわいて」 (drying out moisture, from 乾く) is written 「乾いて」. Compare lookalikes sharing 倝: 朝, 韓, and 幹."
  },
  {
    sentence: "限りある地球の<u>しげん</u>を無駄にしないようリサイクルを進める。",
    target: "しげん",
    kanji: "資源",
    meaning: "resources",
    gridHint: "2×2 Grid: 1st Kanji (資 resource vs 次 next) × 2nd Kanji (源 source vs 原 field)",
    options: ["次原", "次源", "資源", "資原"],
    answer: 2,
    explanation: "「しげん」 (natural resources) is written 「資源」 (資=capital/resources + 源=water source/origin)."
  },
  {
    sentence: "使わなくなった本を段ボールの<u>はこ</u>に詰めて片づけた。",
    target: "はこ",
    kanji: "箱",
    meaning: "box; case; chest",
    gridHint: "Radical Hint: 竹 bamboo-radical nouns (笛 flute, 筆 brush, 筋 muscle/line, 箱 box)",
    options: ["箱", "笛", "筆", "筋"],
    answer: 0,
    explanation: "「はこ」 (box) is written 「箱」 (竹 bamboo + 相). Compare 笛 (ふえ, flute), 筆 (ふで, brush), and 筋 (すじ, muscle/line)."
  },
  {
    sentence: "困っていたときに助けてくれた人への<u>かんしゃ</u>の気持ちを忘れない。",
    target: "かんしゃ",
    kanji: "感謝",
    meaning: "gratitude; thanks; appreciation",
    gridHint: "2×2 Grid: 1st Kanji (感 feel vs 観 view) × 2nd Kanji (謝 thank vs 射 shoot)",
    options: ["観射", "観謝", "感射", "感謝"],
    answer: 3,
    explanation: "「かんしゃ」 (gratitude) is written 「感謝」 (感=feel + 謝=thank/apologize)."
  },

  // ==================== PAPER 7 (Q37–Q42) ====================
  {
    sentence: "友だちと交わした<u>やくそく</u>はどんなに小さなことでも守りたい。",
    target: "やくそく",
    kanji: "約束",
    meaning: "promise; appointment; rule",
    gridHint: "2×2 Grid: 1st Kanji (約 promise vs 薬 medicine) × 2nd Kanji (束 bundle/bind vs 速 fast)",
    options: ["薬速", "約束", "薬束", "約速"],
    answer: 1,
    explanation: "「やくそく」 (promise/appointment) is written 「約束」 (約=pledge + 束=bind/bundle)."
  },
  {
    sentence: "プラスチック製品の多くは<u>せきゆ</u>を原料として作られている。",
    target: "せきゆ",
    kanji: "石油",
    meaning: "petroleum; oil; kerosene",
    gridHint: "Phonetic Component Hint: 2nd Kanji 由 family (由 reason, 抽 extract, 油 oil, 宙 space)",
    options: ["石由", "石抽", "石油", "石宙"],
    answer: 2,
    explanation: "「せきゆ」 (petroleum/oil) is written 「石油」 (石=stone + 油=oil, with 氵 water/liquid radical)."
  },
  {
    sentence: "駅で拾った定期券をすぐ近くの交番に<u>とどけて</u>おいた。",
    target: "とどけて",
    kanji: "届けて",
    meaning: "delivering; turning in; reporting",
    gridHint: "Radical Hint: 尸 enclosure lookalikes (届ける deliver vs 局 bureau, 居 reside, 屋 roof/shop)",
    options: ["届けて", "局けて", "居けて", "屋けて"],
    answer: 0,
    explanation: "「とどけて」 (delivering/turning in, from 届ける) is written 「届けて」. Do not confuse visually with 居 or 局."
  },
  {
    sentence: "進路について迷ったときは、一人で悩まず先生に<u>そうだん</u>しよう。",
    target: "そうだん",
    kanji: "相談",
    meaning: "consultation; discussion; advice",
    gridHint: "2×2 Grid: 1st Kanji (相 mutual vs 想 thought) × 2nd Kanji (談 talk vs 団 group)",
    options: ["想団", "想談", "相団", "相談"],
    answer: 3,
    explanation: "「そうだん」 (consultation) is written 「相談」 (相=mutual + 談=talk)."
  },
  {
    sentence: "海岸を歩いたら、靴の中に細かい<u>すな</u>が入ってしまった。",
    target: "すな",
    kanji: "砂",
    meaning: "sand; grit",
    gridHint: "Radical Hint: 石 stone-radical kanji (硬 hard, 砂 sand, 研 polish, 破 break)",
    options: ["硬", "砂", "研", "破"],
    answer: 1,
    explanation: "「すな」 (sand) is written 「砂」 (石 stone + 少 small/few). Compare 硬 (かたい, hard) and 研 (とぐ, sharpen/research)."
  },
  {
    sentence: "大雨のため、明日の野外コンサートの会場が<u>へんこう</u>になった。",
    target: "へんこう",
    kanji: "変更",
    meaning: "change; modification; alteration",
    gridHint: "2×2 Grid: 1st Kanji (変 change vs 編 edit) × 2nd Kanji (更 renew/change vs 向 face)",
    options: ["編向", "編更", "変更", "変向"],
    answer: 2,
    explanation: "「へんこう」 (change/alteration) is written 「変更」 (変=change + 更=alter/renew)."
  },

  // ==================== PAPER 8 (Q43–Q48) ====================
  {
    sentence: "温室の中の<u>おんど</u>が下がらないようにヒーターをつけている。",
    target: "おんど",
    kanji: "温度",
    meaning: "temperature",
    gridHint: "Radical Hint: 1st Kanji 氵 water-radical lookalikes (温度 temperature vs 湿度 humidity, 混 mix, 湯 hot water)",
    options: ["温度", "湿度", "混度", "湯度"],
    answer: 0,
    explanation: "「おんど」 (temperature) is written 「温度」 (温=warm + 度=degree). Note that 湿度 is read しつど (humidity)."
  },
  {
    sentence: "新しい店が次々にできて、駅前のスーパー同士の<u>きょうそう</u>が激しい。",
    target: "きょうそう",
    kanji: "競争",
    meaning: "competition; contest; rivalry",
    gridHint: "2×2 Grid: 1st Kanji (競 compete vs 協 cooperate) × 2nd Kanji (争 contend vs 創 create)",
    options: ["協争", "協創", "競創", "競争"],
    answer: 3,
    explanation: "「きょうそう」 (competition) is written 「競争」 (競=compete + 争=contend)."
  },
  {
    sentence: "この書店では日本の小説だけでなく外国の絵本も<u>あつかって</u>いる。",
    target: "あつかって",
    kanji: "扱って",
    meaning: "handling; dealing in; treating",
    gridHint: "Phonetic & Radical Hint: 扱う (扌+及) vs 吸う (口+及, read すって), 投 (なげる), 抜 (ぬく)",
    options: ["吸って", "扱って", "投って", "抜って"],
    answer: 1,
    explanation: "「あつかって」 (handling/carrying goods, from 扱う) is written 「扱って」 (扌 hand + 及). 吸って is read すって (inhaling/sipping)."
  },
  {
    sentence: "次の会議室へ<u>いどう</u>する時間になったので、荷物をまとめた。",
    target: "いどう",
    kanji: "移動",
    meaning: "movement; transfer; migration",
    gridHint: "2×2 Grid: 1st Kanji (移 move/shift vs 委 entrust) × 2nd Kanji (動 move vs 働 work)",
    options: ["委働", "委動", "移動", "移働"],
    answer: 2,
    explanation: "「いどう」 (moving/relocating) is written 「移動」 (移=shift + 動=move, without 亻)."
  },
  {
    sentence: "荷物が崩れないように丈夫な<u>なわ</u>でしっかりと縛った。",
    target: "なわ",
    kanji: "縄",
    meaning: "rope; cord",
    gridHint: "Radical Hint: 糸 thread-radical nouns (線 line, 綿 cotton, 綱 hawser/cable, 縄 rope)",
    options: ["縄", "線", "綿", "綱"],
    answer: 0,
    explanation: "「なわ」 (rope, as in 縄跳び jump rope) is written 「縄」. Compare 線 (せん, line), 綿 (わた/めん, cotton), and 綱 (つな, thick cable)."
  },
  {
    sentence: "作りすぎたカレーは冷凍庫に入れておけば長く<u>ほぞん</u>できる。",
    target: "ほぞん",
    kanji: "保存",
    meaning: "preservation; storage; saving (a file)",
    gridHint: "2×2 Grid: 1st Kanji (保 keep vs 補 supplement) × 2nd Kanji (存 keep/exist vs 在 reside)",
    options: ["補在", "補存", "保在", "保存"],
    answer: 3,
    explanation: "「ほぞん」 (preservation/saving) is written 「保存」 (保=keep/protect + 存=maintain/exist)."
  },

  // ==================== PAPER 9 (Q49–Q54) ====================
  {
    sentence: "ビルの入り口では警備員が出入りする人の<u>かんり</u>を行っている。",
    target: "かんり",
    kanji: "管理",
    meaning: "management; administration; control",
    gridHint: "2×2 Grid: 1st Kanji (管 manage/pipe vs 官 official) × 2nd Kanji (理 manage/reason vs 利 profit)",
    options: ["官利", "管理", "官理", "管利"],
    answer: 1,
    explanation: "「かんり」 (management/control) is written 「管理」 (管=pipe/supervise + 理=order/manage)."
  },
  {
    sentence: "この地方は土地が広く、昔から米や野菜を作る<u>のうぎょう</u>が盛んだ。",
    target: "のうぎょう",
    kanji: "農業",
    meaning: "agriculture; farming",
    gridHint: "Phonetic/Visual Hint: 1st Kanji 農 (farming) vs 濃 (thick/dense のう), 豊 (abundant), 曲 (tune)",
    options: ["濃業", "豊業", "農業", "曲業"],
    answer: 2,
    explanation: "「のうぎょう」 (agriculture) is written 「農業」. Do not confuse 農 with 濃 (濃い こい / のう, which adds 氵)."
  },
  {
    sentence: "にんにくと玉ねぎを細かく<u>きざんで</u>オリーブオイルで炒めた。",
    target: "きざんで",
    kanji: "刻んで",
    meaning: "chopping finely; mincing; carving",
    gridHint: "Radical Hint: 刂 blade-radical lookalikes (刻む mince/carve vs 効 effect, 削 scrape, 判 judge)",
    options: ["刻んで", "効んで", "削んで", "判んで"],
    answer: 0,
    explanation: "「きざんで」 (chopping finely, from 刻む) is written 「刻んで」 (亥 + 刂 knife radical)."
  },
  {
    sentence: "荷物を送るときに、受け取る時間帯を<u>してい</u>することができる。",
    target: "してい",
    kanji: "指定",
    meaning: "designation; specification; appointment",
    gridHint: "2×2 Grid: 1st Kanji (指 point vs 支 support) × 2nd Kanji (定 fix/set vs 低 low)",
    options: ["支低", "支定", "指低", "指定"],
    answer: 3,
    explanation: "「してい」 (specifying/designating, e.g. 指定席) is written 「指定」 (指=point out + 定=fix/decide)."
  },
  {
    sentence: "発表の順番が近づくと、緊張で<u>むね</u>がどきどきしてきた。",
    target: "むね",
    kanji: "胸",
    meaning: "chest; breast; heart",
    gridHint: "Radical Hint: 月 flesh/body-part nouns (腹 belly, 胸 chest, 腰 waist/lower back, 腕 arm)",
    options: ["腹", "胸", "腰", "腕"],
    answer: 1,
    explanation: "「むね」 (chest/heart) is written 「胸」. Compare body-part kanji with 月: 腹 (はら, belly), 腰 (こし, waist), and 腕 (うで, arm)."
  },
  {
    sentence: "忙しい毎日の中でも、仕事と<u>かてい</u>の両方を大切にしている。",
    target: "かてい",
    kanji: "家庭",
    meaning: "home; family; household",
    gridHint: "2×2 Grid: 1st Kanji (家 house vs 仮 temporary) × 2nd Kanji (庭 garden/home vs 底 bottom)",
    options: ["仮底", "仮庭", "家庭", "家底"],
    answer: 2,
    explanation: "「かてい」 (home/household) is written 「家庭」 (家=house + 庭=courtyard/home)."
  },

  // ==================== PAPER 10 (Q55–Q60) ====================
  {
    sentence: "夏休みの旅行の<u>けいかく</u>を立てるのが今から楽しみだ。",
    target: "けいかく",
    kanji: "計画",
    meaning: "plan; project; schedule",
    gridHint: "Radical Hint: 1st Kanji 言 radical lookalikes (計画 plan vs 討 discuss/attack, 訓 instruct, 記 record)",
    options: ["計画", "討画", "訓画", "記画"],
    answer: 0,
    explanation: "「けいかく」 (plan) is written 「計画」 (計=measure/plan + 画=draw up/stroke)."
  },
  {
    sentence: "読書を続けることで、さまざまな分野の<u>ちしき</u>が身につく。",
    target: "ちしき",
    kanji: "知識",
    meaning: "knowledge; information",
    gridHint: "2×2 Grid: 1st Kanji (知 know vs 地 ground) × 2nd Kanji (識 discern vs 職 job)",
    options: ["地職", "地識", "知職", "知識"],
    answer: 3,
    explanation: "「ちしき」 (knowledge) is written 「知識」 (知=know + 識=discern/know, with 言 radical rather than 耳 in 職)."
  },
  {
    sentence: "あと一点で優勝を逃してしまい、涙が出るほど<u>くやしい</u>。",
    target: "くやしい",
    kanji: "悔しい",
    meaning: "frustrating; regrettable; mortifying",
    gridHint: "Phonetic Component Hint: 毎 family (毎 every, 悔しい frustrating, 梅 plum, 海 sea)",
    options: ["毎しい", "悔しい", "梅しい", "海しい"],
    answer: 1,
    explanation: "「くやしい」 (frustrating/vexing) is written 「悔しい」 (忄 heart/emotion radical + 毎)."
  },
  {
    sentence: "毎朝コップ一杯の水を飲むのが私の長年の<u>しゅうかん</u>です。",
    target: "しゅうかん",
    kanji: "習慣",
    meaning: "habit; custom; practice",
    gridHint: "2×2 Grid: 1st Kanji (習 custom/learn vs 週 week) × 2nd Kanji (慣 accustomed vs 間 interval)",
    options: ["週間", "週慣", "習慣", "習間"],
    answer: 2,
    explanation: "「しゅうかん」 meaning 'habit/custom' is written 「習慣」 (習=practice + 慣=get used to). 週間 means 'week(s)'."
  },
  {
    sentence: "夕方になり、西日を受けて自分の<u>かげ</u>が長く地面に伸びていた。",
    target: "かげ",
    kanji: "影",
    meaning: "shadow; silhouette; reflection",
    gridHint: "Radical Hint: 彡 three-ray radical lookalikes (影 shadow vs 形 shape, 彩 color, 彫 carve)",
    options: ["影", "形", "彩", "彫"],
    answer: 0,
    explanation: "「かげ」 (shadow cast by light) is written 「影」 (景 scenery/light + 彡 rays). Compare 形 (かたち), 彩 (いろどり), and 彫 (ほる)."
  },
  {
    sentence: "季節の変わり目は風邪をひきやすいので、<u>たいちょう</u>に気をつけている。",
    target: "たいちょう",
    kanji: "体調",
    meaning: "physical condition; health",
    gridHint: "2×2 Grid: 1st Kanji (体 body vs 対 opposite) × 2nd Kanji (調 condition vs 長 long)",
    options: ["対長", "対調", "体長", "体調"],
    answer: 3,
    explanation: "「たいちょう」 (physical condition) is written 「体調」 (体=body + 調=condition/tone; 体長 means body length)."
  },

  // ==================== PAPER 11 (Q61–Q66) ====================
  {
    sentence: "美容室で髪を切ってもらう間、料理の<u>ざっし</u>を読んで過ごした。",
    target: "ざっし",
    kanji: "雑誌",
    meaning: "magazine; journal; periodical",
    gridHint: "Phonetic/Radical Hint: 2nd Kanji 志/言 lookalikes all read し (志 ambition, 誌 magazine, 詩 poem, 試 test)",
    options: ["雑志", "雑誌", "雑詩", "雑試"],
    answer: 1,
    explanation: "「ざっし」 (magazine) is written 「雑誌」 (雑=miscellaneous + 誌=written record/magazine, 言+志)."
  },
  {
    sentence: "緑が多くて静かなこの町は、子育てをするのにとてもよい<u>かんきょう</u>だ。",
    target: "かんきょう",
    kanji: "環境",
    meaning: "environment; surroundings",
    gridHint: "2×2 Grid: 1st Kanji (環 ring/surround vs 還 return) × 2nd Kanji (境 boundary vs 鏡 mirror)",
    options: ["還鏡", "還境", "環境", "環鏡"],
    answer: 2,
    explanation: "「かんきょう」 (environment) is written 「環境」 (環=surrounding ring + 境=place/border, 土 radical rather than 金 in 鏡)."
  },
  {
    sentence: "鈴木さんは電車の路線にとても<u>くわしい</u>ので、乗り換えを教えてもらった。",
    target: "くわしい",
    kanji: "詳しい",
    meaning: "detailed; knowledgeable; well-informed",
    gridHint: "Phonetic Component Hint: 羊 family (詳しい detailed vs 羊 sheep, 洋 ocean/Western, 群 flock)",
    options: ["詳しい", "羊しい", "洋しい", "群しい"],
    answer: 0,
    explanation: "「くわしい」 (well-informed/detailed) is written 「詳しい」 (言 words/knowledge + 羊)."
  },
  {
    sentence: "ニュースを毎日読むようになって、世界の<u>けいざい</u>の動きがわかってきた。",
    target: "けいざい",
    kanji: "経済",
    meaning: "economy; economics; finance",
    gridHint: "2×2 Grid: 1st Kanji (経 manage vs 継 inherit) × 2nd Kanji (済 relieve/settle vs 剤 agent)",
    options: ["継剤", "継済", "経剤", "経済"],
    answer: 3,
    explanation: "「けいざい」 (economy) is written 「経済」 (経=govern/manage + 済=settle/relieve)."
  },
  {
    sentence: "南の島は一年を通して温暖な<u>きこう</u>で過ごしやすい。",
    target: "きこう",
    kanji: "気候",
    meaning: "climate; weather pattern",
    gridHint: "Radical Hint: 2nd Kanji 亻 person-radical lookalikes (気係, 気候 climate, 気保, 気倍)",
    options: ["気係", "気候", "気保", "気倍"],
    answer: 1,
    explanation: "「きこう」 (climate) is written 「気候」 (気=air/atmosphere + 候=season/weather)."
  },
  {
    sentence: "エアコンの設定温度を見直すことで、電気の<u>しょうひ</u>を減らすことができる。",
    target: "しょうひ",
    kanji: "消費",
    meaning: "consumption; expenditure; spending",
    gridHint: "2×2 Grid: 1st Kanji (消 spend/extinguish vs 清 pure) × 2nd Kanji (費 expense vs 貸 lend)",
    options: ["清貸", "清費", "消費", "消貸"],
    answer: 2,
    explanation: "「しょうひ」 (consumption) is written 「消費」 (消=use up + 費=expense)."
  }
];
