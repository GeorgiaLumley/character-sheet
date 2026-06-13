import { CharacterDataType } from "./characterData";

const testCharacterData: CharacterDataType = {
  class: "Ranger",
  level: 11,
  race: "Herengon",
  alignment: "Chaotic neutral",
  background: "Outlander",
  hitPoints: 92,
  ac: 16,
  speed: 30,
  abilityScores: {
    strength: 13,
    dexterity: 20,
    constitution: 14,
    intelligence: 14,
    wisdom: 20,
    charisma: 17,
  },
  proficiencyBonus: 4,
  proficiencies: {
    savingThrows: {
      strength: 1,
      dexterity: 1,
      constitution: null,
      intelligence: null,
      wisdom: null,
      charisma: null,
    },

    skills: {
      acrobatics: null,
      animal_handling: 1,
      arcana: null,
      athletics: 1,
      deception: null,
      history: null,
      insight: null,
      intimidation: null,
      investigation: null,
      medicine: null,
      nature: 1,
      perception: 1,
      performance: null,
      persuasion: null,
      religion: null,
      sleight_of_hand: 1,
      stealth: null,
      survival: 1,
    },
  },
};

export default testCharacterData;
