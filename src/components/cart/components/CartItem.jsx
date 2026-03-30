const CartItem = ({ product: { id, name, price, count }, increment }) => {
  return (
    <div className="flex justify-center items-center gap-12 bg-slate-200 text-stone-600 font-bold px-3 py-4  rounded-lg">
      <span>{name}</span>
      <span>||</span>
      <span>Count : {count}</span>
      <span>||</span>
      <span>Price : {price}$</span>

      <button
        className="btn btn-xs btn-secondary font-bold"
        onClick={() => increment(id)}
      >
        +
      </button>
      <button className="btn btn-xs btn-primary font-bold">-</button>

      <button className="btn btn-circle btn-xs bg-red-600 text-white border-none btn-outline">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      <span>Total : {count * price}$</span>
    </div>
  );
};

export default CartItem;
