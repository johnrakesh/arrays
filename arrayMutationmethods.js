const arr = [1, 2];
const len = arr.push(3, 4);
arr.push("hello",{name: "John", age: 30, state: {name: "Andhra", city: "Hyderabad" }});

console.log(arr);
console.log(arr.length);

console.log(arr[5].state.city)


const array = [1,2,3,4,"hello",{name: "John", age: 30, state: {name: "Andhra", city: "Hyderabad" }}];

const set= array.forEach(item =>{
    console.log(item);
})

console.log(set);

arr1 = array.map((item) => {
    console.log(item);
    if(typeof item === "object"){
        console.log(item.name);
    }
})

const arr = ["a", "b", "c", "d"];

arr.splice(1, 1); 

arr.splice(1, 0, "X", "Y"); 

arr.splice(2, 2, "Z"); 