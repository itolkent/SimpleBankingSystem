
function addNewAccount() {
    document.getElementById("banking_container").style.display = "block";
    showaddAccount.style.display = "block";
    showWithdraw.style.display = "none";
    showDeposit.style.display = "none";
    showCheckBalance.style.display = "none";

    const number = Math.floor(100000000 + Math.random() * 900000000);
    document.getElementById("numberInput").placeholder = number.toString();

}
function transactionDeposit() {
    document.getElementById("banking_container").style.display = "block";

    showaddAccount.style.display = "none";
    showWithdraw.style.display = "none";
    showDeposit.style.display = "block";
    showCheckBalance.style.display = "none";
}
function transactionWithdraw() {
    document.getElementById("banking_container").style.display = "block";

    showaddAccount.style.display = "none";
    showWithdraw.style.display = "block";
    showDeposit.style.display = "none";
    showCheckBalance.style.display = "none";

}
function CheckingBalance() {
    document.getElementById("banking_container").style.display = "block";

    showaddAccount.style.display = "none";
    showWithdraw.style.display = "none";
    showDeposit.style.display = "none";
    showCheckBalance.style.display = "block";

}
function clearContainer() {
    document.getElementById("banking_container").innerHTML = "";
}
