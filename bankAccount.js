class BankAccount {
    constructor(accountNumber, accountHolder, balance = 0) {
        this.accountNumber = accountNumber;
        this.accountHolder = accountHolder;
        this.balance = balance;
    }
    render(container) {
    const row = document.createElement("div");
    row.className = "row";

    const values = [this.accountNumber, this.accountHolder, `£ ${this.balance}`];
    for (let i = 0; i < values.length; i++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.textContent = values[i];
      row.appendChild(cell);
    }

    container.appendChild(row);
  }

  static renderHeader(container) {
    const header = document.createElement("div");
    header.className = "row header";

    const labels = ["Account Number", "Account Holder", "Balance"];
    for (let i = 0; i < labels.length; i++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.textContent = labels[i];
      header.appendChild(cell);
    }

    container.appendChild(header);
  }

    deposit(amount) {

        this.balance += amount;
        console.log(`£${amount} deposited. Current balance: £${this.balance}`);
    }
    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Insufficient funds");
        } else {
            this.balance -= amount;
            console.log(`£${amount} withdrawn. Current balance: £${this.balance}`);
        }
    }
    checkBalance() {

        const container = document.getElementById("accountDisplay");
        const firstBalance = document.getElementById("firstBalance");
        const secondBalance = document.getElementById("secondBalance");

        console.log(`Account balance for ${this.accountHolder}: £ ${this.balance}`);

        if (this.accountNumber == 151219567) {
            firstBalance.textContent = (`£ ${this.balance}`);
        }
        else {
            secondBalance.textContent = (`£ ${this.balance}`);
        }

    }
    generateAccountNumbers() {
        if (accountNumber === "") {
            const numbers = new Set();
            while (numbers.size < 9) { // 9 numbers 
                const num = Math.floor(Math.random() * 100); // Generate random number range 0-99
                numbers.add(num);
            }
            document.getElementById("output").textContent = Array.from(numbers).join(", ");
        }
    }

}

export default BankAccount;