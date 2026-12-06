import axios from "axios";

export const fetchProducts = async () => {
  let response = await axios.get("https://dummyjson.com/products");
  return response.data
};

export const getData = async ()=>{
  let response = await axios.get("https://dummyjson.com/products")
  return response.data
}

export const userData = async ()=>{
  let response = await axios.get("https://dummyjson.com/users")
  return response.data
}

export const commentsData = async ()=>{
  let response = await axios.get("https://dummyjson.com/comments")
  return response.data
}
