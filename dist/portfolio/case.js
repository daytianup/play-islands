(() => {
  const app = document.querySelector("#work-case");
  const games = window.playIslandCases;
  const gameId = new URLSearchParams(location.search).get("game");
  const game = games[gameId];
  const text = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
  const caseHref = (id) => id === "tower" ? "tower.html" : "case.html?game=" + encodeURIComponent(id);
  const number = new Intl.NumberFormat("zh-CN", {maximumFractionDigits: 2});

  if (!game) {
    app.innerHTML = '<section class="shell case-section"><h1>找不到这款游戏</h1><p><a href="./">回到作品目录</a></p></section>';
    return;
  }
  document.title = game.name + " · 放映群岛";
  document.body.dataset.theme = game.theme;
  document.body.dataset.case = gameId;
  try {
    const key = "play-islands:watched:1";
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    const visited = new Set(Array.isArray(saved) ? saved : []);
    visited.add(gameId);
    localStorage.setItem(key, JSON.stringify([...visited]));
  } catch {
    // The case still works when local storage is disabled.
  }

  const {film, mechanic, metrics, related = []} = game;
  const {embed, footage = []} = mechanic;
  const timeline = mechanic.timeline || game.timeline || [];
  const topStat = metrics.stats[0];
  const links = [
    film && ["#film", film.nav || "实景"],
    ["#mechanic", embed ? "踏板" : "玩法"],
    footage.length && ["#footage", "实机"],
    ["#game-results", "成绩"],
  ].filter(Boolean);
  const tower = {name: "这桌通天了！", label: "巨物跑酷", hero: "media/tower-hero.jpg"};
  const preview = (id) => id === "tower" ? tower : games[id];

  function resultBars(chart) {
    if (!chart?.rows?.length) return "";
    const max = chart.max || Math.max(...chart.rows.map(({value}) => Number(value)));
    const rows = chart.rows.map((row) => `
      <li class="result-bar${row.reference ? " is-reference" : ""}">
        <div><span>${text(row.label)}</span><strong>${number.format(row.value)}</strong></div>
        <div class="result-bar-track" aria-hidden="true"><i style="--bar:${Math.min(100, Math.max(0, row.value / max * 100))}%"></i></div>
      </li>`).join("");
    return `<figure class="case-bars"><figcaption><strong>${text(chart.title)}</strong><small>${text(chart.unit)}</small></figcaption><ul>${rows}</ul></figure>`;
  }

  function timelineCards() {
    if (!timeline.length) return "";
    return `<div class="case-timeline">
      <h3>${text(mechanic.timelineTitle || "一路怎么玩")}</h3>
      <ol style="--steps:${Math.min(timeline.length, 4)}">${timeline.map((step) => `
        <li>${step.image ? `<img src="${text(step.image)}" alt="${text(step.alt)}" loading="lazy" decoding="async">` : ""}
          <div><strong>${text(step.label)}</strong><p>${text(step.text)}</p></div>
        </li>`).join("")}</ol>
    </div>`;
  }

  function gameplayFootage() {
    if (!footage.length) return "";
    return `<section id="footage" class="case-footage" aria-labelledby="footage-title">
      <h3 id="footage-title">实机踏板</h3>
      <div class="case-footage-grid">${footage.map((clip) => `
        <figure>
          <video controls playsinline preload="none" src="${text(clip.src)}" poster="${text(clip.poster)}" aria-label="${text(clip.label)}实机片段"></video>
          <figcaption>${text(clip.label)}</figcaption>
        </figure>`).join("")}</div>
    </section>`;
  }

  function relatedCards() {
    if (!related.length) return "";
    return `<section class="shell case-next" aria-label="相关案例">
      <h2>接着逛</h2>
      <div>${related.map((item) => {
        const next = preview(item.id);
        if (!next) return "";
        return `<a href="${caseHref(item.id)}" class="next-case">
          <img src="${text(next.hero)}" alt="" loading="lazy">
          <span><strong>${text(next.name)}</strong><small>${text(item.label || next.label)}</small></span>
        </a>`;
      }).join("")}</div>
    </section>`;
  }

  app.innerHTML = `
    <section class="work-hero" aria-labelledby="game-title">
      <img class="work-hero-art" src="${text(game.hero)}" alt="" fetchpriority="high">
      <div class="shell work-hero-body">
        <div class="work-hero-copy">
          <p class="eyebrow"><span></span>${text(game.label)}${game.english ? " / " + text(game.english) : ""}</p>
          <h1 id="game-title">${text(game.name)}</h1>
          <p class="work-headline">${text(game.heading)}</p>
          <div class="hero-actions">
            <a class="solid-button" href="#mechanic">${embed ? "踩一下" : "看玩法"}</a>
            ${film ? `<a class="outline-button" href="#film" data-film-link>${text(film.action || "播放短片")}</a>` : '<a class="outline-button" href="#game-results">看成绩</a>'}
          </div>
        </div>
        ${topStat ? `<div class="work-hero-number"><strong>${text(topStat.value)}</strong><span>${text(topStat.label)}</span><small>${text(topStat.note)}</small></div>` : ""}
      </div>
    </section>
    <nav class="case-nav" aria-label="案例章节"><div class="shell case-nav-inner">
      ${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}
      <a class="case-nav-back" href="./#works">全部作品</a>
    </div></nav>
    <section class="shell work-summary ${film ? "has-film" : ""}"${film ? ' id="film"' : ""}>
      <div>
        <h2>${text(game.lead)}</h2>
      </div>
      ${film ? `<figure class="case-film"><video controls playsinline preload="none" src="${text(film.src)}" poster="${text(film.poster || game.hero)}" aria-label="${text(game.name)}短片"></video><figcaption>${text(film.caption || "游戏实景")}</figcaption></figure>` : ""}
    </section>
    <section id="mechanic" class="work-play">
      <div class="shell case-section">
        <div class="section-heading work-section-heading"><h2>${text(mechanic.title)}</h2>${mechanic.intro ? `<p>${text(mechanic.intro)}</p>` : ""}</div>
        ${embed ? `<iframe class="case-pad-frame" title="${text(embed.title)}" src="${text(embed.src)}" loading="lazy" allow="autoplay"></iframe>` : `
          <div class="work-choice" role="group" aria-label="${text(mechanic.title)}">
            ${mechanic.controls.map((item, index) => `<button type="button" data-choice="${index}" aria-pressed="false" aria-controls="work-play-panel">${text(item.label)}</button>`).join("")}
          </div>
          <div id="work-play-panel" class="work-play-panel"></div>`}
        ${gameplayFootage()}
        ${timelineCards()}
      </div>
    </section>
    <section id="game-results" class="shell case-section work-results">
      <div class="section-heading work-section-heading"><h2>${text(metrics.title || "上线成绩")}</h2><p>${text(metrics.caption)}</p></div>
      <div class="work-result-grid ${metrics.bars ? "has-bars" : ""}">
        <dl class="work-stats">${metrics.stats.map(({value,label,note}) => `<div><dt>${text(label)}</dt><dd><strong>${text(value)}</strong><small>${text(note)}</small></dd></div>`).join("")}</dl>
        ${resultBars(metrics.bars)}
      </div>
    </section>
    ${relatedCards()}
  `;

  const buttons = [...app.querySelectorAll("[data-choice]")];
  const panel = app.querySelector("#work-play-panel");
  let activeIndex = -1;

  function selectChoice(index) {
    if (activeIndex === index) return;
    activeIndex = index;
    const choice = mechanic.controls[index];
    const media = choice.video;
    buttons.forEach((button, position) => button.setAttribute("aria-pressed", String(index === position)));
    for (const playing of panel.querySelectorAll("video, audio")) playing.pause();
    panel.innerHTML = `
      <figure class="work-play-frame">
        <img src="${text(choice.image || game.hero)}" alt="${text(choice.alt)}" decoding="async">
        ${media ? `<button type="button" data-clip class="clip-button"><i class="play-icon" aria-hidden="true"></i>${text(media.label || "播放这一段")}</button>` : ""}
        ${choice.note || media?.caption ? `<figcaption>${text(choice.note || media.caption)}</figcaption>` : ""}
      </figure>
      <div class="work-play-copy">
        <h3>${text(choice.title)}</h3>
        <p>${text(choice.body)}</p>
        ${choice.points?.length ? `<dl>${choice.points.map(({label, text: body}) => `<div><dt>${text(label)}</dt><dd>${text(body)}</dd></div>`).join("")}</dl>` : ""}
        ${choice.audio ? `<button type="button" data-sound class="sound-button"><i class="play-icon" aria-hidden="true"></i>${text(choice.audio.label || "听一下")}</button><audio src="${text(choice.audio.src)}" preload="none"></audio>` : ""}
      </div>`;
    const clipButton = panel.querySelector("[data-clip]");
    clipButton?.addEventListener("click", () => {
      const video = Object.assign(document.createElement("video"), {
        src: media.src, poster: media.poster || choice.image || game.hero,
        controls: true, playsInline: true, preload: "none",
      });
      video.setAttribute("aria-label", media.label || choice.title);
      clipButton.previousElementSibling.replaceWith(video);
      if (media.caption) {
        const figure = clipButton.closest("figure");
        const caption = figure.querySelector("figcaption") || figure.appendChild(document.createElement("figcaption"));
        caption.textContent = media.caption;
      }
      clipButton.remove();
      video.focus();
      video.play().catch(() => {});
    });
    const soundButton = panel.querySelector("[data-sound]");
    if (soundButton) {
      const sound = panel.querySelector("audio");
      const label = soundButton.textContent.trim();
      const updateLabel = () => {
        soundButton.lastChild.textContent = sound.paused ? label : "暂停声音";
        soundButton.setAttribute("aria-pressed", String(!sound.paused));
      };
      soundButton.addEventListener("click", () => {
        if (!sound.paused) sound.pause();
        else {
          sound.currentTime = 0;
          sound.play().catch(() => {});
        }
      });
      for (const event of ["play", "pause", "ended"]) sound.addEventListener(event, updateLabel);
      updateLabel();
    }
  }

  for (const [index, button] of buttons.entries()) {
    button.addEventListener("click", () => selectChoice(index));
    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const step = event.key === "ArrowRight" ? 1 : -1;
      const next = (index + step + buttons.length) % buttons.length;
      selectChoice(next);
      buttons[next].focus();
    });
  }
  if (buttons.length) selectChoice(0);
  const padFrame = app.querySelector(".case-pad-frame");
  if (padFrame) {
    window.addEventListener("message", (event) => {
      if (event.source !== padFrame.contentWindow || event.origin !== location.origin) return;
      const {type, height} = event.data || {};
      if (type === "snack-pads:resize" && Number.isFinite(height) && height >= 220 && height <= 1500) {
        padFrame.style.height = `${Math.ceil(height)}px`;
      }
    });
    app.addEventListener("play", ({target}) => {
      for (const video of app.querySelectorAll("video")) if (video !== target) video.pause();
    }, true);
  }
  const filmLink = app.querySelector("[data-film-link]");
  filmLink?.addEventListener("click", () => app.querySelector(".case-film video").play().catch(() => {}));
  const sections = [...app.querySelectorAll('.case-nav a[href^="#"]')].map((link) => ({
    link, panel: document.querySelector(link.hash),
  }));
  let scrollPending = false;
  function highlightSection() {
    scrollPending = false;
    const active = sections.findLastIndex(({panel}) => panel.getBoundingClientRect().top <= 120);
    sections.forEach(({link}, index) => {
      if (index === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", () => {
    if (scrollPending) return;
    scrollPending = true;
    requestAnimationFrame(highlightSection);
  }, {passive: true});
  highlightSection();
})();
