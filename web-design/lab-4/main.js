// Задание 1
function calculatePrice(price, tax) {
    return price + price * tax;
}

const cart = [];
function addToCart(product) {
    cart.push(product);
    console.log(`Добавлено в корзину: ${product}`);
}

// Задание 2
function factorial(n) {
    if (!Number.isInteger(n) || n < 0) return null;
    if (n === 0) return 1;
    return n * factorial(n - 1);
}

// Задание 3
const numbers = [5, 12, 8, 130, 44, 3];
const squares = numbers.filter(number => number > 10).map(number => number ** 2);

// Задание 4
const orders = [
    { product: 'Ноутбук', price: 50000, quantity: 1 },
    { product: 'Мышь', price: 1500, quantity: 2 },
    { product: 'Клавиатура', price: 3000, quantity: 1 }
];
const total = orders.reduce((sum, order) => sum + order.price * order.quantity, 0);

// Задание 5
function multiply(a) {
    function next(b) {
        return multiply(a * b);
    }
    next[Symbol.toPrimitive] = () => a;
    return next;
}

console.log('Задание 1:', calculatePrice(1000, 0.2));
addToCart('Мышь');
console.log('Корзина:', cart);
console.log('Задание 2:', factorial(0), factorial(5), factorial(-1));
console.log('Задание 3:', squares);
console.log('Задание 4:', total);
console.log('Задание 5:', Number(multiply(2)(3)), Number(multiply(2)(3)(4)));
