/*function hello(){
    console.log("hello world!");
    console.log(this);
}

hello();*/
/*
✅ Why did you get this output?

Your code:

function hello() {
    console.log("hello world!");
    console.log(this);
}

hello();

Output:
hello world!
Object [global] { ... }

🧠 What is this object?

That big object is Node.js’s global object.

In browsers → it’s called window
In Node.js → it’s called global

So in your case:

this === global   // true

🔑 Why is this = global here?

Because:

hello() is a normal function call

It is NOT in strict mode

In Node.js (non-strict mode):

this → global object

🧪 Proof

Try this:

function hello() {
    console.log(this === global);
}

hello();

Output:
true
*/
/**
 an object is collection of key-value pair ued to represent real world entities

 const user={
 name:"vivek";
 role:"trainer";
 experience:13;
 };
 







 
 const user={/**we use const so that if other user using this user object so they can not c*hange the reference accidentally 
 name:"vivek",
 role:"trainer",
 experience:13,
 };
 user={
    name:"aman",
    role:"trainer",
    expereinece:13
 };
/* bcz we are changing there reference
 user={
     ^

TypeError: Assignment to constant variable.


user.name="aman"//correct we can change there property
*/

/*
for calling the objects property
we can use objectname.property
*/


//issue in objects
/*
no strict type safety
mutation issues(objects are reference types)


let a={x:12};
let b=a;
b.x=20;//now 12 change to 20
console.log(a.x)//20
*/
/*
var user=new Object();/*we are creating an object 
user.name="Abhi";

//constructor functions

function User(name){
this.name=name;
}
var u1=new User("Abhishek");
console.log(u1.name);//Abhishek

*/




//class syntax
/*
class user{
    constructor(name){//for constructor we use constructor
        this.name=name;
    }
}
*/
/*


let user = {
    name: "Vivek",
    address: {
        city: "Delhi",
        pincode: 110001
    }
};

console.log(user.address.city); // Delhi


*/



/*
// Original object
let book = {
    title: "JavaScript Basics",
    pages: 200,
    author: {
        name: "Vivek"
    }
};

console.log("Initial book:", book);

// -------------------------------
// Reference assignment
// -------------------------------
let book2 = book;

console.log("\nAfter let book2 = book");
console.log("book:", book);
console.log("book2:", book2);

// Modify using book2
book2.pages = 300;

console.log("\nAfter modifying book2.pages = 300");
console.log("book.pages:", book.pages);   // 300
console.log("book2.pages:", book2.pages); // 300

// Modify nested object
book2.author.name = "Amit";

console.log("\nAfter modifying book2.author.name");
console.log("book.author.name:", book.author.name);   // Amit
console.log("book2.author.name:", book2.author.name); // Amit

// -------------------------------
// Shallow copy using spread
// -------------------------------
let book3 = { ...book };

book3.pages = 500;
book3.author.name = "Rahul";

console.log("\nAfter shallow copy (spread)");
console.log("book.pages:", book.pages);     // 300
console.log("book3.pages:", book3.pages);   // 500
console.log("book.author.name:", book.author.name); // Rahul ❗

// -------------------------------
// Deep copy
// -------------------------------
let book4 = JSON.parse(JSON.stringify(book));

book4.pages = 1000;
book4.author.name = "Neha";

console.log("\nAfter deep copy");
console.log("book.pages:", book.pages);           // 300
console.log("book.author.name:", book.author.name); // Rahul
console.log("book4.pages:", book4.pages);         // 1000
console.log("book4.author.name:", book4.author.name); // Neha
*//*
let arr=[1,2,3];
let y=arr;
y[0]=97;
console.log(arr[0]);
console.log(arr==y);//shallow ciopy same reference
*/


/*
class person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
}
let p1=new person("abhishek",20);
let p2=new person("aman",19);
console.log(p1);
console.log(p2);
console.log(p1==p2);//deep copy dono ka reference alg */
/*
function test() {
    console.log("hello");
    console.log(this);
}

test();
*/
/*

let user = {
  name: "Vivek",
  greet:function() 
   {
      console.log(this.name);
      console.log(this);
    
  }
};

user.greet(); // undefined
*/
/*
let user = {
  name: "Vivek",
  outer() {
    function inner() {
      console.log(this.name);
    }
    inner();
  }
};

user.outer(); // undefined,
*/




/*
let user = {
  name: "Vivek",
  outer() {
    const inner=()=>{
      console.log(this.name);
    }
    inner();
  }
};

user.outer(); // vivek
// 


arrow function me this lexical behave krta hai 
*/


 
/*
uter() → method call → this = user

inner() → normal call → this = window / undefined

window.name nahi hota
➡️ this.name = undefined

One-line rule 🧠

this function ke andar kaise call hua hai, usse decide hota hai — arrow ke bina this lost ho jata hai.
*/





/*
class Person {
  name = "Vivek";

  greet() {
    console.log(`hello my name is ${this.name}`);

    function inner() {
      console.log("inner is", this.name);
    }

    inner.call(this);   // ✅ correct
  }
}

const p = new Person();
p.greet();
*/


/*
class Person {
  name = "Vivek";
  age = 22;

  greet() {
    const details = {
      address: {
        city: "Delhi",
        pincode: 110001,

        showAddress: () => {
          console.log(this.name);
          console.log(this.age);
          console.log(this.address.city);
          console.log(this.address.pincode);
        }
      }
    };

    // attach address to person
    this.address = details.address;

    this.address.showAddress();
  }
}

const p = new Person();
p.greet();*/



/*
class address{
    constructor(city,state){
        this.city=city;
        this.state=state;
    }
}

class person{
    constructor(name,age,address){
        this.name=name;
        this.age=age;
        this.address=address;
    }
}
const addr=new address("ghaziabad","UP");
const user=new person("vivek","19",addr);
console.log(addr);
console.log(user);

*/


let arr=[1,2,3];
let [a,b,c]=arr;
console.log(a);//1
console.log(b);//2
//console.log(`${a,c,b}`);//2 last value le leta hai 
