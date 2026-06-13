import React from "react";

import { AbilitiesEnum } from "../../variables";
import { SavingThrow } from "./SavingThrow";

export const SavingThrows = () => {
  return (
    <div
      style={{
        display: "flex",
        gap: "2rem",
        border: "1px solid black",
        padding: "0.8rem",
      }}
    >
      <div>
        <SavingThrow ability={AbilitiesEnum.STRENGTH} />
        <SavingThrow ability={AbilitiesEnum.DEXTERITY} />
        <SavingThrow ability={AbilitiesEnum.CONSTITUTION} />
      </div>
      <div>
        <SavingThrow ability={AbilitiesEnum.INTELLIGENCE} />
        <SavingThrow ability={AbilitiesEnum.WISDOM} />
        <SavingThrow ability={AbilitiesEnum.CHARISMA} />
      </div>
    </div>
  );
};
