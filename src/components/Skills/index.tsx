import React from "react";
import startCase from "lodash/startCase";
import "./styles.css";

import { SkillsEnum } from "../../variables";
import {
  calculateSkillBonus,
  getSkillAbility,
  getShortAbilityName,
  getSkillProficiency,
} from "../../helpers";
import { ProficiencyDot } from "../ProficiencyDot";

export const Skills = () => {
  const allSkills = Object.keys(SkillsEnum).map(
    (key) => SkillsEnum[key as keyof typeof SkillsEnum]
  );

  console.log({ allSkills });
  return (
    <table className="skills-table">
      <tbody>
        {allSkills.map((skill) => {
          const isProficient = !!getSkillProficiency(skill);
          return (
            <tr key={skill} className="skills-table-row">
              <td
                className={`skills-table-cell-bonus ${
                  isProficient && "skills-table-proficient"
                }`}
              >
                {calculateSkillBonus(skill)}
              </td>

              <td
                className={`skills-table-cell-skill ${
                  isProficient && "skills-table-proficient"
                }`}
              >
                {startCase(skill)} {isProficient && <ProficiencyDot />}
              </td>
              <td className="skills-table-cell-ability">
                {getShortAbilityName(getSkillAbility(skill))}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
