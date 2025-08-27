function divisors(integer) {
  let result = [];

  for (i = 2; i < integer; i++) {
    if (integer % i === 0) result.push(i);
  }
  return result.length ? result : `${integer} is prime`;
}

console.log(divisors(24));
