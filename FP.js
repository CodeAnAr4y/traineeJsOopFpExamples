"use strict";

/*
Functional Programming:
1) Pure functions -> same input => same output, no side effects
2) Immutability -> do not mutate objects; return new ones
3) Higher-order funcs -> functions that take/return other functions
4) Composition -> build a bigger operation step by step
5) Declarative style -> use map/reduce instead of manual loops
6) Side effects at edges -> console.log / I/O only outside the core logic
*/

// pure functions
function deposit(balance, amount) {
  if (amount <= 0) throw new Error("deposit must be > 0");
  return balance + amount;
}

function withdraw(balance, amount) {
  if (amount <= 0) throw new Error("amount must be > 0");
  if (balance < amount) throw new Error("not enough money");
  return balance - amount;
}

// immutability
function createAccount(owner, balance = 0) {
  return { owner, balance };
}

function withDeposited(account, amount) {
  // returns a new object
  return { ...account, balance: deposit(account.balance, amount) };
}

function withWithdrawn(account, amount) {
  // returns a new object
  return { ...account, balance: withdraw(account.balance, amount) };
}

// higher order funcs
function withLog(transformFn, formatMessageFn) {
  return (input) => {
    const result = transformFn(input);
    console.log(formatMessageFn(result));
    return result;
  };
}

// Side effect
function sendEmail(to, message) {
  console.log(`EMAIL to ${to}: ${message}`);
}

// declarative style
function totalBalance(accounts) {
  return accounts.reduce((sum, acc) => sum + acc.balance, 0);
}

// DEMO _________________________________________

const acc0 = createAccount("Ava", 100);

const acc1 = withDeposited(acc0, 50);

const withdrawWithLog = withLog(
  (acc) => withWithdrawn(acc, 30),
  (acc) => `[LOG] Paid 30. New balance: ${acc.balance}`
);

const acc2 = withdrawWithLog(acc1);

sendEmail("ava@example.com", `Payment done. Balance: ${acc2.balance}`);

console.log("Total balance:", totalBalance([acc0, acc1, acc2]));
