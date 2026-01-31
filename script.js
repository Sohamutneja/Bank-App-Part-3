const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const addBtn = document.getElementById("addBtn");

let transactions = [];

addBtn.addEventListener("click", () => {
    const text = document.getElementById("text").value;
    const amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value.toLowerCase();

    if (text === "" || amount <= 0) {
        alert("Please enter valid details");
        return;
    }

    
    if (type !== "credit" && type !== "debit") {
        alert("Invalid type selected");
        return;
    }

    const transaction = {
        id: Date.now(),
        text,
        amount,
        type
    };

    transactions.push(transaction);
    updateUI();

    document.getElementById("text").value = "";
    document.getElementById("amount").value = "";
});

function updateUI() {
    list.innerHTML = "";

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(t => {
        const li = document.createElement("li");
        li.classList.add(t.type === "credit" ? "credit-item" : "debit-item");

        
        li.innerHTML = `
            ${t.text} <span>${t.type === "credit" ? "+" : "-"}₹${t.amount}</span>
        `;

        list.appendChild(li);

        
        if (t.type === "credit") {
            totalIncome += t.amount;   
        } else {
            totalExpense += t.amount;  
        }
    });

    income.textContent = `₹${totalIncome.toFixed(2)}`;
    expense.textContent = `₹${totalExpense.toFixed(2)}`;

    
    const finalBalance = totalIncome - totalExpense;
    balance.textContent = `₹${finalBalance.toFixed(2)}`;
}
