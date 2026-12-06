// npm init -y  => package.json
// npm i express => express package install + package-lock.json + node_modules

const express = require("express");
const server = express();

// c => create => post
// r => read => get
// u => update => put , patch
// d => delete => delete
// crud
// get, post , put , patch, delete

// 2 parameter => end-point, callback function
server.get("/", (req, res) => {
  res.send({
    data: [
      { id: 1, name: "test" },
      { id: 2, name: "test2" },
    ],
    status: "Success",
  });
});

server.get("/products", (req, res) => {
  res.send({
    data: [{ id: 1, name: "iphone" }],
    status: "success",
  });
});

server.listen(8000, () => {
  console.log("server is running");
});
