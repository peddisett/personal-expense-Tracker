let transactions = [];

function addTransaction() {

    let text = document.getElementById("text").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;

    if (text === "" || amount === "") {
        alert("Enter all fields");
        return;
    }

    transactions.push({ text, amount, type });

    document.getElementById("text").value = "";
    document.getElementById("amount").value = "";

    updateUI();
}

function updateUI() {

    let income = 0;
    let expense = 0;

    let list = document.getElementById("list");
    list.innerHTML = "";

    transactions.forEach((t, index) => {

        if (t.type === "income")
            income += t.amount;
        else
            expense += t.amount;

        let li = document.createElement("li");

        li.innerHTML = `
        ${t.text} ₹${t.amount}
        <button onclick="deleteItem(${index})">❌</button>
        `;

        list.appendChild(li);
    });

    document.getElementById("income").innerText = "+₹" + income.toFixed(2);
    document.getElementById("expense").innerText = "-₹" + expense.toFixed(2);
    document.getElementById("balance").innerText = "₹" + (income - expense).toFixed(2);
}

function deleteItem(index) {
    transactions.splice(index, 1);
    updateUI();
}