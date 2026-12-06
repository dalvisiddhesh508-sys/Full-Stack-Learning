import { Link, useParams } from "react-router-dom"
import NavBar from "./NavBar";
export default function Jobs(){
   const params = useParams();
  return(
    <>
    <h1>job-{params.id}</h1>
    <Link to="/NavBar"><NavBar/></Link>
    </>
  )
}