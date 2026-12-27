/* MARK: - Scroll Position */

history.scrollRestoration = "manual";

const [navigation] = performance.getEntriesByType("navigation");

function clearAddress() {
  if (location.hash) {
    history.replaceState(null, "", location.pathname + location.search);
  }
}

if (navigation?.type === "reload") {
  clearAddress();
}

/* MARK: - Anchors */

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const section = document.getElementById(link.hash.slice(1));
    if (!section) {
      return;
    }
    event.preventDefault();
    link.closest("details")?.removeAttribute("open");
    section.scrollIntoView();
  });
});

/* MARK: - Address */

window.addEventListener("load", clearAddress);
