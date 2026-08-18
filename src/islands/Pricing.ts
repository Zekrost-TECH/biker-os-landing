// ============================================================================
// Pricing island — toggle mensual/anual de precios
// ============================================================================

import { html } from "@deijose/nix-js";

function Pricing() {
  const monthlyBtn = document.getElementById("monthlyBtn") as HTMLButtonElement | null;
  const annualBtn = document.getElementById("annualBtn") as HTMLButtonElement | null;
  const amounts = Array.from(document.querySelectorAll<HTMLElement>(".pricing-price .amount"));
  const periods = Array.from(document.querySelectorAll<HTMLElement>(".pricing-price .period"));
  if (!monthlyBtn || !annualBtn) return html``;

  let isAnnual = false;

  const updatePrices = () => {
    amounts.forEach((amount) => {
      const value = isAnnual ? amount.dataset.annual : amount.dataset.monthly;
      amount.style.opacity = "0";
      setTimeout(() => {
        amount.textContent = "$" + value;
        amount.style.opacity = "1";
      }, 150);
    });
    periods.forEach((label) => {
      label.textContent = isAnnual ? "/año" : "/mes";
    });
    monthlyBtn.classList.toggle("active", !isAnnual);
    annualBtn.classList.toggle("active", isAnnual);
  };

  monthlyBtn.addEventListener("click", () => {
    isAnnual = false;
    updatePrices();
  });
  annualBtn.addEventListener("click", () => {
    isAnnual = true;
    updatePrices();
  });

  return html``;
}

export default Pricing;