// ====== HIPHOPクイズ（レベル1〜5・各5問） ======
const questions = {
  1: [
    { q: "BADHOPのメンバーが出身した街は？", choices: ["川崎", "渋谷", "池袋", "横浜"], answer: "川崎" },
    { q: "KOHHの代表曲はどれ？", choices: ["It G Ma", "Tokyo Drift", "Trap Queen", "Wok"], answer: "It G Ma" },
    { q: "Travis Scottの代表曲「Sicko Mode」に参加しているアーティストは？", choices: ["Drake", "Future", "Lil Baby", "Kanye West"], answer: "Drake" },
    { q: "KANDYTOWNの中心メンバーといえば？", choices: ["IO", "Awich", "ZORN", "AKLO"], answer: "IO" },
    { q: "BADHOPのメンバーでないのは？", choices: ["YZERR", "T-Pablow", "Tohji", "Vingo"], answer: "Tohji" },
  ],
  2: [
    { q: "Central Ceeはどこの国のラッパー？", choices: ["アメリカ", "イギリス", "フランス", "カナダ"], answer: "イギリス" },
    { q: "Futureがよく使う音楽スタイルは？", choices: ["トラップ", "ジャズ", "ポップ", "ロック"], answer: "トラップ" },
    { q: "KOHHが活動休止を発表したのはいつ？", choices: ["2021年", "2020年", "2022年", "2019年"], answer: "2021年" },
    { q: "BADHOPが日本武道館ライブを行ったのは？", choices: ["2018年", "2019年", "2020年", "2021年"], answer: "2018年" },
    { q: "Travis Scottの出身地は？", choices: ["ヒューストン", "ニューヨーク", "アトランタ", "ロサンゼルス"], answer: "ヒューストン" },
  ],
  3: [
    { q: "「KANDYTOWN」が所属するレーベルは？", choices: ["Warner Music", "Def Jam Japan", "BPM Tokyo", "Sony Music"], answer: "Warner Music" },
    { q: "BADHOPの双子ラッパーは？", choices: ["YZERRとT-Pablow", "G-K.I.DとTiji Jojo", "BenjazzyとYellow Pato", "YzerrとBenjazzy"], answer: "YZERRとT-Pablow" },
    { q: "「Future」とのコラボで有名なアーティストは？", choices: ["Drake", "Kendrick Lamar", "Post Malone", "Eminem"], answer: "Drake" },
    { q: "「Young Thug」の音楽スタイルに最も近いのは？", choices: ["メロディックトラップ", "ブーンバップ", "ゴスペル", "エレクトロポップ"], answer: "メロディックトラップ" },
    { q: "「KOHH」の父親の職業は？", choices: ["画家", "大工", "ギャング", "DJ"], answer: "画家" },
  ],
  4: [
    { q: "Central Ceeの大ヒット曲は？", choices: ["Doja", "GOOBA", "Rockstar", "Laugh Now Cry Later"], answer: "Doja" },
    { q: "Travis Scottのアルバム「Astroworld」は何年に出た？", choices: ["2018年", "2019年", "2017年", "2020年"], answer: "2018年" },
    { q: "「BADHOP」の初期メンバーは何人？", choices: ["8人", "6人", "10人", "12人"], answer: "8人" },
    { q: "「KANDYTOWN」が最後に発表したアルバムのタイトルは？", choices: ["LAST ALBUM", "CITY", "LOCAL SERVICE", "BLAKK MOTEL"], answer: "LAST ALBUM" },
    { q: "「Future」の別名として知られるのは？", choices: ["Pluto", "Mars", "Saturn", "Venus"], answer: "Pluto" },
  ],
  5: [
    { q: "「Travis Scott」と「Kylie Jenner」の子供の名前は？", choices: ["Stormi", "Blue Ivy", "North", "Dream"], answer: "Stormi" },
    { q: "「BADHOP」のドキュメンタリー映画タイトルは？", choices: ["BADHOP WORLD", "THE RAP GAME", "ZERO GRAVITY", "MADE IN KAWASAKI"], answer: "BADHOP WORLD" },
    { q: "「Central Cee」の所属レーベルは？", choices: ["Warner", "Sony", "Universal", "Columbia"], answer: "Warner" },
    { q: "「Future」と「Young Thug」の共作ミックステープは？", choices: ["Super Slimey", "What a Time to Be Alive", "Pluto x Baby Pluto", "Savage Mode"], answer: "Super Slimey" },
    { q: "「KOHH」の英語曲『I Think I'm Falling』が使われたブランドは？", choices: ["GUCCI", "LOUIS VUITTON", "NIKE", "DIOR"], answer: "LOUIS VUITTON" },
  ],
};

// ====== 状態 ======
let level = 1;
let score = 0;
let consecutiveCorrect = 0;
let consecutiveWrong = 0;
let currentQuestionIndex = 0;
let selectedChoice = null;

// ====== 要素 ======
const levelEl = document.getElementById("level");
const scoreEl = document.getElementById("score");
const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("next");
const restartBtn = document.getElementById("restart");
const confirmBtn = document.getElementById("confirm");

// ====== 問題表示 ======
function showQuestion() {
  const current = questions[level][currentQuestionIndex];
  questionEl.textContent = current.q;
  choicesEl.innerHTML = "";
  resultEl.textContent = "";
  confirmBtn.disabled = true;
  current.choices.forEach((text) => {
    const btn = document.createElement("div");
    btn.textContent = text;
    btn.classList.add("choice");
    btn.addEventListener("click", () => selectChoice(btn));
    choicesEl.appendChild(btn);
  });
  nextBtn.style.display = "none";
}

// ====== 選択 ======
function selectChoice(btn) {
  document.querySelectorAll(".choice").forEach((c) => c.classList.remove("selected"));
  btn.classList.add("selected");
  selectedChoice = btn.textContent;
  confirmBtn.disabled = false;
}

// ====== 判定 ======
confirmBtn.addEventListener("click", () => {
  const current = questions[level][currentQuestionIndex];
  const allChoices = document.querySelectorAll(".choice");
  confirmBtn.disabled = true;

  if (selectedChoice === current.answer) {
    resultEl.textContent = "正解！";
    resultEl.style.color = "limegreen";
    consecutiveCorrect++;
    consecutiveWrong = 0;

    let gain = 10 + (level === 5 ? (consecutiveCorrect - 1) * 10 : 0);
    score += gain;

    if (consecutiveCorrect >= 3 && level < 5) {
      level++;
      consecutiveCorrect = 0;
      alert("レベルアップ！");
    } else if (level === 5 && consecutiveCorrect >= 3) {
      score += 20;
      alert("レベル5で3連続正解！ボーナス+20点！");
      consecutiveCorrect = 0;
    }
  } else {
    resultEl.textContent = "不正解…";
    resultEl.style.color = "crimson";
    consecutiveWrong++;
    consecutiveCorrect = 0;

    if (consecutiveWrong >= 2 && level === 1) {
      alert("レベル1で2回連続不正解。終了です。");
      saveScore();
      restartBtn.style.display = "inline-block";
      confirmBtn.style.display = "none";
      nextBtn.style.display = "none";
      return;
    } else if (consecutiveWrong >= 2) {
      level--;
      alert("2回連続不正解。レベルダウン！");
      consecutiveWrong = 0;
    }
  }

  allChoices.forEach((c) => {
    c.style.pointerEvents = "none";
    if (c.textContent === current.answer) c.style.background = "#4CAF50";
    else if (c.classList.contains("selected")) c.style.background = "#E74C3C";
  });

  nextBtn.style.display = "inline-block";
  updateDisplay();
});

// ====== 次へ ======
nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex >= questions[level].length) {
    currentQuestionIndex = 0;
    level++;
    if (level > 5) {
      alert("全問クリア！お疲れ様！");
      saveScore();
      restartBtn.style.display = "inline-block";
      nextBtn.style.display = "none";
      confirmBtn.style.display = "none";
      return;
    }
  }
  showQuestion();
});

// ====== スコア保存 ======
function saveScore() {
  localStorage.setItem("hiphopQuizScore", score);
  resultEl.textContent = `最終スコア：${score}`;
  scoreEl.textContent = `スコア: ${score}`;
}

// ====== リスタート ======
restartBtn.addEventListener("click", () => {
  level = 1;
  score = 0;
  currentQuestionIndex = 0;
  consecutiveCorrect = 0;
  consecutiveWrong = 0;
  restartBtn.style.display = "none";
  confirmBtn.style.display = "inline-block";
  showQuestion();
  updateDisplay();
});

// ====== 表示更新 ======
function updateDisplay() {
  levelEl.textContent = `レベル: ${level}`;
  scoreEl.textContent = `スコア: ${score}`;
}

// ====== 初期化 ======
showQuestion();
updateDisplay();

