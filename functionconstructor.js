function Person(name) {
  this.name = name;
}

Person.prototype.sayHello = function () {
  console.log("Hello, I'm " + this.name);
};

function Student(name, grade) {
  Person.call(this, name); 
  this.grade = grade;
}

Student.prototype = Object.create(Person.prototype); 
Student.prototype.constructor = Student; 

let s1 = new Student("Alice", "A");
s1.sayHello();
console.log("Grade: " + s1.grade);