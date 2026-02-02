// Switch visible section
function showSection(id) {
  document.querySelectorAll(".content").forEach(section => {
    section.classList.add("hidden");
  });
  document.getElementById(id).classList.remove("hidden");
}

// Save & restore checkbox progress using localStorage
function loadProgress() {
  const checkboxes = document.querySelectorAll("input[type='checkbox']");

  checkboxes.forEach(box => {
    const saved = localStorage.getItem(box.id);
    if (saved === "true") box.checked = true;

    box.addEventListener("change", () => {
      localStorage.setItem(box.id, box.checked);
    });
  });
}

// Run when page loads
window.onload = loadProgress;
