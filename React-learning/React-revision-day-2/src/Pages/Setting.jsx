import { getData } from "../utils/api";
import { useState,useEffect } from "react";
export default  function Setting(){
  const [data, setData] = useState([]);

  useEffect(()=>{
    fetchData()
  },[])

    let fetchData = async () => {
      let Data = await getData();
      console.log("output", Data.products);
      setData(Data.products);
    };
  return (
    <div>
      <h1> This Is Setting page</h1>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {data.map((product , ) => {
          return  (
            <div  style={{ width: "30%" }}>
              <img src={product.thumbnail} alt="" />
              <h1> {product.title}</h1>
              <p>{product.description}</p>
              <button>{product.price}</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

