let numbers = [1, 3, 5, 343, 3, 5, 5, 34, 34, 546, 45, 32, 21, 345, 456, 56];

//1

function FindMaximum() {
  max = numbers[0];
  for (let index = 0; index < numbers.length; index++) {
    if (numbers[index] > max) {
      max = numbers[index];
    }
  }
  return max;
}

console.log(FindMaximum());


//2

target = 10;
function FindTarget(target) {
  for (let index = 0; index < numbers.length; index++) {
    if (numbers[index] == target) {
      return index;
    }
  }
  return "Not found " + target;
}

console.log(FindTarget(target));


//3

function FindMinimum() {
  min = numbers[0];
  for (let index = 0; index < numbers.length; index++) {
    if (numbers[index] < min) {
      min = numbers[index];
    }
  }
  return min;
}

console.log(FindMinimum());


//4

function Sum() {
  sum = 0;
  for (let index = 0; index < numbers.length; index++) {
    sum += numbers[index];
  }
  return sum;
}
console.log(Sum());


//5

fibonacci = [1, 1];
n = 15;
for (let index = 2; index < n; index++) {
  fibonacci.push(fibonacci[index - 1] + fibonacci[index - 2]);
}

console.log(fibonacci);


//6

let text = "madam";
function IsPalindrome() {
    if (text == text.split("").reverse().join("")) {
        return true
    }
    return false
}

console.log(IsPalindrome(text));
