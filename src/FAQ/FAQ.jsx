import { useState } from "react";
import { ChevronDown, HelpCircle, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const FAQS = [
  {
    q: "What is the current possession status of Central Avenue?",
    a: "Central Avenue is possession-ready! Commercial spaces are ready to move, allowing retail brands, cafés, restaurants, salons, gyms, and corporate offices to begin interior fit-outs and operations right away.",
  },
  {
    q: "What parking facilities are available for visitors and business owners?",
    a: "Central Avenue features one of the largest, well-organised parking facilities in Kamal Vihar — with dedicated four-wheeler bays, separate two-wheeler zones, wide drive lanes for smooth circulation, and 24×7 access during all business hours.",
  },
  {
    q: "Which types of commercial spaces and blocks are currently available?",
    a: "We offer flexible commercial units across Blocks A, B, C, and D — tailored for retail shops & showrooms, cafés & restaurants (with commercial kitchen and outdoor dining provisions), corporate office suites, gyms/fitness studios, and premium salons or clinics.",
  },
  {
    q: "Where exactly is Central Avenue located?",
    a: "Central Avenue is situated at Kamal Vihar, Sector 7B, CBD Chowk, Raipur, Chhattisgarh 492001 — right on the main road near Kamal Vihar Entrance and Deopuri, surrounded by a high-density residential catchment and major commercial zones.",
  },
  {
    q: "Are there dedicated provisions for Cafés, QSRs, and Restaurants?",
    a: "Yes. Our F&B and dining zone is designed for multi-cuisine restaurants, specialty cafés, and QSR brands — featuring ready-to-fit commercial kitchen provisions, high-footfall food court surroundings, and dedicated outdoor dining areas.",
  },
  {
    q: "How can I check unit availability, pricing, or book a site visit?",
    a: "You can reach out directly through our Contact page, send us a quick WhatsApp enquiry, or call +91 77778 89762 / +91 87200 01111 (Mon–Sat, 9:30 AM–6:30 PM) to schedule a guided site visit and get current unit availability.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="faq" className="faq">
      <div className="faq__inner">
        <div className="faq__header">
          <div className="faq__kicker">
            <span className="faq__kickerLine" />
            <span className="faq__kickerText">FREQUENTLY ASKED QUESTIONS</span>
            <span className="faq__kickerLine" />
          </div>

          <h2 className="faq__h2">
            Everything You Need to <span>Know</span>
          </h2>

          <p className="faq__sub">
            Quick answers about possession, parking, unit availability, and
            business opportunities at Central Avenue, Kamal Vihar.
          </p>
        </div>

        <div className="faq__list">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`faq__item${isOpen ? " faq__item--open" : ""}`}
              >
                <button
                  type="button"
                  className="faq__question"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                >
                  <span className="faq__qLeft">
                    <span className="faq__qIcon">
                      <HelpCircle size={17} strokeWidth={1.7} />
                    </span>
                    <span className="faq__qText">{item.q}</span>
                  </span>
                  <ChevronDown
                    size={18}
                    className={`faq__chevron${isOpen ? " faq__chevron--open" : ""}`}
                  />
                </button>

                {isOpen && (
                  <div className="faq__answerWrap">
                    <p className="faq__answer">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="faq__ctaBand">
          <div>
            <div className="faq__ctaTitle">Still have questions about a unit?</div>
            <div className="faq__ctaSub">
              Talk to our leasing &amp; sales team for floor plans, availability, and site visits.
            </div>
          </div>
          <Link to="/contact" className="faq__ctaBtn">
            <span>Enquire Now</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <style>{`
        .faq {
          background: #0B121B;
          padding: 88px 0 96px;
          position: relative;
          overflow: hidden;
          border-top: 1px solid rgba(201, 164, 92, 0.18);
        }

        .faq__inner {
          max-width: 960px;
          margin: 0 auto;
          padding: 0 clamp(1.25rem, 4vw, 2.5rem);
        }

        .faq__header {
          text-align: center;
          margin-bottom: 48px;
        }

        .faq__kicker {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 16px;
        }

        .faq__kickerLine {
          width: 36px;
          height: 1.5px;
          background: #C9A45C;
        }

        .faq__kickerText {
          font-family: 'Poppins', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.22em;
          color: #C9A45C;
        }

        .faq__h2 {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(30px, 4vw, 46px);
          font-weight: 700;
          color: #F5F1EB;
          line-height: 1.15;
          margin-bottom: 14px;
        }

        .faq__h2 span {
          color: #C9A45C;
        }

        .faq__sub {
          font-family: 'Poppins', sans-serif;
          font-size: 14.5px;
          line-height: 1.75;
          color: rgba(245, 241, 235, 0.65);
          max-width: 58ch;
          margin: 0 auto;
        }

        .faq__list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .faq__item {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 14px;
          transition: border-color 0.25s ease, background 0.25s ease;
        }

        .faq__item--open {
          background: rgba(201, 164, 92, 0.06);
          border-color: rgba(201, 164, 92, 0.38);
        }

        .faq__question {
          width: 100%;
          background: transparent;
          border: none;
          padding: 20px 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          cursor: pointer;
          text-align: left;
        }

        .faq__qLeft {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .faq__qIcon {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          background: rgba(201, 164, 92, 0.12);
          border: 1px solid rgba(201, 164, 92, 0.25);
          color: #C9A45C;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .faq__qText {
          font-family: 'Poppins', sans-serif;
          font-size: 15px;
          font-weight: 600;
          color: #F5F1EB;
          line-height: 1.45;
        }

        .faq__chevron {
          color: #C9A45C;
          flex-shrink: 0;
          transition: transform 0.25s ease;
        }

        .faq__chevron--open {
          transform: rotate(180deg);
        }

        .faq__answerWrap {
          padding: 0 22px 20px 70px;
        }

        .faq__answer {
          font-family: 'Poppins', sans-serif;
          font-size: 14px;
          line-height: 1.75;
          color: rgba(245, 241, 235, 0.72);
          margin: 0;
        }

        .faq__ctaBand {
          margin-top: 36px;
          padding: 26px 28px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(201, 164, 92, 0.24);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        .faq__ctaTitle {
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: #F5F1EB;
        }

        .faq__ctaSub {
          font-family: 'Poppins', sans-serif;
          font-size: 13px;
          color: rgba(245, 241, 235, 0.62);
          margin-top: 4px;
        }

        .faq__ctaBtn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 22px;
          border-radius: 10px;
          background: linear-gradient(135deg, #B58D56, #8F613B);
          color: #fff;
          font-family: 'Poppins', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          white-space: nowrap;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .faq__ctaBtn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(181, 141, 86, 0.28);
        }

        @media (max-width: 640px) {
          .faq {
            padding: 64px 0 72px;
          }
          .faq__question {
            padding: 16px;
          }
          .faq__qText {
            font-size: 14px;
          }
          .faq__answerWrap {
            padding: 0 16px 18px 16px;
          }
          .faq__ctaBand {
            padding: 20px;
          }
        }
      `}</style>
    </section>
  );
}
