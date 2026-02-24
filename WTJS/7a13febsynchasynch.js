// console.log("start");
// for(let i=0; i<5; i++) console.log("loop-:", i);
// console.log("end");


//pehle start hoga fir loop chalega fir end pr jayega , bina loop complete hue end pr nhi ja skti hai 
// bcz of that we say that it is synchronous or blocking



/*
1️⃣ Synchronous (Sync) JavaScript

👉 One task at a time
👉 Next task waits until current task finishes

Real life example 🧠

You are in a queue at a tea stall ☕

Order tea

Wait till tea is ready

Then only next person orders

Code example
console.log("Start");

function syncTask() {
  console.log("Task running");
}

syncTask();
console.log("End");

Output
Start
Task running
End


⛔ Problem:
If one task takes long time, everything freezes.

while(true) {}  // infinite loop ❌


➡ Browser hangs 😵

-->ui freezes, app feels low, bad for long task





2️⃣ Asynchronous (Async) JavaScript

👉 Non-blocking
👉 Long tasks run in background
👉 JS moves ahead without waiting

Real life example 🧠

You order tea ☕ and meanwhile:

Check phone 📱

Talk to friend

When tea is ready → you get notified

Code example
console.log("Start");

setTimeout(() => {
  console.log("Async task");
}, 2000);

console.log("End");

Output
Start
End
Async task


💡 JS didn’t wait 2 sec — it moved on.

3️⃣ Why JS needs Async?

JavaScript is single-threaded 🧵
👉 Only one call stack

Async is needed for:

API calls 🌐

setTimeout / setInterval ⏱️

File reading 📁

Database calls 💾

4️⃣ Common Async Ways in JS
1️⃣ Callback
setTimeout(function () {
  console.log("Callback done");
}, 1000);


❌ Hard to manage → Callback Hell

2️⃣ Promise
let promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise resolved");
  }, 1000);
});

promise.then((res) => console.log(res));


✅ Better
❌ Still chaining messy sometimes

3️⃣ Async / Await (BEST & CLEAN) ⭐
function delay() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Done"), 1000);
  });
}

async function run() {
  console.log("Start");
  let result = await delay();
  console.log(result);
  console.log("End");
}

run();


🧠 Looks sync, works async

5️⃣ Sync vs Async (Quick Table)
Feature	Sync	Async
Blocking	Yes ❌	No ✅
Speed	Slow	Fast
User Experience	Bad 😕	Good 😊
Used for	Simple logic	API, timers
6️⃣ One-line Interview Answer 🎯

Synchronous code blocks execution, while asynchronous code allows JavaScript to perform long operations without blocking the main thread.
*/

/*
console.log("start");
setTimeout(() => {  //mtlb ki aur sbko kro te utne time baad chl jayega jb iska kaam complete ho jayega 
    console.log("hold the process");
}, 3000);
console.log("end");



console.log("start");
setTimeout(() => {  //mtlb ki aur sbko kro ye utne time baad chl jayega jb iska kaam complete ho jayega 
    console.log("hold the process");
}, 0);//although 0ms hai but ye baad me hi chalega bcz delay hua hai 
console.log("end");
*/





/*
console.log("start");
setTimeout(() => {  //mtlb ki aur sbko kro ye utne time baad chl jayega jb iska kaam complete ho jayega 
    console.log("hold the process");
}, 0);//although 0ms hai but ye baad me hi chalega bcz delay hua hai 
for(let i=0; i<50; i++) console.log("hello"); //ye poora chalega bcz settimout to q me hone ke baad firse stack me aana chahgea but jb ye forloop complete ho jayega tbhi settimeout aayega 
console.log("end");


*/



/*

console.log("start");
setTimeout(() => {  //mtlb ki aur sbko kro ye utne time baad chl jayega jb iska kaam complete ho jayega 
   for(let i=0; i<100; i++) console.log("hold the process");
}, 0);//although 0ms hai but ye baad me hi chalega bcz delay hua hai , to niche vala execute ho jayega to chalega 
for(let i=0; i<10; i++)console.log("loop"); 
console.log("end");




*/

//callback ex
/*
function greet(name){
  console.log("hello "+name)
}

function processuserinput(callback){
  console.log("start");
  let name="abhishek";
  callback(name);
  console.log("end")
}

processuserinput(greet); //it is synchronous bcz  one by one acc to function call
/*
start
hello abhishek
end
*/





/*
function greet(name){
  return "hello"+name;
}

function processuserinput(callback){
  let name="abhishek";
  return callback(name);

}

console.log(processuserinput(greet)); //it is synchronous bcz  one by one acc to function call*/





////////callback hell/////
/*
Callback hell means 👉 too many nested callbacks, making code hard to read, hard to debug, and hard to maintain 😵‍💫

It usually happens in asynchronous JavaScript.

🔥 Callback Hell (Pyramid of Doom)
Example ❌
setTimeout(() => {
  console.log("Task 1 done");

  setTimeout(() => {
    console.log("Task 2 done");

    setTimeout(() => {
      console.log("Task 3 done");

      setTimeout(() => {
        console.log("Task 4 done");
      }, 1000);

    }, 1000);

  }, 1000);

}, 1000);


👀 Looks like a pyramid
👉 Logic is buried deep
👉 Hard to change or handle errors

This structure = Callback Hell

🤯 Why is it bad?

❌ Difficult to read

❌ Difficult to debug

❌ Error handling becomes messy

❌ Code grows right → instead of down

🧠 Simple Definition (Interview Ready 🎯)

Callback hell is a situation where callbacks are nested inside callbacks, creating unreadable and unmanageable code.

🛠 How to Avoid Callback Hell?
1️⃣ Use Promises
doTask1()
  .then(() => doTask2())
  .then(() => doTask3())
  .then(() => doTask4())
  .catch(err => console.log(err));

2️⃣ Use Async / Await ⭐ (Best)
async function runTasks() {
  try {
    await doTask1();
    await doTask2();
    await doTask3();
    await doTask4();
  } catch (err) {
    console.log(err);
  }
}

runTasks();


✅ Clean
✅ Readable
✅ Easy error handling

🧠 Real-Life Analogy

📞 Calling a friend → who calls another friend → who calls another friend → who finally gives answer
Instead of just one direct message 😄

🚀 One-Liner for Interview

Callback hell is also known as the Pyramid of Doom.*/




///////////////PROMISE////////////////

/*
1️⃣ Why Promises Came? 🤔
Problem: Callback Hell

Earlier, async work was done using callbacks:

login(user, () => {
  getUserData(() => {
    getOrders(() => {
      makePayment(() => {
        // hell 😵‍💫
      });
    });
  });
});


❌ Problems:

Deep nesting (pyramid of doom)

Hard to read

Hard to handle errors

Code maintenance nightmare

👉 Promises were introduced to fix this

2️⃣ What is a Promise? 🧠
Simple definition

A Promise is an object that represents the future result of an asynchronous operation.

📦 Think of it as:

“I promise I will give you data later — either success or failure”

3️⃣ Promise States ⚙️

A Promise has 3 states:

1️⃣ Pending – still working
2️⃣ Fulfilled – success (resolve)
3️⃣ Rejected – failed (reject)

let promise = new Promise((resolve, reject) => {
  // async work
});

4️⃣ Basic Promise Example
let promise = new Promise((resolve, reject) => {
  let success = true;

  if (success) {
    resolve("Data received");
  } else {
    reject("Error occurred");
  }
});

Consuming the promise
promise
  .then(result => console.log(result))//  or      .then(function(result)){console.log(result)};
  .catch(error => console.log(error));

5️⃣ Why Promise is Better than Callback? ✅
Callback ❌
doTask1(() => {
  doTask2(() => {
    doTask3(() => {
      console.log("done");
    });
  });
});

Promise ✅
doTask1()
  .then(() => doTask2())
  .then(() => doTask3())
  .then(() => console.log("done"))
  .catch(err => console.log(err));


✔ Flat structure
✔ Better readability
✔ Central error handling

6️⃣ Real-Life Example 🧠

🍕 Food order

You order food

You get a token (promise)

Later:

Food arrives → resolve 🍔

Order cancelled → reject ❌

7️⃣ Promise with setTimeout (Common Example)
function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Done after delay");
    }, ms);
  });
}

delay(2000)
  .then(res => console.log(res))
  .catch(err => console.log(err));

8️⃣ Promise Chaining 🔗
fetchData()
  .then(data => processData(data))
  .then(result => saveData(result))
  .then(() => console.log("All done"))
  .catch(err => console.log(err));


👉 Each .then() returns a new Promise

9️⃣ Why Async/Await Came After Promise? ⭐

Even Promise chaining can look complex.

Promise style
fetchData()
  .then(data => processData(data))
  .then(result => saveData(result))
  .catch(err => console.log(err));

Async/Await style (clean)
async function run() {
  try {
    const data = await fetchData();
    const result = await processData(data);
    await saveData(result);
  } catch (err) {
    console.log(err);
  }
}


👉 Async/Await is just syntax sugar over Promises

🔟 One-Line Interview Answers 🎯

Why Promise came?
👉 To solve callback hell and improve async code readability.

What is Promise?
👉 An object representing the future completion or failure of an async task.

How many states?
👉 Pending, Fulfilled, Rejected.*/





/////////////////RESTAURANT///////////////////////


function orderfood(callback){
  console.log("Ordering food");//ye chalega pehle 

  setTimeout(() => {
    console.log("Food is ready");///fir ye chalgea 3s ke baad fir ye call krega eatfood ko 
    callback();
  }, 3000);
}

function eatfood(){
  console.log("Eating food");   //finally ye chalega 
}

orderfood(eatfood);