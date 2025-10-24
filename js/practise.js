// creating a fabonacci numbers
// example: 1,2,3,5,8,13,21,34,55,89
// non-primitive/abstract data structure
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 0];
/* function for combined array sorting even and odd numbers and 
solving fibonacci numbers at the same time*/
function fibonacci() {
	// recursion
	// sorting my array using filter and modulus
	// looping to get odd numbers ...returns a new array with odd numbers
	let newArrOdd = arr.filter((arrItem) => arrItem % 2 !== 0);
	// looping to get an array of even numbers
	let evenArr = arr.filter((nums) => nums % 2 === 0);
	// printing the result
	console.log(`Even numbers-->${evenArr}`);
	console.log(`Odd numbers-->${newArrOdd}`);
	// fabonacci work out
}
// recursion
fibonacci();
// finding lowest number in an array
function lowestNum() {
	let min = arr[0];
	// using ternary operator to find lowest number
	min =
		arr.find((arrNum) => arrNum < min) === undefined
			? min
			: arr.find((arrNum) => arrNum < min);
	// consoles minimum number which is 0
	console.log(`The lowest number in the array is--> ${min}`);
}
// recursion
lowestNum();
// importing a module
let promiseModule = require("./server.js");
// destructuring the imported module
let { promise, sampleClass, emmiter } = promiseModule;

 promise
	.then((res) => console.log("--->", res))
	.catch((err) => console.log("Error while handling promise")); // --- IGNORE ---
let sampleInstance = new sampleClass();
console.log(sampleInstance.display());
let emmit = new emmiter();
emmit.on( 'Got the code');
