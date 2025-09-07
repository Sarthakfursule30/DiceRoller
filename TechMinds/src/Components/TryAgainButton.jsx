import { RotateCcw } from "lucide-react";

export default function TryAgainButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: "#fff",
        color: "#1A1A1A",
        fontWeight: "bold",
        padding: "1rem 2rem",
        borderRadius: "8px",
        fontSize: "1.25rem",
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        margin: "0 auto",
        transition: "transform 0.2s, opacity 0.2s",
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
      }}
      onMouseOver={(e) => {
        e.target.style.transform = "scale(1.05)";
        e.target.style.opacity = "0.9";
      }}
      onMouseOut={(e) => {
        e.target.style.transform = "scale(1)";
        e.target.style.opacity = "1";
      }}
    >
      <RotateCcw style={{ width: "1.5rem", height: "1.5rem" }} />
      Try Again
    </button>
  );
};
