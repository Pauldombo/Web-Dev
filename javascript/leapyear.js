function leap(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    return console.log("It's a leap year");
  } else {
    return console.log("It's not a leap year");
  }
}

leap(2006);
