import React from "react";
import "./Combo.css";

interface ComboProps {
  label?: string;
  options: { value: string; text: string }[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const Combo: React.FC<ComboProps> = ({ label, options, value, onChange , disabled}) => {
  return (
    <div className="combo-container">
      {label && <label className="combo-label">{label}</label>}

      <select
        className="combo-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      >
        <option value="">Select</option>

        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.text}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Combo;