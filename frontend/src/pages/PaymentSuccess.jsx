import { useNavigate } from "react-router-dom";

export const PaymentSuccess = () => {
    const navigate = useNavigate();

    return (
        <div className="payment-success">
            <div className="success-card">
                <div className="success-icon">✓</div>

                <h1>Payment Successful!</h1>

                <p>Your order has been placed successfully.</p>

                <p className="demo-message">
                    Thank you for shopping with Shoply!
                </p>

                <div className="success-buttons">
                    <button onClick={() => navigate("/orders")}>
                        View My Orders
                    </button>

                    <button onClick={() => navigate("/")}>
                        Continue Shopping
                    </button>
                </div>
            </div>
        </div>
    );
};