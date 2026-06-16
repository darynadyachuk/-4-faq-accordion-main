const buttons = document.querySelectorAll("button[aria-expanded]");

function toggleAccordeon(clickedButton) {
  const isOpen = clickedButton.getAttribute("aria-expanded") === "true";
  const panelId = clickedButton.getAttribute("aria-controls");
  const metchPanel = document.getElementById(panelId);
  const icon = clickedButton.querySelector("img");
  if (isOpen) {
    icon.src = "./assets/images/icon-plus.svg";
    clickedButton.setAttribute("aria-expanded", "false");
    metchPanel.setAttribute("hidden", "");
  } else {
    icon.src = "./assets/images/icon-minus.svg";
    clickedButton.setAttribute("aria-expanded", "true");
    metchPanel.removeAttribute("hidden");
  }
}

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    toggleAccordeon(button);
  });
});
