import React from 'react';

interface ProfileFieldProps {
  label: string;
  name: string;
  value: string;
  disabled: boolean;
  placeholder: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
}

const ProfileField: React.FC<ProfileFieldProps> = ({
  label,
  name,
  value,
  disabled,
  placeholder,
  onChange,
}) => (
  <div className="row">
    <label htmlFor={`profile-${name}`}>{label}</label>
    <input
      id={`profile-${name}`}
      name={name}
      value={value}
      onChange={onChange}
      disabled={disabled}
      placeholder={placeholder}
    />
  </div>
);

export default ProfileField;
