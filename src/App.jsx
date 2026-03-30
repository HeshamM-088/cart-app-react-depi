import { useState } from "react";
import Cart from "./components/cart/Cart";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";

const App = () => {
  const [products, setProducts] = useState([
    { id: 0, name: "pepsi", price: 10, count: 1 },
    { id: 1, name: "kranchy", price: 20, count: 1 },
    { id: 2, name: "kola", price: 30, count: 1 },
    { id: 3, name: "chepsy", price: 40, count: 1 },
  ]);

  const increment = (id) => {
    let newProducts = products;

    newProducts = newProducts.map((product) => {
      if (product.id == id) {
        product.count += 1;
      }

      return product;
    });

    setProducts(newProducts);
  };

  return (
    <div className="bg-white">
      <Header />

      <div className="h-[calc(100vh-118px)]">
        <Cart products={products} increment={increment} />
      </div>

      <Footer />
    </div>
  );
};

export default App;
