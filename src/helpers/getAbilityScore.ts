import characterData from "../data/characterData";
import { AbilitiesEnum } from "../variables";

export const getAbilityScore = (ability: AbilitiesEnum) => {
  switch (ability) {
    case AbilitiesEnum.STRENGTH:
      return characterData.abilityScores.strength;
    case AbilitiesEnum.DEXTERITY:
      return characterData.abilityScores.dexterity;
    case AbilitiesEnum.CONSTITUTION:
      return characterData.abilityScores.constitution;
    case AbilitiesEnum.INTELLIGENCE:
      return characterData.abilityScores.intelligence;
    case AbilitiesEnum.WISDOM:
      return characterData.abilityScores.wisdom;
    case AbilitiesEnum.CHARISMA:
      return characterData.abilityScores.charisma;
    default:
      throw new Error("Invalid ability");
  }
};
