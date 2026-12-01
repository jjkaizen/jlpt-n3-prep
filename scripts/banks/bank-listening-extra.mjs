export const EXTRA_M2_LISTENING = [
  {
    id: "extra-m2-1",
    mondai: "問題2 ポイント理解",
    intro: "会社で女の人と男の人が話しています。男の人はどうして新しいマンションに引っ越すことにしましたか。",
    dialogue: [
      {
        speaker: "F",
        text: "高橋さん、来月引っ越すんですって？今の部屋、駅から近くて便利だって言っていたのに。家賃が高くなったんですか。"
      },
      {
        speaker: "M",
        text: "いえ、更新の時期ですけど、家賃は変わらないんです。ただ、先月から週に3日自宅で仕事をすることになって、今の1DKだと仕事用の机を置く場所がなくて……。"
      },
      {
        speaker: "F",
        text: "ああ、それで部屋数を増やしたいんですね。"
      },
      {
        speaker: "M",
        text: "ええ。少し駅から遠くなりますし、スーパーも減るんですが、仕事と生活の部屋を分けられるのが一番ですから。"
      }
    ],
    question: "男の人はどうして新しいマンションに引っ越すことにしましたか。",
    options: [
      "家で仕事をするための部屋が必要だから",
      "今の部屋の家賃が上がるから",
      "会社に通いやすい駅の近くに住みたいから",
      "近くにスーパーが多い便利な場所がいいから"
    ],
    answer: 0,
    explanation: "The woman guesses the rent went up (distractor 1), and mentions station/supermarket convenience (distractors 2 & 3), but the man pivots ('いえ…ただ、先月から週に3日自宅で仕事をすることになって…仕事と生活の部屋を分けられるのが一番ですから'), paraphrased as needing a room for working from home."
  },
  {
    id: "extra-m2-2",
    mondai: "問題2 ポイント理解",
    intro: "大学で男の学生と女の学生が話しています。女の学生はどうして今年の夏休みに留学しないことにしましたか。",
    dialogue: [
      {
        speaker: "M",
        text: "林さん、夏休みのオーストラリア短期留学、申し込んだ？ずっと行きたいって言ってたよね。"
      },
      {
        speaker: "F",
        text: "ううん、今年は見送ることにしたんだ。"
      },
      {
        speaker: "M",
        text: "えっ、どうして？費用が高すぎたの？それとも両親に反対されたとか？"
      },
      {
        speaker: "F",
        text: "お金はアルバイトで貯めてあったし、親も賛成してくれてたんだけどね。実は8月に所属している吹奏楽部の全国大会が決まって、どうしても仲間と一緒に最後の舞台に出たいと思ったんだ。"
      }
    ],
    question: "女の学生はどうして今年の夏休みに留学しないことにしましたか。",
    options: [
      "留学の費用が足りなくなったから",
      "部活動の大会に出場したいから",
      "両親に留学を反対されたから",
      "アルバイトが忙しくて休めないから"
    ],
    answer: 1,
    explanation: "The man suggests high cost (distractor 0) or parental opposition (distractor 2), and part-time work is mentioned (distractor 3), but the woman explains she wants to perform with her teammates in the brass band club's national tournament in August."
  },
  {
    id: "extra-m2-3",
    mondai: "問題2 ポイント理解",
    intro: "パン屋の前で男の人と女の人が話しています。このパン屋が一番人気がある理由は何だと言っていますか。",
    dialogue: [
      {
        speaker: "M",
        text: "すごい行列だね。このパン屋、雑誌によく出ている店だよね。珍しい果物を使ったパンが有名なんだっけ？"
      },
      {
        speaker: "F",
        text: "それもあるけど、ここに並ぶ人のお目当てはそれじゃないのよ。"
      },
      {
        speaker: "M",
        text: "へえ、じゃあ値段がすごく安いとか？"
      },
      {
        speaker: "F",
        text: "値段は普通よ。ただ、この店は30分ごとに少しずつパンを焼くから、いつ来ても釜から出したばかりの温かいパンが買えるの。みんなそれが楽しみで来るのよ。"
      }
    ],
    question: "このパン屋が一番人気がある理由は何だと言っていますか。",
    options: [
      "珍しい果物を使ったパンがあるから",
      "ほかの店より値段が安いから",
      "いつでも焼きたてのパンが買えるから",
      "雑誌の割引券が使えるから"
    ],
    answer: 2,
    explanation: "The man guesses fruit bread (distractor 0) or cheap prices (distractor 1), but the woman pivots ('それもあるけど…いつ来ても釜から出したばかりの温かいパンが買えるの'), which paraphrases to always being able to buy freshly baked bread (焼きたてのパン)."
  },
  {
    id: "extra-m2-4",
    mondai: "問題2 ポイント理解",
    intro: "会社で男の人と女の人が話しています。女の人はどうして自転車で通勤し始めましたか。",
    dialogue: [
      {
        speaker: "M",
        text: "中村さん、最近自転車で会社に来ていますよね。健康のために運動を始めたんですか。"
      },
      {
        speaker: "F",
        text: "みんなにそう聞かれるんですけど、実はそうじゃないんです。運動は前からジムに通っていますし。"
      },
      {
        speaker: "M",
        text: "あ、じゃあ朝の満員電車が嫌になったとか？"
      },
      {
        speaker: "F",
        text: "いえ、春のダイヤ改正で自宅の前のバス停を通るバスの本数が半分に減ってしまって、駅まで出るのにすごく時間がかかるようになったんです。それで自転車のほうが早いと思って。"
      }
    ],
    question: "女の人はどうして自転車で通勤し始めましたか。",
    options: [
      "バスの本数が減って不便になったから",
      "運動不足を解消したいから",
      "朝の満員電車に乗りたくないから",
      "スポーツジムの帰りに寄りやすいから"
    ],
    answer: 0,
    explanation: "The man guesses exercise (distractor 1) and crowded trains (distractor 2), while the woman mentions going to a gym (distractor 3). She clarifies that the real reason ('実はそうじゃないんです…') is that bus frequency was cut in half after the timetable revision."
  },
  {
    id: "extra-m2-5",
    mondai: "問題2 ポイント理解",
    intro: "電話で女の人とホテルのフロント係が話しています。女の人はどうして部屋を変えてほしいと言っていますか。",
    dialogue: [
      {
        speaker: "F",
        text: "すみません、先ほどチェックインした502号室の者ですが、別の部屋に変えていただくことはできますか。"
      },
      {
        speaker: "M",
        text: "恐れ入ります。お掃除が行き届いておりませんでしたでしょうか。それともエアコンの調子が悪いですか。"
      },
      {
        speaker: "F",
        text: "いいえ、お部屋はとてもきれいですし、設備も問題ないんですが、エレベーターのすぐ隣の部屋なので、人の話し声や足音が気になりまして。明日は朝から大事な試験があるもので……。"
      },
      {
        speaker: "M",
        text: "大変失礼いたしました。ただいま奥の静かなお部屋をお調べいたします。"
      }
    ],
    question: "女の人はどうして部屋を変えてほしいと言っていますか。",
    options: [
      "部屋の掃除が十分にされていないから",
      "廊下の音や声がして静かではないから",
      "エアコンが故障しているから",
      "試験会場に近い階の部屋にしたいから"
    ],
    answer: 1,
    explanation: "The clerk asks if the room wasn't clean (distractor 0) or the AC was broken (distractor 2), but the guest says the room is right next to the elevator and hallway voices/footsteps bother her before tomorrow's exam."
  },
  {
    id: "extra-m2-6",
    mondai: "問題2 ポイント理解",
    intro: "ラジオでアナウンサーが映画監督にインタビューしています。監督が今回の映画の撮影場所で一番苦労したことは何ですか。",
    dialogue: [
      {
        speaker: "F",
        text: "今回の映画は北の小さな島で撮影されたそうですね。厳しい冬の寒さのなかでの撮影、さぞ大変だったのではないでしょうか。"
      },
      {
        speaker: "M",
        text: "そうですね。でも寒さについては、スタッフも俳優も最初から覚悟して防寒具をしっかり準備していましたから、それほど問題にはなりませんでした。"
      },
      {
        speaker: "F",
        text: "そうでしたか。では、島の方々の協力を得るのが難しかったのですか。"
      },
      {
        speaker: "M",
        text: "いえ、島の皆さんは温かい料理を作ってくださるなど本当に親切でした。ただ、風が強くて船が何日も止まってしまい、撮影に必要な機材が予定通り届かなかったのには本当に困りましたね。"
      }
    ],
    question: "監督が今回の映画の撮影場所で一番苦労したことは何ですか。",
    options: [
      "船が止まって撮影機材が時間通りに届かなかったこと",
      "冬の寒さが予想以上に厳しかったこと",
      "島の住民になかなか協力してもらえなかったこと",
      "島で温かい食事を用意する場所がなかったこと"
    ],
    answer: 0,
    explanation: "The announcer suggests the winter cold (distractor 1) and getting islanders' cooperation (distractor 2), but the director pivots ('ただ、風が強くて船が何日も止まってしまい、撮影に必要な機材が予定通り届かなかったのには本当に困りましたね')."
  },
  {
    id: "extra-m2-7",
    mondai: "問題2 ポイント理解",
    intro: "電気屋で女の人と店員が話しています。女の人はどの掃除機を買うことにしましたか。",
    dialogue: [
      {
        speaker: "F",
        text: "すみません、一人暮らしの祖母にプレゼントする掃除機を探しているんですが。"
      },
      {
        speaker: "M",
        text: "でしたら、こちらの最新モデルはいかがですか。吸引力が強くて、じゅうたんの奥のゴミまでよく取れますよ。"
      },
      {
        speaker: "F",
        text: "うーん、少し重そうですね。祖母の家は2階建てで、階段を持って上り下りするので、機能が多いことより、とにかく片手で楽に運べる軽いものがいいんです。"
      },
      {
        speaker: "M",
        text: "なるほど。それでしたら、機能はシンプルですが、こちらの重さが1キロちょっとしかないタイプが一番おすすめです。"
      },
      {
        speaker: "F",
        text: "わあ、本当に軽いですね。これにします。"
      }
    ],
    question: "女の人はどの掃除機を買うことにしましたか。",
    options: [
      "吸引力が一番強い最新の掃除機",
      "機能がシンプルでとても軽い掃除機",
      "階段を自動で掃除してくれる掃除機",
      "じゅうたん専用の機能がついた掃除機"
    ],
    answer: 1,
    explanation: "The clerk first pitches a powerful latest model for carpets (distractors 0 & 3), and stairs are mentioned (distractor 2), but the woman prioritizes lightness so her grandmother can carry it up and down stairs, choosing the simple, ultra-light model."
  },
  {
    id: "extra-m2-8",
    mondai: "問題2 ポイント理解",
    intro: "大学で女の学生と男の学生が話しています。男の学生はどうして昨日のサークルの飲み会に行きませんでしたか。",
    dialogue: [
      {
        speaker: "F",
        text: "森くん、昨日のサークルの歓迎会、来なかったね。アルバイトのシフトが入っちゃったの？"
      },
      {
        speaker: "M",
        text: "いや、昨日はバイトは休みをもらってたんだ。行くつもりで駅まで向かってたんだけど……。"
      },
      {
        speaker: "F",
        text: "えっ、じゃあ急に体調が悪くなったとか？"
      },
      {
        speaker: "M",
        text: "ううん、元気だよ。ただ、家を出た直後に実家の母から電話があって、飼っている犬が急に元気がなくなったから動物病院へ連れて行くのを手伝ってほしいって言われて、急いで実家に帰ったんだ。"
      }
    ],
    question: "男の学生はどうして昨日のサークルの飲み会に行きませんでしたか。",
    options: [
      "アルバイトの休みが取れなかったから",
      "途中で急に具合が悪くなったから",
      "実家の犬を病院へ連れて行くのを手伝ったから",
      "飲み会の場所へ向かう電車を間違えたから"
    ],
    answer: 2,
    explanation: "The woman guesses part-time work (distractor 0) or sudden illness (distractor 1), both of which the man denies. He explains his mother called him to help take the family dog to the veterinary hospital."
  },
  {
    id: "extra-m2-9",
    mondai: "問題2 ポイント理解",
    intro: "本屋で男の人と女の人が話しています。女の人はどうしてこの料理の本を買うことにしましたか。",
    dialogue: [
      {
        speaker: "M",
        text: "その料理本、テレビによく出ている有名なシェフが書いた本だよね。だから買うの？"
      },
      {
        speaker: "F",
        text: "ううん、著者が誰かは特に気にしてないの。写真がきれいな本なら他にもたくさんあるしね。"
      },
      {
        speaker: "M",
        text: "じゃあ、短時間で作れるレシピが多いから？"
      },
      {
        speaker: "F",
        text: "それも魅力的だけど、一番いいなと思ったのは、特別な調味料を一切使わずに、どの家の冷蔵庫にもある普通の材料だけで作れるところなの。それなら無駄が出ないと思って。"
      }
    ],
    question: "女の人はどうしてこの料理の本を買うことにしましたか。",
    options: [
      "有名なシェフが書いた本だから",
      "料理の写真がとてもきれいだから",
      "短い時間で作れる料理ばかりだから",
      "家にある普通の材料や調味料で作れるから"
    ],
    answer: 3,
    explanation: "Famous chef (distractor 0), pretty photos (distractor 1), and quick recipes (distractor 2) are all set aside ('一番いいなと思ったのは…どの家の冷蔵庫にもある普通の材料だけで作れるところなの')."
  },
  {
    id: "extra-m2-10",
    mondai: "問題2 ポイント理解",
    intro: "市民センターで男の人と女の人が話しています。女の人がパソコン教室のクラスを変えたい理由は何ですか。",
    dialogue: [
      {
        speaker: "M",
        text: "佐藤さん、来月から水曜日のパソコン教室から土曜日のクラスに移るんですか。水曜日の先生、教え方が難しすぎましたか。"
      },
      {
        speaker: "F",
        text: "いいえ、先生はとても丁寧に教えてくださいますし、授業の進み方も私にちょうど合っています。"
      },
      {
        speaker: "M",
        text: "そうですか。じゃあ、水曜日に何か新しい習い事を始めるんですか。"
      },
      {
        speaker: "F",
        text: "いえ、実は来月から娘が働き始めることになりましてね、水曜日の午後はまだ小さい孫を私の家で預かることになったんです。土曜日は娘が休みなので、私が出かけられるんですよ。"
      }
    ],
    question: "女の人がパソコン教室のクラスを変えたい理由は何ですか。",
    options: [
      "今のクラスの授業内容が難しすぎるから",
      "授業の進むスピードが速すぎるから",
      "水曜日に別の習い事を始めることにしたから",
      "水曜日に孫の世話をしなければならなくなったから"
    ],
    answer: 3,
    explanation: "The man guesses difficult instruction (distractors 0 & 1) or a new hobby on Wednesdays (distractor 2), which the woman denies, explaining she will be babysitting her grandchild on Wednesday afternoons."
  },
  {
    id: "extra-m2-11",
    mondai: "問題2 ポイント理解",
    intro: "会社で女の人が男の人と話しています。男の人は週末の旅行で何が一番よかったと言っていますか。",
    dialogue: [
      {
        speaker: "F",
        text: "週末の温泉旅行、どうでしたか。あの旅館、海の見える露天風呂が素晴らしいって評判ですよね。"
      },
      {
        speaker: "M",
        text: "ええ、お風呂も気持ちよかったですよ。でも、土曜日はあいにくの雨で、景色はあまり見えなかったんです。"
      },
      {
        speaker: "F",
        text: "あら、それは残念でしたね。じゃあ、港でとれた新鮮な魚料理が最高でしたか。"
      },
      {
        speaker: "M",
        text: "料理もおいしかったんですが、何より感動したのは旅館のスタッフの心遣いなんです。雨が降って観光に行けなくなった僕たちのために、館内で楽しめるお茶の体験や地元の民話の会を急遽企画してくれて、本当に思い出に残りました。"
      }
    ],
    question: "男の人は週末の旅行で何が一番よかったと言っていますか。",
    options: [
      "露天風呂から見た海の景色",
      "港でとれた新鮮な魚料理",
      "雨の日の観光地めぐり",
      "旅館のスタッフの親切な対応"
    ],
    answer: 3,
    explanation: "The woman suggests the open-air bath view (distractor 0) and fresh seafood (distractor 1), but the man pivots ('何より感動したのは旅館のスタッフの心遣いなんです'), praising the staff's thoughtful hospitality."
  },
  {
    id: "extra-m2-12",
    mondai: "問題2 ポイント理解",
    intro: "喫茶店で男の人と女の人が話しています。男の人が今の時計をずっと使っている理由は何ですか。",
    dialogue: [
      {
        speaker: "F",
        text: "鈴木さんのその腕時計、シンプルで素敵ですね。有名な外国のブランドですか。"
      },
      {
        speaker: "M",
        text: "いえ、そんなに高いものじゃないんですよ。もう15年も使っているから、ベルトも少し古くなっているんですけどね。"
      },
      {
        speaker: "F",
        text: "15年も！じゃあ、時間がすごく正確で壊れにくいんですね。"
      },
      {
        speaker: "M",
        text: "実はこれまでに2回修理に出しているんです。ただ、これは僕が初めて会社に入ったときに、亡くなった祖父が初任給のお祝いにと一緒に時計屋へ行って選んでくれたものなので、他の時計に買い替える気になれなくて。"
      }
    ],
    question: "男の人が今の時計をずっと使っている理由は何ですか。",
    options: [
      "祖父が就職祝いに選んでくれた大切な品だから",
      "有名な外国の高級ブランドだから",
      "15年間一度も壊れたことがないから",
      "初任給で自分が初めて買った時計だから"
    ],
    answer: 0,
    explanation: "The woman guesses luxury brand (distractor 1) and durability (distractor 2), and '初任給' is mentioned (distractor 3), but the man explains his late grandfather picked it out for him to celebrate his first job."
  },
  {
    id: "extra-m2-13",
    mondai: "問題2 ポイント理解",
    intro: "高校で男の先生と女の先生が話しています。来週の遠足の行き先が植物園に決まった一番の理由は何ですか。",
    dialogue: [
      {
        speaker: "M",
        text: "1年生の来週の遠足、最終的に緑川植物園に決まったそうですね。入場料が団体割引で安くなるからですか。"
      },
      {
        speaker: "F",
        text: "費用はどの候補地もほとんど変わらなかったんですよ。科学博物館と迷ったんですけどね。"
      },
      {
        speaker: "M",
        text: "あ、バスでの移動時間が植物園のほうが短いからですね。"
      },
      {
        speaker: "F",
        text: "距離もほぼ同じです。ただ、来週は天気が不安定だという予報が出ていまして、緑川植物園には大きな屋根付きの温室や屋内展示ホールがあって、雨が降っても予定通りのプログラムができるというのが決め手になりました。"
      }
    ],
    question: "来週の遠足の行き先が植物園に決まった一番の理由は何ですか。",
    options: [
      "団体割引で入場料が一番安くなるから",
      "雨が降っても屋内で活動できる設備があるから",
      "学校からバスでの移動時間が短いから",
      "生徒のアンケートで一番希望が多かったから"
    ],
    answer: 1,
    explanation: "The male teacher guesses cheaper group admission (distractor 0) and shorter bus ride (distractor 2), both of which the female teacher rejects, stating the deciding factor ('決め手') was the large covered greenhouse and indoor halls in case of rain."
  },
  {
    id: "extra-m2-14",
    mondai: "問題2 ポイント理解",
    intro: "スポーツクラブで女の人と男の人が話しています。男の人はどうして水泳クラスからヨガクラスに変えましたか。",
    dialogue: [
      {
        speaker: "F",
        text: "あれ、田中さん、今日からヨガクラスですか。いつもプールで泳いでいらっしゃいましたよね。水泳に飽きてしまったんですか。"
      },
      {
        speaker: "M",
        text: "いえ、水泳は今でも大好きですよ。コーチの指導もわかりやすかったですし。"
      },
      {
        speaker: "F",
        text: "じゃあ、どこかけがでもされたんですか。"
      },
      {
        speaker: "M",
        text: "けがではないんですが、先月から部署が変わって残業が増えましてね。水泳クラスは夜7時からなので間に合わなくなってしまったんです。ヨガなら夜8時半からのクラスがあるので、仕事帰りに通えると思って。"
      }
    ],
    question: "男の人はどうして水泳クラスからヨガクラスに変えましたか。",
    options: [
      "水泳の練習に飽きてしまったから",
      "水泳で体をけがしてしまったから",
      "水泳のコーチの指導が合わなかったから",
      "仕事が終わる時間が遅くなり水泳の時間に間に合わないから"
    ],
    answer: 3,
    explanation: "Getting bored of swimming (distractor 0), injury (distractor 1), and the coach (distractor 2) are all ruled out; his new department has more overtime, so he can no longer make the 7:00 PM swim class and switched to the 8:30 PM yoga class."
  },
  {
    id: "extra-m2-15",
    mondai: "問題2 ポイント理解",
    intro: "会社で女の人と男の人が新商品のパッケージについて話しています。二人はデザインをどのように直しますか。",
    dialogue: [
      {
        speaker: "F",
        text: "新しいお茶のペットボトルのラベルですが、もう少し目立たせたいですね。背景の色を緑から明るい黄色に変えましょうか。"
      },
      {
        speaker: "M",
        text: "うーん、お茶のイメージにはやっぱり今の緑色が合っていると思うよ。写真を大きくするのはどう？"
      },
      {
        speaker: "F",
        text: "茶葉の写真をこれ以上大きくすると、文字が隠れてしまいますね。あ、じゃあ商品名の下にある『無農薬栽培』という文字を、白から金色にして少し太くしてみませんか。ここが一番アピールしたい点ですし。"
      },
      {
        speaker: "M",
        text: "なるほど、それなら緑の背景にも映えるし、商品の良さも伝わるね。そうしよう。"
      }
    ],
    question: "二人はデザインをどのように直しますか。",
    options: [
      "背景の色を緑から明るい黄色に変える",
      "茶葉の写真を今より大きくする",
      "商品名の文字を白から赤に変える",
      "『無農薬栽培』という文字の色と太さを変える"
    ],
    answer: 3,
    explanation: "Changing the background to yellow (distractor 0) and enlarging the tea leaf photo (distractor 1) are rejected. They agree to change the color (to gold) and thickness of the '無農薬栽培' text beneath the product name."
  },
  {
    id: "extra-m2-16",
    mondai: "問題2 ポイント理解",
    intro: "大学で男の学生と女の学生が話しています。男の学生がこのアルバイトを選んだ一番の理由は何ですか。",
    dialogue: [
      {
        speaker: "F",
        text: "ケンくん、ホテルのフロントでアルバイトを始めたんだって？時給がかなりいいって聞いたよ。"
      },
      {
        speaker: "M",
        text: "うん、確かに普通のカフェよりは少し高いけど、それなら家庭教師のほうがもっといいよ。"
      },
      {
        speaker: "F",
        text: "そっか。じゃあ、外国人のお客さんが多いから、英語や中国語を使う練習になると思ったの？"
      },
      {
        speaker: "M",
        text: "それもあるけど、一番の理由はね、将来日本の企業で営業の仕事がしたいから、今のうちに正しい敬語や丁寧な接客マナーを実際の現場で身につけておきたいと思ったんだ。"
      }
    ],
    question: "男の学生がこのアルバイトを選んだ一番の理由は何ですか。",
    options: [
      "正しい敬語や接客のマナーを学べるから",
      "ほかのどのアルバイトよりも時給が高いから",
      "英語や中国語を話す機会がたくさんあるから",
      "将来ホテル業界に就職したいと考えているから"
    ],
    answer: 0,
    explanation: "High hourly pay (distractor 1) and foreign language practice (distractor 2) are secondary, and he wants to work in sales rather than the hotel industry (distractor 3). His main reason ('一番の理由はね…') is to master proper keigo and customer service manners."
  },
  {
    id: "extra-m2-17",
    mondai: "問題2 ポイント理解",
    intro: "図書館で男の人と係の女の人が話しています。男の人は今日、どうしてお金を払わなければなりませんか。",
    dialogue: [
      {
        speaker: "M",
        text: "すみません、この3冊を返したいんですが、返す期限が昨日までだったんです。遅れた分の料金はいくらになりますか。"
      },
      {
        speaker: "F",
        text: "当図書館では、返却が遅れた場合の延滞料金はいただいておりませんので、その点はご安心ください。"
      },
      {
        speaker: "M",
        text: "あ、そうなんですか。よかった。ただ、こちらの写真のページを子どもが破いてしまいまして、セロハンテープで貼ったんですが……。"
      },
      {
        speaker: "F",
        text: "確認いたしますね。あ、こちらは特殊な大型美術書で修理ができませんので、規則により同じ新しい本を弁償していただくことになりまして、代金2,500円をお支払いいただく必要があります。"
      }
    ],
    question: "男の人は今日、どうしてお金を払わなければなりませんか。",
    options: [
      "本を返す期限に遅れてしまったから",
      "修理できない本を破いてしまい弁償するから",
      "借りていた本をなくしてしまったから",
      "図書館のカードを新しく作り直すから"
    ],
    answer: 1,
    explanation: "The man initially expects to pay a late fee (distractor 0), which the library does not charge. Instead, because his child tore a page in a special art book that cannot be repaired, he must pay to replace the damaged book."
  },
  {
    id: "extra-m2-18",
    mondai: "問題2 ポイント理解",
    intro: "家の前で男の人と隣の家の女の人が話しています。女の人はどうして庭の木を切ることにしましたか。",
    dialogue: [
      {
        speaker: "M",
        text: "奥さん、お庭の大きな桜の木、切ってしまうんですか。毎年春になるときれいな花が咲いて、楽しみにしていたのに。毛虫などの虫がつくからですか。"
      },
      {
        speaker: "F",
        text: "私もとても残念なんですけどね。虫の消毒は毎年ちゃんとしていたんですよ。"
      },
      {
        speaker: "M",
        text: "じゃあ、秋に落ち葉を掃除するのが大変になったとか？"
      },
      {
        speaker: "F",
        text: "落ち葉の掃除くらいは運動になってよかったんですが、先日植木屋さんに診てもらったら、木の幹のなかが腐っていて、今度大きな台風が来たら倒れて屋根や塀を壊すおそれがあるって言われたんです。"
      }
    ],
    question: "女の人はどうして庭の木を切ることにしましたか。",
    options: [
      "木の中が腐っていて台風で倒れる危険があるから",
      "春に虫がたくさんついて困るから",
      "秋の落ち葉の掃除が大変になったから",
      "庭を広くして駐車場を作ることにしたから"
    ],
    answer: 0,
    explanation: "The neighbor guesses pests (distractor 1) or autumn leaves cleanup (distractor 2), both of which the woman denies. A gardener told her the inside of the trunk is rotten and risks falling over during a big typhoon."
  },
  {
    id: "extra-m2-19",
    mondai: "問題2 ポイント理解",
    intro: "会社で男の人と女の人が社内アンケートの結果について話しています。社員が社員食堂で一番改善してほしいことは何ですか。",
    dialogue: [
      {
        speaker: "M",
        text: "社員食堂についてのアンケート結果、まとまりましたよ。やっぱり「値段をもっと安くしてほしい」という意見が一番多かったですか。"
      },
      {
        speaker: "F",
        text: "いいえ、1食400円という価格には8割以上の社員が満足していました。味についても評価は高かったですよ。"
      },
      {
        speaker: "M",
        text: "へえ、じゃあメニューの種類を増やしてほしいということですか。"
      },
      {
        speaker: "F",
        text: "それも少しありましたが、圧倒的に多かったのは「昼休みの12時から12時半までの間にレジに長い列ができて、食べる時間がなくなってしまうのを何とかしてほしい」という声でした。"
      }
    ],
    question: "社員が社員食堂で一番改善してほしいことは何ですか。",
    options: [
      "食事の値段をもっと安くすること",
      "会計の待ち時間を短くすること",
      "料理の味をもっとおいしくすること",
      "毎日のメニューの種類を増やすこと"
    ],
    answer: 1,
    explanation: "Price (distractor 0), taste (distractor 2), and menu variety (distractor 3) were not the top issue; the overwhelming complaint was the long line at the cash register between 12:00 and 12:30, paraphrased as shortening the checkout waiting time."
  },
  {
    id: "extra-m2-20",
    mondai: "問題2 ポイント理解",
    intro: "カフェで女の人と男の人が話しています。男の人が先週のマラソン大会で最後まで走れた一番の理由は何ですか。",
    dialogue: [
      {
        speaker: "F",
        text: "佐藤さん、先週の市民マラソン、42キロ完走おめでとうございます！毎日朝早く起きて走って練習した成果ですね。"
      },
      {
        speaker: "M",
        text: "ありがとうございます。でも実は、先月は仕事が忙しくてほとんど練習できなかったんですよ。"
      },
      {
        speaker: "F",
        text: "えっ、そうなんですか。じゃあ、新しく買った高いランニングシューズのおかげですか。"
      },
      {
        speaker: "M",
        text: "靴も軽くてよかったんですが、30キロを過ぎて足が痛くてやめようと思ったとき、同じ会社の仲間がコースの途中で大きな旗を振って名前を呼んで応援してくれたんです。あれがなかったら途中で歩いていたと思います。"
      }
    ],
    question: "男の人が先週のマラソン大会で最後まで走れた一番の理由は何ですか。",
    options: [
      "途中で会社の仲間が応援してくれたから",
      "毎日欠かさず朝早く走って練習したから",
      "新しく買った高い靴が足に合っていたから",
      "当日の気温が低くて走りやすかったから"
    ],
    answer: 0,
    explanation: "Daily morning practice (distractor 1) didn't happen last month, and new shoes (distractor 2) weren't the main factor; he says seeing coworkers cheering for him past the 30km mark kept him from giving up."
  },
  {
    id: "extra-m2-21",
    mondai: "問題2 ポイント理解",
    intro: "不動産屋で女の人が店員と話しています。女の人がこのアパートを気に入らなかった理由は何ですか。",
    dialogue: [
      {
        speaker: "M",
        text: "こちらの部屋はいかがでしょうか。南向きで日当たりも抜群ですし、先月壁紙を張り替えたばかりなので新築のようにきれいですよ。"
      },
      {
        speaker: "F",
        text: "ええ、本当に明るくてきれいですね。家賃も予算の範囲内ですし、収納スペースも十分ありますね。"
      },
      {
        speaker: "M",
        text: "はい。では、こちらで契約を進めましょうか。"
      },
      {
        speaker: "F",
        text: "うーん、ただ、ベランダの下が夜遅くまで営業しているラーメン屋さんなんですね。窓を開けたときに油のにおいや換気扇の音が上がってきそうなので、やっぱり別の物件も見せてもらえますか。"
      }
    ],
    question: "女の人がこのアパートを気に入らなかった理由は何ですか。",
    options: [
      "部屋の日当たりがあまりよくないから",
      "下の飲食店のにおいや音が気になるから",
      "家賃が予算よりも少し高いから",
      "荷物をしまう収納スペースが狭いから"
    ],
    answer: 1,
    explanation: "Sunlight (distractor 0), rent within budget (distractor 2), and storage space (distractor 3) are all praised by the woman. She rejects the apartment because of the smell and exhaust fan noise from the late-night ramen shop directly below the balcony."
  },
  {
    id: "extra-m2-22",
    mondai: "問題2 ポイント理解",
    intro: "大学で女の学生と男の学生が話しています。女の学生はどうして図書館ではなくカフェで勉強すると言っていますか。",
    dialogue: [
      {
        speaker: "M",
        text: "テスト前なのに、山本さんはいつも大学の図書館じゃなくて駅前のカフェで勉強しているよね。コーヒーを飲みながら勉強したいから？"
      },
      {
        speaker: "F",
        text: "ううん、図書館でもペットボトルの飲み物なら持ち込めるから、飲み物が理由じゃないよ。"
      },
      {
        speaker: "M",
        text: "じゃあ、図書館は席が空いていないから？"
      },
      {
        speaker: "F",
        text: "3階の閲覧室ならいつも空いているよ。ただ、私の場合、図書館みたいにシーンと静かすぎる場所だと、かえって眠くなっちゃうんだ。カフェみたいに少し周りの話し声や音楽が聞こえるほうが集中できるんだよね。"
      }
    ],
    question: "女の学生はどうして図書館ではなくカフェで勉強すると言っていますか。",
    options: [
      "少し周りの音がする場所のほうが集中できるから",
      "おいしいコーヒーを飲みながら勉強できるから",
      "テスト前は図書館の席がいつも満席だから",
      "夜遅い時間まで開いていて便利だから"
    ],
    answer: 0,
    explanation: "Drinking coffee (distractor 1) and lack of library seats (distractor 2) are rejected by the female student. She explains that dead silence makes her sleepy, whereas a bit of background chatter and music in a cafe helps her concentrate."
  },
  {
    id: "extra-m2-23",
    mondai: "問題2 ポイント理解",
    intro: "会社で男の人と女の人が話しています。男の人が昨日のセミナーに参加して一番役に立ったことは何ですか。",
    dialogue: [
      {
        speaker: "F",
        text: "昨日の経営セミナー、いかがでしたか。有名な大学の先生が最新の経済データについて講演されたんですよね。"
      },
      {
        speaker: "M",
        text: "ええ。でも講演の内容自体は、先生が出された本を事前に読んでいたので、だいたい知っている話だったんです。"
      },
      {
        speaker: "F",
        text: "あ、そうなんですか。じゃあ、あまり行く意味がなかったですか。"
      },
      {
        speaker: "M",
        text: "いえ、講演のあとに参加者の交流会があったんですが、そこで同じような課題を抱えている他社の担当者と知り合って、具体的な解決策について情報交換できたのが大きな収穫でした。"
      }
    ],
    question: "男の人が昨日のセミナーに参加して一番役に立ったことは何ですか。",
    options: [
      "有名な先生の最新の経済データを知ることができたこと",
      "ほかの会社の担当者と知り合って情報交換できたこと",
      "先生が書いた新しい本を会場で安く買えたこと",
      "自分の会社の商品を大勢の前で宣伝できたこと"
    ],
    answer: 1,
    explanation: "The lecture content itself (distractor 0) was already familiar from the professor's book; what benefited him most ('大きな収穫') was networking and exchanging concrete solutions with counterparts from other companies at the post-lecture mixer."
  },
  {
    id: "extra-m2-24",
    mondai: "問題2 ポイント理解",
    intro: "デパートで女の人と男の人が母親への誕生日プレゼントを選んでいます。二人は何を買うことにしましたか。",
    dialogue: [
      {
        speaker: "F",
        text: "お母さんの誕生日のプレゼント、やっぱりこのシルクのスカーフにしようか。色も上品だし。"
      },
      {
        speaker: "M",
        text: "うーん、でも母さん、去年の誕生日にも叔母さんからスカーフをもらって、あまり使っていないみたいだったよ。趣味のガーデニングに使える帽子や手袋はどう？"
      },
      {
        speaker: "F",
        text: "ガーデニング用の帽子なら、先週自分で新しいのを買っていたわよ。あ、そうだ、最近お母さん、「新聞の小さい字が読みづらくなった」ってこぼしていたじゃない。あのおしゃれな老眼鏡ケースとルーペのセットはどうかしら。"
      },
      {
        speaker: "M",
        text: "あ、それはいい考えだね！毎日使うものだし、喜ぶよ。それにしよう。"
      }
    ],
    question: "二人は何を買うことにしましたか。",
    options: [
      "シルクのスカーフ",
      "ガーデニング用の帽子と手袋",
      "新聞の定期購読チケット",
      "眼鏡ケースとルーペのセット"
    ],
    answer: 3,
    explanation: "The silk scarf (distractor 0) and gardening hat/gloves (distractor 1) are ruled out because she already has them. Recalling her complaint about small newspaper print, they choose the stylish glasses case and magnifying loupe set."
  },
  {
    id: "extra-m2-25",
    mondai: "問題2 ポイント理解",
    intro: "病院の待合室で男の人と女の人が話しています。男の人はどうして今日この病院に来ましたか。",
    dialogue: [
      {
        speaker: "F",
        text: "あら、山本さん、こんにちは。どこかお体の具合でも悪いんですか。風邪ですか。"
      },
      {
        speaker: "M",
        text: "あ、佐藤さん。いえ、僕はいたって健康ですよ。先月受けた健康診断の結果もまったく問題ありませんでしたし。"
      },
      {
        speaker: "F",
        text: "それはよかったです。じゃあ、ご家族のお見舞いですか。"
      },
      {
        speaker: "M",
        text: "いえ、来月から会社の仕事で半年ほど南米へ出張することになりましてね、現地へ行く前に受けておかなければならない予防注射を打ちに来たんです。"
      }
    ],
    question: "男の人はどうして今日この病院に来ましたか。",
    options: [
      "風邪をひいて熱があるから",
      "健康診断の結果を聞きに来たから",
      "入院している家族のお見舞いに来たから",
      "海外出張の前に予防注射を受けるから"
    ],
    answer: 3,
    explanation: "Catching a cold (distractor 0), health checkup results (distractor 1), and visiting a hospitalized family member (distractor 2) are all denied; he came to get a vaccination required before a 6-month business trip to South America."
  },
  {
    id: "extra-m2-26",
    mondai: "問題2 ポイント理解",
    intro: "スーパーで女の人と男の人が話しています。女の人が冷凍食品のコーナーで野菜を買った理由は何ですか。",
    dialogue: [
      {
        speaker: "M",
        text: "あれ、ほうれん草とブロッコリー、生の野菜のコーナーで買わずに冷凍のものを買うの？冷凍のほうが値段が安いから？"
      },
      {
        speaker: "F",
        text: "今週は生の野菜も特売で安いから、値段はあまり変わらないわよ。"
      },
      {
        speaker: "M",
        text: "じゃあ、長く保存できるから？"
      },
      {
        speaker: "F",
        text: "それもあるけど、今日の夕飯にはすぐ使うの。ただ、冷凍の野菜は最初から食べやすい大きさに切って軽くゆでてあるでしょう？今日は帰りが遅くなって今から急いで夕飯を作らなきゃいけないから、洗ったり切ったりする手間を省きたいのよ。"
      }
    ],
    question: "女の人が冷凍食品のコーナーで野菜を買った理由は何ですか。",
    options: [
      "生の野菜より値段がずっと安いから",
      "来週まで冷凍庫で長く保存したいから",
      "すでに切ってゆでてあり調理の時間が省けるから",
      "生の野菜がすべて売り切れていたから"
    ],
    answer: 2,
    explanation: "Cheaper price (distractor 0) and long storage (distractor 1) are set aside; because it is late and she needs to cook dinner quickly tonight, she wants pre-cut, parboiled frozen vegetables to save washing and chopping time."
  },
  {
    id: "extra-m2-27",
    mondai: "問題2 ポイント理解",
    intro: "陶芸教室で先生と女の人が話しています。女の人が今日作ったお皿は、どうしてもう一度作り直さなければなりませんか。",
    dialogue: [
      {
        speaker: "F",
        text: "先生、お皿の形がやっとできました。初めてにしては丸くきれいにできたと思うんですが、いかがでしょうか。"
      },
      {
        speaker: "M",
        text: "ええ、形はとてもバランスがいいですし、大きさもちょうどいいですね。"
      },
      {
        speaker: "F",
        text: "ありがとうございます！じゃあ、このまま乾かして焼いてもらえますか。"
      },
      {
        speaker: "M",
        text: "それがですね、お皿の底の真ん中を押してみてください。ここだけ粘土が薄くなりすぎていますね。このまま窯で焼くと、熱で底にひびが入って割れてしまうので、残念ですがもう一度粘土を練り直して、底の厚さを均等に作ってみましょう。"
      }
    ],
    question: "女の人が今日作ったお皿は、どうしてもう一度作り直さなければなりませんか。",
    options: [
      "お皿の形が丸くならなかったから",
      "お皿のサイズが大きすぎたから",
      "底の粘土が薄すぎて焼くと割れてしまうから",
      "乾かしている途中で落としてひびが入ったから"
    ],
    answer: 2,
    explanation: "The teacher praises the round shape (distractor 0) and size (distractor 1), but points out that the center of the bottom is too thin and would crack when fired in the kiln."
  },
  {
    id: "extra-m2-28",
    mondai: "問題2 ポイント理解",
    intro: "会社で女の人と男の人が話しています。男の人はどうして今朝の会議に遅れましたか。",
    dialogue: [
      {
        speaker: "F",
        text: "渡辺さん、今朝の会議、15分ほど遅れて来ましたよね。人身事故で電車が止まっていたんですか。"
      },
      {
        speaker: "M",
        text: "いえ、電車は時間通りに動いていましたし、僕もいつもより早い電車に乗って、会社の最寄り駅には会議の30分前に着いていたんです。"
      },
      {
        speaker: "F",
        text: "えっ、じゃあ会議の開始時間を勘違いしていたんですか。"
      },
      {
        speaker: "M",
        text: "いえ、駅の改札を出たところで、急におなかが痛くなって歩けなくなってしまって、駅前の外国人観光客に道を聞かれたわけでもなく、駅の医務室でしばらく休ませてもらっていたんです。"
      }
    ],
    question: "男の人はどうして今朝の会議に遅れましたか。",
    options: [
      "事故で電車が遅れていたから",
      "会議の始まる時間を間違えていたから",
      "駅前で外国人観光客に道を案内していたから",
      "駅で急におなかが痛くなり休んでいたから"
    ],
    answer: 3,
    explanation: "Train delays (distractor 0), mistaking the meeting time (distractor 1), and helping tourists (distractor 2) are all ruled out; he had sudden stomach pain outside the ticket gate and had to rest in the station's first-aid room."
  },
  {
    id: "extra-m2-29",
    mondai: "問題2 ポイント理解",
    intro: "大学で男の学生と女の学生が話しています。女の学生が来学期に『日本建築史』の授業を取ることにした理由は何ですか。",
    dialogue: [
      {
        speaker: "M",
        text: "来学期の選択科目、何にするか決めた？僕は単位が取りやすいって評判の『メディア論』にしようと思ってるんだ。山本さんは？"
      },
      {
        speaker: "F",
        text: "私は『日本建築史』を取ることにしたよ。レポートが3回もあって大変らしいんだけどね。"
      },
      {
        speaker: "M",
        text: "へえ、卒業に必要な単位が足りないの？それとも建築関係の仕事に就きたいの？"
      },
      {
        speaker: "F",
        text: "ううん、卒業単位はもうほとんど揃っているし、就職先は銀行に決まっているよ。ただ、先月京都を旅行したときに古いお寺や神社の建物の構造を見てすごく感動して、その背景にある歴史をちゃんとした専門の先生から学んでみたいと思ったんだ。"
      }
    ],
    question: "女の学生が来学期に『日本建築史』の授業を取ることにした理由は何ですか。",
    options: [
      "テストがなくて単位が簡単に取れるから",
      "卒業に必要な単位がまだ足りないから",
      "将来、建築関係の仕事に就きたいから",
      "旅行で古い建物を見てその歴史に興味を持ったから"
    ],
    answer: 3,
    explanation: "Easy credits (distractor 0), needing credits to graduate (distractor 1), and a career in architecture (distractor 2) are all negated. She was moved by old temples and shrines on a trip to Kyoto last month and wants to study their historical background."
  },
  {
    id: "extra-m2-30",
    mondai: "問題2 ポイント理解",
    intro: "ラジオで農家の男の人が話しています。この人が野菜をインターネットで直接売るようになったきっかけは何ですか。",
    dialogue: [
      {
        speaker: "M",
        text: "私は10年前から、畑で育てたトマトやナスをインターネットで全国の消費者に直接販売しています。よく「スーパーに卸すより高く売れて儲かるから始めたのですか」と聞かれますが、最初から利益を狙っていたわけではありません。また、近くに野菜を出荷できる市場がなかったわけでもありません。実はある年、台風で野菜の表面に少し傷がついてしまい、味は抜群においしいのに市場の基準に通らず、大量に捨てざるを得なくなったのです。そのとき、娘が「ネットで事情を説明して売ってみよう」と提案してくれたのが始まりでした。"
      }
    ],
    question: "この人が野菜をインターネットで直接売るようになったきっかけは何ですか。",
    options: [
      "市場に売るより高い値段で売れて利益が出るから",
      "近くに野菜を出荷できる市場がなかったから",
      "味は良くても傷があって市場に出せない野菜を無駄にしたくなかったから",
      "都会のスーパーの社長から直接頼まれたから"
    ],
    answer: 2,
    explanation: "Higher profit (distractor 0) and lack of a local market (distractor 1) are explicitly denied ('〜わけではありません'). The trigger was a typhoon that slightly scarred delicious vegetables, making them fail market grading and face disposal."
  },
  {
    id: "extra-m2-31",
    mondai: "問題2 ポイント理解",
    intro: "家で夫と妻が夏休みの家族旅行について話しています。二人はどうやって北海道へ行くことにしましたか。",
    dialogue: [
      {
        speaker: "M",
        text: "来月の北海道旅行だけど、やっぱり飛行機で行こうか。2時間で行けるし、今なら早割チケットがまだ残っているよ。"
      },
      {
        speaker: "F",
        text: "うーん、でも今回は北海道に着いてからいろんな町を回りたいでしょう？現地でレンタカーを5日間も借りると、かなり高くなっちゃうわよ。"
      },
      {
        speaker: "M",
        text: "じゃあ、新幹線で行って、必要な日だけレンタカーを借りるのはどう？"
      },
      {
        speaker: "F",
        text: "子どもたちのキャンプ道具もたくさんあるから、荷物を持って駅を乗り換えるのは大変よ。時間はかかるけど、自分たちの車をフェリーに載せて行けば、船の中でゆっくり寝られるし、着いてからもそのまま車で移動できるじゃない。"
      },
      {
        speaker: "M",
        text: "なるほど、船の旅も子どもたちが喜びそうだね。よし、それにしよう。"
      }
    ],
    question: "二人はどうやって北海道へ行くことにしましたか。",
    options: [
      "飛行機で行き、現地でレンタカーを借りる",
      "新幹線で行き、必要な日だけレンタカーを借りる",
      "自分たちの車をフェリーに載せて行く",
      "自宅から北海道まで高速道路だけを走って行く"
    ],
    answer: 2,
    explanation: "Flying + rental car (distractor 0) is too expensive for 5 days, and Shinkansen (distractor 1) is too hard with heavy camping gear. They agree to take their own car on the ferry."
  },
  {
    id: "extra-m2-32",
    mondai: "問題2 ポイント理解",
    intro: "会社で男の人と女の人が話しています。女の人はどうして新しいスマートフォンに買い替えませんでしたか。",
    dialogue: [
      {
        speaker: "M",
        text: "あれ、加藤さん、週末に新しいスマートフォンを買いに行くんじゃなかったっけ？いつもの機種じゃないよね。欲しい色が売り切れていたの？"
      },
      {
        speaker: "F",
        text: "ううん、在庫はあったし、カメラの性能もすごく良くて気に入ったんだけどね。"
      },
      {
        speaker: "M",
        text: "じゃあ、値段が思ったより高かったとか？"
      },
      {
        speaker: "F",
        text: "キャンペーン中で値段も安くなっていたのよ。ただ、私がよく使う古いスケジュール管理のアプリが、新しい機種のシステムには対応していなくて、買い替えるとこれまでの3年分の記録が全部見られなくなるって店員さんに言われて、あきらめたの。"
      }
    ],
    question: "女の人はどうして新しいスマートフォンに買い替えませんでしたか。",
    options: [
      "欲しかった色が店で売り切れていたから",
      "カメラの性能が期待していたほど良くなかったから",
      "値段が予算よりも高すぎたから",
      "使っているアプリと記録が新しい機種で使えなくなるから"
    ],
    answer: 3,
    explanation: "Out-of-stock color (distractor 0), camera quality (distractor 1), and price (distractor 2) were not the issue; the store clerk told her that her schedule app is incompatible with the new OS and she would lose 3 years of records."
  }
];

export const EXTRA_M4_LISTENING = [
  {
    id: "extra-m4-1",
    mondai: "問題4 発話表現",
    intro: "電車の中で、重い荷物を持ったお年寄りが立っています。自分の席を譲りたいです。お年寄りに何と言いますか。",
    dialogue: [
      {
        speaker: "F",
        text: "あのう、よろしければ……。"
      }
    ],
    question: "お年寄りに何と言いますか。",
    options: [
      "どうぞ、こちらにおかけください。",
      "どうぞ、こちらに座らせていただけますか。",
      "どうぞ、席を譲っていただけませんか。"
    ],
    answer: 0,
    explanation: "The speaker is offering her seat to the elderly passenger ('どうぞ、こちらにおかけください' = Please have a seat here). Option 1 asks permission to sit oneself ('座らせていただけますか'), and Option 2 asks the elderly person to give up a seat ('譲っていただけませんか')."
  },
  {
    id: "extra-m4-2",
    mondai: "問題4 発話表現",
    intro: "観光地で、友達と二人で写真を撮りたいです。近くを歩いている人にシャッターを押してほしいとき、何と言いますか。",
    dialogue: [
      {
        speaker: "M",
        text: "すみません、ちょっと……。"
      }
    ],
    question: "近くを歩いている人に何と言いますか。",
    options: [
      "写真を撮ってあげましょうか。",
      "写真を撮っていただけませんか。",
      "写真を撮ってもよろしいですか。"
    ],
    answer: 1,
    explanation: "To ask a passerby to take a photo for you, use '〜ていただけませんか' (Could you take a photo for us?). Option 0 offers to take their photo ('〜てあげましょうか'), and Option 2 asks permission to take a photo oneself ('〜てもよろしいですか')."
  },
  {
    id: "extra-m4-3",
    mondai: "問題4 発話表現",
    intro: "会社で、先輩がたくさんの段ボール箱を一人で運んでいます。手伝いたいとき、先輩に何と言いますか。",
    dialogue: [
      {
        speaker: "M",
        text: "先輩、重そうですね……。"
      }
    ],
    question: "先輩に何と言いますか。",
    options: [
      "半分、運んでくださいますか。",
      "半分、運んでもらえませんか。",
      "半分、お持ちしましょうか。"
    ],
    answer: 2,
    explanation: "When offering to carry half of a senior's load, use humble/offering 'お持ちしましょうか' (Shall I carry half for you?). Options 0 and 1 ask the senior to carry things for the speaker."
  },
  {
    id: "extra-m4-4",
    mondai: "問題4 発話表現",
    intro: "図書館で本を探していますが、高い棚にあって手が届きません。近くにいる図書館の係の人に取ってほしいとき、何と言いますか。",
    dialogue: [
      {
        speaker: "F",
        text: "すみません、あの上の本なんですが……。"
      }
    ],
    question: "係の人に何と言いますか。",
    options: [
      "取って差し上げましょうか。",
      "取ってくださいますか。",
      "取ってごらんになりますか。"
    ],
    answer: 1,
    explanation: "'取ってくださいますか' politely asks the staff member to get the book down for the speaker. Option 0 offers to get it for the staff member ('〜て差し上げましょうか'), and Option 2 suggests the staff member try getting it ('〜てごらんになりますか')."
  },
  {
    id: "extra-m4-5",
    mondai: "問題4 発話表現",
    intro: "会議室で少し暑いです。窓の近くに座っている同僚に窓を開けてほしいとき、何と言いますか。",
    dialogue: [
      {
        speaker: "M",
        text: "ちょっと暑いから……。"
      }
    ],
    question: "同僚に何と言いますか。",
    options: [
      "窓、開けてくれない？",
      "窓、開けてあげようか？",
      "窓、開けてもいい？"
    ],
    answer: 0,
    explanation: "Since the colleague is sitting by the window and the speaker wants the colleague to open it, '開けてくれない？' (Could you open the window?) fits. Option 1 offers to open it for them, and Option 2 asks permission to open it oneself."
  },
  {
    id: "extra-m4-6",
    mondai: "問題4 発話表現",
    intro: "先生の研究室に来ました。先生が書いた論文を家に持ち帰って読みたいです。先生に何と言いますか。",
    dialogue: [
      {
        speaker: "F",
        text: "先生、こちらの論文ですが……。"
      }
    ],
    question: "先生に何と言いますか。",
    options: [
      "来週までお貸ししましょうか。",
      "来週までお借りしてもよろしいでしょうか。",
      "来週までお借りになりますか。"
    ],
    answer: 1,
    explanation: "The student wants permission to borrow the professor's paper, so humble 'お借りしてもよろしいでしょうか' is correct. Option 0 offers to lend something to the professor, and Option 2 uses honorific 'お借りになりますか' as if the professor were borrowing it."
  },
  {
    id: "extra-m4-7",
    mondai: "問題4 発話表現",
    intro: "友達が傘を持たずに帰ろうとしていますが、外は雨が降っています。自分の予備の傘を友達に貸したいとき、何と言いますか。",
    dialogue: [
      {
        speaker: "F",
        text: "外、雨降ってるよ。私の置き傘がもう1本あるから……。"
      }
    ],
    question: "友達に何と言いますか。",
    options: [
      "これ、貸してくれない？",
      "これ、使ってもいい？",
      "これ、使っていいよ。"
    ],
    answer: 2,
    explanation: "Offering one's extra umbrella to a friend is expressed with 'これ、使っていいよ' (You can use this one). Option 0 asks the friend to lend it, and Option 1 asks permission to use the friend's umbrella."
  },
  {
    id: "extra-m4-8",
    mondai: "問題4 発話表現",
    intro: "取引先の会社に着きました。受付の人に、約束している営業部の佐藤さんに会いに来たことを伝えます。何と言いますか。",
    dialogue: [
      {
        speaker: "M",
        text: "さくら商事の山田と申しますが……。"
      }
    ],
    question: "受付の人に何と言いますか。",
    options: [
      "営業部の佐藤様にお目にかかりたいのですが。",
      "営業部の佐藤様にお目にかけていただけますか。",
      "営業部の佐藤様がご覧になりたいのですが。"
    ],
    answer: 0,
    explanation: "'〜にお目にかかりたいのですが' is the humble expression for wanting to meet someone (佐藤様). 'お目にかける' means to show something to a superior, and 'ご覧になる' means for a superior to look at something."
  },
  {
    id: "extra-m4-9",
    mondai: "問題4 発話表現",
    intro: "日本語の作文を書きました。日本人の友達に、変な日本語がないか読んで直してほしいです。友達に何と言いますか。",
    dialogue: [
      {
        speaker: "F",
        text: "ねぇ、スピーチの原稿を書いたんだけど……。"
      }
    ],
    question: "友達に何と言いますか。",
    options: [
      "ちょっと見てあげようか。",
      "ちょっと見せてくれない？",
      "ちょっと見てくれない？"
    ],
    answer: 2,
    explanation: "'ちょっと見てくれない？' asks the friend to look over/check the speaker's draft. Option 0 offers to check the friend's work ('見てあげようか'), and Option 1 asks the friend to show something belonging to the friend ('見せてくれない？')."
  },
  {
    id: "extra-m4-10",
    mondai: "問題4 発話表現",
    intro: "レストランで食事が終わりました。店員を呼んで、お金を払いたいです。店員に何と言いますか。",
    dialogue: [
      {
        speaker: "M",
        text: "すみません……。"
      }
    ],
    question: "店員に何と言いますか。",
    options: [
      "お会計をお願いできますか。",
      "お会計をして差し上げましょうか。",
      "お会計をごちそうさまでした。"
    ],
    answer: 0,
    explanation: "'お会計をお願いできますか' (Could I have the check, please?) is the natural expression to ask the server for the bill. Option 1 offers to pay for the server, and Option 2 is grammatically unnatural."
  }
];

export const EXTRA_M5_LISTENING = [
  {
    id: "extra-m5-1",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "あのう、来週のゼミの発表、私と順番を代わってもらえないかな。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "うん、来週なら僕の準備はもうできているから、いいよ。",
      "えっ、順番に並ばないといけないよ。",
      "じゃあ、代わりに発表してあげるね。"
    ],
    answer: 0,
    explanation: "The woman asks to swap presentation turns next week ('順番を代わってもらえないかな'). Option 0 agrees naturally because his preparation is already done. Option 1 is a word-echo trap on '順番', and Option 2 misinterprets swapping turns as giving her presentation for her."
  },
  {
    id: "extra-m5-2",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "佐藤さん、さっき頼んだ企画書のコピー、もう終わった？"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "はい、企画書は昨日の会議で終わりました。",
      "すみません、コピー機が混んでいて、今やっているところです。",
      "ええ、あとで頼んでおきますね。"
    ],
    answer: 1,
    explanation: "The man asks if the photocopying he requested earlier is done. Option 1 apologizes and explains she is doing it right now because the copier was crowded. Option 0 echoes '企画書/終わった' unnaturally, and Option 2 echoes '頼んだ'."
  },
  {
    id: "extra-m5-3",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "今日の午後、営業部の会議に出るんでしょう？資料はもう受け取った？"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "ううん、まだなんだ。どこでもらえるか知ってる？",
      "うん、営業部から会議を出しておいたよ。",
      "いいえ、受け取ってあげませんでした。"
    ],
    answer: 0,
    explanation: "Asked whether he has received the materials for this afternoon's meeting, Option 0 naturally replies 'Not yet, do you know where I can get them?' Option 1 is a word-echo trap on '営業部/会議/出る', and Option 2 misuses '〜てあげる'."
  },
  {
    id: "extra-m5-4",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "あれ、外、雨が降りそうだね。折りたたみ傘、持ってきた？"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "うん、折りたたんでおいたほうがいいよ。",
      "あ、天気予報を見ないで出てきちゃった。",
      "ええ、雨が降ってよかったね。"
    ],
    answer: 1,
    explanation: "When asked if she brought a folding umbrella because it looks like rain, saying 'Oh, I left home without checking the weather forecast' (implying she didn't bring one) is a natural JLPT N3 indirect response. Option 0 is a word-echo trap on '折りたたむ'."
  },
  {
    id: "extra-m5-5",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "すみません、この近くに郵便局はありますか。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "ええ、あそこの角を曲がって2軒目ですよ。",
      "はい、郵便局へ出しに行きますよ。",
      "いいえ、この近くには住んでいません。"
    ],
    answer: 0,
    explanation: "When asked for directions to a nearby post office, Option 0 gives clear directions ('It's the second building after turning that corner'). Option 1 echoes '郵便局', and Option 2 echoes 'この近く'."
  },
  {
    id: "extra-m5-6",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "田中さん、風邪はどう？もう熱は下がった？"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "はい、おかげさまで、すっかり良くなりました。",
      "ええ、昨日より温度を下げておきました。",
      "いいえ、風邪をひいてもらっては困ります。"
    ],
    answer: 0,
    explanation: "'おかげさまで、すっかり良くなりました' is the natural response when someone asks after your recovery from a cold. Option 1 is a trap equating '熱が下がる' (fever goes down) with lowering room temperature ('温度を下げる')."
  },
  {
    id: "extra-m5-7",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "今度の土曜日、みんなでバーベキューに行くんだけど、よかったら一緒に行かない？"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "うん、土曜日はよかったよ。",
      "わあ、楽しそうだね。でもその日はちょっと予定があって……。",
      "ええ、ぜひ誘ってあげるよ。"
    ],
    answer: 1,
    explanation: "Option 1 uses the classic N3 softened refusal ('楽しそうだね。でもその日はちょっと予定があって……'). Option 0 echoes '土曜日/よかった', and Option 2 inverts actor direction ('誘ってあげる')."
  },
  {
    id: "extra-m5-8",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "部長、来週の出張のホテルですが、駅の近くでお取りしておきましょうか。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "ああ、ありがとう。じゃあ、頼むよ。",
      "はい、私が予約しておきますね。",
      "ええ、駅の近くで取って差し上げてください。"
    ],
    answer: 0,
    explanation: "A subordinate asks the department manager ('部長') if he should book the hotel near the station. The manager naturally responds 'Thanks, please do ('ああ、ありがとう。じゃあ、頼むよ')'. Option 1 speaks as the subordinate, and Option 2 misuses keigo."
  },
  {
    id: "extra-m5-9",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "お借りしていたこの本、とても面白かったです。ありがとうございました。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "いいえ、すぐにお返ししますね。",
      "それはよかった。気に入ってもらえて嬉しいよ。",
      "ええ、ぜひまた貸してくださいね。"
    ],
    answer: 1,
    explanation: "The speaker is returning a borrowed book and thanking the owner. The owner naturally replies 'I'm glad you liked it!' Options 0 and 2 invert the lender/borrower roles."
  },
  {
    id: "extra-m5-10",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "すみません、ちょっとペンを貸していただけませんか。すぐ返しますので。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "はい、どうぞお使いください。",
      "ええ、すぐ返していただきますね。",
      "いいえ、借りないほうがいいですよ。"
    ],
    answer: 0,
    explanation: "When asked to lend a pen briefly, 'はい、どうぞお使いください' (Sure, please go ahead and use it) is the natural polite reply."
  },
  {
    id: "extra-m5-11",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "ねえ、駅前に新しくできたイタリア料理の店、もう行ってみた？"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "うん、駅前に新しく作るらしいね。",
      "ううん、いつも混んでいてまだ入れてないんだ。",
      "ええ、また一緒に行ってくれてありがとう。"
    ],
    answer: 1,
    explanation: "Asked if he has tried the new Italian restaurant yet, 'No, it's always crowded so I haven't been able to get in yet' fits naturally. Option 0 echoes '駅前に新しく'."
  },
  {
    id: "extra-m5-12",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "遅くなってごめん！電車が事故で20分も止まっちゃって……。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "大変だったね。私も今着いたところだから大丈夫だよ。",
      "うん、20分前に止めておいたよ。",
      "ごめんね、次は遅れないようにするね。"
    ],
    answer: 0,
    explanation: "When a friend apologizes for being late due to a train delay, Option 0 reassures him empathetically. Option 1 is a word-echo trap on '20分/止まる', and Option 2 apologizes as if the listener were the late one."
  },
  {
    id: "extra-m5-13",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "鈴木さん、この書類の3ページ目、数字が間違っているみたいなんですが……。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "はい、3ページ目を間違えておきました。",
      "あ、本当ですね。すぐ確認して直します。",
      "ええ、数字が合っていて安心しました。"
    ],
    answer: 1,
    explanation: "When a colleague points out a possible number error on page 3, 'Oh, you're right. I'll check and fix it right away' is the natural response. Option 0 is an absurd word-echo trap."
  },
  {
    id: "extra-m5-14",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "今日の午後3時からの打ち合わせ、4時に変更になったの、聞いてる？"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "えっ、初耳だよ。教えてくれてありがとう。",
      "うん、3時に変更になったんだよね。",
      "いいえ、打ち合わせでは何も聞きませんでした。"
    ],
    answer: 0,
    explanation: "'えっ、初耳だよ' (Oh, that's the first I've heard of it! Thanks for telling me) is a classic N3 idiom response. Option 1 gets the time backwards, and Option 2 is a word-echo trap on '聞く'."
  },
  {
    id: "extra-m5-15",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "お客様、こちらのセーターはご自宅で洗濯機で洗えますよ。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "はい、私がご自宅で洗って差し上げます。",
      "ええ、洗濯機を買い替えたばかりなんですよ。",
      "へえ、クリーニングに出さなくていいなら手入れが楽ですね。"
    ],
    answer: 2,
    explanation: "When a clerk explains a sweater is machine-washable at home, the customer naturally notes how easy it is to care for without dry cleaning. Option 0 is a keigo/actor trap, and Option 1 is a word-echo trap on '洗濯機'."
  },
  {
    id: "extra-m5-16",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "あのう、エアコンの温度、もう少し上げてもいいですか。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "はい、もっと涼しくしましょう。",
      "ええ、どうぞ。少し冷えてきましたね。",
      "いいえ、高いところには届きませんよ。"
    ],
    answer: 1,
    explanation: "Raising the AC temperature setting means making the room warmer because it feels chilly ('少し冷えてきましたね'). Option 0 confuses raising the temperature with making it cooler, and Option 2 is a literal trap on '上げる'."
  },
  {
    id: "extra-m5-17",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "森さん、昨日のサッカーの試合、見に行けなくて残念だったね。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "ええ、スタジアムの一番前の席で見られたから最高だったよ。",
      "ううん、試合は来週の土曜日にあるらしいよ。",
      "うん、せっかくチケットを買ってあったのに、急な仕事が入っちゃってさ。"
    ],
    answer: 2,
    explanation: "Commiserating that Mori couldn't go see yesterday's soccer match is naturally met with 'Yeah, even though I had bought a ticket, sudden work came up.' Option 0 contradicts not being able to go."
  },
  {
    id: "extra-m5-18",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "これ、実家から送ってきたりんごなんです。よろしければ皆さんで召し上がってください。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "わあ、立派なりんごですね。遠慮なくいただきます。",
      "はい、ぜひ実家へ送ってあげてください。",
      "いいえ、召し上がらなくても大丈夫ですよ。"
    ],
    answer: 0,
    explanation: "'遠慮なくいただきます' (We'll happily have some) is the natural polite response when offered a gift of food. Option 1 echoes '実家/送る', and Option 2 misuses honorific '召し上がる' for oneself."
  },
  {
    id: "extra-m5-19",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "あれ、スマートフォンの充電器、家に忘れてきちゃったみたい。どうしよう。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "じゃあ、家で充電してから持ってきてね。",
      "僕のが同じタイプだから、貸してあげようか。",
      "うん、忘れないように気をつけたよ。"
    ],
    answer: 1,
    explanation: "When someone realizes she left her phone charger at home, offering 'Mine is the same type, shall I lend it to you?' is helpful and natural."
  },
  {
    id: "extra-m5-20",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "すみません、こちらの駐輪場は契約している人しか止められないんですよ。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "はい、契約している人を止めておきますね。",
      "ええ、ここは誰でも無料で使えるんですね。",
      "あ、そうなんですか。知らずに止めてすみません、すぐ動かします。"
    ],
    answer: 2,
    explanation: "Being told the bicycle parking lot is for contract holders only prompts an apology and 'I'll move it right away.' Option 0 is a word-echo trap on '契約している人/止める'."
  },
  {
    id: "extra-m5-21",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "加藤さん、英語のスピーチコンテストで優勝したんですって？すごいわね！"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "ありがとうございます。毎日先生が発音を指導してくださったおかげです。",
      "ええ、加藤さんのスピーチは本当に素晴らしかったですね。",
      "いいえ、来年のコンテストに初めて出るつもりです。"
    ],
    answer: 0,
    explanation: "The listener IS Kato, being congratulated on winning the speech contest. Option 0 modestly credits the teacher's daily pronunciation coaching. Option 1 treats Kato as a third person."
  },
  {
    id: "extra-m5-22",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "あ、もう7時か。今から急いで出ないと、映画の始まりに間に合わないよ。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "そうだね、映画は7時に終わったからね。",
      "うん、すぐ支度するから、ちょっと待ってて！",
      "ええ、ゆっくり歩いて行けば十分間に合うよ。"
    ],
    answer: 1,
    explanation: "Warned that they must leave immediately to make the start of the movie, Option 1 responds 'Okay, I'll get ready right away, wait a second!' Option 0 echoes '7時/映画', and Option 2 contradicts the urgency."
  },
  {
    id: "extra-m5-23",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "すみません、1万円札しかないんですが、細かいお金に崩してもらえますか。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "ええ、細かく切って壊しておきますね。",
      "いいえ、1万円札なら私も欲しかったです。",
      "はい、千円札10枚でよろしいですか。"
    ],
    answer: 2,
    explanation: "'お金を崩す' means to break a large bill into smaller change. Option 2 ('Would ten 1,000-yen bills be alright?') fits naturally, while Option 0 mistakes '崩す/細かい' for physically cutting/breaking something."
  },
  {
    id: "extra-m5-24",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "来月の社員旅行、アンケートの結果、京都に行くことになったそうですよ。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "へえ、秋の京都は紅葉がきれいでしょうね。楽しみです。",
      "ええ、アンケートの結果を京都へ送っておきました。",
      "そうですか。じゃあ、どこに行くか早く決めないといけませんね。"
    ],
    answer: 0,
    explanation: "Hearing that Kyoto has been chosen for next month's company trip, Option 0 expresses excitement about autumn leaves in Kyoto. Option 1 is a word-echo trap, and Option 2 ignores that the destination is already decided."
  },
  {
    id: "extra-m5-25",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "あのう、山田課長はいらっしゃいますか。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "はい、山田課長はいつもお元気でいらっしゃいます。",
      "申し訳ございません、ただいま席を外しておりますが。",
      "ええ、私が山田課長にお伺いいたします。"
    ],
    answer: 1,
    explanation: "'ただいま席を外しております' (He has stepped away from his desk at the moment) is the standard business reception response when someone asks if a manager is in."
  },
  {
    id: "extra-m5-26",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "このスープ、ちょっと味が薄い気がするんだけど、どう思う？"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "うん、お湯を入れてもっと薄くしようか。",
      "ええ、スープの色がとてもきれいに出ているね。",
      "本当だね。もう少し塩を足したほうがいいかもね。"
    ],
    answer: 2,
    explanation: "'味が薄い' means the flavor is weak/bland. Option 2 agrees and suggests adding a little more salt. Option 0 would make it even weaker, and Option 1 confuses taste with color."
  },
  {
    id: "extra-m5-27",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "わざわざ駅の改札まで迎えに来てくださって、すみません。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "いいえ、道がわかりにくいので。さあ、こちらへどうぞ。",
      "はい、駅まで送っていただいて助かりました。",
      "すみません、改札の場所がわからなくなってしまって。"
    ],
    answer: 0,
    explanation: "The woman thanks the host for coming all the way to the station ticket gate to meet her. Option 0 politely replies 'Not at all, since the way is hard to find. This way, please.' Option 1 reverses the roles."
  },
  {
    id: "extra-m5-28",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "引っ越しの荷造り、一人でやるのは大変でしょう。日曜日なら手伝いに行けるよ。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "うん、日曜日に一人で引っ越しておいたよ。",
      "えっ、本当？まだ全然片付いていないから、来てくれるとすごく助かる！",
      "ありがとう、じゃあ日曜日に手伝いに行ってあげるね。"
    ],
    answer: 1,
    explanation: "The man offers to come help pack on Sunday. Option 1 accepts gratefully ('来てくれるとすごく助かる！'). Option 0 has tense/meaning mismatch, and Option 2 reverses who is helping whom."
  },
  {
    id: "extra-m5-29",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "あ、いけない！図書館の本、今日が返す日だったのに、机の上に置いてきちゃった。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "よかったね、机の上にちゃんと返しておいたんだね。",
      "じゃあ、今日図書館で新しく借りてくればいいよ。",
      "夜の8時まで開いているから、学校が終わってから取りに帰っても間に合うよ。"
    ],
    answer: 2,
    explanation: "She left a due library book on her desk at home. Option 2 reassures her that since the library is open until 8 PM, she can still make it if she goes home to get it after school."
  },
  {
    id: "extra-m5-30",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "M",
        text: "高橋さん、その新しい髪型、すごく似合っていますね。さっぱりしましたね。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "ええ、高橋さんも短い髪型がお好きなんですね。",
      "ありがとうございます。思い切って10センチぐらい切ってみたんです。",
      "いいえ、全然さっぱりわかりませんでした。"
    ],
    answer: 1,
    explanation: "'さっぱりしましたね' compliments a fresh, shorter haircut. Option 1 thanks the speaker and explains she boldly cut off about 10 cm. Option 2 is a word-echo trap confusing 'さっぱりする' (feel/look refreshed) with 'さっぱりわからない' (not understand at all)."
  },
  {
    id: "extra-m5-31",
    mondai: "問題5 即時応答",
    intro: "問題5では、短い話を聞いて、正しい返事を選びます。",
    dialogue: [
      {
        speaker: "F",
        text: "あのう、こちらの記入用紙ですが、ボールペンではなく鉛筆で書いていただけますか。"
      }
    ],
    question: "正しい返事はどれですか。",
    options: [
      "はい、ボールペンで書いておきましたよ。",
      "ええ、鉛筆のほうが消えにくいから便利ですね。",
      "あ、すみません。新しい用紙をもう1枚もらえますか。"
    ],
    answer: 2,
    explanation: "Told to fill out the form in pencil rather than ballpoint pen (after already starting in pen), the person apologizes and asks for a fresh form ('新しい用紙をもう1枚もらえますか')."
  }
];

export const CLOZE_4BLANK_PASSAGES = [
  {
    id: "cloze4-1",
    passage: "最近、街のあちこちで「無人販売所」を見かけるようになった。以前は田舎の畑の近くで野菜や果物を売る小さな棚しかなかったが、今では都会の駅前でも冷凍の餃子やケーキ、さらには古着まで店員なしで売られている。[ 19 ]店が増えている背景には、深刻な人手不足があるそうだ。[ 20 ]、24時間いつでも好きなときに買い物ができるため、夜遅くに仕事から帰る人にとっても大変便利だ。私も先日、近所にできた餃子の無人販売所を初めて利用してみた。最初は「店員がいなくて本当に大丈夫なのだろうか」と少し緊張したが、壁にわかりやすい説明が書いてあり、迷わずに買うことができた。これからこのような新しい形の店は、私たちの生活にもっと身近なものに[ 21 ][ 22 ]。",
    questions: [
      {
        blank: "[ 19 ]",
        options: ["あのような", "このような", "どの", "それの"],
        answer: 1,
        explanation: "'このような店' (stores of this kind) refers back to the unmanned shops (無人販売所) selling dumplings, cakes, and used clothes just described in the preceding sentence."
      },
      {
        blank: "[ 20 ]",
        options: ["ところが", "なぜなら", "それなのに", "また"],
        answer: 3,
        explanation: "'また' (Moreover / In addition) adds a consumer-side benefit (24-hour convenience) to the store-side background factor (labor shortage)."
      },
      {
        blank: "[ 21 ]",
        options: ["なっていく", "なっておく", "なってある", "なってしまう"],
        answer: 0,
        explanation: "'なっていく' (will continue to become from now on) pairs with 'これから' to express a continuing future trend."
      },
      {
        blank: "[ 22 ]",
        options: ["べきだった", "わけがない", "にちがいない", "ことはない"],
        answer: 2,
        explanation: "'〜ていくにちがいない' (will surely continue to become more familiar in our lives) expresses the writer's confident prediction."
      }
    ]
  },
  {
    id: "cloze4-2",
    passage: "私の家では、3年前から「家族読書の日」というルールを作っている。毎月第2日曜日の夜8時から9時までの1時間、テレビもスマートフォンもすべて消して、家族全員がリビングで自分の好きな本を読むのだ。[ 19 ]始めた頃は、小学生の弟が「ゲームができないなんてつまらない」と不満を言っていた。[ 20 ]、父が弟の好きそうな恐竜の図鑑や冒険小説を図書館で借りてきて一緒に読むようにしたところ、弟もだんだん本の世界に夢中になっていった。そして今では、読書の時間が終わると、お互いにどんな本を読んだか感想を話し合うのが家族の楽しみになっている。普段は忙しくてゆっくり話す時間が[ 21 ]が、本を通して家族の会話が増えたのは本当に良かったと思う。これからもこの習慣を大切に続けていくつもり[ 22 ]。",
    questions: [
      {
        blank: "[ 19 ]",
        options: ["それを", "あれが", "どれを", "ここが"],
        answer: 0,
        explanation: "'それを始めた頃は' (When we started that [rule]) refers back to the 'Family Reading Day' rule explained in the preceding two sentences."
      },
      {
        blank: "[ 20 ]",
        options: ["したがって", "つまり", "しかし", "たとえば"],
        answer: 2,
        explanation: "'しかし' (However) contrasts the younger brother's initial complaints with the positive turning point when the father borrowed books for him."
      },
      {
        blank: "[ 21 ]",
        options: ["なくなりかけだ", "なくなるべきだ", "なくなるはずだ", "なくなりがちだ"],
        answer: 3,
        explanation: "'なくなりがちだが' (tends to be lost / we tend not to have time to talk slowly in daily life, but...) expresses a common undesirable tendency."
      },
      {
        blank: "[ 22 ]",
        options: ["らしい", "である", "みたいだ", "おそれがある"],
        answer: 1,
        explanation: "'続けていくつもりである' (I intend to continue this habit) concludes the essay in consistent plain written style (だ・である調)."
      }
    ]
  },
  {
    id: "cloze4-3",
    passage: "先日、部屋の掃除をしていたら、机の引き出しの奥から古い切手がたくさん入った箱が出てきた。それは私が小学生のときに集めていたものだった。当時は今のようにメールやSNSがなかったため、遠くに引っ越した友達や外国のペンフレンドと手紙のやり取りをするのが大きな楽しみだった。[ 19 ]手紙に貼られていた珍しい絵の切手を、母が蒸気できれいにはがして箱に集めて[ 20 ]のである。今はスマートフォンを使えば、世界中の誰とでも一瞬で無料メッセージを送ることができる。[ 21 ]、相手のことを考えながら便せんを選び、一文字ずつ丁寧に手で書いてポストに投函したあの頃の時間は、とても豊かだったように思う。週末には、久しぶりに故郷の両親へ手紙を書いて[ 22 ]と思う。",
    questions: [
      {
        blank: "[ 19 ]",
        options: ["この", "どの", "あちらの", "その"],
        answer: 3,
        explanation: "'その手紙' (those letters) refers directly back to the letters exchanged with faraway friends and pen pals mentioned in the previous sentence."
      },
      {
        blank: "[ 20 ]",
        options: ["あげていた", "くれていた", "もらっていた", "やっていた"],
        answer: 1,
        explanation: "The mother ('母が') peeled off the stamps and collected them in a box for the narrator, so '集めてくれていたのである' is required."
      },
      {
        blank: "[ 21 ]",
        options: ["したがって", "なぜなら", "けれども", "すなわち"],
        answer: 2,
        explanation: "'けれども' (However / Even so) contrasts the instant convenience of modern smartphones with the richness of writing letters by hand."
      },
      {
        blank: "[ 22 ]",
        options: ["みよう", "おこう", "しまおう", "いよう"],
        answer: 0,
        explanation: "'書いてみようと思う' (I think I will try writing a letter to my parents for the first time in a while) expresses volition to try doing an action."
      }
    ]
  },
  {
    id: "cloze4-4",
    passage: "皆さんは「昼寝」にどのようなイメージを持っているだろうか。「昼間に寝るのは怠けているようだ」と考える人もまだ少なくない。しかし、最近の研究によると、午後の早い時間に15分から20分程度の短い睡眠をとると、脳の疲れがとれて、その後の仕事や勉強の能率が大きく上がることが[ 19 ]。[ 20 ]効果を期待して、最近では社員のために昼寝用の静かな部屋や照明を暗くした休憩スペースを用意する企業も増えているそうだ。ただし、30分以上深く眠ってしまうと、起きたあとに頭がぼんやりして逆効果になるし、夜の睡眠にも悪影響が出てしまう。[ 21 ]、昼寝をする前にコーヒーやお茶を1杯飲んでおくとよいと言われている。カフェインは飲んでから20分ほどで効き始めるため、ちょうど起きる頃に頭がすっきりするから[ 22 ]。",
    questions: [
      {
        blank: "[ 19 ]",
        options: ["わかっておいた", "わかるつもりだ", "わかってきた", "わかったはずだ"],
        answer: 2,
        explanation: "'わかってきた' (has come to be understood/known through recent research) expresses a cumulative change from past up to the present."
      },
      {
        blank: "[ 20 ]",
        options: ["この", "あの", "どの", "そこの"],
        answer: 0,
        explanation: "'この効果を期待して' (Expecting this effect) refers directly to the efficiency-boosting effect of a 15–20 minute nap described in the previous sentence."
      },
      {
        blank: "[ 21 ]",
        options: ["ところが", "そこで", "それに対して", "なぜなら"],
        answer: 1,
        explanation: "'そこで' (So / As a practical measure to address that problem) introduces the tip of drinking coffee before a nap so you don't oversleep."
      },
      {
        blank: "[ 22 ]",
        options: ["なのか", "べきだ", "おそれがある", "なのだ"],
        answer: 3,
        explanation: "'〜からなのだ' provides the concluding explanation for why drinking caffeine right before a 20-minute nap helps you wake up refreshed."
      }
    ]
  },
  {
    id: "cloze4-5",
    passage: "私は半年前に犬を飼い始めた。それまでは休みの日になると昼過ぎまで寝ていることが多く、近所にどんな人が住んでいるのかもほとんど知らなかった。[ 19 ]、犬が来てからは毎日朝6時に起きて近所の公園を散歩しなければならなくなった。最初は眠くて大変だったが、朝の澄んだ空気のなかを歩いていると、気分がとてもさわやかになる。また、公園で同じように犬の散歩をしている近所の人たちと自然に挨拶をするようになり、そこから会話が[ 20 ]。「おはようございます」「今日はいい天気ですね」といった何気ない言葉を交わすだけで、この町の一員になれたような温かい気持ちになる。[ 21 ]私の生活リズムと人とのつながりを変えてくれたのは、間違いなく愛犬のおかげ[ 22 ]。",
    questions: [
      {
        blank: "[ 19 ]",
        options: ["したがって", "つまり", "ところが", "なぜなら"],
        answer: 2,
        explanation: "'ところが' (However / By contrast) marks the dramatic change in lifestyle after getting a dog compared to sleeping until past noon before."
      },
      {
        blank: "[ 20 ]",
        options: ["生まれおわった", "生まれはじめた", "生まれてある", "生まれっぱなしだ"],
        answer: 1,
        explanation: "'会話が生まれはじめた' (conversations started springing up) describes how greetings gradually developed into conversations."
      },
      {
        blank: "[ 21 ]",
        options: ["このように", "あのように", "どのくらい", "それなのに"],
        answer: 0,
        explanation: "'このように' (In this way) summarizes the positive examples just described (waking up early, feeling refreshed, talking with neighbors)."
      },
      {
        blank: "[ 22 ]",
        options: ["ばかりだ", "わけがない", "はずだった", "なのだ"],
        answer: 3,
        explanation: "'〜おかげなのだ' emphasizes the writer's heartfelt conclusion that these positive changes are thanks to the dog."
      }
    ]
  },
  {
    id: "cloze4-6",
    passage: "先日、電車の中で小学校低学年くらいの男の子が、お母さんと一緒に乗ってきた。男の子は空いている席を見つけると、靴を履いたまま座席の上に膝をついて後ろを向き、外の景色を見始めた。[ 19 ]を見たお母さんは、怒鳴ったりするのではなく、「ここはみんなが座る場所だよ。もし次の人のズボンが汚れたら悲しいよね。どうしたらいいかな？」と静かに問いかけた。すると男の子は少し考えてから、「あ、そっか」と言って自分で靴を脱ぎ、鞄からハンカチを出して座席を丁寧に[ 20 ]。[ 21 ]単に「やめなさい」と命令するのではなく、子ども自身に理由を考えさせるお母さんの姿に、私は深く感心した。相手の立場を想像する力は、きっと[ 22 ]育っていくのだろう。",
    questions: [
      {
        blank: "[ 19 ]",
        options: ["あれ", "それ", "どれ", "どこ"],
        answer: 1,
        explanation: "'それを見たお母さんは' (The mother, seeing that) refers back to the boy kneeling on the train seat with his shoes on."
      },
      {
        blank: "[ 20 ]",
        options: ["拭くはずだった", "拭きかけだった", "拭くべきではない", "拭いたのである"],
        answer: 3,
        explanation: "'拭いたのである' (he wiped the seat carefully) narrates the impressive action the boy took after thinking for himself."
      },
      {
        blank: "[ 21 ]",
        options: ["ところが", "なぜなら", "このように", "それに対して"],
        answer: 2,
        explanation: "'このように' (In this manner) refers to the way the mother guided her child by asking him to think rather than just ordering him."
      },
      {
        blank: "[ 22 ]",
        options: ["こうして", "ああして", "どうして", "そうやってから"],
        answer: 0,
        explanation: "'こうして育っていくのだろう' (must grow/develop in this way) concludes the essay by reflecting on how empathy is nurtured."
      }
    ]
  },
  {
    id: "cloze4-7",
    passage: "私の故郷の町には、100年以上続く小さな映画館がある。最新のショッピングモールにある大きな映画館とは違い、スクリーンは一つしかなく、椅子も少し古い。[ 19 ]、この映画館には他の場所にはない特別な魅力がある。館長さんが世界中の古い名作や、大きな映画館では上映されない優れたドキュメンタリー映画を毎月丁寧に選んで[ 20 ]のだ。また、映画が終わったあとにロビーへ行くと、館長さんが淹れたコーヒーを飲みながら、知らない観客同士で映画の感想を語り合うことができる。[ 21 ]、ここは単に映画を見るだけの場所ではなく、映画を愛する人たちが出会い、心を交流させる場所になっている。これからもずっと街に[ 22 ]大切な場所だ。",
    questions: [
      {
        blank: "[ 19 ]",
        options: ["したがって", "しかし", "つまり", "なぜなら"],
        answer: 1,
        explanation: "'しかし' (However) contrasts the small, old physical facilities with the theater's unique charm."
      },
      {
        blank: "[ 20 ]",
        options: ["上映してあげる", "上映してもらう", "上映してやる", "上映してくれる"],
        answer: 3,
        explanation: "The theater manager ('館長さんが') is the subject selecting and screening films for the audience/narrator's benefit, so '上映してくれるのだ' fits."
      },
      {
        blank: "[ 21 ]",
        options: ["ところが", "すると", "つまり", "それに対して"],
        answer: 2,
        explanation: "'つまり' (In other words / In short) summarizes what the theater truly means to the community."
      },
      {
        blank: "[ 22 ]",
        options: ["残っていってほしい", "残っておくべき", "残ってあるはずの", "残りかけている"],
        answer: 0,
        explanation: "'残っていってほしい大切な場所だ' (a precious place that I hope will continue to remain in the town for a long time to come) combines '〜ていく' + '〜てほしい'."
      }
    ]
  },
  {
    id: "cloze4-8",
    passage: "新しい言葉を覚えるとき、単語帳をただ黙って目で追っているだけでは、なかなか記憶に残らないという経験はないだろうか。人間の脳は、見るだけでなく、複数の感覚を同時に使ったほうが「これは重要な情報だ」と判断して記憶しやすくなるそうだ。[ 19 ]、単語を覚えるときには、目で文字を見ながら、手で紙に書き、さらに自分の口で声に出して読み上げると効果が何倍にも高まるという。[ 20 ]、その単語を使った短い例文を自分の生活に合わせて作ってみるのも非常に良い方法だ。「昨日の夜、友達と駅前のレストランで食事をした」のように具体的な場面を思い浮かべながら使うことで、言葉が生きた知識として[ 21 ]。効率よく語学力を伸ばすには、こうした工夫を取り入れる[ 22 ]。",
    questions: [
      {
        blank: "[ 19 ]",
        options: ["ところが", "たとえば", "それに対して", "にもかかわらず"],
        answer: 1,
        explanation: "'たとえば' (For example) illustrates the preceding claim about using multiple senses simultaneously (eyes, hands, mouth/ears)."
      },
      {
        blank: "[ 20 ]",
        options: ["さらに", "しかし", "なぜなら", "すると"],
        answer: 0,
        explanation: "'さらに' (Furthermore) adds another effective study method (making personalized example sentences) on top of the multi-sensory method."
      },
      {
        blank: "[ 21 ]",
        options: ["定着しておいたのだ", "定着してあるのだ", "定着しかけなのだ", "定着していくのだ"],
        answer: 3,
        explanation: "'定着していくのだ' (steadily takes root as living knowledge) expresses gradual retention and explanatory modality."
      },
      {
        blank: "[ 22 ]",
        options: ["はずがない", "おそれがある", "べきだろう", "ばかりである"],
        answer: 2,
        explanation: "'取り入れるべきだろう' (one should incorporate such ingenuity) offers an advisory conclusion."
      }
    ]
  },
  {
    id: "cloze4-9",
    passage: "スーパーやコンビニで買い物をするとき、棚の一番手前に並んでいる商品ではなく、少し奥にある新しい日付の商品を取ろうとする人は多い。少しでも新しいものを買いたいという気持ちはよくわかる。[ 19 ]、みんなが奥の商品ばかりを取ってしまうと、手前に残った商品は賞味期限が切れて、まだ食べられるのに捨てられることになってしまう。現在、日本では本来食べられるのに捨てられる「食品ロス」が大きな社会問題になっている。[ 20 ]減らすために、最近多くのお店では「今日や明日にすぐ食べるなら、手前の商品から順番に買いましょう」と呼びかけるポスターを貼るようになった。私自身も[ 21 ]を知ってからは、その日の夕食に使う牛乳や豆腐は必ず一番手前のものを[ 22 ]。",
    questions: [
      {
        blank: "[ 19 ]",
        options: ["したがって", "つまり", "しかし", "なぜなら"],
        answer: 2,
        explanation: "'しかし' (However) concedes that wanting a fresher item is understandable before pointing out the negative consequence when everyone takes from the back."
      },
      {
        blank: "[ 20 ]",
        options: ["これを", "あれが", "どれを", "そこに"],
        answer: 0,
        explanation: "'これを減らすために' (In order to reduce this) refers directly back to '食品ロス' (food loss/waste) in the preceding sentence."
      },
      {
        blank: "[ 21 ]",
        options: ["あれのこと", "どのこと", "こちらのこと", "そのこと"],
        answer: 3,
        explanation: "'そのことを知ってからは' (Ever since learning about that matter) refers back to the food waste issue and the 'take from the front' campaign."
      },
      {
        blank: "[ 22 ]",
        options: ["選んだばかりである", "選ぶようにしている", "選ぶおそれがある", "選びかけている"],
        answer: 1,
        explanation: "'選ぶようにしている' (I make a conscious habit of choosing the frontmost item) expresses an ongoing personal practice."
      }
    ]
  },
  {
    id: "cloze4-10",
    passage: "昨年の秋、私は地域の「子ども食堂」で料理を作るボランティアに初めて参加した。参加する前は、「自分は特別な料理ができるわけでもないから、あまり役に立てないのではないか」と不安だった。[ 19 ]、実際に会場へ行ってみると、ベテランのスタッフの方々が野菜の切り方や味付けのコツをとても親切に[ 20 ]。そして夕方になり、学校帰りの子どもたちがやってきて「わあ、いいにおい！今日のカレー、すごくおいしい！」と笑顔で残さず食べてくれたとき、私は胸が熱くなった。[ 21 ]、ボランティアとは「誰かのために何かをしてあげること」だと思っていたが、実は自分自身が元気や喜びをもらえる素晴らしい活動[ 22 ]と気づかされた。",
    questions: [
      {
        blank: "[ 19 ]",
        options: ["ところが", "したがって", "なぜなら", "すなわち"],
        answer: 0,
        explanation: "'ところが' (However / Contrary to my worry) contrasts the narrator's anxiety before participating with what actually happened at the venue."
      },
      {
        blank: "[ 20 ]",
        options: ["教えてあげた", "教えてくれた", "教えてもらった", "教えさせた"],
        answer: 1,
        explanation: "The subject is 'ベテランのスタッフの方々が', who kindly taught the narrator, so '教えてくれた' is required."
      },
      {
        blank: "[ 21 ]",
        options: ["これから", "あれから", "それまで", "どこまで"],
        answer: 2,
        explanation: "'それまで…と思っていたが' (Until then, I had thought that..., but...) contrasts the narrator's prior view of volunteering with the new realization."
      },
      {
        blank: "[ 22 ]",
        options: ["べきだ", "はずがない", "おそれがある", "なのだ"],
        answer: 3,
        explanation: "'素晴らしい活動なのだと気づかされた' (made me realize that it is actually a wonderful activity where you yourself receive energy and joy) uses explanatory 'なのだ'."
      }
    ]
  },
  {
    id: "cloze4-11",
    passage: "梅雨の時期になると、毎日雨が続いて洗濯物が乾かず、気分まで暗くなりがちだ。私も以前は、雨の日は休みの日でも家にこもって「早く梅雨が明けないかな」と文句ばかり言っていた。[ 19 ]昨年、友人が「雨の日しか楽しめないことを探すといいよ」と言って、紫陽花（あじさい）の名所として知られるお寺に誘ってくれた。色とりどりの紫陽花が雨のしずくに濡れて輝く姿は、晴れた日に見るよりもずっと鮮やかで美しかった。[ 20 ]をきっかけに、私はお気に入りの明るい色の傘と長靴を買い、雨音を聞きながら散歩をしたり、家でゆっくり映画を見たりする時間を[ 21 ]。天気を自分で変えることはできないが、自分の見方や過ごし方を少し変えるだけで、同じ雨の日でも楽しく過ごせる[ 22 ]。",
    questions: [
      {
        blank: "[ 19 ]",
        options: ["したがって", "つまり", "なぜなら", "しかし"],
        answer: 3,
        explanation: "'しかし' (However) introduces the turning point last year when a friend invited the narrator to a hydrangea temple."
      },
      {
        blank: "[ 20 ]",
        options: ["それ", "あれ", "どれ", "どこ"],
        answer: 0,
        explanation: "'それをきっかけに' (Taking that experience as a turning point/catalyst) refers back to seeing the rain-kissed hydrangeas with the friend."
      },
      {
        blank: "[ 21 ]",
        options: ["楽しむはずだった", "楽しみおわった", "楽しめるようになった", "楽しむおそれがある"],
        answer: 2,
        explanation: "'楽しめるようになった' (came to be able to enjoy) describes the positive change in the narrator's attitude toward rainy days."
      },
      {
        blank: "[ 22 ]",
        options: ["わけだ", "ものだ", "べきだった", "っこない"],
        answer: 1,
        explanation: "'楽しく過ごせるものだ' (one truly can spend even the same rainy day enjoyably) expresses a general truth/realization learned from experience."
      }
    ]
  }
];
