/* global document, window, location, history */
// Topic cluster filter for /blog/: kept in an external file so pages do not add an inline CSP hash.
const buttons = Array.from(document.querySelectorAll("[data-cluster]"));
const sections = Array.from(document.querySelectorAll("[data-cluster-section]"));

function applyFilter(cluster) {
  const hasMatch =
    cluster === "all" || sections.some((section) => section.dataset.clusterSection === cluster);
  const active = hasMatch ? cluster : "all";
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.cluster === active));
  }
  for (const section of sections) {
    section.hidden = active !== "all" && section.dataset.clusterSection !== active;
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    const cluster = button.dataset.cluster || "all";
    applyFilter(cluster);
    if (cluster === "all") {
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    } else {
      history.replaceState(null, "", `#${cluster}`);
    }
  });
}

const initial = location.hash.replace(/^#/, "");
if (initial) applyFilter(initial);

window.addEventListener("hashchange", () => {
  applyFilter(location.hash.replace(/^#/, "") || "all");
});
