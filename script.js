const questions = [
  {
    text: "出门前，你最容易在哪件事上纠结？",
    options: [
      ["A", "今天穿什么才够好看", "style"],
      ["B", "今天听什么歌才对味", "mood"],
      ["C", "今天去哪逛才不无聊", "life"],
      ["D", "都纠结，因为我想把今天过得有趣", "all"],
    ],
  },
  {
    text: "你最喜欢和朋友一起做什么？",
    options: [
      ["A", "互相挑衣服，顺便拍照", "style"],
      ["B", "分享歌单，聊最近的心情", "mood"],
      ["C", "逛店扫货，发现可爱小物", "life"],
      ["D", "什么都可以，重点是和谁一起", "all"],
    ],
  },
  {
    text: "看到一件喜欢的小物，你通常会？",
    options: [
      ["A", "立刻想它能搭哪套穿搭", "style"],
      ["B", "想到某个朋友也会喜欢", "mood"],
      ["C", "先拿起来看看，再继续逛", "life"],
      ["D", "拍照发给搭子，让TA一起判断", "all"],
    ],
  },
  {
    text: "你心里的“好搭子”是什么样？",
    options: [
      ["A", "审美在线，能给我搭配灵感", "style"],
      ["B", "频率一致，不说太多也懂我", "mood"],
      ["C", "行动力强，说逛就逛", "life"],
      ["D", "又懂我，又陪我，还能一起变有趣", "all"],
    ],
  },
  {
    text: "如果今天去三福，你最想搭到什么？",
    options: [
      ["A", "一件让造型出彩的小物", "style"],
      ["B", "一种刚好被治愈的好心情", "mood"],
      ["C", "一场和朋友一起逛的快乐", "life"],
      ["D", "一个从穿搭到生活都合拍的灵感", "all"],
    ],
  },
];

const results = {
  style: {
    type: "风格搭子型",
    bg: "#f7a0b3",
    accent: "#f05f88",
    text: "你对“好看”有自己的判断，也总能从一点小细节里发现新风格。对你来说，穿搭不是固定答案，而是一场不断尝试的组合游戏。当基础款搭上一点亮色，当普通日常搭上一点巧思，你的风格就会被点亮。",
    tags: ["会搭", "敢试", "出彩", "灵感型"],
    slogan: "搭上了，才出彩。",
    cta: "找我的风格搭子",
    share: "我是风格搭子型：搭上了，才出彩。",
  },
  mood: {
    type: "情绪搭子型",
    bg: "#87bdeb",
    accent: "#3f9bdf",
    text: "你很在意人与人之间的频率。比起热闹，你更喜欢刚刚好的陪伴；比起解释，你更享受有人自然懂你的瞬间。一首歌、一个表情、一个共同的笑点，都可能成为你今天快乐的开关。",
    tags: ["同频", "敏感", "治愈", "默契型"],
    slogan: "同频了，才有趣。",
    cta: "找我的情绪搭子",
    share: "我是情绪搭子型：同频了，才有趣。",
  },
  life: {
    type: "生活搭子型",
    bg: "#ffdc71",
    accent: "#f5b62d",
    text: "你擅长把普通日常过得有滋有味。对你来说，逛街不是单纯买东西，而是发现新鲜、制造快乐、和朋友一起把时间变得更有趣。只要有人一起出发，再平常的下午也能逛出惊喜。",
    tags: ["爱逛", "会发现", "行动派", "快乐型"],
    slogan: "一起逛，才过瘾。",
    cta: "找我的生活搭子",
    share: "我是生活搭子型：一起逛，才过瘾。",
  },
  all: {
    type: "全能潮趣搭子型",
    bg: "#ffd1a3",
    accent: "#13233a",
    text: "你不只会搭风格，也能搭上情绪和生活。你知道什么时候该出彩，什么时候该同频，什么时候该拉上朋友一起逛到过瘾。你就是那个能把普通日常变有趣的人。",
    tags: ["会玩", "会搭", "会生活", "潮趣型"],
    slogan: "有搭，才有趣。",
    cta: "找我的全能搭子",
    share: "我是全能潮趣搭子型：有搭，才有趣。",
  },
};

const state = {
  index: 0,
  scores: { style: 0, mood: 0, life: 0, all: 0 },
  picks: [],
};

const app = document.querySelector("#app");
const accentOrder = ["#f05f88", "#3f9bdf", "#f2b331", "#13233a"];
const publicBaseUrl = "https://3426198257-cloud.github.io/nidesanfurenge/";
const sanfuOfficialUrl = "https://www.sanfu.com/";

function getResultUrl(resultKey) {
  const url = new URL(publicBaseUrl);
  url.searchParams.set("result", resultKey);
  return url.toString();
}

const bgm = {
  context: null,
  gain: null,
  enabled: false,
  timer: null,
  step: 0,
  notes: [659.25, 783.99, 880, 1046.5, 987.77, 880, 783.99, 659.25, 587.33, 659.25, 783.99, 880, 783.99, 739.99, 659.25, 587.33],
  bass: [261.63, 261.63, 329.63, 329.63, 293.66, 293.66, 392, 392],
  init() {
    if (this.context) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    this.context = new AudioContext();
    this.gain = this.context.createGain();
    this.gain.gain.value = 0.12;
    this.gain.connect(this.context.destination);
  },
  async start() {
    this.init();
    if (!this.context) return;
    if (this.context.state === "suspended") await this.context.resume();
    this.enabled = true;
    this.tick();
    if (!this.timer) this.timer = window.setInterval(() => this.tick(), 285);
    refreshMusicButton();
  },
  stop() {
    this.enabled = false;
    if (this.timer) window.clearInterval(this.timer);
    this.timer = null;
    refreshMusicButton();
  },
  toggle() {
    if (this.enabled) this.stop();
    else this.start();
  },
  tick() {
    if (!this.enabled || !this.context || !this.gain) return;
    const freq = this.notes[this.step % this.notes.length];
    const bassFreq = this.bass[this.step % this.bass.length];
    const t = this.context.currentTime;
    this.play(freq, t, 0.13, "triangle", 0.12);
    if (this.step % 2 === 0) this.play(bassFreq, t, 0.18, "sine", 0.075);
    if (this.step % 4 === 0) this.kick(t);
    if (this.step % 2 === 1) this.hat(t + 0.025);
    if (this.step % 8 === 3) this.play(freq * 2, t + 0.055, 0.09, "triangle", 0.055);
    this.step += 1;
  },
  play(freq, startTime, duration, type, volume) {
    const osc = this.context.createOscillator();
    const noteGain = this.context.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(volume, startTime + 0.018);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(noteGain);
    noteGain.connect(this.gain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  },
  kick(startTime) {
    const osc = this.context.createOscillator();
    const noteGain = this.context.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(150, startTime);
    osc.frequency.exponentialRampToValueAtTime(70, startTime + 0.12);
    noteGain.gain.setValueAtTime(0.12, startTime);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.14);
    osc.connect(noteGain);
    noteGain.connect(this.gain);
    osc.start(startTime);
    osc.stop(startTime + 0.16);
  },
  hat(startTime) {
    const bufferSize = Math.floor(this.context.sampleRate * 0.05);
    const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) data[i] = Math.random() * 2 - 1;
    const noise = this.context.createBufferSource();
    const filter = this.context.createBiquadFilter();
    const noteGain = this.context.createGain();
    noise.buffer = buffer;
    filter.type = "highpass";
    filter.frequency.value = 5200;
    noteGain.gain.setValueAtTime(0.045, startTime);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045);
    noise.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.gain);
    noise.start(startTime);
    noise.stop(startTime + 0.055);
  },
  chime() {
    if (!this.enabled || !this.context) return;
    const t = this.context.currentTime;
    this.play(1046.5, t, 0.11, "triangle", 0.1);
    this.play(1318.5, t + 0.075, 0.13, "triangle", 0.075);
  },
};

function renderMusicButton() {
  return `
    <button class="music-btn${bgm.enabled ? " is-on" : ""}" data-action="music" aria-label="${bgm.enabled ? "关闭背景音乐" : "开启背景音乐"}">
      <span>${bgm.enabled ? "♪" : "♫"}</span>
    </button>
  `;
}

function refreshMusicButton() {
  const button = document.querySelector(".music-btn");
  if (!button) return;
  button.classList.toggle("is-on", bgm.enabled);
  button.setAttribute("aria-label", bgm.enabled ? "关闭背景音乐" : "开启背景音乐");
  const icon = button.querySelector("span");
  if (icon) icon.textContent = bgm.enabled ? "♪" : "♫";
}

function setHash(resultKey) {
  const url = new URL(window.location.href);
  url.searchParams.set("result", resultKey);
  window.history.replaceState({}, "", url);
}

function clearHash() {
  const url = new URL(window.location.href);
  url.searchParams.delete("result");
  window.history.replaceState({}, "", url.pathname + url.search);
}

function iconSvg(name) {
  const icons = {
    hanger: '<svg viewBox="0 0 32 32"><path d="M16 9c0-3.2 4.2-3.5 4.2-.5 0 2.8-4.2 3.2-4.2 6.5"/><path d="M16 15 5 24.5c-.9.8-.4 2.5.9 2.5h20.2c1.3 0 1.8-1.7.9-2.5L16 15Z"/></svg>',
    headphone: '<svg viewBox="0 0 32 32"><path d="M6 17a10 10 0 0 1 20 0"/><path d="M6 17v4a4 4 0 0 0 4 4h1v-8H9a3 3 0 0 0-3 3"/><path d="M26 17v4a4 4 0 0 1-4 4h-1v-8h2a3 3 0 0 1 3 3"/></svg>',
    bag: '<svg viewBox="0 0 32 32"><path d="M8 12h16l-1.4 15H9.4L8 12Z"/><path d="M12 12a4 4 0 0 1 8 0"/></svg>',
  };
  return icons[name];
}

function renderStart() {
  clearHash();
  app.innerHTML = `
    <section class="screen start-screen">
      ${renderMusicButton()}
      <div class="stage">
        <div class="start-visual" aria-hidden="true">
          <span class="motion-line line-pink" style="--dx:-90px;--dy:-35px;--rot:28deg"></span>
          <span class="motion-line line-blue" style="--dx:90px;--dy:-22px;--rot:-32deg"></span>
          <span class="motion-line line-yellow" style="--dx:0;--dy:90px;--rot:88deg"></span>
          <div class="da-mark"><strong>搭</strong></div>
        </div>
        <div class="start-copy">
          <h1>测测你的<br />三福潮趣搭子</h1>
          <p>风格、情绪、生活，<br />你最容易和哪一种有趣搭上？</p>
          <div class="start-actions">
            <button class="primary-btn" data-action="start">开始测试</button>
          </div>
        </div>
        <footer class="brand">三福 SANFU<span>有搭，才有趣</span></footer>
      </div>
    </section>
  `;
}

function renderQuestion() {
  const current = questions[state.index];
  const percent = Math.round((state.index / questions.length) * 100);
  app.innerHTML = `
    <section class="screen question-screen">
      ${renderMusicButton()}
      <div class="float-icons" aria-hidden="true">
        <span class="float-icon">${iconSvg("hanger")}</span>
        <span class="float-icon">${iconSvg("headphone")}</span>
        <span class="float-icon">${iconSvg("bag")}</span>
      </div>
      <div class="stage">
        <div class="topbar">
          <div class="progress-meta">
            <span>正在寻找你的潮趣搭子</span>
            <span>${state.index + 1}/${questions.length}</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="--progress:${percent}%"></div></div>
          <div class="progress-meta"><span>${state.index === 4 ? "马上搭上你的结果" : `已搭上 ${percent}%`}</span></div>
        </div>
        <section class="question-block">
          <h2>${current.text}</h2>
          <div class="options">
            ${current.options
              .map(
                ([letter, text, type], idx) => `
                  <button class="option" data-type="${type}" style="--accent:${accentOrder[idx]}">
                    <span class="option-letter">${letter}</span>
                    <span class="option-text">${text}</span>
                  </button>
                `,
              )
              .join("")}
          </div>
        </section>
        <footer class="brand">三福 SANFU<span>有搭，才有趣</span></footer>
      </div>
    </section>
  `;
}

function renderLoading() {
  const lines = [
    "正在生成你的搭子体质……",
    "正在匹配你的潮趣关键词……",
    "正在把今天搭得更有趣……",
  ];
  app.innerHTML = `
    <section class="screen loading-screen">
      ${renderMusicButton()}
      <div class="stage">
        <div class="spinner-visual" aria-hidden="true">
          <span class="orbit one"></span>
          <span class="orbit two"></span>
          <span class="orbit three"></span>
          <div class="loading-da">搭</div>
        </div>
        <div class="loading-copy">
          <h2>正在生成结果</h2>
          <p id="loadingLine">${lines[0]}</p>
        </div>
        <footer class="brand">三福 SANFU<span>有搭，才有趣</span></footer>
      </div>
    </section>
  `;
  let i = 0;
  const timer = window.setInterval(() => {
    i += 1;
    const line = document.querySelector("#loadingLine");
    if (line) line.textContent = lines[i % lines.length];
  }, 520);
  window.setTimeout(() => {
    window.clearInterval(timer);
    renderResult(calculateResult());
  }, 1600);
}

function calculateResult() {
  if (state.scores.all >= 3) return "all";
  const keys = ["style", "mood", "life"];
  const max = Math.max(...keys.map((key) => state.scores[key]));
  const tied = keys.filter((key) => state.scores[key] === max);
  if (tied.length === 1) return tied[0];
  const latest = [...state.picks].reverse().find((pick) => tied.includes(pick));
  return latest || tied[0];
}

function renderVisual(resultKey) {
  const aria = `${results[resultKey].type}专属插画`;
  if (resultKey === "all") {
    return `
      <div class="result-visual allround-visual" role="img" aria-label="${aria}">
        <span class="fusion-line p"></span>
        <span class="fusion-line b"></span>
        <span class="fusion-line y"></span>
        <span class="all-glow"></span>
        <span class="all-copy">全都能搭</span>
        <span class="all-icon all-style"><i></i><b></b></span>
        <span class="all-icon all-mood"><i></i></span>
        <span class="all-icon all-life"><i></i></span>
        <span class="all-dot d1"></span>
        <span class="all-dot d2"></span>
        <strong>搭</strong>
        <span class="mini-tag">搭·全能</span>
      </div>
    `;
  }
  if (resultKey === "style") {
    return `
      <div class="result-visual visual-style" role="img" aria-label="${aria}">
        <span class="shelf"></span>
        <span class="lace one"></span>
        <span class="lace two"></span>
        <span class="spark s1"></span>
        <span class="spark s2"></span>
        <span class="shoe left"><i></i><b></b></span>
        <span class="shoe right"><i></i><b></b></span>
        <span class="mini-tag">搭·风格</span>
      </div>
    `;
  }
  if (resultKey === "mood") {
    return `
      <div class="result-visual visual-mood" role="img" aria-label="${aria}">
        <span class="bubble b1">♪</span>
        <span class="bubble b2">♡</span>
        <span class="earbud e1"></span>
        <span class="earbud e2"></span>
        <span class="cord"></span>
        <span class="smile"></span>
        <span class="mini-tag">搭·情绪</span>
      </div>
    `;
  }
  return `
    <div class="result-visual visual-life" role="img" aria-label="${aria}">
      <span class="route"></span>
      <span class="bag bag-a"><i></i></span>
      <span class="bag bag-b"><i></i></span>
      <span class="hand h1"></span>
      <span class="hand h2"></span>
      <span class="tile t1"></span>
      <span class="tile t2"></span>
      <span class="mini-tag">搭·生活</span>
    </div>
  `;
}

function renderResult(resultKey) {
  const result = results[resultKey];
  setHash(resultKey);
  app.innerHTML = `
    <section class="screen result-screen" style="--result-bg:${result.bg}">
      ${renderMusicButton()}
      <div class="stage">
        ${renderVisual(resultKey)}
        <section class="result-copy">
          <h1>你是「${result.type}」</h1>
          <p>${result.text}</p>
          <div class="tags">
            ${result.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
          <div class="slogan">${result.slogan}</div>
          <div class="result-actions">
            <button class="primary-btn" data-action="share">${result.cta}</button>
            <button class="ghost-btn" data-action="visit">去三福搭一搭</button>
          </div>
          <div class="small-actions">
            <button class="link-btn" data-action="restart">重新测试</button>
            <button class="link-btn" data-action="copy">复制结果链接</button>
          </div>
        </section>
        <footer class="brand">三福 SANFU<span>有搭，才有趣</span></footer>
      </div>
    </section>
  `;
}

function chooseOption(button) {
  const type = button.dataset.type;
  button.classList.add("selected");
  bgm.chime();
  state.scores[type] += 1;
  state.picks.push(type);
  window.setTimeout(() => {
    state.index += 1;
    if (state.index < questions.length) {
      renderQuestion();
    } else {
      renderLoading();
    }
  }, 360);
}

function restart() {
  state.index = 0;
  state.scores = { style: 0, mood: 0, life: 0, all: 0 };
  state.picks = [];
  renderStart();
}

function showToast(message) {
  const old = document.querySelector(".toast");
  if (old) old.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 1800);
}

async function copyResultLink() {
  const resultKey = new URL(window.location.href).searchParams.get("result") || calculateResult();
  try {
    await navigator.clipboard.writeText(getResultUrl(resultKey));
    showToast("结果链接已复制");
  } catch {
    showToast("可直接复制浏览器地址分享");
  }
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  let line = "";
  for (const char of text) {
    const testLine = line + char;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = char;
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, x, y);
  return y;
}

async function generateShareCard() {
  const resultKey = new URL(window.location.href).searchParams.get("result") || calculateResult();
  const result = results[resultKey];
  const canvas = document.querySelector("#shareCanvas");
  const ctx = canvas.getContext("2d");
  const shareUrl = getResultUrl(resultKey);

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.direction = "ltr";
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = result.bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(255,255,255,.28)";
  ctx.beginPath();
  ctx.arc(110, 120, 180, 0, Math.PI * 2);
  ctx.arc(820, 260, 220, 0, Math.PI * 2);
  ctx.fill();

  drawShareVisual(ctx, resultKey);

  ctx.fillStyle = "#13233a";
  ctx.textAlign = "left";
  ctx.font = "900 48px sans-serif";
  ctx.fillText(`我是${result.type}`, 90, 960);
  ctx.font = "800 34px sans-serif";
  wrapText(ctx, result.slogan, 90, 1022, 500, 48);
  ctx.font = "700 26px sans-serif";
  wrapText(ctx, "我测出了我的三福潮趣搭子类型，你也来测测？", 90, 1088, 500, 38);
  drawQrCode(ctx, shareUrl, 670, 982, 140);
  ctx.font = "900 28px sans-serif";
  ctx.fillText("三福 SANFU", 90, 1155);
  ctx.font = "800 21px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("扫码测一测", 740, 1155);

  const link = document.createElement("a");
  link.download = `三福${result.type}分享卡.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast("分享卡已生成");
}

function drawQrCode(ctx, text, x, y, size) {
  ctx.save();
  roundRect(ctx, x - 10, y - 10, size + 20, size + 38, 22);
  ctx.fillStyle = "rgba(255, 250, 242, 0.86)";
  ctx.fill();

  if (!window.qrcode) {
    ctx.fillStyle = "#13233a";
    ctx.textAlign = "center";
    ctx.font = "800 18px sans-serif";
    wrapText(ctx, "复制链接分享", x + size / 2, y + 58, size, 28);
    ctx.restore();
    return;
  }

  const qr = window.qrcode(0, "M");
  qr.addData(text);
  qr.make();
  const count = qr.getModuleCount();
  const quiet = 4;
  const cell = size / (count + quiet * 2);

  ctx.fillStyle = "#fffaf2";
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = "#13233a";
  for (let row = 0; row < count; row += 1) {
    for (let col = 0; col < count; col += 1) {
      if (qr.isDark(row, col)) {
        ctx.fillRect(x + (col + quiet) * cell, y + (row + quiet) * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }
  ctx.restore();
}

function drawShareVisual(ctx, resultKey) {
  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  roundRect(ctx, 165, 112, 570, 760, 42);
  ctx.clip();
  const grad = ctx.createLinearGradient(165, 112, 735, 872);
  const palettes = {
    style: ["#ffdbe4", "#f58fac", "#fff4f7"],
    mood: ["#d7edff", "#78bced", "#fff6df"],
    life: ["#fff3bd", "#ffd55c", "#f8a7bd"],
    all: ["#f79aae", "#7bb8e9", "#ffd86b"],
  };
  const [a, b, c] = palettes[resultKey];
  grad.addColorStop(0, a);
  grad.addColorStop(0.55, b);
  grad.addColorStop(1, c);
  ctx.fillStyle = grad;
  ctx.fillRect(165, 112, 570, 760);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (resultKey === "style") {
    drawRoundedLine(ctx, 260, 430, 640, 430, 18, "#ffffff");
    drawRoundedLine(ctx, 330, 520, 570, 390, 16, "#f36c91");
    drawRoundedLine(ctx, 330, 390, 570, 520, 16, "#ffffff");
    drawShoe(ctx, 238, 542, -12, "#ffffff", "#f36c91");
    drawShoe(ctx, 540, 542, 12, "#ffffff", "#f36c91");
    ctx.fillStyle = "#13233a";
    ctx.font = "900 54px sans-serif";
    ctx.fillText("小细节", 250, 268);
    ctx.fillText("搭出彩", 250, 334);
  } else if (resultKey === "mood") {
    drawRoundedLine(ctx, 312, 350, 312, 610, 16, "#ffffff");
    drawRoundedLine(ctx, 588, 350, 588, 610, 16, "#ffffff");
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.arc(450, 480, 138, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
    drawEarbud(ctx, 312, 350, "#ffffff", "#79b9e9");
    drawEarbud(ctx, 588, 350, "#ffffff", "#79b9e9");
    ctx.fillStyle = "#13233a";
    ctx.font = "900 54px sans-serif";
    ctx.fillText("刚好", 255, 272);
    ctx.fillText("同频", 255, 338);
  } else if (resultKey === "life") {
    drawRoundedLine(ctx, 275, 330, 625, 610, 14, "#f59ab2");
    drawRoundedLine(ctx, 630, 330, 275, 610, 14, "#ffbf37");
    drawBag(ctx, 255, 414, "#fff0ad", "#13233a");
    drawBag(ctx, 500, 414, "#ffc0cf", "#13233a");
    ctx.fillStyle = "#13233a";
    ctx.font = "900 54px sans-serif";
    ctx.fillText("今天", 250, 272);
    ctx.fillText("一起逛", 250, 338);
  } else {
    drawRoundedLine(ctx, 240, 570, 660, 330, 26, "#f36c91");
    drawRoundedLine(ctx, 238, 334, 662, 574, 26, "#59aee9");
    drawRoundedLine(ctx, 450, 246, 450, 692, 26, "#ffc53f");
    drawShoe(ctx, 242, 612, -12, "#fffaf2", "#f36c91");
    drawEarbud(ctx, 620, 352, "#fffaf2", "#59aee9");
    drawBag(ctx, 532, 574, "#fff2a8", "#13233a");
    ctx.fillStyle = "rgba(255,255,255,.68)";
    roundRect(ctx, 310, 362, 280, 210, 34);
    ctx.fill();
    ctx.fillStyle = "#13233a";
    ctx.textAlign = "left";
    ctx.font = "900 54px sans-serif";
    ctx.fillText("全都", 250, 268);
    ctx.fillText("能搭", 250, 334);
    ctx.textAlign = "center";
    ctx.font = "900 150px sans-serif";
    ctx.fillText("搭", 450, 518);
    ctx.textAlign = "left";
  }
  ctx.restore();
}

function drawRoundedLine(ctx, x1, y1, x2, y2, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function drawShoe(ctx, x, y, rotate, fill, accent) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((rotate * Math.PI) / 180);
  ctx.fillStyle = fill;
  roundRect(ctx, 0, 0, 150, 78, 28);
  ctx.fill();
  ctx.fillStyle = accent;
  roundRect(ctx, 100, 14, 34, 22, 10);
  ctx.fill();
  ctx.strokeStyle = "#13233a";
  ctx.lineWidth = 4;
  drawRoundedLine(ctx, 30, 25, 80, 25, 4, "#13233a");
  drawRoundedLine(ctx, 38, 42, 88, 42, 4, "#13233a");
  ctx.restore();
}

function drawEarbud(ctx, x, y, fill, accent) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(x, y, 18, 0, Math.PI * 2);
  ctx.fill();
}

function drawBag(ctx, x, y, fill, ink) {
  ctx.fillStyle = fill;
  roundRect(ctx, x, y, 150, 190, 18);
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(x + 75, y + 12, 42, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = ink;
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      roundRect(ctx, x + 44 + col * 26, y + 88 + row * 28, 14, 14, 4);
      ctx.fill();
    }
  }
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

app.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "start") {
    bgm.start();
    restart();
    renderQuestion();
    return;
  }
  if (action === "music") {
    bgm.toggle();
    return;
  }
  if (action === "restart") {
    restart();
    return;
  }
  if (action === "copy") {
    copyResultLink();
    return;
  }
  if (action === "share") {
    generateShareCard();
    return;
  }
  if (action === "visit") {
    window.location.href = sanfuOfficialUrl;
    return;
  }
  if (button.classList.contains("option") && !button.classList.contains("selected")) {
    chooseOption(button);
  }
});

const resultFromUrl = new URL(window.location.href).searchParams.get("result");
if (results[resultFromUrl]) {
  renderResult(resultFromUrl);
} else {
  renderStart();
}
