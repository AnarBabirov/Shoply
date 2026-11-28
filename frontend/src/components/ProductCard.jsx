import { Link } from "react-router-dom";
import { createCartProduct } from "../api/api";
import { useState } from "react";
export const ProductCard = ({ product }) => {
  const discountedPrice = product.price * (1 - product.discount / 100);
  const [add, setadd] = useState(null);
  const handleAddToCart = async () => {
    const addCart = await createCartProduct(product._id, 1);

    setadd(addCart)
  };
  return (


    <div className="product-card">
      < Link to={`/products/${product._id}`}>

        <div className="product-card-link">
          <img src={product.img} alt={product.name} />

          <h3>{product.name}</h3>

          <p>{product.description}</p>

          {product.discount > 0 ? (
            <div className="product-prices">
              <p className="old-price">${product.price}</p>
              <p className="new-price">${discountedPrice.toFixed(2)}</p>
              <span className="discount-badge">-{product.discount}%</span>
            </div>
          ) : (
            <p className="product-price">💰 ${product.price}</p>
          )}

          <p>🏷️ {product.category}</p>

          <p>📦 In stock: {product.stock}</p>

          <p className="product-rating">⭐ {product.rating} / 5</p>


        </div>




      </Link>
      <button onClick={handleAddToCart}>
        {add ? "✓ Added to Cart" : "🛒 Add to Cart"}
      </button>
    </div>
  )
};