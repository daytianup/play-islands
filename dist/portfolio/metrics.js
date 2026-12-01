(() => {
  const root = document.getElementById("tower-metrics");
  if (!root) return;

  const periodAverage = 467;
  const platformAverage = 246.7;
  const runwayMax = 500;
  const launchMax = 3200;
  const formatNumber = new Intl.NumberFormat("zh-CN");

  function runway(label, value, variant) {
    return `
      <li class="tower-metrics__runway">
        <div class="tower-metrics__runway-label">
          <span>${label}</span>
          <strong>${formatNumber.format(value)}</strong>
        </div>
        <div class="tower-metrics__track" aria-hidden="true">
          <span class="tower-metrics__bar tower-metrics__bar--${variant}" style="--bar-size: ${value * 100 / runwayMax}%"></span>
        </div>
      </li>`;
  }

  function launchColumn(date, label, value, variant) {
    return `
      <li class="tower-metrics__launch-item">
        <div class="tower-metrics__launch-label">
          <time datetime="2026-10-${date}">10/${date}</time>
          <span>${label}</span>
        </div>
        <div class="tower-metrics__column-plot">
          <div class="tower-metrics__bar tower-metrics__bar--${variant}" style="--bar-size: ${value * 100 / launchMax}%">
            <strong>${formatNumber.format(value)}</strong>
          </div>
        </div>
      </li>`;
  }

  root.classList.add("tower-metrics");
  root.innerHTML = `
    <div class="tower-metrics__tabs" role="tablist" aria-label="活跃 UV 数据视图">
      <button type="button" id="tower-metrics-comparison-tab" role="tab" aria-controls="tower-metrics-comparison" aria-selected="true">同期对比</button>
      <button type="button" id="tower-metrics-launch-tab" role="tab" aria-controls="tower-metrics-launch" aria-selected="false" tabindex="-1">首发两天</button>
    </div>
    <div class="tower-metrics__panel" id="tower-metrics-comparison" role="tabpanel" aria-labelledby="tower-metrics-comparison-tab" tabindex="0">
      <figure class="tower-metrics__figure">
        <figcaption class="tower-metrics__caption">
          <div>
            <p class="tower-metrics__metric">日均活跃 UV</p>
            <p class="tower-metrics__period">2026.10.17–11.30 · 45 天</p>
          </div>
          <div class="tower-metrics__ratio">
            <strong>${(periodAverage / platformAverage).toFixed(2)}×</strong>
            <span>平台同期均值</span>
          </div>
        </figcaption>
        <ul class="tower-metrics__runways" role="list">
          ${runway("这桌通天了", periodAverage, "game")}
          ${runway("平台同期均值", platformAverage, "reference")}
        </ul>
        <div class="tower-metrics__scale" aria-hidden="true">
          <span>0</span><span>125</span><span>250</span><span>375</span><span>500</span>
        </div>
      </figure>
    </div>
    <div class="tower-metrics__panel" id="tower-metrics-launch" role="tabpanel" aria-labelledby="tower-metrics-launch-tab" tabindex="0" hidden>
      <figure class="tower-metrics__figure">
        <figcaption class="tower-metrics__caption">
          <div>
            <p class="tower-metrics__metric">首发活跃 UV</p>
            <p class="tower-metrics__period">2026.10.17–10.18</p>
          </div>
        </figcaption>
        <div class="tower-metrics__columns">
          <div class="tower-metrics__vertical-scale" aria-hidden="true">
            <span>3,200</span><span>2,400</span><span>1,600</span><span>800</span><span>0</span>
          </div>
          <ul class="tower-metrics__launch-days" role="list">
            ${launchColumn(17, "首发峰值", 2982, "game")}
            ${launchColumn(18, "次日活跃", 2721, "launch")}
          </ul>
        </div>
      </figure>
    </div>`;

  const tablist = root.querySelector('[role="tablist"]');
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));

  function activateTab(index) {
    tabs.forEach((tab, tabIndex) => {
      const active = index === tabIndex;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[tabIndex].hidden = !active;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(index));
    tab.addEventListener("keydown", event => {
      const nextTabs = {
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!Object.hasOwn(nextTabs, event.key)) return;

      event.preventDefault();
      const nextIndex = nextTabs[event.key];
      activateTab(nextIndex);
      tabs[nextIndex].focus();
    });
  });
})();
