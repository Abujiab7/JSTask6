// let user={

// Name:"Saeed",
// Age:22,
// Gender:"Male"
// };
// console.log(user.Name);
// console.log(user.Age);
// console.log(user.Gender);

//////////////////////////////////////////////////////

// let user={

// Name:"Saeed",
// Age:22,
// Gender:"Male"
// };
// console.log(user.Name);
// console.log(user.Age);
// console.log(user.Gender);

////////////////////////////////////////////////////////

// let con="Gender";
// let user={

// Name:"Saeed",
// Age:22,
// "Gender":"Male"
// };
// console.log(user.Name);
// console.log(user.Age);
// console.log(user[con]);

///////////////////////////////////////////////////////

// let user={
// name:"Saeed",
// Age:22,
// };
// console.log(user.name);
// console.log(user.Age);
///////////////////////////////////////////////////////
// let na="name"
// let user={
// name:"Saeed",
// Age:22,
// };
// console.log(user[na]);
// console.log(user.Age);
///////////////////////////////////////////////////////
// let user = {
//   name: "Saeed",
//   age: 22,
//   country: "Jordan"
// };

// for (let i in user) {
//   console.log( user[i]);
// }
////////////////////////////////////////////////////////

// let user = {
//   name: "Saeed",
//   age: 22,
//   country: "Jordan"
// };

// Object.keys(user).forEach(function(key) {
//   console.log( user[key]);
// });
////////////////////////////////////////////////////////

// let user = {
//   name: "Saeed",
//   age: 22,
//   gender:"Male"
// };

// let values = Object.values(user);

// console.log(values);

/////////////////////////////////////////////////////////
// let user={
// name:"Saeed",
// age:22,
// gender:"Male"
// };
// let entries=Object.entries(user);
// console.log(entries);
//////////////////////////////////////////////////////////
// let obj1={
//     name:"Saeed",
//     age:22
// };
// let obj2={
//     gender:"Male"
// }
// let allObjects=Object.assign(obj1,obj2);
// console.log(allObjects);

//////////////////////////////////////////////////////////

// let user = {
//   name: "Saeed",
//   age: 22
// };

// Object.freeze(user);

// user.age = 30;          
// user.country = "JO";    
// delete user.name;       
// console.log(user);

///////////////////////////////////////////////////////////


let user = {
  name: "Saeed",
  age: 22
};

Object.seal(user);

user.age = 30;    //I CAN CHANGE IT      
user.country = "JO";    //I CAN NOT ADD IT
delete user.name;       //I CAN NIT DELETE IT
console.log(user);











































































































































