import { useState } from "react";
import { createOrder } from "../api/api";
import { useOutletContext, useNavigate } from "react-router-dom";



export const CheckOut = () => {
    const navigate = useNavigate();
    const { cart } = useOutletContext();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const sum = cart?.products?.reduce((acc, item) => {
        const price = item.product.price;
        const discount = item.product.discount || 0;

        const discountedPrice = price * (1 - discount / 100);

        return acc + discountedPrice * item.quantity;
    }, 0) || 0;

    const handlePayment = async () => {
        try {
            setError("");
            setLoading(true)
            await createOrder();
            navigate("/payment-success");


        } catch (error) {
            setError(error.message)
        }
        finally { setLoading(false) }
    };
    return (
        <div className="checkout-container">

            <div className="checkout-summary">
                <h2>Order Summary</h2>

                {cart?.products?.length > 0 ? (
                    cart.products.map(item => {
                        const price = item.product.price;
                        const discount = item.product.discount || 0;
                        const finalPrice = price * (1 - discount / 100);

                        return (
                            <div className="checkout-item" key={item.product._id}>

                                <img
                                    src={item.product.img}
                                    alt={item.product.name}
                                />

                                <div className="checkout-item-info">
                                    <h3>{item.product.name}</h3>
                                    <p>Quantity: {item.quantity}</p>
                                    <p>Price: ${finalPrice.toFixed(2)}</p>
                                    <p>
                                        Subtotal: ${(finalPrice * item.quantity).toFixed(2)}
                                    </p>
                                </div>

                            </div>
                        );
                    })
                ) : (
                    <h3>Your cart is empty!</h3>
                )}
            </div>

            <div className="payment-details">
                <h2>Payment Details</h2>

                <div className="payment-method">
                    <span>💳</span>
                    <div>
                        <h3>Demo Payment</h3>
                        <p>Test checkout method</p>
                    </div>
                </div>

                <h3 className="checkout-total">
                    Total: ${sum.toFixed(2)}
                </h3>

                <p className="demo-message">
                    No real payment will be processed.
                </p>

                <button onClick={handlePayment} disabled={loading}>
                    {loading ? "Processing..." : "Pay Now"}
                </button>

                {error && <p className="error">{error}</p>}
            </div>

        </div>
    )
}
