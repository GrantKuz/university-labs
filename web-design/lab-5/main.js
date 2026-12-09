// Задание 1
const Book = {
    title: 'Мастер и Маргарита',
    author: 'Михаил Булгаков',
    year: 1967,
    pages: 480,
    getInfo() {
        return `${this.title} — ${this.author}, ${this.year} г.`;
    }
};
Book.genre = 'роман';
delete Book.pages;
console.log('Задание 1:', Book.getInfo());
console.log('genre через in:', 'genre' in Book);
console.log('pages через in:', 'pages' in Book);
console.log('Собственное свойство genre:', Book.hasOwnProperty('genre'));
console.log('Собственное свойство pages:', Book.hasOwnProperty('pages'));

// Задание 2
function Student(name, group, grades) {
    this.name = name;
    this.group = group;
    this.grades = grades;
}
Student.prototype.getAverage = function () {
    return this.grades.reduce((sum, grade) => sum + grade, 0) / this.grades.length;
};
Student.prototype.isPassed = function () {
    return this.getAverage() >= 60;
};
const anna = new Student('Анна', 'ОВБИ-305б', [80, 90, 70]);
const denis = new Student('Денис', 'ОВБИ-305б', [50, 60, 55]);
console.log('\nЗадание 2:', anna.name, anna.getAverage(), anna.isPassed());
console.log(denis.name, denis.getAverage(), denis.isPassed());
console.log('Методы общие:', anna.getAverage === denis.getAverage && anna.isPassed === denis.isPassed);
console.log('getAverage — собственный метод:', anna.hasOwnProperty('getAverage'));
console.log('getAverage находится в прототипе:', Student.prototype.hasOwnProperty('getAverage'));

// Задание 3
function Animal(name, sound) {
    this.name = name;
    this.sound = sound;
}
Animal.prototype.speak = function () {
    return `${this.name}: ${this.sound}`;
};
function Dog(name) {
    Animal.call(this, name, 'гав');
}
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.speak = function () {
    return `${Animal.prototype.speak.call(this)}!`;
};
const dog = new Dog('Шарик');
console.log('\nЗадание 3:', dog.speak());
console.log('dog instanceof Dog:', dog instanceof Dog);
console.log('dog instanceof Animal:', dog instanceof Animal);
console.log('Прототип dog === Dog.prototype:', Object.getPrototypeOf(dog) === Dog.prototype);
console.log('Прототип Dog.prototype === Animal.prototype:', Object.getPrototypeOf(Dog.prototype) === Animal.prototype);
