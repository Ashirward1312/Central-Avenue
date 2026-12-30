import { Mail, MapPin } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logoImg from "../Images/Logo01.png";

const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Amenities", to: "/amenities" },
  { label: "Contact", to: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleFooterHome = (e) => {
    e.preventDefault();

    if (location.pathname === "/") {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    } else {
      navigate("/");
      setTimeout(() => {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "smooth",
        });
      }, 100);
    }
  };

  const handleFooterLink = (item) => (e) => {
    if (item.to === "/") {
      handleFooterHome(e);
      return;
    }

    if (location.pathname === item.to) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="ft">
      <div className="ft__inner">

        {/* TOP FOOTER */}
        <div className="ft__top">

          {/* BRAND */}
          <div className="ft__brand">
            <Link
              to="/"
              onClick={handleFooterHome}
              className="ft__logo"
              aria-label="Central Avenue Home"
            >
              <img
                src={logoImg}
                alt="Central Avenue"
              />
            </Link>

            <p className="ft__tagline">
              A premium commercial destination in Kamal Vihar,
              Raipur — offering commercial spaces for cafés &
              restaurants, gyms, salons, retail shops and corporate
              offices. Possession ready.
            </p>

            <a
              href="https://www.instagram.com/centralavenue.raipur?knvt=Y2c1ZnZza3o5c3o4"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Central Avenue Instagram"
              className="ft__socialBtn"
            >
              <FaInstagram size={19} />
              <span>Follow us on Instagram</span>
            </a>
          </div>

          {/* QUICK LINKS */}
          <div className="ft__col">
            <h3 className="ft__colTitle">Quick Links</h3>

            <nav className="ft__nav" aria-label="Footer navigation">
              {NAV.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={handleFooterLink(item)}
                  className="ft__navLink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* CONTACT */}
          <div className="ft__col">
            <h3 className="ft__colTitle">Contact Us</h3>

            <div className="ft__contact">

              {/* EMAIL */}
              <a
                href="mailto:Centralavenue637@gmail.com"
                className="ft__contactItem"
              >
                <span className="ft__contactIcon">
                  <Mail size={18} strokeWidth={1.6} />
                </span>

                <span className="ft__contactContent">
                  <span className="ft__contactLabel">Email Us</span>
                  <span className="ft__contactValue">
                    Centralavenue637@gmail.com
                  </span>
                </span>
              </a>

              {/* ADDRESS */}
              <a
                href="https://maps.google.com/?q=Central+Avenue,+Kamal+Vihar,+Sector+7B,+CBD+Chowk,+Raipur,+Chhattisgarh+492001"
                target="_blank"
                rel="noopener noreferrer"
                className="ft__contactItem ft__address"
              >
                <span className="ft__contactIcon">
                  <MapPin size={18} strokeWidth={1.6} />
                </span>

                <span className="ft__contactContent">
                  <span className="ft__contactLabel">Visit Us</span>
                  <span className="ft__contactValue">
                    Central Avenue, Kamal Vihar, Sector 7B,
                    CBD Chowk, Raipur, Chhattisgarh 492001
                  </span>
                </span>
              </a>

            </div>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="ft__divider" />

        {/* BOTTOM FOOTER */}
        <div className="ft__bottom">
          <span className="ft__copy">
            © {year} Central Avenue. All rights reserved.
          </span>

          <span className="ft__copy ft__copy--right">
            Designed &amp; Developed With Care By{" "}
            <a
              href="https://spadvertising.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              SP Advertising
            </a>
          </span>
        </div>

      </div>

      <style>{`

        /* =====================================
           CENTRAL AVENUE — PREMIUM FOOTER
        ===================================== */

        .ft {
          --ft-orange: #D96B27;
          --ft-bg: #292521;
          --ft-text: #FFFFFF;

          position: relative;
          background: var(--ft-bg);
          color: var(--ft-text);
          overflow: hidden;
          font-family: "Product Sans", sans-serif;
          font-weight: 400;
        }

        .ft * {
          box-sizing: border-box;
        }

        /* TOP ACCENT */
        .ft::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(
            90deg,
            transparent,
            #D96B27,
            #F0A36E,
            #D96B27,
            transparent
          );
        }

        /* CONTAINER */
        .ft__inner {
          position: relative;
          z-index: 1;
          max-width: 1240px;
          margin: 0 auto;
          padding: 66px 32px 28px;
        }

        /* TOP GRID */
        .ft__top {
          display: grid;
          grid-template-columns: 1.35fr 0.75fr 1.25fr;
          gap: 65px;
          align-items: start;
        }

        /* BRAND */
        .ft__brand {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 22px;
        }

        .ft__logo {
          display: inline-flex;
          align-items: center;
          text-decoration: none;
        }

        .ft__logo img {
          display: block;
          width: auto;
          height: 58px;
          max-width: 100%;
          object-fit: contain;
        }

        .ft__tagline {
          max-width: 350px;
          margin: 0;
          color: rgba(255,255,255,0.68);
          font-family: "Product Sans", sans-serif;
          font-size: 14px;
          line-height: 1.85;
          font-weight: 400;
        }

        /* INSTAGRAM */
        .ft__socialBtn {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          padding: 10px 15px;
          border: 1px solid rgba(217,107,39,0.42);
          border-radius: 6px;
          background: rgba(217,107,39,0.09);
          color: #E99A68;
          font-family: "Product Sans", sans-serif;
          font-size: 13px;
          text-decoration: none;
        }

        /* COLUMNS */
        .ft__col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 22px;
        }

        .ft__colTitle {
          position: relative;
          margin: 0;
          padding-bottom: 13px;
          width: 100%;
          color: #F0A36E;
          font-family: "Product Sans", sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.04em;
          border-bottom: 1px solid rgba(255,255,255,0.12);
        }

        /* NAVIGATION */
        .ft__nav {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .ft__navLink {
          color: rgba(255,255,255,0.72);
          font-family: "Product Sans", sans-serif;
          font-size: 14px;
          font-weight: 400;
          text-decoration: none;
        }

        /* CONTACT */
        .ft__contact {
          display: flex;
          flex-direction: column;
          gap: 24px;
          width: 100%;
        }

        .ft__contactItem {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          width: 100%;
          color: inherit;
          text-decoration: none;
        }

        .ft__contactIcon {
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 7px;
          background: rgba(217,107,39,0.13);
          border: 1px solid rgba(217,107,39,0.28);
          color: #E99A68;
        }

        .ft__contactContent {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 0;
        }

        .ft__contactLabel {
          color: #E99A68;
          font-family: "Product Sans", sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .ft__contactValue {
          color: rgba(255,255,255,0.75);
          font-family: "Product Sans", sans-serif;
          font-size: 14px;
          line-height: 1.7;
          overflow-wrap: anywhere;
        }

        /* DIVIDER */
        .ft__divider {
          width: 100%;
          height: 1px;
          margin: 48px 0 23px;
          background: rgba(255,255,255,0.13);
        }

        /* BOTTOM */
        .ft__bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .ft__copy {
          color: rgba(255,255,255,0.48);
          font-family: "Product Sans", sans-serif;
          font-size: 12.5px;
          line-height: 1.6;
        }

        .ft__copy a {
          color: #E99A68;
          font-family: "Product Sans", sans-serif;
          font-weight: 600;
          text-decoration: none;
        }

        /* ACCESSIBILITY */
        .ft a:focus-visible {
          outline: 2px solid #E99A68;
          outline-offset: 4px;
        }

        /* TABLET */
        @media (max-width: 900px) {
          .ft__inner {
            padding: 55px 26px 25px;
          }

          .ft__top {
            grid-template-columns: 1fr 1fr;
            gap: 42px;
          }

          .ft__brand {
            grid-column: 1 / -1;
          }

          .ft__tagline {
            max-width: 460px;
          }
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .ft__inner {
            padding: 45px 21px 23px;
          }

          .ft__top {
            grid-template-columns: 1fr;
            gap: 38px;
          }

          .ft__brand {
            grid-column: auto;
            gap: 18px;
          }

          .ft__logo img {
            height: 51px;
          }

          .ft__tagline {
            font-size: 13.5px;
            max-width: 100%;
          }

          .ft__col {
            gap: 18px;
          }

          .ft__contact {
            gap: 20px;
          }

          .ft__divider {
            margin: 35px 0 20px;
          }

          .ft__bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 9px;
          }

          .ft__copy {
            font-size: 12px;
          }
        }

      `}</style>
    </footer>
  );
}