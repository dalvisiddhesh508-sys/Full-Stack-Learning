import { BrowserRouter, Route, Routes } from "react-router-dom";

import Contact from "./Component/Contact";
import Product from "./Component/Product";
import Jobs from "./Component/Jobs";
import NavBar from "./Component/NavBar";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path={"/"} element={<NavBar/>} />
          <Route path={"/product/:id"} element={<Product />} />
          <Route path={"/job/:id"} element={<Jobs/>} />
          <Route path={"/Contact"} element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
