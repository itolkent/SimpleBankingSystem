class BankAccount {
    constructor(accountNumber, accountHolder, balance = 0) {
        this.accountNumber = accountNumber;
        this.accountHolder = accountHolder;
        this.balance = balance;
    }
    deposit(amount) {

        this.balance += amount;
        console.log(`$${amount} deposited. Current balance: $${this.balance}`);
    }
    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Insufficient funds");
        } else {
            this.balance -= amount;
            console.log(`$${amount} withdrawn. Current balance: $${this.balance}`);
        }
    }
    checkBalance() {

        const firstBalance = document.getElementById("firstBalance");

        const secondBalance = document.getElementById("secondBalance");
        console.log(`Account balance for ${this.accountHolder}: £ ${this.balance}`);

        if (this.accountNumber == 151219567) {
            firstBalance.textContent = (`£ ${this.balance}`);
        }
        else {
            secondBalance.textContent = (`£ ${this.balance}`);
        }
        // accountList.innerHTML = ""; // Clear previous entries

    }
    generateAccountNumbers() {
        if (accountNumber === "") {
            const numbers = new Set();
            while (numbers.size < 9) {
                const num = Math.floor(Math.random() * 100); // Range: 0–99
                numbers.add(num);
            }
            document.getElementById("output").textContent = Array.from(numbers).join(", ");
        }
    }

}

export default BankAccount;