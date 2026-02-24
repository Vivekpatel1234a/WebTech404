/*
If ... is EXPANDING values → it’s SPREAD
If ... is COLLECTING values → it’s REST
*/

function sum(...numbers){  //rest 
    return numbers.reduce((a,b)=>a+b,0);
}


let res=sum(1,2,3)
console.log(res);


/**
 function sum(a, b, c) {
  return a + b + c;
}

let arr = [1, 2, 3];

console.log(sum(...arr)); // 6   act as  ...arr   spread 

 */