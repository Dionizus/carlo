const form = document.querySelector(".contact-form");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  if (!button) return;
  button.textContent = "Thanks! We'll be in touch";
  button.disabled = true;
});

const scrollTrigger = document.querySelector("[data-scroll]");

scrollTrigger?.addEventListener("click", (event) => {
  const targetSelector = scrollTrigger.getAttribute("data-scroll");
  if (!targetSelector) return;
  const target = document.querySelector(targetSelector);
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth" });
});
