// ===============================
// 1. Bubble Sort Implementation
// ===============================
function bubbleSort(arr) {
  let n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}

// ===============================
// 2. Edabit Very Easy Questions
// ===============================

// Question 1: Return the first element of an array
function getFirstValue(arr) {
  return arr[0];
}

// Question 2: Convert minutes to seconds
function convertMinutesToSeconds(minutes) {
  return minutes * 60;
}

// Question 3: Check if a number is even
function isEven(num) {
  return num % 2 === 0;
}

// Question 4: Find the largest number in an array
function findLargest(arr) {
  return Math.max(...arr);
}

// Question 5: Return the number of elements in an array
function getArrayLength(arr) {
  return arr.length;
}

// ===============================
// Testing All Functions
// ===============================

let numbers = [5, 3, 8, 4, 2];

console.log("Bubble Sort:", bubbleSort(numbers));
console.log("First Value:", getFirstValue([10, 20, 30]));
console.log("Minutes to Seconds:", convertMinutesToSeconds(5));
console.log("Is Even:", isEven(6));
console.log("Largest Number:", findLargest([4, 7, 1, 9]));
console.log("Array Length:", getArrayLength([1, 2, 3, 4]));
