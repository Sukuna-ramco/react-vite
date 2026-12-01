import React, { useState } from 'react';
import './Profile.css';
import Button from '../../components/Button/Button';
import Combo from '../../components/Combo/Combo';
import ProfileField from '../../components/ProfileField/ProfileField';

const initial = {
  fullName: 'Amiri',
  nickName: '',
  timeZone: 'GMT+5:30',
  gender: 'Male',
  country: 'India',
  language: 'Tamil',
  email: 'Amiri@gmail.com',
  phoneNo: '',
};

const Profile: React.FC = () => {
  const [form, setForm] = useState(initial);
  const [editing, setEditing] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const [gender, setGender] = useState("");

  const genderOptions = [
    { value: "male", text: "Male" },
    { value: "female", text: "Female" },
    { value: "other", text: "Other" },
  ];

  return (
    <div className="profile-page">
      <header className="profile-header">
        <div className="profile-meta">
          <div className="profile-avatar">
            <img src="/images/avatar.jpg" alt="avatar" />
          </div>
          <div className="profile-info">
            <h3>Amiri</h3>
            <p className="profile-email">Amiri@gmail.com</p>
          </div>
          <div className="profile-actions">
            <Button
              label={editing ? 'Save' : 'Edit'}
              onClick={() => setEditing((value) => !value)}
            />
          </div>
        </div>
      </header>

      <main className="profile-content">
        <form className="profile-form" onSubmit={(e) => e.preventDefault()}>
          <ProfileField label="Full Name" name="fullName" value={form.fullName} onChange={onChange} disabled={!editing} placeholder="Your Full Name" />
          <ProfileField label="Nick Name" name="nickName" value={form.nickName} onChange={onChange} disabled={!editing} placeholder="Your Nick Name" />

          <div className="row">
            {/* <label>Gender</label>
            <select name="gender" value={form.gender} onChange={onChange} disabled={!editing}>
              <option value="">Select</option>
              <option>Female</option>
              <option>Male</option>
              <option>Other</option>
            </select> */}
            <Combo
              label='Gender'
              options={genderOptions}
              value={gender}
              onChange={setGender}
              disabled={!editing}
            />
          </div>

          <ProfileField label="Country" name="country" value={form.country} onChange={onChange} disabled={!editing} placeholder="Country" />
          <ProfileField label="Language" name="language" value={form.language} onChange={onChange} disabled={!editing} placeholder="Language" />
          <ProfileField label="Time Zone" name="timeZone" value={form.timeZone} onChange={onChange} disabled={!editing} placeholder="Time Zone" />
          <ProfileField label="Email Address" name="email" value={form.email} onChange={onChange} disabled={!editing} placeholder="Email Address" />
          <ProfileField label="Phone No" name="phoneNo" value={form.phoneNo} onChange={onChange} disabled={!editing} placeholder="Phone No" />

          {/* <section className="email-section">
            <h4>My email Address</h4>
            <div className="email-item">
              <span className="email-dot" />
              <div className="email-text">
                <div className="email-address">{initial.email}</div>
                <div className="email-when">1 month ago</div>
              </div>
            </div>
            <button className="btn ghost">+ Add Email Address</button>
          </section> */}
        </form>
      </main>
    </div>
  );
};

export default Profile;