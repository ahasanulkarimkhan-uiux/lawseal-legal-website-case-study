/* Shared header, footer and reveal for the minimal trial pages. */
(function () {
  document.documentElement.classList.add("js");
  const page = document.body.dataset.page || "";
  const hdr = document.getElementById("hdr");
  if (hdr) {
    hdr.className = "hdr";
    hdr.innerHTML = `<a class="skip" href="#main">Skip to content</a>
      <div class="wrap">
        <a class="brand" href="index.html" aria-label="Lawseal home"><span class="brand-mark" aria-hidden="true"></span>Lawseal</a>
        <nav id="nav" aria-label="Main">
          <a href="services.html"${["services", "documents"].includes(page) ? ' aria-current="page"' : ""}>Services</a>
          <a href="results.html"${page === "lawyers" ? ' aria-current="page"' : ""}>Find a lawyer</a>
          <a href="how-it-works.html"${page === "how" ? ' aria-current="page"' : ""}>How it works</a>
          <a href="for-lawyers.html"${page === "for-lawyers" ? ' aria-current="page"' : ""}>For professionals</a>
          <a class="nav-signin" href="sign-in.html">Sign in</a>
          <a class="btn btn-sm nav-cta" href="services.html">Start a service</a>
        </nav>
        <div class="nav-end"><a class="quiet" href="sign-in.html">Sign in</a><a class="btn btn-sm hdr-cta" href="services.html">Start a service</a></div>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
      </div>`;
    const b = hdr.querySelector(".menu-btn");
    b.addEventListener("click", () => { const o = hdr.classList.toggle("open"); b.setAttribute("aria-expanded", String(o)); });
    hdr.addEventListener("keydown", e => { if (e.key === "Escape" && hdr.classList.contains("open")) { hdr.classList.remove("open"); b.setAttribute("aria-expanded", "false"); b.focus(); } });
  }
  const ftr = document.getElementById("ftr");
  if (ftr) {
    ftr.className = "ftr";
    ftr.innerHTML = `<div class="wrap">
        <div class="top">
          <div><a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true"></span>Lawseal</a>
            <p class="lead">Tax, business and legal work in Dhaka, with the price shown first.</p></div>
          <div class="cols">
            <div><h3>Find help</h3><ul><li><a href="results.html">Find a lawyer</a></li><li><a href="services.html">All services</a></li><li><a href="call-back.html">Request a call-back</a></li></ul></div>
            <div><h3>Trust</h3><ul><li><a href="how-it-works.html">How it works and fees</a></li><li><a href="how-it-works.html#refunds">Refunds</a></li><li><a href="how-it-works.html#seals">What the seal means</a></li></ul></div>
            <div><h3>Professionals</h3><ul><li><a href="for-lawyers.html">Why list with Lawseal</a></li><li><a href="sign-in.html#lawyer">Professional sign-up</a></li></ul></div>
          </div>
        </div>
      </div>`;
  }
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window);
  const io = still ? null : new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  window.rvObserve = list => list.forEach(i => io ? io.observe(i) : i.classList.add("in"));
  window.rvObserve(document.querySelectorAll(".rv"));
})();
