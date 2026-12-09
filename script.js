
const billingToggle = document.getElementById("billingToggle");
const amounts = document.querySelectorAll(".amount");
const billingLabels = document.querySelectorAll(".billing-label");
const toast = document.getElementById("toast");

let yearlyBilling = false;
let toastTimer;

billingToggle.addEventListener("click", () => {
  yearlyBilling = !yearlyBilling;

  billingToggle.setAttribute(
    "aria-pressed",
    String(yearlyBilling)
  );

  amounts.forEach((amount) => {
    amount.textContent = yearlyBilling
      ? Number(amount.dataset.yearly).toLocaleString("en-IN")
      : Number(amount.dataset.monthly).toLocaleString("en-IN");
  });

  billingLabels.forEach((label) => {
    label.textContent = yearlyBilling
      ? "per year · billed annually"
      : "per month";
  });
});

// PLAN SELECTION

const planButtons = document.querySelectorAll("[data-plan]");

planButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();

    const selectedPlan = button.dataset.plan;
    const billingPeriod = yearlyBilling ? "Yearly" : "Monthly";

    showToast(
      `${selectedPlan} plan selected · ${billingPeriod} billing.`
    );
  });
});

// NOTIFICATION

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}
