/* =========================================================
   『雨夜の硝子館 〜紅い鐘と四つの密室〜』
   長編シナリオ・証拠・証言・推理対決・事件年表マスターデータ
   ========================================================= */
window.GameData = (() => {
  "use strict";

  const CHARACTERS = {
    aoi: {
      id: "aoi",
      name: "蒼井 朔",
      role: "私立探偵",
      bio: "冷静な観察眼と論理力で難事件を解決してきた若手探偵。九条厳一郎からの謎めいた招待状を受け、助手の栞とともに硝子館を訪れた。"
    },
    shiori: {
      id: "shiori",
      name: "白瀬 栞",
      role: "探偵助手",
      bio: "蒼井事務所の助手兼記録係。鋭い記憶力と細部への気づきで蒼井を支える。常に革張りの捜査手帳を携帯している。"
    },
    reina: {
      id: "reina",
      name: "九条 玲奈",
      role: "当主の姪",
      bio: "厳一郎の弟の娘。10年前のアトリエ火災で両親を亡くし、九条家に引き取られた。事件の夜はサロンでピアノを弾いていた。"
    },
    kurosawa: {
      id: "kurosawa",
      name: "黒沢 誠司",
      role: "老執事",
      bio: "九条家に30年仕える筆頭執事。常に優雅で隙のない立ち振る舞いを見せるが、屋敷の美術品管理を一任されていた。"
    },
    mikage: {
      id: "mikage",
      name: "御影 悠真",
      role: "主治医",
      bio: "九条家の主治医を務める若手医師。病院経営の負債を厳一郎に肩代わりしてもらっており、薬学と毒物学に精通している。"
    }
  };

  const LOCATIONS = {
    manor: "硝子館・外観",
    study: "2F・当主の書斎",
    salon: "1F・大サロン",
    conservatory: "1F・ガラス温室",
    vault: "B1F・地下美術収蔵庫"
  };

  /* -------------------------------------------------------
     証拠品マスター（全15種：各章5種）
     ------------------------------------------------------- */
  const CLUES = {
    // === 第1章：2F 書斎 ===
    ev_desk: {
      id: "ev_desk", chapter: 1,
      title: "机の紅いインクの染み",
      short: "書斎机の上で倒れた封蝋用インク瓶と、鍵置き場まで広がる染み。",
      detail: "書斎机で紅い封蝋用インクの瓶が倒れ、書類だけでなく当主の右手や、普段書斎の鍵を置くトレイの周辺まで真っ赤に濡れていた。"
    },
    ev_door: {
      id: "ev_door", chapter: 1,
      title: "外側鍵穴の紅いインク",
      short: "書斎扉の『外側』鍵穴に付着した、机と同じ紅いインク。",
      detail: "発見時、書斎の鍵は被害者のポケットにあった。しかし扉の『外側』鍵穴の真鍮部分に、机でこぼれたインクと同じ鮮やかな紅い染みがこすり付いている。"
    },
    ev_watch: {
      id: "ev_watch", chapter: 1,
      title: "23時15分で止まった懐中時計",
      short: "絨毯の上に落ちてガラスが割れた当主の金製懐中時計。",
      detail: "鎖がちぎれて床に落ちた懐中時計。ガラスが大きくひび割れ、針は『23時15分』を差したまま完全に停止している。"
    },
    ev_will: {
      id: "ev_will", chapter: 1,
      title: "暖炉の焼け残った遺言書",
      short: "暖炉の灰から回収した、燃やしかけの羊皮紙。",
      detail: "まだ温かい暖炉の灰から発見。『……長年の横領を確認した。執事・黒沢を解雇し、明朝警察へ通報する……』と記されている。"
    },
    ev_tea: {
      id: "ev_tea", chapter: 1,
      title: "睡眠薬入りの紅茶",
      short: "銀トレイに残された、苦い匂いのする紅茶カップ。",
      detail: "23時10分に運ばれた紅茶。カップの底から強い即効性睡眠薬の匂いが漂う。当主はこれを飲み、23時15分頃に意識を失ったと見られる。"
    },

    // === 第2章：ガラス温室 ===
    ev_cup2: {
      id: "ev_cup2", chapter: 2,
      title: "割れたカップと処方箋の切れ端",
      short: "温室のテーブルに残った毒入りカップと、御影の印がある紙片。",
      detail: "黒沢が倒れていた大理石テーブルの紅茶カップから、睡眠薬とは異なる強い植物毒の匂いがする。床には御影の署名入り処方箋の切れ端が落ちていた。"
    },
    ev_foxglove: {
      id: "ev_foxglove", chapter: 2,
      title: "青狐の手袋（ジギタリス）の切り口",
      short: "温室奥の青い有毒植物に、鋭利な刃物で切られた新鮮な跡。",
      detail: "強心配糖体を含む猛毒植物『青狐の手袋（ジギタリス）』の茎が新しく切り取られている。遅効性で心停止を引き起こす毒を抽出でき、厳一郎の本当の死因とも一致する。"
    },
    ev_wire: {
      id: "ev_wire", chapter: 2,
      title: "天窓とピアノ線の擦過痕",
      short: "2階回廊の天窓枠に残った、極細のピアノ線の擦れ跡。",
      detail: "温室の扉は内側から移植ゴテでつっかえ棒をされていたが、真上の自動換気天窓からピアノ線を垂らしてゴテを引き上げれば、外からでも密室状態を作れる。"
    },
    ev_trowel: {
      id: "ev_trowel", chapter: 2,
      title: "糸が絡まった移植ゴテ",
      short: "硝子扉の取っ手に噛ませてあった園芸用コテ。",
      detail: "温室の扉を内側から塞いでいた鉄製の移植ゴテ。柄の溝に、ピアノ線と思しき極細の金属繊維がわずかに挟まっていた。"
    },
    ev_medallion: {
      id: "ev_medallion", chapter: 2,
      title: "黒沢が握っていた真鍮メダル",
      short: "意識を失う直前、黒沢が握りしめていた鐘の紋章メダル。",
      detail: "黒沢のコートから見つかった『紅い鐘』の紋章入りメダル。裏面に『書斎の梯子・三段目の背表紙』と微かに刻まれている。"
    },

    // === 第3章：地下美術収蔵庫 ===
    ev_painting: {
      id: "ev_painting", chapter: 3,
      title: "名画『紅の鐘』の裏書と火災記録",
      short: "中央の絵画の裏に隠されていた署名と、10年前の火災調査メモ。",
      detail: "名画『紅の鐘』のキャンバス裏には、厳一郎の弟（玲奈の父）の真筆署名があった。10年前、厳一郎は弟の傑作を奪うためにアトリエに放火し、黒沢と御影が隠蔽に加担していた。"
    },
    ev_bell: {
      id: "ev_bell", chapter: 3,
      title: "真鍮の鐘と氷タイマー装置",
      short: "氷が溶けると自動で重りが落ち、館中に鐘を鳴らす仕掛け。",
      detail: "収蔵庫の拡声ダクトに繋がる真鍮の鐘。氷塊が溶け落ちる時間差で0時ちょうどに鳴るよう細工されており、アリバイ工作と犯行開始の合図に使われた。"
    },
    ev_passage: {
      id: "ev_passage", chapter: 3,
      title: "暖炉裏へ繋がる隠し通路",
      short: "収蔵庫から2F書斎の暖炉裏と1F温室へ直結する秘密階段。",
      detail: "古い屋敷の点検用隠し階段。煤（すす）の上に新しい女性用パンプスの足跡が残っており、2F書斎が外から施錠された後でも出入り可能だったことを証明している。"
    },
    ev_locket: {
      id: "ev_locket", chapter: 3,
      title: "焼け焦げた銀のロケット",
      short: "10年前の火災で焼けた家族写真入りのロケットペンダント。",
      detail: "木箱のそばに落ちていた銀のロケット。中には幼い玲奈と両親が名画『紅の鐘』の前で微笑む写真が入っている。最近まで大切に磨かれていた跡がある。"
    },
    ev_glove: {
      id: "ev_glove", chapter: 3,
      title: "花粉と紅いインクのレース手袋",
      short: "収蔵庫の隅に隠されていた、黒レースの片手袋。",
      detail: "黒レースの女性用手袋。指先に温室の『青狐の手袋の青い花粉』と、2F書斎の『紅い封蝋インク』の両方が付着している――二つの現場を繋ぐ決定的物証だ。"
    }
  };

  /* -------------------------------------------------------
     事件年表（チャプター進行に応じて自動アンロック）
     ------------------------------------------------------- */
  const TIMELINE = [
    { chapter: 0, time: "10年前", text: "旧・九条アトリエで謎の火災が発生。厳一郎の弟夫妻（玲奈の両親）が命を落とす。" },
    { chapter: 0, time: "本日 19:00", text: "蒼井朔と白瀬栞、厳一郎からの奇妙な招待状を受けて嵐の『硝子館』へ到着。" },
    { chapter: 0, time: "23:00", text: "九条玲奈、1Fサロンでピアノ演奏を開始（23:30まで）。" },
    { chapter: 1, time: "23:10", text: "執事・黒沢が2F書斎へ紅茶を運ぶ（実は睡眠薬を混入していた）。" },
    { chapter: 1, time: "23:15", text: "厳一郎が昏倒し、インク瓶と懐中時計が落下。黒沢は遺言書を焼き、外から施錠して逃走。" },
    { chapter: 1, time: "23:20", text: "主治医・御影が借金相談で書斎前を訪れるが、すでに施錠されており入室できず。" },
    { chapter: 2, time: "23:40頃（推測）", text: "【謎】生存していた厳一郎に、何者かが遅効性ジギタリス毒を投与した可能性が浮上。" },
    { chapter: 0, time: "00:00", text: "第一の『紅い鐘』が館内に鳴り響く。書斎の扉が開かれ、厳一郎の遺体を発見。" },
    { chapter: 2, time: "01:15", text: "突然の停電と第二の鐘。ガラス温室で黒沢が毒を盛られ意識不明で発見される。" },
    { chapter: 3, time: "02:30", text: "2F書斎の本棚裏から『地下美術収蔵庫』を発見。10年前の放火と名画強奪の真相が明らかに。" }
  ];

  /* -------------------------------------------------------
     チャプター定義（序章〜第3章＋終章）
     ------------------------------------------------------- */
  const CHAPTERS = [
    {
      id: 0,
      en: "PROLOGUE",
      num: "序章",
      title: "雨夜の招待状と紅い鐘",
      lead: "嵐に閉ざされた山荘『硝子館』。午前零時の鐘とともに、完全な密室殺人が幕を開ける。",
      bgm: "mystery",
      script: [
        { bg: "manor", weather: 1.0, speaker: null, text: "激しい雨が、断崖にそびえる洋館『硝子館』を打ちつけていた。\n雷鳴が轟くたび、巨大なステンドグラスが青白く浮かび上がる。" },
        { bg: "salon", weather: 0.35, chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "shiori", text: "蒼井さん、本当にすごい嵐ですね……。電話線まで切れてしまったみたいです。" },
        { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "aoi", text: "ああ。それにしても、九条厳一郎氏から届いたあの手紙が引っかかる。" },
        { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "shiori", text: "『紅い鐘が三度鳴り終わる前に、私はこの館の誰かに殺される』……でしたよね。まるで予告状みたいです。" },
        { chars: [{ id: "reina", slot: "center", expr: "normal" }], speaker: "reina", text: "あら、探偵さんたちもまだ起きていらしたの？　叔父様なら『今夜は書斎から出ない』と言って2階へ上がられましたわ。" },
        { chars: [{ id: "kurosawa", slot: "left", expr: "normal" }, { id: "mikage", slot: "right", expr: "nervous" }], speaker: "kurosawa", text: "旦那様は少々お疲れのご様子でしたので、23時過ぎに温かい紅茶をお運びする予定でございます。" },
        { chars: [{ id: "kurosawa", slot: "left", expr: "normal" }, { id: "mikage", slot: "right", expr: "nervous" }], speaker: "mikage", text: "……私は少し頭が痛い。少し自室で休ませてもらうよ。厳一郎さんには後ほど相談があるんだが……。" },
        { bg: "salon", weather: 0.6, speaker: null, effect: "bell", text: "――ゴォォォォン……！！\n時計の針が午前零時を差した瞬間、館の奥から不気味な鐘の音が鳴り響いた。" },
        { chars: [{ id: "aoi", slot: "left", expr: "surprised" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "shiori", text: "いまの音……鐘！？　しかも2階から何か叫び声が聞こえませんでしたか！？" },
        { bg: "study", weather: 0.45, chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "kurosawa", slot: "right", expr: "surprised" }], speaker: "kurosawa", text: "だ、旦那様！！　なんということだ……スペアキーで開けましたが、すでに息をされておりません！" },
        { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "serious" }], speaker: "reina", text: "書斎の扉は内側から施錠されていて、マスターキーは叔父様のポケットの中……窓の外は断崖絶壁。つまり、完全な密室ですわ。" },
        { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "aoi", text: "……いいえ、完全な密室など存在しない。夜明けまでに必ず真相を暴いてみせます。\n栞、現場の記録を頼む。まずはこの書斎とサロンを徹底的に調べよう。" }
      ]
    },

    /* =======================================================
       第1章：紅の密室と止まった懐中時計
       ======================================================= */
    {
      id: 1,
      en: "CHAPTER I",
      num: "第1章",
      title: "紅の密室と止まった懐中時計",
      lead: "内側から施錠された書斎と、23時15分で止まった針。最初の推理対決が、さらなる闇への扉を開く。",
      bgm: "explore",
      defaultLocation: "study",
      requiredClues: ["ev_desk", "ev_door", "ev_watch", "ev_will", "ev_tea"],
      requiredTestimonies: ["t1_reina", "t1_kurosawa", "t1_mikage"],
      exploreLocations: [
        { id: "study", label: "2F・書斎（現場検証）" },
        { id: "salon", label: "1F・サロン（聞き込み）" }
      ],
      hotspots: {
        study: [
          {
            id: "h1_desk", clueId: "ev_desk", label: "書斎机と紅いインク", x: 54, y: 73,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "aoi", text: "マホガニーの机の上で、紅い封蝋用インクの瓶が倒れている。被害者が崩れ落ちた拍子にぶつかったんだな。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "shiori", text: "見てください蒼井さん！　書類だけじゃなく、いつも鍵を置いている真鍮トレイのあたりまで真っ赤に濡れていますよ！" },
              { speaker: null, text: "【証拠品：机の紅いインクの染み】を手帳に記録した。" }
            ]
          },
          {
            id: "h1_door", clueId: "ev_door", label: "書斎の扉と鍵穴", x: 91, y: 58,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "aoi", text: "重厚なオーク材の扉だ。0時に開けた時は内側から鍵がかかっていて、マスターキーは当主のポケットから見つかった……。" },
              { chars: [{ id: "aoi", slot: "left", expr: "surprised" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "aoi", text: "……待て！　扉の『外側』の鍵穴を見てみろ、栞！　真鍮の縁に、鮮やかな紅いインクがこすり付いている！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "shiori", text: "机でこぼれたインクが、なぜ扉の外側に……！？　これ、密室トリックを崩す決定的な手がかりじゃないですか！" },
              { speaker: null, text: "【証拠品：外側鍵穴の紅いインク】を手帳に記録した。" }
            ]
          },
          {
            id: "h1_watch", clueId: "ev_watch", label: "割れた懐中時計", x: 49, y: 90,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "shiori", text: "机の下の絨毯に、金色の懐中時計が落ちています。ガラスがバキバキに割れていますね……。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "aoi", text: "針は『23時15分』で止まっている。被害者が倒れた衝撃で鎖がちぎれ、この時刻に壊れたんだな。" },
              { speaker: null, text: "【証拠品：23時15分で止まった懐中時計】を手帳に記録した。" }
            ]
          },
          {
            id: "h1_fireplace", clueId: "ev_will", label: "暖炉の燃えカス", x: 15, y: 74,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "aoi", text: "暖炉の火はまだ熾火が残っている。ついさっき厚手の羊皮紙を燃やした跡があるな……。" },
              { chars: [{ id: "aoi", slot: "left", expr: "surprised" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "shiori", text: "端っこが焼け残っています！　文字が読めますよ――『長年の横領を確認した。執事・黒沢を解雇し、明朝警察へ通報する』……！？" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "aoi", text: "黒沢さんの横領を告発する書き直し遺言書か……。これは強力な動機になるぞ。" },
              { speaker: null, text: "【証拠品：暖炉の焼け残った遺言書】を手帳に記録した。" }
            ]
          },
          {
            id: "h1_tea", clueId: "ev_tea", label: "銀トレイの紅茶", x: 74, y: 74,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "shiori", text: "銀のトレイに紅茶のカップが乗っています。半分ほど飲まれた跡がありますね。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "aoi", text: "……っ、カップの底から独特の苦い匂いがする。即効性の睡眠薬が混ぜられていたんだ。" },
              { speaker: null, text: "【証拠品：睡眠薬入りの紅茶】を手帳に記録した。" }
            ]
          }
        ]
      },
      interrogations: {
        salon: [
          {
            id: "t1_reina", charId: "reina",
            title: "九条玲奈の証言（第1章）",
            summary: "23:00〜23:30まで1Fサロンでピアノ演奏。23:15頃に2F書斎から鋭い落下音を聞いた。0時の発見時、黒沢が真っ先に遺体へ駆け寄った。",
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "reina", slot: "right", expr: "normal" }], speaker: "reina", text: "私にアリバイをお尋ねになるのね。23時から23時30分まで、ずっとこのサロンでピアノを弾いていましたわ。栞さんもロビーから聴いていらしたでしょう？" },
              { chars: [{ id: "shiori", slot: "left", expr: "normal" }, { id: "reina", slot: "right", expr: "normal" }], speaker: "shiori", text: "はい、23時半までずっと綺麗な旋律が響いていたのは確かです。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "serious" }], speaker: "reina", text: "それで――23時15分頃、曲と曲の合間に真上の書斎から『硬いものが床に落ちて割れる音』が一度だけ響きましたの。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "normal" }], speaker: "reina", text: "あと、0時に鐘が鳴って書斎へ駆けつけた時、スペアキーで開けた黒沢さんが真っ先に叔父様の胸元へ駆け寄って脈を確かめていましたわ。" }
            ]
          },
          {
            id: "t1_kurosawa", charId: "kurosawa",
            title: "黒沢誠司の証言（第1章）",
            summary: "23:10に紅茶を運んだ際は健在。23:20頃に『御影先生が書斎から出るのを見た』と主張。0時は内側から施錠された密室だったと言う。",
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "kurosawa", slot: "right", expr: "normal" }], speaker: "kurosawa", text: "蒼井様、私は23時10分に書斎へ紅茶をお運びしました。旦那様は机で筆を執られており、お元気でしたよ。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "kurosawa", slot: "right", expr: "serious" }], speaker: "kurosawa", text: "……申し上げにくいのですが、23時20分頃に2階廊下を通った際、御影先生が書斎から慌てて出てくるのを見かけたのです。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "kurosawa", slot: "right", expr: "normal" }], speaker: "kurosawa", text: "もっとも、0時には内側から施錠され鍵は旦那様のポケットにございました。完全な密室ですから、私に細工など不可能です。" }
            ]
          },
          {
            id: "t1_mikage", charId: "mikage",
            title: "御影悠真の証言（第1章）",
            summary: "23:20頃に借金相談で書斎前へ行ったが、すでに施錠されており無音で入室できず。夕方に黒沢へ預けたコートから睡眠薬が消えていた。",
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "nervous" }], speaker: "mikage", text: "黒沢さんがそんなことを！？　デタラメだ！　確かに23時20分に借金返済の相談で書斎の前へ行ったが、扉はすでに鍵がかかっていたんだ！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "nervous" }], speaker: "mikage", text: "ノックしても返事がなく、中は静まり返っていた。だから私は一歩も書斎に入っていない！" },
              { chars: [{ id: "shiori", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "surprised" }], speaker: "mikage", text: "っ！　そういえばさっき確認したら、携帯していた睡眠薬の瓶が空になっていたんだ！　玄関で濡れたコートを黒沢さんに預けたきりなのに……！" }
            ]
          }
        ]
      },
      showdown: {
        title: "第1章・推理対決",
        bgm: "showdown",
        maxInsight: 3,
        steps: [
          {
            intro: [
              { bg: "salon", weather: 0.45, chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "kurosawa", slot: "right", expr: "normal" }], speaker: "aoi", text: "全員お揃いですね。まずはこの『書斎の密室』のトリックから解体させてもらいましょう。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "kurosawa", slot: "right", expr: "normal" }], speaker: "kurosawa", text: "しかし蒼井様、鍵は内側から掛かり、旦那様のポケットにあったのです。誰にも出入りできません。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "aoi", text: "いいえ、犯人は『扉の外側』から鍵を閉め、0時の発見時にポケットへ戻したんです！" }
            ],
            type: "clue",
            cluePool: ["ev_desk", "ev_door", "ev_watch", "ev_will", "ev_tea"],
            prompt: "【密室解体】犯人が『扉の外側』から施錠したことを示す決定的な証拠は？",
            answer: "ev_door",
            wrongReply: [
              { chars: [{ id: "kurosawa", slot: "right", expr: "normal" }], speaker: "kurosawa", text: "ふふ……それが外側から施錠した証拠になるとは思えませんな。もう一度手帳をご確認ください。" }
            ],
            rightReply: [
              { cutin: ["CONTRADICTION", "そこだ！"], effect: "impact", chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "kurosawa", slot: "right", expr: "surprised" }], speaker: "aoi", text: "これを見てください――書斎扉の『外側』鍵穴に付着していた紅いインクです！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "surprised" }], speaker: "reina", text: "机でこぼれたインクが外側の鍵穴に！？　つまり当主が倒れた後、インクの付いた鍵を外へ持ち出して施錠したというの！？" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "kurosawa", slot: "right", expr: "nervous" }], speaker: "aoi", text: "その通り！　そして0時に真っ先に遺体へ駆け寄った人物なら、脈を確かめるふりをしてポケットへ鍵を戻せるんです！" }
            ]
          },
          {
            intro: [
              { chars: [{ id: "kurosawa", slot: "right", expr: "nervous" }, { id: "mikage", slot: "left", expr: "surprised" }], speaker: "kurosawa", text: "お、お待ちください！　23時20分に書斎から出てきたのは御影先生です！　先生が外から施錠されたのでは！？" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "kurosawa", slot: "right", expr: "nervous" }], speaker: "aoi", text: "その目撃証言こそが真っ赤な嘘だ！　23時20分にはすでに書斎は施錠されていた。それを証明する証拠がある！" }
            ],
            type: "clue",
            cluePool: ["ev_desk", "ev_door", "ev_watch", "ev_will", "ev_tea"],
            prompt: "【偽証崩し】黒沢の『23時20分に御影が書斎から出た』という証言を覆す証拠は？",
            answer: "ev_watch",
            wrongReply: [
              { chars: [{ id: "kurosawa", slot: "right", expr: "normal" }], speaker: "kurosawa", text: "それでは23時20分の私の目撃証言を覆せませんよ、探偵さん。" }
            ],
            rightReply: [
              { cutin: ["BREAK", "矛盾あり！"], effect: "impact", chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "kurosawa", slot: "right", expr: "surprised" }], speaker: "aoi", text: "絨毯に落ちていた懐中時計は『23時15分』で止まっていました！　玲奈さんがピアノの合間に物音を聞いた時刻とも完全に一致します！" },
              { chars: [{ id: "shiori", slot: "left", expr: "serious" }, { id: "kurosawa", slot: "right", expr: "nervous" }], speaker: "shiori", text: "23時10分に紅茶を運んだ直後の23時15分に事件は起きていた！　23時20分に御影先生が書斎から出るはずがないんです！" }
            ]
          },
          {
            intro: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "kurosawa", slot: "right", expr: "nervous" }], speaker: "aoi", text: "睡眠薬を御影先生のコートから抜き取り、23時10分に紅茶へ混ぜ、23時15分に書斎にいた人物――それはあなたしかいない、黒沢さん！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "kurosawa", slot: "right", expr: "breakdown" }], speaker: "kurosawa", text: "ば、馬鹿な！！　30年も仕えた私が、旦那様を手にかける動機などどこにあると言うのですか！！" }
            ],
            type: "clue",
            cluePool: ["ev_desk", "ev_door", "ev_watch", "ev_will", "ev_tea"],
            prompt: "【動機暴露】黒沢誠司が書斎で犯行に及んだ『動機』を示す証拠をつきつけろ！",
            answer: "ev_will",
            wrongReply: [
              { chars: [{ id: "kurosawa", slot: "right", expr: "serious" }], speaker: "kurosawa", text: "言いがかりはやめていただきたい！　それが動機になるものですか！" }
            ],
            rightReply: [
              { cutin: ["TRUTH", "これが動機だ！"], effect: "crimson", chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "kurosawa", slot: "right", expr: "breakdown" }], speaker: "aoi", text: "暖炉の灰から見つけた、焼け残った遺言書です！　『長年の横領を確認した。執事・黒沢を解雇し、警察へ通報する』――はっきり書かれていますよ！" },
              { chars: [{ id: "kurosawa", slot: "center", expr: "breakdown" }], speaker: "kurosawa", text: "ぐっ……あ、ああああ……！　燃やし尽くしたはずだったのに……！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "kurosawa", slot: "right", expr: "breakdown" }], speaker: "kurosawa", text: "……認めます！　紅茶に睡眠薬を入れ、23時15分に旦那様が机に伏せて時計とインクを落とした隙に遺言書を焼き、外から鍵を閉めました！" },
              { chars: [{ id: "aoi", slot: "left", expr: "surprised" }, { id: "kurosawa", slot: "right", expr: "breakdown" }], speaker: "kurosawa", text: "ですが――信じてください！！　私は殺していない！！　23時18分に書斎を出た時、旦那様は確かに息をして眠っていただけなのです！！" },
              { chars: [{ id: "aoi", slot: "left", expr: "surprised" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "shiori", text: "えっ……！？　それじゃあ、本当に当主を殺したのは黒沢さんじゃない……別の真犯人がいるってことですか！？" },
              { chars: [{ id: "kurosawa", slot: "center", expr: "nervous" }], speaker: "kurosawa", text: "そうだ……あの『紅い鐘』だ……10年前のあの夜を知る者が、この館に……っ！" },
              { bg: "salon", tint: "blackout", effect: "bell", speaker: null, text: "――バチンッ！！\nその瞬間、館内の照明が一斉に落ち、二度目の『紅い鐘』が闇を切り裂いた！" },
              { bg: "salon", tint: "blackout", chars: [{ id: "aoi", slot: "left", expr: "surprised" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "aoi", text: "停電だ！？　――まずい、黒沢さんがいない！　温室の方からガラスの割れる音がしたぞ、急げ！" }
            ]
          }
        ]
      }
    },

    /* =======================================================
       第2章：硝子温室の青い毒
       ======================================================= */
    {
      id: 2,
      en: "CHAPTER II",
      num: "第2章",
      title: "硝子温室の青い毒",
      lead: "二度目の鐘と停電の闇。ガラス温室で倒れた老執事と、青い花に秘められた本当の死因を追う。",
      bgm: "explore",
      defaultLocation: "conservatory",
      introScript: [
        { bg: "conservatory", weather: 0.55, chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "shiori", text: "蒼井さん、大変です！　温室の硝子扉が内側から移植ゴテで塞がれていて……中で黒沢さんが倒れています！" },
        { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "serious" }], speaker: "mikage", text: "どけ、私が診る！　……脈が微弱だが、まだ息はある！　この症状は――遅効性の強心毒だ。応急処置をして客室へ運ぶ！" },
        { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "normal" }], speaker: "reina", text: "内側から扉を塞いで毒を飲んだ……罪を悔いての自殺未遂かしら？" },
        { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "aoi", text: "いいや、口封じの殺人未遂だ。黒沢さんが『10年前の夜』を語ろうとした直後に狙われたんだからな。\n栞、この温室とサロンを調べよう！" }
      ],
      requiredClues: ["ev_cup2", "ev_foxglove", "ev_wire", "ev_trowel", "ev_medallion"],
      requiredTestimonies: ["t2_mikage", "t2_reina", "t2_shiori"],
      exploreLocations: [
        { id: "conservatory", label: "1F・ガラス温室（現場検証）" },
        { id: "salon", label: "1F・サロン（聞き込み）" }
      ],
      hotspots: {
        conservatory: [
          {
            id: "h2_cup", clueId: "ev_cup2", label: "倒れたカップと処方箋", x: 22, y: 84,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "aoi", text: "大理石テーブルの上でティーカップが倒れている。睡眠薬とは違う、鋭い草木のような毒の匂いだ。" },
              { chars: [{ id: "aoi", slot: "left", expr: "surprised" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "shiori", text: "椅子の脚元に紙切れが落ちています！　これ……御影先生の署名が入った処方箋の切れ端ですよ！" },
              { speaker: null, text: "【証拠品：割れたカップと処方箋の切れ端】を手帳に記録した。" }
            ]
          },
          {
            id: "h2_foxglove", clueId: "ev_foxglove", label: "青狐の手袋の群生", x: 80, y: 79,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "shiori", text: "月明かりに照らされて青く光っている花……綺麗ですけど、これは『ジギタリス（青狐の手袋）』ですよね？" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "aoi", text: "ああ、強力な心毒を持つ観賞植物だ。見ろ、茎が鋭利な刃物で新しく切り取られている。遅効性で心停止を起こす――厳一郎氏の本当の死因もこれじゃないか！？" },
              { speaker: null, text: "【証拠品：青狐の手袋（ジギタリス）の切り口】を手帳に記録した。" }
            ]
          },
          {
            id: "h2_wire", clueId: "ev_wire", label: "螺旋階段と天窓の擦過痕", x: 22, y: 45,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "aoi", text: "2階回廊へ登る螺旋階段の上だ。ちょうど出入り口の真上に、自動換気の天窓があるな。" },
              { chars: [{ id: "aoi", slot: "left", expr: "surprised" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "aoi", text: "天窓の金属枠に、極細のワイヤーを強く引いた擦過痕があるぞ！　上から糸を垂らせば、外からでも内側の扉に細工ができる……！" },
              { speaker: null, text: "【証拠品：天窓とピアノ線の擦過痕】を手帳に記録した。" }
            ]
          },
          {
            id: "h2_trowel", clueId: "ev_trowel", label: "扉を塞いでいた移植ゴテ", x: 35, y: 60,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "shiori", text: "私たちが無理やり押し開けた硝子扉です。内側の取っ手に、この鉄製の移植ゴテが突っ張り棒みたいに噛ませてありました。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "aoi", text: "柄の溝をよく見ろ――極細のピアノ線の繊維が挟まっている！　黒沢さんが自分で閉めたんじゃない、誰かが外から密室に仕立てたんだ！" },
              { speaker: null, text: "【証拠品：糸が絡まった移植ゴテ】を手帳に記録した。" }
            ]
          },
          {
            id: "h2_medallion", clueId: "ev_medallion", label: "黒沢が落としたメダル", x: 52, y: 84,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "shiori", text: "濡れた石畳の隙間に、小さな真鍮のメダルが落ちています！　黒沢さんが倒れる直前に握っていたものでしょうか？" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "aoi", text: "表には『紅い鐘』の紋章……裏に小さく『書斎の梯子・三段目の背表紙』と彫ってあるぞ。屋敷に隠し部屋があるのかもしれない！" },
              { speaker: null, text: "【証拠品：黒沢が握っていた真鍮メダル】を手帳に記録した。" }
            ]
          }
        ]
      },
      interrogations: {
        salon: [
          {
            id: "t2_mikage", charId: "mikage",
            title: "御影悠真の証言（第2章）",
            summary: "停電時はサロンにいたと主張。ジギタリス毒の抽出知識を持つが、薬品庫の鍵を今夜紛失していたことが判明。",
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "nervous" }], speaker: "mikage", text: "黒沢さんの容体は安定させた。だが、検出されたのは極めて精製度の高いジギタリス毒だ……厳一郎さんの遺体からも同じ微かな兆候があった。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "nervous" }], speaker: "aoi", text: "先生、その毒を精製できるのはこの館であなただけじゃないんですか？" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "surprised" }], speaker: "mikage", text: "ち、違う！　私は過去に研究用で抽出したサンプルを薬品庫に厳重保管していたんだが……さっき見たら鍵ごと消えていたんだ！　誰かにハメられたに違いない！" }
            ]
          },
          {
            id: "t2_reina", charId: "reina",
            title: "九条玲奈の証言（第2章）",
            summary: "停電中はサロンのピアノ付近にいたと主張。10年前の火災について尋ねると、一瞬だけ冷たい表情を見せた。",
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "normal" }], speaker: "reina", text: "停電の間、私はずっとこのサロンのピアノのそばにおりましたわ。暗闇の中で歩き回るほど度胸はありませんもの。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "serious" }], speaker: "aoi", text: "玲奈さん……黒沢さんが倒れる前に口にした『10年前の夜』と『紅い鐘』について、心当たりはありませんか？" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "normal" }], speaker: "reina", text: "……10年前、私の両親が旧アトリエの火事で亡くなっただけですわ。警察も『不慮の失火』と結論づけた過去の話です。" }
            ]
          },
          {
            id: "t2_shiori", charId: "shiori",
            title: "白瀬栞の現場分析（第2章）",
            summary: "ピアノの弦を点検したところ、高音域の予備ピアノ線が1本だけ丸ごと消えていた。さらに配電盤に氷を使った時限ブレーカー細工の痕跡を発見。",
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "shiori", text: "蒼井さん、さっきサロンのグランドピアノと配電盤をチェックしてきました！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "shiori", text: "ピアノの調律用ケースから予備の『ピアノ線』が1本消えていました。しかも停電を起こした配電盤の周辺が、氷が溶けたように濡れていたんです！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "aoi", text: "なるほど……停電も、温室の密室も、すべて計算された罠だ。よし、全員を集めて第2の事件のカラクリを暴こう！" }
            ]
          }
        ]
      },
      showdown: {
        title: "第2章・推理対決",
        bgm: "showdown",
        maxInsight: 3,
        steps: [
          {
            intro: [
              { bg: "salon", weather: 0.45, chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "normal" }], speaker: "reina", text: "温室は内側から移植ゴテで塞がれていましたわ。黒沢さんが自ら毒を飲んだと考えるのが自然ではなくて？" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "normal" }], speaker: "aoi", text: "いいえ、温室の密室も偽装です。犯人は温室の外から移植ゴテを扉に噛ませたんです！" }
            ],
            type: "clue",
            cluePool: ["ev_cup2", "ev_foxglove", "ev_wire", "ev_trowel", "ev_medallion"],
            prompt: "【第二の密室】温室の扉が『外から』細工されたことを証明する決定的な証拠は？",
            answer: "ev_wire",
            wrongReply: [
              { chars: [{ id: "reina", slot: "right", expr: "normal" }], speaker: "reina", text: "それだけでは、どうやって外から扉を塞いだのか説明がつきませんわ。" }
            ],
            rightReply: [
              { cutin: ["CONTRADICTION", "トリック解明！"], effect: "impact", chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "surprised" }], speaker: "aoi", text: "2階回廊の天窓枠に残った『ピアノ線の擦過痕』です！　移植ゴテの柄にも同じ金属繊維が絡まっていました！" },
              { chars: [{ id: "shiori", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "surprised" }], speaker: "shiori", text: "天窓からピアノ線でコテを吊って取っ手に落とし、糸を引き抜いたんですね！　つまり黒沢さんは真犯人に口を封じられかけたんです！" }
            ]
          },
          {
            intro: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "nervous" }], speaker: "aoi", text: "そして最も重要な事実が浮かび上がった。九条厳一郎氏の本当の死因は睡眠薬ではない――黒沢さんと同じ『遅効性の毒』だ！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "nervous" }], speaker: "mikage", text: "ま、待ってくれ！　私が厳一郎さんを殺したと言いたいのか！？　23時20分に書斎へは入れなかったんだぞ！" }
            ],
            type: "clue",
            cluePool: ["ev_cup2", "ev_foxglove", "ev_wire", "ev_trowel", "ev_medallion"],
            prompt: "【毒物の出処】温室の現場から見つかった、御影先生の関与を疑わせる直接的な証拠は？",
            answer: "ev_cup2",
            wrongReply: [
              { chars: [{ id: "mikage", slot: "right", expr: "nervous" }], speaker: "mikage", text: "それは私と直接結びつく証拠じゃないだろう！？" }
            ],
            rightReply: [
              { cutin: ["PRESS", "隠し事は何だ！"], effect: "impact", chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "breakdown" }], speaker: "aoi", text: "温室のテーブルの下から見つかった、あなたの署名入り処方箋の切れ端です！　先生、あなたは10年前の事件についても何か隠していますね！" },
              { chars: [{ id: "mikage", slot: "center", expr: "breakdown" }], speaker: "mikage", text: "……くっ……わかった、全部話す！　だが今夜の殺人だけは本当に私じゃないんだ！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "nervous" }], speaker: "mikage", text: "10年前の旧アトリエ火災……厳一郎氏の弟夫妻が亡くなった夜、私は当主から莫大な資金と引き換えに『検案書』の改ざんを頼まれたんだ……。" },
              { chars: [{ id: "shiori", slot: "left", expr: "surprised" }, { id: "mikage", slot: "right", expr: "nervous" }], speaker: "shiori", text: "検案書の改ざん！？　じゃあ10年前の火事は事故じゃなかったんですか！？" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "nervous" }], speaker: "mikage", text: "ああ……全ての証拠と、厳一郎氏が弟から奪った名画は、この館の『地下美術収蔵庫』に隠されているはずだ！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "aoi", text: "地下収蔵庫……黒沢さんが握っていた真鍮メダルの刻印『書斎の梯子・三段目の背表紙』は、その入口の鍵だったのか！\n栞、急いで2階の書斎へ戻るぞ！" }
            ]
          }
        ]
      }
    },

    /* =======================================================
       第3章：地下収蔵庫と『紅の鐘』の記憶
       ======================================================= */
    {
      id: 3,
      en: "CHAPTER III",
      num: "第3章",
      title: "地下収蔵庫と『紅の鐘』の記憶",
      lead: "書斎の本棚の奥に隠されていた地下美術収蔵庫。10年前の放火の真実と、二つの密室を貫く決定的物証が眠る。",
      bgm: "mystery",
      defaultLocation: "vault",
      introScript: [
        { bg: "study", weather: 0.3, chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "aoi", text: "書斎の梯子の三段目……あった！　この分厚い画集の背表紙に、真鍮メダルの窪みがある。" },
        { bg: "study", weather: 0.3, effect: "impact", speaker: null, text: "――ゴゴゴゴゴ……！！\nメダルを押し込むと重い石の音が響き、本棚の裏から地下へと続く秘密の階段が姿を現した。" },
        { bg: "vault", weather: 0.1, chars: [{ id: "aoi", slot: "left", expr: "surprised" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "shiori", text: "うわぁ……こんな広大な収蔵庫が地下に！？　そして中央のイーゼルに飾られているあの絵は……『紅い鐘』！" },
        { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "aoi", text: "空気の匂いが違う……ついさっき誰かがここを出入りしたばかりだ。全ての謎の答えがここにある。隈なく調べよう！" }
      ],
      requiredClues: ["ev_painting", "ev_bell", "ev_passage", "ev_locket", "ev_glove"],
      requiredTestimonies: ["t3_reina", "t3_mikage", "t3_shiori"],
      exploreLocations: [
        { id: "vault", label: "B1F・地下収蔵庫（探索）" },
        { id: "salon", label: "1F・サロン（最終聴取）" }
      ],
      hotspots: {
        vault: [
          {
            id: "h3_painting", clueId: "ev_painting", label: "名画『紅の鐘』の裏書", x: 46, y: 50,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "aoi", text: "スポットライトを浴びる圧倒的な名画『紅の鐘』。……裏側のキャンバスに何か書かれているな。" },
              { chars: [{ id: "aoi", slot: "left", expr: "surprised" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "shiori", text: "厳一郎氏の名前じゃない……弟の『九条 誠一』さんの署名と、10年前の火災調査書が挟まっています！　厳一郎氏は弟さんからこの絵を奪って放火したんですね……！" },
              { speaker: null, text: "【証拠品：名画『紅の鐘』の裏書と火災記録】を手帳に記録した。" }
            ]
          },
          {
            id: "h3_bell", clueId: "ev_bell", label: "真鍮の鐘と氷タイマー", x: 58, y: 58,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "shiori", text: "絵の隣に置かれた真鍮の鐘……これが今夜二度も館中に響いた鐘の正体ですか！？" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "aoi", text: "歯車の下に氷が溶けた水たまりがある。氷塊で重りを支え、時間差で0時ちょうどと停電の瞬間に自動で鐘が鳴るよう細工していたんだ！　だから犯人はサロンにいたまま鐘を鳴らせた！" },
              { speaker: null, text: "【証拠品：真鍮の鐘と氷タイマー装置】を手帳に記録した。" }
            ]
          },
          {
            id: "h3_passage", clueId: "ev_passage", label: "奥の石階段（隠し通路）", x: 75, y: 50,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "aoi", text: "奥にもう一つ、細い石段が上へ伸びている。これは2F書斎の暖炉裏と1F温室の点検口へ直結する隠し通路だ！" },
              { chars: [{ id: "aoi", slot: "left", expr: "surprised" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "shiori", text: "階段の煤の上に、新しい女性用のヒールの足跡がついています！　これを使えば、黒沢さんが23時18分に外から施錠した『後』でも、書斎へ自由に出入りできたんですね！" },
              { speaker: null, text: "【証拠品：暖炉裏へ繋がる隠し通路】を手帳に記録した。" }
            ]
          },
          {
            id: "h3_locket", clueId: "ev_locket", label: "ランタン机の銀ロケット", x: 27, y: 69,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "shiori", text: "ランタンの下に、端が黒く焦げた銀のロケットが落ちています。中は……幼い女の子とご両親が『紅の鐘』の前で笑っている写真です。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "aoi", text: "……この少女の瞳は、九条玲奈さんだ。10年前の火事の焼け跡から拾い、ずっと肌身離さず持っていたんだな。" },
              { speaker: null, text: "【証拠品：焼け焦げた銀のロケット】を手帳に記録した。" }
            ]
          },
          {
            id: "h3_glove", clueId: "ev_glove", label: "隅に落ちた黒レース手袋", x: 80, y: 80,
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "surprised" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "aoi", text: "木箱の陰に、黒レースの片手袋が丸めて隠されているぞ……！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "surprised" }], speaker: "shiori", text: "指先に『青いジギタリスの花粉』と、2F書斎の『紅い封蝋インク』の両方がついています！！　蒼井さん、これが全ての事件を繋ぐ決定的な証拠です！" },
              { speaker: null, text: "【証拠品：花粉と紅いインクのレース手袋】を手帳に記録した。" }
            ]
          }
        ]
      },
      interrogations: {
        salon: [
          {
            id: "t3_reina", charId: "reina",
            title: "九条玲奈の最終証言",
            summary: "『23:00〜23:30はピアノを弾いていた。23:15の犯行時刻には完璧なアリバイがある』と改めて自信を見せる。",
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "normal" }], speaker: "reina", text: "ずいぶん真剣なお顔ですわね、探偵さん。何か見つかりましたの？" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "normal" }], speaker: "reina", text: "何度でも申し上げますけれど、事件の起きた23時15分、私はこのサロンでピアノを弾いておりました。栞さんも証人ですわ。私に叔父様を殺すことなど不可能です。" }
            ]
          },
          {
            id: "t3_mikage", charId: "mikage",
            title: "御影悠真の最終証言",
            summary: "厳一郎の死亡推定時刻を再検分したところ、実は23:15ではなく『23:35〜23:50頃』に心停止した可能性が高いと証言。",
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "serious" }], speaker: "mikage", text: "蒼井探偵、もう一度厳一郎氏の遺体の体温と死斑を正確に確認した。……信じがたいことだが、死亡時刻は23時15分じゃない。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "serious" }], speaker: "mikage", text: "遅効性ジギタリス毒が効いて絶命したのは、早くとも『23時40分前後』だ！　黒沢さんが23時18分に去った『後』に、誰かが書斎で毒を飲ませたんだ！" }
            ]
          },
          {
            id: "t3_shiori", charId: "shiori",
            title: "白瀬栞の最終整理",
            summary: "23:15の時計トリックが真犯人に偶然のアリバイを与え、23:30以降の空白時間に隠し通路から書斎へ侵入した全貌が繋がった。",
            script: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "shiori", text: "蒼井さん……全部のパズルが、一本の線で繋がりましたね！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "aoi", text: "ああ。黒沢さんの『23時15分の懐中時計』が、結果的に真犯人の完璧なアリバイを生み出していたんだ。\nさあ――硝子館の長い夜を終わらせよう。最後の推理対決だ！" }
            ]
          }
        ]
      },
      showdown: {
        title: "終章・最終推理対決",
        bgm: "showdown",
        maxInsight: 5,
        isFinal: true,
        steps: [
          {
            intro: [
              { bg: "salon", weather: 0.3, chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "aoi", text: "間もなく夜明けです。警察が到着する前に、この硝子館で起きた四つの謎――その全てを解き明かします。" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "normal" }], speaker: "reina", text: "興味深いですわね。でも黒沢さんが23時18分に外から鍵を閉めた後、一体どうやって真犯人が2階の書斎へ入ったとおっしゃるの？" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "normal" }], speaker: "aoi", text: "扉を使う必要はありませんでした。この屋敷に隠された『もう一つの道』を使えばいいんです！" }
            ],
            type: "clue",
            cluePool: ["ev_painting", "ev_bell", "ev_passage", "ev_locket", "ev_glove"],
            prompt: "【最終問題 1/5】外から施錠された2F書斎へ、23時30分以降に真犯人が侵入したルートは？",
            answer: "ev_passage",
            wrongReply: [
              { chars: [{ id: "reina", slot: "right", expr: "normal" }], speaker: "reina", text: "それでは施錠された書斎へ侵入した説明にはなりませんわ、探偵さん。" }
            ],
            rightReply: [
              { cutin: ["TRUTH", "隠し通路だ！"], effect: "impact", chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "surprised" }], speaker: "aoi", text: "地下収蔵庫から2F書斎の暖炉裏へと直結する『隠し通路』です！　階段の煤の上には、真新しい女性用ヒールの足跡が残っていました！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "mikage", slot: "right", expr: "surprised" }], speaker: "mikage", text: "なっ……！　黒沢さんが去った後、眠っていた厳一郎氏に隠し通路から近づいてジギタリス毒を飲ませたというのか！？" }
            ]
          },
          {
            intro: [
              { chars: [{ id: "reina", slot: "right", expr: "serious" }, { id: "aoi", slot: "left", expr: "serious" }], speaker: "reina", text: "……仮に23時30分以降に動けたとしても、0時ちょうどに館中へ響いた『紅い鐘』はどうやって鳴らしたの？　その瞬間、私たちは全員廊下やサロンにいたはずよ！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "serious" }], speaker: "aoi", text: "あなたが鐘のそばにいる必要はなかった。地下に仕掛けられた『ある装置』を見つけたからです！" }
            ],
            type: "clue",
            cluePool: ["ev_painting", "ev_bell", "ev_passage", "ev_locket", "ev_glove"],
            prompt: "【最終問題 2/5】真犯人がサロンにいながら0時と停電時に鐘を鳴らしたトリックの証拠は？",
            answer: "ev_bell",
            wrongReply: [
              { chars: [{ id: "reina", slot: "right", expr: "normal" }], speaker: "reina", text: "それでどうやって遠く離れた鐘を鳴らせるというのかしら？" }
            ],
            rightReply: [
              { cutin: ["BREAK", "時限仕掛けだ！"], effect: "impact", chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "nervous" }], speaker: "aoi", text: "地下収蔵庫の『真鍮の鐘と氷タイマー装置』です！　氷が溶けて重りが落ちる時間差を利用し、0時ちょうどに全員を2階へ集める合図にしたんです！" },
              { chars: [{ id: "shiori", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "nervous" }], speaker: "shiori", text: "そして第1章の23時15分の懐中時計は、あなたにとって最高の隠れ蓑になった……『23時15分ならピアノを弾いていた』という完璧なアリバイができたから！" }
            ]
          },
          {
            intro: [
              { chars: [{ id: "reina", slot: "right", expr: "serious" }, { id: "aoi", slot: "left", expr: "serious" }], speaker: "reina", text: "……見事な想像力ね、蒼井探偵。でも、それらはすべて状況証拠にすぎませんわ。私が書斎と温室の両方に入ったという『直接の物証』を出していただける？" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "serious" }], speaker: "aoi", text: "もちろん用意しています。二つの犯行現場――2F書斎と1F温室の両方の痕跡が刻まれた、逃れようのない物証を！" }
            ],
            type: "clue",
            cluePool: ["ev_painting", "ev_bell", "ev_passage", "ev_locket", "ev_glove"],
            prompt: "【最終問題 3/5】書斎と温室、二つの現場を真犯人に直結させる決定的な物証をつきつけろ！",
            answer: "ev_glove",
            wrongReply: [
              { chars: [{ id: "reina", slot: "right", expr: "normal" }], speaker: "reina", text: "ふふ……それが二つの現場の物証だとは笑わせますわね。" }
            ],
            rightReply: [
              { cutin: ["DECISIVE", "これが決定的物証だ！"], effect: "crimson", chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "surprised" }], speaker: "aoi", text: "地下収蔵庫の隅に隠されていた、この『黒レースの片手袋』です！　指先には温室の青いジギタリスの花粉と、書斎の紅い封蝋インクの両方が付着している！" },
              { chars: [{ id: "shiori", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "nervous" }], speaker: "shiori", text: "レースの編み模様……今あなたが着ているドレスの襟元の黒レースと、全く同じデザインです！" }
            ]
          },
          {
            intro: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "shiori", slot: "right", expr: "serious" }], speaker: "aoi", text: "全ての謎は解けた。10年前の復讐のため、三つの鐘と密室を操った真犯人の名を呼ぼう！" }
            ],
            type: "suspect",
            suspectPool: ["reina", "kurosawa", "mikage"],
            prompt: "【最終問題 4/5】『雨夜の硝子館』連続事件――真犯人を指名せよ！",
            answer: "reina",
            wrongReply: [
              { chars: [{ id: "shiori", slot: "right", expr: "nervous" }], speaker: "shiori", text: "蒼井さん、落ち着いてください！　黒レースの手袋とヒールの足跡に一致する人物はただ一人です！" }
            ],
            rightReply: [
              { cutin: ["ACCUSATION", "真犯人はあなただ！"], effect: "impact", chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "breakdown" }], speaker: "aoi", text: "真犯人はあなたです――九条 玲奈さん！！" },
              { chars: [{ id: "reina", slot: "center", expr: "breakdown" }], speaker: "reina", text: "……っ……くす、ふふふ……お見事ね、蒼井探偵。完敗だわ……。" }
            ]
          },
          {
            intro: [
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "serious" }], speaker: "aoi", text: "最後にもう一つだけ言わせてください。あなたが10年間胸に秘め、命を懸けてまで暴きたかった『本当の動機』――それはこれですね。" }
            ],
            type: "clue",
            cluePool: ["ev_painting", "ev_bell", "ev_passage", "ev_locket", "ev_glove"],
            prompt: "【最終問題 5/5】玲奈が10年越しの復讐に踏み切った『真の動機』を証明する証拠を示せ！",
            answer: "ev_painting",
            wrongReply: [
              { chars: [{ id: "reina", slot: "right", expr: "serious" }], speaker: "reina", text: "……いいえ、探偵さん。あなたが本当に見るべきだったのは、10年前の真実そのものよ。" }
            ],
            rightReply: [
              { cutin: ["FINALE", "10年前の真実！"], effect: "crimson", chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "breakdown" }], speaker: "aoi", text: "地下に眠っていた名画『紅の鐘』の裏書と火災記録です！　10年前、厳一郎氏はあなたの父・誠一氏の傑作を奪うためにアトリエへ火を放ち、黒沢さんと御影先生がそれを隠蔽した……！" },
              { chars: [{ id: "mikage", slot: "left", expr: "breakdown" }, { id: "reina", slot: "right", expr: "breakdown" }], speaker: "reina", text: "……そうよ！！　父は命を削って『紅の鐘』を描き上げた。それを奪った叔父も、証拠を隠した黒沢も、検案書を偽造した御影も――全員、10年間ずっと何食わぬ顔で生きてきたの！！" },
              { chars: [{ id: "aoi", slot: "left", expr: "serious" }, { id: "reina", slot: "right", expr: "breakdown" }], speaker: "reina", text: "だから紅い鐘を鳴らしたのよ……父の絵の題名と同じ鐘を鳴らして、罪を裁くために！　……それなのに、どうしてあなたは私を止めたの……？" },
              { chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "reina", slot: "right", expr: "nervous" }], speaker: "aoi", text: "……あなたの痛みは、誰にも否定できない。だが復讐で命を奪えば、お父様が命を懸けて描いた『紅の鐘』まで血で汚れてしまう。" },
              { chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "shiori", text: "玲奈さん……裏書の証拠は私たちが確実に警察と世間へ届けます。お父様の絵の名誉は、きっと取り戻されますから……！" },
              { bg: "salon", tint: "dawn", weather: 0.05, chars: [{ id: "reina", slot: "center", expr: "normal" }], speaker: "reina", text: "…………ありがとう、探偵さん。……雨が、止んだわね。" }
            ]
          }
        ]
      }
    }
  ];

  const TRUE_EPILOGUE = [
    { bg: "manor", tint: "dawn", weather: 0.0, chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "shiori", text: "嵐が嘘みたいに晴れましたね、蒼井さん。パトカーのサイレンが山道を登ってきます。" },
    { bg: "manor", tint: "dawn", weather: 0.0, chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "aoi", text: "ああ。黒沢さんも一命を取り留めたし、10年前の放火の真相も、九条誠一氏の名画『紅の鐘』の本当の作者も、これでようやく日の目を見る。" },
    { bg: "manor", tint: "dawn", weather: 0.0, chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "shiori", text: "……なんだか少し切ない事件でしたね。でも、蒼井さんが最後まで諦めずに真実を繋いでくれてよかったです！" },
    { bg: "manor", tint: "dawn", weather: 0.0, chars: [{ id: "aoi", slot: "left", expr: "normal" }, { id: "shiori", slot: "right", expr: "normal" }], speaker: "aoi", text: "お前の手帳のおかげだ、栞。さあ、事務所へ帰って熱いコーヒーでも淹れようか。" }
  ];

  return { CHARACTERS, LOCATIONS, CLUES, TIMELINE, CHAPTERS, TRUE_EPILOGUE };
})();
