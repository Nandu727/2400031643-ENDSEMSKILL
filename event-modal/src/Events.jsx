import React, { useState } from "react";
import EventModal from "./EventModal";

function Events() {
  const [showModal, setShowModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const events = [
    { id: 1, title: "Tech Fest 2025", description: "A huge technology festival with exhibitions, robotics, and competitions." },
    { id: 2, title: "React Workshop", description: "Hands-on workshop on React JS and component-based UI development." },
    { id: 3, title: "Sports Meet", description: "Annual sports event including athletics, cricket, football and kabaddi." },
    { id: 4, title: "Cultural Day", description: "Dance, music, drama, and cultural performances by talented students." },
    { id: 5, title: "Hackathon", description: "24-hour coding competition solving real-world challenges." },
    { id: 6, title: "Science Expo", description: "Innovative science projects, engineering models, and demonstrations." },
    { id: 7, title: "AI Seminar", description: "Expert guest lecture on Artificial Intelligence and career opportunities." },
    { id: 8, title: "Alumni Meet", description: "Alumni share their journey, experiences, and guide current students." },
    { id: 9, title: "Campus Job Fair", description: "Multiple top companies hiring students for internships and jobs." },
    { id: 10, title: "Photography Contest", description: "Showcase your photography skills and win exciting prizes!" }
  ];

  const openModal = (event) => {
    setSelectedEvent(event);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedEvent(null);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>Upcoming Events</h1>

      {events.map((ev) => (
        <div
          key={ev.id}
          onClick={() => openModal(ev)}
          style={{
            border: "1px solid #aaa",
            padding: "15px",
            borderRadius: "8px",
            marginBottom: "10px",
            cursor: "pointer",
            transition: "0.2s",
            backgroundColor: "#f8f8f8",
          }}
        >
          <h3>{ev.title}</h3>
          <p style={{ color: "#555" }}>Click to view details</p>
        </div>
      ))}

      <EventModal
        visible={showModal}
        onClose={closeModal}
        event={selectedEvent}
      />
    </div>
  );
}

export default Events;
