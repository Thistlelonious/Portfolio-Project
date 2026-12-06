// Marks the timeline month of the post nearest the top of the screen.
const links = [...document.querySelectorAll(".tl-node[data-month]")];
const posts = [...document.querySelectorAll(".post[data-month]")];
if (links.length && posts.length) {
  const byMonth = new Map(links.map(a => [a.dataset.month, a]));
  const mark = () => {
    let current = posts[0];
    for (const p of posts) if (p.getBoundingClientRect().top <= innerHeight * 0.4) current = p;
    for (const a of links) a.removeAttribute("aria-current");
    byMonth.get(current.dataset.month)?.setAttribute("aria-current", "step");
  };
  let queued = false;
  addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; mark(); });
  }, { passive: true });
  mark();
}
