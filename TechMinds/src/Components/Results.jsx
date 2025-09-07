import LuckScore from "./LuckScore";
import RollsList from "./RollsList";
import TryAgainButton from "./TryAgainButton";

export default function Results({ colors, luckScore, recentRolls, resetRolls }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: colors.background,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
      }}
    >
      <div
        style={{
          backgroundColor: colors.primary,
          border: `2px solid ${colors.secondary}`,
          borderRadius: "8px",
          padding: "2rem",
          maxWidth: "28rem",
          width: "100%",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "2.25rem",
            fontWeight: "bold",
            color: colors.secondary,
            marginBottom: "1.5rem",
          }}
        >
          Luck Results
        </h1>

        <LuckScore luckScore={luckScore} colors={colors} />

        <div
          style={{
            backgroundColor: colors.background,
            border: `1px solid ${colors.secondary}`,
            borderRadius: "8px",
            padding: "1rem",
            marginBottom: "1.5rem",
          }}
        >
          <h3
            style={{
              color: colors.secondary,
              fontWeight: "600",
              marginBottom: "0.75rem",
            }}
          >
            Your 6 Rolls:
          </h3>
          <RollsList rolls={recentRolls} colors={colors} size="2rem" />
        </div>

        <TryAgainButton onClick={resetRolls} />
      </div>
    </div>
  );
};
