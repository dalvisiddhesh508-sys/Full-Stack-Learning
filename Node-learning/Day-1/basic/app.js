const math = require("./math");

console.log(math.add(10,20));
console.log(math.sub(30,20));
console.log(math.mul(30,20));

const fs = require("fs")

// fs.writeFileSync("Activity.txt","Activity is ongoing");

fs.appendFileSync("Activity.txt","\nActivity is done 2");

let output1=fs.readFileSync("Activity.txt","utf-8")

console.log("output1",output1)

const os = require("os")


let home = os.homedir()
let machine = os.machine()
let ram = os.totalmem();


console.log(machine)
console.log(ram)
console.log((ram / (1024 ** 3)).toFixed(2))
console.log(home)





