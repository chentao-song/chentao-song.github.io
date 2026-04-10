const publications = [
  {
    title: "MetricHMSR: Metric Human Mesh and Scene Recovery from Monocular Images",
    authors: "Chentao Song, He Zhang, Haolei Yuan, Haozhe Lin, Jianhua Tao, Hongwen Zhang, Tao Yu",
    venue: "CVPR 2026",
    description:
      "A framework for recovering metric human mesh, global position, and 3D scene information from a single monocular image.",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2506.09919" },
      { label: "Code", href: "https://github.com/Metaverse-AI-Lab-THU/MetricHMSR" },
      { label: "Project", href: "https://metaverse-ai-lab-thu.github.io/MetricHMSR/" }
    ]
  }
];

function renderPublications() {
  const container = document.getElementById("publications-list");
  if (!container) return;

  container.innerHTML = publications
    .map((pub) => {
      const links = (pub.links || [])
        .map(
          (link) =>
            `<a class="link-chip" href="${link.href}" ${link.href !== "#" ? 'target="_blank" rel="noopener noreferrer"' : ""}>${link.label}</a>`
        )
        .join("");

      return `
        <article class="publication-card hover-card">
          <div class="publication-card__top">
            <h3 class="publication-card__title">${pub.title}</h3>
            <span class="publication-card__venue">${pub.venue}</span>
          </div>
          <p class="publication-card__authors">${pub.authors}</p>
          <p class="publication-card__desc">${pub.description}</p>
          <div class="publication-card__links">${links}</div>
        </article>
      `;
    })
    .join("");
}

function setupRevealOnScroll() {
  const elements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

function setupActiveNav() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".side-nav__link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    {
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0.1
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupBackToTop() {
  const button = document.getElementById("backToTop");
  if (!button) return;

  const updateVisibility = () => {
    if (window.scrollY > 420) button.classList.add("show");
    else button.classList.remove("show");
  };

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setCurrentYear() {
  const yearNode = document.getElementById("current-year");
  if (yearNode) yearNode.textContent = new Date().getFullYear();
}

renderPublications();
setupRevealOnScroll();
setupActiveNav();
setupBackToTop();
setCurrentYear();
