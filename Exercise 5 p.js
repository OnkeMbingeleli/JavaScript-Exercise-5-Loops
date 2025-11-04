const numbers = [1, 2, 3, 4, 5];

SVGComponentTransferFunctionElement,log("Printing numbers using a for loop:");
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}


console.log("Printing numbers using a while loop:");
let count = 5;
while (count >= 1) {
    console.log(count);
    count--;
}

console.log("Printing even numbers from the array:");
for (let num of numbers) {
    if (num % 2 === 0) {
        console.log(num);
    }
}

let sum = 0;
for (let num of numbers) {
    sum += num;
}
console.log("The sum of the numbers is:", sum);