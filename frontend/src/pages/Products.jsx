import { useState, useEffect } from "react";
import { getAllProducts } from "../api/api";
import { ProductCard } from "../components/ProductCard";


export const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [category, setCategory] = useState([]);
  const [categoryValue, setCategoryValue] = useState("");

  

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAllProducts();

        setProducts(data);
        setFilteredProducts(data);

        const categories = [
          ...new Set(data.map(item => item.category))
        ];

        setCategory(categories);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);


  const applyFilters = (searchValue, sortValue, categoryValue) => {
    let result = [...products];

    if (searchValue.trim() !== "") {
      result = result.filter(item =>
        item.name.toLowerCase().includes(searchValue.toLowerCase()) ||
        item.description.toLowerCase().includes(searchValue.toLowerCase())
      );
    }


    if (categoryValue !== "") {
      result = result.filter(item =>
        item.category === categoryValue
      );
    }

    if (sortValue === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(result);
  };


  const handleFilterByNameOrDescription = (e) => {
    const value = e.target.value;

    setSearch(value);
    applyFilters(value, sort, categoryValue);
  };


  const handleSort = (e) => {
    const value = e.target.value;

    setSort(value);
    applyFilters(search, value, categoryValue);
  };

  const handleByCategory = (e) => {
    const value = e.target.value;

    setCategoryValue(value);
    applyFilters(search, sort, value);
  };

  return (
    <>
      <div className="products-filter-design">
        <h2>Browse through products</h2>

        <input
          type="text"
          placeholder="Search by name or description"
          value={search}
          onChange={handleFilterByNameOrDescription}
        />

        <select
          value={categoryValue}
          onChange={handleByCategory}
        >
          <option value="">All Categories</option>

          {category.map((item, index) => (
            <option key={index} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={handleSort}
        >
          <option value="">Sort by price</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      {loading && <h2>Loading ...</h2>}

      {error && <h2>{error}</h2>}

      {!loading && !error && (
        filteredProducts.length === 0 ? (
          <div className="empty-products">
            <h2>No products found 🔍</h2>
            <p>Try searching with a different name or description.</p>
          </div>
        ) : (
          <div className="products-list">
            {filteredProducts.map(product => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        )
      )}
    </>
  );
};

