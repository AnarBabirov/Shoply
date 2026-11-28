import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import { getMyCart } from "../api/api";


export const Layout = () => {
  const [cart, setCart] = useState(null);

  useEffect(() => {
    const fetchCart = async () => {
      try {

        const carts = await getMyCart();

        setCart(carts);


      }
      catch (error) {
        console.log(error.message)
      }

    }


    fetchCart();

  }, []);
  return (
    <div className="layout">
      <Navbar cart={cart} />
      <main>
        <Outlet context={{ cart, setCart }} />
      </main>
      <Footer />
    </div>
  );
};
