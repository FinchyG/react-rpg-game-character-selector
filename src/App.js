import React, { useState } from "react";
import HumanRaceAttrTable from './components/HumanRaceAttrTable';
import ElfRaceAttrTable from './components/ElfRaceAttrTable';
import DwarfRaceAttrTable from './components/DwarfRaceAttrTable';

// Importing app.css is css file to add styling
import "./App.css";

const App = () => {

  // variables to store user character race selctions

  const [humanSelected, setHumanSelected] = useState(false);
  const [elfSelected, setElfSelected] = useState(false);
  const [dwarfSelected, setDwarfSelected] = useState(false);
  const [selectionConfirmed, setSelectionConfirmed] = useState(false);

  
    // Function is called to toggle Human race selected
    const toggleHumanSelected = () => {
    setHumanSelected(!humanSelected);
    // set other races selected to false so their component does not display
    setElfSelected(false);
    setDwarfSelected(false);
  };

  // Function is called to toggle elf race selected
  const toggleElfSelected = () => {
    setElfSelected(!elfSelected);
    // set other races selected to false so their component does not display
    setHumanSelected(false);
    setDwarfSelected(false);
  };

  // Function is called to toggle dwarf race selected
  const toggleDwarfSelected = () => {
    setDwarfSelected(!dwarfSelected);
    // set other races selected to false so their component does not display
    setHumanSelected(false);
    setElfSelected(false);
  };

  // function is called to set selectionConfirmed to true when user clicks to confirm their character selection
  const confirmUserCharaterSelection = () => {
    setSelectionConfirmed(true);
  }

  return (
    <div
      className="app_content"
    >
      <div
        className="char_create_div"
      >
        <h2>Create your character</h2>
        <div
          className="race_sel_div"
        >
          <h3>Select your race</h3>
          <button onClick={toggleHumanSelected}>Human</button>
          <button onClick={toggleElfSelected}>Elf</button>
          <button onClick={toggleDwarfSelected}>Dwarf</button>
        </div>
        <>
          {humanSelected && <HumanRaceAttrTable 
            confirmUserCharaterSelection={confirmUserCharaterSelection}
          />}
          {elfSelected && <ElfRaceAttrTable 
            confirmUserCharaterSelection={confirmUserCharaterSelection}
          />}
          {dwarfSelected && <DwarfRaceAttrTable 
            confirmUserCharaterSelection={confirmUserCharaterSelection}
          />}
        </>
      </div>
    </div>
  );
};

export default App;