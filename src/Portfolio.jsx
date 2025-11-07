import React, { useState } from "react";
import "./Portfolio.css";

export default function Portfolio() {
  const [profile, setProfile] = useState({
    name: "",
    rollNo: "",
    address: "",
    semester: "",
    cgpa: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  return (
    <div className="portfolio-page">
      <header className="portfolio-header">
        <h1>🎓 Student Portfolio</h1>
        <p>Enter your details and see your profile update instantly!</p>
      </header>

      <main className="portfolio-container">
        <div className="portfolio-form-card">
          <h2>📝 Fill Your Details</h2>

          <label>
            Name:
            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </label>

          <label>
            Roll No:
            <input
              name="rollNo"
              value={profile.rollNo}
              onChange={handleChange}
              placeholder="Enter roll number"
            />
          </label>

          <label>
            Address:
            <textarea
              name="address"
              value={profile.address}
              onChange={handleChange}
              placeholder="Enter your address"
            />
          </label>

          <label>
            Semester:
            <input
              name="semester"
              value={profile.semester}
              onChange={handleChange}
              placeholder="e.g., 6th"
            />
          </label>

          <label>
            CGPA:
            <input
              name="cgpa"
              value={profile.cgpa}
              onChange={handleChange}
              placeholder="e.g., 8.7"
            />
          </label>
        </div>

        <div className="portfolio-preview-card">
          <h2>👤 Profile Preview</h2>
          <div className="avatar">
            {profile.name
              ? profile.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()
              : "YR"}
          </div>
          <div className="profile-info">
            <p>
              <strong>Name:</strong> {profile.name || "—"}
            </p>
            <p>
              <strong>Roll No:</strong> {profile.rollNo || "—"}
            </p>
            <p>
              <strong>Address:</strong> {profile.address || "—"}
            </p>
            <p>
              <strong>Semester:</strong> {profile.semester || "—"}
            </p>
            <p>
              <strong>CGPA:</strong> {profile.cgpa || "—"}
            </p>
          </div>
        </div>
      </main>

      <footer className="portfolio-footer">
        <p>Made with ❤️ by You</p>
      </footer>
    </div>
  );
}
