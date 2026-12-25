const dialog = document.querySelector("#assistant-dialog");
const openers = document.querySelectorAll("[data-open-assistant]");
const close = document.querySelector("#assistant-dialog-close");

for (const opener of openers) {
  opener.addEventListener("click", () => {
    if (dialog && !dialog.open) dialog.showModal();
  });
}

if (dialog && close) {
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
