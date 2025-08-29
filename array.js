let fruits =['apple','banana', 'orange',1, 7.8];
let morefruits= ['pineapple','lemon'];
let combined = fruits.concat(morefruits);
// for(let i=0; i<combined.length; i++)
//     {
//         console.log(combined[i]);
// }
let index = fruits.indexOf('orange');
let hasApple = fruits.includes('apple');
console.log(index,hasApple);
console.log(combined.sort());
console.log(combined.reverse());
let result= combined.find(combined => combined.length > 5);
let index1 = combined.findIndex(combined => combined.length > 4);
console.log(result, index1);
console.log(combined.length);
