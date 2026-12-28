// Shared sidebar for Project: Kerala Vision pages.
// Each page sets <body data-page="..."> to mark the active nav link.
(function () {
  const links = [
    { href: "index.html", label: "Home", key: "home" },
    { href: "why-kerala.html", label: "Why Kerala?", key: "why-kerala" },
    { href: "climate.html", label: "Climate", key: "climate" },
    { href: "economy.html", label: "Economy", key: "economy" },
    { href: "livelihoods.html", label: "Livelihoods", key: "livelihoods" },
    { href: "agriculture.html", label: "Agriculture", key: "agriculture" },
    { href: "skilling-employment.html", label: "Skilling &amp; Employment", key: "skilling" },
    { href: "entrepreneurship.html", label: "Entrepreneurship", key: "entrepreneurship" },
    { href: "health.html", label: "Health", key: "health" },
    { href: "data.html", label: "Data", key: "data" },
    { href: "https://kaustubh-misra.github.io/kerala-flfpr/", label: "Women &amp; Work", key: "flfpr" },
  ];

  const currentPage = document.body.dataset.page || "home";

  const navHtml = links
    .map((link) => {
      const isActive = link.key === currentPage;
      return `<a href="${link.href}"${isActive ? ' aria-current="page"' : ""}>${link.label}</a>`;
    })
    .join("");

  const creditHtml =
    '<p>Created &amp; managed by <a href="https://www.linkedin.com/in/kaustubh-misra/" target="_blank" rel="noopener">Kaustubh Misra</a></p>';

  const panel = document.createElement("aside");
  panel.className = "kv-panel";
  panel.innerHTML = `
    <nav class="kv-nav" aria-label="Primary">
      <div class="kv-wordmark-link" style="visibility: hidden;" aria-hidden="true">Project: Kerala Vision</div>
      ${navHtml}
    </nav>
    <div class="kv-about-block">
      <p>A climate-oriented, youth-centric, local-problem-solving vision for the state.</p>
      ${creditHtml}
    </div>
  `;

  document.body.prepend(panel);

  // The sidebar's about block is hidden on small screens, so the credit
  // line is repeated as a page footer there (see .kv-mobile-credit).
  const mobileCredit = document.createElement("footer");
  mobileCredit.className = "kv-mobile-credit";
  mobileCredit.innerHTML = creditHtml;
  document.body.appendChild(mobileCredit);

  const watermark = document.createElement("div");
  watermark.className = "kv-watermark";
  watermark.setAttribute("aria-hidden", "true");
  document.body.appendChild(watermark);
})();
