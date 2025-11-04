import BankAccount from './bankAccount.js';

// Create instances of BankAccount
const account1 = new BankAccount(151219567, 'Account One', 0);
const account2 = new BankAccount(221231871, 'Account two', 100);
const accounts = [account1, account2];
const container = document.getElementById("accountDisplay");

BankAccount.renderHeader(container);

for (let i = 0; i < accounts.length; i++) {
  accounts[i].render(container);
}

// Deposit money
account1.deposit(500);
account2.deposit(200);

// Withdraw money
account1.withdraw(200);
account2.withdraw(300);

// Check balances
account1.checkBalance();
account2.checkBalance();
