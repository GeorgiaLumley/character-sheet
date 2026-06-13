import { getAbilityScore } from "../index";
import { AbilitiesEnum } from "../../variables";

describe("getAbilityScore", () => {
  it("should return the correct ability score for strength", () => {
    const strength = getAbilityScore(AbilitiesEnum.STRENGTH);
    expect(strength).toBe(13);
  });

  it("should return the correct ability score for dexterity", () => {
    const dexterity = getAbilityScore(AbilitiesEnum.DEXTERITY);
    expect(dexterity).toBe(20);
  });

  it("should return the correct ability score for constitution", () => {
    const constitution = getAbilityScore(AbilitiesEnum.CONSTITUTION);
    expect(constitution).toBe(14);
  });

  it("should return the correct ability score for intelligence", () => {
    const intelligence = getAbilityScore(AbilitiesEnum.INTELLIGENCE);
    expect(intelligence).toBe(14);
  });

  it("should return the correct ability score for wisdom", () => {
    const wisdom = getAbilityScore(AbilitiesEnum.WISDOM);
    expect(wisdom).toBe(20);
  });

  it("should return the correct ability score for charisma", () => {
    const charisma = getAbilityScore(AbilitiesEnum.CHARISMA);
    expect(charisma).toBe(17);
  });
});
