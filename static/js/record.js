const record = document.querySelector(".record");
const bands = record ? [...record.querySelectorAll(".record-band")] : [];

function highlight(index) {
  bands.forEach((band, i) => band.classList.toggle("active", i === index));
}

// Track lists: light up the matching groove while a link is hovered or focused.
function play(event) {
  const { band, color } = event.currentTarget.dataset;
  highlight(Number(band));
  if (color) record.style.setProperty("--label", color);
  else record.style.removeProperty("--label");
  record.classList.add("playing");
}

function stop() {
  highlight(-1);
  record.style.removeProperty("--label");
  record.classList.remove("playing");
}

for (const link of document.querySelectorAll("[data-band]")) {
  link.addEventListener("pointerenter", play);
  link.addEventListener("pointerleave", stop);
  link.addEventListener("focus", play);
  link.addEventListener("blur", stop);
}

// Notes: follow the section being read.
const links = [...document.querySelectorAll("[data-section]")];
const headings = links.map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))));

if (headings.length) {
  let frame = 0;

  const update = () => {
    frame = 0;
    const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    const current = atEnd
      ? headings.length - 1
      : headings.findLastIndex((heading) => heading.getBoundingClientRect().top < innerHeight * 0.4);

    highlight(current);
    links.forEach((link, i) => {
      if (i === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  const schedule = () => {
    frame ||= requestAnimationFrame(update);
  };

  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  update();
}
