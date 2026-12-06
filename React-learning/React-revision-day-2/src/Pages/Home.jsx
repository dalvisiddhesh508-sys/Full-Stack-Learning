import { useState, useEffect } from "react";
import { commentsData, userData } from "../utils/api";

export default function Home() {
  const [user, setUser] = useState([]);
  const [commentData, setCommnetData] = useState([]);
  const [count, setCount] = useState(0);
  const inc = () => {
    setCount(count + 1);
  };
  const dec = () => {
    setCount(count - 1);
  };

  useEffect(() => {
    users();
    comments();
  }, []);

  let users = async () => {
    let Data = await userData();
    console.log("output", Data.users);
    setUser(Data.users);
    console.log(users);
  };

  let comments = async () => {
    let Data = await commentsData();
    console.log("output", Data.comments);
    setCommnetData(Data.comments);
    console.log(comments);
  };

  return (
    <div>
      <>
        <h1>Count = {count}</h1>
        <button onClick={inc}>inc</button>
        <button onClick={dec}>dec</button>
      </>
      <h1> This Is users Data</h1>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {user.map((v) => {
          return (
            <div style={{ width: "30%" }}>
              <h1> {v.firstName}</h1>
              <p>{v.age}</p>
              <button>{v.gender}</button>
            </div>
          );
        })}
      </div>

      <h1> This Is comments Data</h1>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {commentData.map((v) => {
          return (
            <div style={{ width: "30%" }}>
              <h1> {v.id}</h1>
              <p>{v.body}</p>
              <button>{v.likes}</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
