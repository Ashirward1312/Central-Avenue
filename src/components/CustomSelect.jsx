import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";

export default function CustomSelect({
  id,
  value,
  onChange,
  options = [],
  className = "",
  ariaLabel,
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const normalized = options.map((opt) =>
    typeof opt === "string" ? { value: opt, label: opt } : opt
  );
  const selected = normalized.find((o) => o.value === value) || normalized[0];

  return (
    <div className="cs-wrap" ref={wrapRef}>
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`cs-trigger ${className}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="cs-triggerText">{selected?.label}</span>
        <ChevronDown
          size={16}
          className={`cs-chevron${open ? " cs-chevron--open" : ""}`}
        />
      </button>

      {open && (
        <ul className="cs-menu" role="listbox">
          {normalized.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  className={`cs-option${isSelected ? " cs-option--selected" : ""}`}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                >
                  <span className="cs-optionText">{opt.label}</span>
                  {isSelected && <Check size={14} className="cs-check" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <style>{`
        .cs-wrap {
          position: relative;
          width: 100%;
          max-width: 100%;
          min-width: 0;
        }
        .cs-trigger {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
          text-align: left;
          cursor: pointer;
        }
        .cs-triggerText {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          min-width: 0;
          flex: 1;
        }
        .cs-chevron {
          flex-shrink: 0;
          color: #64748B;
          transition: transform 0.2s ease;
        }
        .cs-chevron--open {
          transform: rotate(180deg);
        }
        .cs-menu {
          position: absolute;
          top: calc(100% + 6px);
          left: 0;
          right: 0;
          width: 100%;
          max-width: 100%;
          max-height: 240px;
          overflow-y: auto;
          box-sizing: border-box;
          margin: 0;
          padding: 6px;
          list-style: none;
          background: #FFFFFF;
          border: 1px solid #CBD5E1;
          border-radius: 12px;
          box-shadow: 0 16px 36px rgba(15, 23, 42, 0.16);
          z-index: 80;
        }
        .cs-option {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 10px 12px;
          border: none;
          border-radius: 8px;
          background: transparent;
          color: #0F172A;
          font-family: 'Poppins', sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          text-align: left;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .cs-option:hover {
          background: rgba(168, 121, 82, 0.1);
        }
        .cs-option--selected {
          background: rgba(168, 121, 82, 0.15);
          color: #8F613B;
          font-weight: 600;
        }
        .cs-optionText {
          word-break: break-word;
          line-height: 1.35;
        }
        .cs-check {
          flex-shrink: 0;
          color: #A87952;
        }
      `}</style>
    </div>
  );
}
