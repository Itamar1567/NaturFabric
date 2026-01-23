import { Link } from "react-router-dom";
import "./navigation-bar.css";
import { useState } from "react";

function NavigationBar() {
  const [isShowHamBar, setIsShowHamBar] = useState(false);

  function toggleShowHamBar() {
    setIsShowHamBar((prev) => !prev);
  }

  function closeHamBar() {
    setIsShowHamBar(false);
  }

  return (
    <header className="main">
      <div className="container">
        <nav className="bar" aria-label="Main navigation">
          <h1 className="logo">NaturFabric</h1>

          <ul className="nav-bar-btns">
            <li><Link to="/" className="basic-link">Home</Link></li>
            <li><Link to="/about" className="basic-link">About</Link></li>
            <li><Link to="/shop" className="basic-link">Shop</Link></li>
          </ul>

          <ul className="nav-other-btns">
            <li><Link to="/cart" className="basic-link">Cart</Link></li>
            <li><Link to="/pro" className="basic-link">Pro</Link></li>

            <li className="nav-hambur-bar">
              <button
                type="button"
                onClick={toggleShowHamBar}
                aria-expanded={isShowHamBar}
                aria-controls="mobile-nav"
              >
                bar
              </button>

              <ul
                id="mobile-nav"
                className={`nav-hambur-list ${isShowHamBar ? "open" : ""}`}
              >
                <li><Link to="/" className="basic-link" onClick={closeHamBar}>Home</Link></li>
                <li><Link to="/about" className="basic-link" onClick={closeHamBar}>About</Link></li>
                <li><Link to="/shop" className="basic-link" onClick={closeHamBar}>Shop</Link></li>
              </ul>
            </li>
          </ul>
        </nav>
      </div>

      <hr className="line-break" />
    </header>
  );
}

export default NavigationBar;