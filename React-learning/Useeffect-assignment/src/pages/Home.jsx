import { useEffect, useState } from "react";
import { productData } from "../Utils/Utils";

export default function Home() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const productInfo = async () => {
      try {
        const product = await productData();
        setData(product.products.slice(0, 10));
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load products."
        );
      } finally {
        setLoading(false);
      }
    };

    productInfo();
  }, []);

  if (loading) {
    return <p className="status-message">Loading products...</p>;
  }

  if (error) {
    return <p className="status-message status-error">Error: {error}</p>;
  }

  return (
    <main className="product-grid">
      {data.map((product) => {
        return (
          <article className="product-card" key={product.id}>
            <img src={product.thumbnail} alt={product.title} />
            <h1>{product.title}</h1>
            <h3>{product.category}</h3>
            <p>{product.price}</p>
          </article>
        );
      })}
    </main>
  );
}
