// const cal=require("./cal")


// console.log(cal.sum(10,20))
// console.log(cal.minus(10,20))
// console.log(cal.multi(10,20))


// const os=require("os")
// console.log(os.platform());

// const path=require("path")
// console.log(path)


const fs=require("fs")

// async and sync 

// console.log("a")
// fs.writeFileSync("data.txt","test checking 1");
// console.log("b")

let output=fs.readFileSync("data.txt","utf-8")
console.log(output)