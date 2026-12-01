const designStage = document.querySelector("#design-stage");
if (designStage) {
  const buttons = [...document.querySelectorAll("[data-design]")];
  const panels = [...designStage.querySelectorAll("[data-play-panel]")];

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const selected = button.dataset.design;
      for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
      for (const panel of panels) panel.hidden = panel.dataset.playPanel !== selected;
    });
  }
}

const sectionNav = document.querySelector(".case-nav");
if (sectionNav) {
  const links = [...sectionNav.querySelectorAll("a")];
  const sections = links.map((link) => document.querySelector(link.hash));
  let pending = false;

  const updateLocation = () => {
    pending = false;
    const threshold = sectionNav.offsetHeight + 96;
    const active = sections.findLastIndex((section) => section.getBoundingClientRect().top <= threshold);
    for (const [index, link] of links.entries()) {
      if (index === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  };

  window.addEventListener("scroll", () => {
    if (!pending) requestAnimationFrame(updateLocation);
    pending = true;
  }, { passive: true });
  window.addEventListener("pageshow", updateLocation);
}

const caseVideo = document.querySelector("[data-tower-film]");
if (caseVideo) {
  document.querySelector("[data-play-tower]").addEventListener("click", () => {
    caseVideo.play().catch(() => {});
  });
}
function recordTowerVisit() {
  try {
    const key = "play-islands:watched:1";
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    const watched = new Set(Array.isArray(saved) ? saved : []);
    watched.add("tower");
    localStorage.setItem(key, JSON.stringify([...watched]));
  } catch {
    // Watching the film remains available with local storage disabled.
  }
}
recordTowerVisit();
