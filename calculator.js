"use strict";

const form = document.getElementById("calculatorForm");
const errorBox = document.getElementById("formError");

const currencyFormatter = new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

function formatCurrency(amount) {
    return currencyFormatter.format(amount);
}

function showError(message) {
    errorBox.textContent = message;
    errorBox.classList.remove("d-none");
}

function clearError() {
    errorBox.textContent = "";
    errorBox.classList.add("d-none");
}

function resetResults() {
    document.getElementById("monthlyPayment").textContent = "EGP 0.00";
    document.getElementById("resultCar").textContent = "—";
    document.getElementById("resultPrice").textContent = "EGP 0.00";
    document.getElementById("resultDown").textContent = "EGP 0.00";
    document.getElementById("financedAmount").textContent = "EGP 0.00";
    document.getElementById("interestRate").textContent = "10%";
    document.getElementById("totalInterest").textContent = "EGP 0.00";
    document.getElementById("totalAmount").textContent = "EGP 0.00";
    clearError();
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearError();

    const carType = document.getElementById("carType").value.trim();
    const carModel = document.getElementById("carModel").value.trim();
    const carPrice = Number(document.getElementById("carPrice").value);
    const downPayment = Number(document.getElementById("downPayment").value);
    const years = Number(document.getElementById("duration").value);
    const annualRate = Number(document.getElementById("interestRateInput").value);

    if (!carType || !carModel || !document.getElementById("duration").value) {
        showError("Please complete all required fields.");
        return;
    }

    if (!Number.isFinite(carPrice) || carPrice <= 0) {
        showError("Car price must be greater than zero.");
        return;
    }

    if (!Number.isFinite(downPayment) || downPayment < 0) {
        showError("Down payment cannot be negative.");
        return;
    }

    if (downPayment >= carPrice) {
        showError("Down payment must be less than the car price.");
        return;
    }

    if (!Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
        showError("Enter an annual interest rate between 0% and 100%.");
        return;
    }

    const financedAmount = carPrice - downPayment;
    const months = years * 12;
    const totalInterest = financedAmount * (annualRate / 100) * years;
    const installmentTotal = financedAmount + totalInterest;
    const monthlyPayment = installmentTotal / months;
    const totalRepayment = downPayment + installmentTotal;

    document.getElementById("monthlyPayment").textContent = formatCurrency(monthlyPayment);
    document.getElementById("resultCar").textContent = `${carType} · ${carModel}`;
    document.getElementById("resultPrice").textContent = formatCurrency(carPrice);
    document.getElementById("resultDown").textContent = formatCurrency(downPayment);
    document.getElementById("financedAmount").textContent = formatCurrency(financedAmount);
    document.getElementById("interestRate").textContent = `${annualRate}%`;
    document.getElementById("totalInterest").textContent = formatCurrency(totalInterest);
    document.getElementById("totalAmount").textContent = formatCurrency(totalRepayment);
});

form.addEventListener("reset", function () {
    window.setTimeout(resetResults, 0);
});
