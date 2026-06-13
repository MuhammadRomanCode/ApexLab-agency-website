 const lenis = new Lenis({
    lerp: 0.07,
    smoothWheel: true,
    touchMultiplier: 1.8
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);