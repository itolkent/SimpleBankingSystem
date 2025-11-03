
function addNewAccount() {
    document.getElementById("banking_container").style.display = "block";
    showaddAccount.style.display = "block"; // display fragment
    showWithdraw.style.display = "none"; // remove display 
    showDeposit.style.display = "none";  // remove display 
    showCheckBalance.style.display = "none"; // remove display 

    const number = Math.floor(100000000 + Math.random() * 900000000);
    document.getElementById("numberInput").placeholder = number.toString();

}
function transactionDeposit() {
    document.getElementById("banking_container").style.display = "block";

    showaddAccount.style.display = "none"; // remove display 
    showWithdraw.style.display = "none"; // remove display 
    showDeposit.style.display = "block"; // display fragment
    showCheckBalance.style.display = "none"; // remove display 
}
function transactionWithdraw() {
    document.getElementById("banking_container").style.display = "block";

    showaddAccount.style.display = "none"; // remove display 
    showWithdraw.style.display = "block"; // display fragment
    showDeposit.style.display = "none"; // remove display 
    showCheckBalance.style.display = "none"; // remove display 

}
function CheckingBalance() {
    document.getElementById("banking_container").style.display = "block";

    showaddAccount.style.display = "none"; // remove display 
    showWithdraw.style.display = "none"; // remove display 
    showDeposit.style.display = "none"; // remove display 
    showCheckBalance.style.display = "block"; // display fragment

}
function clearContainer() {
    document.getElementById("banking_container").innerHTML = ""; // clear container
}
