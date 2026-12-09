const { EventEmitter } = require('node:events');

// Задание 1
class Counter extends EventEmitter {
    constructor(max) {
        super();
        this.value = 0;
        this.max = max;
    }
    increment() {
        if (this.value >= this.max) {
            this.emit('error', new Error('Достигнут предел счётчика'));
            return;
        }
        this.value++;
        this.emit('change', this.value);
        if (this.value === this.max) this.emit('limit', this.value);
    }
}
const counter = new Counter(3);
counter.on('change', value => console.log('Значение:', value));
counter.once('limit', value => console.log('Предел достигнут:', value));
counter.on('error', err => console.log('Ошибка:', err.message));
for (let i = 0; i < 4; i++) counter.increment();

const withoutHandler = new Counter(1);
withoutHandler.increment();
try { withoutHandler.increment(); }
catch (err) { console.log('Без обработчика error:', err.message); }
