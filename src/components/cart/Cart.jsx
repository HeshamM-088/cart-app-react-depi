import Buttons from "./components/Buttons";
import CartItem from "./components/CartItem";

const Cart = ({ products, increment }) => {
  return (
    <div className="flex flex-col justify-center items-center gap-4 py-4">
      <h1 className="text-4xl font-bold text-blue-500">Cart</h1>

      <Buttons />

      {products.map((product) => (
        <CartItem key={product.id} product={product} increment={increment} />
      ))}

      <h1 className="text-4xl font-bold text-blue-500">Total Amount : 000$</h1>
    </div>
  );
};

export default Cart;
