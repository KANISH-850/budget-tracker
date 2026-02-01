const form = document.getElementById("transaction-form");
const list = document.getElementById("transaction-list");
const filter = document.getElementById("filter");

const incomeEl = document.getElementById("total-income");
const expenseEl = document.getElementById("total-expense");
const balanceEl = document.getElementById("balance");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let chart;

function saveToLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function renderTransactions(filterType = "all") {
    list.innerHTML = "";

    transactions
        .filter(t => filterType === "all" || t.type === filterType)
        .forEach((t, index) => {
            const li = document.createElement("li");
            li.classList.add("transaction", t.type);
            li.innerHTML = `
                ${t.description} - ₹${t.amount}
                <button class="delete-btn" onclick="deleteTransaction(${index})">X</button>
            `;
            list.appendChild(li);
        });

    updateTotals();
    updateChart();
}

function updateTotals() {
    const income = transactions
        .filter(t => t.type === "income")
        .reduce((a, b) => a + b.amount, 0);

    const expense = transactions
        .filter(t => t.type === "expense")
        .reduce((a, b) => a + b.amount, 0);

    incomeEl.textContent = income;
    expenseEl.textContent = expense;
    balanceEl.textContent = income - expense;
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    saveToLocalStorage();
    renderTransactions(filter.value);
}

form.addEventListener("submit", e => {
    e.preventDefault();

    const description = document.getElementById("description").value;
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    transactions.push({ description, amount, type });
    saveToLocalStorage();
    renderTransactions(filter.value);
    form.reset();
});

filter.addEventListener("change", () => {
    renderTransactions(filter.value);
});

function updateChart() {
    const income = transactions.filter(t => t.type === "income")
        .reduce((a, b) => a + b.amount, 0);
    const expense = transactions.filter(t => t.type === "expense")
        .reduce((a, b) => a + b.amount, 0);

    if (chart) chart.destroy();

    const ctx = document.getElementById("chart").getContext("2d");
    chart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                data: [income, expense],
                backgroundColor: ["green", "red"]
            }]
        }
    });
}

renderTransactions();
