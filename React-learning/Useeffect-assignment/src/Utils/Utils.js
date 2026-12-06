import axios from "axios";

export const productData = async () => {
  const response = await axios.get("https://dummyjson.com/products", {
    params:{ limit: 10 },
  });
  return response.data;
};