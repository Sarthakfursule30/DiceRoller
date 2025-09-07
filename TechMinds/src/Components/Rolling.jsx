import DiceIcon from "./DiceIcon";
import RollsList from "./RollsList";

export default function Rolling({
  colors,
  currentRoll,
  recentRolls,
  isRolling,
  rollDice,
}) {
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
          padding: "2.5rem 4rem",
          maxWidth: "90vw",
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
            marginBottom: "0.5rem",
          }}
        >
          Lucky Dice
        </h1>
        <p style={{ color: colors.secondary, marginBottom: "2rem" }}>
          Roll to discover your luck!
        </p>

        <div
          style={{
            marginBottom: "2rem",
            opacity: isRolling ? "0.7" : "1",
            transform: isRolling ? "scale(1.1)" : "scale(1)",
            transition: "all 0.2s",
          }}
        >
          <DiceIcon
            value={currentRoll}
            size="8rem"
            color={colors.secondary}
          />
        </div>

        <button
          onClick={rollDice}
          disabled={isRolling}
          style={{
            backgroundColor: colors.secondary,
            color: colors.background,
            fontWeight: "bold",
            padding: "1rem 2rem",
            borderRadius: "8px",
            fontSize: "1.25rem",
            border: "none",
            cursor: isRolling ? "not-allowed" : "pointer",
            marginBottom: "1.5rem",
            opacity: isRolling ? "0.5" : "1",
            transition: "transform 0.2s, opacity 0.2s",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
          }}
          onMouseOver={(e) => {
            if (!isRolling) {
              e.target.style.transform = "scale(1.05)";
              e.target.style.opacity = "0.9";
            }
          }}
          onMouseOut={(e) => {
            if (!isRolling) {
              e.target.style.transform = "scale(1)";
              e.target.style.opacity = "1";
            }
          }}
        >
          {isRolling ? "Rolling..." : `Roll ${recentRolls.length + 1}/6`}
        </button>

        {recentRolls.length > 0 && (
          <div style={{ marginBottom: "1.5rem" }}>
            <h3
              style={{
                color: colors.secondary,
                fontSize: "0.875rem",
                fontWeight: "600",
                marginBottom: "0.75rem",
              }}
            >
              Rolls Complete: {recentRolls.length}/6
            </h3>
            <RollsList rolls={recentRolls} colors={colors} size="1.5rem" />
            <div
              style={{
                marginTop: "1rem",
                backgroundColor: colors.background,
                border: `1px solid ${colors.secondary}`,
                borderRadius: "9999px",
                height: "0.5rem",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  backgroundColor: colors.secondary,
                  width: `${(recentRolls.length / 6) * 100}%`,
                  transition: "width 0.3s ease",
                }}
              ></div>
            </div>
          </div>
        )}

        {recentRolls.length === 0 && (
          <div style={{ color: colors.secondary, fontSize: "0.875rem" }}>
            <p>Click to roll the dice 6 times!</p>
            <p style={{ marginTop: "0.5rem" }}>
              Your luck score will be calculated after all rolls.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
