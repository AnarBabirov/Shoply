import { NavLink } from "react-router-dom";
import img2 from "../image/electronics.jpg";
import image2 from "../image/image2.jpg";
import image3 from "../image/image3.jpg";
import image4 from "../image/image4.jpg";

export const FeaturedCategories = () => {
  return (
    <section className="categories">
      <div className="categories-header">
        <h1>Shop by Category</h1>
        <p>Explore our wide range of products.</p>
      </div>

      <div className="categories-boxes">

        <NavLink to="/electronics" className="category-card">
          <img src={img2} alt="Electronics" />
          <h3>Electronics</h3>
        </NavLink>

        <NavLink to="/shoes" className="category-card-featured">
          <img src={image4} alt="Shoes" />
          <h3>Shoes</h3>
        </NavLink>

        <NavLink to="/clothing" className="category-card-featured">
          <img src={image3} alt="Clothing" />
          <h3>Clothing</h3>
        </NavLink>

        <NavLink to="/accessories" className="category-card-featured">
          <img src={image2} alt="Accessories" />
          <h3>Accessories</h3>
        </NavLink>

      </div>
    </section>
  );
};
