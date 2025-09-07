import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6 } from "lucide-react";

const diceIcons = {
  1: Dice1,
  2: Dice2,
  3: Dice3,
  4: Dice4,
  5: Dice5,
  6: Dice6,
};

export default function DiceIcon({ value, size = "2rem", color = "#fff" }) {
  const Icon = diceIcons[value] || Dice1;
  return <Icon style={{ width: size, height: size, color }} />;
};
