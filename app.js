const billInput = document.getElementById("bill-amount");
const peopleInput = document.getElementById("people-count");
const customTipInput = document.getElementById("custom-tip");
const tipButtons = Array.from(document.querySelectorAll(".tip-btn"));
const resetButton = document.getElementById("reset-btn");

const tipAmountEl = document.getElementById("tip-amount");
const totalAmountEl = document.getElementById("total-amount");
const perPersonEl = document.getElementById("per-person");

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

let selectedTip = 15;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function parseBill() {
  const bill = Number.parseFloat(billInput.value);
  return Number.isFinite(bill) && bill > 0 ? bill : 0;
}

function parsePeople() {
  const people = Number.parseInt(peopleInput.value, 10);
  if (!Number.isFinite(people) || people <= 0) {
    return 1;
  }

  return clamp(people, 1, 20);
}

function parseTipPercent() {
  if (selectedTip === "custom") {
    const customValue = Number.parseFloat(customTipInput.value);
    if (!Number.isFinite(customValue) || customValue < 0) {
      return 0;
    }

    return clamp(customValue, 0, 100) / 100;
  }

  return selectedTip / 100;
}

function formatMoney(value) {
  return currencyFormatter.format(value);
}

function updateResults() {
  const bill = parseBill();
  const people = parsePeople();
  const tipPercent = parseTipPercent();

  const tipAmount = bill * tipPercent;
  const totalAmount = bill + tipAmount;
  const perPerson = totalAmount / people;

  tipAmountEl.textContent = formatMoney(tipAmount);
  totalAmountEl.textContent = formatMoney(totalAmount);
  perPersonEl.textContent = formatMoney(perPerson);
}

function setActiveTip(button) {
  tipButtons.forEach((tipButton) => {
    const isCurrent = tipButton === button;
    tipButton.classList.toggle("is-active", isCurrent);
    tipButton.setAttribute("aria-pressed", String(isCurrent));
  });
}

function setTipSelection(tip) {
  selectedTip = tip;

  if (tip === "custom") {
    customTipInput.disabled = false;
    customTipInput.focus();
  } else {
    customTipInput.disabled = true;
  }

  updateResults();
}

function normalizePeopleInput() {
  if (peopleInput.value === "") {
    peopleInput.value = "1";
    return;
  }

  const people = Number.parseInt(peopleInput.value, 10);
  if (!Number.isFinite(people) || people <= 0) {
    peopleInput.value = "1";
    return;
  }

  peopleInput.value = String(clamp(people, 1, 20));
}

tipButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.tip;
    const tip = value === "custom" ? "custom" : Number.parseInt(value, 10);

    setActiveTip(button);
    setTipSelection(tip);
  });
});

billInput.addEventListener("input", updateResults);
peopleInput.addEventListener("input", updateResults);
peopleInput.addEventListener("blur", () => {
  normalizePeopleInput();
  updateResults();
});
customTipInput.addEventListener("input", updateResults);

resetButton.addEventListener("click", () => {
  billInput.value = "";
  peopleInput.value = "1";
  customTipInput.value = "";

  const defaultTipButton = tipButtons.find((button) => button.dataset.tip === "15");
  if (defaultTipButton) {
    setActiveTip(defaultTipButton);
  }

  setTipSelection(15);
  billInput.focus();
});

updateResults();
