import { useMemo, useRef, useState } from "react";
import { validateIndianPhone } from "../utils/validation";
import CustomSelect from "../components/CustomSelect";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

const CONTACT = {
  email1: "mventures011@gmail.com",
  email2: "Centralavenue637@gmail.com",
  phoneText1: "+91 77778 89762",
  phoneText2: "+91 87200 01111",
  phoneHref1: "+917777889762",
  phoneHref2: "+918720001111",
  whatsappHref:
    "https://wa.me/918720001111?text=Hi%2C%20I%20want%20details%20for%20commercial%20spaces.",
  address:
    "Central Avenue, Kamal Vihar, Sector 7B, CBD Chowk, Raipur, Chhattisgarh 492001",
  hours: "Monday–Saturday: 9:30 AM–6:30 PM",
  mapEmbedSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56650.60292679285!2d81.62569485010785!3d21.197106900000016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dd0063b1d8e5%3A0x80466aaac4a8af40!2sCentral%20Avenue!5e1!3m2!1sen!2sin!4v1797924548285!5m2!1sen!2sin",
};

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/maheshventuresrpr/", Icon: FaInstagram },
  { label: "Facebook", href: "https://www.facebook.com/Maheshventures/", Icon: FaFacebookF },
  { label: "Twitter", href: "https://x.com/maheshwari95189", Icon: FaTwitter },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", interest: "Retail Shop", message: "" });
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const conversionFiredRef = useRef(false);

  const isValid = useMemo(() => {
    const nameOk = form.name.trim().length >= 2;
    const phoneOk = validateIndianPhone(form.phone);
    return nameOk && phoneOk;
  }, [form]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (status.type !== "idle") setStatus({ type: "idle", text: "" });
  };

  const fireConversion = () => {
    if (conversionFiredRef.current) return;
    conversionFiredRef.current = true;
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "conversion", {
        send_to: "AW-18539504715/B3tKCOS62KwdEMvIqYhF",
        value: 1.0,
        currency: "INR",
      });
    }
  };

  const openWhatsApp = (data) => {
    const lines = [
      "Hi! I'm interested in a commercial space at Central Avenue, Raipur.",
      "",
      `*Name:* ${data.name}`,
      `*Phone:* ${data.phone}`,
      data.email ? `*Email:* ${data.email}` : null,
      `*Interested In:* ${data.interest}`,
      data.message ? `*Message:* ${data.message}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");

    const encoded = encodeURIComponent(lines);
    const url = `https://wa.me/918871090476?text=${encoded}`;
    const win = window.open(url, "_blank", "noopener,noreferrer");
    return Boolean(win);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) {
      setStatus({ type: "error", text: "Please enter a valid Full Name (at least 2 characters)." });
      return;
    }
    if (!validateIndianPhone(form.phone)) {
      setStatus({ type: "error", text: "Please enter a valid 10-digit Indian mobile number (starting with 6–9)." });
      return;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus({ type: "error", text: "Please enter a valid Email Address or leave it blank." });
      return;
    }

    const snapshot = { ...form };

    const opened = openWhatsApp(snapshot);
    if (!opened) {
      setStatus({
        type: "error",
        text: "WhatsApp could not open (popup was blocked by your browser). Please allow popups and try again, or use 'Chat on WhatsApp'.",
      });
      return;
    }

    fireConversion();

    setStatus({ type: "success", text: "Opening WhatsApp… Please send the pre-filled message to connect with us!" });
    setForm({ name: "", phone: "", email: "", interest: "Retail Shop", message: "" });
    conversionFiredRef.current = false; // reset for next submission
  };

  return (
    <section id="contact" className="cp">
      <div className="cp__container">
        
        {/* HEADER SECTION */}
        <div className="cp__header">
          <div className="cp__kicker">
            <span className="cp__kLine" />
            <span className="cp__kText">ENQUIRE NOW</span>
            <span className="cp__kLine" />
          </div>
          <h2 className="cp__h2">
            Let's Discuss Your <span>Future Space</span>
          </h2>
          <p className="cp__headerPara">
            Reach out to our team to book a site visit, request pricing details, or learn more about the available commercial units at Central Avenue.
          </p>
        </div>

        <div className="cp__layout">
          
          {/* LEFT SIDE - CONTACT DETAILS (DARK THEME) */}
          <div className="cp__infoPanel">
            <div className="cp__infoContent">
              <h3 className="cp__infoTitle">Contact Information</h3>
              <p className="cp__infoSub">Fill out the form and our team will get back to you within 24 hours.</p>

              <div className="cp__infoList">
                <div className="cp__infoRow">
                  <Phone className="cp__infoIco" size={20} />
                  <div className="cp__infoTextWrap">
                    <span className="cp__infoLabel">Phone</span>
                    <a href={`tel:${CONTACT.phoneHref1}`} className="cp__infoLink">{CONTACT.phoneText1}</a>
                    <a href={`tel:${CONTACT.phoneHref2}`} className="cp__infoLink">{CONTACT.phoneText2}</a>
                  </div>
                </div>

                <div className="cp__infoRow">
                  <Mail className="cp__infoIco" size={20} />
                  <div className="cp__infoTextWrap">
                    <span className="cp__infoLabel">Email</span>
                    <a href={`mailto:${CONTACT.email1}`} className="cp__infoLink">{CONTACT.email1}</a>
                    <a href={`mailto:${CONTACT.email2}`} className="cp__infoLink">{CONTACT.email2}</a>
                  </div>
                </div>

                <div className="cp__infoRow">
                  <MapPin className="cp__infoIco" size={24} />
                  <div className="cp__infoTextWrap">
                    <span className="cp__infoLabel">Office Address</span>
                    <span className="cp__infoText">{CONTACT.address}</span>
                  </div>
                </div>

                <div className="cp__infoRow">
                  <Clock className="cp__infoIco" size={20} />
                  <div className="cp__infoTextWrap">
                    <span className="cp__infoLabel">Working Hours</span>
                    <span className="cp__infoText">{CONTACT.hours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials & WhatsApp at bottom */}
            <div className="cp__infoFooter">
              <div className="cp__socials">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="cp__socialBtn">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
              
              <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="cp__waBtn">
                <MessageCircle size={18} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Decorative circles */}
            <div className="cp__decorCircle cp__decorCircle--1"></div>
            <div className="cp__decorCircle cp__decorCircle--2"></div>
          </div>

          {/* RIGHT SIDE - FORM (LIGHT THEME) */}
          <div className="cp__formPanel">
            <form className="cp__form" onSubmit={onSubmit} noValidate>
              
              <div className="cp__formGrid">
                <div className="cp__field">
                  <label htmlFor="name" className="cp__label">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    className="cp__input"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={onChange}
                  />
                </div>
                <div className="cp__field">
                  <label htmlFor="phone" className="cp__label">Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    className="cp__input"
                    placeholder="+91 XXXXX XXXXX"
                    value={form.phone}
                    onChange={onChange}
                  />
                </div>
                <div className="cp__field">
                  <label htmlFor="email" className="cp__label">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="cp__input"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={onChange}
                  />
                </div>
                <div className="cp__field">
                  <label htmlFor="interest" className="cp__label">I am interested in</label>
                  <CustomSelect
                    id="interest"
                    ariaLabel="I am interested in"
                    className="cp__input"
                    value={form.interest}
                    onChange={(val) => {
                      setForm((p) => ({ ...p, interest: val }));
                      if (status.type !== "idle") setStatus({ type: "idle", text: "" });
                    }}
                    options={[
                      { value: "Retail Shop", label: "Retail Shop" },
                      { value: "Office Space", label: "Corporate Office Space" },
                      { value: "Cafés & Restaurants", label: "Cafés & Restaurants" },
                      { value: "Gym Space", label: "Gym / Fitness Studio" },
                      { value: "Salon", label: "Premium Salon / Clinic" },
                    ]}
                  />
                </div>
              </div>

              <div className="cp__field">
                <label htmlFor="message" className="cp__label">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="cp__input cp__textarea"
                  placeholder="Tell us what you are looking for..."
                  value={form.message}
                  onChange={onChange}
                  rows={4}
                />
              </div>

              {status.type !== "idle" && (
                <div className={`cp__alert cp__alert--${status.type}`}>
                  {status.type === "success" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                  <span>{status.text}</span>
                </div>
              )}

              <button type="submit" className="cp__submitBtn">
                <span>Send Message</span>
                <Send size={16} />
              </button>

              <p className="cp__privacy">
                Privacy Policy: Your contact details are used solely to respond to your enquiry and will never be shared with third parties.
              </p>

            </form>
          </div>
        </div>

        {/* MAP SECTION */}
        <div className="cp__mapSection">
          <iframe
            title="Google Map Location"
            src={CONTACT.mapEmbedSrc}
            className="cp__mapIframe"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>

      <style>{`
        /* =======================================
           CONTACT SECTION - PREMIUM DESIGN
        ======================================= */
        .cp {
          --navy: #0F172A;
          --gold: #A87952;
          --goldL: #C9A45C;
          --goldGrad: linear-gradient(135deg, #B58D56, #8F613B);
          --bg: #F8F9FA;
          --text: #475569;
          --border: #E2E8F0;

          background-color: var(--bg);
          padding: 140px 0 100px;
          font-family: 'Poppins', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .cp__container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* --- HEADER --- */
        .cp__header {
          text-align: center;
          margin-bottom: 60px;
          max-width: 700px;
          margin-inline: auto;
        }

        .cp__kicker {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 20px;
          justify-content: center;
        }
        .cp__kLine { width: 40px; height: 2px; background: var(--gold); }
        .cp__kText {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: var(--gold);
        }

        .cp__h2 {
          font-size: clamp(36px, 4.5vw, 56px);
          font-weight: 700;
          color: var(--navy);
          line-height: 1.1;
          margin-bottom: 16px;
        }
        .cp__h2 span { color: var(--gold); }

        .cp__headerPara {
          font-size: 15px;
          color: var(--text);
          line-height: 1.8;
        }

        /* --- LAYOUT (SIDE BY SIDE) --- */
        .cp__layout {
          display: flex;
          background: #fff;
          border-radius: 24px;
          box-shadow: 0 24px 60px rgba(0,0,0,0.06);
          overflow: hidden;
          margin-bottom: 40px;
          max-width: 1040px;
          margin-inline: auto;
        }

        /* --- LEFT PANEL (DARK) --- */
        .cp__infoPanel {
          flex: 0 0 420px;
          background: var(--navy);
          color: #fff;
          padding: 48px 40px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
        }

        .cp__infoContent {
          position: relative;
          z-index: 2;
        }

        .cp__infoTitle {
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 12px;
        }
        .cp__infoSub {
          font-size: 14px;
          color: rgba(255,255,255,0.7);
          line-height: 1.6;
          margin-bottom: 40px;
        }

        .cp__infoList {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .cp__infoRow {
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }

        .cp__infoIco {
          color: var(--goldL);
          flex-shrink: 0;
          margin-top: 4px;
        }

        .cp__infoTextWrap {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .cp__infoLabel {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.5);
        }

        .cp__infoLink, .cp__infoText {
          font-size: 15px;
          color: #fff;
          text-decoration: none;
          line-height: 1.5;
          transition: color 0.2s;
        }
        .cp__infoLink:hover { color: var(--goldL); }

        .cp__infoFooter {
          position: relative;
          z-index: 2;
          margin-top: 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 20px;
        }

        .cp__socials {
          display: flex;
          gap: 12px;
        }
        .cp__socialBtn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255,255,255,0.08);
          color: #fff;
          transition: all 0.2s;
        }
        .cp__socialBtn:hover {
          background: var(--gold);
          transform: translateY(-2px);
        }

        .cp__waBtn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #25D366;
          color: #fff;
          padding: 10px 16px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s;
        }
        .cp__waBtn:hover {
          background: #1EBE5C;
          transform: translateY(-2px);
        }

        /* Decorative Background Circles */
        .cp__decorCircle {
          position: absolute;
          border-radius: 50%;
          background: rgba(255,255,255,0.03);
          z-index: 1;
        }
        .cp__decorCircle--1 {
          width: 250px;
          height: 250px;
          bottom: -50px;
          right: -50px;
        }
        .cp__decorCircle--2 {
          width: 150px;
          height: 150px;
          bottom: 120px;
          right: 80px;
        }

        /* --- RIGHT PANEL (FORM) --- */
        .cp__formPanel {
          flex: 1;
          min-width: 0;
          width: 100%;
          padding: 64px 56px;
          box-sizing: border-box;
        }

        .cp__form {
          display: flex;
          flex-direction: column;
          gap: 28px;
          width: 100%;
        }

        .cp__formGrid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 24px;
          width: 100%;
        }

        .cp__field {
          display: flex;
          flex-direction: column;
          gap: 10px;
          min-width: 0;
          width: 100%;
        }

        .cp__label {
          font-size: 13px;
          font-weight: 600;
          color: var(--navy);
        }

        .cp__input {
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
          padding: 16px;
          border: 1px solid var(--border);
          border-radius: 12px;
          font-family: 'Poppins', sans-serif;
          font-size: 14px;
          color: var(--navy);
          background: #fff;
          transition: all 0.2s;
          outline: none;
        }
        .cp__input::placeholder { color: #94A3B8; }
        .cp__input:focus {
          border-color: var(--gold);
          box-shadow: 0 0 0 4px rgba(201,164,92,0.1);
        }

        .cp__textarea {
          resize: vertical;
          min-height: 140px;
        }

        /* Alerts */
        .cp__alert {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 16px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 500;
        }
        .cp__alert--success {
          background: rgba(34,197,94,0.1);
          color: #15803d;
          border: 1px solid rgba(34,197,94,0.2);
        }
        .cp__alert--error {
          background: rgba(239,68,68,0.1);
          color: #b91c1c;
          border: 1px solid rgba(239,68,68,0.2);
        }

        /* Submit Button */
        .cp__submitBtn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 18px 32px;
          background: var(--goldGrad);
          color: #fff;
          border: none;
          border-radius: 12px;
          font-family: 'Poppins', sans-serif;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          margin-top: 10px;
        }
        .cp__submitBtn:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 32px rgba(168,121,82,0.25);
        }

        .cp__privacy {
          font-size: 12px;
          line-height: 1.6;
          color: #64748B;
          margin: -10px 0 0;
        }

        /* --- MAP SECTION --- */
        .cp__mapSection {
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 24px 60px rgba(0,0,0,0.06);
          height: 400px;
        }

        .cp__mapIframe {
          width: 100%;
          height: 100%;
          border: 0;
          display: block;
        }

        /* --- RESPONSIVE --- */
        @media (max-width: 960px) {
          .cp__layout {
            flex-direction: column;
          }
          .cp__infoPanel {
            flex: auto;
            padding: 40px 32px;
          }
          .cp__formPanel {
            padding: 48px 32px;
          }
        }
        @media (max-width: 640px) {
          .cp__container {
            padding: 0 14px;
          }
          .cp__formGrid {
            grid-template-columns: 1fr;
          }
          .cp__formPanel {
            padding: 28px 18px;
          }
          .cp__infoPanel {
            padding: 32px 20px;
          }
          .cp__mapSection {
            height: 300px;
          }
        }
      `}</style>
    </section>
  );
}