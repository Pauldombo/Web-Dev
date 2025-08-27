var arr = [];

for (i = 0; i <= 20; i++) {
  arr.push(i);
  if (arr[i] % 3 == 0) {
    console.log("Fizz");
  } else if (arr[i] % 5 == 0) {
    console.log("Buzz");
  } else if (arr[i] % 3 == 0 && arr[i] % 5 == 0) {
    console.log("Fizz Buzz");
  } else {
    console.log(arr[i]);
  }
}
