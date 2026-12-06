import { Link } from "react-router-dom";
export default function Header() {
  return (
    <>
      <h1>Header</h1>
      <div>
        <Link to="/">Home </Link>
        <Link to="/about">About </Link>
        <Link to="/contact">Contact</Link>
        <Link to="/product/1">Product-1 </Link>
        <Link to="/product/2">Product-2 </Link>
        <Link to="/product/3">Product-3 </Link>
      </div>
    </>
  );
}
