
import "./Hero.css";
import img1 from "../Images/hero7.webp";

import {
  ArrowUpRight,
  Building2,
  KeyRound,
  MessageCircle,
  ShoppingBag,
  Utensils,
} from "lucide-react";

import { Link } from "react-router-dom";

const STATS = [
  { Icon: ShoppingBag, label: "Retail & Shops", sub: "Premium Retail" },
  { Icon: Building2, label: "Office Spaces", sub: "Modern Workspaces" },
  { Icon: Utensils, label: "Food & Dining", sub: "Cafés & Restaurants" },
  { Icon: KeyRound, label: "Ready to Move", sub: "Commercial Spaces" },
];

export default function Hero() {
  return (
    <>
      <section id="home" className="hero" aria-labelledby="hero-title">

        <img
          src={img1}
          alt="Central Avenue Premium Commercial Destination, Kamal Vihar, Raipur"
          className="hero__bg"
          fetchPriority="high"
          decoding="async"
        />

        <div className="hero__overlay" aria-hidden="true" />
        <div className="hero__vignette" aria-hidden="true" />

        <div className="hero__content">
          <div className="hero__text">

            <div className="hero__kicker">
              <span className="hero__kicker-line" />
              <span className="hero__kicker-text">
                Premium Commercial Spaces
              </span>
              <span className="hero__kicker-line" />
            </div>

            <h1 id="hero-title" className="hero__h1">
              <span>Central </span>{"  "}
              <span className="hero__h1-gold"> Avenue</span>
            </h1>

            <div className="hero__heading-accent">
              <span />
            </div>

            <p className="hero__tagline">
              Where Business Meets Opportunity.
            </p>

            {/* <p className="hero__subtitle">
              Discover premium commercial spaces designed to bring businesses,
              opportunities and people together.
            </p> */}

            <div className="hero__actions">

              <Link to="/about" className="hero__btn hero__btn--primary">
                <span>Explore Project</span>
                <ArrowUpRight size={18} strokeWidth={2} />
              </Link>

              <Link to="/contact" className="hero__btn hero__btn--secondary">
                <MessageCircle size={18} strokeWidth={1.8} />
                <span>Enquire Now</span>
              </Link>

            </div>

            <div className="hero__location">
              <span className="hero__location-dot" />
              <span>Kamal Vihar, Raipur, Chhattisgarh</span>
            </div>

          </div>
        </div>

        <div className="hero__bottom-line" />
      </section>

      <section className="hero__stats" aria-label="Central Avenue commercial spaces">
        <div className="hero__stats-inner">
          <div className="hero__stats-grid">

            {STATS.map(({ Icon, label, sub }) => (
              <div key={label} className="hero__stat">

                <div className="hero__stat-icon-wrap">
                  <Icon
                    size={23}
                    strokeWidth={1.7}
                    className="hero__stat-icon"
                  />
                </div>

                <div className="hero__stat-content">
                  <p className="hero__stat-label">{label}</p>
                  <p className="hero__stat-sub">{sub}</p>
                </div>

              </div>
            ))}

          </div>
        </div>
      </section>
    </>
  );
}
