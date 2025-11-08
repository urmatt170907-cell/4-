let numbers = [1, 2, 3, 4, 5, 6];

numbers.push(7);
numbers.shift();

let even = numbers.filter(num => num % 2 === 0);
let doubled = numbers.map(x => x * 5);

let sum = numbers.reduce((prev, current) => prev + current, 0);

let average = sum / numbers.length;

numbers.sort((a, b) => a - b);

console.log(even);
console.log(doubled);
console.log(numbers);
console.log(average);

const celebrities = [
    {name: "Майкл Джордан", age: 62, role: "🏀 Баскетбол"},
    {name: "Арнольд Шварценеггер", age: 77, role: "🏋️ Бодибилдинг"},
    {name: "Майкл Фелпс", age: 40, role: "🏊 Плавание"},
    {name: "Усэйн Болт", age: 39, role: "🏃 Лёгкая атлетика (спринт)"},
    {name: "Серена Уильямс", age: 44, role: "🎾 Теннис"},
    {name: "Мухаммед Али", age: 74, role: "🥊 Бокс"},
    {name: "Лионель Месси", age: 38, role: "⚽ Футбол"},
    {name: "Хабиб Нурмагомедов", age: 37, role: "🥋 MMA / борьба"},
    {name: "Симона Байлз", age: 28, role: "🤸‍♀️ Гимнастика"},
    {name: "Валентино Росси", age: 46, role: "🏍️ Мотоспорт"}
];

console.log(
    celebrities.map((celebrities) => {
        return celebrities.name;
    })
);

celebrities.forEach(c => {
    console.log(`${c.name} is a ${c.role}`);
});

const oldest = celebrities.reduce((prev, current) => {
    return (current.age > prev.age) ? current : prev;
});

console.log(oldest);

const youngest = celebrities.reduce((prev, current) => {
    return (current.age < prev.age) ? current : prev;
});
const ageDifference = oldest.age - youngest.age;

console.log(`Самый старший: ${oldest.name}, самый младший: ${youngest.name}`);
console.log(`Разница в возрасте: ${ageDifference} лет`);

const hasMinor = celebrities.some(c => c.age < 18);
console.log(hasMinor);

const over20 = celebrities.filter(c => c.age > 20);

console.log(over20);
over20.forEach(c => console.log(`${c.name} is ${c.age} years old`));






