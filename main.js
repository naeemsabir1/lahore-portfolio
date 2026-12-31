/* Naeem Sabir | Web Technologies portfolio */
const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const icons = {
  download: "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
  folder: "M2 6V4h8l2 3h10v13H2z",
  mail: "M2 5h20v14H2zM2 6l10 8 10-8",
  search: "M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
  close: "M5 5l14 14M19 5 5 19",
  menu: "M2 5h20M2 12h20M2 19h20",
  pause: "M8 5v14M16 5v14",
  play: "M6 4v16l13-8z",
  out: "M5 19 19 5M6 5h13v13",
  up: "M12 21V3m-7 7 7-7 7 7",
};
function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[name]}"/></svg>`;
}
all("[data-icon]").forEach((i) => (i.outerHTML = icon(i.dataset.icon)));

// The reduced motion preference also sets the initial state of the sky control.
const motion = $(".motion");
function pauseSky(paused) {
  document.body.classList.toggle("paused", paused);
  motion.innerHTML = icon(paused ? "play" : "pause");
  motion.title = paused ? "Play animation" : "Pause animation";
  motion.setAttribute("aria-label", motion.title);
}
pauseSky(matchMedia("(prefers-reduced-motion: reduce)").matches);
motion.onclick = () => pauseSky(!document.body.classList.contains("paused"));
for (let n = 1; n <= 48; n++) {
  const star = document.createElement("b");
  star.style.cssText = `left:${(n * 37.31) % 98}%;top:${((n * 13.86) % 47) + 9}%;animation-delay:-${n * 0.37}s`;
  $(".sky").append(star);
}
const menu = $("#menu"),
  nav = $("nav");
function toggle(open) {
  menu.setAttribute("aria-expanded", open);
  menu.innerHTML = icon(open ? "close" : "menu");
  nav.classList.toggle("open", open);
}
menu.onclick = (e) => {
  e.stopPropagation();
  toggle(!nav.classList.contains("open"));
  if (nav.classList.contains("open")) nav.querySelector("a").focus();
};
document.addEventListener("click", (e) => {
  if (nav.classList.contains("open")) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
document.addEventListener("focusin", (e) => {
  if (nav.classList.contains("open") && !e.target.closest("nav,#menu"))
    toggle(false);
});
matchMedia("(max-width: 940px)").addEventListener("change", () =>
  toggle(false),
);
const links = all("nav a");
function track() {
  $("header").classList.toggle("solid", scrollY > 25);
  // The last section may never reach the header. Keep it active as errors resize the form.
  const contactTop = $("#contact").getBoundingClientRect().top;
  const atContact =
    contactTop < innerHeight * 0.4 ||
    window.innerHeight + scrollY >= document.documentElement.scrollHeight - 3;
  const active = atContact
    ? links.at(-1)
    : links.findLast((a) => $(a.hash).getBoundingClientRect().top < 135) ||
      links[0];
  if (!active.hasAttribute("aria-current")) {
    links.forEach((a) => a.removeAttribute("aria-current"));
    active.setAttribute("aria-current", "location");
  }
}
addEventListener("scroll", track, { passive: true });
addEventListener("resize", track);
new ResizeObserver(track).observe($("main"));
track();

// Each card and its case study share a single project record.
$("#cards").innerHTML = projects
  .map(
    (p, i) => `<article class="card">
<div role="img" aria-label="${p.alt}" class="cover cover${i}"></div>
<div class="description"><div class="row"><h3>${p.title}</h3><small>Working demo</small></div>
<p>${p.description}</p>
<div class="tech">${p.tech}</div>
<a class="inspect" href="#project-${p.id}" data-open="${p.id}" aria-label="Inspect project and case study for ${p.title}" aria-haspopup="dialog">Inspect project &amp; case study ${icon("out")}</a></div></article>`,
  )
  .join("");
const categories = all(".filters [aria-pressed]"),
  search = $("#searchBox input");
let category = "All";
function filter(value) {
  category = value;
  $("#count").classList.add("sr");
  categories.forEach((b) =>
    b.setAttribute("aria-pressed", b.textContent === category),
  );
  let total = 0;
  all(".card").forEach((el, i) => {
    const p = projects[i];
    const show =
      (category === "All" || category === p.type) &&
      el.textContent.toLowerCase().includes(search.value.trim().toLowerCase());
    el.hidden = !show;
    if (show) total++;
  });
  $("#empty").hidden = total !== 0;
  $("#count").textContent =
    total + (total === 1 ? " project visible" : " projects visible");
}
categories.forEach((b) => (b.onclick = () => filter(b.textContent)));
search.oninput = () => filter(category);
$("#searchToggle").onclick = () => {
  const box = $("#searchBox");
  box.hidden = !box.hidden;
  $("#searchToggle").setAttribute("aria-expanded", !box.hidden);
  if (box.hidden) {
    search.value = "";
    filter(category);
  } else search.focus();
};
$("#empty button").onclick = () => {
  search.value = "";
  filter("All");
  categories[0].focus();
};
const dialog = $("dialog");
const defaultTitle = document.title;
let cleanup;
let returnTo;
function restoreTrigger() {
  if (!returnTo) return;
  const { trigger, top } = returnTo;
  returnTo = null;
  window.scrollTo({ top, behavior: "instant" });
  trigger.focus({ preventScroll: true });
}
function inspect(id) {
  const p = projects.find((item) => item.id === id);
  document.title = p.title + " | Project and case study | Naeem Sabir";
  $("#projectTitle").textContent = p.title;
  $("#app").innerHTML = p.html;
  $("#study").innerHTML = `<h3>Case study</h3><p>${p.description}</p>
 <h4>Problem and audience</h4><p>${p.problem}</p>
 <h4>Approach and scope</h4><p>${p.tech}. ${p.method}</p>
 <h4>Challenge and test</h4><p>${p.test}</p>
 <h4>Result and next step</h4><p>${p.lesson}</p>
 <details class="evidence"><summary>View test screenshot</summary>
    <figure><img alt="${p.evidence}" loading="lazy" src="assets/${p.id}-test.webp"><figcaption>${p.evidence}</figcaption></figure></details>
 <a class="link" href="https://github.com/naeemsabir1/lahore-portfolio/blob/main/projects.js#L${p.line}" target="_blank" rel="noopener noreferrer">View source on GitHub ${icon("out")}</a>`;
  cleanup = p.start();
  dialog.showModal();
  dialog.scrollTop = 0;
}
// Each example has a bookmarkable address. Back and Forward keep the dialog in sync.
function routeProject() {
  const project = projects.find((p) => location.hash === "#project-" + p.id);
  if (dialog.open) {
    cleanup?.();
    dialog.close();
  }
  if (!project) restoreTrigger();
  if (project) {
    const origin = document.querySelector(
      '.card [data-open="' + project.id + '"]',
    );
    if (history.state?.fromPage) {
      returnTo = { trigger: origin, top: window.scrollY };
    } else {
      $("#projects").scrollIntoView({ behavior: "instant" });
      origin.focus({ preventScroll: true });
    }
    inspect(project.id);
  } else if (location.hash.startsWith("#project-")) {
    history.replaceState(null, "", "#projects");
    $("#projects").scrollIntoView();
    $("#count").classList.remove("sr");
    $("#count").textContent =
      "That project is unavailable. Choose a project above.";
  }
}
all("[data-open]").forEach((b) => {
  b.setAttribute("aria-haspopup", "dialog");
  b.onclick = (e) => {
    if (b.tagName === "A" && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey))
      return;
    e.preventDefault();
    returnTo = { trigger: b, top: window.scrollY };
    history.pushState({ fromPage: true }, "", "#project-" + b.dataset.open);
    inspect(b.dataset.open);
  };
});
$(".close").onclick = () => dialog.close();
dialog.addEventListener("click", (e) => {
  const r = dialog.getBoundingClientRect();
  if (
    e.target === dialog &&
    (e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom)
  )
    dialog.close();
});
dialog.onclose = () => {
  if (dialog.open) return;
  cleanup?.();
  $("#app").replaceChildren();
  $("#study").replaceChildren();
  document.title = defaultTitle;
  if (location.hash.startsWith("#project-")) {
    if (history.state?.fromPage) history.back();
    else history.replaceState(null, "", "#projects");
  }
};
window.addEventListener("hashchange", routeProject);

// Validate in place. Only the visitor's mail client can send the draft.
const form = $("#contactForm"),
  draft = $("#draft");
const fields = all("#contactForm input,#contactForm textarea");
fields.forEach((field) => {
  const error = field.nextElementSibling;
  error.id = field.name + "-error";
  field.setAttribute("aria-describedby", error.id);
  field.oninput = () => {
    field.removeAttribute("aria-invalid");
    error.textContent = "";
    draft.replaceChildren();
  };
});
form.onsubmit = (e) => {
  e.preventDefault();
  let first;
  for (const field of fields) {
    const value = field.value.trim();
    const error = !value
      ? "Enter your " + field.name + "."
      : field.type === "email" &&
          (!field.validity.valid || !/^\S+@[^@\s]+\.[^@\s]+$/.test(value))
        ? "Use an email like name@example.com."
        : "";
    field.nextElementSibling.textContent = error;
    field.setAttribute("aria-invalid", !!error);
    if (error && !first) first = field;
  }
  if (first) {
    first.focus();
    return;
  }
  const [name, email, subject, message] = fields.map((f) => f.value.trim());
  const link = document.createElement("a");
  link.href =
    "mailto:f2022266117@umt.edu.pk?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(message + "\n\n" + name + "\n" + email);
  link.textContent = "Open email app";
  draft.replaceChildren("Draft ready. Nothing has been sent. ", link);
  link.focus();
};
form.hidden = false;
document.body.classList.remove("basic");

routeProject();
