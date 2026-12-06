export default function Cart(props) {
  return (
    <>
      <div>
        <h1>name-{props.title}</h1>
        <p>{props.desc}</p>
        <button>Add to cart</button>
      </div>
    </>
  );
}
