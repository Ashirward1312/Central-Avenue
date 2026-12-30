import "./Highlights.css";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import imgFood from "../Images/foodcourt.webp";
import imgTarget from "../Images/office.webp";
import imgParking from "../Images/parking.webp";
import imgMost from "../Images/hero2.webp";
import imgLocation from "../Images/office.webp";
import {
  UtensilsCrossed,
  Dumbbell,
  Scissors,
  ShoppingBag,
  Building2,
  ParkingSquare,
  Flame,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Store,
  Layers,
  Maximize2,
} from "lucide-react";

/* ── Target Audience Cards ── */
const TARGETS = [
  {
    Icon: Dumbbell,
    title: "Gym & Fitness Studios",
    text: "High-footfall commercial complex ideal for premium fitness centres and wellness brands seeking active customer bases.",
  },
  {
    Icon: ShoppingBag,
    title: "Retail Shops & Boutiques",
    text: "Ground and upper-floor retail spaces with glass frontage and excellent street visibility — perfect for growing brands.",
  },
  {
    Icon: Scissors,
    title: "Salons & Beauty Clinics",
    text: "Dedicated units for premium salons, spas and beauty studios catering to the area's affluent residential catchment.",
  },
  {
    Icon: Building2,
    title: "Corporate Offices",
    text: "Contemporary office suites with modern interiors, ample natural light and a professional business environment.",
  },
];

/* ── Food & Dining Highlights ── */
const FOOD_FEATURES = [
  "Multi-cuisine cafe & restaurant",
  "Cafe & quick-service restaurant",
  "Dedicated outdoor dining areas",
  "High-footfall food court environment",
  "Ideal for national & regional F&B brands",
  "Ready-to-fit commercial kitchen provisions",
];

export default function Highlights() {
  return (
    <section id="highlights" className="hl">
      <div className="hl__inner">

        {/* ── SECTION BADGE ── */}
        <div className="hl__badge">
          <span className="hl__badgeLine" />
          <span className="hl__badgeText">WHY CENTRAL AVENUE</span>
          <span className="hl__badgeLine" />
        </div>

        {/* ═══════════════════════════════════════════
            BLOCK 1 — LOCATION ADVANTAGE (Text LEFT, Image RIGHT)
        ═══════════════════════════════════════════ */}
        <div className="hl__block hl__block--imageRight hl__block--dark">
          <Reveal direction="up">
            <div className="hl__content hl__content--light">
              <div className="hl__kicker hl__kicker--gold">
                <MapPin size={16} strokeWidth={1.5} className="hl__kickerIco" />
                <span>LOCATION ADVANTAGE</span>
              </div>
              <h2 className="hl__h2 hl__h2--light">
                Premium Connectivity at <span>CENTRAL AVENUE</span>
              </h2>
              <p className="hl__para hl__para--light">
                Located on the Main Road at Kamal Vihar Entrance, Deopuri, Raipur. Central Avenue offers unparalleled access and visibility for your business, surrounded by premium commercial and residential hubs.
              </p>
              <ul className="hl__list">
                {[
                  "Kamal Vihar",
                  "Deopuri",
                  "Main Road connectivity",
                  "Shubham K Mart",
                  "CBD/Commercial zones",
                  "Residential catchment",
                  "Easy access to major roads",
                ].map((loc) => (
                  <li key={loc} className="hl__listItem">
                    <CheckCircle2 size={15} strokeWidth={1.8} className="hl__listIco" />
                    <span>{loc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal direction="right" delay={100}>
            <div className="hl__imgWrap">
              <img
                src={imgLocation}
                alt="Location Advantage - Central Avenue"
                className="hl__img"
                loading="lazy"
              />
              <div className="hl__imgOverlay hl__imgOverlay--dark" />
              <div className="hl__imgChip hl__imgChip--gold">
                <MapPin size={14} strokeWidth={1.5} />
                <span>Prime Location</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ═══════════════════════════════════════════
            BLOCK 2 — FOOD COURT & DINING (Image LEFT, Text RIGHT)
        ═══════════════════════════════════════════ */}
        <div className="hl__block hl__block--imageLeft">
          <Reveal direction="left">
            <div className="hl__imgWrap">
              <img
                src={imgFood}
                alt="Cafés & Restaurants and dining at Central Avenue"
                className="hl__img"
                loading="lazy"
              />
              <div className="hl__imgOverlay" />
              <div className="hl__imgChip">
                <UtensilsCrossed size={14} strokeWidth={1.5} />
                <span>Food &amp; Dining Hub</span>
              </div>
            </div>
          </Reveal>
          <Reveal direction="up" delay={100}>
            <div className="hl__content">
              <div className="hl__kicker">
                <UtensilsCrossed size={16} strokeWidth={1.5} className="hl__kickerIco" />
                <span>F&amp;B &amp; DINING</span>
              </div>
              <h2 className="hl__h2">
                A Thriving <span>Food Court</span> &amp; Dining Destination
              </h2>
              <p className="hl__para">
                Central Avenue offers commercial spaces for a curated selection of Cafés &amp; Restaurants — making it one of Kamal Vihar's most sought-after dining addresses. Whether you are a QSR brand, a casual dining chain or a specialty cafe, this is where your business finds the right audience.
              </p>
              <ul className="hl__list">
                {FOOD_FEATURES.map((f) => (
                  <li key={f} className="hl__listItem">
                    <CheckCircle2 size={15} strokeWidth={1.8} className="hl__listIco" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="hl__cta">
                Book Your F&amp;B Space <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* ═══════════════════════════════════════════
            STATS STRIP — BETWEEN HIGHLIGHTS BLOCKS
        ═══════════════════════════════════════════ */}
        <div className="hl__statsBand">
          <div className="hl__statsGrid">
            {[
              { Icon: Store, num: "159", label: "Units in total" },
              { Icon: Building2, num: "4", label: "Blocks, A to D" },
              { Icon: Layers, num: "5", label: "Levels in every block" },
              { Icon: Maximize2, num: "7,470", label: "Sq. m. built-up area" },
            ].map(({ Icon, num, label }) => (
              <div key={label} className="hl__statsItem">
                <div className="hl__statsIconWrap">
                  <Icon size={20} strokeWidth={1.6} className="hl__statsIcon" aria-hidden="true" />
                </div>
                <div className="hl__statsNum">{num}</div>
                <div className="hl__statsLabel">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ═══════════════════════════════════════════
            BLOCK 3 — MOST HAPPENING PLACE (Text LEFT, Image RIGHT)
        ═══════════════════════════════════════════ */}
        <div className="hl__block hl__block--imageRight hl__block--dark">
          <Reveal direction="up">
            <div className="hl__content hl__content--light">
              <div className="hl__kicker hl__kicker--gold">
                <Flame size={16} strokeWidth={1.5} className="hl__kickerIco" />
                <span>KAMAL VIHAR'S #1 DESTINATION</span>
              </div>
              <h2 className="hl__h2 hl__h2--light">
                The Most <span>Happening Place</span> in Kamal Vihar
              </h2>
              <p className="hl__para hl__para--light">
                Central Avenue is Kamal Vihar's most vibrant commercial landmark — buzzing with activity from morning until late evening. With a diverse tenant mix, organised events and a high-footfall environment, it is the address every business aspires to be part of.
              </p>
              <div className="hl__locationBadge">
                <MapPin size={14} strokeWidth={1.5} />
                <span>Kamal Vihar, Raipur, Chhattisgarh</span>
              </div>
            </div>
          </Reveal>
          <Reveal direction="right" delay={100}>
            <div className="hl__imgWrap">
              <img
                src={imgMost}
                alt="Vibrant footfall at Central Avenue Kamal Vihar"
                className="hl__img"
                loading="lazy"
              />
              <div className="hl__imgOverlay hl__imgOverlay--dark" />
              <div className="hl__imgChip hl__imgChip--gold">
                <Flame size={14} strokeWidth={1.5} />
                <span>Live &amp; Thriving</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ═══════════════════════════════════════════
            BLOCK 4 — AMPLE PARKING (Image LEFT, Text RIGHT)
        ═══════════════════════════════════════════ */}
        <div className="hl__block hl__block--imageLeft">
          <Reveal direction="left">
            <div className="hl__imgWrap">
              <img
                src={imgParking}
                alt="Ample parking at Central Avenue"
                className="hl__img"
                loading="lazy"
              />
              <div className="hl__imgOverlay" />
              <div className="hl__imgChip">
                <ParkingSquare size={14} strokeWidth={1.5} />
                <span>Ample Parking</span>
              </div>
            </div>
          </Reveal>
          <Reveal direction="up" delay={100}>
            <div className="hl__content">
              <div className="hl__kicker">
                <ParkingSquare size={16} strokeWidth={1.5} className="hl__kickerIco" />
                <span>PARKING &amp; ACCESSIBILITY</span>
              </div>
              <h2 className="hl__h2">
                Stress-Free Parking <span>for Every Visitor</span>
              </h2>
              <p className="hl__para">
                Central Avenue offers a sprawling, well-organised parking facility — one of the largest in Kamal Vihar. Wide drive aisles, clearly marked bays, dedicated two-wheeler zones and smooth entry / exit circulation ensure a seamless experience for customers, clients and business owners alike.
              </p>
              <div className="hl__parkingGrid">
                {[
                  { label: "Four-Wheeler Parking", sub: "Dedicated bays with marked zones" },
                  { label: "Two-Wheeler Zone", sub: "Separate, secure motorcycle parking" },
                  { label: "Easy Circulation", sub: "Wide drive lanes for smooth movement" },
                  { label: "24 × 7 Availability", sub: "Open access during all business hours" },
                ].map((p) => (
                  <div key={p.label} className="hl__parkCard">
                    <div className="hl__parkCardTitle">{p.label}</div>
                    <div className="hl__parkCardSub">{p.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* ═══════════════════════════════════════════
            TARGET AUDIENCE (Text + Image, followed by 4 Cards)
        ═══════════════════════════════════════════ */}
        <div className="hl__targetSection">
          <div className="hl__targetTop">
            <Reveal direction="up">
              <div className="hl__targetLeft">
                <div className="hl__kicker">
                  <Flame size={16} strokeWidth={1.5} className="hl__kickerIco" />
                  <span>IDEAL FOR</span>
                </div>
                <h2 className="hl__h2 hl__h2--dark">
                  Who Should <span>Be Here?</span>
                </h2>
                <p className="hl__para">
                  Central Avenue is thoughtfully designed to support a wide spectrum of businesses. From fitness centres and lifestyle brands to corporate offices and dining establishments — every enterprise finds its perfect home here.
                </p>
              </div>
            </Reveal>
            <Reveal direction="right" delay={100}>
              <div className="hl__targetImgWrap">
                <img
                  src={imgTarget}
                  alt="Diverse businesses at Central Avenue — gym, salon, shops, offices"
                  className="hl__targetImg"
                  loading="lazy"
                />
                <div className="hl__targetImgOverlay" />
              </div>
            </Reveal>
          </div>

          <div className="hl__targetGrid">
            {TARGETS.map(({ Icon, title, text }) => (
              <div key={title} className="hl__targetCard">
                <div className="hl__targetIcoWrap">
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <div className="hl__targetBody">
                  <div className="hl__targetTitle">{title}</div>
                  <div className="hl__targetText">{text}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="hl__targetCta">
            <Link to="/contact" className="hl__ctaGold">
              Enquire About Your Space <ArrowUpRight size={15} />
            </Link>
            <Link to="/amenities" className="hl__ctaOutline">
              View All Amenities
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
