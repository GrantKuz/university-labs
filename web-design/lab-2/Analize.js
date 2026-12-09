// средний балл группы
function calculateAverage(data)
{
    const total = data.reduce((sum, student) => sum + student.score, 0);
    return total / data.length;
}

// имя студента с максимальным баллом
function findTopStudent(data)
{
    return data.reduce((best, student) => student.score > best.score ? student : best).name;
}

// имена студентов с баллом ниже проходного
function filterFailed(data, passScore)
{
    return data
        .filter((student) => student.score < passScore)
        .map((student) => student.name);
}

// новый массив и буквенная оценка студентам
function addLetterGrade(data)
{
    return data.map((student) => ({
        ...student, letter: student.score >= 90 ? "A" : student.score >= 75 ? "B" : "C"
    }));
}

module.exports = {
    calculateAverage,
    findTopStudent,
    filterFailed,
    addLetterGrade
};