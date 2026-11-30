
// Q1.1
var num1 = 10;
var num2 = num1;
num2 = 20;
console.log(num1, num2);
// num1 did not change because num2 got its own copy of the value.

// Q1.2
var str1 = "hello";
var str2 = str1;
str2 = "world";
console.log(str1, str2);
// They do not share the same value anymore.

// Q1.3
var bool1 = true;
var bool2 = bool1;
bool2 = false;
console.log(bool1, bool2);
// Primitive values are stored by value, every variable has its own copy.

// Q1.4
var price1 = 100;
var price2 = price1;
price2 = price2 + 50;
console.log(price1, price2);
// Storing a value means the variable holds the data itself.
// Storing a reference means the variable holds the address of the data.



// Q2.1
var stu1 = { name: "Asha", age: 20 };
var stu2 = stu1;
console.log(stu1, stu2);
// Both variables hold the address of the same object in memory.

// Q2.2
var obj1 = { a: 1, b: 2, c: 3 };
var obj2 = obj1;
var obj3 = obj1;
obj3.b = 99;
console.log(obj1);
// Change is visible because all three variables point to the same object.

// Q2.3
var student = { name: "Vikram", age: 19 };
var temp = student;
// student -> address (e.g. 1001)
// temp    -> address (e.g. 1001)
// memory 1001 -> { name: "Vikram", age: 19 }
// Only one object exists, both variables hold its address.

// Q2.4
var person = { name: "Ravi", age: 18, city: "Surat" };
var p1 = person;
var p2 = person;
var p3 = person;
p1.name = "Rahul";
p2.age = 21;
p3.city = "Ahmedabad";
console.log(p1);



// Q3.1
var a31 = { name: "Meera", marks: 80 };
var b31 = a31;
b31.marks = 95;
console.log(a31, b31);
// No new object was created, only a new reference to the same object.

// Q3.2
var a32 = { id: 1 };
var b32 = a32;
b32.id = 2;
console.log(a32, b32);
// Only 1 object exists in memory.

// Q3.3
var a33 = { value: "original" };
var b33 = a33;
b33 = { value: "new" };
console.log(a33, b33);
// The original object is still there and a33 still points to it.
// b33 now points to the new object.

// Q3.4
var n1 = 5;
var n2 = n1;
n2 = 6;
var o1 = { n: 5 };
var o2 = o1;
o2.n = 6;
console.log(n1, n2);
console.log(o1, o2);
// For numbers = copies the value, for objects = copies the reference.



// Q4.1
var data41 = { name: "Kiran", marks: 60 };
var r41a = data41;
var r41b = data41;
r41a.name = "Kiran Patel";
r41b.marks = 85;
console.log(data41);
// Both changes are present.

// Q4.2
var s1 = { name: "Arvind", marks: 78 };
var s2 = s1;
s1.name = "Arvind Shah";
s2.marks = 90;
console.log(s1);

// Q4.3
var stu43 = { name: "Neha", course: "HTML", marks: 70 };
var x43 = stu43;
var y43 = stu43;
var z43 = stu43;
x43.name = "Neha Joshi";
y43.course = "JavaScript";
z43.marks = 88;
console.log(x43);

// Q4.4
var first44 = { name: "Old", marks: 50 };
var second44 = first44;
second44.marks = 75;
second44 = { name: "Brand New", marks: 0 };
console.log(first44, second44);
// Only the marks change (done before re-assigning) affected the original object.
// After re-assigning, second44 points to a new object so it does not affect the original.



// Q5.1
var profile51 = { name: "Dhruv", course: "Full Stack", marks: 72 };
var display51 = profile51;
display51.marks = 91;
console.log(profile51, display51);

// Q5.2
var profile52 = { name: "Isha", course: "Python", marks: 65 };
var placeA = profile52;
var placeB = profile52;
placeA.course = "JavaScript";
placeB.marks = 89;
console.log(profile52);
// Both places see the latest data.

// Q5.3
var profile53 = { name: "Jay", course: "React", marks: 55 };
var ref53a = profile53;
var ref53b = profile53;
ref53a.name = "Jay Mehta";
ref53b.marks = 80;
console.log(profile53);

// Q5.4
var mainProfile = { name: "Pooja", course: "Node", marks: 60 };
var resultScreen = mainProfile;
resultScreen.marks = 94;
console.log(mainProfile);
// The result screen and the main profile point to the same object, so the update shows in both.



// Q6.1
var arr1 = [1, 2, 3];
var arr2 = arr1;
arr2.push(4);
console.log(arr1, arr2);
// This proves arrays are also stored by reference.

// Q6.2
var arr61 = [10, 20, 30];
var arr62 = arr61;
arr62[0] = 100;
console.log(arr61);
// Both variables point to the same array, so the change shows in the original.

// Q6.3
var arr63 = [1, 2, 3];
var arr64 = arr63;
arr63.push(4);
arr64.pop();
console.log(arr63, arr64);
// Only 1 array exists in memory.

// Q6.4
var arr65 = [5, 6, 7];
var arr66 = arr65;
arr65[1] = 60;
arr66.push(8);
console.log(arr65);
// All changes are present.



// Q7.1
var orig71 = { name: "Tina", marks: 70 };
var copy71 = {};
copy71.name = orig71.name;
copy71.marks = orig71.marks;
copy71.marks = 99;
console.log(orig71, copy71);
// Both are separate objects.

// Q7.2
var orig72 = { name: "Om", marks: 50, course: "CSS" };
var copy72 = { name: orig72.name, marks: orig72.marks, course: orig72.course };
copy72.name = "Om Rana";
copy72.marks = 77;
console.log(orig72, copy72);
// Original is not changed.

// Q7.3
var orig73 = { name: "Sam", marks: 40 };
var refCopy73 = orig73;
refCopy73.marks = 45;
console.log(orig73);
// Original changed because it is only a reference copy.
var manualCopy73 = { name: orig73.name, marks: orig73.marks };
manualCopy73.marks = 100;
console.log(orig73, manualCopy73);
// Original is untouched this time.

// Q7.4
function copyObject(obj) {
  var newObj = {};
  for (var key in obj) {
    newObj[key] = obj[key];
  }
  return newObj;
}
var orig74 = { name: "Lina", marks: 66 };
var copy74 = copyObject(orig74);
copy74.marks = 99;
console.log(orig74, copy74);
// Original object was not modified.



// Q9.1
// Mistake
var b91 = { x: 1, y: 2 };
var a91 = b91;
a91.x = 100;
console.log(a91, b91);
// Wrong: b91 also changed.
// Correct
var c91 = { x: 1, y: 2 };
var d91 = { x: c91.x, y: c91.y };
d91.x = 100;
console.log(c91, d91);
// Now c91 is not changed.

// Q9.2
var list1 = [1, 2, 3];
var list2 = list1;
list2.push(4);
console.log(list1, list2);
// Mistake: list1 also changed.
var list3 = [1, 2, 3];
var list4 = [];
for (var i = 0; i < list3.length; i++) {
  list4.push(list3[i]);
}
list4.push(4);
console.log(list3, list4);
// Now both arrays are separate.

// Q9.3
var objA = { name: "A", age: 20 };
var objB = { name: "A", age: 20 };
console.log(objA === objB);
// false, because === compares references and these are two different objects.

// Q9.4
function updateMarks(st) {
  st.marks = 100;
}
var stu94 = { name: "Zoya", marks: 50 };
updateMarks(stu94);
console.log(stu94);
// The function gets a copy of the reference, so it changes the same object.