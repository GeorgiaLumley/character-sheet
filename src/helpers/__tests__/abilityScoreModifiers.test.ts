import exp from "constants";
import { getAbilityScoreModifier } from "../abilityScores";
describe("abilityScoreModifiers", () => {
  it("should return the correct modifier for a given ability score", () => {
    expect(getAbilityScoreModifier(0)).toBe(-5);
    expect(getAbilityScoreModifier(2)).toBe(-4);
    expect(getAbilityScoreModifier(3)).toBe(-4);
    expect(getAbilityScoreModifier(4)).toBe(-3);
    expect(getAbilityScoreModifier(5)).toBe(-3);
    expect(getAbilityScoreModifier(6)).toBe(-2);
    expect(getAbilityScoreModifier(7)).toBe(-2);
    expect(getAbilityScoreModifier(8)).toBe(-1);
    expect(getAbilityScoreModifier(9)).toBe(-1);
    expect(getAbilityScoreModifier(10)).toBe(0);
    expect(getAbilityScoreModifier(11)).toBe(0);
    expect(getAbilityScoreModifier(12)).toBe(1);
    expect(getAbilityScoreModifier(13)).toBe(1);
    expect(getAbilityScoreModifier(14)).toBe(2);
    expect(getAbilityScoreModifier(15)).toBe(2);
    expect(getAbilityScoreModifier(16)).toBe(3);
    expect(getAbilityScoreModifier(17)).toBe(3);
    expect(getAbilityScoreModifier(18)).toBe(4);
    expect(getAbilityScoreModifier(19)).toBe(4);
    expect(getAbilityScoreModifier(20)).toBe(5);
    expect(getAbilityScoreModifier(21)).toBe(5);
  });
});
