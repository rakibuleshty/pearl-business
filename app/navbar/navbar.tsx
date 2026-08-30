import "./navbar.css"

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="logo-header">
        <img src="/logo2.png" alt="Pearl Business" className="logo" />
      </div>
      <div className="menu-header">
        <a href="/" className="menu">Home</a>
        <a href="/" className="menu">Pages</a>
        <a href="/" className="menu">Events</a>
        <a href="/" className="menu">Services</a>
        <a href="/" className="menu">News</a>
        <a href="/" className="menu">Cases</a>
        <a href="/" className="menu">Elements</a>
        <a href="/" className="cart-header">
          <img src="/shopping-cart.png" alt="Shopping Cart" className="cart" />
          <span className="span">0</span>
        </a>
      </div>
    </div>
  );
}