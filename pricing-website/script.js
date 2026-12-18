const toggle = document.getElementById("toggle");
const status = document.getElementById("status");
let billing = "monthly";

toggle.addEventListener("click", () => {
  billing = billing === "monthly" ? "yearly" : "monthly";
  const yearly = billing === "yearly";

  toggle.setAttribute("aria-checked", yearly);
  document.getElementById("label-yearly").classList.toggle("active", yearly);
  document.getElementById("label-monthly").classList.toggle("active", !yearly);

  // All text comes from the HTML data attributes, so no prices are repeated here
  document.querySelectorAll("[data-monthly]").forEach((el) => {
    el.textContent = el.dataset[billing];
  });
  status.textContent = "";
});

document.querySelectorAll(".card button").forEach((button) => {
  button.addEventListener("click", () => {
    const plan = button.closest(".card").querySelector("h2").textContent;
    status.textContent = `You selected the ${plan} plan (${billing}).`;
  });
});
