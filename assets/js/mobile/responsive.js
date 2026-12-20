// Swiper's autoplay timer continues even when CSS animations are paused.
(() => {
  const reduced = matchMedia("(width < 1200px) and (prefers-reduced-motion: reduce)");
  let restore;

  function syncMotion() {
    if (!reduced.matches) {
      restore?.();
      restore = undefined;
      return;
    }

    const slider = document.querySelector(".testimonial-three-active")?.swiper;
    if (!slider || restore) return;

    const { speed } = slider.params;
    const playing = slider.autoplay.running;
    slider.autoplay.stop();
    slider.params.speed = 0;

    restore = () => {
      if (slider.destroyed) return;
      slider.params.speed = speed;
      if (playing) slider.autoplay.start();
    };
  }

  reduced.addEventListener("change", syncMotion);
  syncMotion();
})();
