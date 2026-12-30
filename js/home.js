var STORAGE_KEY = "budgets";
var totalLeft = 0; // left (+) or over (-) across all budgets
var budgets = loadBudgets();

function loadBudgets() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
        console.error("Could not load budgets", e);
        return [];
    }
}

function saveBudgets() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(budgets));
    } catch (e) {
        console.error("Could not save budgets", e);
    }
}

function updateSummary() {
    var today = new Date();
    var lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    var days = lastDay - today.getDate();

    document.getElementById("summary").textContent =
        "$" + Math.abs(totalLeft).toFixed(2) +
        (totalLeft < 0 ? " over" : " left") +
        " across all budgets with " + days + (days === 1 ? " day" : " days") + " to go";
}

// Draws one budget on the page
function renderBudget(title, limitValue, amountSpent) {
    var amountLeft = limitValue - amountSpent;

    var div = document.createElement("div");
    div.appendChild(document.createElement("hr"));

    // Heading: category name and amount left
    var heading = document.createElement("div");
    heading.className = "heading";

    var category = document.createElement("span");
    category.textContent = title;

    var bold = document.createElement("b");
    var left = document.createElement("span");
    left.textContent = amountLeft >= 0
        ? "$" + amountLeft.toFixed(2) + " left"
        : "$" + Math.abs(amountLeft).toFixed(2) + " over";
    bold.appendChild(left);

    heading.appendChild(category);
    heading.appendChild(bold);

    // Progress bar
    var budgetBox = document.createElement("div");
    budgetBox.className = "budget-box mb-2";

    var colourBox = document.createElement("div");
    colourBox.className = "colour-box";
    var within = Math.min(amountSpent, limitValue);
    var total = Math.max(amountSpent, limitValue);
    colourBox.style.width = (within / total * 100) + "%";

    if (amountSpent > limitValue) {
        budgetBox.style.backgroundColor = "#d93025";
        budgetBox.style.backgroundImage = "repeating-linear-gradient(-45deg, transparent 0 6px, black 6px 12px)";
    }
    budgetBox.appendChild(colourBox);

    // Limit label
    var limit = document.createElement("span");
    limit.className = "tertiary-text";
    limit.textContent = "$" + limitValue.toFixed(2) + " limit";

    div.appendChild(heading);
    div.appendChild(budgetBox);
    div.appendChild(limit);
    document.getElementById("budgetWidget").appendChild(div);

    totalLeft += amountLeft;
    updateSummary();
}

function newElement() {
    var title = document.getElementById("title").value.trim();
    var limitValue = Number(document.getElementById("limit").value);
    var amountSpent = Number(document.getElementById("amountSpent").value);

    // Validate before building anything
    if (title === "" || !(limitValue > 0) || !(amountSpent >= 0)) {
        alert("Enter a title, a limit above 0 and the amount spent.");
        return;
    }

    renderBudget(title, limitValue, amountSpent);
    budgets.push({ title: title, limit: limitValue, spent: amountSpent });
    saveBudgets();

    // Clear the inputs
    document.getElementById("title").value = "";
    document.getElementById("limit").value = "";
    document.getElementById("amountSpent").value = "";
}

// Redraw saved budgets once the page has loaded
document.addEventListener("DOMContentLoaded", function () {
    budgets.forEach(function (b) {
        renderBudget(b.title, b.limit, b.spent);
    });
    updateSummary();
});