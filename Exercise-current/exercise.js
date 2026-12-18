// let arr = [
//   [1, 2, 3],
//   [4, 7, 6],
//   [8, 8, 9]
// ];
// console.log(arr[2][2])

// for(let i=0; i<arr.length; i++){
//     let bag=""
//     for(let j=0; j<arr[i].length;j++){
//          console.log(arr[i][j])+" "
//     }
//     console.log(bag)
// }
// console.log(bag)
// for(let i=0; i<arr.length; i++){
//     let bag=""
//     for(let j=0; j<arr[i].length;j++){
//         bag+=arr[i][j]+" "
//     }
//     console.log(bag)
// }
// dia=0
// sec_dia=0
// for(let i=0; i<arr.length; i++){
//     for(let j=0; j<arr[i].length;j++){
//         if(i==j){
//             dia+=arr[i][i]
//         }
//         if (i + j == arr.length - 1){
//             sec_dia+=arr[i][j]
//         }
//     }
// } 
// console.log(dia)
// console.log(sec_dia)

// let mat=[
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9]
// ];
// for(let i=0;i<mat.length;i++){
//     let bag=" "
//     for(let j=0;j<arr[i].length;j++){
//         bag+=mat[i][j]
//     }
//     console.log(bag)
// }

// let arr1 = [
//   [1, 2, 3],
//   [4, 15, 6],
//   [8, 8, 9]
// ]
// let l=0
// for(let i=0;i<arr1.length;i++){
//     for(let j=0;j<arr1.length;j++){
//         if(arr1[i][j]>l){
//             l=arr1[i][j]
//         }
//     }
// }
// console.log(l)

// let m=[]
// for(let i=0;i<=4;i++){
//     mi=[]
//     for(let j=0;j<=4;j++){
//         let cell_v=(i+1)*(j+1)
//         mi[j]=cell_v;
//     }
//     m.push(mi)
// }
// console.log(m)

// let arr3 =[
//   [1, 2, 3],
//   [8, 8, 6],
//   [7, 7, 9]
// ];
// let dup=0
// for(let i=0;i<arr3.length;i++){
//     for(let j=0;j<arr3[i].length;j++){
//         for (let x = 0; x < arr3.length; x++) {
//             for (let y = 0; y < arr3[x].length; y++) {
//                 if((i!=x || j!=y) && arr3[i][j]==arr3[x][y]){
//                     dup=arr3[i][j]
//                 }
//             }
//         }
//     }
// }
// console.log(dup)


// function greet(name) {
// return ("Welcome to CodingGita, "+ name);
// }

// console.log(greet("Nirmal"));
// console.log(greet("Aniket"));


// let arr=["ak","bk","ck"]
// console.log(arr.includes("ck"))

// let a=10
// let b=2/0
// let temp=a;
// a=b
// b=temp
// console.log(a,b)


// let arr=[1,3,4,3,4,33,23,45]
// console.log(arr.slice(1,4))

// let arr=[5,10,15,20,25,30]
// arr.push(5)
// console.log(arr)
// arr.shift(5)
// console.log(arr)
// arr.unshift(5)
// console.log(arr)


// let arr=[5,10,15]
// arr.push(20)
// console.log(arr)

// let arr=["JENIL","MEHIR","ARJUN"]
// arr.splice(1,0,"krishna")
// console.log(arr)

// var arr=[1,2,3];
// console.log(arr.toString());

// let arr=[1,2,3,4,5,6]
// console.log(arr.fill(0,1,4))

// let arr1= new Array(10).fill(0)
// console.log(arr1)

// let arr=[5,10,15,20,25,30]
// arr.push(5)
// console.log(arr)
// arr.shift(5)
// console.log(arr)
// arr.unshift(5)
// console.log(arr)

// let student={
//     name: "zx",
//     age: 18,
//     isStudent:true,
//     marks: [12,34,56],
//     address: {
//         houseNo:123,
//         city: "kalol",
//         pin: 387221
//     },
//     greet : function(){
//         return "Hello"
//     } 
// }

// let Person={
//     name: "zx",
//     age: 18,
//     marks:98
// }

// let Product={
//     productName: "laptop",
//     price: 80000,
//     instock: true
// }

// let Employee={
//     namee: "asdfghj",
//     id: 1213213,
//     department: "CSE"
// }
// console.log(Employee)
// console.log(Employee.department)


// let student= new Object();
// student.name="asd"
// student.age=18
// console.log(student)

// function constructor(name, age, marks){
//     this.name=name;
//     this.age=age;
//     this.marks=marks;
// }

// let student= new constructor("sdfg",18,98);
// console.log(student)

// let Product={
//     productName: "laptop",
//     price: 80000,
//     instock: true
// }
// console.log(Product.price)
// console.log(Product["productName"])
// console.log(Product["instock"])
// let key="price"
// console.log(Product[key])

// const student = {
//     name: "William",
//     age: 18,
//     "favorite subject": "Mathematics"
// };
// let prop= "favorite subject"
// console.log(student.name)
// console.log(student.age)
// console.log(student["name"])
// console.log(student["age"])
// console.log(student[prop])

// const person = {
// };
// person.name = "scdas";
// person.age = 12;
// person.city= "kangra"
// person["First name"]="acj"
// console.log(person);

// const student = {
//     name: "William",
//     age: 18,
//     course: "BE"
// };
// console.log(student)
// student.age=19
// student["name"]="john"
// console.log(student)
// console.log(student.course)

// const student = {
//     name: "Sneha",
//     age: 18,
//     course: "CSE",
//     "enrollment no.": 12345678
// };
// delete student["enrollment no."]
// delete student.name
// delete student.user
// console.log(student)

// let product = {
//     name: "Laptop",
//     colors: ["Black", "Silver", "Blue"],

//     manufacturer: {
//         name: "ASUS",
//         country: "Taiwan"
//     },

//     getDetails: function() {
//         return this.name + " is manufactured by " + this.manufacturer.name;
//     }
// };


// console.log(product.manufacturer.country);
// console.log(product.getDetails());

// let person = {
//     firstName: "Achal",
//     lastName: "Kashyap",
//     age: 20,
//     getFullName: function() {
//         return this.firstName + " " + this.lastName;
//     },
//     isAdult: function() {
//         return this.age >= 18;
//     }
// };
// console.log(person.getFullName());
// console.log(person.isAdult());
// person.age = 16;
// console.log(person.isAdult());
// person.age = 18;
// console.log(person.isAdult());


// let student = {
//     name: "Achal",
//     age: 19,
//     course: "B.Tech CSE",
//     college: "Swaminarayan University"
// };
// let count = 0;
// for (let i in student) {
//     console.log(student[i]);
//     count++;
// }
// console.log("Total properties:", count);


// let company = {
//     name: "Google",
//     address: {
//         city: "Ahmedabad",
//         pincode: 382421
//     },
//     employees: ["Rahul", "Aman", "Rohit"]
// };
// console.log(company.address.city);
// console.log(company.employees[0]);
// for (let key in company.address) {
//     console.log(key + ": " + company.address[key]);
// }

// let a=10
// let b=a
// b=20
// console.log(b)
// console.log(a)


// let a={
//     name:"ssss"
// }
// let b=a
// b.name="aaaa"
// console.log(b)
// console.log(a)


// var profile = {
//     name: "Chirag",
//     course: "CSE",
//     marks: 90
// };
// var displayData = profile;
// displayData.marks = 95;


// var s1 = { name: "Harsh", marks: 88 };
// var s2 = {};
// s2.name = s1.name;
// s2.marks = s1.marks;
// s2.marks = 95;
// console.log(s1.marks); 
// console.log(s2.marks);

// let data={};
// console.log(data,profile)

// let str="Hello"
// str[0]="e"
// console.log(str)

// let arr=["h","e","l","l","o","w"]
// arr[0]="e"
// console.log(arr)
// let obj={
//     name:"achal"
// }
// obj.name="kashyap"
// console.log(obj)

// let pet="cat"
// let upet=pet.toUpperCase();
// console.log(upet)               //because of imuatability


// const obj={
//     name: "abc"
// }
// obj.name="xyz";
// console.log(obj.name)

// let s1={
//     name: "abc",
//     age: 22
// }
// Object.freeze(s1);
// delete s1["name"]
// console.log(s1)

// let arr=[1,3,4,5,5,4]
// Object.freeze(arr)
// arr.push(9);
// console.log(arr);
// console.log(Object.hasOwn(s1,"age"))

// let s2={

// }

// const a={
//     name: "ram"
// }
// const b= Object.assign({},a)
// b.name="sham"
// console.log(a,b)

// const a={
//     name: "Ram"
// }

// const b={...a}
// b.name="sham"
// console.log(a,b)


// const arr = ["navya", "Ram", "sham"]
// const arr1 =arr.slice()
// arr1[1]="sham"
// console.log(arr,arr1)

// const arr1=[]
// for(const ele of arr){
//     arr1.push(ele)
// }
// arr1[1]="sham"
// console.log(arr,arr1)

// var person = {
//     name: "Ravi",
//     age: 23,
//     city: "Jaipur",
//     address: {
//         city: "kangra",
//         pin: 123456
//     }
// };

// let jsonObj=JSON.stringify(person)
// console.log(jsonObj)

// let jsonData=`{"name": "achal","marks":89}`
// let student=JSON.parse(jsonData)
// console.log(jsonData,student)

// let profile1= {
//     name:"achal",
//     address: {
//         city: "Banglore",
//         pincode: 794613
//     }
// }
// let deep = JSON.parse(JSON.stringify(profile1));

// profile2.address.city="ahemdabaad"
// console.log(profile1,profile2)

// deep.address.city = "Rajkot";
// console.log(profile1.address.city,deep);   
// profile2.name="k"



// var students= {
//     name: "Rohan",
//     address: {
//         city: "Pune",
//         pincode: 411001
//     }
// };

// console.log(student.address.city);
// console.log(student["address"]["pincode"]);


// for (const key in student.address) {
//     console.log(key + ">=" + student.address[key]);
// }


// let found = null;
// for (let i = 0; i < students.length; i++) {
//     if (students[i].name === "Rohan") {
//         found = students[i];
//         break;
//     }
// }
// console.log(found)

// const cart=[
//     {name: "iPhone", price:55000},
//     {name: "laptop", price:40000},
//     {name: "watch", price:95000}
// ]

// let l=50000
// let h=60000
// let f=[]
// for (i=0;i<cart.length-1;i++){
//     if(cart[i].price>50000 && cart[i].price<60000){
//         f.push(cart[i])
//     }
// }
// console.log(f)
// cart.sort((a,b)=>a.price>b.price?1:-1)
// console.log(cart)

// cart.sort(function(a, b) {
//     return a.price-b.price;
// });
// console.log(cart)

// let student=[
//     {name: "A", marks: 97},
//     {name: "B", marks: 90},
//     {name: "c", marks: 93}
// ]

// student.sort((a,b)=>a.marks>b.marks?1:-1)
// console.log(student)

// var course = {
//     name: "Full Stack",
//     topics: ["HTML", "CSS", "JavaScript"]
// };
// console.log(course.topics[1]);   // CSS

// let institute={
//     name: "SU",
//     dept: {
//         name: "CSE",
//         stu1:[
//             { name: "Ravi", city: "Delhi" },
//             { name: "Sneha", city: "Jaipur" }
//         ]
//     }
// }
// console.log(institute.dept.stu1[1].city)


// for (var i = 0; i < institute.dept.stu1.length; i++) {
//     console.log(institute.dept.stu1[i].name ,institute.dept.stu1[i].city ,);
// }


// if(true){
//     let y=20;
// }
// console.log(y)

// let a=null
// a()
// let person="ankush"
// console.log(person.name)

// let num=5;
// console.log(num.toFixed(100))

// ReferenceError
// TypeError
// RangeError

// logicalerror
// code works but the result is wrong


// for(let i=0; i<=10;i++){
//     console.log(i)
// }

// console.log("hello') syntaxerror

// SyntaxError: Invalid or unexpected token
//     at wrapSafe (node:internal/modules/cjs/loader:1866:18)
//     at Module._compile (node:internal/modules/cjs/loader:1908:20)
//     at Object..js (node:internal/modules/cjs/loader:2074:10)
//     at Module.load (node:internal/modules/cjs/loader:1656:32)
//     at Module._load (node:internal/modules/cjs/loader:1448:12)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
//     at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
//     at node:internal/main/run_main_module:33:47


// a()
// ^

// TypeError: a is not a function
//     at Object.<anonymous> (C:\git-practice\javascript\Javascript\Exercise-current\exercise.js:550:1)
//     at Module._compile (node:internal/modules/cjs/loader:1934:14)
//     at Object..js (node:internal/modules/cjs/loader:2074:10)
//     at Module.load (node:internal/modules/cjs/loader:1656:32)
//     at Module._load (node:internal/modules/cjs/loader:1448:12)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
//     at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
//     at node:internal/main/run_main_module:33:47

// console.log("start");
// try{
//     console.log(studentname)
// }catch(error){
//     console.log(error.message)
// }
// console.log("end")

// try {
//     console.log(studentName); // not defined
// }
// catch (err) {
//     console.log("Error occurred:", err);
// }

// a=null
// try{
//     a()
// }catch(err){
//     console.log("error")
//     console.log(err.message)
//     console.log(err.name)
// }

// try{
//     let stu;
//     console.log(stu.touppercase())
// }catch(err){
//     console.log("Tu js chod de mittar")
// }

// try{
//     const data=null
//     data.splice(1,2,3)
// }catch(err){
//     console.log("dfg")
// }



// try{
//     console.log("k")
// }catch(err){
//     console.log("dfg")
// }finally{
//     console.log("finally still runs")
// }

// try {
//     throw "Error in try";
// }
// catch (e) {
//     console.log("Caught:", e);
// }
// finally {
//     console.log("Completed");
// }


// function test() {
//     try {
//         return "Returning from try";/*


//     }catch(err){
//         return("error msg")
//     }
//     finally {
//         console.log("Finally still executed");
//     }
// }
// console.log(test());


// try {
//     try {
//         console.log(x);
//     }
//     catch (inner) {
//         console.log("Inner catch:", inner.message);
//     }
// }
// catch (outer) {//     console.log("Outer catch:", outer.message);
// }

// function divide(a, b) {
//   if (b === 0) {
//     throw {code:400,msg:"Cannot divide by zero"}
//   }
//   return a / b;
// }
// try {
//   console.log(divide(10, 0));
// } catch (error) {
//   console.log("Caught:", error);
// }

// let a="10"
// let b=20
// console.log("start")
// try{
//     if(typeof a!="number" || typeof b!="number"){
//         throw {code:505, msg:"asdfghj"}
//     }
// }catch(err){
//     console.log(err.code,err.msg)
// }finally{
//     console.log("clean up")
// }
// console.log("end")
// console.log("start")
// try{
//     console.log(username)
// }catch(err){
//     throw err;
// }finally{
//     console.log("clean")
// }
// console.log("end")

// const prompt = require("prompt-sync")();
// let num=Number(prompt("Enter a Number"));
// try{
//     if(isNaN){
//         throw {code:401,msg:"asdfgh"}
//     }
// }catch(err){
//     console.log(err.msg, err.code)
// }

// console.log("start")
// try{
//     console.log(studentName)
// }catch(e){
//     console.log("Something went wrong")
//     console.error(e.message)
// }


// function greet(){
//     console.log("Welcome to CG")
// }
// const greet=function(){
//     console.log("Welcome to CG");
// }


// const greet= () =>{
//     console.log("Welcome to CG")
// }
// greet()

// const sayhi=()=>{
//     console.log("Hi")
// }


// const greet =(name)=>{
//     console.log("hi "+name)
// }
// greet("ak")

// const sum=(a,b,c)=>{
//     console.log(a+b+c)
// }
// sum(12,32,43)



// const add=(a,b)=>{return a+b}
// console.log(add(2,3))



// const mydata=()=>({name:"Anuj",age:20})
// console.log(mydata())

// const greet=(name="arpita")=>console.log("Hello "+name+"!")
// greet()

// const arr=[1,2,3,4]
// arr.forEach((num)=>{console.log(num**2)})

// const data={
//     students: [
//     {name:"Amar",age:21,marks:88},
//     {name:"Amar",age:21,marks:88},
//     {name:"Amar",age:21,marks:88}]}
// data.students.forEach(ele=>{console.log(ele.marks,ele.age)})


// map(): returns a new Array

// const nums=[1,2,3,4]
// let newarray=nums.map((num)=>{return num**3})
// console.log(newarray)

// const data={
//     students: [
//     {name:"Amar",age:21,marks:88},
//     {name:"Amar",age:21,marks:88},
//     {name:"Amar",age:21,marks:88}]}

// data.students.map(()=>{})

// let nums=[1,2,3,4,5,6]
// let odds=nums.filter((num)=>{
//     if(num%2==0){
//         return num
//     }
// })
// console.log(odds)

// let even=nums.filter((n)=>n%2!=0)
// // console.log(even)

// const orders = [
//     {
//         orderId: 1,
//         products: [
//             { name: "Laptop", price: 700000 },
//             { name: "Mouse", price: 50000 }
//         ]
//     },
//     {
//         orderId: 2,
//         products: [
//             { name: "Keyboard", price: 100000 },
//             { name: "Monitor", price: 100000 }
//         ]
//     }
// ];
// let total = 0;
// for (let i = 0; i < orders.length; i++) {
//     for (let j = 0; j < orders[i].products.length; j++) {
//         total = total + orders[i].products[j].price;
//     }
// }
// let result = {
//     overall_price: total
// };
// console.log(result);

// let sales = [
//     { category: "Electronics", amount: 5000 },
//     { category: "Fashion", amount: 2000 },
//     { category: "Electronics", amount: 3000 },
//     { category: "Fashion", amount: 4000 },
//     { category: "Food", amount: 1000 }
// ];
// let result = {};
// for (let i of sales) {
//     let c = i.category;
//     let a = i.amount;
//     if (c in result) {
//         result[c] = result[c] + a;
//     }
//     else {
//         result[c] = a;
//     }
// }
// console.log(result);

// const employees =[
//     { name: "Amit", department: "IT" },
//     { name: "Rahul", department: "HR" },
//     { name: "Priya", department: "IT" },
//     { name: "Neha", department: "Sales" },
//     { name: "Raj", department: "HR" },
//     { name: "Karan", department: "IT" }
// ];
// let result={};
// for (let i of employees) {
//     let d=i.department;
//     if(d in result){
//         result[d]=result[d]+1;
//     }
//     else {
//         result[d] = 1;
//     }
// }
// console.log(result);

// let arr=[23,56,67,89,79]; 
// let total=arr.reduce((acc,curr)=>{return acc+curr},0)
// console.log(total)

// let max=arr.reduce((acc,curr)=>{
//     return acc>curr ? acc:curr
// },arr[0])
// console.log(max)


// let min=arr.reduce((acc,curr)=>{
//     return acc<curr ? acc:curr
// },arr[0])
// console.log(min)



// const data={
//     students: [
//     {name:"Amar",age:21,marks:88},
//     {name:"Amar",age:21,marks:96},
//     {name:"Amar",age:21,marks:88}]}

// let max=data.students.reduce((acc,curr)=>{
//     return acc>curr.marks  ? acc: curr.marks
// },0)
// console.log(max)


// let total=data.students.reduce((acc,curr)=>{
//     return acc+curr.marks
// },0)
// console.log(total)

// let marksArr=data.students.reduce((a,c)=>{
//     a.push(c.marks)
//     return a
// },[])
// console.log(marksArr)


//  let sales = [
//     { category: "Electronics", amount: 5000 },
//     { category: "Fashion", amount: 2000 },
//     { category: "Electronics", amount: 3000 },
//     { category: "Fashion", amount: 4000 },
//     { category: "Food", amount: 1000 }
// ];
// let ans=sales.reduce((a,c)=>{
//     if(!a[c.category]){
//         a[c.category]=[]
//     }
//     a[c.category].push(c.name);
//     return a
// },{})

// for (const key in ans){
//     console.log(key,ans[key].join(", "))
// }

// let speed = 150;
// let limit=92;
// console.log(`Status: ${speed >= limit ? "overspeed" : "Regular"}`);


// let marks = 92;
// let passingMarks=35
// console.log(`${marks >= passingMarks ? "Pass" : "Fail"}`);


// let student = { name: "Krishna", branch: "CSE" };
// console.log(`Student: ${student.name} - ${student.branch}`);


// let topics = ["HTML", "CSS", "JS"];
// console.log(`We teach: ${topics.join(", ")}`);

// let arr=[98,98,63,67]
// let [m1,m2,m3,m4]=arr
// console.log(m2)




// const employees = [
//     { id: 1, name: "Rahul", department: "IT", salary: 50000 },
//     { id: 2, name: "Amit", department: "HR", salary: 35000 },
//     { id: 3, name: "Priya", department: "IT", salary: 75000 },
//     { id: 4, name: "Neha", department: "HR", salary: 45000 },
//     { id: 5, name: "Raj", department: "Sales", salary: 60000 },
//     { id: 6, name: "Simran", department: "IT", salary: 90000 },
//     { id: 7, name: "Karan", department: "Sales", salary: 40000 }
// ];

// let result = {};

// for (let i = 0; i < employees.length; i++) {

//     let dept = employees[i].department;

//     if (!result[dept]) {
//         result[dept] = {
//             totalSalary: 0,
//             count: 0,
//             highestSalary: 0,
//             highestPaid: ""
//         };
//     }

//     result[dept].totalSalary += employees[i].salary;

//     result[dept].count++;

//     if (employees[i].salary > result[dept].highestSalary) {
//         result[dept].highestSalary = employees[i].salary;
//         result[dept].highestPaid = employees[i].name;
//     }
// }

// for (let dept in result) {

//     result[dept].averageSalary =
//         result[dept].totalSalary / result[dept].count;
//     delete result[dept].count;
//     delete result[dept].highestSalary;
// }

// console.log(result);

// var marks = [90, 85, 78, 92];
// var [first, , third] = marks;
// console.log(first);
// console.log(third);

// var students = ["Jenil", "Arjun", "Krishna", "Yashvi"];


// var nums = [1, [2, 3], 4];
// var [a, [b, c], d] = nums;
// console.log(a, b, c, d);


// let profile={
//     username: "davide@132",
//     password: "1234567"
// }

// const{username,password}=profile
// console.log(password,username)

// var student = {
//     name: "Krishna",
//     age: 18
// };
// var { name: studentName, age: studentAge } = student;
// console.log(studentName);
// console.log(studentAge);  


// const employees =[
// { id: 1, name: "Rahul", department: "IT", salary: 50000 },
// { id: 2, name: "Amit", department: "HR", salary: 35000 },
// { id: 3, name: "Priya", department: "IT", salary: 75000 },
// { id: 4, name: "Neha", department: "HR", salary: 45000 },
// {id: 5, name: "Raj", department: "Sales", salary: 60000 },
// {id: 6, name: "Simran", department: "IT", salary: 90000 },
// { id: 7, name: "Karan", department: "Sales", salary: 40000 }
// ]

// let result={}
// for (let i = 0; i < employees.length; i++) {
//     let d= employees[i].department;

//     if (!result[d]) {
//         result[d] = {
//             totalSalary: 0,
//             count: 0,
//             highestSalary: 0,
//             highestPaid: ""
//         };
//     }  
//     result[d].totalSalary += employees[i].salary;
//     result[d].count++;

//     if(employees[i].salary > result[d].highestSalary){
//         result[d].highestSalary=employees[i].salary
//         result[d].highestPaid=employees[i].name
//     }
// }
// for(let d in result){
//     result[d].avgSalary=result[d].totalSalary/result[d].count
//     delete result[d].count
//     delete result[d].highestSalary
// }
// console.log(result)




//  const cart = [
//     {
//         customer: "Rahul",
//         items: [
//             { name: "Laptop", category: "Electronics", price: 50000, qty: 1 },
//             { name: "Mouse", category: "Accessories", price: 1000, qty: 2 }
//         ]
//     },
//     {
//         customer: "Priya",
//         items: [
//             { name: "Mobile", category: "Electronics", price: 20000, qty: 2 },
//             { name: "Keyboard", category: "Accessories", price: 2000, qty: 1 }
//         ]
//     }
// ];
// const discounts = {
//     Electronics: 10,
//     Accessories: 20
// };
// for (let i = 0; i < cart.length; i++) {
//     let total = 0;
//     for (let j = 0; j < cart[i].items.length; j++) {
//         let item = cart[i].items[j];
//         let price = item.price * item.qty;
//         let discount = 0;
//         if (item.category == "Electronics") {
//             discount = price * 10 / 100;
//         }
//         else if (item.category == "Accessories") {
//             discount = price * 20 / 100;
//         }
//         let finalPrice = price - discount;
//         total = total + finalPrice;
//     }
//     console.log(cart[i].customer, "Final Bill:", total);
// }



// let student = {
//   name: "Arjun",
//   age: 19,
//   branch: "CSE"
// };
// let { name, age, branch } = student;
// console.log(name, age, branch);

// let { name: studentName, age: studentAge } = student;
// console.log(studentName);

// let student = {
//   name: "Jenil", 
//   marks: {
//     math: 90,
//     physics: 88
//   }
// };
// let { name, marks: { math, physics } } = student;
// console.log(math, physics);


// function show({ name, age }) {
//   console.log(name, age);
// }
// show({ name: "Krishna", age: 18 });

// let prices=[100,200,300]
// prices.forEach((price,index,arr))=>{
//     arr[index]=price-price*0.10
// }
// console.log(prices)



// let marks=[98,87,78,56]
// const [math, , , sci]=marks
// console.log(math)

// let n = 5;

// for(let i = 1; i <= n; i++){
//     let row = "";
//     for(let j = 1; j <= i; j++){
//         row += "* ";
//     }
//     for(let j = 1; j <= 2 * (n-i); j++){
//         row += "  ";
//     }
//     for(let j = 1; j <= i; j++){
//         row += "* ";
//     }
//     console.log(row);
// }
// for(let i = n; i >= 1; i--){
//     let row = "";
//     for(let j = 1; j <= i; j++){
//         row += "* ";
//     }
//     for(let j = 1; j <= 2 * (n-i); j++){
//         row += "  ";
//     }
//     for(let j = 1; j <= i; j++){
//         row += "* ";
//     }
//     console.log(row);
// }



// 21. Merge Two Sorted Lists
// Easy
// Topics
// premium lock icon
// Companies
// You are given the heads of two sorted linked lists list1 and list2.

// Merge the two lists into one sorted list. The merged list must contain all the original nodes, with their links rearranged so that the values are in non-decreasing order.

// Return the head of the merged linked list.



// Example 1:


// Input: list1 = [1,2,4], list2 = [1,3,4]
// Output: [1,1,2,3,4,4]
// Example 2:

// Input: list1 = [], list2 = []
// Output: []
// Example 3:

// Input: list1 = [], list2 = [0]
// Output: [0]


// Constraints:

// The number of nodes in both lists is in the range [0, 50].
// -100 <= Node.val <= 100
// Both list1 and list2 are sorted in non-decreasing order.


// let arr1=[1,2,4]
// let arr2=[1,3,4]
// let i=0
// let j=0
// let result=[]
// while(i<arr1[i] && j<arr2[j]){
//     if (arr1[i]<arr2[j]){
//         result.push(arr1[i])
//         i++
//     }
//     else{
//         result.push(arr2[j])
//         j++
//     }
// }
// while(i<arr1[i]){
//     result.push(arr1[i])
//     i++
// }
// while(j<arr2[j]){
//     result.push(arr2[j])
//     j++
// }
// console.log(result)


// let fruits=["kiwi","Apple","Banana","Apple","kiwi"]
// fruits.reduce((acc,curr)=>{
//     if(acc[curr]==undefined){
//         acc[curr]=1
//     }else{
//         acc[curr]++
//     }
//     return acc
// },{})
// let arr1=[1,2,3]
// let arr2=[...arr1]
// console.log(arr2)

// let s = "leetcode";
// let freq={}
// for(let ch of s){
//     if(freq[ch] ===undefined){
//         freq[ch]=1
//     }
//     else{
//         freq[ch]++
//     }
// }
// let ans = -1
// for (let i=0; i<s.length;i++){
//     if(freq[s[i]]===1){
//         ans=i
//         break;
//     }
// }
// console.log(ans)


// let magazine = "aab";
// let ransomNote = "atra";
// let freq= new Map()

// for(let ch of magazine){
//     if(freq.has(ch)){
//         freq.set(ch,freq.get(ch)+1)
//     }
//     else{
//         freq.set(ch,1)
//     }
// }
// console.log(freq)
// let ans=true

// for(let ch of ransomNote){
//     if(freq.has(ch) && freq.has(ch)>0){
//         freq.set(ch,freq.get(ch)-1)
//     }
//     else{
//         ans=false
//         break
//     }
// }
// console.log(freq)
// console.log(ans)


// let nums = [2, 7, 11, 15];
// let target = 9;
// let freq = new Map();
// for (let i = 0; i < nums.length; i++) {
//     let remaining = target - nums[i];

//     if (freq.has(remaining)) {
//         console.log([freq.get(remaining), i]);
//         break;
//     } else {
//         freq.set(nums[i], i);
//     }
// }



// const name = "Arjun";
// const age = 19;

// const student = {
//   name,
//   age
// };

// console.log(student)


// const student = {
//   greet() {
//     console.log("Hello!");
//   }
// };
// console.log(student)


// const key = "score";

// const student = {
//   name: "Mahir",
//   [key]: 95
// };
// console.log(student.score); 


// const fieldName = "email";
// const formData = {
//     [fieldName]: "student@gmail.com",
//     submit() {
//         console.log("Form submitted");
//     }
// };
// console.log(formData)




// let nums = [1, 1, 1];
// let k = 2;
// let freq = new Map();
// freq.set(0, 1);
// let total = 0;
// let count = 0;
// for (let i of nums) {
//     total += i;
//     let rem = total - k;
//     if (freq.has(rem)) {
//         count += freq.get(rem);
//     }
//     if (freq.has(total)) {
//         freq.set(total, freq.get(total) + 1);
//     } else {
//         freq.set(total, 1);
//     }
// }

// console.log(count);
