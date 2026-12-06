import { useState, useEffect } from "react";
import { fetchProducts } from "./../utils/api";

export default function Services() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  let fetchData = async () => {
    let output = await fetchProducts();
    console.log("output", output.products);
    setData(output.products);
  };

  console.log("outer", data.length);

  return (
    <div>
      <h1> This Is Service page</h1>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {data.map((v) => {
          return (
            <div style={{ width: "30%" }}>
              <img src={v.thumbnail} alt="" />
              <h1> {v.title}</h1>
              <p>{v.description}</p>
              <button>{v.price}</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// get , post, put , patch , delete
