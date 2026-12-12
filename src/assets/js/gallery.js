// Photo gallery arrows (sections/gallery.njk). Without this script the row
// still scrolls by swipe, trackpad, scrollbar or keyboard; the script only adds
// Previous/Next buttons, shown when there are more photos than fit.
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  for (const gallery of document.querySelectorAll(".gallery")) {
    const scroller = gallery.querySelector(".gallery__scroller");
    const controls = gallery.querySelector(".gallery__controls");
    const [prev, next] = controls.querySelectorAll(".gallery__button");

    const update = () => {
      const max = scroller.scrollWidth - scroller.clientWidth;
      controls.hidden = max <= 1;
      prev.disabled = scroller.scrollLeft <= 1;
      next.disabled = scroller.scrollLeft >= max - 1;
    };

    controls.addEventListener("click", (event) => {
      const button = event.target.closest(".gallery__button");
      if (!button) return;
      // one photo (plus the gap) per click
      const photo = scroller.querySelector("li");
      const step = photo.getBoundingClientRect().width + parseFloat(getComputedStyle(photo.parentElement).columnGap || 0);
      scroller.scrollBy({ left: step * Number(button.dataset.direction), behavior: reduceMotion.matches ? "auto" : "smooth" });
    });

    scroller.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
})();
