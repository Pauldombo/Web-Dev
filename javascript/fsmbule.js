const { log } = require("console");
const fs = require("fs");
var nam = "Hello World";

fs.writeFileSync("test.py", `print('${nam}')`);
console.log("File created!");
