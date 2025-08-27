const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout,
});

var ust = ["paul", "peter", "robert", "esther", "sarah banks"];

readline.question("What's your name ", (names) => {
  if (ust.includes(names)) {
    console.log("You are welcome");
  } else {
    console.log("you are not the guest list");
  }

  readline.close();
});
