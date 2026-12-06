import { useParams } from "react-router-dom"

export default function Product(){
  const params = useParams();
  return(
    <>
     <h1>product-{params.id}</h1>
    </>
  )
}