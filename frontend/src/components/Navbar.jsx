import { NavLink } from "react-router-dom";

export const Navbar = ({ cart }) => {

  return (
    <nav className="navbar">

      
      <div className="nav-top">

        <div className="nav-left">
          <h1>Shoply</h1>
        </div>

        <div className="nav-search">
          <input
            type="search"
            placeholder="Search products..."
          />
          <button>Search</button>
        </div>

        <div className="nav-right">
          <NavLink to="/login">Sign in</NavLink>
          <NavLink to="/register">Register</NavLink>

          <NavLink to="/cart">
            Cart (
            {cart?.products?.reduce((acc, item) => {
              return acc + item.quantity;
            }, 0) || 0}
            )
          </NavLink>
        </div>

      </div>

      
      <div className="nav-bottom">

        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <div className="nav-dropdown">
  <span>Categories ▼</span>

  <div className="dropdown-content">
    <NavLink to="/shoes">
      Shoes
    </NavLink>

    <NavLink to="/electronics">
      Electronics
    </NavLink>

    <NavLink to="/clothing">
      Clothing
    </NavLink>

    <NavLink to="/accessories">
      Accessories
    </NavLink>
  </div>
</div>
        <NavLink to="/deals">Deals</NavLink>

      </div>

    </nav>
  );
};
