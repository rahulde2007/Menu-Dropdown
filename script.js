const menuToggle = document.getElementById("menuToggle");
const dropdownPanel = document.getElementById("dropdownPanel");
const dropdownCloseMs = parseFloat(
  getComputedStyle(document.documentElement).getPropertyValue("--p2-close-dur")
) || 150;

let closeTimer = null;

menuToggle.addEventListener("click", () => {
  clearTimeout(closeTimer);

  if (dropdownPanel.classList.contains("is-open")) {
    dropdownPanel.classList.remove("is-open");
    dropdownPanel.classList.add("is-closing");
    dropdownPanel.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    closeTimer = window.setTimeout(() => {
      dropdownPanel.classList.remove("is-closing");
    }, dropdownCloseMs);
    return;
  }

  dropdownPanel.classList.remove("is-closing");
  dropdownPanel.classList.add("is-open");
  dropdownPanel.setAttribute("aria-hidden", "false");
  menuToggle.setAttribute("aria-expanded", "true");
});
