/*destructuring
const matrix=[1,[2,3]];
const[a,[b,c]]=matrix;
console.log(a+"  "+b+"  "+c);  1  2  3


*
//use default values
const data=[3,9];
const [x,y=10]=data; //if a not exist then it gives undefined so to handle that we use default values
console.log(x+"  "+y); 3  10



const data=[2,3];
const [x=22,y=33]=data;
console.log(x+"  "+y);



const data=["2a",3];
const [x=22,y=33]=data;
console.log(x+"  "+y); 2a 3

const data=[1];
const [x,y="hello"]=data;
console.log(x+" "+y);1 hello




let a=1,b=3;
[a,b]=[b,a];  //value swapped bcz depend on index 
console.log(a,b);//3 1 value swapped

*/
// let person={
//     vname:"vivek",
//     place:"gzb",
    
// };

// const {vname}=person;
// console.log(vname); // vivek



// const {vname:v,place,add="hello"}=person;
// console.log(v,place,add);//vivek gzb muradnagar




// const {vname:v,place,add}=person;
// console.log(v,place,add);  //vivek gzb undefined





// let person={
//     vname:"vivek",
//     place:"gzb",
//     add:"muradnagar"

// }

// const {vname, ,add}=person;
// console.log(vname,add);  
/*const {vname, ,add}=person;
SyntaxError: Unexpected token ','

we will direct access key which we want
*/




// let person={
//     vname:"vivek",
//     place:"gzb",
//     add:"muradnagar"

// }
// const {vname,add}=person;
// console.log(vname,add);  //vivek muradnagar




/*

let person={
    vname:"vivek",
    place:"gzb",
    add:"muradnagar"

}
// const {vname:a,add:b}=person;//isse rename ho jayega
// console.log(a,b); //muradnagar vivek  correct bcz mapped with key 


let {place="mmb"}=person;
console.log(place);//gzb aayega agr object ke paas add na hota  to mmb aata


let {country="india"}=person;
console.log(country);//india aa jayega but object me add nhi krega , object ab bhi same rhega 
*/

