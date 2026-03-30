const Footer = () => {
  return (
    <footer className="footer footer-center bg-base-300 text-base-content p-4">
      <aside>
        <p>
          Copyright © {new Date().getFullYear()} - All right reserved by
          <span className="text-blue-700 font-bold text-sm ms-1">
            HISHAM_KHALIL
          </span>
        </p>
      </aside>
    </footer>
  );
};

export default Footer;
