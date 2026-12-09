// Импорт модулей
const
{
    calculateAverage,
    findTopStudent,
    filterFailed,
    addLetterGrade
} = require("./Analize.js");

// Исходные данные из условия лабораторной работы
const grades = [
    { name: "Макар", score: 85 },
    { name: "Денис", score: 92 },
    { name: "Анна", score: 78 },
    { name: "Даша", score: 88 },
    { name: "Студент_X", score: 45 }
];

// Тест
console.log("Средний балл группы:", calculateAverage(grades));
console.log("Лучший студент:", findTopStudent(grades));
console.log("Должники:", filterFailed(grades, 60));
console.log("Буквенные оценки:");
console.table(addLetterGrade(grades));