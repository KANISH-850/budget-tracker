const form = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");
const totalAmountEl = document.getElementById("total-amount");
const filterCategory = document.getElementById("filter-category");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("expense-name").value;
    const amount = Number(document.getElementById("expense-amount").value);
    const category = document.getElementById("expense-category").value;
    const date = document.getElementById("expense-date").value;

    const expense = {
        id: Date.now(),
        name,
        amount,
        category,
        date
    };

    expenses.push(expense);
    saveAndRender();
    form.reset();
});

function deleteExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id);
    saveAndRender();
}

function renderExpenses() {
    expenseList.innerHTML = "";
    let total = 0;

    const filter = filterCategory.value;

    expenses
        .filter(exp => filter === "All" || exp.category === filter)
        .forEach(exp => {
            total += exp.amount;

            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${exp.name}</td>
                <td>₹${exp.amount}</td>
                <td>${exp.category}</td>
                <td>${exp.date}</td>
                <td><span class="delete-btn" onclick="deleteExpense(${exp.id})">❌</span></td>
            `;
            expenseList.appendChild(tr);
        });

    totalAmountEl.textContent = total;
}

function saveAndRender() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
    renderExpenses();
}

filterCategory.addEventListener("change", renderExpenses);

renderExpenses();
