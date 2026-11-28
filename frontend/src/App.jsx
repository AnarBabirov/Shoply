import { Home } from "./pages/Home";
import { Layout } from "./components/Layout";
import { Route, Routes } from "react-router-dom";
import { Cart } from "./pages/Cart";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { ProductDetails } from "./pages/ProductDetails";
import { Order } from "./pages/Orders/Order";
import  {Products} from "./pages/Products";
import { Accessories } from "./pages/categories/Accessories";
import { Shoes } from "./pages/categories/Shoes";
import { Clothing } from "./pages/categories/Clothing";
import { Electronics } from "./pages/categories/Electronics";
import { Deals } from "./pages/Deals";
import { CheckOut } from "./pages/CheckOut";
import { PaymentSuccess } from "./pages/PaymentSuccess";



function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Order />} />
        <Route path="/products" element={<Products/>}/>
        <Route path="/accessories" element={<Accessories/>}/>
        <Route path="/shoes" element={<Shoes/>}/>
        <Route path="/clothing" element={<Clothing/>}/>
        <Route path="/electronics" element={<Electronics/>}/>
        <Route path="/deals" element={<Deals/>}/>
        <Route path="/checkout" element={<CheckOut/>}/>
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/products/:id" element={<ProductDetails/>}/>
      </Route>
    </Routes>
  );
}

export default App;





