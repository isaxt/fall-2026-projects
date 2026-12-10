// Fade each project in as it scrolls into view.
const projects = document.querySelectorAll(".project");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  projects.forEach((p) => observer.observe(p));
} else {
  projects.forEach((p) => p.classList.add("visible"));
}
