import { useState } from "react";
import Rolling from "./Rolling";
import Results from "./Results";

const DiceRoller = () => {
  const [currentRoll, setCurrentRoll] = useState(1);
  const [recentRolls, setRecentRolls] = useState([]);
  const [isRolling, setIsRolling] = useState(false);
  const [luckScore, setLuckScore] = useState(0);

  const colors = {
    primary: "#006400",
    secondary: "#FFFFFF",
    background: "#1A1A1A",
  };

  const calculateLuckScore = (rolls) => {
    if (rolls.length === 0) return 0;

    const average = rolls.reduce((sum, roll) => sum + roll, 0) / rolls.length;
    const expectedAverage = 3.5;

    let score = ((average - expectedAverage) / expectedAverage) * 100;

    const highRolls = rolls.filter((roll) => roll >= 5).length;
    score += (highRolls / rolls.length) * 30;

    const lowRolls = rolls.filter((roll) => roll <= 2).length;
    score -= (lowRolls / rolls.length) * 20;

    let consecutiveHigh = 0;
    let maxConsecutiveHigh = 0;
    rolls.forEach((roll) => {
      if (roll >= 4) {
        consecutiveHigh++;
        maxConsecutiveHigh = Math.max(maxConsecutiveHigh, consecutiveHigh);
      } else {
        consecutiveHigh = 0;
      }
    });
    score += maxConsecutiveHigh * 10;

    return Math.round(Math.max(-100, Math.min(100, score)));
  };

  const rollDice = () => {
    if (isRolling) return;

    setIsRolling(true);
    let rollCount = 0;

    const rollInterval = setInterval(() => {
      setCurrentRoll(Math.floor(Math.random() * 6) + 1);
      rollCount++;

      if (rollCount >= 10) {
        clearInterval(rollInterval);

        const finalRoll = Math.floor(Math.random() * 6) + 1;
        setCurrentRoll(finalRoll);

        const newRecentRolls = [...recentRolls, finalRoll].slice(-6);
        setRecentRolls(newRecentRolls);

        const newLuckScore = calculateLuckScore(newRecentRolls);
        setLuckScore(newLuckScore);

        setIsRolling(false);
      }
    }, 100);
  };

  const resetRolls = () => {
    setRecentRolls([]);
    setLuckScore(0);
    setCurrentRoll(1);
  };

  if (recentRolls.length === 6) {
    return (
      <Results
        colors={colors}
        luckScore={luckScore}
        recentRolls={recentRolls}
        resetRolls={resetRolls}
      />
    );
  }

  return (
    <Rolling
      colors={colors}
      currentRoll={currentRoll}
      recentRolls={recentRolls}
      isRolling={isRolling}
      rollDice={rollDice}
    />
  );
};

export default DiceRoller;
