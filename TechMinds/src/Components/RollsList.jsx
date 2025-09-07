import DiceIcon from "./DiceIcon";

export default function RollsList({ rolls, colors, size = "2rem" }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem" }}>
      {rolls.map((roll, index) => (
        <div
          key={index}
          style={{
            backgroundColor: colors.primary,
            border: `1px solid ${colors.secondary}`,
            borderRadius: "4px",
            padding: "0.5rem",
          }}
        >
          <DiceIcon value={roll} size={size} color={colors.secondary} />
        </div>
      ))}
    </div>
  );
};
