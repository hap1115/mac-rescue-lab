const sources = {
  input: ["Apple：Macで別の言語を入力する", "https://support.apple.com/ja-jp/guide/mac-help/mchlp1406/mac"],
  force: ["Apple：Macでアプリを強制的に終了する方法", "https://support.apple.com/ja-jp/102586"],
  install: ["Minecraft Education：Mac Installation Guide", "https://edusupport.minecraft.net/hc/en-us/articles/360047118792-Mac-Installation-Guide"],
  import: ["Minecraft Education：Troubleshoot Issue Importing Worlds and Templates", "https://edusupport.minecraft.net/hc/en-us/articles/4404970263572-Troubleshoot-Issue-Importing-Worlds-and-Templates"],
  worlds: ["Minecraft Education：Learn to play Minecraft Education", "https://edusupport.minecraft.net/hc/en-us/articles/360047555131-Learn-to-play-Minecraft-Education"],
  sign: ["Minecraft Education：Troubleshoot the Unable to Sign in Error Message", "https://edusupport.minecraft.net/hc/en-us/articles/4404977214740-Troubleshoot-the-Unable-to-Sign-in-Error-Message"],
  code: ["Minecraft Education：Troubleshoot Code Builder Not Launching", "https://edusupport.minecraft.net/hc/en-us/articles/4404976874132-Troubleshoot-Code-Builder-Not-Launching"],
  coding: ["Minecraft Education：Known Issues with Coding", "https://edusupport.minecraft.net/hc/en-us/articles/4404970114324-Known-Issues-with-Coding"],
  connect: ["Minecraft Education：Troubleshoot the Unable to Connect to World Error", "https://edusupport.minecraft.net/hc/en-us/articles/4404977171732-Troubleshoot-the-Unable-to-Connect-to-World-Error"],
  update: ["Minecraft Education：Update to a New Version", "https://edusupport.minecraft.net/hc/en-us/articles/360047705032-Update-to-a-New-Version-of-Minecraft-Education"],
  screen: ["Apple：画面収録とシステムオーディオ録音へのアクセス", "https://support.apple.com/ja-jp/guide/mac-help/mchld6aa7d23/mac"],
  mic: ["Apple：Macのマイクへのアクセスを制御する", "https://support.apple.com/ja-jp/guide/mac-help/mchla1b1e1fe/mac"],
  macissues: ["Minecraft Education：Known Issues on Mac", "https://edusupport.minecraft.net/hc/en-us/articles/4404970007700-Known-Issues-on-Mac"]
};

const cases = [
  {id:"01",cat:"入力",title:"Wを押しても動けない",scene:"Minecraftの画面にはチャット欄が開き、入力メニューは「あ」。Wを押すとチャット欄に「ｗ」と出る。",question:"最初に何を確認する？",options:["チャット欄をEscで閉じ、英字入力を選んでゲーム画面でWを試す","ワールドを削除して作り直す","Wi-Fiを切って接続し直す"],answer:0,why:"Wの入力先がチャット欄です。入力ソースも日本語なので、両方を順に確認します。",steps:["チャット欄に文字が入っていることを生徒と確認する。","Escでチャット欄を閉じる。入力メニューからABCなどの英字入力を選ぶ。","Minecraftの画面をクリックしてWを押し、移動するか確認する。"],source:"input"},
  {id:"02",cat:"入力",title:"コマンドが全角になる",scene:"チャット欄に「／ｇｉｖｅ」と表示される。入力メニューは「あ」。コマンドを送っても期待した動作にならない。",question:"次に案内する操作は？",options:["入力メニューで英字入力を選び、半角の /give を入力し直す","大文字にするためShiftを押し続ける","ワールドを再インストールする"],answer:0,why:"見えている文字が全角です。入力ソースを切り替え、半角の記号と英数字で入力し直します。",steps:["入力した文字が全角か、エラー文が出ているか確認する。","メニューバーの入力メニューからABCなどの英字入力を選ぶ。","半角の / を含めてコマンドを入力し直し、送信後の結果を確認する。"],source:"input"},
  {id:"03",cat:"ワールド",title:"ダブルクリックすると別のアプリが開く",scene:"配布された .mcworld をダブルクリックすると、Minecraft Educationではないアプリが起動する。",question:"ワールドを開くための適切な操作は？",options:["ファイルを右クリックして「このアプリケーションで開く」からMinecraft Educationを選ぶ","拡張子を .png に変える","ファイルの内容をテキストエディタに貼る"],answer:0,why:"Macのファイル関連付けを確認します。候補に見えなければ「その他」からアプリケーションを探せます。",steps:["Finderで配布ファイルの拡張子が .mcworld か確認する。","右クリック（またはControl＋クリック）→「このアプリケーションで開く」→「その他」を選ぶ。候補に出ない場合は「有効」を「すべてのアプリケーション」にしてMinecraft Educationを選ぶ。","Minecraft Educationでワールドが開くか確認する。代替としてゲーム内の「遊ぶ」→「インポート」からファイルを選ぶ。"],source:"import"},
  {id:"04",cat:"ワールド",title:"配布ワールドが一覧にない",scene:"ダウンロードした .mcworld はFinderの「ダウンロード」にあるが、Minecraft Educationの「マイ ワールド」にはない。",question:"まだ行っていない可能性が高い操作は？",options:["Minecraft Educationの「遊ぶ」から「インポート」を選び .mcworld を指定する","Finderのファイルをゴミ箱に入れる","新しいワールドを作成する"],answer:0,why:"ダウンロードだけでは、ゲーム内のワールド一覧に取り込まれたとは限りません。",steps:["Finderの「ダウンロード」で .mcworld ファイルを見つける。","Minecraft Educationの「遊ぶ」→「インポート」を選択してそのファイルを指定する。","「マイ ワールド」に追加された名前を確認し、開いて教材の開始地点を確かめる。"],source:"worlds"},
  {id:"05",cat:"起動・アカウント",title:"アプリを入れたつもりなのに見つからない",scene:"Macでインストール用ファイルをダウンロードしたが、DockにはMinecraft Educationが見当たらない。",question:"最初に確認する場所は？",options:["Finderの「アプリケーション」にMinecraft Educationがあるか確認する","Windowsのスタートメニューを開く","ワールドデータを削除する"],answer:0,why:"Macではインストーラを開き、アプリを「アプリケーション」フォルダへドラッグして導入します。Dockにないことだけでは未導入とは判断できません。",steps:["Finderで「アプリケーション」フォルダを開き、Minecraft Educationを探す。","なければ公式ダウンロードページからMac版のインストールファイルを確認し、表示に従ってアプリを「アプリケーション」へドラッグする。","アプリケーションから起動し、サインイン画面まで進むか確認する。権限不足の表示なら保護者・管理者に相談する。"],source:"install"},
  {id:"06",cat:"起動・アカウント",title:"このメールではサインインできない",scene:"Minecraft Educationにメールを入れると、そのアドレスでサインインできないというメッセージが出る。",question:"まず確認する内容は？",options:["使用したメールがMinecraft Educationの利用資格のあるアカウントか確認する","パスワードを授業チャットに送ってもらう","Macを初期化する"],answer:0,why:"公式サポートは、入力したメールがライセンスと関連付いていない可能性を挙げています。パスワードを講師へ共有させません。",steps:["エラー文と、入力したアカウントの種類（学校・組織のものか）を確認する。パスワードは尋ねない。","利用資格のあるアカウントで再試行する。管理されたアカウントなら保護者・管理者へ利用資格を確認する。","同じエラーか、別の認証エラーに変わったか確認する。"],source:"sign"},
  {id:"07",cat:"コード",title:"コードビルダーが開かない",scene:"Minecraft Educationは起動するが、コードビルダーの画面が正常に開かない。ワールドとMakeCode作品は残したい。",question:"安全な最初の対応は？",options:["作品をバックアップし、開ける画面ならコードビルダーのメニューからResetを試す","保存領域をすべて消す","まずMac版でWindowsのAppDataを削除する"],answer:0,why:"公式はコードビルダー内部のResetを案内しています。MacのWebKitキャッシュを触る手順はバックアップ後の追加対応です。",steps:["開ける作品があればリンクやバックアップを保存し、ワールドもエクスポートしておく。","コード画面を開ける場合は「More」→「Reset」を試す。","改善しなければMinecraft Educationの公式サポート手順を確認する。キャッシュ操作前にバックアップを取り、保存領域全体の削除は避ける。"],source:"code"},
  {id:"08",cat:"コード",title:"Macで .mckd を読み込めない",scene:"MakeCodeの .mckd ファイルをMac上でインポートしようとしても読み込めない。別端末の作品を移したい。",question:"公式に記載された代替手段は？",options:["元端末のMakeCodeでリンクとしてエクスポートし、移行先でリンクからインポートする","ファイル名を .mcworld に書き換える","コードの保存領域を全部消す"],answer:0,why:"公式の既知の問題にはMacでの .mckd の入出力制限と、リンクを使う回避策が記載されています。",steps:["元端末のMakeCodeで「Export as Link」を選び、リンクを控える。","移行先でMinecraft EducationのMakeCodeを開き、「Import」からそのリンクを指定する。","作品名とブロックが表示されるか確認する。リンクの扱いは授業の共有ルールに従う。"],source:"coding"},
  {id:"09",cat:"接続",title:"参加コードを入れても入れない",scene:"友だちのワールドに参加しようとすると「ワールドに接続できません」と出る。ホスト側はまだ設定画面にいる。",question:"ホスト側で最初に確認することは？",options:["ワールド内の一時停止メニュー→マルチプレイヤーでホストを開始しているか","参加者のMacを初期化する","チャット欄でWを押す"],answer:0,why:"ホストが開始していないと参加できません。開始済みなら、アカウントの組織、バージョン、ネットワークへ切り分けます。",steps:["ホストのワールドで一時停止メニューを開き「マルチプレイヤー」を確認する。","「ホストを開始」→確認を選んでから参加コードを共有する。","再参加を試す。失敗する場合は同じ組織のアカウントか、ホーム右下のバージョンが一致するか確認する。"],source:"connect"},
  {id:"10",cat:"接続",title:"先生と生徒のバージョンが違う",scene:"ホストは接続可能だが、参加者のホーム画面右下のバージョンが先生のものと異なる。",question:"Mac側の更新手順は？",options:["ワールドをバックアップし、公式ダウンロードページからMac版の更新を確認する","Windowsのタスクスケジューラを起動する","参加コードを何度も入力する"],answer:0,why:"Minecraft EducationのMac版は公式案内上、手動で新しい版をインストールします。更新前はワールドのバックアップが重要です。",steps:["双方のホーム画面右下のバージョンを読み上げて照合する。","Macのワールドを .mcworld としてバックアップする。","公式のMac版ダウンロードから更新し、バージョンを再確認して参加する。授業中に時間が足りない場合は管理者・保護者と後で対応する。"],source:"update"},
  {id:"11",cat:"Zoom",title:"画面共有が黒い・選べない",scene:"ZoomでMinecraft Educationの画面を共有しようとしても、画面が見えないか共有対象を選べない。",question:"Mac側で確認する設定は？",options:["システム設定の「プライバシーとセキュリティ」→「画面収録とシステムオーディオ録音」でZoomの許可を確認する","Minecraftのワールドを削除する","キーボードの入力ソースだけを変える"],answer:0,why:"Macはアプリの画面収録権限を管理しています。許可後にアプリの再起動が必要と表示されたら従います。",steps:["Zoomの共有対象がウインドウか画面全体か、黒くなる範囲を確認する。","Appleメニュー→「システム設定」→「プライバシーとセキュリティ」→「画面収録とシステムオーディオ録音」を開き、Zoomの許可状態を確認する。","変更後にZoomの再起動を求められたら行い、共有画面を相手側で確認する。権限が管理されている場合は保護者・管理者へ。"],source:"screen"},
  {id:"12",cat:"Zoom",title:"声が相手に届かない",scene:"Zoom画面では会話が続いているが、生徒の声が聞こえない。Minecraftの音は聞こえている。",question:"最初の切り分けとして適切なのは？",options:["Zoomのミュートと入力デバイスを確認し、Macのマイク許可も確認する","画面収録の許可だけを変更する","ワールドをインポートし直す"],answer:0,why:"ゲーム音とマイク入力は別経路です。ZoomとmacOSのマイク設定を順に調べます。",steps:["Zoomのマイクがミュートか、正しいマイクを選択しているか確認する。","Appleメニュー→「システム設定」→「プライバシーとセキュリティ」→「マイク」でZoomの許可を確認する。","Zoomでマイクテストまたは短い返事をしてもらい、相手に届くか確認する。"],source:"mic"},
  {id:"13",cat:"起動・アカウント",title:"画面が固まり操作できない",scene:"Minecraft Educationが数分反応せず、ほかのMacアプリは動く。まだワールドを保存できていないかもしれない。",question:"対応の順番は？",options:["少し待ってから反応を確認し、必要なら強制終了する前に未保存データの可能性を伝える","すぐにアプリとワールドを削除する","電源ボタンを長押しして必ず強制終了する"],answer:0,why:"強制終了では未保存の変更を失う場合があります。状況を確認してから最小限の操作をします。",steps:["アプリが一時的に重いだけか少し待ち、ほかのアプリの反応を確認する。","応答しなければAppleメニュー→「強制終了」からMinecraft Educationを選ぶ。未保存の変更が失われ得ることを伝える。","再起動後にワールドを確認し、必要なら直前のエクスポートから復元する。"],source:"force"},
  {id:"14",cat:"コード",title:"NPCの日本語がうまく表示されない",scene:"Mac版でNPCやボードの日本語を編集しようとすると、文字が正しく扱われない。英数字の入力はできる。",question:"最も妥当な説明は？",options:["入力ソースだけでなく、製品の既知の制限の可能性を確認する","パスワードを変更する","参加コードを再発行する"],answer:0,why:"公式のMac既知の問題には、NPCやボードなどの非ラテン文字の編集・表示に関する制限が記載されています。環境ごとの再現は別途確認します。",steps:["日本語だけに起きるか、英数字でも起きるかを確認する。","入力ソースを確かめた上で、Mac版の既知の問題に該当する可能性を伝える。","授業では別の表示方法や英数字での一時的な代替を検討し、作品を保存して後で検証する。"],source:"macissues"}
];

// Rotate the answer position evenly so the first button is not a reliable shortcut.
cases.forEach((c, i) => {
  const correct = c.options[c.answer];
  const distractors = c.options.filter((_, index) => index !== c.answer);
  const position = i % c.options.length;
  distractors.splice(position, 0, correct);
  c.options = distractors;
  c.answer = position;
});

let selected = 0, filter = "すべて";
let done = new Set();
try { const saved = JSON.parse(localStorage.getItem("mac-rescue-lab-v1") || "[]"); if (Array.isArray(saved)) done = new Set(saved.filter(x => cases.some(c => c.id === x))); } catch {}
const $ = s => document.querySelector(s);
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function show(view) {
  for (const id of ["home","quiz","keyboard","guide"]) $("#"+id).classList.toggle("hidden", id !== view);
  document.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === view && b.closest(".tabs")));
  if (view === "quiz") renderList();
  if (view === "guide") renderGuide();
  $("#home-progress").textContent = `${done.size} / ${cases.length} ケース正解`;
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderFilters() {
  const cats = ["すべて", ...new Set(cases.map(c => c.cat))];
  $("#filters").innerHTML = cats.map(c => `<button class="${filter===c?'on':''}" data-filter="${esc(c)}" aria-pressed="${filter===c}">${esc(c)}</button>`).join("");
}
function renderList() {
  renderFilters();
  const visible = cases.map((c,i) => ({c,i})).filter(({c}) => filter === "すべて" || c.cat === filter);
  if (!visible.some(({i}) => i === selected)) selected = visible[0].i;
  $("#case-list").innerHTML = visible.map(({c,i}) => `<button data-case="${i}" class="${selected===i?'selected':''}" aria-current="${selected===i?'true':'false'}"><small>${esc(c.id)} / ${esc(c.cat)} ${done.has(c.id)?'✓ 正解済み':''}</small><strong>${esc(c.title)}</strong></button>`).join("");
  renderCase();
}
function renderCase(result = null) {
  const c = cases[selected], s = sources[c.source];
  $("#case-detail").innerHTML = `<span class="tag">CASE ${c.id} · ${esc(c.cat)}</span><h2>${esc(c.title)}</h2><div class="scenario"><strong>生徒の画面</strong><p>${esc(c.scene)}</p></div><h3>${esc(c.question)}</h3><div class="choices">${c.options.map((o,i)=>`<button class="choice ${result!==null?(i===c.answer?'correct':i===result?'wrong':''):''}" data-choice="${i}" ${result!==null?'disabled':''}>${esc(o)}</button>`).join('')}</div>${result===null?'<p class="hint">選択すると、実際の操作と確認方法を表示します。</p>':`<div class="feedback ${result===c.answer?'':'bad'}" role="status"><strong>${result===c.answer?'正解です':'もう一度、画面の手がかりを見てみましょう'}</strong><p>${esc(c.why)}</p><h3>授業での操作</h3><ol class="steps">${c.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p class="source">根拠：<a href="${s[1]}" target="_blank" rel="noopener noreferrer">${esc(s[0])}</a></p><div class="actions"><button class="btn" data-retry>同じケースをやり直す</button><button class="btn primary" data-next>次のケース</button></div></div>`}`;
}
function renderGuide() {
  $("#guide-grid").innerHTML = cases.map(c => {
    const source = sources[c.source];
    return `<article class="guide"><span class="tag">${esc(c.cat)} · ${c.id}</span><h3>${esc(c.title)}</h3><p>${esc(c.steps[0])}</p><details><summary class="btn">操作手順を見る</summary><ol class="steps">${c.steps.map(step => `<li>${esc(step)}</li>`).join("")}</ol><p class="source">根拠：<a href="${source[1]}" target="_blank" rel="noopener noreferrer">${esc(source[0])}</a></p></details></article>`;
  }).join("");
}
document.addEventListener("click", e => {
  const v=e.target.closest("[data-view]"); if(v){show(v.dataset.view);return;}
  const f=e.target.closest("[data-filter]"); if(f){filter=f.dataset.filter;renderList();return;}
  const k=e.target.closest("[data-case]"); if(k){selected=Number(k.dataset.case);renderList();return;}
  const choice=e.target.closest("[data-choice]"); if(choice){const n=Number(choice.dataset.choice),c=cases[selected];if(n===c.answer){done.add(c.id);try{localStorage.setItem("mac-rescue-lab-v1",JSON.stringify([...done]));}catch{}}renderCase(n);renderListSelectionOnly();return;}
  if(e.target.closest("[data-retry]")){renderCase();return;}
  if(e.target.closest("[data-next]")){selected=(selected+1)%cases.length;filter="すべて";renderList();return;}
});
function renderListSelectionOnly(){document.querySelectorAll("[data-case]").forEach(b=>{const c=cases[Number(b.dataset.case)];b.innerHTML=`<small>${esc(c.id)} / ${esc(c.cat)} ${done.has(c.id)?'✓ 正解済み':''}</small><strong>${esc(c.title)}</strong>`;});}
function freshSim(mode="move") { return {mode,chat:true,english:false,gameFocus:false,moved:0,closed:false,switched:false,clicked:false,tried:false,success:false,log:[]}; }
let sim=freshSim();
const simScene=$("#sim-scene"),simInput=$("#sim-input");
function simMenu(open) { $("#sim-menu-button").setAttribute("aria-expanded",String(open));$("#sim-menu").classList.toggle("hidden",!open); }
const keyRows = [
  [["ESC","esc"],...Array.from({length:12},(_,i)=>["F"+(i+1),"F"+(i+1)]),["LOCK","🔒"]],
  [["1","1","ぬ"],["2","2","ふ"],["3","3","あ"],["4","4","う"],["5","5","え"],["6","6","お"],["7","7","や"],["8","8","ゆ"],["9","9","よ"],["0","0","わ"],["-","-","ほ"],["^","^","へ"],["¥","¥","ー"],["BACKSPACE","⌫","",1.4]],
  [["TAB","⇥","",1.3],["Q","Q","た"],["W","W","て"],["E","E","い"],["R","R","す"],["T","T","か"],["Y","Y","ん"],["U","U","な"],["I","I","に"],["O","O","ら"],["P","P","せ"],["@","@","゛"],["[","[","゜"],["ENTER","Enter ↵","",1.45]],
  [["CTRL","control","",1.5],["A","A","ち"],["S","S","と"],["D","D","し"],["F","F","は"],["G","G","き"],["H","H","く"],["J","J","ま"],["K","K","の"],["L","L","り"],[";",";","れ"],[":",":","け"],["]","]","む"],["ENTER_GAP","", "",1.45]],
  [["SHIFT","⇧ shift","",1.8],["Z","Z","つ"],["X","X","さ"],["C","C","そ"],["V","V","ひ"],["B","B","こ"],["N","N","み"],["M","M","も"],[",",",","ね"],[".",".","る"],["/","/","め"],["_","_","ろ"],["SHIFT","⇧","",1.8]],
  [["CAPS","⇪","",1.1],["OPTION","option","",1.1],["CMD","⌘ command","",1.4],["ABC","英数","",1.2],["SPACE","space","",4.5],["KANA","かな","",1.2],["CMD","⌘ command","",1.4],["GLOBE","🌐","",1],["LEFT","◀","",1],["UP","▲","",.7],["DOWN","▼","",.7],["RIGHT","▶","",1]]
];
function drawKeyboard(){
  $("#mac-keyboard").innerHTML=keyRows.map(row=>'<div class="mac-keyboard-row">'+row.map(([code,label,kana,width])=>{
    if(code==="ENTER_GAP")return `<span class="mac-key-gap" style="--key-width:${width}" aria-hidden="true"></span>`;
    const classes=[["ABC","KANA"].includes(code)?"source-key":"",(/^F\d+$/.test(code)||["LOCK","TAB","CTRL","SHIFT","CAPS","OPTION","CMD","GLOBE","LEFT","UP","DOWN","RIGHT"].includes(code))?"func":"",code==="SPACE"?"space-key":""].join(" ");
    return `<button type="button" class="mac-key ${classes} ${code==="ENTER"?"enter-key":""}" data-vkey="${esc(code)}" style="--key-width:${width||1}" aria-label="${esc(label+(kana?' '+kana:''))}"><span>${esc(label)}</span>${kana?`<span class="key-kana">${esc(kana)}</span>`:''}</button>`;
  }).join("")+'</div>').join("");
}
function simSetSource(english) {
  sim.english=english;if(english)sim.switched=true;simMenu(false);
  simRender(english?sim.mode==="command"?"教材内はABCです。既存の全角文字は変わりません。欄を消して模擬キーで半角を打ち直しましょう。":"教材内はABCです。Escでチャットを閉じ、ゲーム画面をクリックしてください。":"教材内は日本語入力です。模擬キーは全角で入力します。");
}
function simVirtualKey(code) {
  if(code==="ABC"||code==="KANA"){simSetSource(code==="ABC");return;}
  if(code==="ESC"){simEsc();return;}
  if(code==="ENTER"){if(sim.mode==="command")simSend();else simRender("このケースはEscでチャットを閉じてください。");return;}
  if(code==="T"&&!sim.chat){simOpenChat();return;}
  if(code==="W"&&sim.mode==="move"){simW();return;}
  if(!sim.chat){simRender("ゲーム画面が操作先です。チャットを開くならT、前進はWを押します。");return;}
  if(code==="BACKSPACE"){
    const a=simInput.selectionStart??simInput.value.length,b=simInput.selectionEnd??a;
    const from=a===b?Math.max(0,a-1):a;
    simInput.value=simInput.value.slice(0,from)+simInput.value.slice(b);
    simInput.setSelectionRange(from,from);simRender("1文字消しました。");return;
  }
  const symbol={SPACE:" ",TAB:" ","¥":"\\","^":"^","_":"_"}[code];
  const value=symbol??((/^[A-Z0-9]$/.test(code)||["@","[","]",";",":",",",".","/","-"].includes(code))?code.toLowerCase():null);
  if(value===null){simRender("このキーは配列の確認用です。入力演習では英数・かな・文字・Esc・Enterを使います。");return;}
  const char=sim.english?value:value.replace(/ /g,"　").replace(/[!-~]/g,c=>String.fromCharCode(c.charCodeAt(0)+0xFEE0));
  const a=simInput.selectionStart??simInput.value.length,b=simInput.selectionEnd??a;
  simInput.value=simInput.value.slice(0,a)+char+simInput.value.slice(b);
  simInput.setSelectionRange(a+char.length,a+char.length);
  simRender(`模擬キーボードから「${char}」をチャット欄に入力しました。`);
}
function simRender(message="") {
  const command=sim.mode==="command";
  $("#sim-heading").textContent=command?"ゲーム画面で全角コマンドを直す":"ゲーム画面で「Wが効かない」を直す";
  $("#sim-chat").classList.toggle("hidden",!sim.chat);
  $("#sim-menu").classList.toggle("hidden",$("#sim-menu-button").getAttribute("aria-expanded")!=="true");
  $("#sim-menu-button").innerHTML=`<b>${sim.english?'ABC':'あ'}</b><span>⌄</span>`;
  $("#sim-menu-button").setAttribute("aria-label",`入力ソース: ${sim.english?'ABC':'日本語'}。クリックして切り替え`);
  $("#sim-chat-focus").textContent=sim.chat?"チャット欄に入力中":sim.gameFocus?"ゲーム画面を操作中":"画面外に操作先があります";
  $("#sim-source").textContent=sim.english?"ABC（英字）":"あ（日本語）";
  $("#vk-state").textContent=sim.english?"ABC · 半角英数字":"あ · 日本語入力（模擬の全角）";
  document.querySelectorAll("[data-vkey]").forEach(k=>{
    k.classList.toggle("is-active",(k.dataset.vkey==="ABC"&&sim.english)||(k.dataset.vkey==="KANA"&&!sim.english));
    k.classList.toggle("walk-key",k.dataset.vkey==="W"&&sim.mode==="move"&&!sim.chat&&sim.english);
  });
  $("#sim-position").textContent=`座標: 0, 64, ${-sim.moved}`;
  $("#sim-world").style.transform=`translateY(${Math.min(sim.moved,3)*16}px) scale(${1+Math.min(sim.moved,3)*.045})`;
  $("#sim-chatlog").innerHTML=(command?["先生: /give @s diamond 1 を試してみよう","生徒: 入れたけど動かない…"]:["先生: Wで前に進んでみよう","生徒: あれ、動かない…"]).map(x=>`<span>${esc(x)}</span>`).join("")+sim.log.map(x=>`<span class="${x.type}">${esc(x.text)}</span>`).join("");
  $("#sim-case").textContent=command?"CASE 02 · コマンド":"CASE 01 · 入力";
  $("#sim-title").textContent=command?"全角コマンドを直そう":"前に進める状態にしよう";
  $("#sim-description").textContent=command?"全角の入力を送って反応を見てから、半角のコマンドを入力し直します。":"画面内のチャット、Macの入力メニュー、ゲーム画面を順番に操作します。";
  $("#sim-key-hint").textContent=command?"Enterキーかチャット内の送信ボタンで試せます。Tでチャットを開けます。コマンドの実行にはゲーム内の権限が必要です。":"実際のキーボードのEsc・Wも使えます。スマートフォンでは画面内のキーを押してください。";
  $("#sim-esc").classList.toggle("hidden",command);$("#sim-w").classList.toggle("hidden",command);
  $("#sim-open-chat").classList.toggle("hidden",!command||sim.chat);$("#sim-send").classList.toggle("hidden",!command);
  $("#sim-chat-hint").textContent=command?"コマンドを送る: Enter":"チャットを閉じる: Esc";
  const steps=command?[["try","全角の文字列を送って反応を見る",sim.tried],["source","ABCを選ぶ",sim.switched],["send","半角の /give @s diamond 1 を送信",sim.success]]:[["close","Escでチャットを閉じる",sim.closed],["source","入力メニューでABCを選ぶ",sim.switched],["click","ゲーム画面をクリックする",sim.clicked],["walk","Wで前に進む",sim.moved>0]];
  $("#sim-progress").textContent=`${steps.filter(x=>x[2]).length} / ${steps.length} 完了`;
  $("#sim-checklist").innerHTML=steps.map(([id,label,ok])=>`<li id="step-${id}" class="${ok?'done':''}">${esc(label)}</li>`).join("");
  $("#sim-result").textContent=message||(command?"全角のコマンドをEnterで送って、表示を確認してください。":"まずWを押して、入力先を観察してください。");
  $("#sim-result").classList.toggle("success",command?sim.success:sim.moved>0);
}
function simEsc() {
  if(!sim.chat){simRender(sim.mode==="command"?"Tでチャットを開き直せます。":"チャット欄はすでに閉じています。ゲーム画面をクリックしましょう。");return;}
  sim.chat=false;sim.closed=true;sim.gameFocus=false;simInput.blur();simMenu(false);
  simRender(sim.mode==="command"?"チャットを閉じました。Tを押して開き直してください。":"チャットを閉じました。上の入力メニューでABCを選び、ゲーム画面をクリックしてください。");
}
function simOpenChat() {sim.chat=true;sim.gameFocus=false;simRender("チャットを開きました。入力欄でコマンドを試してください。");simInput.focus();}
function simW() {
  if(sim.mode!=="move")return;
  if(sim.chat){simInput.value+=sim.english?"w":"ｗ";simRender("Wがチャット欄に入りました。Escで閉じましょう。");}
  else if(!sim.gameFocus)simRender("操作先がゲーム画面ではありません。景色をクリックしてください。");
  else if(!sim.english)simRender("この演習では日本語入力中は移動できません。Macの入力メニューでABCを選びましょう。");
  else{sim.moved++;simRender("前に進めました！ チャット・入力ソース・操作先を順に確認できました。");}
}
function simSend() {
  if(sim.mode!=="command"||!sim.chat)return;
  const value=simInput.value.trim();
  if(!value){simRender("入力欄が空です。コマンドを入力してください。");return;}
  sim.log.push({type:"",text:`入力: ${value}`});
  const wide=value!==value.normalize("NFKC");
  if(wide){sim.tried=true;sim.log.push({type:"sim-error",text:"エラー: 全角の記号や英数字ではコマンドとして認識されません"});simRender("「／」と「/」を見比べてください。ABCを選び、入力欄を半角で打ち直しましょう。");return;}
  if(value==="/give @s diamond 1"){
    if(!sim.english){simRender("文字は半角です。実機では通る場合があります。演習では入力メニューもABCに切り替えて確認しましょう。");return;}
    sim.success=true;sim.log.push({type:"sim-ok",text:"模擬結果: 自分にダイヤモンドを1個渡しました"});
    simRender(sim.tried?"成功です。全角のエラーを見て、入力ソースと文字を直せました。":"コマンドは成功しました。全角のエラーを観察する工程は未実施です。");return;
  }
  sim.log.push({type:"sim-error",text:"エラー: コマンドの構文を確認してください"});
  simRender("/give、対象 @s、アイテム diamond、個数 1 の順に、半角スペースで区切ってください。");
}
function simReset(mode=sim.mode){sim=freshSim(mode);simInput.value=mode==="command"?"／ｇｉｖｅ　＠ｓ　ｄｉａｍｏｎｄ　１":"ｗ";simMenu(false);simRender();}
$("#sim-menu-button").onclick=()=>simMenu($("#sim-menu-button").getAttribute("aria-expanded")!=="true");
document.querySelectorAll("[data-sim-source]").forEach(button=>button.onclick=()=>simSetSource(button.dataset.simSource==="abc"));
$("#mac-keyboard").onclick=e=>{const key=e.target.closest("[data-vkey]");if(key)simVirtualKey(key.dataset.vkey);};
$("#vk-clear").onclick=()=>{
  if(!sim.chat){simRender("チャットが閉じています。Tで開いてから入力欄を消してください。");return;}
  simInput.value="";simInput.setSelectionRange(0,0);simRender("チャット欄を空にしました。模擬キーボードで打ち直しましょう。");
};
document.querySelectorAll("[data-sim-mode]").forEach(button=>button.onclick=()=>{document.querySelectorAll("[data-sim-mode]").forEach(b=>{b.classList.toggle("on",b===button);b.setAttribute("aria-pressed",String(b===button));});simReset(button.dataset.simMode);});
$("#sim-esc").onclick=simEsc;$("#sim-w").onclick=simW;$("#sim-chat-close").onclick=simEsc;
$("#sim-open-chat").onclick=simOpenChat;$("#sim-send").onclick=simSend;
simScene.onclick=()=>{
  if(sim.chat){simInput.focus();simRender("チャット欄が開いています。入力欄を確認してください。");}
  else{sim.gameFocus=true;sim.clicked=true;simScene.focus();simRender(sim.mode==="command"?"Tでチャットを開き、コマンドを入力してください。":"ゲーム画面を操作中です。Wを押して前へ進みましょう。");}
};
simInput.addEventListener("input",()=>{
  const osMismatch=sim.english&&/[\uFF01-\uFF60\u3000]/.test(simInput.value);
  simRender(osMismatch?"教材内はABCですが、入力欄には全角文字が残っています。既存の文字を消し、模擬キーを押すかMac本体も英数に切り替えてください。":sim.mode==="command"?"入力した文字の幅と、区切りのスペースを確認して送信しましょう。":"入力はチャット欄に入っています。Escで閉じましょう。");
});
simInput.addEventListener("keydown",e=>{
  if(e.key==="Enter"&&sim.mode==="command"&&!e.isComposing){e.preventDefault();simSend();}
  if(e.key.toLowerCase()==="w"&&sim.mode==="move"&&!e.isComposing){e.preventDefault();simW();}
});
document.addEventListener("keydown",e=>{
  if($("#keyboard").classList.contains("hidden"))return;
  if(e.key==="Escape"&&sim.chat){e.preventDefault();simEsc();return;}
  if(e.key.toLowerCase()==="t"&&sim.mode==="command"&&!sim.chat&&e.target===simScene){e.preventDefault();simOpenChat();return;}
  if(e.key.toLowerCase()==="w"&&sim.mode==="move"&&!e.isComposing&&e.target!==simInput&&(e.target===simScene||e.target===document.body)){e.preventDefault();simW();}
});
$("#sim-reset").onclick=()=>simReset();
drawKeyboard();simMenu(false);simRender();show("home");
