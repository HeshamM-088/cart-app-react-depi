const Header = () => {
  return (
    <div className="navbar bg-secondary text-secondary-content py-2 flex w-full justify-between px-[4em] ">
      <div className="">
        <h1 className="font-extrabold text-2xl">Cart</h1>
      </div>
      <div className="">
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <div className="indicator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span className="badge badge-md indicator-item">0000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
