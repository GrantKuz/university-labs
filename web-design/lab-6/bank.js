// Задания 1 и 2
class BankError extends Error {
    constructor(message, options) {
        super(message, options);
        this.name = new.target.name;
    }
}
class InvalidAmountError extends BankError {}
class InsufficientFundsError extends BankError {
    constructor(requested, available) {
        super('Недостаточно средств');
        this.requested = requested;
        this.available = available;
    }
}
class BankAccount {
    static count = 0;
    #balance = 0;
    constructor(owner) {
        this.owner = owner;
        BankAccount.count++;
    }
    get balance() { return this.#balance; }
    deposit(amount) {
        if (!Number.isFinite(amount) || amount <= 0) throw new InvalidAmountError('Сумма должна быть положительным числом');
        this.#balance += amount;
    }
    withdraw(amount) {
        if (!Number.isFinite(amount) || amount <= 0) throw new InvalidAmountError('Сумма должна быть положительным числом');
        if (amount > this.#balance) throw new InsufficientFundsError(amount, this.#balance);
        this.#balance -= amount;
    }
    static compare(a, b) { return a.balance - b.balance; }
}
class SavingsAccount extends BankAccount {
    #rate;
    constructor(owner, rate, limit) {
        super(owner);
        this.rate = rate;
        if (!Number.isFinite(limit) || limit <= 0) throw new InvalidAmountError('Лимит должен быть положительным числом');
        this.limit = limit;
    }
    get rate() { return this.#rate; }
    set rate(value) {
        if (!Number.isFinite(value) || value < 0 || value > 100) throw new BankError('Ставка должна быть от 0 до 100');
        this.#rate = value;
    }
    addInterest() {
        const interest = this.balance * this.rate / 100;
        if (interest > 0) this.deposit(interest);
    }
    withdraw(amount) {
        if (!Number.isFinite(amount) || amount <= 0) throw new InvalidAmountError('Сумма должна быть положительным числом');
        if (amount > this.limit) throw new InvalidAmountError('Превышен лимит снятия');
        super.withdraw(amount);
    }
}
function transfer(from, to, amount) {
    try {
        from.withdraw(amount);
        to.deposit(amount);
        console.log('Перевод выполнен');
    } catch (err) {
        if (err instanceof InsufficientFundsError) console.log(`Недостаточно средств: нужно ${err.requested}, доступно ${err.available}`);
        else if (err instanceof InvalidAmountError) console.log(`Некорректная сумма: ${err.message}`);
        else throw err;
    } finally {
        console.log('Операция перевода завершена');
    }
}
function loadAccount(json) {
    try { return JSON.parse(json); }
    catch (err) { throw new BankError('Не удалось прочитать данные', { cause: err }); }
}

const account = new BankAccount('Анна');
const savings = new SavingsAccount('Денис', 10, 500);
account.deposit(1000);
savings.deposit(200);
savings.addInterest();
console.log('Балансы:', account.balance, savings.balance, 'счетов:', BankAccount.count);
console.log('Сравнение:', BankAccount.compare(account, savings));
console.log('instanceof:', savings instanceof SavingsAccount, savings instanceof BankAccount);
console.log('Цепочка прототипов:', Object.getPrototypeOf(SavingsAccount.prototype) === BankAccount.prototype);
try { Function('obj', 'return obj.#balance')(account); }
catch (err) { console.log('Доступ к приватному полю:', err.name); }
try { BankAccount('Анна'); }
catch (err) { console.log('Вызов без new:', err.name); }
try { savings.rate = 101; }
catch (err) { console.log('Ставка:', err.message); }
transfer(account, savings, 100);
transfer(savings, account, 1000);
transfer(account, savings, -1);
transfer(account, savings, 2000);
try { loadAccount('{'); }
catch (err) { if (err instanceof BankError) console.log(err.message, 'Причина:', err.cause.message); else throw err; }
