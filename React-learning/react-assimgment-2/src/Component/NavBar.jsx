import { Link } from "react-router-dom";


export default function NavBar() {
  return (
  <>

        <Link to="/product/1">Product-1 </Link>
        <Link to="/product/2">Product-2 </Link>
        <Link to="/product/3">Product-3 </Link>

        <Link to="/job/1">job-1 </Link>
        <Link to="/job/2">Job-2 </Link>
        <Link to="/job/3">Job-3 </Link>
  </>
  );
}
