// Vyron Ledger: JavaScript Functionality

let transactions = []; 
let savedTransactions = localStorage.getItem("transactions");
        if (savedTransactions !== null) {
         transactions = JSON.parse(savedTransactions);
        }
let availableBalance = 0;


let totalIncomeDisplay = document.getElementById("total-income");
let totalExpensesDisplay = document.getElementById("total-expenses");
let availableBalanceDisplay = document.getElementById("available-balance");
let zarFormatter = new Intl.NumberFormat("en-ZA" , {
    style: "currency" ,
    currency: "ZAR"
});

function updateFinancialOverview() {
    let totalIncome = 0;
    let totalExpenses = 0;

    for (let transaction of transactions) {
    if (transaction.type === "income") {
        totalIncome += transaction.amount;
    } else if (transaction.type === "expense") {
        totalExpenses += transaction.amount;
    }
    availableBalance = totalIncome - totalExpenses

    totalIncomeDisplay.textContent = zarFormatter.format(totalIncome);
    totalExpensesDisplay.textContent = zarFormatter.format(totalExpenses);
    availableBalanceDisplay.textContent = zarFormatter.format(availableBalance);

}

}
let descriptionInput = document.getElementById("description");
let amountInput = document.getElementById("amount");
let typeInput = document.getElementById("transaction-type");

let transactionAmount = Number(amountInput.value);
let transactionForm = document.getElementById("transaction-form");
let transactionList = document.getElementById("listed-transactions")

function displayTransaction(transaction) { 
    let transactionRow = document.createElement("tr");
    let descriptionCell = document.createElement("td");
    let amountCell = document.createElement("td");
    let typeCell = document.createElement("td");

    descriptionCell.textContent = transaction.description;
    amountCell.textContent =  zarFormatter.format(transaction.amount);
    typeCell.textContent = transaction.type;

    transactionRow.appendChild(descriptionCell);
    transactionRow.appendChild(amountCell);
    transactionRow.appendChild(typeCell);

    transactionList.appendChild(transactionRow);
}

let purchaseDescriptionInput = document.getElementById("purchase-description");
let purchaseAmountInput = document.getElementById("purchase-amount");
let purchaseResult = document.getElementById("purchase-result");
let purchaseForm = document.getElementById("purchase-form");

purchaseForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let purchaseDescription = purchaseDescriptionInput.value;
    let purchaseAmount = Number(purchaseAmountInput.value);
    if (purchaseAmount <= availableBalance) {
        purchaseResult.textContent = `${purchaseDescription} (${zarFormatter.format(purchaseAmount)}) is affordable!`;
        purchaseResult.className = "purchase-success";

} else { 
    purchaseResult.textContent = `${purchaseDescription} (${zarFormatter.format(purchaseAmount)}) is not affordable.`;
    purchaseResult.className = "purchase-warning";

}
});

transactionForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let transactionDescription = descriptionInput.value;
    let transactionAmount = Number(amountInput.value);
    let transactionType = typeInput.value;
    let newTransaction = {
        description: transactionDescription,
        amount: transactionAmount,
        type: transactionType
    };
    transactions.push(newTransaction);
    localStorage.setItem("transactions", JSON.stringify(transactions));
    updateFinancialOverview();
    displayTransaction(newTransaction);
    transactionForm.reset();
});

for (let transaction of transactions) {
    displayTransaction(transaction);
}

updateFinancialOverview();