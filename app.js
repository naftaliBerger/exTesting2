//ex1

// let a = "some string";
// let b = "other string";

// console.log(a,b);

// [a, b] = [b, a];

// console.log(a,b);

//ex2
// let caont = 0;
// const matrix = [
//     ["X", "x", "@", "*", "O"],
//     ["x", "X", "#", "!", "%"],
//     ["@", "^", "X", "x", "$"],
//     ["*", "~", "x", "X", "&"],
//     ["O", "?", "+", "-", "="]
// ];

// for (let i = 0;i < matrix.length;i++){
//     for(let j = 0; j < matrix[i].length;j++){
//         if(matrix[i][j] == 'X'){
//             caont ++;
            
//         }
        
//     }
// }

// console.log(caont);


//ex3

// let family = { parents: {}, children: [ {name: "Ali"}, {name: "Lea"}, {name: "Mona"} ] };
// let newFamily = "";
// for (let key in family["children"]) {
//     newFamily += family.children[key].name + " ";
// }

// console.log(newFamily);


//ex4

// const arr = [1,2,3,4,5]
// let newArr = [];
// for(let i = arr.length - 1;i >= 0;i--){
//     newArr.push(arr[i])
// }
// console.log(newArr);


//ex5
// let mixed = [1, "hello", true, {a: 1}, 42, false, "world"];
// let number = 0;
// let string = 0;
// let obj = 0;
// let bol = 0;
// mixed.forEach(val => {
//     if(typeof(val) === "number"){
//         number ++;
//     }
//     if(typeof(val) === "string"){
//         string ++;
//     }
//     if(typeof(val) === "object"){
//         obj ++;
//     }
//     if(typeof(val) === "boolean"){
//         bol ++;
//     }
// });

// console.log("number: " ,number ,"string: ", string,"bol: ",bol,"obj: ",obj);


//ex6

// let numbers = [50, 120, 99, 101, 200, 75];
// let newArr = [];
// let count = 0;

// for (let num of numbers) {
//   count++;             
//   if (num > 100) {           
//     newArr.push(num);
//   }
// }

// console.log("Filtered:", newArr);
// console.log("Comparisons:", count);


//ex7

// const fns = [];

// for(var i = 0;i < 3; i++){

//     function f() {
//         console.log(i);
        
//     }
//     fns.push(f)
// }

// fns.forEach((fn) =>{
//     fn();
// });



// async function getAge(year){
//     return 2025 - year;
// }

// const age = getAge(2003)
// console.log(age * 100);
