// 一般レッスンの申込フォーム（lesson-apply.html）の設定
//
// .json ではなく .js なのは、file:// でローカルプレビューしたときに fetch が CORS で
// 阻まれるためです（athletes.js と同じ理由）。
//
// 新しい回を受け付けるときは、lessons に1件足します。1回＝「日付×コーチ」です。
// id は、2026年12月の2回だけ開催日の8桁（YYYYMMDD）、2027年1月からは「YYYYMMDD-コーチ」
// （例：20270110-watanabe）にします。同じ日に2人のコーチの回があっても見分けられるようにするため。
// id は、一般レッスンのページのカードのアンカー（#lesson-<id>）と、申込フォームの
// ?lesson=<id> にそろえます。
// ★ 回を足したり変えたりしたら、Apps Script（tools/gas/lesson-apply/Code.gs の LESSONS）も
//   同じ内容にそろえて、デプロイし直します。そろっていない回は、送信しても受け付けられません。
// deadline の日（JST）の 23:59 まで受け付けます。過ぎた回は選べなくなります。
//
// ★ 申込の受け取り先（Apps Script のURL）は data/api-config.js の lessonApplyApi です。
//   通知先のメールアドレスなどはここにもコードにも書かず、Apps Script のスクリプト
//   プロパティにだけ置きます（このリポジトリは公開されているため）。

window.MIC_LESSON_APPLY = {
  // 申込シートで回の組をまとめる名前。シーズン中はこのままでよい
  series: 'snow-2026-27',
  title: '雪上レッスンのお申し込み',
  place: '白馬八方尾根スキー場',
  // 締切の前に受付を終えた回の id（フォームには「受付終了」と出る）。Code.gs の CLOSED_IDS と同じにする
  closedIds: ['20270110-watanabe', '20270117-tanaka'],

  // date      開催日。同じ日の回どうしで、1人が時間の重なる枠を両方選べないようにするのに使う
  // label     フォームに出す日付
  // coach     その回のコーチ
  // slots     選べる枠（下の slotDefs の value）。半日ありは ['am','pm','day']、1日のみは ['day']
  // capacity  定員。capacityLabel はフォームに出す書き方（自動では締めない。2026-11 の決定）
  // capacityNote  定員の補足（任意）。コーチで絞った概要の「定員」に、かっこ書きで出す
  // ── 回ごとのコーチ名を出さない回（2026-12 冬休みの体験会・強化練習会）だけで使う項目 ──
  // group     回のまとまり。フォームの見出しと、カードから来たときの絞り込みに使う（無いときは coach）
  // fees      その回だけの料金（無いときは slotDefs の fee）
  // slotTimes その回だけの、枠の下に出す小さな文（無いときは slotDefs の time）
  // trial     体験会の回。選ぶと「対象の確認」に体験会の条件の欄が出て、確認しないと送れない
  // kyoka     MIC強化練習会の回。選ぶと「対象の確認」に強化練習会の条件の欄が出て、確認しないと送れない
  lessons: [
    { id: '20261226', date: '2026-12-26', label: '12/26（土）', coach: '新保 龍登', slots: ['am', 'pm', 'day'],
      capacityLabel: '午前・午後それぞれ5名程度', deadline: '2026-12-23', deadlineLabel: '12月23日（水）' },
    { id: '20261227', date: '2026-12-27', label: '12/27（日）', coach: '新保 龍登', slots: ['am', 'pm', 'day'],
      capacityLabel: '午前・午後それぞれ5名程度', deadline: '2026-12-24', deadlineLabel: '12月24日（木）' },
    // 冬休み モーグル体験会（2026-11-26 城さん決定）。小中高生・公認登録者は不可・選手育成コースの練習に混ざる。
    // 強化練習会と同じく、フォームの概要に「コーチ」の行を出さない（2026-12-07 城さん決定）。
    // 時間は申し込みのあとに知らせる。各枠5名・1名でも開催。締切は各日の3日前。料金は fees と下の bundles
    { id: '20261228-trial', date: '2026-12-28', label: '12/28（月）', coach: '', group: 'trial', slots: ['am', 'pm', 'day'], trial: true,
      fees: { am: 3300, pm: 3300, day: 5500 }, slotTimes: { am: '約2時間', pm: '約2時間', day: '午前と午後' },
      capacityLabel: '午前・午後それぞれ5名', capacityNote: '1名から開催',
      deadline: '2026-12-25', deadlineLabel: '12月25日（金）' },
    { id: '20261229-trial', date: '2026-12-29', label: '12/29（火）', coach: '', group: 'trial', slots: ['am', 'pm', 'day'], trial: true,
      fees: { am: 3300, pm: 3300, day: 5500 }, slotTimes: { am: '約2時間', pm: '約2時間', day: '午前と午後' },
      capacityLabel: '午前・午後それぞれ5名', capacityNote: '1名から開催',
      deadline: '2026-12-26', deadlineLabel: '12月26日（土）' },
    { id: '20261230-trial', date: '2026-12-30', label: '12/30（水）', coach: '', group: 'trial', slots: ['am', 'pm', 'day'], trial: true,
      fees: { am: 3300, pm: 3300, day: 5500 }, slotTimes: { am: '約2時間', pm: '約2時間', day: '午前と午後' },
      capacityLabel: '午前・午後それぞれ5名', capacityNote: '1名から開催',
      deadline: '2026-12-27', deadlineLabel: '12月27日（日）' },
    // MIC強化練習会（2026-12-06 城さん決定）。大会を目指す小学生〜大人・選手育成コースの練習に参加する。
    // コーチはいるが、1人ずつの担当という形ではないので、フォームの概要に「コーチ」の行を出さない（2026-12-07 城さん決定）。
    // 時間と料金は一般レッスンと同じ。定員なし・最少催行人数なし。締切は3日とも 12/30
    { id: '20270103-kyoka', date: '2027-01-03', label: '1/3（日）', coach: '', group: 'kyoka', slots: ['am', 'pm', 'day'], kyoka: true,
      capacityLabel: 'なし', deadline: '2026-12-30', deadlineLabel: '12月30日（水）' },
    { id: '20270104-kyoka', date: '2027-01-04', label: '1/4（月）', coach: '', group: 'kyoka', slots: ['am', 'pm', 'day'], kyoka: true,
      capacityLabel: 'なし', deadline: '2026-12-30', deadlineLabel: '12月30日（水）' },
    { id: '20270105-kyoka', date: '2027-01-05', label: '1/5（火）', coach: '', group: 'kyoka', slots: ['am', 'pm', 'day'], kyoka: true,
      capacityLabel: 'なし', deadline: '2026-12-30', deadlineLabel: '12月30日（水）' },
    { id: '20270107-watanabe', date: '2027-01-07', label: '1/7（木）', coach: '渡辺 大晴', slots: ['day'],
      capacityLabel: '6名', capacityNote: '2名以上で開催', deadline: '2027-01-04', deadlineLabel: '1月4日（月）' },
    { id: '20270108-watanabe', date: '2027-01-08', label: '1/8（金）', coach: '渡辺 大晴', slots: ['day'],
      capacityLabel: '6名', capacityNote: '2名以上で開催', deadline: '2027-01-04', deadlineLabel: '1月4日（月）' },
    { id: '20270109-watanabe', date: '2027-01-09', label: '1/9（土）', coach: '渡辺 大晴', slots: ['day'],
      capacityLabel: '6名', capacityNote: '2名以上で開催', deadline: '2027-01-04', deadlineLabel: '1月4日（月）' },
    { id: '20270110-watanabe', date: '2027-01-10', label: '1/10（日）', coach: '渡辺 大晴', slots: ['day'],
      capacityLabel: '6名', capacityNote: '2名以上で開催', deadline: '2027-01-04', deadlineLabel: '1月4日（月）' },
    { id: '20270111-watanabe', date: '2027-01-11', label: '1/11（月・祝）', coach: '渡辺 大晴', slots: ['day'],
      capacityLabel: '6名', capacityNote: '2名以上で開催', deadline: '2027-01-04', deadlineLabel: '1月4日（月）' },
    { id: '20270116-tanaka', date: '2027-01-16', label: '1/16（土）', coach: '田中 花', slots: ['am', 'pm', 'day'],
      capacityLabel: '午前・午後それぞれ5名程度', deadline: '2027-01-13', deadlineLabel: '1月13日（水）' },
    { id: '20270117-tanaka', date: '2027-01-17', label: '1/17（日）', coach: '田中 花', slots: ['am', 'pm', 'day'],
      capacityLabel: '午前・午後それぞれ5名程度', deadline: '2027-01-14', deadlineLabel: '1月14日（木）' }
  ],

  // 回のまとまり（group）ごとの見出しと概要。group の無い回は「◯◯コーチのレッスン」
  // timeNote は時間の下の小さな文（任意。無いときは出さない）
  // coach は概要の「コーチ」の行に出す文（任意。無いときは行ごと出さない）
  groups: {
    trial: {
      heading: '冬休み モーグル体験会（小中高生）',
      title: '冬休み モーグル体験会のお申し込み',
      back: { href: 'program-athlete.html#trial', label: '← 選手育成コースのページに戻る' },
      time: '半日は約2時間です。時間は、お申し込みのあとにご案内します。',
      fee: '半日 3,300円／1日 5,500円／2日 10,000円／3日通し 15,000円（税込）',
      feeNote: '1日を2日選ぶと10,000円、3日選ぶと15,000円になります。当日、集合場所で現金でお支払いください。リフト券は別に必要です。公式LINEの割引クーポンは使えません。',
      more: 'コーチの一般レッスンも申し込む'
    },
    kyoka: {
      heading: 'MIC強化練習会（大会を目指す小学生〜大人）',
      title: 'MIC強化練習会のお申し込み',
      back: { href: 'event-kyoka-202701.html', label: '← MIC強化練習会のページに戻る' },
      time: '午前 10:00–12:00／午後 13:00–15:00',
      timeNote: '半日は午前か午後のどちらか、1日は両方です。1日だけの参加もできます。',
      fee: '半日（2時間）5,500円／1日（4時間）11,000円（税込）',
      feeNote: '当日、集合場所で現金でお支払いください。リフト券は別に必要です。公式LINEの1,000円割引クーポンが使えます（1回のお申し込みにつき1回。当日、クーポンの画面をお見せください）。下の合計は、割引前の金額です。',
      more: '一般レッスンも申し込む'
    }
  },

  // まとめ料金。group の回で「1日」を選んだ日の数が n 日のとき、その n 日分を total にする
  // （半日はまとめ料金に入れず、いつも fees のまま）。Apps Script の BUNDLES と同じにする
  bundles: {
    trial: { 2: 10000, 3: 15000 }
  },

  // 枠の決まり。value は申込シートに入る値。parts は時間の重なりを見るためのもの（1日＝午前＋午後）
  slotDefs: [
    { value: 'am',  label: '午前', time: '10:00–12:00', fee: 5500,  parts: ['am'] },
    { value: 'pm',  label: '午後', time: '13:00–15:00', fee: 5500,  parts: ['pm'] },
    { value: 'day', label: '1日',  time: '午前と午後',   fee: 11000, parts: ['am', 'pm'] }
  ],

  // 動画は任意。1人1本まで
  video: { maxBytes: 250 * 1024 * 1024, note: '60秒くらいまで・250MBまで' }
};
