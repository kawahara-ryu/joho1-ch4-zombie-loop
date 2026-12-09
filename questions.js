// ============================================
// ループ・オブ・ザ・デッド — 問題データ
// ============================================
// type: "output" = 出力予想, "fill" = 穴埋め, "trace" = トレース, "sort" = 並び替え
// ※ 先生が編集しやすいよう、問題ごとにオブジェクトで管理しています。
// ============================================

const QUESTIONS = {

  // ============================
  // 🟢 初級（8問）
  // ============================
  beginner: [
    {
      type: "output",
      title: "🟢 基本のfor文",
      code: `i を 1 から 5 まで 1 ずつ増やしながら繰り返す：\n｜ 表示する(i)`,
      question: "このプログラムを実行したとき、表示される値をすべて答えよ。",
      choices: ["1 2 3 4 5", "0 1 2 3 4", "1 2 3 4", "2 3 4 5"],
      answer: 0,
      hint: "💡 i は 1 から始まって 5 になるまで、1ずつ増えて毎回表示されるよ！終了値の 5 も含まれるよ。",
      explanation: "「1 から 5 まで」なので、i は 1, 2, 3, 4, 5 と変化します。終了値の5も含まれるのがポイントです。",
      traceSteps: [
        { line: 0, vars: { i: 1 } },
        { line: 1, vars: { i: 1 } },
        { line: 0, vars: { i: 2 } },
        { line: 1, vars: { i: 2 } },
        { line: 0, vars: { i: 3 } },
        { line: 1, vars: { i: 3 } },
        { line: 0, vars: { i: 4 } },
        { line: 1, vars: { i: 4 } },
        { line: 0, vars: { i: 5 } },
        { line: 1, vars: { i: 5 } }
      ]
    },
    {
      type: "output",
      title: "🟢 for文の増分",
      code: `i を 0 から 10 まで 2 ずつ増やしながら繰り返す：\n｜ 表示する(i)`,
      question: "このプログラムを実行したとき、表示される値をすべて答えよ。",
      choices: ["0 2 4 6 8 10", "2 4 6 8 10", "0 2 4 6 8", "1 3 5 7 9"],
      answer: 0,
      hint: "💡 0 から始まって、2 ずつ増えるよ（0, 0+2=2, 2+2=4...）。10 まで増えるから最後は10だよ！",
      explanation: "i は 0 から始まり、2 ずつ増えて 10 まで繰り返します。0, 2, 4, 6, 8, 10 が表示されます。",
      traceSteps: [
        { line: 0, vars: { i: 0 } },
        { line: 1, vars: { i: 0 } },
        { line: 0, vars: { i: 2 } },
        { line: 1, vars: { i: 2 } },
        { line: 0, vars: { i: 4 } },
        { line: 1, vars: { i: 4 } },
        { line: 0, vars: { i: 6 } },
        { line: 1, vars: { i: 6 } },
        { line: 0, vars: { i: 8 } },
        { line: 1, vars: { i: 8 } },
        { line: 0, vars: { i: 10 } },
        { line: 1, vars: { i: 10 } }
      ]
    },
    {
      type: "output",
      title: "🟢 while文の基本",
      code: `i = 1\ni < 4 の間繰り返す：\n｜ 表示する(i)\n｜ i = i + 1`,
      question: "このプログラムを実行したとき、表示される値をすべて答えよ。",
      choices: ["1 2 3", "1 2 3 4", "0 1 2 3", "1 2"],
      answer: 0,
      hint: "💡 条件は「i < 4」（4より小さい間）だよ。i が 4 になったら繰り返しが終わるよ！",
      explanation: "i = 1 から始まり、i < 4（4未満）の間繰り返します。i が 1, 2, 3 のとき表示し、i が 4 になると条件を満たさず終了します。",
      traceSteps: [
        { line: 0, vars: { i: 1 } },
        { line: 1, vars: { i: 1 } },
        { line: 2, vars: { i: 1 } },
        { line: 3, vars: { i: 2 } },
        { line: 1, vars: { i: 2 } },
        { line: 2, vars: { i: 2 } },
        { line: 3, vars: { i: 3 } },
        { line: 1, vars: { i: 3 } },
        { line: 2, vars: { i: 3 } },
        { line: 3, vars: { i: 4 } },
        { line: 1, vars: { i: 4 } }
      ]
    },
    {
      type: "fill",
      title: "🟢 穴埋め：繰り返し回数",
      code: `i を 1 から 【？】 まで 1 ずつ増やしながら繰り返す：\n｜ 表示する(i * 2)`,
      question: "「2 4 6 8 10」と表示させたい。【？】に入る値は？",
      choices: ["5", "10", "4", "6"],
      answer: 0,
      hint: "💡 表示したいのは i * 2 だよ。一番最後の「10」を表示するには、i が何のときかな？ (i * 2 = 10)",
      explanation: "i が 1〜5 のとき、i * 2 は 2, 4, 6, 8, 10 になります。よって【？】は 5 です。",
      traceSteps: [
        { line: 0, vars: { i: 1 } },
        { line: 1, vars: { i: 1, 'i*2': 2 } },
        { line: 0, vars: { i: 2 } },
        { line: 1, vars: { i: 2, 'i*2': 4 } },
        { line: 0, vars: { i: 3 } },
        { line: 1, vars: { i: 3, 'i*2': 6 } },
        { line: 0, vars: { i: 4 } },
        { line: 1, vars: { i: 4, 'i*2': 8 } },
        { line: 0, vars: { i: 5 } },
        { line: 1, vars: { i: 5, 'i*2': 10 } }
      ]
    },
    {
      type: "output",
      title: "🟢 累積和",
      code: `sum = 0\ni を 1 から 3 まで 1 ずつ増やしながら繰り返す：\n｜ sum = sum + i\n表示する(sum)`,
      question: "このプログラムの最終的な出力は？",
      choices: ["6", "3", "10", "1"],
      answer: 0,
      hint: "💡 sum に i (1, 2, 3) を順番に足していくよ。 0 + 1 + 2 + 3 の計算結果を考えよう！",
      explanation: "sum = 0 + 1 + 2 + 3 = 6 です。1〜3の合計を求めるプログラムです。",
      traceSteps: [
        { line: 0, vars: { sum: 0 } },
        { line: 1, vars: { sum: 0, i: 1 } },
        { line: 2, vars: { sum: 1, i: 1 } },
        { line: 1, vars: { sum: 1, i: 2 } },
        { line: 2, vars: { sum: 3, i: 2 } },
        { line: 1, vars: { sum: 3, i: 3 } },
        { line: 2, vars: { sum: 6, i: 3 } },
        { line: 3, vars: { sum: 6 } }
      ]
    },
    {
      type: "trace",
      title: "🟢 変数の追跡",
      code: `x = 10\ni を 1 から 3 まで 1 ずつ増やしながら繰り返す：\n｜ x = x - 2`,
      question: "繰り返しがすべて終了した後の x の値は？",
      choices: ["4", "6", "8", "2"],
      answer: 0,
      hint: "💡 ループは 3 回（i=1, 2, 3）実行されるよ。毎回 x から 2 が引かれるから 10 - 2 - 2 - 2 だね！",
      explanation: "x は 10 → 8 → 6 → 4 と変化します。3回のループで 2 ずつ減るので、10 - 2×3 = 4 です。",
      traceSteps: [
        { line: 0, vars: { x: 10 } },
        { line: 1, vars: { x: 10, i: 1 } },
        { line: 2, vars: { x: 8, i: 1 } },
        { line: 1, vars: { x: 8, i: 2 } },
        { line: 2, vars: { x: 6, i: 2 } },
        { line: 1, vars: { x: 6, i: 3 } },
        { line: 2, vars: { x: 4, i: 3 } }
      ]
    },
    {
      type: "output",
      title: "🟢 偶数判定",
      code: `i を 1 から 6 まで 1 ずつ増やしながら繰り返す：\n｜ もし i % 2 == 0 ならば：\n｜ ｜ 表示する(i)`,
      question: "このプログラムで表示される値は？",
      choices: ["2 4 6", "1 3 5", "1 2 3 4 5 6", "2 4"],
      answer: 0,
      hint: "💡 「i % 2 == 0」は「i を 2 で割った余りが 0」、つまり偶数（2の倍数）のときだけ表示するよ！",
      explanation: "i % 2 == 0 は「i を 2 で割った余りが 0」＝偶数の条件です。1〜6のうち偶数は 2, 4, 6 です。",
      traceSteps: [
        { line: 0, vars: { i: 1 } },
        { line: 1, vars: { i: 1, 'i%2': 1 } },
        { line: 0, vars: { i: 2 } },
        { line: 1, vars: { i: 2, 'i%2': 0 } },
        { line: 2, vars: { i: 2 } },
        { line: 0, vars: { i: 3 } },
        { line: 1, vars: { i: 3, 'i%2': 1 } },
        { line: 0, vars: { i: 4 } },
        { line: 1, vars: { i: 4, 'i%2': 0 } },
        { line: 2, vars: { i: 4 } },
        { line: 0, vars: { i: 5 } },
        { line: 1, vars: { i: 5, 'i%2': 1 } },
        { line: 0, vars: { i: 6 } },
        { line: 1, vars: { i: 6, 'i%2': 0 } },
        { line: 2, vars: { i: 6 } }
      ]
    },
    {
      type: "fill",
      title: "🟢 穴埋め：while文",
      code: `count = 0\ncount < 【？】 の間繰り返す：\n｜ 表示する("ゾンビ！")\n｜ count = count + 1`,
      question: "「ゾンビ！」を3回表示させたい。【？】に入る値は？",
      choices: ["3", "2", "4", "1"],
      answer: 0,
      hint: "💡 count は最初 0 だよ。0, 1, 2 の 3回ループを通って、count がいくらになったら条件を満たさなくなるかな？",
      explanation: "count は 0, 1, 2 のとき条件 count < 3 を満たすので、3回繰り返します。",
      traceSteps: [
        { line: 0, vars: { count: 0 } },
        { line: 1, vars: { count: 0 } },
        { line: 2, vars: { count: 0 } },
        { line: 3, vars: { count: 1 } },
        { line: 1, vars: { count: 1 } },
        { line: 2, vars: { count: 1 } },
        { line: 3, vars: { count: 2 } },
        { line: 1, vars: { count: 2 } },
        { line: 2, vars: { count: 2 } },
        { line: 3, vars: { count: 3 } },
        { line: 1, vars: { count: 3 } }
      ]
    }
  ],

  // ============================
  // 🟡 中級（10問）
  // ============================
  intermediate: [
    {
      type: "output",
      title: "🟡 カウントダウン",
      code: `i を 5 から 1 まで 1 ずつ減らしながら繰り返す：\n｜ 表示する(i)\n表示する("発射！")`,
      question: "このプログラムの出力結果は？",
      choices: ["5 4 3 2 1 発射！", "1 2 3 4 5 発射！", "5 4 3 2 1", "4 3 2 1 発射！"],
      answer: 0,
      hint: "💡 5 から 1 まで減っていくよ（5, 4, 3, 2, 1）。ループが終わった後で「発射！」が表示されるよ！",
      explanation: "「5 から 1 まで 1 ずつ減らし」なので 5, 4, 3, 2, 1 と表示され、ループ後に「発射！」が表示されます。",
      traceSteps: [
        { line: 0, vars: { i: 5 } },
        { line: 1, vars: { i: 5 } },
        { line: 0, vars: { i: 4 } },
        { line: 1, vars: { i: 4 } },
        { line: 0, vars: { i: 3 } },
        { line: 1, vars: { i: 3 } },
        { line: 0, vars: { i: 2 } },
        { line: 1, vars: { i: 2 } },
        { line: 0, vars: { i: 1 } },
        { line: 1, vars: { i: 1 } },
        { line: 2, vars: { i: 1 } }
      ]
    },
    {
      type: "trace",
      title: "🟡 掛け算の追跡",
      code: `result = 1\ni を 1 から 4 まで 1 ずつ増やしながら繰り返す：\n｜ result = result * i`,
      question: "繰り返しがすべて終了した後の result の値は？（これは4の階乗です）",
      choices: ["24", "10", "16", "4"],
      answer: 0,
      hint: "💡 result に i (1, 2, 3, 4) を掛け算していくよ！ 1 × 1 × 2 × 3 × 4 の結果を計算してみよう。",
      explanation: "result = 1×1×2×3×4 = 24 です。これは4の階乗（4!）を求めるプログラムです。",
      traceSteps: [
        { line: 0, vars: { result: 1 } },
        { line: 1, vars: { result: 1, i: 1 } },
        { line: 2, vars: { result: 1, i: 1 } },
        { line: 1, vars: { result: 1, i: 2 } },
        { line: 2, vars: { result: 2, i: 2 } },
        { line: 1, vars: { result: 2, i: 3 } },
        { line: 2, vars: { result: 6, i: 3 } },
        { line: 1, vars: { result: 6, i: 4 } },
        { line: 2, vars: { result: 24, i: 4 } }
      ]
    },
    {
      type: "fill",
      title: "🟡 穴埋め：break文",
      code: `i を 1 から 100 まで 1 ずつ増やしながら繰り返す：\n｜ 表示する(i)\n｜ もし i == 【？】 ならば：\n｜ ｜ 繰り返しを抜ける`,
      question: "「1 2 3 4 5」と表示して停止させたい。【？】に入る値は？",
      choices: ["5", "4", "6", "3"],
      answer: 0,
      hint: "💡 表示した直後に「繰り返しを抜ける」を実行するよ。5 を表示した後に抜けたいなら、i は何かな？",
      explanation: "i が 5 のとき表示した後、条件 i == 5 が成立して「繰り返しを抜ける」が実行されます。",
      traceSteps: [
        { line: 0, vars: { i: 1 } },
        { line: 1, vars: { i: 1 } },
        { line: 2, vars: { i: 1 } },
        { line: 0, vars: { i: 2 } },
        { line: 1, vars: { i: 2 } },
        { line: 2, vars: { i: 2 } },
        { line: 0, vars: { i: 3 } },
        { line: 1, vars: { i: 3 } },
        { line: 2, vars: { i: 3 } },
        { line: 0, vars: { i: 4 } },
        { line: 1, vars: { i: 4 } },
        { line: 2, vars: { i: 4 } },
        { line: 0, vars: { i: 5 } },
        { line: 1, vars: { i: 5 } },
        { line: 2, vars: { i: 5 } },
        { line: 3, vars: { i: 5 } }
      ]
    },
    {
      type: "output",
      title: "🟡 条件付きカウント",
      code: `count = 0\ni を 1 から 10 まで 1 ずつ増やしながら繰り返す：\n｜ もし i % 3 == 0 ならば：\n｜ ｜ count = count + 1\n表示する(count)`,
      question: "最終的に表示される count の値は？",
      choices: ["3", "4", "2", "10"],
      answer: 0,
      hint: "💡 1〜10 の中で「3 の倍数」（i % 3 == 0）がいくつあるかをカウントしているよ。3, 6, 9 の3つだね！",
      explanation: "1〜10 のうち 3 の倍数は 3, 6, 9 の3つです。よって count = 3 が表示されます。",
      traceSteps: [
        { line: 0, vars: { count: 0 } },
        { line: 1, vars: { count: 0, i: 1 } },
        { line: 2, vars: { count: 0, i: 1 } },
        { line: 1, vars: { count: 0, i: 2 } },
        { line: 2, vars: { count: 0, i: 2 } },
        { line: 1, vars: { count: 0, i: 3 } },
        { line: 2, vars: { count: 0, i: 3 } },
        { line: 3, vars: { count: 1, i: 3 } },
        { line: 1, vars: { count: 1, i: 4 } },
        { line: 2, vars: { count: 1, i: 4 } },
        { line: 1, vars: { count: 1, i: 5 } },
        { line: 2, vars: { count: 1, i: 5 } },
        { line: 1, vars: { count: 1, i: 6 } },
        { line: 2, vars: { count: 1, i: 6 } },
        { line: 3, vars: { count: 2, i: 6 } },
        { line: 1, vars: { count: 2, i: 9 } },
        { line: 3, vars: { count: 3, i: 9 } },
        { line: 4, vars: { count: 3 } }
      ]
    },
    {
      type: "trace",
      title: "🟡 while文のトレース",
      code: `n = 1\nsum = 0\nsum < 10 の間繰り返す：\n｜ sum = sum + n\n｜ n = n + 1`,
      question: "繰り返しが終了した直後の n の値は？",
      choices: ["5", "4", "6", "10"],
      answer: 0,
      hint: "💡 sum に n を足してから n を 1 増やしているよ。 sum が 10 以上になった瞬間にループが終わるよ！",
      explanation: "sum: 0→1→3→6→10。n: 1→2→3→4→5。sum=10≧10 でループ終了。この時 n=5 です。",
      traceSteps: [
        { line: 0, vars: { n: 1 } },
        { line: 1, vars: { n: 1, sum: 0 } },
        { line: 2, vars: { n: 1, sum: 0 } },
        { line: 3, vars: { n: 1, sum: 1 } },
        { line: 4, vars: { n: 2, sum: 1 } },
        { line: 2, vars: { n: 2, sum: 1 } },
        { line: 3, vars: { n: 2, sum: 3 } },
        { line: 4, vars: { n: 3, sum: 3 } },
        { line: 2, vars: { n: 3, sum: 3 } },
        { line: 3, vars: { n: 3, sum: 6 } },
        { line: 4, vars: { n: 4, sum: 6 } },
        { line: 2, vars: { n: 4, sum: 6 } },
        { line: 3, vars: { n: 4, sum: 10 } },
        { line: 4, vars: { n: 5, sum: 10 } },
        { line: 2, vars: { n: 5, sum: 10 } }
      ]
    },
    {
      type: "sort",
      title: "🟡 コード並び替え：1〜Nの合計",
      code: null,
      question: "1 から N までの合計を求めるプログラムを正しい順番に並び替えよ。",
      sortLines: [
        "N = 5",
        "sum = 0",
        "i を 1 から N まで 1 ずつ増やしながら繰り返す：",
        "｜ sum = sum + i",
        "表示する(sum)"
      ],
      correctOrder: [
        [0, 1, 2, 3, 4],
        [1, 0, 2, 3, 4]
      ],
      hint: "💡 最初の準備（Nとsumの初期化）→ ループで合計を計算 → 最後に表示する順序だよ！",
      explanation: "まず N を決め、sum を 0 で初期化し、ループで i を足していき、最後に結果を表示します。",
      traceSteps: [
        { line: 0, vars: { N: 5 } },
        { line: 1, vars: { N: 5, sum: 0 } },
        { line: 2, vars: { N: 5, sum: 0, i: 1 } },
        { line: 3, vars: { N: 5, sum: 1, i: 1 } },
        { line: 4, vars: { N: 5, sum: 15 } }
      ]
    },
    {
      type: "output",
      title: "🟡 二重条件",
      code: `i を 1 から 10 まで 1 ずつ増やしながら繰り返す：\n｜ もし i % 2 == 0 かつ i % 3 == 0 ならば：\n｜ ｜ 表示する(i)`,
      question: "このプログラムで表示される値は？",
      choices: ["6", "2 3 4 6 8 9 10", "2 4 6 8 10", "3 6 9"],
      answer: 0,
      hint: "💡 「かつ」は両方の条件を満たす必要があるよ。「2の倍数」かつ「3の倍数」＝「6の倍数」だね！",
      explanation: "「2の倍数 かつ 3の倍数」= 6の倍数です。1〜10 で 6の倍数は 6 だけです。",
      traceSteps: [
        { line: 0, vars: { i: 1 } },
        { line: 1, vars: { i: 1 } },
        { line: 0, vars: { i: 2 } },
        { line: 1, vars: { i: 2 } },
        { line: 0, vars: { i: 6 } },
        { line: 1, vars: { i: 6 } },
        { line: 2, vars: { i: 6 } }
      ]
    },
    {
      type: "fill",
      title: "🟡 穴埋め：偶数の合計",
      code: `sum = 0\ni を 2 から 10 まで 【？】 ずつ増やしながら繰り返す：\n｜ sum = sum + i\n表示する(sum)`,
      question: "2 から 10 までの偶数の合計（2+4+6+8+10=30）を求めたい。【？】に入る値は？",
      choices: ["2", "1", "3", "4"],
      answer: 0,
      hint: "💡 i を 2, 4, 6, 8, 10 と変化させるには、何ずつ増やせばいいかな？",
      explanation: "2 から始めて 2 ずつ増やせば 2, 4, 6, 8, 10 と偶数だけ取得できます。",
      traceSteps: [
        { line: 0, vars: { sum: 0 } },
        { line: 1, vars: { sum: 0, i: 2 } },
        { line: 2, vars: { sum: 2, i: 2 } },
        { line: 1, vars: { sum: 2, i: 4 } },
        { line: 2, vars: { sum: 6, i: 4 } },
        { line: 1, vars: { sum: 6, i: 6 } },
        { line: 2, vars: { sum: 12, i: 6 } },
        { line: 3, vars: { sum: 30 } }
      ]
    },
    {
      type: "output",
      title: "🟡 ループ中の条件分岐",
      code: `i を 1 から 5 まで 1 ずつ増やしながら繰り返す：\n｜ もし i % 2 == 0 ならば：\n｜ ｜ 表示する(i, "は偶数")\n｜ そうでなければ：\n｜ ｜ 表示する(i, "は奇数")`,
      question: "i = 3 のとき、何が表示される？",
      choices: ["3 は奇数", "3 は偶数", "何も表示されない", "エラーになる"],
      answer: 0,
      hint: "💡 3 を 2 で割ったあまりは 1 だから「i % 2 == 0」は成り立たないよ。「そうでなければ」に進むね！",
      explanation: "3 % 2 = 1 ≠ 0 なので「そうでなければ」が実行され、「3 は奇数」と表示されます。",
      traceSteps: [
        { line: 0, vars: { i: 2 } },
        { line: 1, vars: { i: 2 } },
        { line: 2, vars: { i: 2 } },
        { line: 0, vars: { i: 3 } },
        { line: 1, vars: { i: 3 } },
        { line: 3, vars: { i: 3 } },
        { line: 4, vars: { i: 3 } }
      ]
    },
    {
      type: "trace",
      title: "🟡 最大値を求める",
      code: `Data = [3, 7, 1, 9, 4]\nmax = Data[0]\ni を 1 から 4 まで 1 ずつ増やしながら繰り返す：\n｜ もし Data[i] > max ならば：\n｜ ｜ max = Data[i]`,
      question: "繰り返しがすべて終了した後の max の値は？",
      choices: ["9", "7", "4", "3"],
      answer: 0,
      hint: "💡 max は配列の中で今までに見つかった一番大きい値が入るよ！[3, 7, 1, 9, 4] の中で一番大きいのは？",
      explanation: "max は 3→7→7→9→9 と変化します。配列の中で最大の値 9 が max に格納されます。",
      traceSteps: [
        { line: 0, vars: { Data: '[3,7,1,9,4]' } },
        { line: 1, vars: { max: 3 } },
        { line: 2, vars: { max: 3, i: 1 } },
        { line: 3, vars: { max: 3, i: 1, 'Data[i]': 7 } },
        { line: 4, vars: { max: 7, i: 1 } },
        { line: 2, vars: { max: 7, i: 2 } },
        { line: 3, vars: { max: 7, i: 2, 'Data[i]': 1 } },
        { line: 2, vars: { max: 7, i: 3 } },
        { line: 3, vars: { max: 7, i: 3, 'Data[i]': 9 } },
        { line: 4, vars: { max: 9, i: 3 } },
        { line: 2, vars: { max: 9, i: 4 } },
        { line: 3, vars: { max: 9, i: 4, 'Data[i]': 4 } }
      ]
    }
  ],

  // ============================
  // 🔴 上級（12問）
  // ============================
  advanced: [
    {
      type: "output",
      title: "🔴 ネストしたfor文",
      code: `i を 1 から 3 まで 1 ずつ増やしながら繰り返す：\n｜ j を 1 から 2 まで 1 ずつ増やしながら繰り返す：\n｜ ｜ 表示する(i, j)`,
      question: "表示される (i, j) の組み合わせは全部でいくつ？",
      choices: ["6個", "5個", "9個", "3個"],
      answer: 0,
      hint: "💡 外側のループが 3回、内側のループが 2回実行されるよ。掛け算で回数が求められるよ！ (3 × 2)",
      explanation: "外側のループ3回 × 内側のループ2回 = 6回表示されます。(1,1)(1,2)(2,1)(2,2)(3,1)(3,2) の6個です。",
      isBoss: true,
      traceSteps: [
        { line: 0, vars: { i: 1 } },
        { line: 1, vars: { i: 1, j: 1 } },
        { line: 2, vars: { i: 1, j: 1 } },
        { line: 1, vars: { i: 1, j: 2 } },
        { line: 2, vars: { i: 1, j: 2 } },
        { line: 0, vars: { i: 2 } },
        { line: 1, vars: { i: 2, j: 1 } },
        { line: 2, vars: { i: 2, j: 1 } }
      ]
    },
    {
      type: "trace",
      title: "🔴 配列の合計",
      code: `Scores = [80, 65, 92, 78, 55]\nsum = 0\ni を 0 から 4 まで 1 ずつ増やしながら繰り返す：\n｜ sum = sum + Scores[i]\navg = sum / 5`,
      question: "最終的な avg の値は？",
      choices: ["74", "70", "80", "370"],
      answer: 0,
      hint: "💡 まず Scores の 5 つの数値を全部足すよ (80+65+92+78+55 = 370)。それを 5 で割った平均値だよ！",
      explanation: "sum = 80+65+92+78+55 = 370。avg = 370/5 = 74 です。配列の平均値を求めるプログラムです。",
      traceSteps: [
        { line: 0, vars: { Scores: '[80,65,92,78,55]' } },
        { line: 1, vars: { sum: 0 } },
        { line: 2, vars: { sum: 0, i: 0 } },
        { line: 3, vars: { sum: 80, i: 0, 'Scores[i]': 80 } },
        { line: 2, vars: { sum: 80, i: 1 } },
        { line: 3, vars: { sum: 145, i: 1, 'Scores[i]': 65 } },
        { line: 2, vars: { sum: 145, i: 2 } },
        { line: 3, vars: { sum: 237, i: 2, 'Scores[i]': 92 } },
        { line: 2, vars: { sum: 237, i: 3 } },
        { line: 3, vars: { sum: 315, i: 3, 'Scores[i]': 78 } },
        { line: 2, vars: { sum: 315, i: 4 } },
        { line: 3, vars: { sum: 370, i: 4, 'Scores[i]': 55 } },
        { line: 4, vars: { sum: 370, avg: 74 } }
      ]
    },
    {
      type: "fill",
      title: "🔴 穴埋め：逆順表示",
      code: `Data = [10, 20, 30, 40, 50]\ni を 4 から 0 まで 1 ずつ【？】ながら繰り返す：\n｜ 表示する(Data[i])`,
      question: "配列を逆順（50 40 30 20 10）に表示したい。【？】に入るのは？",
      choices: ["減らし", "増やし", "足し", "引き"],
      answer: 0,
      hint: "💡 インデックス i が 4 → 3 → 2 → 1 → 0 と変化していくよ。増えているか減っているか考えてみよう！",
      explanation: "4 から 0 に向かうので「減らし」です。i は 4, 3, 2, 1, 0 と変化し、逆順に表示されます。",
      traceSteps: [
        { line: 0, vars: { Data: '[10,20,30,40,50]' } },
        { line: 1, vars: { i: 4 } },
        { line: 2, vars: { i: 4, 'Data[i]': 50 } },
        { line: 1, vars: { i: 3 } },
        { line: 2, vars: { i: 3, 'Data[i]': 40 } },
        { line: 1, vars: { i: 2 } },
        { line: 2, vars: { i: 2, 'Data[i]': 30 } },
        { line: 1, vars: { i: 1 } },
        { line: 2, vars: { i: 1, 'Data[i]': 20 } },
        { line: 1, vars: { i: 0 } },
        { line: 2, vars: { i: 0, 'Data[i]': 10 } }
      ]
    },
    {
      type: "output",
      title: "🔴 breakとフラグ",
      code: `found = 0\nData = [2, 7, 4, 9, 1]\ni を 0 から 4 まで 1 ずつ増やしながら繰り返す：\n｜ もし Data[i] > 8 ならば：\n｜ ｜ found = 1\n｜ ｜ 繰り返しを抜ける\nもし found == 1 ならば：\n｜ 表示する("発見：", Data[i])\nそうでなければ：\n｜ 表示する("見つからず")`,
      question: "このプログラムの出力は？",
      choices: ["発見：9", "見つからず", "発見：4", "エラーになる"],
      answer: 0,
      hint: "💡 配列 Data の要素を順番にチェックして、8より大きい最初の数値（9）を見つけたら found=1 にしてループを抜けるよ！",
      explanation: "Data[3] が 9 なので、8より大きい条件を満たし found=1 となってループを抜けます。その後「発見：9」と表示されます。",
      traceSteps: [
        { line: 0, vars: { found: 0 } },
        { line: 1, vars: { found: 0, Data: '[2,7,4,9,1]' } },
        { line: 2, vars: { found: 0, i: 0 } },
        { line: 3, vars: { found: 0, i: 0, 'Data[i]': 2 } },
        { line: 2, vars: { found: 0, i: 1 } },
        { line: 3, vars: { found: 0, i: 1, 'Data[i]': 7 } },
        { line: 2, vars: { found: 0, i: 2 } },
        { line: 3, vars: { found: 0, i: 2, 'Data[i]': 4 } },
        { line: 2, vars: { found: 0, i: 3 } },
        { line: 3, vars: { found: 0, i: 3, 'Data[i]': 9 } },
        { line: 4, vars: { found: 1, i: 3 } },
        { line: 5, vars: { found: 1, i: 3 } },
        { line: 6, vars: { found: 1, i: 3 } },
        { line: 7, vars: { found: 1, i: 3 } }
      ]
    },
    {
      type: "sort",
      title: "🔴 並び替え：バブルソート（1パス）",
      code: null,
      question: "配列の隣接する2要素を比較し、大きい方を後ろに移動する処理を正しい順番に並び替えよ。",
      sortLines: [
        "Data = [5, 3, 8, 1]",
        "i を 0 から 2 まで 1 ずつ増やしながら繰り返す：",
        "｜ もし Data[i] > Data[i+1] ならば：",
        "｜ ｜ temp = Data[i]",
        "｜ ｜ Data[i] = Data[i+1]",
        "｜ ｜ Data[i+1] = temp"
      ],
      correctOrder: [
        [0, 1, 2, 3, 4, 5]
      ],
      hint: "💡 2つの要素を入れ替える時は、一時変数 temp を使って退避→代入→書き戻しの手順を行うよ！",
      explanation: "まず配列を定義し、隣接要素をループで比較します。交換は一時変数 temp を使って3行で行います。",
      traceSteps: [
        { line: 0, vars: { Data: '[5,3,8,1]' } },
        { line: 1, vars: { i: 0 } },
        { line: 2, vars: { i: 0, 'Data[0]>Data[1]': 'true(5>3)' } },
        { line: 3, vars: { temp: 5 } },
        { line: 4, vars: { 'Data[0]': 3 } },
        { line: 5, vars: { 'Data[1]': 5, Data: '[3,5,8,1]' } }
      ]
    },
    {
      type: "trace",
      title: "🔴 フィボナッチ風",
      code: `a = 1\nb = 1\ni を 1 から 4 まで 1 ずつ増やしながら繰り返す：\n｜ c = a + b\n｜ a = b\n｜ b = c`,
      question: "繰り返しがすべて終了した後の b の値は？",
      choices: ["8", "5", "13", "3"],
      answer: 0,
      hint: "💡 (a,b) の値の変化を追おう。初期(1,1) → 1回目(1,2) → 2回目(2,3) → 3回目(3,5) → 4回目(5,8) だね！",
      explanation: "a,b の変化: (1,1)→(1,2)→(2,3)→(3,5)→(5,8)。フィボナッチ数列で、b = 8 です。",
      traceSteps: [
        { line: 0, vars: { a: 1 } },
        { line: 1, vars: { a: 1, b: 1 } },
        { line: 2, vars: { a: 1, b: 1, i: 1 } },
        { line: 3, vars: { a: 1, b: 1, c: 2 } },
        { line: 4, vars: { a: 1, b: 1, c: 2 } },
        { line: 5, vars: { a: 1, b: 2, c: 2 } },
        { line: 2, vars: { a: 1, b: 2, i: 2 } },
        { line: 3, vars: { a: 1, b: 2, c: 3 } },
        { line: 4, vars: { a: 2, b: 2, c: 3 } },
        { line: 5, vars: { a: 2, b: 3, c: 3 } },
        { line: 2, vars: { a: 2, b: 3, i: 3 } },
        { line: 3, vars: { a: 2, b: 3, c: 5 } },
        { line: 4, vars: { a: 3, b: 3, c: 5 } },
        { line: 5, vars: { a: 3, b: 5, c: 5 } },
        { line: 2, vars: { a: 3, b: 5, i: 4 } },
        { line: 3, vars: { a: 3, b: 5, c: 8 } },
        { line: 4, vars: { a: 5, b: 5, c: 8 } },
        { line: 5, vars: { a: 5, b: 8, c: 8 } }
      ]
    },
    {
      type: "output",
      title: "🔴 九九の一部",
      code: `i を 1 から 3 まで 1 ずつ増やしながら繰り返す：\n｜ j を 1 から 3 まで 1 ずつ増やしながら繰り返す：\n｜ ｜ もし i == j ならば：\n｜ ｜ ｜ 表示する(i * j)`,
      question: "このプログラムで表示される値は？",
      choices: ["1 4 9", "1 2 3 4 5 6 7 8 9", "1 2 3", "2 4 6"],
      answer: 0,
      hint: "💡 i と j が同じ値（i==j）のときだけ表示されるよ。(1,1)のとき 1*1=1、(2,2)のとき 2*2=4、(3,3)のとき 3*3=9 だね！",
      explanation: "i == j の場合のみ表示するので、1×1=1、2×2=4、3×3=9 の3つが表示されます。",
      isBoss: true,
      traceSteps: [
        { line: 0, vars: { i: 1 } },
        { line: 1, vars: { i: 1, j: 1 } },
        { line: 2, vars: { i: 1, j: 1 } },
        { line: 3, vars: { i: 1, j: 1, 'i*j': 1 } },
        { line: 0, vars: { i: 2 } },
        { line: 1, vars: { i: 2, j: 2 } },
        { line: 2, vars: { i: 2, j: 2 } },
        { line: 3, vars: { i: 2, j: 2, 'i*j': 4 } },
        { line: 0, vars: { i: 3 } },
        { line: 1, vars: { i: 3, j: 3 } },
        { line: 2, vars: { i: 3, j: 3 } },
        { line: 3, vars: { i: 3, j: 3, 'i*j': 9 } }
      ]
    },
    {
      type: "fill",
      title: "🔴 穴埋め：配列の要素数カウント",
      code: `Data = [3, -1, 4, -2, 5, -3]\ncount = 0\ni を 0 から 5 まで 1 ずつ増やしながら繰り返す：\n｜ もし Data[i] 【？】 0 ならば：\n｜ ｜ count = count + 1\n表示する(count)`,
      question: "正の数の個数 3 を表示させたい。【？】に入る比較演算子は？",
      choices: [">", ">=", "<", "=="],
      answer: 0,
      hint: "💡 正の数（プラスの数）を調べる条件だよ。「0 より大きい」を表す記号を選ぼう！",
      explanation: "正の数は「0より大きい」数なので、Data[i] > 0 です。3, 4, 5 の3つが正の数です。",
      traceSteps: [
        { line: 0, vars: { Data: '[3,-1,4,-2,5,-3]' } },
        { line: 1, vars: { count: 0 } },
        { line: 2, vars: { count: 0, i: 0 } },
        { line: 3, vars: { count: 0, i: 0, 'Data[i]': 3 } },
        { line: 4, vars: { count: 1, i: 0 } },
        { line: 2, vars: { count: 1, i: 1 } },
        { line: 3, vars: { count: 1, i: 1, 'Data[i]': -1 } },
        { line: 2, vars: { count: 1, i: 2 } },
        { line: 3, vars: { count: 1, i: 2, 'Data[i]': 4 } },
        { line: 4, vars: { count: 2, i: 2 } },
        { line: 5, vars: { count: 3 } }
      ]
    },
    {
      type: "trace",
      title: "🔴 while文とbreak",
      code: `i = 1\nsum = 0\ni <= 10 の間繰り返す：\n｜ sum = sum + i\n｜ もし sum > 10 ならば：\n｜ ｜ 繰り返しを抜ける\n｜ i = i + 1`,
      question: "繰り返しが終了した直後の sum の値は？",
      choices: ["15", "10", "21", "6"],
      answer: 0,
      hint: "💡 sum は 1 → 3 → 6 → 10 → 15 と足されていくよ。「sum > 10」（10より大きい）になった瞬間に抜けるよ！",
      explanation: "i=1: sum=1, i=2: sum=3, i=3: sum=6, i=4: sum=10, i=5: sum=15(>10) となりループを抜けます。したがって sum = 15 です。",
      traceSteps: [
        { line: 0, vars: { i: 1 } },
        { line: 1, vars: { i: 1, sum: 0 } },
        { line: 2, vars: { i: 1, sum: 0 } },
        { line: 3, vars: { i: 1, sum: 1 } },
        { line: 4, vars: { i: 1, sum: 1 } },
        { line: 6, vars: { i: 2, sum: 1 } },
        { line: 2, vars: { i: 2, sum: 1 } },
        { line: 3, vars: { i: 2, sum: 3 } },
        { line: 4, vars: { i: 2, sum: 3 } },
        { line: 6, vars: { i: 3, sum: 3 } },
        { line: 2, vars: { i: 3, sum: 3 } },
        { line: 3, vars: { i: 3, sum: 6 } },
        { line: 4, vars: { i: 3, sum: 6 } },
        { line: 6, vars: { i: 4, sum: 6 } },
        { line: 2, vars: { i: 4, sum: 6 } },
        { line: 3, vars: { i: 4, sum: 10 } },
        { line: 4, vars: { i: 4, sum: 10 } },
        { line: 6, vars: { i: 5, sum: 10 } },
        { line: 2, vars: { i: 5, sum: 10 } },
        { line: 3, vars: { i: 5, sum: 15 } },
        { line: 4, vars: { i: 5, sum: 15 } },
        { line: 5, vars: { i: 5, sum: 15 } }
      ]
    },
    {
      type: "output",
      title: "🔴 文字列の繰り返し",
      code: `word = ""\ni を 1 から 4 まで 1 ずつ増やしながら繰り返す：\n｜ word = word + "ゾ"\n表示する(word)`,
      question: "このプログラムの出力は？",
      choices: ["ゾゾゾゾ", "ゾ", "ゾゾゾ", "4"],
      answer: 0,
      hint: "💡 最初は空の文字「\"\"」だよ。1回ごとに「ゾ」が後ろにくっつくから、4回繰り返すとどうなるかな？",
      explanation: "空文字列に「ゾ」を4回追加するので、「ゾゾゾゾ」になります。文字列の結合を反復で行っています。",
      traceSteps: [
        { line: 0, vars: { word: '""' } },
        { line: 1, vars: { word: '""', i: 1 } },
        { line: 2, vars: { word: '"ゾ"', i: 1 } },
        { line: 1, vars: { word: '"ゾ"', i: 2 } },
        { line: 2, vars: { word: '"ゾゾ"', i: 2 } },
        { line: 1, vars: { word: '"ゾゾ"', i: 3 } },
        { line: 2, vars: { word: '"ゾゾゾ"', i: 3 } },
        { line: 1, vars: { word: '"ゾゾゾ"', i: 4 } },
        { line: 2, vars: { word: '"ゾゾゾゾ"', i: 4 } },
        { line: 3, vars: { word: '"ゾゾゾゾ"' } }
      ]
    },
    {
      type: "sort",
      title: "🔴 並び替え：線形探索",
      code: null,
      question: "配列から目的の値を探す線形探索プログラムを正しい順番に並び替えよ。",
      sortLines: [
        "Data = [4, 2, 7, 1, 9]",
        "target = 7",
        "i を 0 から 4 まで 1 ずつ増やしながら繰り返す：",
        "｜ もし Data[i] == target ならば：",
        "｜ ｜ 表示する(\"位置:\", i)",
        "｜ ｜ 繰り返しを抜ける"
      ],
      correctOrder: [
        [0, 1, 2, 3, 4, 5],
        [1, 0, 2, 3, 4, 5]
      ],
      hint: "💡 探索対象の配列と探し出したい値（target）を最初に用意して、順番に判定しよう！",
      explanation: "配列とターゲットを定義し、ループで順番に比較します。見つかったら位置を表示して抜けます。",
      traceSteps: [
        { line: 0, vars: { Data: '[4,2,7,1,9]' } },
        { line: 1, vars: { Data: '[4,2,7,1,9]', target: 7 } },
        { line: 2, vars: { i: 0 } },
        { line: 3, vars: { i: 0, 'Data[0]==target': 'false' } },
        { line: 2, vars: { i: 1 } },
        { line: 3, vars: { i: 1, 'Data[1]==target': 'false' } },
        { line: 2, vars: { i: 2 } },
        { line: 3, vars: { i: 2, 'Data[2]==target': 'true(7==7)' } },
        { line: 4, vars: { i: 2 } },
        { line: 5, vars: { i: 2 } }
      ]
    },
    {
      type: "trace",
      title: "🔴 偶数の合計（while版）",
      code: `i = 1\nsum = 0\ni <= 10 の間繰り返す：\n｜ もし i % 2 == 0 ならば：\n｜ ｜ sum = sum + i\n｜ i = i + 1`,
      question: "繰り返しがすべて終了した後の sum の値は？",
      choices: ["30", "25", "20", "55"],
      answer: 0,
      hint: "💡 i は 1 から 10 まで変化するよ。偶数（2, 4, 6, 8, 10）のときだけ sum に足されるよ！ (2+4+6+8+10)",
      explanation: "1〜10 のうち偶数は 2+4+6+8+10 = 30 です。while文で全数を走査しつつ、偶数だけ sum に加算しています。",
      traceSteps: [
        { line: 0, vars: { i: 1 } },
        { line: 1, vars: { i: 1, sum: 0 } },
        { line: 2, vars: { i: 1, sum: 0 } },
        { line: 3, vars: { i: 1, 'i%2': 1 } },
        { line: 5, vars: { i: 2 } },
        { line: 2, vars: { i: 2, sum: 0 } },
        { line: 3, vars: { i: 2, 'i%2': 0 } },
        { line: 4, vars: { i: 2, sum: 2 } },
        { line: 5, vars: { i: 3 } },
        { line: 2, vars: { i: 3, sum: 2 } },
        { line: 5, vars: { i: 11, sum: 30 } }
      ]
    }
  ]
};
