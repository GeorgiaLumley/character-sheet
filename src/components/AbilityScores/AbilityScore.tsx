import React from "react";
import { AbilitiesEnum } from "../../variables";
import { getAbilityScore } from "../../helpers/getAbilityScore";
import { getAbilityScoreModifier } from "../../helpers/abilityScores";

type AbilityScoreProps = {
  ability: AbilitiesEnum;
};

export const AbilityScore = ({ ability }: AbilityScoreProps) => {
  const score = getAbilityScore(ability);
  const modifier = getAbilityScoreModifier(ability);
  return (
    <div style={{ border: "1px solid black", padding: "10px", width: "100%" }}>
      <div
        style={{
          borderBottom: "1px solid black",
        }}
      >
        <p
          style={{
            fontWeight: 700,
            textTransform: "uppercase",
            borderBottom: "1px solid black",
            textAlign: "left",
          }}
        >
          {ability}
        </p>
      </div>
      <div style={{ textAlign: "left" }}>
        <p>Score: {score}</p>
        <p>Modifier: {modifier >= 0 ? `+${modifier}` : modifier}</p>
      </div>
    </div>
  );
};
