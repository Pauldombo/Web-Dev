const add = require("./math");
const fs = require("fs");
sum = add(3, 4);
fs.writeFileSync("text.txt", `${sum}`);
console.log("File created!");
