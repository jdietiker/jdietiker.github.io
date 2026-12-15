// to do list navigation

const VISITED_KEY = "todo-visited";
const OPEN_KEY = "todo-open";
const CLICKED_KEY = "envelope-clicked";

// one name per page
function pageName(path) {
  const file = path.split("/").pop().replace(/\.html$/, "");
  return file === "" ? "index" : file;
}

function load(key, fallback) {
  try { return JSON.parse(sessionStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function save(key, value) {
  try { sessionStorage.setItem(key, JSON.stringify(value)); } catch { /* storage blocked */ }
}

// remember this page, then check off every page visited so far
const visited = new Set(load(VISITED_KEY, []));
visited.add(pageName(location.pathname));
save(VISITED_KEY, [...visited]);

document.querySelectorAll(".todo a").forEach(a => {
  if (visited.has(pageName(new URL(a.href).pathname))) a.classList.add("done");
});

// envelope: click to open, click again to close
document.querySelectorAll(".envelope-nav").forEach(nav => {
  const btn = nav.querySelector(".envelope");
  const hint = nav.querySelector(".envelope-hint");

  // "click here!" shows until the envelope has been clicked once
  if (hint) hint.hidden = load(CLICKED_KEY, false);

  function setOpen(open) {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close to-do list" : "Open to-do list");
    save(OPEN_KEY, open);
  }

  // reopen it if it was open on the last page
  nav.classList.add("no-anim");
  setOpen(load(OPEN_KEY, false));
  requestAnimationFrame(() => requestAnimationFrame(() => nav.classList.remove("no-anim")));

  btn.addEventListener("click", () => {
    setOpen(!nav.classList.contains("open"));
    save(CLICKED_KEY, true);
    if (hint) hint.hidden = true;
  });
});
