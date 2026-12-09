// Задание 3а
let logCount = 0;
const account = { balance: 100 };
function log(message) { logCount++; console.log(message); }
function canWithdraw(acc, amount) { return acc.balance >= amount; }
function withdraw(acc, amount) { acc.balance -= amount; return acc.balance; }
const r1 = canWithdraw(account, 50) && withdraw(account, 50);
if (!r1) log('Первое снятие не удалось');
const r2 = canWithdraw(account, 50) && withdraw(account, 50);
if (!r2) log('Второе снятие не удалось');
const r3 = canWithdraw(account, 50) && withdraw(account, 50);
if (!r3) log('Третье снятие не удалось');
log('Запись в журнал') || log('Резервная запись в журнал');
const bonus = account.balance || withdraw(account, -10);
console.log(account.balance, logCount, r1, r2, r3, bonus);

// Задание 3б: пример 1
let messages = 0;
function notify() { messages++; console.log('Уведомление'); }
const enabled = false;
enabled && notify();
console.log('При false вызовов:', messages);
if (enabled) notify();
else console.log('Уведомления отключены');

// Задание 3б: пример 2
let visits = 0;
function save() { visits++; }
save() || save();
console.log('Сохранений через ||:', visits);
visits = 0;
save();
console.log('Сохранений после исправления:', visits);
