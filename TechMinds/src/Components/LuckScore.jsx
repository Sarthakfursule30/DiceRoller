import { Sparkles, TrendingUp, TrendingDown, Minus } from "lucide-react";

const getLuckDescription = (score) => {
  if (score >= 70) return { text: "Incredibly Lucky!", icon: Sparkles };
  if (score >= 40) return { text: "Very Lucky", icon: TrendingUp };
  if (score >= 10) return { text: "Lucky", icon: TrendingUp };
  if (score >= -10) return { text: "Average", icon: Minus };
  if (score >= -40) return { text: "Unlucky", icon: TrendingDown };
  return { text: "Very Unlucky", icon: TrendingDown };
};

export default function LuckScore({ luckScore, colors }) {
  const luckInfo = getLuckDescription(luckScore);
  const LuckIcon = luckInfo.icon;

  return (
    <div
      style={{
        backgroundColor: colors.background,
        border: `1px solid ${colors.secondary}`,
        borderRadius: "8px",
        padding: "1.5rem",
        marginBottom: "1.5rem",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.75rem",
          marginBottom: "1rem",
        }}
      >
        <LuckIcon style={{ width: "2rem", height: "2rem", color: colors.secondary }} />
        <h2
          style={{
            color: colors.secondary,
            fontWeight: "bold",
            fontSize: "1.25rem",
          }}
        >
          Final Score
        </h2>
      </div>

      <div
        style={{
          fontSize: "3.75rem",
          fontWeight: "bold",
          color: colors.secondary,
          marginBottom: "0.75rem",
        }}
      >
        {luckScore > 0 ? "+" : ""}
        {luckScore}
      </div>

      <div
        style={{
          fontSize: "1.125rem",
          fontWeight: "600",
          color: colors.secondary,
          marginBottom: "1rem",
        }}
      >
        {luckInfo.text}
      </div>

      <div
        style={{
          backgroundColor: colors.primary,
          border: `1px solid ${colors.secondary}`,
          borderRadius: "9999px",
          height: "1rem",
          overflow: "hidden",
          marginBottom: "0.5rem",
          position: "relative",
        }}
      >
        <div
          style={{
            height: "100%",
            backgroundColor: luckScore >= 0 ? colors.secondary : "#EF4444",
            width: `${Math.abs(luckScore)}%`,
            marginLeft: luckScore < 0 ? `${100 - Math.abs(luckScore)}%` : "0",
            transition: "all 1s ease-in-out",
          }}
        ></div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "0.75rem",
          color: colors.secondary,
        }}
      >
        <span>-100</span>
        <span>0</span>
        <span>+100</span>
      </div>
    </div>
  );
}
