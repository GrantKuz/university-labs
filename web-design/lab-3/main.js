// Лабораторная работа № 3. Функции в JavaScript.

// Задача 1. Цена со скидкой в процентах.
function calculateDiscountedPrice(price, discount = 0) {
    return price * (1 - discount / 100);
}

// Задача 2. Проверка четности через Function Expression.
const isEven = function (number) {
    return number % 2 === 0;
};

// Задача 3. Порядок параметров: имя, фамилия.
// Единственный аргумент считается фамилией.
const formatName = (firstName = '', lastName = '') => {
    if (firstName && lastName) return `${lastName}, ${firstName}`;
    if (lastName) return `Уважаемый(ая) ${lastName}`;
    if (firstName) return `Уважаемый(ая) ${firstName}`;
    return 'Аноним';
};

// Задача 4. Передача функции как аргумента.
function mathOperation(a, b, operation) {
    return operation(a, b);
}

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;

// Задача 5. Замыкание сохраняет выбранную приветственную фразу.
function createGreeting(phrase) {
    return (name) => `${phrase}, ${name}!`;
}

console.log('Задача 1. Скидка:');
console.log('1000, скидка 10%:', calculateDiscountedPrice(1000, 10));
console.log('500, без скидки:', calculateDiscountedPrice(500));

console.log('\nЗадача 2. Четность:');
console.log('4:', isEven(4));
console.log('7:', isEven(7));

console.log('\nЗадача 3. Форматирование имени:');
console.log('Анна Иванова:', formatName('Анна', 'Иванова'));
console.log('Только фамилия:', formatName('Иванова'));
console.log('Без аргументов:', formatName());

console.log('\nЗадача 4. Операции:');
console.log('10 + 5 =', mathOperation(10, 5, add));
console.log('10 - 5 =', mathOperation(10, 5, subtract));
console.log('10 * 5 =', mathOperation(10, 5, multiply));

console.log('\nЗадача 5. Приветствия:');
const sayHi = createGreeting('Привет');
const sayHello = createGreeting('Hello');
console.log(sayHi('Анна'));
console.log(sayHello('John'));
