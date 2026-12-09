/**
 * 共通テスト実戦演習 ＆ LegoSuite 全マシマシ統合モジュール
 * 対象: （4章_反復処理演習）ループ・オブ・ザ・デッド
 */
(function initCh4ZombieLoopSuite() {
    if (typeof LegoSuite === 'undefined') return;

    const sound = (typeof LegoSoundEngine !== 'undefined') ? new LegoSoundEngine() : null;
    const APP_ID = 'ch4-zombie-loop';
    const PASSCODE = '複合条件とbreakで無限ゾンビループを成仏させた猫';

    let suiteScore = 0;
    const syncStampIfReady = () => {
        if (typeof LegoUI !== 'undefined' && LegoUI.recordStamp) {
            LegoUI.recordStamp(APP_ID, {
                title: 'ループ・オブ・ザ・デッド',
                chapter: 4,
                charName: 'ゾンビ成仏デバッガー猫',
                bestScore: Math.max(1800, suiteScore),
                rank: suiteScore >= 2400 ? 'SSS' : 'AAA',
                passcode: PASSCODE
            });
        }
    };

    const suite = LegoSuite.create({
        appId: APP_ID,
        appTitle: 'ループ・オブ・ザ・デッド',
        chapter: 4,
        unitTitle: '条件付き反復・break早期脱出 ＆ 複合条件ループ（2026本試験型）',
        charName: 'ゾンビ退治デバッガー猫',
        mascotSrc: './zombie_title.png',
        mascotQuote: '余り判定＋break、そして2026本試験の「かつ(and)早期終了」で無限ゾンビを成仏させるニャ！',
        passcode: PASSCODE,
        sound,
        getScore: () => suiteScore,
        addScore: (pts) => {
            suiteScore += pts;
            if (suiteScore >= 1200) syncStampIfReady();
        },
        onMiss: () => {},
        jobLadder: [
            { minScore: 0, title: '無限ループ生存者' },
            { minScore: 1000, title: 'break成仏ハンター' },
            { minScore: 2200, title: '複合条件デバッガー' },
            { minScore: 3400, title: '伝説のゾンビループ浄化師' }
        ],
        cramFormulas: [
            { head: '剰余(%)による倍数判定', body: '「i を 3 で割った余り = 0」なら3の倍数！2で割った余り=0は偶数、=1は奇数！' },
            { head: 'break（抜ける）の即時性', body: '「抜ける」が実行された瞬間にそのループを即脱出！残りの周回は一切実行されない！' },
            { head: '2026本試験型 複合終了条件', body: '(day <= 15) かつ (damage < 10) の間繰り返す → どちらか偽になった瞬間に早期終了！' },
            { head: 'for → while 書き換え3点', body: '① ループ前でカウンタ初期化 ／ ② 条件式へ上限と早期条件 ／ ③ ループ末尾でカウンタ+1！' }
        ],
        diagnoseMistake: (q) => {
            if (['ア', 'イ', 'ウ'].includes(q.label)) {
                return { id: 'mod_break', name: '余り判定・break脱出タイミングズレ症', tip: 'hp <= 0 になった瞬間の周回で「抜ける」！次の周回（i=10）には進まない！' };
            }
            if (['エ', 'オ'].includes(q.label)) {
                return { id: 'and_cond', name: '複合終了条件（かつ⇔または）迷子病', tip: '「上限以下 かつ 閾値未満」の【両方真の間だけ】続けるから論理演算子は「かつ(and)」！' };
            }
            return { id: 'while_pos', name: 'for→while変換の初期化・更新位置ミス症', tip: '初期化はループの直前（外）、+1更新はループ内の末尾！ここが2026本試験の核心！' };
        },
        problemSets: [
            {
                shortName: '類題1（基本）：条件付きループ（余り判定）＆ break即脱出トレース',
                badge: 'ゾンビ退治DNCLコード・HP推移トレース表（全7空欄）',
                rescueSteps: [
                    { head: 'STEP 1：3の倍数の周回だけヒット', body: '<code>i = 1〜10</code> のうち3の倍数は <b>i = 3, 6, 9</b>！この3回だけ <code>hp ← hp - 4</code> が動く！' },
                    { head: 'STEP 2：HPの推移を追跡', body: '初期10 → i=3で<b>6</b>(count=1) → i=6で<b>2</b>(count=2) → i=9で<b>-2</b>(count=3)！' },
                    { head: 'STEP 3：抜ける(break)でi=10は不実行', body: 'i=9で <code>hp <= 0</code> が真になり「抜ける」が発動！よって最終 <code>i</code> は <b>9</b>！' }
                ],
                passageHtml: `
                    <p class="ls-passage-text">
                        <strong>図1</strong>は、HP=10のゾンビ猫に対し <code>i = 1</code> から <code>10</code> まで3の倍数のターンだけ4ダメージを与え、HPが0以下になった瞬間に撃破（ループ脱出）するDNCLプログラムである。倍数判定には割り算の余りを求める <span class="ls-blank-chip" id="ls-chip-0">ア</span> 演算（<code>%</code>）を用い、<code>i % 3 =</code> <span class="ls-blank-chip" id="ls-chip-1">イ</span> のとき3の倍数と判定する。
                    </p>

                    <div class="ls-figure-box">
                        <div class="ls-figure-title">🧟 図1：条件付きループ＆break撃破DNCL ＆ 表1：ダメージ推移トレース表</div>
                        <div class="ls-img-figure">
                            <img src="./zombie_title.png" alt="ループ・オブ・ザ・デッド" class="ls-img-thumb">
                            <div style="flex:1;min-width:220px;">
                                <div class="ls-code-mock">hp ← 10
count ← 0
i を 1 から 10 まで 1 ずつ増やしながら繰り返す:
    もし (i % 3) = ［イ］ ならば:
        hp ← hp - 4
        count ← count + 1
    もし hp &lt;= 0 ならば:
        ［ウ］
表示する(count, i)</div>
                            </div>
                        </div>
                        <table class="ls-table" style="margin-top:8px;">
                            <thead><tr><th>ターン i</th><th>3の倍数？</th><th>攻撃後の hp</th><th>攻撃回数 count</th><th>hp &lt;= 0 判定</th></tr></thead>
                            <tbody>
                                <tr><td>1, 2</td><td>いいえ</td><td>10</td><td>0</td><td>偽（続行）</td></tr>
                                <tr><td>3</td><td>はい</td><td class="hl-blank">［エ］</td><td>1</td><td>偽（続行）</td></tr>
                                <tr><td>6</td><td>はい</td><td>2</td><td>2</td><td>偽（続行）</td></tr>
                                <tr><td>9</td><td>はい</td><td class="hl-blank">［オ］</td><td class="hl-blank">［カ］</td><td>真 → 脱出！</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <p class="ls-passage-text">
                        HPが0以下になったとき、残りのターンを待たず即座にループを終わらせるため空欄には <span class="ls-blank-chip" id="ls-chip-2">ウ</span> を記述する。<strong>表1</strong>のとおり、<code>i = 3</code> の攻撃後の <code>hp</code> は <span class="ls-blank-chip" id="ls-chip-3">エ</span>、<code>i = 9</code> の攻撃後の <code>hp</code> は <span class="ls-blank-chip" id="ls-chip-4">オ</span> となり、攻撃回数 <code>count</code> は <span class="ls-blank-chip" id="ls-chip-5">カ</span> 回、脱出直後に表示される <code>i</code> の値は <span class="ls-blank-chip" id="ls-chip-6">キ</span> である。
                    </p>
                `,
                blanks: [
                    { label: 'ア', title: '空欄［ア］：割り算の余り（%）を求める演算の名称', opts: ['剰余', '累乗', '論理積', '補数'], ans: 0, hint: '商ではなく「余り（剰余）」を取り出す演算！', exp: '整数の割り算の余りを求める演算を<strong>剰余</strong>（モジュロ）演算といいます。' },
                    { label: 'イ', title: '空欄［イ］：i が3の倍数であることを示す (i % 3) の値（図1）', opts: ['0', '1', '2', '3'], ans: 0, hint: '割り切れるときの余りはいくつ？', exp: '3で割り切れるとき余りは <strong>0</strong> になります。' },
                    { label: 'ウ', title: '空欄［ウ］：hp <= 0 となった瞬間にループを途中終了するDNCL命令（図1）', opts: ['抜ける', '戻す', '続ける', '減らす'], ans: 0, hint: 'Python/JSの break に相当する共通テストDNCL命令！', exp: 'ループを即座に中断して抜けるDNCL命令は<strong>抜ける</strong>です。' },
                    { label: 'エ', title: '空欄［エ］：表1のターン i=3 で4ダメージ与えた後の hp', opts: ['6', '4', '8', '10'], ans: 0, hint: '初期値 hp=10 から 4 を引くよ！', exp: '10 − 4 ＝ <strong>6</strong> になります。' },
                    { label: 'オ', title: '空欄［オ］：表1のターン i=9 で4ダメージ与えた後の hp', opts: ['-2', '0', '2', '-4'], ans: 0, hint: 'i=6 後の hp=2 からさらに 4 を引くよ！', exp: '2 − 4 ＝ <strong>-2</strong> となり、<code>hp <= 0</code> を満たしてループから抜けます。' },
                    { label: 'カ', title: '空欄［カ］：撃破までに命中した攻撃回数 count の最終値', opts: ['3', '2', '4', '9'], ans: 0, hint: 'i = 3, 6, 9 の計何回ヒットした？', exp: 'i=3, 6, 9 の <strong>3回</strong> 攻撃が命中して撃破しました。' },
                    { label: 'キ', title: '空欄［キ］：抜ける(break)発動直後に表示されるターン番号 i', opts: ['9', '10', '11', '3'], ans: 0, hint: 'i=9 の途中で抜けたため、i=10 は一度も実行されないよ！', exp: 'i=9 で即脱出するため、表示される <code>i</code> は <strong>9</strong> です。' }
                ]
            },
            {
                shortName: '類題2（応用）：2026本試験型「複合条件while」への改造＆早期終了',
                badge: 'for→while改造比較図SVG・実行回数削減トレース表（全6空欄）',
                rescueSteps: [
                    { head: 'STEP 1：2026本試験そのままの構造！', body: '上限15日まで試すが、累積被害が10以上に達した時点で止めて実行回数を減らす改造問題！' },
                    { head: 'STEP 2：初期化位置と更新位置', body: '図1のとおり、①初期化(<code>day←1, dmg←0</code>)は<b>ループ直前（位置A）</b>、③更新(<code>day←day+1</code>)は<b>ループ末尾（位置B）</b>！' },
                    { head: 'STEP 3：継続条件は「かつ(and)」', body: '「15日以下 <b>かつ</b> 被害10未満」の2つが両方真の間だけ続行！4日目で被害11→<b>4回</b>で終了！' }
                ],
                passageHtml: `
                    <p class="ls-passage-text">
                        ゾンビ防衛シミュレーションを15日間回すプログラム（図1左）では、途中で被害累計 <code>dmg</code> が10以上（防衛失敗）になっても15日目まで無駄に繰り返してしまう。そこで2026年共通テスト本試験と同様に、<strong>図1右</strong>の条件ループへ書き換えて早期終了させたい。
                    </p>

                    <div class="ls-figure-box">
                        <div class="ls-figure-title">⚡ 図1：for→複合while改造図（2026本試験型）＆ 表1：日別被害トレース</div>
                        <div class="ls-fig-grid2">
                            <div class="ls-fig-sub">
                                <div class="ls-fig-cap">図1：改造後コード（位置A・位置Bに挿入）</div>
                                <div class="ls-code-mock">// 【位置A】 ← ［ア］を挿入!
(day &lt;= 15) ［イ］ (dmg &lt; 10) の間繰り返す:
    dmg ← dmg + 日別被害(day)
    // 【位置B】 ← ［ウ］を挿入!
表示する("終了:", dmg)</div>
                            </div>
                            <div class="ls-fig-sub">
                                <div class="ls-fig-cap">表1：日別被害とループ終了判定</div>
                                <table class="ls-table">
                                    <thead><tr><th>day</th><th>日別被害</th><th>新dmg</th><th>次も続行？</th></tr></thead>
                                    <tbody>
                                        <tr><td>1</td><td>+2</td><td>2</td><td>真 (2&lt;10)</td></tr>
                                        <tr><td>2</td><td>+3</td><td>5</td><td>真 (5&lt;10)</td></tr>
                                        <tr><td>3</td><td>+3</td><td>8</td><td>真 (8&lt;10)</td></tr>
                                        <tr><td>4</td><td>+3</td><td class="hl-blank">11</td><td>偽 → 終了!</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <svg class="ls-svg-light" viewBox="0 0 460 66" style="margin-top:8px;" aria-label="forとwhileの実行回数比較">
                            <text x="10" y="20" font-size="9.5" font-weight="800" fill="#dc2626">改造前(for 1〜15):</text>
                            <rect x="118" y="8" width="320" height="16" rx="4" fill="#fee2e2" stroke="#dc2626"/>
                            <text x="278" y="20" text-anchor="middle" font-size="8.5" font-weight="800" fill="#991b1b">必ず 15回 フル実行（5〜15日目は無駄計算！）</text>
                            <text x="10" y="48" font-size="9.5" font-weight="800" fill="#15803d">改造後(複合while):</text>
                            <rect x="118" y="36" width="88" height="16" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
                            <text x="162" y="48" text-anchor="middle" font-size="8.5" font-weight="800" fill="#14532d">［オ］回で即終了!</text>
                            <text x="218" y="48" font-size="8.5" font-weight="700" fill="#475569">← 残りの不要な反復をカットして高速化！</text>
                        </svg>
                    </div>

                    <p class="ls-passage-text">
                        <strong>図1</strong>の【位置A】にはループ前の初期化 <span class="ls-blank-chip" id="ls-chip-0">ア</span> を挿入し、継続条件の論理演算子には「両方が真の間だけ繰り返す」を意味する <span class="ls-blank-chip" id="ls-chip-1">イ</span> を入れる。さらに【位置B】にはカウンタ更新の <span class="ls-blank-chip" id="ls-chip-2">ウ</span> を挿入する（もしこれを忘れると <span class="ls-blank-chip" id="ls-chip-3">エ</span> になる）。<strong>表1</strong>の被害データで実行した場合、改造前の15回に対して改造後のループ実行回数は <span class="ls-blank-chip" id="ls-chip-4">オ</span> 回に削減される。なお、仮に条件を <code>(day &lt;= 15) または (dmg &lt; 10)</code> に誤って変えると、<code>dmg</code> が11になっても <span class="ls-blank-chip" id="ls-chip-5">カ</span> まで止まらない。
                    </p>
                `,
                blanks: [
                    { label: 'ア', title: '空欄［ア］：図1の【位置A】（ループ開始直前）へ挿入すべき初期化文', opts: ['day ← 1 と dmg ← 0', 'day ← 15 と dmg ← 10', 'day ← 0 と dmg ← 15', 'day ← day + 1'], ans: 0, hint: '1日目スタート、被害はまだ0からの初期化！', exp: 'ループ突入前に <strong>day ← 1 と dmg ← 0</strong> を初期化しておく必要があります。' },
                    { label: 'イ', title: '空欄［イ］：2条件の両方が真のときだけ継続させる論理演算子（図1）', opts: ['かつ (and)', 'または (or)', 'でない (not)', '排他 (xor)'], ans: 0, hint: 'どちらか一方でもアウトになったら止めたい → 両方OKのときだけ続行！', exp: '2条件がともに真のときだけ真となる <strong>かつ (and)</strong> を用います（2026本試験そのまま！）。' },
                    { label: 'ウ', title: '空欄［ウ］：図1の【位置B】（ループ末尾）へ挿入すべき更新処理', opts: ['day ← day + 1', 'day ← 1', 'dmg ← 0', 'day ← day - 1'], ans: 0, hint: 'for文と違いwhile文は自動で日数が増えないので自分で1増やすよ！', exp: '次の日へ進める <strong>day ← day + 1</strong> をループ末尾に記述します。' },
                    { label: 'エ', title: '空欄［エ］：【位置B】の day 更新を入れ忘れた場合に発生する恐れがある現象', opts: ['無限ループ（被害0が続く場合）', '必ず1回で強制終了', '配列の自動ソート', '日数がマイナスに減少'], ans: 0, hint: 'day が永遠に 1 のまま (day <= 15) がずっと真になる！', exp: '被害が増えない場合、day が15を超えず<strong>無限ループ</strong>に陥ります。' },
                    { label: 'オ', title: '空欄［オ］：表1のデータで改造後プログラムを実行したときのループ実行回数', opts: ['4', '3', '5', '15'], ans: 0, hint: 'day=1(2), 2(5), 3(8), 4(11) の4日目を終えた時点で dmg<10 が偽になる！', exp: 'day=1〜4 の <strong>4回</strong> 実行した時点で dmg=11 となり早期終了します。' },
                    { label: 'カ', title: '空欄［カ］：誤って「または(or)」に変えた場合、dmg=11 になっても止まらない限界', opts: ['day が 15 を超える', 'day が 4 に達する', 'dmg が 0 に戻る', '最初の 1 日目'], ans: 0, hint: 'ORは片方(day <= 15)が真のあいだ全体が真になってしまう！', exp: '「または」だと <code>day <= 15</code> が真である限り止まらず <strong>day が 15 を超える</strong>（15回フル実行）まで回り続けます。' }
                ]
            }
        ],
        redPenCases: [
            {
                id: 'zom-rp1', tab: '答案1：andとorの取り違え', student: '🧟 感染寸前ゾンビ猫の答案',
                intro: '2026本試験型の早期終了条件で「かつ」と「または」を間違えて早期終了しない！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: '上限15回まで回しつつ、被害 dmg が10以上になったら途中で止めたいニャ。', isWrong: false },
                    { text: '(day <= 15) または (dmg < 10) の間繰り返す、と書けば dmg=10 で即止まるニャ！', isWrong: true },
                    { text: '「または(or)」だと day <= 15 が真のあいだ止まらないので「かつ(and)」が正解だニャ。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ 早期終了が動く正しい論理演算子を教えろ！',
                tsukkomiOpts: [
                    '片方でも外れたら止めたいときは「かつ (and)」！ORだと15日目まで止まらない！',
                    '条件式を (day > 15) かつ (dmg > 10) にすれば15回回ってから止まる！',
                    'while文の条件式に2つの条件を書くこと自体が文法エラーだ！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'and_cond', name: '複合終了条件（かつ⇔または）迷子病', tip: '「AかつBの間続ける」＝どちらか片方でも偽になった瞬間に即終了！' },
                exp: '2条件のうち1つでも破れたら終了させたい継続条件は必ず <strong>かつ (and)</strong> です！'
            },
            {
                id: 'zom-rp2', tab: '答案2：break後に処理が続く？', student: '🐱 うっかりサバイバー猫の答案',
                intro: '抜ける（break）が発動した後の動きを勘違いしている！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: 'i を 1 から 10 まで回すループの途中で、i = 4 のとき「抜ける」が実行されたニャ。', isWrong: false },
                    { text: '「抜ける」は i = 4 の回だけ飛ばして、そのまま i = 5 から 10 まで残りも実行するニャ！', isWrong: true },
                    { text: '正しくはループ自体が i = 4 で完全終了し、i = 5 以降は一切実行されないニャ。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ break(抜ける)の正しい動作をビシッと直せ！',
                tsukkomiOpts: [
                    '「抜ける(break)」はループ全体を即終了！1回だけ飛ばすのは continue だ！',
                    '「抜ける(break)」は最初から i = 1 へ戻ってループをやり直す命令だ！',
                    '「抜ける(break)」はプログラム内のすべての変数を0に消去する命令だ！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'mod_break', name: 'break⇔continue混同病', tip: 'break（抜ける）＝ループそのものを完全終了！' },
                exp: '<strong>抜ける（break）</strong>は繰り返し全体を即座に打ち切ります（スキップする continue とは別物！）。'
            },
            {
                id: 'zom-rp3', tab: '答案3：カウンタをループ内で初期化', student: '💀 無限増殖デバッガーの答案',
                intro: 'for文をwhile文に書き換えるとき day ← 1 を置く場所を間違えて無限ループ！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: 'for文を (day <= 15) の間繰り返す while文へ書き換えたニャ。', isWrong: false },
                    { text: 'day ← 1 をループの内側先頭に書き、末尾で day ← day + 1 にしたから完璧ニャ！', isWrong: true },
                    { text: 'ループのたびに day が毎回 1 へ戻ってしまうため永遠に15を超えず無限ループになるニャ。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ 初期化行の正しい位置を指示せよ！',
                tsukkomiOpts: [
                    'day ← 1 はループの外（直前）に1回だけ書け！中に入れると毎周1に戻って無限ループだ！',
                    'day ← day + 1 の方をループの外（後ろ）へ出せば15回で止まる！',
                    'while文では day を初期化してはいけない決まりだ！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'while_pos', name: 'while初期化位置ミス無限ループ病', tip: '初期化＝ループ直前（外） ／ 更新＝ループ内末尾！' },
                exp: '<code>day ← 1</code> はループの<strong>外側（直前）</strong>、<code>day ← day + 1</code> はループの<strong>内側（末尾）</strong>が鉄則です！'
            }
        ],
        generateSpeedQ: () => {
            const pool = [
                { tag: '剰余', text: '整数 i が偶数であることを判定する条件式は？', o: ['(i % 2) = 0', '(i % 2) = 1', '(i ÷ 2) = 0', '(i % 3) = 0'], a: 0 },
                { tag: '剰余', text: '17 を 5 で割った余り (17 % 5) はいくつ？', o: ['2', '3', '5', '1'], a: 0 },
                { tag: '複合条件', text: 'AとBの「両方が真の間だけ」繰り返す論理演算子は？', o: ['かつ (and)', 'または (or)', 'でない (not)', 'イコール'], a: 0 },
                { tag: '早期終了', text: '(day<=15) かつ (dmg<10) は dmg=10 になるとどうなる？', o: ['即終了する', '15まで続く', '無限ループ', '0に戻る'], a: 0 },
                { tag: 'break', text: 'i=1〜10のループで i=3 のとき「抜ける」が実行。終了後の i は？', o: ['3', '10', '4', '11'], a: 0 },
                { tag: 'while位置', text: 'for→while変換でカウンタ初期化「i ← 1」を置く場所は？', o: ['ループの直前(外)', 'ループの内側先頭', 'ループの内側末尾', 'ループの後'], a: 0 }
            ];
            const p = pool[Math.floor(Math.random() * pool.length)];
            const ansTxt = p.o[p.a];
            const sh = [...p.o].sort(() => Math.random() - 0.5);
            return { tag: p.tag, text: p.text, opts: sh, ans: sh.indexOf(ansTxt) };
        },
        projectorQuestions: [
            { badge: 'LIVE Q1 // 剰余判定', q: '整数 i が「5の倍数」であることを表すDNCL条件式は？', choices: ['① (i % 5) = 0', '② (i % 5) = 1', '③ (i ÷ 5) = 0', '④ (i × 5) = 0'], ans: 0, exp: '5で割った余り（剰余）が0なら5の倍数！' },
            { badge: 'LIVE Q2 // 2026本試験型', q: '上限15回だが、待ち時間 saichou が10以上になったら止めたい。継続条件は？', choices: ['① (t<=15) かつ (saichou<10)', '② (t<=15) または (saichou<10)', '③ (t<=15) かつ (saichou>=10)', '④ (t>=15) かつ (saichou<10)'], ans: 0, exp: '「上限以下 かつ 閾値未満」の両方が真の間だけ続ける → かつ(and)！' },
            { badge: 'LIVE Q3 // breakの挙動', q: '1〜10のループで i=4 のとき「抜ける」が発動。i=5〜10は実行される？', choices: ['① 実行される', '② 一切実行されず終了', '③ i=5だけ実行', '④ 無限ループになる'], ans: 1, exp: '「抜ける（break）」が実行された瞬間にループ全体が完全終了！' },
            { badge: 'LIVE Q4 // while配置', q: 'while文でカウンタ更新「day ← day + 1」をうっかり書き忘れると？', choices: ['① 1回で止まる', '② 条件が偽にならず無限ループ', '③ 自動で+1される', '④ 15から減り始める'], ans: 1, exp: 'while文は自動でカウンタが増えない！必ずループ内に更新処理を書く！' },
            { badge: 'LIVE Q5 // 実行回数削減', q: '15日固定のfor文を複合while文にして4日目に上限到達。実行回数は何回減った？', choices: ['① 4回減った', '② 11回減った', '③ 15回減った', '④ 変わらない'], ans: 1, exp: '15回 − 4回 ＝ 11回分の無駄なループ計算を削減！' }
        ]
    });

    window.appExamSuite = suite;
    const bindBtns = () => {
        document.getElementById('btn-suite-mock')?.addEventListener('click', () => suite.openMock());
        document.getElementById('btn-suite-hub')?.addEventListener('click', () => suite.openHub());
        document.querySelectorAll('[data-suite-open="mock"]').forEach((b) => b.addEventListener('click', () => suite.openMock()));
        document.querySelectorAll('[data-suite-open="hub"]').forEach((b) => b.addEventListener('click', () => suite.openHub()));
    };
    if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', bindBtns);
    else bindBtns();
})();
