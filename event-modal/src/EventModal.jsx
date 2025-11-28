import React from "react";

function EventModal({ visible, onClose, event }) {
  if (!visible || !event) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2>{event.title}</h2>
        <p>{event.description}</p>

        <button onClick={onClose} style={styles.btn}>
          Close
        </button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "320px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  },
  btn: {
    marginTop: "15px",
    padding: "8px 12px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
  },
};

export default EventModal;
