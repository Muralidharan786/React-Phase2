import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Products from "./Products";
function Home() {
  return (
    <div>
      <h1>Home Page</h1>

      <Link to="/products?search=phone">
        Search Phone
      </Link>
    </div>
  );
}
function Params() {
  return (
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    
  );
}
export default Params;