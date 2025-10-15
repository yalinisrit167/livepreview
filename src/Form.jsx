import React, { useState } from "react";
import "./App.css"; 

function UserForm({ onInputChange, onSubmit }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onInputChange(name, value); // send data to parent
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(); // trigger submit in parent
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>User Form</h2>
      <input type="text" name="name" placeholder="Enter your name" onChange={handleChange} required/>
      <input type="text" name="email" placeholder="Enter your email" onChange={handleChange} required/>
      <input type="text" name="bio" placeholder="Enter about yourself" onChange={handleChange} required/>
      <button  onSubmit={handleSubmit}>Submit</button>
    </form>
  );
}

// ---------- Preview Component ----------
function PreviewCard({ userData }) {
  const { name, email, bio } = userData;

  return (
    <div className="preview-card">
      <h2>Live Preview</h2>
      <p><strong>Name:</strong> {name || "Your name"}</p>
      <p><strong>Email:</strong> {email || "Your email"}</p>
      <p><strong>Bio:</strong> {bio || "About yourself"}</p>
    </div>
  );
}

// ---------- Parent Component ----------
export default function App() {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    bio: "",
  });

  const handleInputChange = (field, value) => {
    setUserData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    alert(` Form Submitted!\n\nName: ${userData.name}\nEmail: ${userData.email}`);
  };

  return (
    <div className="app-container">
      <UserForm onInputChange={handleInputChange} onSubmit={handleSubmit} />
      <PreviewCard userData={userData} />
    </div>
  );
}

