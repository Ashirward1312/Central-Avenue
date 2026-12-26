import { FaWhatsapp, FaInstagram } from "react-icons/fa";

const WHATSAPP_URL =
  "https://wa.me/918871090476?text=Hi%2C%20I%20want%20details%20for%20commercial%20spaces%20at%20Central%20Avenue.";
const INSTAGRAM_URL = "https://www.instagram.com/centralavenue.raipur?knvt=Y2c1ZnZza3o5c3o4";

export default function FloatingSocials() {
  return (
    <div className="fl-soc" aria-label="Quick social links">
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow Central Avenue on Instagram"
        title="Instagram"
        className="fl-soc__btn fl-soc__btn--ig"
      >
        <FaInstagram size={22} />
      </a>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
        className="fl-soc__btn fl-soc__btn--wa"
      >
        <FaWhatsapp size={24} />
      </a>

      <style>{`
        .fl-soc {
          position: fixed;
          right: 20px;
          bottom: 22px;
          z-index: 190;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .fl-soc__btn {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          text-decoration: none;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .fl-soc__btn:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.36);
        }

        .fl-soc__btn--wa {
          background: #25D366;
        }

        .fl-soc__btn--ig {
          background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
        }

        @media (max-width: 640px) {
          .fl-soc {
            right: 14px;
            bottom: 16px;
            gap: 10px;
          }
          .fl-soc__btn {
            width: 44px;
            height: 44px;
          }
        }
      `}</style>
    </div>
  );
}
