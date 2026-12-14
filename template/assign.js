// Q1.1 What is the purpose of ${} in template literals? Explain with a simple example.
console.log("${} is used to insert a variable or expression inside a string.");
let name = "Riya";
console.log(`Hello ${name}`);

// Q1.2 Predict the output of the following code.
let firstName = "Rahul";
let city = "Ahmedabad";
console.log(`My name is ${firstName} and I live in ${city}.`);

// Q1.3 Find and correct the error in the following code.
let product = "Laptop";
let price = 45000;
let message = `The ${product} costs Rs. ${price}`;
console.log(message);

// Q1.4 Create variables studentName, collegeName, and semester. Use template literals to print the message.
let studentName = "Priya";
let collegeName = "ABC College";
let semester = 2;
console.log(`My name is ${studentName}. I study at ${collegeName} in semester ${semester}.`);

// Q1.5 Create variables movieName, actor, and releaseYear. Print a sentence using all three variables.
let movieName = "3 Idiots";
let actor = "Aamir Khan";
let releaseYear = 2009;
console.log(`${movieName} is a movie of ${actor}, released in ${releaseYear}.`);

// Q1.6 What is the difference between the two statements? Explain why their outputs are different.
let name2 = "Amit";
console.log(`Hello ${name2}`);
console.log(`Hello name`);
console.log("In the first one ${name} gives the value of the variable. In the second one name is just normal text.");

// Q1.7 Create variables itemName, quantity, and price. Calculate the total amount and print the message.
let itemName = "notebooks";
let quantity = 3;
let price2 = 50;
console.log(`You purchased ${quantity} ${itemName} at Rs. ${price2} each. Total amount: Rs. ${quantity * price2}.`);

// Q2.1 What is an expression in JavaScript? How can we use an expression inside ${}?
console.log("An expression is code that gives a value, like 5 + 3. We write it inside ${} and its result is added to the string.");
console.log(`Sum is ${5 + 3}`);

// Q2.2 Predict the output.
let x = 15;
let y = 5;
console.log(`Addition: ${x + y}`);
console.log(`Division: ${x / y}`);
console.log(`Remainder: ${x % y}`);

// Q2.3 Predict the output of the following code.
let a = 12;
let b = 8;
console.log(`Result: ${a + b * 2}`);
console.log(`Result: ${(a + b) * 2}`);

// Q2.4 Create two variables length and width. Print the area and perimeter of a rectangle using template literals.
let length = 10;
let width = 5;
console.log(`Area: ${length * width}`);
console.log(`Perimeter: ${2 * (length + width)}`);

// Q2.5 Create variables principal, rate, and time. Calculate simple interest and print the result.
let principal = 10000;
let rate = 5;
let time = 2;
console.log(`Simple Interest: ${(principal * rate * time) / 100}`);

// Q2.6 Find and correct the error in the code. The expected output is Average: 15.
let num1 = 20;
let num2 = 10;
console.log(`Average: ${(num1 + num2) / 2}`);

// Q2.7 Create variables totalMarks and totalSubjects. Calculate the average marks and print the message.
let totalMarks = 425;
let totalSubjects = 5;
console.log(`You scored an average of ${totalMarks / totalSubjects} marks.`);

// Q3.1 What is a multiline string? How do template literals make it easier to create multiline strings?
console.log(`A multiline string is a string written on more than one line.
With backticks we can just press Enter, no need to use \\n.`);

// Q3.2 Predict the output of the following code.
let message2 = `
JavaScript
Python
Java
`;
console.log(message2);

// Q3.3 Find and correct the error to print the message on three separate lines.
let details = `Name: Riya
Age: 20
Course: B.Tech`;
console.log(details);

// Q3.4 Create a multiline string using template literals to display the employee details.
let employee = `Employee Details
Name: Karan
Department: Development
Salary: 30000`;
console.log(employee);

// Q3.5 Create a multiline string to display a restaurant menu containing at least four food items with their prices.
let menu = `Restaurant Menu
Pizza - Rs. 200
Burger - Rs. 100
Pasta - Rs. 150
Sandwich - Rs. 80`;
console.log(menu);

// Q3.6 Write a JavaScript program that stores a university notice in a multiline string and displays it.
let notice = `IMPORTANT NOTICE
----------------
Examination starts from 15 January.
Students must carry their ID cards.
Report 30 minutes before the exam.`;
console.log(notice);

// Q3.7 Create a multiline string for an invoice containing customer details, product details, quantity, price, and total amount.
let customer = "Neha";
let product2 = "Keyboard";
let quantity2 = 2;
let price3 = 700;
console.log(`INVOICE
Customer: ${customer}
Product: ${product2}
Quantity: ${quantity2}
Price: Rs. ${price3}
Total Amount: Rs. ${quantity2 * price3}`);

// Q4.1 What are HTML templates in JavaScript? Why are template literals useful when creating HTML content dynamically?
console.log("An HTML template is HTML code written inside a JavaScript string. Template literals let us write it on many lines and add variables easily.");

// Q4.2 Predict the output of the following code.
let product3 = "Smartphone";
let price4 = 25000;
let html = `
<div>
    <h2>${product3}</h2>
    <p>Price: Rs. ${price4}</p>
</div>
`;
console.log(html);

// Q4.3 Find and correct the mistake in the following code.
let course = "Full Stack Development";
let duration = "6 Months";
let card = `
<div>
    <h2>${course}</h2>
    <p>${duration}</p>
</div>
`;
console.log(card);

// Q4.4 Create an HTML template for a book card using variables bookName, author, and price.
let bookName = "Wings of Fire";
let author = "A.P.J. Abdul Kalam";
let price5 = 300;
console.log(`
<div>
    <h2>${bookName}</h2>
    <p>Author: ${author}</p>
    <p>Price: Rs. ${price5}</p>
</div>
`);

// Q4.5 Create an HTML template for a restaurant menu item using the variables dishName, category, and price.
let dishName = "Paneer Tikka";
let category = "Starter";
let price6 = 220;
console.log(`
<div>
    <h2>${dishName}</h2>
    <p>Category: ${category}</p>
    <p>Price: Rs. ${price6}</p>
</div>
`);

// Q4.6 Create an HTML template for an employee profile using employeeName, designation, department, and experience.
let employeeName = "Arjun";
let designation = "Developer";
let department = "IT";
let experience = 3;
console.log(`
<div>
    <h2>${employeeName}</h2>
    <p>Designation: <span>${designation}</span></p>
    <p>Department: <span>${department}</span></p>
    <p>Experience: <span>${experience} years</span></p>
</div>
`);

// Q4.7 Create an HTML template for a shopping product card using productName, price, discount, and stockStatus.
let productName = "Shoes";
let price7 = 2000;
let discount = 10;
let stockStatus = "In Stock";
console.log(`
<div>
    <h2>${productName}</h2>
    <p>Price: Rs. ${price7}</p>
    <p>Discount: ${discount}%</p>
    <p>Discounted Price: Rs. ${price7 - (price7 * discount) / 100}</p>
    <p>${stockStatus}</p>
</div>
`);

// Q5.1 What is the purpose of using a ternary operator inside ${}? Explain with a simple example.
console.log("It is used to show different text based on a condition.");
let marks = 60;
console.log(`Result: ${marks >= 35 ? "Pass" : "Fail"}`);

// Q5.2 Predict the output.
let age = 17;
console.log(`Entry: ${age >= 18 ? "Allowed" : "Not Allowed"}`);

// Q5.3 Predict the output of the following code.
let temperature = 38;
let message3 = `Weather: ${
    temperature > 40 ? "Very Hot" :
    temperature >= 30 ? "Hot" : "Pleasant"
  }`;
console.log(message3);

// Q5.4 Create a variable balance. Display "Sufficient Balance" if it is 500 or more, otherwise "Low Balance".
let balance = 800;
console.log(`${balance >= 500 ? "Sufficient Balance" : "Low Balance"}`);

// Q5.5 Create a variable attendance. Display "Eligible for Exam" if it is at least 75%, otherwise "Not Eligible".
let attendance = 80;
console.log(`${attendance >= 75 ? "Eligible for Exam" : "Not Eligible"}`);

// Q5.6 Create a variable number. Use a nested ternary operator to display whether it is positive, negative, or zero.
let number = -5;
console.log(`Number is ${number > 0 ? "Positive" : number < 0 ? "Negative" : "Zero"}`);

// Q5.7 Create variables marks and studentName. Use a nested ternary operator to display the student's result.
let studentName2 = "Riya";
let marks2 = 82;
console.log(`${studentName2}: ${
    marks2 >= 90 ? "Excellent" :
    marks2 >= 75 ? "Very Good" :
    marks2 >= 50 ? "Pass" : "Fail"
  }`);

// Q6.1 How can we access object properties and array elements inside a template literal? Explain with examples.
console.log("Object properties are accessed with a dot and array elements with an index.");
let user = { name: "Ravi" };
let fruits = ["Apple", "Mango"];
console.log(`Name: ${user.name}, Fruit: ${fruits[0]}`);

// Q6.2 Predict the output.
let employee2 = {
  name: "Meera",
  department: "HR"
};
console.log(`Employee: ${employee2.name}`);
console.log(`Department: ${employee2.department}`);

// Q6.3 Predict the output of the following code.
let colors = ["Red", "Blue", "Green"];
console.log(`First Color: ${colors[0]}`);
console.log(`Last Color: ${colors[colors.length - 1]}`);

// Q6.4 Create an object car with properties brand, model, and year. Display all its details in a single sentence.
let car = { brand: "Maruti", model: "Swift", year: 2022 };
console.log(`My car is ${car.brand} ${car.model} of year ${car.year}.`);

// Q6.5 Create an array containing five city names. Use a template literal and the join() method to display them.
let cities = ["Delhi", "Mumbai", "Pune", "Surat", "Jaipur"];
console.log(`My favourite cities are ${cities.slice(0, 4).join(", ")} and ${cities[4]}.`);

// Q6.6 Create an object order containing customerName, product, and quantity. Print an order summary with total price.
let order = { customerName: "Kunal", product: "Mouse", quantity: 3 };
let price8 = 400;
console.log(`Order Summary
Customer: ${order.customerName}
Product: ${order.product}
Quantity: ${order.quantity}
Total Price: Rs. ${order.quantity * price8}`);

// Q6.7 Create an array of three student objects and display the details of the second student.
let students = [
  { name: "Aman", branch: "CSE", marks: 75 },
  { name: "Ananya", branch: "IT", marks: 88 },
  { name: "Vikas", branch: "ECE", marks: 69 }
];
console.log(`Student Name: ${students[1].name}
Branch: ${students[1].branch}
Marks: ${students[1].marks}`);

// Q7.1 Which symbol is used to create template literals? Why can't we use single or double quotes for interpolation?
console.log("Backtick (`) is used. Single and double quotes treat ${} as normal text.");

// Q7.2 Predict the output.
let name3 = "Rohit";
console.log(`Hello name`);
console.log(`Hello ${name3}`);

// Q7.3 Find and correct the errors in the following code.
let price9 = 500;
console.log(`The price is ${price9}`);

// Q7.4 Write the correct syntax to insert a variable named courseName into a template literal.
let courseName = "JavaScript";
console.log(`Course: ${courseName}`);

// Q7.5 Find and correct all the mistakes in the following code.
let name4 = "Sneha";
let age2 = 21;
let message4 = `My name is ${name4}
I am ${age2} years old.`;
console.log(message4);

// Q7.6 The code should give Total: 100. Identify the mistake and rewrite the correct statement.
let a2 = 40;
let b2 = 60;
console.log(`Total: ${a2 + b2}`);

// Q7.7 Write a program using template literals to display the product bill.
let product4 = "Headphones";
let quantity3 = 2;
let price10 = 1500;
console.log(`Product: ${product4}
Quantity: ${quantity3}
Price per item: Rs. ${price10}
Total Amount: Rs. ${quantity3 * price10}`);