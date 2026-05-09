import { useState } from "react";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  return (
    <nav className="navbar">
      <div className="container nav-container">

        <div className="logo-area">
          <img />
          <h2>SAANVITHA</h2>
        </div>

        <ul className={mobileMenu ? "nav-links active" : "nav-links"}>
          <li><a href="/">Home</a></li>

          <li
            className="dropdown"
            onMouseEnter={() => setDropdown(true)}
            onMouseLeave={() => setDropdown(false)}
          >
            <span>
              Services <FaChevronDown />
            </span>

            {dropdown && (
              <div className="dropdown-menu">
                <a href="/">Web Development</a>
                <a href="/">UI/UX Design</a>
                <a href="/">React Development</a>
              </div>
            )}
          </li>

          <li><a href="/">About</a></li>
          <li><a href="/">Contact</a></li>
        </ul>

        <div
          className="mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;