import { AbilitiesEnum, SkillsEnum } from "../variables";
import characterData from "../data/characterData";
import { getAbilityScoreModifier } from "./abilityScores";
import { abort } from "process";

const skillAbility: Record<string, AbilitiesEnum> = {
  acrobatics: AbilitiesEnum.DEXTERITY,
  animal_handling: AbilitiesEnum.WISDOM,
  arcana: AbilitiesEnum.INTELLIGENCE,
  athletics: AbilitiesEnum.STRENGTH,
  deception: AbilitiesEnum.CHARISMA,
  history: AbilitiesEnum.INTELLIGENCE,
  insight: AbilitiesEnum.WISDOM,
  intimidation: AbilitiesEnum.CHARISMA,
  investigation: AbilitiesEnum.INTELLIGENCE,
  medicine: AbilitiesEnum.WISDOM,
  nature: AbilitiesEnum.INTELLIGENCE,
  perception: AbilitiesEnum.WISDOM,
  performance: AbilitiesEnum.CHARISMA,
  persuasion: AbilitiesEnum.CHARISMA,
  religion: AbilitiesEnum.INTELLIGENCE,
  sleight_of_hand: AbilitiesEnum.DEXTERITY,
  stealth: AbilitiesEnum.DEXTERITY,
  survival: AbilitiesEnum.WISDOM,
};

export const getSkillAbility = (skill: SkillsEnum) => {
  console.log({ skill, ability: skillAbility[skill] });
  return skillAbility[skill];
};

export const getSkillProficiency = (skill: SkillsEnum) => {
  switch (skill) {
    case SkillsEnum.ACROBATICS:
      return characterData.proficiencies.skills.acrobatics;
    case SkillsEnum.ANIMAL_HANDLING:
      return characterData.proficiencies.skills.animal_handling;
    case SkillsEnum.ARCANA:
      return characterData.proficiencies.skills.arcana;
    case SkillsEnum.ATHLETICS:
      return characterData.proficiencies.skills.athletics;
    case SkillsEnum.DECEPTION:
      return characterData.proficiencies.skills.deception;
    case SkillsEnum.HISTORY:
      return characterData.proficiencies.skills.history;
    case SkillsEnum.INSIGHT:
      return characterData.proficiencies.skills.insight;
    case SkillsEnum.INTIMIDATION:
      return characterData.proficiencies.skills.intimidation;
    case SkillsEnum.INVESTIGATION:
      return characterData.proficiencies.skills.investigation;
    case SkillsEnum.MEDICINE:
      return characterData.proficiencies.skills.medicine;
    case SkillsEnum.NATURE:
      return characterData.proficiencies.skills.nature;
    case SkillsEnum.PERCEPTION:
      return characterData.proficiencies.skills.perception;
    case SkillsEnum.PERFORMANCE:
      return characterData.proficiencies.skills.performance;
    case SkillsEnum.PERSUASION:
      return characterData.proficiencies.skills.persuasion;
    case SkillsEnum.RELIGION:
      return characterData.proficiencies.skills.religion;
    case SkillsEnum.SLEIGHT_OF_HAND:
      return characterData.proficiencies.skills.sleight_of_hand;
    case SkillsEnum.STEALTH:
      return characterData.proficiencies.skills.stealth;
    case SkillsEnum.SURVIVAL:
      return characterData.proficiencies.skills.survival;
    default:
      throw new Error("Invalid skill proficiency");
  }
};

export const calculateSkillBonus = (skill: SkillsEnum) => {
  const abilityType = getSkillAbility(skill);
  const abilityScoreModifier = getAbilityScoreModifier(abilityType);
  const proficiencyBonus = characterData.proficiencyBonus;

  const bonus =
    abilityScoreModifier + proficiencyBonus * (getSkillProficiency(skill) || 0);

  return bonus >= 0 ? `+${bonus}` : `-${bonus}`;
};
