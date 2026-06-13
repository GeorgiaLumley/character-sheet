// null = not proficient, 1 = proficient, 2 = expertise
interface savingProficiencies {
  strength: null | 1 | 2;
  dexterity: null | 1 | 2;
  constitution: null | 1 | 2;
  intelligence: null | 1 | 2;
  wisdom: null | 1 | 2;
  charisma: null | 1 | 2;
}

interface skillProficiencies {
  acrobatics: null | 1 | 2;
  animal_handling: null | 1 | 2;
  arcana: null | 1 | 2;
  athletics: null | 1 | 2;
  deception: null | 1 | 2;
  history: null | 1 | 2;
  insight: null | 1 | 2;
  intimidation: null | 1 | 2;
  investigation: null | 1 | 2;
  medicine: null | 1 | 2;
  nature: null | 1 | 2;
  perception: null | 1 | 2;
  performance: null | 1 | 2;
  persuasion: null | 1 | 2;
  religion: null | 1 | 2;
  sleight_of_hand: null | 1 | 2;
  stealth: null | 1 | 2;
  survival: null | 1 | 2;
}

export interface CharacterDataType {
  class: string;
  level: number;
  race: string;
  alignment: string;
  background: string;
  hitPoints: number;
  ac: number;
  speed: number;
  abilityScores: {
    strength: number;
    dexterity: number;
    constitution: number;
    intelligence: number;
    wisdom: number;
    charisma: number;
  };
  proficiencyBonus: number;
  proficiencies: {
    savingThrows: savingProficiencies;
    skills: skillProficiencies;
  };
}

const characterData: CharacterDataType = {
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

export default characterData;
