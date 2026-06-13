import React from "react";
import "./App.css";
import { AbilitiesEnum } from "../src/variables";

import { AbilityScores } from "./components/AbilityScores";
import { SavingThrows } from "./components/SavingThrows";
import { Skills } from "./components/Skills";

function App() {
  return (
    <div className="App">
      <AbilityScores />
      <SavingThrows />
      <Skills />
    </div>
  );
}

export default App;
