import { AbilitiesEnum } from "../variables";
import characterData from "../data/characterData";
import { getAbilityScore, getAbilityScoreModifier } from "./index";

export const getSavingThrowProficiency = (ability: AbilitiesEnum) => {
  switch (ability) {
    case AbilitiesEnum.STRENGTH:
      return characterData.proficiencies.savingThrows.strength;
    case AbilitiesEnum.DEXTERITY:
      return characterData.proficiencies.savingThrows.dexterity;
    case AbilitiesEnum.CONSTITUTION:
      return characterData.proficiencies.savingThrows.constitution;
    case AbilitiesEnum.INTELLIGENCE:
      return characterData.proficiencies.savingThrows.intelligence;
    case AbilitiesEnum.WISDOM:
      return characterData.proficiencies.savingThrows.wisdom;
    case AbilitiesEnum.CHARISMA:
      return characterData.proficiencies.savingThrows.charisma;
    default:
      throw new Error("Invalid saving throw proficiency");
  }
};

export const getSavingThrowModifier = (ability: AbilitiesEnum) => {
  const proficiencyBonus = characterData.proficiencyBonus;
  const score = getAbilityScore(ability);
  const modifier = getAbilityScoreModifier(ability);

  const savingThrowProficiency = getSavingThrowProficiency(ability);
  if (!savingThrowProficiency) {
    return modifier >= 0 ? `+${modifier}` : `-${modifier}`;
  }
  if (savingThrowProficiency === 1) {
    const bonus = modifier + proficiencyBonus;
    return bonus >= 0 ? `+${bonus}` : `-${bonus}`;
  }
  if (savingThrowProficiency === 2) {
    const bonus = modifier + proficiencyBonus * 2;
    return bonus >= 0 ? `+${bonus}` : `-${bonus}`;
  }
  return 0;
};

//TODO: needs tests
