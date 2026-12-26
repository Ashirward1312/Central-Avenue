import { Mail, Phone, MapPin } from "lucide-react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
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
      const hero = document.getElementById("home");

      if (hero) {
        hero.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "smooth",
        });
      }
    } else {
      navigate("/");

      setTimeout(() => {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "smooth",
        });
      }, 50);
    }
  };

  const handleFooterLink = (n) => (e) => {
    if (n.to === "/" && !n.hash) {
      handleFooterHome(e);
      return;
    }

    if (n.hash) {
      e.preventDefault();

      if (location.pathname === "/") {
        const el = document.getElementById(n.hash);

        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        navigate("/");

        setTimeout(() => {
          const el = document.getElementById(n.hash);

          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
          }
        }, 80);
      }

      return;
    }

    if (location.pathname === n.to) {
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

        {/* TOP ROW */}
        <div className="ft__top">

          {/* Logo and Description */}
          <div className="ft__brand">
            <Link
              to="/"
              onClick={handleFooterHome}
              className="ft__logo"
            >
              <img
                src={logoImg}
                alt="Central Avenue"
                style={{ height: "52px", width: "auto", objectFit: "contain", display: "block" }}
              />
            </Link>

            <p className="ft__tagline">
              A premium commercial destination in Kamal Vihar,
              Raipur — offering commercial spaces for cafés &amp;
              restaurants, gyms, salons, retail shops and corporate
              offices. Possession ready.
            </p>

            <div className="ft__socials">
              <a
                href="https://wa.me/918871090476?text=Hi%2C%20I%20want%20details%20for%20commercial%20spaces%20at%20Central%20Avenue."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="Chat on WhatsApp"
                className="ft__socialBtn"
              >
                <FaWhatsapp size={17} />
              </a>
              <a
                href="https://www.instagram.com/centralavenue.raipur?knvt=Y2c1ZnZza3o5c3o4"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Follow on Instagram"
                className="ft__socialBtn"
              >
                <FaInstagram size={17} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="ft__col">
            <div className="ft__colTitle">Quick Links</div>

            <nav className="ft__nav">
              {NAV.map((n) => (
                <Link
                  key={n.label}
                  to={n.to}
                  onClick={handleFooterLink(n)}
                  className="ft__navLink"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="ft__col">
            <div className="ft__colTitle">Contact Us</div>

            <div className="ft__contact">

              {/* Email */}
              <div className="ft__contactRow">
                <Mail
                  size={14}
                  strokeWidth={1.6}
                  className="ft__contactIco"
                  style={{
                    flexShrink: 0,
                    marginTop: "4px",
                  }}
                />

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <a
                    href="mailto:mventures011@gmail.com"
                    className="ft__contactLink"
                  >
                    mventures011@gmail.com
                  </a>

                  <a
                    href="mailto:Centralavenue637@gmail.com"
                    className="ft__contactLink"
                  >
                    Centralavenue637@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="ft__contactRow">
                <Phone
                  size={14}
                  strokeWidth={1.6}
                  className="ft__contactIco"
                  style={{
                    flexShrink: 0,
                    marginTop: "4px",
                  }}
                />

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <a
                    href="tel:+917777889762"
                    className="ft__contactLink"
                  >
                    +91 77778 89762
                  </a>

                  <a
                    href="tel:+918720001111"
                    className="ft__contactLink"
                  >
                    +91 87200 01111
                  </a>
                </div>
              </div>

              {/* Address */}
              <a
                href="https://maps.google.com/?q=Central+Avenue,+Kamal+Vihar,+Sector+7B,+CBD+Chowk,+Raipur,+Chhattisgarh+492001"
                target="_blank"
                rel="noreferrer"
                className="ft__contactRow ft__contactLink"
                style={{ textDecoration: "none" }}
              >
                <MapPin
                  size={14}
                  strokeWidth={1.6}
                  className="ft__contactIco"
                  style={{
                    flexShrink: 0,
                    marginTop: "2px",
                  }}
                />

                <span>
                  Central Avenue, Kamal Vihar, Sector 7B, CBD Chowk,
                  Raipur, Chhattisgarh 492001
                </span>
              </a>

            </div>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="ft__divider" />

        {/* BOTTOM ROW */}
        <div className="ft__bottom">

          {/* Copyright & RERA */}
          <span className="ft__copy">
            © {year} Central Avenue. All rights reserved.
          </span>

          {/* Developer Credit */}
          <span className="ft__copy ft__copy--right">
            Designed &amp; Developed With Care By{" "}

            <a
              href="https://spadvertising.in/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "inherit",
                textDecoration: "none",
                fontWeight: "600",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#C9A46D";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "inherit";
              }}
            >
              SP Advertising
            </a>
          </span>

        </div>

      </div>

      <style>{`
        .ft {
          background: #0B121B;
          position: relative;
          overflow: hidden;
        }

        /* Subtle grid overlay like hero */
        .ft::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 50px 50px;
          pointer-events: none;
          opacity: 0.5;
        }

        /* Gold top accent line */
        .ft::after {
          content: "";
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #C9A45C, #8F613B, transparent);
        }

        .ft__inner {
          position: relative;
          z-index: 2;
          max-width: 1180px;
          margin: 0 auto;
          padding: 60px 24px 28px;
        }

        /* TOP ROW */
        .ft__top {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1.6fr;
          gap: 48px;
          align-items: flex-start;
        }

        /* BRAND */
        .ft__brand { display: flex; flex-direction: column; gap: 18px; }

        .ft__logo {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }

        .ft__logoMark {
          display: flex;
          flex-direction: column;
          gap: 3px;
          padding: 6px;
          border: 1px solid rgba(201,164,92,0.35);
          border-radius: 6px;
        }
        .ft__bar {
          border-radius: 999px;
          background: linear-gradient(90deg, #B58D56, #8F613B);
        }
        .ft__bar--a { width: 22px; height: 2.5px; }
        .ft__bar--b { width: 16px; height: 2.5px; }
        .ft__bar--c { width: 10px; height: 2.5px; }

        .ft__logoText { display: flex; flex-direction: column; }
        .ft__logoName {
          font-family: 'Poppins', sans-serif;
          font-size: 22px;
          font-weight: 600;
          color: #fff;
          line-height: 1;
        }
        .ft__logoSub {
          font-family: 'Poppins', sans-serif;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 0.22em;
          color: #C9A45C;
          text-transform: uppercase;
        }

        .ft__tagline {
          font-family: 'Poppins', sans-serif;
          font-size: 13.5px;
          line-height: 1.7;
          color: rgba(255,255,255,0.52);
          max-width: 30ch;
          margin: 0;
        }

        .ft__socials {
          display: flex;
          gap: 10px;
        }
        .ft__socialBtn {
          width: 36px; height: 36px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.10);
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.65);
          display: flex; align-items: center; justify-content: center;
          text-decoration: none;
          transition: border-color .18s, background .18s, color .18s, transform .18s;
        }
        .ft__socialBtn:hover {
          border-color: rgba(201,164,92,0.50);
          background: rgba(201,164,92,0.12);
          color: #C9A45C;
          transform: translateY(-2px);
        }

        /* COLUMN */
        .ft__col { display: flex; flex-direction: column; gap: 14px; }

        .ft__colTitle {
          font-family: 'Poppins', sans-serif;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #C9A45C;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(201,164,92,0.20);
        }

        /* NAV */
        .ft__nav { display: flex; flex-direction: column; gap: 10px; }
        .ft__navLink {
          font-family: 'Poppins', sans-serif;
          font-size: 14px;
          color: rgba(255,255,255,0.60);
          text-decoration: none;
          transition: color .18s, padding-left .18s;
          display: inline-block;
        }
        .ft__navLink:hover {
          color: #C9A45C;
          padding-left: 4px;
        }

        /* CONTACT */
        .ft__contact { display: flex; flex-direction: column; gap: 12px; }
        .ft__contactRow {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          font-family: 'Poppins', sans-serif;
          font-size: 13.5px;
          color: rgba(255,255,255,0.60);
          line-height: 1.6;
        }
        .ft__contactLink {
          color: inherit;
          text-decoration: none;
          transition: color .18s;
        }
        .ft__contactLink:hover, a.ft__contactRow:hover { color: #C9A45C; }
        .ft__contactIco {
          color: #C9A45C;
          margin-top: 2px;
          flex-shrink: 0;
        }

        /* DIVIDER */
        .ft__divider {
          margin: 40px 0 20px;
          height: 1px;
          background: rgba(255,255,255,0.08);
        }

        /* RERA BADGE & STRIP */
        .ft__reraBadge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(201,164,92,0.12);
          border: 1px solid rgba(201,164,92,0.28);
          padding: 5px 10px;
          border-radius: 6px;
          font-family: 'Poppins', sans-serif;
          font-size: 11.5px;
          width: fit-content;
        }
        .ft__reraLabel {
          color: rgba(255,255,255,0.7);
          font-weight: 500;
        }
        .ft__reraVal {
          color: #F5D38A;
          font-weight: 700;
          letter-spacing: 0.04em;
        }

        /* BOTTOM */
        .ft__bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
        }
        .ft__copy {
          font-family: 'Poppins', sans-serif;
          font-size: 12px;
          color: rgba(255,255,255,0.38);
        }

        /* Responsive */
        @media (max-width: 860px) {
          .ft__top {
            grid-template-columns: 1fr 1fr;
            gap: 32px;
          }
          .ft__brand {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 540px) {
          .ft__top { grid-template-columns: 1fr; }
          .ft__bottom { flex-direction: column; align-items: flex-start; gap: 6px; }
        }
      `}</style>
    </footer>
  );
}
