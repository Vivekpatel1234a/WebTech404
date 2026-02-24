/*
SPREAD

let arr1=[1,2,3];
let arr2=[...arr1,4,5];
console.log(arr2);
console.log(arr1===arr2);  //deep copy here 

let user = {
  name: "Vivek",
  age: 22
};

let updatedUser = { ...user, city: "Delhi" };
updatedUser.name="shivam";  //deep copy bcz only change in Uodateuser not in user   //bcs in object it iterate on the keys which is primitive values like int,string , bool, and it not iterate on object
console.log(updatedUser); //{ name: 'Vivek', age: 22, city: 'Delhi' }   //
console.log(user); //{ name: 'Vivek', age: 22 }
*/

let arr1=[1,2,{name:"john"}];
let arr2=[...arr1];
console.log(arr2); //[ 1, 2, { name: 'john' } ]
arr2[1]=10;
console.log(arr1);//[ 1, 2, { name: 'john' } ]
console.log(arr2);//[ 1, 10, { name: 'john' } ]

arr2[2].name="jane";
console.log(arr1);//[ 1, 2, { name: 'jane' } ]
console.log(arr2);//[ 1, 10, { name: 'jane' } ]  //bcz yaha pr last index object pr iterate hua not on the primitive value 

/*
🔹 Step 1: Create arrays
let arr1 = [1, 2, { name: "john" }];
let arr2 = [...arr1];


What spread does here:

Creates a new outer array

Copies primitive values by value

Copies objects by reference

So internally:

arr1 ──► [ 1 , 2 , ──► { name: "john" } ]
arr2 ──► [ 1 , 2 , ──► { name: "john" } ]
                    ↑
              same object reference

🔹 Step 2: Change primitive value
arr2[1] = 10;


2 is a primitive

Primitives are copied by value

Changing arr2[1] does NOT affect arr1

✅ Result:

arr1 // [1, 2, { name: 'john' }]
arr2 // [1, 10, { name: 'john' }]

🔹 Step 3: Change object property
arr2[2].name = "jane";


arr2[2] is an object

Both arrays point to the same object reference

So modification affects both arrays

❌ Result:

arr1 // [1, 2, { name: 'jane' }]
arr2 // [1, 10, { name: 'jane' }]

🧠 Final Explanation (Key Concept)

Spread operator creates a shallow copy

Shallow copy means:

New outer array ✔️

Shared inner object reference ❌

🎯 Interview-ready summary

The spread operator creates a shallow copy. Primitive values are copied by value, but nested objects are copied by reference, so changes to nested objects affect both arrays.
*/








/*
Your code
let user = {
  name: "Vivek",
  age: 22
};

let updatedUser = { ...user, city: "Delhi" };

updatedUser.name = "shivam";

console.log(updatedUser);
// { name: 'shivam', age: 22, city: 'Delhi' }

console.log(user);
// { name: 'Vivek', age: 22 }

❓ Your doubt

“This looks like deep copy because changing updatedUser does not affect user.
Then why is this NOT deep copy?”

✅ The real reason (important)

It works this way NOT because it’s deep copy, but because name is a primitive.

Key rule:

Primitive values (string, number, boolean)
→ copied by value

Objects / arrays
→ copied by reference

What spread actually did
let updatedUser = { ...user };


Internally:

updatedUser = {
  name: "Vivek",   // primitive → copied by value
  age: 22          // primitive → copied by value
}


So when you do:

updatedUser.name = "shivam";


You are changing:

A primitive value

Inside a new object

No shared reference exists here

➡️ That’s why user is unchanged.

🔥 Proof it’s still shallow (add nesting)
let user = {
  name: "Vivek",
  address: { city: "Delhi" }
};

let updatedUser = { ...user };

updatedUser.address.city = "Mumbai";

console.log(user.address.city); // Mumbai ❌


This single example destroys the “deep copy” assumption.

🧠 Final mental model

Spread operator = always shallow copy

Looks like deep only when there are no nested objects

Primitive changes never affect the original

🎯 Interview-perfect line

Spread operator creates a shallow copy.
In this case, since the object contains only primitive properties, modifying them does not affect the original object.
*/






