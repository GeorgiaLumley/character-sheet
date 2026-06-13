import React from "react";
import { AbilityScore } from "./AbilityScore";
import { AbilitiesEnum } from "../../variables";

export const AbilityScores = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-around",
      }}
    >
      <AbilityScore ability={AbilitiesEnum.STRENGTH} />
      <AbilityScore ability={AbilitiesEnum.DEXTERITY} />
      <AbilityScore ability={AbilitiesEnum.CONSTITUTION} />
      <AbilityScore ability={AbilitiesEnum.INTELLIGENCE} />
      <AbilityScore ability={AbilitiesEnum.WISDOM} />
      <AbilityScore ability={AbilitiesEnum.CHARISMA} />
    </div>
  );
};
