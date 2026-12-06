import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Services from "./Pages/Services";
import Setting from "./Pages/Setting";

export default  function App(){
  return(
    
    <div>
      
     <BrowserRouter>
     <nav>
        <Link to='/'>Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to='/services'>Services</Link>
        <Link to='/setting'>Settings</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/setting" element={<Setting/>}/>
      </Routes>
     </BrowserRouter>
    </div>
  );

}