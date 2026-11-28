import { useState, useEffect } from "react";
import { getAllProducts } from "../../api/api";
import { ProductCard } from "../../components/ProductCard";

export const Accessories = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getAllProducts();
                console.log(data.map(item => item.category));

                const filtered = data.filter(item =>
                    item.category === "accessories"
                );

                setProducts(filtered);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="all-categories">
            <h2 className="category-title">Accessories</h2>

            {loading && <h3>Loading...</h3>}

            {error && <h3>{error}</h3>}

            {!loading && !error && (
                products.length === 0 ? (
                    <h3 className="category-empty">No accessories found!</h3>
                ) : (
                    <div className="products-list">
                        {products.map(product => (
                            <ProductCard
                                key={product._id}
                                product={product}
                            />
                        ))}
                    </div>
                )
            )}
        </div>
    );
};