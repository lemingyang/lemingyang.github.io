(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mast = document.querySelector(".masthead");
  const navLinks = [...document.querySelectorAll("[data-nav]")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const onScroll = () => {
    if (mast) mast.classList.toggle("is-scrolled", window.scrollY > 6);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setActive = () => {
    const y = window.scrollY + 96;
    let current = null;
    for (const section of sections) {
      if (section.offsetTop <= y) current = section;
    }
    navLinks.forEach((link) => {
      const active = current && link.getAttribute("href") === `#${current.id}`;
      link.classList.toggle("is-active", Boolean(active));
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  setActive();
  window.addEventListener("scroll", setActive, { passive: true });

  const nodes = document.querySelectorAll("[data-reveal]");
  if (!nodes.length) return;
  if (reduce || !("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
  );
  nodes.forEach((n) => io.observe(n));
})();
