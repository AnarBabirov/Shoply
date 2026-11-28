import { useState, useEffect } from "react";
import { getProductsById, createCartProduct } from "../api/api";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export const ProductDetails = () => {
    const navigate=useNavigate();
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [add, setAdd] = useState(false);
    const handleAddToCart = async () => {
        try {
            const addCart = await createCartProduct(data._id, 1);
            setAdd(addCart);
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {

        const fetchData = async () => {

            try {
                setData(null);
                setError("");
                setLoading(true);
                const dataById = await getProductsById(id);
                if (!dataById) {
                    throw new Error("Product not found!")
                }
                setData(dataById);
            } catch (error) {
                setError(error.message);
            }
            finally {
                setLoading(false);
            }

        }
        fetchData();

    }, [id]);


    return (
        <>
            {loading && (<h2>Loading...</h2>)}
            {error && (<h2>{error}</h2>)}
            {data && (
                <div className="products-detail">

                    <div className="products-detail-image">
                        <img src={data.img} alt={data.name} />
                    </div>

                    <div className="products-detail-info">

                        <span className="detail-category">{data.category}</span>

                        <h1>{data.name}</h1>

                        <p className="detail-description">{data.description}</p>

                        <p className="detail-rating">⭐ {data.rating} / 5</p>

                        <p className="detail-price">${data.price}</p>

                        <p className="detail-stock">
                            📦 In stock: {data.stock}
                        </p>

                        <button
                            className="detail-cart-btn"
                            onClick={handleAddToCart}
                        >
                            {add ? "✓ Added to Cart" : "🛒 Add to Cart"}
                        </button>
                        <button
    className="back-home-btn"
    onClick={() => navigate("/")}
>
    ← Back to Home
</button>

                    </div>
                </div>

            )}

        </>



    )
}
