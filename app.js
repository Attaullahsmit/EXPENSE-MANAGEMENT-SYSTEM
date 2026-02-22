function addExpense() {

    var title = document.getElementById("title").value;
    var amount = document.getElementById("amount").value;

    if (title === "" || amount === "") {
        alert("Please fill all fields");
        return;
    }

    var ul = document.getElementById("expenseList");
    var li = document.createElement("li");

    li.innerHTML =
        "<span class='expense-text'>" + title + " - Rs " + amount + "</span>" +
        "<div class='action-buttons'>" +
        "<button class='edit' onclick='editExpense(this)'>Edit</button> " +
        "<button class='delete' onclick='deleteExpense(this)'>Delete</button>" +
        "</div>";

    ul.appendChild(li);

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";

    calculateTotal();
}

function deleteExpense(button) {

    var li = button.parentNode.parentNode;
    li.remove();

    calculateTotal();
}

function editExpense(button) {

    var li = button.parentNode.parentNode;
    var text = li.getElementsByClassName("expense-text")[0].innerText;

    var parts = text.split(" - Rs ");
    document.getElementById("title").value = parts[0];
    document.getElementById("amount").value = parts[1];

    li.remove();

    calculateTotal();
}

function calculateTotal() {

    var ul = document.getElementById("expenseList");
    var items = ul.children;
    var total = 0;

    for (var i = 0; i < items.length; i++) {

        var text = items[i].getElementsByClassName("expense-text")[0].innerText;
        var parts = text.split(" - Rs ");
        total = total + Number(parts[1]);
    }

    document.getElementById("totalAmount").innerText = total;
}