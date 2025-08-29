const arr = [1,2,3]
const newArr = [...arr,4,5]
console.log(newArr);

// Rest
function sum(...numbers)
{
    return console.log(numbers);
}
sum(1,2,3,4);
