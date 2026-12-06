function getData() {
  return new Promise(function (res, rej) {
    let numberList = [];
    let countInterval = setInterval(function () {
      let randomNumber = Math.floor(Math.random() * 100);
      numberList.push(randomNumber);
      if (randomNumber < 0) {
        rej("i dont want less then 10");
      }
      if (numberList.length > 10) {
        res(numberList);
        clearInterval(countInterval);
      }
    }, 500);
  });
}

function getProductData() {
  return fetch("https://fakestoreapi.com/products").then((res) => res.json());
}
async function live() {
  console.log("live start");
  try {
    let products = await getProductData();
    products.forEach(function (product) {
      let productListEle = document.getElementById("productList");
      let div = document.createElement("div");
      div.innerText = product.id + " | " + product.title;
      productListEle.append(div);
    });
    console.log("products", products);
  } catch (error) {
    console.error(error);
  }
  console.log("live end");
}

function livePromise() {
  console.log("livePromise start");
  getProductData()
    .then(function (products) {
      products.forEach(function (product) {
        let productListEle = document.getElementById("productList");
        let div = document.createElement("div");
        div.innerText = product.id + " | " + product.title;
        productListEle.append(div);
      });
      console.log("products", products);
    })
    .catch(function (error) {
      console.log(error);
    })
    .finally(function () {
      console.log("finally");
    });
  console.log("livePromise end");
}

livePromise();
