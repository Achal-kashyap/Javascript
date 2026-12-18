// ===== Spread with Arrays =====

// Q1 - Create a new array that is an exact copy of [10, 20, 30] using spread, then add 40 at the end without changing the original
let original = [10, 20, 30];
let copy = [...original];
copy.push(40);
console.log(original, copy);

// Q2 - Merge frontend and backend into a single array called fullStack using spread
let frontend = ["HTML", "CSS"];
let backend = ["Node", "MongoDB"];
let fullStack = [...frontend, ...backend];
console.log(fullStack);

// Q3 - Create a new array with 0 at the beginning, all scores in the middle, 100 at the end; convert "JavaScript" into an array of characters using spread
let scores = [45, 67, 89, 32, 90];
let newScores = [0, ...scores, 100];
let chars = [..."JavaScript"];
console.log(newScores, chars);

// ===== Spread with Objects =====

// Q1 - Make a shallow copy of the student object using spread
let student = { name: "Arjun", age: 19 };
let studentCopy = { ...student };
console.log(studentCopy);

// Q2 - Merge the personal and academic objects into one
let personal = { name: "Krishna", city: "Ahmedabad" };
let academic = { branch: "CSE", year: 2 };
let merged = { ...personal, ...academic };
console.log(merged);

// Q3 - Keep all properties of user, change age to 21, add college: "CodingGita", original must remain unchanged
let user = { name: "Jenil", age: 20, city: "Surat" };
let updatedUser = { ...user, age: 21, college: "CodingGita" };
console.log(user, updatedUser);

// ===== Spread in Function Calls =====

// Q1 - Write multiply(a, b, c) that returns the product, call it by spreading [2, 4, 5]
function multiply(a, b, c) {
  return a * b * c;
}
console.log(multiply(...[2, 4, 5]));

// Q2 - Use spread with Math.max() to find the highest number from [78, 92, 65, 88, 95]
let nums = [78, 92, 65, 88, 95];
console.log(Math.max(...nums));

// Q3 - Create introduce(name, age, city), call it by spreading an array; show what happens with more or fewer than 3 elements
function introduce(name, age, city) {
  console.log(`My name is ${name}, I am ${age} years old and I live in ${city}.`);
}
introduce(...["Arjun", 19, "Surat"]);
introduce(...["Arjun", 19, "Surat", "Extra"]); // extra value ignored
introduce(...["Arjun", 19]); // missing value becomes undefined

// ===== Rest in Function Parameters =====

// Q1 - Write sumAll(...numbers) that accepts any number of arguments and returns their total sum
function sumAll(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sumAll(1, 2, 3, 4, 5));

// Q2 - Create showDetails(firstName, ...otherInfo) that prints the first name separately and the remaining values as an array
function showDetails(firstName, ...otherInfo) {
  console.log(firstName);
  console.log(otherInfo);
}
showDetails("Arjun", 19, "CSE", "Surat");

// Q3 - Write calculateAverage(...marks) that returns the average, 0 if no marks are passed, and handle the case of only one mark
function calculateAverage(...marks) {
  if (marks.length === 0) return 0;
  if (marks.length === 1) return marks[0];
  return marks.reduce((total, m) => total + m, 0) / marks.length;
}
console.log(calculateAverage(), calculateAverage(80), calculateAverage(70, 80, 90));

// ===== Rest in Array Destructuring =====

// Q1 - From ["HTML", "CSS", "JavaScript", "React"], extract first element into first and the remaining into rest
let [first, ...rest] = ["HTML", "CSS", "JavaScript", "React"];
console.log(first, rest);

// Q2 - From colors, extract the first two colors into separate variables and collect the rest into a new array
let colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
let [color1, color2, ...remainingColors] = colors;
console.log(color1, color2, remainingColors);

// Q3 - Extract monitor, viceMonitor, and the remaining names into students; write a function that adds any number of extra names using rest
let [monitor, viceMonitor, ...students] = ["Arjun", "Mahir", "Krishna", "Jenil", "Aryan", "Dev"];
function addStudents(...names) {
  students.push(...names);
}
addStudents("Raj", "Om");
console.log(monitor, viceMonitor, students);

// ===== Rest in Object Destructuring =====

// Q1 - From the student object, extract name into a variable and put the remaining properties into details
let student2 = { name: "Arjun", age: 19, branch: "CSE" };
let { name: studentName, ...details } = student2;
console.log(studentName, details);

// Q2 - From product, extract title and price into separate variables and collect the rest into info
let product = { id: 101, title: "Laptop", price: 45000, brand: "Dell", rating: 4.5 };
let { title, price, ...info } = product;
console.log(title, price, info);

// Q3 - From user, extract name and skills, put everything else into profile; create a function that accepts any number of extra skills using rest and returns the combined skills array
let user2 = {
  name: "Krishna",
  age: 20,
  city: "Ahmedabad",
  skills: ["HTML", "CSS", "JS"],
  college: "CodingGita",
};
let { name: userName, skills, ...profile } = user2;
function addSkills(...newSkills) {
  return [...skills, ...newSkills];
}
console.log(userName, profile, addSkills("React", "Node"));