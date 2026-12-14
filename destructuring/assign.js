// Q1.1 What is array destructuring in JavaScript? Why do we use it?
console.log("Array destructuring means taking values from an array into separate variables in one line. It makes code short and easy.");

// Q1.2 Predict the output of the following code.
var employee = ["Riya", 25, "Developer"];
var [name, age, role] = employee;
console.log(name);
console.log(age);
console.log(role);


// Q1.3 Find and correct the error in the following code.
var colors = ["Red", "Green", "Blue"];
var [first, second, third] = colors;
console.log(first, second, third);

// Q1.4 Create an array containing a product's name, price, and quantity. Use destructuring to print them.
var product = ["Pen", 10, 5];
var [productName, price, quantity] = product;
console.log(productName, price, quantity);

// Q1.5 Given an array of five programming languages, extract the first three.
var languages = ["JavaScript", "Python", "Java", "C++", "PHP"];
var [lang1, lang2, lang3] = languages;
console.log(lang1, lang2, lang3);

// Q1.6 Extract the employee's name, salary, and city without using array indexes.
var employee = ["Karan", "IT", 25000, "Ahmedabad"];
var [name, , salary, city] = employee;
console.log(name, salary, city);

// Q1.7 Create an array containing the details of a book and display them in a sentence.
var book = ["Wings of Fire", "A.P.J. Abdul Kalam", 300, 1999];
var [title, author, price, year] = book;
console.log(`${title} by ${author} costs Rs. ${price} and was published in ${year}.`);

// Q2.1 How can we skip elements while using array destructuring? Explain with an example.
console.log("We can skip elements by leaving an empty space between commas.");
var [a, , c] = [1, 2, 3];
console.log(a, c);

// Q2.2 Predict the output.
var numbers = [10, 20, 30, 40, 50];
var [first, , third, , fifth] = numbers;
console.log(first);
console.log(third);
console.log(fifth);

// Q2.3 Find and correct the mistake to extract the first and third elements.
var fruits = ["Apple", "Mango", "Orange"];
var [first, , third] = fruits;
console.log(first);
console.log(third);

// Q2.4 Extract only the first and fourth elements using destructuring.
var subjects = ["Maths", "Science", "English", "Computer", "Physics"];
var [first, , , fourth] = subjects;
console.log(first, fourth);

// Q2.5 Extract only the name, city, and profession.
var person = ["Neha", 22, "Female", "Surat", "Designer"];
var [name, , , city, profession] = person;
console.log(name, city, profession);

// Q2.6 Extract the product name, brand, and category.
var details = ["Laptop", 45000, "Dell", 2, "Electronics"];
var [productName, , brand, , category] = details;
console.log(productName, brand, category);

// Q2.7 Extract the first, third, fifth, and seventh days of the week.
var days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
var [day1, , day3, , day5, , day7] = days;
console.log(day1, day3, day5, day7);

// Q3.1 What are default values in array destructuring? When are they used?
console.log("A default value is a backup value. It is used when the element is missing or undefined.");

// Q3.2 Predict the output.
var employee = ["Amit"];
var [name, department = "IT"] = employee;
console.log(name);
console.log(department);

// Q3.3 Find and correct the mistake. The expected output for price is 15000.
var product = ["Mobile"];
var [name, price = 15000] = product;
console.log(name);
console.log(price);

// Q3.4 Extract name, age, and city with default values 20 and "Surat".
var person = ["Meet"];
var [name, age = 20, city = "Surat"] = person;
console.log(name, age, city);

// Q3.5 Extract brand, price, RAM and storage with default values.
var laptop = ["HP", 55000];
var [brand, price, ram = "8GB", storage = "512GB"] = laptop;
console.log(brand, price, ram, storage);

// Q3.6 Predict the output and explain why the default value is used only for the missing element.
var data = ["JavaScript", undefined, null];
var [language, version = "ES6", category = "Programming"] = data;
console.log(language);
console.log(version);
console.log(category);
console.log("Default is used only for undefined. null is treated as a value, so category stays null.");

// Q3.7 Extract name, marks, and grade. Default grade is "Not Assigned".
var student = ["Pooja", 82];
var [name, marks, grade = "Not Assigned"] = student;
console.log(name, marks, grade);

// Q4.1 What is variable swapping? How can we swap two variables without a third variable?
console.log("Swapping means exchanging the values of two variables. We can do it with [a, b] = [b, a].");

// Q4.2 Predict the output.
var x = 50;
var y = 100;
[x, y] = [y, x];
console.log(x);
console.log(y);

// Q4.3 Find and correct the error to swap the values of a and b.
var a = 15;
var b = 25;
[a, b] = [b, a];
console.log(a, b);

// Q4.4 Create two variables firstName and lastName and swap their values.
var firstName = "Rahul";
var lastName = "Patel";
[firstName, lastName] = [lastName, firstName];
console.log(firstName, lastName);

// Q4.5 Rotate the values of a, b, and c using destructuring.
var a = 10;
var b = 20;
var c = 30;
[a, b, c] = [c, a, b];
console.log(a, b, c);

// Q4.6 Swap the values of x and z without changing y.
var x = 5;
var y = 10;
var z = 15;
[x, z] = [z, x];
console.log(x, y, z);

// Q4.7 Rotate the scores of three players.
var player1 = 40;
var player2 = 55;
var player3 = 70;
[player1, player2, player3] = [player3, player1, player2];
console.log(player1, player2, player3);

// Q5.1 What is the rest operator in array destructuring? Why do we use ...?
console.log("The rest operator (...) collects all the remaining elements into a new array.");

// Q5.2 Predict the output.
var numbers = [5, 10, 15, 20, 25];
var [first, second, ...remaining] = numbers;
console.log(first);
console.log(second);
console.log(remaining);

// Q5.3 Find and correct the error in the following code.
var subjects = ["Maths", "English", "Science", "Computer"];
var [first, ...remaining] = subjects;
console.log(first);
console.log(remaining);

// Q5.4 Extract the first two cities and store the remaining cities in another array.
var cities = ["Delhi", "Mumbai", "Pune", "Surat", "Jaipur", "Rajkot"];
var [city1, city2, ...otherCities] = cities;
console.log(city1, city2, otherCities);

// Q5.5 Extract the first mark and the remaining marks.
var allMarks = [85, 90, 78, 92, 88, 95];
var [firstMark, ...otherMarks] = allMarks;
console.log(firstMark, otherMarks);

// Q5.6 Extract the first three students and store the remaining students in an array.
var students = ["Aman", "Riya", "Karan", "Neha", "Vivek", "Priya", "Raj", "Sneha"];
var [student1, student2, student3, ...otherStudents] = students;
console.log(student1, student2, student3);
console.log(otherStudents);

// Q5.7 Extract mainProduct, secondaryProduct, and otherProducts.
var products = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];
var [mainProduct, secondaryProduct, ...otherProducts] = products;
console.log(mainProduct);
console.log(secondaryProduct);
console.log(otherProducts);

// Q6.1 What is object destructuring? How is it different from array destructuring?
console.log("Object destructuring takes values from an object using property names. Array destructuring takes values by position.");

// Q6.2 Predict the output.
var car = { brand: "Toyota", model: "Fortuner", year: 2024 };
var { brand, model, year } = car;
console.log(brand);
console.log(model);
console.log(year);

// Q6.3 Find and correct the error in the following code.
var employee = { name: "Rohan", salary: 35000, department: "Sales" };
var { name, salary, department } = employee;
console.log(name, salary, department);

// Q6.4 Create an object mobile and extract all the properties.
var mobile = { brand: "Samsung", model: "S24", price: 70000, color: "Black" };
var { brand, model, price, color } = mobile;
console.log(brand, model, price, color);

// Q6.5 Extract only name and city using object destructuring.
var person = { name: "Neha", age: 22, city: "Vadodara", profession: "Designer", country: "India" };
var { name, city } = person;
console.log(name, city);

// Q6.6 Extract courseName, fees, and mode in a different order.
var course = { courseName: "Full Stack Development", duration: "6 Months", fees: 30000, mode: "Online" };
var { mode, courseName, fees } = course;
console.log(courseName, fees, mode);

// Q6.7 Create an object movie and display the details in a sentence.
var movie = { name: "3 Idiots", director: "Rajkumar Hirani", rating: 8.4, releaseYear: 2009 };
var { name, director, rating, releaseYear } = movie;
console.log(`${name} was directed by ${director}, released in ${releaseYear} and rated ${rating}.`);

// Q7.1 What is variable renaming in object destructuring? Why do we use it?
console.log("Renaming means giving a property a new variable name. It is used to avoid same names or to make names clear.");

// Q7.2 Predict the output.
var user = { name: "Dhruv", age: 24 };
var { name: userName, age: userAge } = user;
console.log(userName);
console.log(userAge);

// Q7.3 Find and correct the error in the following code.
var product = { name: "Keyboard", price: 1200 };
var { name: productName, price } = product;
console.log(productName);
console.log(price);

// Q7.4 Extract name as customerName and city as customerCity.
var customer = { name: "Priya", city: "Rajkot", age: 25 };
var { name: customerName, city: customerCity } = customer;
console.log(customerName, customerCity);

// Q7.5 Create an object teacher and rename the properties.
var teacher = { name: "Mr. Shah", subject: "Maths", experience: 8 };
var { name: teacherName, subject: subjectName, experience: yearsOfExperience } = teacher;
console.log(teacherName, subjectName, yearsOfExperience);

// Q7.6 Extract and rename the properties as laptopBrand, laptopPrice, cpu, and memory.
var laptop = { brand: "Lenovo", price: 65000, processor: "Intel i7", ram: "16GB" };
var { brand: laptopBrand, price: laptopPrice, processor: cpu, ram: memory } = laptop;
console.log(laptopBrand, laptopPrice, cpu, memory);

// Q7.7 Extract the names of student and teacher into different variables.
var student = { name: "Jay" };
var teacher = { name: "Mrs. Mehta" };
var { name: studentName } = student;
var { name: teacherName } = teacher;
console.log(studentName, teacherName);

// Q8.1 What are default values in object destructuring? When does JavaScript use a default value?
console.log("A default value is used when the property is missing or its value is undefined.");

// Q8.2 Predict the output.
var employee = { name: "Kunal" };
var { name, salary = 25000 } = employee;
console.log(name);
console.log(salary);

// Q8.3 Find and correct the mistake. The expected output for role is "Admin".
var user = { username: "admin" };
var { username, role = "Admin" } = user;
console.log(username);
console.log(role);

// Q8.4 Extract name, branch, and semester with default semester 3.
var student = { name: "Hetal", branch: "CSE" };
var { name, branch, semester = 3 } = student;
console.log(name, branch, semester);

// Q8.5 Extract product, quantity and deliveryStatus with default "Pending".
var order = { product: "Headphones", quantity: 2 };
var { product, quantity, deliveryStatus = "Pending" } = order;
console.log(product, quantity, deliveryStatus);

// Q8.6 Predict the output and explain the difference between a missing property and a null property.
var user = { name: "Aarav", city: null };
var { name, city = "Ahmedabad", country = "India" } = user;
console.log(name);
console.log(city);
console.log(country);
console.log("country is missing, so default is used. city is null, which is a value, so default is not used.");

// Q8.7 Extract eventName, location, date, and organizer with default values.
var eventDetails = { eventName: "Tech Fest", location: "Auditorium" };
var { eventName, location: eventLocation, date = "Not Announced", organizer = "College Committee" } = eventDetails;
console.log(eventName, eventLocation, date, organizer);

// Q9.1 What is nested object destructuring? Why do we use it?
console.log("It means taking values from an object which is inside another object, in one line.");

// Q9.2 Predict the output.
var employee = { name: "Mehul", address: { city: "Surat", state: "Gujarat" } };
var { address: { city, state } } = employee;
console.log(city);
console.log(state);

// Q9.3 Find and correct the error. The expected output is Pune.
var company = { name: "Tech Solutions", location: { city: "Pune", country: "India" } };
var { location: { city } } = company;
console.log(city);

// Q9.4 Extract the employee's street and city using nested destructuring.
var employee = { name: "Ravi", address: { street: "MG Road", city: "Ahmedabad" } };
var { address: { street, city } } = employee;
console.log(street, city);

// Q9.5 Create an object school and display the principal's name and school's city.
var school = {
  schoolName: "Sunrise School",
  principal: { name: "Mrs. Joshi", experience: 15 },
  location: { city: "Surat", state: "Gujarat" }
};
var { principal: { name: principalName }, location: { city: schoolCity } } = school;
console.log(principalName, schoolCity);

// Q9.6 Extract name, screen, resolution, wifi, and bluetooth.
var tv = {
  name: "Smart TV",
  specifications: {
    screen: "55 inches",
    resolution: "4K",
    connectivity: { wifi: true, bluetooth: true }
  }
};
var { name, specifications: { screen: screenSize, resolution, connectivity: { wifi, bluetooth } } } = tv;
console.log(name, screenSize, resolution, wifi, bluetooth);

// Q9.7 Create an object college and extract all the details using nested destructuring.
var college = {
  collegeName: "ABC College",
  department: { departmentName: "Computer", hod: "Dr. Desai" },
  contact: { email: "abc@college.com", phone: "9876543210" }
};
var { collegeName, department: { departmentName, hod }, contact: { email, phone } } = college;
console.log(collegeName, departmentName, hod, email, phone);

// Q10.1 What is destructuring in function parameters? Why is it useful?
console.log("We can destructure an object directly in the function parameter, so we don't need to write object.property again and again.");

// Q10.2 Predict the output.
function display({ name, city }) {
  console.log(`${name} lives in ${city}`);
}
display({ name: "Ishita", city: "Mumbai" });

// Q10.3 Find and correct the error. The function should display Laptop and 50000.
function showProduct({ name, price }) {
  console.log(name);
  console.log(price);
}
showProduct({ name: "Laptop", price: 50000 });

// Q10.4 Create a function showEmployee() using parameter destructuring.
function showEmployee({ name, department, salary }) {
  console.log(name, department, salary);
}
showEmployee({ name: "Vivek", department: "HR", salary: 30000 });

// Q10.5 Create a function displayBook() using parameter destructuring.
function displayBook({ title, author, price }) {
  console.log(title, author, price);
}
displayBook({ title: "Godan", author: "Premchand", price: 250 });

// Q10.6 Complete the function calculateBill() and calculate the final amount after discount.
function calculateBill({ price, quantity, discount }) {
  var total = price * quantity - discount;
  console.log(`Final Bill: Rs. ${total}`);
}
calculateBill({ price: 500, quantity: 3, discount: 100 });

// Q10.7 Create a function displayStudent() using nested destructuring in the parameters.
function displayStudent({ name, branch, address: { city, state } }) {
  console.log(name, branch, city, state);
}
displayStudent({ name: "Diya", branch: "IT", address: { city: "Rajkot", state: "Gujarat" } });