document.querySelectorAll("[data-campaign-info-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const message = button.parentElement.querySelector("[data-campaign-info]");
    if (message) message.hidden = false;
  });
});
