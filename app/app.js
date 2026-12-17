const openButton = document.getElementById("openOha");

function openOha() {
  window.location.href = "https://oha.online/";
}

openButton.addEventListener("click", openOha);

// TV-Fernbedienung: OK/Enter öffnet die Seite, wenn der Button Fokus hat.
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.keyCode === 13) {
    if (document.activeElement === openButton) {
      event.preventDefault();
      openOha();
    }
  }
});

// Nach dem Laden den einzigen Button fokussieren.
window.addEventListener("load", () => openButton.focus());
