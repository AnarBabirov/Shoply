import { useState } from "react";
import {
  updateCartProduct,
  deleteCartProduct,
} from "../api/api";
import { useOutletContext, useNavigate } from "react-router-dom";

export const Cart = () => {
  const { cart, setCart } = useOutletContext();
  const navigate = useNavigate();


  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 
  const sum = cart?.products?.reduce((acc, item) => {
    const price = item.product.price;
    const discount = item.product.discount || 0;

    const discountedPrice = price * (1 - discount / 100);

    return acc + discountedPrice * item.quantity;
  }, 0) || 0;

 
  const handleQuantityChange = async (productid, quantity) => {
    try {
      setError("");
      setLoading(true);

      const cartNum = await updateCartProduct(productid, quantity);
      setCart(cartNum.update);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  
  const handleRemoveProduct = async (productid) => {
    try {
      setError("");
      setLoading(true);

      await deleteCartProduct(productid);

      const deleteProductFromCart = cart.products.filter(
        (item) => item.product._id !== productid
      );

      setCart({
        ...cart,
        products: deleteProductFromCart,
      });

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cart-page">

      <h1 className="cart-title">My Shopping Cart</h1>

      {loading && (
        <h2 className="cart-loading">Loading...</h2>
      )}

      {error && (
        <h2 className="cart-error">{error}</h2>
      )}

      {!cart ? (
        <h2 className="cart-loading">Loading cart...</h2>
      ) : cart.products.length === 0 ? (
        <div className="cart-empty">
          <h2>Your cart is empty!</h2>
        </div>
      ) : (
        <div className="cart-items">

          {cart.products.map((item) => (
            <div className="cart-item" key={item.product._id}>

              <img
                className="cart-item-image"
                src={item.product.img}
                alt={item.product.name}
              />

              <div className="cart-item-info">

                <h2>{item.product.name}</h2>

                <p>{item.product.description}</p>

                {item.product.discount > 0 ? (
                  <div className="product-prices">

                    <p className="old-price">
                      ${item.product.price}
                    </p>

                    <p className="new-price">
                      ${(
                        item.product.price *
                        (1 - item.product.discount / 100)
                      ).toFixed(2)}
                    </p>

                    <span className="discount-badge">
                      -{item.product.discount}%
                    </span>

                  </div>
                ) : (
                  <p className="product-price">
                    ${item.product.price}
                  </p>
                )}

                <p>Category: {item.product.category}</p>

                <p>Rating: {item.product.rating}</p>

              </div>

              <div className="cart-item-actions">

                <button
                  disabled={loading || item.quantity === 1}
                  onClick={() =>
                    handleQuantityChange(
                      item.product._id,
                      item.quantity - 1
                    )
                  }
                >
                  -
                </button>

                <span className="cart-quantity">
                  {item.quantity}
                </span>

                <button
                  disabled={loading}
                  onClick={() =>
                    handleQuantityChange(
                      item.product._id,
                      item.quantity + 1
                    )
                  }
                >
                  +
                </button>

                <button
                  className="remove-btn"
                  disabled={loading}
                  onClick={() =>
                    handleRemoveProduct(item.product._id)
                  }
                >
                  Remove
                </button>

              </div>

            </div>
          ))}

          <button
            className="place-order-btn"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>

        </div>
      )}

      {cart && cart.products.length > 0 && (
        <div className="cart-total">
          <h2>
            Total: <span>${sum.toFixed(2)}</span>
          </h2>
        </div>
      )}

    </div>
  );
};
