import React from "react";
import { AbilitiesEnum } from "../../variables";

import {
  getAbilityScore,
  getSavingThrowModifier,
  getSavingThrowProficiency,
} from "../../helpers";
import { ProficiencyDot } from "../ProficiencyDot";

interface SavingThrowProps {
  ability: AbilitiesEnum;
}

export const SavingThrow = ({ ability }: SavingThrowProps) => {
  const score = getAbilityScore(ability);
  const savingThrowModifier = getSavingThrowModifier(ability);
  const proficiency = getSavingThrowProficiency(ability);

  return (
    <div
      style={{
        display: "flex",
        gap: "0.8rem",
        justifyContent: "space-between",
      }}
    >
      <p>{ability}:</p>
      <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
        {!!proficiency ? <ProficiencyDot /> : <span style={{ width: "9px" }} />}
        <p>{savingThrowModifier}</p>
      </div>
    </div>
  );
};
