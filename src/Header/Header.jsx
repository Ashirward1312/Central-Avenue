
import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown, Building2, Download } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import brochurePdf from "../Images/Central Avenue Mobile Brochure.pdf";
import logoImg from "../Images/Logo01.png";

const BLOCKS = [
  { id: "a", label: "Block A", to: "/block/a" },
  { id: "b", label: "Block B", to: "/block/b" },
  { id: "c", label: "Block C", to: "/block/c" },
  { id: "d", label: "Block D", to: "/block/d" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileBlocksOpen, setMobileBlocksOpen] = useState(false);

  const dropdownRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleBlockSelect = (to) => {
    setDropdownOpen(false);
    setMenuOpen(false);
    navigate(to);
  };

  const handleLinkClick = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const handleHomeClick = (e) => {
    setMenuOpen(false);
    setDropdownOpen(false);

    if (currentPath === "/") {
      e?.preventDefault();

      const hero = document.getElementById("home");

      if (hero) {
        hero.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      }
    } else {
      navigate("/");

      setTimeout(() => {
        const hero = document.getElementById("home");

        if (hero) {
          hero.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
        }
      }, 50);
    }
  };

  const handleNavClick = (path) => (e) => {
    setMenuOpen(false);
    setDropdownOpen(false);

    if (currentPath === path) {
      e?.preventDefault();
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  };

  const isBlockActive = currentPath.startsWith("/block/");
  const isHomePage = currentPath === "/";
  const isHeaderSolid = scrolled || !isHomePage;

  return (
    <header className={`ca-header${isHeaderSolid ? " scrolled" : ""}`}>
      <div className="ca-header__inner">

        {/* LOGO + CENTRAL AVENUE TEXT */}
        <Link
          to="/"
          className="ca-logo"
          onClick={handleHomeClick}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "3px",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <img
            src={logoImg}
            alt="Central Avenue Logo"
            style={{
              height: "42px",
              width: "auto",
              objectFit: "contain",
              display: "block",
            }}
          />

          <span
            style={{
              fontSize: "10px",
              fontWeight: 800,
              letterSpacing: "2px",
              lineHeight: 1.2,
              textTransform: "uppercase",
              color: "inherit",
              whiteSpace: "nowrap",
            }}
          >
            CENTRAL AVENUE
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="ca-nav">
          <Link
            to="/"
            className={`ca-nav__link${currentPath === "/" ? " active" : ""}`}
            onClick={handleHomeClick}
          >
            Home
          </Link>

          {/* BLOCK DROPDOWN */}
          <div className="ca-nav__dropdown-wrap" ref={dropdownRef}>
            <button
              className={`ca-nav__dropdown-btn${isBlockActive ? " active" : ""}`}
              onClick={() => setDropdownOpen((o) => !o)}
              onMouseEnter={() => setDropdownOpen(true)}
            >
              <Building2 size={13} style={{ marginRight: 4 }} />
              <span>Blocks</span>
              <ChevronDown
                size={13}
                className={`ca-dropdown-arrow ${dropdownOpen ? "open" : ""}`}
              />
            </button>

            {dropdownOpen && (
              <div
                className="ca-dropdown-menu"
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <div className="ca-dropdown-header">
                  <span>Select Building Block</span>
                </div>

                {BLOCKS.map((b) => (
                  <Link
                    key={b.id}
                    to={b.to}
                    className={`ca-dropdown-item ${
                      currentPath === b.to ? "active" : ""
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleBlockSelect(b.to);
                    }}
                  >
                    <div className="ca-dropdown-item__mark">
                      {b.id.toUpperCase()}
                    </div>

                    <div className="ca-dropdown-item__info">
                      <div className="ca-dropdown-item__title">
                        {b.label}
                      </div>
                      <div className="ca-dropdown-item__sub">
                        {b.units}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/amenities"
            className={`ca-nav__link${
              currentPath === "/amenities" ? " active" : ""
            }`}
            onClick={handleNavClick("/amenities")}
          >
            Amenities
          </Link>

          <Link
            to="/about"
            className={`ca-nav__link${
              currentPath === "/about" ? " active" : ""
            }`}
            onClick={handleNavClick("/about")}
          >
            About
          </Link>

          <Link
            to="/contact"
            className={`ca-nav__link${
              currentPath === "/contact" ? " active" : ""
            }`}
            onClick={handleNavClick("/contact")}
          >
            Contact
          </Link>
        </nav>

        {/* CTA + BROCHURE + HAMBURGER */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <a
            href={brochurePdf}
            download="Central-Avenue-Brochure.pdf"
            className="ca-btn-brochure desktop-only"
          >
            <Download size={13} />
            <span>Brochure</span>
          </a>

          <Link
            to="/contact"
            className="ca-btn-primary desktop-only"
            onClick={handleNavClick("/contact")}
          >
            Enquire Now
          </Link>

          <button
            type="button"
            className="ca-hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="ca-mobile-menu">
          <Link
            to="/"
            className={`ca-mobile-menu__link${
              currentPath === "/" ? " active" : ""
            }`}
            onClick={handleHomeClick}
          >
            Home
          </Link>

          {/* MOBILE BLOCKS */}
          <div className="ca-mobile-blocks">
            <button
              className={`ca-mobile-blocks__toggle ${
                mobileBlocksOpen || isBlockActive ? "active" : ""
              }`}
              onClick={() => setMobileBlocksOpen((o) => !o)}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Building2 size={16} />
                <span>Blocks (Block A - D)</span>
              </div>

              <ChevronDown
                size={16}
                className={`ca-dropdown-arrow ${
                  mobileBlocksOpen ? "open" : ""
                }`}
              />
            </button>

            {(mobileBlocksOpen || isBlockActive) && (
              <div className="ca-mobile-blocks__list">
                {BLOCKS.map((b) => (
                  <Link
                    key={b.id}
                    to={b.to}
                    className={`ca-mobile-blocks__item ${
                      currentPath === b.to ? "active" : ""
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleBlockSelect(b.to);
                    }}
                  >
                    <span className="ca-mobile-blocks__tag">
                      {b.id.toUpperCase()}
                    </span>

                    <div>
                      <div className="ca-mobile-blocks__title">
                        {b.label}
                      </div>
                      <div className="ca-mobile-blocks__sub">
                        {b.units}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/amenities"
            className={`ca-mobile-menu__link${
              currentPath === "/amenities" ? " active" : ""
            }`}
            onClick={handleNavClick("/amenities")}
          >
            Amenities
          </Link>

          <Link
            to="/about"
            className={`ca-mobile-menu__link${
              currentPath === "/about" ? " active" : ""
            }`}
            onClick={handleNavClick("/about")}
          >
            About
          </Link>

          <Link
            to="/contact"
            className={`ca-mobile-menu__link${
              currentPath === "/contact" ? " active" : ""
            }`}
            onClick={handleNavClick("/contact")}
          >
            Contact
          </Link>

          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginTop: "1.25rem",
            }}
          >
            <Link
              to="/contact"
              className="ca-btn-primary ca-mobile-menu__cta"
              style={{ marginTop: 0 }}
              onClick={handleLinkClick}
            >
              Enquire Now
            </Link>

            <a
              href={brochurePdf}
              download="Central-Avenue-Brochure.pdf"
              className="ca-btn-brochure"
              onClick={handleLinkClick}
            >
              <Download size={13} />
              <span>Download Brochure</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
