const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const revealSelector = ".motion-reveal, .site-cta-panel";
const imageSelector = ".hero-section__media-frame, .image-text-section__media, .service-image-text__media";
const staggerScopeSelector = "ul, ol, .feature-grid-section__list, .related-services__list";

const showImmediately = (elements: Element[]) => {
  for (const element of elements) {
    element.classList.add("motion-reveal--visible");
    if (element instanceof HTMLElement) {
      element.style.removeProperty("--motion-delay");
    }
  }
};

const prepareImplicitTargets = () => {
  for (const element of document.querySelectorAll<HTMLElement>(".site-cta-panel")) {
    element.classList.add("motion-reveal");
    element.dataset.motion = element.dataset.motion ?? "cta";
  }

  const imageElements = [
    ...Array.from(document.querySelectorAll<HTMLElement>(imageSelector)),
    ...Array.from(document.querySelectorAll<HTMLElement>("figure")).filter((element) => element.querySelector("img")),
  ];

  for (const element of imageElements) {
    element.classList.add("motion-reveal", "motion-image-hover");
    element.dataset.motion = element.dataset.motion ?? "image";
  }
};

const applyStagger = () => {
  const scopes = new Set<Element>();

  for (const card of document.querySelectorAll<HTMLElement>(".card.motion-reveal")) {
    scopes.add(card.closest(staggerScopeSelector) ?? card.parentElement ?? document.body);
  }

  for (const scope of scopes) {
    const cards = Array.from(scope.querySelectorAll<HTMLElement>(".card.motion-reveal"));

    cards.forEach((card, index) => {
      card.style.setProperty("--motion-delay", `${Math.min(index * 80, 300)}ms`);
    });
  }
};

const initReveal = () => {
  prepareImplicitTargets();

  const revealElements = Array.from(document.querySelectorAll<HTMLElement>(revealSelector));

  if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
    showImmediately(revealElements);
    return;
  }

  applyStagger();

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          continue;
        }

        entry.target.classList.add("motion-reveal--visible");
        observer.unobserve(entry.target);
      }
    },
    {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.12,
    },
  );

  for (const element of revealElements) {
    observer.observe(element);
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initReveal, { once: true });
} else {
  initReveal();
}