


import React, { useState } from "react";
import appointmentImg from "./Images.png";
import "./Apartment.css"

export default function Apartment() {
  const [appointments, setAppointments] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [showStarred, setShowStarred] = useState(false);

  // Add appointment
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !date) return;

    const newItem = {
      id: Date.now(),
      title,
      date,
      liked: false,
    };

    setAppointments((prev) => [...prev, newItem]);
    setTitle("");
    setDate("");
  };

  // Toggle star
  const toggleStar = (id) => {
    setAppointments((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, liked: !item.liked } : item
      )
    );
  };

  // Filter starred
  const filteredList = showStarred
    ? appointments.filter((item) => item.liked)
    : appointments;

  return (
    <div className="apt-page">
      <div className="apt-card">

        {/* Top Section */}
        <div className="apt-top">
          <div className="apt-form-side">
            <h2 className="apt-title">Add Appointment</h2>

            <form onSubmit={handleSubmit} className="apt-form">
              <div className="apt-field">
                <label className="apt-label">Title</label>
                <input
                  className="apt-input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  type="text"
                  placeholder="Title"
                />
              </div>

              <div className="apt-field">
                <label className="apt-label">Date</label>
                <input
                  className="apt-input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  type="date"
                />
              </div>

              <button className="apt-btn" type="submit">
                Add
              </button>
            </form>
          </div>

          <div className="apt-img-side">
            <img
              src={appointmentImg}
              alt="Appointment"
              className="apt-illustration"
            />
          </div>
        </div>

        <hr className="apt-divider" />

        {/* Bottom Section */}
        <div className="apt-list-header">
          <span className="apt-list-title">Appointments</span>

          <button
            className={`apt-starred-btn ${showStarred ? "active" : ""}`}
            onClick={() => setShowStarred(!showStarred)}
          >
            Starred
          </button>
        </div>

        <div className="apt-list">
          {filteredList.length === 0 ? (
            <p className="apt-empty">
              {showStarred
                ? "No starred appointments"
                : "No appointments yet"}
            </p>
          ) : (
            filteredList.map((item) => (
              <div className="apt-item" key={item.id}>
                <div>
                  <div className="apt-item-title">{item.title}</div>
                  <div className="apt-item-date">{item.date}</div>
                </div>

                <span
                  className="apt-star"
                  onClick={() => toggleStar(item.id)}
                >
                  {item.liked ? "⭐" : "☆"}
                </span>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}