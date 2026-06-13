import { AbilitiesEnum } from "../variables";
import { getAbilityScore } from "./getAbilityScore";

export const getAbilityScoreModifier = (ability: AbilitiesEnum): number => {
  const abilityScore = getAbilityScore(ability);
  return Math.floor((abilityScore - 10) / 2);
};

export const getShortAbilityName = (ability: AbilitiesEnum): string => {
  switch (ability) {
    case AbilitiesEnum.STRENGTH:
      return "STR";
    case AbilitiesEnum.DEXTERITY:
      return "DEX";
    case AbilitiesEnum.CONSTITUTION:
      return "CON";
    case AbilitiesEnum.INTELLIGENCE:
      return "INT";
    case AbilitiesEnum.WISDOM:
      return "WIS";
    case AbilitiesEnum.CHARISMA:
      return "CHA";
    default:
      return ability;
  }
}